import { roleSlugs } from '@/lib/roleData';
import { coverLetterMap } from '@/lib/coverLetterData';

describe('coverLetterMap', () => {
  it('covers every role so /cover-letter-examples/[role] never 404s from cross-links', () => {
    expect(roleSlugs.filter((slug) => !(slug in coverLetterMap))).toEqual([]);
  });

  it('gives every role a complete, FAQ-bearing guide', () => {
    for (const [slug, data] of Object.entries(coverLetterMap)) {
      expect({ slug, ok: data.dos.length >= 3 && data.donts.length >= 3 && data.faqs.length >= 2 }).toEqual({ slug, ok: true });
      expect(data.sampleOpening.length).toBeGreaterThan(50);
    }
  });
});
