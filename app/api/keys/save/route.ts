import { NextResponse } from 'next/server';
import { z } from 'zod';
import { encryptAPIKey } from '@/lib/crypto';
import { rateLimit } from '@/lib/rateLimit';
import { createClient } from '@/lib/supabase/server';
import { inspectOpenRouterKey } from '@/lib/openrouter';
import type { Database } from '@/types/database.types';

const saveKeySchema = z.object({
  apiKey: z.string().trim().min(20, 'Enter a complete OpenRouter API key.'),
});

export async function POST(req: Request): Promise<NextResponse> {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const limited = await rateLimit(user.id, 'keys-save', 20, '1h');
  if (limited) {
    return NextResponse.json({ error: 'RATE_LIMITED' }, { status: 429 });
  }

  const body = saveKeySchema.safeParse(await req.json().catch(() => ({})));
  if (!body.success) {
    return NextResponse.json(
      {
        error: body.error.flatten(),
        message: body.error.issues[0]?.message ?? 'Enter a complete OpenRouter API key.',
      },
      { status: 400 }
    );
  }

  let keyInfo: Awaited<ReturnType<typeof inspectOpenRouterKey>>;
  try {
    keyInfo = await inspectOpenRouterKey(body.data.apiKey);
  } catch {
    return NextResponse.json(
      {
        error: 'VALIDATION_UNAVAILABLE',
        message: 'Could not reach OpenRouter to check that key. Wait a moment and try again.',
      },
      { status: 502 }
    );
  }

  if (!keyInfo.valid) {
    return NextResponse.json({ error: 'KEY_INVALID' }, { status: 401 });
  }

  if (keyInfo.limitRemaining !== null && keyInfo.limitRemaining <= 0) {
    return NextResponse.json(
      {
        error: 'KEY_LIMIT_ZERO',
        message:
          'OpenRouter verified this key, but its remaining spending limit is $0. Raise the key limit or add OpenRouter credits before saving.',
      },
      { status: 400 }
    );
  }

  let encryptedKey: string;
  try {
    encryptedKey = encryptAPIKey(body.data.apiKey);
  } catch {
    return NextResponse.json(
      {
        error: 'ENCRYPTION_ERROR',
        message: 'Key encryption is temporarily unavailable on the server. Please contact support.',
      },
      { status: 500 }
    );
  }

  const hint = `...${body.data.apiKey.slice(-4)}`;
  const upsertData: Database['public']['Tables']['profiles']['Insert'] = {
    id: user.id,
    openrouter_key_enc: encryptedKey,
    openrouter_key_hint: hint,
  };

  const { data: saved, error } = await supabase
    .from('profiles')
    .upsert(upsertData as never, { onConflict: 'id' })
    .select('openrouter_key_hint')
    .maybeSingle();

  if (error) {
    return NextResponse.json(
      { error: error.message, message: 'Could not save your key. Please try again.' },
      { status: 500 }
    );
  }

  // If RLS or a missing row silently drops the write, the upsert returns no
  // error but nothing persists. Reading the row back guarantees the key was
  // actually stored before we report success to the client.
  const persistedHint = (saved as { openrouter_key_hint: string | null } | null)
    ?.openrouter_key_hint;

  if (!persistedHint) {
    return NextResponse.json(
      {
        error: 'NOT_PERSISTED',
        message: 'Could not verify the saved key on your profile. Please sign out, sign back in, and retry.',
      },
      { status: 500 }
    );
  }

  return NextResponse.json({
    success: true,
    hint: persistedHint,
    isFreeTier: keyInfo.isFreeTier,
    limitRemaining: keyInfo.limitRemaining,
  });
}
