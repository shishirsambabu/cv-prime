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

/**
 * A CV line without a bullet glyph pasted in from Word or a PDF. The templates
 * draw their own bullet, so "• Led a team" came out as "• • Led a team".
 * Deliberately narrower than stripListMarker: a dash or asterisk only counts
 * when a space follows ("-5% churn" is kept), and numbers are never touched.
 * U+F0B7 and U+F0A7 are what Word's Symbol/Wingdings bullets turn into.
 */
export function stripBulletGlyph(line: string): string {
  return line
    .replace(/^\s*(?:[•●▪■◦‣⁃·➢►\uf0b7\uf0a7]\s*|[-–—*](?:\s+|$))+/, '')
    .trim();
}
