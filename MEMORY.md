# Project Memory — Original Being

> Persistent context log for decisions, reference media, architecture, and open items across sessions.

---

## Brand & Launch Context
- **Brand Name:** Original Being
- **Category:** Minimal, premium clothing brand (T-Shirts, Hoodies, Jackets, Essentials)
- **Launch Catalog:** 10 curated products (*Drop 01*)
- **Target Launch:** December 2026 Event

## Confirmed Tech Stack
- **Frontend:** Custom **Next.js** (App Router, TypeScript) + **Tailwind CSS** + **Framer Motion**
- **Backend / Commerce:** **Shopify** (Headless via Storefront GraphQL API + Metafields for stage colors/GSM; Shopify Admin for inventory, payments, and shipping)

## Confirmed Visual Direction (`refrence_for_the_home_page..mp4` + `refrence_video.mp4` + `DESIGN.md`)
- **Opening Homepage (`HorizontalLookbookHero.tsx`):** Full-viewport (`100dvh`) 3-beat horizontal-panning lookbook (Trio + Watermark → In Details Story → December Capsule Purchase + Next-Piece Peek) with bottom-left 10-piece switcher bar.
- **Primary Purchasing Stage (`EditorialStage.tsx`):** Full-viewport (`100dvh`) interactive editorial product stage (inspired by `refrence_video.mp4` + Fear of God / Aimé Leon Dore / Buck Mason / Kith).
- **Key Signature Elements Observed in Reference Video:**
  1. **Adaptive Studio Backdrop:** Smoothly shifts between Cool Mist (`#E7E9EC`) and Warm Stone (`#EBE6E1`) per garment.
  2. **Oversized Serif Watermark:** Giant low-contrast category text (`Cormorant Garamond`, `rgba(20,20,20,0.06)`) behind the studio model portrait.
  3. **Left Vertical Size Rail:** `XS`–`XL` stack with a `1px` circular ring (`○`) around the selected size.
  4. **Editorial Story & Underlined Price:** Index overline (`01 / 10`), Title, 3–4 line fabric/brand story, bold underlined price (`border-b border-[#141414]`), and sharp `0px` `Add to Bag` CTA.
  5. **Right 4-Angle Thumbnail Rail + `<` / `>` Arrows:** Instant angle/product switching.
  6. **Bottom-Left Colorway Bar:** Solid garment-matched bar (`#36414F`, `#8C3F2B`) showing `01 — 03 · Colorway / Next Piece`.

## Workspace Artifacts Updated
- `PRD.md` — Updated for full-viewport editorial stage + secondary pages
- `DESIGN.md` — Updated with video-referenced tokens, adaptive studio palette, and stage components
- `ARCHITECTURE.md` — Added `src/components/stage/*` + Shopify Metafields schema
- `rules.md` — Added stage layout, watermark, underlined price, and 60fps animation rules
- `pashes.md` — Updated 4-phase December 2026 launch roadmap
- `MEMORY.md` — This persistent project memory file

## Pending User Inputs (Next Step)
- [ ] Brand story & December event copy
- [ ] 10-product details (titles, categories, prices, sizes, GSM/fabric stories, colorway names)
- [ ] Studio photos (up to 4 `3:4` angles per product) & `ORIGINAL BEING` SVG logo
- [ ] Shopify store domain & Storefront API token (or confirmation to scaffold Phase 2 with mock data first)
