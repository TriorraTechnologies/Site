import Link from "next/link";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import type { DemoProject } from "@/lib/data/projects";
import { ProjectVisual } from "./ProjectVisual";

export function ProjectCard({ project }: { project: DemoProject }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden border border-abyss/[0.1] bg-white transition-colors duration-300 hover:border-electric/50 dark:border-ivory/[0.1] dark:bg-midnight dark:hover:border-cyan-400/50">
      <Link href={`/projects/${project.slug}`} className="block focus-visible:outline-none">
        <ProjectVisual project={project} />
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-500 dark:text-silver/65">
          <span className="font-semibold uppercase tracking-[0.12em] text-electric dark:text-cyan-400">
            {project.category}
          </span>
          <span>Demonstration Build</span>
        </div>

        <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-abyss transition-colors group-hover:text-electric dark:text-ivory dark:group-hover:text-cyan-400">
          <Link href={`/projects/${project.slug}`}>{project.title}</Link>
        </h3>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600 dark:text-silver/85">
          {project.summary}
        </p>

        {/* Technologies */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="border border-abyss/[0.08] bg-ivory px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:border-ivory/10 dark:bg-abyss/70 dark:text-silver"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="px-2 py-1 font-mono text-[11px] font-medium text-slate-500 dark:text-silver/60">
              +{project.technologies.length - 4}
            </span>
          )}
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-abyss/[0.08] pt-4 dark:border-ivory/[0.08]">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-electric transition-colors hover:text-blue-700 dark:text-cyan-400 dark:hover:text-cyan-300"
          >
            Inspect Architecture
            <ArrowUpRight
              className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>

          <div className="flex items-center gap-2">
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Live demo for ${project.title}`}
                className="p-1.5 text-slate-500 transition-colors hover:text-electric dark:text-silver/60 dark:hover:text-cyan-400"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`GitHub repository for ${project.title}`}
                className="p-1.5 text-slate-500 transition-colors hover:text-electric dark:text-silver/60 dark:hover:text-cyan-400"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
