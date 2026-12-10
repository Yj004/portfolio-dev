import { buildKnowledgeChunks, type KnowledgeChunk } from "@/lib/rag-knowledge";

export type EmbeddedChunk = KnowledgeChunk & {
  embedding: number[];
};

const GEMINI_EMBED_MODEL = "text-embedding-004";

// In-memory cache for serverless warm invocations
let cachedEmbeddedChunks: EmbeddedChunk[] | null = null;

export function cosineSimilarity(a: number[], b: number[]): number {
  if (a.length !== b.length || a.length === 0) return 0;
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  const denom = Math.sqrt(normA) * Math.sqrt(normB);
  return denom === 0 ? 0 : dot / denom;
}

export async function embedTextWithGemini(
  text: string,
  apiKey: string
): Promise<number[]> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_EMBED_MODEL}:embedContent?key=${encodeURIComponent(apiKey)}`;

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: `models/${GEMINI_EMBED_MODEL}`,
      content: { parts: [{ text }] },
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Gemini embedding failed (${res.status}): ${errText}`);
  }

  const data = (await res.json()) as { embedding?: { values?: number[] } };
  return data.embedding?.values ?? [];
}

async function getOrBuildVectorIndex(apiKey: string): Promise<EmbeddedChunk[]> {
  if (cachedEmbeddedChunks) return cachedEmbeddedChunks;

  const chunks = buildKnowledgeChunks();

  // Embed all portfolio chunks in parallel (small corpus ~16 chunks -> very fast)
  const embedded = await Promise.all(
    chunks.map(async (chunk) => {
      const embedding = await embedTextWithGemini(
        `${chunk.title}\n${chunk.content}`,
        apiKey
      );
      return { ...chunk, embedding };
    })
  );

  cachedEmbeddedChunks = embedded;
  return embedded;
}

function lexicalScore(query: string, chunk: KnowledgeChunk): number {
  const terms = query
    .toLowerCase()
    .split(/[^a-z0-9+]+/)
    .filter((t) => t.length > 1);
  if (terms.length === 0) return 0;

  const haystack = `${chunk.title} ${chunk.category} ${chunk.content}`.toLowerCase();
  let score = 0;
  for (const term of terms) {
    if (chunk.title.toLowerCase().includes(term)) score += 3;
    if (haystack.includes(term)) score += 1;
  }
  return score;
}

export async function retrieveTopChunks(
  query: string,
  apiKey: string | undefined,
  topK = 5
): Promise<{ chunks: KnowledgeChunk[]; mode: "vector" | "lexical" }> {
  if (apiKey) {
    try {
      const [index, queryEmbedding] = await Promise.all([
        getOrBuildVectorIndex(apiKey),
        embedTextWithGemini(query, apiKey),
      ]);

      const scored = index
        .map((item) => ({
          chunk: {
            id: item.id,
            title: item.title,
            category: item.category,
            url: item.url,
            content: item.content,
          },
          score: cosineSimilarity(queryEmbedding, item.embedding),
        }))
        .sort((a, b) => b.score - a.score)
        .slice(0, topK)
        .map((x) => x.chunk);

      return { chunks: scored, mode: "vector" };
    } catch {
      // Fall back to lexical retrieval if embedding API fails
    }
  }

  const allChunks = buildKnowledgeChunks();
  const scored = allChunks
    .map((chunk) => ({ chunk, score: lexicalScore(query, chunk) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, topK)
    .map((x) => x.chunk);

  return { chunks: scored, mode: "lexical" };
}
