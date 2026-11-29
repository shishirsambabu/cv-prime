import { roles, roleMap } from '@/lib/roleData';
import type { RoleData } from '@/lib/roleData';
import { atsGuideDataMap } from '@/lib/atsGuideData';

/**
 * Skills-for-resume programmatic cluster.
 *
 * Everything here is derived from the curated role profiles (roleData) and ATS
 * keyword profiles (atsGuideData), so the per-role pages stay in sync with the
 * rest of the role cluster and never invent skills that are not in our data.
 */

export type SkillFamily =
  | 'tech'
  | 'data'
  | 'design'
  | 'finance'
  | 'sales'
  | 'marketing'
  | 'people'
  | 'healthcare'
  | 'education'
  | 'operations'
  | 'management';

const FAMILY_RULES: Array<{ family: SkillFamily; match: RegExp }> = [
  { family: 'data', match: /data|analytics|artificial intelligence/i },
  { family: 'design', match: /design|creative|architecture/i },
  { family: 'finance', match: /financ|bank|accounting/i },
  { family: 'sales', match: /sales|business development|saas/i },
  { family: 'marketing', match: /marketing|content/i },
  { family: 'people', match: /human resources/i },
  { family: 'healthcare', match: /health|pharma/i },
  { family: 'education', match: /education/i },
  { family: 'operations', match: /^engineering|operations|supply chain|logistics|manufacturing|infrastructure/i },
  { family: 'management', match: /product management|project management|consulting/i },
  { family: 'tech', match: /technology|saas|engineering|erp|electronics|networking/i },
];

export function skillFamilyFor(industry: string): SkillFamily {
  return FAMILY_RULES.find((rule) => rule.match.test(industry))?.family ?? 'management';
}

/** Role-relevant soft skills, phrased the way recruiters write them in Indian JDs. */
export const softSkillsByFamily: Record<SkillFamily, string[]> = {
  tech: ['Technical communication', 'Code review & mentoring', 'Cross-functional collaboration', 'Ownership & on-call accountability', 'Problem decomposition'],
  data: ['Data storytelling', 'Stakeholder communication', 'Business acumen', 'Structured problem-solving', 'Presenting to non-technical audiences'],
  design: ['User empathy', 'Design critique & feedback', 'Visual communication', 'Stakeholder presentation', 'Collaboration with engineering'],
  finance: ['Attention to detail', 'Regulatory judgement', 'Client communication', 'Deadline management (month-end / quarter-end)', 'Integrity & confidentiality'],
  sales: ['Negotiation', 'Client relationship management', 'Objection handling', 'Target ownership', 'Resilience under quota pressure'],
  marketing: ['Copywriting & messaging', 'Campaign planning', 'Data-driven decision making', 'Cross-team coordination', 'Brand judgement'],
  people: ['Employee relations', 'Conflict resolution', 'Confidentiality', 'Stakeholder management', 'Empathetic communication'],
  healthcare: ['Patient communication', 'Ethical judgement', 'Documentation discipline', 'Composure under pressure', 'Multidisciplinary teamwork'],
  education: ['Classroom communication', 'Lesson planning', 'Parent & stakeholder engagement', 'Patience & adaptability', 'Mentoring'],
  operations: ['Vendor management', 'Process discipline', 'Team leadership on the floor', 'Escalation handling', 'Cost-conscious decision making'],
  management: ['Stakeholder management', 'Prioritisation', 'Executive communication', 'Decision-making with incomplete data', 'Leading without authority'],
};

/** Case-insensitive normalisation so "SQL" and "sql" count as one skill. */
function norm(skill: string): string {
  return skill.trim().toLowerCase();
}

/**
 * Cross-role frequency: how many of the role profiles list each key skill.
 * This is CV Prime's own dataset — citable as "X appears in N of M role profiles".
 */
const skillFrequency: Map<string, number> = (() => {
  const freq = new Map<string, number>();
  for (const role of roles) {
    const unique = new Set(role.keySkills.map(norm));
    for (const skill of unique) freq.set(skill, (freq.get(skill) ?? 0) + 1);
  }
  return freq;
})();

export const totalRoleProfiles = roles.length;

export function skillRoleCount(skill: string): number {
  return skillFrequency.get(norm(skill)) ?? 0;
}

export interface RoleSkillsProfile {
  role: RoleData;
  family: SkillFamily;
  /** Core hard skills from the curated role profile. */
  coreSkills: string[];
  /** Extra ATS keywords recruiters screen for that are not already in coreSkills. */
  atsExtras: string[];
  softSkills: string[];
  /** Core skills that are rare across roles — the differentiators for this role. */
  differentiators: string[];
  /** Core skills shared with many other roles — transferable. */
  transferable: string[];
  /** Other roles that share the most key skills with this one. */
  relatedRoles: Array<{ slug: string; displayTitle: string; shared: string[] }>;
  faqs: Array<{ q: string; a: string }>;
}

