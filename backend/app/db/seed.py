"""Idempotent startup database seeding for TRIORRA TECHNOLOGIES."""

from __future__ import annotations

from datetime import datetime, timezone
from sqlalchemy.orm import Session

from app.core.config import get_settings
from app.core.security import hash_password
from app.db.models import (
    AdminUser,
    BlogPost,
    CompanySetting,
    ProjectItem,
    ServiceItem,
    TeamMember,
)

DEFAULT_COMPANY_SETTINGS = {
    "company_name": "TRIORRA TECHNOLOGIES",
    "tagline": "Three Minds. One Vision. Infinite Possibilities.",
    "hero_headline": "Engineering Intelligence. Building Tomorrow.",
    "hero_description": (
        "We transform ambitious ideas into intelligent digital solutions through AI, "
        "software engineering, and technology innovation."
    ),
    "contact_email": "contact@triorra-placeholder.example",
    "contact_phone": "+00 (000) 000-0000 (Placeholder)",
    "office_address": "Corporate Office Address — To Be Announced (Placeholder)",
    "linkedin_url": "",
    "instagram_url": "",
    "github_url": "",
    "mission": "To empower businesses through intelligent technology, innovative software and meaningful digital experiences.",
    "vision": "To become a globally recognized technology company creating impactful solutions for the future.",
}

