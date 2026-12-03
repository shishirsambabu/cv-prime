// Guards the /cover-letter-examples cluster: every role in roleData should have
// cover letter guidance (so the route, sitemap and hub include it), and the hub
// must link to the role pages rather than sending every card to /signup, which
// previously left all role pages without an inbound link from their hub.
import { readFileSync } from 'fs';
import path from 'path';
import { coverLetterMap } from '@/lib/coverLetterData';
import { roleSlugs } from '@/lib/roleData';

describe('coverLetterMap', () => {
  it('covers every role in roleData', () => {
    expect(roleSlugs.filter((slug) => !(slug in coverLetterMap))).toEqual([]);
  });

  it('has complete, non-placeholder content for every role', () => {
    for (const [slug, data] of Object.entries(coverLetterMap)) {
      expect({ slug, dos: data.dos.length >= 4 }).toEqual({ slug, dos: true });
      expect({ slug, donts: data.donts.length >= 4 }).toEqual({ slug, donts: true });
      expect({ slug, keyPoints: data.keyPoints.length >= 3 }).toEqual({ slug, keyPoints: true });
      expect({ slug, faqs: data.faqs.length >= 2 }).toEqual({ slug, faqs: true });
      for (const text of [data.sampleOpening, data.sampleBody, data.sampleClosing]) {
        expect(text.length).toBeGreaterThan(80);
      }
    }
  });

  it('only contains slugs that exist in roleData', () => {
    expect(Object.keys(coverLetterMap).filter((slug) => !roleSlugs.includes(slug))).toEqual([]);
  });
});

describe('/cover-letter-examples hub', () => {
  const source = readFileSync(
    path.join(process.cwd(), 'app/(marketing)/cover-letter-examples/page.tsx'),
    'utf8',
  );

  it('links role cards to the role example pages', () => {
    expect(source).toContain('href={`/cover-letter-examples/${role.slug}`}');
  });

  it('builds the role grid from the data map instead of a hand-written list', () => {
    expect(source).toContain('slug in coverLetterMap');
  });
});
