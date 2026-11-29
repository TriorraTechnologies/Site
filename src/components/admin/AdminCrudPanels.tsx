"use client";

import React, { useState } from "react";
import { Plus, Save, Trash2, Edit3, X } from "lucide-react";
import {
  adminFetch,
  splitComma,
  splitLines,
  type AdminBlogPost,
  type AdminProject,
  type AdminService,
  type AdminTeamMember,
} from "./adminTypes";

const inputCls =
  "mt-1 w-full rounded-xl border border-midnight/15 bg-softgray/60 px-3.5 py-2.5 text-sm text-midnight focus:border-electric focus:bg-white focus:outline-none dark:border-white/15 dark:bg-midnight/80 dark:text-white dark:focus:border-cyan-400";
const labelCls =
  "block text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300";

/* -------------------------------------------------------------------------- */
/* PROJECTS MANAGER                                                           */
/* -------------------------------------------------------------------------- */
export function ProjectsManager({
  token,
  projects,
  onReload,
  onNotify,
}: {
  token: string;
  projects: AdminProject[];
  onReload: () => Promise<void>;
  onNotify: (msg: string, isError?: boolean) => void;
}) {
  const emptyForm = {
    id: "",
    slug: "",
    title: "",
    category: "AI & ML",
    is_demonstration: true,
    summary: "",
    description: "",
    highlightsText: "",
    techText: "Python, FastAPI, Next.js",
    accent_color: "blue" as "blue" | "cyan" | "indigo",
    visual_type: "neural-ops" as AdminProject["visual_type"],
    image_url: "",
    live_demo_url: "",
    github_url: "",
    is_published: true,
    sort_order: 0,
  };

  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const startEdit = (p: AdminProject) => {
    setForm({
      id: p.id,
      slug: p.slug,
      title: p.title,
      category: p.category,
      is_demonstration: p.is_demonstration,
      summary: p.summary,
      description: p.description,
      highlightsText: (p.architecture_highlights || []).join("\n"),
      techText: (p.technologies || []).join(", "),
      accent_color: p.accent_color,
      visual_type: p.visual_type,
      image_url: p.image_url || "",
      live_demo_url: p.live_demo_url || "",
      github_url: p.github_url || "",
      is_published: p.is_published,
      sort_order: p.sort_order,
    });
    setEditing(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        slug: form.slug.trim().toLowerCase(),
        title: form.title.trim(),
        category: form.category.trim(),
        is_demonstration: form.is_demonstration,
        summary: form.summary.trim(),
        description: form.description.trim(),
        architecture_highlights: splitLines(form.highlightsText),
        technologies: splitComma(form.techText),
        accent_color: form.accent_color,
        visual_type: form.visual_type,
        image_url: form.image_url.trim() || null,
        live_demo_url: form.live_demo_url.trim() || null,
        github_url: form.github_url.trim() || null,
        is_published: form.is_published,
        sort_order: Number(form.sort_order) || 0,
      };

      if (form.id) {
        await adminFetch(`/admin/projects/${form.id}`, token, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
        onNotify("Project updated successfully.");
      } else {
        await adminFetch("/admin/projects", token, {
          method: "POST",
          body: JSON.stringify(payload),
        });
        onNotify("New project created.");
      }
      setEditing(false);
      setForm(emptyForm);
      await onReload();
    } catch (err) {
      onNotify(err instanceof Error ? err.message : "Failed to save project.", true);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!window.confirm(`Delete project "${title}"?`)) return;
    try {
      await adminFetch(`/admin/projects/${id}`, token, { method: "DELETE" });
      onNotify("Project deleted.");
      await onReload();
    } catch (err) {
      onNotify(err instanceof Error ? err.message : "Delete failed.", true);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold text-midnight dark:text-white">
            Projects &amp; Portfolio Manager
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Add, edit, or publish demonstration architectures and portfolio builds.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setForm(emptyForm);
            setEditing((v) => !v);
          }}
          className="inline-flex items-center gap-1.5 rounded-xl bg-electric px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
        >
          {editing ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {editing ? "Close Editor" : "Add Project"}
        </button>
      </div>

      {editing && (
        <form onSubmit={handleSave} className="surface-card space-y-4 p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelCls}>Title *</label>
              <input
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className={inputCls}
                placeholder="Project title"
              />
            </div>
            <div>
              <label className={labelCls}>Slug (lowercase-kebab) *</label>
              <input
                required
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                className={inputCls}
                placeholder="my-project-slug"
              />
            </div>
            <div>
              <label className={labelCls}>Category *</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className={inputCls}
              >
                <option value="AI & ML">AI &amp; ML</option>
                <option value="SaaS & Cloud">SaaS &amp; Cloud</option>
                <option value="Web Engineering">Web Engineering</option>
                <option value="Mobile">Mobile</option>
                <option value="Automation">Automation</option>
              </select>
            </div>
            <div>
              <label className={labelCls}>Technologies (comma-separated)</label>
              <input
                value={form.techText}
                onChange={(e) => setForm({ ...form, techText: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Cover Image URL (Optional)</label>
              <input
                value={form.image_url}
                onChange={(e) => setForm({ ...form, image_url: e.target.value })}
                className={inputCls}
                placeholder="/api/cms/uploads/files/..."
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelCls}>Accent Color</label>
                <select
                  value={form.accent_color}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      accent_color: e.target.value as "blue" | "cyan" | "indigo",
                    })
                  }
                  className={inputCls}
                >
                  <option value="blue">Electric Blue</option>
                  <option value="cyan">Electric Cyan</option>
                  <option value="indigo">Indigo</option>
                </select>
              </div>
              <div>
                <label className={labelCls}>Sort Order</label>
                <input
                  type="number"
                  value={form.sort_order}
                  onChange={(e) =>
                    setForm({ ...form, sort_order: Number(e.target.value) })
                  }
                  className={inputCls}
                />
              </div>
            </div>
            <div>
              <label className={labelCls}>Live Demo URL (Optional)</label>
              <input
                value={form.live_demo_url}
                onChange={(e) => setForm({ ...form, live_demo_url: e.target.value })}
                className={inputCls}
                placeholder="https://..."
              />
            </div>
            <div>
              <label className={labelCls}>GitHub URL (Optional)</label>
              <input
                value={form.github_url}
                onChange={(e) => setForm({ ...form, github_url: e.target.value })}
                className={inputCls}
                placeholder="https://github.com/..."
              />
            </div>
          </div>

          <div>
            <label className={labelCls}>Short Summary *</label>
            <textarea
              required
              rows={2}
              value={form.summary}
              onChange={(e) => setForm({ ...form, summary: e.target.value })}
              className={inputCls}
            />
          </div>

          <div>
            <label className={labelCls}>Full Description *</label>
            <textarea
              required
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className={inputCls}
            />
          </div>

          <div>
            <label className={labelCls}>Architecture Highlights (one per line)</label>
            <textarea
              rows={3}
              value={form.highlightsText}
              onChange={(e) => setForm({ ...form, highlightsText: e.target.value })}
              className={inputCls}
            />
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <label className="inline-flex items-center gap-2 text-xs font-medium text-midnight dark:text-slate-200">
              <input
                type="checkbox"
                checked={form.is_demonstration}
                onChange={(e) =>
                  setForm({ ...form, is_demonstration: e.target.checked })
                }
              />
              Mark as Demonstration Concept
            </label>
            <label className="inline-flex items-center gap-2 text-xs font-medium text-midnight dark:text-slate-200">
              <input
                type="checkbox"
                checked={form.is_published}
                onChange={(e) =>
                  setForm({ ...form, is_published: e.target.checked })
                }
              />
              Published on Live Site
            </label>
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setEditing(false)}
              className="rounded-xl border border-midnight/15 px-4 py-2 text-xs font-semibold text-midnight dark:border-white/15 dark:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-xl bg-electric px-5 py-2 text-xs font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
            >
              <Save className="h-3.5 w-3.5" />
              {saving ? "Saving..." : "Save Project"}
            </button>
          </div>
        </form>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((p) => (
          <div key={p.id} className="surface-card flex flex-col justify-between p-5">
            <div>
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-electric dark:text-cyan-400">
                  {p.category}
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                    p.is_published
                      ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                      : "bg-slate-500/15 text-slate-500"
                  }`}
                >
                  {p.is_published ? "Published" : "Hidden"}
                </span>
              </div>
              <h3 className="mt-2 font-display text-base font-bold text-midnight dark:text-white">
                {p.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {p.summary}
              </p>
            </div>
            <div className="mt-4 flex items-center justify-end gap-2 border-t border-midnight/[0.07] pt-3 dark:border-white/[0.08]">
              <button
                type="button"
                onClick={() => startEdit(p)}
                className="inline-flex items-center gap-1 rounded-lg border border-midnight/15 px-3 py-1.5 text-xs font-medium text-midnight hover:border-electric dark:border-white/15 dark:text-white"
              >
                <Edit3 className="h-3.5 w-3.5" />
                Edit
              </button>
              <button
                type="button"
                onClick={() => handleDelete(p.id, p.title)}
                className="inline-flex items-center gap-1 rounded-lg border border-red-500/20 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-500/10 dark:text-red-400"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* SERVICES MANAGER                                                           */
/* -------------------------------------------------------------------------- */
export function ServicesManager({
  token,
  services,
  onReload,
  onNotify,
}: {
  token: string;
  services: AdminService[];
  onReload: () => Promise<void>;
  onNotify: (msg: string, isError?: boolean) => void;
}) {
  const emptyForm = {
    id: "",
    slug: "",
    title: "",
    short_label: "",
    icon_key: "code",
    short_description: "",
    overview: "",
    capabilitiesText: "",
    techText: "",
    benefitsText: "",
    sort_order: 0,
    is_featured: true,
    is_published: true,
  };

  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const startEdit = (s: AdminService) => {
    setForm({
      id: s.id,
      slug: s.slug,
      title: s.title,
      short_label: s.short_label,
      icon_key: s.icon_key,
      short_description: s.short_description,
      overview: s.overview,
      capabilitiesText: (s.capabilities || []).join("\n"),
      techText: (s.technologies || []).join(", "),
      benefitsText: (s.benefits || []).join("\n"),
      sort_order: s.sort_order,
      is_featured: s.is_featured,
      is_published: s.is_published,
    });
    setEditing(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        slug: form.slug.trim().toLowerCase(),
        title: form.title.trim(),
        short_label: form.short_label.trim(),
        icon_key: form.icon_key,
        short_description: form.short_description.trim(),
        overview: form.overview.trim(),
        capabilities: splitLines(form.capabilitiesText),
        technologies: splitComma(form.techText),
        benefits: splitLines(form.benefitsText),
        sort_order: Number(form.sort_order) || 0,
        is_featured: form.is_featured,
        is_published: form.is_published,
      };

      if (form.id) {
        await adminFetch(`/admin/services/${form.id}`, token, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
        onNotify("Service updated.");
      } else {
        await adminFetch("/admin/services", token, {
          method: "POST",
          body: JSON.stringify(payload),
        });
        onNotify("Service created.");
      }
      setEditing(false);
      setForm(emptyForm);
      await onReload();
    } catch (err) {
      onNotify(err instanceof Error ? err.message : "Failed to save service.", true);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!window.confirm(`Delete service "${title}"?`)) return;
    try {
      await adminFetch(`/admin/services/${id}`, token, { method: "DELETE" });
      onNotify("Service deleted.");
      await onReload();
    } catch (err) {
      onNotify(err instanceof Error ? err.message : "Delete failed.", true);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold text-midnight dark:text-white">
            Services Manager
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Configure service offerings, capabilities, technologies, and ordering.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setForm(emptyForm);
            setEditing((v) => !v);
          }}
          className="inline-flex items-center gap-1.5 rounded-xl bg-electric px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
        >
          {editing ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {editing ? "Close Editor" : "Add Service"}
        </button>
      </div>

      {editing && (
        <form onSubmit={handleSave} className="surface-card space-y-4 p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelCls}>Title *</label>
              <input
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Short Label *</label>
              <input
                required
                value={form.short_label}
                onChange={(e) => setForm({ ...form, short_label: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Slug *</label>
              <input
                required
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                className={inputCls}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelCls}>Icon</label>
                <select
                  value={form.icon_key}
                  onChange={(e) => setForm({ ...form, icon_key: e.target.value })}
                  className={inputCls}
                >
                  <option value="brain">AI / Brain</option>
                  <option value="code">Code</option>
                  <option value="globe">Web / Globe</option>
                  <option value="smartphone">Mobile</option>
                  <option value="layers">SaaS / Layers</option>
                  <option value="workflow">Automation</option>
                  <option value="cloud">Cloud</option>
                  <option value="compass">Consulting</option>
                </select>
              </div>
              <div>
                <label className={labelCls}>Order</label>
                <input
                  type="number"
                  value={form.sort_order}
                  onChange={(e) =>
                    setForm({ ...form, sort_order: Number(e.target.value) })
                  }
                  className={inputCls}
                />
              </div>
            </div>
          </div>

          <div>
            <label className={labelCls}>Card Short Description *</label>
            <textarea
              required
              rows={2}
              value={form.short_description}
              onChange={(e) =>
                setForm({ ...form, short_description: e.target.value })
              }
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Detailed Overview *</label>
            <textarea
              required
              rows={2}
              value={form.overview}
              onChange={(e) => setForm({ ...form, overview: e.target.value })}
              className={inputCls}
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelCls}>Capabilities (one per line)</label>
              <textarea
                rows={4}
                value={form.capabilitiesText}
                onChange={(e) =>
                  setForm({ ...form, capabilitiesText: e.target.value })
                }
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Business Benefits (one per line)</label>
              <textarea
                rows={4}
                value={form.benefitsText}
                onChange={(e) =>
                  setForm({ ...form, benefitsText: e.target.value })
                }
                className={inputCls}
              />
            </div>
          </div>
          <div>
            <label className={labelCls}>Technologies (comma-separated)</label>
            <input
              value={form.techText}
              onChange={(e) => setForm({ ...form, techText: e.target.value })}
              className={inputCls}
            />
          </div>
          <label className="inline-flex items-center gap-2 text-xs font-medium text-midnight dark:text-slate-200">
            <input
              type="checkbox"
              checked={form.is_published}
              onChange={(e) =>
                setForm({ ...form, is_published: e.target.checked })
              }
            />
            Published
          </label>
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setEditing(false)}
              className="rounded-xl border border-midnight/15 px-4 py-2 text-xs font-semibold text-midnight dark:border-white/15 dark:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-xl bg-electric px-5 py-2 text-xs font-semibold text-white hover:bg-blue-700"
            >
              <Save className="h-3.5 w-3.5" />
              {saving ? "Saving..." : "Save Service"}
            </button>
          </div>
        </form>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {services.map((s) => (
          <div key={s.id} className="surface-card flex flex-col justify-between p-5">
            <div>
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono text-slate-500 dark:text-slate-400">
                  #{s.sort_order} &bull; /{s.slug}
                </span>
                <span className="rounded-full bg-electric/10 px-2 py-0.5 text-[11px] font-medium text-electric dark:bg-cyan-400/10 dark:text-cyan-400">
                  {s.is_published ? "Published" : "Draft"}
                </span>
              </div>
              <h3 className="mt-2 font-display text-base font-bold text-midnight dark:text-white">
                {s.title}
              </h3>
              <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300">
                {s.short_description}
              </p>
            </div>
            <div className="mt-4 flex justify-end gap-2 border-t border-midnight/[0.07] pt-3 dark:border-white/[0.08]">
              <button
                type="button"
                onClick={() => startEdit(s)}
                className="inline-flex items-center gap-1 rounded-lg border border-midnight/15 px-3 py-1.5 text-xs font-medium text-midnight hover:border-electric dark:border-white/15 dark:text-white"
              >
                <Edit3 className="h-3.5 w-3.5" />
                Edit
              </button>
              <button
                type="button"
                onClick={() => handleDelete(s.id, s.title)}
                className="inline-flex items-center gap-1 rounded-lg border border-red-500/20 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-500/10 dark:text-red-400"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* BLOG POSTS MANAGER                                                         */
/* -------------------------------------------------------------------------- */
export function BlogManager({
  token,
  posts,
  onReload,
  onNotify,
}: {
  token: string;
  posts: AdminBlogPost[];
  onReload: () => Promise<void>;
  onNotify: (msg: string, isError?: boolean) => void;
}) {
  const emptyForm = {
    id: "",
    slug: "",
    title: "",
    excerpt: "",
    content: "",
    category: "Engineering",
    cover_image_url: "",
    author_label: "TRIORRA Engineering Team",
    status: "published" as "draft" | "published",
  };

  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const startEdit = (p: AdminBlogPost) => {
    setForm({
      id: p.id,
      slug: p.slug,
      title: p.title,
      excerpt: p.excerpt,
      content: p.content,
      category: p.category,
      cover_image_url: p.cover_image_url || "",
      author_label: p.author_label,
      status: p.status,
    });
    setEditing(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        slug: form.slug.trim().toLowerCase(),
        title: form.title.trim(),
        excerpt: form.excerpt.trim(),
        content: form.content.trim(),
        category: form.category.trim(),
        cover_image_url: form.cover_image_url.trim() || null,
        author_label: form.author_label.trim(),
        status: form.status,
      };
      if (form.id) {
        await adminFetch(`/admin/blog/${form.id}`, token, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
        onNotify("Blog post updated.");
      } else {
        await adminFetch("/admin/blog", token, {
          method: "POST",
          body: JSON.stringify(payload),
        });
        onNotify("Blog post created.");
      }
      setEditing(false);
      setForm(emptyForm);
      await onReload();
    } catch (err) {
      onNotify(err instanceof Error ? err.message : "Failed to save blog post.", true);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!window.confirm(`Delete article "${title}"?`)) return;
    try {
      await adminFetch(`/admin/blog/${id}`, token, { method: "DELETE" });
      onNotify("Blog post deleted.");
      await onReload();
    } catch (err) {
      onNotify(err instanceof Error ? err.message : "Delete failed.", true);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold text-midnight dark:text-white">
            Blog &amp; Insights Manager
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Write, publish, or draft engineering insights at /blog.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setForm(emptyForm);
            setEditing((v) => !v);
          }}
          className="inline-flex items-center gap-1.5 rounded-xl bg-electric px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
        >
          {editing ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {editing ? "Close Editor" : "New Article"}
        </button>
      </div>

      {editing && (
        <form onSubmit={handleSave} className="surface-card space-y-4 p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelCls}>Title *</label>
              <input
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Slug *</label>
              <input
                required
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Category</label>
              <input
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Author Label</label>
              <input
                value={form.author_label}
                onChange={(e) => setForm({ ...form, author_label: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Cover Image URL (Optional)</label>
              <input
                value={form.cover_image_url}
                onChange={(e) =>
                  setForm({ ...form, cover_image_url: e.target.value })
                }
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Status</label>
              <select
                value={form.status}
                onChange={(e) =>
                  setForm({
                    ...form,
                    status: e.target.value as "draft" | "published",
                  })
                }
                className={inputCls}
              >
                <option value="published">Published</option>
                <option value="draft">Draft</option>
              </select>
            </div>
          </div>

          <div>
            <label className={labelCls}>Excerpt *</label>
            <textarea
              required
              rows={2}
              value={form.excerpt}
              onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Article Content *</label>
            <textarea
              required
              rows={7}
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              className={inputCls}
            />
          </div>
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setEditing(false)}
              className="rounded-xl border border-midnight/15 px-4 py-2 text-xs font-semibold text-midnight dark:border-white/15 dark:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-xl bg-electric px-5 py-2 text-xs font-semibold text-white hover:bg-blue-700"
            >
              <Save className="h-3.5 w-3.5" />
              {saving ? "Saving..." : "Save Article"}
            </button>
          </div>
        </form>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {posts.map((post) => (
          <div key={post.id} className="surface-card flex flex-col justify-between p-5">
            <div>
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-electric dark:text-cyan-400">
                  {post.category}
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                    post.status === "published"
                      ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                      : "bg-amber-500/10 text-amber-600 dark:text-amber-300"
                  }`}
                >
                  {post.status}
                </span>
              </div>
              <h3 className="mt-2 font-display text-base font-bold text-midnight dark:text-white">
                {post.title}
              </h3>
              <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300">
                {post.excerpt}
              </p>
            </div>
            <div className="mt-4 flex justify-end gap-2 border-t border-midnight/[0.07] pt-3 dark:border-white/[0.08]">
              <button
                type="button"
                onClick={() => startEdit(post)}
                className="inline-flex items-center gap-1 rounded-lg border border-midnight/15 px-3 py-1.5 text-xs font-medium text-midnight hover:border-electric dark:border-white/15 dark:text-white"
              >
                <Edit3 className="h-3.5 w-3.5" />
                Edit
              </button>
              <button
                type="button"
                onClick={() => handleDelete(post.id, post.title)}
                className="inline-flex items-center gap-1 rounded-lg border border-red-500/20 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-500/10 dark:text-red-400"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* TEAM & FOUNDERS MANAGER                                                    */
/* -------------------------------------------------------------------------- */
export function TeamManager({
  token,
  team,
  onReload,
  onNotify,
}: {
  token: string;
  team: AdminTeamMember[];
  onReload: () => Promise<void>;
  onNotify: (msg: string, isError?: boolean) => void;
}) {
  const emptyForm = {
    id: "",
    slot_label: "Founder",
    name: "",
    role: "",
    pillar: "",
    photo_url: "",
    bio: "",
    is_founder: true,
    sort_order: 1,
  };

  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const startEdit = (m: AdminTeamMember) => {
    setForm({ ...m });
    setEditing(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        slot_label: form.slot_label.trim(),
        name: form.name.trim(),
        role: form.role.trim(),
        pillar: form.pillar.trim(),
        photo_url: form.photo_url.trim(),
        bio: form.bio.trim(),
        is_founder: form.is_founder,
        sort_order: Number(form.sort_order) || 0,
      };
      if (form.id) {
        await adminFetch(`/admin/team/${form.id}`, token, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
        onNotify("Team profile updated.");
      } else {
        await adminFetch("/admin/team", token, {
          method: "POST",
          body: JSON.stringify(payload),
        });
        onNotify("Team member added.");
      }
      setEditing(false);
      setForm(emptyForm);
      await onReload();
    } catch (err) {
      onNotify(err instanceof Error ? err.message : "Failed to save profile.", true);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Remove "${name}"?`)) return;
    try {
      await adminFetch(`/admin/team/${id}`, token, { method: "DELETE" });
      onNotify("Team profile removed.");
      await onReload();
    } catch (err) {
      onNotify(err instanceof Error ? err.message : "Delete failed.", true);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold text-midnight dark:text-white">
            Team &amp; Founder Profiles
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Update the three founder cards or add new engineering team members.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setForm(emptyForm);
            setEditing((v) => !v);
          }}
          className="inline-flex items-center gap-1.5 rounded-xl bg-electric px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
        >
          {editing ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {editing ? "Close Editor" : "Add Member"}
        </button>
      </div>

      {editing && (
        <form onSubmit={handleSave} className="surface-card space-y-4 p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelCls}>Slot Label *</label>
              <input
                required
                value={form.slot_label}
                onChange={(e) => setForm({ ...form, slot_label: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Full Name *</label>
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Role / Title *</label>
              <input
                required
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Pillar / Specialty</label>
              <input
                value={form.pillar}
                onChange={(e) => setForm({ ...form, pillar: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Photo URL (or uploaded asset URL)</label>
              <input
                value={form.photo_url}
                onChange={(e) => setForm({ ...form, photo_url: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Sort Order</label>
              <input
                type="number"
                value={form.sort_order}
                onChange={(e) =>
                  setForm({ ...form, sort_order: Number(e.target.value) })
                }
                className={inputCls}
              />
            </div>
          </div>

          <div>
            <label className={labelCls}>Biography</label>
            <textarea
              rows={3}
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              className={inputCls}
            />
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setEditing(false)}
              className="rounded-xl border border-midnight/15 px-4 py-2 text-xs font-semibold text-midnight dark:border-white/15 dark:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-xl bg-electric px-5 py-2 text-xs font-semibold text-white hover:bg-blue-700"
            >
              <Save className="h-3.5 w-3.5" />
              {saving ? "Saving..." : "Save Profile"}
            </button>
          </div>
        </form>
      )}

      <div className="grid gap-4 md:grid-cols-3">
        {team.map((m) => (
          <div key={m.id} className="surface-card flex flex-col justify-between p-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-electric dark:text-cyan-400">
                {m.slot_label}
              </p>
              <h3 className="mt-1 font-display text-base font-bold text-midnight dark:text-white">
                {m.name}
              </h3>
              <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                {m.role}
              </p>
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                {m.bio}
              </p>
            </div>
            <div className="mt-4 flex justify-end gap-2 border-t border-midnight/[0.07] pt-3 dark:border-white/[0.08]">
              <button
                type="button"
                onClick={() => startEdit(m)}
                className="inline-flex items-center gap-1 rounded-lg border border-midnight/15 px-3 py-1.5 text-xs font-medium text-midnight hover:border-electric dark:border-white/15 dark:text-white"
              >
                <Edit3 className="h-3.5 w-3.5" />
                Edit
              </button>
              <button
                type="button"
                onClick={() => handleDelete(m.id, m.name)}
                className="inline-flex items-center gap-1 rounded-lg border border-red-500/20 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-500/10 dark:text-red-400"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
