"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { TriorraMark } from "@/components/brand/TriorraLogo";

/**
 * Interactive 3D-perspective geometric triad / node mesh using #2563EB, #00D4FF,
 * and #C5CEDA lines representing Three Minds uniting around One Vision.
 */
export function HeroGeometricVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    stiffness: 160,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 160,
    damping: 22,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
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

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto flex aspect-square w-full max-w-[460px] items-center justify-center select-none"
      style={{ perspective: 1100 }}
      aria-hidden="true"
    >
      {/* Subtle Electric Blue & Cyan glow */}
      <div className="absolute inset-8 rounded-full bg-gradient-to-tr from-electric/30 via-cyan-400/20 to-transparent blur-3xl" />

      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative flex h-full w-full items-center justify-center"
      >
        {/* Outer rotating precision ring */}
        <motion.svg
          viewBox="0 0 420 420"
          className="absolute inset-0 h-full w-full"
          style={{ transform: "translateZ(-24px)" }}
          animate={{ rotate: 360 }}
          transition={{ duration: 64, repeat: Infinity, ease: "linear" }}
        >
          <circle
            cx="210"
            cy="210"
            r="192"
            fill="none"
            stroke="url(#triad-ring-grad)"
            strokeWidth="1.2"
            strokeDasharray="6 10"
          />
          <circle
            cx="210"
            cy="210"
            r="168"
            fill="none"
            stroke="rgba(197, 206, 218, 0.16)"
            strokeWidth="1"
          />
          <defs>
            <linearGradient id="triad-ring-grad" x1="0" y1="0" x2="420" y2="420">
              <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.65" />
              <stop offset="50%" stopColor="#2563EB" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#C5CEDA" stopOpacity="0.45" />
            </linearGradient>
          </defs>
        </motion.svg>

        {/* Counter-rotating orbital nodes */}
        <motion.svg
          viewBox="0 0 420 420"
          className="absolute inset-0 h-full w-full"
          style={{ transform: "translateZ(10px)" }}
          animate={{ rotate: -360 }}
          transition={{ duration: 92, repeat: Infinity, ease: "linear" }}
        >
          <circle
            cx="210"
            cy="210"
            r="146"
            fill="none"
            stroke="rgba(197, 206, 218, 0.18)"
            strokeWidth="1"
          />
          <circle cx="210" cy="64" r="5" fill="#00D4FF" />
          <circle cx="336" cy="283" r="5" fill="#2563EB" />
          <circle cx="84" cy="283" r="5" fill="#C5CEDA" />
        </motion.svg>

        {/* Architectural Triad Node Mesh */}
        <svg
          viewBox="0 0 420 420"
          className="relative z-10 h-full w-full"
          style={{ transform: "translateZ(26px)" }}
        >
          <defs>
            <linearGradient id="triad-stroke" x1="80" y1="70" x2="340" y2="330" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00D4FF" />
              <stop offset="50%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#C5CEDA" />
            </linearGradient>
          </defs>

          {/* Outer structural metallic silver triangle */}
          <polygon
            points="210,56 350,298 70,298"
            fill="none"
            stroke="rgba(197, 206, 218, 0.28)"
            strokeWidth="1"
          />

          {/* Three faceted planes meeting at core */}
          <polygon points="210,72 332,286 210,210" fill="rgba(0, 212, 255, 0.08)" />
          <polygon points="332,286 88,286 210,210" fill="rgba(37, 99, 235, 0.12)" />
          <polygon points="88,286 210,72 210,210" fill="rgba(197, 206, 218, 0.05)" />

          {/* Primary triad connecting the three pillars */}
          <motion.polygon
            points="210,72 332,286 88,286"
            fill="none"
            stroke="url(#triad-stroke)"
            strokeWidth="1.8"
            initial={{ pathLength: 0, opacity: 0.4 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          />

          {/* Converging vectors to center core */}
          <line x1="210" y1="72" x2="210" y2="210" stroke="#00D4FF" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="4 4" />
          <line x1="332" y1="286" x2="210" y2="210" stroke="#2563EB" strokeOpacity="0.55" strokeWidth="1.2" strokeDasharray="4 4" />
          <line x1="88" y1="286" x2="210" y2="210" stroke="#C5CEDA" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="4 4" />

          {/* Vertex nodes */}
          <circle cx="210" cy="72" r="5" fill="#00D4FF" />
          <circle cx="332" cy="286" r="5" fill="#2563EB" />
          <circle cx="88" cy="286" r="5" fill="#C5CEDA" />
        </svg>

        {/* Center Unified Core */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          style={{ transform: "translateZ(50px)" }}
          className="surface-glass absolute z-20 flex h-28 w-28 items-center justify-center rounded-3xl border border-silver/25 shadow-glow-cyan"
        >
          <TriorraMark size={64} />
        </motion.div>

        {/* Three Pillar Labels */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          style={{ transform: "translateZ(64px)" }}
          className="surface-glass absolute top-4 left-1/2 z-20 -translate-x-1/2 rounded-full border border-cyan-400/30 px-3.5 py-1.5 text-[11px] font-semibold tracking-widest text-cyan-400 shadow-lg"
        >
          01. INTELLIGENCE
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.42, duration: 0.5 }}
          style={{ transform: "translateZ(64px)" }}
          className="surface-glass absolute bottom-12 left-0 z-20 rounded-full border border-silver/25 px-3.5 py-1.5 text-[11px] font-semibold tracking-widest text-white shadow-lg sm:left-2"
        >
          02. PRECISION
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.54, duration: 0.5 }}
          style={{ transform: "translateZ(64px)" }}
          className="surface-glass absolute bottom-12 right-0 z-20 rounded-full border border-electric/40 px-3.5 py-1.5 text-[11px] font-semibold tracking-widest text-white shadow-lg sm:right-2"
        >
          03. VELOCITY
        </motion.div>
      </motion.div>
    </div>
  );
}
