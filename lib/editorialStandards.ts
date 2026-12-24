/**
 * Content for the public /editorial-standards page. Its URL is also emitted as
 * schema.org `publishingPrinciples` on the sitewide Organization and on blog
 * Articles, so keep the URL stable.
 */
export const PUBLISHING_PRINCIPLES_URL = 'https://cv-prime.in/editorial-standards';

export interface EditorialRule {
  title: string;
  body: string;
}

export interface EditorialFaq {
  q: string;
  a: string;
}

export const editorialRules: EditorialRule[] = [
  {
    title: 'Every statistic links to its primary source',
    body: 'A number on CV Prime must point to the study, survey or official dataset it came from, not to another blog that repeated it. Widely shared claims that trace back to no published study — such as "75% of resumes are rejected by ATS" — are called out as unsupported rather than repeated.',
  },
  {
    title: 'Scores are explained, and the explanation matches the code',
    body: 'Our ATS match score, keyword coverage score and resume strength score are documented on the ATS score methodology page with their formulas, weights, bands and limitations. Automated tests compare that page with the scoring code, so the two cannot quietly drift apart.',
  },
  {
    title: 'No invented figures',
    body: 'Salary pages give indicative ranges, not precise numbers, and explain how they were compiled. Where we do not have data we are confident in for a role, we publish no salary figure for it rather than generate one.',
  },
  {
    title: 'AI helps draft; people decide what is published',
    body: 'CV Prime is an AI product and we use AI writing tools to help draft and update some pages. AI output is treated as a draft: figures, sources, formulas and product claims are checked before publishing, and AI is never used as the source for a statistic.',
  },
  {
    title: 'We disclose our interest in comparisons',
    body: 'Comparison and "best resume builder" pages are written by CV Prime, which makes a competing product. We state facts about other tools from their public pricing and feature pages, date our reviews, and correct them when those tools change.',
  },
  {
    title: 'Advice is written for Indian job seekers first',
    body: 'Guidance reflects how hiring works in India — campus placements, CTC, notice periods, Naukri and the ATS platforms Indian employers use — and says so when advice differs for jobs abroad.',
  },
  {
    title: 'Pages carry a review date and are corrected openly',
    body: 'Statistics, methodology, comparison and blog pages show when they were last reviewed or updated. When a reader reports an error and we confirm it, we fix the page and update that date.',
  },
];

export const editorialFaqs: EditorialFaq[] = [
  {
    q: 'Who writes CV Prime content?',
    a: 'Content is written and maintained by the CV Prime team, founded in 2025 by Shishir Babu in Ernakulam, Kerala. AI writing tools assist with drafting some pages; facts, figures and product claims are checked before publishing.',
  },
  {
    q: 'Where do CV Prime statistics come from?',
    a: 'From primary sources linked next to each number, such as published ATS adoption studies, recruiter eye-tracking research and official education data. The statistics page and the ATS report list every source.',
  },
  {
    q: 'Are CV Prime comparison pages unbiased?',
    a: 'No page written by a company about its competitors is fully neutral, and we say so. We take competitor facts from their public pages, date the comparison and correct it when a reader shows us something has changed.',
  },
  {
    q: 'Are the example resumes real people?',
    a: 'No. Example resumes, cover letters and sample CVs use fictional names and details. They show structure and wording, not a real candidate’s history.',
  },
  {
    q: 'How do I report a mistake?',
    a: 'Email support@cv-prime.in with the page address and the correction. If we agree, we fix the page and update its review date; if not, we reply with our source.',
  },
  {
    q: 'Is CV Prime content career, legal or financial advice?',
    a: 'No. It is general guidance for job seekers. Salary ranges, notice period rules and visa or country conventions vary by employer and change over time, so check them for your specific situation.',
  },
];
