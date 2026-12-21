import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, Camera, CheckCircle2, XCircle } from 'lucide-react';
import { StickyCTA } from '@/components/marketing/StickyCTA';

const url = 'https://cv-prime.in/photo-on-resume-india';

export const metadata: Metadata = {
  title: 'Should You Put a Photo on Your Resume in India? (2026 Guide)',
  description:
    'Photo on resume India: when to add one, when to skip it, and how it affects ATS parsing. Rules for private jobs, government forms, Gulf and Western applications.',
  alternates: { canonical: url },
  keywords: [
    'photo on resume india',
    'should i put photo on resume',
    'resume with photo india',
    'passport size photo on cv',
    'photo on resume ats',
    'cv photo gulf jobs',
    'resume without photo',
  ],
  openGraph: {
    title: 'Should You Put a Photo on Your Resume in India? | CV Prime',
    description: 'When a resume photo helps, when it hurts, and how it affects ATS parsing — by job type and country.',
    url,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Photo on resume in India — CV Prime' }],
  },
};

const quickAnswer =
  'For most private-sector and MNC jobs in India, leave the photo off: it adds no ATS value, can be parsed badly, and is discouraged in the US, UK, Canada and Australia. Add one only when the employer or form asks for it, such as many government applications, some Gulf employers and some campus drives.';

const rules = [
  { context: 'Indian MNC / IT / startup (online portal)', photo: 'Skip', why: 'Applicant tracking systems read text, not images; a photo only adds layout risk.' },
  { context: 'Government job / PSU application', photo: 'Follow the notification', why: 'These usually specify photo and signature uploads on the form itself — not inside your resume.' },
  { context: 'Campus placement drive', photo: 'Only if the college format asks', why: 'Some placement cells mandate a template with a photo; use that format for the drive only.' },
  { context: 'Gulf (UAE, Saudi, Qatar)', photo: 'Often accepted', why: 'Photos are more common in the region, but many recruiters still do not require one — check the posting.' },
  { context: 'US, UK, Canada, Australia', photo: 'Skip', why: 'Employers there generally avoid photos to reduce bias risk, so they often discard or ignore them.' },
  { context: 'Germany / parts of Europe', photo: 'Optional', why: 'Photos are traditional in some countries but increasingly optional; follow the job ad.' },
];

const doList = [
  'Use a recent, plain-background, front-facing professional photo',
  'Keep it small (about passport size) and in the header only',
  'Put your name, phone, email and city as real text beside it',
  'Export a text-based PDF so contact details stay selectable',
];
const dontList = [
  'Do not use selfies, cropped group photos or filters',
  'Do not make the photo a background or full-width banner',
  'Do not place contact details inside an image',
  'Do not use a two-column layout just to fit the photo',
];

const faqs = [
  {
    q: 'Should I put a photo on my resume in India?',
    a: 'For most private-sector, IT, startup and MNC roles, no. A photo does not improve your ATS match, takes space from content, and can disrupt parsing in photo-heavy templates. Add one only when the employer, form or college format explicitly asks for it.',
  },
  {
    q: 'Does a photo hurt ATS parsing?',
    a: 'ATS software reads text. A small image in the header is usually ignored, but photo-led templates with sidebars, text boxes or details embedded in images can scramble reading order or hide your contact details. If you include a photo, keep contact details as plain text and run the resume through an ATS checker before applying.',
  },
  {
    q: 'Do government job applications need a photo on the resume?',
    a: 'Government and PSU recruitments usually collect a photo and signature through the online application form as separate uploads, with size and format rules in the official notification. Follow that notification — it is the authority, not general resume advice.',
  },
  {
    q: 'Should I add a photo for jobs in the Gulf?',
    a: 'Photos are more common in Gulf hiring than in the US or UK, but not universally required. If the posting or the recruiter asks, add a professional passport-style photo; otherwise a clean photo-free resume is a safe default.',
  },
  {
    q: 'Can I make a resume without a photo and still look professional?',
    a: 'Yes. Strong structure, a targeted summary and quantified achievements carry a resume. CV Prime offers ATS-friendly templates with no photo slot, so layout stays clean and parseable.',
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Should You Put a Photo on Your Resume in India?',
  description: quickAnswer,
  mainEntityOfPage: url,
  dateModified: '2026-12-21',
  author: { '@type': 'Organization', name: 'CV Prime', url: 'https://cv-prime.in' },
  publisher: { '@type': 'Organization', name: 'CV Prime', url: 'https://cv-prime.in' },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://cv-prime.in' },
    { '@type': 'ListItem', position: 2, name: 'Photo on Resume in India', item: url },
  ],
};

