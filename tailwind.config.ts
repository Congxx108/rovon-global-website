import type { Config } from "tailwindcss";

const config: Config = {
  future: {
    hoverOnlyWhenSupported: true,
  },
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/content/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "Times New Roman", "serif"],
        sans: ["var(--font-archivo)", "system-ui", "-apple-system", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        // Locked Banner-Matched Crisp Matte Obsidian Palette (NEVER shift to warm brown/taupe)
        obsidian: {
          DEFAULT: "#0B0D10",
          surface: "#12151B",
          elevated: "#191E27",
        },
        stone: {
          gallery: "#F4F2ED",
          plinth: "#EAE6DE",
        },
        champagne: {
          DEFAULT: "#E8D6B0",
          hover: "#F2E5C9",
          dim: "#B9A682",
        },
        ink: {
          dark: "#0B0D10",
          muted: "#525A66",
          inactive: "#666B73",
          light: "#F5F7FA",
          secondary: "#A7B0BC",
          meta: "#7A8391",
        },
      },
      transitionTimingFunction: {
        precision: "cubic-bezier(0.22, 1, 0.36, 1)",
        ui: "cubic-bezier(0.2, 0, 0, 1)",
      },
      transitionDuration: {
        250: "250ms",
        350: "350ms",
      },
      maxWidth: {
        editorial: "1320px",
      },
      letterSpacing: {
        display: "-0.008em",
        heading: "-0.006em",
      },
    },
  },
  plugins: [],
};

export default config;
