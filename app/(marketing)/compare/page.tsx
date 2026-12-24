import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, GitCompareArrows } from 'lucide-react';
import { StickyCTA } from '@/components/marketing/StickyCTA';
import { comparisonCategories, comparisonPath, comparisons } from '@/lib/comparisons';

const baseUrl = 'https://cv-prime.in';
const pageUrl = `${baseUrl}/compare`;

export const metadata: Metadata = {
  title: 'CV Prime vs 18 Resume Builders — Comparisons (2026)',
  description:
    'CV Prime compared with Zety, Resume.io, Teal, Rezi, Enhancv, Kickresume, Jobscan, Canva, Overleaf and 9 more on ATS scoring, AI tailoring, INR vs USD pricing and when each tool is the better pick.',
  alternates: { canonical: pageUrl },
  keywords: [
    'resume builder comparison',
    'best resume builder alternatives',
    'zety alternative',
    'resume.io alternative',
    'teal alternative',
    'rezi alternative',
    'jobscan alternative india',
    'resume builder comparison india',
  ],
  openGraph: {
    title: 'Resume Builder Comparisons — CV Prime vs 18 Alternatives',
    description: 'Honest, side-by-side comparisons of CV Prime with 18 resume builders, ATS scanners and general tools.',
    url: pageUrl,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Resume builder comparisons — CV Prime' }],
  },
};

const criteria = [
  { name: 'ATS scoring', detail: 'Does the tool score your resume against a specific job description, not just check formatting?' },
  { name: 'AI tailoring', detail: 'Can it rewrite bullets and add missing keywords for the job you are applying to?' },
  { name: 'ATS-safe output', detail: 'Do its templates parse cleanly, or do columns, graphics and tables break extraction?' },
  { name: 'Pricing for India', detail: 'Is it billed in INR with UPI, or as a USD subscription that needs an international card?' },
  { name: 'Free tier', detail: 'Can you export a usable PDF for free, and does that PDF carry a watermark?' },
];

const faqs = [
  {
    q: 'What is the best alternative to Zety, Resume.io or Novoresume for Indian job seekers?',
    a: 'If ATS screening and pricing matter, CV Prime is built for that case: it scores your resume against the job description, tailors it with AI, and costs ₹999 one-time via UPI or card instead of a USD monthly subscription. Zety, Resume.io and Novoresume are template builders without ATS scoring against a job description. If you only need a specific template design and will not face an ATS, any of them can work.',
  },
  {
    q: 'How is an ATS resume builder different from a template resume builder?',
    a: 'A template builder formats your content into a design. An ATS resume builder also checks how well that content matches a specific job description — keyword coverage, relevant experience and section structure — and tells you what to change. Most large employers filter applications through an applicant tracking system, so the match matters as much as the design.',
  },
  {
    q: 'Are these comparisons neutral?',
    a: 'No — CV Prime wrote them, so read them as a vendor comparison. Each page lists when the other tool is the better choice, and competitor prices and features are taken from their public pages at the time of writing. Pricing changes often, so confirm on the competitor’s own site before you buy.',
  },
  {
    q: 'Should I use Canva, Google Docs or Overleaf for my resume?',
    a: 'They work when a person, not software, will read your resume — for example a design portfolio sent by email. For applications uploaded to a company job portal, heavily designed Canva layouts and some LaTeX templates can lose text during ATS parsing, and none of the three checks your resume against the job description.',
  },
  {
    q: 'Is CV Prime free?',
    a: 'Yes, you can start free with no credit card: ATS scoring, AI tailoring and 3 PDF exports with no watermark. Unlimited exports and Pro templates unlock with a one-time ₹999 payment — there is no subscription or auto-renewal. AI features run on your own OpenRouter key, which typically costs a few paise per run.',
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
    { '@type': 'ListItem', position: 2, name: 'Compare', item: pageUrl },
  ],
};

const itemListSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'CV Prime comparisons with other resume builders',
  numberOfItems: comparisons.length,
  itemListElement: comparisons.map((c, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: `CV Prime vs ${c.competitor}`,
    url: `${baseUrl}${comparisonPath(c.slug)}`,
  })),
};

