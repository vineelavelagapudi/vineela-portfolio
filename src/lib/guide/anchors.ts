/** The homepage sections the scroll companion follows, in page order. */
export const SECTION_IDS = ["about", "experience", "work", "skills", "nex", "contact"];

/** Starter questions the ask bubble offers, chosen by the section in view. */
export const SECTION_CHIPS: Record<string, string[]> = {
  hero: ["What does Vineela work on?", "Show me the strongest result", "What tools does she use?"],
  about: ["What is her experience?", "What has she automated?"],
  experience: ["What did she build at MSRcosmos?", "What is Build Connect?"],
  work: ["Tell me about the Fabric Data Agent", "What did she automate with Power BI?", "What is Build Connect?"],
  skills: ["What is her Power BI experience?", "What is her GenAI stack?"],
  nex: ["How do you pick a tool?", "What won't you answer?", "Show me your trace"],
  contact: ["How do I reach her?"],
  "work-index": ["Which study should I read first?", "Which study shows her SQL work?", "Which study shows GenAI work?"],
  "case-study": ["What did she do here?", "What was the result?"],
};
