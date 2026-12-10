import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, Sparkles } from "lucide-react";
import { GoogleLogo } from "@/components/GoogleLogo";
import { SearchBar } from "@/components/SearchBar";
import { SkillFlowDiagram } from "@/components/SkillFlowDiagram";
import { projects } from "@/data/portfolio";
import {
  getAllSkillSlugs,
  getSkillBlueprint,
  skillBlueprints,
} from "@/lib/skill-blueprints";

export function generateStaticParams() {
  return getAllSkillSlugs().map((slug) => ({ slug }));
}

export const dynamic = "force-static";
export const dynamicParams = false;

export default async function SkillDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const skill = getSkillBlueprint(slug);

  if (!skill) {
    notFound();
  }

  const relatedProjects = projects.filter((p) =>
    skill.relatedProjectSlugs.includes(p.slug)
  );
  const relatedSkills = skill.relatedSkillSlugs
    .map((s) => skillBlueprints[s])
    .filter(Boolean);

  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 z-50 bg-white border-b border-[#ebebeb]">
        <div className="flex items-center gap-4 sm:gap-6 px-4 sm:px-6 py-4 max-w-[1200px] mx-auto">
          <Link href="/" className="shrink-0 cursor-pointer">
            <GoogleLogo size="small" />
          </Link>
          <SearchBar defaultValue={skill.label} variant="header" />
        </div>
      </header>

      <article className="max-w-[1000px] mx-auto px-4 sm:px-6 py-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-[#1a73e8] hover:underline mb-6"
        >
          <ArrowLeft size={16} />
          Back to Home
        </Link>

        <nav className="text-sm text-[#5f6368] mb-2 flex flex-wrap items-center gap-1">
          <span>portfolio.dev</span>
          <span>›</span>
          <span>Skills &amp; Architecture</span>
          <span>›</span>
          <span className="text-[#202124]">{skill.label}</span>
        </nav>

        <header className="mb-8">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-[#e8f0fe] text-[#1a73e8] border border-[#d2e3fc]">
              {skill.category}
            </span>
            <span className="text-xs px-2.5 py-1 rounded-full bg-[#e6f4ea] text-[#137333] border border-[#ceead6]">
              Production Architecture &amp; Flow
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-normal text-[#202124] leading-tight">
            {skill.title}
          </h1>
          <p className="mt-2 text-base sm:text-lg text-[#5f6368]">{skill.subtitle}</p>
        </header>

        {/* Overview */}
        <p className="text-base text-[#3c4043] leading-relaxed border-l-4 border-[#1a73e8] pl-4 mb-8">
          {skill.overview}
        </p>

        {/* Live Application Spotlight (e.g., MailInsider for RAG & Vector DB) */}
        {skill.liveApp && (
          <section className="mb-8 rounded-xl border border-[#d2e3fc] bg-[#f8fbff] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1a73e8] uppercase tracking-wide">
                <Sparkles size={14} />
                {skill.liveApp.tagline}
              </div>
              <h2 className="text-lg font-medium text-[#202124] mt-1">
                {skill.liveApp.name} —{" "}
                <span className="text-[#1a73e8] font-mono text-sm">
                  {skill.liveApp.url.replace("https://", "")}
                </span>
              </h2>
              <p className="text-sm text-[#4d5156] mt-1 leading-relaxed max-w-[640px]">
                {skill.liveApp.description}
              </p>
            </div>
            <a
              href={skill.liveApp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="google-btn-primary text-sm !py-2.5 !px-5 shrink-0 inline-flex items-center gap-2 self-start sm:self-center"
            >
              Open {skill.liveApp.name}
              <ExternalLink size={15} />
            </a>
          </section>
        )}

        {/* Key KPIs */}
        <section aria-label="Skill KPIs" className="mb-10">
          <h2 className="text-sm font-medium text-[#5f6368] uppercase tracking-wide mb-3">
            Key Production Metrics &amp; Capabilities
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {skill.kpis.map((kpi) => (
              <div
                key={kpi.label}
                className="rounded-xl border border-[#dadce0] bg-[#f8f9fa] p-4"
              >
                <div className="text-lg font-semibold text-[#202124]">{kpi.value}</div>
                <div className="text-xs font-medium text-[#1a73e8] mt-0.5">
                  {kpi.label}
                </div>
                <div className="text-xs text-[#5f6368] mt-1">{kpi.detail}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Visual Pipeline Flow Diagram */}
        <SkillFlowDiagram
          title={skill.flowTitle}
          subtitle={skill.flowSubtitle}
          steps={skill.flowSteps}
        />

        {/* Architecture Layers & Data Flows */}
        <section className="mb-10 rounded-xl border border-[#dadce0] overflow-hidden">
          <div className="px-5 py-3.5 bg-[#f8f9fa] border-b border-[#dadce0]">
            <h2 className="text-sm font-medium text-[#202124]">
              System Architecture &amp; Data Flows
            </h2>
            <p className="text-xs text-[#5f6368] mt-0.5">
              Component layers and end-to-end execution paths
            </p>
          </div>
          <div className="p-5 space-y-4 bg-white">
            <div className="grid sm:grid-cols-2 gap-3">
              {skill.architecture.layers.map((layer) => (
                <div
                  key={layer.label}
                  className="rounded-lg border border-[#dadce0] p-3.5 bg-[#f8f9fa]"
                >
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-[#1a73e8] mb-2">
                    {layer.label}
                  </p>
                  <ul className="space-y-1">
                    {layer.items.map((item) => (
                      <li
                        key={item}
                        className="text-xs text-[#3c4043] flex items-center gap-1.5"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#1a73e8] shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="rounded-lg border border-dashed border-[#dadce0] p-3.5">
              <p className="text-[10px] font-semibold uppercase tracking-wide text-[#5f6368] mb-2">
                Execution &amp; Data Flows
              </p>
              <ul className="space-y-2">
                {skill.architecture.dataFlows.map((flow) => (
                  <li
                    key={flow}
                    className="text-xs text-[#3c4043] font-mono flex items-start gap-2"
                  >
                    <span className="text-[#34A853] font-bold">→</span>
                    <span>{flow}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Production Highlights */}
        <section className="mb-10">
          <h2 className="text-xl font-medium text-[#202124] mb-3">
            How I Built &amp; Applied This in Production
          </h2>
          <ul className="space-y-2.5">
            {skill.productionHighlights.map((point) => (
              <li
                key={point}
                className="flex gap-3 text-sm sm:text-base text-[#4d5156] leading-relaxed"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1a73e8]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Related Projects & Skills */}
        <footer className="pt-8 border-t border-[#ebebeb] grid md:grid-cols-2 gap-8">
          {relatedProjects.length > 0 && (
            <div>
              <h3 className="text-xs font-medium text-[#70757a] uppercase tracking-wide mb-3">
                Related Projects
              </h3>
              <ul className="space-y-3">
                {relatedProjects.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/result/proj-${p.slug}`}
                      className="block rounded-lg border border-[#dadce0] p-3 hover:border-[#1a73e8] transition-colors"
                    >
                      <div className="text-sm font-medium text-[#1a0dab] hover:underline">
                        {p.name}
                      </div>
                      <div className="text-xs text-[#5f6368] mt-0.5">{p.subtitle}</div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {relatedSkills.length > 0 && (
            <div>
              <h3 className="text-xs font-medium text-[#70757a] uppercase tracking-wide mb-3">
                Explore Other Skill Flows
              </h3>
              <ul className="space-y-3">
                {relatedSkills.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/skill/${s.slug}`}
                      className="block rounded-lg border border-[#dadce0] p-3 hover:border-[#1a73e8] transition-colors"
                    >
                      <div className="text-sm font-medium text-[#1a73e8]">
                        {s.label} →
                      </div>
                      <div className="text-xs text-[#5f6368] mt-0.5 line-clamp-1">
                        {s.subtitle}
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </footer>
      </article>
    </div>
  );
}
