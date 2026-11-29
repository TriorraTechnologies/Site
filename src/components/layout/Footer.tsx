import Link from "next/link";
import { TriorraLogo } from "@/components/brand/TriorraLogo";
import { SITE_CONFIG } from "@/lib/data/site";
import { NewsletterForm } from "./NewsletterForm";

export function Footer() {
  return (
    <footer className="border-t border-silver/15 bg-midnight text-white">
      <div className="container-page py-14 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Lockup + Tagline */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center" aria-label="TRIORRA TECHNOLOGIES Home">
              <TriorraLogo size="md" variant="dark" />
            </Link>

            <p className="mt-4 max-w-sm text-xs font-semibold uppercase tracking-[0.16em] text-cyan-400">
              {SITE_CONFIG.tagline}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-silver/80">
              Enterprise artificial intelligence, machine learning, and resilient software
              engineering built by three complementary minds united as one vision.
            </p>

            {/* Newsletter Updates */}
            <div className="mt-6 max-w-sm">
              <p className="text-xs font-semibold uppercase tracking-widest text-white">
                Engineering Dispatch
              </p>
              <NewsletterForm />
            </div>
          </div>

          {/* Company Column */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-semibold uppercase tracking-widest text-silver">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="text-silver/80 transition-colors hover:text-cyan-400">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-silver/80 transition-colors hover:text-cyan-400">
                  Solutions &amp; Portfolio
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-silver/80 transition-colors hover:text-cyan-400">
                  Insights &amp; Blog
                </Link>
              </li>
              <li>
                <Link href="/platform" className="text-silver/80 transition-colors hover:text-cyan-400">
                  Platform Roadmap
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-silver/80 transition-colors hover:text-cyan-400">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Capabilities Column */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-semibold uppercase tracking-widest text-silver">
              Capabilities
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/services#ai-ml" className="text-silver/80 transition-colors hover:text-cyan-400">
                  Artificial Intelligence &amp; ML
                </Link>
              </li>
              <li>
                <Link href="/services#custom-software" className="text-silver/80 transition-colors hover:text-cyan-400">
                  Software Engineering
                </Link>
              </li>
              <li>
                <Link href="/services#cloud-it" className="text-silver/80 transition-colors hover:text-cyan-400">
                  Enterprise IT &amp; Cloud
                </Link>
              </li>
              <li>
                <Link href="/services#saas-development" className="text-silver/80 transition-colors hover:text-cyan-400">
                  SaaS &amp; Digital Innovation
                </Link>
              </li>
              <li>
                <Link href="/technologies" className="text-silver/80 transition-colors hover:text-cyan-400">
                  Technology Stack
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Admin Column */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-semibold uppercase tracking-widest text-silver">
              Legal &amp; Governance
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/privacy-policy" className="text-silver/80 transition-colors hover:text-cyan-400">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-and-conditions" className="text-silver/80 transition-colors hover:text-cyan-400">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/admin" className="text-silver/80 transition-colors hover:text-cyan-400">
                  Admin Portal
                </Link>
              </li>
            </ul>
            <div className="mt-6 rounded-xl border border-silver/15 bg-white/[0.03] p-3.5 text-xs text-silver/80">
              <p className="font-semibold text-white">Direct Contact</p>
              <p className="mt-1 break-all font-mono text-[11px] text-cyan-400">
                {SITE_CONFIG.contactEmail}
              </p>
              <p className="mt-1 text-[11px] text-silver/70">
                {SITE_CONFIG.locationPlaceholder}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-silver/15 pt-6 text-xs text-silver/70 sm:flex-row sm:items-center">
          <p>
            &copy; {SITE_CONFIG.copyrightYear} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <p className="tracking-wider uppercase text-silver/60">
            Three Minds. One Vision. Infinite Possibilities.
          </p>
        </div>
      </div>
    </footer>
  );
}
