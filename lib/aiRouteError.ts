import { NextResponse } from 'next/server';
import {
  OpenRouterRequestError,
  type OpenRouterFailureReason,
} from '@/lib/openrouter';

const MAX_DETAIL_LENGTH = 200;

interface OpenRouterErrorShape {
  reason: OpenRouterFailureReason;
  status?: number;
  detail?: string;
  message: string;
}

function isOpenRouterRequestError(error: unknown): error is OpenRouterErrorShape {
  if (typeof OpenRouterRequestError === 'function' && error instanceof OpenRouterRequestError) {
    return true;
  }
  return (
    error instanceof Error &&
    error.name === 'OpenRouterRequestError' &&
    typeof (error as { reason?: unknown }).reason === 'string'
  );
}

function sanitizeDetail(raw: string | undefined): string | null {
  if (!raw) return null;
  const clean = raw
    .replace(/sk-or-[\w-]+/gi, '[key]')
    .replace(/\s+/g, ' ')
    .trim();
  if (!clean || /^unknown error$/i.test(clean)) return null;
  return clean.length > MAX_DETAIL_LENGTH ? `${clean.slice(0, MAX_DETAIL_LENGTH - 3)}...` : clean;
}

/**
 * Shared error response mapper for BYOK OpenRouter AI routes so no route
 * swallows credit depletion, rate limits, timeouts, malformed JSON, or upstream
 * provider errors behind a vague "Something went wrong" or "Unknown error".
 */
export function aiRouteErrorResponse(
  error: unknown,
  fallbackMessage: string,
  logTag: string
): NextResponse {
  if (isOpenRouterRequestError(error)) {
    if (error.reason === 'NO_CREDITS') {
      return NextResponse.json(
        {
          error: 'KEY_INVALID',
          reason: 'NO_CREDITS',
          message:
            'Your OpenRouter account has no remaining credits or reached its spend limit. Add credits on OpenRouter (even $1 covers dozens of CVs) and try again.',
        },
        { status: 401 }
      );
    }

    if (error.reason === 'KEY_INVALID') {
      return NextResponse.json(
        {
          error: 'KEY_INVALID',
          reason: 'KEY_INVALID',
          message: 'OpenRouter rejected this API key. Check your key or create a new one in Settings.',
        },
        { status: 401 }
      );
    }

    if (error.reason === 'UPSTREAM_RATE_LIMITED') {
      return NextResponse.json(
        {
          error: 'AI_FAILED',
          reason: 'UPSTREAM_RATE_LIMITED',
          message:
            'OpenRouter is temporarily rate-limiting requests on your key. Wait 30–60 seconds and try again.',
        },
        { status: 503 }
      );
    }

    if (error.reason === 'AI_TIMEOUT') {
      return NextResponse.json(
        {
          error: 'AI_FAILED',
          reason: 'AI_TIMEOUT',
          message:
            'The AI model took too long to respond. Try again — pasting your CV text or shortening a very long job description is faster.',
        },
        { status: 504 }
      );
    }

    const detail = sanitizeDetail(error.detail ?? error.message);
    console.error(`[${logTag}] OpenRouter upstream error (${error.status ?? 'unknown'}):`, detail);
    return NextResponse.json(
      {
        error: 'AI_FAILED',
        reason: 'UPSTREAM_ERROR',
        message: detail
          ? `OpenRouter error: ${detail}`
          : fallbackMessage,
      },
      { status: 502 }
    );
  }

  if (error instanceof Error && error.message === 'KEY_INVALID') {
    return NextResponse.json(
      {
        error: 'KEY_INVALID',
        reason: 'KEY_INVALID',
        message: 'OpenRouter rejected this API key. Update your key in Settings and try again.',
      },
      { status: 401 }
    );
  }

  console.error(
    `[${logTag}] generation failed:`,
    error instanceof Error ? error.message : error
  );

  const isParseError =
    error instanceof SyntaxError || (error instanceof Error && error.name === 'ZodError');
  if (isParseError) {
    return NextResponse.json(
      {
        error: 'AI_FAILED',
        reason: 'AI_PARSE_FAILED',
        message:
          'The AI returned an incomplete response. Please try again — this usually succeeds on a second attempt.',
      },
      { status: 500 }
    );
  }

  return NextResponse.json(
    {
      error: 'AI_FAILED',
      reason: 'UNEXPECTED',
      message: fallbackMessage,
    },
    { status: 500 }
  );
}
