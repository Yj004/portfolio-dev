export type ArchitectureDiagram = {
  title: string;
  layers: { label: string; items: string[] }[];
  flows: string[];
};

export const architectureDiagrams: Record<string, ArchitectureDiagram> = {
  commerceos: {
    title: "CommerceOS Architecture",
    layers: [
      { label: "Integrations", items: ["Unicommerce Sync", "Multi-platform Connectors", "REST API (FastAPI)"] },
      { label: "Processing", items: ["Sync Workers", "Inventory & Profitability Engine", "GenAI Forecasting", "Market Alert Engine"] },
      { label: "Intelligence", items: ["Operations BI", "Cross-business Insights", "Leadership Views"] },
      { label: "Storage & Resilience", items: ["BigQuery", "Pub/Sub", "Circuit Breakers & DLQ"] },
    ],
    flows: [
      "Unicommerce & platform events → Sync workers → Pub/Sub → Microservices → BigQuery",
      "Inventory & sales data → Profitability engine → GenAI forecast → Reorder signals",
      "Market & pricing signals → Alert engine → Up / down alerts to teams",
      "Operations data → BI engine → Cross-business insights for leadership",
      "Failed events → Dead-letter queue → Replay",
    ],
  },
  aromapureair: {
    title: "AromaPureAir Admin Architecture",
    layers: [
      { label: "Devices", items: ["700+ IoT Devices", "Telemetry Stream"] },
      { label: "Ingestion", items: ["Event Processor", "Real-time Alerts"] },
      { label: "Admin Console", items: ["Technician Workflows", "Operations Dashboard", "Client Onboarding"] },
      { label: "Multi-tenant", items: ["Per-client Pipelines", "Isolated Data", "Retention Automation"] },
    ],
    flows: [
      "Device → Telemetry → Alert engine → Operations dashboard",
      "Technician action → Admin console → Device state update",
      "New client → Self-service onboarding → Isolated pipeline",
      "Retention automation → Client retention ~60% to ~98% → Business revenue growth",
    ],
  },
  "aromahpureair-app": {
    title: "AromaPureAir Client App Architecture",
    layers: [
      { label: "Client Experience", items: ["High-end Mobile Web UI", "Real-time Updates"] },
      { label: "API Layer", items: ["Auth", "Device API", "Alerts API"] },
      { label: "Backend", items: ["AromaPureAir Admin Backend", "Multi-tenant DB"] },
      { label: "Enterprise Clients", items: ["EY", "Google", "PwC", "Optum", "Bain & Company", "Embassy", "Airports"] },
    ],
    flows: [
      "Login → Client fleet dashboard → Device detail",
      "Telemetry push → Real-time alert → Client action",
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
