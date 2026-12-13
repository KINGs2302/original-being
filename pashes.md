# Launch Phases — Original Being (December 2026 Event)

**Current Date:** December 6, 2026  
**Target:** Production launch for the December 2026 Event  
**Visual Reference:** `refrence_video.mp4` (Full-viewport editorial stage + direct purchasing)

---

## Phase 1: Brand Story, Photography & Shopify Backend Setup
- [ ] **Shopify Store Setup:** Configure currency, taxes, shipping zones/rates, and payment gateway (Shopify Payments / Razorpay / Stripe).
- [ ] **Upload 10 Products to Shopify:** For each of the 10 items (Tees, Hoodies, Jackets):
  - Title, 3–4 line Editorial Story, Price, Variants (`XS`, `S`, `M`, `L`, `XL`), Inventory.
  - **4 Studio `3:4` Portraits/Angles** per product (clean studio backdrop or cutout so the adaptive stage background shines).
  - **Metafields:** `custom.stage_bg_hex`, `custom.accent_bar_hex`, `custom.watermark_label`, `custom.gsm_spec`.
- [ ] **Organize Collections:** `all`, `t-shirts`, `hoodies`, `jackets`.
- [ ] **Enable Storefront API:** Create Headless/Custom App in Shopify Admin and copy Storefront Access Token.

## Phase 2: Next.js + Tailwind + Editorial Stage Scaffolding
- [ ] Initialize Next.js (App Router, TypeScript, Tailwind CSS, `framer-motion`).
- [ ] Configure `DESIGN.md` tokens (`#E7E9EC`, `#EBE6E1`, `#FAF9F6`, `#141414`) and `next/font/google` (`Cormorant Garamond`, `Inter`, `JetBrains Mono`).
- [ ] Build `<EditorialStage />` components matching `refrence_video.mp4`:
  - `FloatingHeader` (wordmark, category tabs, circular bag)
  - `WatermarkTitle` (giant subtle serif behind model)
  - `SizeRail` (vertical `XS–XL` with `1px` circular active ring)
  - `StoryPanel` (overline, title, 3–4 line story, underlined price, `Add to Bag`)
  - `ThumbnailRail` (4-angle `3:4` strip + `<` / `>` arrows)
  - `ColorwayBar` (bottom-left garment-matched bar)
- [ ] Build Shopify GraphQL client (`src/lib/shopify/`) with 10-product mock fallback for instant local preview.

## Phase 3: Secondary Views, Cart Drawer & Checkout
- [ ] **Index Grid View (`/collections/[handle]`):** 10-product `3:4` overview grid for quick scanning.
- [ ] **Product Detail Page (`/products/[handle]`):** Shareable URLs for Instagram/event QR codes + `SizeGuideModal`.
- [ ] **Brand Story Page (`/pages/about`):** Full *Original Being* narrative & December 2026 event story.
- [ ] **Slide-Over Bag Drawer:** Live Shopify Cart API (`cartCreate`, `cartLinesAdd`, `cartLinesUpdate`, `cartLinesRemove`) + `Proceed to Checkout` redirect.

## Phase 4: Polish, QA & December Event Launch
- [ ] Test keyboard arrow navigation (`←` / `→`), 60fps transitions, and `390px` mobile layout.
- [ ] Run end-to-end **real test order** through Shopify checkout.
- [ ] Deploy to Vercel, connect custom domain, set `.env` variables & `/api/revalidate` webhook.
- [ ] **Go Live for December Event!**
