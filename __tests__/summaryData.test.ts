import { roles } from '@/lib/roleData';
import { getRoleSummaryProfile, summaryRoleSlugs } from '@/lib/summaryData';

describe('summaryData', () => {
  it('builds a profile for every role', () => {
    expect(summaryRoleSlugs).toHaveLength(roles.length);
    for (const slug of summaryRoleSlugs) {
      const p = getRoleSummaryProfile(slug);
      expect(p?.examples).toHaveLength(3);
      expect(p?.faqs.length).toBeGreaterThanOrEqual(4);
    }
  });

  it('gives each role unique summary text and no invented metrics', () => {
    const fresher = summaryRoleSlugs.map((s) => getRoleSummaryProfile(s)?.examples[0]?.text);
    expect(new Set(fresher).size).toBe(fresher.length);
    for (const slug of summaryRoleSlugs) {
      for (const ex of getRoleSummaryProfile(slug)?.examples ?? []) expect(ex.text).toContain('[');
    }
  });

  it('returns null for unknown roles', () => {
    expect(getRoleSummaryProfile('nope')).toBeNull();
  });
});
