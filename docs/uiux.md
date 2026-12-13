# Golden Empire — UI/UX and Design System

## 1. Design principles

1. **Quiet luxury** — generous whitespace, restrained copy, and gold used as an accent, not a wash.
2. **Image-led editorial** — photography carries the brand; type frames it calmly.
3. **Mobile-first** — the layout, hero, filters, and CTAs are designed for one-handed phone use first.
4. **Obvious intent** — every screen has a clear next step, usually WhatsApp enquiry.
5. **Calm motion** — reveals and image zooms are subtle and respect reduced-motion preferences.

## 2. Brand and tone


| Attribute  | Direction                                                                   |
| ---------- | --------------------------------------------------------------------------- |
| Voice      | Assured, warm, understated. No hype or urgency.                             |
| Imagery    | Dark, moody, high-contrast jewellery photography with warm gold highlights. |
| Typography | Serif display (Cormorant Garamond) paired with a neutral sans (Inter).      |
| Colour     | Near-black ink/paper contrast with ivory surfaces and bronze/gold accents.  |
| Pacing     | Large section spacing; content revealed in measured blocks.                 |

## 3. Design tokens

### Colour

Defined in `app/globals.css`.


| Token                          | Value     | Usage                                              |
| ------------------------------ | --------- | -------------------------------------------------- |
| `--ink`                        | `#171612` | Primary body text on light surfaces.               |
| `--paper`                      | `#f8f5ed` | Page background.                                   |
| `--muted`                      | `#655e52` | Secondary text, descriptions, metadata.            |
| `--gold`                       | `#d9b76f` | Accent on dark surfaces, icons, active highlights. |
| `--bronze`                     | `#805e26` | Eyebrows and small labels on light surfaces.       |
| `--line`                       | `#d7cdb9` | Hairline borders and dividers.                     |
| `--color-ink` (Tailwind theme) | `#10100f` | Header/footer/dark backgrounds, buttons.           |
| `--color-ivory`                | `#f8f5ed` | Light surface alias.                               |
| `--color-gold`                 | `#c9a64e` | Tailwind gold alias.                               |

Supporting dark-surface values used in components: hero base `#141311`, header/footer `#10100f`, editorial dark `#191815`, closing band `#222018`, tile scrim gradient to `#100d09`.

### Typography


| Role               | Family                                   | Notes                             |
| ------------------ | ---------------------------------------- | --------------------------------- |
| Display / headings | Cormorant Garamond 500 (normal + italic) | `--font-serif`, fallback Georgia. |
| Body / UI          | Inter 400                                | `--font-sans`, fallback Arial.    |

Fluid scale:


| Element  | Size                                                          |
| -------- | ------------------------------------------------------------- |
| `h1`     | `clamp(3.35rem, 6.3vw, 6.8rem)`, tight tracking (`-0.045em`). |
| Hero`h1` | `clamp(4.4rem, 7.15vw, 8.1rem)`, line-height 0.99.            |
| `h2`     | `clamp(2.65rem, 4.3vw, 4.7rem)`.                              |
| `h3`     | `1.85rem`.                                                    |
| Body     | `1rem / 1.65`.                                                |
| Eyebrow  | `0.75rem`, uppercase, `0.23em` tracking, bronze.              |

### Spacing, layout, shape

- Horizontal gutter: `--gutter: clamp(1.3rem, 5.8vw, 7rem)`; collapses to `1.35rem` below 700px.
- Content width: `min(100% - gutter*2, 1536px)`, centered via `.wrap`.
- Section rhythm: `.section { padding-block: clamp(3.5rem, 5.2vw, 6rem) }`.
- Corners: sharp/rectangular throughout — no rounded cards (only circular floating button and icon dots).
- Borders: 1px hairlines in `--line` or translucent gold on dark.
- Focus ring: `3px solid #a27c34`, offset 4px, via `:focus-visible`.

## 4. Layout and grid


| Context                  | Desktop           | Tablet (≤1000px) | Mobile (≤700px)            | Small (≤420px)   |
| ------------------------ | ----------------- | ----------------- | --------------------------- | ----------------- |
| Product grid             | 4 columns         | 2 columns         | 2 columns                   | 1 column          |
| Brand/category tiles     | 5 columns         | 3 columns         | 2 columns                   | 2 columns         |
| Trust grid               | 5 columns         | 3 columns         | 2 columns                   | 2 columns         |
| Insta strip              | 5 columns         | 5                 | horizontal scroll           | horizontal scroll |
| Detail/contact/editorial | 2 columns         | 2                 | 1                           | 1                 |
| Process list             | 4 columns         | 2                 | 2                           | 1                 |
| Footer                   | 1.6fr / 1fr / 1fr | same              | 2 columns, brand full-width | 2 columns         |

The hero is full-bleed and height-constrained to the viewport minus header, with a minimum height; on mobile the image shifts to a bottom-anchored, masked treatment with copy at the base.

