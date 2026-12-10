import {
  education,
  experience,
  profile,
  projects,
  RESUME_PATH,
  skills,
} from "@/data/portfolio";
import { suggestedSearchQueries } from "@/lib/search-index";

export type ResultCategory =
  | "profile"
  | "experience"
  | "project"
  | "skill"
  | "education"
  | "contact";

export type SearchResult = {
  id: string;
  title: string;
  displayUrl: string;
  snippet: string;
  category: ResultCategory;
  keywords: string[];
  score?: number;
};

export type DetailSection = {
  heading: string;
  body: string;
  bullets?: string[];
};

export type ResultDetail = {
  id: string;
  title: string;
  subtitle?: string;
  category: ResultCategory;
  displayUrl: string;
  meta: string[];
  summary: string;
  sections: DetailSection[];
  relatedIds: string[];
  tags?: string[];
};

function slugify(text: string) {
  return text.toLowerCase().replace(/[\s()]+/g, "-").replace(/[^a-z0-9-]/g, "");
}

export const resultDetails: Record<string, ResultDetail> = {
  "profile-main": {
    id: "profile-main",
    title: profile.name,
    subtitle: `${profile.title} · ${profile.tagline}`,
    category: "profile",
    displayUrl: `portfolio.dev › about › ${slugify(profile.name)}`,
    meta: [profile.location, profile.availability, "Senior AI Engineer"],
    summary: profile.summary,
    tags: ["GCP", "Backend", "GenAI", "Event-driven"],
    sections: [
      {
        heading: "What I do",
        body: "I design and operate production backend systems on Google Cloud Platform — event-driven pipelines, multi-tenant data platforms, and GenAI automation workflows. I own services end-to-end: architecture, deployment, monitoring, and incident response.",
      },
      {
        heading: "Core strengths",
        bullets: [
          "Event-driven architecture processing 1M+ events/day",
          "Multi-tenant GCP platforms (Cloud Run, BigQuery, Pub/Sub)",
          "Production LLM pipelines with Claude & OpenAI APIs",
          "REST API design with sub-500ms p99 latency",
          "Fault tolerance: idempotent consumers, DLQs, circuit breakers",
        ],
        body: "",
      },
      {
        heading: "Current focus",
        body: "Owning CommerceOS and the AromaPure platform end-to-end as a Senior AI Engineer and Assistant Manager at AVA International, while pursuing a B.Tech in Artificial Intelligence at Gurugram University.",
      },
    ],
    relatedIds: ["profile-metrics", "exp-ava-international", "proj-commerceos", "contact"],
  },
  "profile-metrics": {
    id: "profile-metrics",
    title: "Impact & Metrics",
    subtitle: profile.name,
    category: "profile",
    displayUrl: "portfolio.dev › metrics",
    meta: ["Production scale", "SLA-driven engineering"],
    summary:
      "Quantified impact across platforms I've built and operated — from event throughput to business growth.",
    sections: [
      {
        heading: "1M+ events / day",
        body: "Event-driven ETL pipelines on GCP handle over one million events daily across multi-tenant environments, using idempotent consumers and automated retries to ensure data integrity at scale.",
      },
      {
        heading: "99.9% platform uptime",
        body: "Designed systems with circuit breakers, retry budgets, dead-letter queues, and zero-downtime deploys to maintain high availability for production workloads.",
      },
      {
        heading: "<500ms p99 API latency",
        body: "REST APIs built with FastAPI and async I/O, optimized with RBAC middleware and rate limiting to stay fast under concurrent load.",
      },
      {
        heading: "₹3 Cr/month business revenue",
        body: "Business grew from $2K/month when I joined to ₹3 Cr/month on the platforms I built end-to-end. AromaPure automation lifted client retention from ~60% to ~98% across 80+ enterprise clients.",
      },
    ],
    relatedIds: ["profile-main", "proj-aromapureair", "exp-ava-international"],
  },
  "exp-ava-international": {
    id: "exp-ava-international",
    title: "Senior AI Engineer (Assistant Manager) at AVA International",
    subtitle: "Dec 2025 – Present · Noida, India",
    category: "experience",
    displayUrl: "portfolio.dev › experience › ava-international",
    meta: ["Onsite", "GCP", "GenAI", "Multi-tenant"],
    summary:
      "Senior AI Engineer and Assistant Manager owning CommerceOS and the AromaPure platform end-to-end, plus multi-tenant data platforms and production LLM automation at AVA International.",
    sections: [
      {
        heading: "Role overview",
        body: "Senior AI Engineer and Assistant Manager responsible for end-to-end ownership of CommerceOS and AromaPure: architecture, development, production, daily operations, and critical bug resolution. Also designs cloud-native GCP systems, event-driven ETL, and production GenAI workflows.",
      },
      {
        heading: "Key contributions",
        bullets: experience[0].highlights,
        body: "",
      },
      {
        heading: "Technologies used",
        body: "Google Cloud Platform (Cloud Run, BigQuery, Pub/Sub, IAM, GCS), FastAPI, Docker, Claude Opus/Sonnet, OpenAI APIs, Redis, event-driven microservices.",
      },
    ],
    relatedIds: ["proj-commerceos", "profile-main", "skill-gcp-cloud-run-bigquery-pubsub"],
  },
  "exp-longway-india": {
    id: "exp-longway-india",
    title: "Software Engineer at Longway India",
    subtitle: `${experience[1].period} · ${experience[1].location}`,
    category: "experience",
    displayUrl: "portfolio.dev › experience › longway-india",
    meta: ["Onsite", "Event-driven", "Redis", "OCR"],
    summary:
      "Built OneScan — an event-driven capture system that replaced manual data entry and scaled ingestion across multiple external platforms.",
    sections: [
      {
        heading: "Role overview",
        body: "Backend engineer focused on high-throughput data ingestion, schema validation, and resilient write paths for a multi-platform capture system.",
      },
      {
        heading: "Key contributions",
        bullets: experience[1].highlights,
        body: "",
      },
      {
        heading: "Technologies used",
        body: "Python, Redis, Firestore, event-driven architecture, schema validation engine, AI-assisted OCR pipelines.",
      },
    ],
    relatedIds: ["profile-main", "skill-redis", "skill-python"],
  },
  "proj-commerceos": {
    id: "proj-commerceos",
    title: "CommerceOS",
    subtitle: projects[0].subtitle,
    category: "project",
    displayUrl: "portfolio.dev › projects › commerceos",
    meta: projects[0].stack,
    summary:
      "Enterprise commerce intelligence platform used by hundreds of teams: Unicommerce and multi-platform sync, inventory and profitability management, market alerts, and GenAI forecasting at 4M+ requests/week.",
    tags: projects[0].stack,
    sections: [
      {
        heading: "Overview",
        body: "CommerceOS is an enterprise commerce intelligence platform used by hundreds of teams. It integrates multiple commerce platforms, syncs with Unicommerce for orders, inventory, and fulfilment, and manages inventory and profitability across products and channels. Built on GCP with event-sourced microservices, where each service deploys independently.",
      },
      {
        heading: "Architecture",
        body: "Built on GCP with BigQuery for analytics, Pub/Sub for event streaming, Cloud Run for stateless services, and FastAPI for REST APIs. Docker containers with CI/CD pipelines enable independent deploy paths per microservice.",
        bullets: [
          "Event-sourced microservices with independent deploy pipelines",
          "Pub/Sub message bus for async communication between services",
          "BigQuery as the analytical data warehouse",
          "Circuit breakers, retry budgets, and dead-letter queues for resilience",
        ],
      },
      {
        heading: "GenAI forecasting layer",
        body: "Added an LLM-powered forecasting layer that surfaces reorder signals 48–72 hours ahead of stock depletion. This reduced stockout incidents by approximately 60%, turning reactive inventory management into proactive planning.",
      },
      {
        heading: "Market & business intelligence",
        body: "Market alerts flag whether a product's demand and pricing are trending up or down, so teams can act early. Business-intelligence views evaluate each operation and generate cross-business insights for leadership.",
      },
      {
        heading: "Impact",
        bullets: projects[0].highlights,
        body: "",
      },
    ],
    relatedIds: ["exp-ava-international", "profile-metrics", "skill-fastapi"],
  },
  "proj-aromapureair": {
    id: "proj-aromapureair",
    title: "AromaPureAir Admin",
    subtitle: projects[1].subtitle,
    category: "project",
    displayUrl: "portfolio.dev › projects › aromapureair",
    meta: projects[1].stack,
    summary:
      "Technician and operations admin platform managing 700+ IoT devices across 80+ enterprise clients, with multi-tenant SaaS automation.",
    tags: projects[1].stack,
    sections: [
      {
        heading: "Overview",
        body: "AromaPureAir Admin is the console technicians use for device service work, and the operations team uses it most heavily every day. It handles device state, telemetry ingestion, real-time alerting, and client onboarding for enterprise air purification deployments across India.",
      },
      {
        heading: "Scale & architecture",
        body: "The system manages 700+ IoT devices across 80+ enterprise clients with isolated per-client data pipelines. Multi-tenant SaaS architecture enables new client onboarding without engineering involvement.",
        bullets: [
          "Real-time telemetry ingestion and device state management",
          "Per-client isolated data pipelines for multi-tenancy",
          "Automated alerting and workflow orchestration",
          "Self-service client onboarding flows",
        ],
      },
      {
        heading: "Business impact",
        body: "Automation workflows lifted client retention from approximately 60% to 98%. Together with the AromaPureAir Client App, the platform grew business revenue from $2K/month when I joined to ₹3 Cr/month today.",
      },
      {
        heading: "Key achievements",
        bullets: projects[1].highlights,
        body: "",
      },
    ],
    relatedIds: ["profile-metrics", "exp-longway-india", "skill-python", "proj-aromahpureair-app"],
  },
  "proj-aromahpureair-app": {
    id: "proj-aromahpureair-app",
    title: "AromaPureAir Client App",
    subtitle: projects[2].subtitle,
    category: "project",
    displayUrl: "portfolio.dev › projects › aromahpureair-app",
    meta: projects[2].stack,
    summary:
      "Premium, enterprise-grade client app where customers monitor devices, alerts, and fleet status. Used by EY, Google, PwC, Optum, Bain & Company, Embassy, and major airports.",
    tags: projects[2].stack,
    sections: [
      {
        heading: "Overview",
        body: "The AromaPureAir Client App is the customer-facing portal at app.aromahpureair.com, designed to a high-end enterprise product standard. Enterprise clients use it to monitor IoT air purification devices, receive real-time telemetry alerts, and manage fleet operations from mobile devices in the field.",
      },
      {
        heading: "Mobile-first experience",
        body: "Built and optimized for mobile screen sizes — designed for field teams who need instant device status, alert notifications, and fleet dashboards on the go across 700+ connected devices.",
        bullets: [
          "Real-time device status and telemetry monitoring",
          "Push-style alerts for device anomalies and maintenance",
          "Fleet overview for enterprise client deployments",
          "Mobile-optimized UI for on-site operations teams",
        ],
      },
      {
        heading: "Platform connection",
        body: "Works alongside the AromaPureAir backend platform — the mobile app is the client layer on top of the multi-tenant SaaS infrastructure managing 80+ enterprise accounts.",
      },
      {
        heading: "Demo login",
        body: "Use these credentials to explore the live mobile app:",
        bullets: [
          "Username: DL-CL-25-10005",
          "Password: 123456",
        ],
      },
      {
        heading: "Key features",
        bullets: projects[2].highlights,
        body: "",
      },
    ],
    relatedIds: ["proj-aromapureair", "profile-metrics", "exp-longway-india"],
  },
  "proj-onescan": {
    id: "proj-onescan",
    title: "OneScan",
    subtitle: projects[3].subtitle,
    category: "project",
    displayUrl: "portfolio.dev › projects › onescan",
    meta: [...projects[3].stack, "No public deployment"],
    summary:
      "Event-driven data capture system built at Longway India — integrating 3 external platforms with sub-second ingestion, schema validation, and resilient write paths.",
    tags: projects[3].stack,
    sections: [
      {
        heading: "Overview",
        body: "OneScan replaces manual data entry by capturing events from 3 external platforms into a unified ingestion pipeline. Built as the core data capture layer at Longway India, it reduced ingestion lag from hours to under a second.",
      },
      {
        heading: "Architecture",
        body: "Event-driven capture with a Redis-primary write path and Firestore fallback for fault tolerance during partial outages.",
        bullets: [
          "3 external platform integrations via async event bus",
          "112-rule schema-validation engine on every ingest",
          "Redis-primary / Firestore-fallback — ~40 writes/sec, zero data loss",
          "AI-assisted OCR pipeline for document-based ingestion",
        ],
      },
      {
        heading: "Impact",
        bullets: projects[3].highlights,
        body: "",
      },
      {
        heading: "Deployment",
        body: "OneScan is an internal production system — no public deployment available. This overview documents the architecture and engineering work from the Longway India role.",
      },
    ],
    relatedIds: ["exp-longway-india", "skill-redis", "skill-python", "proj-aromapureair"],
  },
  "resume-pdf": {
    id: "resume-pdf",
    title: `${profile.name} — Resume (PDF)`,
    subtitle: "Download CV",
    category: "profile",
    displayUrl: "portfolio.dev › resume",
    meta: ["PDF", "Senior AI Engineer", "GCP", "GenAI"],
    summary: `Download ${profile.name}'s resume — Senior AI Engineer with experience in GCP, event-driven backends, and production GenAI/LLM integration.`,
    sections: [
      {
        heading: "Download",
        body: `Resume available as PDF. Includes experience at AVA International and Longway India, projects (CommerceOS, AromaPureAir, OneScan), and technical skills.`,
      },
      {
        heading: "Highlights",
        bullets: [
          "1M+ events/day event-driven pipelines on GCP",
          "Production LLM workflows with Claude & OpenAI",
          "Multi-tenant SaaS and IoT fleet backends",
          "B.Tech Artificial Intelligence (in progress)",
        ],
        body: "",
      },
    ],
    relatedIds: ["profile-main", "contact", "proj-commerceos"],
  },
  "contact": {
    id: "contact",
    title: `Contact ${profile.name}`,
    subtitle: "Get in touch",
    category: "contact",
    displayUrl: "portfolio.dev › contact",
    meta: [profile.location, profile.availability],
    summary:
      "Open to full-time roles, contract work, and interesting backend / GenAI projects. Based in India, available remotely worldwide.",
    sections: [
      {
        heading: "Email",
        body: profile.email,
      },
      {
        heading: "Phone",
        body: profile.phone,
      },
      {
        heading: "Links",
        body: `LinkedIn: ${profile.linkedin}\nGitHub: ${profile.github}`,
      },
      {
        heading: "Availability",
        body: `${profile.availability}. Comfortable with onsite roles in India or fully remote positions globally.`,
      },
    ],
    relatedIds: ["profile-main", "exp-ava-international", "proj-commerceos"],
  },
};

