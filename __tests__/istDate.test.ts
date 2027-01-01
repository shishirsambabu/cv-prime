import { formatIstDate } from '@/lib/istDate';

describe('formatIstDate', () => {
  it('uses the Indian calendar day, not the UTC one', () => {
    expect(formatIstDate('2026-12-31T18:29:59Z')).toBe('31 December 2026');
    expect(formatIstDate('2026-12-31T18:30:00Z')).toBe('1 January 2027');
  });

  it('returns null for something that is not a date', () => {
    expect(formatIstDate('soon')).toBeNull();
  });
});
