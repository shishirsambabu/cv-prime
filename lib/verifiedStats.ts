// Single source of truth for statistics CV Prime publishes (used by /statistics and /ats-report-2026).
// Every figure links to a primary or first-hand source. Do not add a statistic without a working source URL.

export interface SourcedStat {
  stat: string;
  label: string;
  context: string;
  source: string;
  sourceUrl: string;
}

// Every figure below links to a primary or first-hand source. Figures that could not be traced to a
// published source (including the widely repeated "75% of resumes are rejected by ATS" claim) were removed
// in December 2026 — see the myths section. Do not add a statistic here without a working source URL.
export const atsStats: SourcedStat[] = [
  {
    stat: '97.8%',
    label: 'Fortune 500 companies with a detectable ATS',
    context: '489 of the Fortune 500 had an identifiable applicant tracking system on their careers site in 2025 (98.4% in 2024).',
    source: 'Jobscan Fortune 500 ATS audit, 2025',
    sourceUrl: 'https://www.jobscan.co/blog/fortune-500-use-applicant-tracking-systems/',
  },
  {
    stat: '39.2%',
    label: 'Workday share of Fortune 500 ATS',
    context: 'Workday is the most common enterprise ATS, followed by SAP SuccessFactors at 13.2% — formatting for these parsers matters most for MNC applications.',
    source: 'Jobscan Fortune 500 ATS audit, 2025',
    sourceUrl: 'https://www.jobscan.co/blog/fortune-500-use-applicant-tracking-systems/',
  },
  {
    stat: '7.4 sec',
    label: 'Average initial recruiter screen',
    context: 'Recruiters spent an average of 7.4 seconds on the first pass of a resume in an eye-tracking study (up from ~6 seconds in the 2012 edition). Job titles and section headings drew the most attention.',
    source: 'TheLadders eye-tracking study, 2018',
    sourceUrl: 'https://www.hrdive.com/news/eye-tracking-study-shows-recruiters-look-at-resumes-for-7-seconds/541582/',
  },
  {
    stat: '92%',
    label: 'Recruiters whose ATS does not auto-reject on format',
    context: '23 of 25 recruiters interviewed said their ATS does not automatically reject resumes for formatting, content or design. Small sample; vendor-run survey.',
    source: 'Enhancv recruiter interviews, 2025',
    sourceUrl: 'https://enhancv.com/blog/does-ats-reject-resumes/',
  },
];

export const indiaStats: SourcedStat[] = [
  {
    stat: '~15 lakh',
    label: 'Engineering graduates per year in India',
    context: 'Commonly cited estimate of annual B.E./B.Tech output. AICTE does not publish a single pass-out figure; treat this as an order of magnitude, not a precise count.',
    source: 'TeamLease estimate, reported by Careers360',
    sourceUrl: 'https://news.careers360.com/btech-engineering-college-aicte-data-course-placement-admission-graduation-aishe-vacant-seats',
  },
  {
    stat: '13.5 lakh',
    label: 'Sanctioned B.Tech seats, 2023-24',
    context: 'Of ~13.5 lakh approved seats, ~11.2 lakh were filled and ~2.26 lakh stayed vacant — the fresher pipeline competing for entry-level roles is large and steady.',
    source: 'AICTE data, reported by Careers360',
    sourceUrl: 'https://news.careers360.com/engineering-btech-mtech-aicte-highest-enrollments-81-lowest-vacant-seats-courses-degree-colleges-five-years',
  },
  {
    stat: '₹0',
    label: 'Cost of a CV Prime ATS check',
    context: 'The free plan includes ATS scoring against a pasted job description. No credit card required.',
    source: 'CV Prime pricing',
    sourceUrl: 'https://cv-prime.in/pricing',
  },
];

export const myths = [
  {
    claim: '"75% of resumes are rejected by ATS before a human sees them."',
    evidence:
      'No published study supports this. The figure traces back to a 2012 sales pitch by Preptel, a resume-optimisation company that closed the following year, and was repeated through press articles citing each other. Most ATS platforms rank and filter; a recruiter usually makes the reject decision.',
    sourceUrl: 'https://enhancv.com/blog/does-ats-reject-resumes/',
  },
  {
    claim: '"Recruiters look at a resume for exactly 6 seconds."',
    evidence:
      'This comes from TheLadders\' 2012 study. Their 2018 follow-up measured 7.4 seconds for the initial screen, and an engaged recruiter then reads much longer. Both studies are vendor research with undisclosed sample sizes.',
    sourceUrl: 'https://www.hrdive.com/news/eye-tracking-study-shows-recruiters-look-at-resumes-for-7-seconds/541582/',
  },
  {
    claim: '"An ATS will silently bin a resume with a two-column layout."',
    evidence:
      'Layout rarely triggers an automatic rejection, but complex columns, tables and text boxes can scramble the parsed text a recruiter searches and reads. Single-column formatting is still the safest choice — the risk is being unfindable, not auto-deleted.',
    sourceUrl: 'https://enhancv.com/blog/does-ats-reject-resumes/',
  },
];

export const whatActuallyMatters = [
  { factor: 'Keyword match to the job description', why: 'Recruiters search and filter ATS databases by skills and job titles. If the exact term is missing, your profile does not surface in that search.' },
  { factor: 'Parseable, single-column format', why: 'Clean text extraction means your experience lands in the right ATS fields and reads correctly in the recruiter view.' },
  { factor: 'Standard section headings', why: '"Work Experience", "Education" and "Skills" map reliably to ATS fields; creative headings may not.' },
  { factor: 'Job title alignment', why: 'TheLadders\' eye-tracking found titles drew the most attention in the initial screen.' },
  { factor: 'Knockout questions', why: 'The most common true auto-rejection: answering "no" to a required screening question (work authorisation, notice period, location).' },
];
