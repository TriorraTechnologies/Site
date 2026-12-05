"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

/**
 * Precision editorial cursor for desktop fine-pointer devices.
 * Reads `data-cursor` attributes on interactive elements (e.g. "VIEW", "EXPLORE").
 */
export function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [active, setActive] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const ringX = useSpring(rawX, { stiffness: 320, damping: 28, mass: 0.4 });
  const ringY = useSpring(rawY, { stiffness: 320, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (prefersReduced || typeof window === "undefined") return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest("[data-cursor]") as HTMLElement | null;
      const interactiveEl = target?.closest("a, button, [role='button']");

      if (cursorEl) {
        setLabel(cursorEl.getAttribute("data-cursor"));
        setActive(true);
      } else if (interactiveEl) {
        setLabel(null);
        setActive(true);
      } else {
        setLabel(null);
        setActive(false);
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [prefersReduced, rawX, rawY, visible]);

  if (!enabled || prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[95] hidden lg:block"
    >
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible ? 1 : 0,
          width: label ? 76 : active ? 42 : 24,
          height: label ? 76 : active ? 42 : 24,
          backgroundColor: label
            ? "rgba(0, 212, 255, 0.92)"
            : active
              ? "rgba(37, 99, 235, 0.12)"
              : "rgba(0, 0, 0, 0)",
          borderColor: label
            ? "rgba(0, 212, 255, 1)"
            : active
              ? "rgba(0, 212, 255, 0.8)"
              : "rgba(197, 206, 218, 0.55)",
        }}
        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center justify-center rounded-full border mix-blend-normal"
      >
        {label ? (
          <span className="font-mono text-[10px] font-bold tracking-[0.18em] text-abyss">
            {label}
          </span>
        ) : (
          <span
            className={`h-1.5 w-1.5 rounded-full transition-transform duration-150 ${
              active ? "scale-0" : "scale-100 bg-cyan-400"
            }`}
          />
        )}
      </motion.div>
    </div>
  );
}
