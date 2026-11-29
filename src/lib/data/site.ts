export interface NavItem {
  label: string;
  href: string;
}

export interface SocialChannel {
  name: "LinkedIn" | "Instagram" | "GitHub";
  href: string | null;
  handlePlaceholder: string;
}

export const SITE_CONFIG = {
  name: "TRIORRA TECHNOLOGIES",
  shortName: "TRIORRA",
  tagline: "Three Minds. One Vision. Infinite Possibilities.",
  heroHeadline: "Engineering Intelligent Systems for the Next Era of Enterprise.",
  heroDescription:
    "We unite applied artificial intelligence, machine learning, and full-cycle software engineering to architect resilient, scalable systems for global enterprises.",
  description:
    "TRIORRA TECHNOLOGIES is an enterprise technology company specializing in Artificial Intelligence, Machine Learning, Custom Software Development, Enterprise IT Solutions, and Digital Innovation.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  contactEmail:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL ||
    "contact@triorra-placeholder.example",
  contactPhone:
    process.env.NEXT_PUBLIC_CONTACT_PHONE ||
    "+00 (000) 000-0000 (Placeholder)",
  locationPlaceholder:
    process.env.NEXT_PUBLIC_LOCATION ||
    "Global Remote & Enterprise Engineering Hubs (Placeholder)",
  copyrightYear: 2026,
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Services", href: "/#services" },
  { label: "About", href: "/#about" },
  { label: "Solutions", href: "/#solutions" },
  { label: "Process", href: "/#process" },
  { label: "Contact", href: "/#contact" },
];

export const ECOSYSTEM_LINKS: NavItem[] = [
  { label: "About Us", href: "/about" },
  { label: "Portfolio", href: "/projects" },
  { label: "Insights & Blog", href: "/blog" },
  { label: "Platform Roadmap", href: "/platform" },
];

export const SOCIAL_CHANNELS: SocialChannel[] = [
  {
    name: "LinkedIn",
    href: process.env.NEXT_PUBLIC_LINKEDIN_URL || null,
    handlePlaceholder: "linkedin.com/company/triorra-technologies (Pending)",
  },
  {
    name: "Instagram",
    href: process.env.NEXT_PUBLIC_INSTAGRAM_URL || null,
    handlePlaceholder: "@triorratechnologies (Pending)",
  },
  {
    name: "GitHub",
    href: process.env.NEXT_PUBLIC_GITHUB_URL || null,
    handlePlaceholder: "github.com/triorra-technologies (Pending)",
  },
];
