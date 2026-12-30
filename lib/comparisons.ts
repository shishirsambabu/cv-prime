/**
 * Single source of truth for the `/compare` hub.
 *
 * Every claim here restates what the matching `/cv-prime-vs-*` page already
 * publishes (its meta description and its "X might suit you if" list) — do
 * not add competitor prices, ratings or features that are not on that page.
 * When a comparison page changes, update its entry here too.
 */

export type ComparisonCategory = 'ai-builder' | 'template-builder' | 'ats-feedback' | 'general-tool';

export interface Comparison {
  /** Path segment after `/cv-prime-vs-`. */
  slug: string;
  competitor: string;
  category: ComparisonCategory;
  /** One-line, factual difference — taken from the comparison page. */
  summary: string;
  /** When the competitor is the better pick — taken from the comparison page. */
  theyFitIf: string;
}

export const comparisonCategories: Array<{ id: ComparisonCategory; title: string; intro: string }> = [
  {
    id: 'ai-builder',
    title: 'AI resume builders',
    intro: 'Tools that write and tailor resume content with AI — the closest alternatives to CV Prime.',
  },
  {
    id: 'template-builder',
    title: 'Template resume builders',
    intro: 'Builders focused on templates and pre-written content, mostly billed as USD subscriptions.',
  },
  {
    id: 'ats-feedback',
    title: 'ATS scanners and resume feedback tools',
    intro: 'Tools that score or critique a resume you already have, rather than build one.',
  },
  {
    id: 'general-tool',
    title: 'General-purpose tools people use for resumes',
    intro: 'Design tools, word processors and profile exports that were not built for ATS screening.',
  },
];

