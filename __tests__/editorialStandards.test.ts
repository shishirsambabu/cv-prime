import { readFileSync } from 'fs';
import { join } from 'path';
import { editorialFaqs, editorialRules, PUBLISHING_PRINCIPLES_URL } from '@/lib/editorialStandards';

function source(path: string): string {
  return readFileSync(join(process.cwd(), path), 'utf8');
}

describe('editorial standards page', () => {
  it('has rules and FAQs with unique questions', () => {
    expect(editorialRules.length).toBeGreaterThanOrEqual(5);
    const questions = editorialFaqs.map((f) => f.q);
    expect(new Set(questions).size).toBe(questions.length);
  });

  it('is discoverable: sitemap, robots, footer, llms.txt, about page', () => {
    expect(source('app/sitemap.ts')).toContain('/editorial-standards');
    expect(source('app/robots.ts')).toContain("'/editorial-standards'");
    expect(source('components/marketing/MarketingFooter.tsx')).toContain('/editorial-standards');
    expect(source('public/llms.txt')).toContain('/editorial-standards');
    expect(source('public/llm.txt')).toContain('/editorial-standards');
    expect(source('app/(marketing)/about/page.tsx')).toContain('/editorial-standards');
  });

  it('is declared as publishingPrinciples on the Organization and blog Articles', () => {
    expect(PUBLISHING_PRINCIPLES_URL).toBe('https://cv-prime.in/editorial-standards');
    expect(source('app/layout.tsx')).toContain('publishingPrinciples');
    expect(source('app/(marketing)/blog/[slug]/page.tsx')).toContain('publishingPrinciples: PUBLISHING_PRINCIPLES_URL');
  });

  it('does not add a page-level SoftwareApplication block (layout.tsx covers it)', () => {
    expect(source('app/(marketing)/editorial-standards/page.tsx')).not.toContain('SoftwareApplication');
  });
});
