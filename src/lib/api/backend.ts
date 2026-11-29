import { DEMO_PROJECTS, type DemoProject } from "@/lib/data/projects";
import { DETAILED_SERVICES, type DetailedService } from "@/lib/data/services";
import { INITIAL_FOUNDERS, type FounderProfile } from "@/lib/data/about";
import { SITE_CONFIG } from "@/lib/data/site";

export interface BlogPostItem {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  coverImageUrl?: string | null;
  authorLabel: string;
  status: "draft" | "published";
  publishedAt?: string | null;
  createdAt?: string;
}

export interface CompanyInfo {
  companyName: string;
  tagline: string;
  heroHeadline: string;
  heroDescription: string;
  contactEmail: string;
  contactPhone: string;
  officeAddress: string;
  linkedinUrl: string;
  instagramUrl: string;
  githubUrl: string;
  mission: string;
  vision: string;
}

export const DEFAULT_BLOG_POSTS: BlogPostItem[] = [
  {
    id: "seed-1",
    slug: "three-minds-engineering-philosophy",
    title:
      "Three Minds, One Architecture: Why Cross-Disciplinary Founding Alignment Matters",
    excerpt:
      "How combining applied AI, human-centered product engineering, and resilient cloud infrastructure eliminates costly handoff gaps in modern software delivery.",
    content:
      "Modern enterprise software rarely fails because of a single isolated bug. More often, systems underperform when data engineering, user experience, and cloud operations are designed in separate silos.\n\nAt TRIORRA TECHNOLOGIES, our three-founder model was created specifically to close those gaps from day one. Every architecture review evaluates model reliability, interface clarity, and operational scalability together.\n\nBy treating AI pipelines, REST APIs, database schemas, and frontend workflows as one cohesive organism, teams ship cleaner products faster and retain full long-term ownership.",
    category: "Architecture",
    authorLabel: "TRIORRA Founding Engineering Team",
    status: "published",
    publishedAt: "2026-11-01T00:00:00Z",
  },
  {
    id: "seed-2",
    slug: "private-enterprise-ai-with-fastapi-and-postgresql",
    title:
      "Designing Private Enterprise AI Workflows with FastAPI and PostgreSQL",
    excerpt:
      "A practical blueprint for deploying citation-grounded retrieval and local LLM inference while keeping sensitive business data inside your controlled boundary.",
    content:
      "Organizations adopting artificial intelligence face a clear tension: teams want rapid natural-language access to internal knowledge, yet proprietary specifications and customer records cannot be exposed indiscriminately.\n\nCombining FastAPI's async Python ecosystem with PostgreSQL structured permissions and local or VPC-hosted inference engines enables deterministic access control alongside semantic retrieval.\n\nEvery response can be traced back to verified source chunks, latency metrics, and role-based audit logs—turning experimental AI prototypes into dependable business software.",
    category: "AI & ML",
    authorLabel: "TRIORRA AI Practice",
    status: "published",
    publishedAt: "2026-11-15T00:00:00Z",
  },
];

export function getBackendBaseUrl(): string {
  return (
    process.env.BACKEND_API_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    "http://127.0.0.1:8000"
  ).replace(/\/$/, "");
}

async function fetchFromBackend<T>(path: string): Promise<T | null> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 1500);
    const res = await fetch(`${getBackendBaseUrl()}${path}`, {
      cache: "no-store",
      signal: controller.signal,
    });
    clearTimeout(timeout);
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

interface BackendServiceDto {
  id: string;
  slug: string;
  title: string;
  short_label: string;
  icon_key: string;
  short_description: string;
  overview: string;
  capabilities: string[];
  technologies: string[];
  benefits: string[];
}

export async function getLiveServices(): Promise<DetailedService[]> {
  const data = await fetchFromBackend<BackendServiceDto[]>("/api/v1/services");
  if (!data || data.length === 0) return DETAILED_SERVICES;

  return data.map((s) => ({
    id: s.slug,
    slug: s.slug,
    title: s.title,
    shortLabel: s.short_label,
    icon: s.icon_key as DetailedService["icon"],
    shortDescription: s.short_description,
    overview: s.overview,
    capabilities: s.capabilities ?? [],
    technologies: s.technologies ?? [],
    benefits: s.benefits ?? [],
  }));
}

interface BackendProjectDto {
  id: string;
  slug: string;
  title: string;
  category: string;
  is_demonstration: boolean;
  summary: string;
  description: string;
  architecture_highlights: string[];
  technologies: string[];
  accent_color: "blue" | "cyan" | "indigo";
  visual_type: DemoProject["visualType"];
  image_url?: string | null;
  live_demo_url?: string | null;
  github_url?: string | null;
}

