# Design System Specification — Original Being

---

## 1. Color Tokens
- **Ink / Primary:** `#141414`
- **Body Text:** `#3A3A3A`
- **Muted / Metadata:** `#7A7A7A`
- **Hairline Border:** `#D6D3CD`
- **Studio Canvases:**
  - Cool Mist: `#E7E9EC`
  - Warm Stone: `#EBE6E1`
  - Warm Alabaster: `#FAF9F6`
  - Surface Card: `#F2F0EB`
- **Accent Bars:** Slate `#36414F`, Terracotta `#8C3F2B`, Olive `#5C614E`

---

## 2. Typography (`next/font/google` in `src/app/layout.tsx`)
- **Editorial Serif (`--font-cormorant` / `--font-playfair`):** Watermark titles (`rgba(20,20,20,0.06)`), section headings, manifesto headlines.
- **UI Sans (`--font-inter`):** Navigation (`11px`, `tracking-[0.18em]`, uppercase), product titles, 3–4 line fabric stories, CTAs.
- **Mono Spec (`--font-jetbrains`):** Index overlines (`01 / 10`), GSM specs (`480 GSM`), bag counts.

---

## 3. Key UI States & Edge Cases
- **Out-of-Stock Variant:** Size button muted with `line-through` and disabled state; `Add to Bag` disabled if no variant is available.
- **Empty Search Query:** Search overlay shows 4 featured Drop 01 pieces; unmatched query shows a clear empty-state message.
- **Missing Metafields:** Fall back to `#E7E9EC` stage background and `#141414` accent bar.
- **Reduced Motion:** `HorizontalLookbookHero` respects `useReducedMotion()`.
