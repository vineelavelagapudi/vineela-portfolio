import type { MetricId } from "@/data/metric-ids";
import type { PillarId } from "@/data/thesis";

export interface CaseStudyDecision {
  choice: string;
  why: string;
  rejected?: string[];
}

export interface CaseStudyResult {
  metric: string;
  label: string;
  /** The `METRICS` entry that records how this was measured, when one exists. */
  metricId?: MetricId;
}

export interface CaseStudySection {
  heading: string;
  body: string;
  points?: string[];
}

/**
 * Index grouping. Capability rather than employer, so a reader matching against a
 * role sees the shape of the work first. A study can plausibly fit two themes —
 * pick the one it would be strongest evidence for.
 */
export type CaseStudyTheme = "agents" | "retrieval" | "platform" | "products";

export const CASE_STUDY_THEMES: { id: CaseStudyTheme; label: string; blurb: string }[] = [
  {
    id: "agents",
    label: "Agent systems",
    blurb: "Data agents grounded in business context.",
  },
  {
    id: "retrieval",
    label: "Data & querying",
    blurb: "Making large datasets easy to query.",
  },
  {
    id: "platform",
    label: "Reporting & automation",
    blurb: "KPI platforms and automated reporting.",
  },
  {
    id: "products",
    label: "AI products",
    blurb: "Contributions to AI-powered products.",
  },
];

export interface CaseStudy {
  slug: string;
  kind: "system" | "product";
  theme: CaseStudyTheme;
  /**
   * Shown in the homepage tier-1 row, which is a fixed three-column grid.
   * Keep exactly three studies featured; the rest are reached via `/work`.
   */
  featured?: boolean;
  title: string;
  employer?: string;
  period: string;
  oneLiner: string;
  summary: string;
  problem: string;
  constraints: string[];
  diagram: "eval" | "mcp" | "kgrag" | "docs" | "gateway" | null;
  diagramCaption: string;
  decisions: CaseStudyDecision[];
  sections: CaseStudySection[];
  results: CaseStudyResult[];
  stack: string[];
  ownership: string;
  /** One sentence (≤160 chars) of `ownership`, shown near the top of the study. */
  ownershipSummary: string;
  /** Which of the thesis pillars this study is evidence for, if any. */
  pillars?: PillarId[];
  tags: string[];
  /** Extra phrases Nex matches on, beyond title/slug/tags. */
  aliases: string[];
}

/**
 * Literal union of every case-study slug, for compile-time-checked references
 * from other data (e.g. an experience bullet naming which study proves it).
 *
 * `slug` on `CaseStudy` stays `string` — turning it into a matching literal
 * union would require `as const` on all 13 entries, which is more invasive
 * than this single line. `case-studies.test.ts` asserts this list matches
 * `caseStudies.map(s => s.slug)` exactly, so the two cannot silently drift:
 * a renamed slug fails a test rather than becoming a dead link discovered by
 * a visitor.
 */
export type CaseStudySlug =
  | "fabric-data-agent"
  | "performance-suite"
  | "government-data"
  | "build-connect";

export const CASE_STUDY_SLUGS: CaseStudySlug[] = [
  "fabric-data-agent",
  "performance-suite",
  "government-data",
  "build-connect"
];

