import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, Mail } from 'lucide-react';
import { StickyCTA } from '@/components/marketing/StickyCTA';
import { FAQItem } from '@/components/marketing/FAQItem';

const pageUrl = 'https://cv-prime.in/thank-you-email-after-interview';

export const metadata: Metadata = {
  title: 'Thank You Email After Interview — 9 Samples + Follow-Up Templates (2026)',
  description:
    'Copy-ready thank you emails after an interview and follow-up emails when you hear nothing back: HR round, technical round, final round, recruiter, no response, rejection and offer-delay templates, with timing rules and FAQ.',
  keywords: [
    'thank you email after interview',
    'thank you mail after interview',
    'follow up email after interview',
    'interview follow up email no response',
    'thank you note after interview',
    'follow up email after interview sample',
    'thank you email after technical interview',
    'thank you email after hr interview',
    'email after interview rejection',
    'how to follow up after an interview',
  ],
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'Thank You Email After Interview — 9 Samples + Follow-Up Templates | CV Prime',
    description:
      '9 copy-ready thank-you and follow-up emails for every interview stage, plus when to send each one.',
    url: pageUrl,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Thank you email after interview — CV Prime' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Thank You Email After Interview — 9 Samples + Follow-Ups',
    description: 'Copy-ready thank-you and follow-up emails for HR, technical and final rounds, no response and rejection.',
    images: ['/og-image.png'],
  },
};

interface EmailSample {
  id: string;
  title: string;
  sendWhen: string;
  subject: string;
  body: string;
}

