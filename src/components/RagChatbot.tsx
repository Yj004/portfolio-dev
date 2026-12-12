"use client";

import { useState, useRef, useEffect, type ReactNode } from "react";
import Link from "next/link";
import {
  ArrowUp,
  BookOpen,
  Briefcase,
  Layers,
  Minimize2,
  RotateCcw,
  Sparkles,
  Zap,
} from "lucide-react";
import { ProfileAvatar } from "@/components/ProfileAvatar";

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
  provider?: string;
};

const STARTERS = [
  {
    icon: Briefcase,
    label: "Experience",
    prompt: "Summarize Yashjeet's 3+ years of experience as a Senior AI Engineer",
  },
  {
    icon: Zap,
    label: "CommerceOS",
    prompt: "Tell me about CommerceOS KPIs, Unicommerce sync, and scale",
  },
  {
    icon: Layers,
    label: "AromaPure AI",
    prompt: "How did AromaPureAir grow from $2K to ₹3 Cr/month, and who uses it?",
  },
  {
    icon: BookOpen,
    label: "RAG Pipeline",
    prompt: "How does MailInsider's RAG pipeline work?",
  },
];

const WELCOME =
  "Hey — I'm **Yashjeet's AI**, powered by live RAG over his profile, projects, and KPIs.\n\nAsk about **AromaPure AI**, **CommerceOS**, experience, or skills. I'll answer with grounded sources.";

