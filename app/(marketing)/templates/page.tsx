import Link from 'next/link';
import type { Metadata } from 'next';
import type { ComponentType } from 'react';
import { ArrowRight, CheckCircle2, Crown, Layers3 } from 'lucide-react';
import { TemplateAcademic } from '@/components/templates/TemplateAcademic';
import { TemplateClassic } from '@/components/templates/TemplateClassic';
import { TemplateCreative } from '@/components/templates/TemplateCreative';
import { TemplateExecutive } from '@/components/templates/TemplateExecutive';
import { TemplateMinimal } from '@/components/templates/TemplateMinimal';
import { TemplateModern } from '@/components/templates/TemplateModern';
import { TemplatePremium } from '@/components/templates/TemplatePremium';
import { TemplatePreview } from '@/components/templates/TemplatePreview';
import { TemplateTechnical } from '@/components/templates/TemplateTechnical';
import type { TemplateProps } from '@/components/templates/template-utils';
import { FaqSection } from '@/components/marketing/FaqSection';
import type { FaqEntry } from '@/components/marketing/FaqSection';

export const metadata: Metadata = {
  title: 'Free CV Templates — ATS-Friendly Resume Templates for Every Role',
  description:
    'Browse 8 ATS-friendly CV templates: Modern, Classic, Minimal, Executive, Creative, Technical, Academic, and Premium. 3 free and 5 Pro designs, all A4 format and recruiter-ready — built for India job seekers.',
  keywords: [
    'CV templates India',
    'free resume templates',
    'ATS friendly CV template',
    'professional CV template',
    'resume template download',
    'modern CV template',
    'executive CV template',
  ],
  alternates: { canonical: 'https://cv-prime.in/templates' },
  openGraph: {
    title: '8 ATS-Friendly CV Templates (3 Free) — CV Prime',
    description: 'Modern, Classic, Executive, Technical and more. All templates are ATS-readable and A4 format. Classic, Modern and Minimal are free.',
    url: 'https://cv-prime.in/templates',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Free ATS-friendly CV templates — CV Prime' }],
  },
};

const templates: Array<{
  name: string;
  description: string;
  audience: string;
  tier: 'Free' | 'Pro';
  Template: ComponentType<TemplateProps>;
  accentClassName: string;
}> = [
  {
    name: 'Classic',
    description: 'A formal serif layout with conservative spacing and high recruiter readability.',
    audience: 'Consulting, finance, operations',
    tier: 'Free',
    Template: TemplateClassic,
    accentClassName: 'bg-[#b9a992]',
  },
  {
    name: 'Modern',
    description: 'A crisp sidebar-led template for roles that need energy without looking loud.',
    audience: 'Product, growth, marketing',
    tier: 'Free',
    Template: TemplateModern,
    accentClassName: 'bg-cyan-500',
  },
  {
    name: 'Minimal',
    description: 'A quiet two-column system for people who want content to do the selling.',
    audience: 'Analyst, manager, generalist',
    tier: 'Free',
    Template: TemplateMinimal,
    accentClassName: 'bg-slate-400',
  },
  {
    name: 'Executive',
    description: 'Editorial hierarchy for senior profiles, leadership proof, and board-level polish.',
    audience: 'Leadership, strategy, consulting',
    tier: 'Pro',
    Template: TemplateExecutive,
    accentClassName: 'bg-amber-500',
  },
  {
    name: 'Creative',
    description: 'A bolder visual treatment for portfolio-led profiles that still need structure.',
    audience: 'Design, content, brand',
    tier: 'Pro',
    Template: TemplateCreative,
    accentClassName: 'bg-rose-500',
  },
  {
    name: 'Technical',
    description: 'A dense skills-first layout for engineering, data, security, and product systems work.',
    audience: 'Engineering, data, product',
    tier: 'Pro',
    Template: TemplateTechnical,
    accentClassName: 'bg-emerald-500',
  },
  {
    name: 'Academic',
    description: 'A research-friendly serif layout for publications, education, and credentials.',
    audience: 'Research, teaching, higher ed',
    tier: 'Pro',
    Template: TemplateAcademic,
    accentClassName: 'bg-stone-500',
  },
  {
    name: 'Premium',
    description: 'A high-contrast paid template for applications where the first impression matters.',
    audience: 'High-conviction applications',
    tier: 'Pro',
    Template: TemplatePremium,
    accentClassName: 'bg-amber-300',
  },
];

const selectionRules = [
  'Choose the template that matches the role, not your mood.',
  'Use conservative templates for heavily screened roles.',
  'Use premium layouts when the human reader matters more.',
];

