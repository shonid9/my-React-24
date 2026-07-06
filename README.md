# TO SURVIVER — TOS

**The Only Survivor.**

The official brand experience for TO SURVIVER (TOS) — a clothing brand for the
ones who walked through hell and made it out anyway. Billionaires without a
title. Not sheep — leaders walking their own road, and taking people with them.

An awwwards-style, fully responsive single-page site built with the modern 2026
front-end stack: React 18 + Vite, Framer Motion for choreography, and Lenis for
weighted smooth scrolling.

## Features

- **Cinematic loader** — a counter races to 100 while the wordmark assembles,
  then five panels wipe upward to reveal the site.
- **Custom magnetic cursor** with contextual labels (desktop / fine-pointer only).
- **Kinetic hero** with scroll-driven parallax typography.
- **Scroll-reveal manifesto** — each word brightens as you read it.
- **Interactive creed** — the four pillars of who the brand is for.
- **3D-tilt collection grid** with drop-in product imagery.
- **Hazard-tape marquees**, live local clock, and an enlist / newsletter block.
- Fully responsive down to mobile, with `prefers-reduced-motion` support.

## Run it

```bash
npm install
npm run dev      # local dev server on http://localhost:3000
npm run build    # production build → /dist
npm run preview  # preview the production build
```

## Make it yours

All copy and product data live in **`src/data/content.js`** — edit it there, no
component changes required.

- **Real product photos:** add an `img` field to any entry in `PIECES`
  (e.g. `img: "/products/hoodie.jpg"`). When present it replaces the generated
  placeholder art. Drop the files in `public/`.
- **Instagram link / brand copy:** edit the `BRAND` object.
- **The creed, manifesto, marquee, and stats** are all arrays in the same file.

The newsletter form in `src/components/Join.jsx` is front-end only — wire the
`submit` handler to your email provider or backend when ready.

## Palette & type

Black `#0a0a0a` · Bone `#f4f1ea` · Signal red `#ff3b2f`.
Display: Anton · Body: Space Grotesk · Labels: Space Mono.
Tokens live at the top of `src/index.css`.
