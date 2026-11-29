"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  BookOpen,
  Building2,
  CheckCircle2,
  FolderKanban,
  Image as ImageIcon,
  Inbox,
  LayoutDashboard,
  Layers,
  Lock,
  LogOut,
  RefreshCw,
  Save,
  Trash2,
  Upload,
  Users,
  Copy,
  AlertCircle,
} from "lucide-react";
import { TriorraMark } from "@/components/brand/TriorraLogo";
import {
  adminFetch,
  type AdminBlogPost,
  type AdminInquiry,
  type AdminMediaAsset,
  type AdminProject,
  type AdminService,
  type AdminStats,
  type AdminTeamMember,
  type AdminUser,
} from "./adminTypes";
import {
  BlogManager,
  ProjectsManager,
  ServicesManager,
  TeamManager,
} from "./AdminCrudPanels";

type AdminTab =
  | "overview"
  | "inquiries"
  | "projects"
  | "services"
  | "blog"
  | "team"
  | "company"
  | "media";

const TOKEN_STORAGE_KEY = "triorra-admin-jwt";

export function AdminDashboard() {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<AdminUser | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [loadingData, setLoadingData] = useState(false);
  const [toast, setToast] = useState<{ text: string; isError: boolean } | null>(
    null
  );

  const [stats, setStats] = useState<AdminStats | null>(null);
  const [inquiries, setInquiries] = useState<AdminInquiry[]>([]);
  const [projects, setProjects] = useState<AdminProject[]>([]);
  const [services, setServices] = useState<AdminService[]>([]);
  const [posts, setPosts] = useState<AdminBlogPost[]>([]);
  const [team, setTeam] = useState<AdminTeamMember[]>([]);
  const [companySettings, setCompanySettings] = useState<Record<string, string>>({});
  const [mediaAssets, setMediaAssets] = useState<AdminMediaAsset[]>([]);

  const notify = useCallback((text: string, isError = false) => {
    setToast({ text, isError });
    setTimeout(() => setToast(null), 4000);
  }, []);

  const loadAllData = useCallback(
    async (authToken: string) => {
      setLoadingData(true);
      try {
        const [
          sData,
          inqData,
          projData,
          svcData,
          blogData,
          teamData,
          compData,
          mediaData,
        ] = await Promise.all([
          adminFetch<AdminStats>("/admin/stats", authToken),
          adminFetch<AdminInquiry[]>("/admin/inquiries", authToken),
          adminFetch<AdminProject[]>("/admin/projects", authToken),
          adminFetch<AdminService[]>("/admin/services", authToken),
          adminFetch<AdminBlogPost[]>("/admin/blog", authToken),
          adminFetch<AdminTeamMember[]>("/team", authToken),
          adminFetch<Record<string, string>>("/company", authToken),
          adminFetch<AdminMediaAsset[]>("/admin/uploads", authToken),
        ]);
        setStats(sData);
        setInquiries(inqData);
        setProjects(projData);
        setServices(svcData);
        setPosts(blogData);
        setTeam(teamData);
        setCompanySettings(compData);
        setMediaAssets(mediaData);
      } catch (err) {
        notify(
          err instanceof Error ? err.message : "Failed to sync dashboard data.",
          true
        );
      } finally {
        setLoadingData(false);
      }
    },
    [notify]
  );

  useEffect(() => {
    const stored = window.sessionStorage.getItem(TOKEN_STORAGE_KEY);
    if (!stored) {
      setCheckingAuth(false);
      return;
    }

    adminFetch<AdminUser>("/auth/me", stored)
      .then((me) => {
        setToken(stored);
        setUser(me);
        return loadAllData(stored);
      })
      .catch(() => {
        window.sessionStorage.removeItem(TOKEN_STORAGE_KEY);
      })
      .finally(() => setCheckingAuth(false));
  }, [loadAllData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError(null);

    try {
      const res = await fetch("/api/cms/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.detail || "Authentication failed.");
      }
      window.sessionStorage.setItem(TOKEN_STORAGE_KEY, data.access_token);
      setToken(data.access_token);
      setUser(data.user);
      await loadAllData(data.access_token);
    } catch (err) {
      setLoginError(
        err instanceof Error ? err.message : "Unable to connect to authentication API."
      );
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = () => {
    window.sessionStorage.removeItem(TOKEN_STORAGE_KEY);
    setToken(null);
    setUser(null);
  };

  const handleUpdateInquiryStatus = async (
    id: string,
    status: AdminInquiry["status"]
  ) => {
    if (!token) return;
    try {
      await adminFetch(`/admin/inquiries/${id}`, token, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      notify("Inquiry status updated.");
      await loadAllData(token);
    } catch (err) {
      notify(err instanceof Error ? err.message : "Update failed.", true);
    }
  };

  const handleDeleteInquiry = async (id: string) => {
    if (!token || !window.confirm("Delete this inquiry permanently?")) return;
    try {
      await adminFetch(`/admin/inquiries/${id}`, token, { method: "DELETE" });
      notify("Inquiry deleted.");
      await loadAllData(token);
    } catch (err) {
      notify(err instanceof Error ? err.message : "Delete failed.", true);
    }
  };

  const handleSaveCompany = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    try {
      await adminFetch("/admin/company", token, {
        method: "PUT",
        body: JSON.stringify({ settings: companySettings }),
      });
      notify("Company information saved.");
      await loadAllData(token);
    } catch (err) {
      notify(err instanceof Error ? err.message : "Failed to save settings.", true);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !token) return;
    const formData = new FormData();
    formData.append("file", file);

    try {
      await adminFetch<AdminMediaAsset>("/admin/uploads", token, {
        method: "POST",
        body: formData,
      });
      notify(`Uploaded ${file.name} successfully.`);
      await loadAllData(token);
    } catch (err) {
      notify(err instanceof Error ? err.message : "Upload failed.", true);
    } finally {
      e.target.value = "";
    }
  };

  const handleDeleteMedia = async (id: string) => {
    if (!token || !window.confirm("Delete this uploaded asset?")) return;
    try {
      await adminFetch(`/admin/uploads/${id}`, token, { method: "DELETE" });
      notify("Media asset deleted.");
      await loadAllData(token);
    } catch (err) {
      notify(err instanceof Error ? err.message : "Delete failed.", true);
    }
  };

  if (checkingAuth) {
    return (
      <div className="container-page py-24 text-center text-sm text-slate-500 dark:text-slate-400">
        Verifying administrator session...
      </div>
    );
  }

  if (!token || !user) {
    return (
      <section className="bg-softgray py-20 dark:bg-midnight sm:py-28">
        <div className="container-page flex justify-center">
          <form
            onSubmit={handleLogin}
            className="surface-card w-full max-w-md p-8 sm:p-10"
          >
            <div className="flex items-center gap-3">
              <TriorraMark size={40} />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-electric dark:text-cyan-400">
                  Admin Control Plane
                </p>
                <h1 className="font-display text-2xl font-bold text-midnight dark:text-white">
                  Sign In
                </h1>
              </div>
            </div>

            <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
              Authenticate with your FastAPI administrator account to manage projects,
              services, blog posts, inquiries, team profiles, and media assets.
            </p>

            {loginError && (
              <div
                role="alert"
                className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-500/30 bg-red-500/10 p-3.5 text-xs text-red-700 dark:text-red-300"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <div className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="admin-email"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                >
                  Administrator Email
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@triorra-placeholder.example"
                  className="mt-1.5 w-full rounded-xl border border-midnight/15 bg-softgray/60 px-4 py-3 text-sm text-midnight focus:border-electric focus:bg-white focus:outline-none dark:border-white/15 dark:bg-midnight dark:text-white"
                />
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                >
                  Password
                </label>
                <input
                  id="admin-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="mt-1.5 w-full rounded-xl border border-midnight/15 bg-softgray/60 px-4 py-3 text-sm text-midnight focus:border-electric focus:bg-white focus:outline-none dark:border-white/15 dark:bg-midnight dark:text-white"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loggingIn}
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-electric px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:opacity-60"
            >
              <Lock className="h-4 w-4" aria-hidden="true" />
              {loggingIn ? "Signing In..." : "Sign In to Dashboard"}
            </button>

            <p className="mt-5 rounded-xl border border-midnight/10 bg-softgray p-3 text-[11px] leading-relaxed text-slate-600 dark:border-white/10 dark:bg-navy/60 dark:text-slate-300">
              Configured via <code className="font-mono">ADMIN_EMAIL</code> and{" "}
              <code className="font-mono">ADMIN_PASSWORD</code> in the FastAPI backend
              environment (<code className="font-mono">backend/.env.example</code>).
            </p>
          </form>
        </div>
      </section>
    );
  }

  const tabs: Array<{ id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "inquiries", label: `Inquiries (${inquiries.length})`, icon: Inbox },
    { id: "projects", label: `Projects (${projects.length})`, icon: FolderKanban },
    { id: "services", label: `Services (${services.length})`, icon: Layers },
    { id: "blog", label: `Blog (${posts.length})`, icon: BookOpen },
    { id: "team", label: `Team (${team.length})`, icon: Users },
    { id: "company", label: "Company Info", icon: Building2 },
    { id: "media", label: `Media (${mediaAssets.length})`, icon: ImageIcon },
  ];

  return (
    <section className="min-h-[80vh] bg-softgray py-10 dark:bg-midnight">
      <div className="container-page">
        {/* Top Admin Header */}
        <div className="surface-card flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-electric dark:text-cyan-400">
              TRIORRA CMS &amp; Operations
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold text-midnight dark:text-white">
              Administrator Dashboard
            </h1>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Signed in as <span className="font-mono">{user.email}</span>
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => loadAllData(token)}
              disabled={loadingData}
              className="inline-flex items-center gap-1.5 rounded-xl border border-midnight/15 bg-white px-3.5 py-2 text-xs font-semibold text-midnight hover:border-electric dark:border-white/15 dark:bg-navy dark:text-white"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loadingData ? "animate-spin" : ""}`} />
              Refresh
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-xl border border-red-500/25 bg-red-500/10 px-3.5 py-2 text-xs font-semibold text-red-600 hover:bg-red-500/20 dark:text-red-400"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>

        {toast && (
          <div
            role="status"
            className={`mt-5 flex items-center gap-2.5 rounded-xl border p-4 text-sm ${
              toast.isError
                ? "border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-300"
                : "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
            }`}
          >
            {toast.isError ? (
              <AlertCircle className="h-4 w-4 shrink-0" />
            ) : (
              <CheckCircle2 className="h-4 w-4 shrink-0" />
            )}
            <span>{toast.text}</span>
          </div>
        )}

        {/* Tab Bar */}
        <div className="mt-6 flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-all ${
                  active
                    ? "bg-electric text-white shadow-sm"
                    : "border border-midnight/10 bg-white text-slate-700 hover:border-electric/40 dark:border-white/10 dark:bg-navy dark:text-slate-300"
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div className="mt-6">
          {activeTab === "overview" && (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: "New Inquiries", value: stats?.new_inquiries ?? 0, sub: `${stats?.total_inquiries ?? 0} total`, tab: "inquiries" as AdminTab },
                { label: "Projects", value: stats?.total_projects ?? 0, sub: `${stats?.published_projects ?? 0} published`, tab: "projects" as AdminTab },
                { label: "Services", value: stats?.total_services ?? 0, sub: "Active practice areas", tab: "services" as AdminTab },
                { label: "Blog Articles", value: stats?.total_blog_posts ?? 0, sub: `${stats?.published_blog_posts ?? 0} published`, tab: "blog" as AdminTab },
              ].map((card) => (
                <button
                  key={card.label}
                  type="button"
                  onClick={() => setActiveTab(card.tab)}
                  className="surface-card p-6 text-left hover:border-electric/40 dark:hover:border-cyan-400/40"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {card.label}
                  </p>
                  <p className="mt-3 font-display text-3xl font-bold text-midnight dark:text-white">
                    {card.value}
                  </p>
                  <p className="mt-1 text-xs text-electric dark:text-cyan-400">
                    {card.sub}
                  </p>
                </button>
              ))}
            </div>
          )}

          {activeTab === "inquiries" && (
            <div className="space-y-4">
              <h2 className="font-display text-xl font-bold text-midnight dark:text-white">
                Contact Inquiries
              </h2>
              {inquiries.length === 0 ? (
                <div className="surface-card p-8 text-center text-sm text-slate-500 dark:text-slate-400">
                  No contact inquiries recorded yet.
                </div>
              ) : (
                inquiries.map((inq) => (
                  <div key={inq.id} className="surface-card p-6">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <h3 className="font-display text-lg font-bold text-midnight dark:text-white">
                          {inq.full_name}{" "}
                          {inq.company_name && (
                            <span className="text-sm font-normal text-slate-500 dark:text-slate-400">
                              &bull; {inq.company_name}
                            </span>
                          )}
                        </h3>
                        <p className="mt-1 font-mono text-xs text-electric dark:text-cyan-400">
                          {inq.email}
                        </p>
                        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                          Service: <strong>{inq.service_required}</strong>
                          {inq.project_budget ? ` • Budget: ${inq.project_budget}` : ""}
                          {" • "}
                          {new Date(inq.created_at).toLocaleString()}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <select
                          value={inq.status}
                          onChange={(e) =>
                            handleUpdateInquiryStatus(
                              inq.id,
                              e.target.value as AdminInquiry["status"]
                            )
                          }
                          aria-label="Inquiry status"
                          className="rounded-lg border border-midnight/15 bg-softgray px-3 py-1.5 text-xs font-semibold text-midnight dark:border-white/15 dark:bg-navy dark:text-white"
                        >
                          <option value="new">New</option>
                          <option value="in_review">In Review</option>
                          <option value="responded">Responded</option>
                          <option value="archived">Archived</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => handleDeleteInquiry(inq.id)}
                          aria-label="Delete inquiry"
                          className="rounded-lg border border-red-500/20 p-2 text-red-600 hover:bg-red-500/10 dark:text-red-400"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    <p className="mt-4 rounded-xl bg-softgray p-4 text-sm leading-relaxed text-slate-700 dark:bg-midnight/80 dark:text-slate-200">
                      {inq.message}
                    </p>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === "projects" && (
            <ProjectsManager
              token={token}
              projects={projects}
              onReload={() => loadAllData(token)}
              onNotify={notify}
            />
          )}

          {activeTab === "services" && (
            <ServicesManager
              token={token}
              services={services}
              onReload={() => loadAllData(token)}
              onNotify={notify}
            />
          )}

          {activeTab === "blog" && (
            <BlogManager
              token={token}
              posts={posts}
              onReload={() => loadAllData(token)}
              onNotify={notify}
            />
          )}

          {activeTab === "team" && (
            <TeamManager
              token={token}
              team={team}
              onReload={() => loadAllData(token)}
              onNotify={notify}
            />
          )}

          {activeTab === "company" && (
            <form onSubmit={handleSaveCompany} className="surface-card space-y-5 p-6">
              <div>
                <h2 className="font-display text-xl font-bold text-midnight dark:text-white">
                  Company Information &amp; Placeholders
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Update public contact placeholders, tagline, mission, vision, and social URLs.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { key: "company_name", label: "Company Name" },
                  { key: "tagline", label: "Brand Tagline" },
                  { key: "contact_email", label: "Official Email" },
                  { key: "contact_phone", label: "Phone Number" },
                  { key: "office_address", label: "Business Address" },
                  { key: "linkedin_url", label: "LinkedIn URL" },
                  { key: "instagram_url", label: "Instagram URL" },
                  { key: "github_url", label: "GitHub URL" },
                ].map((field) => (
                  <div key={field.key}>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                      {field.label}
                    </label>
                    <input
                      value={companySettings[field.key] ?? ""}
                      onChange={(e) =>
                        setCompanySettings({
                          ...companySettings,
                          [field.key]: e.target.value,
                        })
                      }
                      className="mt-1 w-full rounded-xl border border-midnight/15 bg-softgray/60 px-3.5 py-2.5 text-sm text-midnight focus:border-electric focus:outline-none dark:border-white/15 dark:bg-midnight/80 dark:text-white"
                    />
                  </div>
                ))}
              </div>
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                  Hero Description
                </label>
                <textarea
                  rows={2}
                  value={companySettings.hero_description ?? ""}
                  onChange={(e) =>
                    setCompanySettings({
                      ...companySettings,
                      hero_description: e.target.value,
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-midnight/15 bg-softgray/60 px-3.5 py-2.5 text-sm text-midnight focus:border-electric focus:outline-none dark:border-white/15 dark:bg-midnight/80 dark:text-white"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                    Mission Statement
                  </label>
                  <textarea
                    rows={3}
                    value={companySettings.mission ?? ""}
                    onChange={(e) =>
                      setCompanySettings({
                        ...companySettings,
                        mission: e.target.value,
                      })
                    }
                    className="mt-1 w-full rounded-xl border border-midnight/15 bg-softgray/60 px-3.5 py-2.5 text-sm text-midnight focus:border-electric focus:outline-none dark:border-white/15 dark:bg-midnight/80 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                    Vision Statement
                  </label>
                  <textarea
                    rows={3}
                    value={companySettings.vision ?? ""}
                    onChange={(e) =>
                      setCompanySettings({
                        ...companySettings,
                        vision: e.target.value,
                      })
                    }
                    className="mt-1 w-full rounded-xl border border-midnight/15 bg-softgray/60 px-3.5 py-2.5 text-sm text-midnight focus:border-electric focus:outline-none dark:border-white/15 dark:bg-midnight/80 dark:text-white"
                  />
                </div>
              </div>
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-electric px-5 py-2.5 text-xs font-semibold text-white hover:bg-blue-700"
                >
                  <Save className="h-4 w-4" />
                  Save Company Information
                </button>
              </div>
            </form>
          )}

          {activeTab === "media" && (
            <div className="space-y-6">
              <div className="surface-card flex flex-wrap items-center justify-between gap-4 p-6">
                <div>
                  <h2 className="font-display text-xl font-bold text-midnight dark:text-white">
                    Media &amp; Asset Uploads
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Upload PNG, JPG, WebP, or SVG assets (up to 5 MB) for projects, blog posts, or team cards.
                  </p>
                </div>
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-electric px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-700">
                  <Upload className="h-4 w-4" />
                  Upload Image
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml"
                    onChange={handleFileUpload}
                    className="sr-only"
                  />
                </label>
              </div>

              {mediaAssets.length === 0 ? (
                <div className="surface-card p-8 text-center text-sm text-slate-500 dark:text-slate-400">
                  No uploaded assets yet.
                </div>
              ) : (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {mediaAssets.map((asset) => (
                    <div key={asset.id} className="surface-card overflow-hidden p-4">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={asset.url}
                        alt={asset.original_name}
                        className="h-40 w-full rounded-xl bg-midnight object-cover"
                      />
                      <p className="mt-3 truncate text-xs font-semibold text-midnight dark:text-white">
                        {asset.original_name}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        {(asset.size_bytes / 1024).toFixed(1)} KB
                      </p>
                      <div className="mt-3 flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard?.writeText(asset.url);
                            notify("Asset URL copied to clipboard.");
                          }}
                          className="inline-flex items-center gap-1 rounded-lg border border-midnight/15 px-2.5 py-1.5 text-xs font-medium text-midnight hover:border-electric dark:border-white/15 dark:text-white"
                        >
                          <Copy className="h-3.5 w-3.5" />
                          Copy URL
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteMedia(asset.id)}
                          className="inline-flex items-center gap-1 rounded-lg border border-red-500/20 px-2.5 py-1.5 text-xs font-medium text-red-600 hover:bg-red-500/10 dark:text-red-400"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
