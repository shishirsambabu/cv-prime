import { roles, roleMap } from '@/lib/roleData';
import type { RoleData } from '@/lib/roleData';

/**
 * Resume summary examples by role (programmatic SEO cluster).
 *
 * Every summary below is hand-written for its role. Numbers inside the examples
 * are illustrative placeholders that show the *shape* of a strong summary; the
 * page tells readers to replace them with their own verified figures. No
 * statistics about the job market are asserted here.
 */

export interface RoleSummaryExamples {
  slug: string;
  /** 0–2 years, internships/projects instead of jobs */
  fresher: string;
  /** 3–7 years */
  experienced: string;
  /** 8+ years / lead / manager */
  senior: string;
  /** a typical weak summary for this role, to contrast against */
  weak: string;
  /** one role-specific writing tip */
  tip: string;
}

const data: RoleSummaryExamples[] = [
  {
    slug: 'software-engineer',
    fresher: "Computer Science graduate (B.Tech, 8.4 CGPA) with hands-on experience building REST APIs in Java and Spring Boot during a 6-month internship. Built and deployed a full-stack expense tracker (React, Node.js, PostgreSQL) used by 300+ students. Strong in data structures, SQL and Git; looking to join a product engineering team as an SDE-1.",
    experienced: "Software Engineer with 5 years of experience designing backend services in Java and Go for high-traffic consumer products. Led the migration of a monolith to 12 microservices on AWS, cutting p95 latency by 38%. Comfortable owning features end to end — design docs, code reviews, on-call and production debugging.",
    senior: "Senior Software Engineer with 10+ years building distributed systems that serve millions of daily users. Architected an event-driven payments platform processing 2M+ transactions a day at 99.99% uptime. Mentor to 8 engineers, author of the team's system design review process, and hands-on in Java, Kafka, Kubernetes and AWS.",
    weak: "Hardworking software engineer seeking a challenging position in a reputed organisation where I can utilise my skills for the growth of the company.",
    tip: "Name your primary language and the scale you worked at (users, requests, data volume) in the first sentence — engineering managers scan for both before reading anything else.",
  },
  {
    slug: 'data-analyst',
    fresher: "Statistics graduate and Google Data Analytics certificate holder skilled in SQL, Excel and Power BI. Analysed 1.2 lakh rows of public e-commerce data to identify the three product categories driving 60% of returns, published as a Power BI dashboard. Seeking an entry-level analyst role where clear reporting drives business decisions.",
    experienced: "Data Analyst with 4 years in e-commerce and fintech, turning raw transactional data into weekly decisions. Built the SQL and Power BI reporting layer used by 40+ stakeholders, replacing manual Excel reports and saving ~20 hours a week. Strong in SQL, Python (pandas), A/B test analysis and stakeholder storytelling.",
    senior: "Lead Data Analyst with 9 years building analytics functions for consumer businesses. Set up the company's metric definitions and self-serve BI stack (dbt, Looker), and led a 6-person team whose pricing analysis added an estimated ₹14 Cr in annual revenue. Known for translating ambiguous business questions into measurable experiments.",
    weak: "Data analyst with knowledge of Excel, SQL, Python, Tableau, Power BI, R, SAS and statistics. Good communication skills and a team player.",
    tip: "Write SQL explicitly in the summary — it is the most screened keyword for analyst roles, and many ATS filters look for it before anything else.",
  },
  {
    slug: 'product-manager',
    fresher: "Associate Product Manager candidate with an engineering background and two product internships. Ran user interviews with 25 small merchants and shipped a simplified onboarding flow that lifted activation from 41% to 55% in a pilot. Comfortable with SQL, Figma wireframes, PRDs and Jira; looking for an APM role at a consumer product company.",
    experienced: "Product Manager with 5 years shipping B2C fintech features from discovery to launch. Owned the savings product that grew to 1.5M monthly active users; redesigned onboarding to raise Day-30 retention by 12%. Data-driven (SQL, Amplitude, A/B testing) and used to leading squads of 6–10 engineers and designers.",
    senior: "Group Product Manager with 11 years building marketplace and SaaS products. Lead 5 PMs across a ₹200 Cr revenue line, set the 3-year product strategy and introduced an outcome-based roadmap that cut low-impact work by a third. Experienced partner to founders, sales and engineering leadership on pricing, platform bets and hiring.",
    weak: "Passionate product manager with experience managing product roadmaps and working with cross-functional teams to deliver great products.",
    tip: "Lead with one metric you moved (retention, activation, revenue) — a PM summary without a number reads as feature delivery, not product ownership.",
  },
  {
    slug: 'marketing-manager',
    fresher: "MBA (Marketing) graduate with internship experience running social and email campaigns for a D2C skincare brand. Planned a 4-week Instagram campaign that grew followers by 18% and drove 900+ first orders. Skilled in Meta Ads Manager, Google Analytics 4, Canva and copywriting; seeking a marketing associate role.",
    experienced: "Marketing Manager with 6 years leading integrated campaigns for consumer and B2B brands. Managed a ₹3 Cr annual budget across performance, brand and content, cutting customer acquisition cost by 22% while growing leads 1.8x. Hands-on with GA4, HubSpot, Meta and Google Ads, and with briefing agencies and creative teams.",
    senior: "Head of Marketing with 12 years building brands from Series A to scale. Led a 15-person team spanning brand, growth, content and PR; repositioned the company for mid-market buyers and tripled marketing-sourced pipeline in two years. Board-level reporting on CAC, payback and brand health.",
    weak: "Creative and result-oriented marketing professional with excellent communication skills looking for an opportunity to grow.",
    tip: "Pair the budget you managed with the efficiency outcome (CAC, ROAS, pipeline) — budget size alone signals spend, not results.",
  },
  {
    slug: 'hr-manager',
    fresher: "MBA (HR) graduate with an internship in talent acquisition at a 500-person IT services firm. Screened 400+ applications, coordinated 60 interviews and helped redesign the onboarding checklist used for every new joiner. Familiar with Indian labour law basics, Excel and Zoho People; seeking an HR executive role.",
    experienced: "HR Manager with 6 years as an HR business partner for technology and operations teams of up to 800 employees. Cut regretted attrition from 19% to 13% through stay interviews and a revised career framework. Runs end-to-end performance cycles, payroll coordination and statutory compliance (PF, ESI, POSH).",
    senior: "HR Head with 14 years building people functions in high-growth companies. Scaled headcount from 300 to 2,000 across 4 cities, introduced a job architecture and pay bands, and led HR integration for two acquisitions. Trusted advisor to the CEO on organisation design, leadership hiring and culture.",
    weak: "HR professional with good people skills responsible for recruitment, payroll, employee engagement and other HR activities.",
    tip: "State the size of the population you supported (headcount, locations) — it tells a recruiter instantly which level of HR role you fit.",
  },
  {
    slug: 'finance-analyst',
    fresher: "B.Com (Hons) graduate and CFA Level I candidate with internship experience in FP&A. Built a monthly variance analysis model in Excel that flagged ₹40 lakh of unbudgeted spend for review. Strong in financial modelling, Excel (pivot tables, XLOOKUP) and PowerPoint; seeking a junior financial analyst role.",
    experienced: "Financial Analyst with 4 years in FP&A for a listed consumer goods company. Own the annual operating plan and rolling forecasts for a ₹600 Cr business unit, with forecast accuracy within ±3%. Skilled in three-statement modelling, SAP, Power BI and presenting variance insights to business heads.",
    senior: "Finance Manager with 10 years leading FP&A and business finance. Built the company's driver-based planning model, cut the monthly close from 10 to 5 working days, and partnered with leadership on a pricing change that improved gross margin by 2.4 points. Manages a team of 5 analysts.",
    weak: "Finance professional with knowledge of accounting, Excel and financial analysis seeking a suitable role.",
    tip: "Quote the size of the P&L or budget you analysed — it frames every later bullet and helps recruiters gauge your level quickly.",
  },
  {
    slug: 'business-analyst',
    fresher: "Engineering graduate with a business analysis internship at an IT services firm. Documented 35 user stories and acceptance criteria for a claims processing module and mapped the as-is process with BPMN diagrams. Skilled in SQL, Excel, Jira and Confluence; seeking a junior business analyst role.",
    experienced: "Business Analyst with 5 years bridging business teams and engineering on banking and insurance platforms. Led requirements for a loan origination revamp that cut approval time from 4 days to 1. Strong in stakeholder workshops, process mapping, SQL, UAT planning and Agile delivery.",
    senior: "Lead Business Analyst with 10 years delivering digital transformation for BFSI clients. Runs a BA practice of 7, owns requirements for programmes worth ₹50 Cr+, and introduced a traceability framework that halved post-release defects. Experienced in client-facing discovery with CXO stakeholders.",
    weak: "Business analyst with good analytical and communication skills, experienced in requirement gathering and documentation.",
    tip: "Name the domain (banking, insurance, retail) in the first line — BA roles are often filtered by domain knowledge before tools.",
  },
  {
    slug: 'frontend-developer',
    fresher: "Frontend developer with strong fundamentals in HTML, CSS, JavaScript and React. Built 4 responsive projects, including a movie search app with debounced search and lazy-loaded images, scoring 95+ on Lighthouse performance. Comfortable with Git, REST APIs and Tailwind CSS; seeking a junior frontend role.",
    experienced: "Frontend Developer with 4 years building React and TypeScript applications for SaaS products. Rebuilt a legacy dashboard with Next.js, cutting load time by 45% and lifting conversion on the pricing page by 9%. Cares about accessibility (WCAG 2.1), design systems and component testing with Jest and Testing Library.",
    senior: "Senior Frontend Engineer with 9 years leading web platforms used by millions. Created the company's React design system adopted by 6 product teams, and set up the performance budget that kept Core Web Vitals green across releases. Mentors engineers and partners closely with design on UX quality.",
    weak: "Frontend developer skilled in HTML, CSS, JavaScript, jQuery, Bootstrap, React, Angular and Vue looking for a job.",
    tip: "Mention one performance or accessibility outcome — it separates engineers who ship polished UIs from those who only list frameworks.",
  },
  {
    slug: 'backend-developer',
    fresher: "Backend developer with internship experience building REST APIs in Node.js and Express. Designed the PostgreSQL schema and authentication flow (JWT) for a college event booking system used by 1,200 students. Familiar with Docker, Redis caching and Git; seeking a backend or SDE-1 role.",
    experienced: "Backend Developer with 5 years building scalable services in Python (Django, FastAPI) and Go. Designed an order management service handling 15,000 requests per minute and reduced database load by 50% with caching and query optimisation. Experienced with AWS, PostgreSQL, Kafka and CI/CD pipelines.",
    senior: "Senior Backend Engineer with 10 years designing distributed systems for fintech and logistics. Led the redesign of a settlement platform to an event-driven architecture, eliminating daily reconciliation failures. Owns API standards, reliability reviews and mentoring for a 10-person backend guild.",
    weak: "Backend developer with experience in coding and databases, looking for a role in a good company.",
    tip: "Quantify throughput, latency or reliability — backend impact is invisible unless you translate it into numbers a recruiter can compare.",
  },
  {
    slug: 'data-scientist',
    fresher: "M.Sc. Statistics graduate with project experience in machine learning and NLP. Built a customer churn model (XGBoost) on a public telecom dataset with 0.86 AUC and explained drivers with SHAP. Proficient in Python, SQL, scikit-learn and experiment design; seeking a junior data scientist role.",
    experienced: "Data Scientist with 5 years building production ML models for e-commerce. Shipped a recommendation model that increased add-to-cart rate by 7% and a demand forecasting model that cut stock-outs by 18%. Strong in Python, SQL, causal inference, A/B testing and working with engineers to deploy models.",
    senior: "Principal Data Scientist with 11 years leading ML for consumer internet products. Leads a team of 8 across ranking, pricing and fraud; set up the experimentation platform used for 200+ tests a year. Experienced in translating model performance into business P&L impact for leadership.",
    weak: "Data scientist with knowledge of machine learning, deep learning, AI, Python and statistics who is passionate about data.",
    tip: "Tie the model to a business metric, not just an accuracy score — hiring managers care whether the model changed a decision.",
  },
  {
    slug: 'devops-engineer',
    fresher: "DevOps enthusiast and AWS Certified Cloud Practitioner with internship experience automating deployments. Built a GitHub Actions pipeline that deployed a containerised app to AWS ECS with zero manual steps. Comfortable with Linux, Docker, Terraform basics and Bash scripting; seeking a junior DevOps or SRE role.",
    experienced: "DevOps Engineer with 5 years running cloud infrastructure on AWS and Kubernetes. Moved 40 services to Terraform-managed EKS, cut deployment time from 45 minutes to 8, and reduced cloud spend by 27% through right-sizing. Experienced in CI/CD (Jenkins, GitHub Actions), Prometheus/Grafana and incident response.",
    senior: "Senior DevOps / Platform Engineer with 10 years building internal developer platforms. Led a platform team of 6 delivering self-serve environments to 150 engineers and lifting deployment frequency 4x. Owns SLOs, on-call practices and cloud cost governance across multiple AWS accounts.",
    weak: "DevOps engineer with knowledge of all DevOps tools including Jenkins, Docker, Kubernetes, Ansible, Terraform, AWS, Azure and GCP.",
    tip: "Show a before-and-after on deployment time, uptime or cloud cost — DevOps value is easiest to prove as a delta.",
  },
  {
    slug: 'sales-manager',
    fresher: "Business graduate with 18 months of inside sales experience at an edtech company. Consistently hit 110%+ of monthly targets, closing 45 enrolments a month through phone and WhatsApp follow-ups. Skilled in CRM hygiene (LeadSquared), objection handling and demos; ready to step into a team lead role.",
    experienced: "Sales Manager with 7 years in B2B SaaS and IT services sales. Lead a team of 8 account executives that delivered 124% of a ₹18 Cr annual quota, and personally closed the region's largest enterprise deal. Strong in pipeline forecasting, Salesforce, sales coaching and consultative selling.",
    senior: "Regional Sales Head with 14 years building and scaling sales teams across India and the Middle East. Grew regional revenue from ₹40 Cr to ₹110 Cr in four years, hired 30+ sellers and introduced a deal-review cadence that improved win rate by 9 points. Experienced in channel partnerships and enterprise negotiations.",
    weak: "Dynamic sales professional with excellent communication and negotiation skills and a proven track record of success.",
    tip: "Use quota attainment as a percentage plus the quota size — it is the single number every sales hiring manager looks for.",
  },
  {
    slug: 'sales-executive',
    fresher: "Commerce graduate with a campus ambassador role and a 3-month field sales internship for an FMCG distributor. Onboarded 60 new retail outlets in a new territory and achieved 115% of the internship target. Confident in Hindi and English, comfortable with cold calls and MS Excel; seeking a sales executive role.",
    experienced: "Sales Executive with 4 years in B2B sales of software and office solutions. Achieved 108–131% of quarterly targets for 12 consecutive quarters, managing a portfolio of 120 SME accounts. Skilled in prospecting, product demos, Zoho CRM and closing annual contracts.",
    senior: "Senior Sales Executive with 8 years in enterprise and channel sales. Top performer in the region for three years, consistently closing ₹1 Cr+ deals with manufacturing clients and mentoring 4 junior executives. Experienced in tender processes, key account management and long sales cycles.",
    weak: "Energetic sales executive looking for a challenging job with growth opportunities.",
    tip: "Give the target you achieved and for how long you sustained it — consistency over several quarters is more convincing than one big month.",
  },
  {
    slug: 'ui-ux-designer',
    fresher: "UI/UX designer with a design degree and 3 case studies on Behance. Redesigned a local clinic's appointment booking flow after usability testing with 8 patients, cutting task time by 40% in prototype tests. Skilled in Figma, user research, wireframing and design systems basics; seeking a junior product designer role.",
    experienced: "Product Designer with 5 years designing web and mobile apps for fintech and healthtech. Led the redesign of a KYC flow that increased completion from 62% to 79%. Comfortable across research, interaction design, prototyping in Figma and partnering with engineering on design-system components.",
    senior: "Lead Product Designer with 10 years shaping consumer and B2B products. Built a 7-person design team and the design system used across 4 apps, and introduced a research cadence that put customer insight into every quarterly plan. Portfolio includes products used by 10M+ users.",
    weak: "Creative UI/UX designer with an eye for detail who loves designing beautiful interfaces.",
    tip: "Link your portfolio in the header and reference one measurable outcome in the summary — design hiring starts with the portfolio, the summary gets them to click.",
  },
  {
    slug: 'project-manager',
    fresher: "Engineering graduate and CAPM-certified project coordinator with 1 year supporting IT implementation projects. Maintained schedules, RAID logs and status reports for 3 concurrent client rollouts delivered on time. Skilled in MS Project, Jira, Excel and stakeholder communication; seeking a project coordinator or associate PM role.",
    experienced: "PMP-certified Project Manager with 7 years delivering IT and digital projects worth up to ₹25 Cr. Delivered 14 projects on schedule, recovered a delayed ERP rollout within 6 weeks, and keeps budget variance under 5%. Experienced in Agile and waterfall delivery, vendor management and executive reporting.",
    senior: "Programme Manager with 13 years leading multi-year transformation programmes for BFSI and manufacturing clients. Directs a portfolio of 9 projects and 80+ team members across India and Europe, with a ₹120 Cr total budget. Known for governance, risk management and steadying troubled programmes.",
    weak: "Project manager responsible for managing projects and teams and ensuring timely delivery.",
    tip: "State budget, team size and on-time record together — they are the three numbers that define the scale of a project manager.",
  },
  {
    slug: 'content-writer',
    fresher: "English literature graduate and content writer with a portfolio of 30+ published blog posts on personal finance. Wrote SEO articles for a fintech blog that reached page one for 12 target keywords. Skilled in research, SEO basics, WordPress and editing to brand style; seeking a content writer role.",
    experienced: "Content Writer with 5 years creating SEO and thought-leadership content for B2B SaaS. Grew organic blog traffic from 20,000 to 150,000 monthly visits in two years and wrote the whitepapers that generated 2,000+ marketing-qualified leads. Comfortable with Ahrefs, Google Search Console and interviewing subject-matter experts.",
    senior: "Content Lead with 10 years building content programmes for technology brands. Leads a team of 6 writers and editors, owns editorial strategy and standards, and launched a research report series cited by national business media. Experienced in content operations, SEO strategy and brand voice.",
    weak: "Content writer with good writing skills and creativity who can write on any topic.",
    tip: "Name your niche and one traffic or lead outcome — editors hire for subject depth and proof that content performed.",
  },
  {
    slug: 'operations-manager',
    fresher: "BBA graduate with a 1-year management trainee programme in warehouse operations. Re-laid the picking zone of a 40,000 sq ft warehouse, cutting average pick time by 15%. Skilled in Excel, SOP documentation and shift scheduling; seeking an operations executive role.",
    experienced: "Operations Manager with 7 years running fulfilment and service operations for e-commerce. Manage a team of 120 across 3 shifts, improved on-time dispatch from 91% to 98%, and cut cost per order by 12% through process redesign. Lean Six Sigma Green Belt.",
    senior: "Head of Operations with 13 years scaling multi-city operations for consumer and logistics businesses. Expanded from 4 to 18 cities, built the central command centre and KPI framework, and led a cost programme that saved ₹22 Cr annually. Experienced in P&L ownership and vendor negotiations.",
    weak: "Operations professional with experience in managing day-to-day operations and teams.",
    tip: "Use operational KPIs — on-time %, cost per unit, throughput — instead of describing duties. Operations leaders are hired on numbers.",
  },
  {
    slug: 'civil-engineer',
    fresher: "B.Tech Civil Engineering graduate with site internships on a G+12 residential project. Assisted with quantity surveying, bar bending schedules and daily progress reports. Proficient in AutoCAD, STAAD.Pro basics and MS Excel; seeking a graduate site engineer role.",
    experienced: "Civil Site Engineer with 6 years on residential and commercial building projects up to ₹150 Cr. Supervised structural work across 3 towers, maintained quality to IS codes, and recovered a 6-week schedule slip through resequencing. Skilled in AutoCAD, MS Project, billing and subcontractor management.",
    senior: "Senior Project Manager (Civil) with 15 years delivering infrastructure and high-rise projects. Led execution of a ₹600 Cr metro station package with 400+ workforce and zero lost-time incidents. Experienced in contract management, client coordination and planning with Primavera P6.",
    weak: "Civil engineer with knowledge of construction and site work looking for a job in a construction company.",
    tip: "Give project type, value and your scope (site, billing, planning) — civil recruiters filter by project scale first.",
  },
  {
    slug: 'mechanical-engineer',
    fresher: "B.Tech Mechanical graduate with an internship in an automotive component plant. Supported a kaizen project that reduced machining cycle time by 8% on a CNC line. Skilled in SolidWorks, AutoCAD, GD&T basics and root cause analysis; seeking a graduate engineer trainee role.",
    experienced: "Mechanical Design Engineer with 5 years in automotive and industrial equipment. Designed sheet metal and casting components in CATIA and Creo, and led a weight-reduction project that saved 1.2 kg per assembly. Familiar with DFMEA, GD&T, ANSYS and supplier PPAP.",
    senior: "Engineering Manager with 12 years in product development for heavy equipment. Leads a 15-engineer design team, introduced a design review process that cut prototype iterations by a third, and owned engineering for 3 product launches. Six Sigma Black Belt.",
    weak: "Mechanical engineer with knowledge of AutoCAD and other software, looking for a job in a reputed company.",
    tip: "Say whether you are design, production, maintenance or quality — mechanical roles split sharply by function, and your summary should make it obvious.",
  },
  {
    slug: 'nursing',
    fresher: "B.Sc. Nursing graduate and registered nurse with 1 year of clinical rotations across medicine, surgery and paediatric wards. Trained in BLS, IV cannulation, medication administration and patient documentation. Compassionate, calm under pressure and fluent in English, Hindi and Malayalam.",
    experienced: "Registered Nurse with 6 years in ICU and critical care at a 500-bed tertiary hospital. Care for ventilated and post-operative patients, mentor new nurses, and contributed to a falls-prevention initiative that reduced ward incidents. BLS and ACLS certified; NABH documentation standards.",
    senior: "Nursing Superintendent with 15 years in hospital nursing leadership. Manages 180 nurses across 12 units, led the nursing workstream for NABH accreditation, and introduced a staffing model that cut overtime by 20%. Experienced in clinical audits, training programmes and infection control.",
    weak: "Dedicated nurse who loves to serve patients and is looking for a good hospital to work in.",
    tip: "Name your specialty unit and certifications (BLS, ACLS) in the summary — hospitals and overseas recruiters screen for them first.",
  },
  {
    slug: 'electrical-engineer',
    fresher: "B.Tech Electrical graduate with an internship at a 220 kV substation. Assisted with protection relay testing, single-line diagram updates and preventive maintenance logs. Skilled in AutoCAD Electrical, MATLAB and PLC basics; seeking a graduate engineer trainee role.",
    experienced: "Electrical Engineer with 6 years in power distribution and industrial projects. Designed LT/HT distribution for 3 manufacturing plants, led testing and commissioning, and cut energy loss by 9% through power factor correction. Familiar with ETAP, AutoCAD, IS/IEC standards and electrical safety audits.",
    senior: "Senior Electrical Manager with 14 years in EPC and utility projects. Leads electrical engineering for projects up to ₹300 Cr, including solar parks and substations, managing a team of 12 engineers. Experienced in vendor evaluation, statutory approvals and commissioning.",
    weak: "Electrical engineer with knowledge of electrical systems looking for a job opportunity.",
    tip: "Mention voltage levels, plant types or project value — they tell a recruiter instantly whether your experience matches the role.",
  },
  {
    slug: 'accountant',
    fresher: "B.Com graduate with 1 year as an accounts assistant at a CA firm. Handled bookkeeping for 15 SME clients in Tally Prime, GST return preparation and bank reconciliations. Skilled in Excel, TDS basics and accounts payable; seeking an accountant role.",
    experienced: "Accountant with 6 years handling end-to-end accounts for a ₹120 Cr manufacturing company. Manage GST and TDS compliance, monthly closing and audit schedules, and cut month-end close from 8 to 5 days. Proficient in Tally Prime, SAP FICO basics and advanced Excel.",
    senior: "Senior Accounts Manager with 12 years leading accounting for multi-entity businesses. Oversees a 6-person team, statutory audits, Ind AS reporting and direct/indirect tax compliance across 4 entities. Implemented an ERP migration with zero disruption to month-end reporting.",
    weak: "Accountant with knowledge of Tally and accounting looking for a suitable position.",
    tip: "List the compliance areas you own (GST, TDS, audits) and the company size — Indian accounting roles are filtered on exactly these.",
  },
  {
    slug: 'supply-chain-manager',
    fresher: "MBA (Operations) graduate with a supply chain internship at an FMCG company. Built a demand forecast model in Excel for 40 SKUs that improved forecast accuracy by 11 points. Skilled in Excel, SAP MM basics and inventory analysis; seeking a supply chain analyst role.",
    experienced: "Supply Chain Manager with 7 years in FMCG and consumer durables. Run planning and distribution for a ₹400 Cr portfolio, reduced inventory days from 45 to 32, and improved fill rate to 97%. Experienced in S&OP, SAP, vendor development and 3PL management.",
    senior: "Head of Supply Chain with 14 years leading end-to-end supply chains across India and South Asia. Owns procurement, planning, manufacturing logistics and distribution for a ₹1,500 Cr business; delivered ₹35 Cr in savings through network redesign. Leads a team of 40.",
    weak: "Supply chain professional with good knowledge of logistics, procurement and inventory management.",
    tip: "Use inventory days, fill rate and cost savings — they are the language every supply chain head uses to compare candidates.",
  },
  {
    slug: 'teacher',
    fresher: "B.Ed. graduate with a B.Sc. in Mathematics and a 4-month teaching internship at a CBSE school. Taught Classes 6–8 and introduced weekly activity-based worksheets that improved unit test averages. CTET qualified; comfortable with smart-class tools and Google Classroom.",
    experienced: "Mathematics Teacher with 7 years teaching Classes 9–12 under CBSE. Board results consistently above 90% average, with 12 students scoring a perfect 100 over three years. Coordinates the maths olympiad programme and mentors new teachers on lesson planning.",
    senior: "Academic Coordinator with 15 years in CBSE and IB schools. Leads 40 teachers across the senior school, designed the competency-based assessment framework, and runs teacher training aligned to NEP 2020. Experienced in parent communication, curriculum planning and school accreditation.",
    weak: "Teacher who is passionate about teaching and loves children, looking for a teaching job.",
    tip: "Name the subject, board (CBSE, ICSE, IB, state) and classes you teach in the first line — school recruiters shortlist on these three facts.",
  },
  {
    slug: 'graphic-designer',
    fresher: "Graphic designer with a BFA in Applied Arts and a freelance portfolio of 20+ brand projects for local businesses. Designed packaging for a homegrown tea brand that is now stocked in 30 stores. Skilled in Adobe Illustrator, Photoshop, InDesign and Figma; seeking a junior designer role.",
    experienced: "Graphic Designer with 5 years in agency and in-house roles for consumer brands. Delivered campaign creatives for 15+ brands, led the visual refresh of a D2C brand's packaging line, and built templates that cut social creative turnaround by half. Strong in typography, layout, motion basics (After Effects) and brand guidelines.",
    senior: "Senior Visual Designer / Art Director with 11 years leading brand and campaign design. Directs a team of 5 designers, owns brand identity for a national retail chain, and has worked on award-shortlisted campaigns. Experienced in presenting creative to CXOs and managing production partners.",
    weak: "Creative graphic designer with knowledge of Photoshop and Illustrator.",
    tip: "Keep the summary short and point to your portfolio link — designers are hired on work samples, so the summary's job is to frame them.",
  },
  {
    slug: 'python-developer',
    fresher: "Python developer with strong fundamentals in Python, Django and SQL. Built a REST API for a library management system with JWT auth and 90% test coverage using pytest. Familiar with Git, Docker and Linux; seeking a junior Python developer role.",
    experienced: "Python Developer with 5 years building web backends and data pipelines with Django, FastAPI and Celery. Rebuilt a reporting pipeline that cut processing time from 6 hours to 25 minutes, and maintain APIs serving 3M requests a day. Experienced with PostgreSQL, Redis, AWS and CI/CD.",
    senior: "Senior Python Engineer with 10 years designing backend platforms and data systems. Led the architecture of an async microservices platform in FastAPI, set coding standards across 4 teams, and mentors engineers on testing and performance. Experienced in AWS, Kubernetes and large-scale data processing.",
    weak: "Python developer with knowledge of Python, Django, Flask, ML and data science looking for a job.",
    tip: "Say which Python you write — web backends, data pipelines or ML — since Python roles span very different jobs.",
  },
  {
    slug: 'java-developer',
    fresher: "Java developer with hands-on experience in Core Java, Spring Boot and MySQL. Built a hotel booking REST API with Spring Security and JUnit tests during a 6-month internship. Strong in OOP, data structures and Git; seeking a junior Java developer role.",
    experienced: "Java Developer with 5 years building enterprise applications with Spring Boot, Hibernate and microservices for banking clients. Developed payment APIs handling 500,000 transactions a day and reduced response times by 30% through query tuning. Experienced with Kafka, Docker, Jenkins and Oracle.",
    senior: "Senior Java Architect with 12 years designing large-scale systems for BFSI. Led the migration of a core banking module to Spring Boot microservices on Kubernetes, and owns architecture review for 5 teams. Strong in JVM performance tuning, security and high-availability design.",
    weak: "Java developer with knowledge of Java, J2EE, Spring and Hibernate seeking a challenging role.",
    tip: "Mention the domain (banking, telecom, e-commerce) and Spring Boot explicitly — Java hiring in India is heavily domain-filtered.",
  },
  {
    slug: 'digital-marketing-executive',
    fresher: "Digital marketing executive with a Google Ads certification and an internship at a performance marketing agency. Managed Meta ad sets for 3 local clients and improved click-through rate by 35% through creative testing. Skilled in Google Ads, Meta Ads, GA4 and Canva; seeking a digital marketing role.",
    experienced: "Digital Marketing Executive with 4 years running performance campaigns for D2C and edtech brands. Manage ₹25 lakh monthly ad spend across Google and Meta, achieving 3.2x ROAS, and grew organic traffic 2x through on-page SEO. Strong in GA4, Search Console, email automation and landing page testing.",
    senior: "Digital Marketing Manager with 9 years leading performance and organic growth. Built an in-house team of 5 that replaced agency spend, scaling monthly revenue from paid channels to ₹2 Cr at stable CAC. Experienced in attribution, marketing automation and CRO.",
    weak: "Digital marketing executive with knowledge of SEO, SMO, SEM, email marketing and content marketing.",
    tip: "Show spend managed and an efficiency metric (ROAS, CPL, CAC) — listing channels alone says nothing about results.",
  },
  {
    slug: 'qa-engineer',
    fresher: "QA engineer with ISTQB Foundation certification and internship experience in manual and API testing. Wrote 200+ test cases for an e-commerce checkout and automated 40 regression tests with Selenium and Java. Familiar with Postman, Jira and SQL; seeking a QA or SDET role.",
    experienced: "QA Engineer with 5 years in manual and automation testing for web and mobile apps. Built a Playwright and REST Assured automation suite that cut regression time from 3 days to 4 hours, and reduced production defects by 35%. Experienced with CI integration, test strategy and Agile teams.",
    senior: "QA Lead / SDET Manager with 10 years leading quality engineering for SaaS products. Leads 8 testers, defined the test automation strategy and quality gates for 12 services, and introduced performance testing with JMeter. Experienced in shift-left practices and release governance.",
    weak: "Software tester with knowledge of manual testing and automation testing looking for a QA role.",
    tip: "Quantify automation coverage or the time saved on regression — it is what separates QA engineers from manual testers on paper.",
  },
  {
    slug: 'bank-po',
    fresher: "Commerce graduate preparing for and qualified in IBPS PO, with a 3-month internship at a public sector bank branch. Assisted with account opening, KYC verification and customer queries for 50+ walk-ins a day. Strong in quantitative aptitude, banking awareness and MS Excel.",
    experienced: "Probationary Officer with 4 years in retail branch banking at a public sector bank. Manage a CASA portfolio of ₹45 Cr, met MSME loan targets for three years and maintained clean audit records. Experienced in credit appraisal, KYC/AML compliance and customer relationship management.",
    senior: "Branch Manager with 12 years in public and private sector banking. Lead a branch with ₹350 Cr business and 14 staff, grew advances by 28% in two years and reduced NPAs through early follow-ups. Experienced in credit, operations, compliance and team leadership.",
    weak: "Hardworking candidate seeking a job in the banking sector to use my knowledge and skills.",
    tip: "For bank roles, state the portfolio or business size you handled and your compliance record — both are trust signals in banking.",
  },
  {
    slug: 'customer-success-manager',
    fresher: "Business graduate with 1 year in customer support for a SaaS company. Resolved 40+ tickets a day with a 95% CSAT score and created 15 help-centre articles that reduced repeat queries. Comfortable with Zendesk, Freshdesk and product demos; seeking an associate customer success role.",
    experienced: "Customer Success Manager with 5 years managing mid-market SaaS accounts. Own a book of 60 accounts worth ₹9 Cr ARR, with 96% gross retention and 118% net revenue retention. Skilled in onboarding, QBRs, health scoring and expansion conversations, using Gainsight and HubSpot.",
    senior: "Head of Customer Success with 11 years building CS functions for B2B SaaS companies. Leads 20 CSMs across India, the US and APAC, introduced segmented coverage and health scoring that cut churn by a third. Experienced in CS operations, renewals forecasting and executive escalations.",
    weak: "Customer-focused professional with excellent communication skills and a passion for customer satisfaction.",
    tip: "Lead with retention numbers — gross and net revenue retention are the metrics customer success leaders are measured on.",
  },
  {
    slug: 'cloud-architect',
    fresher: "Cloud engineer and AWS Solutions Architect Associate with 2 years supporting infrastructure on AWS. Built Terraform modules for VPC, IAM and EC2 standards used across 8 projects. Comfortable with Linux, networking and scripting in Python; working toward an architect role.",
    experienced: "Cloud Architect with 7 years designing solutions on AWS and Azure. Led migration of 120 on-premise workloads to AWS with a landing zone and guardrails, reducing infrastructure cost by 30%. Strong in networking, security, high availability and infrastructure as code (Terraform).",
    senior: "Principal Cloud Architect with 14 years in enterprise infrastructure and cloud. Defines multi-cloud strategy for a large BFSI group, leads a cloud centre of excellence, and set governance that passed RBI and ISO 27001 audits. AWS Professional and Azure Expert certifications.",
    weak: "Cloud architect with knowledge of AWS, Azure and GCP and good problem-solving skills.",
    tip: "Name your primary cloud and certification level, plus one migration or cost outcome — architects are trusted for decisions, so show one.",
  },
  {
    slug: 'cybersecurity-analyst',
    fresher: "Cybersecurity graduate with CompTIA Security+ and hands-on lab work on TryHackMe (top 3% rank). Built a home SOC lab with Wazuh and Suricata and documented detection rules for common attack patterns. Familiar with Linux, networking, Burp Suite and Python; seeking a SOC analyst role.",
    experienced: "Cybersecurity Analyst with 5 years in SOC operations and incident response. Monitor and triage alerts across Splunk and Microsoft Sentinel for 3,000 endpoints, cut mean time to respond from 4 hours to 50 minutes, and led investigation of a phishing campaign. CEH and CySA+ certified.",
    senior: "Security Operations Manager with 11 years building SOC and threat detection capability. Leads a 12-analyst 24x7 SOC, built the detection engineering programme and incident response playbooks, and led readiness for CERT-In and ISO 27001 audits. Experienced in vendor selection and board reporting.",
    weak: "Cybersecurity enthusiast with knowledge of ethical hacking, networking and security tools.",
    tip: "List the SIEM tools you use and one response-time or coverage metric — SOC hiring managers screen on both.",
  },
  {
    slug: 'management-consultant',
    fresher: "MBA graduate from a tier-1 institute with a summer internship at a strategy consulting firm. Built a market-sizing model for an Indian specialty chemicals client and presented recommendations to the client's leadership. Strong in Excel modelling, structured problem solving and PowerPoint storylining.",
    experienced: "Management Consultant with 5 years at a global consulting firm advising consumer and retail clients. Led workstreams on cost transformation and go-to-market strategy, including a procurement programme that delivered 8% savings on a ₹600 Cr spend base. Strong in analysis, client management and executive presentations.",
    senior: "Engagement Manager / Principal with 10 years in strategy and operations consulting. Leads teams of 4–8 consultants on CEO-level engagements, has sold ₹15 Cr of follow-on work, and specialises in growth strategy for Indian conglomerates. Experienced in due diligence and post-merger integration.",
    weak: "Consultant with strong analytical and problem-solving skills looking for opportunities in consulting.",
    tip: "Name the industry focus and one quantified client outcome — consulting summaries should read like a one-line case result.",
  },
  {
    slug: 'data-engineer',
    fresher: "Data engineer with a B.Tech in IT and an internship building ETL pipelines in Python and Airflow. Built a pipeline that loaded 5 million rows a day from APIs into BigQuery with data quality checks. Skilled in SQL, Python, Spark basics and Git; seeking a junior data engineer role.",
    experienced: "Data Engineer with 5 years building batch and streaming pipelines on AWS and Databricks. Designed a lakehouse on Delta Lake processing 2 TB a day, and cut pipeline costs by 35% with partitioning and job tuning. Strong in Spark, SQL, Airflow, Kafka and dbt.",
    senior: "Lead Data Engineer with 10 years building data platforms for fintech and e-commerce. Leads 6 engineers, owns the company's data platform roadmap and governance, and delivered the real-time pipeline powering fraud detection. Experienced in data modelling, cost management and platform reliability.",
    weak: "Data engineer with knowledge of big data technologies including Hadoop, Spark, Hive and Kafka.",
    tip: "Quantify data volume and pipeline reliability or cost — they tell a reader your scale in one glance.",
  },
  {
    slug: 'android-developer',
    fresher: "Android developer with 3 apps published on the Play Store, built in Kotlin with Jetpack Compose. A habit tracker app reached 5,000+ installs with a 4.5 rating. Familiar with MVVM, Room, Retrofit and Firebase; seeking a junior Android developer role.",
    experienced: "Android Developer with 5 years building consumer apps in Kotlin used by 2M+ monthly users. Migrated the app to Jetpack Compose, cut crash rate from 1.2% to 0.3% and reduced cold-start time by 40%. Experienced with MVVM, coroutines, Hilt, CI with GitHub Actions and Play Store releases.",
    senior: "Senior Android Engineer / Mobile Lead with 10 years building large-scale Android apps. Leads a mobile team of 7, set the modular architecture and release process, and owns performance and stability for an app with 20M+ installs. Experienced in mentoring and cross-platform planning.",
    weak: "Android developer with knowledge of Java, Kotlin and Android Studio.",
    tip: "Mention installs, users or crash-free rate — app quality metrics are the clearest proof for mobile roles.",
  },
  {
    slug: 'ios-developer',
    fresher: "iOS developer with 2 apps on the App Store built in Swift and SwiftUI. Built a recipe app with Core Data offline storage and widgets, reaching 2,000 downloads. Familiar with MVVM, URLSession, Git and Xcode Instruments; seeking a junior iOS developer role.",
    experienced: "iOS Developer with 5 years building Swift apps for fintech and consumer products. Rebuilt key flows in SwiftUI, raised crash-free sessions to 99.8% and cut app launch time by 35%. Experienced with Combine, async/await, XCTest and App Store release management.",
    senior: "Senior iOS Engineer with 10 years building apps used by millions. Leads iOS architecture for a super-app with 15M users, introduced modularisation that halved build times, and mentors 5 engineers. Strong in performance profiling, accessibility and secure storage.",
    weak: "iOS developer with knowledge of Swift and Objective-C looking for opportunities.",
    tip: "State SwiftUI or UIKit depth and one stability or performance metric — iOS hiring managers screen for both.",
  },
  {
    slug: 'full-stack-developer',
    fresher: "Full stack developer skilled in the MERN stack (MongoDB, Express, React, Node.js). Built and deployed a job board with authentication, search and an admin panel on Vercel and Render. Comfortable with REST APIs, Git and SQL basics; seeking a junior full stack developer role.",
    experienced: "Full Stack Developer with 5 years building SaaS products with React, TypeScript, Node.js and PostgreSQL. Shipped the billing and subscription module end to end, and improved dashboard load time by 50% through API and query optimisation. Experienced with AWS, Docker and CI/CD.",
    senior: "Senior Full Stack Engineer with 10 years building web products from 0 to 1 at startups. Tech lead for a team of 6, owning architecture across Next.js, Node.js and AWS, and led the platform through growth from 1,000 to 200,000 users. Hands-on with hiring and engineering processes.",
    weak: "Full stack developer with knowledge of frontend and backend technologies.",
    tip: "Name your exact stack in the first line — 'full stack' means different things at every company, and ATS filters match on the stack.",
  },
  {
    slug: 'machine-learning-engineer',
    fresher: "Machine learning engineer with an M.Tech in AI and a published project on Indian-language text classification. Fine-tuned a transformer model that improved F1 by 6 points over the baseline and served it with FastAPI and Docker. Skilled in Python, PyTorch, SQL and Git.",
    experienced: "Machine Learning Engineer with 5 years taking models from notebook to production. Built the ranking and feature pipeline behind a search system serving 10M queries a day, and cut inference latency by 60% with model distillation. Experienced with PyTorch, MLflow, Kubernetes and feature stores.",
    senior: "Staff ML Engineer with 10 years building ML platforms and production systems. Leads ML infrastructure for a team of 15 data scientists, set up model monitoring and retraining pipelines, and delivered the fraud model that saved ₹30 Cr annually. Strong in system design and MLOps.",
    weak: "ML engineer with knowledge of machine learning, deep learning, NLP, computer vision and AI.",
    tip: "Focus on production — deployment, latency, monitoring — rather than algorithms; that is what separates ML engineers from data scientists.",
  },
  {
    slug: 'chartered-accountant',
    fresher: "Newly qualified Chartered Accountant (cleared all groups in first attempt) with 3 years of articleship at a mid-sized CA firm. Worked on statutory audits for 20+ companies, GST compliance and tax audits. Proficient in Tally, Excel and Ind AS basics; seeking a role in audit, taxation or corporate finance.",
    experienced: "Chartered Accountant with 5 years in Big 4 assurance and corporate finance. Led statutory audits for listed manufacturing clients, and as finance controller at a mid-sized company, closed books monthly under Ind AS and cut audit observations by half. Strong in IFC testing, consolidation and direct tax.",
    senior: "Chartered Accountant and Financial Controller with 13 years in listed companies. Leads a 12-person finance team, owns quarterly SEBI reporting, statutory audit, tax and treasury, and led the finance workstream for a ₹500 Cr fundraise. Experienced in SAP S/4HANA and board-level reporting.",
    weak: "Qualified CA with knowledge of accounting, audit and taxation seeking a good opportunity.",
    tip: "Mention first-attempt clearance or rank if true, plus your track (audit, tax, FP&A) — CA recruiters filter on both.",
  },
  {
    slug: 'sap-consultant',
    fresher: "SAP FICO trainee consultant with certification and a 6-month internship on an S/4HANA support project. Configured GL accounts, company codes and payment terms in a sandbox and resolved 50+ L1 tickets. Strong in accounting fundamentals and Excel; seeking an associate SAP consultant role.",
    experienced: "SAP FICO Consultant with 6 years and 3 end-to-end S/4HANA implementations. Led finance configuration (GL, AP, AR, asset accounting) and integration with MM and SD for a ₹2,000 Cr manufacturer. Experienced in blueprinting, data migration, UAT and hypercare.",
    senior: "SAP Solution Architect with 14 years in SAP finance and logistics. Led 6 full-cycle implementations and an ECC to S/4HANA conversion across 12 company codes, managing a team of 15 consultants. Experienced in pre-sales, solution design and client stakeholder management.",
    weak: "SAP consultant with knowledge of SAP modules looking for an SAP job.",
    tip: "Name your module, S/4HANA experience and number of full-cycle implementations — every SAP recruiter screens on these three.",
  },
  {
    slug: 'react-developer',
    fresher: "React developer with strong JavaScript, TypeScript and React fundamentals. Built a Kanban board with drag and drop, React Query and local persistence, deployed on Vercel. Familiar with Tailwind CSS, REST APIs, Jest and Git; seeking a junior React developer role.",
    experienced: "React Developer with 4 years building SPAs and Next.js apps for SaaS and e-commerce. Built a reusable component library in TypeScript used across 3 products and cut bundle size by 35% through code splitting. Experienced with Redux Toolkit, React Query, testing and accessibility.",
    senior: "Senior React Engineer with 9 years leading frontend architecture for large web apps. Drove the migration to Next.js with server components, improving LCP by 1.2s, and leads frontend standards for 4 squads. Mentor and interviewer for frontend hiring.",
    weak: "React developer with knowledge of React, Redux, HTML, CSS and JavaScript.",
    tip: "Mention TypeScript and Next.js if you use them, plus one performance number — most React JDs now screen for both.",
  },
  {
    slug: 'investment-banker',
    fresher: "MBA (Finance) graduate from a tier-1 institute with a summer internship in M&A at a boutique investment bank. Built DCF and trading comparables models and drafted sections of an information memorandum for a ₹250 Cr sell-side mandate. CFA Level II candidate; strong in Excel and PowerPoint.",
    experienced: "Investment Banking Associate with 4 years in M&A and equity capital markets. Executed 6 transactions worth over ₹4,500 Cr in aggregate, including an IPO and two cross-border acquisitions. Strong in valuation (DCF, LBO, comps), due diligence and client presentation.",
    senior: "Investment Banking Director with 12 years in M&A advisory for Indian mid-market and large corporates. Originated and led transactions worth ₹20,000 Cr+, manages a team of 8 bankers and holds senior relationships across consumer and industrial sectors.",
    weak: "Finance professional interested in investment banking with strong analytical skills.",
    tip: "Many IB CVs skip the summary entirely. If you include one, make it a single line with deal count and aggregate deal value.",
  },
  {
    slug: 'scrum-master',
    fresher: "Certified ScrumMaster (CSM) with 2 years as a business analyst on Agile teams. Facilitated sprint ceremonies for a 7-person team while the Scrum Master was on leave, and introduced a definition of done that reduced sprint spill-over. Skilled in Jira, Confluence and stakeholder communication.",
    experienced: "Scrum Master with 6 years coaching Agile teams in fintech and SaaS. Support 3 teams of 25 engineers, improved sprint predictability from 65% to 88%, and reduced cycle time by 30% by visualising work and limiting WIP. PSM II and SAFe certified.",
    senior: "Agile Coach / Release Train Engineer with 12 years leading Agile transformations. Coached 15 teams and 4 release trains in a SAFe implementation for a large bank, and trained 200+ staff in Agile practices. Experienced in portfolio Kanban, metrics and leadership coaching.",
    weak: "Scrum Master with good knowledge of Agile and Scrum and strong communication skills.",
    tip: "Show a team-level improvement (predictability, cycle time, delivery) — Scrum Masters are judged by how teams improved under them.",
  },
  {
    slug: 'business-development-manager',
    fresher: "Business graduate with 2 years in inside sales for a B2B SaaS company. Generated 120+ qualified meetings a quarter through outbound email and LinkedIn, contributing ₹1.2 Cr to pipeline. Skilled in prospecting, HubSpot and discovery calls; seeking a business development role.",
    experienced: "Business Development Manager with 6 years in IT services and SaaS. Built new-logo pipeline across BFSI and retail, closing ₹6 Cr in first-year contracts and opening 3 enterprise accounts. Experienced in consultative selling, proposal writing, Salesforce and partner-led deals.",
    senior: "Director of Business Development with 13 years driving growth in India and international markets. Built a new vertical from zero to ₹45 Cr in revenue in four years, leads a team of 9 and owns strategic alliances with 2 global partners.",
    weak: "Business development professional with excellent networking skills and a go-getter attitude.",
    tip: "Show pipeline created and revenue closed separately — BD roles are judged on both opening doors and converting them.",
  },
  {
    slug: 'network-engineer',
    fresher: "CCNA-certified network engineer with a 6-month internship in a network operations centre. Configured VLANs, OSPF and ACLs in labs and handled L1 troubleshooting for a 500-user campus network. Familiar with Cisco IOS, Wireshark and Linux; seeking a junior network engineer role.",
    experienced: "Network Engineer with 5 years managing enterprise LAN/WAN for a multi-site company. Supported 25 branch offices, migrated MPLS links to SD-WAN, cut connectivity costs by 30% and maintained 99.9% uptime. CCNP certified; experienced with Cisco, Fortinet firewalls and network monitoring.",
    senior: "Senior Network Architect with 12 years designing data centre and campus networks. Led the network design for a 3-site data centre build, owns network security standards and manages a team of 6 engineers. Experienced in BGP, SD-WAN, NAC and vendor management.",
    weak: "Network engineer with knowledge of routing, switching and firewalls.",
    tip: "Name your certifications (CCNA, CCNP) and the size of the network you ran — both are first-pass filters for network roles.",
  },
  {
    slug: 'logistics-manager',
    fresher: "BBA (Logistics) graduate with a management trainee programme at a 3PL company. Tracked daily shipments for 3 key clients and reduced delayed deliveries by 12% by flagging exceptions early. Skilled in Excel, WMS basics and transporter coordination; seeking a logistics executive role.",
    experienced: "Logistics Manager with 7 years managing transportation and warehousing for FMCG distribution. Run a network of 6 warehouses and 80 transporters, improved on-time delivery to 96%, and cut freight cost per tonne by 14% through route optimisation. Experienced with SAP, TMS and GST e-way bill compliance.",
    senior: "Head of Logistics with 14 years in national and export logistics. Owns a ₹120 Cr annual logistics budget, set up regional mother hubs and led a 3PL tender that saved ₹9 Cr a year. Leads a team of 35 across planning, transport and warehousing.",
    weak: "Logistics professional with experience in transportation and warehouse management.",
    tip: "Use cost per unit and on-time delivery rates — logistics hiring managers compare candidates on exactly these numbers.",
  },
  {
    slug: 'interior-designer',
    fresher: "Interior designer with a B.Des and an internship at a residential design studio. Prepared working drawings, 3D renders and material boards for 6 apartment projects. Skilled in AutoCAD, SketchUp, V-Ray and space planning; seeking a junior interior designer role.",
    experienced: "Interior Designer with 6 years designing residential and office interiors. Delivered 40+ projects from concept to handover, including a 25,000 sq ft office fit-out completed within budget and 2 weeks early. Strong in AutoCAD, SketchUp, 3ds Max, BOQ preparation and vendor coordination.",
    senior: "Principal Interior Designer with 13 years leading hospitality and commercial interiors. Leads a studio team of 8, delivered projects for hotel and retail chains across 5 cities, and manages client relationships from pitch to handover. Experienced in project costing and turnkey execution.",
    weak: "Creative interior designer with a passion for designing beautiful spaces.",
    tip: "Mention project types, sizes and one on-budget or on-time delivery — clients and studios want proof you can execute, not just design.",
  },
  {
    slug: 'pharmacist',
    fresher: "Registered pharmacist with a B.Pharm and a 6-month internship at a hospital pharmacy. Dispensed 150+ prescriptions a day under supervision, maintained Schedule H records and counselled patients on dosage. Familiar with pharmacy software and inventory management; seeking a pharmacist role.",
    experienced: "Clinical Pharmacist with 5 years at a 300-bed multispeciality hospital. Review medication charts across ICU and medicine wards, identified and resolved 400+ drug interactions a year, and helped cut medication errors through a double-check protocol. Experienced in formulary management and NABH documentation.",
    senior: "Pharmacy Manager with 12 years managing hospital and retail pharmacy operations. Leads 20 pharmacists across 3 hospital sites, reduced inventory expiry losses by 35% and led the pharmacy chapter for NABH reaccreditation. Experienced in procurement, compliance and staff training.",
    weak: "Pharmacist with knowledge of medicines looking for a job in a pharmacy or hospital.",
    tip: "Name your setting (hospital, retail, industry, regulatory) and registration status — pharmacy roles split sharply by setting.",
  },
  {
    slug: 'embedded-systems-engineer',
    fresher: "Embedded systems engineer with a B.Tech in ECE and projects in C on ARM Cortex-M microcontrollers. Built an IoT soil-moisture monitor with STM32, FreeRTOS and MQTT, running 6 months on a single battery. Familiar with SPI, I2C, UART and oscilloscope debugging.",
    experienced: "Embedded Software Engineer with 5 years developing firmware for automotive and industrial products. Wrote CAN-based ECU firmware in C following MISRA guidelines, and cut boot time by 40%. Experienced with FreeRTOS, AUTOSAR basics, bootloaders and hardware bring-up.",
    senior: "Senior Embedded Architect with 12 years building firmware for automotive and medical devices. Leads a team of 8, owns the firmware architecture for a product line shipped in 1M+ units, and led ISO 26262 compliance activities. Strong in RTOS, low-power design and safety-critical systems.",
    weak: "Embedded engineer with knowledge of C, C++, microcontrollers and electronics.",
    tip: "Name your microcontroller families, RTOS and protocols — embedded JDs are keyword-specific and ATS filters match them exactly.",
  },
  {
    slug: 'ai-engineer',
    fresher: "AI engineer with a B.Tech in CSE and projects building LLM applications. Built a retrieval-augmented chatbot over 2,000 university documents with embeddings, a vector database and evaluation tests, cutting wrong answers by half versus a plain prompt. Skilled in Python, PyTorch basics, FastAPI and prompt engineering.",
    experienced: "AI Engineer with 4 years building production ML and LLM features. Shipped a RAG-based support assistant that resolves 35% of tickets without human handoff, with guardrails, evaluation pipelines and cost monitoring. Experienced with Python, LangChain, vector databases, fine-tuning and cloud deployment.",
    senior: "Lead AI Engineer with 10 years in ML and applied AI. Leads a team of 7 building LLM-powered products, set up the company's model evaluation and safety review process, and cut inference costs by 45% through model routing and caching. Experienced in AI product strategy and responsible AI governance.",
    weak: "AI engineer with knowledge of AI, ML, deep learning, generative AI, LLMs and ChatGPT.",
    tip: "Describe what you shipped and how you evaluated it — AI hiring managers look for evaluation and production discipline, not tool lists.",
  },
];

export const resumeSummaryMap: Record<string, RoleSummaryExamples> = Object.fromEntries(
  data.map((d) => [d.slug, d]),
);

/** Only roles that exist in roleData AND have hand-written summaries. */
export const resumeSummaryRoleSlugs: string[] = roles
  .map((r) => r.slug)
  .filter((slug) => slug in resumeSummaryMap);

export interface RoleSummaryPage {
  role: RoleData;
  examples: RoleSummaryExamples;
}

export function getRoleSummaryPage(slug: string): RoleSummaryPage | null {
  const role = roleMap.get(slug);
  const examples = resumeSummaryMap[slug];
  if (!role || !examples) return null;
  return { role, examples };
}

export function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}
