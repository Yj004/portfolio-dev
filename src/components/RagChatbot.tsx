"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { MessageSquare, Send, Sparkles, X } from "lucide-react";

type SourceItem = {
  id: string;
  title: string;
  category: string;
  url: string;
};

type Message = {
  role: "user" | "assistant";
  content: string;
  sources?: SourceItem[];
  mode?: "vector" | "lexical";
};

const STARTER_PROMPTS = [
  "Summarize Yashjeet's 3+ years of experience",
  "Tell me about CommerceOS KPIs & scale",
  "How does MailInsider's RAG pipeline work?",
  "What are his top AI & Data Engineering skills?",
];

export function RagChatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hi! I'm Yashjeet's RAG-powered AI assistant. Ask me anything about his 3+ years of experience, CommerceOS KPIs, MailInsider RAG, or skills.",
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg: Message = { role: "user", content: trimmed };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          history: nextHistory.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const data = (await res.json()) as {
        reply?: string;
        sources?: SourceItem[];
        mode?: "vector" | "lexical";
        error?: string;
      };

      if (!res.ok || data.error) {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: data.error ?? "Something went wrong. Please try again.",
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: data.reply ?? "",
            sources: data.sources,
            mode: data.mode,
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Network error — please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 rounded-full bg-[#1a73e8] text-white px-4 py-3 text-sm font-medium shadow-lg hover:bg-[#1557b0] transition-colors cursor-pointer"
          aria-label="Open Ask Yashjeet AI chatbot"
        >
          <Sparkles size={16} />
          <span>Ask Yashjeet AI</span>
        </button>
      ) : (
        <div className="w-[360px] sm:w-[400px] max-w-[calc(100vw-2rem)] h-[540px] max-h-[calc(100vh-3rem)] rounded-2xl border border-[#dadce0] bg-white shadow-2xl flex flex-col overflow-hidden">
          {/* Header */}
          <div className="px-4 py-3 bg-[#f8f9fa] border-b border-[#dadce0] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-[#e8f0fe] text-[#1a73e8] flex items-center justify-center">
                <MessageSquare size={16} />
              </div>
              <div>
                <div className="text-sm font-medium text-[#202124]">
                  Ask Yashjeet AI
                </div>
                <div className="text-[11px] text-[#5f6368]">
                  Live RAG · Groq + Vector Search
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-1.5 rounded-full text-[#5f6368] hover:bg-[#e8eaed] cursor-pointer"
              aria-label="Close chat"
            >
              <X size={16} />
            </button>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-4 space-y-3 bg-white"
          >
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${
                  msg.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.role === "user"
                      ? "bg-[#1a73e8] text-white rounded-br-sm"
                      : "bg-[#f1f3f4] text-[#202124] rounded-bl-sm"
                  }`}
                >
                  {msg.content}
                </div>

                {msg.sources && msg.sources.length > 0 && (
                  <div className="mt-1.5 max-w-[90%] flex flex-wrap gap-1">
                    <span className="text-[10px] text-[#70757a] mr-1 self-center">
                      {msg.mode === "vector" ? "Vector RAG sources:" : "Sources:"}
                    </span>
                    {msg.sources.slice(0, 3).map((src) => (
                      <Link
                        key={src.id}
                        href={src.url}
                        onClick={() => setOpen(false)}
                        className="text-[10px] px-2 py-0.5 rounded-full bg-[#e8f0fe] text-[#1a73e8] hover:underline truncate max-w-[160px]"
                      >
                        {src.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-2 text-xs text-[#5f6368]">
                <span className="h-2 w-2 rounded-full bg-[#1a73e8] animate-pulse" />
                Searching vector index &amp; generating answer...
              </div>
            )}

            {messages.length === 1 && (
              <div className="pt-2 space-y-1.5">
                <p className="text-[11px] text-[#70757a]">Try asking:</p>
                <div className="flex flex-wrap gap-1.5">
                  {STARTER_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => sendMessage(prompt)}
                      className="text-left text-xs px-2.5 py-1.5 rounded-xl border border-[#dadce0] text-[#1a73e8] hover:bg-[#f8fbff] hover:border-[#1a73e8] transition-colors cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="p-3 border-t border-[#dadce0] bg-[#f8f9fa] flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about skills, KPIs, projects..."
              className="flex-1 rounded-full border border-[#dadce0] bg-white px-3.5 py-2 text-xs sm:text-sm text-[#202124] placeholder:text-[#70757a] focus:outline-none focus:border-[#1a73e8]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="h-9 w-9 rounded-full bg-[#1a73e8] text-white flex items-center justify-center hover:bg-[#1557b0] disabled:opacity-40 cursor-pointer shrink-0"
              aria-label="Send message"
            >
              <Send size={15} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
