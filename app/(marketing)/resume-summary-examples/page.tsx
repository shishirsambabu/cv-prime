import Link from 'next/link';
import type { Metadata } from 'next';
import { roles } from '@/lib/roleData';

const BASE = 'https://cv-prime.in';
const url = `${BASE}/resume-summary-examples`;
const title = 'Resume Summary Examples for 50 Roles (India, 2026)';
const description =
  'Professional summary examples for resumes by role and experience level — fresher, mid-level and senior. Copy-ready templates with ATS keywords for 50 job titles in India.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title: `${title} | CV Prime`, description, url, images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Resume summary examples — CV Prime' }] },
};

export default function ResumeSummaryExamplesPage(): JSX.Element {
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: title,
      description,
      url,
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: roles.map((r, i) => ({ '@type': 'ListItem', position: i + 1, name: `${r.displayTitle} resume summary examples`, url: `${url}/${r.slug}` })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
        { '@type': 'ListItem', position: 2, name: 'Resume Summary Examples', item: url },
      ],
    },
  ];
  return (
    <main className="min-h-screen bg-slate-950 px-5 py-16 text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="mx-auto max-w-5xl">
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">Resume summary examples by role</h1>
        <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
          <p className="text-xs font-bold uppercase tracking-widest text-cyan-300">Quick answer</p>
          <p className="mt-2 text-lg leading-8 text-slate-200">
            A resume summary is a 2–4 line statement at the top of your resume that gives your job title, years of experience, two or three
            role-specific skills and one measurable result. Pick your role below for fresher, mid-level and senior examples you can adapt.
          </p>
        </div>
        <p className="mt-6 text-slate-400">
          Not sure whether you need a summary or an objective? Read <Link href="/resume-summary-vs-objective" className="text-cyan-300 underline">summary vs objective</Link>,
          the <Link href="/resume-tips/resume-summary" className="text-cyan-300 underline">resume summary guide</Link> and{' '}
          <Link href="/resume-objective-examples" className="text-cyan-300 underline">objective examples</Link>.
        </p>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {roles.map((r) => (
            <li key={r.slug}>
              <Link href={`/resume-summary-examples/${r.slug}`} className="block rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-semibold hover:border-cyan-400/40">
                {r.displayTitle} summary examples
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-12">
          <Link href="/signup?next=/ai-cv" className="inline-flex rounded-full bg-brand px-7 py-3.5 font-bold text-brand-foreground hover:bg-brand-strong">
            Write my summary with AI — free
          </Link>
        </div>
      </div>
    </main>
  );
}
