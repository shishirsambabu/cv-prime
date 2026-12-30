import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, Mail } from 'lucide-react';
import { StickyCTA } from '@/components/marketing/StickyCTA';
import { FAQItem } from '@/components/marketing/FAQItem';

const pageUrl = 'https://cv-prime.in/job-application-email';

export const metadata: Metadata = {
  title: 'Job Application Email Format 2026 — 8 Samples to Send Your Resume (India)',
  description:
    'How to write a job application email: subject line formulas, format and 8 copy-ready samples — applying with a resume, to HR, for freshers, referrals, follow-ups and cold outreach. Includes FAQ.',
  keywords: [
    'job application email',
    'job application email format',
    'email to hr for job application',
    'how to send resume by email',
    'email subject for job application',
    'job application email for fresher',
    'follow up email after applying for a job',
    'application email with resume attached',
    'cover letter email sample',
  ],
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'Job Application Email Format 2026 — 8 Samples | CV Prime',
    description: 'Subject lines, format and 8 copy-ready job application emails for Indian job seekers.',
    url: pageUrl,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Job Application Email Format 2026 — CV Prime' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Job Application Email Format 2026 — 8 Samples',
    description: 'Subject lines, format and 8 copy-ready emails for sending your resume to HR or a recruiter.',
    images: ['/og-image.png'],
  },
};

interface EmailSample {
  id: string;
  title: string;
  useWhen: string;
  subject: string;
  body: string;
}

const samples: EmailSample[] = [
  {
    id: 'standard',
    title: 'Standard job application email (resume attached)',
    useWhen: 'The default when a job post gives an email address or says "send your resume to".',
    subject: 'Application for [Job Title] — [Your Name], [X] years experience',
    body: `Dear [Hiring Manager's Name / Hiring Team],

I am applying for the [Job Title] position at [Company Name], which I found on [Naukri / LinkedIn / company website].

In my current role as [Current Title] at [Current Company], I [one measurable achievement, e.g. reduced report turnaround time by 35% across a team of 12]. This matches your requirement for [skill from the job description].

My resume is attached as a PDF. I would welcome a short conversation about how I can contribute to [Company Name].

Thank you for your time.

Regards,
[Your Name]
[Phone] | [LinkedIn URL]`,
  },
  {
    id: 'fresher',
    title: 'Job application email for freshers',
    useWhen: 'You have no full-time experience. Lead with projects, internships and relevant skills.',
    subject: 'Application for [Job Title] — [Your Name], [Degree] graduate',
    body: `Dear [Hiring Manager's Name],

I am a [Degree, College, Graduation Year] graduate applying for the [Job Title] role at [Company Name].

During my degree I [project or internship, e.g. built a student attendance app used by 400 students] using [relevant skills]. I am keen to apply these skills in a [Company Name] team.

My resume is attached. I would be grateful for the chance to be considered.

Thank you,
[Your Name]
[Phone] | [LinkedIn / GitHub URL]`,
  },
  {
    id: 'hr',
    title: 'Email to HR for a job application',
    useWhen: 'You are writing to an HR or talent acquisition contact rather than the hiring manager.',
    subject: '[Job Title] application — [Your Name] — Job ID [ID, if any]',
    body: `Dear [HR Name],

I would like to apply for the [Job Title] opening (Job ID: [ID]) at [Company Name].

I have [X] years of experience in [domain], currently at [Company], where I [key result]. My notice period is [X days] and my current location is [City]; I am open to [relocation / remote / hybrid].

Please find my resume attached. I would be happy to share any additional details you need.

Thank you,
[Your Name]
[Phone]`,
  },
  {
    id: 'referral',
    title: 'Application email with an employee referral',
    useWhen: 'Someone at the company has agreed to refer you. Mention their name in the subject line.',
    subject: 'Referred by [Referrer Name] — [Job Title] application, [Your Name]',
    body: `Dear [Hiring Manager's Name],

[Referrer Name] from your [Team] team suggested that I apply for the [Job Title] role at [Company Name].

I have [X] years of experience in [domain] and recently [achievement relevant to the role]. [Referrer Name] thought my background in [skill] would suit what the team is building.

My resume is attached. I would be glad to speak at your convenience.

Regards,
[Your Name]
[Phone] | [LinkedIn URL]`,
  },
  {
    id: 'cold',
    title: 'Cold email to a company with no open role',
    useWhen: 'You want to be considered for future openings. Keep it short and specific to one team.',
    subject: '[Your Role] with [one headline strength] — interested in [Company Name]',
    body: `Dear [Name],

I follow [Company Name]'s work on [specific product or project] and would like to be considered for [role type] openings on your [team] team.

I am a [Your Role] with [X] years of experience, most recently [achievement]. I believe this could be useful as you [company goal you can reasonably infer].

My resume is attached. If there is a better person or channel for this, I would appreciate a pointer.

Thank you,
[Your Name]
[Phone] | [LinkedIn URL]`,
  },
  {
    id: 'follow-up',
    title: 'Follow-up email after applying',
    useWhen: 'Send once, about 7 to 10 days after applying, in reply to your original email.',
    subject: 'Re: Application for [Job Title] — [Your Name]',
    body: `Dear [Name],

I applied for the [Job Title] role on [Date] and wanted to confirm that my application reached you.

I remain very interested in the role, particularly [one specific thing about the role or company]. I am happy to share work samples or answer any questions.

Thank you for your time.

Regards,
[Your Name]
[Phone]`,
  },
  {
    id: 'after-interview',
    title: 'Thank-you email after an interview',
    useWhen: 'Send within 24 hours of the interview, to each interviewer if you have their addresses.',
    subject: 'Thank you — [Job Title] interview on [Date]',
    body: `Dear [Interviewer's Name],

Thank you for speaking with me today about the [Job Title] role. I enjoyed learning about [specific topic discussed].

Our discussion on [topic] reinforced my interest in the role. I would be happy to provide anything further that helps your decision.

Regards,
[Your Name]
[Phone]`,
  },
  {
    id: 'career-change',
    title: 'Application email when changing careers',
    useWhen: 'Your last job title differs from the role. State the transferable skills in the first paragraph.',
    subject: 'Application for [Job Title] — [Your Name] (moving from [Old Field])',
    body: `Dear [Hiring Manager's Name],

I am applying for the [Job Title] role at [Company Name]. After [X] years in [old field], I am moving into [new field] and have built relevant skills through [course, certification or project].

My earlier work in [old field] gave me strengths that carry over directly: [skill 1] and [skill 2]. For example, I [achievement showing a transferable skill].

My resume is attached. I would welcome a conversation about the role.

Thank you,
[Your Name]
[Phone] | [LinkedIn URL]`,
  },
];

