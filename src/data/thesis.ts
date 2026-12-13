import type { CaseStudySlug } from "@/data/case-studies";
import type { MetricId } from "@/data/metric-ids";

/**
 * The one argument the site makes, and the four pillars it rests on.
 *
 * The hero, About, the case studies and Nex's prompt all read this, so the
 * story can't drift between them. Each pillar points at one measured figure
 * (`METRICS`, by id) and, where one exists, the case study that proves it.
 */
export type PillarId = "quality" | "tools" | "retrieval" | "cost";

export interface Pillar {
  id: PillarId;
  label: string;
  /** One line: what this pillar claims. */
  claim: string;
  metricId: MetricId;
  /** The study that proves it, or null when no single study does. */
  studySlug: CaseStudySlug | null;
  /** What a visitor asks Nex to see the evidence. */
  askPrompt: string;
}

export const THESIS = "Vineela turns complex data into clear decisions.";

export const PILLARS: readonly Pillar[] = [];

export const PILLAR_IDS = PILLARS.map((pillar) => pillar.id);

export function pillarById(id: PillarId) {
  return PILLARS.find((pillar) => pillar.id === id)!;
}
