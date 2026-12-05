import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { TriorraLogo } from "@/components/brand/TriorraLogo";
import { SITE_CONFIG } from "@/lib/data/site";
import { NewsletterForm } from "./NewsletterForm";

export function Footer() {
  return (
    <footer className="border-t border-ivory/10 bg-abyss text-ivory">
      <div className="container-page pb-10 pt-16 lg:pt-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Lockup + Tagline */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center"
              aria-label="TRIORRA TECHNOLOGIES Home"
            >
              <TriorraLogo size="md" variant="dark" />
            </Link>

            <p className="mt-5 max-w-sm text-xs font-medium uppercase tracking-[0.16em] text-silver/70">
              {SITE_CONFIG.tagline}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-silver/80">
              Enterprise artificial intelligence, machine learning, and resilient software
              engineering built by three complementary minds united as one vision.
            </p>

            {/* Newsletter Updates */}
            <div className="mt-7 max-w-sm border-t border-ivory/10 pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ivory/90">
                Engineering Dispatch
              </p>
              <NewsletterForm />
            </div>
          </div>

          {/* Company Column */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-silver/60">
              Company
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {[
                { label: "About Us", href: "/about" },
                { label: "Solutions & Portfolio", href: "/projects" },
                { label: "Insights & Blog", href: "/blog" },
                { label: "Platform Roadmap", href: "/platform" },
                { label: "Contact Us", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1 text-silver/80 transition-colors hover:text-ivory"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Capabilities Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-silver/60">
              Capabilities
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {[
                { label: "Artificial Intelligence & ML", href: "/services#ai-ml" },
                { label: "Software Engineering", href: "/services#custom-software" },
                { label: "Enterprise IT & Cloud", href: "/services#cloud-it" },
                { label: "SaaS & Digital Innovation", href: "/services#saas-development" },
                { label: "Technology Stack", href: "/technologies" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1 text-silver/80 transition-colors hover:text-ivory"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Admin Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-silver/60">
              Legal &amp; Governance
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {[
                { label: "Privacy Policy", href: "/privacy-policy" },
                { label: "Terms & Conditions", href: "/terms-and-conditions" },
                { label: "Admin Portal", href: "/admin" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1 text-silver/80 transition-colors hover:text-ivory"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-6 border-l border-cyan-400/50 pl-4 text-xs text-silver/80">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ivory">
                Direct Contact
              </p>
              <p className="mt-1.5 break-all font-mono text-[11px] text-silver">
                {SITE_CONFIG.contactEmail}
              </p>
              <p className="mt-1 text-[11px] text-silver/65">
                {SITE_CONFIG.locationPlaceholder}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-ivory/10 pt-6 text-xs text-silver/60 sm:flex-row sm:items-center">
          <p>
            &copy; {SITE_CONFIG.copyrightYear} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <p className="text-[11px] uppercase tracking-[0.16em] text-silver/50">
            Three Minds. One Vision. Infinite Possibilities.
          </p>
        </div>

        {/* Oversized Editorial TRIORRA Background Badging */}
        <div
          aria-hidden="true"
          className="mt-8 select-none overflow-hidden border-t border-ivory/[0.06] pt-4 text-center"
        >
          <p className="font-display text-[clamp(2.5rem,9.5vw,8.25rem)] font-extrabold leading-[0.85] tracking-[-0.04em] text-ivory/[0.035]">
            TRIORRA
          </p>
        </div>
      </div>
    </footer>
  );
}