export default function ComparePage(): JSX.Element {
  return (
    <main className="min-h-screen bg-white/[0.04] text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />

      <section className="relative overflow-hidden bg-slate-950 px-5 py-20 text-white">
        <div className="absolute right-0 top-0 h-[32rem] w-[32rem] rounded-full bg-brand/20 blur-3xl" />
        <div className="relative mx-auto max-w-4xl text-center">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-400">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-slate-200">Compare</span>
          </nav>
          <div className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-4 py-1.5 text-sm font-bold text-brand">
            <GitCompareArrows className="h-4 w-4" />
            {comparisons.length} side-by-side comparisons
          </div>
          <h1 className="mt-5 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            CV Prime vs other resume builders
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            How CV Prime compares with {comparisons.length} resume builders, ATS scanners and general tools on ATS
            scoring, AI tailoring, ATS-safe templates and India pricing — and when the other tool is the better pick.
          </p>
        </div>
      </section>

      <section className="px-5 py-14">
        <div className="mx-auto max-w-4xl rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-white">What we compare</h2>
          <p className="mt-3 leading-7 text-slate-300">
            Every comparison uses the same five questions. CV Prime wrote these pages, so treat them as a vendor
            comparison: each one also says when the other tool fits you better. Competitor pricing comes from their
            public pages and changes often — confirm it before you buy.
          </p>
          <dl className="mt-6 grid gap-4 sm:grid-cols-2">
            {criteria.map((c) => (
              <div key={c.name}>
                <dt className="font-display font-bold text-white">{c.name}</dt>
                <dd className="mt-1 text-sm leading-6 text-slate-400">{c.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {comparisonCategories.map((cat) => {
        const items = comparisons.filter((c) => c.category === cat.id);
        return (
          <section key={cat.id} className="px-5 pb-14">
            <div className="mx-auto max-w-6xl">
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">{cat.title}</h2>
              <p className="mt-2 text-slate-400">{cat.intro}</p>
              <div className="mt-6 grid gap-5 md:grid-cols-2">
                {items.map((c) => (
                  <Link
                    key={c.slug}
                    href={comparisonPath(c.slug)}
                    className="group flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-brand"
                  >
                    <h3 className="font-display text-xl font-bold text-white group-hover:text-brand">
                      CV Prime vs {c.competitor}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-slate-300">{c.summary}</p>
                    <p className="mt-3 text-sm leading-6 text-slate-400">
                      <span className="font-semibold text-slate-200">{c.competitor} may suit you if:</span> {c.theyFitIf}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-brand">
                      Read the full comparison <ArrowRight className="h-4 w-4" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <section className="px-5 pb-14">
        <div className="mx-auto flex max-w-4xl flex-wrap justify-center gap-3 text-sm">
          <Link href="/best-resume-builders-india" className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 font-semibold text-slate-300 hover:border-brand hover:text-brand">
            Best resume builders in India
          </Link>
          <Link href="/best-ai-resume-builder-india-2026" className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 font-semibold text-slate-300 hover:border-brand hover:text-brand">
            Best AI resume builders 2026
          </Link>
          <Link href="/cv-prime-review" className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 font-semibold text-slate-300 hover:border-brand hover:text-brand">
            CV Prime review: pros and cons
          </Link>
          <Link href="/free-ats-checker-vs-paid" className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 font-semibold text-slate-300 hover:border-brand hover:text-brand">
            Free vs paid ATS checkers
          </Link>
          <Link href="/pricing" className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 font-semibold text-slate-300 hover:border-brand hover:text-brand">
            CV Prime pricing
          </Link>
        </div>
      </section>

      <section className="border-t border-white/10 px-5 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center font-display text-2xl font-bold text-white sm:text-3xl">
            Resume builder comparisons — FAQ
          </h2>
          <div className="mt-8 space-y-5">
            {faqs.map((f) => (
              <div key={f.q} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <h3 className="font-display text-lg font-bold text-white">{f.q}</h3>
                <p className="mt-3 leading-7 text-slate-300">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-950 px-5 py-16 text-center">
        <h2 className="font-display text-3xl font-bold text-white">Compare it on your own resume</h2>
        <p className="mx-auto mt-4 max-w-xl text-slate-300">
          Paste a job description, upload your current CV and see the ATS score and tailored version — free, no card.
        </p>
        <Link
          href="/signup?next=/ai-cv"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-8 py-3.5 text-base font-bold text-brand-foreground transition hover:bg-brand-strong"
        >
          Build my ATS resume free
          <ArrowRight className="h-4 w-4" />
        </Link>
      </section>

      <StickyCTA />
    </main>
  );
}
