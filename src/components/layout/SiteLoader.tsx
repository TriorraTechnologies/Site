"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TriorraMark } from "@/components/brand/TriorraLogo";

/**
 * Minimal studio intro curtain:
 * Brief, understated entrance featuring the official TRIORRA mark.
 * Respects `prefers-reduced-motion` and dismisses on click or Escape.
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
    }, 680);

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
            transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
          }}
          onClick={() => setVisible(false)}
          role="status"
          aria-live="polite"
          aria-label="Loading TRIORRA TECHNOLOGIES"
          className="fixed inset-0 z-[120] flex cursor-pointer flex-col items-center justify-center bg-abyss px-6 text-ivory select-none"
        >
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center text-center"
          >
            <TriorraMark size={44} />
            <p className="mt-4 font-display text-xs font-semibold uppercase tracking-[0.26em] text-ivory/85">
              TRIORRA TECHNOLOGIES
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
