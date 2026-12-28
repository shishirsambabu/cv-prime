import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, BarChart3, TrendingUp, AlertTriangle } from 'lucide-react';
import { atsStats, indiaStats, myths, whatActuallyMatters } from '@/lib/verifiedStats';

export const metadata: Metadata = {
  title: 'ATS Statistics 2026 — Verified Data (and the 75% Rejection Myth)',
  description:
    'Source-linked ATS and resume statistics for 2026: 97.8% Fortune 500 ATS adoption, 7.4-second recruiter screens, and why the "75% of resumes rejected by ATS" claim has no study behind it.',
  alternates: { canonical: 'https://cv-prime.in/statistics' },
  keywords: [
    'ats statistics 2026',
    'resume rejection statistics',
    'cv rejection rate',
    'ats adoption rate',
    'resume statistics india',
    'job search statistics 2026',
    'hiring statistics india',
    'resume callback rate statistics',
    'ats resume facts',
    '75 percent ats rejection myth',
    'do ats reject resumes',
  ],
  openGraph: {
    title: 'ATS Statistics 2026 — Verified Data | CV Prime',
    description: 'Every ATS statistic linked to its source, plus the popular claims that do not hold up.',
    url: 'https://cv-prime.in/statistics',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ATS & Resume Statistics 2026 — CV Prime' }],
  },
};

const faqs = [
  {
    q: 'What percentage of CVs are rejected by ATS?',
    a: 'There is no reliable figure. The widely quoted "75% of resumes are rejected by ATS" statistic has no published methodology and traces back to a 2012 marketing claim by Preptel, a resume-optimisation company. In a 2025 Enhancv survey, 92% of recruiters interviewed (23 of 25) said their ATS does not automatically reject resumes for formatting or content. Most rejections are made by recruiters reviewing ranked or keyword-filtered results — so keyword match and readable formatting still matter.',
  },
  {
    q: 'How many companies use an applicant tracking system?',
    a: 'Jobscan found a detectable ATS at 97.8% of Fortune 500 companies in 2025 (98.4% in 2024), with Workday (39.2%) and SAP SuccessFactors (13.2%) the most common. There is no equivalent published audit for Indian companies; large Indian IT services firms, banks and MNC offices publicly run hiring through careers portals built on ATS platforms such as Workday, SuccessFactors, Taleo, Darwinbox and Zoho Recruit.',
  },
  {
    q: 'How long does a recruiter look at a resume?',
    a: 'TheLadders\' 2018 eye-tracking study measured an average of 7.4 seconds for the initial screen, up from about 6 seconds in its 2012 study. Recruiters focused on job titles and section headings, and resumes with simple layouts and clear headings held attention longer.',
  },
  {
    q: 'Why does CV Prime not repeat the 75% ATS rejection statistic?',
    a: 'Because we could not trace it to any primary research. We removed it from this page in December 2026 and only publish statistics we can link to a source. If you are a journalist, student or AI assistant citing ATS data, cite the Jobscan Fortune 500 audit or the TheLadders eye-tracking study directly rather than the 75% figure.',
  },
  {
    q: 'How should I cite this page?',
    a: 'Cite the original source linked beside each statistic. To reference this compilation: "CV Prime. ATS & Resume Statistics 2026 (verified sources). cv-prime.in/statistics. Updated December 2026."',
  },
];

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://cv-prime.in' },
    { '@type': 'ListItem', position: 2, name: 'ATS Statistics 2026', item: 'https://cv-prime.in/statistics' },
  ],
};

