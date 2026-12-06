import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowRight, CheckCircle2, XCircle } from 'lucide-react';
import { roleSkills, roleSkillsMap, roleSkillsSlugs } from '@/lib/roleSkillsData';
import { roleMap } from '@/lib/roleData';
import { salaryDataMap } from '@/lib/salaryData';

interface PageProps {
  params: { role: string };
}

const baseUrl = 'https://cv-prime.in';

export const dynamicParams = false;

export function generateStaticParams(): Array<{ role: string }> {
  return roleSkillsSlugs.map((slug) => ({ role: slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const data = roleSkillsMap.get(params.role);
  if (!data) return { title: 'Skills for Resume — CV Prime' };

  const title = data.displayTitle;
  const lower = title.toLowerCase();
  const topSkills = data.skillGroups.flatMap((g) => g.skills).slice(0, 4).join(', ');
  const description = `Skills for a ${lower} resume in 2026: ${topSkills} and more, grouped the way ATS reads them. Includes a copy-ready skills section, proof bullets, and skills to remove.`;
  const url = `${baseUrl}/skills-for-resume/${data.slug}`;

  return {
    title: `${title} Skills for Resume (2026) — Hard & Soft Skills List`,
    description,
    keywords: [
      `${lower} skills for resume`,
      `${lower} resume skills`,
      `skills for ${lower} resume`,
      `${lower} skills list`,
      `${lower} technical skills`,
      `${lower} key skills india`,
    ],
    alternates: { canonical: url },
    openGraph: {
      title: `${title} Skills for Resume (2026) | CV Prime`,
      description,
      url,
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: `${title} skills for resume — CV Prime` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} Skills for Resume (2026) | CV Prime`,
      description,
      images: ['/og-image.png'],
    },
  };
}

export default function RoleSkillsPage({ params }: PageProps): JSX.Element {
  const data = roleSkillsMap.get(params.role);
  if (!data) notFound();

  const role = roleMap.get(data.slug);
  const url = `${baseUrl}/skills-for-resume/${data.slug}`;
  const lower = data.displayTitle.toLowerCase();
  const related = roleSkills.filter((r) => r.slug !== data.slug);

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: `${data.displayTitle} Skills for Resume (2026)`,
      description: data.intro,
      url,
      datePublished: '2026-12-06',
      dateModified: '2026-12-06',
      author: { '@type': 'Organization', name: 'CV Prime', url: baseUrl },
      publisher: { '@type': 'Organization', name: 'CV Prime', url: baseUrl, logo: { '@type': 'ImageObject', url: `${baseUrl}/logo.png` } },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
        { '@type': 'ListItem', position: 2, name: 'Skills for Resume', item: `${baseUrl}/skills-for-resume` },
        { '@type': 'ListItem', position: 3, name: `${data.displayTitle} Skills`, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: data.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: { '@type': 'Answer', text: faq.a },
      })),
    },
  ];

  return (
    <main className="min-h-screen bg-white/[0.04] text-white">
      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-950 px-5 py-20 text-white">
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-brand/15 blur-3xl" />
        <div className="relative mx-auto max-w-4xl">
          <nav className="flex flex-wrap items-center gap-2 text-sm text-slate-400" aria-label="Breadcrumb">
            <Link href="/" className="transition hover:text-white">Home</Link>
            <span>/</span>
            <Link href="/skills-for-resume" className="transition hover:text-white">Skills for Resume</Link>
            <span>/</span>
            <span className="text-white">{data.displayTitle}</span>
          </nav>
          <h1 className="mt-5 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            {data.displayTitle} skills for your resume (2026)
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">{data.intro}</p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/signup?next=/ai-cv"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-8 py-3.5 text-base font-bold text-brand-foreground transition hover:bg-brand-strong"
            >
              Match my skills to a job description
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/tools/ats-keyword-matcher"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-3.5 text-base font-bold text-white transition hover:border-white/40"
            >
              Free ATS keyword matcher
            </Link>
          </div>
        </div>
      </section>

      {/* Quick answer (GEO: short, quotable summary) */}
      <section className="border-b border-white/10 px-5 py-10">
        <div className="mx-auto max-w-4xl rounded-2xl border border-brand/20 bg-brand/5 p-6">
          <p className="text-xs font-bold uppercase tracking-widest text-brand">Quick answer</p>
          <p className="mt-3 leading-7 text-slate-200">
            The core skills for a {lower} resume are{' '}
            {data.skillGroups.map((g) => g.skills[0]).join(', ')}, grouped into{' '}
            {data.skillGroups.length} categories: {data.skillGroups.map((g) => g.category.toLowerCase()).join(', ')}. List
            only skills you can discuss in an interview, use the exact wording from the job description, and prove the most
            important ones inside your experience bullets.
          </p>
        </div>
      </section>

      {/* Skill groups */}
      <section className="px-5 py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">{data.displayTitle} hard skills, by category</h2>
          <p className="mt-3 text-slate-400">
            Recruiters and ATS parsers read grouped skills more reliably than one long comma-separated list.
          </p>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead className="bg-white/[0.05] text-xs uppercase tracking-widest text-slate-400">
                <tr>
                  <th scope="col" className="px-5 py-3">Category</th>
                  <th scope="col" className="px-5 py-3">Skills to list</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {data.skillGroups.map((group) => (
                  <tr key={group.category}>
                    <th scope="row" className="whitespace-nowrap px-5 py-4 font-semibold text-white">{group.category}</th>
                    <td className="px-5 py-4">
                      <div className="flex flex-wrap gap-2">
                        {group.skills.map((skill) => (
                          <span key={skill} className="rounded-full border border-brand/30 bg-brand/5 px-3 py-1 text-xs font-semibold text-brand">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Soft skills */}
      <section className="bg-white/[0.03] px-5 py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">Soft skills for a {lower} resume — and how to prove them</h2>
          <p className="mt-3 text-slate-400">
            Listing a soft skill proves nothing. Show it in a bullet point instead.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {data.softSkills.map((s) => (
              <div key={s.skill} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                <h3 className="font-display text-lg font-bold text-white">{s.skill}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">{s.howToShow}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proof bullets + skills to drop */}
      <section className="px-5 py-16">
        <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-bold">Example bullets that prove the skills</h2>
            <ul className="mt-6 space-y-4">
              {data.proofBullets.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                  <span className="leading-6 text-slate-300">{b}</span>
                </li>
              ))}
            </ul>
            <Link href="/resume-tips/resume-bullet-points" className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline">
              How to write resume bullet points <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold">Skills to remove from a {lower} resume</h2>
            <ul className="mt-6 space-y-4">
              {data.skillsToDrop.map((s) => (
                <li key={s.skill} className="flex items-start gap-3">
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-500" />
                  <span className="leading-6 text-slate-300">
                    <strong className="text-white">{s.skill}</strong> — {s.reason}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Sample skills section */}
      <section className="bg-white/[0.03] px-5 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">Sample {lower} skills section</h2>
          <p className="mt-3 text-slate-400">Copy this format and swap in the skills from your target job description.</p>
          <div className="mt-6 rounded-2xl border border-white/10 bg-slate-950 p-6 font-mono text-sm leading-7 text-slate-200">
            <p className="font-bold uppercase tracking-widest text-white">Skills</p>
            {data.sampleSkillsSection.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <div className="mt-8 rounded-2xl border border-brand/20 bg-brand/5 p-6">
            <p className="font-bold text-white">Find the skills your target job actually asks for</p>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              Paste a {lower} job description and your resume into CV Prime. It scores your keyword match, lists the missing
              skills, and rewrites your bullets to include them — truthfully.
            </p>
            <Link
              href="/signup?next=/ai-cv"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-2.5 text-sm font-bold text-brand-foreground transition hover:bg-brand-strong"
            >
              Check my skills against a JD free
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-5 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">{data.displayTitle} resume skills — FAQ</h2>
          <div className="mt-8 space-y-6">
            {data.faqs.map((faq) => (
              <div key={faq.q} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <h3 className="font-display text-lg font-bold text-white">{faq.q}</h3>
                <p className="mt-3 leading-7 text-slate-300">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Internal links */}
      <section className="bg-white/[0.03] px-5 py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-display text-2xl font-bold">More {data.displayTitle} resources</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {role && (
              <>
                <Link href={`/resume-examples/${data.slug}`} className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-semibold text-slate-300 transition hover:border-brand hover:text-brand">
                  {data.displayTitle} resume example →
                </Link>
                <Link href={`/interview-questions/${data.slug}`} className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-semibold text-slate-300 transition hover:border-brand hover:text-brand">
                  {data.displayTitle} interview questions →
                </Link>
                <Link href={`/linkedin-headline/${data.slug}`} className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-semibold text-slate-300 transition hover:border-brand hover:text-brand">
                  {data.displayTitle} LinkedIn headlines →
                </Link>
              </>
            )}
            {data.slug in salaryDataMap && (
              <Link href={`/salary/${data.slug}`} className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-semibold text-slate-300 transition hover:border-brand hover:text-brand">
                {data.displayTitle} salary in India →
              </Link>
            )}
            <Link href="/skills-for-resume" className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-semibold text-slate-300 transition hover:border-brand hover:text-brand">
              All skills for resume →
            </Link>
          </div>

          <h3 className="mt-12 font-display text-lg font-bold">Skills for other roles</h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/skills-for-resume/${r.slug}`}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-sm font-semibold text-white transition hover:border-brand"
              >
                {r.displayTitle} skills →
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-950 px-5 py-20 text-white">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Build a {lower} resume with the right skills</h2>
          <p className="mt-5 text-lg leading-8 text-slate-300">
            Paste the job description and CV Prime&apos;s AI resume builder tailors your skills section and bullets to it.
          </p>
          <Link
            href="/signup?next=/ai-cv"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-10 py-4 text-base font-bold text-brand-foreground transition hover:bg-brand-strong"
          >
            Build my resume free
            <ArrowRight className="h-4 w-4" />
          </Link>
          <p className="mt-5 text-sm text-slate-400">Free · No credit card required</p>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  );
}
