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
        brand: {
          purple: {
            deep: "#3B075B",
            dark: "#26043D",
            soft: "#EEE9F5",
            night: "#1A022B",
            surface: "#2D0647",
          },
          gold: {
            elegant: "#D5A52E",
            soft: "#E8C66B",
            light: "#F7EDD1",
            dark: "#A37C1C",
          },
          ivory: "#FAF8F0",
          charcoal: "#292630",
          muted: "#77717D",
          lightGray: "#F1EFF3",
          success: "#27845C",
          error: "#C64B50",
        },
      },
      fontFamily: {
        arabic: ["'Alexandria'", "'IBM Plex Sans Arabic'", "'Noto Sans Arabic'", "sans-serif"],
        latin: ["'Inter'", "'Manrope'", "system-ui", "sans-serif"],
      },
      boxShadow: {
        subtle: "0 1px 3px 0 rgba(41, 38, 48, 0.05), 0 1px 2px -1px rgba(41, 38, 48, 0.05)",
        card: "0 4px 20px -2px rgba(59, 7, 91, 0.06), 0 2px 6px -2px rgba(59, 7, 91, 0.04)",
        elevated: "0 12px 32px -4px rgba(59, 7, 91, 0.12), 0 4px 12px -2px rgba(59, 7, 91, 0.06)",
        goldGlow: "0 0 20px -3px rgba(213, 165, 46, 0.25)",
      },
    },
  },
  plugins: [],
};

export default config;
