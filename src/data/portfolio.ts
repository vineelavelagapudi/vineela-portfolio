import type { CaseStudySlug } from "@/data/case-studies";

export const personalInfo = {
  name: "Vineela Velagapudi",
  role: "Senior Data Analyst",
  tagline: "I turn complex data into clear decisions, with Power BI, SQL, Microsoft Fabric and Generative AI.",
  focus: "Get in touch about data analytics, business intelligence and Generative AI work.",
  email: "vineelavelagapudi33@gmail.com",
  linkedin: "https://www.linkedin.com/", // TODO: add your profile URL
  github: "https://github.com/", // TODO: add your profile URL
  resumeUrl: "/Vineela_Velagapudi_Resume.pdf",
};

/** `href` points each number at the surface that actually proves it. */
export const stats = [
  { value: 9, suffix: "", label: "Years of Experience", short: "Years", href: "#experience" },
  { value: 14, suffix: "", label: "Subsidiaries Unified", short: "Subsidiaries", href: "#experience" },
  { value: 95, suffix: "%", label: "Less Manual Publishing", short: "Less manual work", href: "#experience" },
  { value: 30, suffix: "+", label: "Brand Pages Tracked", short: "Brand pages", href: "#projects" },
];

export interface Highlight {
  /** The measured claim, shown large. */
  metric: string;
  /** What the metric counts. */
  label: string;
  /** One sentence of supporting detail. */
  detail: string;
}

export const about = {
  summary: "Senior Data Analyst with 9 years of experience delivering analytics and AI solutions across e-commerce, finance, HR, operations, government and construction technology. I build KPI dashboards and semantic models in Power BI, and enterprise copilots with Copilot Studio and Azure OpenAI, backed by a Big Data engineering foundation.",
  highlights: [
  {
    "metric": "95%",
    "label": "Less manual publishing effort",
    "detail": "Automated month-end reporting with Power BI Robots, Azure Blob containers and Power Automate."
  },
  {
    "metric": "40%",
    "label": "Faster presales turnaround",
    "detail": "Standardised GenAI solution patterns and schema kits, which also sped up pilot execution."
  },
  {
    "metric": "14",
    "label": "Subsidiaries in one model",
    "detail": "Consolidated financial and operational data into a unified Power BI model with fiscal calendar intelligence."
  },
  {
    "metric": "90%",
    "label": "Better reporting consistency",
    "detail": "Standardised KPIs across business units into a reusable calculation logic library."
  },
  {
    "metric": "50%",
    "label": "Faster monthly close",
    "detail": "Replaced a legacy finance BI stack with QuickBooks-connected Power BI reporting."
  },
  {
    "metric": "Fabric",
    "label": "Data Agent on an ontology",
    "detail": "Delivered a proof of concept for natural-language querying of SAP sales data."
  }
] satisfies Highlight[],
};

export const career = {
  "location": "Hyderabad, India",
  "relocation": "Not stated on this site; please use the contact form.",
  "workModes": "Not stated on this site; please use the contact form.",
  "engagement": "Not stated on this site; please use the contact form.",
  "noticePeriod": "Not stated on this site; please use the contact form.",
  "search": "Not stated on this site; please use the contact form.",
  "relocationPreference": "Not stated on this site; please use the contact form.",
  "companyPreference": "Not stated on this site; please use the contact form.",
  "workAuthorization": "Not stated on this site; please use the contact form.",
  "languages": "Not stated on this site; please use the contact form.",
  "compensation": "Not stated on this site; please use the contact form.",
  "targetRoles": [
    "Senior Data Analyst"
  ],
  "education": "B.Tech in Electronics and Communications, Jawaharlal Nehru Technological University, Kakinada (2013 – 2017)."
};

export const recognition = {
  "title": "Faster GenAI pilots",
  "detail": "Standardised solution patterns and schema kits, reducing presales turnaround time by 40%.",
  "reason": "This also accelerated pilot execution for Generative AI proofs of concept."
};

/** Prose form of the highlights, for Nex's context and SEO surfaces. */
export const highlightSentences = about.highlights.map(
  (highlight) => `${highlight.metric} ${highlight.label.toLowerCase()} — ${highlight.detail}`
);

