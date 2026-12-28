import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { StickyCTA } from '@/components/marketing/StickyCTA';

const URL = 'https://cv-prime.in/resume-after-career-break';
const TITLE = 'Resume After a Career Break — Format, Examples & Tips (India)';
const DESCRIPTION =
  'How to write a resume after a career break: maternity, caregiving, health, study or layoff. Honest gap wording, the right format, sample summary lines and an ATS-safe template — free with AI.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  keywords: [
    'resume after career break',
    'resume for returning to work after break',
    'resume for women returning to work india',
    'career break resume sample',
    'resume after maternity break',
    'how to explain career gap in resume',
    'return to work resume',
    'resume after long gap',
  ],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Resume after a career break — CV Prime' }],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const steps = [
  { t: 'Name the break in one honest line', d: 'List it as an entry in your timeline, e.g. "Career break — full-time caregiving (Jun 2021 – Mar 2024)". A visible, short label reads as confident; a blank stretch invites guesses.' },
  { t: 'Lead with a summary, not a date list', d: 'Open with 2–3 lines on your skills and best results before the recruiter reaches the gap. Mention that you are returning and the role you are targeting.' },
  { t: 'Use a hybrid (skills + reverse-chronological) format', d: 'Put a skills/achievements block above experience so the first screen shows capability. Keep experience reverse-chronological so ATS parsers read dates correctly.' },
  { t: 'Show what you did during the break', d: 'Courses, certifications, freelance or volunteer work, upskilling and projects all count. List only what is real and verifiable.' },
  { t: 'Refresh your keywords', d: 'Compare the target job description with your old resume and add the current tools and terms you have genuinely learned. The ATS keyword matcher shows the gaps.' },
  { t: 'Keep dates as month + year', d: 'Do not hide the gap by listing only years — recruiters notice and it can look evasive. Be consistent and accurate.' },
];

const reasons = [
  { r: 'Maternity / childcare', line: 'Career break — maternity and childcare (2022–2024). Completed Google Data Analytics certificate and took on freelance reporting projects.' },
  { r: 'Caring for a family member', line: 'Career break — full-time family caregiving (2021–2023). Kept skills current through SQL and Excel coursework.' },
  { r: 'Health recovery', line: 'Career break — health recovery (2022–2023). Fully available to work; refreshed skills via online courses.' },
  { r: 'Higher study / exam preparation', line: 'Career break — preparation for competitive exams (2022–2024). Developed analytical and time-management discipline.' },
  { r: 'Layoff / job search', line: 'Career gap — role eliminated in restructuring (Mar 2024); upskilled in cloud fundamentals and consulted part-time.' },
  { r: 'Relocation / relocation of spouse', line: 'Career break — relocation to Pune (2023). Contract work for two clients during the move.' },
];

const summaryExamples = [
  'Marketing manager with 7 years in B2B SaaS, returning after a two-year career break. Led campaigns that doubled qualified leads; recently completed HubSpot and GA4 certifications. Seeking a growth marketing role.',
  'Finance professional (CA Inter, 5 years in FP&A) returning to work after a 3-year break. Strong in budgeting, variance analysis and Excel modelling; refreshed Power BI skills through project work.',
  'Software engineer with 6 years of Java and microservices experience, restarting after a 2-year break. Built and deployed two open-source projects during the break to stay current.',
];

const faqs = [
  { q: 'Should I mention my career break on my resume?', a: 'Yes, briefly and honestly. A one-line entry with the reason (or simply "career break") and the dates is better than leaving an unexplained gap. You do not need to over-explain; save detail for the interview.' },
  { q: 'How long a gap is a problem for recruiters?', a: 'There is no fixed threshold. Short gaps of a few months rarely need comment. Longer breaks are common and increasingly accepted, especially in India where many professionals return after maternity or caregiving. What matters more is a clear summary, current skills and a confident explanation.' },
  { q: 'Which resume format is best after a career break?', a: 'A hybrid format: a strong summary and skills section on top, followed by reverse-chronological experience. Pure functional resumes can confuse ATS parsers and make recruiters suspicious, so avoid them.' },
  { q: 'Do ATS systems reject resumes with employment gaps?', a: 'ATS software parses and ranks resumes by keyword and structure match; it does not usually auto-reject based on a gap. Recruiters may screen for it, so keep dates clean and the gap clearly labelled. Use the free ATS checker to confirm your file parses correctly.' },
  { q: 'Can I list courses and freelance work done during the break?', a: 'Yes, if it is real. Add certifications to your certifications section and freelance or volunteer work as an experience entry with dates. Never invent roles to cover a gap.' },
  { q: 'How do I explain the break in a cover letter?', a: 'Use one sentence: state that you took a break for [reason], that you are ready to return, and connect your skills to the role. The cover letter generator can draft this from your CV and the job description.' },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to write a resume after a career break',
  description: DESCRIPTION,
  step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.t, text: s.d })),
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://cv-prime.in' },
    { '@type': 'ListItem', position: 2, name: 'Resume After a Career Break', item: URL },
  ],
};

