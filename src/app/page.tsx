import { Suspense } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  Code2,
  Mail,
  MapPin,
  Phone,
  ServerCog,
  Sparkles,
} from "lucide-react";
import { HeroGeometricVisual } from "@/components/home/HeroGeometricVisual";
import { ContactForm } from "@/components/contact/ContactForm";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/ui/MotionPrimitives";
import { getLiveCompanyInfo } from "@/lib/api/backend";

export const dynamic = "force-dynamic";

const CORE_CAPABILITIES = [
  {
    id: "ai-ml",
    title: "Artificial Intelligence & ML",
    description:
      "Custom LLMs, predictive analytics, computer vision, and autonomous workflows engineered with strict privacy and measurable accuracy.",
    icon: BrainCircuit,
    href: "/services#ai-ml",
  },
  {
    id: "custom-software",
    title: "Software Engineering",
    description:
      "Full-stack web and mobile applications, multi-tenant SaaS platforms, and resilient microservices architectures built for scale.",
    icon: Code2,
    href: "/services#custom-software",
  },
  {
    id: "cloud-it",
    title: "Enterprise IT Solutions",
    description:
      "Cloud migration, DevOps automation, cybersecurity hardening, and incremental legacy modernization without operational disruption.",
    icon: ServerCog,
    href: "/services#cloud-it",
  },
  {
    id: "technology-consulting",
    title: "Digital Innovation",
    description:
      "Rapid prototyping, product strategy, and executive UI/UX engineering that transform ambitious concepts into market-ready systems.",
    icon: Sparkles,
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

const PROCESS_TIMELINE = [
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

const FEATURED_SOLUTIONS = [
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
      {/* 1. HERO SECTION (Dark Midnight Navy Theme #101B35) */}
      <section className="relative overflow-hidden bg-midnight py-20 text-white sm:py-24 lg:py-28">
        <div
          className="absolute inset-0 bg-grid-dark bg-[size:40px_40px] opacity-70"
          aria-hidden="true"
        />
        <div
          className="absolute -top-40 left-1/4 h-[460px] w-[460px] rounded-full bg-electric/25 blur-[130px]"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-32 right-1/6 h-[360px] w-[360px] rounded-full bg-cyan-400/15 blur-[110px]"
          aria-hidden="true"
        />

        <div className="container-page relative z-10 grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal delay={0.02}>
              <div className="inline-flex items-center gap-2 rounded-full border border-silver/25 bg-white/[0.04] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-cyan-400 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" aria-hidden="true" />
                {company.tagline}
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
                Engineering Intelligent Systems for the{" "}
                <span className="text-gradient-brand">Next Era of Enterprise.</span>
              </h1>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-silver sm:text-lg">
                {company.heroDescription}
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-electric px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition-all hover:bg-blue-500 hover:shadow-[0_0_28px_-4px_rgba(0,212,255,0.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  Book a Consultation
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/#services"
                  className="inline-flex items-center gap-2 rounded-xl border border-silver/40 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-cyan-400 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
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
      </section>

      {/* 2. CORE CAPABILITIES (Crisp White Section — 4-Card Grid) */}
      <section id="services" className="scroll-mt-20 bg-white py-20 dark:bg-abyss sm:py-24">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-electric dark:text-cyan-400">
                Core Capabilities
              </p>
              <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold tracking-tight text-midnight dark:text-white sm:text-4xl">
                Enterprise Architecture Across AI, Software &amp; Cloud
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-electric transition-colors hover:text-blue-700 dark:text-cyan-400 dark:hover:text-cyan-300"
            >
              View All 8 Service Practices
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <StaggerGrid className="mt-12 grid gap-6 md:grid-cols-2">
            {CORE_CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <StaggerItem key={cap.id}>
                  <article className="group flex h-full flex-col justify-between rounded-2xl border border-silver/60 bg-white p-8 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-electric/50 hover:shadow-xl dark:border-silver/15 dark:bg-midnight/80 dark:shadow-none dark:hover:border-cyan-400/45">
                    <div>
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-silver/50 bg-softgray text-electric transition-colors group-hover:border-electric group-hover:bg-electric group-hover:text-white dark:border-silver/20 dark:bg-white/5 dark:text-cyan-400 dark:group-hover:bg-cyan-400 dark:group-hover:text-midnight">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <h3 className="mt-6 font-display text-2xl font-bold text-midnight dark:text-white">
                        {cap.title}
                      </h3>
                      <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-silver/85">
                        {cap.description}
                      </p>
                    </div>
                    <div className="mt-6 pt-2">
                      <Link
                        href={cap.href}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-electric transition-colors hover:text-blue-700 dark:text-cyan-400"
                      >
                        Explore Practice
                        <ArrowRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* 3. THE POWER OF THREE — ABOUT SECTION (Midnight Navy #101B35) */}
      <section
        id="about"
        className="relative scroll-mt-20 overflow-hidden bg-midnight py-20 text-white sm:py-24"
      >
        <div
          className="absolute inset-0 bg-grid-dark bg-[size:36px_36px] opacity-50"
          aria-hidden="true"
        />
        <div className="container-page relative z-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                The Power of Three
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Three Founders. Three Strengths. One Unified Vision.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-silver">
                Founded by three technologists uniting applied AI, precision software
                engineering, and scalable cloud delivery—TRIORRA eliminates silos so
                complex enterprise systems ship with clarity.
              </p>
            </div>
            <Link
              href="/about"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-silver/30 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-cyan-400 hover:text-cyan-400"
            >
              Read Our Story
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <StaggerGrid className="mt-12 grid gap-6 lg:grid-cols-3">
            {THREE_PILLARS.map((pillar) => (
              <StaggerItem key={pillar.title}>
                <div className="surface-glass flex h-full flex-col rounded-2xl border border-silver/20 p-7 transition-colors hover:border-cyan-400/50">
                  <div className="flex items-baseline justify-between">
                    <span className="font-display text-2xl font-bold text-cyan-400">
                      {pillar.number}
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-widest text-silver/80">
                      {pillar.subtitle}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-silver/90">
                    {pillar.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>

          {/* Sleek Metrics Bar Underneath */}
          <Reveal delay={0.15}>
            <div className="mt-10 grid divide-y divide-silver/15 rounded-2xl border border-silver/20 bg-white/[0.03] backdrop-blur-md sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <div className="p-6 text-center sm:text-left">
                <p className="font-display text-xl font-bold text-white">
                  99.9% System Reliability
                </p>
                <p className="mt-1 text-xs text-silver/80">
                  High-availability containerized deployment architectures
                </p>
              </div>
              <div className="p-6 text-center sm:text-left">
                <p className="font-display text-xl font-bold text-cyan-400">
                  Enterprise-Grade Security
                </p>
                <p className="mt-1 text-xs text-silver/80">
                  Zero-trust boundaries, RBAC, and private VPC inference
                </p>
              </div>
              <div className="p-6 text-center sm:text-left">
                <p className="font-display text-xl font-bold text-white">
                  End-to-End Delivery
                </p>
                <p className="mt-1 text-xs text-silver/80">
                  From architecture blueprints to production MLOps &amp; scale
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. OUR PROCESS (Light Section — 3-Step Horizontal Timeline) */}
      <section id="process" className="scroll-mt-20 bg-white py-20 dark:bg-abyss sm:py-24">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-electric dark:text-cyan-400">
              Our Process
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-midnight dark:text-white sm:text-4xl">
              Disciplined Execution from Blueprint to Scale
            </h2>
            <p className="mt-4 text-base text-slate-600 dark:text-silver/85">
              Three transparent engineering stages engineered to reduce risk and accelerate
              production readiness.
            </p>
          </div>

          <div className="relative mt-14">
            {/* Horizontal connecting line on desktop */}
            <div
              className="absolute left-[16%] right-[16%] top-7 hidden h-px bg-gradient-to-r from-electric/30 via-cyan-400/60 to-electric/30 lg:block"
              aria-hidden="true"
            />
            <StaggerGrid className="grid gap-8 lg:grid-cols-3">
              {PROCESS_TIMELINE.map((item) => (
                <StaggerItem key={item.step}>
                  <div className="relative flex h-full flex-col rounded-2xl border border-silver/50 bg-softgray p-7 dark:border-silver/15 dark:bg-midnight/75">
                    <div className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-electric font-display text-sm font-bold text-white shadow-sm">
                      {item.step}
                    </div>
                    <h3 className="mt-6 font-display text-xl font-bold text-midnight dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-silver/85">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* 5. FEATURED SOLUTIONS / CASE STUDIES (Soft-Gray Contrast Section) */}
      <section
        id="solutions"
        className="scroll-mt-20 border-y border-silver/40 bg-softgray py-20 dark:border-white/[0.08] dark:bg-midnight/60 sm:py-24"
      >
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-electric dark:text-cyan-400">
                Featured Solutions
              </p>
              <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold tracking-tight text-midnight dark:text-white sm:text-4xl">
                Reference Architectures &amp; Demonstration Outcomes
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-electric transition-colors hover:text-blue-700 dark:text-cyan-400"
            >
              Inspect Full Portfolio
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <StaggerGrid className="mt-12 grid gap-7 lg:grid-cols-3">
            {FEATURED_SOLUTIONS.map((sol) => (
              <StaggerItem key={sol.slug}>
                <article className="flex h-full flex-col justify-between rounded-2xl border border-silver/60 bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-electric/50 dark:border-silver/15 dark:bg-midnight dark:shadow-none dark:hover:border-cyan-400/50">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-electric/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-electric dark:bg-cyan-400/10 dark:text-cyan-400">
                        {sol.industry}
                      </span>
                      <span className="text-[11px] font-medium text-slate-500 dark:text-silver/70">
                        {sol.note}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-xl font-bold text-midnight dark:text-white">
                      {sol.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-silver/85">
                      {sol.challenge}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-silver/40 pt-5 dark:border-white/10">
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-500 dark:text-silver/70">
                      Target Architecture Outcome
                    </p>
                    <p className="mt-1 font-display text-lg font-bold text-electric dark:text-cyan-400">
                      {sol.outcome}
                    </p>
                    <Link
                      href={`/projects/${sol.slug}`}
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-midnight transition-colors hover:text-electric dark:text-white dark:hover:text-cyan-400"
                    >
                      Inspect Blueprint
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 6. INTERACTIVE CONSULTATION / CONTACT SECTION */}
      <section id="contact" className="scroll-mt-20 bg-white py-20 dark:bg-abyss sm:py-24">
        <div className="container-page grid items-start gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-electric dark:text-cyan-400">
              Start a Conversation
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-midnight dark:text-white sm:text-4xl">
              Ready to build what&apos;s next?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-silver/85">
              Share your architectural goals, AI initiative, or software roadmap. Our
              founding engineers review every inquiry directly.
            </p>

            <div className="mt-8 space-y-5 rounded-2xl border border-silver/50 bg-softgray p-6 dark:border-silver/15 dark:bg-midnight/80">
              <div className="flex items-start gap-3.5">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-electric dark:text-cyan-400" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-silver/70">
                    Official Email (Placeholder)
                  </p>
                  <p className="mt-0.5 break-all font-mono text-sm text-midnight dark:text-white">
                    {company.contactEmail}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-electric dark:text-cyan-400" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-silver/70">
                    Phone Number (Placeholder)
                  </p>
                  <p className="mt-0.5 font-mono text-sm text-midnight dark:text-white">
                    {company.contactPhone}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-electric dark:text-cyan-400" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-silver/70">
                    Location
                  </p>
                  <p className="mt-0.5 text-sm text-midnight dark:text-white">
                    {company.officeAddress}
                  </p>
                </div>
              </div>

              <div className="border-t border-silver/40 pt-4 dark:border-white/10">
                <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-silver/80">
                  <CheckCircle2 className="h-4 w-4 text-electric dark:text-cyan-400" aria-hidden="true" />
                  <span>Direct access to FastAPI &amp; PostgreSQL inquiry persistence</span>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="surface-card p-8 text-sm text-slate-500">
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