export const caseStudies: CaseStudy[] = [
  {
    "slug": "fabric-data-agent",
    "kind": "system",
    "theme": "agents",
    "featured": true,
    "title": "SAP Sales Analytics with a Fabric Data Agent",
    "employer": "MSRcosmos",
    "period": "Aug 2026",
    "oneLiner": "A proof of concept for asking SAP sales questions in natural language through an ontology-grounded Data Agent.",
    "summary": "A proof of concept for asking SAP sales questions in natural language through an ontology-grounded Data Agent.",
    "problem": "Business users needed accurate, context-aware answers on sales and order performance.",
    "constraints": [
      "SAP sales, order and order line item data.",
      "Answers had to be governed and grounded in business definitions."
    ],
    "diagram": null,
    "diagramCaption": "",
    "decisions": [
      {
        "choice": "Medallion architecture",
        "why": "Keeps raw and refined data separate."
      },
      {
        "choice": "Ground the agent in an ontology",
        "why": "Gives it defined business entities and relationships for context-aware answers."
      }
    ],
    "sections": [
      {
        "heading": "What was built",
        "body": "Designed and delivered the proof of concept end to end.",
        "points": [
          "Metadata-driven pipelines using Copy activity into a Lakehouse bronze layer.",
          "Curated Warehouse tables with cleansing, standardisation and business rules.",
          "Power BI semantic model and reports, then an enterprise ontology and Data Agent."
        ]
      }
    ],
    "results": [
      {
        "metric": "End to end",
        "label": "Proof of concept delivered"
      }
    ],
    "stack": [
      "Microsoft Fabric",
      "Data Pipelines",
      "Lakehouse",
      "Warehouse",
      "Power BI"
    ],
    "ownership": "Designed and delivered the proof of concept end to end.",
    "ownershipSummary": "Designed and delivered the proof of concept end to end.",
    "tags": [
      "Microsoft Fabric",
      "Data Pipelines",
      "Lakehouse"
    ],
    "aliases": [
      "sap sales analytics with a fabric data agent"
    ]
  },
  {
    "slug": "performance-suite",
    "kind": "system",
    "theme": "platform",
    "featured": true,
    "title": "Cross-Departmental Intelligence Suite",
    "employer": "MSRcosmos",
    "period": "Mar 2020 – Present",
    "oneLiner": "One KPI engine for Sales, HR, Infra and Admin with automated reporting.",
    "summary": "One KPI engine for Sales, HR, Infra and Admin with automated reporting.",
    "problem": "Executives needed centralised decision-making across departments, with less manual publishing.",
    "constraints": [
      "Multiple departments with their own KPIs.",
      "Regional leads work in Telugu and Hindi."
    ],
    "diagram": null,
    "diagramCaption": "",
    "decisions": [
      {
        "choice": "A reusable KPI calculation library",
        "why": "Improves reporting consistency across business units."
      },
      {
        "choice": "Translate insights into Telugu and Hindi",
        "why": "Improves adoption among regional leads."
      }
    ],
    "sections": [
      {
        "heading": "What was built",
        "body": "Designed the KPI engine and its reporting automation.",
        "points": [
          "Power BI and MySQL KPI engine.",
          "Azure OpenAI insight generation.",
          "Month-end automation with Power BI Robots, Azure Blob and Power Automate."
        ]
      }
    ],
    "results": [
      {
        "metric": "95%",
        "label": "Less manual publishing effort"
      },
      {
        "metric": "70%",
        "label": "Better adoption among regional leads"
      },
      {
        "metric": "90%",
        "label": "Better reporting consistency"
      }
    ],
    "stack": [
      "Power BI",
      "MySQL",
      "Azure OpenAI",
      "Power Automate"
    ],
    "ownership": "Designed the KPI engine and its reporting automation.",
    "ownershipSummary": "Designed the KPI engine and its reporting automation.",
    "tags": [
      "Power BI",
      "MySQL",
      "Azure OpenAI"
    ],
    "aliases": [
      "cross-departmental intelligence suite"
    ]
  },
  {
    "slug": "government-data",
    "kind": "system",
    "theme": "retrieval",
    "featured": true,
    "title": "Government Data Intelligence",
    "employer": "MSRcosmos",
    "period": "Jul 2026 – Present",
    "oneLiner": "Analytics-ready data and a natural-language-to-SQL agent over large government datasets.",
    "summary": "Analytics-ready data and a natural-language-to-SQL agent over large government datasets.",
    "problem": "Election, nominated post and voter data was spread across many tables, which made querying and reporting harder.",
    "constraints": [
      "Each domain had 10–25 dimension and fact tables.",
      "Agent answers had to be checked against source data."
    ],
    "diagram": null,
    "diagramCaption": "",
    "decisions": [
      {
        "choice": "Consolidate each domain into 3–4 tables",
        "why": "Simplifies downstream querying and reporting."
      },
      {
        "choice": "Curate Q&A pairs with validated SQL",
        "why": "Gives the agent reliable examples."
      }
    ],
    "sections": [
      {
        "heading": "What was built",
        "body": "Designed the SQL transformations, curated prompt libraries and validated agent responses.",
        "points": [
          "SQL transformations with joins, CTEs, window functions and aggregations.",
          "Prompt libraries of business questions and SQL.",
          "Validation of responses and iterative refinement."
        ]
      }
    ],
    "results": [
      {
        "metric": "10–25 → 3–4",
        "label": "Tables per domain"
      }
    ],
    "stack": [
      "SQL",
      "Prompt Engineering",
      "NL-to-SQL"
    ],
    "ownership": "Designed the SQL transformations, curated prompt libraries and validated agent responses.",
    "ownershipSummary": "Designed the transformations and validated the agent.",
    "tags": [
      "SQL",
      "Prompt Engineering",
      "NL-to-SQL"
    ],
    "aliases": [
      "government data intelligence"
    ]
  },
  {
    "slug": "build-connect",
    "kind": "system",
    "theme": "products",
    "featured": false,
    "title": "Build Connect: AI Construction Takeoff",
    "employer": "MSRcosmos",
    "period": "Dec 2025 – Present",
    "oneLiner": "Contributions to an AI tool that generates quantity estimates from construction plans.",
    "summary": "Contributions to an AI tool that generates quantity estimates from construction plans.",
    "problem": "Quantity estimates need accurate detection of elements on architectural and MEP drawings.",
    "constraints": [
      "Drawings span architectural, structural and MEP disciplines."
    ],
    "diagram": null,
    "diagramCaption": "",
    "decisions": [
      {
        "choice": "Deploy an updated cabinet classification model and remove dryers from the appliance taxonomy",
        "why": "Reduces misclassification and false positives."
      }
    ],
    "sections": [
      {
        "heading": "What was built",
        "body": "Contributed to a team product through annotation, prompts, requirements, QA and feature enhancements.",
        "points": [
          "Object annotation on construction drawings.",
          "Prompt refinement for detection models.",
          "Requirements gathering and end-to-end QA.",
          "Driving cabinet width and height extraction from drawing text."
        ]
      }
    ],
    "results": [
      {
        "metric": "Improved",
        "label": "Detection accuracy"
      }
    ],
    "stack": [
      "Object Annotation",
      "Prompt Engineering",
      "QA"
    ],
    "ownership": "Contributed to a team product through annotation, prompts, requirements, QA and feature enhancements.",
    "ownershipSummary": "One contributor to a team product.",
    "tags": [
      "Object Annotation",
      "Prompt Engineering",
      "QA"
    ],
    "aliases": [
      "build connect: ai construction takeoff"
    ]
  }
];

