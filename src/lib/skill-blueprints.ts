export type FlowStep = {
  stage: string;
  title: string;
  tech: string;
  description: string;
};

export type SkillBlueprint = {
  slug: string;
  label: string;
  title: string;
  subtitle: string;
  category: string;
  overview: string;
  liveApp?: {
    name: string;
    url: string;
    tagline: string;
    description: string;
  };
  kpis: { value: string; label: string; detail: string }[];
  flowTitle: string;
  flowSubtitle: string;
  flowSteps: FlowStep[];
  architecture: {
    layers: { label: string; items: string[] }[];
    dataFlows: string[];
  };
  productionHighlights: string[];
  relatedProjectSlugs: string[];
  relatedSkillSlugs: string[];
};

export const skillBlueprints: Record<string, SkillBlueprint> = {
  rag: {
    slug: "rag",
    label: "RAG",
    title: "RAG (Retrieval-Augmented Generation)",
    subtitle: "Grounded AI pipelines powered by vector search — built & deployed in MailInsider",
    category: "GenAI & LLMs",
    overview:
      "I designed and built a production RAG system inside MailInsider (mailinsider.yashjeet.space). By uploading my resume and LinkedIn profile into the RAG pipeline, the system chunks, embeds, and indexes my entire career history in a vector database — enabling it to draft personalized outreach/reply emails grounded strictly in my profile and answer any recruiter or personal Q&A accurately without hallucination.",
    liveApp: {
      name: "MailInsider",
      url: "https://mailinsider.yashjeet.space",
      tagline: "Live Production RAG Application",
      description:
        "Upload your resume & LinkedIn profile once → MailInsider indexes your experience into a vector database so every drafted email and profile Q&A answer is grounded in your real background.",
    },
    kpis: [
      { value: "Resume + LinkedIn", label: "Knowledge Sources", detail: "Indexed end-to-end in MailInsider" },
      { value: "Zero-Hallucination", label: "Grounded Output", detail: "Context-verified email & Q&A responses" },
      { value: "Sub-Second", label: "Vector Retrieval", detail: "Semantic top-k chunk lookup" },
      { value: "2 Modes", label: "Core Workflows", detail: "Personalized Email Writer + Profile Q&A" },
    ],
    flowTitle: "MailInsider RAG Pipeline Flow",
    flowSubtitle: "End-to-end ingestion, vector indexing, retrieval, and grounded generation flow",
    flowSteps: [
      {
        stage: "01 · Ingest",
        title: "Resume & LinkedIn Upload",
        tech: "PDF / Profile Parser",
        description:
          "Extracts structured text from uploaded resume PDFs and LinkedIn profile exports (experience, projects, KPIs, skills, education).",
      },
      {
        stage: "02 · Chunk",
        title: "Semantic Chunking & Metadata",
        tech: "Overlap Splitter",
        description:
          "Splits profile content into semantically coherent chunks tagged with section metadata (role, company, project, skill).",
      },
      {
        stage: "03 · Embed",
        title: "Dense Vector Embeddings",
        tech: "Embedding Model",
        description:
          "Converts each chunk and incoming user query into high-dimensional vector embeddings capturing semantic meaning.",
      },
      {
        stage: "04 · Index",
        title: "Vector Database Storage",
        tech: "Vector DB + Filters",
        description:
          "Stores embeddings alongside structured metadata for fast cosine-similarity top-k retrieval and filtered lookup.",
      },
      {
        stage: "05 · Retrieve",
        title: "Context Retrieval & Rerank",
        tech: "Top-K Semantic Search",
        description:
          "Fetches the most relevant resume & LinkedIn chunks matching the email recipient context or recruiter question.",
      },
      {
        stage: "06 · Generate",
        title: "Grounded Email & Profile Q&A",
        tech: "LLM + Prompt Guardrails",
        description:
          "Injects retrieved profile context into structured prompts to write tailored emails or answer any question strictly from my profile.",
      },
    ],
    architecture: {
      layers: [
        { label: "Document Ingestion", items: ["Resume PDF Parser", "LinkedIn Profile Extractor", "Text Normalizer"] },
        { label: "Embedding & Vector Store", items: ["Semantic Chunking", "Vector Embeddings", "Vector Database Index"] },
        { label: "Retrieval Engine", items: ["Query Embedding", "Top-K Similarity Search", "Metadata Filtering"] },
        { label: "Generation Layer", items: ["MailInsider Email Writer", "Profile Q&A Assistant", "Citation & Grounding Checks"] },
      ],
      dataFlows: [
        "Resume + LinkedIn Upload → Clean & Chunk → Embeddings → Vector Database",
        "Email Prompt / User Question → Query Embedding → Top-K Vector Retrieval → Context Window",
        "Retrieved Profile Context + System Guardrails → LLM → Personalized Email / Accurate Profile Answer",
      ],
    },
    productionHighlights: [
      "Built and deployed MailInsider (mailinsider.yashjeet.space) as a live RAG product that turns my resume and LinkedIn profile into an interactive knowledge base.",
      "Every generated email automatically pulls the most relevant projects, metrics, and experience from my profile instead of generic templates.",
      "Recruiters or users can ask any question about my background and receive grounded, profile-backed answers.",
      "Combines semantic chunking, vector similarity search, and strict prompt grounding to prevent hallucinated claims.",
    ],
    relatedProjectSlugs: ["commerceos", "onescan"],
    relatedSkillSlugs: ["vector-databases", "llm-fine-tuning", "data-cleaning"],
  },

  "llm-fine-tuning": {
    slug: "llm-fine-tuning",
    label: "LLM Fine-tuning",
    title: "LLM Fine-tuning & Domain Adaptation",
    subtitle: "Curated datasets, instruction tuning, and evaluation loops for reliable production LLMs",
    category: "GenAI & LLMs",
    overview:
      "Beyond prompting off-the-shelf models, I design end-to-end LLM fine-tuning and evaluation workflows — curating clean domain datasets, structuring instruction/response pairs, validating JSON schema adherence, and benchmarking latency vs. accuracy so production AI agents stay fast, predictable, and cost-efficient.",
    kpis: [
      { value: "Structured", label: "Output Reliability", detail: "Schema-validated JSON & tool calls" },
      { value: "LoRA / PEFT", label: "Parameter-Efficient", detail: "Low-cost domain adaptation" },
      { value: "Eval Harness", label: "Automated QA", detail: "Regression testing before deploy" },
      { value: "Lower Latency", label: "Inference Efficiency", detail: "Shorter prompts, faster responses" },
    ],
    flowTitle: "LLM Fine-tuning & Evaluation Pipeline",
    flowSubtitle: "From raw production logs and domain data to evaluated, deployed fine-tuned models",
    flowSteps: [
      {
        stage: "01 · Collect",
        title: "Domain Data & Log Curation",
        tech: "Production Traces",
        description:
          "Gathers real-world domain examples, edge cases, and expert-verified outputs from operational workflows.",
      },
      {
        stage: "02 · Clean",
        title: "Deduplication & Formatting",
        tech: "JSONL Dataset Builder",
        description:
          "Removes noisy or contradictory rows, normalizes schemas, and formats system/user/assistant instruction pairs.",
      },
      {
        stage: "03 · Train",
        title: "Fine-tuning (SFT / LoRA)",
        tech: "PEFT / Fine-tune API",
        description:
          "Adapts base model weights to domain terminology, tone, and strict output formats with controlled hyperparameters.",
      },
      {
        stage: "04 · Evaluate",
        title: "Automated Eval Harness",
        tech: "Golden Test Suite",
        description:
          "Scores accuracy, schema compliance, hallucination rate, and latency against a held-out benchmark set.",
      },
      {
        stage: "05 · Deploy",
        title: "Model Routing & Monitoring",
        tech: "FastAPI + Observability",
        description:
          "Serves fine-tuned models behind API gateways with fallback routing, token tracking, and continuous feedback loops.",
      },
    ],
    architecture: {
      layers: [
        { label: "Data Pipeline", items: ["Data Cleaning", "PII Scrubbing", "Train/Val Split"] },
        { label: "Training", items: ["Instruction Formatting", "LoRA / SFT Jobs", "Checkpoint Versioning"] },
        { label: "Evaluation", items: ["Golden Dataset", "Schema Validators", "LLM-as-a-Judge"] },
        { label: "Serving", items: ["Model Router", "Fallback to Claude/OpenAI", "Latency & Cost Metrics"] },
      ],
      dataFlows: [
        "Raw domain data → Cleaning & dedup → Instruction JSONL → Fine-tuning job",
        "Fine-tuned checkpoint → Golden benchmark eval → Pass threshold → Production deployment",
        "Live inference logs → Error analysis → Next training iteration",
      ],
    },
    productionHighlights: [
      "Pairs fine-tuning workflows with structured-output validation so downstream microservices never break on malformed LLM responses.",
      "Combines Claude (Opus/Sonnet) and OpenAI APIs with domain-adapted prompts and evaluation harnesses for internal automation at AVA International.",
      "Tracks accuracy, schema pass rate, token cost, and p99 response time across model iterations.",
    ],
    relatedProjectSlugs: ["commerceos"],
    relatedSkillSlugs: ["rag", "vector-databases", "data-cleaning"],
  },

  "vector-databases": {
    slug: "vector-databases",
    label: "Vector Databases",
    title: "Vector Databases & Semantic Retrieval",
    subtitle: "High-dimensional embedding indexes and hybrid search powering modern AI applications",
    category: "Data & AI Infrastructure",
    overview:
      "Vector databases are the backbone of production RAG and semantic search. I design vector indexing pipelines that pair dense embeddings with structured metadata filters — powering sub-second retrieval for profile knowledge bases like MailInsider (mailinsider.yashjeet.space) and enterprise AI workflows.",
    liveApp: {
      name: "MailInsider",
      url: "https://mailinsider.yashjeet.space",
      tagline: "Powered by Vector Search",
      description:
        "Uses vector database indexing to retrieve exact resume and LinkedIn profile context in real time for personalized email generation and Q&A.",
    },
    kpis: [
      { value: "Top-K", label: "Semantic Recall", detail: "Cosine similarity + metadata filters" },
      { value: "<100ms", label: "Index Query Time", detail: "ANN vector lookup at low latency" },
      { value: "Hybrid", label: "Search Strategy", detail: "Dense vectors + keyword/metadata filtering" },
      { value: "Upsert Sync", label: "Freshness", detail: "Incremental re-indexing on profile updates" },
    ],
    flowTitle: "Vector Database Indexing & Query Flow",
    flowSubtitle: "How documents become searchable embeddings and feed low-latency retrieval",
    flowSteps: [
      {
        stage: "01 · Parse",
        title: "Document & Record Extraction",
        tech: "Text + Metadata",
        description:
          "Extracts clean text units alongside filterable metadata (document source, date, category, tenant ID).",
      },
      {
        stage: "02 · Embed",
        title: "Vector Generation",
        tech: "Dense Embeddings",
        description:
          "Maps text chunks into normalized high-dimensional vectors optimized for cosine or dot-product similarity.",
      },
      {
        stage: "03 · Index",
        title: "ANN Index & Namespace Isolation",
        tech: "HNSW / Vector Store",
        description:
          "Upserts vectors into Approximate Nearest Neighbor indexes with per-user or per-tenant namespace isolation.",
      },
      {
        stage: "04 · Search",
        title: "Hybrid Retrieval",
        tech: "Vector + Metadata Filter",
        description:
          "Combines semantic nearest-neighbor search with structured filters to boost precision and prevent cross-tenant leakage.",
      },
      {
        stage: "05 · Rerank",
        title: "Context Assembly",
        tech: "Score Thresholding",
        description:
          "Filters low-similarity matches and orders top chunks into a compact, token-efficient context payload for the LLM.",
      },
    ],
    architecture: {
      layers: [
        { label: "Ingestion", items: ["Chunker", "Metadata Tagger", "Idempotent Upserts"] },
        { label: "Vector Index", items: ["Dense Embeddings", "HNSW / IVF Index", "Tenant Namespaces"] },
        { label: "Query Layer", items: ["Query Encoder", "Metadata Pre-filtering", "Hybrid Scoring"] },
        { label: "Consumers", items: ["RAG Pipelines (MailInsider)", "Semantic Search", "Agent Memory"] },
      ],
      dataFlows: [
        "Source docs → Chunk + Metadata → Embedding model → Vector DB upsert",
        "User query → Query vector + Tenant filter → ANN top-k search → Reranked context",
      ],
    },
    productionHighlights: [
      "Powers MailInsider's resume & LinkedIn knowledge base so every email and profile Q&A response retrieves exact career facts.",
      "Supports incremental upserts when a profile or document changes without rebuilding the entire index.",
      "Enforces strict namespace/tenant isolation matching multi-tenant cloud backend standards.",
    ],
    relatedProjectSlugs: ["commerceos"],
    relatedSkillSlugs: ["rag", "data-modeling", "llm-fine-tuning"],
  },

  "data-modeling": {
    slug: "data-modeling",
    label: "Data Modeling",
    title: "Data Modeling & Multi-Tenant Schemas",
    subtitle: "Analytical and operational schemas built for 200K+ records/day and 1M+ daily events",
    category: "Data Engineering",
    overview:
      "Clean data modeling is what separates fragile scripts from scalable platforms. I design multi-tenant operational and analytical schemas across BigQuery, SQL, Redis, and Firestore — balancing write throughput, query latency, tenant isolation, and schema evolution without downtime.",
    kpis: [
      { value: "5 Tenants", label: "Isolated Schemas", detail: "Multi-tenant GCP data platform" },
      { value: "~200K / day", label: "Structured Records", detail: "Partitioned BigQuery tables" },
      { value: "1M+ / day", label: "Modeled Events", detail: "Event-sourced commerce data" },
      { value: "Zero-Downtime", label: "Schema Evolution", detail: "Backward-compatible migrations" },
    ],
    flowTitle: "End-to-End Data Modeling Flow",
    flowSubtitle: "Transforming raw operational events into analytics-ready multi-tenant data models",
    flowSteps: [
      {
        stage: "01 · Raw",
        title: "Bronze / Raw Event Capture",
        tech: "Pub/Sub + GCS",
        description:
          "Stores immutable raw events with ingestion timestamps and tenant identifiers for full auditability and replay.",
      },
      {
        stage: "02 · Validate",
        title: "Schema Contracts & Typing",
        tech: "Strict Validators",
        description:
          "Enforces typed schemas, required fields, and domain constraints before data enters curated tables.",
      },
      {
        stage: "03 · Model",
        title: "Silver / Normalized Entities",
        tech: "SQL / BigQuery",
        description:
          "Models core business entities (orders, inventory, devices, tenants) with surrogate keys and deduplication.",
      },
      {
        stage: "04 · Aggregate",
        title: "Gold / Analytics & ML Marts",
        tech: "Partitioned Views",
        description:
          "Builds date-partitioned, clustered fact & dimension tables powering dashboards, SLAs, and GenAI forecasting.",
      },
      {
        stage: "05 · Serve",
        title: "Low-Latency Serving Layer",
        tech: "FastAPI + Redis",
        description:
          "Exposes modeled views via <500ms p99 REST APIs with tenant-scoped RBAC and caching.",
      },
    ],
    architecture: {
      layers: [
        { label: "Raw Zone", items: ["Immutable Event Logs", "GCS Archive", "Replay Support"] },
        { label: "Curated Models", items: ["BigQuery Partitioned Tables", "Fact & Dimension Schemas", "Tenant Isolation"] },
        { label: "Operational Store", items: ["Redis Hot State", "Firestore Fallback", "Idempotent Keys"] },
        { label: "Consumers", items: ["CommerceOS APIs", "GenAI Forecasting", "Enterprise Dashboards"] },
      ],
      dataFlows: [
        "Raw events → Schema contract validation → Deduplicated Silver entities",
        "Silver entities → Partitioned BigQuery Gold tables → BI & GenAI forecasting",
        "Hot operational state → Redis cache → <500ms p99 API serving",
      ],
    },
    productionHighlights: [
      "Designed a multi-tenant GCP data platform (Cloud Run + BigQuery) supporting 5 isolated tenants and ~200K records/day.",
      "Modeled event-sourced commerce data for CommerceOS powering 4M+ weekly requests and GenAI inventory forecasting.",
      "Built isolated per-client SaaS data models for 80+ enterprise clients in AromaPureAir.",
    ],
    relatedProjectSlugs: ["commerceos", "aromapureair"],
    relatedSkillSlugs: ["data-integration", "data-cleaning", "gcp-cloud-native"],
  },

  "data-integration": {
    slug: "data-integration",
    label: "Data Integration",
    title: "Data Integration & Event-Driven Ingestion",
    subtitle: "Unifying external platforms into resilient, sub-second ETL/ELT pipelines",
    category: "Data Engineering",
    overview:
      "Modern businesses run across fragmented third-party tools. I build event-driven data integration layers that connect multiple external platforms, normalize heterogeneous payloads, guarantee idempotency, and deliver unified data in under a second — eliminating manual data entry and brittle batch cron jobs.",
    kpis: [
      { value: "1M+ / day", label: "Events Integrated", detail: "Automated ETL/ELT pipelines" },
      { value: "<1s", label: "Ingestion Lag", detail: "Cut from hours in OneScan" },
      { value: "3+ Platforms", label: "External Connectors", detail: "Unified event capture bus" },
      { value: "Idempotent", label: "Delivery Guarantee", detail: "Zero duplicate processing" },
    ],
    flowTitle: "Multi-Platform Data Integration Flow",
    flowSubtitle: "Connecting disparate external sources into a fault-tolerant unified pipeline",
    flowSteps: [
      {
        stage: "01 · Connect",
        title: "Multi-Source Connectors",
        tech: "Webhooks / REST / OCR",
        description:
          "Ingests real-time events and documents from external platforms, IoT telemetry streams, and third-party APIs.",
      },
      {
        stage: "02 · Queue",
        title: "Decoupled Event Bus",
        tech: "GCP Pub/Sub / Redis",
        description:
          "Buffers traffic spikes and decouples upstream producers from downstream processing workers.",
      },
      {
        stage: "03 · Transform",
        title: "Idempotent ETL Workers",
        tech: "Python Async / Cloud Run",
        description:
          "Deduplicates retries using idempotency keys, maps external schemas into canonical models, and enriches records.",
      },
      {
        stage: "04 · Recover",
        title: "Retry Budgets & DLQ",
        tech: "Dead-Letter Queue",
        description:
          "Routes transient failures through exponential backoff and isolates poison payloads for inspection and replay.",
      },
      {
        stage: "05 · Load",
        title: "Unified Sink Delivery",
        tech: "BigQuery / Firestore / Redis",
        description:
          "Writes validated, unified data to analytical warehouses and real-time operational stores simultaneously.",
      },
    ],
    architecture: {
      layers: [
        { label: "Producers", items: ["External Platform APIs", "IoT Device Telemetry", "OCR Document Streams"] },
        { label: "Transport", items: ["GCP Pub/Sub", "Webhook Receivers", "Rate-Limited Ingress"] },
        { label: "Processing", items: ["Idempotent Consumers", "Schema Mappers", "Retry Budgets & DLQs"] },
        { label: "Destinations", items: ["BigQuery Warehouse", "Redis Primary", "Firestore Fallback"] },
      ],
      dataFlows: [
        "3 External Platforms → OneScan Capture → Validation → Redis/Firestore (<1s lag)",
        "Commerce Events → Pub/Sub → Idempotent ETL Consumers → BigQuery (1M+ events/day)",
        "Failed Message → Exponential Retry → Dead-Letter Queue → Controlled Replay",
      ],
    },
    productionHighlights: [
      "Built OneScan at Longway India integrating 3 external platforms, slashing ingestion lag from hours to under a second.",
      "Engineered event-driven ETL pipelines at AVA International processing 1M+ events/day with idempotent consumers.",
      "Connected 700+ IoT devices across 80+ enterprise clients into isolated real-time ingestion pipelines.",
    ],
    relatedProjectSlugs: ["onescan", "commerceos", "aromapureair"],
    relatedSkillSlugs: ["data-cleaning", "data-modeling", "event-driven-backends"],
  },

  "data-cleaning": {
    slug: "data-cleaning",
    label: "Data Cleaning",
    title: "Data Cleaning & Schema Validation Engines",
    subtitle: "Automated 112-rule validation, deduplication, and 99.9% data-integrity SLAs",
    category: "Data Engineering",
    overview:
      "Garbage in means garbage out — especially for analytics and AI/LLM systems. I build deterministic data cleaning and schema-validation engines that inspect every incoming record against strict business rules, normalize messy formats, strip duplicates, and quarantine anomalies so downstream platforms maintain a 99.9% data-integrity SLA.",
    kpis: [
      { value: "112 Rules", label: "Validation Engine", detail: "Automated rule checks in OneScan" },
      { value: "99.9%", label: "Data Integrity SLA", detail: "Production quality guarantee" },
      { value: "Zero", label: "Silent Corruption", detail: "Strict quarantine + audit trail" },
      { value: "AI + Rules", label: "Hybrid Cleaning", detail: "Deterministic rules + OCR extraction" },
    ],
    flowTitle: "Automated Data Cleaning & Validation Flow",
    flowSubtitle: "Turning noisy raw payloads and OCR scans into verified, SLA-grade data",
    flowSteps: [
      {
        stage: "01 · Ingest",
        title: "Raw Payload & OCR Capture",
        tech: "JSON / Docs / Telemetry",
        description:
          "Receives inconsistent external payloads, partial fields, and AI-assisted OCR extractions.",
      },
      {
        stage: "02 · Normalize",
        title: "Type & Format Standardization",
        tech: "Python Cleaners",
        description:
          "Standardizes dates, currencies, phone numbers, casing, encodings, and null representations.",
      },
      {
        stage: "03 · Validate",
        title: "112-Rule Validation Engine",
        tech: "Rule-Based Validator",
        description:
          "Evaluates field-level types, cross-field constraints, referential checks, and business invariants.",
      },
      {
        stage: "04 · Dedupe",
        title: "Idempotent Deduplication",
        tech: "Hash Keys + Redis",
        description:
          "Detects and merges duplicate deliveries from flaky upstream webhooks or retried jobs.",
      },
      {
        stage: "05 · Route",
        title: "Clean Sink vs. Quarantine DLQ",
        tech: "99.9% Integrity SLA",
        description:
          "Commits verified records to production stores while routing invalid payloads to a dead-letter queue with exact rule-failure diagnostics.",
      },
    ],
    architecture: {
      layers: [
        { label: "Sanitization", items: ["Format Normalizers", "Null & Encoding Handlers", "OCR Post-Processing"] },
        { label: "Validation Core", items: ["112-Rule Engine", "Schema Contracts", "Cross-Field Invariants"] },
        { label: "Deduplication", items: ["Idempotency Keys", "Composite Hashes", "Windowed Dedup"] },
        { label: "Observability", items: ["Quarantine DLQ", "Rule Failure Metrics", "SLA Alerting"] },
      ],
      dataFlows: [
        "Noisy input → Normalization → 112-rule engine → Deduplication → Verified BigQuery/Redis write",
        "Invalid record → Rule failure tag → Quarantine DLQ → Alert & replay after fix",
      ],
    },
    productionHighlights: [
      "Engineered a 112-rule schema-validation engine for OneScan that eliminated manual data entry errors at scale.",
      "Enforced a 99.9% data-integrity SLA at AVA International using strict validation middleware and idempotent consumers.",
      "Clean, validated datasets directly improve downstream RAG retrieval quality and GenAI forecasting accuracy.",
    ],
    relatedProjectSlugs: ["onescan", "commerceos"],
    relatedSkillSlugs: ["data-integration", "data-modeling", "rag"],
  },

  "gcp-cloud-native": {
    slug: "gcp-cloud-native",
    label: "GCP & Cloud-Native",
    title: "GCP & Cloud-Native Architecture",
    subtitle: "Zero-downtime multi-tenant platforms on Cloud Run, BigQuery, Pub/Sub, GCS & Docker",
    category: "Cloud & DevOps",
    overview:
      "I own cloud-native production infrastructure on Google Cloud Platform end-to-end — from containerized stateless services on Cloud Run and event buses on Pub/Sub to analytical warehouses on BigQuery, least-privilege IAM, CI/CD pipelines, and incident response.",
    kpis: [
      { value: "4M+ / wk", label: "Requests Served", detail: "CommerceOS on GCP" },
      { value: "99.993%", label: "Request Success", detail: "~273 errors out of 4M requests" },
      { value: "99.9%", label: "Platform Uptime", detail: "Zero-downtime deployments" },
      { value: "5 Tenants", label: "Multi-Tenant GCP", detail: "Isolated Cloud Run + BigQuery" },
    ],
    flowTitle: "GCP Cloud-Native Production Flow",
    flowSubtitle: "CI/CD delivery, autoscaling compute, event messaging, and observability on GCP",
    flowSteps: [
      {
        stage: "01 · Build",
        title: "Containerized CI/CD",
        tech: "Docker + CI/CD",
        description:
          "Builds reproducible Docker images, runs automated checks, and deploys zero-downtime revisions.",
      },
      {
        stage: "02 · Compute",
        title: "Stateless Autoscaling Services",
        tech: "GCP Cloud Run",
        description:
          "Autoscales FastAPI microservices horizontally under traffic spikes with RBAC, rate limiting, and IAM.",
      },
      {
        stage: "03 · Messaging",
        title: "Asynchronous Event Backbone",
        tech: "GCP Pub/Sub",
        description:
          "Decouples ingestion, ETL, and GenAI workers with guaranteed delivery and dead-letter topics.",
      },
      {
        stage: "04 · Data",
        title: "Cloud Storage & Warehouse",
        tech: "BigQuery + GCS",
        description:
          "Persists raw archives in GCS and serves partitioned multi-tenant analytics in BigQuery.",
      },
      {
        stage: "05 · Observe",
        title: "SLAs, Alerts & Incident Response",
        tech: "Monitoring + Logs",
        description:
          "Tracks p99 latency, error budgets (~273 errors / 4M reqs), and circuit breaker health in real time.",
      },
    ],
    architecture: {
      layers: [
        { label: "Compute & Edge", items: ["Cloud Run", "Docker", "Zero-Downtime Revisions"] },
        { label: "Messaging & Data", items: ["Pub/Sub", "BigQuery", "GCS"] },
        { label: "Security & Access", items: ["GCP IAM", "RBAC Middleware", "Tenant Isolation"] },
        { label: "Reliability", items: ["CI/CD Pipelines", "Circuit Breakers", "Observability & SLAs"] },
      ],
      dataFlows: [
        "Git Push → CI/CD → Docker Image → Cloud Run zero-downtime rollout",
        "Client Request → Cloud Run API → Pub/Sub → Workers → BigQuery & GCS",
      ],
    },
    productionHighlights: [
      "Operates CommerceOS handling 4M+ requests/week across 100+ active users with 99.993% request reliability.",
      "Designed multi-tenant GCP infrastructure supporting 5 isolated tenants and ~200K structured records/day.",
      "Owns deployment, monitoring, SLA design, and incident response end-to-end.",
    ],
    relatedProjectSlugs: ["commerceos"],
    relatedSkillSlugs: ["event-driven-backends", "data-modeling", "data-integration"],
  },

  "event-driven-backends": {
    slug: "event-driven-backends",
    label: "Event-Driven Backends",
    title: "Event-Driven Backends & Fault-Tolerant APIs",
    subtitle: "High-throughput FastAPI microservices, Redis/Firestore failover, and <500ms p99 latency",
    category: "Backend & System Design",
    overview:
      "I engineer fault-tolerant, event-driven backend systems that stay fast and consistent under real production load — combining async Python/FastAPI APIs, Redis-primary / Firestore-fallback write paths, circuit breakers, retry budgets, and dead-letter queues.",
    kpis: [
      { value: "4M+ / wk", label: "Weekly Throughput", detail: "99.993% success (~273 errors)" },
      { value: "<500ms", label: "p99 API Latency", detail: "FastAPI async I/O under load" },
      { value: "~40 / sec", label: "Concurrent Writes", detail: "Redis + Firestore zero-loss failover" },
      { value: "~40%", label: "Downtime Cut", detail: "Circuit breakers & retry budgets" },
    ],
    flowTitle: "Fault-Tolerant Event-Driven Backend Flow",
    flowSubtitle: "Resilient request handling, dual write paths, and self-healing async workers",
    flowSteps: [
      {
        stage: "01 · Ingress",
        title: "Async API Gateway",
        tech: "FastAPI + RBAC",
        description:
          "Authenticates requests, enforces rate limits and RBAC middleware, and responds in <500ms p99.",
      },
      {
        stage: "02 · Write Path",
        title: "Resilient Primary + Fallback",
        tech: "Redis → Firestore",
        description:
          "Handles ~40 concurrent writes/sec on Redis with automatic Firestore failover for zero data loss during outages.",
      },
      {
        stage: "03 · Dispatch",
        title: "Event Broker & Microservices",
        tech: "Pub/Sub + Async Workers",
        description:
          "Publishes domain events to independently deployable stateless microservices for parallel execution.",
      },
      {
        stage: "04 · Protect",
        title: "Circuit Breakers & Retries",
        tech: "Retry Budgets",
        description:
          "Prevents cascading failures when downstream dependencies degrade, cutting downtime by ~40%.",
      },
      {
        stage: "05 · Replay",
        title: "Dead-Letter Queue Recovery",
        tech: "Idempotent DLQ Replay",
        description:
          "Captures unprocessable events safely and replays them cleanly once upstream issues resolve.",
      },
    ],
    architecture: {
      layers: [
        { label: "API Layer", items: ["FastAPI (Async I/O)", "RBAC & Auth", "Rate Limiting"] },
        { label: "Write Resilience", items: ["Redis Primary (~40/sec)", "Firestore Fallback", "Zero Data Loss"] },
        { label: "Async Core", items: ["Stateless Microservices", "Idempotent Consumers", "Event Sourcing"] },
        { label: "Fault Tolerance", items: ["Circuit Breakers", "Retry Budgets", "Dead-Letter Queues"] },
      ],
      dataFlows: [
        "100+ Users (4M reqs/wk) → FastAPI (<500ms p99) → Event Bus → Microservices",
        "High-velocity writes → Redis primary → (if outage) Firestore fallback → Zero data loss",
        "Dependency fault → Circuit breaker opens → DLQ buffer → Automated replay",
      ],
    },
    productionHighlights: [
      "Powers CommerceOS at 4M+ requests/week with only ~273 error requests across 4 million requests (99.993% success).",
      "Designed OneScan's Redis-primary / Firestore-fallback write path handling ~40 concurrent writes/sec with zero data loss.",
      "Cut production downtime by ~40% and improved response times by ~25% via circuit breakers, retry budgets, and DLQs.",
    ],
    relatedProjectSlugs: ["commerceos", "onescan", "aromapureair"],
    relatedSkillSlugs: ["gcp-cloud-native", "data-integration", "data-cleaning"],
  },
};

export const skillBlueprintList = Object.values(skillBlueprints);

export function getSkillBlueprint(slug: string): SkillBlueprint | undefined {
  return skillBlueprints[slug];
}

export function getAllSkillSlugs(): string[] {
  return Object.keys(skillBlueprints);
}
