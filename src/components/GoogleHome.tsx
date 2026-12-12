"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { GoogleLogo } from "@/components/GoogleLogo";
import { SearchBar } from "@/components/SearchBar";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { ProfileAvatar } from "@/components/ProfileAvatar";
import { ClientLogos } from "@/components/ClientLogos";
import { AiOverviewCard } from "@/components/AiOverviewCard";
import { AiModeBadge } from "@/components/AiModeBadge";
import { businessGrowth, metrics, profile, projects } from "@/data/portfolio";
import { suggestedSearches } from "@/lib/search";

const topNavLink =
  "text-[#444746] hover:text-[#1a73e8] whitespace-nowrap py-2 px-1.5 text-[13px] font-medium cursor-pointer transition-colors";

const coreExpertise = [
  {
    slug: "rag",
    label: "RAG",
    badge: "mailinsider.yashjeet.space",
    detail: "Resume & LinkedIn vector RAG for personalized emails & Q&A",
  },
  {
    slug: "llm-fine-tuning",
    label: "LLM Fine-tuning",
    detail: "Domain adaptation, eval harnesses & structured outputs",
  },
  {
    slug: "vector-databases",
    label: "Vector Databases",
    detail: "Embeddings, HNSW indexes & hybrid semantic retrieval",
  },
  {
    slug: "data-modeling",
    label: "Data Modeling",
    detail: "Multi-tenant BigQuery & SQL/NoSQL schemas (200K+/day)",
  },
  {
    slug: "data-integration",
    label: "Data Integration",
    detail: "Event-driven multi-platform ingestion (<1s lag)",
  },
  {
    slug: "data-cleaning",
    label: "Data Cleaning",
    detail: "112-rule validation engine & 99.9% data-integrity SLA",
  },
  {
    slug: "gcp-cloud-native",
    label: "GCP & Cloud-Native",
    detail: "Cloud Run, BigQuery, Pub/Sub at 4M+ reqs/week",
  },
  {
    slug: "event-driven-backends",
    label: "Event-Driven Backends",
    detail: "FastAPI, Redis/Firestore failover & <500ms p99",
  },
];

