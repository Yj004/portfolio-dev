import { ArrowDown, ArrowRight } from "lucide-react";
import type { FlowStep } from "@/lib/skill-blueprints";

type SkillFlowDiagramProps = {
  title: string;
  subtitle: string;
  steps: FlowStep[];
};

export function SkillFlowDiagram({ title, subtitle, steps }: SkillFlowDiagramProps) {
  return (
    <section className="mb-10 rounded-xl border border-[#dadce0] overflow-hidden bg-white">
      <div className="px-5 py-4 bg-[#f8f9fa] border-b border-[#dadce0]">
        <p className="text-[11px] font-medium uppercase tracking-wide text-[#1a73e8]">
          Pipeline Flow Diagram
        </p>
        <h2 className="text-base font-medium text-[#202124] mt-0.5">{title}</h2>
        <p className="text-xs text-[#5f6368] mt-0.5">{subtitle}</p>
      </div>

      {/* Connected Pipeline Diagram */}
      <div className="p-5">
        {/* High-level visual strip */}
        <div className="mb-6 p-3.5 rounded-lg bg-[#f8fbff] border border-[#d2e3fc] overflow-x-auto">
          <div className="flex items-center gap-2 min-w-max">
            {steps.map((step, idx) => (
              <div key={step.stage} className="flex items-center gap-2">
                <div className="px-3 py-1.5 rounded-lg bg-white border border-[#d2e3fc] shadow-xs">
                  <div className="text-[10px] font-semibold text-[#1a73e8] uppercase tracking-wide">
                    {step.stage}
                  </div>
                  <div className="text-xs font-medium text-[#202124] whitespace-nowrap">
                    {step.title}
                  </div>
                </div>
                {idx < steps.length - 1 && (
                  <ArrowRight size={16} className="text-[#1a73e8] shrink-0" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Detailed stage cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {steps.map((step, idx) => (
            <div key={step.stage} className="relative flex flex-col">
              <div className="flex-1 rounded-xl border border-[#dadce0] bg-[#fcfcfd] p-4 hover:border-[#1a73e8] transition-colors">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#e8f0fe] text-[#1a73e8]">
                    {step.stage}
                  </span>
                  <span className="text-[11px] font-mono text-[#5f6368] bg-[#f1f3f4] px-2 py-0.5 rounded">
                    {step.tech}
                  </span>
                </div>
                <h3 className="text-sm font-medium text-[#202124]">{step.title}</h3>
                <p className="text-xs text-[#4d5156] mt-1.5 leading-relaxed">
                  {step.description}
                </p>
              </div>
              {idx < steps.length - 1 && (
                <div className="flex justify-center py-1 md:hidden text-[#1a73e8]">
                  <ArrowDown size={16} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