/**
 * A bullet is a plain string, OR a string paired with the case-study slug that
 * proves it.
 *
 * A separate slug-by-bullet-text lookup map was the other option and was
 * rejected: it would silently desync the moment a bullet is reworded, which is
 * exactly the class of regression this codebase keeps re-discovering.
 * Co-locating the link with the text it describes makes that impossible.
 *
 * `study` is typed against the case-study slug union so a renamed or removed
 * slug is a compile error here, not a dead link discovered by a visitor.
 */
export type ExperienceBullet = string | { text: string; study: CaseStudySlug };

/** Reads the display text regardless of which bullet shape it is. */
export function bulletText(bullet: ExperienceBullet): string {
  return typeof bullet === "string" ? bullet : bullet.text;
}

/** The case-study slug a bullet links to, if it has one. */
export function bulletStudySlug(bullet: ExperienceBullet): CaseStudySlug | undefined {
  return typeof bullet === "string" ? undefined : bullet.study;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  type: "work" | "education";
  summary: string;
  bullets: ExperienceBullet[];
}

export const experiences: Experience[] = [
  {
    "company": "MSRcosmos",
    "role": "Big Data Developer",
    "period": "Jan 2018 – Mar 2020",
    "type": "work",
    "summary": "Built ingestion pipelines and ML-ready datasets for a unified data platform (HCube).",
    "bullets": [
      "Built ingestion pipelines with PySpark, Kafka, Sqoop and Oozie across structured and unstructured data.",
      "Built anonymisation layers with PySpark UDFs and dynamic field masking for GDPR and HIPAA readiness.",
      "Delivered ML-ready datasets to Azure ML, reducing feature preparation time by 60%.",
      "Cut cloud infrastructure cost by 40% with delta-based ingestion and time-windowed retention."
    ]
  },
  {
    "company": "MSRcosmos",
    "role": "Product Data Analyst",
    "period": "Mar 2025 – Dec 2025",
    "type": "work",
    "summary": "Delivered GenAI use cases and copilots for HR, compliance, customer support and finance.",
    "bullets": [
      "Built copilots for contract review, candidate onboarding, service tickets and financial advisory.",
      "Integrated Azure OpenAI for RAG flows and multi-turn logic in Copilot agents.",
      "Turned client problem statements into structured GenAI POC blueprints with presales teams.",
      "Standardised solution patterns and schema kits, cutting presales turnaround time by 40%."
    ]
  },
  {
    "company": "MSRcosmos",
    "role": "Senior Data Analyst",
    "period": "Mar 2020 – Present",
    "type": "work",
    "summary": "Lead KPI dashboards, semantic models and reporting automation for business and leadership teams.",
    "bullets": [
      "Designed a multi-department KPI engine for Sales, HR, Infra and Admin with Power BI and MySQL.",
      "Automated month-end reporting, reducing manual publishing effort by 95%.",
      "Consolidated data from 14 subsidiaries into one Power BI model.",
      "Cut Power BI dataset refresh duration by 40% by restructuring the fact-dimension model.",
      "Contribute to Build Connect, an AI construction takeoff tool, across annotation, prompt engineering, requirements and QA (since Dec 2025)."
    ]
  }
];

export interface Project {
  slug: string;
  /** Featured projects get a full card; the rest render in the compact list. */
  featured?: boolean;
  title: string;
  category: string;
  summary: string;
  description: string;
  impact: string;
  role: string;
  timeline?: string;
  complexity: string;
  tech: string[];
  images: string[];
  github: string;
  live?: string;
}