const subjectLines = [
  { situation: 'Job post says "apply by email"', formula: 'Application for [Job Title] — [Your Name]', note: 'If the post gives a reference or Job ID, put it first.' },
  { situation: 'Experienced candidate', formula: '[Job Title] — [Your Name], [X] years in [domain]', note: 'Years of experience helps a recruiter filter at a glance.' },
  { situation: 'Referral', formula: 'Referred by [Name] — [Job Title], [Your Name]', note: 'A named referrer is often what gets the email opened.' },
  { situation: 'Fresher', formula: '[Job Title] application — [Your Name], [Degree] [Year]', note: 'State the graduation year; many roles filter on it.' },
  { situation: 'Follow-up', formula: 'Re: Application for [Job Title] — [Your Name]', note: 'Reply in the same thread so the recruiter sees the history.' },
];

const checklist = [
  { item: 'Clear subject line', detail: 'Job title and your name. Recruiters search their inbox by role.' },
  { item: 'Named recipient', detail: 'Use "Dear Hiring Team" only if you cannot find a name.' },
  { item: 'One-line reason for writing', detail: 'State the role and where you saw it in the first sentence.' },
  { item: 'One measurable achievement', detail: 'A single quantified result beats a list of duties.' },
  { item: 'Resume attached as PDF', detail: 'Name the file [YourName]_[Role].pdf. Mention the attachment in the body.' },
  { item: 'Notice period and location', detail: 'Indian recruiters often ask for these first, so include them if the role is competitive.' },
  { item: 'Professional signature', detail: 'Name, phone and LinkedIn URL. Skip images and long quotes.' },
];

