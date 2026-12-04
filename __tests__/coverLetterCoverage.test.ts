import { roleSlugs } from '@/lib/roleData';
import { coverLetterMap } from '@/lib/coverLetterData';

describe('cover letter programmatic pages', () => {
  it('has a cover letter guide for every role so no /cover-letter-examples/[role] link 404s', () => {
    const missing = roleSlugs.filter((slug) => !(slug in coverLetterMap));
    expect(missing).toEqual([]);
  });

  it('only defines guides for real roles', () => {
    const orphans = Object.keys(coverLetterMap).filter((slug) => !roleSlugs.includes(slug));
    expect(orphans).toEqual([]);
  });

  it('gives every guide unique sample copy and complete sections', () => {
    const openings = new Set<string>();
    for (const [slug, data] of Object.entries(coverLetterMap)) {
      expect(data.dos.length).toBeGreaterThanOrEqual(4);
      expect(data.donts.length).toBeGreaterThanOrEqual(4);
      expect(data.keyPoints.length).toBeGreaterThanOrEqual(3);
      expect(data.faqs.length).toBeGreaterThanOrEqual(2);
      expect(openings.has(data.sampleOpening)).toBe(false);
      openings.add(data.sampleOpening);
      expect(data.sampleBody.length).toBeGreaterThan(200);
      expect(slug).toMatch(/^[a-z0-9-]+$/);
    }
  });
});
