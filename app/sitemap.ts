import type { MetadataRoute } from 'next';
import { roleSlugs } from '@/lib/roleData';
import { blogPosts } from '@/lib/blogData';
import { matrixRoleSlugs, matrixCitySlugs } from '@/lib/roleCityData';
import { salaryDataMap } from '@/lib/salaryData';
import { atsGuideDataMap } from '@/lib/atsGuideData';
import { coverLetterMap } from '@/lib/coverLetterData';
import { atsSystemSlugs } from '@/lib/atsSystemData';
import { industrySlugs } from '@/lib/industryData';
import { abroadCountrySlugs } from '@/lib/abroadResumeData';
import { countryResumeSlugs } from '@/lib/countryResumeData';
import { skillsRoleSlugs } from '@/lib/skillsData';
import { summaryRoleSlugs } from '@/lib/summaryData';
import { indexableInterviewSlugs } from '@/lib/interviewData';

// These three role-detail routes only exist for roles present in their data maps
// (a subset of the full 50-role roleSlugs list) — submitting the rest to Google
// via sitemap.xml causes real 404s / "Submitted URL not found" GSC errors.
const salaryRoleSlugs = roleSlugs.filter((slug) => slug in salaryDataMap);
const atsGuideRoleSlugs = roleSlugs.filter((slug) => slug in atsGuideDataMap);
const coverLetterRoleSlugs = roleSlugs.filter((slug) => slug in coverLetterMap);

