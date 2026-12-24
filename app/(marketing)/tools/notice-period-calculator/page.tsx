import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, Zap, ShieldCheck, CalendarDays } from 'lucide-react';
import { NoticePeriodCalculator } from '@/components/tools/NoticePeriodCalculator';
import { calculateNoticePeriod, formatLongDate } from '@/lib/noticePeriod';
import type { NoticeUnit } from '@/lib/noticePeriod';

const PAGE_URL = 'https://cv-prime.in/tools/notice-period-calculator';
const TITLE = 'Notice Period Calculator — Find Your Last Working Day (Free)';
const DESCRIPTION =
  'Free notice period calculator for India: enter your resignation date and 30/60/90-day or 1–3 month notice to get your exact last working day, working days left, and an estimated buyout amount.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  keywords: [
    'notice period calculator',
    'last working day calculator',
    'notice period calculator india',
    '90 days notice period calculator',
    '60 days notice period calculator',
    'notice period end date calculator',
    'notice period buyout calculator',
    'how to calculate notice period',
    'resignation last working day',
  ],
  openGraph: {
    title: TITLE,
    description:
      'Get your exact last working day from your resignation date and notice period. 30/60/90 days or months, leave adjustment, and buyout estimate. Free, no signup.',
    url: PAGE_URL,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Notice period calculator — CV Prime' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: 'Find your exact last working day from your resignation date and notice period. Free, no signup.',
    images: ['/og-image.png'],
  },
};

const EXAMPLE_DATE = '2027-01-15';

const EXAMPLES: Array<{ label: string; amount: number; unit: NoticeUnit }> = [
  { label: '30 days', amount: 30, unit: 'days' },
  { label: '1 month', amount: 1, unit: 'months' },
  { label: '60 days', amount: 60, unit: 'days' },
  { label: '2 months', amount: 2, unit: 'months' },
  { label: '90 days', amount: 90, unit: 'days' },
  { label: '3 months', amount: 3, unit: 'months' },
];

const exampleRows = EXAMPLES.map((example) => {
  const result = calculateNoticePeriod({
    resignationDate: EXAMPLE_DATE,
    amount: example.amount,
    unit: example.unit,
    countResignationDay: true,
    earlyReleaseDays: 0,
  });
  return {
    label: example.label,
    lastDay: result ? formatLongDate(result.lastWorkingDay) : '—',
    days: result?.calendarDaysServed ?? 0,
    weekdays: result?.weekdaysServed ?? 0,
  };
});

const steps = [
  {
    name: 'Find your notice period',
    text: 'Check your appointment letter or HR policy for the notice period that applies to you — it is usually stated in days (30, 60, 90) or months (1, 2, 3), and is often shorter during probation.',
  },
  {
    name: 'Pick the start date',
    text: 'Enter the date you submitted (or HR accepted) your resignation. Most Indian employers count that date as day 1 of the notice period.',
  },
  {
    name: 'Add the notice length',
    text: 'For days, add the number of days and subtract one (when the resignation date is day 1). For months, move to the same date in the target month and subtract one day.',
  },
  {
    name: 'Subtract any early release',
    text: 'If your manager approves adjusting earned leave against notice, or you buy out part of it, subtract those days to get the actual last working day.',
  },
];

