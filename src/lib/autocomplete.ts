import { projects } from "@/data/portfolio";
import { suggestedSearchQueries } from "@/lib/search-index";

const STATIC_SUGGESTIONS = [
  "yashjeet singh",
  "software engineer",
  "senior ai engineer",
  "ai engineer",
  "assistant manager",
  "clients",
  "unicommerce",
  "aromapureair admin",
  "aromapureair client app",
  "rag",
  "llm fine-tuning",
  "vector database",
  "data modeling",
  "data integration",
  "data cleaning",
  "gcp backend",
  "genai llm",
  "commerceos",
  "onescan",
  "aromapureair",
  "resume pdf",
  "contact email",
  "experience",
  "skills python",
  ...projects.map((p) => p.name.toLowerCase()),
  ...suggestedSearchQueries,
];

export function getAutocompleteSuggestions(query: string, limit = 8): string[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];

  const scored = STATIC_SUGGESTIONS.map((s) => {
    const lower = s.toLowerCase();
    let score = 0;
    if (lower.startsWith(q)) score += 10;
    else if (lower.includes(q)) score += 5;
    const words = q.split(/\s+/);
    for (const w of words) {
      if (lower.includes(w)) score += 2;
    }
    return { s, score };
  })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);

  return [...new Set(scored.map((x) => x.s))].slice(0, limit);
}
