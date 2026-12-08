# Golden Empire — Product Overview

## What this is

Golden Empire is a mobile-first fine-jewellery catalogue for a UAE-based brand. It is a marketing and discovery site, not a transactional store: visitors browse curated pieces, read editorial brand content, and convert by sending a pre-filled enquiry through WhatsApp.

The catalogue, copy, and editorial photography are stored locally in TypeScript data files. There is no database, account system, shopping cart, or payment integration.

## Purpose

- Present Golden Empire's fine gold jewellery in a premium, editorial context.
- Help visitors discover pieces by brand, category, purity, occasion, and search.
- Drive high-intent conversations directly to the sales team on WhatsApp.
- Establish trust through brand story, craftsmanship messaging, and service details.
- Provide a strong SEO and social-sharing foundation for the UAE market.

## Audience

| Audience | Need |
| --- | --- |
| Individual shoppers | Browse daily-wear and gifting pieces, confirm details, enquire. |
| Bridal / occasion buyers | Explore bridal and ceremonial pieces, request personalised guidance. |
| Custom-order clients | Understand the bespoke process and start a conversation. |
| Brand editors / maintainers | Update products, copy, and contact details without touching layout code. |

## Brand positioning

Quiet luxury and modern heirlooms. The experience is dark-and-gold editorial, image-led, and calm, with serif display typography and restrained motion. Copy speaks to craftsmanship, authenticity, certification, and personal service rather than discounts or urgency.

## Core capabilities

- **Home page** with a three-slide hero, featured "Signature Edit", shop-by-brand grid, brand story, trust commitments, client voices, and Instagram strip.
- **Collection** with live search plus brand, category, purity, and occasion filters. Brand and category selections are reflected in the URL so views are shareable and deep-linkable.
- **Brand pages** that group a brand's available categories and counts, with empty-category enquiry paths.
- **Product detail** with an image gallery, specification list, WhatsApp enquiry, and related pieces.
- **Custom orders** page describing the bespoke four-step process.
- **About** page with the house story and approach to craft.
- **Contact** page with WhatsApp, Instagram, email/location/hours fallbacks, an embedded map, and a WhatsApp enquiry form.
- **Global WhatsApp access** through the header, inline calls-to-action, product cards, and a floating button.
- **SEO and sharing**: per-page metadata, canonical URLs, Open Graph/Twitter cards, `JewelryStore` and `Product` JSON-LD, sitemap, robots, and a web manifest.

## Site map

| Route | Purpose |
| --- | --- |
| `/` | Home / brand landing |
| `/collection` | Full catalogue with filters and search |
| `/collection/[slug]` | Product detail |
| `/brands/[brand]` | Brand landing with category tiles |
| `/custom-orders` | Bespoke service explainer |
| `/about` | Brand story |
| `/contact` | Contact details, map, enquiry form |
| `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest` | Generated metadata routes |
| `not-found` | Friendly missing-page state |

## Technology at a glance

- Next.js 16 App Router, React 19, TypeScript
- Tailwind CSS v4 plus a hand-authored design system in `app/globals.css`
- Framer Motion for reveal-on-scroll
- `next/font/local` with Cormorant Garamond and Inter
- `next/image` (and `getImageProps`) for responsive imagery
- Static generation for all product and brand routes
- Vercel as the reference deployment target

See [trd.md](./trd.md) for architecture and [uiux.md](./uiux.md) for the design system.

## Data model summary

| File | Responsibility |
| --- | --- |
| `data/products.ts` | Product records, photo galleries, editorial photography, featured and Instagram selections. |
| `data/content.ts` | Site copy, navigation, filters, labels, page intros, message templates, and enumerations (brands, categories, occasions, purities). |
| `data/config.ts` | WhatsApp number, Instagram, email, hours, address, map query, locale/direction, site URL, and the `whatsapp()` helper. |
| `data/metadata.ts` | Reusable per-page metadata factory. |

## Current status and placeholders

This is a launch-ready scaffold with illustrative content. Before going public:

- Replace `WHATSAPP_NUMBER` (`971XXXXXXXXX`) with the real international number, digits only.
- Replace sample Unsplash photography in `public/images/` with original product and editorial images.
- Confirm product names, specifications, purities, weights, and brand claims.
- Supply verified `email`, `address`, `hours`, and `mapQuery` in `data/config.ts`.
- Add approved testimonials to `copy.voices.entries`.
- Replace the social preview at `public/images/social.jpg` and confirm the canonical `NEXT_PUBLIC_SITE_URL`.
- Re-check mobile Lighthouse on the production domain after adding real media.

## Documentation index

- [Product Requirements](./prd.md)
- [UI/UX and Design System](./uiux.md)
- [Technical Requirements](./trd.md)
- [Screen Flow](./screenflow.md)
