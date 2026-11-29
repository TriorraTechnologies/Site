export type ServiceIconKey =
  | "brain"
  | "code"
  | "globe"
  | "smartphone"
  | "layers"
  | "workflow"
  | "cloud"
  | "compass";

export interface DetailedService {
  id: string;
  slug: string;
  title: string;
  shortLabel: string;
  icon: ServiceIconKey;
  shortDescription: string;
  overview: string;
  capabilities: string[];
  technologies: string[];
  benefits: string[];
}

export const DETAILED_SERVICES: DetailedService[] = [
  {
    id: "ai-ml",
    slug: "ai-ml",
    title: "Artificial Intelligence & Machine Learning",
    shortLabel: "AI & Machine Learning",
    icon: "brain",
    shortDescription:
      "Production machine learning pipelines, predictive analytics, LLM integrations, and private or cloud inference systems engineered for real operational workflows.",
    overview:
      "We design and deploy practical AI systems grounded in measurable accuracy, data privacy, and clean MLOps engineering—from custom predictive models to private on-premise LLM workflows.",
    capabilities: [
      "Custom supervised and unsupervised machine learning model development",
      "Retrieval-Augmented Generation (RAG) and private LLM orchestration with Ollama",
      "Natural language processing, document intelligence, and semantic search",
      "Computer vision pipelines and automated anomaly detection",
      "Model evaluation, monitoring, and FastAPI inference microservices",
    ],
    technologies: ["Python", "PyTorch", "TensorFlow", "Scikit-learn", "Ollama", "FastAPI", "PostgreSQL"],
    benefits: [
      "Faster, evidence-backed operational decision making",
      "Full ownership of private models and sensitive enterprise data",
      "Seamless integration into existing web, mobile, and ERP platforms",
    ],
  },
  {
    id: "custom-software",
    slug: "custom-software",
    title: "Custom Software Development",
    shortLabel: "Custom Software Development",
    icon: "code",
    shortDescription:
      "Reliable, maintainable custom software architectures designed around strict data integrity, modular APIs, and long-term scalability.",
    overview:
      "When off-the-shelf tools force compromises, we engineer bespoke software tailored to your exact domain logic, security posture, and growth trajectory.",
    capabilities: [
      "Domain-driven backend systems and modular REST / GraphQL APIs",
      "Legacy system modernization and incremental database migration",
      "Role-based access control, audit logging, and secure authentication",
      "Automated testing suites and reproducible CI/CD build workflows",
    ],
    technologies: ["Python", "FastAPI", "Node.js", "TypeScript", "PostgreSQL", "Docker"],
    benefits: [
      "Eliminates brittle spreadsheet workarounds and disconnected tools",
      "Clean, well-documented codebases your internal team can extend",
      "Predictable performance under growing user and data loads",
    ],
  },
  {
    id: "web-development",
    slug: "web-development",
    title: "Web Application Development",
    shortLabel: "Web Application Development",
    icon: "globe",
    shortDescription:
      "High-performance, accessible web applications and enterprise portals built with modern React, Next.js, TypeScript, and semantic UI systems.",
    overview:
      "We build fast, accessible, search-optimized web applications—from executive corporate presences to complex interactive dashboards and customer portals.",
    capabilities: [
      "Server-rendered and static Next.js applications with TypeScript",
      "Component design systems using Tailwind CSS and accessible WAI-ARIA patterns",
      "Interactive data visualizations, filtering, and real-time status interfaces",
      "Core Web Vitals optimization, technical SEO, and structured metadata",
    ],
    technologies: ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "PostgreSQL"],
    benefits: [
      "Consistent brand authority across desktop, tablet, and mobile viewports",
      "Sub-second page transitions and strong organic search discoverability",
      "Accessible user journeys compliant with modern web standards",
    ],
  },
  {
    id: "mobile-development",
    slug: "mobile-development",
    title: "Mobile Application Development",
    shortLabel: "Mobile Application Development",
    icon: "smartphone",
    shortDescription:
      "Responsive, intuitive iOS and Android applications engineered with clean offline-ready state management and seamless backend synchronization.",
    overview:
      "We craft mobile experiences that feel native, responsive, and dependable—connecting field teams, customers, and executives to critical workflows anywhere.",
    capabilities: [
      "Cross-platform iOS and Android application architecture",
      "Secure token authentication, biometric-ready flows, and API synchronization",
      "Offline-tolerant data caching and real-time push notifications",
      "Clean mobile UI systems aligned with platform ergonomics",
    ],
    technologies: ["React", "TypeScript", "Node.js", "FastAPI", "PostgreSQL", "MongoDB"],
    benefits: [
      "Unified codebase efficiency without sacrificing responsiveness",
      "Reliable user engagement across variable network environments",
      "Shared API layer reducing maintenance overhead across web and mobile",
    ],
  },
  {
    id: "saas-development",
    slug: "saas-development",
    title: "SaaS Product Development",
    shortLabel: "SaaS Product Development",
    icon: "layers",
    shortDescription:
      "Multi-tenant cloud software products with role-based access control, usage metering, resilient databases, and rapid iteration architecture.",
    overview:
      "From early-stage product architecture to scalable multi-tenant SaaS platforms, we engineer subscription software products built for reliability, tenant isolation, and growth.",
    capabilities: [
      "Multi-tenant database design and organization-level access isolation",
      "Subscription lifecycle, entitlement gating, and usage analytics architecture",
      "Self-serve onboarding flows, tenant admin portals, and API key management",
      "Built-in telemetry and feature flag readiness for continuous product iteration",
    ],
    technologies: ["Next.js", "FastAPI", "PostgreSQL", "Redis", "TypeScript", "Docker"],
    benefits: [
      "Shorter time from validated product concept to commercial launch",
      "Strong tenant data boundaries and predictable subscription scaling",
      "Built-in product analytics to guide roadmap priorities",
    ],
  },
  {
    id: "automation",
    slug: "automation",
    title: "Business Process Automation",
    shortLabel: "Business Process Automation",
    icon: "workflow",
    shortDescription:
      "Intelligent event-driven workflows, document pipelines, and system integrations that eliminate repetitive manual bottlenecks.",
    overview:
      "We identify repetitive manual workflows across operations, reporting, and customer intake—replacing error-prone handoffs with resilient automated pipelines.",
    capabilities: [
      "Event-driven integrations across CRMs, databases, and internal tools",
      "Automated document parsing, validation, and structured data routing",
      "Scheduled data synchronization, ETL pipelines, and executive reporting",
      "AI-assisted triage and intelligent exception handling",
    ],
    technologies: ["Python", "FastAPI", "PostgreSQL", "Ollama", "Docker", "GitHub"],
    benefits: [
      "Significant reduction in manual data entry and operational errors",
      "Frees engineering and operations teams for high-leverage work",
      "Transparent audit trails for every automated step",
    ],
  },
  {
    id: "cloud-it",
    slug: "cloud-it",
    title: "Cloud & IT Solutions",
    shortLabel: "Cloud & IT Solutions",
    icon: "cloud",
    shortDescription:
      "Resilient cloud infrastructure, container orchestration, CI/CD automation, security hardening, and enterprise IT architecture.",
    overview:
      "We architect, containerize, and secure cloud infrastructure and core IT systems so your applications stay fast, observable, and resilient under real-world traffic.",
    capabilities: [
      "Containerized deployments with Docker, Kubernetes, and reproducible IaC",
      "CI/CD pipeline automation, zero-downtime releases, and environment parity",
      "Database high availability, automated backups, and disaster recovery planning",
      "Observability, structured logging, health checks, and security hardening",
    ],
    technologies: ["Docker", "Kubernetes", "PostgreSQL", "Nginx", "GitHub Actions", "Linux"],
    benefits: [
      "Predictable infrastructure costs and reproducible deployments",
      "Reduced operational downtime and faster incident recovery",
      "Strong security boundaries across network, runtime, and storage layers",
    ],
  },
  {
    id: "technology-consulting",
    slug: "technology-consulting",
    title: "Technology Consulting",
    shortLabel: "Technology Consulting",
    icon: "compass",
    shortDescription:
      "Strategic engineering advisory, AI readiness audits, architecture reviews, and pragmatic roadmapping led directly by our three founding minds.",
    overview:
      "Three distinct engineering perspectives converge to help leadership teams make sound architecture, build-vs-buy, AI adoption, and digital transformation decisions.",
    capabilities: [
      "Technical architecture audits and scalability bottleneck assessments",
      "AI readiness evaluation and practical implementation roadmaps",
      "Technology stack selection, security posture reviews, and cloud planning",
      "Product scoping, MVP specification, and engineering delivery governance",
    ],
    technologies: ["Python", "Next.js", "PostgreSQL", "Docker", "Git", "Figma"],
    benefits: [
      "Clear technical direction before committing major engineering budget",
      "Reduced architectural debt and vendor lock-in risk",
      "Aligned execution between business objectives and system design",
    ],
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: "Three Minds. One Vision.",
    description:
      "Every initiative benefits from three complementary founding perspectives—spanning systems architecture, applied AI, and product experience—working as a single cohesive unit.",
  },
  {
    title: "Innovation-Driven Approach",
    description:
      "We pair proven engineering fundamentals with modern artificial intelligence and automation only where they create clear, measurable value.",
  },
  {
    title: "Scalable Solutions",
    description:
      "From clean database schemas to containerized services, our architectures are built to grow smoothly from initial release to enterprise demand.",
  },
  {
    title: "Quality Engineering",
    description:
      "Type-safe codebases, automated validation, accessibility, and disciplined version control are standard across every deliverable.",
  },
  {
    title: "Client-Focused Development",
    description:
      "Transparent milestones, direct technical communication, and pragmatic trade-offs ensure every system aligns with your operational goals.",
  },
  {
    title: "Future-Ready Technology",
    description:
      "Open-standards stacks without unnecessary lock-in keep your software adaptable as models, frameworks, and business requirements evolve.",
  },
];

export const APPROACH_STEPS = [
  {
    step: "01",
    title: "Discovery & Triadic Architecture",
    description:
      "Our three founding disciplines align with your team to map business constraints, data boundaries, AI feasibility, and user experience before writing production code.",
    deliverable: "System Blueprint & Technical Scope",
  },
  {
    step: "02",
    title: "Interface & Intelligence Design",
    description:
      "We design intuitive UI systems in parallel with clean REST API contracts, PostgreSQL schemas, and measurable AI/automation workflows.",
    deliverable: "Interactive Prototypes & API Specs",
  },
  {
    step: "03",
    title: "Iterative Engineering & Validation",
    description:
      "Type-safe Next.js frontends and modular FastAPI/Python services are built in transparent sprints with automated schema checks and security reviews.",
    deliverable: "Tested Staging Milestones",
  },
  {
    step: "04",
    title: "Resilient Launch & Evolution",
    description:
      "Containerized deployments, observability, and clean documentation ensure your team owns a future-ready platform built to scale continuously.",
    deliverable: "Production Deployment & Handover",
  },
];
