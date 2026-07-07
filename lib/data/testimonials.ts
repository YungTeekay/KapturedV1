export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  /** What they booked, e.g. "Matric Farewell" — kept short and specific. */
  booked: string;
}

/** Understated social proof — no ratings, no badges. Swap copy later. */
export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    quote:
      "He was barely there all night, and yet somehow he caught every moment that mattered. The photos feel like the evening actually felt.",
    name: "Thabo",
    booked: "Matric Farewell",
  },
  {
    id: "t2",
    quote:
      "The house sold in a week. Buyers kept mentioning the photos. Calm, honest, and the light in every room looked exactly right.",
    name: "Lerato",
    booked: "Real Estate Listing",
  },
  {
    id: "t3",
    quote:
      "No fuss, no big production — just someone who clearly knew what he was doing. The drone footage of the venue was the part everyone talked about.",
    name: "Daniël",
    booked: "50th Birthday & Aerial",
  },
];
