import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, FileCheck } from 'lucide-react';
import { StickyCTA } from '@/components/marketing/StickyCTA';
import { FAQItem } from '@/components/marketing/FAQItem';

const pageUrl = 'https://cv-prime.in/relieving-letter-format';

export const metadata: Metadata = {
  title: 'Relieving Letter & Experience Letter Format 2026 — 7 Samples (India)',
  description:
    'Relieving letter and experience letter formats with 7 copy-ready samples: relieving letter, experience certificate, combined letter, and emails to request or follow up with HR. Includes the difference between them, what each must contain, and what to do if HR delays it.',
  keywords: [
    'relieving letter format',
    'relieving letter',
    'relieving letter sample',
    'experience letter format',
    'experience certificate format',
    'experience letter sample',
    'relieving cum experience letter',
    'relieving letter vs experience letter',
    'email to hr for relieving letter',
    'request for experience letter',
    'relieving letter not given by company',
  ],
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'Relieving Letter & Experience Letter Format 2026 — 7 Samples | CV Prime',
    description:
      'Copy-ready relieving letter, experience certificate and HR request email samples for Indian employees — plus what to do if your relieving letter is delayed.',
    url: pageUrl,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Relieving Letter & Experience Letter Format — CV Prime' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Relieving Letter & Experience Letter Format 2026 — 7 Samples',
    description: 'Relieving letter, experience certificate and HR request email samples for Indian employees.',
    images: ['/og-image.png'],
  },
};

interface LetterSample {
  id: string;
  title: string;
  whoWrites: string;
  useWhen: string;
  subject: string;
  body: string;
}

