import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    screens: {
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px"
    },
    extend: {
      colors: {
        apple: {
          gray: "#f5f5f7",
          dark: "#1d1d1f",
          muted: "#86868b",
          blue: "#2997ff",
          green: "#34c759",
          orange: "#ff9500",
          red: "#ff3b30",
          purple: "#af52de"
        },
        section: {
          slate: "#e2e8f0",
          emerald: "#d1fae5",
          amber: "#fef3c7",
          indigo: "#e0e7ff",
          rose: "#ffe4e6",
          teal: "#ccfbf1",
          red: "#fee2e2",
          blue: "#dbeafe"
        },
        line: "#e5e5ea"
      },
      spacing: {
        editorial: "8rem",
        "gutter-sm": "1.5rem",
        "gutter-md": "2.5rem",
        "gutter-lg": "4rem",
        "section-gap": "8rem"
      },
      maxWidth: {
        "editorial-reading": "72ch",
        "editorial-shell": "1440px"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-manrope)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "SFMono-Regular", "monospace"]
      },
      borderRadius: {
        editorial: "1rem"
      },
      boxShadow: {
        intelligence: "0 4px 24px rgba(0, 0, 0, 0.04)",
        hover: "0 10px 40px rgba(0, 0, 0, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