DEFAULT_SERVICES = [
    {
        "slug": "ai-ml",
        "title": "Artificial Intelligence & Machine Learning",
        "short_label": "AI & Machine Learning",
        "icon_key": "brain",
        "short_description": (
            "Production machine learning pipelines, predictive analytics, LLM integrations, "
            "and private or cloud inference systems engineered for real operational workflows."
        ),
        "overview": (
            "We design and deploy practical AI systems grounded in measurable accuracy, data privacy, "
            "and clean MLOps engineering—from custom predictive models to private on-premise LLM workflows."
        ),
        "capabilities": [
            "Custom supervised and unsupervised machine learning model development",
            "Retrieval-Augmented Generation (RAG) and private LLM orchestration with Ollama",
            "Natural language processing, document intelligence, and semantic search",
            "Computer vision pipelines and automated anomaly detection",
            "Model evaluation, monitoring, and FastAPI inference microservices",
        ],
        "technologies": ["Python", "PyTorch", "TensorFlow", "Scikit-learn", "Ollama", "FastAPI", "PostgreSQL"],
        "benefits": [
            "Faster, evidence-backed operational decision making",
            "Full ownership of private models and sensitive enterprise data",
            "Seamless integration into existing web, mobile, and ERP platforms",
        ],
        "sort_order": 1,
    },
    {
        "slug": "custom-software",
        "title": "Custom Software Development",
        "short_label": "Custom Software",
        "icon_key": "code",
        "short_description": (
            "Reliable, maintainable custom software architectures designed around strict data integrity, "
            "modular APIs, and long-term scalability."
        ),
        "overview": (
            "When off-the-shelf tools force compromises, we engineer bespoke software tailored to your "
            "exact domain logic, security posture, and growth trajectory."
        ),
        "capabilities": [
            "Domain-driven backend systems and modular REST / GraphQL APIs",
            "Legacy system modernization and incremental database migration",
            "Role-based access control, audit logging, and secure authentication",
            "Automated testing suites and reproducible CI/CD build workflows",
        ],
        "technologies": ["Python", "FastAPI", "Node.js", "TypeScript", "PostgreSQL", "Docker"],
        "benefits": [
            "Eliminates brittle spreadsheet workarounds and disconnected tools",
            "Clean, well-documented codebases your internal team can extend",
            "Predictable performance under growing user and data loads",
        ],
        "sort_order": 2,
    },
    {
        "slug": "web-development",
        "title": "Web Application Development",
        "short_label": "Web Applications",
        "icon_key": "globe",
        "short_description": (
            "High-performance, accessible web applications and enterprise portals built with modern "
            "React, Next.js, TypeScript, and semantic UI systems."
        ),
        "overview": (
            "We build fast, accessible, search-optimized web applications—from executive corporate "
            "presences to complex interactive dashboards and customer portals."
        ),
        "capabilities": [
            "Server-rendered and static Next.js applications with TypeScript",
            "Component design systems using Tailwind CSS and accessible WAI-ARIA patterns",
            "Interactive data visualizations, filtering, and real-time status interfaces",
            "Core Web Vitals optimization, technical SEO, and structured metadata",
        ],
        "technologies": ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "PostgreSQL"],
        "benefits": [
            "Consistent brand authority across desktop, tablet, and mobile viewports",
            "Sub-second page transitions and strong organic search discoverability",
            "Accessible user journeys compliant with modern web standards",
        ],
        "sort_order": 3,
    },
    {
        "slug": "mobile-development",
        "title": "Mobile Application Development",
        "short_label": "Mobile Applications",
        "icon_key": "smartphone",
        "short_description": (
            "Responsive, intuitive iOS and Android applications engineered with clean offline-ready "
            "state management and seamless backend synchronization."
        ),
        "overview": (
            "We craft mobile experiences that feel native, responsive, and dependable—connecting field "
            "teams, customers, and executives to critical workflows anywhere."
        ),
        "capabilities": [
            "Cross-platform iOS and Android application architecture",
            "Secure token authentication, biometric-ready flows, and API synchronization",
            "Offline-tolerant data caching and real-time push notifications",
            "Clean mobile UI systems aligned with platform ergonomics",
        ],
        "technologies": ["React", "TypeScript", "Node.js", "FastAPI", "PostgreSQL", "MongoDB"],
        "benefits": [
            "Unified codebase efficiency without sacrificing responsiveness",
            "Reliable user engagement across variable network environments",
            "Shared API layer reducing maintenance overhead across web and mobile",
        ],
        "sort_order": 4,
    },
    {
        "slug": "saas-development",
        "title": "SaaS Product Development",
        "short_label": "SaaS Product Development",
        "icon_key": "layers",
        "short_description": (
            "Multi-tenant cloud software products with role-based access control, usage metering, "
            "resilient databases, and rapid iteration architecture."
        ),
        "overview": (
            "From early-stage product architecture to scalable multi-tenant SaaS platforms, we engineer "
            "subscription software products built for reliability, tenant isolation, and growth."
        ),
        "capabilities": [
            "Multi-tenant database design and organization-level access isolation",
            "Subscription lifecycle, entitlement gating, and usage analytics architecture",
            "Self-serve onboarding flows, tenant admin portals, and API key management",
            "Built-in telemetry and feature flag readiness for continuous product iteration",
        ],
        "technologies": ["Next.js", "FastAPI", "PostgreSQL", "Redis", "TypeScript", "Docker"],
        "benefits": [
            "Shorter time from validated product concept to commercial launch",
            "Strong tenant data boundaries and predictable subscription scaling",
            "Built-in product analytics to guide roadmap priorities",
        ],
        "sort_order": 5,
    },
    {
        "slug": "automation",
        "title": "Business Process Automation",
        "short_label": "Process Automation",
        "icon_key": "workflow",
        "short_description": (
            "Intelligent event-driven workflows, document pipelines, and system integrations that "
            "eliminate repetitive manual bottlenecks."
        ),
        "overview": (
            "We identify repetitive manual workflows across operations, reporting, and customer intake—"
            "replacing error-prone handoffs with resilient automated pipelines."
        ),
        "capabilities": [
            "Event-driven integrations across CRMs, databases, and internal tools",
            "Automated document parsing, validation, and structured data routing",
            "Scheduled data synchronization, ETL pipelines, and executive reporting",
            "AI-assisted triage and intelligent exception handling",
        ],
        "technologies": ["Python", "FastAPI", "PostgreSQL", "Ollama", "Docker", "GitHub"],
        "benefits": [
            "Significant reduction in manual data entry and operational errors",
            "Frees engineering and operations teams for high-leverage work",
            "Transparent audit trails for every automated step",
        ],
        "sort_order": 6,
    },
    {
        "slug": "cloud-it",
        "title": "Cloud & IT Solutions",
        "short_label": "Cloud & IT Solutions",
        "icon_key": "cloud",
        "short_description": (
            "Resilient cloud infrastructure, container orchestration, CI/CD automation, security "
            "hardening, and enterprise IT architecture."
        ),
        "overview": (
            "We architect, containerize, and secure cloud infrastructure and core IT systems so your "
            "applications stay fast, observable, and resilient under real-world traffic."
        ),
        "capabilities": [
            "Containerized deployments with Docker, Kubernetes, and reproducible IaC",
            "CI/CD pipeline automation, zero-downtime releases, and environment parity",
            "Database high availability, automated backups, and disaster recovery planning",
            "Observability, structured logging, health checks, and security hardening",
        ],
        "technologies": ["Docker", "Kubernetes", "PostgreSQL", "Nginx", "GitHub Actions", "Linux"],
        "benefits": [
            "Predictable infrastructure costs and reproducible deployments",
            "Reduced operational downtime and faster incident recovery",
            "Strong security boundaries across network, runtime, and storage layers",
        ],
        "sort_order": 7,
    },
    {
        "slug": "technology-consulting",
        "title": "Technology Consulting",
        "short_label": "Technology Consulting",
        "icon_key": "compass",
        "short_description": (
            "Strategic engineering advisory, AI readiness audits, architecture reviews, and pragmatic "
            "roadmapping led directly by our three founding minds."
        ),
        "overview": (
            "Three distinct engineering perspectives converge to help leadership teams make sound "
            "architecture, build-vs-buy, AI adoption, and digital transformation decisions."
        ),
        "capabilities": [
            "Technical architecture audits and scalability bottleneck assessments",
            "AI readiness evaluation and practical implementation roadmaps",
            "Technology stack selection, security posture reviews, and cloud planning",
            "Product scoping, MVP specification, and engineering delivery governance",
        ],
        "technologies": ["Python", "Next.js", "PostgreSQL", "Docker", "Git", "Figma"],
        "benefits": [
            "Clear technical direction before committing major engineering budget",
            "Reduced architectural debt and vendor lock-in risk",
            "Aligned execution between business objectives and system design",
        ],
        "sort_order": 8,
    },
]

