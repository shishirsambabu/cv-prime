import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { StickyCTA } from '@/components/marketing/StickyCTA';

export interface GuideFaq {
  q: string;
  a: string;
}

export interface GuideSection {
  heading: string;
  body: string[];
}

export interface GuideTableRow {
  label: string;
  cells: string[];
}

export interface ResumeQuestionGuideProps {
  path: string;
  breadcrumbName: string;
  headline: string;
  eyebrow: string;
  /** Direct 40–60 word answer shown first, for featured snippets and AI citation. */
  shortAnswer: string;
  intro: string;
  sections: GuideSection[];
  tableTitle: string;
  tableHeaders: string[];
  tableRows: GuideTableRow[];
  faqs: GuideFaq[];
  related: { href: string; label: string }[];
  ctaLabel: string;
  published: string;
}

const baseUrl = 'https://cv-prime.in';

export function ResumeQuestionGuide(props: ResumeQuestionGuideProps): JSX.Element {
  const url = `${baseUrl}${props.path}`;
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: props.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
      { '@type': 'ListItem', position: 2, name: 'Resume Tips', item: `${baseUrl}/resume-tips` },
      { '@type': 'ListItem', position: 3, name: props.breadcrumbName, item: url },
    ],
  };
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: props.headline,
    description: props.shortAnswer,
    mainEntityOfPage: url,
    datePublished: props.published,
    dateModified: props.published,
    author: { '@type': 'Organization', name: 'CV Prime', url: baseUrl },
    publisher: { '@type': 'Organization', name: 'CV Prime', url: baseUrl },
  };

  return (
    <main className="min-h-screen bg-white/[0.04] text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />

      <section className="relative overflow-hidden bg-slate-950 px-5 py-20 text-white">
        <div className="relative mx-auto max-w-4xl">
          <p className="text-sm font-bold uppercase tracking-wide text-brand">{props.eyebrow}</p>
          <h1 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{props.headline}</h1>
          <p className="mt-6 rounded-2xl border border-brand/30 bg-brand/10 p-5 text-lg leading-8 text-slate-100">
            <strong className="text-brand">Short answer: </strong>
            {props.shortAnswer}
          </p>
          <p className="mt-6 leading-8 text-slate-300">{props.intro}</p>
          <Link
            href="/signup?next=/ai-cv"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-8 py-3.5 text-base font-bold text-brand-foreground transition hover:bg-brand-strong"
          >
            {props.ctaLabel}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="px-5 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-3xl font-bold">{props.tableTitle}</h2>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10">
                  {props.tableHeaders.map((h) => (
                    <th key={h} className="pb-3 pr-3 text-left font-bold text-brand">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {props.tableRows.map((row) => (
                  <tr key={row.label} className="align-top">
                    <td className="py-3 pr-3 font-semibold text-slate-200">{row.label}</td>
                    {row.cells.map((c, i) => (
                      <td key={`${row.label}-${i}`} className="py-3 pr-3 text-slate-300">
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {props.sections.map((s) => (
        <section key={s.heading} className="px-5 py-10">
          <div className="mx-auto max-w-4xl">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">{s.heading}</h2>
            {s.body.map((p) => (
              <p key={p.slice(0, 40)} className="mt-4 leading-8 text-slate-300">
                {p}
              </p>
            ))}
          </div>
        </section>
      ))}

      <section className="bg-white/[0.03] px-5 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center font-display text-3xl font-bold">Frequently asked questions</h2>
          <div className="mt-10 space-y-5">
            {props.faqs.map((faq) => (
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
            {props.related.map((l) => (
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

      <StickyCTA label={props.ctaLabel} message="Build an ATS-safe resume with AI, free to start" />
    </main>
  );
}
