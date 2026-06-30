# Quality Biz Chem — Corporate Website

A premium, award-tier marketing site for **Quality Biz Chem India Pvt. Ltd.**, an international agrochemical exporter (est. 2010, Mumbai). Built to communicate trust, scale, quality and global reach — Financial Times / annual-report gravitas, not a generic template.

## Tech stack

- **Next.js 14** (App Router) + **TypeScript** (strict)
- **Tailwind CSS** — custom design system (navy + teal + agricultural green + champagne gold on warm ivory/ink neutrals)
- **GSAP + ScrollTrigger** — scroll choreography, timeline & world-map arc draws
- **Framer Motion** — entrance reveals, staggers, modals
- **Lenis** — buttery smooth scroll, synced to the GSAP ticker
- **next/font** — Fraunces (serif headings), Plus Jakarta Sans (body), Newsreader (editorial italic), JetBrains Mono (labels)

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts:

```bash
npm run build      # production build
npm run start      # serve the production build
npm run typecheck  # tsc --noEmit
```

## Project structure

```
src/
  app/            layout (fonts, SEO, JSON-LD, providers), page, globals.css, sitemap, robots
  lib/            data layer — site, products (all 55), media, awards, directors, highlights, gsap
  components/
    ui/           shared primitives — Section, Container, SectionHeading, Reveal,
                  MagneticButton, Icon, SmartImage, Counter, Lightbox, Marquee, Logo, Cursor
    providers/    SmoothScrollProvider (Lenis ↔ GSAP)
    sections/     Hero, About, Mission, WhyChooseUs, GlobalExport, Products,
                  Specialization, BoardOfDirectors, Achievements, Stats, Enquiry, Contact
    Preloader, Navbar, TopBar, WorldMap, ProductModal, Footer
```

## Content

All company facts, contacts, the full 55-product catalogue (Insecticides 23 · Fungicides 13 ·
Herbicides 8 · Fumigants 2 · Intermediates 9), awards, directors and copy live in `src/lib/`.
Edit once there and it updates everywhere.

## Notes & honest scope

- **Logo** — a refined placeholder wordmark/mark is used. Drop the official artwork into
  `public/logo.svg` (or replace the inline SVG in `src/components/ui/Logo.tsx`) for a zero-code swap.
- **Hero video** — hotlinked royalty-free footage with a high-quality poster + gradient fallback.
  For a full offline guarantee, self-host an MP4 and point `media.hero.videos` at it.
- **Imagery** — curated royalty-free photography (Unsplash/Pexels) with a built-in gradient
  fallback (`SmartImage`) so a slow/blocked CDN never breaks the layout.
- **Forms** — the Enquiry and newsletter forms validate and show success client-side. Wire them to
  an email/CRM endpoint to receive submissions.
- **Rodenticide & Surfactants** appear as categories (enquiry form / footer) but have no live
  product list yet — shown as "catalogue coming soon", with no fabricated products.
- **Best viewed** in a modern Chromium browser; honors `prefers-reduced-motion`.