export const comparisons: Comparison[] = [
  {
    slug: 'rezi',
    competitor: 'Rezi',
    category: 'ai-builder',
    summary: 'Both score resumes for ATS. CV Prime adds INR pricing, an included cover letter generator, a job tracker and India-specific guidance.',
    theyFitIf: 'You apply mainly to US companies and are comfortable with USD pricing.',
  },
  {
    slug: 'teal',
    competitor: 'Teal',
    category: 'ai-builder',
    summary: "Teal's free plan limits AI features and blocks PDF export without a USD subscription. CV Prime gives 3 free ATS-scored PDF exports with no watermark.",
    theyFitIf: 'You want a Chrome extension to save LinkedIn jobs and care more about job tracking than CV tailoring.',
  },
  {
    slug: 'enhancv',
    competitor: 'Enhancv',
    category: 'ai-builder',
    summary: "Some of Enhancv's two-column templates can fail ATS parsing, and clean PDF export needs a USD subscription. CV Prime has a free single-column template.",
    theyFitIf: 'You work in a creative field and want a wide variety of visual template styles.',
  },
  {
    slug: 'kickresume',
    competitor: 'Kickresume',
    category: 'ai-builder',
    summary: 'Kickresume is a strong general AI writer billed in USD. CV Prime scores the resume against a specific job description and prices in INR.',
    theyFitIf: 'You want LinkedIn import for quick pre-fill and are applying to European or global roles.',
  },
  {
    slug: 'zety',
    competitor: 'Zety',
    category: 'template-builder',
    summary: 'Zety has no ATS scoring and charges $5.99–23.70/month in USD with no Indian payment support. CV Prime adds ATS analysis and UPI payments.',
    theyFitIf: 'You need a specific Zety template and are applying mainly to US or European companies.',
  },
  {
    slug: 'resume-io',
    competitor: 'Resume.io',
    category: 'template-builder',
    summary: "Resume.io's free plan watermarks every PDF and paid plans bill $2.95–9.95/month in USD. CV Prime's free exports carry no watermark.",
    theyFitIf: 'You need a specific Resume.io design and ATS optimisation is not a priority.',
  },
  {
    slug: 'novoresume',
    competitor: 'Novoresume',
    category: 'template-builder',
    summary: 'Novoresume has no ATS scoring and charges $16–19/month in USD with no UPI. CV Prime analyses your resume against real job descriptions.',
    theyFitIf: 'You apply to Western companies that accept design-forward CVs and do not screen with an ATS.',
  },
  {
    slug: 'resume-genius',
    competitor: 'Resume Genius',
    category: 'template-builder',
    summary: 'Resume Genius has no ATS analysis and bills in USD with no Indian payment methods. CV Prime scores your resume against a job description.',
    theyFitIf: 'You want a formatted template from a larger library and do not need ATS scoring.',
  },
  {
    slug: 'myperfectresume',
    competitor: 'MyPerfectResume',
    category: 'template-builder',
    summary: 'MyPerfectResume has no ATS scoring and auto-renews in USD after a low-cost trial. CV Prime is ₹999 one-time with no auto-renewal.',
    theyFitIf: 'You want a large library of US-specific pre-written bullet points.',
  },
  {
    slug: 'resumelab',
    competitor: 'ResumeLab',
    category: 'template-builder',
    summary: 'ResumeLab has no ATS analysis and USD-only pricing. CV Prime adds ATS scoring, AI tailoring and INR pricing with a free plan.',
    theyFitIf: 'You only need a formatted template and do not need your resume checked against a job description.',
  },
  {
    slug: 'visualcv',
    competitor: 'VisualCV',
    category: 'template-builder',
    summary: 'VisualCV is a portfolio-focused builder with no ATS analysis. CV Prime focuses on ATS scoring and keyword tailoring.',
    theyFitIf: 'You want an online, portfolio-style CV more than an ATS-optimised PDF.',
  },
  {
    slug: 'flowcv',
    competitor: 'FlowCV',
    category: 'template-builder',
    summary: 'FlowCV is a clean free builder but does not score your resume against the job description. CV Prime does.',
    theyFitIf: 'You just want a clean, free, no-watermark resume quickly and will match keywords yourself.',
  },
  {
    slug: 'jobscan',
    competitor: 'Jobscan',
    category: 'ats-feedback',
    summary: 'Jobscan is a keyword analyser. CV Prime is a full resume builder with ATS scoring and a cover letter generator, for ₹999 one-time.',
    theyFitIf: 'You already have a builder you like and only need granular keyword-gap analysis for US ATS platforms.',
  },
  {
    slug: 'resume-worded',
    competitor: 'Resume Worded',
    category: 'ats-feedback',
    summary: 'Resume Worded gives feedback on a resume you already have. CV Prime builds and tailors the resume and scores it for ATS.',
    theyFitIf: 'You already have a resume, only want detailed feedback, and want a LinkedIn profile review too.',
  },
  {
    slug: 'canva',
    competitor: 'Canva',
    category: 'general-tool',
    summary: "Canva makes visually striking resumes that ATS software often can't read. CV Prime uses ATS-safe templates and keyword scoring.",
    theyFitIf: 'You are a designer or creative and your resume will be read by a person, not uploaded to an ATS.',
  },
  {
    slug: 'google-docs',
    competitor: 'Google Docs',
    category: 'general-tool',
    summary: 'Google Docs is free but fully manual. CV Prime adds AI tailoring, ATS scoring and keyword optimisation.',
    theyFitIf: 'You have zero budget, are writing a first draft, or need collaborators to edit it.',
  },
  {
    slug: 'overleaf',
    competitor: 'Overleaf (LaTeX)',
    category: 'general-tool',
    summary: 'A LaTeX resume gives precise typography but can fail ATS parsing. CV Prime gives ATS-safe output without code.',
    theyFitIf: 'You already know LaTeX or are writing an academic CV where typographic control matters most.',
  },
  {
    slug: 'linkedin-resume',
    competitor: 'LinkedIn Resume Builder',
    category: 'general-tool',
    summary: 'LinkedIn turns your profile into a PDF but has no ATS scoring, job-specific tailoring or AI rewriting. CV Prime does all three.',
    theyFitIf: 'Your LinkedIn profile is already complete and you need a quick PDF copy of it.',
  },
];

export function comparisonPath(slug: string): string {
  return `/cv-prime-vs-${slug}`;
}
