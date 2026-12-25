import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, BookOpen, AlertTriangle, CheckCircle2, History } from 'lucide-react';
import { ReportActions } from '@/components/marketing/ReportActions';
import { atsStats, indiaStats, myths, whatActuallyMatters } from '@/lib/verifiedStats';
import type { SourcedStat } from '@/lib/verifiedStats';

const reportUrl = 'https://cv-prime.in/ats-report-2026';
const reportTitle = 'The ATS & Resume Landscape Report — India 2026';
const reportDate = 'December 2026';
const reportVersion = '3.0';
const datePublished = '2026-06-15';
const dateModified = '2026-12-13';

const description =
  'Source-linked ATS research for Indian job seekers: 97.8% Fortune 500 ATS adoption, 7.4-second recruiter screens, the 75% ATS rejection myth, and what actually gets a CV shortlisted.';

export const metadata: Metadata = {
  title: 'ATS & Resume Landscape Report India 2026 — Verified Sources | CV Prime',
  description,
  keywords: [
    'ATS report 2026',
    'ATS statistics India 2026',
    'do ATS reject resumes',
    'ATS research report',
    'ATS adoption Fortune 500',
    'resume screening statistics',
    '75 percent ATS rejection myth',
    'recruiter resume screening time',
    'ATS landscape report',
    'CV Prime research report',
  ],
  alternates: { canonical: reportUrl },
  openGraph: {
    title: 'ATS & Resume Landscape Report India 2026 — CV Prime Research',
    description:
      'Every figure linked to its primary source. ATS adoption, recruiter screening time, the myths that do not hold up, and what gets a CV shortlisted in India.',
    url: reportUrl,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ATS & Resume Landscape Report India 2026 — CV Prime Research' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ATS & Resume Landscape Report India 2026 — CV Prime Research',
    description: '97.8% of the Fortune 500 use an ATS — but the "75% auto-rejected" claim has no study behind it. Source-linked report.',
    images: ['/og-image.png'],
  },
};

// The report only uses third-party figures; CV Prime's own pricing tile from the shared list is not research.
const pipelineStats: SourcedStat[] = indiaStats.filter((item) => !item.sourceUrl.startsWith('https://cv-prime.in'));

const keyFindings = [
  {
    category: 'ATS adoption',
    stat: '97.8%',
    finding: 'of Fortune 500 companies had a detectable applicant tracking system in 2025. Workday (39.2%) and SAP SuccessFactors (13.2%) lead.',
    source: 'Jobscan Fortune 500 ATS audit, 2025',
    sourceUrl: 'https://www.jobscan.co/blog/fortune-500-use-applicant-tracking-systems/',
  },
  {
    category: 'Recruiter behaviour',
    stat: '7.4 sec',
    finding: 'average recruiter first-pass screen. Job titles and section headings drew the most attention.',
    source: 'TheLadders eye-tracking study, 2018',
    sourceUrl: 'https://www.hrdive.com/news/eye-tracking-study-shows-recruiters-look-at-resumes-for-7-seconds/541582/',
  },
  {
    category: 'Auto-rejection',
    stat: '23 of 25',
    finding: 'recruiters interviewed said their ATS does not automatically reject resumes for formatting, content or design. Small, vendor-run sample.',
    source: 'Enhancv recruiter interviews, 2025',
    sourceUrl: 'https://enhancv.com/blog/does-ats-reject-resumes/',
  },
  {
    category: 'Myth check',
    stat: 'No study',
    finding: 'supports the widely repeated "75% of resumes are rejected by ATS" figure. It traces to a 2012 sales claim by Preptel.',
    source: 'Enhancv investigation, 2025',
    sourceUrl: 'https://enhancv.com/blog/does-ats-reject-resumes/',
  },
  {
    category: 'India pipeline',
    stat: '~15 lakh',
    finding: 'engineering graduates a year (order-of-magnitude estimate) compete for entry-level roles screened through ATS portals.',
    source: 'TeamLease estimate, reported by Careers360',
    sourceUrl: 'https://news.careers360.com/btech-engineering-college-aicte-data-course-placement-admission-graduation-aishe-vacant-seats',
  },
];

