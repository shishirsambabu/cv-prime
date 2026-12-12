import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, BookOpenCheck } from 'lucide-react';
import { SUPPORT_EMAIL } from '@/lib/contact';
import { editorialFaqs, editorialRules, PUBLISHING_PRINCIPLES_URL } from '@/lib/editorialStandards';

const PAGE_URL = PUBLISHING_PRINCIPLES_URL;
const LAST_REVIEWED = '2026-12-12';
const TITLE = 'Editorial Standards — How CV Prime Researches and Checks Its Content';
const DESCRIPTION =
  'How CV Prime writes, sources, fact-checks and corrects its resume guides, statistics, salary ranges, comparison pages and ATS scores — including how we use AI and how to report an error.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  keywords: [
    'cv prime editorial standards',
    'cv prime editorial policy',
    'cv prime sources',
    'cv prime corrections policy',
    'how cv prime writes content',
    'resume advice sources',
  ],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    type: 'article',
    siteName: 'CV Prime',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'CV Prime editorial standards' }],
  },
};

const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${PAGE_URL}#webpage`,
  name: TITLE,
  description: DESCRIPTION,
  url: PAGE_URL,
  inLanguage: 'en-IN',
  dateModified: LAST_REVIEWED,
  isPartOf: { '@type': 'WebSite', name: 'CV Prime', url: 'https://cv-prime.in' },
  about: { '@type': 'Organization', name: 'CV Prime', url: 'https://cv-prime.in' },
  publisher: { '@type': 'Organization', name: 'CV Prime', url: 'https://cv-prime.in' },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: editorialFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: { '@type': 'Answer', text: faq.a },
  })),
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://cv-prime.in' },
    { '@type': 'ListItem', position: 2, name: 'About', item: 'https://cv-prime.in/about' },
    { '@type': 'ListItem', position: 3, name: 'Editorial standards', item: PAGE_URL },
  ],
};

const contentTypes: Array<{ type: string; examples: string; href: string; standard: string }> = [
  {
    type: 'Statistics and research',
    examples: 'ATS statistics, ATS report 2026',
    href: '/statistics',
    standard: 'Every number links to the study or survey it came from. Popular claims with no traceable study are labelled as such, not repeated as fact.',
  },
  {
    type: 'Scores and tools',
    examples: 'ATS score, keyword coverage, resume strength',
    href: '/ats-score-methodology',
    standard: 'The published formulas, weights and bands are the ones the code runs. Automated tests fail if the methodology page and the scoring code disagree.',
  },
  {
    type: 'Salary guides',
    examples: 'Salary ranges by role in India',
    href: '/salary',
    standard: 'Indicative CTC ranges with a method note on every page. Roles without data we are confident in get no salary page rather than invented figures.',
  },
  {
    type: 'Comparison pages',
    examples: 'CV Prime vs Zety, Rezi, Teal and others',
    href: '/best-resume-builders-india',
    standard: 'Written by CV Prime, so not neutral — we say so. Competitor pricing and features are taken from their public pages and can go out of date; report errors and we fix them.',
  },
  {
    type: 'Guides and examples',
    examples: 'Resume formats, role guides, cover letters',
    href: '/resume-examples',
    standard: 'Practical, India-first advice. Example resumes and letters are illustrative and use fictional people, not real candidates.',
  },
];

