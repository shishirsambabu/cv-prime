/** The most bullets the rewriter handles in one request. */
export const MAX_REWRITE_BULLETS = 12;

/** The non-empty lines of a pasted block, without list markers' surrounding space. */
export function bulletLines(text: string): string[] {
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}

/** The lines the rewriter will actually work on. */
export function firstBullets(text: string): string[] {
  return bulletLines(text).slice(0, MAX_REWRITE_BULLETS);
}

/** Longest single bullet the editor's AI rewrite panel sends to /api/ai-suggest. */
export const MAX_SUGGEST_BULLET_LENGTH = 3_000;

/**
 * A line without its list marker ("- ", "• ", "1. ", "2) "). A number that opens
 * the text itself ("40% fewer tickets", "3 engineers mentored") is kept.
 */
export function stripListMarker(line: string): string {
  return line.replace(/^\s*(?:[-–—*•●▪◦‣·]\s*|\d{1,2}[.)](?=\s|[A-Za-z])\s*)+/, '').trim();
}
