"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export interface FeaturedSolutionItem {
  slug: string;
  industry: string;
  title: string;
  challenge: string;
  outcome: string;
  note: string;
}

export function FeaturedSolutionsShowcase({
  solutions,
}: {
  solutions: FeaturedSolutionItem[];
}) {
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  return (
    <div className="mt-14 divide-y divide-abyss/[0.1] border-y border-abyss/[0.1] dark:divide-ivory/[0.1] dark:border-ivory/[0.1]">
      {solutions.map((sol, idx) => {
        const isHovered = hoveredSlug === sol.slug;

        return (
          <article
            key={sol.slug}
            onMouseEnter={() => setHoveredSlug(sol.slug)}
            onMouseLeave={() => setHoveredSlug(null)}
            className="group relative transition-colors duration-300 hover:bg-white dark:hover:bg-abyss/80"
          >
            <span
              aria-hidden="true"
              className={`absolute bottom-0 left-0 top-0 w-[2px] bg-electric transition-transform duration-300 dark:bg-cyan-400 ${
                isHovered ? "scale-y-100" : "scale-y-0"
              }`}
              style={{ transformOrigin: "top" }}
            />

            <Link
              href={`/projects/${sol.slug}`}
              className="grid items-center gap-6 px-4 py-9 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:py-11"
            >
              {/* Index & Industry */}
              <div className="flex items-baseline gap-6 lg:col-span-4">
                <span className="font-mono text-sm font-medium tabular-nums text-slate-400 transition-colors group-hover:text-electric dark:text-silver/40 dark:group-hover:text-cyan-400">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div>
                  <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-electric dark:text-cyan-400">
                    {sol.industry}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-abyss transition-colors group-hover:text-electric dark:text-ivory dark:group-hover:text-cyan-400 sm:text-2xl">
                    {sol.title}
                  </h3>
                </div>
              </div>

              {/* Challenge Description */}
              <div className="lg:col-span-5">
                <p className="text-sm leading-relaxed text-slate-600 dark:text-silver/85">
                  {sol.challenge}
                </p>
                <p className="mt-2.5 text-xs font-medium text-slate-400 dark:text-silver/50">
                  {sol.note}
                </p>
              </div>

              {/* Outcome & Action */}
              <div className="flex items-center justify-between gap-4 border-t border-abyss/[0.08] pt-4 dark:border-ivory/[0.08] lg:col-span-3 lg:border-t-0 lg:pt-0 lg:text-right">
                <div className="lg:ml-auto">
                  <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-slate-500 dark:text-silver/60">
                    Target Architecture Outcome
                  </p>
                  <p className="mt-1 font-display text-lg font-bold text-abyss dark:text-ivory">
                    {sol.outcome}
                  </p>
                </div>

                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-abyss/15 text-abyss transition-colors group-hover:border-electric group-hover:bg-electric group-hover:text-white dark:border-ivory/15 dark:text-ivory dark:group-hover:border-cyan-400 dark:group-hover:bg-cyan-400 dark:group-hover:text-abyss">
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>
          </article>
        );
      })}
    </div>
  );
}
