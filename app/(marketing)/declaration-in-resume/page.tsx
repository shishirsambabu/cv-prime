import type { Metadata } from 'next';
import { ResumeQuestionGuide } from '@/components/marketing/ResumeQuestionGuide';

const path = '/declaration-in-resume';

export const metadata: Metadata = {
  title: 'Declaration in Resume: Format, Examples & When to Skip It',
  description:
    'What is a declaration in a resume? Copy-ready declaration examples for freshers, when to include it, when to skip it, and how it affects ATS and recruiters.',
  alternates: { canonical: `https://cv-prime.in${path}` },
  keywords: [
    'declaration in resume',
    'declaration for resume for freshers',
    'declaration format for cv',
    'i hereby declare resume',
    'resume declaration example',
    'is declaration required in resume',
  ],
  openGraph: {
    title: 'Declaration in Resume: Format, Examples & When to Skip It',
    description: 'Copy-ready declaration lines and a clear rule for when to include one.',
    url: `https://cv-prime.in${path}`,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Declaration in resume: CV Prime' }],
  },
  twitter: { card: 'summary_large_image', title: 'Declaration in Resume: Format, Examples & When to Skip It' },
};

export default function DeclarationInResumePage(): JSX.Element {
  return (
    <ResumeQuestionGuide
      path={path}
      breadcrumbName="Declaration in Resume"
      eyebrow="Resume format guide"
      headline="Declaration in resume: format, examples and when to skip it"
      shortAnswer="A declaration is a one or two line statement at the end of a resume confirming the details are true, usually followed by date, place and name. It is optional. Include it for government, PSU, bank and some campus applications. Skip it for corporate, IT and MNC resumes where it wastes space."
      intro="The 'I hereby declare' line is a habit from older Indian resume and biodata formats. Many freshers still add it, and some government and bank recruiters expect it. For most private-sector roles, the space is better used for achievements and keywords."
      published="2026-12-15"
      ctaLabel="Build my resume free"
      tableTitle="Should you include a declaration?"
      tableHeaders={['Application type', 'Include?', 'Note']}
      tableRows={[
        { label: 'Government, PSU, SSC and bank applications', cells: ['Yes', 'Often expected on printed or uploaded resumes; follow the notification.'] },
        { label: 'Campus placements', cells: ['Optional', 'Check the placement cell format; many accept it, none require it for ATS.'] },
        { label: 'IT, product, startup and MNC jobs', cells: ['No', 'Adds no keywords or evidence; recruiters skip it.'] },
        { label: 'Experienced professionals', cells: ['No', 'Use the last lines for a skills or certifications block instead.'] },
        { label: 'Overseas applications', cells: ['No', 'Not a standard element in US, UK, Canada, Australia or European resumes.'] },
      ]}
      sections={[
        {
          heading: 'Declaration format and examples',
          body: [
            'Standard wording: "I hereby declare that the information furnished above is true and correct to the best of my knowledge and belief." Place it as the final section, then add Date and Place on the left and your full name on the right.',
            'Shorter modern version: "I declare that all details in this resume are accurate to the best of my knowledge." Keep it to one line, in the same font as the rest of the document.',
          ],
        },
        {
          heading: 'Do you need a signature?',
          body: [
            'On a digital resume, typing your name is enough. Add a signature only if a government or institutional form asks for a signed copy, and then follow its instructions on scanning or uploading.',
          ],
        },
        {
          heading: 'Declaration and ATS',
          body: [
            'A declaration is plain text, so it does not break ATS parsing, but it contributes no skills or keywords. If your resume runs onto a second page because of it, remove it. The free CV Prime ATS checker shows how your resume reads either way.',
          ],
        },
        {
          heading: 'Be accurate: it is a statement you stand behind',
          body: [
            'The declaration says everything on the resume is true. Employers can verify employment, degrees and certifications, and false claims can lead to rejection or termination. Only declare what you can document.',
          ],
        },
      ]}
      faqs={[
        { q: 'Is declaration compulsory in a resume?', a: 'No. It is optional and not required by any law. Some government, PSU and bank recruiters expect it, but private-sector employers do not.' },
        { q: 'What is the declaration for a fresher resume?', a: '"I hereby declare that the above-mentioned information is true and correct to the best of my knowledge and belief." Follow it with the date, place and your full name.' },
        { q: 'Where does the declaration go on a resume?', a: 'At the very end, after all other sections, with date and place on the left and your name on the right.' },
        { q: 'Does a declaration help with ATS?', a: 'No. It does not add keywords and does not affect scoring. Drop it if it pushes your resume onto a second page.' },
        { q: 'Should experienced candidates add a declaration?', a: 'Generally no. Experienced resumes are judged on achievements, so use the space for results and skills.' },
      ]}
      related={[
        { href: '/photo-on-resume-india', label: 'Photo on resume (India)' },
        { href: '/resume-format-for-indian-companies', label: 'Resume format for Indian companies' },
        { href: '/government-job-resume', label: 'Government job resume' },
        { href: '/fresher-resume', label: 'Fresher resume' },
        { href: '/campus-placement-resume', label: 'Campus placement resume' },
        { href: '/biodata-format', label: 'Biodata format' },
        { href: '/ats-score-checker', label: 'Free ATS score checker' },
        { href: '/resume-tips', label: 'All resume tips' },
      ]}
    />
  );
}
