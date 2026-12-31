/**
 * Dates shown to users are Indian calendar days. The server runs in UTC, so
 * without a time zone anything between midnight and 05:30 IST showed the day
 * before.
 */
export function formatIstDate(value: string | Date): string | null {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Kolkata',
  });
}
