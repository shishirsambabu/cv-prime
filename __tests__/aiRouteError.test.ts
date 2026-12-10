/**
 * @jest-environment node
 */
import { ZodError, z } from 'zod';
import { aiRouteErrorResponse } from '@/lib/aiRouteError';
import { OpenRouterRequestError } from '@/lib/openrouter';

describe('aiRouteErrorResponse', () => {
  const errSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

  afterAll(() => {
    errSpy.mockRestore();
  });

  it('surfaces NO_CREDITS as KEY_INVALID with a credits explanation', async () => {
    const res = aiRouteErrorResponse(
      new OpenRouterRequestError('NO_CREDITS', 'KEY_INVALID', 402, 'Insufficient credits'),
      'Fallback',
      'test'
    );
    expect(res.status).toBe(401);
    const body = (await res.json()) as { error: string; reason: string; message: string };
    expect(body.error).toBe('KEY_INVALID');
    expect(body.reason).toBe('NO_CREDITS');
    expect(body.message).toMatch(/no remaining credits/i);
  });

  it('maps OpenRouter 429 rate limits to a clear wait message', async () => {
    const res = aiRouteErrorResponse(
      new OpenRouterRequestError('UPSTREAM_RATE_LIMITED', 'Rate limited', 429, 'Rate limited'),
      'Fallback',
      'test'
    );
    expect(res.status).toBe(503);
    const body = (await res.json()) as { error: string; reason: string; message: string };
    expect(body.error).toBe('AI_FAILED');
    expect(body.reason).toBe('UPSTREAM_RATE_LIMITED');
    expect(body.message).toMatch(/rate-limiting/i);
  });

  it('maps timeouts to 504 AI_TIMEOUT', async () => {
    const res = aiRouteErrorResponse(
      new OpenRouterRequestError('AI_TIMEOUT', 'Timed out', 504, 'Timed out'),
      'Fallback',
      'test'
    );
    expect(res.status).toBe(504);
    const body = (await res.json()) as { error: string; reason: string; message: string };
    expect(body.error).toBe('AI_FAILED');
    expect(body.reason).toBe('AI_TIMEOUT');
  });

  it('redacts keys in upstream errors and never echoes Unknown error', async () => {
    const res = aiRouteErrorResponse(
      new OpenRouterRequestError(
        'UPSTREAM_ERROR',
        'Bad request with sk-or-v1-secretkey123456',
        400,
        'Bad request with sk-or-v1-secretkey123456'
      ),
      'Fallback message',
      'test'
    );
    expect(res.status).toBe(502);
    const body = (await res.json()) as { message: string };
    expect(body.message).not.toContain('sk-or-v1-secretkey123456');
    expect(body.message).toContain('[key]');

    const unknownRes = aiRouteErrorResponse(
      new OpenRouterRequestError('UPSTREAM_ERROR', 'Unknown error', 500, 'Unknown error'),
      'Fallback message',
      'test'
    );
    expect(((await unknownRes.json()) as { message: string }).message).toBe('Fallback message');
  });

  it('keeps error=AI_FAILED on malformed JSON or Zod validation failure', async () => {
    const syntaxRes = aiRouteErrorResponse(new SyntaxError('Unexpected end'), 'Fallback', 'test');
    expect(syntaxRes.status).toBe(500);
    expect(await syntaxRes.json()).toMatchObject({ error: 'AI_FAILED', reason: 'AI_PARSE_FAILED' });

    let zodErr: ZodError | null = null;
    try {
      z.object({ score: z.number() }).parse({ score: 'bad' });
    } catch (e) {
      zodErr = e as ZodError;
    }
    const zodRes = aiRouteErrorResponse(zodErr, 'Fallback', 'test');
    expect(zodRes.status).toBe(500);
    expect(await zodRes.json()).toMatchObject({ error: 'AI_FAILED', reason: 'AI_PARSE_FAILED' });
  });
});
