import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, CheckCircle2, Key, Sparkles, Users } from 'lucide-react';
import { getRoleSkillsProfile, skillRoleCount, skillsRoleSlugs, totalRoleProfiles } from '@/lib/skillsData';
import { salaryDataMap } from '@/lib/salaryData';
import { coverLetterMap } from '@/lib/coverLetterData';

const BASE = 'https://cv-prime.in';

export function generateStaticParams(): { role: string }[] {
  return skillsRoleSlugs.map((role) => ({ role }));
}

export async function generateMetadata({ params }: { params: { role: string } }): Promise<Metadata> {
  const profile = getRoleSkillsProfile(params.role);
  if (!profile) return {};
  const { role, coreSkills } = profile;
  const t = role.displayTitle;
  const title = `${t} Skills for Resume 2026: Hard, Soft & ATS Keywords`;
  const description = `Best skills to put on a ${t.toLowerCase()} resume in 2026: ${coreSkills.slice(0, 4).join(', ')} and more. Hard skills, soft skills, ATS keywords and a ready-to-copy skills section for India.`;
  const url = `${BASE}/skills-for-resume/${params.role}`;
  return {
    title,
    description,
    keywords: [
      `${t.toLowerCase()} skills for resume`,
      `${t.toLowerCase()} skills`,
      `skills for ${t.toLowerCase()} resume`,
      `${t.toLowerCase()} resume skills india`,
      `${t.toLowerCase()} key skills`,
      `${t.toLowerCase()} technical skills`,
      `${t.toLowerCase()} soft skills`,
    ],
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | CV Prime`,
      description,
      url,
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: `${t} skills for resume — CV Prime` }],
    },
  };
}

export default function SkillsForRolePage({ params }: { params: { role: string } }): JSX.Element {
  const profile = getRoleSkillsProfile(params.role);
  if (!profile) notFound();
  const { role, coreSkills, atsExtras, softSkills, differentiators, transferable, relatedRoles, faqs } = profile;
  const t = role.displayTitle;
  const tl = t.toLowerCase();
  const url = `${BASE}/skills-for-resume/${params.role}`;

  const half = Math.ceil(coreSkills.length / 2);
  const sampleSection = [
    { label: 'Core skills', items: coreSkills.slice(0, half) },
    { label: 'Specialist skills', items: coreSkills.slice(half) },
    { label: 'Professional', items: softSkills.slice(0, 3) },
  ].filter((row) => row.items.length > 0);

  const related = [
    { href: `/resume-examples/${params.role}`, title: `${t} resume examples`, sub: 'Full sample resumes and bullet ideas' },
    { href: `/ats-guide/${params.role}`, title: `${t} ATS guide`, sub: 'Keywords, sections and formatting rules' },
    { href: `/interview-questions/${params.role}`, title: `${t} interview questions`, sub: 'Prepare once the skills get you shortlisted' },
    { href: `/linkedin-headline/${params.role}`, title: `${t} LinkedIn headlines`, sub: 'Put your top skills in your headline' },
    { href: `/resume-summary-examples/${params.role}`, title: `${t} summary examples`, sub: 'Lead your resume with these skills' },
    ...(params.role in salaryDataMap
      ? [{ href: `/salary/${params.role}`, title: `${t} salary in India`, sub: 'How skills move your pay band' }]
      : []),
    ...(params.role in coverLetterMap
      ? [{ href: `/cover-letter-examples/${params.role}`, title: `${t} cover letter`, sub: 'Show the same skills in your letter' }]
      : []),
  ];

  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: `${t} Skills for Resume 2026 — Hard, Soft & ATS Keywords`,
      description: `The skills to put on a ${tl} resume in India, derived from CV Prime's ${totalRoleProfiles}-role skills dataset.`,
      url,
      datePublished: '2026-11-29',
      dateModified: '2026-11-29',
      author: { '@type': 'Organization', name: 'CV Prime', url: BASE },
      publisher: { '@type': 'Organization', name: 'CV Prime', url: BASE, logo: { '@type': 'ImageObject', url: `${BASE}/logo.png` } },
      about: coreSkills.map((s) => ({ '@type': 'DefinedTerm', name: s })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
        { '@type': 'ListItem', position: 2, name: 'Skills for Resume', item: `${BASE}/skills-for-resume` },
        { '@type': 'ListItem', position: 3, name: `${t} Skills`, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ];

  return (
    <main className="min-h-screen bg-white/[0.04] text-white">
      <nav aria-label="Breadcrumb" className="border-b border-white/10 bg-white/[0.04] px-5 py-3">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center gap-2 text-sm text-slate-400">
          <Link href="/" className="hover:text-cyan-300">Home</Link>
          <span>/</span>
          <Link href="/skills-for-resume" className="hover:text-cyan-300">Skills for Resume</Link>
          <span>/</span>
          <span className="text-white">{t}</span>
        </div>
      </nav>

      {/* Hero + direct answer (AI-retrievable summary) */}
      <section className="bg-slate-950 px-5 py-16 text-white">
        <div className="mx-auto max-w-4xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-sm font-bold text-cyan-300">
            <Sparkles className="h-4 w-4" />
            Skills guide · {role.industry} · 2026
          </div>
          <h1 className="mt-5 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            {t} skills for your resume in 2026
          </h1>
          <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
            <p className="text-xs font-bold uppercase tracking-widest text-cyan-300">Quick answer</p>
            <p className="mt-2 text-lg leading-8 text-slate-200">
              The most important skills for a {tl} resume are <strong>{coreSkills.slice(0, 5).join(', ')}</strong>.
              Pair them with the ATS keywords in your target job description and 2–4 specific soft skills such as{' '}
              {softSkills.slice(0, 2).join(' and ').toLowerCase()}. Aim for 10–18 skills grouped into labelled categories.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/signup?next=/ai-cv" className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-base font-bold text-brand-foreground hover:bg-brand-strong">
              Build my {tl} resume free <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/tools/ats-keyword-matcher" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-base font-bold text-white hover:border-white/40">
              Check my skills vs a JD
            </Link>
          </div>
        </div>
      </section>

      {/* Hard skills with dataset frequency */}
      <section className="px-5 py-16">
        <div className="mx-auto max-w-4xl">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="h-6 w-6 text-emerald-400" />
            <h2 className="font-display text-2xl font-bold sm:text-3xl">Hard skills for a {tl} resume</h2>
          </div>
          <p className="mt-3 text-slate-400">
            Listed in priority order. &ldquo;Roles&rdquo; shows how many of the {totalRoleProfiles} role profiles in CV Prime&apos;s skills
            dataset list that skill (including this one) — low numbers are specialist differentiators, high numbers are transferable.
          </p>
          <div className="mt-8 overflow-hidden rounded-2xl border border-white/10">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/[0.06] text-xs uppercase tracking-wider text-slate-400">
                <tr>
                  <th scope="col" className="px-5 py-3">#</th>
                  <th scope="col" className="px-5 py-3">Skill</th>
                  <th scope="col" className="px-5 py-3 text-right">Roles (of {totalRoleProfiles})</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {coreSkills.map((skill, i) => (
                  <tr key={skill}>
                    <td className="px-5 py-3 text-slate-500">{i + 1}</td>
                    <td className="px-5 py-3 font-semibold text-white">{skill}</td>
                    <td className="px-5 py-3 text-right text-slate-300">{skillRoleCount(skill)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {(differentiators.length > 0 || transferable.length > 0) && (
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {differentiators.length > 0 && (
                <div className="rounded-2xl border border-cyan-400/20 bg-cyan-500/10 p-5">
                  <p className="text-sm font-bold text-cyan-200">Specialist differentiators</p>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    {differentiators.join(', ')} — rare across other roles, so they signal genuine {tl} depth. Put them near the top.
                  </p>
                </div>
              )}
              {transferable.length > 0 && (
                <div className="rounded-2xl border border-emerald-400/20 bg-emerald-500/10 p-5">
                  <p className="text-sm font-bold text-emerald-200">Transferable skills</p>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    {transferable.join(', ')} — shared with other roles. Useful for career switches; prove them with outcomes, not just a list.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ATS keywords */}
      {atsExtras.length > 0 && (
        <section className="bg-white/[0.03] px-5 py-16">
          <div className="mx-auto max-w-4xl">
            <div className="flex items-center gap-3">
              <Key className="h-6 w-6 text-cyan-400" />
              <h2 className="font-display text-2xl font-bold sm:text-3xl">ATS keywords recruiters also screen for</h2>
            </div>
            <p className="mt-3 text-slate-400">
              These terms appear frequently in {tl} job descriptions in India. Add the ones that truthfully match your experience, using the JD&apos;s exact spelling.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {atsExtras.map((kw) => (
                <span key={kw} className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-200">{kw}</span>
              ))}
            </div>
            <Link href={`/ats-guide/${params.role}`} className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline">
              Full {t} ATS guide <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>
      )}

      {/* Soft skills */}
      <section className="px-5 py-16">
        <div className="mx-auto max-w-4xl">
          <div className="flex items-center gap-3">
            <Users className="h-6 w-6 text-amber-300" />
            <h2 className="font-display text-2xl font-bold sm:text-3xl">Soft skills that matter for {tl}s</h2>
          </div>
          <p className="mt-3 text-slate-400">ATS tools screen mainly for hard skills; interviewers test these. Prove each one in an experience bullet.</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {softSkills.map((s) => (
              <li key={s} className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
                <span className="text-slate-200">{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Sample skills section */}
      <section className="bg-slate-950 px-5 py-16 text-white">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">Sample {tl} skills section (copy & edit)</h2>
          <p className="mt-3 text-slate-400">Single-column, plain text, labelled categories — the format every major ATS parses cleanly. No skill bars or star ratings.</p>
          <div className="mt-8 rounded-2xl border border-white/10 bg-white p-6 font-mono text-sm leading-7 text-slate-900">
            <p className="font-sans text-base font-bold uppercase tracking-wider">Skills</p>
            {sampleSection.map((row) => (
              <p key={row.label}>
                <strong>{row.label}:</strong> {row.items.join(' · ')}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Where to show skills */}
      <section className="px-5 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">Where skills should appear on a {tl} resume</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              { h: 'Summary', p: `Name your 2–3 strongest skills (e.g. ${coreSkills.slice(0, 2).join(' and ')}) in the opening line alongside years of experience.` },
              { h: 'Experience bullets', p: `Show each core skill in action with a number: what you did with ${coreSkills[0] ?? 'the skill'}, and the result it produced.` },
              { h: 'Skills section', p: 'A dedicated, labelled list so ATS parsers can extract keywords even if bullets are skimmed.' },
            ].map((c) => (
              <div key={c.h} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <p className="font-display font-bold text-white">{c.h}</p>
                <p className="mt-2 text-sm leading-6 text-slate-300">{c.p}</p>
              </div>
            ))}
          </div>
          {role.commonMistakes.length > 0 && (
            <div className="mt-6 rounded-2xl border border-red-900/30 bg-red-950/30 p-5">
              <p className="text-sm font-bold text-red-200">Common {tl} resume mistake</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">{role.commonMistakes[0]}</p>
            </div>
          )}
        </div>
      </section>

      {/* Related roles by shared skills */}
      {relatedRoles.length > 0 && (
        <section className="bg-white/[0.03] px-5 py-16">
          <div className="mx-auto max-w-4xl">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">Roles with overlapping skills</h2>
            <p className="mt-3 text-slate-400">Roles that share the most key skills with {tl} — useful for career moves and broadening your search.</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relatedRoles.map((r) => (
                <Link key={r.slug} href={`/skills-for-resume/${r.slug}`} className="group rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition hover:border-cyan-300">
                  <p className="font-display font-bold text-white group-hover:text-cyan-300">{r.displayTitle} skills →</p>
                  <p className="mt-1 text-xs text-slate-400">Shared: {r.shared.join(', ')}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="px-5 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">{t} resume skills — FAQ</h2>
          <div className="mt-8 space-y-4">
            {faqs.map((f) => (
              <div key={f.q} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                <h3 className="font-display font-bold text-white">{f.q}</h3>
                <p className="mt-3 leading-7 text-slate-300">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cross-links */}
      <section className="border-t border-white/10 px-5 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-xl font-bold">More {tl} resources</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((l) => (
              <Link key={l.href} href={l.href} className="group rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition hover:border-cyan-300">
                <p className="font-display font-bold text-white group-hover:text-cyan-300">{l.title} →</p>
                <p className="mt-1 text-sm text-slate-400">{l.sub}</p>
              </Link>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-6 text-sm text-slate-400">
            <Link href="/skills-for-resume" className="hover:text-cyan-300">← All skills guides</Link>
            <Link href="/in-demand-skills-india-2026" className="hover:text-cyan-300">In-demand skills report 2026</Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-950 px-5 py-20 text-white">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Get these skills onto your resume in minutes</h2>
          <p className="mt-5 text-lg leading-8 text-slate-300">
            Paste a {tl} job description and CV Prime&apos;s AI writes an ATS-friendly resume that surfaces the right skills.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/signup?next=/ai-cv" className="inline-flex items-center gap-2 rounded-full bg-brand px-8 py-4 text-base font-bold text-brand-foreground hover:bg-brand-strong">
              Build my resume free <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/ats-checker" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-4 text-base font-bold text-white hover:border-white/40">
              Free ATS check
            </Link>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </main>
  );
}
