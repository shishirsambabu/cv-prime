import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, Globe2, XCircle, ListOrdered, Lightbulb } from 'lucide-react';
import { countryResumeGuides, countryResumeMap, countryResumeSlugs } from '@/lib/countryResumeData';

interface CountryPageProps {
  params: { country: string };
}

export const dynamicParams = false;

export function generateStaticParams(): { country: string }[] {
  return countryResumeSlugs.map((country) => ({ country }));
}

export function generateMetadata({ params }: CountryPageProps): Metadata {
  const guide = countryResumeMap.get(params.country);
  if (!guide) return {};
  const url = `https://cv-prime.in/resume-format/${guide.slug}`;
  const title = `${guide.country} Resume Format 2026 — Guide for Indian Applicants`;
  const description = `How to format a resume for ${guide.country} jobs: ${guide.pageLength.toLowerCase()}, ${guide.paperSize}, photo rules, what to remove from an Indian resume, section order, and FAQs.`;
  const country = guide.country.toLowerCase();
  return {
    title,
    description,
    keywords: [
      `${country} resume format`,
      `${country} cv format`,
      `resume format for ${country} jobs`,
      `${country} resume format for indian`,
      `how to write a resume for ${country}`,
      `${country} cv template`,
    ],
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | CV Prime`,
      description,
      url,
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: `${guide.country} resume format — CV Prime` }],
    },
    twitter: { card: 'summary_large_image', title: `${title} | CV Prime`, description },
  };
}

const INDIA_BASELINE = {
  pageLength: '1–3 pages; often longer',
  paperSize: 'A4',
  photo: 'Common, especially for freshers',
  personalDetails: 'DOB, gender, marital status, father\'s name often included',
  spelling: 'Indian / British English',
  references: 'Often a "Declaration" with signature',
  workAuthorisation: 'Not applicable',
};

export default function CountryResumeFormatPage({ params }: CountryPageProps): JSX.Element {
  const guide = countryResumeMap.get(params.country);
  if (!guide) notFound();

  const url = `https://cv-prime.in/resume-format/${guide.slug}`;
  const comparisonRows: { label: string; india: string; target: string }[] = [
    { label: 'What it is called', india: 'Resume / CV / Biodata', target: guide.documentName },
    { label: 'Length', india: INDIA_BASELINE.pageLength, target: guide.pageLength },
    { label: 'Paper size', india: INDIA_BASELINE.paperSize, target: guide.paperSize },
    { label: 'Photo', india: INDIA_BASELINE.photo, target: guide.photo },
    { label: 'Personal details', india: INDIA_BASELINE.personalDetails, target: guide.personalDetails },
    { label: 'Spelling', india: INDIA_BASELINE.spelling, target: guide.spelling },
    { label: 'References', india: INDIA_BASELINE.references, target: guide.references },
    { label: 'Work authorisation', india: INDIA_BASELINE.workAuthorisation, target: guide.workAuthorisation },
  ];
  const otherCountries = countryResumeGuides.filter((g) => g.slug !== guide.slug);

  return (
    <main className="min-h-screen bg-white/[0.04] text-white">
      <nav aria-label="Breadcrumb" className="border-b border-white/10 bg-white/[0.04] px-5 py-3">
        <div className="mx-auto flex max-w-4xl items-center gap-2 text-sm text-slate-400">
          <Link href="/" className="hover:text-cyan-300">Home</Link>
          <span>/</span>
          <Link href="/resume-format" className="hover:text-cyan-300">Resume Format</Link>
          <span>/</span>
          <span className="text-white">{guide.country}</span>
        </div>
      </nav>

      <section className="bg-slate-950 px-5 py-16 text-white">
        <div className="mx-auto max-w-4xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-sm font-bold text-cyan-300">
            <Globe2 className="h-4 w-4" />
            Country guide · 2026
          </div>
          <h1 className="mt-5 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            {guide.country} resume format: a guide for Indian applicants
          </h1>
          <div className="mt-6 rounded-2xl border border-cyan-400/30 bg-cyan-400/10 p-6">
            <p className="text-sm font-bold uppercase tracking-widest text-cyan-300">Short answer</p>
            <p className="mt-2 text-lg leading-8 text-slate-200">{guide.shortAnswer}</p>
          </div>
          <Link
            href="/signup?next=/ai-cv"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-8 py-3 text-base font-bold text-brand-foreground hover:bg-brand-strong"
          >
            Build a {guide.country} resume with AI
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="px-5 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">{guide.country} resume rules at a glance</h2>
          <dl className="mt-8 overflow-hidden rounded-2xl border border-white/10">
            {guide.quickRules.map((rule, i) => (
              <div
                key={rule.label}
                className={`flex flex-col gap-1 px-6 py-4 sm:flex-row sm:gap-6 ${i % 2 === 0 ? 'bg-white/[0.06]' : 'bg-white/[0.03]'}`}
              >
                <dt className="w-40 shrink-0 font-semibold text-slate-200">{rule.label}</dt>
                <dd className="text-sm leading-6 text-slate-300">{rule.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-white/[0.03] px-5 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">Indian resume vs {guide.country} resume</h2>
          <p className="mt-3 text-slate-400">
            The conventions that change when you apply from India to {guide.country}.
          </p>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="bg-slate-950 text-slate-200">
                <tr>
                  <th scope="col" className="px-5 py-3 font-semibold">Element</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Typical Indian resume</th>
                  <th scope="col" className="px-5 py-3 font-semibold">{guide.country}</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, i) => (
                  <tr key={row.label} className={i % 2 === 0 ? 'bg-white/[0.06]' : 'bg-white/[0.03]'}>
                    <th scope="row" className="px-5 py-3 font-semibold text-slate-200">{row.label}</th>
                    <td className="px-5 py-3 text-slate-400">{row.india}</td>
                    <td className="px-5 py-3 text-slate-200">{row.target}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="px-5 py-16">
        <div className="mx-auto grid max-w-4xl gap-10 md:grid-cols-2">
          <div>
            <div className="flex items-center gap-3">
              <XCircle className="h-6 w-6 text-rose-400" />
              <h2 className="font-display text-2xl font-bold">Remove from your Indian resume</h2>
            </div>
            <ul className="mt-6 space-y-3">
              {guide.removeFromIndianResume.map((item) => (
                <li key={item} className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-slate-300">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="flex items-center gap-3">
              <ListOrdered className="h-6 w-6 text-cyan-400" />
              <h2 className="font-display text-2xl font-bold">Recommended section order</h2>
            </div>
            <ol className="mt-6 space-y-3">
              {guide.sectionOrder.map((section, i) => (
                <li key={section} className="flex gap-4 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-slate-300">
                  <span className="font-bold text-cyan-300">{i + 1}</span>
                  {section}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-white/[0.03] px-5 py-16">
        <div className="mx-auto max-w-4xl">
          <div className="flex items-center gap-3">
            <Lightbulb className="h-6 w-6 text-amber-300" />
            <h2 className="font-display text-2xl font-bold sm:text-3xl">Tips for Indian candidates applying to {guide.country}</h2>
          </div>
          <div className="mt-8 space-y-3">
            {guide.localTips.map((tip, i) => (
              <div key={tip} className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cyan-500/10 text-sm font-bold text-cyan-300">
                  {i + 1}
                </div>
                <p className="leading-7 text-slate-300">{tip}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">{guide.country} resume format — FAQs</h2>
          <div className="mt-8 space-y-4">
            {guide.faqs.map((faq) => (
              <div key={faq.q} className="rounded-2xl border border-white/10 p-6">
                <h3 className="font-display font-bold text-white">{faq.q}</h3>
                <p className="mt-3 leading-7 text-slate-300">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-white/[0.03] px-5 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-xl font-bold">Resume formats for other countries</h2>
          <div className="mt-5 flex flex-wrap gap-3">
            {otherCountries.map((g) => (
              <Link
                key={g.slug}
                href={`/resume-format/${g.slug}`}
                className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-semibold text-slate-300 transition hover:border-cyan-300 hover:text-cyan-300"
              >
                {g.country} →
              </Link>
            ))}
          </div>
          <h2 className="mt-10 font-display text-xl font-bold">Related guides</h2>
          <div className="mt-5 flex flex-wrap gap-3">
            {[
              { href: '/resume-format', label: 'Resume format guide' },
              { href: '/resume-vs-cv', label: 'Resume vs CV' },
              { href: '/ats-checker', label: 'Free ATS checker' },
              { href: '/cover-letter-generator', label: 'AI cover letter generator' },
              { href: '/templates', label: 'ATS-ready templates' },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-semibold text-slate-300 transition hover:border-cyan-300 hover:text-cyan-300"
              >
                {link.label} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-950 px-5 py-20 text-white">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Tailor your resume for {guide.country} in minutes</h2>
          <p className="mt-5 text-lg leading-8 text-slate-300">
            Paste a {guide.country} job description and CV Prime rewrites your resume to match it, scores ATS fit, and exports a clean PDF. Free to start.
          </p>
          <Link
            href="/signup?next=/ai-cv"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-10 py-4 text-base font-bold text-brand-foreground hover:bg-brand-strong"
          >
            Start my {guide.country} resume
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
              headline: `${guide.country} Resume Format 2026 — Guide for Indian Applicants`,
              description: guide.shortAnswer,
              url,
              datePublished: '2026-12-01',
              dateModified: '2026-12-01',
              author: { '@type': 'Organization', name: 'CV Prime', url: 'https://cv-prime.in' },
              publisher: { '@type': 'Organization', name: 'CV Prime', url: 'https://cv-prime.in' },
            },
            {
              '@context': 'https://schema.org',
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://cv-prime.in' },
                { '@type': 'ListItem', position: 2, name: 'Resume Format', item: 'https://cv-prime.in/resume-format' },
                { '@type': 'ListItem', position: 3, name: guide.country, item: url },
              ],
            },
            {
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: guide.faqs.map((faq) => ({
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
