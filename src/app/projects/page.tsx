import type { Metadata } from "next";
import { Info } from "lucide-react";
import { ProjectsFilterGrid } from "@/components/projects/ProjectsFilterGrid";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { getLiveProjects } from "@/lib/api/backend";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Projects & Portfolio",
  description:
    "Explore TRIORRA TECHNOLOGIES engineering blueprints and demonstration projects across AI & ML, SaaS & Cloud, Web Engineering, Mobile, and Process Automation.",
};

export default async function ProjectsPage() {
  const projects = await getLiveProjects();

  return (
    <>
      <section className="relative overflow-hidden bg-midnight py-20 text-white sm:py-24">
        <div
          className="absolute inset-0 bg-grid-dark bg-[size:36px_36px] opacity-60"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-28 right-1/4 h-72 w-72 rounded-full bg-cyan-400/15 blur-[110px]"
          aria-hidden="true"
        />
        <div className="container-page relative z-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
            Engineering Portfolio
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Demonstration Systems &amp; Technical Blueprints
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Filter our reference builds across AI, SaaS, web, mobile, and automation
            to examine how TRIORRA structures software from database to interface.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-midnight sm:py-20">
        <div className="container-page">
          <div className="mb-10 flex items-start gap-3.5 rounded-2xl border border-electric/20 bg-electric/[0.05] p-5 dark:border-cyan-400/25 dark:bg-cyan-400/[0.07]">
            <Info
              className="mt-0.5 h-5 w-5 shrink-0 text-electric dark:text-cyan-400"
              aria-hidden="true"
            />
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
              <strong className="font-semibold text-midnight dark:text-white">
                Editable Portfolio &amp; Demonstration Notice:
              </strong>{" "}
              Items marked as Demonstration Concepts are internal architectural prototypes
              created by TRIORRA TECHNOLOGIES—never fabricated client case studies. Portfolio
              entries can be added, updated, or published dynamically from the Admin Dashboard.
            </p>
          </div>

          <ProjectsFilterGrid projects={projects} />
        </div>
      </section>

      <CtaBanner
        title="Ready to Build Your Production System?"
        description="Use these architectural standards as the starting point for your custom AI, SaaS, or web platform."
      />
    </>
  );
}
