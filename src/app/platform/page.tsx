import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Cpu,
  FileCode2,
  FolderKanban,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/ui/MotionPrimitives";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "Platform & Future Ecosystem",
  description:
    "Explore the scalable architecture roadmap of TRIORRA TECHNOLOGIES—covering our CMS, AI products, SaaS applications, client portal readiness, careers, and developer resources.",
};

const ECOSYSTEM_MODULES = [
  {
    title: "Company Blog & Insights",
    status: "Active CMS Module",
    description:
      "Full FastAPI + PostgreSQL editorial publishing workflow with drafts, categories, cover media, and SEO-friendly article pages.",
    icon: BookOpen,
    href: "/blog",
    cta: "Read Insights",
  },
  {
    title: "Admin Content & Operations Portal",
    status: "Active Module",
    description:
      "JWT-protected dashboard to manage projects, services, team profiles, blog posts, contact inquiries, company info, and asset uploads.",
    icon: ShieldCheck,
    href: "/admin",
    cta: "Open Admin Portal",
  },
  {
    title: "AI-Powered Products & SaaS Suite",
    status: "Architecture Ready",
    description:
      "Modular multi-tenant FastAPI & Next.js core structured to host proprietary TRIORRA AI utilities and commercial SaaS offerings.",
    icon: Cpu,
    href: "/projects",
    cta: "View Reference Blueprints",
  },
  {
    title: "Client Project Portal & Customer Dashboard",
    status: "Roadmap Ready",
    description:
      "Role-based PostgreSQL schema and JWT auth layer designed to extend cleanly into client milestone tracking and deliverable portals.",
    icon: FolderKanban,
    href: "/contact",
    cta: "Inquire About Portal Builds",
  },
  {
    title: "Careers & Talent Pipeline",
    status: "Expandable Module",
    description:
      "Clean relational data architecture ready for open engineering roles, technical assessments, and candidate application intake.",
    icon: Briefcase,
    href: "/about",
    cta: "Meet the Founding Philosophy",
  },
  {
    title: "Developer Documentation & OpenAPI",
    status: "Active API Spec",
    description:
      "FastAPI automatically generates OpenAPI / Swagger specifications at /docs so internal teams and integrations share strict contracts.",
    icon: FileCode2,
    href: "/technologies",
    cta: "Explore Tech Stack",
  },
];

export default function PlatformPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-midnight py-20 text-white sm:py-24">
        <div
          className="absolute inset-0 bg-grid-dark bg-[size:36px_36px] opacity-60"
          aria-hidden="true"
        />
        <div
          className="absolute -top-28 left-1/3 h-72 w-72 rounded-full bg-cyan-400/15 blur-[110px]"
          aria-hidden="true"
        />
        <div className="container-page relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-navy/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-cyan-400">
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            Scalable Architecture
          </div>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Built to Scale Beyond a Corporate Showcase
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            TRIORRA TECHNOLOGIES engineered this platform with a decoupled Next.js frontend,
            FastAPI REST backend, and PostgreSQL schema ready for continuous expansion.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-midnight sm:py-20">
        <div className="container-page">
          <StaggerGrid className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ECOSYSTEM_MODULES.map((mod) => {
              const Icon = mod.icon;
              return (
                <StaggerItem key={mod.title}>
                  <article className="surface-card flex h-full flex-col p-7">
                    <div className="flex items-center justify-between gap-2">
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-electric/10 text-electric dark:bg-cyan-400/10 dark:text-cyan-400">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="rounded-full border border-electric/20 bg-electric/[0.06] px-2.5 py-1 text-[11px] font-semibold text-electric dark:border-cyan-400/25 dark:bg-cyan-400/10 dark:text-cyan-400">
                        {mod.status}
                      </span>
                    </div>
                    <h2 className="mt-5 font-display text-xl font-bold text-midnight dark:text-white">
                      {mod.title}
                    </h2>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {mod.description}
                    </p>
                    <Link
                      href={mod.href}
                      className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-electric transition-colors hover:text-blue-700 dark:text-cyan-400 dark:hover:text-cyan-300"
                    >
                      {mod.cta}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGrid>

          <Reveal className="mt-12">
            <div className="surface-card flex flex-col items-start justify-between gap-6 p-7 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-display text-lg font-bold text-midnight dark:text-white">
                  REST API &amp; PostgreSQL Foundation
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  Interactive OpenAPI documentation is automatically served by the FastAPI
                  backend at <code className="font-mono text-xs">/docs</code> when running.
                </p>
              </div>
              <Link
                href="/admin"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-electric px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
              >
                Launch Admin Dashboard
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