export const projects: Project[] = [
  {
    "slug": "build-connect",
    "featured": true,
    "title": "Build Connect",
    "category": "AI Construction Tech",
    "summary": "AI takeoff tool that generates quantity estimates from construction plans.",
    "description": "Annotated drawings, refined object detection prompts, gathered requirements and tested the application end to end.",
    "impact": "Improved detection accuracy with updated cabinet classification and a rescoped appliance taxonomy.",
    "role": "Annotation, prompts, requirements, QA and feature enhancements",
    "complexity": "Architectural, structural and MEP drawings",
    "tech": [
      "Object Annotation",
      "Prompt Engineering",
      "QA"
    ],
    "images": [],
    "github": "",
    "timeline": "Dec 2025 – Present"
  },
  {
    "slug": "fabric-data-agent",
    "featured": true,
    "title": "SAP Sales Analytics with a Fabric Data Agent",
    "category": "Microsoft Fabric POC",
    "summary": "Natural-language querying of SAP sales data through a governed, ontology-driven agent.",
    "description": "Built metadata-driven pipelines, a medallion Lakehouse and Warehouse, a semantic model, reports and an ontology.",
    "impact": "Lets business users ask questions about sales and order performance.",
    "role": "End-to-end design and delivery",
    "complexity": "Ingestion, modelling, ontology and agent",
    "tech": [
      "Microsoft Fabric",
      "Data Pipelines",
      "Lakehouse",
      "Power BI",
      "Data Agent"
    ],
    "images": [],
    "github": "",
    "timeline": "Aug 2026"
  },
  {
    "slug": "government-data",
    "featured": true,
    "title": "Government Data Intelligence",
    "category": "Data and AI Agents",
    "summary": "Analytics-ready data and a natural-language-to-SQL agent over large government datasets.",
    "description": "Consolidated domains of 10–25 tables each into 3–4 tables and curated Q&A and SQL prompt libraries.",
    "impact": "Simplified querying and improved agent response consistency.",
    "role": "SQL transformation, prompt libraries and validation",
    "complexity": "Multi-table transformations and agent validation",
    "tech": [
      "SQL",
      "CTEs",
      "Window Functions",
      "NL-to-SQL"
    ],
    "images": [],
    "github": "",
    "timeline": "Jul 2026 – Present"
  },
  {
    "slug": "performance-suite",
    "featured": false,
    "title": "Cross-Departmental Intelligence Suite",
    "category": "Business Intelligence",
    "summary": "One KPI engine for Sales, HR, Infra and Admin.",
    "description": "Power BI and MySQL reporting with Azure OpenAI insights translated into Telugu and Hindi.",
    "impact": "Improved adoption among regional leads by 70% and cut manual publishing effort by 95%.",
    "role": "Design and automation",
    "complexity": "",
    "tech": [
      "Power BI",
      "MySQL",
      "Azure OpenAI",
      "Power Automate"
    ],
    "images": [],
    "github": ""
  },
  {
    "slug": "ecommerce-analytics",
    "featured": false,
    "title": "D2C E-Commerce Analytics",
    "category": "Business Intelligence",
    "summary": "Sales, customer and product analytics for an apparel brand.",
    "description": "Dashboards for orders, net sales, margin, AOV, abandoned orders and regional trends.",
    "impact": "Gave product, sales and operations teams actionable insights.",
    "role": "Analysis and dashboards",
    "complexity": "",
    "tech": [
      "Power BI",
      "SQL",
      "Power Query"
    ],
    "images": [],
    "github": ""
  }
];

export const skillCategories = [
  {
    "title": "Business Intelligence",
    "description": "Dashboards, semantic models and reporting.",
    "skills": [
      "Power BI",
      "DAX",
      "Power Query",
      "Microsoft Fabric",
      "Power Automate"
    ]
  },
  {
    "title": "Generative and Agentic AI",
    "description": "Copilots, retrieval and data agents.",
    "skills": [
      "Copilot Studio",
      "Azure OpenAI",
      "RAG",
      "Pinecone",
      "Prompt Engineering",
      "Fabric Data Agents",
      "Ontology Modeling"
    ]
  },
  {
    "title": "Data Engineering",
    "description": "Pipelines and streaming.",
    "skills": [
      "Python",
      "SQL",
      "PySpark",
      "Kafka",
      "Apache NiFi",
      "Azure Data Factory",
      "Sqoop",
      "Oozie"
    ]
  },
  {
    "title": "Cloud and Databases",
    "description": "Platforms and storage.",
    "skills": [
      "Microsoft Azure",
      "Azure ML",
      "Azure Blob Storage",
      "MySQL",
      "Snowflake",
      "Oracle",
      "MongoDB",
      "Cassandra",
      "Hive",
      "HBase"
    ]
  }
];

export const chatSuggestions = [
  "What has Vineela built with Power BI?",
  "Tell me about the Fabric Data Agent project",
  "What GenAI experience does she have?",
  "How can I contact her?",
];

/** Add entries here once you have pages that back up a skill. */
export const skillEvidence: Record<string, { href: string; label: string }> = {};