const samples: LetterSample[] = [
  {
    id: 'relieving-letter',
    title: 'Relieving letter format',
    whoWrites: 'Employer (HR) to the employee',
    useWhen: 'Issued on or after the last working day once the notice period and exit formalities are complete.',
    subject: 'Relieving Letter — [Employee Name], [Employee ID]',
    body: `[Company Letterhead]

Date: [DD Month YYYY]
Ref. No.: [HR/REL/0000]

To,
[Employee Name]
[Employee ID]
[Address]

Subject: Relieving Letter

Dear [Employee Name],

This is with reference to your resignation letter dated [Resignation Date]. We wish to inform you that your resignation has been accepted and you are relieved from your duties as [Designation] in the [Department] department, with effect from the close of business hours on [Last Working Day].

We confirm that you have completed the exit formalities, including the handover of your responsibilities and the return of company assets. Your full and final settlement will be processed as per company policy.

We thank you for your contributions to [Company Name] and wish you success in your future endeavours.

For [Company Name],

[Authorised Signatory Name]
[Designation — e.g. HR Manager]
[Signature and company seal]`,
  },
  {
    id: 'experience-letter',
    title: 'Experience letter (experience certificate) format',
    whoWrites: 'Employer (HR) to whom it may concern',
    useWhen: 'Proof of employment for your next employer, background verification, higher studies or visa applications.',
    subject: 'Experience Certificate — [Employee Name]',
    body: `[Company Letterhead]

Date: [DD Month YYYY]

TO WHOM IT MAY CONCERN

This is to certify that [Mr./Ms. Employee Name], Employee ID [0000], was employed with [Company Name] from [Date of Joining] to [Last Working Day].

At the time of leaving, [he/she/they] held the position of [Designation] in the [Department] department. During [his/her/their] tenure, [his/her/their] key responsibilities included:
• [Responsibility 1 — e.g. managing vendor onboarding for the western region]
• [Responsibility 2]
• [Responsibility 3]

[His/Her/Their] conduct during the period of employment was [good / satisfactory].

We wish [him/her/them] all the best for future endeavours.

For [Company Name],

[Authorised Signatory Name]
[Designation]
[Signature and company seal]`,
  },
  {
    id: 'relieving-cum-experience',
    title: 'Relieving cum experience letter (combined)',
    whoWrites: 'Employer (HR) to the employee',
    useWhen: 'Many companies issue one combined letter instead of two separate documents.',
    subject: 'Relieving cum Experience Letter — [Employee Name], [Employee ID]',
    body: `[Company Letterhead]

Date: [DD Month YYYY]

To,
[Employee Name]
[Employee ID]

Subject: Relieving cum Experience Letter

Dear [Employee Name],

With reference to your resignation dated [Resignation Date], this is to confirm that you are relieved from the services of [Company Name] with effect from [Last Working Day].

We further certify that you were employed with us from [Date of Joining] to [Last Working Day], and your designation at the time of leaving was [Designation], [Department]. Your last drawn annual CTC was [₹ amount — include only if your company policy allows].

You have completed all exit formalities and there are no dues pending from your side.

We appreciate your contribution and wish you success in your career.

For [Company Name],

[Authorised Signatory Name]
[Designation]`,
  },
  {
    id: 'request-email',
    title: 'Email to HR requesting the relieving and experience letter',
    whoWrites: 'Employee to HR',
    useWhen: 'In your last week, or on your last working day, to make the request in writing.',
    subject: 'Request for Relieving and Experience Letter — [Your Name], [Employee ID]',
    body: `Dear [HR Name],

I am writing to request my relieving letter and experience letter. My resignation dated [Resignation Date] was accepted, and my last working day is [Last Working Day].

I have completed the handover to [Colleague/Manager Name] and returned my laptop, ID card and access card. Please let me know if any other exit formality is pending from my side.

Details for the letters:
• Full name: [Your Name]
• Employee ID: [0000]
• Designation: [Designation], [Department]
• Date of joining: [Date]

Please share soft copies on my personal email, [personal email address], as I will lose access to my official email after my last working day.

Thank you for your help.

Regards,
[Your Name]
[Phone Number]`,
  },
  {
    id: 'follow-up-email',
    title: 'Follow-up email when the relieving letter is delayed',
    whoWrites: 'Employee (ex-employee) to HR, manager in copy',
    useWhen: 'When the letter has not arrived within the timeline HR gave you, or within a few weeks of leaving.',
    subject: 'Follow-up: Relieving Letter Pending — [Your Name], [Employee ID]',
    body: `Dear [HR Name],

I am following up on my email dated [Date of First Request] regarding my relieving and experience letters. My last working day at [Company Name] was [Last Working Day], and I completed all exit formalities, including asset return and handover.

My new employer needs these documents for background verification by [Deadline Date]. Could you please share the letters, or let me know what is pending and the expected date?

I have attached my resignation acceptance email and the asset-return acknowledgement for reference.

Thank you,
[Your Name]
[Employee ID] | [Phone Number]`,
  },
  {
    id: 'ex-employee-request',
    title: 'Request for an experience letter after leaving (ex-employee)',
    whoWrites: 'Former employee to HR',
    useWhen: 'You left months or years ago and never received an experience letter, or lost it.',
    subject: 'Request for Experience Certificate — Former Employee [Your Name], [Employee ID]',
    body: `Dear HR Team,

I worked at [Company Name] as [Designation] in the [Department] department from [Date of Joining] to [Last Working Day], under employee ID [0000].

I would like to request an experience certificate [or: a duplicate copy of my experience letter] for my records and for background verification with a prospective employer.

For verification, I have attached a copy of my offer letter, my last payslip and my government photo ID. My UAN is [UAN Number], if that helps confirm my service period.

Please let me know if you need anything else from me.

Regards,
[Your Name]
[Phone Number] | [Personal Email]`,
  },
  {
    id: 'acknowledgement',
    title: 'Short acknowledgement after receiving the letters',
    whoWrites: 'Employee to HR',
    useWhen: 'Once you receive the documents — closes the loop and keeps the relationship positive.',
    subject: 'Re: Relieving and Experience Letter — Received',
    body: `Dear [HR Name],

Thank you for sharing my relieving and experience letters. I have received both and checked the details.

Thank you, and the team at [Company Name], for the support during my time there.

Best regards,
[Your Name]`,
  },
];

