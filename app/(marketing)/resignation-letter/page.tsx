import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, FileText } from 'lucide-react';
import { StickyCTA } from '@/components/marketing/StickyCTA';
import { FAQItem } from '@/components/marketing/FAQItem';

const pageUrl = 'https://cv-prime.in/resignation-letter';

export const metadata: Metadata = {
  title: 'Resignation Letter Format 2026 — 8 Samples (India) + Email Template',
  description:
    'Resignation letter format with 8 copy-ready samples: standard, notice period, immediate, better opportunity, personal reasons, notice buyout, email and short versions. Includes what to include, notice period rules and FAQ.',
  keywords: [
    'resignation letter',
    'resignation letter format',
    'resignation letter sample',
    'resignation letter format india',
    'resignation email',
    'resignation letter with notice period',
    'immediate resignation letter',
    'simple resignation letter',
    'resignation letter for personal reasons',
    'resignation letter for better opportunity',
    'notice period buyout letter',
    'short resignation letter',
  ],
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'Resignation Letter Format 2026 — 8 Samples + Email Template | CV Prime',
    description:
      '8 copy-ready resignation letter samples for Indian employees — notice period, immediate, personal reasons, buyout and email formats.',
    url: pageUrl,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Resignation Letter Format 2026 — CV Prime' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Resignation Letter Format 2026 — 8 Samples + Email Template',
    description: '8 copy-ready resignation letter samples: notice period, immediate, personal reasons, buyout and email.',
    images: ['/og-image.png'],
  },
};

interface LetterSample {
  id: string;
  title: string;
  useWhen: string;
  subject: string;
  body: string;
}

