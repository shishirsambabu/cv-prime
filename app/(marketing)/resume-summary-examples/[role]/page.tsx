import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, CheckCircle2, Lightbulb, Sparkles, XCircle } from 'lucide-react';
import { roles } from '@/lib/roleData';
import { getRoleSummaryPage, resumeSummaryRoleSlugs, wordCount } from '@/lib/resumeSummaryData';
import { salaryDataMap } from '@/lib/salaryData';
import { coverLetterMap } from '@/lib/coverLetterData';

const BASE = 'https://cv-prime.in';

export function generateStaticParams(): { role: string }[] {
  return resumeSummaryRoleSlugs.map((role) => ({ role }));
}

export async function generateMetadata({ params }: { params: { role: string } }): Promise<Metadata> {
  const page = getRoleSummaryPage(params.role);
  if (!page) return {};
  const t = page.role.displayTitle;
  const tl = t.toLowerCase();
  const title = `${t} Resume Summary Examples 2026 (Fresher to Senior)`;
  const description = `3 ready-to-edit ${tl} resume summary examples for freshers, experienced and senior candidates in India, plus a weak-vs-strong rewrite, keywords to include and a 4-part formula.`;
  const url = `${BASE}/resume-summary-examples/${params.role}`;
  return {
    title,
    description,
    keywords: [
      `${tl} resume summary`,
      `${tl} resume summary examples`,
      `${tl} professional summary`,
      `${tl} profile summary`,
      `${tl} summary for fresher`,
      `${tl} cv summary`,
      `summary for ${tl} resume`,
    ],
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | CV Prime`,
      description,
      url,
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: `${t} resume summary examples — CV Prime` }],
    },
  };
}

export default function RoleSummaryExamplesPage({ params }: { params: { role: string } }): JSX.Element {
  const page = getRoleSummaryPage(params.role);
  if (!page) notFound();
  const { role, examples } = page;
  const t = role.displayTitle;
  const tl = t.toLowerCase();
  const url = `${BASE}/resume-summary-examples/${params.role}`;
  const keywords = role.keySkills.slice(0, 6);

  const levels = [
    { id: 'fresher', label: 'Fresher / entry level (0–2 years)', text: examples.fresher },
    { id: 'experienced', label: 'Experienced (3–7 years)', text: examples.experienced },
    { id: 'senior', label: 'Senior / lead (8+ years)', text: examples.senior },
  ];

  const relatedRoles = roles
    .filter((r) => r.slug !== role.slug && r.industry === role.industry && resumeSummaryRoleSlugs.includes(r.slug))
    .slice(0, 6);
  const moreRoles = relatedRoles.length >= 3
    ? relatedRoles
    : [
        ...relatedRoles,
        ...roles
          .filter((r) => r.slug !== role.slug && !relatedRoles.includes(r) && resumeSummaryRoleSlugs.includes(r.slug))
          .slice(0, 6 - relatedRoles.length),
      ];

  const faqs = [
    {
      q: `How long should a ${tl} resume summary be?`,
      a: `Keep it to 3–4 sentences, roughly 40–70 words. The experienced example on this page is ${wordCount(examples.experienced)} words. Recruiters skim the top of a resume in seconds, so lead with your title, years of experience and strongest result, and leave detail for the experience section.`,
    },
    {
      q: `Should a fresher ${tl} write a summary or an objective?`,
      a: `A summary is usually stronger, even for freshers, because it shows what you have already done — internships, projects, certifications — instead of what you want. Use an objective only if you are changing careers and need to explain the switch. See the fresher example above for the format.`,
    },
    {
      q: `What keywords should a ${tl} resume summary include?`,
      a: `Use your exact target job title plus 2–3 core skills that appear in the job description, such as ${keywords.slice(0, 3).join(', ')}. Copy the spelling used in the JD so applicant tracking systems match it, and only include skills you can back up in your experience bullets.`,
    },
    {
      q: `Are the numbers in these ${tl} summary examples real?`,
      a: `No. They are illustrative placeholders that show where a number belongs. Replace every figure with a result you can verify and discuss in an interview — an invented metric is easy to catch and costs more than it gains.`,
    },
    {
      q: `Can AI write my ${tl} resume summary?`,
      a: `Yes. CV Prime reads the job description and your experience, then drafts a summary that uses the JD's keywords. Always edit the draft so every claim and number is accurate and sounds like you.`,
    },
  ];

  const crossLinks = [
    { href: `/resume-examples/${role.slug}`, title: `${t} resume example`, sub: 'Full sample resume with bullets' },
    { href: `/skills-for-resume/${role.slug}`, title: `${t} skills for resume`, sub: 'Hard skills, soft skills and ATS keywords' },
    { href: `/ats-guide/${role.slug}`, title: `${t} ATS guide`, sub: 'Sections and formatting that parse cleanly' },
    { href: `/linkedin-headline/${role.slug}`, title: `${t} LinkedIn headlines`, sub: 'Reuse your summary hook on LinkedIn' },
    { href: `/interview-questions/${role.slug}`, title: `${t} interview questions`, sub: 'Be ready to defend every claim' },
    ...(role.slug in coverLetterMap
      ? [{ href: `/cover-letter-examples/${role.slug}`, title: `${t} cover letter`, sub: 'Expand your summary into a letter' }]
      : []),
    ...(role.slug in salaryDataMap
      ? [{ href: `/salary/${role.slug}`, title: `${t} salary in India`, sub: 'Know your pay band before you apply' }]
      : []),
  ];

  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: `${t} Resume Summary Examples 2026 — Fresher, Experienced and Senior`,
      description: `Hand-written ${tl} resume summary examples for three experience levels, with a weak-vs-strong comparison and keyword guidance for India.`,
      url,
      datePublished: '2026-12-14',
      dateModified: '2026-12-14',
      author: { '@type': 'Organization', name: 'CV Prime', url: BASE },
      publisher: { '@type': 'Organization', name: 'CV Prime', url: BASE, logo: { '@type': 'ImageObject', url: `${BASE}/logo.png` } },
      mainEntityOfPage: url,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
        { '@type': 'ListItem', position: 2, name: 'Resume Summary Examples', item: `${BASE}/resume-summary-examples` },
        { '@type': 'ListItem', position: 3, name: `${t} Resume Summary`, item: url },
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
          <Link href="/resume-summary-examples" className="hover:text-cyan-300">Resume Summary Examples</Link>
          <span>/</span>
          <span className="text-white">{t}</span>
        </div>
      </nav>

      <section className="bg-slate-950 px-5 py-16 text-white">
        <div className="mx-auto max-w-4xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-sm font-bold text-cyan-300">
            <Sparkles className="h-4 w-4" />
            Resume summary · {role.industry} · 2026
          </div>
          <h1 className="mt-5 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            {t} resume summary examples
          </h1>
          <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
            <p className="text-xs font-bold uppercase tracking-widest text-cyan-300">Quick answer</p>
            <p className="mt-2 text-lg leading-8 text-slate-200">
              A good {tl} resume summary is 3–4 sentences at the top of your resume that state your title and years of experience,
              your strongest measurable result, 2–3 core skills from the job description (for example{' '}
              <strong>{keywords.slice(0, 3).join(', ')}</strong>) and the role you want next. Below are three examples — fresher,
              experienced and senior — you can adapt.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/signup?next=/ai-cv" className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-base font-bold text-brand-foreground hover:bg-brand-strong">
              Write my {tl} summary with AI <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/ats-checker" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-base font-bold text-white hover:border-white/40">
              Check my resume free
            </Link>
          </div>
        </div>
      </section>

      <section className="px-5 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">3 {tl} resume summary examples by experience level</h2>
          <p className="mt-3 text-slate-400">
            Numbers in these examples are illustrative — replace each one with a result you can verify.
          </p>
          <div className="mt-8 space-y-5">
            {levels.map((l) => (
              <article key={l.id} id={l.id} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-white">{t} summary — {l.label}</h3>
                  <span className="text-xs text-slate-500">{wordCount(l.text)} words</span>
                </div>
                <p className="mt-4 rounded-xl bg-white p-5 text-[15px] leading-7 text-slate-900">{l.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white/[0.03] px-5 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">Weak vs strong {tl} summary</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-red-900/40 bg-red-950/30 p-5">
              <p className="flex items-center gap-2 text-sm font-bold text-red-200"><XCircle className="h-4 w-4" /> Weak</p>
              <p className="mt-3 leading-7 text-slate-300">{examples.weak}</p>
              <p className="mt-3 text-xs leading-5 text-slate-400">No title-specific result, no numbers, generic adjectives a recruiter has read a thousand times.</p>
            </div>
            <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-5">
              <p className="flex items-center gap-2 text-sm font-bold text-emerald-200"><CheckCircle2 className="h-4 w-4" /> Strong</p>
              <p className="mt-3 leading-7 text-slate-200">{examples.experienced}</p>
              <p className="mt-3 text-xs leading-5 text-slate-400">Title and years up front, a measurable result, named skills and a clear scope.</p>
            </div>
          </div>
          <div className="mt-6 flex gap-3 rounded-2xl border border-amber-400/30 bg-amber-500/10 p-5">
            <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
            <p className="text-sm leading-6 text-slate-200"><strong>{t} tip:</strong> {examples.tip}</p>
          </div>
        </div>
      </section>

      <section className="px-5 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">How to write a {tl} resume summary: 4-part formula</h2>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              { h: '1. Who you are', p: `Exact job title (“${t}”) + years of experience or your degree if you are a fresher.` },
              { h: '2. Proof', p: 'One or two results with a number: scale, % improvement, revenue, time saved, people managed.' },
              { h: '3. Skills', p: `2–3 skills from the job description, e.g. ${keywords.slice(0, 3).join(', ')}. Match the JD's spelling.` },
              { h: '4. Direction', p: 'What you bring or want next — one short clause, not a paragraph about your goals.' },
            ].map((s) => (
              <li key={s.h} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <p className="font-display font-bold text-white">{s.h}</p>
                <p className="mt-2 text-sm leading-6 text-slate-300">{s.p}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8 rounded-2xl border border-cyan-400/20 bg-cyan-500/10 p-5">
            <p className="text-sm font-bold text-cyan-200">Keywords recruiters search for in {tl} resumes</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {keywords.map((k) => (
                <span key={k} className="rounded-full border border-cyan-400/30 px-3 py-1 text-sm text-cyan-100">{k}</span>
              ))}
            </div>
            <Link href={`/skills-for-resume/${role.slug}`} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline">
              Full {t} skills list <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white/[0.03] px-5 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">{t} resume summary — FAQ</h2>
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

      <section className="border-t border-white/10 px-5 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-xl font-bold">More {tl} resources</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {crossLinks.map((l) => (
              <Link key={l.href} href={l.href} className="group rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition hover:border-cyan-300">
                <p className="font-display font-bold text-white group-hover:text-cyan-300">{l.title} →</p>
                <p className="mt-1 text-sm text-slate-400">{l.sub}</p>
              </Link>
            ))}
          </div>
          {moreRoles.length > 0 && (
            <>
              <h2 className="mt-12 font-display text-xl font-bold">Summary examples for similar roles</h2>
              <div className="mt-4 flex flex-wrap gap-3">
                {moreRoles.map((r) => (
                  <Link key={r.slug} href={`/resume-summary-examples/${r.slug}`} className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-semibold text-slate-300 transition hover:border-brand hover:text-brand">
                    {r.displayTitle} summary
                  </Link>
                ))}
              </div>
            </>
          )}
          <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-slate-400">
            <Link href="/resume-summary-examples" className="hover:text-cyan-300">← All resume summary examples</Link>
            <Link href="/resume-tips/resume-summary" className="hover:text-cyan-300">Resume summary writing guide</Link>
          </div>
        </div>
      </section>

      <section className="bg-slate-950 px-5 py-20 text-white">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Get a {tl} summary tailored to your job description</h2>
          <p className="mt-5 text-lg leading-8 text-slate-300">
            Paste the JD and CV Prime&apos;s AI drafts a keyword-matched summary and the rest of your resume — free to start.
          </p>
          <Link href="/signup?next=/ai-cv" className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-8 py-4 text-base font-bold text-brand-foreground hover:bg-brand-strong">
            Build my resume free <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </main>
  );
}
