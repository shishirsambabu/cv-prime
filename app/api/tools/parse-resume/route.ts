import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { extractCVTextFromFile } from '@/lib/cvFileParser';
import { rateLimit } from '@/lib/rateLimit';

const MAX_BYTES = 4 * 1024 * 1024; // 4 MB — safely below Vercel's 4.5 MB request limit

/**
 * Extracts plain text from an uploaded resume (PDF / DOCX / TXT) so the
 * BYOK AI tools can offer file upload instead of paste. Reuses the same
 * parser as the main AI workflow. Requires auth (the tools do anyway);
 * no AI key or tokens involved.
 */
export async function POST(req: Request): Promise<NextResponse> {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // No AI tokens are spent here, but PDF/DOCX extraction is CPU-bound, so
  // cap it like every other route to prevent a signed-in user from hammering it.
  const limited = await rateLimit(user.id, 'parse-resume', 30, '1h');
  if (limited) {
    return NextResponse.json(
      { error: 'RATE_LIMITED', message: 'Too many file uploads this hour. Wait a moment or paste your CV text.' },
      { status: 429 }
    );
  }

  const formData = await req.formData().catch(() => null);
  const file = formData?.get('file');
  if (!(file instanceof File) || file.size === 0) {
    return NextResponse.json(
      { error: 'NO_FILE', message: 'Choose a non-empty PDF, DOCX, or TXT file.' },
      { status: 400 }
    );
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json(
      { error: 'TOO_LARGE', message: 'That file exceeds the 4 MB limit. Export a smaller PDF or paste your CV text.' },
      { status: 400 }
    );
  }

  try {
    const text = await extractCVTextFromFile(file);
    if (!text || text.trim().length < 20) {
      return NextResponse.json({ error: 'EMPTY', message: 'Could not read enough text from that file.' }, { status: 422 });
    }
    return NextResponse.json({ text });
  } catch (error) {
    if (error instanceof Error && error.message === 'CV_FILE_UNSUPPORTED') {
      return NextResponse.json(
        { error: 'CV_FILE_UNSUPPORTED', message: 'Upload a PDF, DOCX or TXT file. Save an older .doc file as .docx first.' },
        { status: 400 }
      );
    }
    return NextResponse.json({ error: 'PARSE_FAILED', message: 'Could not read that file. Try a PDF, DOCX, or paste the text.' }, { status: 500 });
  }
}
