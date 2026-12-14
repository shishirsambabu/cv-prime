import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, Sparkles } from 'lucide-react';
import { roles } from '@/lib/roleData';
import { resumeSummaryMap, resumeSummaryRoleSlugs } from '@/lib/resumeSummaryData';

const BASE = 'https://cv-prime.in';
const URL = `${BASE}/resume-summary-examples`;
const count = resumeSummaryRoleSlugs.length;

export const metadata: Metadata = {
  title: `Resume Summary Examples for ${count} Jobs (2026, India)`,
  description: `${count * 3} hand-written resume summary examples for ${count} job titles — fresher, experienced and senior versions — plus the 4-part formula, weak-vs-strong rewrites and FAQs.`,
  keywords: [
    'resume summary examples',
    'professional summary examples',
    'resume summary for freshers',
    'cv summary examples',
    'profile summary for resume',
    'resume summary examples india',
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: `Resume Summary Examples for ${count} Jobs | CV Prime`,
    description: `Fresher, experienced and senior resume summary examples for ${count} roles.`,
    url: URL,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Resume summary examples — CV Prime' }],
  },
};

const faqs = [
  {
    q: 'What is a resume summary?',
    a: 'A resume summary (also called a professional summary or profile summary) is a 3–4 sentence paragraph at the top of a resume that states your job title, years of experience, strongest measurable result and core skills. It tells a recruiter in a few seconds why they should keep reading.',
  },
  {
    q: 'What is the difference between a resume summary and an objective?',
    a: 'A summary describes what you have already achieved; an objective describes what you want. Recruiters generally prefer summaries, including for freshers with internships or projects. An objective is mainly useful when changing careers.',
  },
  {
    q: 'How long should a resume summary be?',
    a: '3–4 sentences, roughly 40–70 words. Anything longer gets skimmed. Put detail in your experience bullets instead.',
  },
  {
    q: 'Should a fresher write a resume summary?',
    a: 'Yes. Lead with your degree, then your best internship or project result and 2–3 skills from the job description. Every role page here includes a fresher example.',
  },
  {
    q: 'Does a resume summary help with ATS?',
    a: 'It can. Applicant tracking systems match keywords from the job description, and the summary is a natural place for your exact target title and core skills. Only use keywords your experience can back up.',
  },
];

export default function ResumeSummaryExamplesHub(): JSX.Element {
  const available = roles.filter((r) => resumeSummaryRoleSlugs.includes(r.slug));
  const byIndustry = new Map<string, typeof available>();
  for (const r of available) {
    const list = byIndustry.get(r.industry) ?? [];
    list.push(r);
    byIndustry.set(r.industry, list);
  }
  const groups = Array.from(byIndustry.entries()).sort((a, b) => b[1].length - a[1].length);
  const featured = resumeSummaryMap['software-engineer'];

  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Resume Summary Examples by Job Title',
      url: URL,
      description: `Resume summary examples for ${count} job titles at three experience levels.`,
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: available.length,
        itemListElement: available.map((r, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: `${r.displayTitle} resume summary examples`,
          url: `${URL}/${r.slug}`,
        })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
        { '@type': 'ListItem', position: 2, name: 'Resume Summary Examples', item: URL },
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
      <section className="bg-slate-950 px-5 py-16 text-white">
        <div className="mx-auto max-w-5xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-sm font-bold text-cyan-300">
            <Sparkles className="h-4 w-4" />
            {count * 3} examples · {count} roles · 2026
          </div>
          <h1 className="mt-5 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Resume summary examples by job title
          </h1>
          <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
            <p className="text-xs font-bold uppercase tracking-widest text-cyan-300">Quick answer</p>
            <p className="mt-2 text-lg leading-8 text-slate-200">
              A strong resume summary is 3–4 sentences: <strong>job title + years of experience</strong>, <strong>one measurable result</strong>,{' '}
              <strong>2–3 skills from the job description</strong> and <strong>what you bring next</strong>. Pick your role below for fresher,
              experienced and senior examples written for the Indian job market.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/signup?next=/ai-cv" className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-base font-bold text-brand-foreground hover:bg-brand-strong">
              Write my summary with AI <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/resume-tips/resume-summary" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-base font-bold text-white hover:border-white/40">
              Read the writing guide
            </Link>
          </div>
        </div>
      </section>

      {featured && (
        <section className="px-5 py-12">
          <div className="mx-auto max-w-5xl">
            <h2 className="font-display text-2xl font-bold">Example: experienced software engineer summary</h2>
            <p className="mt-4 rounded-xl bg-white p-5 text-[15px] leading-7 text-slate-900">{featured.experienced}</p>
            <p className="mt-3 text-sm text-slate-400">Title and years → result with a number → named skills → scope of ownership. Figures are illustrative.</p>
          </div>
        </section>
      )}

      <section className="bg-white/[0.03] px-5 py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">Choose your role</h2>
          <div className="mt-8 space-y-10">
            {groups.map(([industry, list]) => (
              <div key={industry}>
                <h3 className="text-sm font-bold uppercase tracking-widest text-cyan-300">{industry}</h3>
                <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {list.map((r) => (
                    <Link key={r.slug} href={`/resume-summary-examples/${r.slug}`} className="group rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-cyan-300">
                      <p className="font-display font-bold text-white group-hover:text-cyan-300">{r.displayTitle} summary →</p>
                      <p className="mt-1 text-xs text-slate-400">Fresher · experienced · senior</p>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">Resume summary — FAQ</h2>
          <div className="mt-8 space-y-4">
            {faqs.map((f) => (
              <div key={f.q} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                <h3 className="font-display font-bold text-white">{f.q}</h3>
                <p className="mt-3 leading-7 text-slate-300">{f.a}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            {[
              { href: '/resume-tips/resume-summary', label: 'Resume summary guide' },
              { href: '/resume-summary-vs-objective', label: 'Summary vs objective' },
              { href: '/resume-objective-examples', label: 'Resume objective examples' },
              { href: '/skills-for-resume', label: 'Skills for resume' },
              { href: '/resume-examples', label: 'Resume examples by role' },
              { href: '/linkedin-headline', label: 'LinkedIn headline examples' },
            ].map((l) => (
              <Link key={l.href} href={l.href} className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-semibold text-slate-300 transition hover:border-brand hover:text-brand">{l.label}</Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-950 px-5 py-20 text-white">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Skip the blank page</h2>
          <p className="mt-5 text-lg leading-8 text-slate-300">Paste a job description and CV Prime&apos;s AI writes a tailored summary and full ATS-friendly resume. Free to start.</p>
          <Link href="/signup?next=/ai-cv" className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-8 py-4 text-base font-bold text-brand-foreground hover:bg-brand-strong">
            Build my resume free <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </main>
  );
}
