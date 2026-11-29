import Link from "next/link";
import { ArrowRight, ExternalLink, Github } from "lucide-react";
import type { DemoProject } from "@/lib/data/projects";
import { ProjectVisual } from "./ProjectVisual";

export function ProjectCard({ project }: { project: DemoProject }) {
  return (
    <article className="surface-card group flex h-full flex-col overflow-hidden hover:-translate-y-1 hover:border-electric/35 dark:hover:border-cyan-400/35">
      <Link href={`/projects/${project.slug}`} className="block focus-visible:outline-none">
        <ProjectVisual project={project} />
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
          <span className="text-electric dark:text-cyan-400">{project.category}</span>
          <span>Demonstration Build</span>
        </div>

        <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-midnight transition-colors group-hover:text-electric dark:text-white dark:group-hover:text-cyan-400">
          <Link href={`/projects/${project.slug}`}>{project.title}</Link>
        </h3>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {project.summary}
        </p>

        {/* Technologies */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-midnight/[0.08] bg-softgray px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-midnight/70 dark:text-slate-300"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="rounded-md px-2 py-1 text-xs font-medium text-slate-500 dark:text-slate-400">
              +{project.technologies.length - 4}
            </span>
          )}
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-midnight/[0.07] pt-4 dark:border-white/[0.08]">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-electric transition-colors hover:text-blue-700 dark:text-cyan-400 dark:hover:text-cyan-300"
          >
            Inspect Architecture
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>

          <div className="flex items-center gap-2">
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Live demo for ${project.title}`}
                className="rounded-md p-1.5 text-slate-500 transition-colors hover:text-electric dark:text-slate-400 dark:hover:text-cyan-400"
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
                className="rounded-md p-1.5 text-slate-500 transition-colors hover:text-electric dark:text-slate-400 dark:hover:text-cyan-400"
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
