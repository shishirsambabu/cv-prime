import fs from 'fs';
import path from 'path';
import { roleSlugs } from '@/lib/roleData';
import { coverLetterMap } from '@/lib/coverLetterData';

describe('cover letter programmatic cluster', () => {
  it('has a cover letter guide for every role in roleData', () => {
    const missing = roleSlugs.filter((slug) => !(slug in coverLetterMap));
    expect(missing).toEqual([]);
  });

  it('only contains guides for roles that exist (no orphan data)', () => {
    const orphans = Object.keys(coverLetterMap).filter((slug) => !roleSlugs.includes(slug));
    expect(orphans).toEqual([]);
  });

  it('every guide has complete, non-empty content', () => {
    for (const [slug, data] of Object.entries(coverLetterMap)) {
      expect({ slug, ok: data.dos.length >= 3 }).toEqual({ slug, ok: true });
      expect({ slug, ok: data.donts.length >= 3 }).toEqual({ slug, ok: true });
      expect({ slug, ok: data.keyPoints.length >= 3 }).toEqual({ slug, ok: true });
      expect({ slug, ok: data.faqs.length >= 2 }).toEqual({ slug, ok: true });
      expect(data.sampleOpening.length).toBeGreaterThan(80);
      expect(data.sampleBody.length).toBeGreaterThan(200);
      expect(data.sampleClosing.length).toBeGreaterThan(60);
    }
  });

  it('sample openings are unique across roles (no duplicate thin content)', () => {
    const openings = Object.values(coverLetterMap).map((d) => d.sampleOpening);
    expect(new Set(openings).size).toBe(openings.length);
  });
});

describe('role cross-links do not point at missing pages', () => {
  const read = (rel: string): string => fs.readFileSync(path.join(process.cwd(), rel), 'utf8');

  it('ATS guide only links to salary pages when salary data exists', () => {
    const src = read('app/(marketing)/ats-guide/[role]/page.tsx');
    expect(src).toContain('params.role in salaryDataMap');
  });

  it('cover letter hub links to the role detail pages, not only to signup', () => {
    const src = read('app/(marketing)/cover-letter-examples/page.tsx');
    expect(src).toContain('href={`/cover-letter-examples/${role.slug}`}');
  });
});