const faqs: FaqEntry[] = [
  {
    question: 'How many CV templates does CV Prime have?',
    answer:
      "CV Prime has 8 CV templates: Classic, Modern and Minimal are free, and Executive, Creative, Technical, Academic and Premium are included with Lifetime Pro. All 8 are A4 format and designed to be read correctly by applicant tracking systems (ATS).",
  },
  {
    question: 'Are the CV templates free?',
    answer:
      "Three templates — Classic, Modern and Minimal — are free on every account. The other five are Pro templates, unlocked with the one-time ₹999 Lifetime Pro upgrade.",
  },
  {
    question: 'What makes a CV template ATS-friendly?',
    answer:
      "An ATS-friendly template keeps content in real, selectable text with standard section headings such as Experience, Education and Skills, a clear reading order, and no text trapped inside images or graphics. That lets applicant tracking systems parse your details accurately.",
  },
  {
    question: 'Which CV template should a fresher use?',
    answer:
      "Freshers usually do best with a clean one-page layout such as Minimal or Modern, with education, projects, internships and skills placed above work experience. Keep it to one page and tailor the skills section to the job description.",
  },
  {
    question: 'Which template is best for experienced professionals?',
    answer:
      "Experienced candidates in consulting, finance or operations often choose Classic or Executive; engineers tend to prefer Technical; researchers and faculty applicants use Academic. Pick the layout that gives your strongest section the most space.",
  },
  {
    question: 'Can I switch templates after writing my CV?',
    answer:
      "Yes. Your CV content is stored separately from the design, so you can switch between templates in the editor at any time without retyping anything.",
  },
];

export default function TemplatesPage(): JSX.Element {
  return (
    <main className="min-h-screen bg-transparent text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://cv-prime.in' },
            { '@type': 'ListItem', position: 2, name: 'Resume Templates', item: 'https://cv-prime.in/templates' },
          ],
        }) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'CV Prime resume templates',
          itemListElement: templates.map((template, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: `${template.name} CV template`,
            description: template.description,
            url: 'https://cv-prime.in/templates',
          })),
        }) }}
      />
      <section className="aurora-surface fine-noise relative overflow-hidden text-white">
        <div className="relative z-10 mx-auto grid max-w-7xl gap-10 px-5 pb-14 pt-8 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:pt-12">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.08] px-4 py-2 text-sm font-bold text-cyan-100">
              <Layers3 className="h-4 w-4" />
              Real A4 template components
            </div>
            <h1 className="mt-7 max-w-4xl font-display text-5xl font-bold leading-[0.96] tracking-[-0.055em]">
              A template library that looks worth paying for.
            </h1>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.08] p-6 backdrop-blur">
            <p className="text-base leading-8 text-slate-200">
              Every preview below is rendered from the actual CV template component using realistic sample data. The goal is simple: users should see the upgrade value before they create an account.
            </p>
            <div className="mt-6 grid gap-3">
              {selectionRules.map((rule) => (
                <div key={rule} className="flex items-start gap-3 text-sm font-semibold text-slate-200">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                  {rule}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-6 lg:py-14">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-brand">
              Gallery
            </p>
            <h2 className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-[-0.04em]">
              Free templates for starting. Pro templates for serious applications.
            </h2>
          </div>
          <Link
            href="/signup?next=/ai-cv"
            className="inline-flex items-center justify-center gap-2 rounded-pill bg-brand px-6 py-3 text-sm font-bold text-brand-foreground shadow-lg shadow-brand/30 transition hover:-translate-y-0.5 hover:bg-brand-strong"
          >
            Start with a template
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {templates.map(({ name, description, audience, tier, Template, accentClassName }) => (
            <article
              key={name}
              className="group overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-3 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-slate-950/10"
            >
              <div className="relative flex h-[350px] items-start justify-center overflow-hidden rounded-[1.35rem] bg-[#e9eef5] p-4">
                <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/80 to-transparent" />
                <TemplatePreview Template={Template} scale={0.265} />
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className={`h-2 w-14 rounded-full ${accentClassName}`} />
                    <h2 className="mt-4 font-display text-2xl font-bold tracking-[-0.03em]">
                      {name}
                    </h2>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${
                      tier === 'Pro'
                        ? 'bg-slate-950 text-white'
                        : 'bg-cyan-500/10 text-cyan-200'
                    }`}
                  >
                    {tier === 'Pro' ? <Crown className="h-3 w-3" /> : null}
                    {tier}
                  </span>
                </div>
                <p className="mt-3 text-sm font-bold text-slate-300">{audience}</p>
                <p className="mt-2 text-sm leading-7 text-slate-400">{description}</p>
                <Link
                  href="/signup?next=/ai-cv"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-white"
                >
                  Use this style
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <FaqSection faqs={faqs} heading="CV template questions, answered" />

    </main>
  );
}
