import type { ClipboardEvent } from 'react';
import { stripBulletGlyph } from '@/lib/bulletInput';

/**
 * The comma-separated form of a list copied one item per line, or null when
 * the text is not one. Text that already has commas is left alone: there a
 * line break may just be a wrapped line.
 */
export function lineListToCsv(text: string): string | null {
  if (text.includes(',')) return null;
  const items = text.split(/\r\n?|\n/).map(stripBulletGlyph).filter(Boolean);
  return items.length > 1 ? items.join(', ') : null;
}

/**
 * onPaste for single-line, comma-separated fields. Browsers turn the line
 * breaks of a pasted list into spaces, so "Java / Python / SQL" on three lines
 * became the single skill "Java Python SQL".
 */
export function pasteLineListAsCsv(event: ClipboardEvent<HTMLInputElement>): void {
  const csv = lineListToCsv(event.clipboardData.getData('text/plain'));
  if (csv === null) return;
  event.preventDefault();

  // insertText keeps the browser's own undo (Ctrl+Z) working. It is deprecated
  // but has no replacement for that; fall back to a plain insertion.
  if (typeof document.execCommand === 'function' && document.execCommand('insertText', false, csv)) {
    return;
  }
  const input = event.currentTarget;
  input.setRangeText(
    csv,
    input.selectionStart ?? input.value.length,
    input.selectionEnd ?? input.value.length,
    'end'
  );
  input.dispatchEvent(new Event('input', { bubbles: true }));
}
