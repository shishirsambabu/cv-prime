import { countryResumeGuides, countryResumeMap, countryResumeSlugs } from '@/lib/countryResumeData';
import sitemap from '@/app/sitemap';

describe('countryResumeData', () => {
  it('has unique, URL-safe slugs', () => {
    expect(new Set(countryResumeSlugs).size).toBe(countryResumeSlugs.length);
    for (const slug of countryResumeSlugs) expect(slug).toMatch(/^[a-z0-9-]+$/);
    expect(countryResumeMap.size).toBe(countryResumeGuides.length);
  });

  it('gives every guide enough unique content for an indexable page', () => {
    for (const guide of countryResumeGuides) {
      expect(guide.shortAnswer.length).toBeGreaterThan(120);
      expect(guide.faqs.length).toBeGreaterThanOrEqual(3);
      expect(guide.quickRules.length).toBeGreaterThanOrEqual(4);
      expect(guide.removeFromIndianResume.length).toBeGreaterThanOrEqual(3);
      expect(guide.localTips.length).toBeGreaterThanOrEqual(3);
    }
    const answers = countryResumeGuides.map((g) => g.shortAnswer);
    expect(new Set(answers).size).toBe(answers.length);
  });

  it('does not duplicate the dedicated Gulf guide', () => {
    for (const slug of ['uae', 'saudi-arabia', 'qatar', 'gulf']) {
      expect(countryResumeMap.has(slug)).toBe(false);
    }
  });

  it('submits every country page to the sitemap', () => {
    const urls = sitemap().map((entry) => entry.url);
    for (const slug of countryResumeSlugs) {
      expect(urls).toContain(`https://cv-prime.in/resume-format/${slug}`);
    }
  });
});
