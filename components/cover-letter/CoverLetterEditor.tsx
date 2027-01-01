'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  clearUnconfirmedDraft,
  getSavedLetter,
  getUnconfirmedDraft,
  rememberSavedLetter,
  setLetterDirty,
  setUnconfirmedDraft,
} from '@/lib/coverLetterDraft';

interface CoverLetterEditorProps {
  coverLetterId: string;
  initialContent: string;
  /** Server time (ms) at which `initialContent` was read. */
  loadedAt: number;
}

type SaveState = 'idle' | 'saving' | 'saved' | 'error' | 'expired' | 'missing' | 'limited';

const saveMessages: Record<Exclude<SaveState, 'idle' | 'saving' | 'saved'>, string> = {
  error: 'Could not save your changes. Check your connection and try again.',
  expired: 'Your session has expired. Copy your text, sign in again, then save.',
  missing: 'This cover letter no longer exists, so it cannot be saved. Copy your text to keep it.',
  limited: 'You have saved this letter many times in the last hour. Wait a few minutes, then save again.',
};

function patchLetter(id: string, content: string, keepalive = false): Promise<Response> {
  return fetch(`/api/cover-letter/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ content }),
    ...(keepalive ? { keepalive: true } : {}),
  });
}

/** The server's time for a save, comparable with the page's `loadedAt`. */
async function readSavedAt(response: Response): Promise<number> {
  try {
    const payload = (await response.json()) as { savedAt?: unknown };
    if (typeof payload.savedAt === 'number') return payload.savedAt;
  } catch {
    // Fall through: the save itself succeeded.
  }
  return Date.now();
}

// Browsers refuse keepalive bodies over 64KiB; a letter is at most 20,000
// characters, which can exceed that in scripts such as Hindi or Tamil.
const KEEPALIVE_MAX_CHARS = 15_000;

/**
 * The cover letter page used to render the draft in a bare, uncontrolled
 * <textarea> under the heading "Editable draft". It was editable, but nothing
 * read the edits back: there was no save and no copy, so every change was
 * discarded on reload or navigation without a word. This component owns the
 * text, saves it, warns before unsaved edits are thrown away, and gives the
 * user a way to take the letter out of the app.
 */
export function CoverLetterEditor({
  coverLetterId,
  initialContent,
  loadedAt,
}: CoverLetterEditorProps): JSX.Element {
  const [content, setContent] = useState(initialContent);
  const [savedContent, setSavedContent] = useState(initialContent);
  const [saveState, setSaveState] = useState<SaveState>('idle');
  const [copied, setCopied] = useState(false);
  const copiedTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const isDirty = content !== savedContent;
  // Read when the editor unmounts, where state from the last render is needed.
  const latest = useRef({ content, isDirty, saveState });
  latest.current = { content, isDirty, saveState };
  const restoredFor = useRef<string | null>(null);
  const pendingSave = useRef<Promise<void>>(Promise.resolve());

  // On browser Back the router shows its own older copy of this page, whose
  // text predates saves made since; saving again from it would overwrite them.
  // Prefer what this tab last saved over a page read before that save, and
  // bring back edits not confirmed as saved when the letter was last left. In
  // an effect, not the initial state, so that the first client render still
  // matches the server's HTML.
  useEffect(() => {
    // Once per letter: running again would replace text on screen.
    if (restoredFor.current === coverLetterId) return;
    restoredFor.current = coverLetterId;
    const saved = getSavedLetter(coverLetterId);
    if (saved && saved.savedAt >= loadedAt) {
      setSavedContent(saved.content);
      setContent(saved.content);
    }
    const draft = getUnconfirmedDraft(coverLetterId);
    if (draft !== undefined) {
      // On screen again, so forgotten here: if the user undoes these edits,
      // they must not return on the next visit. Leaving unsaved re-adds them.
      clearUnconfirmedDraft(coverLetterId);
      setContent(draft);
    }
  }, [coverLetterId, loadedAt]);

  useEffect(() => {
    setLetterDirty(coverLetterId, isDirty);
    return () => setLetterDirty(coverLetterId, false);
  }, [coverLetterId, isDirty]);

  // Leaving inside the app (a link, browser Back) unmounts this component
  // without a beforeunload event, which used to drop unsaved edits silently.
  // Save them on the way out, as the CV editor does.
  useEffect(
    () => () => {
      const { content: text, isDirty: dirty, saveState: state } = latest.current;
      if (!dirty || state === 'missing') {
        return;
      }
      setUnconfirmedDraft(coverLetterId, text);
      // After any save still in flight, so an older one cannot land last.
      void pendingSave.current
        .then(() => patchLetter(coverLetterId, text, text.length <= KEEPALIVE_MAX_CHARS))
        .then(async (response) => {
          if (response.ok) {
            rememberSavedLetter(coverLetterId, text, await readSavedAt(response));
            clearUnconfirmedDraft(coverLetterId, text);
          }
        })
        .catch(() => {
          // Kept as an unconfirmed draft; reopening the letter restores it.
        });
    },
    [coverLetterId]
  );

  useEffect(() => {
    if (!isDirty) {
      return;
    }

    const warn = (event: BeforeUnloadEvent): void => {
      event.preventDefault();
      event.returnValue = '';
    };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [isDirty]);

  useEffect(
    () => () => {
      if (copiedTimer.current) {
        clearTimeout(copiedTimer.current);
      }
    },
    []
  );

  function handleSave(): void {
    pendingSave.current = save();
  }

  async function save(): Promise<void> {
    // Captured before the request: the user can keep typing while it is in
    // flight, and only what was actually sent may be marked as saved.
    const sent = content;
    setSaveState('saving');

    try {
      const response = await patchLetter(coverLetterId, sent);

      if (response.ok) {
        setSavedContent(sent);
        setSaveState('saved');
        clearUnconfirmedDraft(coverLetterId);
        rememberSavedLetter(coverLetterId, sent, await readSavedAt(response));
        return;
      }

      setSaveState(
        response.status === 401
          ? 'expired'
          : response.status === 404
            ? 'missing'
            : response.status === 429
              ? 'limited'
              : 'error'
      );
    } catch {
      setSaveState('error');
    }
  }

  async function handleCopy(): Promise<void> {
    try {
      await navigator.clipboard.writeText(content);
    } catch {
      // Clipboard API unavailable (insecure context, permission denied):
      // select the text so the user can copy it with the keyboard.
      textareaRef.current?.focus();
      textareaRef.current?.select();
      return;
    }

    setCopied(true);
    if (copiedTimer.current) {
      clearTimeout(copiedTimer.current);
    }
    copiedTimer.current = setTimeout(() => setCopied(false), 2000);
  }

  const status =
    saveState === 'saving'
      ? 'Saving...'
      : isDirty
        ? 'Unsaved changes'
        : saveState === 'saved'
          ? 'Saved'
          : '';

  return (
    <article className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <label htmlFor="cover-letter-content" className="font-display text-2xl font-bold">
          Editable draft
        </label>
        <div className="flex flex-wrap items-center gap-2">
          <span role="status" className="text-sm font-semibold text-slate-500">
            {status}
          </span>
          <Button type="button" variant="outline" size="sm" onClick={handleCopy}>
            {copied ? <Check className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
            {copied ? 'Copied' : 'Copy text'}
          </Button>
          <Button
            type="button"
            size="sm"
            onClick={handleSave}
            disabled={!isDirty || saveState === 'saving'}
          >
            <Save className="mr-2 h-4 w-4" />
            Save changes
          </Button>
        </div>
      </div>

      {saveState === 'error' ||
      saveState === 'expired' ||
      saveState === 'missing' ||
      saveState === 'limited' ? (
        <p
          role="alert"
          className="mt-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700"
        >
          {saveMessages[saveState]}
        </p>
      ) : null}

      <textarea
        ref={textareaRef}
        id="cover-letter-content"
        value={content}
        maxLength={20000}
        onChange={(event) => setContent(event.target.value)}
        className="mt-5 min-h-[520px] w-full rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm leading-7 text-slate-700 outline-none transition focus:border-cyan-500"
      />
    </article>
  );
}
