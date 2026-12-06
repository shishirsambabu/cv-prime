// Role-specific "skills for resume" content powering /skills-for-resume/[role].
// Only roles with hand-written, role-unique content are listed here — do not
// auto-generate entries from roleData.keySkills (that would create thin,
// near-duplicate pages of /resume-examples/[role]).

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface SoftSkillProof {
  skill: string;
  howToShow: string;
}

export interface SkillToDrop {
  skill: string;
  reason: string;
}

export interface RoleSkills {
  slug: string; // must exist in lib/roleData.ts roleSlugs
  displayTitle: string;
  intro: string;
  skillGroups: SkillGroup[];
  softSkills: SoftSkillProof[];
  proofBullets: string[];
  skillsToDrop: SkillToDrop[];
  sampleSkillsSection: string[];
  faqs: Array<{ q: string; a: string }>;
}

export const roleSkills: RoleSkills[] = [
  {
    slug: 'software-engineer',
    displayTitle: 'Software Engineer',
    intro:
      'Software engineer job descriptions are screened almost entirely on named technologies: languages, frameworks, cloud platforms, and engineering practices. Recruiters then check whether your experience bullets actually prove those skills in production.',
    skillGroups: [
      { category: 'Languages', skills: ['Java', 'Python', 'JavaScript', 'TypeScript', 'Go', 'C++', 'SQL'] },
      { category: 'Frameworks', skills: ['Spring Boot', 'Node.js', 'React', 'Django', 'FastAPI', 'Express'] },
      { category: 'Cloud & infrastructure', skills: ['AWS', 'GCP', 'Azure', 'Docker', 'Kubernetes', 'Terraform'] },
      { category: 'Data stores', skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Kafka', 'Elasticsearch'] },
      { category: 'Practices', skills: ['System Design', 'REST APIs', 'Microservices', 'CI/CD', 'Unit Testing', 'Code Review'] },
    ],
    softSkills: [
      { skill: 'Technical communication', howToShow: 'Mention design docs or RFCs you wrote and who approved them.' },
      { skill: 'Mentoring', howToShow: 'State how many engineers you onboarded or reviewed code for.' },
      { skill: 'Ownership', howToShow: 'Describe an on-call incident you resolved and the fix you shipped afterwards.' },
    ],
    proofBullets: [
      'Designed and shipped a Spring Boot payments microservice on AWS ECS handling peak festive-sale traffic with zero downtime.',
      'Cut p95 API latency from 820 ms to 310 ms by adding Redis caching and rewriting two N+1 PostgreSQL queries.',
      'Set up GitHub Actions CI/CD with automated unit and integration tests, reducing release time from a day to under an hour.',
    ],
    skillsToDrop: [
      { skill: 'MS Office', reason: 'Assumed for every engineer; it takes the place of a keyword the ATS is actually screening for.' },
      { skill: 'HTML/CSS (for backend roles)', reason: 'Signals junior level when listed first on a backend or platform CV.' },
      { skill: 'Skill-level bars or star ratings', reason: 'ATS parsers cannot read them and recruiters do not trust self-ratings.' },
    ],
    sampleSkillsSection: [
      'Languages: Java, Python, TypeScript, SQL',
      'Frameworks: Spring Boot, Node.js, React',
      'Cloud & DevOps: AWS (EC2, ECS, S3, Lambda), Docker, Kubernetes, GitHub Actions',
      'Data: PostgreSQL, Redis, Kafka',
      'Practices: System Design, Microservices, REST APIs, TDD',
    ],
    faqs: [
      { q: 'How many technical skills should a software engineer list?', a: 'Around 12–20, grouped into categories such as Languages, Frameworks, Cloud, and Data. List only technologies you could be interviewed on — every skill on the page is fair game in a technical round.' },
      { q: 'Should I list DSA or competitive programming as a skill?', a: 'Not as a bare skill. Instead, put your LeetCode, Codeforces, or CodeChef rating or contest rank in a Projects or Achievements line. For freshers targeting product companies, that line carries real weight.' },
      { q: 'Should I order skills by proficiency or by job description?', a: 'By job description. Put the technologies named in the JD first within each category, as long as you genuinely know them. Recruiters skim the first two or three items in each group.' },
    ],
  },
  {
    slug: 'data-analyst',
    displayTitle: 'Data Analyst',
    intro:
      'Data analyst roles are filtered on a small, predictable core: SQL, a spreadsheet tool, a BI tool, and usually Python or R. What separates shortlisted CVs is evidence that the analysis changed a business decision.',
    skillGroups: [
      { category: 'Querying & languages', skills: ['SQL', 'Python (pandas, NumPy)', 'R'] },
      { category: 'BI & visualisation', skills: ['Power BI', 'Tableau', 'Looker Studio', 'Excel dashboards'] },
      { category: 'Spreadsheets', skills: ['Advanced Excel', 'Pivot Tables', 'Power Query', 'XLOOKUP', 'Google Sheets'] },
      { category: 'Analytics methods', skills: ['A/B Testing', 'Cohort Analysis', 'Funnel Analysis', 'Descriptive Statistics', 'Regression'] },
      { category: 'Data platforms', skills: ['BigQuery', 'Snowflake', 'Redshift', 'Google Analytics 4', 'dbt'] },
    ],
    softSkills: [
      { skill: 'Data storytelling', howToShow: 'Name the audience you presented to and the decision that followed.' },
      { skill: 'Stakeholder management', howToShow: 'Mention which teams (sales, ops, finance) used your dashboards weekly.' },
      { skill: 'Business acumen', howToShow: 'Tie each analysis to revenue, cost, or retention — not just “insights”.' },
    ],
    proofBullets: [
      'Built a Power BI sales dashboard on top of SQL Server used by 40 regional managers, replacing six manual Excel reports.',
      'Ran a cohort analysis in SQL and Python that identified a week-2 drop-off, leading to an onboarding change that lifted retention.',
      'Automated a weekly MIS report with Power Query, saving the finance team roughly 8 hours a week.',
    ],
    skillsToDrop: [
      { skill: '“Data entry”', reason: 'Positions you as an operator rather than an analyst.' },
      { skill: 'Basic Excel', reason: 'Name the functions instead — “Pivot Tables, Power Query, XLOOKUP” matches JDs; “basic Excel” matches nothing.' },
      { skill: 'Every Python library you have imported', reason: 'Keep pandas and NumPy; list ML libraries only if the JD asks for modelling.' },
    ],
    sampleSkillsSection: [
      'Querying: SQL (joins, CTEs, window functions), Python (pandas, NumPy)',
      'BI & Reporting: Power BI (DAX), Tableau, Looker Studio',
      'Excel: Pivot Tables, Power Query, XLOOKUP, dashboards',
      'Methods: A/B Testing, Cohort & Funnel Analysis, Descriptive Statistics',
      'Platforms: BigQuery, Google Analytics 4',
    ],
    faqs: [
      { q: 'Is SQL enough to get a data analyst job?', a: 'SQL is the single most screened skill, but most JDs pair it with a BI tool (Power BI or Tableau) and advanced Excel. Python is increasingly expected at product companies and is a strong differentiator at service companies.' },
      { q: 'Should I list Power BI and Tableau both?', a: 'List both only if you have built something real in each. Otherwise list the one you know and mirror the JD — many Indian enterprises standardise on Power BI, while many startups use Tableau, Metabase, or Looker Studio.' },
      { q: 'Do certifications count as skills?', a: 'Put certifications (Google Data Analytics, Microsoft PL-300) in their own Certifications section. In the Skills section, list the underlying tools so the ATS can match them.' },
    ],
  },
  {
    slug: 'product-manager',
    displayTitle: 'Product Manager',
    intro:
      'Product manager CVs are screened for a mix of analytical tools, discovery methods, and delivery frameworks. Because PM skills are hard to verify from a list, recruiters weigh the metrics in your bullets far more than the skills section itself.',
    skillGroups: [
      { category: 'Product craft', skills: ['Product Strategy', 'Roadmapping', 'Prioritisation (RICE, MoSCoW)', 'PRDs', 'Go-to-Market'] },
      { category: 'Discovery & research', skills: ['User Interviews', 'Usability Testing', 'Jobs-to-be-Done', 'Competitive Analysis'] },
      { category: 'Analytics', skills: ['SQL', 'Mixpanel', 'Amplitude', 'Google Analytics 4', 'A/B Testing', 'Funnel Analysis'] },
      { category: 'Delivery', skills: ['Agile / Scrum', 'Jira', 'Confluence', 'OKRs', 'Sprint Planning'] },
      { category: 'Design collaboration', skills: ['Figma', 'Wireframing', 'Prototyping'] },
    ],
    softSkills: [
      { skill: 'Stakeholder alignment', howToShow: 'Name the functions (engineering, sales, legal) you aligned on a launch.' },
      { skill: 'Decision-making under ambiguity', howToShow: 'Describe a feature you chose not to build and the data behind it.' },
      { skill: 'Executive communication', howToShow: 'Mention quarterly roadmap reviews you presented to leadership.' },
    ],
    proofBullets: [
      'Owned the checkout roadmap for a 2M-MAU app; an A/B-tested one-page checkout raised conversion by 9%.',
      'Ran 25 user interviews and a Mixpanel funnel study that reprioritised the Q3 roadmap toward repeat-purchase features.',
      'Wrote PRDs and ran sprint planning for a squad of 8 engineers and 2 designers across three releases.',
    ],
    skillsToDrop: [
      { skill: '“Visionary” or “strategic thinker”', reason: 'Self-descriptions without evidence; show the strategy in a bullet instead.' },
      { skill: 'Programming languages you no longer use', reason: 'Unless the role is technical PM, old Java or C++ distracts from product skills.' },
      { skill: 'Every Atlassian product', reason: 'Jira is enough; Trello, Asana, and Monday rarely move a shortlist.' },
    ],
    sampleSkillsSection: [
      'Product: Strategy, Roadmapping, PRDs, RICE prioritisation, Go-to-Market',
      'Discovery: User Interviews, Usability Testing, Jobs-to-be-Done',
      'Analytics: SQL, Mixpanel, Amplitude, A/B Testing',
      'Delivery: Agile/Scrum, Jira, Confluence, OKRs',
      'Design: Figma, Wireframing',
    ],
    faqs: [
      { q: 'Do product managers need SQL on their resume?', a: 'At most Indian product companies, yes. Writing your own queries to size problems or check experiment results is a strong signal. List it only if you can write joins and aggregations without help.' },
      { q: 'Should an APM resume list frameworks like RICE or JTBD?', a: 'Yes, briefly — they show you know the vocabulary. But pair them with a bullet that applies the framework to a real decision, otherwise they read as buzzwords.' },
      { q: 'How technical should a PM skills section be?', a: 'Match the JD. A technical PM or platform PM role should show APIs, system design basics, and cloud familiarity. A growth or consumer PM role should lead with analytics and experimentation.' },
    ],
  },
  {
    slug: 'marketing-manager',
    displayTitle: 'Marketing Manager',
    intro:
      'Marketing manager roles split into performance, brand, and content tracks, and each JD screens for different tools. A strong skills section names the specific ad platforms, analytics tools, and channels you have managed budgets on.',
    skillGroups: [
      { category: 'Performance marketing', skills: ['Google Ads', 'Meta Ads', 'LinkedIn Ads', 'Programmatic', 'Budget Management'] },
      { category: 'SEO & content', skills: ['SEO', 'Content Strategy', 'Google Search Console', 'Ahrefs', 'SEMrush'] },
      { category: 'Analytics', skills: ['Google Analytics 4', 'Google Tag Manager', 'Attribution', 'CAC / LTV', 'CRO'] },
      { category: 'CRM & automation', skills: ['HubSpot', 'Salesforce', 'MoEngage', 'CleverTap', 'Email Marketing'] },
      { category: 'Brand', skills: ['Brand Positioning', 'Campaign Planning', 'Influencer Marketing', 'Agency Management'] },
    ],
    softSkills: [
      { skill: 'Team leadership', howToShow: 'State team size and the agencies or freelancers you managed.' },
      { skill: 'Commercial thinking', howToShow: 'Report results in revenue, CAC, or ROAS — not impressions.' },
      { skill: 'Cross-functional coordination', howToShow: 'Mention launches run jointly with sales or product teams.' },
    ],
    proofBullets: [
      'Managed a ₹1.2 Cr annual Google and Meta Ads budget, cutting blended CAC by 22% through audience and creative testing.',
      'Grew organic sign-ups 3x in 12 months by rebuilding the content calendar around high-intent keyword clusters.',
      'Set up GA4 and GTM event tracking across web and app, giving the team its first reliable channel-level attribution.',
    ],
    skillsToDrop: [
      { skill: '“Social media” (alone)', reason: 'Too vague — name the platforms and what you did on them (paid, organic, community).' },
      { skill: 'Canva as a headline skill', reason: 'Useful, but listing it first undersells a manager-level profile.' },
      { skill: 'Universal Analytics', reason: 'Sunset by Google; list GA4 instead.' },
    ],
    sampleSkillsSection: [
      'Performance: Google Ads, Meta Ads, LinkedIn Ads, budget ownership up to ₹1 Cr+',
      'Analytics: GA4, Google Tag Manager, Looker Studio, CAC/LTV modelling',
      'SEO & Content: Technical SEO, Ahrefs, Search Console, content strategy',
      'Automation: HubSpot, MoEngage, email & push lifecycle campaigns',
      'Brand: Positioning, campaign planning, agency management',
    ],
    faqs: [
      { q: 'Should a marketing manager list budget size as a skill?', a: 'Put budget size inside a bullet or your summary rather than in the skills list. It is one of the clearest seniority signals recruiters look for in performance marketing roles.' },
      { q: 'How do I show both brand and performance skills?', a: 'Use separate skill groups and lead with whichever the JD emphasises. Hybrid profiles are valued at startups; larger FMCG and consumer brands usually hire for one track.' },
      { q: 'Are marketing certifications worth listing?', a: 'Google Ads and HubSpot certifications are worth a line in Certifications, especially early in your career. They help ATS matching but rarely outweigh campaign results.' },
    ],
  },
  {
    slug: 'hr-manager',
    displayTitle: 'HR Manager',
    intro:
      'HR manager JDs in India screen for HRMS platforms, statutory compliance knowledge, and the specific HR function — talent acquisition, HRBP, or compensation. Recruiters look for scale: headcount supported and hires closed.',
    skillGroups: [
      { category: 'HR functions', skills: ['Talent Acquisition', 'HR Business Partnering', 'Performance Management', 'Employee Engagement', 'L&D'] },
      { category: 'Compensation', skills: ['Payroll Processing', 'Compensation & Benefits', 'Salary Benchmarking', 'Appraisal Cycles'] },
      { category: 'Compliance (India)', skills: ['Labour Codes', 'PF / ESIC', 'Gratuity', 'POSH Act', 'Shops & Establishments Act'] },
      { category: 'HR technology', skills: ['Darwinbox', 'Keka', 'Workday', 'SAP SuccessFactors', 'greytHR', 'Zoho People'] },
      { category: 'Sourcing', skills: ['Naukri RMS', 'LinkedIn Recruiter', 'Boolean Search', 'Campus Hiring'] },
    ],
    softSkills: [
      { skill: 'Conflict resolution', howToShow: 'Mention grievance or disciplinary cases handled and how they closed.' },
      { skill: 'Change management', howToShow: 'Describe a policy or HRMS rollout and its adoption rate.' },
      { skill: 'Confidentiality', howToShow: 'Reference POSH committee membership or investigations handled.' },
    ],
    proofBullets: [
      'Led end-to-end hiring for 120 roles in a year across tech and sales, reducing average time-to-hire from 45 to 30 days.',
      'Migrated a 600-employee company from spreadsheets to Darwinbox, covering attendance, leave, and appraisal workflows.',
      'Ran the annual appraisal cycle and redesigned the bell-curve policy after an attrition review with leadership.',
    ],
    skillsToDrop: [
      { skill: '“People person”', reason: 'A cliché for HR profiles; show engagement or retention results instead.' },
      { skill: 'Generic “MS Office”', reason: 'Name advanced Excel only if you build HR dashboards or payroll sheets in it.' },
      { skill: 'Outdated HRMS you used years ago', reason: 'List current platforms first; older ones only if the JD names them.' },
    ],
    sampleSkillsSection: [
      'HR Functions: Talent Acquisition, HRBP, Performance Management, Employee Engagement',
      'Compensation: Payroll, C&B benchmarking, appraisal cycles',
      'Compliance: Labour Codes, PF/ESIC, Gratuity, POSH',
      'HR Tech: Darwinbox, Keka, SAP SuccessFactors',
      'Sourcing: Naukri RMS, LinkedIn Recruiter, campus hiring',
    ],
    faqs: [
      { q: 'Should an HR manager list labour law knowledge?', a: 'Yes. Indian employers value statutory compliance — PF, ESIC, gratuity, POSH, and the new labour codes. Name the specific acts rather than writing “labour law knowledge”.' },
      { q: 'Generalist or specialist skills — which to highlight?', a: 'Mirror the JD title. An “HRBP” role wants partnering, org design, and engagement; a “TA Manager” role wants sourcing channels, hiring volume, and time-to-hire.' },
      { q: 'Does SHRM or CIPD certification matter in India?', a: 'It helps at MNCs and GCCs, less so at Indian SMEs. List it under Certifications; it does not replace demonstrated HRMS and compliance experience.' },
    ],
  },
  {
    slug: 'finance-analyst',
    displayTitle: 'Finance Analyst',
    intro:
      'Finance analyst CVs are screened on modelling ability, accounting standards, and ERP systems. Recruiters at banks, GCCs, and corporates look for named techniques (DCF, variance analysis) rather than generic “financial skills”.',
    skillGroups: [
      { category: 'Modelling & valuation', skills: ['Financial Modelling', 'DCF', 'Comparable Company Analysis', 'Scenario Analysis', 'Sensitivity Analysis'] },
      { category: 'FP&A', skills: ['Budgeting', 'Forecasting', 'Variance Analysis', 'MIS Reporting', 'Cost Analysis'] },
      { category: 'Accounting & standards', skills: ['Ind AS', 'IFRS', 'GAAP', 'Month-end Close', 'Reconciliation'] },
      { category: 'Tools', skills: ['Advanced Excel', 'Power BI', 'SAP FICO', 'Oracle Financials', 'Tally Prime'] },
      { category: 'Data', skills: ['SQL', 'Python (pandas)', 'VBA'] },
    ],
    softSkills: [
      { skill: 'Business partnering', howToShow: 'Name the business unit you supported and the decision your model informed.' },
      { skill: 'Attention to detail', howToShow: 'Mention audits or closes delivered without adjustments.' },
      { skill: 'Executive reporting', howToShow: 'Reference board or CFO packs you prepared.' },
    ],
    proofBullets: [
      'Built a three-statement model and DCF for a ₹40 Cr capex proposal reviewed by the CFO and approved by the board.',
      'Delivered monthly variance analysis for four business units, flagging a recurring logistics overspend worth ₹1.1 Cr annually.',
      'Automated the month-end MIS pack in Power BI, cutting preparation time from three days to one.',
    ],
    skillsToDrop: [
      { skill: '“Good with numbers”', reason: 'Name the techniques: DCF, variance analysis, forecasting.' },
      { skill: 'Basic Tally for corporate FP&A roles', reason: 'Signals bookkeeping; lead with SAP/Oracle and modelling instead.' },
      { skill: 'Unrelated certifications', reason: 'Keep CFA, FRM, or CA progress; drop short generic online certificates.' },
    ],
    sampleSkillsSection: [
      'Modelling: Three-statement models, DCF, comps, scenario & sensitivity analysis',
      'FP&A: Budgeting, rolling forecasts, variance analysis, MIS',
      'Standards: Ind AS, IFRS',
      'Tools: Advanced Excel (Power Query, VBA), Power BI, SAP FICO',
      'Data: SQL',
    ],
    faqs: [
      { q: 'Is Excel still the top skill for finance analysts?', a: 'Yes — but describe it precisely. “Advanced Excel (financial modelling, Power Query, VBA)” matches far more JDs than “Excel”. Power BI and SQL are now common secondary requirements.' },
      { q: 'Should I list CFA levels as a skill?', a: 'List CFA progress under Certifications (for example, “CFA Level II candidate”). In the Skills section, list the techniques it covers that the JD mentions, such as valuation or portfolio analysis.' },
      { q: 'What skills do GCC finance roles look for?', a: 'Global capability centres typically screen for IFRS or US GAAP, SAP or Oracle, month-end close, and reconciliation experience, often alongside Power BI.' },
    ],
  },
  {
    slug: 'business-analyst',
    displayTitle: 'Business Analyst',
    intro:
      'Business analyst JDs blend requirements engineering with data skills. IT services firms screen for documentation and Agile artefacts; product companies and consultancies screen harder for SQL and analytics.',
    skillGroups: [
      { category: 'Requirements', skills: ['Requirements Gathering', 'BRD', 'FRD', 'User Stories', 'Acceptance Criteria', 'Use Cases'] },
      { category: 'Process', skills: ['Process Mapping', 'BPMN', 'Gap Analysis', 'Root Cause Analysis', 'UAT'] },
      { category: 'Data', skills: ['SQL', 'Advanced Excel', 'Power BI', 'Tableau'] },
      { category: 'Delivery', skills: ['Agile / Scrum', 'Jira', 'Confluence', 'Backlog Grooming'] },
      { category: 'Modelling tools', skills: ['Visio', 'Lucidchart', 'Draw.io', 'Balsamiq'] },
    ],
    softSkills: [
      { skill: 'Stakeholder elicitation', howToShow: 'State how many stakeholders or workshops you ran to gather requirements.' },
      { skill: 'Translating business to tech', howToShow: 'Describe a requirement you turned into user stories that shipped.' },
      { skill: 'Facilitation', howToShow: 'Mention UAT sessions or sprint reviews you led.' },
    ],
    proofBullets: [
      'Ran 12 requirement workshops with operations and finance users to produce the BRD for a loan-origination system rebuild.',
      'Mapped the as-is claims process in BPMN and identified three manual hand-offs, cutting processing time by 35%.',
      'Wrote and groomed 150+ user stories with acceptance criteria in Jira across four sprints, and coordinated UAT sign-off.',
    ],
    skillsToDrop: [
      { skill: '“Analytical skills”', reason: 'Every BA claims it; replace with SQL, gap analysis, or root cause analysis.' },
      { skill: 'Long lists of diagram tools', reason: 'One or two (Visio, Lucidchart) are enough.' },
      { skill: 'Methodologies you have not used', reason: 'Listing SAFe or Six Sigma without experience is easy to expose in interview.' },
    ],
    sampleSkillsSection: [
      'Requirements: BRD, FRD, user stories, acceptance criteria, use cases',
      'Process: BPMN, gap analysis, root cause analysis, UAT',
      'Data: SQL, Advanced Excel, Power BI',
      'Delivery: Agile/Scrum, Jira, Confluence',
      'Tools: Visio, Lucidchart, Balsamiq',
    ],
    faqs: [
      { q: 'Do business analysts need SQL?', a: 'Increasingly, yes. Many BA JDs at product companies and banks list SQL as mandatory. Even in IT services, writing your own queries to validate requirements is a strong differentiator.' },
      { q: 'Is CBAP or ECBA worth listing?', a: 'They help with ATS matching at IT services companies and some banks. List them under Certifications and keep the Skills section focused on tools and techniques.' },
      { q: 'How is a BA skills section different from a data analyst’s?', a: 'A BA leads with requirements and process skills (BRD, user stories, BPMN), with data tools second. A data analyst leads with SQL, BI tools, and statistics.' },
    ],
  },
  {
    slug: 'data-scientist',
    displayTitle: 'Data Scientist',
    intro:
      'Data scientist CVs are screened on modelling depth, the ML stack, and increasingly on deployment and LLM experience. Recruiters want to see which models reached production and what metric they moved.',
    skillGroups: [
      { category: 'Languages', skills: ['Python', 'SQL', 'R'] },
      { category: 'Machine learning', skills: ['scikit-learn', 'XGBoost', 'LightGBM', 'Time-Series Forecasting', 'Recommendation Systems', 'NLP'] },
      { category: 'Deep learning & GenAI', skills: ['PyTorch', 'TensorFlow', 'Hugging Face Transformers', 'LLM Fine-tuning', 'RAG'] },
      { category: 'Statistics', skills: ['Hypothesis Testing', 'Experiment Design', 'Bayesian Methods', 'Causal Inference'] },
      { category: 'MLOps & data', skills: ['MLflow', 'Docker', 'Airflow', 'Spark', 'AWS SageMaker', 'Databricks'] },
    ],
    softSkills: [
      { skill: 'Problem framing', howToShow: 'Describe how you turned a business question into a modelling task.' },
      { skill: 'Communicating uncertainty', howToShow: 'Mention presenting model trade-offs to non-technical stakeholders.' },
      { skill: 'Collaboration with engineering', howToShow: 'State how you handed models to production teams.' },
    ],
    proofBullets: [
      'Built an XGBoost churn model deployed via SageMaker that let retention teams target the top-risk decile, reducing churn by 6%.',
      'Designed and analysed 20+ A/B tests with CUPED variance reduction, shortening experiment runtime by about a third.',
      'Shipped a RAG-based support assistant using Hugging Face embeddings, deflecting a measurable share of tier-1 tickets.',
    ],
    skillsToDrop: [
      { skill: 'Every algorithm name you studied', reason: 'Listing “Linear Regression, Logistic Regression, KNN, SVM…” reads like a syllabus, not experience.' },
      { skill: 'Kaggle courses as skills', reason: 'Show a competition rank or project instead.' },
      { skill: 'Tools without context', reason: 'If a library appears in skills, it should appear in at least one bullet.' },
    ],
    sampleSkillsSection: [
      'Languages: Python, SQL',
      'ML: scikit-learn, XGBoost, time-series forecasting, recommendation systems',
      'Deep Learning & GenAI: PyTorch, Hugging Face, RAG, LLM evaluation',
      'Statistics: Experiment design, hypothesis testing, causal inference',
      'MLOps: MLflow, Docker, Airflow, AWS SageMaker',
    ],
    faqs: [
      { q: 'Should a data scientist resume mention LLMs and GenAI?', a: 'If you have built something with them, yes — RAG, fine-tuning, and LLM evaluation now appear in many data science JDs. Do not list GenAI skills you have only read about; interviewers probe them closely.' },
      { q: 'How important is deployment experience?', a: 'Very. Many Indian product companies expect data scientists to ship models, not just notebooks. Docker, an orchestration tool, and one cloud ML platform make a CV noticeably stronger.' },
      { q: 'Should I include research papers?', a: 'Yes, in a Publications section, especially for research-heavy roles. Keep the Skills section for tools and techniques.' },
    ],
  },
  {
    slug: 'devops-engineer',
    displayTitle: 'DevOps Engineer',
    intro:
      'DevOps and SRE roles are screened on a dense set of tooling keywords: cloud provider, container orchestration, infrastructure-as-code, CI/CD, and observability. Reliability metrics in your bullets are what convert the shortlist into an interview.',
    skillGroups: [
      { category: 'Cloud', skills: ['AWS', 'Azure', 'GCP', 'VPC / Networking', 'IAM'] },
      { category: 'Containers', skills: ['Docker', 'Kubernetes', 'Helm', 'EKS', 'AKS', 'GKE'] },
      { category: 'Infrastructure as code', skills: ['Terraform', 'Ansible', 'CloudFormation', 'Pulumi'] },
      { category: 'CI/CD', skills: ['Jenkins', 'GitHub Actions', 'GitLab CI', 'Argo CD', 'GitOps'] },
      { category: 'Observability & scripting', skills: ['Prometheus', 'Grafana', 'ELK Stack', 'Datadog', 'Linux', 'Bash', 'Python'] },
    ],
    softSkills: [
      { skill: 'Incident leadership', howToShow: 'Mention incidents you led and the postmortem actions you shipped.' },
      { skill: 'Developer enablement', howToShow: 'State how many teams adopted your pipelines or platform.' },
      { skill: 'Cost awareness', howToShow: 'Report cloud savings in rupees or percentage.' },
    ],
    proofBullets: [
      'Migrated 40 services from EC2 to EKS with Helm and Argo CD, cutting deployment time from 45 minutes to under 10.',
      'Codified all AWS infrastructure in Terraform modules, eliminating console drift across three environments.',
      'Introduced Prometheus and Grafana alerting with SLOs, improving monthly uptime from 99.5% to 99.95%.',
    ],
    skillsToDrop: [
      { skill: 'Every AWS service name', reason: 'Group them under AWS (EC2, EKS, RDS, S3) rather than listing 25 services.' },
      { skill: 'Legacy tools without context', reason: 'Nagios or Puppet are fine if the JD asks; otherwise they date your profile.' },
      { skill: '“Troubleshooting”', reason: 'Implied for DevOps; show it with an incident bullet instead.' },
    ],
    sampleSkillsSection: [
      'Cloud: AWS (EC2, EKS, RDS, S3, IAM), Azure',
      'Containers: Docker, Kubernetes, Helm',
      'IaC: Terraform, Ansible',
      'CI/CD: GitHub Actions, Jenkins, Argo CD',
      'Observability: Prometheus, Grafana, ELK; Scripting: Bash, Python',
    ],
    faqs: [
      { q: 'Which cloud should a DevOps engineer lead with?', a: 'Lead with the cloud named in the JD. AWS appears most often in Indian DevOps JDs, with Azure common at enterprises and GCCs. Do not claim equal depth in all three unless it is true.' },
      { q: 'Are Kubernetes certifications (CKA/CKAD) worth it?', a: 'They are recognised by recruiters and help ATS matching. List them under Certifications alongside AWS or Azure certifications.' },
      { q: 'Should SRE and DevOps resumes differ?', a: 'Yes. SRE roles weigh SLOs, incident response, and reliability engineering more heavily; DevOps roles weigh CI/CD and infrastructure automation. Reorder your skill groups to match.' },
    ],
  },
  {
    slug: 'sales-executive',
    displayTitle: 'Sales Executive',
    intro:
      'Sales executive roles are judged on numbers first and skills second. The skills section should still name the sales motion (B2B, B2C, inside sales, field sales), the CRM, and the techniques recruiters screen for.',
    skillGroups: [
      { category: 'Sales motion', skills: ['B2B Sales', 'B2C Sales', 'Inside Sales', 'Field Sales', 'Channel Sales'] },
      { category: 'Pipeline', skills: ['Lead Generation', 'Cold Calling', 'Prospecting', 'Pipeline Management', 'Follow-ups'] },
      { category: 'Closing', skills: ['Consultative Selling', 'Negotiation', 'Product Demos', 'Objection Handling', 'Upselling'] },
      { category: 'CRM & tools', skills: ['Salesforce', 'Zoho CRM', 'HubSpot', 'LeadSquared', 'Advanced Excel'] },
      { category: 'Languages', skills: ['English', 'Hindi', 'Regional language(s)'] },
    ],
    softSkills: [
      { skill: 'Resilience', howToShow: 'Show call or meeting volume alongside conversion rate.' },
      { skill: 'Relationship building', howToShow: 'Mention repeat or referral business from your accounts.' },
      { skill: 'Persuasion', howToShow: 'Quote target achievement percentage across quarters.' },
    ],
    proofBullets: [
      'Achieved 118% of a ₹60L annual target selling SaaS subscriptions to SMEs across Pune and Mumbai.',
      'Made 80+ outbound calls a day on LeadSquared, converting 14% of qualified leads into paid customers.',
      'Ranked in the top 3 of 25 executives for four consecutive quarters on new-account revenue.',
    ],
    skillsToDrop: [
      { skill: '“Target-oriented”', reason: 'Every sales CV says this; show target achievement in numbers.' },
      { skill: '“Convincing skills”', reason: 'Informal phrasing; use “negotiation” or “consultative selling”.' },
      { skill: 'Unrelated software', reason: 'Design or coding tools rarely help a sales shortlist.' },
    ],
    sampleSkillsSection: [
      'Sales: B2B inside sales, consultative selling, product demos, negotiation',
      'Pipeline: Lead generation, cold calling, pipeline management',
      'CRM: Salesforce, LeadSquared, Zoho CRM',
      'Reporting: Advanced Excel',
      'Languages: English, Hindi, Marathi',
    ],
    faqs: [
      { q: 'Should a sales resume list languages as skills?', a: 'Yes, in India it matters. Regional language fluency is a real advantage for field and inside sales covering specific territories — list each language you can sell in.' },
      { q: 'What CRM should I mention?', a: 'Mention the CRM you actually used and any the JD names. Salesforce is common at MNCs; LeadSquared, Zoho, and HubSpot are common at Indian startups and edtech or fintech firms.' },
      { q: 'How do freshers show sales skills?', a: 'Use internships, college fest sponsorship drives, or part-time roles. Quantify them — sponsorship raised, sign-ups generated, or calls made.' },
    ],
  },
  {
    slug: 'ui-ux-designer',
    displayTitle: 'UI/UX Designer',
    intro:
      'UI/UX designer hiring is portfolio-led, but ATS filters still screen for design tools, research methods, and design-system experience. The skills section should make it obvious whether you lean UX research, interaction design, or visual UI.',
    skillGroups: [
      { category: 'Design tools', skills: ['Figma', 'FigJam', 'Adobe XD', 'Sketch', 'Framer', 'Protopie'] },
      { category: 'UX research', skills: ['User Interviews', 'Usability Testing', 'Card Sorting', 'Surveys', 'Heuristic Evaluation'] },
      { category: 'Interaction & UI', skills: ['Wireframing', 'Prototyping', 'Information Architecture', 'Interaction Design', 'Visual Design'] },
      { category: 'Systems', skills: ['Design Systems', 'Component Libraries', 'Auto Layout', 'Design Tokens'] },
      { category: 'Collaboration', skills: ['Accessibility (WCAG)', 'Developer Handoff', 'HTML/CSS basics', 'Analytics (Hotjar, Mixpanel)'] },
    ],
    softSkills: [
      { skill: 'Design critique', howToShow: 'Mention design reviews you led or contributed to.' },
      { skill: 'Empathy for users', howToShow: 'Reference research findings that changed a design decision.' },
      { skill: 'Collaboration', howToShow: 'Describe working with PMs and engineers through handoff to launch.' },
    ],
    proofBullets: [
      'Redesigned the onboarding flow in Figma after 12 usability tests, increasing completion from 54% to 71%.',
      'Built and documented a 60-component design system with tokens, cutting new-screen design time roughly in half.',
      'Ran a WCAG 2.1 accessibility audit and shipped contrast and focus-state fixes across the web app.',
    ],
    skillsToDrop: [
      { skill: 'Photoshop/Illustrator first', reason: 'Product design roles screen for Figma first; graphics tools come later, if at all.' },
      { skill: '“Creative”', reason: 'Your portfolio proves this; the word adds nothing.' },
      { skill: 'Tool proficiency percentages', reason: 'Unverifiable and not parsed by ATS.' },
    ],
    sampleSkillsSection: [
      'Tools: Figma, FigJam, Framer, Protopie',
      'Research: User interviews, usability testing, card sorting',
      'Design: Wireframing, prototyping, IA, interaction & visual design',
      'Systems: Design systems, component libraries, tokens',
      'Other: WCAG accessibility, developer handoff, HTML/CSS basics',
    ],
    faqs: [
      { q: 'Do UI/UX designers need a skills section if they have a portfolio?', a: 'Yes. Many companies use ATS before anyone opens your portfolio link, and the skills section is where tool and method keywords get matched.' },
      { q: 'Should designers list coding skills?', a: 'HTML/CSS basics are a plus for handoff. Only list JavaScript or React if you have built working prototypes or front-ends with them.' },
      { q: 'UX or UI — how do I signal my focus?', a: 'Order your skill groups: research-first for UX roles, visual design and systems first for UI roles. Match the JD title, since Indian companies often use “UI/UX” loosely.' },
    ],
  },
  {
    slug: 'accountant',
    displayTitle: 'Accountant',
    intro:
      'Accountant roles in India are screened on accounting software, GST and TDS compliance, and core bookkeeping processes. Recruiters at firms and corporates want to see which returns and closes you have handled yourself.',
    skillGroups: [
      { category: 'Accounting software', skills: ['Tally Prime', 'SAP FICO', 'Zoho Books', 'QuickBooks', 'Busy'] },
      { category: 'Taxation', skills: ['GST Returns (GSTR-1, GSTR-3B)', 'GST Reconciliation (2B)', 'TDS Returns', 'Income Tax Filing', 'Advance Tax'] },
      { category: 'Core accounting', skills: ['Journal Entries', 'Ledger Scrutiny', 'Bank Reconciliation', 'Accounts Payable', 'Accounts Receivable'] },
      { category: 'Reporting & audit', skills: ['Month-end Close', 'Trial Balance', 'Financial Statements', 'Audit Support', 'Fixed Asset Register'] },
      { category: 'Tools', skills: ['Advanced Excel', 'Pivot Tables', 'VLOOKUP / XLOOKUP'] },
    ],
    softSkills: [
      { skill: 'Accuracy', howToShow: 'Mention audits closed with no material observations.' },
      { skill: 'Deadline management', howToShow: 'State filing volumes handled on time each month.' },
      { skill: 'Vendor communication', howToShow: 'Describe resolving payable or GST mismatches with vendors.' },
    ],
    proofBullets: [
      'Filed monthly GSTR-1 and GSTR-3B for 3 GSTINs and reconciled input credit against GSTR-2B, recovering ₹4.5L in missed ITC.',
      'Handled accounts payable for 200+ vendors in Tally Prime, including TDS deduction and quarterly 26Q returns.',
      'Prepared trial balance and schedules for the statutory audit, closing it with no material observations.',
    ],
    skillsToDrop: [
      { skill: 'Tally ERP 9 only', reason: 'Tally Prime has replaced it; list Prime if you have used it.' },
      { skill: '“Knowledge of accounts”', reason: 'Too vague — name the processes and returns you handled.' },
      { skill: 'Typing speed', reason: 'Rarely relevant for accountant roles today.' },
    ],
    sampleSkillsSection: [
      'Software: Tally Prime, SAP FICO, Zoho Books',
      'Taxation: GSTR-1, GSTR-3B, 2B reconciliation, TDS returns (24Q/26Q)',
      'Accounting: AP/AR, bank reconciliation, ledger scrutiny, month-end close',
      'Reporting: Trial balance, financial statements, audit support',
      'Excel: Pivot Tables, XLOOKUP',
    ],
    faqs: [
      { q: 'Is Tally enough for an accountant resume?', a: 'For small firms, often yes. For mid-size and large companies, SAP or Oracle experience and GST reconciliation skills widen your options significantly.' },
      { q: 'Should I list each GST return separately?', a: 'Yes. JDs commonly mention GSTR-1, GSTR-3B, and 2B reconciliation by name, and listing them improves ATS matching and shows hands-on experience.' },
      { q: 'How is an accountant resume different from a CA resume?', a: 'An accountant resume focuses on day-to-day processes, compliance filings, and software. A CA resume adds audit, advisory, and articleship experience, and usually lists exam attempts and ranks.' },
    ],
  },
];

export const roleSkillsMap = new Map(roleSkills.map((r) => [r.slug, r]));
export const roleSkillsSlugs = roleSkills.map((r) => r.slug);