const samples: EmailSample[] = [
  {
    id: 'standard',
    title: 'Standard thank you email after an interview',
    sendWhen: 'Within 24 hours of any interview round. Works for almost every situation.',
    subject: 'Thank you — [Job Title] interview, [Your Name]',
    body: `Dear [Interviewer's Name],

Thank you for taking the time to speak with me today about the [Job Title] role at [Company Name].

I enjoyed learning about [one specific thing discussed — a project, team goal or challenge]. It reinforced my interest in the role, especially because [one line connecting your experience to that point].

Please let me know if you need anything else from me. I look forward to hearing about the next steps.

Best regards,
[Your Name]
[Phone] | [LinkedIn URL]`,
  },
  {
    id: 'hr-round',
    title: 'Thank you email after an HR or phone screening round',
    sendWhen: 'Same day as the HR or recruiter screen. Confirm any details you agreed (notice period, expected CTC, availability).',
    subject: 'Thank you for the call — [Job Title], [Your Name]',
    body: `Hi [Recruiter's Name],

Thank you for the call today about the [Job Title] opening at [Company Name]. I appreciated the overview of the team and the hiring process.

To confirm the details we discussed: my notice period is [X] days, my current location is [City], and I am available for the next round on [dates/times].

I have attached my updated resume for your reference. Looking forward to the next conversation.

Regards,
[Your Name]
[Phone]`,
  },
  {
    id: 'technical-round',
    title: 'Thank you email after a technical interview',
    sendWhen: 'Within 24 hours. Use it to briefly add something you missed or would answer better — one point only.',
    subject: 'Thank you — technical interview for [Job Title]',
    body: `Dear [Interviewer's Name],

Thank you for the technical discussion today. I enjoyed working through the [problem/system design/case] with you.

On reflection, I would add one point to my answer on [topic]: [one or two sentences — a better approach, an edge case, or a trade-off you missed]. I have used this approach in [project] where it [result].

Thank you again for your time. I am excited about the chance to contribute to [team/product].

Best regards,
[Your Name]
[GitHub/Portfolio URL]`,
  },
  {
    id: 'final-round',
    title: 'Thank you email after a final or managerial round',
    sendWhen: 'Within 24 hours of the final, hiring-manager or leadership round.',
    subject: 'Thank you — final round for [Job Title]',
    body: `Dear [Manager's Name],

Thank you for meeting with me today. Our conversation about [team priority or goal for the next 6–12 months] made me even more confident that this role is the right next step for me.

In my current role I [one achievement with a number that matches that priority], and I would bring the same focus to [Company Name].

I am very keen on this opportunity and look forward to hearing from you.

Warm regards,
[Your Name]`,
  },
  {
    id: 'panel',
    title: 'Thank you email after a panel interview',
    sendWhen: 'Send a short, separate email to each panel member if you have their addresses — or one email to the coordinator naming each person.',
    subject: 'Thank you — panel interview for [Job Title]',
    body: `Dear [Panelist's Name],

Thank you for being part of my interview panel today for the [Job Title] role. I particularly appreciated your question on [topic they asked about], which gave me a clearer picture of how the [team/function] works.

I remain very interested in the role and would welcome the opportunity to contribute.

Best regards,
[Your Name]`,
  },
  {
    id: 'follow-up-no-response',
    title: 'Follow-up email after an interview with no response',
    sendWhen: 'After the date they said they would reply has passed — or about 5–7 working days after the interview if no date was given.',
    subject: 'Following up — [Job Title] interview on [Date]',
    body: `Dear [Recruiter's/Interviewer's Name],

I hope you are doing well. I am following up on my interview for the [Job Title] role on [Interview Date].

I remain very interested in the position and would be grateful for any update on the timeline or next steps. If you need any further information from me, I am happy to share it.

Thank you for your time.

Best regards,
[Your Name]
[Phone]`,
  },
  {
    id: 'second-follow-up',
    title: 'Second (final) follow-up email',
    sendWhen: 'About a week after the first follow-up if you still have no reply. After this, stop and move on.',
    subject: 'Re: Following up — [Job Title] interview',
    body: `Hi [Name],

I wanted to check in once more on the [Job Title] role. I understand hiring timelines can change, so please let me know if the position has been filled or put on hold — either answer helps me plan.

I would still welcome the opportunity to join [Company Name].

Thank you,
[Your Name]`,
  },
  {
    id: 'after-rejection',
    title: 'Reply to a rejection email (keep the door open)',
    sendWhen: 'Within a day or two of a rejection. Short, gracious, and asks to be considered for future roles.',
    subject: 'Re: [Job Title] application',
    body: `Dear [Name],

Thank you for letting me know, and for the time you and the team spent with me during the process.

I enjoyed learning about [Company Name] and would be glad to be considered for future openings in [function/team]. If you are able to share any feedback on my interview, I would appreciate it.

I wish you and the team all the best.

Kind regards,
[Your Name]`,
  },
  {
    id: 'offer-timeline',
    title: 'Follow-up when you have another offer (asking for a decision timeline)',
    sendWhen: 'When another company has made you an offer with a deadline and you prefer this one. Be honest and polite — never invent an offer.',
    subject: 'Request for update — [Job Title] (time-sensitive)',
    body: `Dear [Recruiter's Name],

I hope you are well. I wanted to share an update: I have received an offer from another company and have been asked to respond by [Date].

[Company Name] remains my first preference, and I would value the chance to consider your decision before I respond. Is there any update you can share on the timeline for the [Job Title] role?

Thank you for your understanding.

Best regards,
[Your Name]`,
  },
];

const timing = [
  { email: 'Thank you email', when: 'Same day or within 24 hours of the interview', note: 'Before the panel meets to discuss candidates is ideal.' },
  { email: 'First follow-up', when: 'After the promised reply date, or ~5–7 working days if none was given', note: 'Ask about timeline, not "did I get it?".' },
  { email: 'Second follow-up', when: 'About 1 week after the first follow-up', note: 'Your last message. Then move on and keep applying.' },
  { email: 'Reply to rejection', when: 'Within 1–2 days', note: 'Short and gracious; ask to be considered for future roles.' },
  { email: 'Offer-deadline update', when: 'As soon as you have a competing deadline', note: 'Only if the other offer is real.' },
];

