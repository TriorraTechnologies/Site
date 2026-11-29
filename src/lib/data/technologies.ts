export type TechIconId =
  | "react"
  | "nextjs"
  | "javascript"
  | "typescript"
  | "tailwindcss"
  | "python"
  | "fastapi"
  | "nodejs"
  | "php"
  | "scikitlearn"
  | "pytorch"
  | "tensorflow"
  | "ollama"
  | "postgresql"
  | "mysql"
  | "mongodb"
  | "redis"
  | "docker"
  | "kubernetes"
  | "aws"
  | "githubactions"
  | "nginx"
  | "git"
  | "github"
  | "figma"
  | "openapi"
  | "linux";

export interface TechnologyItem {
  name: string;
  iconId: TechIconId;
  role: string;
  description: string;
}

export interface TechnologyCategory {
  id: string;
  title: string;
  subtitle: string;
  items: TechnologyItem[];
}

export const TECHNOLOGY_CATEGORIES: TechnologyCategory[] = [
  {
    id: "frontend",
    title: "Frontend",
    subtitle:
      "Responsive, accessible interfaces built for clarity, speed, and enduring maintainability.",
    items: [
      {
        name: "React",
        iconId: "react",
        role: "Component UI Architecture",
        description:
          "Composable, state-driven user interfaces with predictable rendering.",
      },
      {
        name: "Next.js",
        iconId: "nextjs",
        role: "Full-Stack Web Framework",
        description:
          "Server rendering, SEO optimization, and hybrid routing for production web apps.",
      },
      {
        name: "TypeScript",
        iconId: "typescript",
        role: "Type-Safe Engineering",
        description:
          "End-to-end static typing that prevents regressions across large codebases.",
      },
      {
        name: "JavaScript",
        iconId: "javascript",
        role: "Core Web Runtime",
        description:
          "Modern ES standards powering interactive client and edge experiences.",
      },
      {
        name: "Tailwind CSS",
        iconId: "tailwindcss",
        role: "Design System Styling",
        description:
          "Tokenized utility styling for consistent, lightweight responsive layouts.",
      },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    subtitle:
      "Resilient REST APIs, business logic engines, and secure service architectures built for scale.",
    items: [
      {
        name: "Python",
        iconId: "python",
        role: "Core Services & Data Pipelines",
        description:
          "Expressive, battle-tested language for backend APIs, automation, and AI.",
      },
      {
        name: "FastAPI",
        iconId: "fastapi",
        role: "High-Performance REST Framework",
        description:
          "Async Python APIs with automatic OpenAPI contracts and Pydantic validation.",
      },
      {
        name: "Node.js",
        iconId: "nodejs",
        role: "Event-Driven Runtime",
        description:
          "Non-blocking I/O services, real-time backends, and unified TypeScript stacks.",
      },
      {
        name: "PHP",
        iconId: "php",
        role: "Enterprise Web & Modernization",
        description:
          "Reliable server-side web systems and incremental modernization of legacy platforms.",
      },
    ],
  },
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    subtitle:
      "From classical predictive modeling to private local language model deployments.",
    items: [
      {
        name: "PyTorch",
        iconId: "pytorch",
        role: "Deep Learning Research & Production",
        description:
          "Flexible neural network training for custom vision, NLP, and sequence tasks.",
      },
      {
        name: "TensorFlow",
        iconId: "tensorflow",
        role: "Scalable Neural Deployment",
        description:
          "Production-grade deep learning pipelines and cross-platform model serving.",
      },
      {
        name: "Scikit-learn",
        iconId: "scikitlearn",
        role: "Classical Machine Learning",
        description:
          "Interpretable classification, regression, clustering, and baseline modeling.",
      },
      {
        name: "Ollama",
        iconId: "ollama",
        role: "Private Local LLM Inference",
        description:
          "On-premise open-weight language models with complete data sovereignty.",
      },
      {
        name: "Python AI Stack",
        iconId: "python",
        role: "RAG & Vector Pipelines",
        description:
          "Structured document ingestion, embeddings, and deterministic evaluation harnesses.",
      },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    subtitle:
      "Transactional integrity, relational precision, in-memory caching, and document storage.",
    items: [
      {
        name: "PostgreSQL",
        iconId: "postgresql",
        role: "Primary Relational Database",
        description:
          "ACID-compliant SQL storage with JSONB, indexing, and vector extensions.",
      },
      {
        name: "MySQL",
        iconId: "mysql",
        role: "Structured Web Storage",
        description:
          "Proven relational database for high-read transactional web applications.",
      },
      {
        name: "MongoDB",
        iconId: "mongodb",
        role: "Document Data Platform",
        description:
          "Schema-flexible storage for evolving payloads, catalogs, and event logs.",
      },
      {
        name: "Redis",
        iconId: "redis",
        role: "In-Memory Cache & Queues",
        description:
          "Sub-millisecond caching, session coordination, and rate-limit state.",
      },
    ],
  },
  {
    id: "cloud-devops",
    title: "Cloud & DevOps",
    subtitle:
      "Reproducible containers, automated CI/CD pipelines, and resilient cloud infrastructure.",
    items: [
      {
        name: "Docker",
        iconId: "docker",
        role: "Containerized Environments",
        description:
          "Consistent builds across local development, staging, and cloud hosts.",
      },
      {
        name: "Kubernetes",
        iconId: "kubernetes",
        role: "Container Orchestration",
        description:
          "Automated scaling, rolling deployments, and self-healing service workloads.",
      },
      {
        name: "Cloud Infrastructure",
        iconId: "aws",
        role: "AWS / Cloud Architecture",
        description:
          "Managed VPC networking, object storage, TLS termination, and compute scaling.",
      },
      {
        name: "GitHub Actions",
        iconId: "githubactions",
        role: "CI/CD Automation",
        description:
          "Automated typechecks, test suites, container builds, and release pipelines.",
      },
      {
        name: "Nginx",
        iconId: "nginx",
        role: "Reverse Proxy & Gateway",
        description:
          "High-concurrency HTTP routing, compression, and SSL/TLS edge termination.",
      },
    ],
  },
  {
    id: "tools-platforms",
    title: "Tools & Platforms",
    subtitle:
      "Collaborative design systems, API contracts, and disciplined engineering workflows.",
    items: [
      {
        name: "Git",
        iconId: "git",
        role: "Distributed Version Control",
        description:
          "Traceable branching, peer review discipline, and clean release history.",
      },
      {
        name: "GitHub",
        iconId: "github",
        role: "Engineering Collaboration",
        description:
          "Code reviews, issue tracking, security scanning, and repository governance.",
      },
      {
        name: "Figma",
        iconId: "figma",
        role: "UI/UX & Design Systems",
        description:
          "Collaborative wireframing, component tokens, and interactive prototyping.",
      },
      {
        name: "OpenAPI",
        iconId: "openapi",
        role: "REST Contract Governance",
        description:
          "Strongly typed API schemas bridging FastAPI backends and TypeScript clients.",
      },
      {
        name: "Linux",
        iconId: "linux",
        role: "Production Server Runtime",
        description:
          "Hardened server environments for high-uptime microservices and AI workloads.",
      },
    ],
  },
];