const baseUrl = 'https://cv-prime.in';
// Only blog posts carry `lastModified`: they are the only pages with a real
// revision date. Stamping the build date on everything else claims that every
// page changed on every deploy, and Google ignores lastmod it cannot trust.

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl, changeFrequency: 'weekly', priority: 1 },
    { url: `${baseUrl}/templates`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/resume-tools`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/tools`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/tools/ats-keyword-matcher`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/tools/resume-strength-analyzer`, changeFrequency: 'monthly', priority: 0.88 },
    { url: `${baseUrl}/tools/cgpa-to-percentage`, changeFrequency: 'monthly', priority: 0.88 },
    { url: `${baseUrl}/tools/notice-period-calculator`, changeFrequency: 'monthly', priority: 0.86 },
    { url: `${baseUrl}/tools/resume-bullet-analyzer`, changeFrequency: 'monthly', priority: 0.86 },
    { url: `${baseUrl}/tools/cover-letter-checker`, changeFrequency: 'monthly', priority: 0.86 },
    { url: `${baseUrl}/tools/linkedin-character-counter`, changeFrequency: 'monthly', priority: 0.86 },
    { url: `${baseUrl}/tools/ai-ats-score`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/tools/ai-bullet-rewriter`, changeFrequency: 'monthly', priority: 0.86 },
    { url: `${baseUrl}/tools/ai-cover-letter`, changeFrequency: 'monthly', priority: 0.86 },
    { url: `${baseUrl}/tools/ai-cv-roast`, changeFrequency: 'monthly', priority: 0.88 },
    { url: `${baseUrl}/tools/ai-jd-decoder`, changeFrequency: 'monthly', priority: 0.86 },
    { url: `${baseUrl}/tools/ai-jd-generator`, changeFrequency: 'monthly', priority: 0.86 },
    { url: `${baseUrl}/tools/ai-interview-questions`, changeFrequency: 'monthly', priority: 0.86 },
    { url: `${baseUrl}/tools/ai-role-fit`, changeFrequency: 'monthly', priority: 0.84 },
    { url: `${baseUrl}/tools/ai-linkedin`, changeFrequency: 'monthly', priority: 0.86 },
    { url: `${baseUrl}/tools/ai-outreach-email`, changeFrequency: 'monthly', priority: 0.84 },
    { url: `${baseUrl}/tools/ai-salary-negotiation`, changeFrequency: 'monthly', priority: 0.84 },
    { url: `${baseUrl}/tools/ai-skills-gap`, changeFrequency: 'monthly', priority: 0.84 },
    { url: `${baseUrl}/embed`, changeFrequency: 'monthly', priority: 0.75 },
    { url: `${baseUrl}/in-demand-skills-india-2026`, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/pricing`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/about`, changeFrequency: 'yearly', priority: 0.7 },
    // High-volume keyword landing pages
    { url: `${baseUrl}/resume-builder`, changeFrequency: 'monthly', priority: 0.95 },
    { url: `${baseUrl}/free-resume-builder`, changeFrequency: 'monthly', priority: 0.95 },
    { url: `${baseUrl}/ai-resume-builder`, changeFrequency: 'monthly', priority: 0.95 },
    { url: `${baseUrl}/resume-maker`, changeFrequency: 'monthly', priority: 0.93 },
    { url: `${baseUrl}/resume-generator`, changeFrequency: 'monthly', priority: 0.92 },
    { url: `${baseUrl}/resume-optimizer`, changeFrequency: 'monthly', priority: 0.91 },
    { url: `${baseUrl}/resume-checker`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/fresher-resume`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/resume-format`, changeFrequency: 'monthly', priority: 0.85 },
    // Resume examples cluster hub
    { url: `${baseUrl}/resume-examples`, changeFrequency: 'monthly', priority: 0.9 },
    // Resume tips pillar + sub-pages
    { url: `${baseUrl}/resume-tips`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/resume-tips/how-to-write-a-resume`, changeFrequency: 'monthly', priority: 0.95 },
    { url: `${baseUrl}/resume-tips/cover-letter-tips`, changeFrequency: 'monthly', priority: 0.88 },
    { url: `${baseUrl}/resume-tips/resume-summary`, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/resume-tips/action-verbs`, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/resume-tips/skills-section`, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/resume-tips/resume-bullet-points`, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/resume-tips/quantifying-achievements`, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/resume-tips/ats-keywords`, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/resume-tips/resume-objective`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/resume-tips/work-experience`, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/resume-tips/resume-length`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/resume-tips/gap-in-resume`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/resume-tips/resume-certifications`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/resume-tips/references-on-resume`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/resume-tips/photo-on-resume`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/resume-tips/hobbies-and-interests`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/resume-tips/resume-font-and-layout`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/resume-tips/projects-section`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/resignation-letter`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/relieving-letter-format`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/thank-you-email-after-interview`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/job-application-email`, changeFrequency: 'monthly', priority: 0.8 },
    // Existing keyword cluster landing pages
    { url: `${baseUrl}/online-cv-maker`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/ai-cv-builder`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/ai-cv-maker`, changeFrequency: 'monthly', priority: 0.93 },
    { url: `${baseUrl}/ats-friendly-cv`, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/ats-checker`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/cv-builder-india`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/resume-builder-india`, changeFrequency: 'monthly', priority: 0.93 },
    { url: `${baseUrl}/resume-vs-cv`, changeFrequency: 'monthly', priority: 0.75 },
    { url: `${baseUrl}/cover-letter-generator`, changeFrequency: 'monthly', priority: 0.92 },
    // /create-with-ai is intentionally absent: it is a bare redirect to
    // /signup?next=/ai-cv, and submitting a redirect in the sitemap earns a
    // "Page with redirect" exclusion in Search Console rather than an index entry.
    // GEO/research assets
    { url: `${baseUrl}/statistics`, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/ats-report-2026`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/career-glossary`, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/ats-score-methodology`, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/editorial-standards`, changeFrequency: 'monthly', priority: 0.6 },
    // Programmatic pages — hubs
    { url: `${baseUrl}/cv-examples`, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/interview-questions`, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/linkedin-headline`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/cover-letter-examples`, changeFrequency: 'monthly', priority: 0.85 },
    // New programmatic hubs
    { url: `${baseUrl}/salary`, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/ats-guide`, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/ats-guide/system`, changeFrequency: 'monthly', priority: 0.82 },
    { url: `${baseUrl}/industries`, changeFrequency: 'monthly', priority: 0.85 },
    // Competitor comparison pages
    { url: `${baseUrl}/compare`, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/cv-prime-vs-zety`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/cv-prime-vs-linkedin-resume`, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/cv-prime-vs-resume-io`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/cv-prime-vs-novoresume`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/cv-prime-vs-teal`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/cv-prime-vs-enhancv`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/cv-prime-vs-kickresume`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/cv-prime-vs-rezi`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/cv-prime-vs-jobscan`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/cv-prime-vs-resume-genius`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/cv-prime-vs-myperfectresume`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/cv-prime-vs-canva`, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/cv-prime-vs-google-docs`, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/cv-prime-vs-overleaf`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/cv-prime-vs-flowcv`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/cv-prime-vs-resume-worded`, changeFrequency: 'monthly', priority: 0.8 },
    // High-value new landing pages
    { url: `${baseUrl}/internship-resume`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/career-change-resume`, changeFrequency: 'monthly', priority: 0.88 },
    // AISO / GEO reference asset
    { url: `${baseUrl}/glossary`, changeFrequency: 'monthly', priority: 0.85 },
    // New resume tips articles
    { url: `${baseUrl}/resume-tips/resume-headline`, changeFrequency: 'monthly', priority: 0.82 },
    { url: `${baseUrl}/resume-tips/education-section`, changeFrequency: 'monthly', priority: 0.82 },
    // High-volume keyword landing pages (new)
    { url: `${baseUrl}/biodata-format`, changeFrequency: 'monthly', priority: 0.88 },
    { url: `${baseUrl}/cv-format-for-gulf-jobs`, changeFrequency: 'monthly', priority: 0.86 },
    { url: `${baseUrl}/one-page-resume`, changeFrequency: 'monthly', priority: 0.85 },
    // City-specific resume builder pages
    { url: `${baseUrl}/resume-builder-bangalore`, changeFrequency: 'monthly', priority: 0.88 },
    { url: `${baseUrl}/resume-builder-mumbai`, changeFrequency: 'monthly', priority: 0.88 },
    { url: `${baseUrl}/resume-builder-delhi`, changeFrequency: 'monthly', priority: 0.88 },
    { url: `${baseUrl}/resume-builder-hyderabad`, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/resume-builder-chennai`, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/resume-builder-pune`, changeFrequency: 'monthly', priority: 0.85 },
    // New city pages
    { url: `${baseUrl}/resume-builder-kolkata`, changeFrequency: 'monthly', priority: 0.88 },
    { url: `${baseUrl}/resume-builder-ahmedabad`, changeFrequency: 'monthly', priority: 0.88 },
    // High-volume standalone keyword pages
    { url: `${baseUrl}/software-engineer-resume`, changeFrequency: 'monthly', priority: 0.93 },
    // High-intent content pages (previously missing)
    { url: `${baseUrl}/campus-placement-resume`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/mba-resume`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/ats-resume-builder`, changeFrequency: 'monthly', priority: 0.93 },
    { url: `${baseUrl}/resume-writing-service`, changeFrequency: 'monthly', priority: 0.93 },
    { url: `${baseUrl}/linkedin-profile-optimizer`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/it-resume-builder`, changeFrequency: 'monthly', priority: 0.88 },
    // Sprint 1 — commercial gap landing pages (AI tailoring, ATS scoring, pricing, brand)
    { url: `${baseUrl}/tailor-resume-to-job-description`, changeFrequency: 'monthly', priority: 0.92 },
    { url: `${baseUrl}/ats-score-checker`, changeFrequency: 'monthly', priority: 0.92 },
    { url: `${baseUrl}/resume-job-match-score`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/ai-resume-rewriter`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/lifetime-resume-builder-india`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/resume-builder-no-subscription`, changeFrequency: 'monthly', priority: 0.88 },
    { url: `${baseUrl}/cv-prime-review`, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/best-ai-resume-builder-india-2026`, changeFrequency: 'monthly', priority: 0.9 },
    // Sprint 2 — ATS & format/template gap pages
    { url: `${baseUrl}/how-to-pass-ats-screening`, changeFrequency: 'monthly', priority: 0.88 },
    { url: `${baseUrl}/ats-resume-format-2026`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/ats-resume-template`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/professional-cv-template-india`, changeFrequency: 'monthly', priority: 0.88 },
    { url: `${baseUrl}/modern-resume-template-india`, changeFrequency: 'monthly', priority: 0.88 },
    { url: `${baseUrl}/minimal-ats-resume-template`, changeFrequency: 'monthly', priority: 0.86 },
    { url: `${baseUrl}/resume-template-for-engineers`, changeFrequency: 'monthly', priority: 0.88 },
    { url: `${baseUrl}/no-watermark-resume-download`, changeFrequency: 'monthly', priority: 0.86 },
    // Sprint 3 — comparison, brand & content-gap pages
    { url: `${baseUrl}/naukri-resume-builder-alternative`, changeFrequency: 'monthly', priority: 0.86 },
    { url: `${baseUrl}/resume-format-for-indian-companies`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/mnc-resume-format-india`, changeFrequency: 'monthly', priority: 0.88 },
    { url: `${baseUrl}/resume-after-career-break`, changeFrequency: 'monthly', priority: 0.84 },
    { url: `${baseUrl}/resume-summary-vs-objective`, changeFrequency: 'monthly', priority: 0.84 },
    { url: `${baseUrl}/photo-on-resume-india`, changeFrequency: 'monthly', priority: 0.84 },
    { url: `${baseUrl}/declaration-in-resume`, changeFrequency: 'monthly', priority: 0.82 },
    { url: `${baseUrl}/resume-summary-examples`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/job-application-tracker`, changeFrequency: 'monthly', priority: 0.86 },
    { url: `${baseUrl}/free-ats-checker-vs-paid`, changeFrequency: 'monthly', priority: 0.84 },
    { url: `${baseUrl}/pdf-resume-builder-india`, changeFrequency: 'monthly', priority: 0.86 },
    { url: `${baseUrl}/engineering-fresher-resume`, changeFrequency: 'monthly', priority: 0.88 },
    // New high-volume content pages
    { url: `${baseUrl}/skills-for-resume`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/resume-objective-examples`, changeFrequency: 'monthly', priority: 0.88 },
    { url: `${baseUrl}/how-to-write-a-cv`, changeFrequency: 'monthly', priority: 0.92 },
    // Agent-merged: new comparison, keyword & landing pages
    { url: `${baseUrl}/cv-prime-vs-resumelab`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/cv-prime-vs-visualcv`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/resume-scanner`, changeFrequency: 'monthly', priority: 0.88 },
    { url: `${baseUrl}/resume-enhancer`, changeFrequency: 'monthly', priority: 0.88 },
    { url: `${baseUrl}/government-job-resume`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/naukri-resume-tips`, changeFrequency: 'monthly', priority: 0.86 },
    { url: `${baseUrl}/resume-builder-for-experienced`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/best-resume-builders-india`, changeFrequency: 'monthly', priority: 0.9 },
    // Legal & support
    { url: `${baseUrl}/blog`, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/contact`, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${baseUrl}/ethics`, changeFrequency: 'yearly', priority: 0.4 },
    { url: `${baseUrl}/terms`, changeFrequency: 'yearly', priority: 0.4 },
    { url: `${baseUrl}/privacy`, changeFrequency: 'yearly', priority: 0.4 },
    { url: `${baseUrl}/refund`, changeFrequency: 'yearly', priority: 0.4 },
    { url: `${baseUrl}/cookies`, changeFrequency: 'yearly', priority: 0.3 },
  ];

  const roleRoutes: MetadataRoute.Sitemap = roleSlugs.map((slug) => ({
    url: `${baseUrl}/cv-examples/${slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  // Only role-specific interview guides — generic fallback pages are noindexed.
  const interviewRoutes: MetadataRoute.Sitemap = indexableInterviewSlugs.map((slug) => ({
    url: `${baseUrl}/interview-questions/${slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }));

  const linkedinRoutes: MetadataRoute.Sitemap = roleSlugs.map((slug) => ({
    url: `${baseUrl}/linkedin-headline/${slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

const resumeExampleRoutes: MetadataRoute.Sitemap = roleSlugs.map((slug) => ({
    url: `${baseUrl}/resume-examples/${slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const salaryRoutes: MetadataRoute.Sitemap = salaryRoleSlugs.map((slug) => ({
    url: `${baseUrl}/salary/${slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const atsGuideRoutes: MetadataRoute.Sitemap = atsGuideRoleSlugs.map((slug) => ({
    url: `${baseUrl}/ats-guide/${slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const atsSystemRoutes: MetadataRoute.Sitemap = atsSystemSlugs.map((slug) => ({
    url: `${baseUrl}/ats-guide/system/${slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.78,
  }));

  const countryResumeFormatRoutes: MetadataRoute.Sitemap = countryResumeSlugs.map((slug) => ({
    url: `${baseUrl}/resume-format/${slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const coverLetterExampleRoutes: MetadataRoute.Sitemap = coverLetterRoleSlugs.map((slug) => ({
    url: `${baseUrl}/cover-letter-examples/${slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }));

  const resumeBuilderRoleRoutes: MetadataRoute.Sitemap = roleSlugs.map((slug) => ({
    url: `${baseUrl}/resume-builder/${slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }));

  const industryRoutes: MetadataRoute.Sitemap = industrySlugs.map((slug) => ({
    url: `${baseUrl}/industries/${slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.78,
  }));

  const summaryRoleRoutes: MetadataRoute.Sitemap = summaryRoleSlugs.map((slug) => ({
    url: `${baseUrl}/resume-summary-examples/${slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }));

  const skillsRoleRoutes: MetadataRoute.Sitemap = skillsRoleSlugs.map((slug) => ({
    url: `${baseUrl}/skills-for-resume/${slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }));

  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
    lastModified: post.lastUpdated,
  }));

  // Role × city resume pages (programmatic — unique per-city salary + role data)
  const roleCityRoutes: MetadataRoute.Sitemap = matrixRoleSlugs.flatMap((role) =>
    matrixCitySlugs.map((cityItem) => ({
      url: `${baseUrl}/resume-builder/${role}/${cityItem}`,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  );

  const abroadRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/resume-for-abroad`, changeFrequency: 'monthly', priority: 0.8 },
    ...abroadCountrySlugs.map((slug) => ({
      url: `${baseUrl}/resume-for-abroad/${slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.75,
    })),
  ];

  const routes = [
    ...staticRoutes,
    ...abroadRoutes,
    ...roleRoutes,
    ...resumeExampleRoutes,
    ...interviewRoutes,
    ...linkedinRoutes,
    ...salaryRoutes,
    ...atsGuideRoutes,
    ...atsSystemRoutes,
    ...countryResumeFormatRoutes,
    ...coverLetterExampleRoutes,
    ...resumeBuilderRoleRoutes,
    ...industryRoutes,
    ...skillsRoleRoutes,
    ...summaryRoleRoutes,
    ...blogRoutes,
    ...roleCityRoutes,
  ];

  return Array.from(new Map(routes.map((route) => [route.url, route])).values());
}