const related = [
  { href: '/resume-tips/references-on-resume', label: 'References on a resume' },
  { href: '/resume-format-for-indian-companies', label: 'Resume format for Indian companies' },
  { href: '/government-job-resume', label: 'Government job resume' },
  { href: '/cv-format-for-gulf-jobs', label: 'CV format for Gulf jobs' },
  { href: '/resume-for-abroad', label: 'Resume for abroad' },
  { href: '/biodata-format', label: 'Biodata format' },
  { href: '/ats-resume-template', label: 'ATS resume template' },
  { href: '/ats-score-checker', label: 'Free ATS score checker' },
];

export default function PhotoOnResumeIndiaPage(): JSX.Element {
  return (
    <main className="min-h-screen bg-white/[0.04] text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <section className="relative overflow-hidden bg-slate-950 px-5 py-24 text-white">
        <div className="relative mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-4 py-1.5 text-sm font-bold text-brand">
            <Camera className="h-4 w-4" />
            Resume photo rules, by job type
          </div>
          <h1 className="mt-5 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Should you put a photo on your resume in India?
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">{quickAnswer}</p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link href="/signup?next=/ai-cv" className="inline-flex items-center gap-2 rounded-full bg-brand px-8 py-3.5 text-base font-bold text-brand-foreground transition hover:bg-brand-strong">
              Build an ATS-safe resume free
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/ats-score-checker" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-3.5 text-base font-bold text-white transition hover:border-white/40">
              Check my ATS score
            </Link>
          </div>
        </div>
      </section>

      <section className="px-5 py-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center font-display text-3xl font-bold sm:text-4xl">Photo or no photo: by situation</h2>
          <div className="mt-10 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10 text-left text-slate-300">
                  <th className="pb-3 pr-3 font-semibold">Situation</th>
                  <th className="pb-3 pr-3 font-bold text-brand">Photo?</th>
                  <th className="pb-3 font-semibold">Why</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {rules.map((r) => (
                  <tr key={r.context} className="align-top">
                    <td className="py-3 pr-3 font-semibold text-slate-200">{r.context}</td>
                    <td className="py-3 pr-3 font-semibold text-brand">{r.photo}</td>
                    <td className="py-3 text-slate-300">{r.why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 text-sm leading-6 text-slate-400">
            These are general conventions, not legal rules. When a job posting, form or placement cell gives specific instructions, follow those.
          </p>
        </div>
      </section>

      <section className="bg-white/[0.03] px-5 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center font-display text-3xl font-bold sm:text-4xl">If you do add a photo</h2>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
              <h3 className="font-display text-xl font-bold text-white">Do</h3>
              <ul className="mt-5 space-y-3">
                {doList.map((d) => (
                  <li key={d} className="flex items-start gap-2 text-sm leading-6 text-slate-300">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />{d}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
              <h3 className="font-display text-xl font-bold text-white">Don&apos;t</h3>
              <ul className="mt-5 space-y-3">
                {dontList.map((d) => (
                  <li key={d} className="flex items-start gap-2 text-sm leading-6 text-slate-300">
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />{d}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center font-display text-3xl font-bold">Photo on resume — FAQ</h2>
          <div className="mt-10 space-y-5">
            {faqs.map((faq) => (
              <div key={faq.q} className="rounded-2xl bg-white/[0.04] p-6 shadow-sm">
                <h3 className="font-display text-lg font-bold text-white">{faq.q}</h3>
                <p className="mt-3 leading-7 text-slate-300">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 px-5 py-14">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-display text-lg font-bold text-white">Related guides & tools</h2>
          <div className="mt-5 flex flex-wrap gap-3">
            {related.map((l) => (
              <Link key={l.href} href={l.href} className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-semibold text-slate-300 transition hover:border-brand hover:text-brand">
                {l.label} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-950 px-5 py-20 text-white">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Photo or not, make it ATS-safe</h2>
          <p className="mt-5 text-lg leading-8 text-slate-300">
            CV Prime builds clean, parseable resumes and scores them against the job description. Free to start.
          </p>
          <Link href="/signup?next=/ai-cv" className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-10 py-4 text-base font-bold text-brand-foreground hover:bg-brand-strong transition">
            Build my resume free
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <StickyCTA label="Build my ATS-safe resume" message="Clean, photo-optional, ATS-friendly resumes — free to start" />
    </main>
  );
}
