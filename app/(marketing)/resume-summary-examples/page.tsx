import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, CheckCircle2, Sparkles, XCircle } from 'lucide-react';
import { rolesByFamily, summaryRoleSlugs } from '@/lib/summaryData';

const BASE = 'https://cv-prime.in';
const URL = `${BASE}/resume-summary-examples`;
const roleCount = summaryRoleSlugs.length;

export const metadata: Metadata = {
  title: `Resume Summary Examples 2026: ${roleCount} Roles, Fresher to Senior`,
  description: `Professional resume summary examples for ${roleCount} roles in India — fresher, mid-level, senior and career-change versions, a 4-part formula, weak vs strong examples and ATS keyword tips.`,
  keywords: [
    'resume summary examples',
    'professional summary for resume',
    'resume summary for freshers',
    'cv profile summary examples',
    'profile summary for resume',
    'resume summary examples india',
    'career summary examples',
    'how to write a resume summary',
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: `Resume Summary Examples 2026 — ${roleCount} Roles | CV Prime`,
    description: `Copy-and-edit resume summaries for ${roleCount} roles at every experience level, with a 4-part formula and ATS tips.`,
    url: URL,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Resume summary examples — CV Prime' }],
  },
};

const faqs = [
  {
    q: 'What is a resume summary?',
    a: 'A resume summary (also called a professional summary or profile summary) is a 2–4 sentence paragraph at the top of your resume that states your job title and experience, your most relevant skills and one proof point. It tells a recruiter in a few seconds why you fit the role and gives an ATS the keywords it is screening for.',
  },
  {
    q: 'How long should a resume summary be?',
    a: '40–70 words, or 2–4 lines on the page, is enough for almost every role. Freshers can stay at the lower end; senior candidates can use the full four lines. Anything longer reads as a cover letter and gets skimmed.',
  },
  {
    q: 'Should I write a summary or an objective?',
    a: 'Write a summary if you have any relevant experience, internships or projects — it leads with what you offer. A one-line objective only makes sense if you have no experience at all or are changing careers and need to name the target role. See our summary vs objective guide for examples of both.',
  },
  {
    q: 'Do recruiters and ATS read the summary?',
    a: 'Yes. Recruiters read the top of the resume first, and most ATS tools index the summary text along with the rest of the document, so using the exact job title and the skills named in the job description there helps keyword matching.',
  },
  {
    q: 'Can I use the same summary for every application?',
    a: 'Keep the structure, but change the skills and result to match each job description. Tailoring the summary is the fastest high-impact edit you can make per application — CV Prime does it automatically when you paste a job description.',
  },
];

const formula = [
  { h: 'Title + years', p: '“Data Analyst with 4+ years in e-commerce analytics”' },
  { h: '2–3 JD skills', p: 'The hard skills the job description repeats most, in its exact spelling' },
  { h: 'One measurable result', p: 'What changed, by how much, for whom — with your real number' },
  { h: 'Optional specialism', p: 'One concrete strength, domain or certification — not “hardworking”' },
];

export default function ResumeSummaryExamplesHub(): JSX.Element {
  const groups = rolesByFamily();

  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Resume Summary Examples by Role',
      description: `Resume summary examples for ${roleCount} roles at fresher, mid-level, senior and career-change levels.`,
      url: URL,
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: roleCount,
        itemListElement: groups
          .flatMap((g) => g.roles)
          .map((r, i) => ({ '@type': 'ListItem', position: i + 1, name: `${r.displayTitle} resume summary`, url: `${URL}/${r.slug}` })),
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
      <section className="bg-slate-950 px-5 py-20 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-sm font-bold text-cyan-300">
            <Sparkles className="h-4 w-4" />
            {roleCount} roles · 4 experience levels each
          </div>
          <h1 className="mt-5 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Resume summary examples for every role
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Pick your role for fresher, mid-level, senior and career-change summaries you can copy and edit — each built
            around the skills recruiters screen for in that role.
          </p>
          <div className="mx-auto mt-8 max-w-2xl rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-left">
            <p className="text-xs font-bold uppercase tracking-widest text-cyan-300">Quick answer</p>
            <p className="mt-2 leading-7 text-slate-200">
              A resume summary is a 2–4 sentence (40–70 word) paragraph at the top of your resume. Write it as:
              job title + years of experience, the 2–3 skills the job description asks for most, and one measurable
              result. Skip generic traits like &ldquo;hardworking&rdquo; and statements about what you want.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/signup?next=/ai-cv" className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-base font-bold text-brand-foreground hover:bg-brand-strong">
              Write my summary with AI <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/resume-tips/resume-summary" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-base font-bold text-white hover:border-white/40">
              Summary writing guide
            </Link>
          </div>
        </div>
      </section>

      <section className="px-5 py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">The 4-part resume summary formula</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {formula.map((f, i) => (
              <div key={f.h} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <p className="text-sm font-bold text-cyan-300">Step {i + 1}</p>
                <p className="mt-1 font-display font-bold text-white">{f.h}</p>
                <p className="mt-2 text-sm leading-6 text-slate-300">{f.p}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-red-900/40 bg-red-950/30 p-6">
              <p className="flex items-center gap-2 font-bold text-red-200"><XCircle className="h-5 w-5" /> Weak</p>
              <p className="mt-3 italic leading-7 text-slate-300">
                &ldquo;Hardworking and passionate professional seeking a challenging position in a reputed organisation where I can utilise my skills.&rdquo;
              </p>
            </div>
            <div className="rounded-2xl border border-emerald-900/40 bg-emerald-950/30 p-6">
              <p className="flex items-center gap-2 font-bold text-emerald-200"><CheckCircle2 className="h-5 w-5" /> Strong</p>
              <p className="mt-3 leading-7 text-slate-200">
                &ldquo;Data Analyst with 4+ years in e-commerce, skilled in SQL, Python and Power BI. Built dashboards used by the
                category team that cut weekly reporting time by 60%. Known for clear data storytelling to non-technical leaders.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white/[0.03] px-5 py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">Resume summary examples by role</h2>
          <div className="mt-8 space-y-10">
            {groups.map((g) => (
              <div key={g.family}>
                <h3 className="font-display text-lg font-bold text-cyan-200">{g.label}</h3>
                <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {g.roles.map((r) => (
                    <Link key={r.slug} href={`/resume-summary-examples/${r.slug}`} className="group rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 transition hover:border-cyan-300">
                      <span className="font-semibold text-white group-hover:text-cyan-300">{r.displayTitle} summary →</span>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">Resume summary FAQ</h2>
          <div className="mt-8 space-y-4">
            {faqs.map((f) => (
              <div key={f.q} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                <h3 className="font-display font-bold text-white">{f.q}</h3>
                <p className="mt-3 leading-7 text-slate-300">{f.a}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-slate-400">
            <Link href="/resume-summary-vs-objective" className="hover:text-cyan-300">Summary vs objective</Link>
            <Link href="/resume-objective-examples" className="hover:text-cyan-300">Resume objective examples</Link>
            <Link href="/skills-for-resume" className="hover:text-cyan-300">Skills for resume</Link>
            <Link href="/resume-examples" className="hover:text-cyan-300">Resume examples</Link>
          </div>
        </div>
      </section>

      <section className="bg-slate-950 px-5 py-20 text-white">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Get a summary tailored to the exact job</h2>
          <p className="mt-5 text-lg leading-8 text-slate-300">
            Paste a job description and your current CV — CV Prime&apos;s AI writes the summary and the rest of your resume in that job&apos;s keywords.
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
