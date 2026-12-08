# Golden Empire — Product Requirements Document (PRD)

## 1. Document control

| Field | Value |
| --- | --- |
| Product | Golden Empire fine-jewellery catalogue |
| Platform | Responsive web (mobile-first), statically generated |
| Market | United Arab Emirates |
| Status | Launch-ready scaffold with illustrative content |
| Owner | Golden Empire |
| Related docs | [Overview](./overview.md) · [UI/UX](./uiux.md) · [TRD](./trd.md) · [Screen Flow](./screenflow.md) |

## 2. Problem statement

A UAE fine-jewellery brand needs a credible, fast, mobile-first online presence to showcase curated gold pieces and convert interest into direct conversations. Off-the-shelf marketplace listings do not convey the brand's editorial character or the personal, high-touch nature of fine-jewellery buying. The site must present the collection beautifully, answer common questions (purity, finish, stones, availability), and route high-intent visitors to WhatsApp without the overhead of e-commerce infrastructure.

## 3. Goals

1. Present the collection and brand story in a premium, editorial experience.
2. Make discovery fast: search, brand, category, purity, and occasion filters.
3. Convert interest into WhatsApp enquiries with context pre-filled.
4. Rank and share well: clean metadata, structured data, sitemap.
5. Keep content editable by non-developers through typed data files.
6. Perform well on mid-range mobile devices on typical UAE networks.

## 4. Non-goals / out of scope

- Online payments, checkout, cart, or order management.
- Customer accounts, authentication, or wishlists.
- Live inventory, pricing, or availability shown on the site.
- CMS admin UI (content is edited in source files).
- Multi-currency or localized pricing.
- Arabic translation at launch (the layout supports RTL, but copy is English-only).
- Blog, reviews submission, or user-generated content.

## 5. Personas

| Persona | Description | Primary needs |
| --- | --- | --- |
| Everyday shopper | Buys delicate gold pieces for daily wear or self-gifting. | Browse by category/purity, see details, enquire quickly. |
| Bridal buyer | Planning a wedding or ceremony; exploring heirlooms and bridal sets. | Bridal pieces, bespoke service, personal guidance. |
| Gift buyer | Searching for a meaningful gift. | Occasion filter, clear descriptions, fast contact. |
| Brand maintainer | Updates catalogue and contact details. | Simple typed data files, predictable structure, no build surprises. |

## 6. User stories and acceptance criteria

### US-1 — Browse the collection
**As a** shopper, **I want** to browse all pieces, **so that** I can find something I like.

- The collection page lists every product in `data/products.ts`.
- Each card shows image, purity tag, brand · category, name, summary, and an enquiry link.
- The results count reflects the current filtered set.

### US-2 — Filter and search
**As a** shopper, **I want** to narrow the catalogue, **so that** I can find relevant pieces.

- Filters: brand (tabs), category (tabs), purity (select), occasion (select), free-text search.
- Search matches name, brand, category, summary, description, purity, and occasion, accent-insensitively.
- Brand and category selections are written to URL query parameters and restored on load/deep link.
- Selecting a brand that has no pieces in the current category clears the category.
- A "Clear filters" action resets all filters and URL parameters.
- Empty results show a helpful message and, for category views, a category enquiry link.

### US-3 — View a product
**As a** shopper, **I want** to see a product's details and images, **so that** I can decide whether to enquire.

- Product pages are statically generated for every slug (`dynamicParams = false`).
- The page shows gallery, brand, name, description, enquiry CTA, and specs (brand, category, purity, weight or fallback, stones, finish).
- Related pieces (up to four other products) are shown.
- Unknown slugs render the not-found page.

### US-4 — Enquire on WhatsApp
**As a** shopper, **I want** my enquiry to open in WhatsApp pre-filled, **so that** I can send it with minimal effort.

- Enquiry links open `https://wa.me/<number>?text=<encoded message>` in a new tab.
- Product enquiries include the product name and ask for price/availability.
- General, custom, category, and contact-form messages use their respective templates.
- The WhatsApp number is read from `data/config.ts`.

### US-5 — Explore by brand
**As a** shopper, **I want** to browse by brand, **so that** I can see a brand's available pieces.

- Brand pages list all categories for that brand with counts and representative imagery.
- Empty categories are visually marked and route to an enquiry path.
- Links pass `brand` and `category` query parameters into the collection.
- Unknown brands render not-found.

### US-6 — Start a custom order
**As a** bespoke client, **I want** to understand the process, **so that** I feel confident reaching out.

