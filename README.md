# Kaptured — marketing site

A Next.js 14 (App Router) marketing site for **Kaptured**, a small photography &
videography studio. Design language: "quiet luxury" — warm monochrome, a single
muted-bronze accent, generous whitespace, restrained motion.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

Deploys to Vercel with zero extra config.

## Stack

- Next.js 14 App Router + TypeScript
- Tailwind CSS (design tokens as CSS variables in `styles/globals.css`)
- Framer Motion (scroll reveals, parallax, route fade — all respect `prefers-reduced-motion`)
- `next/font/google` (Playfair Display + Inter)
- `next/image` for all imagery; Lucide React for icons

## Where a real client swaps content (the only files that matter)

| Want to change…            | Edit                          |
| -------------------------- | ----------------------------- |
| Portfolio images/items     | `lib/data/portfolio.ts`       |
| Services strip copy/images | `lib/data/services.ts`        |
| Testimonials               | `lib/data/testimonials.ts`    |
| Email / phone / socials    | `lib/data/site.ts`            |
| Service lines (categories) | `lib/data/categories.ts`      |
| Colors / fonts (tokens)    | `styles/globals.css`          |
| Hero image or video        | `components/Hero.tsx` (marked SWAPPABLE) |

Placeholder imagery uses [picsum.photos](https://picsum.photos) (royalty-free).
Real photos drop straight into `lib/data/*.ts`; update `images.remotePatterns`
in `next.config.js` for the new host (or use local files in `public/`).

## Contact form

Submits to `app/api/contact/route.ts`, which is **stubbed** (logs + returns ok).
A `// TO GO LIVE` comment marks where to plug in an email provider (e.g. Resend).
