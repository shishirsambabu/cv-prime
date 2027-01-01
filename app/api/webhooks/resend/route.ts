import { createHmac, timingSafeEqual } from 'crypto';
import { NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';

export const runtime = 'nodejs';

/** Verify a Svix-signed Resend webhook without pulling in the svix SDK. */
function verifySvix(headers: Headers, body: string): boolean {
  const secret = process.env.RESEND_WEBHOOK_SECRET;
  if (!secret) return false;
  const id = headers.get('svix-id');
  const timestamp = headers.get('svix-timestamp');
  const signatureHeader = headers.get('svix-signature');
  if (!id || !timestamp || !signatureHeader) return false;

  // Replay protection: a signature stays valid forever, so without a freshness
  // window anyone who ever observes one signed request can replay it — e.g.
  // re-firing a bounce event to permanently suppress a customer's address.
  const sentAt = Number(timestamp);
  if (!Number.isFinite(sentAt) || Math.abs(Date.now() / 1000 - sentAt) > 300) {
    return false;
  }

  const key = Buffer.from(secret.replace(/^whsec_/, ''), 'base64');
  const signed = `${id}.${timestamp}.${body}`;
  const expected = createHmac('sha256', key).update(signed).digest('base64');

  // Header format: "v1,<sig> v1,<sig2>" — accept if any version matches.
  return signatureHeader.split(' ').some((part) => {
    const sig = part.includes(',') ? part.split(',')[1] : part;
    if (!sig) return false;
    try {
      const a = Buffer.from(sig);
      const b = Buffer.from(expected);
      return a.length === b.length && timingSafeEqual(a, b);
    } catch {
      return false;
    }
  });
}

interface ResendEvent {
  type: string;
  data?: {
    email_id?: string;
    to?: string | string[];
    // Resend classifies bounces: 'Permanent' | 'Transient' | 'Undetermined'.
    bounce?: { type?: string; subType?: string };
  };
}

/** Returns false when the address could not be stored. */
async function suppress(
  admin: NonNullable<ReturnType<typeof createAdminClient>>,
  email: string,
  reason: string
): Promise<boolean> {
  const { error } = await admin
    .from('email_suppressions')
    .upsert([{ email: email.toLowerCase(), reason }] as never, { onConflict: 'email', ignoreDuplicates: true });
  if (error) {
    console.error('[resend-webhook] failed to store suppression:', error.message);
  }
  return !error;
}

export async function POST(req: Request): Promise<NextResponse> {
  const body = await req.text();
  if (!verifySvix(req.headers, body)) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
  }

  let event: ResendEvent;
  try {
    event = JSON.parse(body) as ResendEvent;
  } catch {
    return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
  }

  const admin = createAdminClient();
  if (!admin) {
    return NextResponse.json({ error: 'NO_ADMIN' }, { status: 500 });
  }

  const messageId = event.data?.email_id ?? null;
  const to = Array.isArray(event.data?.to) ? event.data?.to?.[0] : event.data?.to;
  const now = new Date().toISOString();

  const patch: Record<string, string> = {};
  let suppressed = true;
  switch (event.type) {
    case 'email.sent':
      patch.status = 'sent';
      patch.sent_at = now;
      break;
    case 'email.delivered':
      patch.status = 'delivered';
      patch.delivered_at = now;
      break;
    case 'email.bounced': {
      patch.status = 'bounced';
      patch.bounced_at = now;
      // Only a PERMANENT bounce justifies suppression. A transient bounce (a
      // full mailbox, a temporary server error) would otherwise cut the address
      // off from ALL future mail — including purchase receipts — forever.
      const bounceType = event.data?.bounce?.type;
      if (to && bounceType === 'Permanent') {
        suppressed = await suppress(admin, to, 'hard_bounce');
      }
      break;
    }
    case 'email.complained':
      patch.status = 'complained';
      if (to) suppressed = await suppress(admin, to, 'complaint');
      break;
    case 'email.clicked':
      patch.clicked_at = now;
      break;
    default:
      return NextResponse.json({ ok: true, ignored: event.type });
  }

  if (messageId && Object.keys(patch).length > 0) {
    await admin.from('email_messages').update(patch as never).eq('provider_message_id', messageId);
  }

  // Answering 200 after a failed write means Resend never sends the event
  // again, and someone who reported our mail as spam keeps receiving it.
  if (!suppressed) {
    return NextResponse.json({ error: 'SUPPRESSION_FAILED' }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