const faqItems = [
  {
    q: 'Should I send a thank you email after an interview?',
    a: 'Yes. A short thank you email is a low-effort way to show professionalism, restate your interest and add one point you missed in the interview. It will not rescue a weak interview, but it can help in a close decision, and it is expected at many multinational companies and startups. Send it within 24 hours.',
  },
  {
    q: 'How soon should I send a thank you email after an interview?',
    a: 'Send it the same day or within 24 hours of the interview. If the panel meets to decide soon after the round, an email that arrives before that discussion is more useful than one that arrives a few days later.',
  },
  {
    q: 'What should a thank you email after an interview include?',
    a: 'A clear subject line with the job title, a thank-you for the interviewer\'s time, one specific detail from your conversation, one line connecting your experience to that detail, a restatement of interest, and your name and phone number. Keep it under 150 words.',
  },
  {
    q: 'How long should I wait to follow up after an interview?',
    a: 'Wait until the date the recruiter said you would hear back. If no date was given, wait about 5–7 working days before sending a polite follow-up asking about the timeline. If there is still no reply, send one final follow-up about a week later and then move on.',
  },
  {
    q: 'Who should I send the thank you email to?',
    a: 'Send it to each person who interviewed you if you have their email addresses. If you do not, send one email to the recruiter or HR coordinator and ask them to pass on your thanks to the panel, naming each interviewer.',
  },
  {
    q: 'Is it okay to send a thank you message on LinkedIn instead of email?',
    a: 'Email is the safer default because it sits alongside your application. A LinkedIn message is fine if that is how the recruiter contacted you or you do not have an email address, but keep it equally short and professional.',
  },
  {
    q: 'Should I reply to a rejection email?',
    a: 'Yes, briefly. Thank them for their time, say you would like to be considered for future roles, and optionally ask for feedback. Recruiters often revisit strong runner-up candidates when a new opening comes up or a selected candidate does not join.',
  },
  {
    q: 'What should I do while I wait to hear back?',
    a: 'Keep applying. Do not pause your search for one interview. Track every application and follow-up date in one place, and tailor your resume to each new job description — CV Prime includes a free job application tracker and AI resume tailoring.',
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
  name: 'How to write a thank you email after an interview',
  description: 'Write and send an effective thank you email after a job interview in 5 steps.',
  step: [
    { '@type': 'HowToStep', name: 'Send it within 24 hours', text: 'Write the email the same day as the interview while the details are fresh.' },
    { '@type': 'HowToStep', name: 'Use a clear subject line', text: 'Include the job title and your name, for example "Thank you — Product Analyst interview, Priya Sharma".' },
    { '@type': 'HowToStep', name: 'Mention one specific detail', text: 'Refer to one project, challenge or question from the conversation so the email is not generic.' },
    { '@type': 'HowToStep', name: 'Connect it to your experience', text: 'Add one line showing how your experience fits that detail, or briefly add a point you missed.' },
    { '@type': 'HowToStep', name: 'Restate interest and sign off', text: 'Say you look forward to the next steps and sign with your name, phone number and LinkedIn URL.' },
  ],
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://cv-prime.in' },
    { '@type': 'ListItem', position: 2, name: 'Interview Questions', item: 'https://cv-prime.in/interview-questions' },
    { '@type': 'ListItem', position: 3, name: 'Thank You Email After Interview', item: pageUrl },
  ],
};

