interface OpenRouterMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

interface OpenRouterOptions {
  apiKey: string;
  model?: string;
  messages: OpenRouterMessage[];
  maxTokens?: number;
  jsonMode?: boolean;
  /** Controls output randomness. Use 0.1–0.2 for scoring/classification, 0.7 for generation. */
  temperature?: number;
  /** Total time allowed for the call, including its one retry (default: 28 000 ms). */
  timeoutMs?: number;
}

interface OpenRouterErrorPayload {
  error?: {
    code?: string | number;
    message?: string;
    type?: string;
    metadata?: { limit_source?: unknown } | null;
  };
}

interface OpenRouterKeyPayload {
  data?: {
    limit_remaining?: number | null;
    is_free_tier?: boolean;
  };
}

export type OpenRouterFailureReason =
  | 'NO_CREDITS'
  | 'KEY_INVALID'
  | 'UPSTREAM_RATE_LIMITED'
  | 'AI_TIMEOUT'
  | 'UPSTREAM_ERROR';

export class OpenRouterRequestError extends Error {
  readonly reason: OpenRouterFailureReason;
  readonly status?: number;
  readonly detail?: string;

  constructor(
    reason: OpenRouterFailureReason,
    message: string,
    status?: number,
    detail?: string
  ) {
    super(message);
    this.name = 'OpenRouterRequestError';
    this.reason = reason;
    this.status = status;
    this.detail = detail;
  }
}

export interface OpenRouterKeyInspection {
  valid: boolean;
  limitRemaining: number | null;
  isFreeTier: boolean | null;
}

interface OpenRouterChatPayload {
  choices?: Array<{
    message?: {
      content?: string;
    };
  }>;
}

const OPENROUTER_BASE_URL = 'https://openrouter.ai/api/v1';
const DEFAULT_MODEL = 'openai/gpt-4o-mini';
const DEFAULT_TIMEOUT_MS = 28_000;

