import type { TechIconId } from "@/lib/data/technologies";

export function TechIcon({
  id,
  className = "h-7 w-7",
}: {
  id: TechIconId;
  className?: string;
}) {
  switch (id) {
    case "react":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="2.6" fill="#00D4FF" />
          <ellipse cx="16" cy="16" rx="12" ry="4.6" stroke="#00D4FF" strokeWidth="1.6" />
          <ellipse cx="16" cy="16" rx="12" ry="4.6" transform="rotate(60 16 16)" stroke="#00D4FF" strokeWidth="1.6" />
          <ellipse cx="16" cy="16" rx="12" ry="4.6" transform="rotate(120 16 16)" stroke="#00D4FF" strokeWidth="1.6" />
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="12.5" className="fill-midnight dark:fill-white" />
          <path d="M11.5 21V11L22 23.5" className="stroke-white dark:stroke-midnight" strokeWidth="2" strokeLinecap="round" />
          <path d="M20.5 11V17" className="stroke-white dark:stroke-midnight" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <rect x="4" y="4" width="24" height="24" rx="5" fill="#F7DF1E" />
          <text x="11" y="23" fill="#0B1220" fontSize="11.5" fontWeight="800" fontFamily="sans-serif">JS</text>
        </svg>
      );
    case "typescript":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <rect x="4" y="4" width="24" height="24" rx="5" fill="#2563EB" />
          <text x="10.5" y="23" fill="#FFFFFF" fontSize="11.5" fontWeight="800" fontFamily="sans-serif">TS</text>
        </svg>
      );
    case "tailwindcss":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path
            d="M16 9C12.5 9 10.3 10.8 9.5 14.3C10.7 12.6 12.1 12 13.7 12.4C14.6 12.6 15.2 13.3 15.9 14C17 15.1 18.3 16.4 21 16.4C24.5 16.4 26.7 14.6 27.5 11.1C26.3 12.8 24.9 13.4 23.3 13C22.4 12.8 21.8 12.1 21.1 11.4C20 10.3 18.7 9 16 9ZM11 16.6C7.5 16.6 5.3 18.4 4.5 21.9C5.7 20.2 7.1 19.6 8.7 20C9.6 20.2 10.2 20.9 10.9 21.6C12 22.7 13.3 24 16 24C19.5 24 21.7 22.2 22.5 18.7C21.3 20.4 19.9 21 18.3 20.6C17.4 20.4 16.8 19.7 16.1 19C15 17.9 13.7 16.6 11 16.6Z"
            fill="#00D4FF"
          />
        </svg>
      );
    case "python":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path d="M15.8 5C11.2 5 11.6 7 11.6 7V9.5H16V10.5H9.6C9.6 10.5 6 10.1 6 15.4C6 20.7 9.1 20.4 9.1 20.4H11V17.7C11 17.7 10.9 14.7 14 14.7H18.4C18.4 14.7 21 14.7 21 12.2V7.7C21 7.7 21.4 5 15.8 5Z" fill="#2563EB" />
          <path d="M16.2 27C20.8 27 20.4 25 20.4 25V22.5H16V21.5H22.4C22.4 21.5 26 21.9 26 16.6C26 11.3 22.9 11.6 22.9 11.6H21V14.3C21 14.3 21.1 17.3 18 17.3H13.6C13.6 17.3 11 17.3 11 19.8V24.3C11 24.3 10.6 27 16.2 27Z" fill="#00D4FF" />
          <circle cx="13.5" cy="7.5" r="1" fill="#FFFFFF" />
          <circle cx="18.5" cy="24.5" r="1" fill="#0B1220" />
        </svg>
      );
    case "fastapi":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="12.5" fill="#0D9488" />
          <path d="M17.2 8.5L11.5 17H16L14.8 23.5L20.5 15H16L17.2 8.5Z" fill="#FFFFFF" />
        </svg>
      );
    case "nodejs":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path d="M16 4L26.5 10V22L16 28L5.5 22V10L16 4Z" stroke="#22C55E" strokeWidth="2" fill="#22C55E" fillOpacity="0.14" />
          <text x="10.2" y="19.5" fill="#22C55E" fontSize="9.5" fontWeight="800" fontFamily="sans-serif">JS</text>
        </svg>
      );
    case "php":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <ellipse cx="16" cy="16" rx="13" ry="8.5" fill="#6366F1" fillOpacity="0.18" stroke="#6366F1" strokeWidth="1.8" />
          <text x="7.5" y="19.2" fill="#6366F1" fontSize="9.2" fontWeight="800" fontFamily="sans-serif">PHP</text>
        </svg>
      );
    case "scikitlearn":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <circle cx="12.5" cy="16" r="6.5" fill="#F97316" fillOpacity="0.85" />
          <circle cx="20.5" cy="14" r="5" fill="#00D4FF" fillOpacity="0.85" />
          <path d="M10 23H22" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "pytorch":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path d="M22.5 10.5C25.5 13.5 25.5 18.5 22.5 21.5C19.5 24.5 14.5 24.5 11.5 21.5C8.5 18.5 8.5 13.5 11.5 10.5L16 6V10" stroke="#EE4C2C" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="20.5" cy="8.5" r="1.8" fill="#EE4C2C" />
        </svg>
      );
    case "tensorflow":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path d="M16 5L26 10.8V15L19 11V26L16 27.6V5Z" fill="#FF6F00" />
          <path d="M16 5L6 10.8V15L13 11V26L16 27.6V5Z" fill="#FFA000" />
          <path d="M19 15.5L23 17.8V21.3L19 19V15.5Z" fill="#FF6F00" />
        </svg>
      );
    case "ollama":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <rect x="6" y="7" width="20" height="18" rx="9" stroke="#00D4FF" strokeWidth="2" fill="#2563EB" fillOpacity="0.12" />
          <circle cx="12.5" cy="15.5" r="1.6" fill="#00D4FF" />
          <circle cx="19.5" cy="15.5" r="1.6" fill="#00D4FF" />
          <path d="M13 19.8C14.5 21 17.5 21 19 19.8" stroke="#00D4FF" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "postgresql":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <ellipse cx="16" cy="10" rx="9" ry="4" stroke="#2563EB" strokeWidth="2" fill="#2563EB" fillOpacity="0.15" />
          <path d="M7 10V22C7 24.2 11 26 16 26C21 26 25 24.2 25 22V10" stroke="#2563EB" strokeWidth="2" />
          <path d="M7 16C7 18.2 11 20 16 20C21 20 25 18.2 25 16" stroke="#00D4FF" strokeWidth="1.8" />
        </svg>
      );
    case "mysql":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path d="M6 21C9 15 13.5 10 20 10C23.5 10 25.5 12 26 14.5C23.5 14 21.5 14.5 20 16.5C22.5 16.5 24.5 18 25 21H20.5C19 18.8 16.5 18 14 18.8C12 19.4 10.5 20.5 9.5 21.8L6 21Z" stroke="#00D4FF" strokeWidth="1.8" fill="#00D4FF" fillOpacity="0.14" />
        </svg>
      );
    case "mongodb":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path d="M16 4.5C16 4.5 22 10.8 22 17.5C22 22 19.2 25.3 16 26.8C12.8 25.3 10 22 10 17.5C10 10.8 16 4.5 16 4.5Z" fill="#22C55E" fillOpacity="0.2" stroke="#22C55E" strokeWidth="2" />
          <path d="M16 9V27.5" stroke="#22C55E" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "redis":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <polygon points="16,6 27,11.5 16,17 5,11.5" fill="#EF4444" fillOpacity="0.85" />
          <path d="M5 16.5L16 22L27 16.5" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M5 21L16 26.5L27 21" stroke="#F87171" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "docker":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <rect x="8" y="13" width="4" height="3.5" rx="0.6" fill="#0EA5E9" />
          <rect x="13" y="13" width="4" height="3.5" rx="0.6" fill="#0EA5E9" />
          <rect x="18" y="13" width="4" height="3.5" rx="0.6" fill="#0EA5E9" />
          <rect x="13" y="8.5" width="4" height="3.5" rx="0.6" fill="#00D4FF" />
          <path d="M5 18H24.5C26 18 27.5 17 28 15.5C27.2 15 26 15 25.2 15.5C24.5 18.5 22.5 23 15 23C8.5 23 5.8 20.2 5 18Z" fill="#2563EB" />
        </svg>
      );
    case "kubernetes":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <polygon points="16,4 26,9.5 28,20.5 20.5,27.5 11.5,27.5 4,20.5 6,9.5" stroke="#2563EB" strokeWidth="2" fill="#2563EB" fillOpacity="0.16" />
          <circle cx="16" cy="16.5" r="4" stroke="#00D4FF" strokeWidth="2" />
          <path d="M16 9V12.5M16 20.5V24M10 13L12.8 14.8M19.2 18.2L22 20M22 13L19.2 14.8M12.8 18.2L10 20" stroke="#00D4FF" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "aws":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path d="M9.5 20H22.5C25 20 26.8 18.3 26.8 16C26.8 13.9 25.2 12.2 23.1 12C22.4 8.8 19.6 6.5 16.2 6.5C12.4 6.5 9.3 9.4 9 13.1C6.8 13.5 5.2 15.2 5.2 17.4C5.2 19 7 20 9.5 20Z" stroke="#00D4FF" strokeWidth="2" fill="#2563EB" fillOpacity="0.14" />
          <path d="M8 23.5C12.5 26 19.5 26 24 23.5" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "githubactions":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <circle cx="10" cy="10" r="3.5" stroke="#2563EB" strokeWidth="2" />
          <circle cx="22" cy="10" r="3.5" stroke="#00D4FF" strokeWidth="2" />
          <circle cx="16" cy="22" r="3.5" stroke="#2563EB" strokeWidth="2" fill="#2563EB" fillOpacity="0.2" />
          <path d="M13.5 10H18.5M11.8 13L14.3 19M20.2 13L17.7 19" stroke="#64748B" strokeWidth="1.8" />
        </svg>
      );
    case "nginx":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <polygon points="16,4.5 26,10.2 26,21.8 16,27.5 6,21.8 6,10.2" fill="#10B981" fillOpacity="0.18" stroke="#10B981" strokeWidth="2" />
          <path d="M11.5 20.5V11.5L20.5 20.5V11.5" stroke="#10B981" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "git":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <rect x="6" y="16" width="14" height="14" rx="2.5" transform="rotate(-45 6 16)" stroke="#F97316" strokeWidth="2" fill="#F97316" fillOpacity="0.14" />
          <circle cx="16" cy="11.5" r="2" fill="#F97316" />
          <circle cx="16" cy="20.5" r="2" fill="#F97316" />
          <circle cx="20.5" cy="16" r="2" fill="#F97316" />
          <path d="M16 13.5V18.5M17.5 13L19.5 15" stroke="#F97316" strokeWidth="1.7" />
        </svg>
      );
    case "github":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path
            d="M16 5C9.92 5 5 10.05 5 16.28C5 21.26 8.15 25.49 12.52 26.98C13.07 27.08 13.27 26.74 13.27 26.44C13.27 26.18 13.26 25.3 13.26 24.35C10.5 24.87 9.79 23.66 9.57 23.02C9.44 22.7 8.9 21.71 8.43 21.44C8.05 21.23 7.5 20.72 8.42 20.7C9.29 20.69 9.91 21.52 10.12 21.86C11.12 23.58 12.72 23.09 13.36 22.8C13.46 22.06 13.75 21.57 14.07 21.28C11.62 21 9.05 20.03 9.05 15.71C9.05 14.49 9.48 13.48 10.18 12.7C10.07 12.41 9.69 11.24 10.29 9.68C10.29 9.68 11.22 9.38 13.31 10.83C14.19 10.58 15.13 10.46 16.06 10.46C16.99 10.46 17.93 10.58 18.81 10.83C20.9 9.37 21.83 9.68 21.83 9.68C22.43 11.24 22.05 12.41 21.94 12.7C22.64 13.48 23.07 14.48 23.07 15.71C23.07 20.04 20.49 21 18.04 21.28C18.45 21.63 18.8 22.31 18.8 23.38C18.8 24.9 18.79 26.12 18.79 26.44C18.79 26.74 18.99 27.09 19.55 26.98C23.85 25.49 27 21.26 27 16.28C27 10.05 22.08 5 16 5Z"
            className="fill-midnight dark:fill-white"
          />
        </svg>
      );
    case "figma":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path d="M12 6H16V12.5H12C10.2 12.5 8.7 11 8.7 9.25C8.7 7.45 10.2 6 12 6Z" fill="#F24E1E" />
          <path d="M16 6H20C21.8 6 23.3 7.45 23.3 9.25C23.3 11 21.8 12.5 20 12.5H16V6Z" fill="#FF7262" />
          <path d="M12 12.5H16V19H12C10.2 19 8.7 17.55 8.7 15.75C8.7 13.95 10.2 12.5 12 12.5Z" fill="#A259FF" />
          <circle cx="19.6" cy="15.75" r="3.25" fill="#1ABCFE" />
          <path d="M12 19H16V22.75C16 24.55 14.55 26 12.75 26C10.95 26 9.5 24.55 9.5 22.75C9.5 20.95 10.2 19 12 19Z" fill="#0ACF83" />
        </svg>
      );
    case "openapi":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="11" stroke="#22C55E" strokeWidth="2" fill="#22C55E" fillOpacity="0.12" />
          <path d="M12 11.5C10.5 11.5 10.5 15 9 16C10.5 17 10.5 20.5 12 20.5M20 11.5C21.5 11.5 21.5 15 23 16C21.5 17 21.5 20.5 20 20.5" stroke="#22C55E" strokeWidth="2" strokeLinecap="round" />
          <circle cx="16" cy="16" r="1.5" fill="#00D4FF" />
        </svg>
      );
    case "linux":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <rect x="5" y="6" width="22" height="20" rx="4" stroke="#64748B" strokeWidth="1.8" fill="#0F172A" />
          <path d="M10 13L14 16L10 19" stroke="#00D4FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M16 19H22" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
}
