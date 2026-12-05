"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { TriorraLogo } from "@/components/brand/TriorraLogo";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { NAV_ITEMS, SITE_CONFIG } from "@/lib/data/site";

const SECTION_IDS = ["services", "about", "process", "solutions", "contact"];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection(null);
      return;
    }

    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      Boolean
    ) as HTMLElement[];

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(`/#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.1, 0.3, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (pathname === "/" && href.startsWith("/#")) {
      return activeSection === href;
    }
    if (href.startsWith("/#")) return false;
    return href === "/" ? pathname === "/" : pathname.startsWith(href);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-colors duration-300 ${
          scrolled
            ? "border-b border-abyss/10 bg-ivory/95 backdrop-blur-md dark:border-ivory/10 dark:bg-abyss/95"
            : "border-b border-abyss/[0.07] bg-ivory/85 backdrop-blur-sm dark:border-ivory/[0.08] dark:bg-abyss/90"
        }`}
      >
        <div className="container-page flex items-center justify-between py-4">
          <Link
            href="/"
            aria-label="TRIORRA TECHNOLOGIES Home"
            className="flex items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric"
          >
            <TriorraLogo size="md" />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-7 lg:flex">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative py-1.5 text-[13px] font-medium tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric ${
                    active
                      ? "text-abyss dark:text-ivory"
                      : "text-slate-600 hover:text-abyss dark:text-silver/75 dark:hover:text-ivory"
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <motion.span
                      layoutId="navbar-active-underline"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-electric dark:bg-cyan-400"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-3 lg:flex">
            <ThemeToggle />
            <Link
              href="/#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-abyss px-5 py-2.5 text-[13px] font-semibold text-ivory transition-colors hover:bg-electric focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric focus-visible:ring-offset-2 dark:bg-ivory dark:text-abyss dark:hover:bg-cyan-400 dark:focus-visible:ring-offset-abyss"
            >
              <span>Start a Project</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-abyss/15 bg-white text-abyss transition-colors hover:border-electric focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric dark:border-ivory/15 dark:bg-midnight dark:text-ivory"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Editorial Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 top-[73px] z-40 flex flex-col justify-between overflow-y-auto bg-abyss px-6 py-8 text-ivory lg:hidden"
          >
            <nav
              aria-label="Mobile Navigation"
              className="flex flex-col divide-y divide-ivory/10"
            >
              {NAV_ITEMS.map((item, idx) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="group flex items-baseline justify-between py-5"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-silver/50">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-2xl font-bold tracking-tight text-ivory transition-colors group-hover:text-cyan-400">
                      {item.label}
                    </span>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 text-silver/50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-400"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </nav>

            <div className="mt-8 border-t border-ivory/10 pt-6">
              <Link
                href="/#contact"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-ivory px-6 py-3.5 text-sm font-semibold text-abyss transition-colors hover:bg-cyan-400"
              >
                Start a Project
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <p className="mt-5 text-center text-[11px] uppercase tracking-[0.18em] text-silver/55">
                {SITE_CONFIG.tagline}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
