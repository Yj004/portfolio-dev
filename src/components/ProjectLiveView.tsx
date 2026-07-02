"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ExternalLink, Maximize2, Minimize2, Smartphone } from "lucide-react";
import { useState } from "react";
import { GoogleLogo } from "@/components/GoogleLogo";
import { SearchBar } from "@/components/SearchBar";
import { ProjectFrame } from "@/components/ProjectFrame";
import { DemoCredentials } from "@/components/DemoCredentials";
import type { projects } from "@/data/portfolio";

type Project = (typeof projects)[number];

type ProjectLiveViewProps = {
  project: Project;
};

export function ProjectLiveView({ project }: ProjectLiveViewProps) {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") ?? "";
  const [expanded, setExpanded] = useState(false);
  const isMobile = project.viewport === "mobile";

  const backHref = query
    ? `/result/proj-${project.slug}?q=${encodeURIComponent(query)}`
    : `/result/proj-${project.slug}`;

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex flex-col">
      <header className="shrink-0 bg-white border-b border-[#dadce0] z-50">
        <div className="flex items-center gap-3 sm:gap-6 px-4 sm:px-6 py-3 max-w-[1400px] mx-auto">
          <Link href="/" className="shrink-0 hidden sm:block">
            <GoogleLogo size="small" />
          </Link>
          <div className="flex-1 min-w-0 hidden md:block">
            <SearchBar defaultValue={query} variant="header" />
          </div>
          <div className="flex items-center gap-2 sm:gap-3 ml-auto">
            <Link
              href={backHref}
              className="inline-flex items-center gap-1.5 text-sm text-[#1a73e8] hover:underline px-2"
            >
              <ArrowLeft size={16} />
              <span className="hidden sm:inline">Overview</span>
            </Link>
            {!isMobile && (
              <button
                type="button"
                onClick={() => setExpanded(!expanded)}
                className="p-2 rounded-full hover:bg-[#f1f3f4] text-[#5f6368]"
                aria-label={expanded ? "Show header" : "Expand app"}
              >
                {expanded ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
              </button>
            )}
          </div>
        </div>

        {!expanded && (
          <div className="px-4 sm:px-6 pb-3 max-w-[1400px] mx-auto space-y-3">
            <div className="flex flex-wrap items-center gap-2">
            <span
              className={[
                "text-xs font-medium px-2.5 py-1 rounded-full inline-flex items-center gap-1",
                isMobile
                  ? "bg-[#fce8e6] text-[#c5221f]"
                  : "bg-[#e8f0fe] text-[#1a73e8]",
              ].join(" ")}
            >
              {isMobile && <Smartphone size={12} />}
              {isMobile ? "Mobile deployment" : "Live deployment"}
            </span>
            <h1 className="text-sm sm:text-base font-medium text-[#202124]">
              {project.name}
            </h1>
            <span className="text-sm text-[#5f6368] hidden sm:inline">·</span>
            <span className="text-sm text-[#5f6368] hidden sm:inline">
              {project.subtitle}
            </span>
            <span className="text-xs text-[#006621] ml-auto truncate max-w-[200px] sm:max-w-none">
              portfolio.dev › project › {project.slug}
            </span>
            </div>
            {"demoCredentials" in project && project.demoCredentials && (
              <DemoCredentials
                username={project.demoCredentials.username}
                password={project.demoCredentials.password}
                compact
              />
            )}
          </div>
        )}
      </header>

      <div
        className={[
          "flex-1 flex flex-col",
          expanded && !isMobile ? "fixed inset-0 top-0 z-40 bg-white" : "",
        ].join(" ")}
      >
        {expanded && !isMobile && (
          <div className="flex items-center justify-between px-4 py-2 border-b border-[#dadce0] bg-white">
            <span className="text-sm font-medium text-[#202124]">{project.name}</span>
            <button
              type="button"
              onClick={() => setExpanded(false)}
              className="inline-flex items-center gap-1.5 text-sm text-[#1a73e8] hover:underline"
            >
              <Minimize2 size={16} />
              Exit fullscreen
            </button>
          </div>
        )}

        <div
          className={[
            "flex-1 overflow-hidden",
            isMobile ? "" : expanded ? "bg-white" : "p-3 sm:p-4",
          ].join(" ")}
        >
          <div
            className={[
              "h-full",
              isMobile ? "" : expanded ? "" : "rounded-xl border border-[#dadce0] google-shadow-2 bg-white",
            ].join(" ")}
          >
            <ProjectFrame
              project={project}
              variant="live"
              interactive
              expanded={expanded || isMobile}
            />
          </div>
        </div>
      </div>

      {!expanded && (
        <footer className="shrink-0 py-3 px-4 text-center text-xs text-[#70757a] border-t border-[#dadce0] bg-white">
          Running inside portfolio ·{" "}
          <Link href={backHref} className="text-[#1a73e8] hover:underline">
            Read project overview
          </Link>
          {" · "}
          <span className="inline-flex items-center gap-1">
            <ExternalLink size={12} />
            {project.deployUrl?.replace("https://", "")}
          </span>
        </footer>
      )}
    </div>
  );
}
