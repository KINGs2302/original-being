# System Architecture — Original Being

**Frontend:** Next.js (App Router, TypeScript) + Tailwind CSS + Framer Motion  
**Backend / Commerce Engine:** Shopify (Storefront GraphQL API + Shopify Admin + Metafields)  
**Hosting & CDN:** Vercel + Shopify CDN (`cdn.shopify.com`)

---

## 1. High-Level Architecture

```
┌───────────────────────────┐        GraphQL (HTTPS)        ┌─────────────────────────────┐
│   Customer Browser        │ ◄───────────────────────────► │   Next.js App Router        │
│   • Editorial 100dvh Stage│                               │   (Vercel Edge / SSR / ISR) │
│   • Framer Motion Slides  │                               └──────────────┬──────────────┘
│   • Slide-Over Bag Drawer │                                              │
└───────────────────────────┘               Storefront API + Metafields    │
                                            + /api/revalidate Webhook      ▼
                                                            ┌─────────────────────────────┐
                                                            │   Shopify Backend           │
                                                            │   • 10 Products + 4 Images  │
                                                            │   • Metafields (bg_hex, GSM)│
                                                            │   • Cart & Hosted Checkout  │
                                                            │   • Payments & Shipping     │
                                                            └─────────────────────────────┘
```

---

## 2. Proposed Next.js Project Structure

```text
src/
├── app/
│   ├── layout.tsx                 # Fonts (Cormorant Garamond, Inter, JetBrains Mono), CartProvider
│   ├── page.tsx                   # Server Component fetching all 10 Drop 01 products -> <EditorialStage />
│   ├── globals.css                # Tailwind CSS + DESIGN.md adaptive CSS variables
│   ├── collections/
│   │   └── [handle]/page.tsx      # 10-Product Index Grid view (All / T-Shirts / Hoodies / Jackets)
│   ├── products/
│   │   └── [handle]/page.tsx      # Deep-linkable PDP (4-angle gallery, size guide, story, Add to Bag)
│   ├── pages/
│   │   ├── about/page.tsx         # Original Being Brand Story & December Event
│   │   ├── size-guide/page.tsx
│   │   └── shipping-returns/page.tsx
│   └── api/
│       └── revalidate/route.ts    # Shopify webhook for instant stock/price updates
├── components/
│   ├── stage/                     # Reference-video 100dvh Editorial Showcase
│   │   ├── EditorialStage.tsx     # Orchestrates active product, adaptive bg hex, keyboard/arrow nav
│   │   ├── WatermarkTitle.tsx     # Oversized low-contrast serif category backdrop
│   │   ├── SizeRail.tsx           # Left vertical XS–XL selector with 1px circular ring
│   │   ├── StoryPanel.tsx         # Index overline, title, story, underlined price, Add to Bag
│   │   ├── ThumbnailRail.tsx      # Right 4-angle portrait strip + < / > arrows
│   │   └── ColorwayBar.tsx        # Bottom-left garment-matched colorway/next-piece bar
│   ├── layout/
│   │   ├── FloatingHeader.tsx     # Top-left wordmark, category filter, top-right circular Bag
│   │   └── Footer.tsx             # Dark #141414 footer (below-the-fold / secondary pages)
│   ├── product/
│   │   ├── ProductCard.tsx        # 3:4 portrait card for Index Grid view
│   │   └── SizeGuideModal.tsx
│   └── cart/
│       ├── CartContext.tsx        # Client state synced with Shopify Cart ID
│       └── CartDrawer.tsx         # Slide-over bag + Shopify checkoutUrl redirect
└── lib/
    └── shopify/
        ├── client.ts              # Shopify Storefront GraphQL fetch wrapper
        ├── queries.ts             # getProducts (with metafields + 4 images), getCart
        ├── mutations.ts           # cartCreate, cartLinesAdd, cartLinesUpdate, cartLinesRemove
        └── types.ts               # Normalized TypeScript types + fallback Drop 01 mock data
```

---

## 3. Shopify Metafields for Editorial Stage
To drive the video-style adaptive studio without hardcoding colors in React, define these **Product Metafields** in Shopify Admin (with clean defaults if omitted):
- `custom.stage_bg_hex` (Single line text, e.g., `#E7E9EC` or `#EBE6E1`) — Stage background tint.
- `custom.accent_bar_hex` (Single line text, e.g., `#36414F` or `#8C3F2B`) — Bottom-left colorway bar fill.
- `custom.watermark_label` (Single line text, e.g., `Over Jackets`, `Heavy Hoodies`, `Boxy Tees`) — Giant background serif text.
- `custom.gsm_spec` (Single line text, e.g., `480 GSM · 100% Organic French Terry`) — Displayed in the mono spec overline.

---

## 4. Environment Variables Required
```env
NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN=your-store.myshopify.com
NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN=xxxxxxxxxxxxxxxxxxxx
SHOPIFY_API_VERSION=2026-01
SHOPIFY_REVALIDATION_SECRET=your-webhook-secret
```
