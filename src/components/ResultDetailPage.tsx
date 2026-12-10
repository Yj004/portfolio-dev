"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, Mail, Phone } from "lucide-react";
import { GoogleLogo } from "@/components/GoogleLogo";
import { SearchBar } from "@/components/SearchBar";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { profile } from "@/data/portfolio";
import {
  getRelatedResults,
  getResultById,
  type ResultDetail,
} from "@/lib/search";
import { getProjectByResultId, projectLivePath } from "@/lib/projects";
import { ProjectFrame } from "@/components/ProjectFrame";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { ClientLogos } from "@/components/ClientLogos";
import { ContactForm } from "@/components/ContactForm";
import { ResumeDownloadCard } from "@/components/KnowledgePanel";
import { DemoCredentials } from "@/components/DemoCredentials";
import { ProfileAvatar } from "@/components/ProfileAvatar";

const categoryLabels: Record<string, string> = {
  profile: "About",
  experience: "Experience",
  project: "Projects",
  skill: "Skills",
  education: "Education",
  contact: "Contact",
};

const categoryColors: Record<string, string> = {
  profile: "#4285F4",
  experience: "#34A853",
  project: "#EA4335",
  skill: "#FBBC05",
  education: "#4285F4",
  contact: "#1a73e8",
};

type ResultDetailPageProps = {
  id: string;
};