function openRouterHeaders(apiKey: string): HeadersInit {
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${apiKey}`,
    'HTTP-Referer': process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3002',
    'X-OpenRouter-Title': 'CV Prime',
  };
}

async function readOpenRouterError(response: Response): Promise<OpenRouterRequestError> {
  const payload = (await response.json().catch(() => ({}))) as OpenRouterErrorPayload;
  const message = payload.error?.message?.trim() || `OpenRouter error ${response.status}`;
  const rawCode = payload.error?.code;

  if (
    response.status === 402 ||
    rawCode === 402 ||
    rawCode === '402' ||
    payload.error?.type === 'insufficient_quota'
  ) {
    // 402 = the key is valid but its account is out of credits. Preserve 'KEY_INVALID'
    // as Error.message for legacy checks while surfacing reason: 'NO_CREDITS'.
    return new OpenRouterRequestError('NO_CREDITS', 'KEY_INVALID', response.status, message);
  }

  if (response.status === 403) {
    // 403 is not always a verdict on the key. A key whose spend limit is used up
    // answers 403 (not 402): replacing it, as KEY_INVALID advises, is not needed.
    if (payload.error?.metadata?.limit_source || /\b(limit|budget|credits?)\b/i.test(message)) {
      return new OpenRouterRequestError('NO_CREDITS', 'KEY_INVALID', 403, message);
    }
    // Moderation refused the text itself; a different key would not help.
    if (/moderation|flagged/i.test(message)) {
      return new OpenRouterRequestError('UPSTREAM_ERROR', message, 403, message);
    }
  }

  if (
    response.status === 401 ||
    response.status === 403 ||
    rawCode === 'invalid_api_key'
  ) {
    return new OpenRouterRequestError('KEY_INVALID', 'KEY_INVALID', response.status, message);
  }

  if (response.status === 429) {
    return new OpenRouterRequestError('UPSTREAM_RATE_LIMITED', message, 429, message);
  }

  return new OpenRouterRequestError('UPSTREAM_ERROR', message, response.status, message);
}

/**
 * Scan for the first complete JSON object or array in `text`, ignoring string
 * literals so stray braces inside quotes never terminate the scan early.
 */
function extractBalancedJson(text: string): string | null {
  const objIdx = text.indexOf('{');
  const arrIdx = text.indexOf('[');
  if (objIdx === -1 && arrIdx === -1) return null;

  const start =
    objIdx === -1 ? arrIdx : arrIdx === -1 ? objIdx : Math.min(objIdx, arrIdx);
  const stack: string[] = [];
  let inString = false;
  let escaped = false;

  for (let i = start; i < text.length; i += 1) {
    const ch = text[i];
    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (ch === '\\') {
        escaped = true;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }

    if (ch === '"') {
      inString = true;
    } else if (ch === '{') {
      stack.push('}');
    } else if (ch === '[') {
      stack.push(']');
    } else if ((ch === '}' || ch === ']') && stack.length > 0) {
      const expected = stack.pop();
      if (ch !== expected) {
        return null;
      }
      if (stack.length === 0) {
        return text.slice(start, i + 1);
      }
    }
  }

  return null;
}

/**
 * Strip ` ```json ` fences (or surrounding prose) that some models emit even
 * when jsonMode is on, and parse the JSON payload.
 */
export function parseJsonFromModel(content: string): unknown {
  const cleaned = content
    .trim()
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

  try {
    return JSON.parse(cleaned) as unknown;
  } catch (err) {
    const extracted = extractBalancedJson(cleaned);
    if (extracted) {
      return JSON.parse(extracted) as unknown;
    }
    throw err;
  }
}

const KEY_VALIDATION_TIMEOUT_MS = 10_000;

/**
 * Inspects a user's OpenRouter API key via /key without charging tokens, so
 * callers can distinguish an invalid key from $0 remaining limit or free-tier
 * status. Throws if OpenRouter is unavailable so callers do not blame a valid
 * key on an upstream outage or rate limit.
 */
export async function inspectOpenRouterKey(apiKey: string): Promise<OpenRouterKeyInspection> {
  const response = await fetch(`${OPENROUTER_BASE_URL}/key`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${apiKey}`,
    },
    signal: AbortSignal.timeout(KEY_VALIDATION_TIMEOUT_MS),
  });

  if (response.status === 401 || response.status === 403) {
    return { valid: false, limitRemaining: null, isFreeTier: null };
  }
  if (!response.ok) {
    throw new Error(`OpenRouter key check unavailable (${response.status})`);
  }

  const payload = (await response.json().catch(() => ({}))) as OpenRouterKeyPayload;
  const limitRemaining =
    typeof payload.data?.limit_remaining === 'number' ? payload.data.limit_remaining : null;
  const isFreeTier =
    typeof payload.data?.is_free_tier === 'boolean' ? payload.data.is_free_tier : null;

  return { valid: true, limitRemaining, isFreeTier };
}

/**
 * Resolves true/false only when OpenRouter actually judged the key (2xx, or
 * 401/403). Anything else - a 429, a 5xx, a timeout, a network error - throws,
 * which the save route reports as VALIDATION_UNAVAILABLE ("try again") rather
 * than telling the user a working key was rejected.
 */
export async function validateOpenRouterKey(apiKey: string): Promise<boolean> {
  const inspection = await inspectOpenRouterKey(apiKey);
  return inspection.valid;
}

async function fetchCompletion(
  options: OpenRouterOptions,
  signal: AbortSignal
): Promise<Response> {
  return fetch(`${OPENROUTER_BASE_URL}/chat/completions`, {
    method: 'POST',
    headers: openRouterHeaders(options.apiKey),
    signal,
    body: JSON.stringify({
      model: options.model ?? DEFAULT_MODEL,
      max_tokens: options.maxTokens ?? 1000,
      temperature: options.temperature,
      response_format: options.jsonMode ? { type: 'json_object' } : undefined,
      messages: options.messages,
    }),
  });
}

/** Wait before the single retry of a 5xx answer. */
const RETRY_DELAY_MS = 1_000;
/** A retry with less time than this left cannot produce an answer; fail fast instead. */
const MIN_RETRY_BUDGET_MS = 5_000;

/**
 * One completion request, aborted after `budgetMs`. The timer stays armed
 * until the body has been read: OpenRouter answers non-streaming requests
 * with headers (and keep-alive whitespace) straight away and only then
 * generates, so a timer cleared when `fetch` resolves bounded nothing and a
 * slow model ran on until the platform killed the function.
 */
async function attemptCompletion(
  options: OpenRouterOptions,
  budgetMs: number,
  allowRetry: boolean
): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), budgetMs);

  try {
    const response = await fetchCompletion(options, controller.signal);

    if (!response.ok) {
      const apiErr = await readOpenRouterError(response);
      // Only retry on transient server errors, never on auth / quota failures.
      if (allowRetry && response.status >= 500 && apiErr.message !== 'KEY_INVALID') {
        throw new RetryableError(apiErr);
      }
      throw apiErr;
    }

    const payload = (await response.json()) as OpenRouterChatPayload;
    const content = payload.choices?.[0]?.message?.content;

    if (!content) {
      throw new OpenRouterRequestError(
        'UPSTREAM_ERROR',
        'OpenRouter returned an empty response',
        502,
        'OpenRouter returned an empty response'
      );
    }

    return content;
  } catch (err) {
    if (
      err instanceof Error &&
      (err.name === 'AbortError' || err.name === 'TimeoutError')
    ) {
      throw new OpenRouterRequestError(
        'AI_TIMEOUT',
        'OpenRouter took too long to respond.',
        504,
        'OpenRouter took too long to respond.'
      );
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * `timeoutMs` is the budget for the whole call, retry included. Routes set it
 * just under their `maxDuration` (60 s); a per-attempt timeout let a slow
 * first attempt plus a retry run to ~2x that, so Vercel killed the function
 * and the browser got a bare 504 instead of the route's AI_FAILED answer.
 */
export async function callOpenRouter(options: OpenRouterOptions): Promise<string> {
  const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  const deadline = Date.now() + timeoutMs;

  try {
    return await attemptCompletion(options, timeoutMs, true);
  } catch (err) {
    if (!(err instanceof RetryableError)) throw err;

    // Single retry after 1 s on 5xx transient errors, inside what is left.
    await delay(RETRY_DELAY_MS);
    const remaining = deadline - Date.now();
    if (remaining < MIN_RETRY_BUDGET_MS) {
      throw err.causeError;
    }
    return attemptCompletion(options, remaining, false);
  }
}

class RetryableError extends Error {
  readonly causeError: OpenRouterRequestError;

  constructor(causeError: OpenRouterRequestError) {
    super(causeError.message);
    this.name = 'RetryableError';
    this.causeError = causeError;
  }
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