skills.forEach((group) => {
  group.items.forEach((item) => {
    const id = `skill-${slugify(item)}`;
    const relatedExp = item.toLowerCase().includes("gcp")
      ? "exp-ava-international"
      : item.toLowerCase().includes("redis")
        ? "exp-longway-india"
        : "profile-main";

    resultDetails[id] = {
      id,
      title: item,
      subtitle: group.category,
      category: "skill",
      displayUrl: `portfolio.dev › skills › ${slugify(item)}`,
      meta: [group.category],
      summary: `${profile.name} uses ${item} in production as part of ${group.category.toLowerCase()} work — building reliable, scalable backend systems.`,
      sections: [
        {
          heading: "Category",
          body: group.category,
        },
        {
          heading: "How it's used",
          body: getSkillUsage(item),
        },
        {
          heading: "Related technologies in this group",
          body: group.items.filter((i) => i !== item).join(" · ") || "Primary skill in this category.",
        },
      ],
      relatedIds: [relatedExp, "profile-main"],
      tags: [item],
    };
  });
});

education.forEach((edu) => {
  const id = `edu-${slugify(edu.institution)}`;
  resultDetails[id] = {
    id,
    title: edu.degree,
    subtitle: edu.institution,
    category: "education",
    displayUrl: `portfolio.dev › education › ${slugify(edu.institution)}`,
    meta: [edu.period, edu.note].filter(Boolean) as string[],
    summary: `${edu.degree} at ${edu.institution} (${edu.period})${edu.note ? ` — ${edu.note}` : ""}.`,
    sections: [
      {
        heading: "Program",
        body: edu.degree,
      },
      {
        heading: "Institution",
        body: edu.institution,
      },
      {
        heading: "Duration",
        body: edu.period,
      },
      ...(edu.note
        ? [{ heading: "Academic performance", body: edu.note }]
        : []),
      {
        heading: "Context",
        body: "Pursuing this degree alongside full-time AI engineering work, applying AI and backend systems knowledge directly in production environments.",
      },
    ],
    relatedIds: ["profile-main", "exp-ava-international"],
  };
});

