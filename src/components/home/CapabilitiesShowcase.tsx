"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, BrainCircuit, Code2, ServerCog, Sparkles } from "lucide-react";

export interface CapabilityItem {
  id: string;
  title: string;
  description: string;
  href: string;
}

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  "ai-ml": BrainCircuit,
  "custom-software": Code2,
  "cloud-it": ServerCog,
  "technology-consulting": Sparkles,
};

export function CapabilitiesShowcase({
  capabilities,
}: {
  capabilities: CapabilityItem[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeCap = capabilities[activeIndex] ?? capabilities[0];
  const ActiveIcon = ICON_MAP[activeCap.id] ?? BrainCircuit;

  return (
    <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
      {/* Left: Clean Editorial Index */}
      <div className="divide-y divide-abyss/[0.1] border-y border-abyss/[0.1] dark:divide-ivory/[0.1] dark:border-ivory/[0.1] lg:col-span-6">
        {capabilities.map((cap, idx) => {
          const isSelected = idx === activeIndex;
          const Icon = ICON_MAP[cap.id] ?? BrainCircuit;

          return (
            <div key={cap.id} className="relative">
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                onMouseEnter={() => setActiveIndex(idx)}
                aria-expanded={isSelected}
                className="group flex w-full items-center justify-between gap-4 py-6 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric"
              >
                {isSelected && (
                  <motion.span
                    layoutId="capability-active-bar"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className="absolute bottom-0 left-0 top-0 w-[2px] bg-electric dark:bg-cyan-400"
                  />
                )}

                <div className="flex items-baseline gap-5 pl-5 sm:gap-7">
                  <span
                    className={`font-mono text-xs font-medium tracking-[0.16em] transition-colors ${
                      isSelected
                        ? "text-electric dark:text-cyan-400"
                        : "text-slate-400 dark:text-silver/45"
                    }`}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3
                      className={`font-display text-xl font-bold tracking-tight transition-colors sm:text-2xl ${
                        isSelected
                          ? "text-abyss dark:text-ivory"
                          : "text-slate-500 group-hover:text-abyss dark:text-silver/65 dark:group-hover:text-ivory"
                      }`}
                    >
                      {cap.title}
                    </h3>

                    {/* Mobile / Tablet inline expansion */}
                    <div
                      className={`mt-3 overflow-hidden transition-all lg:hidden ${
                        isSelected ? "block" : "hidden"
                      }`}
                    >
                      <p className="text-sm leading-relaxed text-slate-600 dark:text-silver/85">
                        {cap.description}
                      </p>
                      <Link
                        href={cap.href}
                        className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-electric dark:text-cyan-400"
                      >
                        Explore Practice
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>

                <Icon
                  className={`hidden h-5 w-5 shrink-0 transition-colors lg:block ${
                    isSelected
                      ? "text-electric dark:text-cyan-400"
                      : "text-slate-400 group-hover:text-abyss dark:text-silver/45 dark:group-hover:text-ivory"
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>
          );
        })}
      </div>

      {/* Right: Desktop Editorial Detail Panel */}
      <div className="hidden lg:sticky lg:top-28 lg:col-span-6 lg:block">
        <AnimatePresence mode="wait">
          <motion.article
            key={activeCap.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="border border-abyss/[0.1] bg-white p-10 dark:border-ivory/[0.1] dark:bg-midnight"
          >
            <div className="flex items-center justify-between border-b border-abyss/[0.08] pb-6 dark:border-ivory/[0.08]">
              <span className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-electric dark:text-cyan-400">
                Practice {String(activeIndex + 1).padStart(2, "0")}
              </span>
              <ActiveIcon
                className="h-5 w-5 text-abyss/70 dark:text-ivory/75"
                aria-hidden="true"
              />
            </div>

            <div className="py-8">
              <p className="font-display text-6xl font-extrabold tabular-nums tracking-tight text-abyss/[0.07] dark:text-ivory/[0.07]">
                {String(activeIndex + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-abyss dark:text-ivory sm:text-3xl">
                {activeCap.title}
              </h3>

              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-silver/85">
                {activeCap.description}
              </p>
            </div>

            <div className="border-t border-abyss/[0.08] pt-6 dark:border-ivory/[0.08]">
              <Link
                href={activeCap.href}
                className="group inline-flex items-center gap-2 rounded-full bg-abyss px-6 py-3 text-sm font-semibold text-ivory transition-colors hover:bg-electric dark:bg-ivory dark:text-abyss dark:hover:bg-cyan-400"
              >
                <span>Explore Practice</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </div>
  );
}
