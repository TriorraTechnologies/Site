"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TriorraMark } from "@/components/brand/TriorraLogo";

/**
 * Executive site-load intro animation:
 * Plays smoothly on initial page load / refresh without blocking client-side navigation.
 * Respects `prefers-reduced-motion`.
 */
export function SiteLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      setVisible(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1250);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setVisible(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="triorra-site-loader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: -14,
            transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
          }}
          onClick={() => setVisible(false)}
          role="status"
          aria-live="polite"
          aria-label="Loading TRIORRA TECHNOLOGIES"
          className="fixed inset-0 z-[120] flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-midnight text-white select-none"
        >
          {/* Subtle Architectural Grid & Ambient Glow */}
          <div
            className="absolute inset-0 bg-grid-dark bg-[size:36px_36px] opacity-60"
            aria-hidden="true"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="absolute h-80 w-80 rounded-full bg-electric/25 blur-[110px]"
            aria-hidden="true"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 0.85, scale: 1.05 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="absolute h-56 w-56 rounded-full bg-cyan-400/20 blur-[90px]"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col items-center px-6 text-center">
            {/* Animated Triadic Frame + TRIORRA Mark */}
            <div className="relative flex h-32 w-32 items-center justify-center">
              <motion.svg
                viewBox="0 0 140 140"
                className="absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="loader-triad-grad" x1="0" y1="0" x2="140" y2="140">
                    <stop offset="0%" stopColor="#00D4FF" />
                    <stop offset="50%" stopColor="#2563EB" />
                    <stop offset="100%" stopColor="#C5CEDA" />
                  </linearGradient>
                </defs>
                <motion.polygon
                  points="70,12 126,108 14,108"
                  fill="none"
                  stroke="url(#loader-triad-grad)"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0, opacity: 0.3 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.circle
                  cx="70"
                  cy="12"
                  r="3.2"
                  fill="#00D4FF"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.15, duration: 0.3 }}
                />
                <motion.circle
                  cx="126"
                  cy="108"
                  r="3.2"
                  fill="#2563EB"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.25, duration: 0.3 }}
                />
                <motion.circle
                  cx="14"
                  cy="108"
                  r="3.2"
                  fill="#C5CEDA"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.35, duration: 0.3 }}
                />
              </motion.svg>

              <motion.div
                initial={{ scale: 0.78, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 flex h-16 w-16 items-center justify-center"
              >
                <TriorraMark size={54} />
              </motion.div>
            </div>

            {/* Wordmark Reveal */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 flex flex-col items-center"
            >
              <span className="font-display text-2xl font-bold tracking-[0.22em] text-white sm:text-3xl">
                TRIORRA
              </span>
              <span className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.42em] text-silver">
                TECHNOLOGIES
              </span>
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.38 }}
              className="mt-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-400"
            >
              Three Minds. One Vision. Infinite Possibilities.
            </motion.p>

            {/* Precision Progress Bar */}
            <div className="mt-6 h-[2px] w-48 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 0.95, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-electric via-cyan-400 to-electric"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