DEFAULT_PROJECTS = [
    {
        "slug": "trionode-ai-knowledge-engine",
        "title": "TrioNode — Private Enterprise Knowledge Engine",
        "category": "AI & ML",
        "is_demonstration": True,
        "summary": (
            "Demonstration architecture for private document indexing, citation-grounded LLM Q&A, "
            "and role-scoped semantic retrieval."
        ),
        "description": (
            "An internal reference implementation showcasing how organizations can query technical "
            "manuals, policies, and engineering specs using local Ollama models and vector-indexed "
            "PostgreSQL without sending proprietary data to external APIs."
        ),
        "architecture_highlights": [
            "Document ingestion pipeline with semantic chunking and metadata tagging",
            "FastAPI inference gateway with streaming responses and source citations",
            "Role-aware retrieval filters backed by PostgreSQL",
            "Evaluation harness for retrieval precision and latency tracking",
        ],
        "technologies": ["Python", "FastAPI", "Ollama", "PyTorch", "PostgreSQL", "Next.js", "TypeScript"],
        "accent_color": "cyan",
        "visual_type": "neural-ops",
        "sort_order": 1,
    },
    {
        "slug": "vectra-saas-control-plane",
        "title": "Vectra — Multi-Tenant SaaS Control Plane",
        "category": "SaaS & Cloud",
        "is_demonstration": True,
        "summary": (
            "Demonstration B2B SaaS foundation featuring workspace isolation, RBAC permissions, "
            "audit trails, and usage telemetry."
        ),
        "description": (
            "A production-style SaaS starter blueprint built to accelerate B2B software launches. "
            "Demonstrates clean tenant isolation, granular team roles, API key lifecycle management, "
            "and real-time operational health monitoring."
        ),
        "architecture_highlights": [
            "Strict tenant-scoped data access patterns in PostgreSQL",
            "Modular Next.js App Router dashboard with dark/light UI tokens",
            "Containerized deployment topology via Docker Compose",
            "Structured audit logging for compliance-sensitive workflows",
        ],
        "technologies": ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Docker"],
        "accent_color": "blue",
        "visual_type": "multi-tenant",
        "sort_order": 2,
    },
    {
        "slug": "aether-analytics-web-portal",
        "title": "Aether — Executive Operations Web Portal",
        "category": "Web Engineering",
        "is_demonstration": True,
        "summary": (
            "Demonstration web application uniting real-time KPI monitoring, responsive filtering, "
            "and accessible data tables."
        ),
        "description": (
            "A high-contrast, responsive web platform designed for operational teams that require "
            "instant visibility across distributed services. Built with strict TypeScript contracts, "
            "keyboard-navigable views, and optimized rendering."
        ),
        "architecture_highlights": [
            "Server-rendered initial views paired with smooth client transitions",
            "Accessible keyboard-first filtering and responsive grid architecture",
            "Clean REST API integration layer with optimistic UI feedback",
            "Automated schema validation from database boundary to UI",
        ],
        "technologies": ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
        "accent_color": "indigo",
        "visual_type": "commerce-core",
        "sort_order": 3,
    },
    {
        "slug": "pulsefield-mobile-companion",
        "title": "PulseField — Offline-First Field Operations App",
        "category": "Mobile",
        "is_demonstration": True,
        "summary": (
            "Demonstration mobile workflow concept enabling field inspections, media capture, "
            "and reliable background sync."
        ),
        "description": (
            "Designed for distributed engineering and inspection teams working in low-connectivity "
            "environments. Demonstrates deterministic conflict resolution, structured checklists, "
            "and instant synchronization once connectivity resumes."
        ),
        "architecture_highlights": [
            "Local-first queue architecture for zero data loss offline",
            "Lightweight FastAPI sync endpoints with idempotent batch uploads",
            "Role-tailored mobile views optimized for one-handed operation",
            "End-to-end encrypted payload transport",
        ],
        "technologies": ["React", "TypeScript", "FastAPI", "Python", "PostgreSQL", "MongoDB"],
        "accent_color": "cyan",
        "visual_type": "field-sync",
        "sort_order": 4,
    },
    {
        "slug": "synapse-process-orchestrator",
        "title": "Synapse — Intelligent Workflow Orchestrator",
        "category": "Automation",
        "is_demonstration": True,
        "summary": (
            "Demonstration automation hub connecting webhook events, validation rules, AI "
            "classification, and ERP updates."
        ),
        "description": (
            "An internal engineering prototype illustrating how repetitive intake, triage, and "
            "reporting processes can be automated with deterministic validation plus lightweight "
            "ML classification and clear human-in-the-loop checkpoints."
        ),
        "architecture_highlights": [
            "Event-driven Python workers with retry policies and dead-letter queues",
            "Automated schema validation before downstream system writes",
            "Scikit-learn classification for routing incoming service requests",
            "Real-time run inspector and exception alert dashboard",
        ],
        "technologies": ["Python", "FastAPI", "Scikit-learn", "PostgreSQL", "Docker", "Next.js"],
        "accent_color": "blue",
        "visual_type": "workflow-mesh",
        "sort_order": 5,
    },
    {
        "slug": "lumina-predictive-qa-lab",
        "title": "Lumina — Predictive Anomaly & Quality Lab",
        "category": "AI & ML",
        "is_demonstration": True,
        "summary": (
            "Demonstration ML telemetry sandbox for time-series anomaly scoring and proactive "
            "operational alerting."
        ),
        "description": (
            "Built as a technical showcase for predictive maintenance and system telemetry analysis. "
            "Combines classical statistical baselines with deep learning sequence models to surface "
            "early drift before service degradation occurs."
        ),
        "architecture_highlights": [
            "Feature engineering pipeline for streaming sensor and log metrics",
            "Model benchmarking comparing Scikit-learn and PyTorch architectures",
            "Explainable feature-contribution summaries for engineering operators",
            "Containerized inference service ready for on-prem or cloud deployment",
        ],
        "technologies": ["Python", "PyTorch", "TensorFlow", "Scikit-learn", "FastAPI", "Docker"],
        "accent_color": "indigo",
        "visual_type": "vision-qc",
        "sort_order": 6,
    },
]

