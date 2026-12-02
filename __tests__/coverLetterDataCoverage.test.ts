import { roleSlugs } from '@/lib/roleData';
import { coverLetterMap } from '@/lib/coverLetterData';

describe('coverLetterMap coverage', () => {
  it('has a cover letter guide for every role in roleData', () => {
    const missing = roleSlugs.filter((slug) => !(slug in coverLetterMap));
    expect(missing).toEqual([]);
  });

  it('every guide has complete, non-empty content', () => {
    for (const [slug, data] of Object.entries(coverLetterMap)) {
      expect({ slug, ok: data.dos.length >= 3 }).toEqual({ slug, ok: true });
      expect({ slug, ok: data.donts.length >= 3 }).toEqual({ slug, ok: true });
      expect({ slug, ok: data.keyPoints.length >= 3 }).toEqual({ slug, ok: true });
      expect({ slug, ok: data.faqs.length >= 2 }).toEqual({ slug, ok: true });
      expect(data.sampleOpening.length).toBeGreaterThan(80);
      expect(data.sampleBody.length).toBeGreaterThan(200);
      expect(data.sampleClosing.length).toBeGreaterThan(50);
    }
  });

  it('has unique sample openings across roles (no duplicated thin content)', () => {
    const openings = Object.values(coverLetterMap).map((d) => d.sampleOpening);
    expect(new Set(openings).size).toBe(openings.length);
  });
});
