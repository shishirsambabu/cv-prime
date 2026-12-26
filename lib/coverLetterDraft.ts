/**
 * What this tab knows about cover letters beyond the page currently mounted.
 *
 * In-app navigation never unloads the document, so the letter editor's
 * `beforeunload` warning does not run for it. This module lets the nav links
 * see that a letter has unsaved edits (lib/confirmLeaveIfDirty.ts), and keeps
 * edits that could not be confirmed as saved on the way out so that reopening
 * the letter brings them back.
 */

let dirtyLetterId: string | null = null;

/** Edits sent as the editor unmounted that the server has not confirmed. */
const unconfirmedDrafts = new Map<string, string>();

export function setLetterDirty(id: string, dirty: boolean): void {
  if (dirty) {
    dirtyLetterId = id;
  } else if (dirtyLetterId === id) {
    dirtyLetterId = null;
  }
}

export function hasUnsavedLetter(): boolean {
  return dirtyLetterId !== null;
}

export function getUnconfirmedDraft(id: string): string | undefined {
  return unconfirmedDrafts.get(id);
}

export function setUnconfirmedDraft(id: string, content: string): void {
  unconfirmedDrafts.set(id, content);
}

/**
 * Forgets the draft, or only if it is still `content`: a slow save must not
 * discard newer edits kept after it was sent.
 */
export function clearUnconfirmedDraft(id: string, content?: string): void {
  if (content === undefined || unconfirmedDrafts.get(id) === content) {
    unconfirmedDrafts.delete(id);
  }
}

/** The text this tab last saved for each letter, and the server's time for it. */
const savedLetters = new Map<string, { content: string; savedAt: number }>();

export function rememberSavedLetter(id: string, content: string, savedAt: number): void {
  savedLetters.set(id, { content, savedAt });
}

export function getSavedLetter(id: string): { content: string; savedAt: number } | undefined {
  return savedLetters.get(id);
}
