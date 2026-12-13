# Project Rules & Guardrails — Original Being

All contributors and AI agents working in this repository must follow these rules without exception.

---

## 1. Visual & Design System Rules (`DESIGN.md` + `refrence_video.mp4`)
1. **Strict `0px` Corners (With One Signature Exception):**
   - Buttons, thumbnails, colorway bars, modals, and inputs must use `rounded-none` (`0px`).
   - The **only** circular elements (`rounded-full`) are the **active size indicator ring** (`1px solid #141414`), **tiny color-swatch dots**, and the **top-right minimal bag icon**.
2. **Adaptive Studio Canvas Discipline:**
   - The stage background must transition smoothly (`duration-500 ease-out`) between muted studio tones (`#E7E9EC`, `#EBE6E1`, `#FAF9F6`). Never use bright saturated neon backgrounds.
3. **Watermark Typography Restraint:**
   - The giant background serif (`Cormorant Garamond` / `Instrument Serif`) must stay ultra-low contrast (`rgba(20, 20, 20, 0.06)`), non-selectable, and strictly behind the model portrait (`z-0`).
4. **No Clutter on the Stage:**
   - **Prohibited:** star ratings, review counts, countdown timers, pop-up discount wheels, or heavy drop shadows (`shadow-md`/`shadow-lg`).
   - Product story copy on the stage must stay concise (3–4 lines max) so the `100dvh` desktop frame never overflows or requires awkward scrolling.
5. **Underlined Price Signature:**
   - Price displays on the stage use a crisp `1px` bottom border (`border-b border-[#141414] pb-1`) matching the reference video.

---

## 2. Engineering & Code Quality Rules
1. **Server Components for Shopify Data:** Fetch the 10 products, variants, and metafields in Next.js Server Components; pass normalized data into `<EditorialStage />` (`'use client'`).
2. **Smooth 60fps Motion:** Animate only GPU-composited properties (`transform`, `opacity`, and background color transitions). Preload adjacent product hero images for instant `<` / `>` switching.
3. **4-Image Gallery Standard:** Every product should support up to 4 `3:4` images in the right thumbnail rail (gracefully hiding empty slots if fewer are uploaded).
4. **No Hardcoded Secrets:** Store Shopify tokens in `.env.local` (gitignored). Provide safe fallback mock data in `src/lib/shopify/mock.ts` only for local UI preview when env vars are absent.

---

## 3. E-Commerce & Launch Rules
1. **Shopify as Single Source of Truth:** Prices, stock availability, payments, and shipping live in Shopify Admin.
2. **Mobile (`390px`) & Desktop (`1440px`) Parity:** Verify that the mobile layout converts the left/right rails into clean touch-friendly (`44×44px`) horizontal controls without clipping the model or text.
