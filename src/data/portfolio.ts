export const RESUME_PATH = "/yashjeet-singh-resume.pdf";
export const PROFILE_IMAGE = "/yashjeet.jpg";

export const profile = {
  name: "Yashjeet Singh",
  title: "Software Engineer",
  tagline: "GCP & Backend Systems · GenAI / LLM Integration",
  image: PROFILE_IMAGE,
  email: "work.yashjeet@gmail.com",
  phone: "+91-9729840783",
  location: "India",
  availability: "Open to Relocation / Remote",
  openToWork: true,
  linkedin: "https://linkedin.com/in/yashjeet-singh",
  github: "https://github.com/yj004",
  summary:
    "Software engineer with 1+ year of experience designing and operating event-driven, cloud-native systems on Google Cloud Platform, including pipelines processing 1M+ events/day across multi-tenant environments. Builds production GenAI workflows using Claude (Opus/Sonnet) and OpenAI APIs for structured extraction, agent loops, and process automation. Comfortable owning a service end-to-end — design, deployment, monitoring, and incident response — in small, fast-moving teams with limited tooling and no existing playbook. Currently pursuing a B.Tech in Artificial Intelligence alongside full-time engineering work.",
};

export const metrics = [
  { value: "1M+", label: "Events / day" },
  { value: "99.9%", label: "Platform uptime" },
  { value: "<500ms", label: "p99 API latency" },
  { value: "₹3 Cr+", label: "Revenue retained" },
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
      "Claude (Opus, Sonnet)",
      "OpenAI APIs",
      "Prompt engineering",
      "Agent loops",
      "Structured-output validation",
      "OCR pipelines",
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
];

export const experience = [
  {
    role: "Software Engineer",
    company: "AVA International",
    location: "Noida, India",
    type: "Onsite",
    period: "Dec 2025 – Present",
    highlights: [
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
    period: "Mar 2025 – Nov 2025",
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
    subtitle: "Commerce Data Platform",
    deployUrl: "https://avaipl-commerceos.vercel.app",
    viewport: "desktop" as const,
    stack: ["GCP", "BigQuery", "Pub/Sub", "FastAPI", "Docker", "LLM Integration"],
    highlights: [
      "Designed a stateless, event-sourced microservices system processing 1M+ operations/day with independent deploy pipelines.",
      "Added a GenAI forecasting layer surfacing reorder signals 48–72 hours ahead of depletion, reducing stockout incidents by ~60%.",
      "Implemented circuit breakers, retry budgets, and dead-letter queues, cutting downtime ~40% and improving response time ~25%.",
    ],
  },
  {
    name: "AromaPureAir",
    slug: "aromapureair",
    subtitle: "IoT Fleet Backend & SaaS Automation",
    deployUrl: "https://aromapureair.vercel.app",
    viewport: "desktop" as const,
    stack: ["Python", "IoT Telemetry", "SaaS Backend", "Event Processing"],
    highlights: [
      "Built a backend managing 700+ IoT devices across 80+ enterprise clients — device state, telemetry ingestion, real-time alerting.",
      "Automation workflows lifted client retention from ~60% to ~98%, contributing to ₹3 Cr+ in verified revenue retention.",
      "Designed a multi-tenant SaaS architecture with isolated per-client data pipelines, enabling onboarding without engineering involvement.",
    ],
  },
  {
    name: "AromaPureAir App",
    slug: "aromahpureair-app",
    subtitle: "Mobile Client App · Enterprise IoT Dashboard",
    deployUrl: "https://app.aromahpureair.com",
    viewport: "mobile" as const,
    stack: ["Mobile Web", "IoT Dashboard", "Real-time Telemetry", "Client Portal"],
    highlights: [
      "Client-facing mobile app for monitoring and managing AromaPureAir IoT devices on the go.",
      "Real-time device status, telemetry alerts, and fleet visibility for 80+ enterprise clients.",
      "Optimized mobile experience for field teams managing 700+ connected devices across deployments.",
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