const comparison = [
  { aspect: 'What it proves', relieving: 'You resigned and were formally released from duties', experience: 'You worked there, for how long, and in what role' },
  { aspect: 'Who it is addressed to', relieving: 'You, the employee', experience: '"To whom it may concern" (any third party)' },
  { aspect: 'When it is issued', relieving: 'On or after the last working day, after exit formalities', experience: 'At exit, or on request later' },
  { aspect: 'Who usually asks for it', relieving: 'Your next employer, before or at joining', experience: 'Background verification, visas, higher studies, future employers' },
  { aspect: 'Typical contents', relieving: 'Resignation date, last working day, confirmation of exit formalities', experience: 'Joining and leaving dates, designation, responsibilities, conduct' },
];

const checklist = [
  { item: 'Company letterhead', detail: 'Verification teams treat a plain-paper letter as weaker evidence.' },
  { item: 'Your full legal name and employee ID', detail: 'Must match your PAN, Aadhaar and offer letter exactly.' },
  { item: 'Date of joining and last working day', detail: 'The two dates background verification checks first.' },
  { item: 'Designation at exit', detail: 'Should match the title on your resume and LinkedIn.' },
  { item: 'Confirmation of exit formalities', detail: 'Relieving letter only — shows you left cleanly.' },
  { item: 'Authorised signatory and seal', detail: 'Name, designation and signature (physical or digital) of HR.' },
  { item: 'Issue date and reference number', detail: 'Helps your next employer verify the letter with HR.' },
];

const faqItems = [
  {
    q: 'What is a relieving letter?',
    a: 'A relieving letter is a formal letter from your employer confirming that your resignation was accepted and that you have been released from your duties on your last working day, after completing exit formalities such as handover and returning company assets. In India, most private-sector employers ask for the previous company\'s relieving letter before or at joining.',
  },
  {
    q: 'What is the difference between a relieving letter and an experience letter?',
    a: 'A relieving letter is addressed to you and confirms you were formally released from the job on a given date. An experience letter (or experience certificate) is addressed "to whom it may concern" and certifies how long you worked there and in what role. Many companies issue both; some issue a single "relieving cum experience letter" that covers both.',
  },
  {
    q: 'Who issues the relieving letter?',
    a: 'Your employer\'s HR team issues it, signed by an authorised signatory such as the HR manager. You request it; you do not write it yourself. If HR asks you to draft one for their approval, use the relieving letter format above and let HR print it on the company letterhead.',
  },
  {
    q: 'When will I get my relieving letter?',
    a: 'Most companies issue it on the last working day or after exit clearance is complete, sometimes together with the full and final settlement. Timelines are set by company policy. Ask HR for the expected date in writing during your notice period so you can plan your joining date.',
  },
  {
    q: 'What can I do if my company does not give me a relieving letter?',
    a: 'First, send a written request and a follow-up to HR with your manager in copy, and confirm that no exit formality is pending. Meanwhile, tell your new employer early and offer alternative proof of employment: your offer or appointment letter, resignation acceptance email, recent payslips, Form 16, bank statements showing salary credits, and your EPFO service history from your UAN passbook. If the delay continues without reason, you can seek advice from a labour law professional.',
  },
  {
    q: 'Is a relieving letter mandatory for a new job?',
    a: 'It depends on the new employer. Many Indian employers ask for it as part of joining documents or background verification, but many also accept alternative proof such as payslips, Form 16 and EPFO records if the relieving letter is delayed. Ask your new employer\'s HR which documents they accept.',
  },
  {
    q: 'Can I get a relieving letter if I did not serve my full notice period?',
    a: 'Usually yes, once the unserved notice is settled as per your contract — either through an approved early release, a notice period buyout, or a recovery from your full and final settlement. Get the release or buyout terms confirmed in writing before you leave.',
  },
  {
    q: 'Should I upload my relieving letter or experience letter to job portals?',
    a: 'No. Recruiters do not need these documents at the application stage — they need a strong, tailored resume. Keep the letters for background verification after you receive an offer, and focus your application on a resume that matches the job description.',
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
  name: 'How to get your relieving letter and experience letter',
  description: 'Steps an employee in India can take to receive the relieving letter and experience letter on time.',
  step: [
    { '@type': 'HowToStep', name: 'Resign in writing', text: 'Send a resignation letter or email to your manager with HR in copy, and keep the acceptance email.' },
    { '@type': 'HowToStep', name: 'Complete the handover', text: 'Prepare a written handover document and get your manager to confirm it.' },
    { '@type': 'HowToStep', name: 'Return company assets', text: 'Return the laptop, ID card and other assets and keep the acknowledgement.' },
    { '@type': 'HowToStep', name: 'Request the letters in writing', text: 'Email HR in your last week with your employee ID, designation, joining date and a personal email address.' },
    { '@type': 'HowToStep', name: 'Check the details', text: 'Verify your name, dates and designation against your offer letter before you accept the documents.' },
    { '@type': 'HowToStep', name: 'Follow up if delayed', text: 'Send a polite written follow-up and share alternative proof of employment with your new employer meanwhile.' },
  ],
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://cv-prime.in' },
    { '@type': 'ListItem', position: 2, name: 'Resume Tips', item: 'https://cv-prime.in/resume-tips' },
    { '@type': 'ListItem', position: 3, name: 'Relieving Letter Format', item: pageUrl },
  ],
};

