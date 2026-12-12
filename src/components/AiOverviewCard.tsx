import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { AiModeBadge } from "@/components/AiModeBadge";
import { businessGrowth, metrics, profile } from "@/data/portfolio";

const INSIGHTS = [
  {
    label: "Role",
    value: `${profile.title} · ${profile.designation}`,
  },
  {
    label: "Impact",
    value: `${businessGrowth.startValue} → ${businessGrowth.currentValue}`,
  },
  {
    label: "Scale",
    value: "4M+ CommerceOS reqs/wk · 1M+ events/day",
  },
  {
    label: "Stack",
    value: "RAG · LLM Fine-tuning · Vector DBs · GCP",
  },
];

export function AiOverviewCard({
  compact = false,
}: {
  compact?: boolean;
}) {
  return (
    <section
      aria-label="AI Overview"
      className={[
        "relative overflow-hidden rounded-[28px] border border-[#e8eaed] bg-white",
        "shadow-[0_1px_2px_rgba(60,64,67,0.08),0_8px_24px_rgba(60,64,67,0.06)]",
        compact ? "p-4 sm:p-5" : "p-5 sm:p-6",
      ].join(" ")}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full opacity-70"
        style={{
          background:
            "radial-gradient(circle, rgba(123,97,255,0.18), transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-10 bottom-0 h-40 w-40 rounded-full opacity-60"
        style={{
          background:
            "radial-gradient(circle, rgba(66,133,244,0.16), transparent 70%)",
        }}
      />

      <div className="relative flex flex-wrap items-center gap-2 mb-3">
        <AiModeBadge label="AI Overview" />
        <span className="text-[11px] text-[#80868b]">
          Instant briefing for recruiters
        </span>
      </div>

      <div className="relative flex gap-3">
        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#4285F4] to-[#7b61ff] text-white shadow-md shadow-[#4285F4]/25">
          <Sparkles size={14} />
        </div>
        <div className="min-w-0">
          <p className="text-[15px] sm:text-base text-[#1f1f1f] leading-relaxed">
            <strong className="font-semibold">{profile.name}</strong> is a{" "}
            <strong className="font-semibold">{profile.title}</strong> and{" "}
            <strong className="font-semibold">{profile.designation}</strong>{" "}
            who built <strong className="font-semibold">AromaPureAir</strong>{" "}
            end-to-end — growing business revenue from{" "}
            <strong className="font-semibold">{businessGrowth.startValue}</strong> to{" "}
            <strong className="font-semibold text-[#1a73e8]">
              {businessGrowth.currentValue}
            </strong>
            — and ships production RAG, LLM, and GCP platforms used by enterprises
            like EY, Google, and PwC.
          </p>

          {!compact && (
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {INSIGHTS.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl bg-[#f8f9fa]/90 border border-[#f1f3f4] px-3.5 py-2.5"
                >
                  <div className="text-[10px] uppercase tracking-wide text-[#80868b] font-medium">
                    {item.label}
                  </div>
                  <div className="text-sm text-[#1f1f1f] mt-0.5 leading-snug">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-2">
            {metrics.slice(0, 4).map((m) => (
              <span
                key={m.label}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#f8f9fa] border border-[#e8eaed] px-2.5 py-1 text-[11px] text-[#3c4043]"
              >
                <span className="font-semibold text-[#1a73e8]">{m.value}</span>
                <span className="text-[#80868b]">{m.label}</span>
              </span>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <Link
              href="/result/profile-main"
              className="inline-flex items-center gap-1 rounded-full bg-[#1a73e8] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#1765cc] transition-colors"
            >
              View full profile
              <ArrowUpRight size={13} />
            </Link>
            <Link
              href="/search?q=aromapureair"
              className="inline-flex items-center gap-1 rounded-full border border-[#dadce0] bg-white px-3.5 py-1.5 text-xs font-medium text-[#1a73e8] hover:bg-[#f8f9fa] transition-colors"
            >
              Explore AromaPure AI
            </Link>
            <Link
              href="/skill/rag"
              className="inline-flex items-center gap-1 rounded-full border border-[#dadce0] bg-white px-3.5 py-1.5 text-xs font-medium text-[#1a73e8] hover:bg-[#f8f9fa] transition-colors"
            >
              See RAG architecture
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
