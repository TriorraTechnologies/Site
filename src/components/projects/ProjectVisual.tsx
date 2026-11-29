import type { DemoProject } from "@/lib/data/projects";

export function ProjectVisual({ project }: { project: DemoProject }) {
  const accentStroke =
    project.accentColor === "cyan"
      ? "#00D4FF"
      : project.accentColor === "blue"
        ? "#2563EB"
        : "#6366F1";

  if (project.imageUrl) {
    return (
      <div className="relative h-48 w-full overflow-hidden rounded-t-2xl bg-midnight">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.imageUrl}
          alt={project.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-midnight/85 via-midnight/20 to-transparent" />
        <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/40 bg-midnight/80 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-cyan-400 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" aria-hidden="true" />
            {project.isDemonstration ? "Demo Concept" : "Published"}
          </span>
          <span className="rounded-full bg-midnight/75 px-2.5 py-0.5 text-[11px] font-medium text-slate-200 backdrop-blur-sm">
            {project.category}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-48 w-full overflow-hidden rounded-t-2xl bg-gradient-to-br from-midnight via-navy to-midnight p-5">
      <div
        className="absolute inset-0 bg-grid-dark bg-[size:24px_24px] opacity-60"
        aria-hidden="true"
      />
      <div
        className="absolute -right-10 -top-10 h-36 w-36 rounded-full blur-2xl"
        style={{ backgroundColor: `${accentStroke}2E` }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-cyan-400">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" aria-hidden="true" />
          {project.isDemonstration ? "Demo Concept" : "Architecture"}
        </span>
        <span className="text-[11px] font-medium text-slate-400">
          {project.category}
        </span>
      </div>

      <div className="relative z-10 mt-4 flex h-28 items-center justify-center">
        {project.visualType === "neural-ops" && (
          <svg viewBox="0 0 260 100" className="h-full w-full max-w-[260px]" fill="none" aria-hidden="true">
            <rect x="10" y="20" width="60" height="60" rx="10" stroke="#334155" fill="#0F172A" />
            <path d="M24 38H56M24 50H48M24 62H52" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
            <path d="M70 50H102" stroke={accentStroke} strokeWidth="2" strokeDasharray="4 4" />
            <polygon points="130,14 166,76 94,76" stroke={accentStroke} strokeWidth="2" fill="#2563EB" fillOpacity="0.18" />
            <circle cx="130" cy="52" r="8" fill={accentStroke} />
            <path d="M154 50H190" stroke={accentStroke} strokeWidth="2" strokeDasharray="4 4" />
            <rect x="190" y="22" width="60" height="56" rx="10" stroke={accentStroke} strokeOpacity="0.6" fill="#0F172A" />
            <circle cx="206" cy="40" r="4" fill="#00D4FF" />
            <path d="M216 40H238M204 54H236M204 64H228" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
          </svg>
        )}
        {project.visualType === "multi-tenant" && (
          <svg viewBox="0 0 260 100" className="h-full w-full max-w-[260px]" fill="none" aria-hidden="true">
            <rect x="18" y="14" width="224" height="22" rx="6" fill="#0F172A" stroke={accentStroke} strokeOpacity="0.7" />
            <circle cx="32" cy="25" r="3" fill="#00D4FF" />
            <path d="M44 25H110M180 25H228" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
            <rect x="18" y="46" width="66" height="42" rx="8" fill="#0F172A" stroke="#334155" />
            <rect x="97" y="46" width="66" height="42" rx="8" fill="#0F172A" stroke={accentStroke} />
            <rect x="176" y="46" width="66" height="42" rx="8" fill="#0F172A" stroke="#334155" />
            <path d="M30 62H68M30 74H56" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
            <path d="M109 62H148M109 74H138" stroke="#00D4FF" strokeWidth="2" strokeLinecap="round" />
            <path d="M188 62H226M188 74H214" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
          </svg>
        )}
        {project.visualType === "commerce-core" && (
          <svg viewBox="0 0 260 100" className="h-full w-full max-w-[260px]" fill="none" aria-hidden="true">
            <rect x="18" y="12" width="224" height="76" rx="10" fill="#0F172A" stroke="#334155" />
            <path d="M36 70L76 48L114 58L158 32L204 42L224 24" stroke="#00D4FF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="76" cy="48" r="3.5" fill="#2563EB" stroke="#FFFFFF" strokeWidth="1.2" />
            <circle cx="158" cy="32" r="3.5" fill="#00D4FF" stroke="#FFFFFF" strokeWidth="1.2" />
            <circle cx="224" cy="24" r="3.5" fill="#00D4FF" stroke="#FFFFFF" strokeWidth="1.2" />
            <path d="M34 24H82" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
          </svg>
        )}
        {project.visualType === "field-sync" && (
          <svg viewBox="0 0 260 100" className="h-full w-full max-w-[260px]" fill="none" aria-hidden="true">
            <rect x="34" y="12" width="52" height="76" rx="10" fill="#0F172A" stroke={accentStroke} strokeWidth="1.8" />
            <path d="M48 26H72M48 40H66M48 54H72" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
            <circle cx="60" cy="72" r="4" fill="#00D4FF" />
            <path d="M98 42H160M152 35L160 42L152 49" stroke="#00D4FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M160 58H98M106 51L98 58L106 65" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <ellipse cx="204" cy="34" rx="28" ry="10" fill="#0F172A" stroke="#2563EB" strokeWidth="1.8" />
            <path d="M176 34V68C176 73.5 188.5 78 204 78C219.5 78 232 73.5 232 68V34" stroke="#2563EB" strokeWidth="1.8" />
          </svg>
        )}
        {project.visualType === "workflow-mesh" && (
          <svg viewBox="0 0 260 100" className="h-full w-full max-w-[260px]" fill="none" aria-hidden="true">
            <circle cx="42" cy="50" r="16" fill="#0F172A" stroke="#2563EB" strokeWidth="2" />
            <circle cx="130" cy="26" r="14" fill="#0F172A" stroke="#00D4FF" strokeWidth="2" />
            <circle cx="130" cy="74" r="14" fill="#0F172A" stroke="#6366F1" strokeWidth="2" />
            <circle cx="218" cy="50" r="16" fill="#0F172A" stroke="#00D4FF" strokeWidth="2" />
            <path d="M58 46L116 28M58 54L116 72M144 28L202 46M144 72L202 54" stroke="#64748B" strokeWidth="1.8" />
            <circle cx="42" cy="50" r="5" fill="#2563EB" />
            <circle cx="130" cy="26" r="4" fill="#00D4FF" />
            <circle cx="130" cy="74" r="4" fill="#6366F1" />
            <circle cx="218" cy="50" r="5" fill="#00D4FF" />
          </svg>
        )}
        {project.visualType === "vision-qc" && (
          <svg viewBox="0 0 260 100" className="h-full w-full max-w-[260px]" fill="none" aria-hidden="true">
            <rect x="20" y="16" width="220" height="68" rx="10" fill="#0F172A" stroke="#334155" />
            <path d="M36 58C58 58 64 32 86 32C108 32 114 66 136 66C158 66 164 26 186 26C202 26 210 48 224 48" stroke="#6366F1" strokeWidth="2.2" strokeLinecap="round" />
            <rect x="172" y="20" width="28" height="22" rx="4" stroke="#00D4FF" strokeWidth="1.6" strokeDasharray="3 3" />
            <circle cx="186" cy="26" r="4" fill="#00D4FF" />
          </svg>
        )}
      </div>
    </div>
  );
}