export function GoogleHome() {
  const router = useRouter();

  const runSearch = (term: string) => {
    router.push(`/search?q=${encodeURIComponent(term)}`);
    router.refresh();
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <header className="relative z-20 shrink-0 flex items-center justify-end gap-3 sm:gap-5 px-4 sm:px-6 py-3.5">
        <nav className="flex items-center gap-3 sm:gap-5" aria-label="Top navigation">
          <Link href="/result/profile-main" className={topNavLink}>
            About
          </Link>
          <Link href="/result/resume-pdf" className={topNavLink}>
            Resume
          </Link>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={topNavLink}
          >
            LinkedIn
          </a>
          <a href={`mailto:${profile.email}`} className={topNavLink}>
            Gmail
          </a>
        </nav>
        <Link
          href="/result/profile-main"
          className="shrink-0 cursor-pointer hover:opacity-90 transition-opacity ring-2 ring-transparent hover:ring-[#e8f0fe] rounded-full"
          aria-label="View profile"
          title="Profile"
        >
          <ProfileAvatar size="sm" rounded="full" />
        </Link>
      </header>

      <main className="flex-1 flex flex-col items-center px-4 pt-4 sm:pt-8 pb-20">
        <div className="mb-5 flex flex-wrap items-center justify-center gap-2">
          {profile.openToWork && (
            <span className="text-xs font-medium px-3 py-1 rounded-full bg-[#e6f4ea] text-[#137333] border border-[#ceead6]">
              Open to opportunities
            </span>
          )}
          <AiModeBadge label="AI Mode · Portfolio Search" />
        </div>

        <GoogleLogo size="large" className="mb-7" />
        <SearchBar key="home-search" autoFocus variant="home" />

        <div className="mt-7 w-full max-w-[680px]">
          <p className="text-[11px] text-[#80868b] mb-2.5 text-center uppercase tracking-wide font-medium">
            Try AI Mode
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {suggestedSearches.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => runSearch(term)}
                className="text-xs px-3.5 py-1.5 rounded-full border border-[#e3e3e3] bg-white text-[#1a73e8] hover:bg-[#f8f9fa] hover:border-[#d2e3fc] hover:shadow-sm transition-all cursor-pointer"
              >
                {term}
              </button>
            ))}
          </div>
        </div>

        {/* AI Overview — first impression for recruiters */}
        <section className="mt-12 w-full max-w-[920px]">
          <AiOverviewCard />
        </section>

        {/* Impact metrics */}
        <section
          aria-label="Key metrics"
          className="mt-8 w-full max-w-[920px] grid grid-cols-2 sm:grid-cols-5 gap-3"
        >
          {metrics.map((m) => (
            <div
              key={m.label}
              className="g-card px-4 py-4 text-center"
            >
              <div className="text-lg sm:text-xl font-semibold text-[#1f1f1f] tracking-tight">
                {m.value}
              </div>
              <div className="text-[11px] text-[#80868b] mt-1">{m.label}</div>
            </div>
          ))}
        </section>

        {/* Business Growth */}
        <section
          aria-label="Business growth"
          className="mt-8 w-full max-w-[920px] g-card p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] gap-4 items-center bg-gradient-to-br from-[#f8fbff] to-white"
        >
          <div className="text-center sm:text-left">
            <p className="text-xs text-[#80868b]">{businessGrowth.startLabel}</p>
            <p className="text-2xl sm:text-3xl font-semibold text-[#1f1f1f] tracking-tight mt-1">
              {businessGrowth.startValue}
            </p>
          </div>
          <div className="flex justify-center text-[#1a73e8]">
            <div className="h-10 w-10 rounded-full bg-[#e8f0fe] flex items-center justify-center">
              <ArrowRight size={18} />
            </div>
          </div>
          <div className="text-center sm:text-right">
            <p className="text-xs text-[#80868b]">{businessGrowth.currentLabel}</p>
            <p className="text-2xl sm:text-3xl font-semibold text-[#1a73e8] tracking-tight mt-1">
              {businessGrowth.currentValue}
            </p>
          </div>
          <p className="sm:col-span-3 text-xs text-[#80868b] text-center">
            {businessGrowth.note}
          </p>
        </section>

        {/* Enterprise Clients */}
        <section className="mt-10 w-full max-w-[920px]">
          <ClientLogos
            title="Trusted by enterprise clients"
            subtitle="All of these organisations use the applications I built end-to-end to run their operational and user-facing workflows"
          />
        </section>

        {/* What I Know */}
        <section aria-label="What I know" className="mt-12 w-full max-w-[920px]">
          <div className="flex items-end justify-between mb-4 gap-3">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h2 className="g-section-title">What I Know</h2>
                <AiModeBadge label="Skills" />
              </div>
              <p className="g-section-sub">
                Production AI, Vector Databases &amp; Data Engineering — open any skill for architecture &amp; flow
              </p>
            </div>
            <button
              type="button"
              onClick={() => runSearch("skills")}
              className="text-xs font-medium text-[#1a73e8] hover:underline cursor-pointer shrink-0"
            >
              All skills →
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {coreExpertise.map((item) => (
              <Link
                key={item.slug}
                href={`/skill/${item.slug}`}
                className="g-card p-4 group flex flex-col justify-between min-h-[120px]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium text-[#1a73e8]">
                      {item.label}
                    </span>
                    <ArrowUpRight
                      size={14}
                      className="text-[#9aa0a6] group-hover:text-[#1a73e8] transition-colors"
                    />
                  </div>
                  {"badge" in item && item.badge && (
                    <span className="mt-1.5 inline-block text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#e6f4ea] text-[#137333] border border-[#ceead6]">
                      Live: {item.badge}
                    </span>
                  )}
                  <div className="text-xs text-[#444746] mt-2 leading-relaxed">
                    {item.detail}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* What I've Built */}
        <section aria-label="What I have built" className="mt-12 w-full max-w-[920px]">
          <div className="flex items-end justify-between mb-4 gap-3">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h2 className="g-section-title">What I&apos;ve Built</h2>
                <AiModeBadge label="Projects" />
              </div>
              <p className="g-section-sub">
                Production platforms with verified KPIs — AromaPure AI, CommerceOS, OneScan
              </p>
            </div>
            <button
              type="button"
              onClick={() => runSearch("projects")}
              className="text-xs font-medium text-[#1a73e8] hover:underline cursor-pointer shrink-0"
            >
              All projects →
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {projects.map((project) => (
              <div
                key={project.slug}
                className="g-card p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <Link
                        href={`/result/proj-${project.slug}`}
                        className="text-[17px] font-medium text-[#1a0dab] hover:underline tracking-tight"
                      >
                        {project.name}
                      </Link>
                      <p className="text-xs text-[#80868b] mt-0.5">{project.subtitle}</p>
                    </div>
                    {project.deployUrl && (
                      <Link
                        href={`/project/${project.slug}`}
                        className="text-[11px] px-2.5 py-1 rounded-full bg-[#e8f0fe] text-[#1a73e8] hover:bg-[#d2e3fc] transition-colors shrink-0 font-medium"
                      >
                        Live view
                      </Link>
                    )}
                  </div>

                  {project.kpis && project.kpis.length > 0 && (
                    <div className="mt-3.5 grid grid-cols-3 gap-2">
                      {project.kpis.slice(0, 3).map((kpi) => (
                        <div
                          key={kpi.label}
                          className="rounded-2xl bg-[#f8f9fa] border border-[#f1f3f4] px-2.5 py-2"
                        >
                          <div className="text-xs font-semibold text-[#1f1f1f] truncate">
                            {kpi.value}
                          </div>
                          <div className="text-[10px] text-[#80868b] truncate mt-0.5">
                            {kpi.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <p className="text-xs text-[#444746] mt-3 leading-relaxed">
                    {project.highlights[0]}
                  </p>
                </div>
                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] px-2 py-0.5 rounded-full bg-[#f1f3f4] text-[#444746]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="bg-[#f8f9fa] text-sm text-[#70757a] border-t border-[#e8eaed]">
        <div className="border-b border-[#e8eaed] px-6 py-3.5 flex items-center justify-between gap-3">
          <span>India</span>
          <AiModeBadge label="AI Mode enabled" />
        </div>
        <div className="flex flex-col sm:flex-row sm:justify-between gap-3 px-6 py-3.5">
          <div className="flex flex-wrap gap-4">
            <button type="button" onClick={() => router.push("/search?q=experience")} className="hover:text-[#1a73e8] cursor-pointer">
              Experience
            </button>
            <button type="button" onClick={() => router.push("/search?q=projects")} className="hover:text-[#1a73e8] cursor-pointer">
              Projects
            </button>
            <button type="button" onClick={() => router.push("/search?q=onescan")} className="hover:text-[#1a73e8] cursor-pointer">
              OneScan
            </button>
            <button type="button" onClick={() => router.push("/result/resume-pdf")} className="hover:text-[#1a73e8] cursor-pointer">
              Resume
            </button>
          </div>
          <div className="flex flex-wrap gap-4">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-[#1a73e8] cursor-pointer">
              <LinkedInIcon size={14} /> LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-[#1a73e8] cursor-pointer">
              <GitHubIcon size={14} /> GitHub
            </a>
            <Link href="/result/contact" className="hover:text-[#1a73e8] cursor-pointer">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
