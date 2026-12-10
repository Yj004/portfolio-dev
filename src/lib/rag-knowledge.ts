import {
  businessGrowth,
  clients,
  education,
  experience,
  metrics,
  profile,
  projects,
  skills,
} from "@/data/portfolio";
import { skillBlueprintList } from "@/lib/skill-blueprints";

export type KnowledgeChunk = {
  id: string;
  title: string;
  category: string;
  url: string;
  content: string;
};

export function buildKnowledgeChunks(): KnowledgeChunk[] {
  const chunks: KnowledgeChunk[] = [];

  // 1. Profile & Summary
  chunks.push({
    id: "profile-overview",
    title: `${profile.name} — Profile & Summary`,
    category: "Profile",
    url: "/result/profile-main",
    content: [
      `Name: ${profile.name}`,
      `Title: ${profile.title}`,
      `Tagline: ${profile.tagline}`,
      `Location: ${profile.location} (${profile.availability})`,
      `Contact: Email ${profile.email}, Phone ${profile.phone}, LinkedIn ${profile.linkedin}, GitHub ${profile.github}`,
      `Summary: ${profile.summary}`,
      `Key Metrics: ${metrics.map((m) => `${m.value} ${m.label}`).join(" | ")}`,
    ].join("\n"),
  });

  // 2. Experience
  experience.forEach((exp) => {
    const slug = exp.company.toLowerCase().replace(/\s+/g, "-");
    chunks.push({
      id: `exp-${slug}`,
      title: `${exp.role} at ${exp.company} (${exp.period})`,
      category: "Experience",
      url: `/result/exp-${slug}`,
      content: [
        `Role: ${exp.role} at ${exp.company}`,
        `Period: ${exp.period} · ${exp.location} (${exp.type})`,
        `Highlights:`,
        ...exp.highlights.map((h) => `- ${h}`),
      ].join("\n"),
    });
  });

  // 3. Projects + KPIs
  projects.forEach((proj) => {
    const kpiText =
      "kpis" in proj && proj.kpis
        ? proj.kpis
            .map((k) => `${k.value} ${k.label} (${k.detail})`)
            .join(" | ")
        : "";
    chunks.push({
      id: `proj-${proj.slug}`,
      title: `Project: ${proj.name} — ${proj.subtitle}`,
      category: "Project",
      url: `/result/proj-${proj.slug}`,
      content: [
        `Project: ${proj.name} (${proj.subtitle})`,
        "deployUrl" in proj && proj.deployUrl ? `Live URL: ${proj.deployUrl}` : "Internal production system",
        `Tech Stack: ${proj.stack.join(", ")}`,
        kpiText ? `Production KPIs: ${kpiText}` : "",
        `Highlights:`,
        ...proj.highlights.map((h) => `- ${h}`),
      ]
        .filter(Boolean)
        .join("\n"),
    });
  });

  // 4. Skills by Category
  skills.forEach((group) => {
    const slug = group.category.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    chunks.push({
      id: `skills-${slug}`,
      title: `Skills — ${group.category}`,
      category: "Skills",
      url: `/search?q=${encodeURIComponent(group.category)}`,
      content: `Skill Category: ${group.category}\nTechnologies & Capabilities: ${group.items.join(", ")}`,
    });
  });

  // 5. Skill Blueprints (including MailInsider RAG!)
  skillBlueprintList.forEach((bp) => {
    chunks.push({
      id: `blueprint-${bp.slug}`,
      title: `Architecture: ${bp.title}`,
      category: "Architecture",
      url: `/skill/${bp.slug}`,
      content: [
        `Skill Deep-Dive: ${bp.title} (${bp.category})`,
        bp.liveApp
          ? `Live App: ${bp.liveApp.name} (${bp.liveApp.url}) — ${bp.liveApp.description}`
          : "",
        `Overview: ${bp.overview}`,
        `KPIs: ${bp.kpis.map((k) => `${k.value} ${k.label} (${k.detail})`).join(" | ")}`,
        `Pipeline Flow: ${bp.flowSteps.map((s) => `${s.stage} ${s.title} [${s.tech}]`).join(" -> ")}`,
        `Production Highlights: ${bp.productionHighlights.join(" ")}`,
      ]
        .filter(Boolean)
        .join("\n"),
    });
  });

  // 5b. Enterprise clients & business growth
  chunks.push({
    id: "clients-and-growth",
    title: "Enterprise Clients & Business Growth",
    category: "Clients",
    url: "/search?q=clients",
    content: [
      `Enterprise clients: ${clients.map((c) => c.name).join(", ")}`,
      `Business growth: ${businessGrowth.startValue} monthly revenue when joined, now ${businessGrowth.currentValue} monthly revenue. ${businessGrowth.note}`,
      "Platforms built end-to-end: CommerceOS (used by hundreds of teams; Unicommerce sync, inventory and profitability management, market alert system) and AromaPure Admin & Client App (technicians and operations team admin; enterprise client portal).",
    ].join("\n"),
  });

  // 6. Education
  chunks.push({
    id: "education",
    title: "Education",
    category: "Education",
    url: "/search?q=education",
    content: education
      .map(
        (e) =>
          `${e.degree} at ${e.institution} (${e.period})${e.note ? ` — ${e.note}` : ""}`
      )
      .join("\n"),
  });

  return chunks;
}
