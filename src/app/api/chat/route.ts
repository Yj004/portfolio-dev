import { NextResponse } from "next/server";
import { retrieveTopChunks } from "@/lib/rag-vector";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

type ChatResult =
  | { ok: true; reply: string; provider: string }
  | { ok: false; error: string };

// Tried in order. Models verified against the Groq /models endpoint for this account.
// (llama-3.3-70b-versatile returned model_not_found for this key.)
const GROQ_MODELS = [
  "openai/gpt-oss-120b",
  "qwen/qwen3.8-27b",
  "openai/gpt-oss-20b",
];

const GEMINI_CHAT_MODELS = [
  "gemini-3.8-flash",
  "gemini-2.5-flash",
  "gemini-flash-latest",
];

const FRIENDLY_FALLBACK =
  "I'm having trouble reaching my AI model right now. Please try again in a moment, or email work.yashjeet@gmail.com.";

async function askGroq(
  model: string,
  apiKey: string,
  systemInstruction: string,
  history: ChatMessage[],
  message: string
): Promise<ChatResult> {
  const isReasoningModel = model.startsWith("openai/gpt-oss");

  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.3,
      max_tokens: 1024,
      // gpt-oss models spend tokens on internal reasoning; keep it short for chat latency.
      ...(isReasoningModel ? { reasoning_effort: "low" } : {}),
      messages: [
        { role: "system", content: systemInstruction },
        ...history.map((m) => ({ role: m.role, content: m.content })),
        { role: "user", content: message },
      ],
    }),
  });

  if (!res.ok) {
    return { ok: false, error: `Groq ${model} (${res.status}): ${await res.text()}` };
  }

  const data = (await res.json()) as {
    choices?: { message?: { content?: string | null } }[];
  };
  const reply = data.choices?.[0]?.message?.content?.trim();
  if (!reply) {
    return { ok: false, error: `Groq ${model} returned an empty response` };
  }

  return { ok: true, reply, provider: `groq:${model}` };
}

async function askGemini(
  model: string,
  apiKey: string,
  systemInstruction: string,
  history: ChatMessage[],
  message: string
): Promise<ChatResult> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      system_instruction: { parts: [{ text: systemInstruction }] },
      contents: [
        ...history.map((m) => ({
          role: m.role === "assistant" ? "model" : "user",
          parts: [{ text: m.content }],
        })),
        { role: "user", parts: [{ text: message }] },
      ],
      generationConfig: { temperature: 0.3, maxOutputTokens: 512 },
    }),
  });

  if (!res.ok) {
    return { ok: false, error: `Gemini ${model} (${res.status}): ${await res.text()}` };
  }

  const data = (await res.json()) as {
    candidates?: { content?: { parts?: { text?: string }[] } }[];
  };
  const reply = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
  if (!reply) {
    return { ok: false, error: `Gemini ${model} returned an empty response` };
  }

  return { ok: true, reply, provider: `gemini:${model}` };
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      message?: string;
      history?: ChatMessage[];
    };

    const message = body.message?.trim();
    if (!message) {
      return NextResponse.json({ error: "Message is required." }, { status: 400 });
    }

    const groqKey = process.env.GROQ_API_KEY;
    const geminiKey = process.env.GEMINI_API_KEY;

    // Retrieval uses Gemini embeddings when available, otherwise lexical search.
    const { chunks, mode } = await retrieveTopChunks(message, geminiKey, 5);

    const sources = chunks.map((c) => ({
      id: c.id,
      title: c.title,
      category: c.category,
      url: c.url,
    }));

    if (!groqKey && !geminiKey) {
      return NextResponse.json({
        reply:
          "The RAG retrieval pipeline is active, but no LLM API key (`GROQ_API_KEY` or `GEMINI_API_KEY`) is configured yet.\n\nTop matching sections:\n" +
          chunks.map((c) => `• **${c.title}**`).join("\n"),
        sources,
        mode,
      });
    }

    const contextBlock = chunks
      .map((c, i) => `[Source ${i + 1}: ${c.title} (${c.category})]\n${c.content}`)
      .join("\n\n---\n\n");

    const systemInstruction = `You are Yashjeet Singh's AI Portfolio Assistant, powered by a live RAG (Retrieval-Augmented Generation) pipeline.
Answer the visitor's or recruiter's question concisely, accurately, and professionally using ONLY the retrieved context below.
- Highlight concrete numbers and KPIs when relevant (e.g., 3+ years experience, CommerceOS 4M+ requests/week with 99.993% success rate / ~273 errors & 100+ active users, MailInsider at mailinsider.yashjeet.space, OneScan <1s lag & 112-rule validation, CommerceOS used by hundreds of teams with Unicommerce sync, AromaPure business revenue grown from $2K/month to ₹3 Cr/month). The owner's title is Senior AI Engineer and Assistant Manager.
- If the context does not contain the answer, politely say so and suggest contacting Yashjeet at work.yashjeet@gmail.com.
- Keep responses well-structured, friendly, and recruiter-ready (3-6 sentences or short bullet points).

RETRIEVED PROFILE CONTEXT:
${contextBlock}`;

    const history = (body.history ?? []).slice(-6);
    const errors: string[] = [];

    // 1) Groq: try each verified model in order.
    if (groqKey) {
      for (const model of GROQ_MODELS) {
        const result = await askGroq(model, groqKey, systemInstruction, history, message);
        if (result.ok) {
          return NextResponse.json({ reply: result.reply, sources, mode, provider: result.provider });
        }
        errors.push(result.error);
      }
    }

    // 2) Gemini: fallback if Groq is unavailable or not configured.
    if (geminiKey) {
      for (const model of GEMINI_CHAT_MODELS) {
        const result = await askGemini(model, geminiKey, systemInstruction, history, message);
        if (result.ok) {
          return NextResponse.json({ reply: result.reply, sources, mode, provider: result.provider });
        }
        errors.push(result.error);
      }
    }

    // Full details go to the server log; visitors get a friendly message.
    console.error("[chat] all LLM providers failed:\n" + errors.join("\n"));
    return NextResponse.json({ error: FRIENDLY_FALLBACK, sources, mode }, { status: 502 });
  } catch (err) {
    console.error("[chat] unexpected error", err);
    return NextResponse.json(
      { error: FRIENDLY_FALLBACK },
      { status: 500 }
    );
  }
}
