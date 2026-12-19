import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { getRoleSummaryProfile, summaryRoleSlugs } from '@/lib/summaryData';
import { salaryDataMap } from '@/lib/salaryData';
import { coverLetterMap } from '@/lib/coverLetterData';

const BASE = 'https://cv-prime.in';

export function generateStaticParams(): { role: string }[] {
  return summaryRoleSlugs.map((role) => ({ role }));
}

export async function generateMetadata({ params }: { params: { role: string } }): Promise<Metadata> {
  const profile = getRoleSummaryProfile(params.role);
  if (!profile) return {};
  const t = profile.role.displayTitle;
  const title = `${t} Resume Summary Examples (Fresher to Senior) 2026`;
  const description = `Copy-ready ${t.toLowerCase()} resume summary examples for freshers, mid-level and senior candidates in India, with a 4-step formula and ATS keywords like ${profile.role.keySkills.slice(0, 3).join(', ')}.`;
  const url = `${BASE}/resume-summary-examples/${params.role}`;
  return {
    title,
    description,
    keywords: [`${t.toLowerCase()} resume summary`, `${t.toLowerCase()} professional summary examples`, `${t.toLowerCase()} resume summary for freshers`, `${t.toLowerCase()} career summary`],
    alternates: { canonical: url },
    openGraph: { title: `${title} | CV Prime`, description, url, images: [{ url: '/og-image.png', width: 1200, height: 630, alt: `${t} resume summary examples — CV Prime` }] },
  };
}

export default function RoleSummaryPage({ params }: { params: { role: string } }): JSX.Element {
  const profile = getRoleSummaryProfile(params.role);
  if (!profile) notFound();
  const { role, examples, formula, mistakes, faqs } = profile;
  const t = role.displayTitle;
  const tl = t.toLowerCase();
  const url = `${BASE}/resume-summary-examples/${params.role}`;

  const related = [
    { href: `/resume-examples/${params.role}`, label: `${t} resume examples` },
    { href: `/skills-for-resume/${params.role}`, label: `${t} skills for resume` },
    { href: `/ats-guide/${params.role}`, label: `${t} ATS guide` },
    { href: `/linkedin-headline/${params.role}`, label: `${t} LinkedIn headlines` },
    { href: `/interview-questions/${params.role}`, label: `${t} interview questions` },
    ...(params.role in salaryDataMap ? [{ href: `/salary/${params.role}`, label: `${t} salary in India` }] : []),
    ...(params.role in coverLetterMap ? [{ href: `/cover-letter-examples/${params.role}`, label: `${t} cover letter` }] : []),
  ];

  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: `${t} Resume Summary Examples 2026`,
      url,
      datePublished: '2026-12-19',
      dateModified: '2026-12-19',
      author: { '@type': 'Organization', name: 'CV Prime', url: BASE },
      publisher: { '@type': 'Organization', name: 'CV Prime', url: BASE, logo: { '@type': 'ImageObject', url: `${BASE}/logo.png` } },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
        { '@type': 'ListItem', position: 2, name: 'Resume Summary Examples', item: `${BASE}/resume-summary-examples` },
        { '@type': 'ListItem', position: 3, name: t, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ];

  return (
    <main className="min-h-screen bg-slate-950 px-5 py-16 text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="mx-auto max-w-4xl">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap gap-2 text-sm text-slate-400">
          <Link href="/" className="hover:text-cyan-300">Home</Link>/
          <Link href="/resume-summary-examples" className="hover:text-cyan-300">Resume Summary Examples</Link>/
          <span className="text-white">{t}</span>
        </nav>
        <h1 className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{t} resume summary examples (2026)</h1>
        <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
          <p className="text-xs font-bold uppercase tracking-widest text-cyan-300">Quick answer</p>
          <p className="mt-2 text-lg leading-8 text-slate-200">
            A strong {tl} resume summary is 2–4 lines: your title and years of experience, two or three skills from {role.keySkills.slice(0, 4).join(', ')},
            one measurable result and the role you want next. Replace every [bracket] below with your own facts.
          </p>
        </div>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold">Examples by experience level</h2>
          <div className="mt-6 space-y-5">
            {examples.map((ex) => (
              <article key={ex.level} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <h3 className="font-bold text-cyan-200">{ex.label}</h3>
                <p className="mt-1 text-xs uppercase tracking-wider text-slate-500">{ex.experience}</p>
                <p className="mt-3 leading-7 text-slate-200">{ex.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold">4-step formula for a {tl} summary</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-6 text-slate-300">
            {formula.map((f) => <li key={f}>{f}</li>)}
          </ol>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold">Mistakes to avoid</h2>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-slate-300">
            {mistakes.map((m) => <li key={m}>{m}</li>)}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold">Frequently asked questions</h2>
          <div className="mt-4 space-y-4">
            {faqs.map((f) => (
              <div key={f.q} className="rounded-xl border border-white/10 p-4">
                <h3 className="font-bold">{f.q}</h3>
                <p className="mt-2 text-slate-300">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold">Related {tl} guides</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {related.map((r) => (
              <li key={r.href}><Link href={r.href} className="text-cyan-300 underline">{r.label}</Link></li>
            ))}
            <li><Link href="/resume-tips/resume-summary" className="text-cyan-300 underline">How to write a resume summary</Link></li>
          </ul>
        </section>

        <div className="mt-12">
          <Link href="/signup?next=/ai-cv" className="inline-flex rounded-full bg-brand px-7 py-3.5 font-bold text-brand-foreground hover:bg-brand-strong">
            Build my {tl} resume free
          </Link>
        </div>
      </div>
    </main>
  );
}