const samples: LetterSample[] = [
  {
    id: 'standard',
    title: 'Standard resignation letter (with notice period)',
    useWhen: 'The default for almost every resignation. Formal, neutral, and states your last working day.',
    subject: 'Resignation — [Your Name], [Employee ID]',
    body: `Dear [Manager's Name],

Please accept this letter as formal notice of my resignation from the position of [Job Title] at [Company Name], effective today, [Date].

As per the [30/60/90]-day notice period in my appointment letter, my last working day will be [Last Working Day].

I am grateful for the opportunities I have had here, especially [one specific project, skill or person]. Over the notice period I will complete my open work and prepare a detailed handover for my team.

Please let me know the next steps for the exit process, including the relieving letter, experience letter and full and final settlement.

Thank you for your support.

Sincerely,
[Your Name]
[Employee ID] | [Phone] | [Personal Email]`,
  },
  {
    id: 'better-opportunity',
    title: 'Resignation letter for a better opportunity',
    useWhen: 'You have accepted an offer elsewhere. You do not need to name the new company.',
    subject: 'Resignation — [Your Name], [Job Title]',
    body: `Dear [Manager's Name],

I am writing to formally resign from my role as [Job Title] at [Company Name]. I have accepted an opportunity that aligns with my long-term career goals.

My last working day will be [Last Working Day], in line with my [X]-day notice period.

Working here has taught me a great deal about [skill/domain], and I am thankful for your guidance. I will make sure all my responsibilities are documented and handed over before I leave.

I hope to stay in touch, and I wish the team continued success.

Warm regards,
[Your Name]`,
  },
  {
    id: 'personal-reasons',
    title: 'Resignation letter for personal reasons',
    useWhen: 'Health, family, relocation or higher studies. Keep the reason short — you owe no detailed explanation.',
    subject: 'Resignation due to personal reasons — [Your Name]',
    body: `Dear [Manager's Name],

Due to personal reasons, I have decided to resign from my position as [Job Title] at [Company Name]. Please treat this letter as my formal notice.

My last working day will be [Last Working Day]. If an earlier release is possible, I would be grateful, and I am happy to discuss how we can complete the handover in that time.

Thank you for your understanding and for the support I have received during my time here.

Sincerely,
[Your Name]`,
  },
  {
    id: 'immediate',
    title: 'Immediate resignation letter (request to waive notice)',
    useWhen: 'You need to leave before serving the full notice. Ask — do not assume — and offer a buyout or leave adjustment.',
    subject: 'Resignation with request for early release — [Your Name]',
    body: `Dear [Manager's Name],

I am writing to resign from my position as [Job Title] at [Company Name], effective [Date].

Due to [brief reason], I request that my notice period be waived or shortened so that my last working day can be [Requested Date]. I am willing to adjust my remaining earned leave and/or buy out the balance notice period as per company policy.

I will complete a full handover of my work to [Colleague/Team] before I leave and remain available by phone for questions for two weeks afterwards.

I apologise for the short notice and appreciate your consideration.

Sincerely,
[Your Name]`,
  },
  {
    id: 'notice-buyout',
    title: 'Notice period buyout request letter',
    useWhen: 'Your new employer needs you sooner and you (or they) will pay the balance notice amount.',
    subject: 'Request for notice period buyout — [Your Name], [Employee ID]',
    body: `Dear [Manager's Name] / HR Team,

Further to my resignation dated [Resignation Date], I request a buyout of my remaining notice period. My contractual last working day is [Original LWD]; I would like to be relieved on [Requested LWD].

I understand the buyout amount for the [X] remaining days will be recovered from my full and final settlement as per company policy. Please confirm the amount and the approval process.

My handover plan is ready and has been shared with [Colleague]. Thank you for considering my request.

Regards,
[Your Name]`,
  },
  {
    id: 'email',
    title: 'Resignation email (send to manager, CC HR)',
    useWhen: 'Most Indian companies accept resignation by email or through the HRMS portal. Send the email even if you also submit on the portal.',
    subject: 'Resignation — [Your Name] | Last working day [Date]',
    body: `Hi [Manager's Name],

As discussed in our conversation today, I am formally submitting my resignation from the role of [Job Title], effective [Date]. My last working day as per my notice period will be [Last Working Day].

I will share a handover document by [Date] and will make sure the transition is smooth for the team.

Thank you for everything — I have learned a lot here.

Best regards,
[Your Name]
[Employee ID]`,
  },
  {
    id: 'short',
    title: 'Short and simple resignation letter',
    useWhen: 'When you want a minimal, no-reason letter. Perfectly professional.',
    subject: 'Resignation — [Your Name]',
    body: `Dear [Manager's Name],

I hereby resign from my position as [Job Title] at [Company Name]. My last working day will be [Last Working Day], per my notice period.

Thank you for the opportunities during my time here.

Sincerely,
[Your Name]`,
  },
  {
    id: 'fresher-probation',
    title: 'Resignation letter during probation (freshers)',
    useWhen: 'Probation notice periods are usually shorter — often 7 to 30 days. Check your offer letter.',
    subject: 'Resignation during probation — [Your Name]',
    body: `Dear [Manager's Name],

I am writing to resign from my position as [Job Title], which I joined on [Joining Date]. As I am currently on probation, my notice period is [X] days, making my last working day [Last Working Day].

I appreciate the training and support I received from the team, and I will complete all assigned work and hand over any open items before I leave.

Thank you for the opportunity.

Sincerely,
[Your Name]`,
  },
];

const checklist = [
  { item: 'Date and recipient', detail: 'Address it to your direct manager; CC HR.' },
  { item: 'Clear statement of resignation', detail: 'One sentence in the first line: "I resign from my position as…"' },
  { item: 'Job title and employee ID', detail: 'HR uses these to process the exit in the HRMS.' },
  { item: 'Last working day', detail: 'Calculated from your notice period in the appointment letter.' },
  { item: 'Handover commitment', detail: 'Shows professionalism and makes approval smoother.' },
  { item: 'Request for documents', detail: 'Relieving letter, experience letter, full and final settlement.' },
  { item: 'Thanks (optional, short)', detail: 'One line. Skip complaints — the letter stays in your file.' },
];

const noticeTable = [
  { stage: 'During probation', typical: '7–30 days', note: 'Often shorter than post-confirmation notice — check the offer letter.' },
  { stage: 'Junior / mid-level (confirmed)', typical: '30–60 days', note: 'Common in many Indian private-sector companies.' },
  { stage: 'IT services and large MNCs', typical: '60–90 days', note: 'Often 90 days; buyout may be allowed or refused.' },
  { stage: 'Senior / leadership roles', typical: '90 days or more', note: 'May include garden leave or non-solicit clauses.' },
];