export default function ThankYouEmailAfterInterviewPage(): JSX.Element {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      {/* Hero */}
      <section className="bg-slate-950 px-5 py-20 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-4 py-1.5 text-sm font-bold text-brand">
            <Mail className="h-4 w-4" />
            Interview thank-you &amp; follow-up emails
          </div>
          <h1 className="mt-5 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Thank you email after interview — 9 samples you can copy
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Thank-you emails for HR, technical, final and panel rounds, plus follow-ups for when you hear nothing back,
            a reply to a rejection, and how to ask for a decision when you hold another offer.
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
              Tailor my resume for the next interview
            </Link>
          </div>
        </div>
      </section>

      {/* Quick answer */}
      <section className="border-b border-slate-200 bg-slate-50 px-5 py-14">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">What is a thank you email after an interview?</h2>
          <p className="mt-4 text-base leading-8 text-slate-700">
            A <strong>thank you email after an interview</strong> is a short message (under 150 words) sent to your
            interviewer or recruiter within <strong>24 hours</strong> of an interview. It thanks them for their time,
            mentions one specific detail from the conversation, restates your interest in the role and — optionally —
            adds a point you missed. A <strong>follow-up email</strong> is different: it is sent later, only if you have
            not heard back by the promised date, and asks politely about the timeline.
          </p>
          <h3 className="mt-10 font-display text-xl font-bold">When to send each email</h3>
          <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-100 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">Email</th>
                  <th className="px-5 py-3">When to send</th>
                  <th className="px-5 py-3">Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {timing.map((row) => (
                  <tr key={row.email}>
                    <td className="px-5 py-3 font-semibold text-slate-900">{row.email}</td>
                    <td className="px-5 py-3 text-slate-700">{row.when}</td>
                    <td className="px-5 py-3 text-slate-600">{row.note}</td>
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
          <h2 className="font-display text-3xl font-bold sm:text-4xl">9 thank-you and follow-up email samples</h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            Replace everything in [square brackets]. The more specific the detail you mention, the less the email reads
            like a template.
          </p>
          <nav aria-label="Interview email samples" className="mt-6 flex flex-wrap gap-2">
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
                    <strong className="text-slate-900">Send when:</strong> {sample.sendWhen}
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

      {/* Comparison */}
      <section className="bg-slate-50 px-5 py-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Thank you email vs follow-up email</h2>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-100 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3"> </th>
                  <th className="px-5 py-3">Thank you email</th>
                  <th className="px-5 py-3">Follow-up email</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  ['Purpose', 'Thank the interviewer and reinforce fit', 'Ask for a status update'],
                  ['Timing', 'Within 24 hours', 'After the promised reply date has passed'],
                  ['Length', '80–150 words', '50–100 words'],
                  ['Send to', 'Each interviewer (or the coordinator)', 'Your recruiter or HR contact'],
                  ['How many', 'One per round', 'Two at most'],
                ].map(([label, a, b]) => (
                  <tr key={label}>
                    <td className="px-5 py-3 font-semibold text-slate-900">{label}</td>
                    <td className="px-5 py-3 text-slate-700">{a}</td>
                    <td className="px-5 py-3 text-slate-700">{b}</td>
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
              <li>Spell the interviewer&apos;s name and the company name correctly.</li>
              <li>Mention one specific topic from the conversation.</li>
              <li>Keep it short enough to read on a phone in 30 seconds.</li>
              <li>Reply in the same email thread the recruiter used.</li>
              <li>Keep applying elsewhere while you wait.</li>
            </ul>
          </div>
          <div className="rounded-2xl bg-rose-50 p-6">
            <h2 className="font-display text-xl font-bold text-rose-800">Don&apos;t</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700">
              <li>Send the same generic text to every interviewer.</li>
              <li>Ask &quot;Did I get the job?&quot; — ask about the timeline instead.</li>
              <li>Follow up more than twice, or call repeatedly.</li>
              <li>Renegotiate salary or attach unrequested documents.</li>
              <li>Claim a competing offer you do not actually have.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-slate-50 px-5 py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center font-display text-3xl font-bold">Thank you &amp; follow-up emails — FAQ</h2>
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
          <h2 className="font-display text-lg font-bold text-slate-900">More for your job search</h2>
          <div className="mt-5 flex flex-wrap gap-3">
            {[
              { href: '/interview-questions', label: 'Interview questions by role' },
              { href: '/tools/ai-interview-questions', label: 'AI interview question predictor' },
              { href: '/blog/job-interview-tips-india-2026', label: 'Job interview tips India 2026' },
              { href: '/blog/salary-negotiation-tips-india-2026', label: 'Salary negotiation tips' },
              { href: '/job-application-tracker', label: 'Job application tracker' },
              { href: '/cover-letter-examples', label: 'Cover letter examples' },
              { href: '/cover-letter-generator', label: 'Cover letter generator' },
              { href: '/tailor-resume-to-job-description', label: 'Tailor your resume to a job description' },
              { href: '/resume-checker', label: 'Free resume checker' },
              { href: '/resignation-letter', label: 'Resignation letter format' },
              { href: '/ai-resume-builder', label: 'AI resume builder' },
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
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Waiting to hear back? Line up the next interview</h2>
          <p className="mt-5 text-lg leading-8 text-slate-300">
            Paste the next job description — CV Prime tailors your resume to it, scores it for ATS and drafts the cover
            letter, so you keep applying while you wait.
          </p>
          <Link
            href="/signup?next=/ai-cv"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-10 py-4 text-base font-bold text-brand-foreground transition hover:bg-brand-strong"
          >
            Tailor my resume — free
            <ArrowRight className="h-4 w-4" />
          </Link>
          <p className="mt-4 text-sm text-slate-400">Free · No credit card · 3 PDF exports included</p>
        </div>
      </section>

      <StickyCTA label="Tailor my resume" message="Keep applying while you wait — tailor your resume to the next job with AI" />
    </main>
  );
}