function getSkillUsage(skill: string): string {
  const usage: Record<string, string> = {
    Python:
      "Primary language for backend services, ETL pipelines, LLM integrations, and IoT telemetry processing across all projects.",
    FastAPI:
      "Used to build production REST APIs with async I/O, RBAC middleware, and rate limiting — achieving <500ms p99 latency under load.",
    "GCP (Cloud Run, BigQuery, Pub/Sub)":
      "Core cloud platform for multi-tenant data platforms, event-driven ETL, and microservices deployment at AVA International.",
    Redis:
      "Primary write path for high-throughput ingestion at Longway India — handling ~40 concurrent writes/sec with Firestore fallback.",
    "Claude (Opus, Sonnet)":
      "Production LLM pipelines with structured prompt chains, agent loops, and output validation for internal automation.",
    "RAG (Retrieval-Augmented Generation)":
      "Production retrieval-augmented generation pipelines pairing semantic embeddings and vector search with LLMs for grounded, low-hallucination answers.",
    "LLM Fine-tuning":
      "Domain-specific LLM fine-tuning, dataset curation, and evaluation workflows to improve task accuracy and reduce inference latency.",
    "Vector Databases":
      "High-dimensional embedding storage, hybrid semantic + metadata search, and fast similarity retrieval powering RAG and AI knowledge workflows.",
    "Data Modeling":
      "Designing multi-tenant analytical and operational schemas in BigQuery, SQL, and NoSQL stores for reliable, scalable querying.",
    "Data Integration":
      "Connecting multi-platform external sources into unified, event-driven ingestion pipelines with idempotent consumers and fault tolerance.",
    "Data Cleaning":
      "Automated schema validation (112+ rules), deduplication, normalization, and anomaly filtering to ensure 99.9% data integrity.",
  };
  return (
    usage[skill] ??
    `Applied in production backend systems as part of ${profile.name}'s work building scalable, fault-tolerant platforms.`
  );
}

