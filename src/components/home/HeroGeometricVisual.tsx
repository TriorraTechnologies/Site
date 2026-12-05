"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { TriorraMark } from "@/components/brand/TriorraLogo";

const TRIAD_VALUES = [
  {
    id: "design",
    title: "Design",
    subtitle: "UI/UX & Brand Craft",
    detail: "Thoughtful, responsive interfaces crafted around your brand and users.",
    accent: "#0EA5C6",
  },
  {
    id: "engineering",
    title: "Engineering",
    subtitle: "Web, Apps & Systems",
    detail: "Fast, reliable websites, custom software, and scalable cloud backends.",
    accent: "#1B56D9",
  },
  {
    id: "growth",
    title: "Delivery",
    subtitle: "Speed & Long-Term Value",
    detail: "SEO-ready, maintainable digital products built to launch cleanly and grow.",
    accent: "#B8BFC9",
  },
] as const;

/**
 * Restrained architectural triad geometry representing Three Minds uniting
 * around One Vision, anchored by the official TRIORRA mark and three core values.
 */
export function HeroGeometricVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
    stiffness: 140,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 140,
    damping: 24,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const activeValue = TRIAD_VALUES[activeIndex];

  return (
    <div className="mx-auto flex w-full max-w-[440px] flex-col items-center select-none">
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative flex aspect-square w-full items-center justify-center"
        style={{ perspective: 1200 }}
      >
        <motion.div
          style={
            prefersReduced
              ? undefined
              : { rotateX, rotateY, transformStyle: "preserve-3d" }
          }
          className="relative flex h-full w-full items-center justify-center"
        >
          <svg
            viewBox="0 0 420 420"
            className="relative z-10 h-full w-full"
            style={{ transform: "translateZ(20px)" }}
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="triad-stroke"
                x1="80"
                y1="70"
                x2="340"
                y2="330"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#0EA5C6" />
                <stop offset="55%" stopColor="#1B56D9" />
                <stop offset="100%" stopColor="#B8BFC9" />
              </linearGradient>
            </defs>

            {/* Subtle outer architectural circle */}
            <circle
              cx="210"
              cy="210"
              r="168"
              fill="none"
              stroke="rgba(247, 246, 242, 0.08)"
              strokeWidth="1"
            />

            {/* Outer structural hairline triangle */}
            <polygon
              points="210,70 334,284 86,284"
              fill="none"
              stroke="rgba(184, 191, 201, 0.18)"
              strokeWidth="1"
            />

            {/* Subtle faceted planes */}
            <polygon points="210,88 318,272 210,210" fill="rgba(14, 165, 198, 0.05)" />
            <polygon points="318,272 102,272 210,210" fill="rgba(27, 86, 217, 0.07)" />
            <polygon points="102,272 210,88 210,210" fill="rgba(247, 246, 242, 0.025)" />

            {/* Primary triad connecting the three pillars */}
            <motion.polygon
              points="210,88 318,272 102,272"
              fill="none"
              stroke="url(#triad-stroke)"
              strokeWidth="1.75"
              initial={prefersReduced ? undefined : { pathLength: 0, opacity: 0.35 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Converging axis lines */}
            <line
              x1="210"
              y1="88"
              x2="210"
              y2="210"
              stroke="rgba(14, 165, 198, 0.35)"
              strokeWidth="1"
            />
            <line
              x1="318"
              y1="272"
              x2="210"
              y2="210"
              stroke="rgba(27, 86, 217, 0.4)"
              strokeWidth="1"
            />
            <line
              x1="102"
              y1="272"
              x2="210"
              y2="210"
              stroke="rgba(184, 191, 201, 0.3)"
              strokeWidth="1"
            />

            {/* Vertex Nodes */}
            <circle
              cx="210"
              cy="88"
              r={activeIndex === 0 ? 7.5 : 5.5}
              fill="#111318"
              stroke="#0EA5C6"
              strokeWidth="2"
            />
            <circle
              cx="318"
              cy="272"
              r={activeIndex === 1 ? 7.5 : 5.5}
              fill="#111318"
              stroke="#1B56D9"
              strokeWidth="2"
            />
            <circle
              cx="102"
              cy="272"
              r={activeIndex === 2 ? 7.5 : 5.5}
              fill="#111318"
              stroke="#B8BFC9"
              strokeWidth="2"
            />

            {/* Center Core */}
            <circle
              cx="210"
              cy="210"
              r="32"
              fill="#171A21"
              stroke="rgba(247, 246, 242, 0.14)"
              strokeWidth="1"
            />
          </svg>

          {/* Centered Official Brand Mark */}
          <div
            className="pointer-events-none absolute z-20 flex items-center justify-center"
            style={{ transform: "translateZ(36px)" }}
          >
            <TriorraMark size={36} />
          </div>

          {/* Vertex 1: Design (Top) */}
          <button
            type="button"
            onMouseEnter={() => setActiveIndex(0)}
            onClick={() => setActiveIndex(0)}
            className={`absolute left-1/2 top-4 z-30 -translate-x-1/2 px-2 py-1 text-center transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400 ${
              activeIndex === 0 ? "text-cyan-400" : "text-ivory/80 hover:text-cyan-400"
            }`}
            style={{ transform: "translate(-50%, 0) translateZ(42px)" }}
          >
            <span className="block font-display text-xs font-bold tracking-wide sm:text-[13px]">
              Design
            </span>
            <span className="block text-[10px] font-medium text-silver/65">
              UI/UX &amp; Brand Craft
            </span>
          </button>

          {/* Vertex 2: Engineering (Bottom Right) */}
          <button
            type="button"
            onMouseEnter={() => setActiveIndex(1)}
            onClick={() => setActiveIndex(1)}
            className={`absolute bottom-12 right-5 z-30 px-2 py-1 text-right transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400 sm:bottom-14 sm:right-7 ${
              activeIndex === 1 ? "text-ivory" : "text-ivory/75 hover:text-ivory"
            }`}
            style={{ transform: "translateZ(42px)" }}
          >
            <span className="block font-display text-xs font-bold tracking-wide sm:text-[13px]">
              Engineering
            </span>
            <span className="block text-[10px] font-medium text-silver/65">
              Web, Apps &amp; Systems
            </span>
          </button>

          {/* Vertex 3: Delivery (Bottom Left) */}
          <button
            type="button"
            onMouseEnter={() => setActiveIndex(2)}
            onClick={() => setActiveIndex(2)}
            className={`absolute bottom-12 left-5 z-30 px-2 py-1 text-left transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400 sm:bottom-14 sm:left-7 ${
              activeIndex === 2 ? "text-ivory" : "text-ivory/75 hover:text-ivory"
            }`}
            style={{ transform: "translateZ(42px)" }}
          >
            <span className="block font-display text-xs font-bold tracking-wide sm:text-[13px]">
              Delivery
            </span>
            <span className="block text-[10px] font-medium text-silver/65">
              Speed &amp; Long-Term Value
            </span>
          </button>
        </motion.div>
      </div>

      {/* Subtle Active Value Caption */}
      <div className="mt-1 w-full border-t border-ivory/10 pt-3 text-center">
        <p className="text-xs leading-relaxed text-silver/80">
          <span className="font-semibold text-ivory">{activeValue.title}:</span>{" "}
          {activeValue.detail}
        </p>
      </div>
    </div>
  );
}