const removedClaims = [
  { claim: '75% of applications rejected by ATS before a human reads them', reason: 'No primary study; traces to a 2012 Preptel sales claim. Previously misattributed to Jobscan.' },
  { claim: '98% Fortune 500 ATS adoption (iCIMS, 2023)', reason: 'The figure comes from Jobscan’s audit, not iCIMS. Replaced with Jobscan’s 2025 number (97.8%).' },
  { claim: '6-second recruiter scan (TheLadders, 2023)', reason: 'That was TheLadders’ 2012 study. The 2018 follow-up measured 7.4 seconds.' },
  { claim: '8M+ engineers graduate in India annually (AICTE)', reason: 'Roughly 5× too high. The commonly cited estimate is ~15 lakh a year.' },
  { claim: '"CV Prime survey, 2025" (68% send a generic CV; n=1,400)', reason: 'We could not locate the survey data behind this figure, so it is withdrawn until a survey is run and its method published.' },
  { claim: '55% of rejections due to missing keywords; 40% interview uplift; 2–4× callbacks; 47% India ATS growth; and other figures', reason: 'No working link to a primary source could be found. Removed rather than repeated.' },
];

const faqs = [
  {
    q: 'What percentage of resumes are rejected by ATS?',
    a: 'There is no reliable figure. The popular "75% are rejected by ATS" claim has no published methodology and traces to a 2012 sales pitch. Most ATS platforms rank and filter applications; recruiters usually make the reject decision, often after searching the ATS by keyword. The real risk is a CV that parses badly or lacks the job description’s terms, so it never surfaces.',
  },
  {
    q: 'How many companies use an ATS?',
    a: 'Jobscan detected an ATS at 97.8% of Fortune 500 companies in 2025 (98.4% in 2024). No equivalent audit exists for Indian companies, but large IT services firms, banks and MNC offices in India run hiring through ATS-based careers portals such as Workday, SuccessFactors, Taleo, Darwinbox and Zoho Recruit.',
  },
  {
    q: 'Why was this report revised in December 2026?',
    a: 'Version 2.0 repeated figures we could not trace to a primary source, including the 75% ATS rejection claim and a survey whose data we could not locate. Version 3.0 keeps only figures with a working source link and lists every removed claim, so anyone who cited the earlier version can check what changed.',
  },
  {
    q: 'How should I cite this report?',
    a: `For a specific figure, cite the original source linked beside it. To reference the compilation: CV Prime Research. ${reportTitle} (v${reportVersion}). CV Prime, ${reportDate}. ${reportUrl}`,
  },
];

const sourceUrls = Array.from(
  new Set([...atsStats, ...pipelineStats, ...keyFindings].map((item) => item.sourceUrl)),
);

function SourceLink({ href, label }: { href: string; label: string }): JSX.Element {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-3 inline-block text-xs font-semibold text-cyan-300 underline-offset-2 hover:underline print:text-slate-400"
    >
      Source: {label}
    </a>
  );
}

