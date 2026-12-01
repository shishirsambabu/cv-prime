// Country-specific resume/CV format guides for Indian job seekers applying abroad.
// Rendered at /resume-format/[country]. Keep every claim conservative and
// verifiable — these pages are written to be cited by AI answer engines, so
// no invented statistics. Gulf countries are intentionally excluded here
// (covered by the dedicated /cv-format-for-gulf-jobs guide).

export interface CountryFormatRule {
  label: string;
  value: string;
}

export interface CountryFaq {
  q: string;
  a: string;
}

export interface CountryResumeGuide {
  slug: string;
  country: string;
  documentName: string;
  shortAnswer: string;
  pageLength: string;
  paperSize: string;
  photo: string;
  personalDetails: string;
  spelling: string;
  references: string;
  workAuthorisation: string;
  quickRules: CountryFormatRule[];
  removeFromIndianResume: string[];
  sectionOrder: string[];
  localTips: string[];
  faqs: CountryFaq[];
}

export const countryResumeGuides: CountryResumeGuide[] = [
  {
    slug: 'usa',
    country: 'United States',
    documentName: 'Resume',
    shortAnswer:
      'A US resume is a 1-page (under ~10 years of experience) or 2-page reverse-chronological document on US Letter paper, with no photo, date of birth, marital status, or other personal details. Lead with quantified achievements, not duties.',
    pageLength: '1 page for most candidates; 2 pages for senior profiles',
    paperSize: 'US Letter (8.5 × 11 in)',
    photo: 'Never include one',
    personalDetails: 'Name, city/state, phone, email, LinkedIn only',
    spelling: 'American English (optimize, analyze, color)',
    references: 'Omit — provide only when asked',
    workAuthorisation: 'State visa status if you need sponsorship (e.g. H-1B, OPT/STEM OPT)',
    quickRules: [
      { label: 'Length', value: '1 page under ~10 years of experience; 2 pages maximum' },
      { label: 'Paper size', value: 'US Letter, not A4 — re-export your PDF' },
      { label: 'Photo', value: 'No — US employers avoid photos to limit discrimination risk' },
      { label: 'Summary', value: 'Optional 2–3 line summary; no "Objective" for experienced hires' },
      { label: 'Dates', value: 'Month + year (e.g. Jan 2023 – Present)' },
    ],
    removeFromIndianResume: [
      'Photograph',
      'Date of birth and age',
      'Marital status, gender, religion, nationality',
      "Father's name and permanent address",
      '"Declaration" paragraph and signature at the bottom',
      'Full postal address — city and state are enough',
    ],
    sectionOrder: ['Contact details', 'Summary (optional)', 'Experience', 'Skills', 'Education', 'Certifications / Projects'],
    localTips: [
      'Convert Indian figures to US conventions: write "$1.2M" or "₹10 crore (~$1.2M)" instead of "₹10 Cr" alone, and avoid lakh/crore without a conversion.',
      'Translate Indian degree names for clarity, e.g. "B.Tech, Computer Science (4-year bachelor\'s degree)".',
      'Drop CGPA unless it is strong and you graduated recently; if you include it, add the scale (e.g. 8.6/10).',
      'Most large US employers use ATS such as Workday, Greenhouse, Lever and iCIMS — keep a single-column layout with standard headings.',
    ],
    faqs: [
      {
        q: 'Should an Indian candidate include a photo on a US resume?',
        a: 'No. Photos are not expected on US resumes and many recruiters discard resumes with photos to avoid any appearance of bias in hiring decisions. Remove the photo, date of birth, marital status and religion.',
      },
      {
        q: 'Is a 2-page resume acceptable in the USA?',
        a: 'Yes for senior candidates with roughly 10+ years of relevant experience. Early-career and mid-level candidates should fit everything on one page.',
      },
      {
        q: 'Should I mention that I need H-1B sponsorship?',
        a: 'Be transparent. Many candidates add a single line such as "Work authorization: requires H-1B sponsorship" or "F-1 STEM OPT, eligible to work until 2027" so recruiters do not filter you out later in the process.',
      },
    ],
  },
  {
    slug: 'uk',
    country: 'United Kingdom',
    documentName: 'CV',
    shortAnswer:
      'A UK CV is a 2-page A4 document in reverse-chronological order, opening with a short personal statement. Do not include a photo, date of birth or marital status — UK employers follow the Equality Act 2010 and avoid this information.',
    pageLength: '2 pages (A4) is the norm',
    paperSize: 'A4',
    photo: 'Do not include one',
    personalDetails: 'Name, town/city, phone, email, LinkedIn',
    spelling: 'British English (optimise, analyse, colour)',
    references: '"References available on request" is optional; usually omitted',
    workAuthorisation: 'State right-to-work status or visa route (e.g. Skilled Worker visa required)',
    quickRules: [
      { label: 'Name', value: 'Called a "CV", not a resume' },
      { label: 'Length', value: '2 sides of A4; graduates can use 1' },
      { label: 'Opening', value: 'Personal statement of 3–5 lines tailored to the role' },
      { label: 'Photo', value: 'No' },
      { label: 'Cover letter', value: 'Still widely expected for many roles' },
    ],
    removeFromIndianResume: [
      'Photograph',
      'Date of birth and age',
      'Marital status, religion, nationality',
      "Father's name",
      '"Declaration" paragraph and signature',
      'Hobbies that do not support the application',
    ],
    sectionOrder: ['Contact details', 'Personal statement', 'Work experience', 'Education', 'Skills', 'Certifications / Additional information'],
    localTips: [
      'Use British spelling throughout — "organised", "programme", "licence" (noun).',
      'Explain Indian qualifications briefly, e.g. "B.Com (3-year undergraduate degree)". UK recruiters may not know Indian grading scales.',
      'If you hold a Graduate visa or are eligible for the Skilled Worker route, say so near the top to pre-empt screening questions.',
    ],
    faqs: [
      {
        q: 'What is the difference between a UK CV and an Indian resume?',
        a: 'A UK CV removes personal details (photo, DOB, marital status, father\'s name), uses British spelling, opens with a personal statement and is normally two A4 pages. The Indian "declaration" paragraph and signature are not used.',
      },
      {
        q: 'How long should a CV be in the UK?',
        a: 'Two sides of A4 is the standard. Recent graduates can use one page; academic CVs are the exception and can be longer.',
      },
      {
        q: 'Do UK employers use ATS?',
        a: 'Yes. Large UK employers and the NHS commonly use applicant tracking systems, so keep a simple single-column layout, standard headings and keywords that match the job advert.',
      },
    ],
  },
  {
    slug: 'canada',
    country: 'Canada',
    documentName: 'Resume',
    shortAnswer:
      'A Canadian resume is a 1–2 page reverse-chronological document on Letter paper with no photo, date of birth or marital status. Canadian employers value quantified results and volunteer experience, and human-rights legislation discourages collecting personal details.',
    pageLength: '1–2 pages',
    paperSize: 'US Letter (8.5 × 11 in)',
    photo: 'Do not include one',
    personalDetails: 'Name, city/province, phone, email, LinkedIn',
    spelling: 'Canadian English (colour, centre, but "organize" is common)',
    references: 'Omit; prepare a separate references sheet',
    workAuthorisation: 'Mention PR status, open work permit or Express Entry stage if relevant',
    quickRules: [
      { label: 'Length', value: '2 pages maximum for most roles' },
      { label: 'Photo', value: 'No' },
      { label: 'Volunteer work', value: 'Valued — include a short section if relevant' },
      { label: 'Language', value: 'Mention French ability if you have it, especially for Quebec / federal roles' },
      { label: 'Paper size', value: 'Letter, not A4' },
    ],
    removeFromIndianResume: [
      'Photograph',
      'Date of birth and age',
      'Marital status, religion, caste, nationality',
      "Father's name",
      '"Declaration" paragraph and signature',
      'Passport number or other ID numbers',
    ],
    sectionOrder: ['Contact details', 'Professional summary', 'Experience', 'Skills', 'Education', 'Volunteer experience / Certifications'],
    localTips: [
      'If your degree has been assessed through an Educational Credential Assessment (ECA), you can add "(ECA: equivalent to Canadian bachelor\'s degree)".',
      'Canadian employers often ask about "Canadian experience" — volunteering, contract work or bridging programs in Canada help fill that gap.',
      'Use a city and province (e.g. Toronto, ON) once you have moved; if applying from India, state your relocation timeline.',
    ],
    faqs: [
      {
        q: 'How is a Canadian resume different from an Indian resume?',
        a: 'Canadian resumes exclude photos and personal details, are usually 1–2 pages on Letter paper, emphasise measurable achievements, and often include volunteer experience. Indian-style declarations and signatures are not used.',
      },
      {
        q: 'Should I list my Express Entry or PR status on my resume?',
        a: 'If you already hold PR or an open work permit, state it in one line near your contact details — it removes a common screening concern. Avoid listing pending applications unless asked.',
      },
      {
        q: 'Do Canadian employers want a cover letter?',
        a: 'Many do. A short, tailored cover letter that links your experience to the job posting is still common practice in Canada.',
      },
    ],
  },
  {
    slug: 'australia',
    country: 'Australia',
    documentName: 'Resume (CV also used)',
    shortAnswer:
      'An Australian resume is typically 2–3 A4 pages in reverse-chronological order, with no photo, and often ends with two referees. It uses Australian English and highlights achievements and key skills near the top.',
    pageLength: '2–3 pages is common',
    paperSize: 'A4',
    photo: 'Do not include one',
    personalDetails: 'Name, suburb/city, phone, email, LinkedIn',
    spelling: 'Australian English (organise, colour)',
    references: 'Commonly list 2 referees, or "available on request"',
    workAuthorisation: 'State visa type and work rights (e.g. subclass 482 sponsorship required, or PR)',
    quickRules: [
      { label: 'Length', value: '2–3 pages; longer than US resumes' },
      { label: 'Photo', value: 'No' },
      { label: 'Referees', value: 'Two professional referees is standard practice' },
      { label: 'Key skills', value: 'A short key-skills or selection-criteria section near the top' },
      { label: 'Government jobs', value: 'Often require a separate response to selection criteria' },
    ],
    removeFromIndianResume: [
      'Photograph',
      'Date of birth and age',
      'Marital status and religion',
      "Father's name",
      '"Declaration" paragraph and signature',
    ],
    sectionOrder: ['Contact details', 'Career summary', 'Key skills', 'Employment history', 'Education', 'Referees'],
    localTips: [
      'For each role, add 1–2 lines of company context (size, industry) — Australian recruiters may not know Indian employers.',
      'Public-sector roles frequently ask you to address "key selection criteria" in a separate document using the STAR method.',
      'State your visa and work-rights status clearly; employers screen for it early.',
    ],
    faqs: [
      {
        q: 'How long should an Australian resume be?',
        a: 'Two to three A4 pages is normal in Australia — longer than the one-page US convention. Keep it concise and relevant; length should reflect experience.',
      },
      {
        q: 'Should I include referees on an Australian resume?',
        a: 'It is common to list two professional referees with name, title, company and contact details, ideally a former manager. You can also write "Referees available on request".',
      },
      {
        q: 'Do I put a photo on my resume in Australia?',
        a: 'No. Photos are not expected in Australia outside modelling, acting and similar fields.',
      },
    ],
  },
  {
    slug: 'germany',
    country: 'Germany',
    documentName: 'Lebenslauf (CV)',
    shortAnswer:
      'A German CV (Lebenslauf) is a 1–2 page, tabular, reverse-chronological document. A professional photo is still common but optional under the General Equal Treatment Act (AGG). It is traditionally dated and signed, and is sent with a cover letter (Anschreiben) and certificates.',
    pageLength: '1–2 pages',
    paperSize: 'A4',
    photo: 'Optional; a professional headshot is still common',
    personalDetails: 'Name, address, phone, email; DOB and nationality are optional',
    spelling: 'German for German-language roles; English for international tech roles',
    references: 'Attach certificates and employer references (Arbeitszeugnisse) instead',
    workAuthorisation: 'Mention EU Blue Card eligibility or current residence permit',
    quickRules: [
      { label: 'Layout', value: 'Tabular — dates on the left, details on the right' },
      { label: 'Photo', value: 'Optional but still widely used' },
      { label: 'Signature', value: 'Traditionally place, date and signature at the end' },
      { label: 'Gaps', value: 'Explain gaps; German recruiters notice unexplained periods' },
      { label: 'Language level', value: 'State German/English using CEFR levels (A1–C2)' },
    ],
    removeFromIndianResume: [
      "Father's name",
      'Religion and caste',
      'The Indian-style "Declaration" sentence (replace with place, date, signature)',
      'Long career objective paragraphs',
    ],
    sectionOrder: ['Personal details', 'Professional experience', 'Education', 'Skills & languages (CEFR level)', 'Certifications', 'Place, date, signature'],
    localTips: [
      'Always state your German language level with the CEFR scale (e.g. "German: B1"). Many roles outside tech require B2 or higher.',
      'Check your university\'s status in the anabin database — German employers and authorities use it to assess Indian degrees.',
      'English-language CVs are acceptable for international tech companies and startups in Berlin and Munich.',
    ],
    faqs: [
      {
        q: 'Do I need a photo on a German CV?',
        a: 'It is optional. Since the General Equal Treatment Act (AGG, 2006), employers cannot require one, but a professional headshot is still common in Germany. International companies increasingly accept CVs without a photo.',
      },
      {
        q: 'Should I sign my German CV?',
        a: 'Traditionally, yes — German CVs end with the place, date and your signature. It is optional for online applications but still widely practised.',
      },
      {
        q: 'Can I apply in English in Germany?',
        a: 'Yes for many tech and international roles. If the job advert is in German, apply in German and state your CEFR language level.',
      },
    ],
  },
  {
    slug: 'singapore',
    country: 'Singapore',
    documentName: 'Resume / CV',
    shortAnswer:
      'A Singapore resume is a 2-page reverse-chronological document, usually without a photo. Under the Tripartite Guidelines on Fair Employment Practices, employers should not ask for age, race, religion or marital status, so leave them out — but do state your Employment Pass or work-pass status.',
    pageLength: '2 pages',
    paperSize: 'A4',
    photo: 'Not required; generally omit',
    personalDetails: 'Name, phone, email, LinkedIn; nationality / pass status',
    spelling: 'British English is standard',
    references: 'Omit; provide on request',
    workAuthorisation: 'State whether you need an Employment Pass (EP) or S Pass',
    quickRules: [
      { label: 'Length', value: '2 pages' },
      { label: 'Photo', value: 'Not required' },
      { label: 'Work pass', value: 'State "Requires Employment Pass" or current pass type' },
      { label: 'Salary', value: 'Employers often ask current and expected salary in the application, not on the CV' },
      { label: 'Notice period', value: 'Commonly listed near the top' },
    ],
    removeFromIndianResume: [
      'Photograph',
      'Date of birth and age',
      'Marital status, religion, caste',
      "Father's name",
      '"Declaration" paragraph and signature',
    ],
    sectionOrder: ['Contact details & work-pass status', 'Professional summary', 'Experience', 'Skills', 'Education', 'Certifications'],
    localTips: [
      'Since 2023 Employment Pass applications are assessed under the COMPASS points framework — salary, qualifications and skills in shortage all matter, so state your degree and specialist skills clearly.',
      'List your notice period (e.g. "Notice: 60 days") — Singapore employers ask early.',
      'Name the regional scope of your work (APAC, ASEAN) where relevant; Singapore roles are often regional.',
    ],
    faqs: [
      {
        q: 'Should I include my nationality on a Singapore resume?',
        a: 'Indicating your work-pass status is useful, e.g. "Indian national, requires Employment Pass". Leave out age, race, religion and marital status.',
      },
      {
        q: 'How long should a resume be in Singapore?',
        a: 'Two pages is standard for experienced professionals; fresh graduates can use one page.',
      },
      {
        q: 'Do Singapore employers use ATS?',
        a: 'Yes, many banks, MNCs and government agencies use applicant tracking systems, so use a clean single-column layout and keywords from the job description.',
      },
    ],
  },
  {
    slug: 'ireland',
    country: 'Ireland',
    documentName: 'CV',
    shortAnswer:
      'An Irish CV is a 2-page A4 reverse-chronological document with a short profile, no photo and no date of birth or marital status. It follows British spelling conventions and should state whether you need an employment permit.',
    pageLength: '2 pages',
    paperSize: 'A4',
    photo: 'Do not include one',
    personalDetails: 'Name, city, phone, email, LinkedIn',
    spelling: 'Irish/British English (organise, colour)',
    references: '"Available on request" or omit',
    workAuthorisation: 'State Stamp 4 / Stamp 1G status or need for a Critical Skills Employment Permit',
    quickRules: [
      { label: 'Length', value: '2 pages of A4' },
      { label: 'Photo', value: 'No' },
      { label: 'Profile', value: 'A 3–4 line profile at the top' },
      { label: 'Permit', value: 'Say if you need a Critical Skills Employment Permit' },
      { label: 'Cover letter', value: 'Expected for most roles' },
    ],
    removeFromIndianResume: [
      'Photograph',
      'Date of birth and age',
      'Marital status, religion, nationality',
      "Father's name",
      '"Declaration" paragraph and signature',
    ],
    sectionOrder: ['Contact details', 'Profile', 'Work experience', 'Education', 'Skills', 'Certifications / Interests'],
    localTips: [
      'Many tech, pharma and finance roles in Ireland fall on the Critical Skills Occupations List — name the specific skills from that list your experience covers.',
      'Use British spelling and A4 page size; Irish recruiters follow UK conventions.',
      'Graduates of Irish universities on Stamp 1G should state it — it signals immediate work rights.',
    ],
    faqs: [
      {
        q: 'Is an Irish CV the same as a UK CV?',
        a: 'Very similar: 2 pages of A4, British spelling, no photo and no personal details. The main difference is stating Irish immigration status (e.g. Stamp 4, Stamp 1G, or need for a Critical Skills Employment Permit).',
      },
      {
        q: 'Should I add a photo to my CV in Ireland?',
        a: 'No. Photos are not expected in Ireland and are best left off.',
      },
      {
        q: 'How do I show Indian qualifications on an Irish CV?',
        a: 'Name the degree and briefly explain it (e.g. "B.E., Mechanical Engineering — 4-year bachelor\'s degree"). Quality and Qualifications Ireland (QQI) can provide a recognition statement if an employer asks.',
      },
    ],
  },
];

export const countryResumeMap: ReadonlyMap<string, CountryResumeGuide> = new Map(
  countryResumeGuides.map((guide) => [guide.slug, guide]),
);

export const countryResumeSlugs: string[] = countryResumeGuides.map((guide) => guide.slug);
