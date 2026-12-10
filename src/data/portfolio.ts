export const RESUME_PATH = "/yashjeet-singh-resume.pdf";
export const PROFILE_IMAGE = "/yashjeet.png";

export const profile = {
  name: "Yashjeet Singh",
  title: "Senior AI Engineer",
  designation: "Assistant Manager",
  tagline: "Senior AI Engineer · Enterprise Commerce & IoT Platforms · GCP & GenAI",
  image: PROFILE_IMAGE,
  email: "work.yashjeet@gmail.com",
  phone: "+91-9729840783",
  location: "India",
  availability: "Open to Relocation / Remote",
  openToWork: true,
  linkedin: "https://linkedin.com/in/yashjeet-singh",
  github: "https://github.com/yj004",
  summary:
    "Senior AI Engineer and Assistant Manager with 3+ years of experience building and running enterprise platforms end-to-end: architecture, development, production, daily operations, and critical bug resolution. Built the AromaPure Admin and AromaPure Client App, which grew the business from $2K/month when I joined to ₹3 Cr/month today. Also built CommerceOS, used by hundreds of teams for multi-platform commerce sync (Unicommerce), inventory and profitability management, and market alerts. Builds production AI systems including RAG with vector databases, LLM fine-tuning, and Claude/OpenAI integrations, alongside event-driven GCP pipelines processing 1M+ events/day. Currently pursuing a B.Tech in Artificial Intelligence alongside full-time engineering work.",
};

export const metrics = [
  { value: "3+ Years", label: "Experience" },
  { value: "₹3 Cr / mo", label: "Monthly revenue" },
  { value: "4M+ / wk", label: "CommerceOS requests" },
  { value: "1M+", label: "Events / day" },
  { value: "99.9%", label: "Platform uptime" },
];

// Business growth since joining, as reported by the owner.
export const businessGrowth = {
  startValue: "$2K / month",
  startLabel: "Business revenue when I joined",
  currentValue: "₹3 Cr / month",
  currentLabel: "Business revenue today",
  note: "Built end-to-end by me: development, production, operations, and critical bug resolution.",
};

// Enterprise clients. Logos live in /public/clients. A null logo renders the name as text.
export const clients = [
  { name: "EY", logo: "/clients/ey.png", sector: "Professional Services" },
  { name: "Google", logo: "/clients/google.png", sector: "Technology" },
  { name: "PwC", logo: "/clients/pwc.png", sector: "Professional Services" },
  { name: "Optum", logo: "/clients/optum.png", sector: "Healthcare" },
  { name: "Bain & Company", logo: "/clients/bain.png", sector: "Consulting" },
  { name: "Embassy", logo: "/clients/embassy.png", sector: "Real Estate" },
  { name: "Hyderabad Airport", logo: "/clients/hyderabad-airport.png", sector: "Aviation" },
  { name: "Indira Gandhi Airport", logo: "/clients/indira-gandhi-airport.png", sector: "Aviation" },
  { name: "Jewar Airport (Noida)", logo: null, sector: "Aviation" },
];

export const skills = [
  {
    category: "Languages & Backend",
    items: [
      "Python",
      "FastAPI",
      "REST APIs",
      "Async I/O",
      "Event-driven architecture",
      "Microservices",
    ],
  },
  {
    category: "Cloud & DevOps",
    items: [
      "GCP (Cloud Run, BigQuery, Pub/Sub)",
      "IAM",
      "GCS",
      "Docker",
      "CI/CD",
      "Infrastructure-as-Code",
    ],
  },
  {
    category: "Data & Messaging",
    items: [
      "Vector Databases",
      "Data Modeling",
      "Data Integration",
      "Data Cleaning",
      "Redis",
      "Firestore",
      "Real-time ETL/ELT",
      "Idempotent consumers",
      "Stream processing",
      "SQL",
      "Schema validation",
    ],
  },
  {
    category: "GenAI & LLMs",
    items: [
      "RAG (Retrieval-Augmented Generation)",
      "LLM Fine-tuning",
      "Claude (Opus, Sonnet)",
      "OpenAI APIs",
      "Prompt engineering",
      "Agent loops",
      "Structured-output validation",
      "OCR pipelines",
    ],
  },
  {
    category: "Commerce & IoT Platforms",
    items: [
      "Unicommerce sync",
      "Multi-platform integrations",
      "Inventory management",
      "Profitability analytics",
      "Market alert systems",
      "IoT telemetry",
    ],
  },
  {
    category: "System Design",
    items: [
      "Distributed systems",
      "Fault tolerance",
      "Dead-letter queues",
      "RBAC",
      "SLA design",
      "Observability",
      "Incident response",
    ],
  },
  {
    category: "Product Ownership & Leadership",
    items: [
      "End-to-end product ownership",
      "Production operations",
      "Critical bug resolution",
      "Leadership reporting",
      "Assistant Manager",
    ],
  },
];

