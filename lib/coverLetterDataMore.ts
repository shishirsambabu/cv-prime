import type { CoverLetterData } from '@/lib/coverLetterData';

/**
 * Cover letter guidance for the 15 roles in `roleData` that previously had no
 * `/cover-letter-examples/[role]` page. Merged into `coverLetterMap` so the
 * route, sitemap and hub pick these up automatically.
 *
 * Sample paragraphs use [Company]/[Target Company] placeholders and illustrative
 * numbers — they are writing templates, not claims about real people.
 */
export const coverLetterDataMore: Record<string, CoverLetterData> = {
  'sales-executive': {
    dos: [
      'Open with your quota attainment or revenue number — sales hiring managers look for it first',
      'Name the sales motion you know: field sales, inside sales, channel, B2B SaaS, or retail',
      'Mention the territory or customer segment you covered (e.g. "SME accounts across Pune and Nashik")',
      'Show pipeline discipline: CRM you used (Salesforce, Zoho, LeadSquared) and how you managed follow-ups',
      'Close with a confident ask for a conversation — the letter itself is a sales pitch',
    ],
    donts: [
      "Don't say you are \"target-driven\" without a number that proves it",
      "Avoid listing every product you've sold — focus on the deals closest to this company's offering",
      "Don't exaggerate attainment figures — references and offer-stage checks often verify them",
      "Don't write more than one page; a rambling letter signals a rambling pitch",
      "Never criticise your current employer's product or pricing",
    ],
    keyPoints: [
      'Quota attainment as a percentage across at least two quarters',
      'Average deal size and sales cycle length for your segment',
      'Number of new accounts opened or the size of the book you managed',
      'One specific deal or turnaround story that shows how you sell',
    ],
    sampleOpening:
      'I closed FY25 at 128% of quota by opening 42 new SME accounts across western Maharashtra for [Company] — and the consultative, territory-building sales motion behind that number is exactly what [Target Company] is hiring for.',
    sampleBody:
      'At [Company], I own a ₹1.8 Cr annual target across manufacturing and distribution SMEs. I built my pipeline largely through referrals and industrial-cluster events rather than cold lists, which shortened my average sales cycle from 62 to 41 days. I log every interaction in Salesforce and run a weekly pipeline review with my manager, which helped me forecast within 8% of actuals for four straight quarters. My largest win last year was a multi-plant contract that started as a single-site pilot I proposed after the prospect rejected our standard package.',
    sampleClosing:
      "I would welcome the chance to discuss how I can build [Target Company]'s presence in [territory/segment]. I am happy to walk you through my pipeline approach and FY25 numbers in detail.",
    faqs: [
      {
        q: 'What should a sales executive cover letter focus on?',
        a: 'Numbers first: quota attainment, deal size, new accounts and sales cycle. After that, show how you sell — your territory, customer segment and the CRM discipline behind your results. A sales cover letter is itself a pitch, so it should be short, specific and end with a clear ask.',
      },
      {
        q: 'How do freshers write a sales executive cover letter with no sales numbers?',
        a: 'Use proxies that show persuasion and persistence: fundraising for a college fest, sponsorship deals you closed, internship lead targets, or a part-time retail role. Quantify what you can ("raised ₹1.2L in sponsorships from 9 local businesses") and show you understand the product you would be selling.',
      },
    ],
  },
  'ios-developer': {
    dos: [
      'Link an App Store listing or GitHub repo in the first paragraph',
      'Name your stack precisely: Swift, SwiftUI or UIKit, Combine or async/await, Core Data or SwiftData',
      'Quantify app outcomes: crash-free rate, App Store rating, launch time, or MAU',
      'Reference the target company\'s app — a feature you like or a flow you would improve',
      'Mention release experience: TestFlight, App Store review, and CI tools like Fastlane or Xcode Cloud',
    ],
    donts: [
      "Don't list Android or web frameworks unless the role is cross-platform",
      "Avoid saying \"I love Apple products\" — show engineering work instead",
      "Don't claim SwiftUI expertise if your production work has been UIKit — be precise",
      "Don't skip performance and stability — they are the core of senior iOS interviews",
      "Never paste the same letter for every app company — reference their product",
    ],
    keyPoints: [
      'A shipped app or feature with a link and a measurable outcome',
      'Architecture you have used: MVVM, TCA, VIPER, or modular SPM packages',
      'Stability and performance work: crash-free sessions, memory, launch time',
      'Release pipeline ownership: CI/CD, feature flags, phased rollouts',
    ],
    sampleOpening:
      "I raised [Company]'s iOS crash-free session rate from 97.1% to 99.6% in six months by rebuilding our networking layer with async/await — and I would like to bring the same focus on stability to [Target Company]'s iOS app.",
    sampleBody:
      'At [Company], I am one of three iOS engineers on a fintech app with around 400K monthly active users. I led the migration of our onboarding flow from UIKit to SwiftUI, cutting the flow\'s code by roughly 40% and making it testable with snapshot tests. I also set up Fastlane with GitHub Actions so every merged PR produces a TestFlight build, which took our release cadence from monthly to fortnightly. Outside work, I maintain a small open-source SwiftUI charting package on GitHub.',
    sampleClosing:
      "I have used [Target Company]'s app for over a year and have a few ideas on its checkout flow that I would enjoy discussing. I would welcome a conversation about your iOS roadmap.",
    faqs: [
      {
        q: 'Should an iOS developer link their App Store apps in a cover letter?',
        a: 'Yes — a live App Store link is the fastest way for a hiring manager to verify your work. Add your GitHub as well, especially if the app is closed-source. If an app you worked on is a team product, state clearly which parts you built.',
      },
      {
        q: 'Is SwiftUI or UIKit more important to mention for iOS jobs in India?',
        a: 'Mention whichever the job description emphasises, and be honest about depth. Many Indian product companies still run large UIKit codebases while building new screens in SwiftUI, so experience with both — and with migrating between them — is a strong signal.',
      },
    ],
  },
  'full-stack-developer': {
    dos: [
      'Show end-to-end ownership: one feature you built from database schema to UI',
      'Name both halves of your stack: e.g. React/Next.js on the front, Node.js/Django/Spring on the back',
      'Include a production metric: page load, API latency, conversion, or users served',
      'Mention deployment and infra basics: Docker, CI/CD, AWS/GCP, or Vercel',
      'Match the JD\'s stack order — if they lead with backend, lead with backend',
    ],
    donts: [
      "Don't claim equal mastery of 15 technologies — pick the 4–6 you use daily",
      "Avoid describing yourself as \"jack of all trades\" — say what you own end to end",
      "Don't leave out testing; full-stack roles need people who can ship safely",
      "Don't send a letter without a GitHub or portfolio link",
      "Never repeat your CV's skills table in paragraph form",
    ],
    keyPoints: [
      'A feature you shipped across frontend, backend and database',
      'A performance or business metric that the feature improved',
      'Your deployment pipeline and how you monitor production',
      'Evidence you can work with designers and product managers directly',
    ],
    sampleOpening:
      "I designed, built and shipped [Company]'s self-serve billing module end to end — PostgreSQL schema, Node.js APIs and a Next.js dashboard — and it now processes most of our renewals without a support ticket. That kind of full ownership is what draws me to [Target Company].",
    sampleBody:
      'At [Company], I work across a TypeScript stack: Next.js and Tailwind on the front end, Node.js with Prisma and PostgreSQL behind it, deployed on AWS via Docker and GitHub Actions. For the billing module, I worked directly with our designer on the flows, wrote the Razorpay webhook handling with idempotency keys, and added Playwright tests for the payment paths. After launch, billing-related support tickets fell by about 60%. I also cut our dashboard\'s largest page load from 4.2s to 1.6s by moving data fetching to the server and adding caching.',
    sampleClosing:
      "[Target Company]'s small, product-focused engineering team is the environment where I do my best work. I would welcome a conversation about the features on your roadmap.",
    faqs: [
      {
        q: 'How should a full stack developer structure a cover letter?',
        a: 'Paragraph one: one end-to-end feature and its outcome. Paragraph two: your stack on each layer, deployment, and testing. Paragraph three: why this company and a clear ask. Keep it under 300 words and link GitHub or a live project.',
      },
      {
        q: 'Should I call myself MERN stack or full stack in a cover letter?',
        a: 'Use the language of the job description. If the JD says "MERN", say MERN and name each piece you have used in production. If it says "full stack", describe your frontend and backend stacks separately so the recruiter can match keywords on both sides.',
      },
    ],
  },
  'machine-learning-engineer': {
    dos: [
      'Lead with a model in production and the business metric it moved',
      'Name the full pipeline: data, training, evaluation, serving and monitoring',
      'Mention your tools specifically: PyTorch/TensorFlow, MLflow, Airflow, SageMaker/Vertex AI, Kubernetes',
      'Show evaluation rigour: offline metrics, A/B tests, and drift monitoring',
      'Link a GitHub repo, paper, or Kaggle profile if you have one',
    ],
    donts: [
      "Don't describe only notebook experiments — ML engineering is about production systems",
      "Avoid vague claims like \"expert in deep learning\" without a shipped model",
      "Don't confuse the role with data analyst or data scientist work — emphasise engineering",
      "Don't overstate model accuracy without saying what it was measured on",
      "Never list every algorithm you studied in college",
    ],
    keyPoints: [
      'A production model, its scale (requests/day or users), and its business impact',
      'How you evaluated it offline and validated it online',
      'Latency, cost, or reliability improvements you made to serving',
      'Monitoring and retraining approach for drift',
    ],
    sampleOpening:
      "The ranking model I shipped at [Company] lifted search click-through by 9% in an A/B test across 3M weekly sessions — and getting models like that from notebook to reliable production is the work I want to do at [Target Company].",
    sampleBody:
      'At [Company], I own our search ranking pipeline end to end. I built feature pipelines in Airflow and Spark, trained a LightGBM learning-to-rank model tracked in MLflow, and served it behind a FastAPI service on Kubernetes with p99 latency under 40ms. I set up weekly drift reports on our top features, which caught a catalogue-schema change that would have silently degraded ranking. Before production rollout, every model change goes through offline NDCG evaluation and a two-week A/B test that I design with our product analyst.',
    sampleClosing:
      "I am excited by the ML problems in [Target Company]'s [recommendations/fraud/search] product and would welcome a discussion about your ML platform and where I could contribute first.",
    faqs: [
      {
        q: 'What is the difference between an ML engineer and a data scientist cover letter?',
        a: 'A data scientist letter emphasises analysis, experimentation and insight. An ML engineer letter should emphasise production: pipelines, serving latency, monitoring, retraining and reliability. Show that your models run in real systems, not just in notebooks.',
      },
      {
        q: 'Should I mention Kaggle competitions in an ML engineer cover letter?',
        a: 'Mention a strong Kaggle result briefly as evidence of modelling skill, but pair it with production experience. Hiring managers for ML engineering roles care most about whether you can deploy, monitor and maintain models — say so with a concrete example.',
      },
    ],
  },
  'chartered-accountant': {
    dos: [
      'State your qualification clearly — CA with membership year, and attempt record if strong',
      'Name your articleship firm and the audit, tax, or advisory exposure you gained',
      'Quantify your work: audit size, entities handled, tax savings, or closing timelines',
      'Mention standards and tools: Ind AS, GST, Income Tax, Companies Act, SAP FICO, Tally, or Excel modelling',
      'Show which track you want — audit, taxation, FP&A, or controllership — and why this firm',
    ],
    donts: [
      "Don't list every subject from the CA syllabus — focus on what you practised",
      "Avoid generic statements like \"strong accounting knowledge\"",
      "Don't hide a long articleship gap — explain it briefly if relevant",
      "Never share confidential client names from articleship unless they are public engagements",
      "Don't send the same letter to a Big 4 firm and a corporate finance team",
    ],
    keyPoints: [
      'CA qualification year and any rank or first-attempt clearance',
      'Articleship exposure: statutory audit, internal audit, tax, or transfer pricing',
      'A quantified outcome: faster month-end close, tax saving, audit findings resolved',
      'Systems knowledge: SAP, Oracle, Tally, and advanced Excel',
    ],
    sampleOpening:
      "As a CA who cleared all groups in the first attempt in 2024 and spent my articleship on statutory audits of manufacturing companies, I am applying for the Assistant Manager – Financial Reporting role at [Target Company].",
    sampleBody:
      'During articleship at [Firm], I worked on statutory and tax audits for 14 entities with turnover between ₹50 Cr and ₹900 Cr, including Ind AS transition work for two clients. Since qualifying, I have worked in [Company]\'s controllership team, where I reconcile intercompany balances across five entities in SAP FICO and prepare quarterly Ind AS financials. By standardising reconciliation templates and automating ledger pulls with Excel Power Query, I helped bring our month-end close from 9 working days to 6.',
    sampleClosing:
      "I would value the chance to bring my audit grounding and reporting experience to [Target Company]'s finance team, and would welcome a conversation at your convenience.",
    faqs: [
      {
        q: 'Should a newly qualified CA mention their attempts in a cover letter?',
        a: 'Mention it if it is a strength — a first-attempt clearance or an All India Rank is worth stating. If you took multiple attempts, you do not need to raise it in the cover letter; focus on your articleship exposure and post-qualification work instead.',
      },
      {
        q: 'What should a CA highlight when applying to industry instead of a Big 4 firm?',
        a: 'Industry finance teams care about closing speed, reporting accuracy, ERP skills and business partnering. Translate audit experience into those terms: the entities you understood deeply, controls you tested, and any process you improved. Name the ERP you know, especially SAP or Oracle.',
      },
    ],
  },
  'sap-consultant': {
    dos: [
      'Name your module(s) and version clearly: SAP FICO, MM, SD, PP, HCM, or S/4HANA',
      'State the number and type of implementations: end-to-end, rollout, support, or migration',
      'Mention industries you have configured for — manufacturing, pharma, retail, FMCG',
      'Quantify project scope: company codes, plants, users, or go-live timelines',
      'Include certification only if it is current and relevant to the module',
    ],
    donts: [
      "Don't list every T-code you know — describe business processes you configured",
      "Avoid inflating support tickets into \"implementation experience\"",
      "Don't omit S/4HANA exposure if you have it — it is the most searched skill in SAP hiring",
      "Don't forget soft skills: workshops with business users and cutover coordination",
      "Never paste client-confidential details from a consulting engagement",
    ],
    keyPoints: [
      'Module, number of full-cycle implementations, and S/4HANA experience',
      'Business processes configured (e.g. procure-to-pay, order-to-cash, record-to-report)',
      'A go-live you were part of and what made it succeed',
      'Integration knowledge across modules and with non-SAP systems',
    ],
    sampleOpening:
      "I am an SAP FICO consultant with two end-to-end S/4HANA implementations and one ECC-to-S/4 migration behind me, and I am applying for the Senior FICO Consultant role at [Target Company].",
    sampleBody:
      'At [Company], I configured record-to-report and procure-to-pay processes for a pharmaceutical client with 6 company codes and 11 plants, including GST tax procedures, asset accounting, and integration with MM for automatic account determination. I ran fit-gap workshops with finance users, wrote functional specs for 18 custom reports, and coordinated data migration and cutover. Post go-live, I led hypercare for six weeks and reduced open finance tickets from 140 to under 20.',
    sampleClosing:
      "I would welcome the opportunity to discuss how my S/4HANA implementation experience could support [Target Company]'s upcoming rollout.",
    faqs: [
      {
        q: 'How should an SAP consultant describe implementation experience in a cover letter?',
        a: 'Be specific about the cycle: number of full-cycle implementations, rollouts, migrations and support projects, and your role in each phase (blueprint, realisation, testing, cutover, hypercare). Recruiters screen SAP profiles on exactly these terms, so precise wording helps you pass both ATS and human review.',
      },
      {
        q: 'Do SAP certifications matter in a cover letter?',
        a: 'A current module certification helps, especially for S/4HANA, but hands-on implementation experience matters more. Mention the certification in one line and spend the rest of the letter on projects you delivered.',
      },
    ],
  },
  'react-developer': {
    dos: [
      'Name your React stack: Next.js, TypeScript, state management (Redux Toolkit, Zustand, React Query), and styling',
      'Quantify UI outcomes: Core Web Vitals, bundle size, conversion, or accessibility scores',
      'Link a live project or GitHub repo you are proud of',
      'Show product sense: a UX improvement you proposed and shipped',
      'Mention testing: React Testing Library, Jest, Playwright, or Cypress',
    ],
    donts: [
      "Don't list jQuery, Angular and Vue unless the role asks for them",
      "Avoid saying you \"know React hooks\" — every candidate says that",
      "Don't ignore performance and accessibility; senior React interviews focus on both",
      "Don't send a portfolio link that is broken or not mobile-friendly",
      "Never describe a tutorial project as production work",
    ],
    keyPoints: [
      'A user-facing feature you built and the metric it improved',
      'Performance work: LCP, INP, bundle splitting, or server components',
      'Design-system or component-library contributions',
      'Testing and accessibility practices',
    ],
    sampleOpening:
      "I rebuilt [Company]'s product listing page in Next.js with server components and cut its Largest Contentful Paint from 3.8s to 1.9s on mid-range Android phones — work that I would love to continue on [Target Company]'s customer-facing web app.",
    sampleBody:
      'At [Company], I am a frontend engineer on our e-commerce web team using React, TypeScript, Next.js and React Query. I built and documented 30+ components in our shared design system in Storybook, which other squads now use for new pages. I care about accessibility: I added keyboard navigation and ARIA labelling to our checkout and fixed the issues flagged by axe audits. Every feature I ship has React Testing Library tests, and I wrote our Playwright smoke suite for the purchase flow.',
    sampleClosing:
      "I would welcome a chance to discuss [Target Company]'s frontend architecture and how I can help make it faster for users on every device.",
    faqs: [
      {
        q: 'What should a React developer emphasise in a cover letter for Indian companies?',
        a: 'Performance on real Indian devices and networks, TypeScript, and a live link. Many Indian users browse on mid-range Android phones, so Core Web Vitals improvements are especially persuasive. Pair that with a GitHub or portfolio link the recruiter can open immediately.',
      },
      {
        q: 'Should a React developer mention Next.js in a cover letter?',
        a: 'Yes, if you have used it — Next.js is now listed in a large share of React job descriptions. Be specific about which features you used, such as the App Router, server components, or static generation, rather than just naming the framework.',
      },
    ],
  },
  'investment-banker': {
    dos: [
      'Open with deal experience: transaction type, sector, and your role in it',
      'Name the technical skills that matter: financial modelling, DCF, LBO, comps, pitch books',
      'Show sector conviction — why this bank\'s coverage group specifically',
      'Mention credentials precisely: CA, CFA level cleared, or MBA from a named institute',
      'Keep it tight and error-free — banks treat typos as a signal of poor attention to detail',
    ],
    donts: [
      "Don't disclose non-public deal details — describe deals generically if they are unannounced",
      "Avoid clichés like \"I thrive under pressure\" — show long-hours delivery with an example",
      "Don't overstate your role on a deal; you will be questioned on every model you mention",
      "Don't send a two-page letter — one page is the hard limit",
      "Never misspell the bank's name or the recipient's name",
    ],
    keyPoints: [
      'Deals worked on: M&A, ECM (IPO/QIP), DCM, or private equity, with sizes if public',
      'Modelling depth: three-statement, DCF, LBO, merger models',
      'Sector knowledge relevant to the coverage group',
      'Evidence of delivering under tight timelines',
    ],
    sampleOpening:
      "Having worked on the financial model and DRHP diligence for a ₹1,200 Cr IPO at [Company], I am applying for the Analyst role in [Target Bank]'s ECM team, whose recent consumer-sector listings I have followed closely.",
    sampleBody:
      'As an analyst at [Company], I built and maintained the three-statement and DCF models for two IPO mandates and one sell-side M&A process in consumer and healthcare. I prepared comparable-company and precedent-transaction analyses for six pitch books and coordinated diligence trackers across legal counsel, auditors and the client\'s finance team. I cleared CFA Level II in 2025 and am a commerce graduate from [College], where I led the investment club\'s equity research team.',
    sampleClosing:
      "I would welcome the opportunity to discuss how my transaction experience could support [Target Bank]'s ECM pipeline, and I am happy to complete a modelling test at your convenience.",
    faqs: [
      {
        q: 'How do I describe confidential deals in an investment banking cover letter?',
        a: 'Describe them by type, sector and size range rather than name — for example, "a sell-side M&A process for a mid-sized healthcare company". Only name transactions that have been publicly announced, and even then, describe your role accurately.',
      },
      {
        q: 'Is a cover letter necessary for investment banking roles in India?',
        a: 'For lateral hires and off-campus applications, yes — banks use it to judge written communication and genuine interest in the group. For campus placements, the CV usually carries more weight, but a short, specific note still helps when you are contacting bankers directly.',
      },
    ],
  },
  'scrum-master': {
    dos: [
      'Show team outcomes you facilitated: predictability, cycle time, release frequency, or escaped defects',
      'Name your certification (PSM I/II, CSM, SAFe SSM) and the frameworks you have run',
      'Describe how many teams you supported and their size',
      'Give one example of removing a real impediment',
      'Mention tools only briefly: Jira, Azure DevOps, Confluence, Miro',
    ],
    donts: [
      "Don't describe the role as \"running daily stand-ups\" — that undersells it",
      "Avoid claiming velocity growth as a success metric on its own; it can be gamed",
      "Don't list ceremonies without saying what improved because of them",
      "Don't skip stakeholder management — it is half of the job in Indian service companies",
      "Never paste the Scrum Guide definitions into your letter",
    ],
    keyPoints: [
      'Number of teams and team size you served',
      'A delivery metric that improved (cycle time, sprint goal hit-rate, defect leakage)',
      'An impediment you removed or a conflict you resolved',
      'Coaching work with product owners and leadership',
    ],
    sampleOpening:
      "Over the last 18 months, the two teams I support at [Company] went from meeting their sprint goal in about half of sprints to meeting it in 11 of the last 12 — and helping teams become that predictable is what I want to do at [Target Company].",
    sampleBody:
      'I am a PSM II-certified Scrum Master supporting two cross-functional teams of eight on a banking platform. When I joined, sprint planning regularly overran because stories arrived unrefined, so I worked with the product owner to introduce a weekly refinement session and a lightweight definition of ready. I also visualised our cycle time in Jira, which exposed that code review was our biggest wait state; the teams agreed a review SLA that cut median cycle time from 9 to 5 days. I run retrospectives with a rotating format so they keep producing real actions.',
    sampleClosing:
      "I would welcome a conversation about the teams I would support at [Target Company] and how I can help them deliver more predictably.",
    faqs: [
      {
        q: 'What metrics should a Scrum Master put in a cover letter?',
        a: 'Use outcome metrics the team owns: sprint goal hit-rate, cycle time, release frequency, escaped defects or team health survey results. Avoid presenting velocity increases as proof of success, since experienced hiring managers know velocity is relative to each team.',
      },
      {
        q: 'Is a Scrum certification required to get a Scrum Master job in India?',
        a: 'Most Indian job descriptions list PSM, CSM or SAFe certification as required or preferred, so mention yours clearly. Experience matters more than the badge, though — describe the teams you supported and the improvements you facilitated.',
      },
    ],
  },
  'business-development-manager': {
    dos: [
      'Lead with revenue or partnership outcomes you generated',
      'Specify the market: enterprise, mid-market, channel partners, or international',
      'Show your full cycle: prospecting, pitching, negotiating, and closing',
      'Mention the industries and decision-makers you sell to (CXOs, procurement heads)',
      'Connect your network or vertical knowledge to the target company\'s market',
    ],
    donts: [
      "Don't mix up business development and account management — be clear what you own",
      "Avoid vague claims like \"strong networking skills\" without a deal attached",
      "Don't overstate partnership value if the revenue was not realised",
      "Don't write a generic letter — reference the company's product and segment",
      "Never promise to bring clients from your current employer",
    ],
    keyPoints: [
      'New revenue or pipeline generated, with time frame',
      'Strategic partnerships or channel deals closed',
      'Segment and geography covered',
      'Negotiation example showing how you protected margin',
    ],
    sampleOpening:
      "In the last two years I built [Company]'s mid-market enterprise segment from zero to ₹6.5 Cr in annual contract value, and I am applying for the Business Development Manager role at [Target Company] to do the same for your [product/region].",
    sampleBody:
      'At [Company], a B2B logistics software provider, I own new business across manufacturing and retail accounts in North India. I build pipeline through industry associations, LinkedIn outreach to supply-chain heads, and two channel partnerships I negotiated with regional ERP implementers, which now source about a third of my opportunities. I lead discovery and commercial negotiation, and I work with our solutions team on proposals. My largest contract, a ₹1.1 Cr three-year deal, came after I restructured pricing into a pilot-plus-rollout model that reduced the client\'s upfront risk without discounting the annual rate.',
    sampleClosing:
      "I would welcome a conversation about [Target Company]'s growth targets for the coming year and how I can help reach them.",
    faqs: [
      {
        q: 'What is the difference between a BDM and a sales executive cover letter?',
        a: 'A sales executive letter focuses on quota attainment and deal volume. A business development manager letter should show strategic growth: opening new segments or regions, building partnerships, and negotiating larger, longer deals. Emphasise the market you built, not just the targets you hit.',
      },
      {
        q: 'Should a BDM mention their professional network in a cover letter?',
        a: 'Mention the industries and roles you sell to and any relevant associations, but avoid implying you will move clients from your current employer — it raises non-solicitation and trust concerns. Describe your network as evidence of market knowledge, not as a client list.',
      },
    ],
  },
  'network-engineer': {
    dos: [
      'Name your platforms and protocols: Cisco, Juniper, Fortinet, Palo Alto; BGP, OSPF, MPLS, SD-WAN',
      'State certifications precisely: CCNA, CCNP, JNCIA, or vendor security certs',
      'Quantify the environment: sites, devices, users, or bandwidth',
      'Show uptime and incident outcomes: availability, MTTR, outages prevented',
      'Mention automation if you have it: Python, Ansible, or network monitoring tools',
    ],
    donts: [
      "Don't list every protocol from your CCNA syllabus — list what you run in production",
      "Avoid describing only ticket handling if you also did design or migration work",
      "Don't omit security responsibilities like firewall rules and VPNs",
      "Don't claim CCIE-level skills without the projects to back them up",
      "Never include internal IP schemes or customer network details",
    ],
    keyPoints: [
      'Size and type of network you managed (campus, data centre, WAN, cloud)',
      'A migration or design project and its result',
      'Uptime, MTTR, or incident reduction metrics',
      'Automation or monitoring improvements',
    ],
    sampleOpening:
      "I led [Company]'s migration of 60 branch offices from MPLS to Fortinet SD-WAN with zero unplanned downtime during business hours, and I am applying for the Senior Network Engineer role at [Target Company].",
    sampleBody:
      'As a CCNP-certified network engineer at [Company], I manage a network of about 900 devices across two data centres and 60 branches. Beyond the SD-WAN migration, which reduced WAN costs by roughly 30%, I wrote Ansible playbooks to standardise switch configurations and back them up nightly, which cut configuration-drift incidents sharply. I also rebuilt our monitoring in Zabbix with clearer alert thresholds, bringing mean time to resolve P1 network incidents from about 90 minutes to under 40.',
    sampleClosing:
      "I would welcome the opportunity to discuss [Target Company]'s network roadmap and how my migration and automation experience can support it.",
    faqs: [
      {
        q: 'Which certifications should a network engineer mention in a cover letter?',
        a: 'Mention your highest current certification (CCNA, CCNP, JNCIA/JNCIS, or a firewall vendor certification) in the first or second paragraph. If the job description names a vendor, prioritise that vendor\'s certification and production experience.',
      },
      {
        q: 'Should network engineers mention automation skills?',
        a: 'Yes. Python and Ansible-based network automation are increasingly listed in Indian network engineering job descriptions. Even a small example, such as automated config backups, shows you can manage networks at scale.',
      },
    ],
  },
  'logistics-manager': {
    dos: [
      'Lead with an operational metric: on-time delivery, cost per shipment, inventory accuracy, or turnaround time',
      'Describe the network you ran: warehouses, fleet size, 3PL partners, lanes, or SKUs',
      'Mention systems: WMS, TMS, SAP MM/WM, or route-optimisation tools',
      'Show vendor management and negotiation outcomes',
      'Reference the company\'s supply chain model (D2C, quick commerce, B2B distribution)',
    ],
    donts: [
      "Don't describe duties only — show the improvement you made",
      "Avoid jargon without numbers, like \"optimised logistics operations\"",
      "Don't skip safety and compliance, especially for warehouse or transport roles",
      "Don't ignore peak-season experience if the target company is in e-commerce",
      "Never share confidential freight rates from your current employer",
    ],
    keyPoints: [
      'Network scale: warehouses, vehicles, daily orders or tonnage',
      'Cost or service-level improvements with numbers',
      'Vendor and 3PL management experience',
      'Systems and process improvements you led',
    ],
    sampleOpening:
      "I improved on-time delivery for [Company]'s western region from 86% to 96% while reducing cost per shipment by 11%, and I am applying for the Logistics Manager role at [Target Company] to bring that same operational discipline to your network.",
    sampleBody:
      'At [Company], a consumer-goods distributor, I manage logistics for three warehouses and a fleet of about 70 contracted vehicles serving 2,500 retail outlets. I renegotiated contracts with our 3PL partners to include delivery-SLA penalties and incentives, introduced route planning in our TMS, and set up a daily dashboard of failed deliveries by reason. During the last festive peak, we handled 1.8x normal volume without adding a warehouse by running a second shift and pre-positioning fast-moving SKUs closer to demand.',
    sampleClosing:
      "I would welcome a conversation about [Target Company]'s supply chain priorities for the coming year and how I can contribute.",
    faqs: [
      {
        q: 'What KPIs should a logistics manager include in a cover letter?',
        a: 'Pick two or three of: on-time in-full (OTIF) delivery, cost per shipment or per kg, inventory accuracy, warehouse throughput, order turnaround time, and freight cost as a share of sales. Show the before and after, and the action that caused the change.',
      },
      {
        q: 'How should logistics managers tailor a cover letter for e-commerce companies?',
        a: 'Emphasise speed and peaks: last-mile performance, same-day or next-day delivery, returns handling, and how you managed festive-season volume. Mention any experience with quick-commerce dark stores or high-SKU fulfilment centres.',
      },
    ],
  },
  'interior-designer': {
    dos: [
      'Link your portfolio (Behance, personal site, or PDF) in the first paragraph',
      'Describe project types and scale: residential, commercial, hospitality; sq ft and budgets',
      'Name your software: AutoCAD, SketchUp, 3ds Max, V-Ray, Revit, or Enscape',
      'Show execution skills: site supervision, vendor coordination, BOQs, and handover',
      'Connect your style to the studio\'s published work',
    ],
    donts: [
      "Don't rely on adjectives like \"creative\" or \"aesthetic\" — let the portfolio show it",
      "Avoid presenting team projects as solo work; state your role on each",
      "Don't send an unoptimised 80MB portfolio attachment — share a link",
      "Don't ignore budget and timeline management; clients care about both",
      "Never use client photos without permission",
    ],
    keyPoints: [
      'Portfolio link and two or three standout projects',
      'Project size, budget range, and your role',
      'Software and rendering skills',
      'Site execution and vendor management experience',
    ],
    sampleOpening:
      "My portfolio includes a 4,000 sq ft co-working space in Bengaluru that I designed and supervised through to handover within budget — the kind of functional, warm commercial work I admire in [Target Studio]'s recent projects.",
    sampleBody:
      'At [Company], I have designed and executed 20+ residential and commercial projects ranging from 2BHK apartments to small offices, with budgets from ₹8L to ₹75L. I produce working drawings in AutoCAD, models in SketchUp, and client renders in V-Ray, and I prepare BOQs and coordinate carpenters, electricians and material vendors on site. On the co-working project, I re-planned the layout to fit 20% more desks without losing the breakout area, and kept the project within 3% of the approved budget.',
    sampleClosing:
      "I would love the chance to walk you through my portfolio and discuss how I can contribute to [Target Studio]'s upcoming projects.",
    faqs: [
      {
        q: 'What should an interior designer include in a cover letter?',
        a: 'A portfolio link, two or three projects with size, budget and your role, the software you use, and evidence of execution — site supervision, BOQs and vendor coordination. Mention why the studio\'s work appeals to you, referencing a specific project.',
      },
      {
        q: 'Should interior design freshers write a cover letter?',
        a: 'Yes. Freshers can lead with their thesis or best academic project, internship site experience, and software skills. A clean, curated portfolio of five or six strong projects matters more than a long list.',
      },
    ],
  },
  pharmacist: {
    dos: [
      'State your qualification and registration: B.Pharm/M.Pharm/Pharm.D and State Pharmacy Council registration',
      'Specify your setting: hospital, retail chain, clinical research, or pharma manufacturing/QA',
      'Mention regulatory knowledge: Drugs and Cosmetics Act, Schedule H/H1/X handling, GMP, or GDP',
      'Show patient-safety or compliance outcomes: dispensing accuracy, audits passed, or inventory control',
      'Mention systems: pharmacy management software, HIS, or inventory tools',
    ],
    donts: [
      "Don't leave out your registration number status — employers verify it",
      "Avoid generic phrases like \"dedicated to patient care\" without an example",
      "Don't mix up clinical and manufacturing experience — tailor to the role",
      "Don't skip inventory and expiry management — it is a core part of the job",
      "Never share patient information, even anonymised anecdotes with identifying detail",
    ],
    keyPoints: [
      'Qualification and State Pharmacy Council registration',
      'Practice setting and daily volume (prescriptions, beds, or batches)',
      'Compliance, audit, or patient-safety contribution',
      'Inventory, expiry, or cold-chain management',
    ],
    sampleOpening:
      "I am a registered pharmacist (B.Pharm, [State] Pharmacy Council) with three years in a 300-bed multi-speciality hospital pharmacy, and I am applying for the Clinical Pharmacist role at [Target Hospital].",
    sampleBody:
      'At [Hospital], I dispense for inpatient wards and the emergency department, handling around 400 prescriptions per shift alongside two colleagues. I maintain Schedule H1 and narcotic registers, and I introduced a double-check step for high-alert medications that our medication-safety committee later adopted hospital-wide. I also manage expiry tracking in our HIS; by moving near-expiry stock between wards, we reduced expired-stock write-offs noticeably over the year. I counsel discharged patients on dosage and interactions, particularly for anticoagulants and insulin.',
    sampleClosing:
      "I would welcome the opportunity to contribute to [Target Hospital]'s clinical pharmacy team and discuss how my experience fits your needs.",
    faqs: [
      {
        q: 'Should a pharmacist mention their registration in a cover letter?',
        a: 'Yes — state your degree and State Pharmacy Council registration early. In India, practising as a pharmacist requires registration, and hospitals and retail chains check it before shortlisting.',
      },
      {
        q: 'How should a pharmacist tailor a cover letter for pharma QA or regulatory roles?',
        a: 'Shift the emphasis from patient care to compliance: GMP, documentation, deviations and CAPA, audits, and any regulatory submissions you supported. Mention specific guidelines you have worked with and the type of facility.',
      },
    ],
  },
  'embedded-systems-engineer': {
    dos: [
      'Name your microcontrollers and toolchains: ARM Cortex-M, STM32, ESP32, NXP; Keil, IAR, or GCC',
      'Specify languages and OS: Embedded C/C++, FreeRTOS, Zephyr, or embedded Linux',
      'Mention protocols you have implemented: UART, SPI, I2C, CAN, Modbus, BLE',
      'Quantify constraints you met: power, memory footprint, boot time, or real-time deadlines',
      'Show hardware bring-up and debugging skills: oscilloscope, logic analyser, JTAG',
    ],
    donts: [
      "Don't list Arduino projects as professional experience without saying so",
      "Avoid skipping testing and validation — reliability is critical in embedded roles",
      "Don't claim AUTOSAR or safety-standard expertise unless you have worked with it",
      "Don't write a generic software letter — mention the hardware",
      "Never share proprietary schematics or firmware from your employer",
    ],
    keyPoints: [
      'A product or board you brought up and shipped',
      'MCU, RTOS, and protocols you worked with',
      'Measured improvements in power, memory, or timing',
      'Testing, debugging, and standards experience (ISO 26262, IEC 62304, AUTOSAR if relevant)',
    ],
    sampleOpening:
      "I wrote the firmware for [Company]'s battery-powered smart meter on an STM32L4 and extended its field battery life from 5 to 8 years through low-power redesign — and I am applying for the Embedded Firmware Engineer role at [Target Company].",
    sampleBody:
      'At [Company], I develop firmware in Embedded C on FreeRTOS for metering and IoT products. I brought up two new board revisions, writing drivers for SPI flash, an I2C sensor hub and a BLE module, and debugged timing issues with a logic analyser and J-Link. The battery-life improvement came from restructuring tasks to maximise stop-mode time and batching radio transmissions. I also built a hardware-in-the-loop test rig with Python that runs our regression suite on every firmware build.',
    sampleClosing:
      "I would welcome the opportunity to discuss [Target Company]'s product roadmap and how my low-power firmware experience can contribute.",
    faqs: [
      {
        q: 'What should an embedded systems engineer emphasise in a cover letter?',
        a: 'The hardware you worked on (MCU family and peripherals), the software layers (bare metal, RTOS, or embedded Linux), the protocols you implemented, and measurable constraints you met — power, memory, timing. Hardware bring-up and debugging experience is a strong differentiator.',
      },
      {
        q: 'How can ECE freshers write an embedded systems cover letter?',
        a: 'Lead with your strongest hands-on project: name the microcontroller, the peripherals you drove, and what the system did. Link a GitHub repo with code and photos or a short demo video. Mention any internship at an electronics, automotive or IoT company and the tools you used.',
      },
    ],
  },
};
