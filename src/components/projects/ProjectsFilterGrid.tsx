"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PROJECT_CATEGORIES, type DemoProject } from "@/lib/data/projects";
import { ProjectCard } from "./ProjectCard";

export function ProjectsFilterGrid({
  projects,
}: {
  projects: DemoProject[];
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = useMemo(() => {
    const dynamicCats = Array.from(
      new Set(projects.map((p) => p.category).filter(Boolean))
    );
    const merged = Array.from(
      new Set([...PROJECT_CATEGORIES, ...dynamicCats])
    );
    return merged;
  }, [projects]);

  const filtered =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <div>
      {/* Filter Pills */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap items-center gap-2"
      >
        {categories.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-xl px-4 py-2 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric ${
                active
                  ? "bg-electric text-white shadow-sm"
                  : "border border-midnight/10 bg-softgray text-slate-700 hover:border-electric/40 hover:text-electric dark:border-white/10 dark:bg-navy dark:text-slate-300 dark:hover:border-cyan-400/40 dark:hover:text-cyan-400"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="surface-card mt-10 p-10 text-center text-sm text-slate-600 dark:text-slate-300">
          No projects currently published under &ldquo;{selectedCategory}&rdquo;.
        </div>
      ) : (
        <motion.div
          layout
          className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
