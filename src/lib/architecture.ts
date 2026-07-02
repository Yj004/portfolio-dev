export type ArchitectureDiagram = {
  title: string;
  layers: { label: string; items: string[] }[];
  flows: string[];
};

export const architectureDiagrams: Record<string, ArchitectureDiagram> = {
  commerceos: {
    title: "CommerceOS Architecture",
    layers: [
      { label: "Ingress", items: ["REST API (FastAPI)", "Pub/Sub Topics"] },
      { label: "Processing", items: ["Event Consumers", "ETL Workers", "GenAI Forecasting"] },
      { label: "Storage", items: ["BigQuery", "GCS", "Redis Cache"] },
      { label: "Resilience", items: ["Circuit Breakers", "DLQ", "Retry Budgets"] },
    ],
    flows: [
      "API → Pub/Sub → Microservices → BigQuery",
      "Inventory events → LLM forecast → Reorder signals",
      "Failed events → Dead-letter queue → Replay",
    ],
  },
  aromapureair: {
    title: "AromaPureAir Backend",
    layers: [
      { label: "Devices", items: ["700+ IoT Sensors", "Telemetry Stream"] },
      { label: "Ingestion", items: ["Event Processor", "Real-time Alerts"] },
      { label: "Multi-tenant", items: ["Per-client Pipelines", "Isolated Data"] },
      { label: "Automation", items: ["Workflow Engine", "Client Onboarding"] },
    ],
    flows: [
      "Device → Telemetry → Alert engine → Client dashboard",
      "New client → Self-service onboarding → Isolated pipeline",
      "Automation → Retention workflows → ₹3 Cr+ revenue impact",
    ],
  },
  "aromahpureair-app": {
    title: "AromaPureAir Mobile App",
    layers: [
      { label: "Client", items: ["Mobile Web UI", "Real-time Updates"] },
      { label: "API Layer", items: ["Auth", "Device API", "Alerts API"] },
      { label: "Backend", items: ["AromaPureAir SaaS", "Multi-tenant DB"] },
    ],
    flows: [
      "Login → Fleet dashboard → Device detail",
      "Telemetry push → Mobile alert → Field action",
    ],
  },
  onescan: {
    title: "OneScan Capture Pipeline",
    layers: [
      { label: "Sources", items: ["Platform A", "Platform B", "Platform C"] },
      { label: "Capture", items: ["Event Bus", "112-rule Validator", "OCR Pipeline"] },
      { label: "Write Path", items: ["Redis (primary)", "Firestore (fallback)"] },
    ],
    flows: [
      "External platform → Event → Schema validation → Store",
      "OCR document → AI extraction → Validated ingest",
      "Redis outage → Firestore fallback → Zero data loss",
    ],
  },
};
