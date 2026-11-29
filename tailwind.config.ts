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
        midnight: "#101B35",
        abyss: "#0B1220",
        navy: "#101B35",
        electric: "#2563EB",
        silver: "#C5CEDA",
        cyan: {
          DEFAULT: "#00D4FF",
          400: "#00D4FF",
          500: "#00B8E6",
        },
        softgray: "#F5F7FB",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Sora", "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px -10px rgba(37, 99, 235, 0.4)",
        "glow-cyan": "0 0 36px -10px rgba(0, 212, 255, 0.35)",
        card: "0 1px 3px 0 rgba(16, 27, 53, 0.06), 0 12px 32px -12px rgba(16, 27, 53, 0.08)",
      },
      backgroundImage: {
        "grid-dark":
          "linear-gradient(to right, rgba(197,206,218,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(197,206,218,0.06) 1px, transparent 1px)",
        "grid-light":
          "linear-gradient(to right, rgba(16,27,53,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,27,53,0.045) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};

export default config;
