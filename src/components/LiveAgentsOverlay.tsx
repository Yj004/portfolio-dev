"use client";

import { useEffect, useState } from "react";
import { Bot, Eye, EyeOff, Pause, Play } from "lucide-react";

type AgentWaypoint = {
  x: number; // percentage of viewport width (8..90)
  y: number; // percentage of viewport height (12..86)
  action: string;
  carrying?: string;
};

type AgentConfig = {
  id: string;
  name: string;
  color: string;
  bg: string;
  waypoints: AgentWaypoint[];
};

const AGENTS: AgentConfig[] = [
  {
    id: "rag-agent",
    name: "RAG Agent",
    color: "#1a73e8",
    bg: "#e8f0fe",
    waypoints: [
      { x: 22, y: 26, action: "Scanning search index..." },
      { x: 64, y: 34, action: "Verifying MailInsider RAG" },
      { x: 18, y: 62, action: "Evaluating vector recall: 99.4%" },
      { x: 74, y: 56, action: "Checking LLM fine-tuning flow" },
      { x: 48, y: 22, action: "Grounded Q&A ready" },
    ],
  },
  {
    id: "kpi-agent",
    name: "KPI & BI Agent",
    color: "#137333",
    bg: "#e6f4ea",
    waypoints: [
      { x: 76, y: 28, action: "Auditing $2K → ₹3 Cr/mo growth" },
      { x: 30, y: 48, action: "Checking 4M+ reqs/wk SLA" },
      { x: 82, y: 68, action: "Verifying EY, Google & PwC logos" },
      { x: 52, y: 74, action: "99.993% CommerceOS uptime ✓" },
      { x: 20, y: 38, action: "Evaluating 700+ IoT devices" },
    ],
  },
  {
    id: "drag-agent",
    name: "UI Drag Agent",
    color: "#d93025",
    bg: "#fce8e6",
    waypoints: [
      { x: 14, y: 52, action: "Picking up RAG node...", carrying: "RAG" },
      { x: 58, y: 44, action: "Dropping into Vector DB", carrying: "RAG" },
      { x: 80, y: 36, action: "Grabbing Unicommerce sync", carrying: "Unicommerce" },
      { x: 36, y: 78, action: "Linking to CommerceOS", carrying: "Unicommerce" },
      { x: 68, y: 66, action: "Arranging Jewar Airport card", carrying: "Noida Airport" },
    ],
  },
];

export function LiveAgentsOverlay() {
  const [visible, setVisible] = useState(true);
  const [paused, setPaused] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!visible || paused) return;
    const interval = setInterval(() => {
      setStep((s) => s + 1);
    }, 3200);
    return () => clearInterval(interval);
  }, [visible, paused]);

  return (
    <>
      {/* Autonomous Agent Cursors Layer (never blocks clicks) */}
      {visible && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-30 overflow-hidden hidden sm:block"
        >
          {AGENTS.map((agent, idx) => {
            const wp = agent.waypoints[(step + idx) % agent.waypoints.length];
            return (
              <div
                key={agent.id}
                style={{
                  left: `${wp.x}%`,
                  top: `${wp.y}%`,
                  transition:
                    "left 2.4s cubic-bezier(0.22, 1, 0.36, 1), top 2.4s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2 will-change-transform"
              >
                {/* Cursor pointer */}
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill={agent.color}
                  className="drop-shadow-sm"
                >
                  <path
                    d="M4 3l7.5 18 2.6-6.8L21 11.5 4 3z"
                    stroke="#ffffff"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                </svg>

                {/* Agent label & live evaluation action */}
                <div
                  style={{
                    borderColor: agent.color,
                    backgroundColor: "#ffffff",
                  }}
                  className="ml-3 -mt-1 rounded-xl border px-2.5 py-1.5 shadow-md flex flex-col gap-0.5 max-w-[210px]"
                >
                  <div className="flex items-center gap-1.5">
                    <span
                      style={{ backgroundColor: agent.color }}
                      className="h-1.5 w-1.5 rounded-full animate-pulse shrink-0"
                    />
                    <span
                      style={{ color: agent.color }}
                      className="text-[10px] font-semibold uppercase tracking-wide"
                    >
                      {agent.name}
                    </span>
                  </div>
                  <span className="text-[11px] text-[#3c4043] leading-tight whitespace-nowrap">
                    {wp.action}
                  </span>
                  {wp.carrying && (
                    <span
                      style={{
                        backgroundColor: agent.bg,
                        color: agent.color,
                      }}
                      className="mt-0.5 inline-flex items-center gap-1 self-start rounded-md px-1.5 py-0.5 text-[10px] font-mono font-medium border border-dashed border-current"
                    >
                      ⠿ {wp.carrying}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Compact Control Pill (bottom-left, opposite the AI Chatbot button) */}
      <div className="fixed bottom-5 left-5 z-40 hidden sm:flex items-center gap-1.5 rounded-full border border-[#dadce0] bg-white/95 backdrop-blur px-3 py-1.5 shadow-md text-xs text-[#3c4043]">
        <Bot size={14} className="text-[#1a73e8]" />
        <span className="font-medium">
          {visible ? (paused ? "Agents Paused" : "3 AI Agents Live") : "Agents Hidden"}
        </span>
        {visible && (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="ml-1 p-1 rounded-full hover:bg-[#f1f3f4] text-[#5f6368] cursor-pointer"
            title={paused ? "Resume agents" : "Pause agents"}
            aria-label={paused ? "Resume agents" : "Pause agents"}
          >
            {paused ? <Play size={12} /> : <Pause size={12} />}
          </button>
        )}
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          className="p-1 rounded-full hover:bg-[#f1f3f4] text-[#5f6368] cursor-pointer"
          title={visible ? "Hide agents" : "Show agents"}
          aria-label={visible ? "Hide agents" : "Show agents"}
        >
          {visible ? <EyeOff size={12} /> : <Eye size={12} />}
        </button>
      </div>
    </>
  );
}
