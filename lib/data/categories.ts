/**
 * The four Kaptured service lines — the single source of truth used across
 * nav, portfolio filters, the services section and the contact form.
 * Change these in one place and the whole site stays consistent.
 */
export const CATEGORIES = [
  { slug: "events", label: "Events" },
  { slug: "real-estate", label: "Real Estate" },
  { slug: "matric-graduations", label: "Matric Dances & Graduations" },
  { slug: "aerial-drone", label: "Aerial / Drone" },
] as const;

export type CategorySlug = (typeof CATEGORIES)[number]["slug"];

export const CATEGORY_LABELS: Record<CategorySlug, string> = CATEGORIES.reduce(
  (acc, c) => ({ ...acc, [c.slug]: c.label }),
  {} as Record<CategorySlug, string>,
);

/** Contact-form options: the four lines plus a low-pressure escape hatch. */
export const SERVICE_OPTIONS = [
  ...CATEGORIES.map((c) => ({ value: c.slug, label: c.label })),
  { value: "not-sure", label: "Not sure yet" },
] as const;