export default function ResumeAfterCareerBreakPage(): JSX.Element {
  return (
    <main className="min-h-screen bg-white/[0.04] text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <section className="bg-slate-950 px-5 py-24 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            How to write a resume after a career break
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            A resume after a career break should label the gap honestly in one line, lead with a skills-first summary, and use a hybrid format that is still ATS-readable. Below: the six steps, sample wording by reason, and summary examples.
          </p>
          <Link href="/signup?next=/ai-cv" className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-8 py-3.5 text-base font-bold text-brand-foreground transition hover:bg-brand-strong">
            Build my return-to-work resume free
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="px-5 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display text-3xl font-bold">6 steps to a strong return-to-work resume</h2>
          <ol className="mt-8 space-y-5">
            {steps.map((s, i) => (
              <li key={s.t} className="rounded-2xl bg-white/[0.04] p-6">
                <h3 className="font-display text-lg font-bold">{i + 1}. {s.t}</h3>
                <p className="mt-2 leading-7 text-slate-300">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white/[0.03] px-5 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-3xl font-bold">Sample wording by reason for the break</h2>
          <p className="mt-3 text-slate-300">Adapt these to your own facts — only include activities you actually did.</p>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/[0.06] text-slate-200">
                <tr><th className="px-4 py-3">Reason</th><th className="px-4 py-3">Example resume line</th></tr>
              </thead>
              <tbody>
                {reasons.map((x) => (
                  <tr key={x.r} className="border-t border-white/10 align-top">
                    <td className="px-4 py-3 font-semibold">{x.r}</td>
                    <td className="px-4 py-3 text-slate-300">{x.line}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="px-5 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display text-3xl font-bold">Resume summary examples for returners</h2>
          <ul className="mt-8 space-y-4">
            {summaryExamples.map((e) => (
              <li key={e} className="flex gap-3 rounded-2xl bg-white/[0.04] p-5 leading-7 text-slate-300">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-brand" />
                <span>{e}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white/[0.03] px-5 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center font-display text-3xl font-bold">Career break resume — FAQ</h2>
          <div className="mt-10 space-y-5">
            {faqs.map((f) => (
              <div key={f.q} className="rounded-2xl bg-white/[0.04] p-6">
                <h3 className="font-display text-lg font-bold">{f.q}</h3>
                <p className="mt-3 leading-7 text-slate-300">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 px-5 py-14">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-display text-lg font-bold">Related guides & tools</h2>
          <div className="mt-5 flex flex-wrap gap-3">
            {[
              { href: '/resume-tips/gap-in-resume', label: 'Gap in resume guide' },
              { href: '/career-change-resume', label: 'Career change resume' },
              { href: '/resume-tips/resume-summary', label: 'Resume summary guide' },
              { href: '/resume-format', label: 'Resume formats' },
              { href: '/ats-score-checker', label: 'Free ATS score checker' },
              { href: '/cover-letter-generator', label: 'Cover letter generator' },
              { href: '/resume-builder-for-experienced', label: 'Resume builder for experienced' },
              { href: '/tools/ats-keyword-matcher', label: 'ATS keyword matcher' },
            ].map((l) => (
              <Link key={l.href} href={l.href} className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-semibold text-slate-300 transition hover:border-brand hover:text-brand">
                {l.label} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      <StickyCTA label="Build my comeback resume" message="Return-to-work resume with AI — ATS-ready, free to start" />
    </main>
  );
}