export const caseStudyBySlug = new Map(caseStudies.map((study) => [study.slug, study]));

export const systemCaseStudies = caseStudies.filter((study) => study.kind === "system");

export const productCaseStudies = caseStudies.filter((study) => study.kind === "product");

/** Studies grouped for the `/work` index, in the order themes are declared. */
export const caseStudiesByTheme = CASE_STUDY_THEMES.map((theme) => ({
  ...theme,
  studies: caseStudies.filter((study) => study.theme === theme.id),
})).filter((group) => group.studies.length > 0);

/**
 * The homepage tier-1 row is a fixed three-column grid, so it renders a curated
 * subset rather than growing with the array. Everything else is reached via `/work`.
 */
export const featuredCaseStudies = caseStudies.filter((study) => study.featured);

export { getCaseStudyPath } from "@/data/case-study-path";

/**
 * Previous and next in the order `/work` shows them (by theme), so reading on
 * from a study stays inside its group before moving to the next one.
 */
export function getThemeAdjacent(slug: string) {
  const ordered = caseStudiesByTheme.flatMap((group) => group.studies);
  const index = ordered.findIndex((study) => study.slug === slug);
  if (index === -1) return { previous: null, next: null };
  return {
    previous: index > 0 ? ordered[index - 1] : null,
    next: index < ordered.length - 1 ? ordered[index + 1] : null,
  };
}

/** Up to `limit` other studies sharing a pillar or the theme, pillar matches first. */
export function getRelatedCaseStudies(slug: string, limit = 3) {
  const study = caseStudyBySlug.get(slug);
  if (!study) return [];
  const pillars = new Set(study.pillars ?? []);
  return caseStudies
    .filter((other) => other.slug !== slug)
    .map((other) => ({
      other,
      score: (other.pillars ?? []).filter((id) => pillars.has(id)).length * 2 + (other.theme === study.theme ? 1 : 0),
    }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.other);
}

export function getAdjacentCaseStudies(slug: string) {
  const index = caseStudies.findIndex((study) => study.slug === slug);
  if (index === -1) return { previous: null, next: null };

  return {
    previous: index > 0 ? caseStudies[index - 1] : null,
    next: index < caseStudies.length - 1 ? caseStudies[index + 1] : null,
  };
}