export function ResultDetailPage({ id }: ResultDetailPageProps) {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") ?? "";
  const detail = getResultById(id);

  if (!detail) {
    return (
      <div className="min-h-screen bg-white">
        <DetailHeader query={query} />
        <div className="max-w-[800px] mx-auto px-6 py-16 text-center">
          <p className="text-lg text-[#202124]">Result not found</p>
          <Link href={`/search?q=${encodeURIComponent(query)}`} className="mt-4 inline-block text-[#1a73e8] hover:underline">
            ← Back to search results
          </Link>
        </div>
      </div>
    );
  }

  const related = getRelatedResults(detail.relatedIds);
  const backHref = query ? `/search?q=${encodeURIComponent(query)}` : "/search";
  const project = detail.category === "project" ? getProjectByResultId(id) : null;
  const hasDeploy =
    project && "deployUrl" in project && Boolean(project.deployUrl);
  const liveHref =
    hasDeploy && project
      ? `${projectLivePath(project.slug)}${query ? `?q=${encodeURIComponent(query)}` : ""}`
      : null;
  const projectSlug = id.startsWith("proj-") ? id.replace("proj-", "") : null;

  return (
    <div className="min-h-screen bg-surface">
      <DetailHeader query={query} />

      <article className={`mx-auto px-4 sm:px-6 py-6 ${project ? "max-w-[1100px]" : "max-w-[800px]"}`}>
        <Link
          href={backHref}
          className="inline-flex items-center gap-1.5 text-sm text-[#1a73e8] hover:underline mb-6"
        >
          <ArrowLeft size={16} />
          Back to results
        </Link>

        <nav className="text-sm text-[#5f6368] mb-2 flex flex-wrap items-center gap-1">
          <span>portfolio.dev</span>
          <span>›</span>
          <span>{categoryLabels[detail.category]}</span>
          <span>›</span>
          <span className="text-[#202124] truncate">{detail.title}</span>
        </nav>

        <header className="mb-8">
          {id === "profile-main" && (
            <div className="mb-6">
              <ProfileAvatar size="lg" rounded="lg" />
            </div>
          )}
          <div className="flex items-center gap-2 mb-3">
            <span
              className="text-xs font-medium px-2.5 py-1 rounded-full text-white"
              style={{ background: categoryColors[detail.category] }}
            >
              {categoryLabels[detail.category]}
            </span>
            {detail.meta.map((m) => (
              <span key={m} className="text-xs px-2.5 py-1 rounded-full bg-[#f1f3f4] text-[#5f6368]">
                {m}
              </span>
            ))}
          </div>

          <h1 className="text-3xl sm:text-4xl font-normal text-[#202124] leading-tight">
            {detail.title}
          </h1>
          {detail.subtitle && (
            <p className="mt-2 text-lg text-[#5f6368]">{detail.subtitle}</p>
          )}
          <p className="mt-1 text-sm text-[#006621]">{detail.displayUrl}</p>
        </header>

        <div className="prose-portfolio">
          <p className="text-base text-[#4d5156] leading-relaxed border-l-4 border-[#1a73e8] pl-4 mb-8">
            {detail.summary}
          </p>

          {detail.tags && detail.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-8">
              {detail.tags.map((tag) => (
                <span key={tag} className="text-xs px-3 py-1.5 rounded-full bg-[#e8f0fe] text-[#1a73e8] border border-[#d2e3fc]">
                  {tag}
                </span>
              ))}
            </div>
          )}

          {id === "resume-pdf" && (
            <div className="mb-8">
              <ResumeDownloadCard />
            </div>
          )}

          {project && "kpis" in project && project.kpis && project.kpis.length > 0 && (
            <section aria-label="Project KPIs" className="mb-8">
              <h2 className="text-xs font-medium text-[#5f6368] uppercase tracking-wide mb-3">
                Production KPIs &amp; Scale
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {project.kpis.map((kpi) => (
                  <div
                    key={kpi.label}
                    className="rounded-xl border border-[#dadce0] bg-[#f8f9fa] p-3.5"
                  >
                    <div className="text-base sm:text-lg font-semibold text-[#202124]">
                      {kpi.value}
                    </div>
                    <div className="text-xs font-medium text-[#1a73e8] mt-0.5">
                      {kpi.label}
                    </div>
                    {kpi.detail && (
                      <div className="text-[11px] text-[#5f6368] mt-1 leading-snug">
                        {kpi.detail}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {project && "clientsShowcase" in project && project.clientsShowcase && (
            <div className="mb-8 rounded-xl border border-[#dadce0] bg-[#f8f9fa] p-5">
              <ClientLogos
                title="Enterprise clients using this platform"
                subtitle="All of these organisations use this application to run their operational and user-facing workflows"
              />
            </div>
          )}

          {project && liveHref && (
            <>
              {"demoCredentials" in project && project.demoCredentials && (
                <div className="mb-6">
                  <DemoCredentials
                    username={project.demoCredentials.username}
                    password={project.demoCredentials.password}
                  />
                </div>
              )}
              <ProjectLivePreview project={project} liveHref={liveHref} />
            </>
          )}

          {project && !hasDeploy && (
            <div className="mb-8 p-4 rounded-xl border border-outline bg-surface-variant text-sm text-text-secondary">
              <strong className="text-text-primary">No public deployment.</strong> This project is documented as an internal production system — overview and architecture below.
            </div>
          )}

          {projectSlug && <ArchitectureDiagram slug={projectSlug} />}

          {detail.sections.map((section) => (
            <Section key={section.heading} section={section} detail={detail} />
          ))}
        </div>

        {detail.category === "contact" && (
          <>
            <ContactActions />
            <ContactForm />
          </>
        )}

        {related.length > 0 && (
          <footer className="mt-12 pt-8 border-t border-[#ebebeb]">
            <h2 className="text-sm font-medium text-[#70757a] uppercase tracking-wide mb-4">
              Related results
            </h2>
            <ul className="space-y-4">
              {related.map((r) => (
                <li key={r.id}>
                  <Link
                    href={`/result/${r.id}${query ? `?q=${encodeURIComponent(query)}` : ""}`}
                    className="group block"
                  >
                    <h3 className="text-[#1a0dab] text-lg group-hover:underline">
                      {r.title}
                    </h3>
                    <p className="text-sm text-[#006621] truncate">{r.displayUrl}</p>
                    <p className="text-sm text-[#4d5156] mt-0.5 line-clamp-2">{r.snippet}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </footer>
        )}
      </article>
    </div>
  );
}

function ProjectLivePreview({
  project,
  liveHref,
}: {
  project: (typeof import("@/data/portfolio").projects)[number];
  liveHref: string;
}) {
  const isMobile = project.viewport === "mobile";

  return (
    <section className="mb-10 rounded-xl border border-[#dadce0] overflow-hidden google-shadow-2">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-[#f8f9fa] border-b border-[#dadce0]">
        <div>
          <p className="text-xs font-medium text-[#1a73e8] uppercase tracking-wide">
            {isMobile ? "Mobile live deployment" : "Live deployment"}
          </p>
          <p className="text-sm text-[#5f6368] mt-0.5">
            {isMobile
              ? "Opens in mobile phone frame inside portfolio"
              : "Opens inside portfolio — no new tab"}
          </p>
        </div>
        <Link href={liveHref} className="google-btn-primary text-sm !py-2 !px-5">
          {isMobile ? "Open mobile app" : "Open full app"}
        </Link>
      </div>
      <Link href={liveHref} className="block relative group">
        <ProjectFrame project={project} variant="preview" interactive={false} />
        <div className="absolute inset-0 bg-transparent group-hover:bg-[#1a73e8]/5 transition-colors flex items-center justify-center">
          <span className="opacity-0 group-hover:opacity-100 transition-opacity google-btn-primary text-sm !py-2 !px-5 shadow-lg">
            {isMobile ? "Click to open mobile view" : "Click to open in portfolio"}
          </span>
        </div>
      </Link>
    </section>
  );
}

function Section({
  section,
  detail,
}: {
  section: { heading: string; body: string; bullets?: string[] };
  detail: ResultDetail;
}) {
  const isContactLink =
    detail.category === "contact" &&
    (section.heading === "Email" || section.heading === "Phone" || section.heading === "Links");

  return (
    <section className="mb-8">
      <h2 className="text-xl font-medium text-[#202124] mb-3">{section.heading}</h2>
      {section.body && (
        <p className={`text-[#4d5156] leading-relaxed whitespace-pre-line ${isContactLink ? "text-[#1a73e8]" : ""}`}>
          {section.heading === "Email" ? (
            <a href={`mailto:${section.body}`} className="hover:underline">{section.body}</a>
          ) : section.heading === "Phone" ? (
            <a href={`tel:${section.body}`} className="hover:underline">{section.body}</a>
          ) : section.heading === "Links" ? (
            <LinksBody body={section.body} />
          ) : (
            section.body
          )}
        </p>
      )}
      {section.bullets && section.bullets.length > 0 && (
        <ul className="mt-3 space-y-2">
          {section.bullets.map((bullet) => (
            <li key={bullet.slice(0, 50)} className="flex gap-3 text-[#4d5156] leading-relaxed">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1a73e8]" />
              {bullet}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function LinksBody({ body }: { body: string }) {
  const lines = body.split("\n");
  return (
    <span className="space-y-1 block">
      {lines.map((line) => {
        const [label, url] = line.split(": ");
        if (!url) return <span key={line}>{line}</span>;
        return (
          <a key={line} href={url} target="_blank" rel="noopener noreferrer" className="block hover:underline">
            {label}: {url}
          </a>
        );
      })}
    </span>
  );
}

function ContactActions() {
  return (
    <div className="flex flex-wrap gap-3 mt-6 p-4 bg-[#f8f9fa] rounded-lg border border-[#dadce0]">
      <a href={`mailto:${profile.email}`} className="google-btn-primary text-sm !py-2 !px-4">
        <Mail size={16} />
        Send email
      </a>
      <a href={`tel:${profile.phone}`} className="google-btn-outlined text-sm !py-2 !px-4">
        <Phone size={16} />
        Call
      </a>
      <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="google-btn-outlined text-sm !py-2 !px-4">
        <LinkedInIcon size={16} />
        LinkedIn
      </a>
      <a href={profile.github} target="_blank" rel="noopener noreferrer" className="google-btn-outlined text-sm !py-2 !px-4">
        <GitHubIcon size={16} />
        GitHub
      </a>
    </div>
  );
}

function DetailHeader({ query }: { query: string }) {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[#ebebeb]">
      <div className="flex items-center gap-4 sm:gap-6 px-4 sm:px-6 py-4 max-w-[1200px] mx-auto">
        <Link href="/" className="shrink-0 cursor-pointer">
          <GoogleLogo size="small" />
        </Link>
        <SearchBar defaultValue={query} variant="header" />
      </div>
    </header>
  );
}