const faqs = [
  {
    q: 'How is the last working day calculated from a notice period?',
    a: 'Start from your resignation date and add the notice period. If your company counts the resignation date as day 1 — the most common convention in India — the last working day is the resignation date plus the notice length, minus one day. For example, resigning on 15 Jan 2027 with a 30-day notice gives a last working day of 13 Feb 2027. Subtract any days your manager releases you early (leave adjustment or buyout).',
  },
  {
    q: 'Is a 90-day notice period the same as 3 months?',
    a: 'No, they usually end on different dates. "90 days" is a fixed count of calendar days, while "3 months" ends on the same date three months later, so the length depends on which months you serve. Resigning on 1 Jun 2027, a 90-day notice ends on 29 Aug 2027, but a 3-month notice ends on 31 Aug 2027 (92 days). Use the exact wording in your appointment letter.',
  },
  {
    q: 'Are weekends and holidays included in the notice period?',
    a: 'In most Indian employment contracts the notice period is counted in calendar days, so weekends and public holidays are included. The calculator also shows the number of Monday–Friday working days so you can plan handover work. If your last working day lands on a weekend, many companies process the exit on the preceding business day — confirm with HR.',
  },
  {
    q: 'Can I adjust my leave balance against the notice period?',
    a: 'Only if your company policy allows it and your manager approves. Many employers do not allow earned leave to be offset against notice and instead encash the leave balance in the full-and-final settlement. If adjustment is approved, enter those days as early release days above.',
  },
  {
    q: 'How is notice period buyout calculated?',
    a: 'A common formula is (monthly salary ÷ 30) × number of days not served. Some employers divide by 26 working days, and the offer letter decides whether basic or gross salary is used. The amount is usually recovered from your full-and-final settlement, or your new employer may reimburse it. Treat the calculator\'s figure as an estimate and confirm the exact basis with HR.',
  },
  {
    q: 'Can my employer refuse to let me leave early?',
    a: 'Early release is at the employer\'s discretion. Your contract governs the notice period, so the employer can ask you to serve it in full, accept a buyout, or release you early. Get any early release or buyout agreement in writing, and make sure you will receive a relieving letter and experience letter before your last day.',
  },
  {
    q: 'What should I do during my notice period?',
    a: 'Complete a written handover, return company assets, collect your relieving and experience letters, and check your full-and-final settlement (salary, leave encashment, bonus, deductions). If you are still job-hunting, use the time to update your resume for each role you apply to and prepare for interviews — recruiters in India routinely ask for your notice period and last working day.',
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to calculate your last working day from a notice period',
  step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.name, text: s.text })),
};

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'CV Prime Notice Period Calculator',
  url: PAGE_URL,
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Web',
  description:
    'Free calculator that finds your last working day from a resignation date and notice period (days, weeks, or months), with leave adjustment and buyout estimate. No signup.',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://cv-prime.in' },
    { '@type': 'ListItem', position: 2, name: 'Free Tools', item: 'https://cv-prime.in/tools' },
    { '@type': 'ListItem', position: 3, name: 'Notice Period Calculator', item: PAGE_URL },
  ],
};

