/**
 * Site-wide contact + social details.
 * ⇩ A real client edits this one file to update every footer/contact panel.
 */
export const SITE = {
  name: "Kaptured",
  tagline: "Photography & videography studio",
  serviceArea: "Based in Cape Town — available for travel",
  email: "hello@kaptured.studio",
  phoneDisplay: "+27 71 732 8142",
  phoneE164: "+27717328142",
  // wa.me expects the number with no +, spaces or dashes
  whatsapp: "27717328142",
  instagram: "https://www.instagram.com/kaptured.web",
  facebook: "https://facebook.com/kaptured.studio",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/contact", label: "Contact" },
] as const;
