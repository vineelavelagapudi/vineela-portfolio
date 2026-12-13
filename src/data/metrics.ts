import type { MetricId } from "@/data/metric-ids";

/**
 * Every measured figure in the portfolio, with how it was measured.
 *
 * `get_metric` answers from this list (and only this list), case studies show
 * the context as "how measured" notes, and answer cards point at an entry by id.
 * Written for visitors as much as for the model: third person, plain.
 */
export interface MetricEntry {
  /** Stable id: results, cards and pillars point at it. */
  id: MetricId;
  keys: string[];
  value: string;
  context: string;
  source: string;
}

export const METRICS: MetricEntry[] = [
  {
    "id": "publishing-effort",
    "keys": [
      "publishing effort"
    ],
    "value": "95%",
    "context": "Reduction in manual publishing effort from automating month-end reporting.",
    "source": "Cross-Departmental Intelligence Suite"
  },
  {
    "id": "reporting-consistency",
    "keys": [
      "reporting consistency"
    ],
    "value": "90%",
    "context": "Improvement in reporting consistency from standardised KPIs.",
    "source": "Cross-Departmental Intelligence Suite"
  },
  {
    "id": "regional-adoption",
    "keys": [
      "regional adoption"
    ],
    "value": "70%",
    "context": "Improvement in adoption among regional leads.",
    "source": "Cross-Departmental Intelligence Suite"
  },
  {
    "id": "presales-turnaround",
    "keys": [
      "presales turnaround"
    ],
    "value": "40%",
    "context": "Reduction in presales turnaround time from standard solution patterns.",
    "source": "Resume"
  },
  {
    "id": "subsidiaries",
    "keys": [
      "subsidiaries"
    ],
    "value": "14",
    "context": "Subsidiaries consolidated into one Power BI model.",
    "source": "Resume"
  },
  {
    "id": "case-study-count",
    "keys": [
      "case study count"
    ],
    "value": "4",
    "context": "Case studies on this site.",
    "source": "Resume"
  }
];