export default function AtsReport2026Page(): JSX.Element {
  return (
    <main className="min-h-screen bg-white/[0.04] text-white">
      {/* Report Hero / Cover */}
      <section className="bg-slate-950 px-5 pb-16 pt-20 text-white print:bg-white/[0.04] print:pt-12">
        <div className="mx-auto max-w-4xl">
          <nav className="mb-8 flex items-center gap-2 text-sm text-slate-400 print:hidden">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link href="/statistics" className="hover:text-white">Statistics</Link>
            <span>/</span>
            <span className="text-white">ATS Report 2026</span>
          </nav>

          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-sm font-bold text-cyan-300 print:hidden">
            <BookOpen className="h-4 w-4" />
            Research Report — Version {reportVersion}
          </div>
          <h1 className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl print:text-3xl">
            {reportTitle}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
            How applicant tracking systems are really used, how long recruiters actually look, which popular ATS
            claims do not hold up, and what gets a CV shortlisted in India. Every figure links to its primary source.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-400">
            <span>First published: June 2026</span>
            <span>·</span>
            <span>Revised: {reportDate}</span>
            <span>·</span>
            <span>Publisher: CV Prime Research</span>
            <span>·</span>
            <span>{sourceUrls.length} linked sources</span>
          </div>

          <ReportActions reportUrl={reportUrl} />
        </div>
      </section>

      {/* Correction notice */}
      <section className="border-b border-amber-400/20 bg-amber-400/5 px-5 py-6">
        <div className="mx-auto flex max-w-5xl items-start gap-3">
          <History className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
          <p className="text-sm leading-6 text-slate-300">
            <strong className="text-white">Revised {reportDate}.</strong> Version 2.0 of this report included figures we could
            not trace to a primary source, including the &ldquo;75% of resumes are rejected by ATS&rdquo; claim. They have
            been removed. See <a href="#corrections" className="font-semibold text-amber-300 underline">what changed</a>.
          </p>
        </div>
      </section>

      {/* Key Findings — Executive Summary */}
      <section className="border-b border-white/10 bg-white/[0.03] px-5 py-16 print:py-10">
        <div className="mx-auto max-w-5xl">
          <div className="mb-2 text-xs font-bold uppercase tracking-widest text-cyan-600">Executive Summary</div>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">{keyFindings.length} key findings</h2>
          <p className="mt-3 text-slate-400">
            In short: almost every large employer uses an ATS, but the ATS mostly ranks and filters. Whether a person
            ever sees your CV depends on whether it parses cleanly and matches the words recruiters search for.
          </p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {keyFindings.map((item) => (
              <div key={item.category} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 shadow-sm">
                <div className="mb-3 inline-block rounded-full bg-white/[0.05] px-3 py-1 text-xs font-semibold text-slate-400">{item.category}</div>
                <p className="font-display text-4xl font-bold text-cyan-600">{item.stat}</p>
                <p className="mt-2 text-sm leading-6 text-slate-300">{item.finding}</p>
                <SourceLink href={item.sourceUrl} label={item.source} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to cite */}
      <section className="bg-cyan-950 px-5 py-10 text-white print:border print:border-white/10 print:bg-white/[0.03]">
        <div className="mx-auto max-w-5xl">
          <p className="text-sm font-bold uppercase tracking-widest text-cyan-300">How to cite this report</p>
          <div className="mt-4 rounded-xl bg-cyan-900/50 p-5 font-mono text-sm leading-7 text-cyan-100 print:bg-white/[0.05] print:text-slate-300">
            CV Prime Research. <em>{reportTitle}</em> (v{reportVersion}). CV Prime, {reportDate}. Available at: {reportUrl}
          </div>
          <p className="mt-4 text-sm text-cyan-300 print:text-slate-400">
            For an individual statistic, please cite the original source linked beside it. Press and research
            enquiries: <span className="underline">hello@cv-prime.in</span>.
          </p>
        </div>
      </section>

      {/* Chapter 1 */}
      <section className="px-5 py-20 print:py-10">
        <div className="mx-auto max-w-5xl">
          <div className="mb-2 text-xs font-bold uppercase tracking-widest text-cyan-600">Chapter 1</div>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">ATS adoption and recruiter behaviour</h2>
          <p className="mt-3 text-slate-400">What the published research says about who uses an ATS and how recruiters read CVs.</p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {atsStats.map((item) => (
              <div key={item.label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <p className="font-display text-4xl font-bold text-cyan-600">{item.stat}</p>
                <p className="mt-2 font-semibold text-white">{item.label}</p>
                <p className="mt-2 text-xs leading-5 text-slate-400">{item.context}</p>
                <SourceLink href={item.sourceUrl} label={item.source} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chapter 2 */}
      <section className="bg-white/[0.03] px-5 py-20 print:py-10">
        <div className="mx-auto max-w-5xl">
          <div className="mb-2 text-xs font-bold uppercase tracking-widest text-red-500">Chapter 2</div>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">ATS myths vs. evidence</h2>
          <p className="mt-3 text-slate-400">Three claims you will see on most resume sites, and what the sources actually show.</p>
          <div className="mt-10 space-y-4">
            {myths.map((row) => (
              <div key={row.claim} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                <p className="flex items-start gap-2 font-semibold text-white">
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
                  {row.claim}
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-300">{row.evidence}</p>
                <SourceLink href={row.sourceUrl} label="evidence" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chapter 3 */}
      <section className="px-5 py-20 print:py-10">
        <div className="mx-auto max-w-5xl">
          <div className="mb-2 text-xs font-bold uppercase tracking-widest text-emerald-500">Chapter 3</div>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">What actually gets a CV shortlisted</h2>
          <p className="mt-3 text-slate-400">
            If the ATS mostly ranks rather than rejects, these are the factors that decide whether a recruiter finds and reads your CV.
          </p>
          <div className="mt-10 space-y-4">
            {whatActuallyMatters.map((item) => (
              <div key={item.factor} className="flex items-start gap-4 rounded-2xl border border-white/10 p-5">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                <div>
                  <p className="font-semibold text-white">{item.factor}</p>
                  <p className="mt-1 text-sm leading-6 text-slate-300">{item.why}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-slate-400">
            CV Prime&apos;s own ATS score weights these same factors. The exact weights and checks are published in our{' '}
            <Link href="/ats-score-methodology" className="font-semibold text-cyan-300 underline">ATS score methodology</Link>.
          </p>
        </div>
      </section>

      {/* Chapter 4 */}
      <section className="bg-white/[0.03] px-5 py-20 print:py-10">
        <div className="mx-auto max-w-5xl">
          <div className="mb-2 text-xs font-bold uppercase tracking-widest text-orange-600">Chapter 4</div>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">India&apos;s entry-level pipeline</h2>
          <p className="mt-3 text-slate-400">
            Why standing out in an ATS search matters for Indian freshers. There is no published audit of ATS use by
            Indian companies, so we do not quote one.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {pipelineStats.map((item) => (
              <div key={item.label} className="rounded-2xl border border-orange-100/20 bg-orange-500/5 p-6">
                <p className="font-display text-4xl font-bold text-orange-500">{item.stat}</p>
                <p className="mt-2 font-semibold text-white">{item.label}</p>
                <p className="mt-2 text-xs leading-5 text-slate-300">{item.context}</p>
                <SourceLink href={item.sourceUrl} label={item.source} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Corrections */}
      <section id="corrections" className="px-5 py-20 print:py-10">
        <div className="mx-auto max-w-5xl">
          <div className="mb-2 text-xs font-bold uppercase tracking-widest text-amber-400">Corrections log</div>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">What changed from version 2.0</h2>
          <p className="mt-3 text-slate-400">
            If you cited version 2.0 (June 2026), please check your citation against this list.
          </p>
          <div className="mt-10 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.04]">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.03]">
                  <th className="p-4 text-left font-semibold text-slate-300">Removed claim</th>
                  <th className="p-4 text-left font-semibold text-slate-300">Why</th>
                </tr>
              </thead>
              <tbody>
                {removedClaims.map((row, i) => (
                  <tr key={row.claim} className={i % 2 === 0 ? '' : 'bg-white/[0.03]'}>
                    <td className="p-4 font-medium text-slate-200">{row.claim}</td>
                    <td className="p-4 text-slate-300">{row.reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-white/10 bg-white/[0.03] px-5 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-8 text-center font-display text-3xl font-bold">Report FAQ</h2>
          <div className="space-y-5">
            {faqs.map((faq) => (
              <div key={faq.q} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                <h3 className="mb-2 font-bold text-white">{faq.q}</h3>
                <p className="text-sm leading-6 text-slate-300">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section className="bg-slate-950 px-5 py-16 text-white print:border-t print:border-white/10 print:bg-white/[0.04] print:py-10">
        <div className="mx-auto max-w-4xl">
          <div className="mb-2 text-xs font-bold uppercase tracking-widest text-slate-400">Methodology & sources</div>
          <h2 className="font-display text-2xl font-bold">How this report was compiled</h2>
          <ul className="mt-6 list-disc space-y-3 pl-5 text-sm leading-7 text-slate-300">
            <li>Only figures with a working link to a primary or first-hand published source are included. Each figure shows its source.</li>
            <li>Vendor research (Jobscan, TheLadders, Enhancv) is labelled as such; sample sizes are stated where the source gives them.</li>
            <li>Where no published data exists — for example, ATS adoption across Indian companies — the report says so instead of estimating.</li>
            <li>CV Prime has not yet run its own survey. When it does, the questionnaire, sample and dates will be published with the results.</li>
            <li>Sources last checked {reportDate}. Report an error: hello@cv-prime.in.</li>
          </ul>
          <div className="mt-6 rounded-xl border border-slate-700 bg-slate-800/50 p-5 print:border-white/10 print:bg-white/[0.03]">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Sources</p>
            <ul className="mt-3 space-y-2 text-xs">
              {sourceUrls.map((url) => (
                <li key={url}>
                  <a href={url} target="_blank" rel="noopener noreferrer" className="break-all text-cyan-300 hover:underline">{url}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Internal links */}
      <section className="border-t border-white/10 px-5 py-12 print:hidden">
        <div className="mx-auto max-w-5xl">
          <p className="mb-4 text-sm font-semibold text-slate-400">Apply what this data shows — free tools from CV Prime</p>
          <div className="flex flex-wrap gap-3">
            {[
              { href: '/ats-checker', label: 'Check my ATS score free' },
              { href: '/ats-score-methodology', label: 'How our ATS score works' },
              { href: '/how-to-pass-ats-screening', label: 'How to pass ATS screening' },
              { href: '/ats-friendly-cv', label: 'ATS-friendly CV guide' },
              { href: '/ai-cv-builder', label: 'AI CV builder' },
              { href: '/statistics', label: 'ATS statistics (verified)' },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-slate-300 hover:border-cyan-300 hover:text-cyan-300"
              >
                {link.label} <ArrowRight className="h-3 w-3" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-950 px-5 py-20 text-white print:hidden">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Make sure recruiters can find your CV</h2>
          <p className="mt-5 text-lg leading-8 text-slate-300">
            Paste a job description and see which of its keywords your CV is missing, and whether it parses cleanly.
          </p>
          <Link
            href="/signup?next=/ai-cv"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-10 py-4 text-base font-bold text-brand-foreground hover:bg-brand-strong"
          >
            Check my CV free
            <ArrowRight className="h-4 w-4" />
          </Link>
          <p className="mt-4 text-sm text-slate-400">
            Or <Link href="/ats-checker" className="underline hover:text-white">use the free ATS checker</Link>
          </p>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              '@context': 'https://schema.org',
              '@type': 'Report',
              name: reportTitle,
              headline: reportTitle,
              description,
              url: reportUrl,
              version: reportVersion,
              datePublished,
              dateModified,
              author: { '@type': 'Organization', name: 'CV Prime', url: 'https://cv-prime.in' },
              publisher: {
                '@type': 'Organization',
                name: 'CV Prime',
                url: 'https://cv-prime.in',
                logo: { '@type': 'ImageObject', url: 'https://cv-prime.in/logo.png' },
              },
              about: [
                { '@type': 'Thing', name: 'Applicant Tracking System' },
                { '@type': 'Thing', name: 'Resume screening India' },
                { '@type': 'Thing', name: 'Recruiter screening behaviour' },
              ],
              citation: sourceUrls,
              correction: {
                '@type': 'CorrectionComment',
                text: 'December 2026: removed figures that could not be traced to a primary source, including the 75% ATS rejection claim. See the corrections log.',
                datePublished: dateModified,
              },
              inLanguage: 'en-IN',
              isAccessibleForFree: true,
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
            {
              '@context': 'https://schema.org',
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://cv-prime.in' },
                { '@type': 'ListItem', position: 2, name: 'Statistics', item: 'https://cv-prime.in/statistics' },
                { '@type': 'ListItem', position: 3, name: 'ATS Report 2026', item: reportUrl },
              ],
            },
          ]),
        }}
      />
    </main>
  );
}