export const experience = [
  {
    role: "Senior AI Engineer · Assistant Manager",
    company: "AVA International",
    location: "Noida, India",
    type: "Onsite",
    period: "Dec 2025 – Present",
    highlights: [
      "Owned CommerceOS and the AromaPure platform end-to-end: architecture, development, production deployment, daily operations, and critical bug resolution.",
      "Grew business revenue from $2K/month when I joined to ₹3 Cr/month on the platforms I built, now used by enterprise clients including EY, Google, PwC, and Optum.",
      "Designed a multi-tenant data platform on GCP (Cloud Run + BigQuery) supporting 5 isolated tenants and ~200K records/day with zero-downtime deploys.",
      "Built an event-driven ETL pipeline handling 1M+ events/day, using idempotent consumers and automated retries to minimize duplicate processing.",
      "Developed production LLM pipelines on Claude Opus/Sonnet — structured prompt chains, agent loops, and output validation — deployed as live internal automation.",
      "Shipped REST APIs with <500ms p99 latency under concurrent load; added RBAC, rate limiting, and middleware to support a 99.9% data-integrity SLA.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Longway India",
    location: "Delhi, India",
    type: "Onsite",
    period: "Mar 2024 – Nov 2025",
    highlights: [
      "Built OneScan, an event-driven capture system integrating 3 external platforms, replacing manual data entry and cutting ingestion lag from hours to under a second.",
      "Designed a Redis-primary / Firestore-fallback write path handling ~40 concurrent writes/sec with no data loss during partial outages.",
      "Built a 112-rule schema-validation engine for ingestion and contributed to an AI-assisted OCR pipeline that scaled throughput without added headcount.",
    ],
  },
];

export const projects = [
  {
    name: "CommerceOS",
    slug: "commerceos",
    subtitle: "Enterprise Commerce Intelligence Platform",
    deployUrl: "https://avaipl-commerceos.vercel.app",
    viewport: "desktop" as const,
    stack: ["GCP", "BigQuery", "Pub/Sub", "FastAPI", "Unicommerce Sync", "GenAI Forecasting"],
    kpis: [
      { value: "Hundreds", label: "Teams Using It", detail: "Business, ops, and leadership teams" },
      { value: "4M+ / wk", label: "Requests Managed", detail: "100+ active users" },
      { value: "99.993%", label: "Success Rate", detail: "~273 errors in 4M requests" },
      { value: "Unicommerce", label: "Live Sync", detail: "Orders, inventory & fulfilment data" },
      { value: "~60%", label: "Fewer Stockouts", detail: "48–72h GenAI reorder signals" },
      { value: "~40%", label: "Less Downtime", detail: "Circuit breakers & DLQ replay" },
    ],
    highlights: [
      "Used by hundreds of teams to run commerce operations, inventory, and profitability from one platform.",
      "Integrates multiple commerce platforms and syncs with Unicommerce for orders, inventory, and fulfilment data.",
      "Inventory and profitability management across products and channels, with GenAI forecasts surfacing reorder signals 48–72 hours ahead of stock depletion (~60% fewer stockouts).",
      "Market alert system that flags whether demand and pricing for a product are moving up or down, so teams act early.",
      "Business-intelligence layer that evaluates each operation and produces cross-business insights for leadership.",
      "Handles 4M+ requests/week for 100+ active users at 99.993% success, backed by circuit breakers, retry budgets, and dead-letter queues.",
    ],
  },
  {
    name: "AromaPureAir Admin",
    slug: "aromapureair",
    subtitle: "Technician & Operations Admin Platform",
    deployUrl: "https://aromapureair.vercel.app",
    viewport: "desktop" as const,
    clientsShowcase: true,
    stack: ["Python", "IoT Telemetry", "SaaS Backend", "Operations Workflows"],
    kpis: [
      { value: "700+", label: "IoT Devices", detail: "Live device state & telemetry" },
      { value: "80+", label: "Enterprise Clients", detail: "Isolated multi-tenant pipelines" },
      { value: "~98%", label: "Client Retention", detail: "Up from ~60% via automation" },
      { value: "₹3 Cr / mo", label: "Business Revenue", detail: "Revenue from the AromaPure platform" },
    ],
    highlights: [
      "Admin console used by technicians for device service work, and used most heavily by the operations team every day.",
      "Manages 700+ IoT devices across 80+ enterprise clients: device state, telemetry ingestion, and real-time alerting.",
      "Automation workflows lifted client retention from ~60% to ~98%, a core driver of the business growing to ₹3 Cr/month.",
      "Multi-tenant SaaS with isolated per-client data pipelines, so new clients onboard without engineering involvement.",
    ],
  },
  {
    name: "AromaPureAir Client App",
    slug: "aromahpureair-app",
    subtitle: "Enterprise Client App · High-End Product UI/UX",
    deployUrl: "https://app.aromahpureair.com",
    viewport: "mobile" as const,
    clientsShowcase: true,
    stack: ["Mobile Web", "Enterprise UX", "Real-time Telemetry", "Client Portal"],
    kpis: [
      { value: "9", label: "Enterprise Clients", detail: "Including EY, Google, PwC, and Optum" },
      { value: "700+", label: "Devices Visible", detail: "Live device status for each client" },
      { value: "Live", label: "Alerts", detail: "Telemetry alerts and fleet visibility" },
      { value: "Enterprise-grade", label: "UI/UX", detail: "Designed as a high-end client product" },
    ],
    highlights: [
      "Premium, enterprise-grade client app where customers monitor their devices, alerts, and fleet status with a high-end product experience.",
      "Used by enterprise clients including EY, Google, PwC, Optum, Bain & Company, Embassy, and major airports.",
      "Real-time device status, telemetry alerts, and fleet visibility for 700+ connected devices across 80+ enterprise accounts.",
      "Mobile-first design for field teams, built on the same multi-tenant backend as AromaPureAir Admin.",
    ],
    demoCredentials: {
      username: "DL-CL-25-10005",
      password: "123456",
    },
  },
  {
    name: "OneScan",
    slug: "onescan",
    subtitle: "Event-Driven Data Capture System",
    viewport: "desktop" as const,
    stack: ["Python", "Redis", "Firestore", "Event Processing", "Schema Validation", "OCR"],
    kpis: [
      { value: "<1s", label: "Ingestion Lag", detail: "Reduced from hours to sub-second" },
      { value: "~40 / sec", label: "Concurrent Writes", detail: "Redis-primary write path" },
      { value: "0", label: "Data Loss", detail: "Firestore fallback during outages" },
      { value: "112 Rules", label: "Schema Validation", detail: "Automated data cleaning engine" },
      { value: "3 Platforms", label: "Integrated Sources", detail: "Unified event capture bus" },
    ],
    highlights: [
      "Event-driven capture system integrating 3 external platforms, replacing manual data entry.",
      "Cut ingestion lag from hours to under a second with high-throughput async pipelines.",
      "Redis-primary / Firestore-fallback write path — ~40 concurrent writes/sec, zero data loss during outages.",
      "112-rule schema-validation engine plus AI-assisted OCR pipeline scaling throughput without added headcount.",
    ],
  },
];

export const education = [
  {
    degree: "B.Tech, Artificial Intelligence",
    institution: "Gurugram University",
    period: "2024 – 2027 (Expected)",
  },
  {
    degree: "Associate Degree, Computer Science Engineering",
    institution: "HSBTE",
    period: "2020 – 2023",
    note: "CGPA: 7.2",
  },
];
