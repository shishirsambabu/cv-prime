/**
 * @jest-environment node
 */
// Regression: the Resend webhook answered 200 even when the suppression write
// failed, so Resend never retried and the address kept receiving mail after a
// spam complaint or permanent bounce.
import { createHmac } from 'crypto';

const upsert = jest.fn();
jest.mock('../lib/supabase/admin', () => ({
  createAdminClient: () => ({
    from: () => ({
      upsert: async (...args: unknown[]) => upsert(...args),
      update: () => ({ eq: async () => ({ error: null }) }),
    }),
  }),
}));

import { POST } from '../app/api/webhooks/resend/route';

const KEY = Buffer.from('test-signing-key');

function signedRequest(event: unknown): Request {
  const body = JSON.stringify(event);
  const timestamp = String(Math.floor(Date.now() / 1000));
  const signature = createHmac('sha256', KEY).update(`msg_1.${timestamp}.${body}`).digest('base64');
  return new Request('http://localhost/api/webhooks/resend', {
    method: 'POST',
    body,
    headers: { 'svix-id': 'msg_1', 'svix-timestamp': timestamp, 'svix-signature': `v1,${signature}` },
  });
}

const complaint = { type: 'email.complained', data: { email_id: 'em_1', to: ['A@Example.com'] } };

describe('POST /api/webhooks/resend', () => {
  beforeEach(() => {
    process.env.RESEND_WEBHOOK_SECRET = `whsec_${KEY.toString('base64')}`;
    upsert.mockReset().mockResolvedValue({ error: null });
    jest.spyOn(console, 'error').mockImplementation(() => undefined);
  });

  it('asks for a retry when the suppression could not be stored', async () => {
    upsert.mockResolvedValue({ error: { message: 'timeout' } });
    expect((await POST(signedRequest(complaint))).status).toBe(500);
  });

  it('stores the suppression and answers 200 otherwise', async () => {
    expect((await POST(signedRequest(complaint))).status).toBe(200);
    expect(upsert.mock.calls[0]?.[0]).toEqual([{ email: 'a@example.com', reason: 'complaint' }]);
  });

  it('does not suppress on a transient bounce', async () => {
    const event = { type: 'email.bounced', data: { to: 'a@example.com', bounce: { type: 'Transient' } } };
    expect((await POST(signedRequest(event))).status).toBe(200);
    expect(upsert).not.toHaveBeenCalled();
  });
});
