export interface AdminUser {
  id: string;
  email: string;
  full_name: string;
  role: string;
}

export interface AdminStats {
  total_projects: number;
  published_projects: number;
  total_services: number;
  total_blog_posts: number;
  published_blog_posts: number;
  total_team_members: number;
  total_inquiries: number;
  new_inquiries: number;
  total_media_assets: number;
}

export interface AdminProject {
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
  visual_type:
    | "neural-ops"
    | "multi-tenant"
    | "commerce-core"
    | "field-sync"
    | "workflow-mesh"
    | "vision-qc";
  image_url: string | null;
  live_demo_url: string | null;
  github_url: string | null;
  is_published: boolean;
  sort_order: number;
}

export interface AdminService {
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
  sort_order: number;
  is_featured: boolean;
  is_published: boolean;
}

export interface AdminBlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  cover_image_url: string | null;
  author_label: string;
  status: "draft" | "published";
  published_at: string | null;
}

export interface AdminTeamMember {
  id: string;
  slot_label: string;
  name: string;
  role: string;
  pillar: string;
  photo_url: string;
  bio: string;
  is_founder: boolean;
  sort_order: number;
}

export interface AdminInquiry {
  id: string;
  full_name: string;
  email: string;
  company_name: string | null;
  service_required: string;
  project_budget: string | null;
  message: string;
  ip_address: string | null;
  status: "new" | "in_review" | "responded" | "archived";
  admin_notes: string | null;
  created_at: string;
}

export interface AdminMediaAsset {
  id: string;
  filename: string;
  original_name: string;
  content_type: string;
  size_bytes: number;
  url: string;
  created_at: string;
}

export async function adminFetch<T>(
  path: string,
  token: string,
  options: RequestInit = {}
): Promise<T> {
  const headers = new Headers(options.headers || {});
  headers.set("Authorization", `Bearer ${token}`);
  if (
    options.body &&
    !(options.body instanceof FormData) &&
    !headers.has("Content-Type")
  ) {
    headers.set("Content-Type", "application/json");
  }

  const res = await fetch(`/api/cms${path}`, {
    ...options,
    headers,
  });

  if (res.status === 204) {
    return undefined as T;
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.detail || data.message || `Request failed (${res.status})`);
  }
  return data as T;
}

export function splitLines(input: string): string[] {
  return input
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

export function splitComma(input: string): string[] {
  return input
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}