export async function getLiveProjects(): Promise<DemoProject[]> {
  const data = await fetchFromBackend<BackendProjectDto[]>("/api/v1/projects");
  if (!data || data.length === 0) return DEMO_PROJECTS;

  return data.map((p) => ({
    id: p.id,
    slug: p.slug,
    title: p.title,
    category: p.category,
    isDemonstration: p.is_demonstration,
    summary: p.summary,
    description: p.description,
    architectureHighlights: p.architecture_highlights ?? [],
    technologies: p.technologies ?? [],
    accentColor: p.accent_color || "blue",
    visualType: p.visual_type || "neural-ops",
    imageUrl: p.image_url ?? null,
    liveDemoUrl: p.live_demo_url ?? null,
    githubUrl: p.github_url ?? null,
  }));
}

export async function getLiveProjectBySlug(
  slug: string
): Promise<DemoProject | null> {
  const p = await fetchFromBackend<BackendProjectDto>(
    `/api/v1/projects/${encodeURIComponent(slug)}`
  );
  if (p) {
    return {
      id: p.id,
      slug: p.slug,
      title: p.title,
      category: p.category,
      isDemonstration: p.is_demonstration,
      summary: p.summary,
      description: p.description,
      architectureHighlights: p.architecture_highlights ?? [],
      technologies: p.technologies ?? [],
      accentColor: p.accent_color || "blue",
      visualType: p.visual_type || "neural-ops",
      imageUrl: p.image_url ?? null,
      liveDemoUrl: p.live_demo_url ?? null,
      githubUrl: p.github_url ?? null,
    };
  }
  return DEMO_PROJECTS.find((item) => item.slug === slug) ?? null;
}

interface BackendTeamDto {
  id: string;
  slot_label: string;
  name: string;
  role: string;
  pillar: string;
  photo_url: string;
  bio: string;
}

export async function getLiveTeam(): Promise<FounderProfile[]> {
  const data = await fetchFromBackend<BackendTeamDto[]>("/api/v1/team");
  if (!data || data.length === 0) return INITIAL_FOUNDERS;

  return data.map((m) => ({
    id: m.id,
    slotLabel: m.slot_label,
    name: m.name,
    role: m.role,
    pillar: m.pillar,
    photoUrl: m.photo_url,
    bio: m.bio,
  }));
}

interface BackendBlogDto {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  cover_image_url?: string | null;
  author_label: string;
  status: "draft" | "published";
  published_at?: string | null;
  created_at?: string;
}

export async function getLiveBlogPosts(): Promise<BlogPostItem[]> {
  const data = await fetchFromBackend<BackendBlogDto[]>("/api/v1/blog");
  if (!data || data.length === 0) return DEFAULT_BLOG_POSTS;

  return data.map((post) => ({
    id: post.id,
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    content: post.content,
    category: post.category,
    coverImageUrl: post.cover_image_url ?? null,
    authorLabel: post.author_label,
    status: post.status,
    publishedAt: post.published_at ?? null,
    createdAt: post.created_at,
  }));
}

export async function getLiveBlogPostBySlug(
  slug: string
): Promise<BlogPostItem | null> {
  const post = await fetchFromBackend<BackendBlogDto>(
    `/api/v1/blog/${encodeURIComponent(slug)}`
  );
  if (post) {
    return {
      id: post.id,
      slug: post.slug,
      title: post.title,
      excerpt: post.excerpt,
      content: post.content,
      category: post.category,
      coverImageUrl: post.cover_image_url ?? null,
      authorLabel: post.author_label,
      status: post.status,
      publishedAt: post.published_at ?? null,
      createdAt: post.created_at,
    };
  }
  return DEFAULT_BLOG_POSTS.find((item) => item.slug === slug) ?? null;
}

export async function getLiveCompanyInfo(): Promise<CompanyInfo> {
  const data = await fetchFromBackend<Record<string, string>>("/api/v1/company");
  return {
    companyName: data?.company_name || SITE_CONFIG.name,
    tagline: data?.tagline || SITE_CONFIG.tagline,
    heroHeadline: data?.hero_headline || SITE_CONFIG.heroHeadline,
    heroDescription: data?.hero_description || SITE_CONFIG.heroDescription,
    contactEmail: data?.contact_email || SITE_CONFIG.contactEmail,
    contactPhone: data?.contact_phone || SITE_CONFIG.contactPhone,
    officeAddress: data?.office_address || SITE_CONFIG.locationPlaceholder,
    linkedinUrl: data?.linkedin_url || process.env.NEXT_PUBLIC_LINKEDIN_URL || "",
    instagramUrl: data?.instagram_url || process.env.NEXT_PUBLIC_INSTAGRAM_URL || "",
    githubUrl: data?.github_url || process.env.NEXT_PUBLIC_GITHUB_URL || "",
    mission:
      data?.mission ||
      "To empower businesses through intelligent technology, innovative software and meaningful digital experiences.",
    vision:
      data?.vision ||
      "To become a globally recognized technology company creating impactful solutions for the future.",
  };
}