DEFAULT_TEAM = [
    {
        "slot_label": "Founder 01",
        "name": "Founder Name [Editable]",
        "role": "Co-Founder & Principal Systems / AI Architect [Editable]",
        "pillar": "Mind I — Intelligence & Systems",
        "photo_url": "",
        "bio": (
            "Editable founder biography placeholder. Describe technical background, focus across "
            "artificial intelligence, backend architecture, and engineering leadership."
        ),
        "is_founder": True,
        "sort_order": 1,
    },
    {
        "slot_label": "Founder 02",
        "name": "Founder Name [Editable]",
        "role": "Co-Founder & Head of Product Engineering [Editable]",
        "pillar": "Mind II — Product & Experience",
        "photo_url": "",
        "bio": (
            "Editable founder biography placeholder. Describe expertise across full-stack web and "
            "mobile platforms, design systems, and user-centered software delivery."
        ),
        "is_founder": True,
        "sort_order": 2,
    },
    {
        "slot_label": "Founder 03",
        "name": "Founder Name [Editable]",
        "role": "Co-Founder & Cloud / Automation Lead [Editable]",
        "pillar": "Mind III — Scale & Automation",
        "photo_url": "",
        "bio": (
            "Editable founder biography placeholder. Describe leadership across SaaS infrastructure, "
            "business process automation, IT strategy, and client delivery."
        ),
        "is_founder": True,
        "sort_order": 3,
    },
]

