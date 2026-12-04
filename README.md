# Huffaz Caterers — Next.js rebuild

A premium dark editorial redesign of the original Huffaz Caterers one-page website, rebuilt with Next.js App Router, React, TypeScript, Framer Motion and Three.js via React Three Fiber.

**Live demo:** https://huffaz-caterers.vercel.app — ⚠️ as of 2026-12-04 this URL returns a Vercel 404 page, so the deployment is currently down. The Vercel project needs to be reconnected to this repository and redeployed (see "Known limitations" below). The site itself is a standard Next.js app and runs locally with the commands below.

**Source:** https://github.com/Hafiz-arman-sheikh/HUFFAZ-CATERERS

## Features

- Menu section with 10 dishes and food photography
- Three catering packages with per-head pricing (Economy Rs. 350, Wedding Special Rs. 400, VIP Royal Feast Rs. 550)
- Event cost estimator — guest count × per-head rate, with an instant total
- Animated hero with a Three.js smoke effect, scroll animations (Framer Motion) and a responsive mobile menu
- Contact/footer section and a quote call-to-action

## Tech stack

Next.js 15 (App Router) · React 19 · TypeScript · Framer Motion · Three.js via React Three Fiber (`@react-three/fiber`) · lucide-react icons · plain CSS (`src/app/globals.css`)

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm start
```

No build step or environment variables are required. There is no backend: bookings go through the quote link (see below), and the estimator is a front-end calculation only.

## Project structure

| Path | Purpose |
| --- | --- |
| `src/app/page.tsx` | The whole one-page site (hero, menu, packages, estimator, footer) |
| `src/app/layout.tsx`, `src/app/globals.css` | Page metadata and all styling |
| `src/components/SmokeCanvas.tsx` | Three.js smoke effect rendered over the hero |
| `public/images/` | Logo and food photography used by the Next.js site |
| `index.html` | The original static one-page site, kept for reference (the Next.js app does not use it) |
| `logo/` | Duplicate copy of the same images as `public/images/` (kept because the original `index.html` references it) |
| `package.json` | Scripts and dependencies |

## Preserved assets and content

- Original logo and food photography are in `public/images/`.
- Original menu names/descriptions and three package names/items are retained.
- Package rates use the visible per-head prices in the original page: Economy Rs. 350, Wedding Special Rs. 400, VIP Royal Feast Rs. 550.

## Calculator correction

The original select values were `1200`, `1850`, and `2600`, while the displayed package rates were Rs. 350, Rs. 400 and Rs. 550. This caused the calculator to show incorrect totals (for example, 200 Wedding Special guests showed Rs. 370,000). The rebuilt calculator uses the displayed per-head rates as the actual calculation values: `guest count × per-head rate`. For 200 guests the expected estimates are Rs. 70,000, Rs. 80,000 and Rs. 110,000 respectively.

## Known limitations — please read before publishing

- **Live demo is down (2026-12-04):** https://huffaz-caterers.vercel.app returns a Vercel 404. The repository is fine; the Vercel project must be reconnected to this repo (or redeployed) from the Vercel dashboard. That step needs the Vercel account owner — it cannot be fixed from GitHub alone.
- **No real contact details yet:** the footer says "Contact details to be confirmed" and the quote button opens WhatsApp (`wa.me`) with a prefilled message but no phone number, so it will not route to the business until the verified WhatsApp number is added. Update the contact details in `src/app/page.tsx` (and the legacy `index.html`) once confirmed. The Instagram link points to the business profile `https://www.instagram.com/huffaz_caterers/`.
- **Food estimate is not a final quotation;** staffing, delivery, crockery, taxes and other service charges are not included because the original project does not define those rules.
- **Duplicate images:** `logo/` and `public/images/` contain the same 12 images (including a 6.2 MB `biyani.jpg`), which roughly doubles the repository size. They are both kept for now because the legacy `index.html` reads from `logo/`; a clean-up would need the legacy file updated or removed first.
- **Hero/closing backgrounds are stock photos** (Unsplash) rather than the business's own venue photos; the dish photos are the business's own images.

## Developer

[Hafiz Arman Sheikh](https://github.com/Hafiz-arman-sheikh)
