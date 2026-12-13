"use client";

import React, { useMemo, useState } from "react";
import { LayoutGrid, Grid3x3, Search, SlidersHorizontal } from "lucide-react";
import { Product, ProductCategory } from "@/lib/shopify/types";
import { ProductCard } from "@/components/product/ProductCard";
import { LiquidTabs } from "@/components/layout/LiquidTabs";

interface ShopStoreClientProps {
  products: Product[];
  initialCategory?: "All" | ProductCategory;
  title?: string;
  subtitle?: string;
}

const CATEGORIES: Array<"All" | ProductCategory> = [
  "All",
  "T-Shirts",
  "Hoodies",
  "Jackets",
  "Shorts",
];

const SIZES = ["ALL", "XS", "S", "M", "L", "XL"] as const;

type SortOption = "featured" | "price-asc" | "price-desc";

export function ShopStoreClient({
  products,
  initialCategory = "All",
  title = "Original Being Store",
  subtitle = "Browse the full collection. Filter by silhouette, size, or fabric weight, and hover any piece to quick-add.",
}: ShopStoreClientProps) {
  const [category, setCategory] = useState<"All" | ProductCategory>(initialCategory);
  const [sizeFilter, setSizeFilter] = useState<(typeof SIZES)[number]>("ALL");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [query, setQuery] = useState("");
  const [columns, setColumns] = useState<3 | 4>(3);

  const filtered = useMemo(() => {
    let list = [...products];

    if (category !== "All") {
      list = list.filter((p) => p.category === category);
    }

    if (sizeFilter !== "ALL") {
      list = list.filter((p) =>
        p.variants.some((v) => v.size === sizeFilter && v.availableForSale)
      );
    }

    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.colorwayName.toLowerCase().includes(q) ||
          p.gsmSpec.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    if (sortBy === "price-asc") {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      list.sort((a, b) => b.price - a.price);
    }

    return list;
  }, [products, category, sizeFilter, sortBy, query]);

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
      <section className="liquid-glass-sheet sticky top-[78px] z-30 border-b border-[#D6D3CD]/70 px-5 py-4 md:px-10 lg:px-14">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
          {/* Category Tabs with iOS 26 Liquid Lens */}
          <LiquidTabs
            className="w-fit max-w-full shrink-0 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            items={CATEGORIES.map((cat) => {
              const count =
                cat === "All"
                  ? products.length
                  : products.filter((p) => p.category === cat).length;
              return { id: cat, label: `${cat} (${count})` };
            })}
            activeIndex={Math.max(0, CATEGORIES.indexOf(category))}
            onSelect={(item) => setCategory(item.id as "All" | ProductCategory)}
          />

          {/* Search, Size, Sort & Grid Density */}
          <div className="flex flex-wrap items-center gap-2.5 xl:flex-nowrap">
            {/* Search */}
            <div className="liquid-nav-track liquid-focus-ring shrink-0 px-3 py-1.5">
              <Search className="mr-1.5 h-3.5 w-3.5 shrink-0 text-[#7A7A7A]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter designs..."
                className="w-32 bg-transparent text-xs text-[#141414] placeholder:text-[#7A7A7A] focus:outline-none sm:w-36"
              />
            </div>

            {/* Size Filter with Liquid Lens */}
            <div className="flex items-center gap-1.5">
              <SlidersHorizontal className="h-3 w-3 text-[#7A7A7A]" />
              <LiquidTabs
                compact
                items={SIZES.map((sz) => ({ id: sz, label: sz }))}
                activeIndex={Math.max(0, SIZES.indexOf(sizeFilter))}
                onSelect={(item) =>
                  setSizeFilter(item.id as (typeof SIZES)[number])
                }
              />
            </div>

            {/* Sort */}
            <select
              aria-label="Sort products"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="liquid-nav-track liquid-focus-ring shrink-0 cursor-pointer px-3.5 py-1.5 font-mono-spec text-[10px] uppercase tracking-wider text-[#141414] focus:outline-none"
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
      </section>

      {/* Product Grid */}
      <section className="px-5 py-12 md:px-10 lg:px-14">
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