const faqItems = [
  {
    q: 'What is a resignation letter?',
    a: 'A resignation letter is a short formal document (or email) in which an employee tells their employer they are leaving their job. It states the job title, the date of resignation and the last working day, and it starts the notice period and exit process. In India it is usually sent to the reporting manager with HR in copy, and often also submitted on the company HRMS portal.',
  },
  {
    q: 'What is the correct resignation letter format?',
    a: 'A standard resignation letter has: (1) the date, (2) the recipient (your manager), (3) a subject line such as "Resignation — Name, Employee ID", (4) a one-line statement that you are resigning from your job title, (5) your last working day based on your notice period, (6) a handover commitment, (7) a request for relieving and experience letters, and (8) your name, employee ID and personal contact details. Keep it under 200 words.',
  },
  {
    q: 'Should I give a reason in my resignation letter?',
    a: 'No reason is required. "Personal reasons" or "an opportunity aligned with my career goals" is enough. Avoid criticising the company, your manager or colleagues in writing — the letter stays in your employee file and may be referenced in background verification.',
  },
  {
    q: 'How long is the notice period in India?',
    a: 'There is no single number for private-sector jobs — your notice period is set by your appointment letter and company policy. Probation periods often have 7–30 days of notice, while confirmed employees commonly serve 30, 60 or 90 days, with 90 days frequent in IT services and large MNCs. Always check your own contract before calculating your last working day.',
  },
  {
    q: 'Can I resign by email in India?',
    a: 'Yes. Most companies accept a resignation email to your manager with HR in copy, and many require you to also submit it on the HRMS portal (for example Darwinbox, Keka, SAP SuccessFactors or Workday). The email creates a dated written record, which matters for calculating your notice period.',
  },
  {
    q: 'What is a notice period buyout?',
    a: 'A notice period buyout means paying the employer the salary for the unserved part of your notice period so you can leave early. Either you pay (deducted from your full and final settlement) or your new employer reimburses it. Buyout is at the employer\'s discretion unless your contract explicitly allows it.',
  },
  {
    q: 'Can my employer refuse my resignation?',
    a: 'An employer generally cannot force you to keep working, but it can insist that you serve the notice period agreed in your contract, withhold the relieving letter until the exit process is complete, or recover pay for unserved notice. Leaving without completing these steps can create problems in background verification for your next job.',
  },
  {
    q: 'What should I do after submitting my resignation?',
    a: 'Prepare a written handover document, return company assets, clear dues, and request your relieving letter, experience letter, final payslip and Form 16. Then update your resume and LinkedIn with your latest role and achievements while the details are fresh — CV Prime can tailor your updated resume to your next job description.',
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
  name: 'How to write a resignation letter',
  description: 'Write a professional resignation letter in 6 steps, including notice period and handover.',
  step: [
    { '@type': 'HowToStep', name: 'Check your notice period', text: 'Find your notice period in your appointment letter or HR policy and calculate your last working day.' },
    { '@type': 'HowToStep', name: 'Tell your manager first', text: 'Have a short conversation with your manager before sending anything in writing.' },
    { '@type': 'HowToStep', name: 'State your resignation clearly', text: 'Open with one sentence stating that you resign from your job title, and the effective date.' },
    { '@type': 'HowToStep', name: 'Give your last working day', text: 'State the last working day based on your notice period, or request an early release or buyout.' },
    { '@type': 'HowToStep', name: 'Commit to a handover', text: 'Offer a written handover and name who will receive it.' },
    { '@type': 'HowToStep', name: 'Send to your manager with HR in copy', text: 'Email it, submit on the HRMS portal if required, and request your relieving and experience letters.' },
  ],
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://cv-prime.in' },
    { '@type': 'ListItem', position: 2, name: 'Resume Tips', item: 'https://cv-prime.in/resume-tips' },
    { '@type': 'ListItem', position: 3, name: 'Resignation Letter Format', item: pageUrl },
  ],
};

