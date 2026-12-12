"use client";

import Link from "next/link";
import { useState } from "react";
import { Download, FileText } from "lucide-react";
import { experience, metrics, profile, projects } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { ProfileAvatar } from "@/components/ProfileAvatar";

type PanelTab = "overview" | "experience" | "projects";

export function KnowledgePanel({ query }: { query: string }) {
  const [tab, setTab] = useState<PanelTab>("overview");
  const q = query ? `?q=${encodeURIComponent(query)}` : "";

  return (
    <div className="border border-[#e8eaed] rounded-[24px] overflow-hidden shadow-[0_1px_2px_rgba(60,64,67,0.06),0_8px_24px_rgba(60,64,67,0.06)] bg-white">
      <div className="bg-gradient-to-br from-[#f8fbff] to-[#f8f9fa] p-4 border-b border-[#e8eaed]">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h2 className="text-lg text-[#1f1f1f] font-medium tracking-tight">{profile.name}</h2>
            <p className="text-sm text-[#444746] mt-0.5">{profile.title}</p>
            {"designation" in profile && profile.designation && (
              <p className="text-xs text-[#80868b] mt-0.5">{profile.designation}</p>
            )}
          </div>
          {profile.openToWork && (
            <span className="shrink-0 text-[10px] font-medium px-2 py-1 rounded-full bg-[#e6f4ea] text-[#137333] border border-[#ceead6]">
              Open to work
            </span>
          )}
        </div>
      </div>

      <nav className="flex border-b border-[#e8eaed] text-xs">
        {(
          [
            ["overview", "Overview"],
            ["experience", "Experience"],
            ["projects", "Projects"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={[
              "flex-1 py-2.5 font-medium transition-colors",
              tab === id
                ? "text-google-blue border-b-2 border-google-blue -mb-px"
                : "text-text-secondary hover:text-text-primary",
            ].join(" ")}
          >
            {label}
          </button>
        ))}
      </nav>

      <div className="p-4">
        {tab === "overview" && (
          <>
            <div className="flex gap-4">
              <ProfileAvatar size="md" rounded="lg" />
              <div className="text-sm text-text-secondary space-y-1 min-w-0">
                <p>{profile.tagline}</p>
                <p>{profile.location}</p>
                <p>{profile.availability}</p>
              </div>
            </div>
            <dl className="mt-4 grid grid-cols-2 gap-2">
              {metrics.map((m) => (
                <div key={m.label} className="text-center p-2 rounded bg-surface-variant">
                  <dt className="text-sm font-medium text-google-blue">{m.value}</dt>
                  <dd className="text-[10px] text-text-secondary mt-0.5">{m.label}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-4 pt-4 border-t border-outline space-y-2">
              <Link href={`/result/profile-main${q}`} className="block text-sm text-google-blue hover:underline">
                View full profile →
              </Link>
              <Link href={`/result/resume-pdf${q}`} className="flex items-center gap-2 text-sm text-google-blue hover:underline">
                <FileText size={14} />
                Download resume (PDF)
              </Link>
              <a href={`mailto:${profile.email}`} className="block text-sm text-google-blue hover:underline truncate">
                {profile.email}
              </a>
              <div className="flex gap-4 pt-1">
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm text-google-blue hover:underline">
                  <LinkedInIcon size={14} /> LinkedIn
                </a>
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm text-google-blue hover:underline">
                  <GitHubIcon size={14} /> GitHub
                </a>
              </div>
            </div>
          </>
        )}

        {tab === "experience" && (
          <ul className="space-y-4">
            {experience.map((job) => (
              <li key={job.company}>
                <Link
                  href={`/result/${job.company === "AVA International" ? "exp-ava-international" : "exp-longway-india"}${q}`}
                  className="group"
                >
                  <p className="text-sm font-medium text-text-primary group-hover:text-google-blue">
                    {job.role}
                  </p>
                  <p className="text-xs text-google-blue">{job.company}</p>
                  <p className="text-xs text-text-tertiary mt-0.5">{job.period}</p>
                </Link>
              </li>
            ))}
          </ul>
        )}

        {tab === "projects" && (
          <ul className="space-y-3">
            {projects.map((p) => (
              <li key={p.slug}>
                <Link href={`/result/proj-${p.slug}${q}`} className="group block">
                  <p className="text-sm font-medium text-text-primary group-hover:text-google-blue">
                    {p.name}
                  </p>
                  <p className="text-xs text-text-secondary line-clamp-1">{p.subtitle}</p>
                  {"deployUrl" in p && p.deployUrl ? (
                    <span className="text-[10px] text-[#137333]">Live demo</span>
                  ) : (
                    <span className="text-[10px] text-text-tertiary">Overview only</span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export function ResumeDownloadCard() {
  return (
    <a
      href="/yashjeet-singh-resume.pdf"
      download="Yashjeet-Singh-Resume.pdf"
      className="inline-flex items-center gap-2 google-btn-primary text-sm !py-2.5 !px-6"
    >
      <Download size={18} />
      Download resume (PDF)
    </a>
  );
}
