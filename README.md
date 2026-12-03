# Huffaz Caterers — Next.js rebuild

A premium dark editorial redesign of the original Huffaz Caterers one-page website, rebuilt with Next.js App Router, React, TypeScript, Framer Motion and Three.js via React Three Fiber.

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

## Preserved assets and content

- Original logo and food photography are in `public/images/`.
- Original menu names/descriptions and three package names/items are retained.
- Package rates use the visible per-head prices in the original page: Economy Rs. 350, Wedding Special Rs. 400, VIP Royal Feast Rs. 550.

## Calculator correction

The original select values were `1200`, `1850`, and `2600`, while the displayed package rates were Rs. 350, Rs. 400 and Rs. 550. This caused the calculator to show incorrect totals (for example, 200 Wedding Special guests showed Rs. 370,000). The rebuilt calculator uses the displayed per-head rates as the actual calculation values: `guest count × per-head rate`. For 200 guests the expected estimates are Rs. 70,000, Rs. 80,000 and Rs. 110,000 respectively.

## Before publishing

The original HTML contains placeholder/invalid WhatsApp phone links and contact numbers (`+92 310 0000000...`). The rebuilt quote CTA opens WhatsApp with a prefilled message but no phone number, so it will not route to the business until the verified WhatsApp number is added. Update the contact details in `src/app/page.tsx` once confirmed. Food estimate is not a final quotation; staffing, delivery, crockery, taxes and other service charges are not included because the original project does not define those rules.
