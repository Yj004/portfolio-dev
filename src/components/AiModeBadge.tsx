import { Sparkles } from "lucide-react";

type AiModeBadgeProps = {
  label?: string;
  className?: string;
};

export function AiModeBadge({
  label = "AI Mode",
  className = "",
}: AiModeBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#e8f0fe] via-[#f3e8ff] to-[#fce8e6] px-2.5 py-1 text-[11px] font-medium text-[#1a73e8] ring-1 ring-[#d2e3fc]/80 ${className}`}
    >
      <Sparkles size={12} className="text-[#7b61ff]" />
      {label}
    </span>
  );
}