- The custom-orders page explains four steps: idea, refine, approve, receive.
- A prominent WhatsApp CTA uses the custom-order message template.

### US-7 — Understand the brand
**As a** shopper, **I want** to learn about Golden Empire, **so that** I can trust the purchase.

- The about page presents the house story, approach to craft, and clarity/values copy.
- The home page includes brand story, trust commitments, and (when supplied) client voices.

### US-8 — Contact the team
**As a** visitor, **I want** multiple ways to reach the brand, **so that** I can choose what suits me.

- Contact page shows WhatsApp, Instagram, email (or WhatsApp email fallback), location, and hours.
- An embedded Google map reflects the configured service area/address.
- The enquiry form validates name and message, then opens WhatsApp with a composed message.

### US-9 — Maintain content
**As a** brand maintainer, **I want** to update products and copy in data files, **so that** the site stays current without layout edits.

- Adding a product with a unique slug automatically creates its route and sitemap entry.
- `featured: true` places a product in the home Signature Edit.
- Navigation, filters, labels, and message templates are centralized.

## 7. Functional requirements

| ID | Requirement | Priority |
| --- | --- | --- |
| FR-1 | Home page sections: hero carousel, featured edit, brands, story, promise, voices, Instagram, closing CTA. | Must |
| FR-2 | Collection listing with five filter/search controls and URL sync for brand/category. | Must |
| FR-3 | Product detail with gallery, specs, enquiry, related products. | Must |
| FR-4 | Brand landing pages with category counts and empty states. | Must |
| FR-5 | Custom-orders and about editorial pages. | Must |
| FR-6 | Contact page with details, map, and WhatsApp enquiry form. | Must |
| FR-7 | Global WhatsApp CTAs (header, floating button, footer, inline). | Must |
| FR-8 | Per-page SEO metadata, canonical URLs, JSON-LD, sitemap, robots, manifest. | Must |
| FR-9 | Not-found page with route back to the collection. | Should |
| FR-10 | RTL-ready layout (direction switch and logical spacing). | Could |
| FR-11 | Testimonials rendered when `copy.voices.entries` is populated. | Should |

## 8. Non-functional requirements

| Area | Requirement |
| --- | --- |
| Performance | Mobile-first; responsive images with `sizes`; lazy loading except hero/eager media; no avoidable client JS on static pages. |
| Accessibility | Keyboard-operable controls, visible focus, skip link, semantic landmarks, ARIA states on tabs/gallery/menu, reduced-motion support, alt text on all imagery. |
| SEO | Unique titles/descriptions, canonical URLs, Open Graph/Twitter, structured data, sitemap, robots. |
| Responsiveness | Usable from 320px to large desktop; layout adapts at 1000px, 800px, 700px, 420px. |
| Compatibility | Modern evergreen browsers; Node.js 20.9+ for builds. |
| Maintainability | Typed data model; single source of truth for copy, config, and products. |
| Reliability | Fully static routes; no runtime database dependency. |
| Security | No secrets in the client bundle; no user data stored server-side. |

## 9. Content and data requirements

- Every product requires a unique `slug`, `name`, `brand`, `category`, `purity`, `occasion`, `summary`, `description`, `stones`, `finish`, and at least one `images` entry with descriptive alt text.
- `weight` is optional and falls back to "Confirm with our team".
- Brands, categories, occasions, and purities must come from the enumerations in `data/content.ts`.
- Photography lives in `public/images/` (WebP recommended) or an allow-listed remote host.
- Contact details and the WhatsApp number are configuration, not hard-coded copy.

## 10. Success metrics

- Enquiry click-through rate (WhatsApp CTA clicks / sessions).
- Collection filter and search engagement.
- Product detail view rate and related-product click-through.
- Bounce rate and average engaged time on editorial pages.
- Mobile Lighthouse performance, accessibility, and SEO scores.
- Organic impressions/clicks once indexed.

## 11. Dependencies and launch prerequisites

1. Real WhatsApp number (digits only) in `data/config.ts`.
2. Verified email, address, working hours, and map query.
3. Final product catalogue with original photography and confirmed specifications.
4. Approved client testimonials (optional but recommended).
5. Final social preview image and `NEXT_PUBLIC_SITE_URL` in production.
6. Legal/brand sign-off on claims (authenticity, certification, craft).

## 12. Acceptance of "done" for launch

- `npm run typecheck` and `npm run build` pass.
- All routes render correctly at mobile and desktop widths.
- Enquiry flow verified on a real phone with the real WhatsApp number.
- `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, and a product route verified on the deployed domain.
- Placeholders from the overview's status list are resolved or explicitly accepted.