export default function NoticePeriodCalculatorPage(): JSX.Element {
  return (
    <main className="min-h-screen bg-white/[0.04] text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-950 px-5 py-20 text-white">
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-brand/20 blur-3xl" />
        <div className="relative mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-4 py-1.5 text-sm font-bold text-brand">
            <CalendarDays className="h-4 w-4" />
            Free · Instant · No login
          </div>
          <h1 className="mt-5 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Notice period calculator
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-300">
            Enter your resignation date and notice period to get your exact last working day — for 30, 60 or 90 days or 1–3
            months — plus working days left, leave adjustment and an estimated buyout amount.
          </p>
        </div>
      </section>

      {/* Tool */}
      <section className="px-5 py-12">
        <div className="mx-auto max-w-3xl">
          <NoticePeriodCalculator />
        </div>
      </section>

      {/* Trust row */}
      <section className="px-5 pb-8">
        <div className="mx-auto flex max-w-5xl flex-wrap justify-center gap-x-10 gap-y-3 text-center text-sm text-slate-400">
          <span className="inline-flex items-center gap-2"><Zap className="h-4 w-4 text-brand" /> Instant, unlimited use</span>
          <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-brand" /> Runs in your browser, nothing stored</span>
        </div>
      </section>

      {/* Definition — written to be quotable */}
      <section className="px-5 py-12">
        <div className="mx-auto max-w-3xl rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h2 className="font-display text-2xl font-bold">What is a notice period?</h2>
          <p className="mt-4 leading-7 text-slate-300">
            A <strong className="text-white">notice period</strong> is the time between resigning and your last working day
            that your employment contract requires you to keep working, so your employer can arrange a handover or
            replacement. In India it is typically 30, 60 or 90 days (or 1–3 months), is usually counted in calendar days
            including weekends, and is often shorter during probation. The{' '}
            <strong className="text-white">last working day (LWD)</strong> is the final day of that period, after any early
            release your employer approves.
          </p>
        </div>
      </section>

      {/* Worked examples */}
      <section className="bg-white/[0.03] px-5 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center font-display text-2xl font-bold sm:text-3xl">
            Last working day examples — resignation on {formatLongDate(EXAMPLE_DATE)}
          </h2>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.04]">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.03] text-left">
                  <th className="p-3 font-semibold text-slate-300">Notice period</th>
                  <th className="p-3 font-semibold text-slate-300">Last working day</th>
                  <th className="p-3 font-semibold text-slate-300">Calendar days</th>
                  <th className="p-3 font-semibold text-slate-300">Mon–Fri days</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {exampleRows.map((row) => (
                  <tr key={row.label}>
                    <td className="p-3 font-semibold text-slate-200">{row.label}</td>
                    <td className="p-3 text-slate-300">{row.lastDay}</td>
                    <td className="p-3 text-slate-300">{row.days}</td>
                    <td className="p-3 text-slate-300">{row.weekdays}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-center text-xs text-slate-400">
            Resignation date counted as day 1, no early release. &ldquo;Days&rdquo; and &ldquo;months&rdquo; end on different dates —
            use the exact wording in your contract.
          </p>
        </div>
      </section>

      {/* How to */}
      <section className="px-5 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center font-display text-2xl font-bold sm:text-3xl">How to calculate your last working day</h2>
          <ol className="mt-8 space-y-4">
            {steps.map((step, i) => (
              <li key={step.name} className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-brand-foreground">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-display font-bold text-white">{step.name}</h3>
                  <p className="mt-1 leading-7 text-slate-300">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white/[0.03] px-5 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center font-display text-2xl font-bold sm:text-3xl">Notice period — FAQ</h2>
          <div className="mt-8 space-y-5">
            {faqs.map((faq) => (
              <div key={faq.q} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <h3 className="font-display text-lg font-bold text-white">{faq.q}</h3>
                <p className="mt-3 leading-7 text-slate-300">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Internal links */}
      <section className="border-t border-white/10 px-5 py-12">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-display text-lg font-bold text-white">Changing jobs? More free tools & guides</h2>
          <div className="mt-5 flex flex-wrap gap-3">
            {[
              { href: '/tools', label: 'All free tools' },
              { href: '/relieving-letter-format', label: 'Relieving & experience letter format' },
              { href: '/tools/ai-salary-negotiation', label: 'AI salary negotiation' },
              { href: '/tools/ats-keyword-matcher', label: 'ATS keyword matcher' },
              { href: '/tailor-resume-to-job-description', label: 'Tailor your resume to a JD' },
              { href: '/resume-builder-for-experienced', label: 'Resume for experienced professionals' },
              { href: '/career-change-resume', label: 'Career change resume' },
              { href: '/job-application-tracker', label: 'Job application tracker' },
              { href: '/salary', label: 'Salary guides by role' },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-semibold text-slate-300 transition hover:border-brand hover:text-brand"
              >
                {l.label} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-950 px-5 py-16 text-white">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold">Make your notice period count.</h2>
          <p className="mt-4 text-slate-300">
            CV Prime tailors your resume to each job description and checks it against ATS filters, so you can line up the
            next offer before your last working day. Free to start.
          </p>
          <Link
            href="/signup?next=/ai-cv"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand px-8 py-3.5 text-base font-bold text-brand-foreground transition hover:bg-brand-strong"
          >
            Build my resume free <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
