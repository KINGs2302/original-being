# Spec Pipeline Memory — Original Being

> Living log updated after every phase. Read this first to resume work.

---

## Baseline State (2026-12-07)
- **Initialized `docs/spec/`:** Migrated and streamlined the existing root spec docs into `docs/spec/` (`PRD.md`, `ARCHITECTURE.md`, `RULES.md`, `DESIGN.md`, `PHASES.md`, `MEMORY.md`).
- **Build Verification:** Ran `npm run build` on 2026-12-07 — exited with code `0` (22 static/SSG pages generated: `/`, `/shop`, `/about`, `/size-guide`, `/shipping-returns`, 4 `/collections/[handle]` routes, 10 `/products/[handle]` routes).

---

## Decisions Made
1. **Manageable 5-Experience Scope:** Keep `/shop` as the primary catalog, `/products/[handle]` for individual garments, `/about` + `/size-guide` + `/shipping-returns` for brand/care, and streamline `/` so it doesn't duplicate the full catalog grid and multiple competing heroes.
2. **Spec Location:** Standardized all living spec documents under `docs/spec/` per `spec-pipeline`. (Root legacy `.md` files can be removed or archived once the user confirms.)

---

## Completed Phases
- **Phase 1 (2026-12-07):** Removed the redundant `CollectionIndex` 10-card grid from `src/app/page.tsx` and added a direct `Shop All 10 Pieces` CTA to `/shop` in `src/components/home/BrandManifesto.tsx`. Verified with `npm run build` (exit 0, 22/22 pages built).
- **Phase 2 (2026-12-07):** Added `initialCategory`, `title`, and `subtitle` props to `src/components/shop/ShopStoreClient.tsx` and reused it in `src/app/collections/[handle]/page.tsx`, removing the duplicate collection grid/switcher. Verified with `npm run build` (exit 0, 22/22 pages built).
- **Phase 3 (2026-12-07):** Audited all 10 `mock.ts` image paths against `public/images/products/` (all 10 `.jpg` files exist). Updated `ProductDetailClient.tsx` and `EditorialStage.tsx` to deduplicate `images` and hide thumbnail strips when a product has only 1 unique photo. Left `public/models/arise-hoodie.glb` & `04-arise-hoodie-*.webp` unwired (`ponytail ultra` pushback: not justified for 1/10 items). Verified with `npm run build` (exit 0, 22/22 pages built).
- **Phase 4 (2026-12-07):** Wired `getDrop01Products()` in `src/lib/shopify/client.ts` to query Shopify Storefront GraphQL when `isShopifyConfigured()` is true, falling back to `DROP_01_PRODUCTS` otherwise. Verified with `npm run build` (exit 0, 22/22 pages built). `npm run lint` failed because ESLint is not yet initialized in the repo.
- **Post-Phase 4 (2026-12-07):** Moved `EditorialStage` off `src/app/page.tsx` onto its own `/stage` page (`src/app/stage/page.tsx`), and updated `Navbar.tsx` + `Footer.tsx` links to `/stage`. Verified with `npm run build` (exit 0, 23/23 pages built).

---

## Open Risks / Questions
- `public/models/arise-hoodie.glb`, `04-arise-hoodie-*.webp`, and `@google/model-viewer` remain unused on disk/deps until needed.
- `CartDrawer.tsx` `Proceed to Checkout` is still a local alert placeholder until `.env.local` has live Shopify credentials and `CART_CREATE_MUTATION` is wired.

---

## Exact Next Step
- Add `NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN` and `NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN` to `.env.local` when ready to test live Shopify data & checkout, and visually QA `390px` / `1440px` in a browser.
