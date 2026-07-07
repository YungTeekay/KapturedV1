import type { CategorySlug } from "./categories";

export interface PortfolioItem {
  id: string;
  title: string;
  category: CategorySlug;
  /**
   * Placeholder imagery via picsum.photos (royalty-free, reliable for review).
   * ⇩ A real client swaps these URLs for their own shots — this file is the
   * only place that needs to change. Keep width/height accurate to avoid CLS.
   */
  imageUrl: string;
  alt: string;
  width: number;
  height: number;
  /** Surfaced in the Home "Selected work" grid when true. */
  featured?: boolean;
}

// Helper keeps the array below readable and aspect-ratios honest.
const img = (seed: string, w: number, h: number) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;

export const PORTFOLIO: PortfolioItem[] = [
  // ── Events ──────────────────────────────────────────────────────────────
  {
    id: "ev-01",
    title: "Golden Hour Birthday",
    category: "events",
    imageUrl: img("kaptured-ev-01", 1200, 1500),
    alt: "Guests gathered around a candlelit table at an evening celebration",
    width: 1200,
    height: 1500,
    featured: true,
  },
  {
    id: "ev-02",
    title: "The First Dance",
    category: "events",
    imageUrl: img("kaptured-ev-02", 1400, 933),
    alt: "A couple dancing under warm string lights at a private function",
    width: 1400,
    height: 933,
  },
  {
    id: "ev-03",
    title: "Candid Toast",
    category: "events",
    imageUrl: img("kaptured-ev-03", 1200, 1600),
    alt: "A friend raising a glass mid-speech during a social gathering",
    width: 1200,
    height: 1600,
  },
  {
    id: "ev-04",
    title: "After Dark",
    category: "events",
    imageUrl: img("kaptured-ev-04", 1400, 1050),
    alt: "Guests laughing together on a low-lit terrace at night",
    width: 1400,
    height: 1050,
    featured: true,
  },

  // ── Real Estate ─────────────────────────────────────────────────────────
  {
    id: "re-01",
    title: "North-Facing Living",
    category: "real-estate",
    imageUrl: img("kaptured-re-01", 1600, 1067),
    alt: "Sunlit open-plan living room with clean modern furnishings",
    width: 1600,
    height: 1067,
    featured: true,
  },
  {
    id: "re-02",
    title: "Quiet Kitchen",
    category: "real-estate",
    imageUrl: img("kaptured-re-02", 1200, 1500),
    alt: "Minimal kitchen interior with stone counters and soft daylight",
    width: 1200,
    height: 1500,
  },
  {
    id: "re-03",
    title: "Street Frontage",
    category: "real-estate",
    imageUrl: img("kaptured-re-03", 1500, 1000),
    alt: "Exterior of a contemporary home photographed at dusk",
    width: 1500,
    height: 1000,
  },
  {
    id: "re-04",
    title: "The Landing",
    category: "real-estate",
    imageUrl: img("kaptured-re-04", 1200, 1400),
    alt: "Staircase and upper landing with a hairline of natural light",
    width: 1200,
    height: 1400,
    featured: true,
  },

  // ── Matric Dances & Graduations ──────────────────────────────────────────
  {
    id: "mg-01",
    title: "Before the Dance",
    category: "matric-graduations",
    imageUrl: img("kaptured-mg-01", 1200, 1600),
    alt: "A student in formalwear photographed in soft window light",
    width: 1200,
    height: 1600,
    featured: true,
  },
  {
    id: "mg-02",
    title: "The Walk",
    category: "matric-graduations",
    imageUrl: img("kaptured-mg-02", 1400, 933),
    alt: "Graduate crossing the stage in cap and gown",
    width: 1400,
    height: 933,
  },
  {
    id: "mg-03",
    title: "Held Moment",
    category: "matric-graduations",
    imageUrl: img("kaptured-mg-03", 1200, 1500),
    alt: "Graduate holding their certificate, framed against a plain wall",
    width: 1200,
    height: 1500,
    featured: true,
  },
  {
    id: "mg-04",
    title: "Arrival",
    category: "matric-graduations",
    imageUrl: img("kaptured-mg-04", 1500, 1000),
    alt: "A matric couple arriving at their farewell in evening dress",
    width: 1500,
    height: 1000,
  },

  // ── Aerial / Drone ───────────────────────────────────────────────────────
  {
    id: "ad-01",
    title: "Coast Road",
    category: "aerial-drone",
    imageUrl: img("kaptured-ad-01", 1600, 1067),
    alt: "Aerial view of a winding coastal road from directly above",
    width: 1600,
    height: 1067,
    featured: true,
  },
  {
    id: "ad-02",
    title: "Estate From Above",
    category: "aerial-drone",
    imageUrl: img("kaptured-ad-02", 1400, 1050),
    alt: "Drone photograph of a property and its grounds from height",
    width: 1400,
    height: 1050,
  },
  {
    id: "ad-03",
    title: "Fields at First Light",
    category: "aerial-drone",
    imageUrl: img("kaptured-ad-03", 1600, 1000),
    alt: "Aerial landscape of patterned farmland in early morning light",
    width: 1600,
    height: 1000,
    featured: true,
  },
  {
    id: "ad-04",
    title: "Shoreline",
    category: "aerial-drone",
    imageUrl: img("kaptured-ad-04", 1200, 1500),
    alt: "Top-down drone image where sand meets breaking water",
    width: 1200,
    height: 1500,
  },
];

/** Filter helper used by the portfolio grid. */
export function getPortfolio(category?: CategorySlug): PortfolioItem[] {
  if (!category) return PORTFOLIO;
  return PORTFOLIO.filter((item) => item.category === category);
}

/** Curated highlights for the Home page "Selected work" section. */
export function getFeatured(): PortfolioItem[] {
  return PORTFOLIO.filter((item) => item.featured);
}