const allResults: SearchResult[] = [
  {
    id: "profile-main",
    title: `${profile.name} — ${profile.title} | ${profile.tagline}`,
    displayUrl: resultDetails["profile-main"].displayUrl,
    snippet: profile.summary,
    category: "profile",
    keywords: [
      "yashjeet",
      "singh",
      "about",
      "software engineer",
      "engineer",
      "backend",
      "gcp",
      "genai",
      "llm",
      "rag",
      "llm fine-tuning",
      "vector database",
      "data modeling",
      "data integration",
      "data cleaning",
      "3 years",
      "ai engineer",
      "senior ai engineer",
      "assistant manager",
      "portfolio",
      "who",
    ],
  },
  {
    id: "profile-metrics",
    title: `${profile.name} — Impact & Metrics`,
    displayUrl: resultDetails["profile-metrics"].displayUrl,
    snippet: "1M+ events/day · 99.9% uptime · ₹3 Cr/month business revenue · $2K to ₹3 Cr/month growth.",
    category: "profile",
    keywords: ["metrics", "impact", "uptime", "latency", "events", "revenue", "performance", "scale", "sla"],
  },
  {
    id: "exp-ava-international",
    title: `Senior AI Engineer (Assistant Manager) at AVA International — ${experience[0].period}`,
    displayUrl: resultDetails["exp-ava-international"].displayUrl,
    snippet: `${experience[0].location} · ${experience[0].type}. Multi-tenant GCP platform, 1M+ events/day ETL, production LLM pipelines.`,
    category: "experience",
    keywords: ["ava", "ava international", "experience", "work", "job", "noida", "gcp", "genai", "llm", "etl", "assistant manager", "senior ai engineer", "commerceos", ...experience[0].highlights.join(" ").toLowerCase().split(/\W+/).filter((w) => w.length > 3)],
  },
  {
    id: "exp-longway-india",
    title: `Software Engineer at Longway India — ${experience[1].period}`,
    displayUrl: resultDetails["exp-longway-india"].displayUrl,
    snippet: `${experience[1].location} · ${experience[1].type}. OneScan event-driven capture, Redis/Firestore write path, OCR pipeline.`,
    category: "experience",
    keywords: ["longway", "longway india", "experience", "work", "job", "delhi", "onescan", "redis", "ocr", ...experience[1].highlights.join(" ").toLowerCase().split(/\W+/).filter((w) => w.length > 3)],
  },
  {
    id: "proj-commerceos",
    title: `CommerceOS — ${projects[0].subtitle}`,
    displayUrl: resultDetails["proj-commerceos"].displayUrl,
    snippet: `${projects[0].stack.join(" · ")}. Hundreds of teams, Unicommerce sync, inventory and profitability, market alerts.`,
    category: "project",
    keywords: ["commerceos", "commerce", "project", "gcp", "bigquery", "pubsub", "fastapi", "forecasting", "unicommerce", "inventory", "profitability", "market alerts", "intelligence", ...projects[0].highlights.join(" ").toLowerCase().split(/\W+/).filter((w) => w.length > 3)],
  },
  {
    id: "proj-aromapureair",
    title: `AromaPureAir Admin — ${projects[1].subtitle}`,
    displayUrl: resultDetails["proj-aromapureair"].displayUrl,
    snippet: `${projects[1].stack.join(" · ")}. 700+ IoT devices, 80+ clients, ₹3 Cr/month business revenue.`,
    category: "project",
    keywords: ["aromapureair", "aroma", "iot", "project", "saas", "telemetry", "fleet", "backend", "admin", "technician", "operations", ...projects[1].highlights.join(" ").toLowerCase().split(/\W+/).filter((w) => w.length > 3)],
  },
  {
    id: "proj-aromahpureair-app",
    title: `AromaPureAir Client App — ${projects[2].subtitle}`,
    displayUrl: resultDetails["proj-aromahpureair-app"].displayUrl,
    snippet: `${projects[2].stack.join(" · ")}. Enterprise client app used by EY, Google, PwC, Optum and more.`,
    category: "project",
    keywords: ["aromahpureair", "aromapureair app", "mobile app", "app", "iot app", "mobile", "dashboard", "client portal", "app.aromahpureair.com", "client app", "enterprise", "ey", "google", "pwc", "optum", ...projects[2].highlights.join(" ").toLowerCase().split(/\W+/).filter((w) => w.length > 3)],
  },
  {
    id: "proj-onescan",
    title: `OneScan — ${projects[3].subtitle}`,
    displayUrl: resultDetails["proj-onescan"].displayUrl,
    snippet: `${projects[3].stack.join(" · ")}. 3 platform integrations, sub-second ingestion, 112-rule validation. Internal system — no public deploy.`,
    category: "project",
    keywords: ["onescan", "one scan", "longway", "capture", "ingestion", "redis", "firestore", "ocr", "schema", "event", ...projects[3].highlights.join(" ").toLowerCase().split(/\W+/).filter((w) => w.length > 3)],
  },
  {
    id: "resume-pdf",
    title: `${profile.name} — Resume (PDF Download)`,
    displayUrl: "portfolio.dev › resume › download",
    snippet: `Download ${profile.name}'s resume. Senior AI Engineer · GCP · Backend · GenAI · 1M+ events/day.`,
    category: "profile",
    keywords: ["resume", "cv", "pdf", "download", "curriculum", "vitae", "yashjeet resume"],
  },
  ...skills.flatMap((group) =>
    group.items.map((item) => ({
      id: `skill-${slugify(item)}`,
      title: `${item} — ${group.category}`,
      displayUrl: `portfolio.dev › skills › ${slugify(item)}`,
      snippet: `Production experience with ${item} in ${group.category.toLowerCase()}.`,
      category: "skill" as const,
      keywords: [item.toLowerCase(), group.category.toLowerCase(), "skill", "skills", "tech", "stack", ...item.toLowerCase().split(/\W+/).filter((w) => w.length > 2)],
    }))
  ),
  ...education.map((edu) => ({
    id: `edu-${slugify(edu.institution)}`,
    title: `${edu.degree} — ${edu.institution}`,
    displayUrl: `portfolio.dev › education › ${slugify(edu.institution)}`,
    snippet: `${edu.period}${edu.note ? ` · ${edu.note}` : ""}.`,
    category: "education" as const,
    keywords: ["education", "degree", "university", edu.institution.toLowerCase(), ...edu.degree.toLowerCase().split(/\W+/).filter((w) => w.length > 2)],
  })),
  {
    id: "contact",
    title: `Contact ${profile.name} — Email, Phone, LinkedIn`,
    displayUrl: "portfolio.dev › contact",
    snippet: `${profile.email} · ${profile.phone} · ${profile.availability}`,
    category: "contact",
    keywords: ["contact", "email", "phone", "hire", "hiring", "reach", "linkedin", "github", "remote"],
  },
];

