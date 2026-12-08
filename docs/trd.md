# Golden Empire — Technical Requirements Document (TRD)

## 1. Overview

Golden Empire is a statically generated Next.js App Router site. All product, brand, and editorial routes are pre-rendered at build time from local TypeScript data. The only runtime interaction is client-side catalogue filtering and WhatsApp handoff; there is no backend, database, or authentication.

## 2. Technology stack

| Layer | Choice | Version |
| --- | --- | --- |
| Framework | Next.js (App Router) | ^16.0.0 |
| UI runtime | React / React DOM | ^19.2.0 |
| Language | TypeScript | ~5.9.3 |
| Styling | Tailwind CSS v4 (`@tailwindcss/postcss`) + hand-authored CSS | ^4.1.0 |
| Animation | Framer Motion | ^12.0.0 |
| Images | `next/image` + `sharp` | ^0.34.0 |
| Fonts | `@fontsource/cormorant-garamond`, `@fontsource/inter` via `next/font/local` | ^5.2.0 |
| Runtime | Node.js | >=20.9.0 |

## 3. Architecture

```text
app/                     Route segments (server components by default)
  layout.tsx             Root shell: fonts, header/footer, JSON-LD, floating CTA
  page.tsx               Home (hero, featured, brands, story, trust, voices, Instagram)
  collection/page.tsx    Catalogue shell + Suspense
  collection/[slug]/     Product detail (SSG, dynamicParams=false)
  brands/[brand]/        Brand landing (SSG, dynamicParams=false)
  about, custom-orders, contact, not-found
  sitemap.ts, robots.ts, manifest.ts
components/              Header, Hero, Catalogue, ProductCard, Gallery, EnquiryForm, Shared, Footer, Brand, Icon, Reveal
data/                    products.ts, content.ts, config.ts, metadata.ts
public/images/           Local WebP photography + social preview
app/globals.css          Design tokens, layout, components, responsive, RTL, reduced motion
next.config.ts           Turbopack root, image remote allowlist, quality list
```

### Rendering model

- **Server components** for every page (`app/**/page.tsx`), generating static HTML at build time.
- **Client components** (`"use client"`) only where interaction is required: `Header`, `Hero`, `Catalogue`, `Gallery`, `EnquiryForm`, `Reveal`.
- `ProductCard`/`Photograph` are server components; `Photograph` uses `getImageProps` to emit responsive URLs without hydrating each card.

## 4. Data model

### `data/products.ts`

```ts
type Photo = { src: string; alt: string; position?: string; zoom?: number };
type Product = {
  slug: string;
  name: string;
  brand: (typeof brands)[number];
  category: (typeof categories)[number];
  purity: (typeof purities)[number];
  occasion: (typeof occasions)[number];
  summary: string;
  description: string;
  weight?: string;
  stones: string;
  finish: string;
  images: Photo[];
  featured?: boolean;
};
```

Exports: `products`, `editorial` (`hero`, `story`, `bridal`), `heroPhotos`, `instagramPhotos`. Images are built with `photo(file, alt, position)` and `gallery(image, zoom)` (main + detail crop).

### `data/content.ts`

- `copy`: brand, nav, a11y labels, actions, WhatsApp message templates, SEO, hero slides, section copy, product/collection labels, custom/about/contact/footer copy, 404 copy.
- Enumerations: `brands`, `categories`, `occasions`, `purities` (source of truth for types and filters).
- Helpers: `brandSlug`, `brandBySlug`.

### `data/config.ts`

- `WHATSAPP_NUMBER` (digits only), `config` (language, direction, Instagram, email, hours, address, mapQuery), `siteUrl`, `whatsapp(message)` URL builder.
- `siteUrl` resolution: `NEXT_PUBLIC_SITE_URL` → `VERCEL_PROJECT_PRODUCTION_URL` → `http://localhost:3000` (trailing slash stripped).

### `data/metadata.ts`

`pageMetadata(title, description, path, image = "/images/social.jpg")` returns canonical URL, Open Graph (`website`, `en_AE`, `siteName`, image), and Twitter summary card.

## 5. Routing and static generation

| Route | File | Strategy |
| --- | --- | --- |
| `/` | `app/page.tsx` | Static |
| `/collection` | `app/collection/page.tsx` | Static shell; filters client-side; `Suspense` fallback grid |
| `/collection/[slug]` | `app/collection/[slug]/page.tsx` | `generateStaticParams` from products; `dynamicParams=false`; unknown → `notFound()` |
| `/brands/[brand]` | `app/brands/[brand]/page.tsx` | `generateStaticParams` from brands; `dynamicParams=false` |
| `/about`, `/custom-orders`, `/contact` | respective files | Static |
| `/sitemap.xml` | `app/sitemap.ts` | Nav + brands + products |
| `/robots.txt` | `app/robots.ts` | Allow all + sitemap |
| `/manifest.webmanifest` | `app/manifest.ts` | PWA manifest, standalone |

