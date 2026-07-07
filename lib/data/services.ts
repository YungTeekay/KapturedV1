import type { CategorySlug } from "./categories";

export interface Service {
  slug: CategorySlug;
  title: string;
  copy: string;
  imageUrl: string;
  alt: string;
}

/**
 * The four service lines as shown in the Home "Services" strip.
 * Each links through to the matching portfolio filter (/portfolio?category=slug).
 * Placeholder copy — swap wording and imagery here later.
 */
export const SERVICES: Service[] = [
  {
    slug: "events",
    title: "Events",
    copy: "Birthdays and social evenings, covered quietly. The room as it actually felt, not as it was posed.",
    imageUrl: "https://picsum.photos/seed/kaptured-svc-events/1200/1500",
    alt: "A warm, low-lit social event in progress",
  },
  {
    slug: "real-estate",
    title: "Real Estate",
    copy: "Property photography and walkthroughs that let a space breathe — light, proportion and calm.",
    imageUrl: "https://picsum.photos/seed/kaptured-svc-realestate/1200/1500",
    alt: "A bright, well-composed interior of a modern home",
  },
  {
    slug: "matric-graduations",
    title: "Matric Dances & Graduations",
    copy: "Farewells and graduations — the nerves, the walk, the quiet pride. Kept for later.",
    imageUrl: "https://picsum.photos/seed/kaptured-svc-matric/1200/1500",
    alt: "A graduate in cap and gown in soft natural light",
  },
  {
    slug: "aerial-drone",
    title: "Aerial / Drone",
    copy: "A higher vantage for any shoot — coastline, estate or event — added where it earns its place.",
    imageUrl: "https://picsum.photos/seed/kaptured-svc-aerial/1200/1500",
    alt: "An aerial view of landscape and coastline from above",
  },
];
