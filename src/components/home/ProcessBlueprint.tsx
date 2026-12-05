"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

export interface ProcessStage {
  step: string;
  title: string;
  description: string;
}

export function ProcessBlueprint({ stages }: { stages: ProcessStage[] }) {
  const [activeStage, setActiveStage] = useState(0);

  return (
    <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:items-start">
      {/* Left: Calm Sticky Stage Summary */}
      <div className="lg:sticky lg:top-28 lg:col-span-5">
        <div className="border-t border-abyss/[0.12] pt-6 dark:border-ivory/[0.12]">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-electric dark:text-cyan-400">
            Stage {stages[activeStage]?.step}
          </p>
          <p className="mt-4 font-display text-7xl font-extrabold tabular-nums tracking-tight text-abyss/[0.08] dark:text-ivory/[0.08]">
            {stages[activeStage]?.step}
          </p>
          <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-abyss dark:text-ivory">
            {stages[activeStage]?.title}
          </h3>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600 dark:text-silver/80">
            {stages[activeStage]?.description}
          </p>
        </div>
      </div>

      {/* Right: Precision Vertical Stages */}
      <div className="divide-y divide-abyss/[0.1] border-y border-abyss/[0.1] dark:divide-ivory/[0.1] dark:border-ivory/[0.1] lg:col-span-7">
        {stages.map((item, idx) => {
          const active = idx === activeStage;
          return (
            <div
              key={item.step}
              onMouseEnter={() => setActiveStage(idx)}
              onClick={() => setActiveStage(idx)}
              className="group relative cursor-pointer py-8 pl-6 pr-4 transition-colors"
            >
              {active && (
                <motion.span
                  layoutId="process-active-indicator"
                  transition={{ type: "spring", stiffness: 360, damping: 32 }}
                  className="absolute bottom-0 left-0 top-0 w-[2px] bg-electric dark:bg-cyan-400"
                />
              )}

              <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:gap-8">
                <span
                  className={`font-display text-2xl font-bold tabular-nums transition-colors ${
                    active
                      ? "text-electric dark:text-cyan-400"
                      : "text-slate-300 dark:text-ivory/20"
                  }`}
                >
                  {item.step}
                </span>

                <div>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-abyss dark:text-ivory">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-silver/85">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
