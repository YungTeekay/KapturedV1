import { Inter, Playfair_Display } from "next/font/google";

/**
 * Fonts loaded via next/font/google (self-hosted, no runtime @import).
 * display: "swap" is the next/font default — we intentionally don't override it.
 * Each exposes a CSS variable consumed by styles/globals.css design tokens.
 */
export const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

export const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});
