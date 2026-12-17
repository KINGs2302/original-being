"use client";

import React, { useMemo, useState } from "react";
import { LayoutGrid, Grid3x3, Search, SlidersHorizontal } from "lucide-react";
import { Product, ProductCategory } from "@/lib/shopify/types";
import { ProductCard } from "@/components/product/ProductCard";
import { LiquidTabs } from "@/components/layout/LiquidTabs";

interface ShopStoreClientProps {
  products: Product[];
  initialCategory?: "All" | ProductCategory;
  initialCollection?: string;
  title?: string;
  subtitle?: string;
}

const PREFERRED_CATEGORY_ORDER = ["T-Shirts", "Hoodies", "Sweatshirts", "Jackets", "Shorts"];
const SIZE_ORDER = ["XXS", "XS", "S", "M", "L", "XL", "XXL", "2XL", "3XL", "4XL"];

type SortOption = "featured" | "price-asc" | "price-desc";

export function ShopStoreClient({
  products,
  initialCategory = "All",
  initialCollection = "ALL",
  title = "Original Being Store",
  subtitle = "Browse the full collection. Filter by silhouette, size, or fabric weight, and hover any piece to quick-add.",
}: ShopStoreClientProps) {
  const [category, setCategory] = useState<"All" | ProductCategory>(initialCategory);
  const [collectionFilter, setCollectionFilter] = useState<string>(initialCollection);
  const [sizeFilter, setSizeFilter] = useState<string>("ALL");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [query, setQuery] = useState("");
  const [columns, setColumns] = useState<3 | 4>(3);

  const categories = useMemo(() => {
    const seen = new Set<string>();
    products.forEach((p) => {
      if (p.category?.trim()) seen.add(p.category.trim());
    });
    const sorted = Array.from(seen).sort((a, b) => {
      const ia = PREFERRED_CATEGORY_ORDER.indexOf(a);
      const ib = PREFERRED_CATEGORY_ORDER.indexOf(b);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return a.localeCompare(b);
    });
    return ["All", ...sorted];
  }, [products]);

  const collections = useMemo(() => {
    const map = new Map<string, string>();
    products.forEach((p) => {
      p.collections?.forEach((c) => {
        if (c.handle && !map.has(c.handle)) map.set(c.handle, c.title || c.handle);
      });
    });
    return Array.from(map.entries()).map(([handle, label]) => ({ handle, label }));
  }, [products]);

  const sizes = useMemo(() => {
    const seen = new Set<string>();
    products.forEach((p) => {
      p.variants.forEach((v) => {
        if (v.size?.trim()) seen.add(v.size.trim());
      });
    });
    const sorted = Array.from(seen).sort((a, b) => {
      const ia = SIZE_ORDER.indexOf(a.toUpperCase());
      const ib = SIZE_ORDER.indexOf(b.toUpperCase());
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return a.localeCompare(b);
    });
    return ["ALL", ...sorted];
  }, [products]);

  const filtered = useMemo(() => {
    let list = [...products];

    if (collectionFilter !== "ALL") {
      list = list.filter((p) =>
        p.collections?.some((c) => c.handle === collectionFilter)
      );
    }

    if (category !== "All") {
      list = list.filter((p) => p.category === category);
    }

    if (sizeFilter !== "ALL") {
      list = list.filter(
        (p) =>
          p.variants.some((v) => v.size === sizeFilter && v.availableForSale) ||
          p.colorOptions?.some((c) =>
            c.variants.some((v) => v.size === sizeFilter && v.availableForSale)
          )
      );
    }

    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.colorwayName.toLowerCase().includes(q) ||
          p.gsmSpec.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.colorOptions?.some((c) => c.name.toLowerCase().includes(q)) ||
          p.collections?.some((c) => c.title.toLowerCase().includes(q))
      );
    }

    if (sortBy === "price-asc") {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      list.sort((a, b) => b.price - a.price);
    }

    return list;
  }, [products, collectionFilter, category, sizeFilter, sortBy, query]);

  return (
    <div className="min-h-screen bg-[#FAF9F6] pt-[68px] text-[#141414]">
      {/* Store Editorial Header */}
      <section className="border-b border-[#D6D3CD] bg-[#EBE6E1]/50 px-5 py-14 md:px-10 lg:px-14">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono-spec text-[10px] uppercase tracking-[0.2em] text-[#7A7A7A]">
            Original Being · Shopping Store
          </p>
          <div className="mt-3 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h1 className="font-serif-editorial text-4xl tracking-[-0.01em] md:text-5xl">
                {title}
              </h1>
              <p className="mt-2 max-w-xl text-xs leading-relaxed text-[#3A3A3A]">
                {subtitle}
              </p>
            </div>
            <p className="font-mono-spec text-[11px] uppercase tracking-[0.16em] text-[#7A7A7A]">
              Showing {filtered.length} of {products.length} Pieces
            </p>
          </div>
        </div>
      </section>

      {/* Filter & Control Toolbar */}
      <section className="liquid-glass-sheet sticky top-[68px] z-30 border-b border-[#D6D3CD]/70 px-4 py-3 sm:top-[78px] sm:px-5 sm:py-3.5 md:px-10 lg:px-14">
        <div className="mx-auto flex max-w-7xl flex-col gap-2.5 sm:gap-3">
          {/* Row 1: Dynamic Category Tabs (scrolls cleanly without wrapping or flickering) */}
          <div className="flex w-full items-center overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <LiquidTabs
              className="w-fit min-w-0 shrink-0"
              items={categories.map((cat) => {
                const count =
                  cat === "All"
                    ? products.length
                    : products.filter((p) => p.category === cat).length;
                return { id: cat, label: `${cat} (${count})` };
              })}
              activeIndex={Math.max(0, categories.indexOf(category))}
              onSelect={(item) => setCategory(item.id)}
            />
          </div>

          {/* Row 2: Search, Collection, Size, Sort & Grid Density */}
          <div className="flex flex-col gap-2.5 md:flex-row md:flex-wrap md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
              {/* Search */}
              <div className="liquid-nav-track liquid-focus-ring min-w-[140px] flex-1 px-3 py-1.5 sm:flex-none">
                <Search className="mr-1.5 h-3.5 w-3.5 shrink-0 text-[#7A7A7A]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter designs..."
                  className="w-full bg-transparent text-xs text-[#141414] placeholder:text-[#7A7A7A] focus:outline-none sm:w-40"
                />
              </div>

              {/* Dynamic Collection Selector (shown only when Shopify collections exist) */}
              {collections.length > 0 && (
                <select
                  aria-label="Filter by collection"
                  value={collectionFilter}
                  onChange={(e) => setCollectionFilter(e.target.value)}
                  className="liquid-nav-track liquid-focus-ring min-h-[34px] shrink-0 cursor-pointer px-3 py-1.5 font-mono-spec text-[10px] uppercase tracking-wider text-[#141414] focus:outline-none sm:px-3.5"
                >
                  <option value="ALL">Collection: All</option>
                  {collections.map((col) => (
                    <option key={col.handle} value={col.handle}>
                      {col.label}
                    </option>
                  ))}
                </select>
              )}

              {/* Dynamic Size Filter with Liquid Lens */}
              <div className="flex w-full items-center gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:w-auto sm:max-w-full">
                <SlidersHorizontal className="h-3 w-3 shrink-0 text-[#7A7A7A]" />
                <LiquidTabs
                  compact
                  className="shrink-0"
                  items={sizes.map((sz) => ({ id: sz, label: sz }))}
                  activeIndex={Math.max(0, sizes.indexOf(sizeFilter))}
                  onSelect={(item) => setSizeFilter(item.id)}
                />
              </div>
            </div>

            <div className="flex items-center justify-between gap-2.5 sm:justify-end">
              {/* Sort */}
              <select
                aria-label="Sort products"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="liquid-nav-track liquid-focus-ring min-h-[34px] shrink-0 cursor-pointer px-3 py-1.5 font-mono-spec text-[10px] uppercase tracking-wider text-[#141414] focus:outline-none sm:px-3.5"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>

              {/* Grid Toggle with Liquid Lens */}
              <div className="hidden lg:block">
                <LiquidTabs
                  compact
                  items={[
                    {
                      id: "3",
                      label: <Grid3x3 className="h-3.5 w-3.5" />,
                    },
                    {
                      id: "4",
                      label: <LayoutGrid className="h-3.5 w-3.5" />,
                    },
                  ]}
                  activeIndex={columns === 3 ? 0 : 1}
                  onSelect={(item) => setColumns(item.id === "3" ? 3 : 4)}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="px-4 py-8 sm:px-5 sm:py-12 md:px-10 lg:px-14">
        <div className="mx-auto max-w-7xl">
          {filtered.length === 0 ? (
            <div className="rounded-3xl border border-[#D6D3CD] bg-[#F2F0EB]/60 py-20 text-center">
              <p className="font-serif-editorial text-2xl text-[#141414]">
                No matching pieces found.
              </p>
              <p className="mt-2 text-xs text-[#7A7A7A]">
                Try clearing your size or keyword filter to view all designs.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory("All");
                  setCollectionFilter("ALL");
                  setSizeFilter("ALL");
                  setQuery("");
                }}
                className="mt-6 rounded-full bg-[#141414] px-6 py-3 text-[11px] uppercase tracking-[0.16em] text-[#FAF9F6] transition-transform active:scale-[0.98]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div
              className={`grid grid-cols-2 gap-x-3 gap-y-10 md:gap-x-6 md:gap-y-14 ${
                columns === 4 ? "md:grid-cols-3 lg:grid-cols-4" : "md:grid-cols-3"
              }`}
            >
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