export default function ResignationLetterPage(): JSX.Element {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      {/* Hero */}
      <section className="bg-slate-950 px-5 py-20 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-4 py-1.5 text-sm font-bold text-brand">
            <FileText className="h-4 w-4" />
            Resignation letter format 2026
          </div>
          <h1 className="mt-5 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Resignation letter format — 8 samples you can copy
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Copy-ready resignation letters for every situation: standard notice, better opportunity, personal reasons,
            immediate release, notice buyout, email and probation — plus what to include and what to do next.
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

      {/* Definition / quick answer */}
      <section className="border-b border-slate-200 bg-slate-50 px-5 py-14">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">What is a resignation letter?</h2>
          <p className="mt-4 text-base leading-8 text-slate-700">
            A <strong>resignation letter</strong> is a short, formal notice that you are leaving your job. It states
            your job title, the date you resign and your <strong>last working day</strong>, which starts your notice
            period and the exit process (handover, relieving letter, experience letter and full and final
            settlement). The best resignation letters are under 200 words, give no detailed reason, and contain no
            complaints.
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

      {/* Samples */}
      <section id="samples" className="px-5 py-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">8 resignation letter samples</h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            Replace everything in [square brackets]. Each sample works as a printed letter or as an email body.
          </p>
          <nav aria-label="Resignation letter samples" className="mt-6 flex flex-wrap gap-2">
            {samples.map((sample) => (
              <a
                key={sample.id}
                href={`#${sample.id}`}
                className="rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:border-brand hover:text-brand"
              >
                {sample.title.replace(/^Resignation letter /, '').replace(/^for /, '')}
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

      {/* Notice period table */}
      <section className="bg-slate-50 px-5 py-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Notice period in India — typical ranges</h2>
          <p className="mt-4 text-base leading-7 text-slate-600">
            Your notice period is whatever your appointment letter and HR policy say. These are common ranges for
            private-sector employees — always confirm your own contract before you calculate your last working day.
          </p>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-100 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">Employment stage</th>
                  <th className="px-5 py-3">Typical notice</th>
                  <th className="px-5 py-3">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {noticeTable.map((row) => (
                  <tr key={row.stage}>
                    <td className="px-5 py-3 font-semibold text-slate-900">{row.stage}</td>
                    <td className="px-5 py-3 text-slate-700">{row.typical}</td>
                    <td className="px-5 py-3 text-slate-600">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Do / Don't */}
      <section className="px-5 py-20">
        <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2">
          <div className="rounded-2xl bg-green-50 p-6">
            <h2 className="font-display text-xl font-bold text-green-800">Do</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700">
              <li>Tell your manager in person or on a call before you send the letter.</li>
              <li>Put the resignation and the last working day in the first two sentences.</li>
              <li>Keep a copy of the email and the HRMS submission acknowledgement.</li>
              <li>
                Ask for the relieving letter and experience letter in writing —{' '}
                <Link href="/relieving-letter-format" className="font-semibold text-brand underline">
                  request email samples
                </Link>
                .
              </li>
              <li>Update your resume while your achievements and numbers are fresh.</li>
            </ul>
          </div>
          <div className="rounded-2xl bg-rose-50 p-6">
            <h2 className="font-display text-xl font-bold text-rose-800">Don&apos;t</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700">
              <li>Criticise your manager, team or salary in writing.</li>
              <li>Announce your exit on LinkedIn before your manager knows.</li>
              <li>Assume an early release — request it and get it confirmed.</li>
              <li>Stop working during the notice period; it shows up in references.</li>
              <li>Share your new salary or employer unless you choose to.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-slate-50 px-5 py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center font-display text-3xl font-bold">Resignation letter — FAQ</h2>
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
              { href: '/ai-resume-builder', label: 'AI resume builder' },
              { href: '/tailor-resume-to-job-description', label: 'Tailor your resume to a job description' },
              { href: '/cover-letter-generator', label: 'Cover letter generator' },
              { href: '/cover-letter-examples', label: 'Cover letter examples' },
              { href: '/relieving-letter-format', label: 'Relieving & experience letter format' },
              { href: '/tools/notice-period-calculator', label: 'Notice period calculator' },
              { href: '/resume-checker', label: 'Free resume checker' },
              { href: '/interview-questions', label: 'Interview questions by role' },
              { href: '/thank-you-email-after-interview', label: 'Thank you email after interview' },
              { href: '/salary', label: 'Salary guide India' },
              { href: '/linkedin-headline', label: 'LinkedIn headline examples' },
              { href: '/resume-tips/gap-in-resume', label: 'Explaining a gap in your resume' },
              { href: '/resume-builder-for-experienced', label: 'Resume builder for experienced professionals' },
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

      {/* CTA */}
      <section className="bg-slate-950 px-5 py-20 text-white">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Resigned? Get your resume ready for the next role</h2>
          <p className="mt-5 text-lg leading-8 text-slate-300">
            Paste the job description you are targeting — CV Prime tailors your resume, scores it for ATS and writes
            the cover letter, so your next application goes out the day your notice starts.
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