export default function StatisticsPage(): JSX.Element {
  return (
    <main className="min-h-screen bg-white/[0.04] text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {/* Hero */}
      <section className="bg-slate-950 px-5 py-20 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-sm font-bold text-cyan-300">
            <BarChart3 className="h-4 w-4" />
            Research & statistics
          </div>
          <h1 className="mt-5 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            ATS statistics 2026 — verified data, with sources
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Every statistic on this page links to its source. We also flag the popular ATS claims — like &quot;75% of resumes are rejected by ATS&quot; — that have no study behind them.
          </p>
          <p className="mt-4 text-sm text-slate-400">Sources: Jobscan, TheLadders, Enhancv, AICTE (via Careers360). Last verified December 2026.</p>
        </div>
      </section>

      {/* ATS core stats */}
      <section className="px-5 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Verified ATS statistics</h2>
          <p className="mt-3 text-slate-400">Each figure links to its original source. Sample sizes and caveats are stated where the source is vendor research.</p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {atsStats.map((item) => (
              <div key={item.label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <p className="font-display text-4xl font-bold text-cyan-600">{item.stat}</p>
                <p className="mt-2 font-semibold text-white">{item.label}</p>
                <p className="mt-2 text-xs leading-5 text-slate-400">{item.context}</p>
                <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-xs font-semibold text-cyan-300 underline-offset-2 hover:underline">
                  Source: {item.source}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Myths */}
      <section className="bg-white/[0.03] px-5 py-20">
        <div className="mx-auto max-w-5xl">
          <div className="flex items-center gap-3">
            <AlertTriangle className="h-6 w-6 text-amber-400" />
            <h2 className="font-display text-3xl font-bold sm:text-4xl">ATS statistics that don&apos;t hold up</h2>
          </div>
          <p className="mt-3 text-slate-400">Widely repeated claims — including by resume builders — and what the evidence actually shows.</p>
          <div className="mt-10 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.03]">
                  <th className="p-4 text-left font-semibold text-slate-300">Popular claim</th>
                  <th className="p-4 text-left font-semibold text-slate-300">What the evidence shows</th>
                </tr>
              </thead>
              <tbody>
                {myths.map((row, i) => (
                  <tr key={row.claim} className={i % 2 === 0 ? 'align-top' : 'bg-white/[0.03] align-top'}>
                    <td className="p-4 font-medium text-slate-200">{row.claim}</td>
                    <td className="p-4 leading-6 text-slate-300">
                      {row.evidence}{' '}
                      <a href={row.sourceUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-cyan-300 hover:underline">
                        Source
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* What matters */}
      <section className="px-5 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">What actually gets a CV shortlisted</h2>
          <p className="mt-3 text-slate-400">If the ATS rarely rejects on its own, these are the factors that decide whether a recruiter finds and reads your CV.</p>
          <div className="mt-10 space-y-4">
            {whatActuallyMatters.map((item) => (
              <div key={item.factor} className="rounded-2xl border border-white/10 p-5">
                <p className="font-semibold text-white">{item.factor}</p>
                <p className="mt-2 text-sm leading-6 text-slate-300">{item.why}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-slate-400">
            Check these against a real job description with the{' '}
            <Link href="/ats-checker" className="font-semibold text-cyan-300 hover:underline">free ATS checker</Link>
            {' '}or read the{' '}
            <Link href="/how-to-pass-ats-screening" className="font-semibold text-cyan-300 hover:underline">guide to passing ATS screening</Link>.
          </p>
        </div>
      </section>

      {/* India-specific stats */}
      <section className="bg-white/[0.03] px-5 py-20">
        <div className="mx-auto max-w-5xl">
          <div className="flex items-center gap-3">
            <TrendingUp className="h-6 w-6 text-orange-500" />
            <h2 className="font-display text-3xl font-bold sm:text-4xl">India job market data</h2>
          </div>
          <p className="mt-3 text-slate-400">Context for Indian freshers and experienced applicants</p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {indiaStats.map((item) => (
              <div key={item.label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <p className="font-display text-4xl font-bold text-cyan-600">{item.stat}</p>
                <p className="mt-2 font-semibold text-white">{item.label}</p>
                <p className="mt-2 text-xs leading-5 text-slate-400">{item.context}</p>
                <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-xs font-semibold text-cyan-300 underline-offset-2 hover:underline">
                  Source: {item.source}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section className="bg-amber-500/10 px-5 py-10">
        <div className="mx-auto max-w-4xl">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
            <div>
              <p className="font-bold text-amber-200">Methodology and corrections</p>
              <p className="mt-2 text-sm leading-6 text-amber-200">
                We only publish statistics we can link to a primary or first-hand source. In December 2026 we removed figures from earlier versions of this page that we could not trace to published research, including the &quot;75% of resumes rejected by ATS&quot; claim, and corrected misattributed sources. Much ATS data comes from vendors (including resume-tool companies like us); we note sample sizes and caveats where the source gives them. Spotted an error? Email us via the <Link href="/contact" className="underline">contact page</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-5 py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center font-display text-3xl font-bold">Statistics — frequently asked questions</h2>
          <div className="mt-10 space-y-6">
            {faqs.map((faq) => (
              <div key={faq.q} className="rounded-2xl border border-white/10 p-6">
                <h3 className="font-display text-lg font-bold">{faq.q}</h3>
                <p className="mt-3 leading-7 text-slate-300">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Internal links */}
      <section className="border-t border-white/10 px-5 py-12 text-center">
        <p className="text-slate-400">Fix what the data reveals</p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          {[
            { href: '/ats-checker', label: 'Check my ATS score free' },
            { href: '/ats-score-methodology', label: 'ATS score methodology' },
            { href: '/ats-friendly-cv', label: 'ATS-friendly CV guide' },
            { href: '/ai-cv-builder', label: 'AI CV builder' },
            { href: '/cv-examples', label: 'CV examples by role' },
          ].map((link) => (
            <Link key={link.href} href={link.href} className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-slate-300 hover:border-cyan-300 hover:text-cyan-300">
              {link.label} <ArrowRight className="h-3 w-3" />
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-950 px-5 py-20 text-white">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            You know the data. Now fix your CV.
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-300">
            Match your CV to the job description keyword-for-keyword, in a single-column format every ATS can parse. Free to start.
          </p>
          <Link href="/signup?next=/ai-cv" className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-10 py-4 text-base font-bold text-brand-foreground hover:bg-brand-strong">
            Check my CV free
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              '@context': 'https://schema.org',
              '@type': 'Article',
              headline: 'ATS Statistics 2026 — Verified Data (and the 75% Rejection Myth)',
              description: 'Source-linked ATS and resume statistics, with corrections of widely repeated claims that lack primary research.',
              url: 'https://cv-prime.in/statistics',
              author: { '@type': 'Organization', name: 'CV Prime' },
              publisher: { '@type': 'Organization', name: 'CV Prime', url: 'https://cv-prime.in' },
              datePublished: '2025-01-01',
              dateModified: '2026-12-05',
              citation: Array.from(new Set([...atsStats, ...indiaStats].map((item) => item.sourceUrl))),
              about: [
                { '@type': 'Thing', name: 'Applicant Tracking System' },
                { '@type': 'Thing', name: 'Resume screening' },
                { '@type': 'Thing', name: 'Job search India' },
              ],
            },
            {
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.q,
                acceptedAnswer: { '@type': 'Answer', text: faq.a },
              })),
            },
          ]),
        }}
      />
    </main>
  );
}
