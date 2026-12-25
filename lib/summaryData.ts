import { roles, roleMap } from '@/lib/roleData';
import type { RoleData } from '@/lib/roleData';
import { skillFamilyFor, softSkillsByFamily } from '@/lib/skillsData';
import type { SkillFamily } from '@/lib/skillsData';

/**
 * Resume-summary-examples programmatic cluster.
 *
 * Summaries are assembled from the curated role profiles (roleData) plus
 * family-specific achievement phrasing written for this cluster. Every number
 * is a [bracketed placeholder] the reader replaces with their own result — we
 * never present invented metrics as facts.
 */

export type SummaryLevel = 'fresher' | 'mid' | 'senior' | 'career-change';

export interface SummaryExample {
  level: SummaryLevel;
  label: string;
  /** Who this version is for. */
  audience: string;
  text: string;
  wordCount: number;
}

interface FamilyPhrasing {
  /** What people in this family deliver, used as "focused on …". */
  focus: string;
  fresherProof: string;
  midWin: string;
  seniorWin: string;
  seniorLead: string;
  /** Background that commonly transfers into this family. */
  changerFrom: string;
  changerProof: string;
}

const phrasing: Record<SkillFamily, FamilyPhrasing> = {
  tech: {
    focus: 'reliable, well-tested software',
    fresherProof: 'Built [project name], used by [N] users, with clean code reviews and automated tests during a [N]-month internship',
    midWin: 'Cut [p95 latency / build time] by [X]% and shipped [N] production features with [X]% test coverage',
    seniorWin: 'Led the redesign of [system], improving uptime to [99.9]% while serving [N]M requests a day',
    seniorLead: 'mentored [N] engineers and set code-review and on-call standards for the team',
    changerFrom: 'a [non-IT engineering / support] background',
    changerProof: 'Completed [N] end-to-end projects and [certification], automating [process] that saved [N] hours a week',
  },
  data: {
    focus: 'turning raw data into decisions',
    fresherProof: 'Analysed [dataset, N rows] in a capstone project and presented findings that [recommended outcome]',
    midWin: 'Built [N] dashboards and models used by [team] that cut reporting time by [X]% and informed a [₹X] decision',
    seniorWin: 'Owned the analytics roadmap for [business unit], with models that lifted [conversion / retention] by [X]%',
    seniorLead: 'built a team of [N] analysts and set data-quality and experimentation standards',
    changerFrom: 'a [finance / operations / engineering] background',
    changerProof: 'Applied [skill] to [domain] data in [N] portfolio projects, published on [GitHub / Kaggle]',
  },
  design: {
    focus: 'user-centred, well-crafted design',
    fresherProof: 'Delivered [N] portfolio projects from research to final hand-off, including [project] for [client / college]',
    midWin: 'Redesigned [flow / space] that improved [task completion / client satisfaction] by [X]% across [N] projects',
    seniorWin: 'Led design for [product / portfolio] worth [₹X], setting the [design system / brand standards] used by [N] teams',
    seniorLead: 'mentored [N] designers and ran critique and hand-off processes with engineering',
    changerFrom: 'a [marketing / architecture / fine-arts] background',
    changerProof: 'Completed [course / certification] and [N] case studies covering research, wireframes and testing',
  },
  finance: {
    focus: 'accurate, compliant financial work',
    fresherProof: 'Completed [articleship / internship] at [firm], supporting [audit / closing / analysis] for [N] clients',
    midWin: 'Closed books [N] days faster and managed reporting for a [₹X Cr] portfolio with zero audit observations',
    seniorWin: 'Led [FP&A / audit / treasury] for a [₹X Cr] business, improving forecast accuracy to [X]%',
    seniorLead: 'managed a team of [N] and partnered with leadership on budgets, compliance and investor reporting',
    changerFrom: 'a [commerce / operations / sales] background',
    changerProof: 'Earned [CFA Level / certification] and built [N] financial models covering [valuation / budgeting]',
  },
  sales: {
    focus: 'pipeline growth and closed revenue',
    fresherProof: 'Generated [N] qualified leads during a [N]-month internship and handled [N] client calls a day',
    midWin: 'Achieved [X]% of target for [N] consecutive quarters, closing [₹X] in new revenue across [N] accounts',
    seniorWin: 'Grew [region / vertical] revenue from [₹X] to [₹Y] and opened [N] enterprise accounts',
    seniorLead: 'built and coached a team of [N] reps, with forecasting accuracy of [X]%',
    changerFrom: 'a [customer support / retail / marketing] background',
    changerProof: 'Handled [N] customer conversations a month and converted [X]% of enquiries into sales',
  },
  marketing: {
    focus: 'campaigns that drive measurable growth',
    fresherProof: 'Ran [N] social and content campaigns for [college / internship], growing [followers / traffic] by [X]%',
    midWin: 'Grew [organic traffic / leads] by [X]% and reduced cost per lead by [X]% across [channels]',
    seniorWin: 'Owned a [₹X] annual budget and led the [launch / repositioning] that grew [revenue / share] by [X]%',
    seniorLead: 'led a team of [N] across content, performance and brand, plus agency partners',
    changerFrom: 'a [sales / journalism / design] background',
    changerProof: 'Earned [Google / Meta / HubSpot] certifications and ran [N] live campaigns with tracked results',
  },
  people: {
    focus: 'hiring, retaining and developing people',
    fresherProof: 'Supported [N] hiring drives and onboarding for [N] joiners during an internship at [company]',
    midWin: 'Reduced time-to-hire by [X] days and attrition by [X]% for a [N]-employee business unit',
    seniorWin: 'Led HR for [N] employees across [N] locations, rolling out [HRMS / policy] with full compliance',
    seniorLead: 'partnered with leadership on workforce planning, compensation and culture',
    changerFrom: 'a [recruitment agency / operations / admin] background',
    changerProof: 'Managed [N] employee queries a month and completed [SHRM / HR certification]',
  },
  healthcare: {
    focus: 'safe, high-quality patient care',
    fresherProof: 'Completed [N]-month clinical rotations in [departments] at [hospital] with [registration / licence]',
    midWin: 'Cared for [N] patients a shift in [unit] and maintained [X]% documentation-audit compliance',
    seniorWin: 'Led [unit / department] operations for [N] beds, improving [patient-safety / satisfaction] scores by [X]%',
    seniorLead: 'trained [N] staff and led infection-control and quality audits',
    changerFrom: 'a [related clinical / lab / pharma sales] background',
    changerProof: 'Completed [certification / bridging course] and [N] hours of supervised practice',
  },
  education: {
    focus: 'measurable student learning',
    fresherProof: 'Completed [B.Ed / teaching practice] across [N] classes, planning [N] lessons in [subject]',
    midWin: 'Raised [subject] pass rates by [X]% across [N] students and introduced [activity / digital tool]',
    seniorWin: 'Led the [department / grade] of [N] teachers, improving board results by [X]% over [N] years',
    seniorLead: 'mentored new teachers and led curriculum and assessment planning',
    changerFrom: 'an [industry / corporate training] background',
    changerProof: 'Taught [N] learners through [tutoring / training sessions] and earned [CTET / B.Ed / certification]',
  },
  operations: {
    focus: 'efficient, safe and on-time operations',
    fresherProof: 'Completed a [N]-month internship at [plant / site / warehouse], supporting [process] and [N] shift reports',
    midWin: 'Reduced [cost / downtime / delivery time] by [X]% across [N] sites while meeting safety and quality targets',
    seniorWin: 'Ran operations worth [₹X Cr] across [N] locations, improving [OTIF / OEE / margin] by [X]%',
    seniorLead: 'led teams of [N] and managed vendor, budget and compliance relationships',
    changerFrom: 'a [technical / sales / defence] background',
    changerProof: 'Managed [process / team] of [N] and completed [Six Sigma / PMP / certification]',
  },
  management: {
    focus: 'delivering outcomes across teams',
    fresherProof: 'Led [N] college or internship projects end to end, including [project] delivered for [stakeholder]',
    midWin: 'Delivered [N] projects worth [₹X] on time, improving [metric] by [X]% through [method]',
    seniorWin: 'Owned a [₹X Cr] portfolio across [N] teams, driving [revenue / adoption / savings] up [X]%',
    seniorLead: 'built teams of [N] and advised leadership on strategy and prioritisation',
    changerFrom: 'an [engineering / analyst / functional] background',
    changerProof: 'Led [N] cross-functional initiatives and earned [PMP / CSPO / MBA]',
  },
};