function renderInlineMarkdown(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

function MessageBody({ content }: { content: string }) {
  const lines = content.split("\n");
  const nodes: ReactNode[] = [];
  let listBuffer: string[] = [];

  const flushList = () => {
    if (listBuffer.length === 0) return;
    nodes.push(
      <ul key={`ul-${nodes.length}`} className="my-1.5 space-y-1 pl-0">
        {listBuffer.map((item, i) => (
          <li key={i} className="flex gap-2 text-[13px] leading-relaxed text-[#e8eaed]">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#8ab4f8]" />
            <span>{renderInlineMarkdown(item)}</span>
          </li>
        ))}
      </ul>
    );
    listBuffer = [];
  };

  lines.forEach((line, idx) => {
    const bullet = line.match(/^\s*[-•*]\s+(.*)$/) || line.match(/^\s*\d+\.\s+(.*)$/);
    if (bullet) {
      listBuffer.push(bullet[1]);
      return;
    }
    flushList();
    if (line.trim() === "") {
      nodes.push(<div key={`sp-${idx}`} className="h-2" />);
      return;
    }
    nodes.push(
      <p key={`p-${idx}`} className="text-[13px] leading-relaxed text-[#e8eaed]">
        {renderInlineMarkdown(line)}
      </p>
    );
  });
  flushList();

  return <div className="space-y-0.5">{nodes}</div>;
}

export function RagChatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: WELCOME },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, loading]);

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => inputRef.current?.focus(), 280);
      return () => clearTimeout(t);
    }
  }, [open]);

  const resetChat = () => {
    setMessages([{ role: "assistant", content: WELCOME }]);
    setInput("");
  };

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
        provider?: string;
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
            provider: data.provider,
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Network error — please try again." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const isEmpty = messages.length === 1;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {/* Panel */}
      {open && (
        <div
          className="rag-chat-panel w-[min(420px,calc(100vw-1.5rem))] h-[min(640px,calc(100vh-6rem))] flex flex-col overflow-hidden rounded-[28px] border border-white/10 shadow-[0_25px_80px_-12px_rgba(0,0,0,0.55)]"
          style={{
            background:
              "linear-gradient(165deg, rgba(22,24,32,0.97) 0%, rgba(12,14,20,0.98) 55%, rgba(10,12,18,0.99) 100%)",
            backdropFilter: "blur(24px)",
          }}
        >
          {/* Ambient glow */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-40 opacity-60"
            style={{
              background:
                "radial-gradient(ellipse at 70% 0%, rgba(66,133,244,0.35), transparent 60%)",
            }}
          />

          {/* Header */}
          <header className="relative z-10 flex items-center justify-between gap-3 px-4 pt-4 pb-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative shrink-0">
                <div className="h-10 w-10 rounded-full ring-2 ring-[#4285F4]/40 overflow-hidden">
                  <ProfileAvatar size="sm" rounded="full" className="!h-10 !w-10 !border-0" />
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-[#34A853] ring-2 ring-[#0c0e14]" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <h2 className="text-sm font-semibold text-white truncate">
                    Ask Yashjeet AI
                  </h2>
                  <span className="shrink-0 rounded-full bg-[#4285F4]/20 px-1.5 py-0.5 text-[9px] font-medium uppercase tracking-wider text-[#8ab4f8]">
                    Live RAG
                  </span>
                </div>
                <p className="text-[11px] text-[#9aa0a6] truncate">
                  Grounded on profile · projects · KPIs
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={resetChat}
                className="p-2 rounded-full text-[#9aa0a6] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                title="New chat"
                aria-label="Reset chat"
              >
                <RotateCcw size={15} />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-2 rounded-full text-[#9aa0a6] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Minimize chat"
              >
                <Minimize2 size={15} />
              </button>
            </div>
          </header>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="relative z-10 flex-1 overflow-y-auto px-3.5 pb-2 space-y-4 scrollbar-thin"
          >
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex gap-2.5 ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {msg.role === "assistant" && (
                  <div className="mt-1 h-7 w-7 shrink-0 rounded-full bg-gradient-to-br from-[#4285F4] to-[#8ab4f8] flex items-center justify-center shadow-lg shadow-[#4285F4]/20">
                    <Sparkles size={12} className="text-white" />
                  </div>
                )}

                <div
                  className={`max-w-[85%] ${
                    msg.role === "user" ? "items-end" : "items-start"
                  } flex flex-col gap-1.5`}
                >
                  <div
                    className={
                      msg.role === "user"
                        ? "rounded-[20px] rounded-br-md bg-gradient-to-br from-[#1a73e8] to-[#174ea6] px-3.5 py-2.5 text-[13px] leading-relaxed text-white shadow-lg shadow-[#1a73e8]/25"
                        : "rounded-[20px] rounded-bl-md bg-white/[0.06] border border-white/10 px-3.5 py-2.5 backdrop-blur-sm"
                    }
                  >
                    {msg.role === "assistant" ? (
                      <MessageBody content={msg.content} />
                    ) : (
                      <p className="whitespace-pre-wrap">{msg.content}</p>
                    )}
                  </div>

                  {msg.sources && msg.sources.length > 0 && (
                    <div className="w-full space-y-1.5 pl-0.5">
                      <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-[#70757a]">
                        <span className="h-px flex-1 bg-white/10" />
                        <span>
                          {msg.mode === "vector" ? "Vector sources" : "Sources"}
                        </span>
                        <span className="h-px flex-1 bg-white/10" />
                      </div>
                      <div className="flex flex-col gap-1">
                        {msg.sources.slice(0, 3).map((src) => (
                          <Link
                            key={src.id}
                            href={src.url}
                            onClick={() => setOpen(false)}
                            className="group flex items-center gap-2 rounded-xl border border-white/8 bg-white/[0.04] px-2.5 py-1.5 hover:bg-white/[0.08] hover:border-[#4285F4]/40 transition-colors"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-[#34A853] shrink-0" />
                            <span className="text-[11px] text-[#bdc1c6] group-hover:text-white truncate flex-1">
                              {src.title}
                            </span>
                            <span className="text-[9px] uppercase tracking-wide text-[#70757a] shrink-0">
                              {src.category}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex gap-2.5 items-start">
                <div className="mt-1 h-7 w-7 shrink-0 rounded-full bg-gradient-to-br from-[#4285F4] to-[#8ab4f8] flex items-center justify-center">
                  <Sparkles size={12} className="text-white animate-pulse" />
                </div>
                <div className="rounded-[20px] rounded-bl-md bg-white/[0.06] border border-white/10 px-4 py-3">
                  <div className="flex items-center gap-1.5">
                    <span className="rag-dot h-1.5 w-1.5 rounded-full bg-[#8ab4f8]" />
                    <span className="rag-dot h-1.5 w-1.5 rounded-full bg-[#8ab4f8] [animation-delay:0.15s]" />
                    <span className="rag-dot h-1.5 w-1.5 rounded-full bg-[#8ab4f8] [animation-delay:0.3s]" />
                    <span className="ml-2 text-[11px] text-[#9aa0a6]">
                      Searching vector index…
                    </span>
                  </div>
                </div>
              </div>
            )}

            {isEmpty && !loading && (
              <div className="grid grid-cols-2 gap-2 pt-1">
                {STARTERS.map((s) => (
                  <button
                    key={s.label}
                    type="button"
                    onClick={() => sendMessage(s.prompt)}
                    className="group text-left rounded-2xl border border-white/10 bg-white/[0.04] p-3 hover:bg-white/[0.08] hover:border-[#4285F4]/50 transition-all cursor-pointer"
                  >
                    <s.icon
                      size={14}
                      className="text-[#8ab4f8] mb-1.5 group-hover:scale-110 transition-transform"
                    />
                    <div className="text-[11px] font-medium text-white">{s.label}</div>
                    <div className="text-[10px] text-[#9aa0a6] mt-0.5 line-clamp-2 leading-snug">
                      {s.prompt}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Composer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="relative z-10 p-3 pt-2"
          >
            <div className="flex items-end gap-2 rounded-[22px] border border-white/10 bg-white/[0.06] px-3 py-2 focus-within:border-[#4285F4]/50 focus-within:bg-white/[0.09] transition-colors">
              <textarea
                ref={inputRef}
                value={input}
                rows={1}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage(input);
                  }
                }}
                placeholder="Ask about AromaPure, CommerceOS, skills…"
                className="flex-1 resize-none bg-transparent py-1.5 text-[13px] text-white placeholder:text-[#70757a] focus:outline-none max-h-28 leading-relaxed"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="mb-0.5 h-9 w-9 shrink-0 rounded-full bg-gradient-to-br from-[#4285F4] to-[#1a73e8] text-white flex items-center justify-center shadow-lg shadow-[#4285F4]/30 hover:brightness-110 disabled:opacity-30 disabled:shadow-none cursor-pointer transition-all"
                aria-label="Send message"
              >
                <ArrowUp size={16} strokeWidth={2.5} />
              </button>
            </div>
            <p className="mt-2 text-center text-[10px] text-[#5f6368]">
              Answers grounded in Yashjeet&apos;s live portfolio index
            </p>
          </form>
        </div>
      )}

      {/* Launcher FAB */}
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="rag-fab group relative flex items-center gap-2.5 rounded-full pl-2 pr-5 py-2 text-sm font-medium text-white cursor-pointer"
          aria-label="Open Ask Yashjeet AI chatbot"
        >
          <span className="rag-fab-pulse absolute inset-0 rounded-full" />
          <span className="relative h-10 w-10 rounded-full bg-white/15 ring-1 ring-white/25 flex items-center justify-center overflow-hidden">
            <ProfileAvatar size="sm" rounded="full" className="!h-10 !w-10 !border-0" />
          </span>
          <span className="relative flex flex-col items-start leading-tight">
            <span className="text-[13px] font-semibold">Ask Yashjeet AI</span>
            <span className="text-[10px] text-white/70 font-normal">
              Live RAG assistant
            </span>
          </span>
          <span className="relative ml-0.5 h-2 w-2 rounded-full bg-[#34A853] shadow-[0_0_8px_#34A853]" />
        </button>
      )}
    </div>
  );
}
