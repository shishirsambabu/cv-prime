import type { Metadata } from 'next';
import { ResumeQuestionGuide } from '@/components/marketing/ResumeQuestionGuide';

const path = '/photo-on-resume-india';

export const metadata: Metadata = {
  title: 'Photo on Resume in India: Should You Add One? (2026 Guide)',
  description:
    'Should you put a photo on your resume in India? Clear rules for private jobs, MNCs, government forms, Gulf and Europe, plus how photos affect ATS parsing.',
  alternates: { canonical: `https://cv-prime.in${path}` },
  keywords: [
    'photo on resume india',
    'should i put photo on resume',
    'resume with photo or without photo',
    'passport size photo on cv india',
    'photo on resume ats',
    'resume photo size',
  ],
  openGraph: {
    title: 'Photo on Resume in India: Should You Add One?',
    description: 'When a photo helps, when it hurts, and how it affects ATS parsing.',
    url: `https://cv-prime.in${path}`,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Photo on resume in India: CV Prime' }],
  },
  twitter: { card: 'summary_large_image', title: 'Photo on Resume in India: Should You Add One?' },
};

export default function PhotoOnResumePage(): JSX.Element {
  return (
    <ResumeQuestionGuide
      path={path}
      breadcrumbName="Photo on Resume (India)"
      eyebrow="Resume format guide"
      headline="Should you put a photo on your resume in India?"
      shortAnswer="No, not for most private-sector, IT, startup and MNC jobs in India. Leave the photo off, because recruiters do not need it, many companies prefer photo-free resumes to reduce bias, and images can disrupt ATS parsing. Add one only when the employer, the form or the country's norms explicitly ask for it."
      intro="Indian job seekers inherit the biodata habit of attaching a passport-size photo. Modern corporate hiring works differently: ATS software reads text, recruiters screen on skills, and many employers avoid photos on purpose. Use the table below to decide, then follow the rules for the few cases where a photo is expected."
      published="2026-12-15"
      ctaLabel="Build my ATS-safe resume"
      tableTitle="When to include a photo, by situation"
      tableHeaders={['Situation', 'Photo?', 'Why']}
      tableRows={[
        { label: 'IT services, product and startup jobs in India', cells: ['No', 'Skills and projects decide the shortlist; a photo adds nothing.'] },
        { label: 'MNCs and consulting firms', cells: ['No', 'Global hiring policies discourage photos to limit bias.'] },
        { label: 'US, UK, Canada, Australia applications', cells: ['No', 'Photos on resumes are discouraged; employers may avoid them for anti-discrimination reasons.'] },
        { label: 'Government and PSU application forms', cells: ['Follow the form', 'Photo is usually uploaded separately in the exact size the notification states.'] },
        { label: 'Gulf region and some European countries', cells: ['Often yes', 'Photos remain common in parts of the Gulf and continental Europe; check the employer norm.'] },
        { label: 'Teaching, hospitality, aviation, front-desk roles', cells: ['Sometimes', 'Appearance may be part of the brief; include only if the posting asks.'] },
        { label: 'Biodata for marriage or traditional formats', cells: ['Yes', 'That is a different document from a job resume.'] },
      ]}
      sections={[
        {
          heading: 'How a photo affects ATS parsing',
          body: [
            'Applicant tracking systems extract text. An embedded image sits in a header or table cell, and some parsers mishandle that layout, which can push your name or contact details out of order. A photo-free, single-column resume is the safest structure. You can check how a parser reads yours with the free CV Prime ATS checker.',
          ],
        },
        {
          heading: 'If you must include a photo',
          body: [
            'Use a recent, plain-background, front-facing professional photo, cropped tightly, and keep it small (around passport size) in the top corner. Do not build the page layout around it. Keep your name, email and phone as real text, never inside the image, and export the final file as a text-based PDF.',
            'For government forms, ignore resume habits and follow the notification exactly: file size, dimensions and background colour are usually specified and rejected if wrong.',
          ],
        },
        {
          heading: 'What to use the space for instead',
          body: [
            'The room a photo takes is better spent on a stronger summary, a tools line and one more quantified achievement. Add a LinkedIn URL and, for developers, a GitHub link; recruiters who want to see you will find your profile photo there.',
          ],
        },
      ]}
      faqs={[
        { q: 'Is a photo required on a resume in India?', a: 'No. There is no legal or universal requirement for a photo on a job resume in India. It is only expected when a specific employer, government form or foreign market asks for it.' },
        { q: 'Does a photo hurt ATS scoring?', a: 'A photo does not score points, and an image placed in a header or table can confuse some parsers. A text-only layout without a photo is the most reliable for ATS.' },
        { q: 'What size should a resume photo be?', a: 'If one is needed, keep it passport-sized and small, roughly 3.5 x 4.5 cm on screen proportions, with a plain background. For government forms, use the exact dimensions in the notification.' },
        { q: 'Should freshers add a photo?', a: 'Not for corporate or campus placements unless the company asks. Freshers should use the space for projects, internships and skills.' },
        { q: 'Should I add a photo for jobs in the Gulf?', a: 'Often yes, since photos are more common there. Check the employer or recruiter norm first; see the CV Prime guide to Gulf CV formats.' },
      ]}
      related={[
        { href: '/resume-format-for-indian-companies', label: 'Resume format for Indian companies' },
        { href: '/mnc-resume-format-india', label: 'MNC resume format' },
        { href: '/cv-format-for-gulf-jobs', label: 'CV format for Gulf jobs' },
        { href: '/biodata-format', label: 'Biodata format' },
        { href: '/declaration-in-resume', label: 'Declaration in resume' },
        { href: '/ats-resume-format-2026', label: 'ATS resume format 2026' },
        { href: '/ats-score-checker', label: 'Free ATS score checker' },
        { href: '/resume-tips', label: 'All resume tips' },
      ]}
    />
  );
}