function joinList(items: string[]): string {
  if (items.length <= 1) return items.join('');
  return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;
}

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

/** "a"/"an" for a following word — enough for role titles. */
function article(word: string): string {
  return /^[aeiou]/i.test(word) ? 'an' : 'a';
}

export interface RoleSummaryProfile {
  role: RoleData;
  family: SkillFamily;
  examples: SummaryExample[];
  weakExample: string;
  weakReasons: string[];
  formula: string[];
  keywords: string[];
  faqs: Array<{ q: string; a: string }>;
  related: Array<{ slug: string; displayTitle: string }>;
}

export const summaryRoleSlugs: string[] = roles.map((r) => r.slug);

export function getRoleSummaryProfile(slug: string): RoleSummaryProfile | null {
  const role = roleMap.get(slug);
  if (!role) return null;

  const family = skillFamilyFor(role.industry);
  const p = phrasing[family];
  const softList = softSkillsByFamily[family];
  const soft: [string, string, string] = [
    softList[0] ?? 'Clear communication',
    softList[1] ?? 'Stakeholder management',
    softList[2] ?? 'Ownership',
  ];
  const t = role.displayTitle;
  const tl = t.toLowerCase();
  const skills = Array.from(new Set(role.keySkills));
  const s3 = joinList(skills.slice(0, 3));
  const sAlt = joinList(skills.slice(3, 6).length ? skills.slice(3, 6) : skills.slice(0, 2));
  const industry = role.industry.toLowerCase();

  const build = (level: SummaryLevel, label: string, audience: string, text: string): SummaryExample => ({
    level,
    label,
    audience,
    text,
    wordCount: countWords(text),
  });

  const examples: SummaryExample[] = [
    build(
      'fresher',
      'Fresher / entry level',
      'Final-year students, recent graduates and candidates with under 1 year of experience',
      `Entry-level ${t} with hands-on skills in ${s3}, focused on ${p.focus}. ${p.fresherProof}. Ready to contribute to ${article(industry)} ${industry} team, with strengths in ${soft[0].toLowerCase()}.`,
    ),
    build(
      'mid',
      'Mid-level (3–6 years)',
      'Professionals with a few years of experience applying for the next step up',
      `${t} with [N]+ years of experience in ${industry}, skilled in ${s3}. ${p.midWin}. Known for ${soft[0].toLowerCase()} and ${soft[1].toLowerCase()}, with working knowledge of ${sAlt}.`,
    ),
    build(
      'senior',
      'Senior / lead (8+ years)',
      'Senior professionals, team leads and managers',
      `Senior ${t} with [N]+ years of experience across ${industry}. ${p.seniorWin}. Deep expertise in ${s3}; ${p.seniorLead}.`,
    ),
    build(
      'career-change',
      'Career changer',
      `Professionals moving into ${tl} work from another field`,
      `Moving into ${tl} work from ${p.changerFrom}, with practical skills in ${joinList(skills.slice(0, 2))}. ${p.changerProof}. Bring proven ${soft[1].toLowerCase()} and ${soft[2].toLowerCase()} from [previous role].`,
    ),
  ];

  const weakExample = `Hardworking and passionate ${tl} seeking a challenging position in a reputed organisation where I can utilise my skills and grow with the company.`;
  const weakReasons = [
    'Names no skills, so an ATS finds none of the keywords it is screening for',
    'Talks about what you want, not what you offer the employer',
    'No years of experience, scope or measurable result',
    '"Hardworking" and "passionate" are claims every applicant makes — recruiters skip them',
  ];

  const formula = [
    `Title + years: "${t} with [N]+ years in ${industry}"`,
    `Top 2–3 hard skills from the JD: ${s3}`,
    `One measurable result: what changed, by how much, for whom`,
    `Optional: one specific soft skill or specialism (e.g. ${soft[0].toLowerCase()})`,
  ];

  const keywords = skills.slice(0, 8);

  const related = roles
    .filter((r) => r.slug !== slug && skillFamilyFor(r.industry) === family)
    .slice(0, 6)
    .map((r) => ({ slug: r.slug, displayTitle: r.displayTitle }));

  const faqs: Array<{ q: string; a: string }> = [
    {
      q: `What should a ${tl} resume summary include?`,
      a: `A strong ${tl} summary has four parts in 2–4 sentences: your title and years of experience, the 2–3 hard skills the job description asks for most (for ${tl} roles that usually means ${s3}), one measurable result, and optionally a specific strength such as ${soft[0].toLowerCase()}. Leave out objectives, personal details and generic traits.`,
    },
    {
      q: `How long should a ${tl} resume summary be?`,
      a: `Aim for 40–70 words, or 2–4 lines on the page. The ${tl} examples on this page run from ${Math.min(...examples.map((e) => e.wordCount))} to ${Math.max(...examples.map((e) => e.wordCount))} words. Recruiters skim the top of a resume in seconds, so the summary should be readable at a glance.`,
    },
    {
      q: `Should a fresher ${tl} write a summary or an objective?`,
      a: `Use a short summary that leads with skills and proof (projects, internships, certifications) rather than an objective about what you want. If you have no work experience at all, a one-line objective naming the ${tl} role you are targeting is acceptable, followed by your strongest project.`,
    },
    {
      q: `Which keywords should be in a ${tl} summary for ATS?`,
      a: `Use the exact job title from the posting ("${t}") and the hard skills it repeats most — for ${tl} roles commonly ${joinList(keywords.slice(0, 5))}. Match the JD's spelling and only include skills you can defend in an interview.`,
    },
    {
      q: `Can I use AI to write my ${tl} resume summary?`,
      a: `Yes. CV Prime reads the job description you paste, picks the skills it emphasises and drafts a ${tl} summary from your own experience. Replace every bracketed placeholder with real numbers from your work before you send it — never copy a summary verbatim.`,
    },
  ];

  return { role, family, examples, weakExample, weakReasons, formula, keywords, faqs, related };
}

export const summaryFamilyLabels: Record<SkillFamily, string> = {
  tech: 'Technology & engineering',
  data: 'Data & AI',
  design: 'Design & creative',
  finance: 'Finance & accounting',
  sales: 'Sales & business development',
  marketing: 'Marketing & content',
  people: 'HR & people',
  healthcare: 'Healthcare',
  education: 'Education',
  operations: 'Operations & engineering',
  management: 'Product, project & consulting',
};

/** Roles grouped by family, for the hub page directory. */
export function rolesByFamily(): Array<{ family: SkillFamily; label: string; roles: RoleData[] }> {
  const groups = new Map<SkillFamily, RoleData[]>();
  for (const r of roles) {
    const f = skillFamilyFor(r.industry);
    groups.set(f, [...(groups.get(f) ?? []), r]);
  }
  return Array.from(groups.entries()).map(([family, list]) => ({ family, label: summaryFamilyLabels[family], roles: list }));
}
