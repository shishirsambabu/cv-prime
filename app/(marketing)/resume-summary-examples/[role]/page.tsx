import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, CheckCircle2, Sparkles, XCircle } from 'lucide-react';
import { getRoleSummaryProfile, summaryRoleSlugs } from '@/lib/summaryData';
import { coverLetterMap } from '@/lib/coverLetterData';

const BASE = 'https://cv-prime.in';

export function generateStaticParams(): { role: string }[] {
  return summaryRoleSlugs.map((role) => ({ role }));
}

export async function generateMetadata({ params }: { params: { role: string } }): Promise<Metadata> {
  const profile = getRoleSummaryProfile(params.role);
  if (!profile) return {};
  const t = profile.role.displayTitle;
  const tl = t.toLowerCase();
  const title = `${t} Resume Summary Examples 2026`;
  const description = `4 copy-and-edit ${tl} resume summary examples for freshers, mid-level, senior and career changers, plus a 4-part formula, ATS keywords (${profile.keywords.slice(0, 3).join(', ')}) and mistakes to avoid.`;
  const url = `${BASE}/resume-summary-examples/${params.role}`;
  return {
    title,
    description,
    keywords: [
      `${tl} resume summary`,
      `${tl} resume summary examples`,
      `${tl} professional summary`,
      `${tl} summary for resume fresher`,
      `${tl} profile summary`,
      `${tl} cv summary`,
      `${tl} career objective`,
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

/** Highlights [bracketed placeholders] so readers know what to replace. */
function WithPlaceholders({ text }: { text: string }): JSX.Element {
  const parts = text.split(/(\[[^\]]+\])/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith('[') && part.endsWith(']') ? (
          <mark key={i} className="rounded bg-amber-200 px-1 text-slate-900">{part}</mark>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

export default function RoleSummaryExamplesPage({ params }: { params: { role: string } }): JSX.Element {
  const profile = getRoleSummaryProfile(params.role);
  if (!profile) notFound();
  const { role, examples, weakExample, weakReasons, formula, keywords, faqs, related } = profile;
  const t = role.displayTitle;
  const tl = t.toLowerCase();
  const url = `${BASE}/resume-summary-examples/${params.role}`;
  const mid = examples.find((e) => e.level === 'mid') ?? examples[0];
  if (!mid) notFound();

  const resources = [
    { href: `/resume-examples/${params.role}`, title: `${t} resume examples`, sub: 'Full sample resume and bullet ideas' },
    { href: `/skills-for-resume/${params.role}`, title: `${t} resume skills`, sub: 'Hard skills, soft skills and ATS keywords' },
    { href: `/ats-guide/${params.role}`, title: `${t} ATS guide`, sub: 'Formatting and keyword rules' },
    { href: `/linkedin-headline/${params.role}`, title: `${t} LinkedIn headlines`, sub: 'Reuse your summary on LinkedIn' },
    ...(params.role in coverLetterMap
      ? [{ href: `/cover-letter-examples/${params.role}`, title: `${t} cover letter`, sub: 'Expand the summary into a letter' }]
      : []),
    { href: `/interview-questions/${params.role}`, title: `${t} interview questions`, sub: 'Be ready to back up every claim' },
  ];

  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: `${t} Resume Summary Examples 2026`,
      description: `Four ${tl} resume summary examples by experience level, a summary formula, ATS keywords and common mistakes.`,
      url,
      datePublished: '2026-12-13',
      dateModified: '2026-12-13',
      author: { '@type': 'Organization', name: 'CV Prime', url: BASE },
      publisher: { '@type': 'Organization', name: 'CV Prime', url: BASE, logo: { '@type': 'ImageObject', url: `${BASE}/logo.png` } },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: `${t} resume summary examples`,
      itemListElement: examples.map((e, i) => ({ '@type': 'ListItem', position: i + 1, name: `${t} summary — ${e.label}`, description: e.text })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
        { '@type': 'ListItem', position: 2, name: 'Resume Summary Examples', item: `${BASE}/resume-summary-examples` },
        { '@type': 'ListItem', position: 3, name: `${t} Summary`, item: url },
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
            Summary examples · {role.industry} · 2026
          </div>
          <h1 className="mt-5 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            {t} resume summary examples
          </h1>
          <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
            <p className="text-xs font-bold uppercase tracking-widest text-cyan-300">Quick answer</p>
            <p className="mt-2 text-lg leading-8 text-slate-200">
              A good {tl} resume summary is 2–4 sentences (40–70 words) that state your title and years of experience,
              name the 2–3 skills the job asks for most — usually <strong>{keywords.slice(0, 3).join(', ')}</strong> — and
              prove them with one measurable result. Example:
            </p>
            <p className="mt-3 rounded-xl bg-white p-4 leading-7 text-slate-900">
              <WithPlaceholders text={mid.text} />
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/signup?next=/ai-cv" className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-base font-bold text-brand-foreground hover:bg-brand-strong">
              Write my {tl} summary with AI <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/resume-checker" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-base font-bold text-white hover:border-white/40">
              Check my current resume
            </Link>
          </div>
        </div>
      </section>

      <section className="px-5 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">4 {tl} summary examples by experience level</h2>
          <p className="mt-3 text-slate-400">
            Copy the one that fits, then replace every <mark className="rounded bg-amber-200 px-1 text-slate-900">[highlighted placeholder]</mark>{' '}
            with your real numbers. A summary with invented figures will not survive the interview.
          </p>
          <div className="mt-8 space-y-6">
            {examples.map((e) => (
              <article key={e.level} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-white">{e.label}</h3>
                  <span className="text-xs font-semibold text-slate-400">{e.wordCount} words</span>
                </div>
                <p className="mt-1 text-sm text-slate-400">{e.audience}</p>
                <p className="mt-4 rounded-xl bg-white p-5 leading-7 text-slate-900">
                  <WithPlaceholders text={e.text} />
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white/[0.03] px-5 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">The 4-part {tl} summary formula</h2>
          <ol className="mt-8 space-y-3">
            {formula.map((step, i) => (
              <li key={step} className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cyan-500/20 text-sm font-bold text-cyan-200">{i + 1}</span>
                <span className="text-slate-200">{step}</span>
              </li>
            ))}
          </ol>
          <div className="mt-8">
            <p className="text-sm font-bold text-slate-300">ATS keywords worth using in a {tl} summary</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {keywords.map((k) => (
                <span key={k} className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1.5 text-sm font-semibold text-cyan-200">{k}</span>
              ))}
            </div>
            <Link href={`/skills-for-resume/${params.role}`} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline">
              Full {t} skills list <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="px-5 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">Weak vs strong {tl} summary</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-red-900/40 bg-red-950/30 p-6">
              <p className="flex items-center gap-2 font-bold text-red-200"><XCircle className="h-5 w-5" /> Weak</p>
              <p className="mt-3 italic leading-7 text-slate-300">&ldquo;{weakExample}&rdquo;</p>
              <ul className="mt-4 space-y-2 text-sm text-slate-300">
                {weakReasons.map((r) => (
                  <li key={r} className="flex gap-2"><span className="text-red-300">✕</span>{r}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-emerald-900/40 bg-emerald-950/30 p-6">
              <p className="flex items-center gap-2 font-bold text-emerald-200"><CheckCircle2 className="h-5 w-5" /> Strong</p>
              <p className="mt-3 leading-7 text-slate-200">&ldquo;<WithPlaceholders text={mid.text} />&rdquo;</p>
              <ul className="mt-4 space-y-2 text-sm text-slate-300">
                <li className="flex gap-2"><span className="text-emerald-300">✓</span>Exact job title and years of experience up front</li>
                <li className="flex gap-2"><span className="text-emerald-300">✓</span>Three role-specific skills an ATS can match</li>
                <li className="flex gap-2"><span className="text-emerald-300">✓</span>A measurable result instead of an adjective</li>
              </ul>
            </div>
          </div>
          {role.commonMistakes.length > 1 && (
            <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <p className="text-sm font-bold text-slate-200">Common {tl} resume mistakes that also hurt the summary</p>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-300">
                {role.commonMistakes.slice(0, 3).map((m) => <li key={m}>• {m}</li>)}
              </ul>
            </div>
          )}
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
            {resources.map((l) => (
              <Link key={l.href} href={l.href} className="group rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition hover:border-cyan-300">
                <p className="font-display font-bold text-white group-hover:text-cyan-300">{l.title} →</p>
                <p className="mt-1 text-sm text-slate-400">{l.sub}</p>
              </Link>
            ))}
          </div>
          {related.length > 0 && (
            <>
              <h2 className="mt-10 font-display text-xl font-bold">Summary examples for similar roles</h2>
              <div className="mt-4 flex flex-wrap gap-3">
                {related.map((r) => (
                  <Link key={r.slug} href={`/resume-summary-examples/${r.slug}`} className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-semibold text-slate-300 transition hover:border-brand hover:text-brand">
                    {r.displayTitle} summary →
                  </Link>
                ))}
              </div>
            </>
          )}
          <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-slate-400">
            <Link href="/resume-summary-examples" className="hover:text-cyan-300">← All summary examples</Link>
            <Link href="/resume-tips/resume-summary" className="hover:text-cyan-300">How to write a resume summary</Link>
            <Link href="/resume-summary-vs-objective" className="hover:text-cyan-300">Summary vs objective</Link>
          </div>
        </div>
      </section>

      <section className="bg-slate-950 px-5 py-20 text-white">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Let AI write a {tl} summary from your real experience</h2>
          <p className="mt-5 text-lg leading-8 text-slate-300">
            Paste the job description and your current CV. CV Prime drafts a tailored summary and the rest of your resume in the job&apos;s own keywords.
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
