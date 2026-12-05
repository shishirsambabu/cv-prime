import { roles } from '@/lib/roleData';
import { coverLetterMap } from '@/lib/coverLetterData';

describe('coverLetterMap', () => {
  it('has a cover letter guide for every role in roleData (no orphan or 404 role pages)', () => {
    const missing = roles.map((r) => r.slug).filter((slug) => !(slug in coverLetterMap));
    expect(missing).toEqual([]);
  });

  it('only contains slugs that exist in roleData', () => {
    const roleSlugs = new Set(roles.map((r) => r.slug));
    const unknown = Object.keys(coverLetterMap).filter((slug) => !roleSlugs.has(slug));
    expect(unknown).toEqual([]);
  });

  it.each(Object.entries(coverLetterMap))('%s has complete, non-empty content', (_slug, data) => {
    expect(data.dos.length).toBeGreaterThanOrEqual(3);
    expect(data.donts.length).toBeGreaterThanOrEqual(3);
    expect(data.keyPoints.length).toBeGreaterThanOrEqual(3);
    expect(data.sampleOpening.trim().length).toBeGreaterThan(50);
    expect(data.sampleBody.trim().length).toBeGreaterThan(100);
    expect(data.sampleClosing.trim().length).toBeGreaterThan(30);
    expect(data.faqs.length).toBeGreaterThanOrEqual(2);
    data.faqs.forEach((faq) => {
      expect(faq.q.trim()).not.toBe('');
      expect(faq.a.trim()).not.toBe('');
    });
  });

  it('has unique sample openings (no duplicated boilerplate across roles)', () => {
    const openings = Object.values(coverLetterMap).map((d) => d.sampleOpening);
    expect(new Set(openings).size).toBe(openings.length);
  });
});
