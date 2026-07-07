/**
 * Site-wide contact + social details.
 * ⇩ A real client edits this one file to update every footer/contact panel.
 */
export const SITE = {
  name: "Kaptured",
  tagline: "Photography & videography studio",
  serviceArea: "Based in Cape Town — available for travel",
  email: "hello@kaptured.studio",
  phoneDisplay: "+27 82 000 0000",
  phoneE164: "+27820000000",
  // wa.me expects the number with no +, spaces or dashes
  whatsapp: "27820000000",
  instagram: "https://instagram.com/kaptured.studio",
  facebook: "https://facebook.com/kaptured.studio",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/contact", label: "Contact" },
] as const;
