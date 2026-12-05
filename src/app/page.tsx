import { Suspense } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { HeroGeometricVisual } from "@/components/home/HeroGeometricVisual";
import {
  CapabilitiesShowcase,
  type CapabilityItem,
} from "@/components/home/CapabilitiesShowcase";
import {
  ProcessBlueprint,
  type ProcessStage,
} from "@/components/home/ProcessBlueprint";
import {
  FeaturedSolutionsShowcase,
  type FeaturedSolutionItem,
} from "@/components/home/FeaturedSolutionsShowcase";
import { ContactForm } from "@/components/contact/ContactForm";
import {
  MaskedReveal,
  Reveal,
  StaggerGrid,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";
import { getLiveCompanyInfo } from "@/lib/api/backend";

export const dynamic = "force-dynamic";

const CORE_CAPABILITIES: CapabilityItem[] = [
  {
    id: "ai-ml",
    title: "Artificial Intelligence & ML",
    description:
      "Custom LLMs, predictive analytics, computer vision, and autonomous workflows engineered with strict privacy and measurable accuracy.",
    href: "/services#ai-ml",
  },
  {
    id: "custom-software",
    title: "Software Engineering",
    description:
      "Full-stack web and mobile applications, multi-tenant SaaS platforms, and resilient microservices architectures built for scale.",
    href: "/services#custom-software",
  },
  {
    id: "cloud-it",
    title: "Enterprise IT Solutions",
    description:
      "Cloud migration, DevOps automation, cybersecurity hardening, and incremental legacy modernization without operational disruption.",
    href: "/services#cloud-it",
  },
  {
    id: "technology-consulting",
    title: "Digital Innovation",
    description:
      "Rapid prototyping, product strategy, and executive UI/UX engineering that transform ambitious concepts into market-ready systems.",
    href: "/services#technology-consulting",
  },
];

const THREE_PILLARS = [
  {
    number: "01.",
    title: "Intelligence",
    subtitle: "AI-First Strategy",
    description:
      "Applied machine learning, retrieval-augmented generation, and data pipelines designed around verifiable accuracy and enterprise data sovereignty.",
  },
  {
    number: "02.",
    title: "Precision",
    subtitle: "Scalable Engineering",
    description:
      "Type-safe full-stack codebases, clean PostgreSQL data models, and modular REST APIs built to withstand growing concurrency and compliance demands.",
  },
  {
    number: "03.",
    title: "Velocity",
    subtitle: "Future-Proof Execution",
    description:
      "Three founding perspectives aligned in parallel—eliminating handoff friction so architectural blueprints become production software rapidly.",
  },
];

const PROCESS_TIMELINE: ProcessStage[] = [
  {
    step: "01.",
    title: "Discover & Architect",
    description:
      "Deep technical audits, AI feasibility modeling, security boundary mapping, and complete system blueprints before production engineering begins.",
  },
  {
    step: "02.",
    title: "Build & Integrate",
    description:
      "Agile engineering sprints, clean maintainable codebases, automated validation, and seamless model and API deployment across your stack.",
  },
  {
    step: "03.",
    title: "Scale & Optimize",
    description:
      "Continuous telemetry monitoring, MLOps lifecycle tuning, containerized orchestration, and long-term infrastructure evolution.",
  },
];

const FEATURED_SOLUTIONS: FeaturedSolutionItem[] = [
  {
    slug: "lumina-predictive-qa-lab",
    industry: "Supply Chain & Operations",
    title: "Predictive Supply Chain Engine",
    challenge:
      "Fragmented inventory telemetry and reactive demand forecasting created costly fulfillment delays across multi-warehouse networks.",
    outcome: "42% Faster Forecast Cycle",
    note: "Reference Architecture Blueprint",
  },
  {
    slug: "trionode-ai-knowledge-engine",
    industry: "Enterprise Knowledge & AI",
    title: "Enterprise AI Knowledge Assistant",
    challenge:
      "Engineering and compliance teams spent hours searching unstructured manuals while strict privacy rules barred external public LLM APIs.",
    outcome: "100% Private VPC Retrieval",
    note: "Reference Architecture Blueprint",
  },
  {
    slug: "vectra-saas-control-plane",
    industry: "Cloud-Native FinTech & SaaS",
    title: "Cloud-Native FinTech Core",
    challenge:
      "Legacy monolithic ledger services struggled with tenant isolation, audit traceability, and high-throughput API concurrency.",
    outcome: "99.9% Uptime Architecture",
    note: "Reference Architecture Blueprint",
  },
];

export default async function HomePage() {
  const company = await getLiveCompanyInfo();

  return (
    <>
      {/* 1. HERO SECTION — Calm Obsidian Charcoal Editorial Opening */}
      <section className="relative overflow-hidden bg-abyss py-20 text-ivory sm:py-28 lg:py-32">
        <div className="container-page relative z-10">
          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <Reveal delay={0.02}>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
                  {company.tagline}
                </p>
              </Reveal>

              <MaskedReveal delay={0.08}>
                <h1 className="editorial-display mt-6 font-display text-[clamp(2.4rem,5.1vw,4.35rem)] font-bold leading-[1.04] text-ivory">
                  Engineering Intelligent Systems for the{" "}
                  <span className="text-cyan-400">Next Era of Enterprise.</span>
                </h1>
              </MaskedReveal>

              <Reveal delay={0.16}>
                <p className="mt-7 max-w-2xl text-base leading-relaxed text-silver/90 sm:text-lg">
                  {company.heroDescription}
                </p>
              </Reveal>

              <Reveal delay={0.22}>
                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <Link
                    href="/#contact"
                    className="group inline-flex items-center gap-2 rounded-full bg-ivory px-7 py-3.5 text-sm font-semibold text-abyss transition-colors hover:bg-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    <span>Book a Consultation</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>

                  <Link
                    href="/#services"
                    className="inline-flex items-center gap-2 rounded-full border border-ivory/25 px-7 py-3.5 text-sm font-semibold text-ivory transition-colors hover:border-ivory hover:bg-ivory/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    Explore Capabilities
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <HeroGeometricVisual />
            </div>
          </div>
        </div>
      </section>

      {/* 2. CORE CAPABILITIES — Warm Ivory Interactive Editorial Index */}
      <section
        id="services"
        className="scroll-mt-20 bg-ivory py-20 dark:bg-abyss sm:py-28"
      >
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 border-b border-abyss/[0.1] pb-8 dark:border-ivory/[0.1] md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-electric dark:text-cyan-400">
                Core Capabilities
              </p>
              <MaskedReveal delay={0.05}>
                <h2 className="editorial-display mt-3 max-w-3xl font-display text-3xl font-bold text-abyss dark:text-ivory sm:text-5xl">
                  Enterprise Architecture Across AI, Software &amp; Cloud
                </h2>
              </MaskedReveal>
            </div>

            <Link
              href="/services"
              className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-abyss transition-colors hover:text-electric dark:text-ivory dark:hover:text-cyan-400"
            >
              <span>View All 8 Service Practices</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <CapabilitiesShowcase capabilities={CORE_CAPABILITIES} />
        </div>
      </section>

      {/* 3. THE POWER OF THREE — Architectural Triptych */}
      <section
        id="about"
        className="scroll-mt-20 bg-midnight py-20 text-ivory sm:py-28"
      >
        <div className="container-page">
          <div className="flex flex-col justify-between gap-8 border-b border-ivory/10 pb-10 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-400">
                The Power of Three
              </p>
              <MaskedReveal delay={0.05}>
                <h2 className="editorial-display mt-3 font-display text-3xl font-bold text-ivory sm:text-5xl">
                  Three Founders. Three Strengths. One Unified Vision.
                </h2>
              </MaskedReveal>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-silver/85">
                Founded by three technologists uniting applied AI, precision software
                engineering, and scalable cloud delivery—TRIORRA eliminates silos so
                complex enterprise systems ship with clarity.
              </p>
            </div>

            <Link
              href="/about"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-ivory/25 px-6 py-3 text-sm font-semibold text-ivory transition-colors hover:border-cyan-400 hover:text-cyan-400"
            >
              <span>Read Our Story</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* 3-Column Architectural Grid with Hairline Dividers */}
          <StaggerGrid className="mt-14 grid divide-y divide-ivory/10 border-b border-ivory/10 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {THREE_PILLARS.map((pillar) => (
              <StaggerItem key={pillar.title}>
                <article className="flex h-full flex-col justify-between py-8 lg:px-8 lg:py-10 first:lg:pl-0 last:lg:pr-0">
                  <div>
                    <div className="flex items-baseline justify-between">
                      <span className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-cyan-400">
                        {pillar.subtitle}
                      </span>
                      <span className="font-display text-3xl font-bold tabular-nums text-ivory/20">
                        {pillar.number}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-ivory sm:text-3xl">
                      {pillar.title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-silver/85">
                      {pillar.description}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>

          {/* Metrics Strip */}
          <Reveal delay={0.12}>
            <div className="mt-10 grid divide-y divide-ivory/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <div className="py-6 sm:pr-8">
                <p className="font-display text-xl font-bold text-ivory">
                  99.9% System Reliability
                </p>
                <p className="mt-1.5 text-xs text-silver/75">
                  High-availability containerized deployment architectures
                </p>
              </div>

              <div className="py-6 sm:px-8">
                <p className="font-display text-xl font-bold text-cyan-400">
                  Enterprise-Grade Security
                </p>
                <p className="mt-1.5 text-xs text-silver/75">
                  Zero-trust boundaries, RBAC, and private VPC inference
                </p>
              </div>

              <div className="py-6 sm:pl-8">
                <p className="font-display text-xl font-bold text-ivory">
                  End-to-End Delivery
                </p>
                <p className="mt-1.5 text-xs text-silver/75">
                  From architecture blueprints to production MLOps &amp; scale
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. OUR PROCESS — Interactive Editorial Timeline */}
      <section
        id="process"
        className="scroll-mt-20 bg-ivory py-20 dark:bg-abyss sm:py-28"
      >
        <div className="container-page">
          <div className="max-w-3xl border-b border-abyss/[0.1] pb-8 dark:border-ivory/[0.1]">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-electric dark:text-cyan-400">
              Our Process
            </p>
            <MaskedReveal delay={0.05}>
              <h2 className="editorial-display mt-3 font-display text-3xl font-bold text-abyss dark:text-ivory sm:text-5xl">
                Disciplined Execution from Blueprint to Scale
              </h2>
            </MaskedReveal>
            <p className="mt-4 text-base text-slate-600 dark:text-silver/85">
              Three transparent engineering stages engineered to reduce risk and accelerate
              production readiness.
            </p>
          </div>

          <ProcessBlueprint stages={PROCESS_TIMELINE} />
        </div>
      </section>

      {/* 5. FEATURED SOLUTIONS — Soft Stone Editorial Rows */}
      <section
        id="solutions"
        className="scroll-mt-20 border-y border-abyss/[0.08] bg-stone py-20 dark:border-ivory/[0.08] dark:bg-midnight sm:py-28"
      >
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-electric dark:text-cyan-400">
                Featured Solutions
              </p>
              <MaskedReveal delay={0.05}>
                <h2 className="editorial-display mt-3 max-w-3xl font-display text-3xl font-bold text-abyss dark:text-ivory sm:text-5xl">
                  Reference Architectures &amp; Demonstration Outcomes
                </h2>
              </MaskedReveal>
            </div>

            <Link
              href="/projects"
              className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-abyss transition-colors hover:text-electric dark:text-ivory dark:hover:text-cyan-400"
            >
              <span>Inspect Full Portfolio</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <FeaturedSolutionsShowcase solutions={FEATURED_SOLUTIONS} />
        </div>
      </section>

      {/* 6. CONSULTATION / CONTACT — Studio Intake */}
      <section
        id="contact"
        className="scroll-mt-20 bg-ivory py-20 dark:bg-abyss sm:py-28"
      >
        <div className="container-page grid items-start gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-electric dark:text-cyan-400">
              Start a Conversation
            </p>
            <h2 className="editorial-display mt-3 font-display text-3xl font-bold text-abyss dark:text-ivory sm:text-5xl">
              Ready to build what&apos;s next?
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-600 dark:text-silver/85">
              Share your architectural goals, AI initiative, or software roadmap. Our
              founding engineers review every inquiry directly.
            </p>

            <div className="mt-10 divide-y divide-abyss/[0.08] border border-abyss/[0.1] bg-white dark:divide-ivory/[0.08] dark:border-ivory/[0.1] dark:bg-midnight">
              <div className="flex items-start gap-4 p-5">
                <Mail
                  className="mt-0.5 h-5 w-5 shrink-0 text-electric dark:text-cyan-400"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-silver/70">
                    Official Email (Placeholder)
                  </p>
                  <p className="mt-1 break-all font-mono text-sm text-abyss dark:text-ivory">
                    {company.contactEmail}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5">
                <Phone
                  className="mt-0.5 h-5 w-5 shrink-0 text-electric dark:text-cyan-400"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-silver/70">
                    Phone Number (Placeholder)
                  </p>
                  <p className="mt-1 font-mono text-sm text-abyss dark:text-ivory">
                    {company.contactPhone}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-electric dark:text-cyan-400"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-silver/70">
                    Location
                  </p>
                  <p className="mt-1 text-sm text-abyss dark:text-ivory">
                    {company.officeAddress}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 px-5 py-4 text-xs text-slate-600 dark:text-silver/80">
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-electric dark:text-cyan-400"
                  aria-hidden="true"
                />
                <span>Direct access to FastAPI &amp; PostgreSQL inquiry persistence</span>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="surface-architectural p-8 text-sm text-slate-500">
                  Loading consultation form...
                </div>
              }
            >
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
