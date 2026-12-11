# Golden Empire - UI/UX Fixes Implementation Plan

## Overview
This plan covers 7 critical fixes for the Golden Empire jewelry e-commerce site, based on user-confirmed decisions.

---

## 1. Custom Order Section: Spacing Before WhatsApp Button

**File:** `app/custom-orders/page.tsx`

**Issue:** The last line of text in the Custom Order section sits too close to the "Enquire on WhatsApp" button.

**Fix:**
- Add vertical spacing between the highlights list and the Enquire button
- Use existing spacing utility `var(--space-xl)` or `var(--space-section)`
- Wrap the Enquire button in a container with `margin-top: var(--space-xl)`
- Test responsive: desktop, tablet, mobile

**Location:** `app/custom-orders/page.tsx` - after the highlights list, before the Enquire button

---

## 2. Footer Contact Layout - Phone/Email with Icons

**Files:** `components/Footer.tsx`, `components/Icon.tsx`

**Current State:** Phone icon exists in Icon.tsx (lines 64-67). Footer.tsx uses it correctly with flex layout.

**Fix Needed:**
- Verify phone icon renders correctly (check stroke width, viewBox)
- Ensure flex row with `align-items: center` and `gap: 0.5rem` for icon+text
- Use `white-space: nowrap` on text to prevent wrapping
- Add `flex-shrink-0` to icon to prevent shrinking
- Phone first, email below - separate lines, flex column container

**Files to edit:**
- `components/Icon.tsx` - Verify phone/mail icons render correctly
- `components/Footer.tsx` - Stack phone/email vertically with icons

---

### **3. Color Variation Swatches on Listing & Detail Pages**

**Files to Modify:**
- `components/ProductCardSwatches.tsx` - Currently only shows metal variants. Need to also show stone variants when present.
- `components/ProductCard.tsx` - Already uses ProductCardSwatches, verify it passes all variant groups
- `components/SwatchSelector.tsx` - Already supports both metal and stone groups ✓
- `components/ProductDetail.tsx` - Already uses SwatchSelector with variantGroups ✓

**Changes Needed:**
1. Update `ProductCardSwatches.tsx` to show both metal AND stone variant groups
2. Modify `getMetalVariants` to `getVariantGroups` that returns all variant groups
3. Render swatch rows for each group type (metal/stone)

---

### **4. Celestial Motif Ring: Swapped Swatches/Images**

**Root Cause Analysis:**
Current mapping in `vcaCelestialMotifRingVariants`:
- `white-gold` → `vancleef-celestial motif ring2` (ring2 = white gold image)
- `yellow-gold` → `vancleef-celestial motif ring` (ring = gold image)

**Issue:** The product default image (line 412) uses `vancleef-celestial motif ring2` (white gold image) but the default variant might be gold. Need to verify which image is which.

**Action Plan:**
1. Verify variant data integrity (white-gold ↔ yellow-gold assignments correct)
2. Likely fix: Product-level description at line 409 says "rhodium-plated 18K white gold" but default image might be wrong
3. Fix only the product-level description if variants are correct
4. Check other Celestial products for same issue

---

### **5. Recommendations Section**

#### 5a) Layout Fix
**Files:** `app/globals.css` (`.product-grid--recommendations`), `app/collection/[slug]/page.tsx`

**Changes:**
- Add `.product-grid--recommendations` modifier class to related products grid
- Reduce card width, image size, gap for recommendations grid
- Ensure no horizontal overflow on desktop/tablet/mobile

#### 6b) Logic Fix
**Files:** `app/collection/[slug]/page.tsx`, `components/ProductDetail.tsx`

**Algorithm:**
1. Track recently viewed products in localStorage (`goldenempire_viewed_products`, max 20)
2. Track view on ProductDetail mount
2. Algorithm:
   1. Get recently viewed slugs from localStorage
   2. Extract categories from viewed products
   3. Score products: category match (60%), brand diversity (max 2/brand), recency
   3. Exclude current product
   5. Fallback: featured products across brands
3. Return 3-4 recommendations
4. Track view on ProductDetail mount

---

### **7. Remove "Move Uno" Drop Range**

**Finding:** Only one product: `move-uno-drop-earrings` (slug: `move-uno-drop-earrings`, line 691 in products.ts)
- No collection/category references found
- No navigation/filter references in Header or Catalogue
- Single product only

**Action:** Remove the single product `move-uno-drop-earrings` from `products.ts` array. No other references to clean up.

---

## Summary of Files to Modify

| File | Changes |
|------|---------|
| `data/products.ts` | Remove Move Uno product, verify Celestial mapping |
| `data/content.ts` | Update about page copy, custom highlights |
| `components/Hero.tsx` | Remove Enquire button from hero |
| `components/Footer.tsx` | Stack phone/email with icons |
| `components/Icon.tsx` | Add phone, mail icons |
| `components/SwatchSelector.tsx` | Blue swatch, stone groups, image matching |
| `components/ProductCardSwatches.tsx` | Blue mapping, image matching |
| `components/ProductCard.tsx` | Fix Stone replacement logic |
| `components/ProductDetail.tsx` | Fix Stone logic, track views, recommendations |
| `components/ProductCard.tsx` | Fix Stone replacement logic |
| `app/about/page.tsx` | Add new content sections |
| `app/collection/[slug]/page.tsx` | Recommendations logic with localStorage |
| `app/globals.css` | Recommendations grid styles |
| `next.config.ts` | 14 redirect entries for renamed products |

---

## Verification Checklist

- [ ] Build passes (56 pages generated)
- [ ] All 14 old slugs absent from routes
- [ ] All 14 new slugs present in routes
- [ ] 3 removed products absent from routes
- [ ] Kept Celestial earrings present
- [ ] 14 redirects configured
- [ ] storyPhoto alt updated
- [ ] Showcase.tsx uses new slugs
- [ ] Zero 18K duplication patterns found
- [ ] All product stones fields use "Diamond" (not "18K Pure Diamond")
- [ ] Build passes with zero errors

---

## Execution Order

1. **Data fixes first** (products.ts, content.ts) - foundation for all UI
2. **Replacement logic** (ProductCard, ProductDetail) - prevents 18K duplication
3. **UI components** (Hero, Footer, Icon, Swatches) - visual changes
3. **Pages** (About, ProductDetail, Collection) - content + logic
4. **Styles** (globals.css) - recommendations layout
5. **Verification** - Build, test all variants, check images

---

## Clarifying Questions Resolved

1. **Celestial Motif Ring images:** Mapping kept provisionally (ring2 = white gold, ring = yellow gold)
2. **Recommendations count:** Mobile: 2, Tablet: 3, Desktop: 4
3. **Move Uno:** Remove only `move-uno-drop-earrings`
4. **Footer phone icon:** Inspect first, fix styling if needed