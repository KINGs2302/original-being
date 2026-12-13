# Project Rules & Guardrails — Original Being

All changes in this repository must follow these invariants:

---

## 1. Visual & Design Rules
1. **Strict `0px` Corners (Two Circular Exceptions):**
   - Buttons, cards, thumbnails, colorway bars, modals, and inputs use `0px` (`rounded-none`).
   - Circular (`rounded-full`) is reserved exclusively for the **active size indicator ring** (`1px solid #141414`), **tiny swatch dots**, and the **top-right bag count circle**.
2. **Adaptive Studio Palette:**
   - Stage backgrounds use muted studio tones (`#E7E9EC`, `#EBE6E1`, `#FAF9F6`) with smooth transitions (`duration-500`). No saturated neon backgrounds.
3. **Watermark Restraint:**
   - Giant background serif text uses `rgba(20, 20, 20, 0.06)`, `pointer-events-none select-none`, and stays behind the garment portrait.
4. **No Storefront Clutter:**
   - No star ratings, review counts, countdown timers, pop-up wheels, or heavy drop shadows.
5. **Underlined Price Signature:**
   - Stage/editorial price displays use a `1px` bottom border (`border-b border-[#141414] pb-1`).

---

## 2. Engineering & Verification Rules
1. **Server Components for Data:** Fetch product data in Server Components via `getDrop01Products()`; never import `mock.ts` directly in client components.
2. **No Hardcoded Secrets:** Keep Shopify tokens in `.env.local` (never committed).
3. **60fps Motion:** Animate only GPU-composited properties (`transform`, `opacity`, `background-color`).
4. **Phase Verification Gate:** Every phase in `docs/spec/PHASES.md` requires a fresh passing `npm run build` (and `npm run lint` when code changes) before marking complete.
5. **Responsive Parity:** Verify both `390px` mobile and `1440px` desktop layouts for any UI change.
