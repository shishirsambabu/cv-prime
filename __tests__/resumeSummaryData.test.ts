import { roles } from '@/lib/roleData';
import { getRoleSummaryPage, resumeSummaryMap, resumeSummaryRoleSlugs, wordCount } from '@/lib/resumeSummaryData';

describe('resumeSummaryData', () => {
  it('has hand-written summaries for every role in the role cluster', () => {
    expect(resumeSummaryRoleSlugs).toHaveLength(roles.length);
    for (const slug of resumeSummaryRoleSlugs) expect(getRoleSummaryPage(slug)).not.toBeNull();
  });

  it('has no summaries for slugs missing from roleData', () => {
    const roleSlugs = new Set(roles.map((r) => r.slug));
    for (const slug of Object.keys(resumeSummaryMap)) expect(roleSlugs.has(slug)).toBe(true);
  });

  it('returns null for unknown roles', () => {
    expect(getRoleSummaryPage('not-a-role')).toBeNull();
  });

  it('keeps every example a realistic summary length and unique across the cluster', () => {
    const seen = new Set<string>();
    for (const slug of resumeSummaryRoleSlugs) {
      const ex = resumeSummaryMap[slug];
      if (!ex) throw new Error(`missing ${slug}`);
      for (const text of [ex.fresher, ex.experienced, ex.senior]) {
        const words = wordCount(text);
        expect(words).toBeGreaterThanOrEqual(30);
        expect(words).toBeLessThanOrEqual(75);
        expect(seen.has(text)).toBe(false);
        seen.add(text);
      }
      expect(ex.weak.length).toBeGreaterThan(0);
      expect(ex.tip.length).toBeGreaterThan(0);
    }
  });

  it('counts words', () => {
    expect(wordCount('  one two   three ')).toBe(3);
  });
});
