import React from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  lightText?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  lightText = false,
  className = "",
}: SectionHeadingProps) {
  const alignClasses =
    align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl text-left";

  return (
    <div className={`${alignClasses} ${className}`}>
      {eyebrow && (
        <div
          className={`mb-3 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] ${
            lightText
              ? "border-cyan-400/25 bg-cyan-400/10 text-cyan-400"
              : "border-electric/20 bg-electric/[0.06] text-electric dark:border-cyan-400/25 dark:bg-cyan-400/10 dark:text-cyan-400"
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
          {eyebrow}
        </div>
      )}
      <h2
        className={`font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.65rem] lg:leading-[1.14] ${
          lightText ? "text-white" : "text-midnight dark:text-white"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            lightText
              ? "text-slate-300"
              : "text-slate-600 dark:text-slate-300"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