Per-route `generateMetadata` supplies title/description/canonical/social metadata; product pages use the product summary and first image.

## 6. Client state

### Catalogue (`components/Catalogue.tsx`)
- State: `brand`, `category`, `search`, `purity`, `occasion`.
- Initializes `brand`/`category` from `useSearchParams` and re-syncs on param changes.
- Brand/category changes call `window.history.pushState` to update `?brand=`/`?category=` without navigation.
- Filtering is an in-memory `products.filter(...)`; search is accent-normalized (`NFD`, strip diacritics, lowercase) across name/brand/category/summary/description/purity/occasion.
- Selecting a brand clears an incompatible category.
- `clear()` resets all state and removes query params.

### Other client state
- `Header`: mobile menu open/closed; Escape handler.
- `Hero`: active slide index.
- `Gallery`: active photo index.
- `EnquiryForm`: validation error flag.

## 7. Image pipeline

- Local WebP assets in `public/images/`; remote `images.unsplash.com` allowed in `next.config.ts`.
- `next.config.ts`: `qualities: [75, 85]`, `poweredByHeader: false`, Turbopack root pinned to `process.cwd()`.
- `Photograph` uses `getImageProps` with `fill`, `sizes`, `objectFit: cover`, per-photo `objectPosition`, optional `scale(zoom)` for detail crops.
- Hero uses `next/image` with `fill`, `quality={75}`, `fetchPriority="high"`, `loading="eager"`, responsive `sizes`.
- Cards, tiles, and thumbnails lazy-load by default; product gallery main image is eager.

## 8. WhatsApp integration

```ts
export function whatsapp(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
```

- All CTAs use `whatsapp()` with a template from `copy.messages` (general, product, custom, category, form).
- Links open in a new tab with `rel="noopener noreferrer"` (or `noreferrer`).
- The contact form composes `name`, optional piece, and message, validates required fields, then `window.location.assign(whatsapp(...))` — the user sends the message themselves.
- No message is transmitted through the site's own backend.

## 9. SEO and structured data

- Root metadata in `app/layout.tsx`: `metadataBase`, title template, description, application name, apple web app, icons; viewport theme color `#10100f`.
- Per-page metadata via `pageMetadata` (canonical, OG, Twitter).
- JSON-LD:
  - `JewelryStore` in the root layout (name, URL, image, address country AE, area served, `sameAs` Instagram, optional email/telephone).
  - `Product` on product pages (name, description, category, sku=slug, brand, url, images, material).
- `sitemap.ts` includes nav routes, brand routes, and product routes.
- `robots.ts` allows all and points to the sitemap.
- `manifest.ts` provides install metadata and 192/512 icons.
- `JsonLd` escapes `<` to prevent script injection.

## 10. Environment and configuration

| Variable | Purpose | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical production origin | Vercel production URL or `http://localhost:3000` |

Other configuration lives in `data/config.ts` (WhatsApp, Instagram, email, hours, address, map query, language, direction) and `data/content.ts` (copy and enumerations).

## 11. Build, scripts, and deployment

```sh
npm ci           # install
npm run dev      # local dev
npm run typecheck  # next typegen && tsc --noEmit
npm run build    # production build
npm start        # serve production build
```

- Reference deployment: Vercel with the Next.js preset and default install/build/output.
- Set `NEXT_PUBLIC_SITE_URL` in production; update and redeploy after attaching a custom domain.
- Verify `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, and a product route post-deploy.

## 12. Constraints, assumptions, and risks

| Item | Note / mitigation |
| --- | --- |
| Sample content | Products are illustrative; photography is Unsplash. Replace and confirm before launch. |
| Placeholder WhatsApp number | `971XXXXXXXXX` must be replaced; every CTA depends on it. |
| No live inventory/pricing | The site intentionally omits price/availability; enquiries handle it. |
| No CMS | Content changes require a code deploy. Acceptable for the catalogue size. |
| Remote image dependency | If using Unsplash URLs, availability/perf depends on the host; prefer local WebP. |
| Client-side filtering | Fine for a small catalogue; revisit if the product count grows large (consider server search/pagination). |
| `dynamicParams=false` | New products/brands require a rebuild to generate routes. |
| Form has no persistence | Enquiries live in WhatsApp only; no analytics of message content. |
| Map embed | Google Maps iframe depends on third-party availability and consent policies. |

## 13. Verification checklist

- `npm run typecheck` passes.
- `npm run build` generates all static routes without errors.
- Product and brand routes resolve; unknown slugs return 404.
- Filters update results and URL; deep links restore brand/category.
- WhatsApp links open with correct encoded messages.
- Metadata, JSON-LD, sitemap, robots, and manifest are present in the build output.
- Keyboard navigation, focus visibility, and reduced-motion behavior verified.
- Mobile layout verified at 420/700/800/1000px breakpoints.