export default function RelievingLetterFormatPage(): JSX.Element {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      {/* Hero */}
      <section className="bg-slate-950 px-5 py-20 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-4 py-1.5 text-sm font-bold text-brand">
            <FileCheck className="h-4 w-4" />
            Relieving & experience letter format 2026
          </div>
          <h1 className="mt-5 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Relieving letter & experience letter format — 7 samples
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            The relieving letter, experience certificate and combined format HR issues — plus the exact emails to
            request them, follow up when they are delayed, and ask for one years after you left.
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
              Update my resume for the next job
            </Link>
          </div>
        </div>
      </section>

      {/* Definitions + comparison */}
      <section className="border-b border-slate-200 bg-slate-50 px-5 py-14">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">Relieving letter vs experience letter</h2>
          <p className="mt-4 text-base leading-8 text-slate-700">
            A <strong>relieving letter</strong> is issued by your employer to confirm that your resignation was accepted
            and you were released from duties on your <strong>last working day</strong> after completing exit
            formalities. An <strong>experience letter</strong> (also called an experience certificate) certifies your
            period of employment and designation, and is addressed to whoever needs to verify it. Your next employer
            typically asks for the relieving letter at joining; background verification, visa and university
            applications typically ask for the experience letter.
          </p>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-100 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">Aspect</th>
                  <th className="px-5 py-3">Relieving letter</th>
                  <th className="px-5 py-3">Experience letter</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {comparison.map((row) => (
                  <tr key={row.aspect}>
                    <td className="px-5 py-3 font-semibold text-slate-900">{row.aspect}</td>
                    <td className="px-5 py-3 text-slate-600">{row.relieving}</td>
                    <td className="px-5 py-3 text-slate-600">{row.experience}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="mt-10 font-display text-xl font-bold">What a valid letter should contain — checklist</h3>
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

      {/* Samples */}
      <section id="samples" className="px-5 py-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">7 relieving and experience letter samples</h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            The first three are the formats HR issues. The last four are emails you send. Replace everything in
            [square brackets].
          </p>
          <nav aria-label="Relieving and experience letter samples" className="mt-6 flex flex-wrap gap-2">
            {samples.map((sample) => (
              <a
                key={sample.id}
                href={`#${sample.id}`}
                className="rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:border-brand hover:text-brand"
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
                    <strong className="text-slate-900">Written by:</strong> {sample.whoWrites}
                  </p>
                  <p className="mt-2 text-sm text-slate-600">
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

      {/* Delayed letter */}
      <section className="bg-slate-50 px-5 py-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Relieving letter delayed? Proof you can use meanwhile</h2>
          <p className="mt-4 text-base leading-7 text-slate-600">
            Tell your new employer about the delay early and offer alternative proof of employment. Which documents
            they accept is their decision, so ask their HR — but these are the ones most commonly used:
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              'Offer letter or appointment letter from the previous employer',
              'Resignation email and the acceptance reply from your manager or HR',
              'Last three months of payslips',
              'Form 16 issued by the previous employer',
              'Bank statements showing salary credits',
              'EPFO service history from your UAN passbook',
            ].map((doc) => (
              <li key={doc} className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700">
                {doc}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Do / Don't */}
      <section className="px-5 py-20">
        <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2">
          <div className="rounded-2xl bg-green-50 p-6">
            <h2 className="font-display text-xl font-bold text-green-800">Do</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700">
              <li>Request both letters in writing during your last week.</li>
              <li>Give HR a personal email address before your official email is disabled.</li>
              <li>Check that your name, dates and designation match your offer letter.</li>
              <li>Keep signed PDFs and printed copies — you will need them in future verifications.</li>
              <li>Make sure the designation on your resume matches the one on the letter.</li>
            </ul>
          </div>
          <div className="rounded-2xl bg-rose-50 p-6">
            <h2 className="font-display text-xl font-bold text-rose-800">Don&apos;t</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700">
              <li>Leave without completing the handover and asset return.</li>
              <li>Accept a letter with a wrong joining date or title — ask for a correction.</li>
              <li>Edit or self-print a letter on company letterhead.</li>
              <li>Hide a delayed letter from your new employer; explain it early.</li>
              <li>Inflate your title on your resume beyond what the letter says.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-slate-50 px-5 py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center font-display text-3xl font-bold">Relieving letter & experience letter — FAQ</h2>
          <div className="mt-10 divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            {faqItems.map((item, i) => (
              <FAQItem key={item.q} question={item.q} answer={item.a} defaultOpen={i === 0} tone="light" />
            ))}
          </div>
        </div>
      </section>

      {/* Internal links */}
      <section className="border-t border-slate-200 px-5 py-14">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-display text-lg font-bold text-slate-900">Next steps for your job switch</h2>
          <div className="mt-5 flex flex-wrap gap-3">
            {[
              { href: '/resignation-letter', label: 'Resignation letter format (8 samples)' },
              { href: '/tools/notice-period-calculator', label: 'Notice period calculator' },
              { href: '/ai-resume-builder', label: 'AI resume builder' },
              { href: '/tailor-resume-to-job-description', label: 'Tailor your resume to a job description' },
              { href: '/resume-builder-for-experienced', label: 'Resume builder for experienced professionals' },
              { href: '/cover-letter-generator', label: 'Cover letter generator' },
              { href: '/resume-checker', label: 'Free resume checker' },
              { href: '/tools/ai-salary-negotiation', label: 'AI salary negotiation' },
              { href: '/salary', label: 'Salary guide India' },
              { href: '/interview-questions', label: 'Interview questions by role' },
              { href: '/resume-tips/work-experience', label: 'How to write the work experience section' },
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

      {/* CTA */}
      <section className="bg-slate-950 px-5 py-20 text-white">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Serving notice? Get your next resume ready now</h2>
          <p className="mt-5 text-lg leading-8 text-slate-300">
            Add your latest role while the achievements are fresh, paste the job description you are targeting, and CV
            Prime tailors your resume, scores it for ATS and drafts the cover letter.
          </p>
          <Link
            href="/signup?next=/ai-cv"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-10 py-4 text-base font-bold text-brand-foreground transition hover:bg-brand-strong"
          >
            Build my next resume — free
            <ArrowRight className="h-4 w-4" />
          </Link>
          <p className="mt-4 text-sm text-slate-400">Free · No credit card · 3 PDF exports included</p>
        </div>
      </section>

      <StickyCTA
        label="Update my resume"
        message="Switching jobs? Tailor your resume to the next role with AI — free"
      />
    </main>
  );
}