export const skillsRoleSlugs: string[] = roles.map((r) => r.slug);

function joinList(items: string[]): string {
  if (items.length <= 1) return items.join('');
  return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;
}

export function getRoleSkillsProfile(slug: string): RoleSkillsProfile | null {
  const role = roleMap.get(slug);
  if (!role) return null;

  const family = skillFamilyFor(role.industry);
  const coreSkills = Array.from(new Map(role.keySkills.map((s) => [norm(s), s])).values());
  const coreSet = new Set(coreSkills.map(norm));
  const ats = atsGuideDataMap[slug];
  const atsExtras = (ats?.atsKeywords ?? [])
    .filter((kw) => !coreSet.has(norm(kw)) && norm(kw) !== norm(role.displayTitle))
    .slice(0, 14);

  const ranked = [...coreSkills].sort((a, b) => skillRoleCount(a) - skillRoleCount(b));
  const differentiators = ranked.filter((s) => skillRoleCount(s) <= 2).slice(0, 5);
  const transferable = [...coreSkills]
    .filter((s) => skillRoleCount(s) >= 3)
    .sort((a, b) => skillRoleCount(b) - skillRoleCount(a))
    .slice(0, 5);

  const relatedRoles = roles
    .filter((r) => r.slug !== slug)
    .map((r) => ({
      slug: r.slug,
      displayTitle: r.displayTitle,
      shared: r.keySkills.filter((s) => coreSet.has(norm(s))),
    }))
    .filter((r) => r.shared.length > 0)
    .sort((a, b) => b.shared.length - a.shared.length || a.displayTitle.localeCompare(b.displayTitle))
    .slice(0, 6);

  const softSkills = softSkillsByFamily[family];
  const titleLower = role.displayTitle.toLowerCase();
  const top3 = coreSkills.slice(0, 3);

  const faqs: Array<{ q: string; a: string }> = [
    {
      q: `What skills should I put on a ${titleLower} resume?`,
      a: `Lead with the hard skills recruiters screen for most in ${titleLower} job descriptions in India: ${joinList(coreSkills)}. Add the ATS keywords from the specific JD you are targeting${atsExtras.length ? ` (commonly ${joinList(atsExtras.slice(0, 4))})` : ''}, then 2–4 role-relevant soft skills such as ${joinList(softSkills.slice(0, 2).map((s) => s.toLowerCase()))}. Only list skills you can defend in an interview.`,
    },
    {
      q: `What are the top 3 skills for a ${titleLower}?`,
      a: `In CV Prime's ${titleLower} role profile the first-priority skills are ${joinList(top3)}. Make sure each appears in your Skills section and in at least one experience bullet with a measurable outcome — ATS tools weight skills higher when they appear in context, not only in a list.`,
    },
    {
      q: `How many skills should a ${titleLower} resume list?`,
      a: `10–18 skills grouped into 3–4 labelled categories works for most ${titleLower} resumes. Freshers can list 8–12. Listing 30+ tools signals padding and dilutes the keywords that actually match the job description.`,
    },
    {
      q: `Which ${titleLower} skills are transferable to other roles?`,
      a: transferable.length
        ? `${joinList(transferable)} ${transferable.length === 1 ? 'is' : 'are'} shared with several other roles in our ${totalRoleProfiles}-role dataset${relatedRoles.length ? `, which makes ${joinList(relatedRoles.slice(0, 3).map((r) => r.displayTitle))} realistic adjacent moves` : ''}. Highlight these when changing roles and reframe your bullets around outcomes the new role cares about.`
        : `Most ${titleLower} skills are specialist. The transferable layer is the soft skills — ${joinList(softSkills.slice(0, 3).map((s) => s.toLowerCase()))} — plus any tools (Excel, SQL, project tooling) you used to deliver results.`,
    },
    {
      q: `Should I put soft skills on a ${titleLower} resume?`,
      a: `Yes, but sparingly and specifically. For ${titleLower} roles, ${joinList(softSkills.slice(0, 3).map((s) => s.toLowerCase()))} carry weight. Prove them in bullets ("Presented weekly results to the leadership team") rather than listing generic traits like "hardworking" or "team player".`,
    },
  ];

  return { role, family, coreSkills, atsExtras, softSkills, differentiators, transferable, relatedRoles, faqs };
}
