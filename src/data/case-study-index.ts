/**
 * What the command palette searches: each case study's slug, title, tags,
 * stack and aliases. A copy of those fields from `case-studies.ts`, so the
 * palette (loaded on every route) doesn't ship the full studies.
 * `tests/case-study-index.test.ts` fails if it drifts from the source.
 */
export type CaseStudySearchEntry = { slug: string; title: string; tags: string[]; stack: string[]; aliases: string[] };

export const caseStudyIndex: CaseStudySearchEntry[] = [
  {
    "slug": "fabric-data-agent",
    "title": "SAP Sales Analytics with a Fabric Data Agent",
    "tags": [
      "Microsoft Fabric",
      "Data Pipelines",
      "Lakehouse"
    ],
    "stack": [
      "Microsoft Fabric",
      "Data Pipelines",
      "Lakehouse",
      "Warehouse",
      "Power BI"
    ],
    "aliases": [
      "sap sales analytics with a fabric data agent"
    ]
  },
  {
    "slug": "performance-suite",
    "title": "Cross-Departmental Intelligence Suite",
    "tags": [
      "Power BI",
      "MySQL",
      "Azure OpenAI"
    ],
    "stack": [
      "Power BI",
      "MySQL",
      "Azure OpenAI",
      "Power Automate"
    ],
    "aliases": [
      "cross-departmental intelligence suite"
    ]
  },
  {
    "slug": "government-data",
    "title": "Government Data Intelligence",
    "tags": [
      "SQL",
      "Prompt Engineering",
      "NL-to-SQL"
    ],
    "stack": [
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
    "title": "Build Connect: AI Construction Takeoff",
    "tags": [
      "Object Annotation",
      "Prompt Engineering",
      "QA"
    ],
    "stack": [
      "Object Annotation",
      "Prompt Engineering",
      "QA"
    ],
    "aliases": [
      "build connect: ai construction takeoff"
    ]
  }
];