const faqItems = [
  {
    q: 'What is a job application email?',
    a: 'A job application email is the message you send, with your resume attached, to apply for a role by email instead of through an online form. It works as a short cover letter: it names the job, gives one or two reasons you fit, and points to your attached resume. Most are under 150 words.',
  },
  {
    q: 'How do I write an email to HR for a job application?',
    a: 'Use a subject line with the job title and your name, address the HR contact by name, state the role in your first sentence, add one measurable achievement, mention your notice period and location, and attach your resume as a PDF. Close with a short thank-you and your phone number.',
  },
  {
    q: 'What should the subject line of a job application email be?',
    a: 'Use the job title plus your name, for example "Application for Marketing Executive — Priya Sharma". Add the Job ID if the posting has one, or years of experience if you are experienced. Keep it under about 60 characters so it does not get cut off on mobile.',
  },
  {
    q: 'Should I write a cover letter or put it in the email body?',
    a: 'For email applications, a short email body usually replaces a separate cover letter. Attach a longer cover letter only if the job post asks for one. In that case, keep the email body to two or three lines and let the attachment do the work.',
  },
  {
    q: 'Should I send my resume as PDF or Word?',
    a: 'PDF is the safer default because it keeps formatting on every device. Send a Word file only if the job post asks for it. Use a text-based PDF, not a scanned image, so applicant tracking systems can read it. CV Prime exports ATS-friendly PDFs.',
  },
  {
    q: 'How long should I wait before following up?',
    a: 'Wait about 7 to 10 days after applying, then send one polite follow-up in the same email thread. If you hear nothing after that, move on to other applications rather than sending repeated emails.',
  },
  {
    q: 'Can I apply for a job by email if there is no vacancy listed?',
    a: 'Yes. A cold email can work, especially at smaller companies and startups. Address a specific person, name one product or project you admire, state the type of role you want, and attach a resume tailored to that team. Expect a lower reply rate than for an advertised role.',
  },
  {
    q: 'What should I do before sending the email?',
    a: 'Tailor your resume to the job description, check the file opens correctly, and read the email aloud once. Use an ATS resume checker to compare your resume against the job description first, since many companies scan the attachment before a person reads it.',
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqItems.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
};

const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to write a job application email',
  description: 'Write a job application email that gets your resume opened, in 6 steps.',
  step: [
    { '@type': 'HowToStep', name: 'Write a clear subject line', text: 'Use the job title and your name, plus the Job ID if the posting has one.' },
    { '@type': 'HowToStep', name: 'Address a named person', text: 'Find the hiring manager or recruiter on LinkedIn or the job post. Use "Dear Hiring Team" only as a last resort.' },
    { '@type': 'HowToStep', name: 'State the role in the first sentence', text: 'Say which job you are applying for and where you found it.' },
    { '@type': 'HowToStep', name: 'Add one measurable achievement', text: 'Pick the result that best matches a requirement in the job description.' },
    { '@type': 'HowToStep', name: 'Attach your resume as a PDF', text: 'Name the file with your name and the role, and mention the attachment in the email.' },
    { '@type': 'HowToStep', name: 'Close and follow up once', text: 'End with a short thank-you and your phone number. Follow up once after 7 to 10 days.' },
  ],
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://cv-prime.in' },
    { '@type': 'ListItem', position: 2, name: 'Resume Tips', item: 'https://cv-prime.in/resume-tips' },
    { '@type': 'ListItem', position: 3, name: 'Job Application Email', item: pageUrl },
  ],
};