export const suggestedSearches = suggestedSearchQueries;

export type SearchTab = "all" | "experience" | "projects" | "skills" | "education";

export function getResultById(id: string): ResultDetail | null {
  return resultDetails[id] ?? null;
}

export function getAllResultIds(): string[] {
  return Object.keys(resultDetails);
}

export function getSearchResultById(id: string): SearchResult | null {
  return allResults.find((r) => r.id === id) ?? null;
}

export function getRelatedResults(ids: string[]): SearchResult[] {
  return ids
    .map((id) => allResults.find((r) => r.id === id))
    .filter((r): r is SearchResult => r !== undefined);
}

export function searchPortfolio(
  query: string,
  tab: SearchTab = "all"
): { results: SearchResult[]; timeMs: number } {
  const start = typeof performance !== "undefined" ? performance.now() : Date.now();
  const terms = query
    .toLowerCase()
    .trim()
    .split(/\s+/)
    .filter((t) => t.length >= 2);

  if (terms.length === 0) {
    return { results: [], timeMs: 12 };
  }

  const scored = allResults
    .map((result) => {
      let score = 0;
      const title = result.title.toLowerCase();
      const snippet = result.snippet.toLowerCase();
      const keywords = result.keywords.map((k) => k.toLowerCase());
      const haystack = [title, snippet, result.displayUrl, ...keywords]
        .join(" ")
        .toLowerCase();

      for (const term of terms) {
        if (title.includes(term)) score += 12;
        if (keywords.some((k) => k === term || k.startsWith(term))) score += 10;
        else if (term.length >= 3 && keywords.some((k) => k.includes(term)))
          score += 6;
        if (snippet.includes(term)) score += 4;
        if (haystack.includes(term)) score += 2;
      }

      // All query terms should contribute — prefer full matches
      const matchedTerms = terms.filter(
        (term) =>
          title.includes(term) ||
          snippet.includes(term) ||
          keywords.some((k) => k.includes(term))
      ).length;
      if (matchedTerms === terms.length) score += 8;
      else if (matchedTerms === 0) score = 0;

      if (
        result.category === "profile" &&
        terms.some((t) => ["yashjeet", "singh", "who", "about"].includes(t))
      ) {
        score += 15;
      }

      return { ...result, score };
    })
    .filter((r) => (r.score ?? 0) > 0)
    .sort((a, b) => (b.score ?? 0) - (a.score ?? 0));

  const tabFiltered =
    tab === "all"
      ? scored
      : scored.filter((r) => {
          if (tab === "experience") return r.category === "experience";
          if (tab === "projects") return r.category === "project";
          if (tab === "skills") return r.category === "skill";
          if (tab === "education") return r.category === "education";
          return true;
        });

  const end = typeof performance !== "undefined" ? performance.now() : Date.now();

  return {
    results: tabFiltered.slice(0, 12),
    timeMs: Math.max(12, Math.round(end - start) + Math.floor(Math.random() * 20)),
  };
}

export function getResumePath() {
  return RESUME_PATH;
}

export function getLuckyQuery(): string {
  return "yashjeet singh ai engineer gcp";
}
