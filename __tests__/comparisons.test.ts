import { existsSync, readdirSync, readFileSync } from 'fs';
import { join } from 'path';
import { comparisonCategories, comparisonPath, comparisons } from '@/lib/comparisons';

const marketingDir = join(process.cwd(), 'app/(marketing)');
const vsPageSlugs = readdirSync(marketingDir)
  .filter((d) => d.startsWith('cv-prime-vs-'))
  .map((d) => d.replace('cv-prime-vs-', ''))
  .sort();

describe('/compare hub data', () => {
  it('lists every cv-prime-vs-* page exactly once', () => {
    const slugs = comparisons.map((c) => c.slug).sort();
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(slugs).toEqual(vsPageSlugs);
  });

  it('only links to comparison pages that exist', () => {
    for (const c of comparisons) {
      expect(existsSync(join(marketingDir, comparisonPath(c.slug).slice(1), 'page.tsx'))).toBe(true);
    }
  });

  it('puts every comparison in a known, non-empty category', () => {
    const ids = comparisonCategories.map((c) => c.id);
    for (const c of comparisons) expect(ids).toContain(c.category);
    for (const id of ids) expect(comparisons.some((c) => c.category === id)).toBe(true);
  });

  it('breadcrumbs on every comparison page point "Compare" at the hub', () => {
    for (const slug of vsPageSlugs) {
      const src = readFileSync(join(marketingDir, `cv-prime-vs-${slug}`, 'page.tsx'), 'utf8');
      expect(src).toContain("name: 'Compare', item: 'https://cv-prime.in/compare'");
    }
  });

  it('is in the sitemap and robots allowlist', () => {
    const sitemap = readFileSync(join(process.cwd(), 'app/sitemap.ts'), 'utf8');
    const robots = readFileSync(join(process.cwd(), 'app/robots.ts'), 'utf8');
    expect(sitemap).toContain('${baseUrl}/compare`');
    expect(robots).toContain("'/compare',");
  });
});