export default function JobApplicationEmailPage(): JSX.Element {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <section className="bg-slate-950 px-5 py-20 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-4 py-1.5 text-sm font-bold text-brand">
            <Mail className="h-4 w-4" />
            Job application email 2026
          </div>
          <h1 className="mt-5 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Job application email — 8 samples you can copy
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Subject lines, format and copy-ready emails for sending your resume to HR or a recruiter: standard,
            fresher, referral, cold email, follow-up, thank-you and career change.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href="#samples"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-8 py-3.5 text-base font-bold text-brand-foreground transition hover:bg-brand-strong"
            >
              Jump to the samples
              <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              href="/signup?next=/ai-cv"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-3.5 text-base font-bold text-white transition hover:border-white/40"
            >
              Build the resume to attach
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-slate-50 px-5 py-14">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">What is a job application email?</h2>
          <p className="mt-4 text-base leading-8 text-slate-700">
            A <strong>job application email</strong> is the message that carries your resume when you apply by email.
            It acts as a short cover letter: it names the role, gives one measurable reason you fit, and points to the
            attached resume. Keep it under 150 words, use a subject line with the job title and your name, and attach
            the resume as a PDF.
          </p>
          <h3 className="mt-10 font-display text-xl font-bold">What to include — checklist</h3>
          <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-100 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">Element</th>
                  <th className="px-5 py-3">Why it matters</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {checklist.map((row) => (
                  <tr key={row.item}>
                    <td className="px-5 py-3 font-semibold text-slate-900">{row.item}</td>
                    <td className="px-5 py-3 text-slate-600">{row.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="px-5 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Email subject line formulas</h2>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-100 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">Situation</th>
                  <th className="px-5 py-3">Subject line formula</th>
                  <th className="px-5 py-3">Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {subjectLines.map((row) => (
                  <tr key={row.situation}>
                    <td className="px-5 py-3 font-semibold text-slate-900">{row.situation}</td>
                    <td className="px-5 py-3 text-slate-700">{row.formula}</td>
                    <td className="px-5 py-3 text-slate-600">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="samples" className="bg-slate-50 px-5 py-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">8 job application email samples</h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            Replace everything in [square brackets] with your own details before sending.
          </p>
          <nav aria-label="Job application email samples" className="mt-6 flex flex-wrap gap-2">
            {samples.map((sample) => (
              <a
                key={sample.id}
                href={`#${sample.id}`}
                className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:border-brand hover:text-brand"
              >
                {sample.title}
              </a>
            ))}
          </nav>
          <div className="mt-10 space-y-10">
            {samples.map((sample, index) => (
              <article
                key={sample.id}
                id={sample.id}
                className="scroll-mt-24 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
              >
                <div className="bg-slate-900 px-6 py-4">
                  <h3 className="font-display text-lg font-bold text-white">
                    {index + 1}. {sample.title}
                  </h3>
                </div>
                <div className="px-6 pt-5">
                  <p className="text-sm text-slate-600">
                    <strong className="text-slate-900">Use when:</strong> {sample.useWhen}
                  </p>
                  <p className="mt-2 text-sm text-slate-600">
                    <strong className="text-slate-900">Subject:</strong> {sample.subject}
                  </p>
                </div>
                <pre className="m-6 whitespace-pre-wrap rounded-xl bg-slate-50 p-5 font-sans text-sm leading-7 text-slate-700">
                  {sample.body}
                </pre>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-20">
        <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2">
          <div className="rounded-2xl bg-green-50 p-6">
            <h2 className="font-display text-xl font-bold text-green-800">Do</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700">
              <li>Tailor the first paragraph to the job description.</li>
              <li>Send from a professional address, ideally your name.</li>
              <li>Attach a text-based PDF and name the file clearly.</li>
              <li>Mention the attachment in the body of the email.</li>
              <li>Follow up once, in the same thread.</li>
            </ul>
          </div>
          <div className="rounded-2xl bg-rose-50 p-6">
            <h2 className="font-display text-xl font-bold text-rose-800">Don&apos;t</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700">
              <li>Leave the subject line blank or write only &quot;Resume&quot;.</li>
              <li>Paste your whole resume into the body of the email.</li>
              <li>Send one generic email to many recruiters in CC.</li>
              <li>Attach several files or very large documents.</li>
              <li>Send repeated follow-ups within a few days.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-5 py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center font-display text-3xl font-bold">Job application email — FAQ</h2>
          <div className="mt-10 divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            {faqItems.map((item, i) => (
              <FAQItem key={item.q} question={item.q} answer={item.a} defaultOpen={i === 0} tone="light" />
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 px-5 py-14">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-display text-lg font-bold text-slate-900">Before you hit send</h2>
          <div className="mt-5 flex flex-wrap gap-3">
            {[
              { href: '/ai-resume-builder', label: 'AI resume builder' },
              { href: '/resume-checker', label: 'Free resume checker' },
              { href: '/ats-checker', label: 'ATS checker' },
              { href: '/tailor-resume-to-job-description', label: 'Tailor your resume to a job description' },
              { href: '/cover-letter-generator', label: 'Cover letter generator' },
              { href: '/cover-letter-examples', label: 'Cover letter examples' },
              { href: '/resume-tips/cover-letter-tips', label: 'Cover letter tips' },
              { href: '/fresher-resume', label: 'Fresher resume' },
              { href: '/interview-questions', label: 'Interview questions by role' },
              { href: '/resignation-letter', label: 'Resignation letter format' },
              { href: '/job-application-tracker', label: 'Job application tracker' },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm transition hover:border-brand hover:text-brand"
              >
                {link.label} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-950 px-5 py-20 text-white">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Email ready? Make sure the resume is too</h2>
          <p className="mt-5 text-lg leading-8 text-slate-300">
            Paste the job description and CV Prime tailors your resume, scores it for ATS and drafts the cover letter,
            so the attachment is as strong as the email.
          </p>
          <Link
            href="/signup?next=/ai-cv"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-10 py-4 text-base font-bold text-brand-foreground transition hover:bg-brand-strong"
          >
            Build my resume — free
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <StickyCTA
        label="Build my resume"
        message="Applying by email? Tailor your resume to the job with AI — free"
      />
    </main>
  );
}
