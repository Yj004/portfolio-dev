"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { GoogleLogo } from "@/components/GoogleLogo";
import { SearchBar } from "@/components/SearchBar";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { ProfileAvatar } from "@/components/ProfileAvatar";
import { ArrowRight } from "lucide-react";
import { ClientLogos } from "@/components/ClientLogos";
import { LiveAgentsOverlay } from "@/components/LiveAgentsOverlay";
import { businessGrowth, metrics, profile, projects } from "@/data/portfolio";
import { suggestedSearches } from "@/lib/search";

const topNavLink =
  "text-[#202124] hover:underline hover:text-[#1a73e8] whitespace-nowrap py-2 px-1 cursor-pointer";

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
      <LiveAgentsOverlay />
      <header className="relative z-20 shrink-0 flex items-center justify-end gap-4 px-4 sm:px-6 py-3 text-sm bg-white">
        <nav className="flex items-center gap-4 sm:gap-6" aria-label="Top navigation">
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
          className="shrink-0 cursor-pointer hover:opacity-90 transition-opacity"
          aria-label="View profile"
          title="Profile"
        >
          <ProfileAvatar size="sm" rounded="full" />
        </Link>
      </header>

      <main className="flex-1 flex flex-col items-center px-4 pt-6 sm:pt-10 pb-16">
        {profile.openToWork && (
          <span className="mb-4 text-xs font-medium px-3 py-1 rounded-full bg-[#e6f4ea] text-[#137333] border border-[#ceead6]">
            Open to opportunities · Senior AI Engineer
          </span>
        )}
        <GoogleLogo size="large" className="mb-6" />
        <SearchBar key="home-search" autoFocus variant="home" />

        <div className="mt-6 w-full max-w-[584px]">
          <p className="text-xs text-[#70757a] mb-2.5 text-center">Try searching for</p>
          <div className="flex flex-wrap justify-center gap-2">
            {suggestedSearches.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => runSearch(term)}
                className="text-xs px-3 py-1.5 rounded-full border border-[#dfe1e5] text-[#1a73e8] hover:bg-[#e8f0fe] hover:border-[#d2e3fc] transition-colors cursor-pointer"
              >
                {term}
              </button>
            ))}
          </div>
        </div>

        {/* Impact & Experience Strip */}
        <section
          aria-label="Key metrics"
          className="mt-12 w-full max-w-[920px] grid grid-cols-2 sm:grid-cols-5 gap-3"
        >
          {metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-xl border border-[#dadce0] bg-[#f8f9fa] px-4 py-3 text-center"
            >
              <div className="text-base sm:text-lg font-semibold text-[#202124]">
                {m.value}
              </div>
              <div className="text-xs text-[#5f6368] mt-0.5">{m.label}</div>
            </div>
          ))}
        </section>

        {/* Business Growth */}
        <section
          aria-label="Business growth"
          className="mt-10 w-full max-w-[920px] rounded-xl border border-[#d2e3fc] bg-[#f8fbff] p-5 grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] gap-4 items-center"
        >
          <div className="text-center sm:text-left">
            <p className="text-xs text-[#5f6368]">{businessGrowth.startLabel}</p>
            <p className="text-2xl font-semibold text-[#202124]">{businessGrowth.startValue}</p>
          </div>
          <div className="flex justify-center text-[#1a73e8]">
            <ArrowRight size={22} />
          </div>
          <div className="text-center sm:text-right">
            <p className="text-xs text-[#5f6368]">{businessGrowth.currentLabel}</p>
            <p className="text-2xl font-semibold text-[#1a73e8]">{businessGrowth.currentValue}</p>
          </div>
          <p className="sm:col-span-3 text-xs text-[#5f6368] text-center">{businessGrowth.note}</p>
        </section>

        {/* Enterprise Clients */}
        <section className="mt-10 w-full max-w-[920px]">
          <ClientLogos
            title="Trusted by enterprise clients"
            subtitle="Leadership teams at these organisations use the platforms I built end-to-end"
          />
        </section>

        {/* What I Know */}
        <section aria-label="What I know" className="mt-10 w-full max-w-[920px]">
          <div className="flex items-baseline justify-between mb-3">
            <div>
              <h2 className="text-base font-medium text-[#202124]">What I Know</h2>
              <p className="text-xs text-[#5f6368] mt-0.5">
                Production AI, Vector Databases &amp; Data Engineering — click any skill to view its architecture &amp; flow diagram
              </p>
            </div>
            <button
              type="button"
              onClick={() => runSearch("skills")}
              className="text-xs text-[#1a73e8] hover:underline cursor-pointer shrink-0"
            >
              All skills →
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {coreExpertise.map((item) => (
              <Link
                key={item.slug}
                href={`/skill/${item.slug}`}
                className="text-left rounded-xl border border-[#dadce0] bg-white p-3.5 hover:border-[#1a73e8] hover:bg-[#f8fbff] transition-colors group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium text-[#1a73e8] group-hover:underline">
                      {item.label}
                    </span>
                    <span className="text-[11px] text-[#5f6368] group-hover:text-[#1a73e8] transition-colors">
                      Flow →
                    </span>
                  </div>
                  {"badge" in item && item.badge && (
                    <span className="mt-1 inline-block text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#e6f4ea] text-[#137333] border border-[#ceead6]">
                      Live: {item.badge}
                    </span>
                  )}
                  <div className="text-xs text-[#5f6368] mt-1.5 leading-relaxed">
                    {item.detail}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* What I've Built */}
        <section aria-label="What I have built" className="mt-10 w-full max-w-[920px]">
          <div className="flex items-baseline justify-between mb-3">
            <div>
              <h2 className="text-base font-medium text-[#202124]">What I&apos;ve Built</h2>
              <p className="text-xs text-[#5f6368] mt-0.5">
                Production platforms, data pipelines, and AI-powered systems with verified KPIs
              </p>
            </div>
            <button
              type="button"
              onClick={() => runSearch("projects")}
              className="text-xs text-[#1a73e8] hover:underline cursor-pointer shrink-0"
            >
              All projects →
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {projects.map((project) => (
              <div
                key={project.slug}
                className="rounded-xl border border-[#dadce0] bg-white p-4 hover:shadow-sm transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <Link
                        href={`/result/proj-${project.slug}`}
                        className="text-base font-medium text-[#1a0dab] hover:underline"
                      >
                        {project.name}
                      </Link>
                      <p className="text-xs text-[#5f6368] mt-0.5">{project.subtitle}</p>
                    </div>
                    {project.deployUrl && (
                      <Link
                        href={`/project/${project.slug}`}
                        className="text-xs px-2.5 py-1 rounded-full bg-[#e8f0fe] text-[#1a73e8] hover:bg-[#d2e3fc] transition-colors shrink-0"
                      >
                        Live view
                      </Link>
                    )}
                  </div>

                  {/* Top Production KPIs */}
                  {project.kpis && project.kpis.length > 0 && (
                    <div className="mt-3 grid grid-cols-3 gap-2">
                      {project.kpis.slice(0, 3).map((kpi) => (
                        <div
                          key={kpi.label}
                          className="rounded-lg bg-[#f8f9fa] border border-[#e8eaed] px-2.5 py-1.5"
                        >
                          <div className="text-xs font-semibold text-[#202124] truncate">
                            {kpi.value}
                          </div>
                          <div className="text-[10px] text-[#5f6368] truncate">
                            {kpi.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <p className="text-xs text-[#3c4043] mt-2.5 leading-relaxed">
                    {project.highlights[0]}
                  </p>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] px-2 py-0.5 rounded-full bg-[#f1f3f4] text-[#3c4043]"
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

      <footer className="bg-[#f2f2f2] text-sm text-[#70757a]">
        <div className="border-b border-[#dadce0] px-6 py-3">India</div>
        <div className="flex flex-col sm:flex-row sm:justify-between gap-3 px-6 py-3">
          <div className="flex flex-wrap gap-4">
            <button type="button" onClick={() => router.push("/search?q=experience")} className="hover:underline cursor-pointer">
              Experience
            </button>
            <button type="button" onClick={() => router.push("/search?q=projects")} className="hover:underline cursor-pointer">
              Projects
            </button>
            <button type="button" onClick={() => router.push("/search?q=onescan")} className="hover:underline cursor-pointer">
              OneScan
            </button>
            <button type="button" onClick={() => router.push("/result/resume-pdf")} className="hover:underline cursor-pointer">
              Resume
            </button>
          </div>
          <div className="flex flex-wrap gap-4">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:underline cursor-pointer">
              <LinkedInIcon size={14} /> LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:underline cursor-pointer">
              <GitHubIcon size={14} /> GitHub
            </a>
            <Link href="/result/contact" className="hover:underline cursor-pointer">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