export default function EditorialStandardsPage(): JSX.Element {
  return (
    <main className="min-h-screen bg-transparent text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <section className="premium-grid relative overflow-hidden bg-white/[0.04]">
        <div className="relative z-10 mx-auto max-w-3xl px-5 pb-14 pt-10 text-center sm:px-6 lg:pb-16 lg:pt-16">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-400">
            <Link href="/" className="hover:text-brand">Home</Link> / <Link href="/about" className="hover:text-brand">About</Link> / <span>Editorial standards</span>
          </nav>
          <div className="mt-6 inline-flex items-center gap-2 rounded-pill border border-brand/20 bg-brand/[0.06] px-4 py-2 text-sm font-semibold text-brand">
            <BookOpenCheck className="h-4 w-4" />
            Editorial standards
          </div>
          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-[-0.04em] sm:text-5xl">
            How we research, write and correct CV Prime content
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-300">
            CV Prime publishes resume guides, statistics, salary ranges, comparison pages and scoring tools that job
            seekers make real decisions with. This page sets out the rules that content follows, where our numbers come
            from, how we use AI, and how to tell us when something is wrong.
          </p>
          <p className="mt-4 text-sm text-slate-400">Last reviewed {LAST_REVIEWED} · Maintained by the CV Prime team, founded by Shishir Babu</p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-14 sm:px-6">
        <h2 className="font-display text-2xl font-bold tracking-[-0.02em]">In short</h2>
        <p className="mt-4 leading-8 text-slate-300">
          CV Prime&rsquo;s editorial standards are the rules every public page on cv-prime.in follows: numbers link to
          their primary source, scoring formulas match the code that runs them, salary figures are ranges with a stated
          method, comparison pages disclose that we make a competing product, AI-drafted text is checked before it is
          published, and errors reported to{' '}
          <a href={`mailto:${SUPPORT_EMAIL}`} className="font-semibold text-brand underline-offset-4 hover:underline">{SUPPORT_EMAIL}</a>{' '}
          are corrected and the page&rsquo;s review date updated.
        </p>

        <div className="mt-10 space-y-4">
          {editorialRules.map((rule, index) => (
            <article key={rule.title} className="rounded-panel border border-white/10 bg-white/[0.04] p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-inner bg-brand/10 font-display text-sm font-bold text-brand">
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-white">{rule.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{rule.body}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white/[0.03] px-5 py-14">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-display text-2xl font-bold tracking-[-0.02em]">Standards by type of content</h2>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-white/[0.05] text-xs uppercase tracking-widest text-slate-400">
                <tr>
                  <th scope="col" className="px-4 py-3">Content</th>
                  <th scope="col" className="px-4 py-3">Examples</th>
                  <th scope="col" className="px-4 py-3">Standard it must meet</th>
                </tr>
              </thead>
              <tbody>
                {contentTypes.map((row) => (
                  <tr key={row.type} className="border-t border-white/10 align-top">
                    <td className="px-4 py-4 font-semibold text-white">
                      <Link href={row.href} className="hover:text-brand">{row.type}</Link>
                    </td>
                    <td className="px-4 py-4 text-slate-300">{row.examples}</td>
                    <td className="px-4 py-4 leading-6 text-slate-300">{row.standard}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-14 sm:px-6">
        <h2 className="font-display text-2xl font-bold tracking-[-0.02em]">Report an error</h2>
        <p className="mt-4 leading-8 text-slate-300">
          Found a wrong number, a broken source, an outdated competitor price or advice that does not hold in your
          industry? Email{' '}
          <a href={`mailto:${SUPPORT_EMAIL}?subject=Correction%20request`} className="font-semibold text-brand underline-offset-4 hover:underline">{SUPPORT_EMAIL}</a>{' '}
          with the page address and what should change. If we agree, we correct the page and update its review date. If
          we disagree, we reply with our source.
        </p>
      </section>

      <section className="bg-white/[0.03] px-5 py-14">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-2xl font-bold tracking-[-0.02em]">Frequently asked questions</h2>
          <div className="mt-8 space-y-5">
            {editorialFaqs.map((faq) => (
              <div key={faq.q} className="rounded-2xl bg-white/[0.04] p-6">
                <h3 className="font-display text-lg font-bold text-white">{faq.q}</h3>
                <p className="mt-3 leading-7 text-slate-300">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 px-5 py-14">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-display text-lg font-bold text-white">Related pages</h2>
          <div className="mt-5 flex flex-wrap gap-3">
            {[
              { href: '/about', label: 'About CV Prime' },
              { href: '/ats-score-methodology', label: 'ATS score methodology' },
              { href: '/statistics', label: 'ATS & resume statistics' },
              { href: '/ats-report-2026', label: 'ATS report 2026' },
              { href: '/salary', label: 'Salary guide India' },
              { href: '/ethics', label: 'Ethics & responsible use' },
              { href: '/best-resume-builders-india', label: 'Best resume builders India' },
              { href: '/blog', label: 'Career blog' },
            ].map((l) => (
              <Link key={l.href} href={l.href} className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-semibold text-slate-300 transition hover:border-brand hover:text-brand">
                {l.label} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-950 px-5 py-16 text-white">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold">Put the advice to work</h2>
          <p className="mt-4 text-lg leading-8 text-slate-300">
            Build an ATS-friendly CV from your real experience and score it against the job you want.
          </p>
          <Link href="/signup?next=/ai-cv" className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-10 py-4 text-base font-bold text-brand-foreground transition hover:bg-brand-strong">
            Build my CV free
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
