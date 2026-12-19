import { roleMap, roleSlugs } from '@/lib/roleData';
import type { RoleData } from '@/lib/roleData';

export type SummaryLevel = 'fresher' | 'mid' | 'senior';

export interface SummaryExample {
  level: SummaryLevel;
  label: string;
  experience: string;
  text: string;
}

export interface RoleSummaryProfile {
  role: RoleData;
  examples: SummaryExample[];
  formula: string[];
  mistakes: string[];
  faqs: Array<{ q: string; a: string }>;
}

export const summaryRoleSlugs: string[] = roleSlugs;

function list(items: string[], n: number): string {
  const picked = items.slice(0, n);
  if (picked.length <= 1) return picked.join('');
  return `${picked.slice(0, -1).join(', ')} and ${picked[picked.length - 1]}`;
}

/**
 * Summaries use bracketed placeholders (e.g. [X]%) for numbers the candidate must
 * supply — we never invent metrics or employer names on the user's behalf.
 */
export function buildSummaryExamples(role: RoleData): SummaryExample[] {
  const t = role.displayTitle.toLowerCase();
  const core = list(role.keySkills, 3);
  const extra = list(role.keySkills.slice(3), 2) || core;
  const lead = list(role.keySkills, 4);
  return [
    {
      level: 'fresher',
      label: 'Fresher / 0–1 years',
      experience: 'Graduate or internship experience',
      text: `Motivated ${t} graduate with hands-on training in ${core}. Completed [number] academic or internship projects, including [project name] where I [what you did] resulting in [measurable outcome]. Seeking an entry-level ${t} role to apply ${extra} in a fast-moving team.`,
    },
    {
      level: 'mid',
      label: 'Mid-level / 2–6 years',
      experience: '2–6 years of experience',
      text: `${role.displayTitle} with [X] years of experience delivering results with ${lead}. At [company], [achievement with a number, e.g. improved/reduced/grew X by Y%]. Known for [one strength] and comfortable working with cross-functional teams. Looking to take on greater ownership as a ${t}.`,
    },
    {
      level: 'senior',
      label: 'Senior / 7+ years',
      experience: '7+ years or team leadership',
      text: `Senior ${t} with [X]+ years of experience leading ${list(role.keySkills, 3)} work across [industry/domain]. Led [team size] people and delivered [business outcome with a number]. Recognised for [leadership or strategic strength]; seeking a senior ${t} position where I can shape strategy and mentor others.`,
    },
  ];
}

export function getRoleSummaryProfile(slug: string): RoleSummaryProfile | null {
  const role = roleMap.get(slug);
  if (!role) return null;
  const t = role.displayTitle.toLowerCase();
  return {
    role,
    examples: buildSummaryExamples(role),
    formula: [
      `Title + years: open with "${role.displayTitle}" and your years of experience so ATS and recruiters see the match in the first line.`,
      `Top skills: name 2–3 of the skills this role is screened on — ${list(role.keySkills, 4)}.`,
      'One proof point: a single achievement with a real number (percentage, rupees, users, time saved).',
      `Target: close with the kind of ${t} role you want, in one short clause.`,
    ],
    mistakes: [
      `Generic claims like "hard-working team player" that fit any ${t}.`,
      'More than 4 lines — recruiters scan a summary in a few seconds.',
      'First-person pronouns ("I am a…"); write in implied first person.',
      `Leaving out the skills ATS filters on for ${t} roles, such as ${list(role.keySkills, 3)}.`,
    ],
    faqs: [
      {
        q: `How long should a ${t} resume summary be?`,
        a: 'Two to four lines, or roughly 40–70 words. Short enough to scan, long enough to include your title, top skills and one measurable result.',
      },
      {
        q: `What skills should a ${t} summary mention?`,
        a: `Pick two or three from the skills the job description asks for. Common ones for this role include ${list(role.keySkills, 5)}.`,
      },
      {
        q: `Should a fresher ${t} write a summary or an objective?`,
        a: 'Freshers can use a short summary built on projects, internships and training instead of work history. Replace the placeholders in the fresher example with your own facts.',
      },
      {
        q: 'Can I copy these examples word for word?',
        a: 'No. They are templates with bracketed gaps for your own numbers and employers. Only claim what you can defend in an interview.',
      },
    ],
  };
}
