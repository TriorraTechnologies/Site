export type ProjectCategory =
  | "AI & ML"
  | "SaaS & Cloud"
  | "Web Engineering"
  | "Mobile"
  | "Automation";

export interface DemoProject {
  id?: string;
  slug: string;
  title: string;
  category: ProjectCategory | string;
  isDemonstration: boolean;
  summary: string;
  description: string;
  architectureHighlights: string[];
  technologies: string[];
  accentColor: "blue" | "cyan" | "indigo";
  visualType:
    | "neural-ops"
    | "multi-tenant"
    | "commerce-core"
    | "field-sync"
    | "workflow-mesh"
    | "vision-qc";
  imageUrl?: string | null;
  liveDemoUrl?: string | null;
  githubUrl?: string | null;
}

export const PROJECT_CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "AI & ML",
  "SaaS & Cloud",
  "Web Engineering",
  "Mobile",
  "Automation",
];

export const DEMO_PROJECTS: DemoProject[] = [
  {
    slug: "trionode-ai-knowledge-engine",
    title: "TrioNode — Private Enterprise Knowledge Engine",
    category: "AI & ML",
    isDemonstration: true,
    summary:
      "Demonstration architecture for private document indexing, citation-grounded LLM Q&A, and role-scoped semantic retrieval.",
    description:
      "An internal reference implementation showcasing how organizations can query technical manuals, policies, and engineering specs using local Ollama models and vector-indexed PostgreSQL without sending proprietary data to external APIs.",
    architectureHighlights: [
      "Document ingestion pipeline with semantic chunking and metadata tagging",
      "FastAPI inference gateway with streaming responses and source citations",
      "Role-aware retrieval filters backed by PostgreSQL",
      "Evaluation harness for retrieval precision and latency tracking",
    ],
    technologies: ["Python", "FastAPI", "Ollama", "PyTorch", "PostgreSQL", "Next.js", "TypeScript"],
    accentColor: "cyan",
    visualType: "neural-ops",
  },
  {
    slug: "vectra-saas-control-plane",
    title: "Vectra — Multi-Tenant SaaS Control Plane",
    category: "SaaS & Cloud",
    isDemonstration: true,
    summary:
      "Demonstration B2B SaaS foundation featuring workspace isolation, RBAC permissions, audit trails, and usage telemetry.",
    description:
      "A production-style SaaS starter blueprint built to accelerate B2B software launches. Demonstrates clean tenant isolation, granular team roles, API key lifecycle management, and real-time operational health monitoring.",
    architectureHighlights: [
      "Strict tenant-scoped data access patterns in PostgreSQL",
      "Modular Next.js App Router dashboard with dark/light UI tokens",
      "Containerized deployment topology via Docker Compose",
      "Structured audit logging for compliance-sensitive workflows",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Docker"],
    accentColor: "blue",
    visualType: "multi-tenant",
  },
  {
    slug: "aether-analytics-web-portal",
    title: "Aether — Executive Operations Web Portal",
    category: "Web Engineering",
    isDemonstration: true,
    summary:
      "Demonstration web application uniting real-time KPI monitoring, responsive filtering, and accessible data tables.",
    description:
      "A high-contrast, responsive web platform designed for operational teams that require instant visibility across distributed services. Built with strict TypeScript contracts, keyboard-navigable views, and optimized rendering.",
    architectureHighlights: [
      "Server-rendered initial views paired with smooth client transitions",
      "Accessible keyboard-first filtering and responsive grid architecture",
      "Clean REST API integration layer with optimistic UI feedback",
      "Automated schema validation from database boundary to UI",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
    accentColor: "indigo",
    visualType: "commerce-core",
  },
  {
    slug: "pulsefield-mobile-companion",
    title: "PulseField — Offline-First Field Operations App",
    category: "Mobile",
    isDemonstration: true,
    summary:
      "Demonstration mobile workflow concept enabling field inspections, media capture, and reliable background sync.",
    description:
      "Designed for distributed engineering and inspection teams working in low-connectivity environments. Demonstrates deterministic conflict resolution, structured checklists, and instant synchronization once connectivity resumes.",
    architectureHighlights: [
      "Local-first queue architecture for zero data loss offline",
      "Lightweight FastAPI sync endpoints with idempotent batch uploads",
      "Role-tailored mobile views optimized for one-handed operation",
      "End-to-end encrypted payload transport",
    ],
    technologies: ["React", "TypeScript", "FastAPI", "Python", "PostgreSQL", "MongoDB"],
    accentColor: "cyan",
    visualType: "field-sync",
  },
  {
    slug: "synapse-process-orchestrator",
    title: "Synapse — Intelligent Workflow Orchestrator",
    category: "Automation",
    isDemonstration: true,
    summary:
      "Demonstration automation hub connecting webhook events, validation rules, AI classification, and ERP updates.",
    description:
      "An internal engineering prototype illustrating how repetitive intake, triage, and reporting processes can be automated with deterministic validation plus lightweight ML classification and clear human-in-the-loop checkpoints.",
    architectureHighlights: [
      "Event-driven Python workers with retry policies and dead-letter queues",
      "Automated schema validation before downstream system writes",
      "Scikit-learn classification for routing incoming service requests",
      "Real-time run inspector and exception alert dashboard",
    ],
    technologies: ["Python", "FastAPI", "Scikit-learn", "PostgreSQL", "Docker", "Next.js"],
    accentColor: "blue",
    visualType: "workflow-mesh",
  },
  {
    slug: "lumina-predictive-qa-lab",
    title: "Lumina — Predictive Anomaly & Quality Lab",
    category: "AI & ML",
    isDemonstration: true,
    summary:
      "Demonstration ML telemetry sandbox for time-series anomaly scoring and proactive operational alerting.",
    description:
      "Built as a technical showcase for predictive maintenance and system telemetry analysis. Combines classical statistical baselines with deep learning sequence models to surface early drift before service degradation occurs.",
    architectureHighlights: [
      "Feature engineering pipeline for streaming sensor and log metrics",
      "Model benchmarking comparing Scikit-learn and PyTorch architectures",
      "Explainable feature-contribution summaries for engineering operators",
      "Containerized inference service ready for on-prem or cloud deployment",
    ],
    technologies: ["Python", "PyTorch", "TensorFlow", "Scikit-learn", "FastAPI", "Docker"],
    accentColor: "indigo",
    visualType: "vision-qc",
  },
];