## 5. Components

### Header (`components/Header.tsx`)

- Dark bar, brand emblem + wordmark, horizontal nav, enquiry pill, hamburger below 800px.
- Active route indicated by gold text and underline.
- Mobile menu toggles with `aria-expanded`/`aria-controls`; closes on link click and Escape (focus returns to toggle).
- Enquiry pill collapses to an icon-only WhatsApp button on mobile.

### Hero (`components/Hero.tsx`)

- Three slides combining copy (`copy.hero`) and imagery (`heroPhotos`).
- Slide 3 switches CTA copy/routes to custom orders.
- Dot/track controls with `aria-pressed`; live region announces copy changes.
- "Scroll to discover" anchor jumps to `#signature`.
- First image loads eagerly with high fetch priority; `object-position` per photo.

### Product card (`components/ProductCard.tsx`)

- 4:4.6 portrait image, purity tag, brand · category label, serif name, summary, enquiry link.
- Image zooms 1.045 on hover; card enquiry is a 44px touch target.
- `Photograph` renders responsive `<img>` via `getImageProps` without hydrating per card.

### Brand / category tiles

- Image with bottom scrim and serif label overlay
- Empty tiles use a dark fill and show an enquiry prompt instead of a count.

### Catalogue filters (`components/Catalogue.tsx`)

- Two horizontal tab groups (brands, categories) with `aria-pressed`.
- Search field plus purity and occasion selects.
- URL query sync for brand/category; brand change clears an incompatible category.
- Results count via `role="status"`; clear-filters action; empty state with category enquiry.
- On mobile, tab rows scroll horizontally and the search row wraps.

### Gallery (`components/Gallery.tsx`)

- Main square image plus thumbnail buttons; active thumbnail outlined.
- Thumbnail labels distinguish detail crops; eager main image.
- Falls back to a single image when only one photo exists.

### Enquiry form (`components/EnquiryForm.tsx`)

- Name (required, ≤100), optional piece (≤160), message (required, ≤1500).
- Inline error if name/message empty; otherwise opens WhatsApp with a composed message.
- No server submission or data storage.

### Shared (`components/Shared.tsx`)

- `Eyebrow`, `Enquire` (WhatsApp CTA), `Closing` band, and `JsonLd`.

### Footer (`components/Footer.tsx`)

- Dark three-region grid: brand + statement, explore links, connect (Instagram, WhatsApp).
- Dynamic copyright year.

### Floating WhatsApp

- Fixed bottom-right, 54px (46px mobile), safe-area aware, gold-ringed dark circle, lifts on hover.

## 6. Interaction and motion

- `Reveal` wraps content in a Framer Motion entrance (fade/translate) for story, feature grids, and process steps.
- Hover: product/tile/Instagram images scale subtly; text links shift to bronze; buttons shift gradient position or background.
- Transitions are 0.2–0.7s and easing is gentle.
- `prefers-reduced-motion: reduce` disables smooth scrolling and effectively removes animation/transition durations.
- No autoplaying carousel; hero slides change only on user action.

## 7. Responsive behaviour

- Breakpoints: 1000px, 800px, 700px, 420px (plus fluid clamps elsewhere).
- 800px: mobile nav and hamburger replace inline nav.
- 700px: single-column editorial layouts, wrapped filters, icon-only header enquiry, reduced hero type.
- 420px: single-column product grid and process list.
- Touch targets: buttons ≥48px, card enquiry ≥44px; `touch-action: manipulation` on links/buttons.

## 8. Accessibility

- Skip-to-content link as the first focusable element.
- Semantic landmarks: `header`, `nav`, `main#main`, `footer`.
- `:focus-visible` outline on all interactive elements.
- ARIA: menu `aria-expanded`/`aria-controls`, tabs `aria-pressed`, gallery thumbs `aria-pressed`, live regions for hero copy and results count.
- All images require descriptive alt text; decorative marks are `aria-hidden`.
- Reduced-motion support; no reliance on colour alone (labels + state).
- Form fields use associated `<label>` elements and a `role="alert"` error.

## 9. Right-to-left and localization

- `config.direction` sets `dir` on `<html>`; spacing uses logical properties (`inset-inline`, `margin-inline`, `border-inline`).
- RTL overrides flip the hero shade and select padding.
- English is the launch locale (`lang="en"`, OG locale `en_AE`).
- To launch Arabic: translate `content.ts` and product records, set `language: "ar"` / `direction: "rtl"`, and update metadata locale.

## 10. Content and empty states

- Every page uses the shared eyebrow → headline → description intro rhythm.
- Empty catalogue: contextual message ("No pieces match…" or "No pieces in this category yet…"), a hint, and a category enquiry path.
- Testimonials: when empty, invite clients to share their story; when populated, render quotes and attribution.
- Contact: email, hours, and address degrade gracefully to WhatsApp/fallback copy until real values are supplied.
- 404: "Piece not found" with a route back to the collection.
