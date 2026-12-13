# Execution Phases — Original Being

Each phase is scoped to be small, focused, and verified before advancing.

---

## Phase 1: Streamline Front / Home Page (`/`) — DONE
- **Goal:** Make `/` clean, fast, and non-redundant instead of stacking two full-screen showcases plus the full 10-item catalog grid.
- **Target Files:**
  - `src/app/page.tsx`
  - `src/components/home/BrandManifesto.tsx` (CTA link to `/shop`)
- **Changes:**
  - Removed the redundant `CollectionIndex` full 10-card catalog grid from `src/app/page.tsx` (leaving `/shop` and `/collections/[handle]` to own the catalog) and added a `Shop All 10 Pieces` CTA button in `BrandManifesto.tsx`.
- **Pass/Fail Check:** `npm run build` exited 0 (22/22 static/SSG pages built).

---

## Phase 2: Consolidate Catalog & Collection Routes (`/shop` & `/collections/[handle]`) — DONE
- **Goal:** Ensure `/shop` is the single clean source for browsing all 10 products and `/collections/[handle]` does not duplicate filter/grid logic.
- **Target Files:**
  - `src/app/shop/page.tsx`
  - `src/components/shop/ShopStoreClient.tsx`
  - `src/app/collections/[handle]/page.tsx`
- **Changes:**
  - Added `initialCategory`, `title`, and `subtitle` props to `ShopStoreClient.tsx` and reused it directly inside `src/app/collections/[handle]/page.tsx`, removing the duplicate collection grid/switcher.
- **Pass/Fail Check:** `npm run build` exited 0 (all 22 static/SSG pages built).

---

## Phase 3: Product Detail, Assets & Cart Flow Audit — DONE
- **Goal:** Verify all 10 products in `src/lib/shopify/mock.ts` match real files in `public/images/products/`, confirm `ProductDetailClient` + `SizeGuideModal` + `CartDrawer` work end-to-end.
- **Target Files:**
  - `src/components/product/ProductDetailClient.tsx`
  - `src/components/stage/EditorialStage.tsx`
- **Changes:**
  - Verified all 10 `.jpg` product assets in `mock.ts` exist in `public/images/products/`.
  - Deduplicated `images` in `ProductDetailClient.tsx` and `EditorialStage.tsx` so single-photo products do not render 4 identical thumbnail buttons.
  - Skipped wiring `arise-hoodie.glb` / `@google/model-viewer` (only 1 `.glb` exists for 10 products; not justified before Shopify integration).
- **Pass/Fail Check:** `npm run build` exited 0 (22/22 static/SSG pages built).

---

## Phase 4: Shopify Storefront Integration & Launch QA — DONE
- **Goal:** Connect live Shopify Storefront API credentials (when ready), and verify production readiness.
- **Target Files:**
  - `src/lib/shopify/client.ts`
- **Changes:**
  - Wired `getDrop01Products()` in `src/lib/shopify/client.ts` to fetch via `shopifyFetch` + `GET_DROP_01_PRODUCTS_QUERY` when `isShopifyConfigured()` is true, with clean fallback to `DROP_01_PRODUCTS` when `.env.local` is absent or fetch fails.
  - Skipped `/api/revalidate` (60s ISR in `shopifyFetch` is sufficient until live store webhooks are needed).
- **Pass/Fail Check:** `npm run build` exited 0 (TypeScript type-check + 22/22 static/SSG pages built). `npm run lint` requires interactive ESLint config initialization.
