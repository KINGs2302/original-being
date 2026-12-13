"use client";

import React from "react";
import Link from "next/link";
import { Product } from "@/lib/shopify/types";
import { formatPrice } from "@/lib/shopify/format";
import { useCart } from "@/components/cart/CartContext";
import { LiquidGlass } from "@/components/layout/LiquidGlass";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();

  const handleQuickAdd = (
    e: React.MouseEvent,
    variant: Product["variants"][number]
  ) => {
    e.preventDefault();
    e.stopPropagation();
    if (!variant.availableForSale) return;
    addItem({
      variantId: variant.id,
      productId: product.id,
      handle: product.handle,
      title: product.title,
      colorwayName: product.colorwayName,
      size: variant.size,
      price: variant.price,
      currency: product.currency,
      image: product.images[0],
    });
  };

  return (
    <div className="group flex flex-col">
      <Link href={`/products/${product.handle}`} className="block">
        <div
          style={{ backgroundColor: product.stageBgHex }}
          className="relative aspect-[3/4] w-full overflow-hidden"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.images[0]}
            alt={product.title}
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />

          {/* Top-left index badge */}
          <span className="absolute top-3 left-3 font-mono-spec text-[10px] uppercase tracking-[0.16em] text-[#141414]/70">
            {product.indexLabel}
          </span>

          {/* Quick-add size bar on desktop hover */}
          <LiquidGlass
            variant="sheet"
            refract={false}
            className="absolute right-3 bottom-3 left-3 hidden translate-y-4 rounded-2xl px-3 py-2.5 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 md:block"
          >
            <p className="mb-1.5 text-center font-mono-spec text-[9px] font-medium uppercase tracking-[0.18em] text-[#3A3A3A]">
              Quick Add
            </p>
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {product.variants.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  disabled={!v.availableForSale}
                  onClick={(e) => handleQuickAdd(e, v)}
                  className={`flex h-7 min-w-7 items-center justify-center rounded-full px-2 text-[10px] font-semibold uppercase tracking-wider transition-colors ${
                    v.availableForSale
                      ? "border border-[#141414]/20 bg-white/80 text-[#141414] hover:border-[#141414] hover:bg-[#141414] hover:text-[#FAF9F6]"
                      : "cursor-not-allowed bg-white/30 text-[#141414]/40 line-through"
                  }`}
                >
                  {v.size}
                </button>
              ))}
            </div>
          </LiquidGlass>
        </div>
      </Link>

      <Link href={`/products/${product.handle}`} className="mt-3 block">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="text-[13px] font-medium text-[#141414] md:text-sm">
            {product.title}
          </h3>
          <span className="text-[13px] font-medium text-[#141414]">
            {formatPrice(product.price, product.currency)}
          </span>
        </div>
        <div className="mt-1 flex items-center justify-between gap-2">
          <p className="font-mono-spec text-[10px] uppercase tracking-wider text-[#7A7A7A]">
            {product.colorwayName}
          </p>
          <p className="font-mono-spec text-[9px] uppercase tracking-wider text-[#7A7A7A]">
            {product.category}
          </p>
        </div>
      </Link>
    </div>
  );
}
