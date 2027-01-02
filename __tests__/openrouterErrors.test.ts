/**
 * @jest-environment node
 */
import {
  OpenRouterRequestError,
  callOpenRouter,
  inspectOpenRouterKey,
  parseJsonFromModel,
  validateOpenRouterKey,
} from '@/lib/openrouter';

// OpenRouter answers 402 when a key is valid but its account has no credits.
// That used to fall through as a generic error, so every AI feature told the
// user to "try again" forever instead of showing the key prompt (AGENTS.md
// defines KEY_INVALID as "revoked/quota").
describe('callOpenRouter error mapping', () => {
  const realFetch = global.fetch;
  afterEach(() => {
    global.fetch = realFetch;
  });

  function respondWith(status: number, body: unknown): void {
    global.fetch = jest.fn(async () =>
      new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } }),
    ) as unknown as typeof fetch;
  }

  const options = { apiKey: 'sk-or-test', messages: [{ role: 'user' as const, content: 'hi' }] };

  it.each([401, 402, 403])('maps HTTP %i to KEY_INVALID', async (status) => {
    respondWith(status, { error: { message: 'Insufficient credits' } });

    await expect(callOpenRouter(options)).rejects.toThrow('KEY_INVALID');
    expect(global.fetch).toHaveBeenCalledTimes(1);
  });

  it('keeps the upstream message for other client errors', async () => {
    respondWith(400, { error: { message: 'Bad model' } });

    await expect(callOpenRouter(options)).rejects.toThrow('Bad model');
  });

  it('distinguishes 402 NO_CREDITS from 401 KEY_INVALID via OpenRouterRequestError', async () => {
    respondWith(402, { error: { message: 'Insufficient credits' } });

    try {
      await callOpenRouter(options);
      throw new Error('Expected rejection');
    } catch (err) {
      expect(err).toBeInstanceOf(OpenRouterRequestError);
      expect((err as OpenRouterRequestError).reason).toBe('NO_CREDITS');
      expect((err as OpenRouterRequestError).message).toBe('KEY_INVALID');
    }
  });

  // A key whose spend limit is used up answers 403, and was reported as a
  // rejected key that had to be replaced.
  it.each([
    ['NO_CREDITS', { message: 'Key limit exceeded (total limit).' }],
    ['NO_CREDITS', { message: 'Forbidden', metadata: { limit_source: 'openrouter_key_limit' } }],
    ['UPSTREAM_ERROR', { message: 'Your input was flagged by moderation' }],
    ['KEY_INVALID', { message: 'Forbidden' }],
  ])('maps a 403 to %s for %j', async (reason, error) => {
    respondWith(403, { error });
    await expect(callOpenRouter(options)).rejects.toMatchObject({ reason });
  });

  it('maps HTTP 429 to UPSTREAM_RATE_LIMITED', async () => {
    respondWith(429, { error: { message: 'Rate limit exceeded' } });

    try {
      await callOpenRouter(options);
      throw new Error('Expected rejection');
    } catch (err) {
      expect(err).toBeInstanceOf(OpenRouterRequestError);
      expect((err as OpenRouterRequestError).reason).toBe('UPSTREAM_RATE_LIMITED');
    }
  });
});

describe('parseJsonFromModel', () => {
  it('extracts JSON when wrapped in markdown fences or extra prose', () => {
    const raw = 'Sure! Here is your JSON response:\n```json\n{"score": 88, "note": "a } brace"}\n```\nHope this helps!';
    expect(parseJsonFromModel(raw)).toEqual({ score: 88, note: 'a } brace' });
  });
});

describe('inspectOpenRouterKey limits', () => {
  const realFetch = global.fetch;
  afterEach(() => {
    global.fetch = realFetch;
  });

  it('reads limit_remaining and is_free_tier from OpenRouter /key', async () => {
    global.fetch = jest.fn(async () =>
      new Response(JSON.stringify({ data: { limit_remaining: 0, is_free_tier: true } }), { status: 200 })
    ) as unknown as typeof fetch;

    await expect(inspectOpenRouterKey('sk-or-test')).resolves.toEqual({
      valid: true,
      limitRemaining: 0,
      isFreeTier: true,
    });
  });
});

// Saving a key used to treat any non-2xx from OpenRouter's /key endpoint as
// "invalid key", so an OpenRouter outage or a 429 told users their working
// key had been rejected. Only 401/403 are a verdict on the key.
describe('validateOpenRouterKey', () => {
  const realFetch = global.fetch;
  afterEach(() => {
    global.fetch = realFetch;
  });

  function respondWith(status: number): void {
    global.fetch = jest.fn(async () => new Response('{}', { status })) as unknown as typeof fetch;
  }

  it('accepts a key OpenRouter accepts', async () => {
    respondWith(200);
    await expect(validateOpenRouterKey('sk-or-test')).resolves.toBe(true);
  });

  it.each([401, 403])('rejects a key OpenRouter answers %i for', async (status) => {
    respondWith(status);
    await expect(validateOpenRouterKey('sk-or-test')).resolves.toBe(false);
  });

  it.each([429, 500, 502, 503])('reports HTTP %i as unavailable, not as an invalid key', async (status) => {
    respondWith(status);
    await expect(validateOpenRouterKey('sk-or-test')).rejects.toThrow('unavailable');
  });

  it('passes a timeout signal so a hung check cannot hang the save', async () => {
    respondWith(200);
    await validateOpenRouterKey('sk-or-test');
    const init = (global.fetch as jest.Mock).mock.calls[0][1] as RequestInit;
    expect(init.signal).toBeInstanceOf(AbortSignal);
  });
});
