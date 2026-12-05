import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Refined Charcoal, Warm Ivory & Architectural Cobalt system derived from TRIORRA mark
        abyss: "#111318",
        midnight: "#171A21",
        navy: "#1C2029",
        ivory: "#F7F6F2",
        stone: "#EFEDE7",
        electric: "#1B56D9",
        silver: "#B8BFC9",
        cyan: {
          DEFAULT: "#0EA5C6",
          400: "#0EA5C6",
          500: "#0B8CA8",
        },
        softgray: "#EFEDE7",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Sora", "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 10px 30px -12px rgba(27, 86, 217, 0.25)",
        "glow-cyan": "0 10px 28px -12px rgba(14, 165, 198, 0.22)",
        card: "0 1px 2px 0 rgba(17, 19, 24, 0.04), 0 8px 24px -12px rgba(17, 19, 24, 0.06)",
      },
      backgroundImage: {
        "grid-dark":
          "linear-gradient(to right, rgba(247,246,242,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(247,246,242,0.03) 1px, transparent 1px)",
        "grid-light":
          "linear-gradient(to right, rgba(17,19,24,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,19,24,0.035) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};

export default config;
