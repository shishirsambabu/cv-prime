/**
 * Title of the print page, which browsers use as the suggested file name when
 * saving it as a PDF (and store as the PDF's own title). Follows the
 * FirstName_LastName_Resume pattern the site recommends to users.
 */
export function exportFileName(personName: string, cvTitle: string | null | undefined): string {
  const words = (value: string): string =>
    value
      .replace(/[\\/:*?"<>|\u0000-\u001f]/g, ' ')
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .join('_')
      .slice(0, 80);

  const name = words(personName);
  return name ? `${name}_Resume` : words(cvTitle ?? '') || 'Resume';
}
