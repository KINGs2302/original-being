# Product Requirements Document (PRD) — Original Being

**Project:** Original Being — Online Flagship Storefront (Drop 01: December 2026 Event)  
**Target Launch:** December 2026 Event  
**Frontend:** Custom Next.js (App Router, TypeScript) + Tailwind CSS + Framer Motion  
**Backend / Commerce:** Shopify (Storefront GraphQL API + Shopify Admin for inventory, payments, shipping)  
**Catalog Size (Launch):** 10 Curated Products (T-Shirts, Hoodies, Jackets, Essentials)  
**Visual Reference:** `refrence_video.mp4` — Full-viewport luxury editorial product showcase & purchasing experience.

---

## 1. Vision & Positioning
**Original Being** is a flagship, story-driven luxury clothing brand launching its debut 10-piece capsule (*Drop 01*) for a December 2026 event.  
Modeled directly on the **editorial product-stage experience** in `refrence_video.mp4`, the storefront treats each of the 10 garments as a **hero exhibition piece** rather than a tiny thumbnail in a generic grid—combining oversized background serif category typography, garment-adaptive studio backdrops, rich fabric/brand storytelling, and frictionless one-click purchasing.

---

## 2. Core User Experience (Reference Video Blueprint)

### 2.1 Primary Experience: Horizontal Lookbook Hero + Editorial Product Stage (`/`)
0. **Opening Homepage Lookbook (`refrence_for_the_home_page..mp4`):**
   - Full-viewport (`100dvh`) horizontal-panning 3-beat lookbook experience:
     - **Beat 1 (Trio):** Giant translucent serif watermark behind 3 staggered model frames.
     - **Beat 2 (In Details):** Close-up shoulder/fabric view + centered fabric story & underlined price.
     - **Beat 3 (December Capsule Purchase):** Editorial serif headline, price, `Purchase Item` CTA, and peek of the next garment.
   - Bottom-left garment-matched switcher bar (`01 — 02 · Title` + 10-piece menu) and bottom-right `<` / `>` pan arrows.
1. **Minimal Floating Top Chrome:**
   - **Top-Left:** `ORIGINAL BEING` wordmark + subtle sub-label (`DROP 01 · DECEMBER`).
   - **Top-Center (Subtle):** Minimal category switcher (`All (10)` · `T-Shirts` · `Hoodies` · `Jackets`) + `Index View` toggle to open a clean 10-product overview drawer/section.
   - **Top-Right:** Minimal circular Bag/Cart icon (`○` / bag count) + Story/Menu trigger.
2. **Product-Adaptive Studio Canvas:**
   - Full-viewport (`100dvh`) stage whose background color smoothly transitions (`500ms`) to complement the active garment (e.g., Cool Mist `#E7E9EC` for dark/navy pieces, Warm Stone `#EBE6E1` for earth/rust pieces, Warm Alabaster `#FAF9F6` for neutrals).
3. **Oversized Background Serif Watermark:**
   - Giant, low-contrast serif category title (e.g., `Over Jackets`, `Heavy Hoodies`, `Boxy Tees`) centered behind the model portrait to create editorial depth.
4. **Center Studio Model Cutout / Portrait:**
   - High-resolution model/garment portrait centered in the viewport, overlapping the background serif text. Transitions smoothly with horizontal slide + opacity fade when switching products.
5. **Left Rail — Vertical Size Selector (`XS`, `S`, `M`, `L`, `XL`):**
   - Stacked vertically on the left edge.
   - Active size is highlighted with a crisp `1px` circular ring (`○`); out-of-stock sizes are muted with `line-through`.
6. **Editorial Story & Purchase Block:**
   - **Overline:** `01 / 10 — IN STOCK` (or collection tag).
   - **Product Title:** Clean medium sans-serif (`24px`–`28px`).
   - **Brand & Fabric Story:** 3–4 concise lines telling the garment's story, fit, and GSM/fabric craft.
   - **Price & Purchase CTA:** Underlined price (`1px` bottom rule) + sharp rectangular `Add to Bag` button (and `Size Guide` modal link).
7. **Right Rail — 4-Angle Thumbnail Strip & Navigation Arrows:**
   - Vertical stack of 4 `3:4` thumbnails on the right edge (front, side, back, fabric detail). Clicking any thumbnail updates the center hero portrait.
   - Bottom-right `<` and `>` arrows to step through products (`01` → `10`).
8. **Bottom-Left Colorway / Next-Garment Accent Bar:**
   - Solid rectangular bar tinted to the active/alternate colorway (e.g., `#36414F` Slate Navy or `#8C3F2B` Terracotta) displaying `01 — 03 · Colorway / Next Piece`, allowing instant colorway or look switching.

### 2.2 Secondary Views (Complete Storefront & Brand Story)
- **Brand Story & Craft Section / Page (`/about`):** Dedicated editorial narrative for *Original Being*, fabric sourcing (GSM weights, cut-and-sew philosophy), and the December 2026 event.
- **10-Product Index Grid (`/collections/[handle]` or `#index`):** Clean `3:4` minimal grid of all 10 pieces for shoppers who want to scan the entire capsule at once, linking straight into the stage or PDP.
- **Dedicated Product Detail Page (`/products/[handle]`):** Deep-linkable URL for each of the 10 garments (for Instagram/QR/event sharing) with full gallery, size chart, care instructions, and Shopify Add-to-Bag.
- **Slide-Over Bag Drawer & Shopify Checkout:** Real-time Shopify Storefront Cart drawer with quantity controls, subtotal, and `Proceed to Checkout` redirecting to Shopify's secure hosted checkout (payments, taxes, shipping).
- **Policy & Support Pages:** `/size-guide`, `/shipping-returns`, `/privacy-policy`.

---

## 3. Mobile Experience (`390px`)
- Adapts the editorial stage cleanly without crowding:
  - Top bar: `ORIGINAL BEING` + `Bag` icon.
  - Swipeable `3:4` hero model gallery with thumbnail dots.
  - Horizontal `XS S M L XL` circular size pills below the image.
  - Product Title, Story, Underlined Price, and sticky/full-width `Add to Bag` CTA.
  - Compact `<` / `>` product switcher + colorway bar.

---

## 4. Non-Functional Requirements
- **60fps Transitions:** Hardware-accelerated `transform` & `opacity` transitions for product switching and background color crossfades.
- **Real-Time Shopify Inventory:** Live variant availability from Shopify Storefront API so sold-out sizes are disabled immediately during the December event.
- **SEO & Event Sharing:** Every product has its own `/products/[handle]` route with OpenGraph images and metadata.
