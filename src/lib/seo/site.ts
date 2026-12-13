import { caseStudies, getCaseStudyPath } from "@/data/case-studies";
import { about, personalInfo } from "@/data/portfolio";

const siteUrl = "https://vineela-portfolio.onrender.com";
export const ogLocale = "en_IN";

export const siteConfig = {
  siteUrl,
  homeUrl: `${siteUrl}/`,
  resumeUrl: `${siteUrl}${personalInfo.resumeUrl}`,
  // Evaluated when the site is built (or SITE_UPDATED_AT to pin it), so lastmod
  // follows each deploy instead of a hand-edited date.
  updatedAt: process.env.SITE_UPDATED_AT || new Date().toISOString(),
  siteName: "Vineela Velagapudi Portfolio",
  title: `${personalInfo.name} — Senior Data Analyst`,
  description: personalInfo.tagline,
  author: personalInfo.name,
  creator: personalInfo.name,
  email: personalInfo.email,
  github: personalInfo.github,
  linkedin: personalInfo.linkedin,
  locale: "en-IN",
  ogLocale,
  ogImage: "/opengraph-image",
  keywords: ["Vineela Velagapudi", "Senior Data Analyst", "Power BI", "DAX", "SQL", "Microsoft Fabric", "Generative AI", "Azure OpenAI", "Copilot Studio", "Hyderabad"],
  geo: {
    region: "IN-TG",
    placename: "Hyderabad, Telangana, India",
    latitude: 17.3850,
    longitude: 78.4867,
    position: "17.3850;78.4867",
    icbm: "17.3850, 78.4867",
  },
  sameAs: [personalInfo.github, personalInfo.linkedin],
  aboutSummary: about.summary,
} as const;

export const caseStudyPages = caseStudies.map((study) => `${siteUrl}${getCaseStudyPath(study.slug)}`);

/** Home first, then each case study. Consumed by sitemap.ts. */
export const canonicalPages = [siteConfig.homeUrl, `${siteConfig.siteUrl}/work`, ...caseStudyPages];
