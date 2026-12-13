# System Architecture — Original Being

**Frontend:** Next.js 15 (App Router, TypeScript) + Tailwind CSS v4 + Framer Motion  
**Commerce Backend:** Shopify Storefront GraphQL API (with local mock fallback in `src/lib/shopify/mock.ts`)

---

## 1. Current Workspace Module Map

```text
src/
├── app/
│   ├── layout.tsx                   # Fonts, CartProvider, Navbar, CartDrawer
│   ├── page.tsx                     # Home / Front Page (/)
│   ├── shop/page.tsx                # Full Drop 01 Store (/shop)
│   ├── collections/[handle]/page.tsx# Category-filtered collection view
│   ├── products/[handle]/page.tsx   # SSG Product Detail Page (10 routes)
│   ├── about/page.tsx               # Brand Story
│   ├── size-guide/page.tsx          # Sizing & Fit
│   └── shipping-returns/page.tsx    # Shipping & Return Policies
├── components/
│   ├── home/
│   │   ├── HorizontalLookbookHero.tsx # 300vh scroll-driven 3-beat lookbook
│   │   └── BrandManifesto.tsx         # Editorial manifesto section
│   ├── stage/
│   │   └── EditorialStage.tsx         # 100dvh interactive stage + Add to Bag
│   ├── shop/
│   │   └── ShopStoreClient.tsx        # /shop client filter & grid
│   ├── product/
│   │   ├── CollectionIndex.tsx        # Filterable 10-piece grid
│   │   ├── ProductCard.tsx            # 3:4 portrait card
│   │   ├── ProductDetailClient.tsx    # PDP gallery, size selector, Add to Bag
│   │   └── SizeGuideModal.tsx         # Modal size chart
│   ├── cart/
│   │   ├── CartContext.tsx            # Cart state & Shopify checkout sync
│   │   └── CartDrawer.tsx             # Slide-over shopping bag
│   └── layout/
│       ├── Navbar.tsx                 # Fixed header, collections dropdown, search, bag
│       └── Footer.tsx                 # Dark #141414 footer
└── lib/shopify/
    ├── types.ts                       # Product, ProductVariant, Cart types
    ├── client.ts                      # getDrop01Products(), Storefront API wrapper
    ├── queries.ts                     # GraphQL queries
    └── mock.ts                        # 10-product Drop 01 local dataset
```

---

## 2. Data Flow & State Ownership
- **Catalog Data (Server-Owned):** `getDrop01Products()` runs in Next.js Server Components (`layout.tsx`, `page.tsx`, `shop/page.tsx`, `collections/[handle]/page.tsx`, `products/[handle]/page.tsx`). When Shopify env vars are absent, it returns `MOCK_PRODUCTS` from `src/lib/shopify/mock.ts`.
- **Cart State (Client-Owned):** `CartContext.tsx` owns bag items, drawer open/close state, and quantity mutations, rendered globally via `CartDrawer.tsx`.
- **UI Filter & Stage State (Local Component State):** Active product index, selected size, and category filters live inside their respective client components (`EditorialStage`, `ShopStoreClient`, `CollectionIndex`, `ProductDetailClient`).

---

## 3. External Boundaries & Shopify Metafields
- `NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN`
- `NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN`
- Product Metafields: `custom.stage_bg_hex`, `custom.accent_bar_hex`, `custom.watermark_label`, `custom.gsm_spec`.
