import type { Config } from "tailwindcss";

/**
 * Design tokens live as CSS variables in styles/globals.css.
 * Tailwind references them here so components never hardcode hex values.
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "var(--color-ink)",
        "ink-soft": "var(--color-ink-soft)",
        bg: "var(--color-bg)",
        surface: "var(--color-surface)",
        border: "var(--color-border)",
        accent: "var(--color-accent)",
        "accent-soft": "var(--color-accent-soft)",
        destructive: "var(--color-destructive)",
      },
      fontFamily: {
        heading: "var(--font-heading)",
        sans: "var(--font-body)",
      },
      // Type scale: 14 / 16 / 18 / 24 / 32 / 48 / 64 / 88
      fontSize: {
        xs: ["0.875rem", { lineHeight: "1.6" }], // 14
        base: ["1rem", { lineHeight: "1.6" }], // 16
        lg: ["1.125rem", { lineHeight: "1.6" }], // 18
        "2xl": ["1.5rem", { lineHeight: "1.3" }], // 24
        "3xl": ["2rem", { lineHeight: "1.2" }], // 32
        "5xl": ["3rem", { lineHeight: "1.1" }], // 48
        "6xl": ["4rem", { lineHeight: "1.05" }], // 64
        "8xl": ["5.5rem", { lineHeight: "1.02" }], // 88
      },
      letterSpacing: {
        tightest: "-0.02em",
      },
      // 8px base spacing scale
      spacing: {
        "18": "4.5rem", // 72
        "22": "5.5rem", // 88
        "30": "7.5rem", // 120
      },
      maxWidth: {
        content: "1280px",
      },
      screens: {
        xs: "375px",
        // Tailwind defaults align with the brief: sm 640, md 768, lg 1024, xl 1280
        "2xl": "1440px",
      },
      transitionTimingFunction: {
        "out-soft": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      keyframes: {
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        shimmer: "shimmer 1.4s infinite",
      },
    },
  },
  plugins: [],
};

export default config;
