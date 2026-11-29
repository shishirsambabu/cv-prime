import { roles } from '@/lib/roleData';
import { getRoleSkillsProfile, skillFamilyFor, skillRoleCount, skillsRoleSlugs, totalRoleProfiles } from '@/lib/skillsData';

describe('skillsData', () => {
  it('builds a profile for every role in the role cluster', () => {
    expect(skillsRoleSlugs).toHaveLength(roles.length);
    for (const slug of skillsRoleSlugs) {
      const profile = getRoleSkillsProfile(slug);
      expect(profile).not.toBeNull();
      expect(profile?.coreSkills.length).toBeGreaterThan(0);
      expect(profile?.softSkills.length).toBeGreaterThan(0);
      expect(profile?.faqs.length).toBeGreaterThanOrEqual(5);
    }
  });

  it('returns null for unknown roles', () => {
    expect(getRoleSkillsProfile('not-a-role')).toBeNull();
  });

  it('does not repeat core skills in the ATS extras', () => {
    for (const slug of skillsRoleSlugs) {
      const p = getRoleSkillsProfile(slug);
      if (!p) continue;
      const core = new Set(p.coreSkills.map((s) => s.toLowerCase()));
      for (const kw of p.atsExtras) expect(core.has(kw.toLowerCase())).toBe(false);
    }
  });

  it('counts skill frequency across role profiles case-insensitively', () => {
    const sql = skillRoleCount('SQL');
    expect(sql).toBeGreaterThan(1);
    expect(skillRoleCount('sql')).toBe(sql);
    expect(sql).toBeLessThanOrEqual(totalRoleProfiles);
    expect(skillRoleCount('definitely-not-a-skill')).toBe(0);
  });

  it('only links related roles that exist and share a skill', () => {
    const slugs = new Set(skillsRoleSlugs);
    for (const slug of skillsRoleSlugs) {
      for (const r of getRoleSkillsProfile(slug)?.relatedRoles ?? []) {
        expect(slugs.has(r.slug)).toBe(true);
        expect(r.slug).not.toBe(slug);
        expect(r.shared.length).toBeGreaterThan(0);
      }
    }
  });

  it('maps industries to sensible soft-skill families', () => {
    expect(skillFamilyFor('Technology')).toBe('tech');
    expect(skillFamilyFor('Data Science & AI')).toBe('data');
    expect(skillFamilyFor('SaaS & Tech')).toBe('sales');
    expect(skillFamilyFor('Engineering & Manufacturing')).toBe('operations');
    expect(skillFamilyFor('Healthcare & Pharma')).toBe('healthcare');
  });
});
