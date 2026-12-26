import { roles } from '@/lib/roleData';
import { getRoleSummaryProfile, rolesByFamily, summaryRoleSlugs } from '@/lib/summaryData';

describe('summaryData', () => {
  it('builds four summaries for every role', () => {
    expect(summaryRoleSlugs).toHaveLength(roles.length);
    for (const slug of summaryRoleSlugs) {
      const p = getRoleSummaryProfile(slug);
      expect(p).not.toBeNull();
      expect(p?.examples.map((e) => e.level)).toEqual(['fresher', 'mid', 'senior', 'career-change']);
      expect(p?.faqs.length).toBeGreaterThanOrEqual(5);
    }
  });

  it('returns null for unknown roles', () => {
    expect(getRoleSummaryProfile('not-a-role')).toBeNull();
  });

  it('keeps every summary within a readable length and names the role', () => {
    for (const slug of summaryRoleSlugs) {
      const p = getRoleSummaryProfile(slug);
      if (!p) continue;
      for (const e of p.examples) {
        expect(e.wordCount).toBeGreaterThanOrEqual(25);
        expect(e.wordCount).toBeLessThanOrEqual(80);
        expect(e.text.toLowerCase()).toContain(p.role.displayTitle.toLowerCase());
        expect(e.text).not.toMatch(/undefined|\bnull\b/);
      }
    }
  });

  it('uses bracketed placeholders instead of invented metrics', () => {
    for (const slug of summaryRoleSlugs) {
      const p = getRoleSummaryProfile(slug);
      if (!p) continue;
      for (const e of p.examples) {
        const outsideBrackets = e.text.replace(/\[[^\]]*\]/g, '');
        expect(outsideBrackets).not.toMatch(/\d+\s*%/);
        expect(outsideBrackets).not.toMatch(/₹\s*\d/);
      }
    }
  });

  it('gives every role a distinct mid-level summary', () => {
    const texts = summaryRoleSlugs.map((s) => getRoleSummaryProfile(s)?.examples[1]?.text);
    expect(new Set(texts).size).toBe(texts.length);
  });

  it('groups every role into exactly one family on the hub', () => {
    const total = rolesByFamily().reduce((n, g) => n + g.roles.length, 0);
    expect(total).toBe(roles.length);
  });
});
