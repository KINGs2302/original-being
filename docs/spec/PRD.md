# Product Requirements Document (PRD) — Original Being

**Project:** Original Being — Online Flagship Storefront (Drop 01: December 2026 Event)  
**Stack:** Next.js 15 (App Router, TypeScript) + Tailwind CSS v4 + Framer Motion + Shopify Storefront API  
**Catalog Size:** 10 Curated Products (`T-Shirts`, `Hoodies`, `Jackets`)

---

## 1. Goal
Deliver a **clean, manageable, story-driven luxury apparel storefront** for Original Being's 10-piece *Drop 01* capsule without redundant pages or bloated home-page stacking.

---

## 2. Manageable Page Architecture (5 Core Experiences)

| Route | Purpose | What Belongs Here |
|---|---|---|
| **`/` (Home / Front Page)** | Editorial entry & brand hook | **One** primary hero showcase (`HorizontalLookbookHero` or `EditorialStage`), concise `BrandManifesto`, and a direct CTA to `/shop` (not a full duplicate catalog grid). |
| **`/shop` (Store)** | Complete 10-piece shopping catalog | Filterable grid (`All`, `T-Shirts`, `Hoodies`, `Jackets`), quick size/colorway scanning, and links to `/products/[handle]`. |
| **`/products/[handle]` (PDP)** | Deep-linkable garment page | 4-angle `3:4` gallery, garment story, GSM spec, `XS`–`XL` selector, `SizeGuideModal`, and `Add to Bag`. |
| **`/about` (Brand Story)** | Editorial narrative | *Original Being* craft philosophy, GSM fabric story, and December 2026 event context. |
| **`/size-guide` & `/shipping-returns`** | Client Care | Garment measurements, fit notes, shipping timelines, and return policy. |

*(Global overlays in `layout.tsx`: `Navbar` with Search overlay + slide-over `CartDrawer`.)*

---

## 3. Explicit Out-of-Scope (To Keep the Project Manageable)
- No user accounts, login, or order-history dashboard (handled by Shopify hosted checkout/emails).
- No product reviews, star ratings, wishlists, or pop-up discount wheels.
- No duplicate full-catalog grids on the home page (`/`) when `/shop` already owns the catalog.
- No multi-currency or multi-language switching for Drop 01.

---

## 4. Measurable Acceptance Criteria
1. **Focused Home Page:** `/` loads a single cohesive hero + manifesto + CTA to `/shop` without stacking two competing full-screen product switchers and a full 10-card grid.
2. **All 10 Products Browsable & Purchasable:** Every item in `Drop 01` has working category filtering in `/shop`, a dedicated `/products/[handle]` page, and `Add to Bag` -> `CartDrawer` flow.
3. **Clean Build & Lint:** `npm run build` and `npm run lint` pass with zero TypeScript or route errors.
4. **Responsive Parity:** Usable without horizontal overflow at `390px` (mobile) and `1440px` (desktop).
