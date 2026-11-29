import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, Github, Layers } from "lucide-react";
import { DEMO_PROJECTS } from "@/lib/data/projects";
import { ProjectVisual } from "@/components/projects/ProjectVisual";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { getLiveProjectBySlug } from "@/lib/api/backend";

export const dynamic = "force-dynamic";

interface ProjectDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return DEMO_PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getLiveProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: ProjectDetailProps) {
  const { slug } = await params;
  const project = await getLiveProjectBySlug(slug);
  if (!project) notFound();

  return (
    <>
      <section className="bg-midnight py-16 text-white sm:py-20">
        <div className="container-page">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition-colors hover:text-cyan-400"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Portfolio
          </Link>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-400">
                  {project.isDemonstration ? "Demonstration Concept" : "Published Architecture"}
                </span>
                <span className="text-sm font-medium text-slate-300">
                  {project.category}
                </span>
              </div>

              <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                {project.title}
              </h1>

              <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
                {project.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href={`/contact?service=${encodeURIComponent(project.category)}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-electric px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
                >
                  Request a Similar Architecture
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                {project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-cyan-400"
                  >
                    Live Demo
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-cyan-400"
                  >
                    Source Repository
                    <Github className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-white/15 shadow-2xl">
                <ProjectVisual project={project} />
                <div className="bg-navy p-4 text-xs text-slate-300">
                  <span className="font-semibold text-cyan-400">Classification:</span>{" "}
                  {project.isDemonstration
                    ? "Internal Engineering Reference Prototype (Not Client Work)"
                    : "TRIORRA TECHNOLOGIES Portfolio Architecture"}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-midnight sm:py-20">
        <div className="container-page grid gap-8 lg:grid-cols-12">
          <div className="surface-card p-7 lg:col-span-7">
            <div className="flex items-center gap-2.5">
              <Layers className="h-5 w-5 text-electric dark:text-cyan-400" aria-hidden="true" />
              <h2 className="font-display text-xl font-bold text-midnight dark:text-white">
                Architectural Highlights
              </h2>
            </div>
            <ul className="mt-5 space-y-3.5">
              {project.architectureHighlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-electric dark:text-cyan-400"
                    aria-hidden="true"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="surface-card p-7 lg:col-span-5">
            <h2 className="font-display text-xl font-bold text-midnight dark:text-white">
              Technologies Used
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Core stack powering this blueprint:
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-midnight/10 bg-softgray px-3.5 py-1.5 text-sm font-medium text-midnight dark:border-white/10 dark:bg-navy dark:text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
