"use client";

import React, { useEffect, useState } from "react";
import { Edit3, RotateCcw, Upload, User, Check, Download } from "lucide-react";
import { INITIAL_FOUNDERS, type FounderProfile } from "@/lib/data/about";

const STORAGE_KEY = "triorra-founder-profiles-v1";

export function FounderProfilesSection({
  initialFounders = INITIAL_FOUNDERS,
}: {
  initialFounders?: FounderProfile[];
}) {
  const [founders, setFounders] = useState<FounderProfile[]>(initialFounders);
  const [isEditing, setIsEditing] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as FounderProfile[];
        if (Array.isArray(parsed) && parsed.length >= 1) {
          setFounders(parsed);
        }
      }
    } catch {
      // Ignore malformed local storage
    }
  }, []);

  const persist = (next: FounderProfile[]) => {
    setFounders(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 1800);
    } catch {
      // Ignore storage quota errors
    }
  };

  const updateField = (
    id: string,
    field: keyof FounderProfile,
    value: string
  ) => {
    const next = founders.map((f) =>
      f.id === id ? { ...f, [field]: value } : f
    );
    persist(next);
  };

  const handlePhotoUpload = (
    id: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        updateField(id, "photoUrl", reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleReset = () => {
    setFounders(initialFounders);
    window.localStorage.removeItem(STORAGE_KEY);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(founders, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "triorra-founders.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <div className="mb-8 flex flex-col justify-between gap-4 rounded-2xl border border-midnight/[0.08] bg-softgray p-5 dark:border-white/10 dark:bg-navy/60 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold text-midnight dark:text-white">
            Editable Founder &amp; Team Profile Cards
          </p>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            Update founder names, roles, photographs, and biographies directly in preview mode or manage persistently via the{" "}
            <a href="/admin" className="font-semibold text-electric hover:underline dark:text-cyan-400">
              Admin Dashboard
            </a>
            .
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {savedNotice && (
            <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              Saved locally
            </span>
          )}
          <button
            type="button"
            onClick={() => setIsEditing((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
              isEditing
                ? "bg-electric text-white"
                : "border border-midnight/15 bg-white text-midnight hover:border-electric hover:text-electric dark:border-white/15 dark:bg-midnight dark:text-white dark:hover:border-cyan-400"
            }`}
          >
            <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
            {isEditing ? "Done Editing" : "Edit Profiles"}
          </button>
          {isEditing && (
            <>
              <button
                type="button"
                onClick={handleExportJson}
                className="inline-flex items-center gap-1.5 rounded-xl border border-midnight/15 bg-white px-3 py-2 text-xs font-semibold text-midnight transition-colors hover:border-electric dark:border-white/15 dark:bg-midnight dark:text-white"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Export JSON
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-xl border border-midnight/15 bg-white px-3 py-2 text-xs font-semibold text-slate-600 transition-colors hover:text-red-600 dark:border-white/15 dark:bg-midnight dark:text-slate-300"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </button>
            </>
          )}
        </div>
      </div>

      <div className="grid gap-7 md:grid-cols-3">
        {founders.map((founder) => (
          <article
            key={founder.id}
            className="surface-card flex flex-col overflow-hidden p-6"
          >
            <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-xl border border-midnight/[0.08] bg-gradient-to-br from-midnight via-navy to-midnight dark:border-white/10">
              {founder.photoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={founder.photoUrl}
                  alt={founder.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center px-4 text-center text-slate-300">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-400">
                    <User className="h-8 w-8" aria-hidden="true" />
                  </div>
                  <span className="mt-3 text-xs font-semibold uppercase tracking-widest text-cyan-400">
                    {founder.slotLabel}
                  </span>
                  <span className="mt-1 text-[11px] text-slate-400">
                    Photograph Placeholder
                  </span>
                </div>
              )}

              {isEditing && (
                <label className="absolute bottom-3 right-3 inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-midnight/90 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm transition hover:bg-electric">
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                  Upload Photo
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handlePhotoUpload(founder.id, e)}
                    className="sr-only"
                  />
                </label>
              )}
            </div>

            <div className="mt-5 flex-1">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-electric dark:text-cyan-400">
                {founder.pillar}
              </p>

              {isEditing ? (
                <div className="mt-3 space-y-3">
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={founder.name}
                      onChange={(e) =>
                        updateField(founder.id, "name", e.target.value)
                      }
                      className="mt-1 w-full rounded-lg border border-midnight/15 bg-softgray px-3 py-2 text-sm text-midnight focus:border-electric focus:outline-none dark:border-white/15 dark:bg-midnight dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Role / Title
                    </label>
                    <input
                      type="text"
                      value={founder.role}
                      onChange={(e) =>
                        updateField(founder.id, "role", e.target.value)
                      }
                      className="mt-1 w-full rounded-lg border border-midnight/15 bg-softgray px-3 py-2 text-sm text-midnight focus:border-electric focus:outline-none dark:border-white/15 dark:bg-midnight dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Photograph URL (Optional)
                    </label>
                    <input
                      type="url"
                      value={founder.photoUrl.startsWith("data:") ? "" : founder.photoUrl}
                      placeholder="https://... or use Upload Photo"
                      onChange={(e) =>
                        updateField(founder.id, "photoUrl", e.target.value)
                      }
                      className="mt-1 w-full rounded-lg border border-midnight/15 bg-softgray px-3 py-2 text-xs text-midnight focus:border-electric focus:outline-none dark:border-white/15 dark:bg-midnight dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Biography
                    </label>
                    <textarea
                      rows={4}
                      value={founder.bio}
                      onChange={(e) =>
                        updateField(founder.id, "bio", e.target.value)
                      }
                      className="mt-1 w-full rounded-lg border border-midnight/15 bg-softgray px-3 py-2 text-sm text-midnight focus:border-electric focus:outline-none dark:border-white/15 dark:bg-midnight dark:text-white"
                    />
                  </div>
                </div>
              ) : (
                <>
                  <h3 className="mt-2 font-display text-xl font-bold text-midnight dark:text-white">
                    {founder.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-slate-600 dark:text-slate-300">
                    {founder.role}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {founder.bio}
                  </p>
                </>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