DEFAULT_BLOG_POSTS = [
    {
        "slug": "three-minds-engineering-philosophy",
        "title": "Three Minds, One Architecture: Why Cross-Disciplinary Founding Alignment Matters",
        "excerpt": (
            "How combining applied AI, human-centered product engineering, and resilient cloud "
            "infrastructure eliminates costly handoff gaps in modern software delivery."
        ),
        "content": (
            "Modern enterprise software rarely fails because of a single isolated bug. More often, "
            "systems underperform when data engineering, user experience, and cloud operations are "
            "designed in separate silos.\n\n"
            "At TRIORRA TECHNOLOGIES, our three-founder model was created specifically to close those "
            "gaps from day one. Every architecture review evaluates model reliability, interface clarity, "
            "and operational scalability together.\n\n"
            "By treating AI pipelines, REST APIs, database schemas, and frontend workflows as one "
            "cohesive organism, teams ship cleaner products faster and retain full long-term ownership."
        ),
        "category": "Architecture",
        "author_label": "TRIORRA Founding Engineering Team",
        "status": "published",
    },
    {
        "slug": "private-enterprise-ai-with-fastapi-and-postgresql",
        "title": "Designing Private Enterprise AI Workflows with FastAPI and PostgreSQL",
        "excerpt": (
            "A practical blueprint for deploying citation-grounded retrieval and local LLM inference "
            "while keeping sensitive business data inside your controlled boundary."
        ),
        "content": (
            "Organizations adopting artificial intelligence face a clear tension: teams want rapid "
            "natural-language access to internal knowledge, yet proprietary specifications and customer "
            "records cannot be exposed indiscriminately.\n\n"
            "Combining FastAPI's async Python ecosystem with PostgreSQL structured permissions and "
            "local or VPC-hosted inference engines enables deterministic access control alongside "
            "semantic retrieval.\n\n"
            "Every response can be traced back to verified source chunks, latency metrics, and "
            "role-based audit logs—turning experimental AI prototypes into dependable business software."
        ),
        "category": "AI & ML",
        "author_label": "TRIORRA AI Practice",
        "status": "published",
    },
]


def seed_initial_data(db: Session) -> None:
    settings = get_settings()

    if db.query(AdminUser).count() == 0:
        db.add(
            AdminUser(
                email=settings.admin_email.lower(),
                password_hash=hash_password(settings.admin_password),
                full_name=settings.admin_full_name,
                role="super_admin",
                is_active=True,
            )
        )

    if db.query(CompanySetting).count() == 0:
        for key, value in DEFAULT_COMPANY_SETTINGS.items():
            db.add(CompanySetting(key=key, value=value))

    if db.query(ServiceItem).count() == 0:
        for svc in DEFAULT_SERVICES:
            db.add(ServiceItem(**svc))

    if db.query(ProjectItem).count() == 0:
        for proj in DEFAULT_PROJECTS:
            db.add(ProjectItem(**proj))

    if db.query(TeamMember).count() == 0:
        for member in DEFAULT_TEAM:
            db.add(TeamMember(**member))

    if db.query(BlogPost).count() == 0:
        now = datetime.now(timezone.utc)
        for post in DEFAULT_BLOG_POSTS:
            db.add(BlogPost(**post, published_at=now))

    db.commit()
