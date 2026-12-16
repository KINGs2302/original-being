"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, X } from "lucide-react";
import { Product } from "@/lib/shopify/types";
import { formatPrice } from "@/lib/shopify/format";
import { useCart } from "@/components/cart/CartContext";
import { LiquidGlass } from "@/components/layout/LiquidGlass";
import { ColorSwatchDot } from "./ColorSwatchDot";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const [canHover, setCanHover] = useState(true);
  const [touchOpen, setTouchOpen] = useState(false);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);

  const colorOptions = product.colorOptions;
  const activeColor = colorOptions?.[selectedColorIdx];
  const displayImage = activeColor?.image || product.images[0];
  const displayColorName = activeColor?.name || product.colorwayName;
  const displayHandle = activeColor?.handle || product.handle;
  const activeVariants = activeColor?.variants?.length
    ? activeColor.variants
    : product.variants;
  const displayStageBg = activeColor?.stageBgHex || product.stageBgHex;

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => setCanHover(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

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
      handle: displayHandle,
      title: product.title,
      colorwayName: displayColorName,
      size: variant.size,
      price: variant.price,
      currency: product.currency,
      image: displayImage,
    });
    setTouchOpen(false);
  };

  const showSheet = canHover ? undefined : touchOpen;

  return (
    <div className="group flex flex-col">
      <Link href={`/products/${displayHandle}`} className="block">
        <div
          style={{ backgroundColor: displayStageBg }}
          className="relative aspect-[3/4] w-full overflow-hidden transition-colors duration-300"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={displayImage}
            alt={product.title}
            className={`h-full w-full object-cover object-top transition-transform duration-500 ease-out ${
              canHover ? "group-hover:scale-[1.03]" : ""
            }`}
          />

          {/* Top-left index badge */}
          <span className="absolute top-3 left-3 font-mono-spec text-[10px] uppercase tracking-[0.16em] text-[#141414]/70">
            {product.indexLabel}
          </span>

          {/* Touch-only Quick Add toggle button (replaces hover on mobile/tablet) */}
          {!canHover && (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setTouchOpen((open) => !open);
              }}
              aria-label={touchOpen ? "Close quick add sizes" : "Quick add size"}
              className="liquid-glass absolute right-2.5 bottom-2.5 z-20 flex h-8 w-8 items-center justify-center rounded-full text-[#141414] active:scale-[0.94]"
            >
              {touchOpen ? (
                <X className="h-3.5 w-3.5" />
              ) : (
                <Plus className="h-3.5 w-3.5" />
              )}
            </button>
          )}

          {/* Quick-add size sheet (hover-reveal on PC, tap-toggled on touch) */}
          <LiquidGlass
            variant="sheet"
            refract={false}
            className={`absolute right-2.5 bottom-2.5 left-2.5 rounded-2xl px-2.5 py-2 transition-all duration-300 sm:right-3 sm:bottom-3 sm:left-3 sm:px-3 sm:py-2.5 ${
              canHover
                ? "ob-hover-reveal"
                : showSheet
                  ? "z-10 translate-y-0 opacity-100"
                  : "pointer-events-none translate-y-3 opacity-0"
            }`}
          >
            <p className="mb-1.5 text-center font-mono-spec text-[9px] font-medium uppercase tracking-[0.18em] text-[#3A3A3A]">
              Quick Add
            </p>
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {activeVariants.map((v) => (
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

      <Link href={`/products/${displayHandle}`} className="mt-3 block">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="min-w-0 truncate text-[13px] font-medium text-[#141414] md:text-sm">
            {product.title}
          </h3>
          <span className="shrink-0 text-[13px] font-medium text-[#141414]">
            {formatPrice(product.price, product.currency)}
          </span>
        </div>
        <div className="mt-1 flex items-center justify-between gap-2">
          <p className="min-w-0 truncate font-mono-spec text-[10px] uppercase tracking-wider text-[#7A7A7A]">
            {displayColorName}
          </p>
          <p className="shrink-0 font-mono-spec text-[9px] uppercase tracking-wider text-[#7A7A7A]">
            {product.category}
          </p>
        </div>
      </Link>

      {colorOptions && colorOptions.length > 1 && (
        <div className="mt-2.5 flex flex-wrap items-center gap-2">
          {colorOptions.map((c, idx) => (
            <ColorSwatchDot
              key={`${product.id}-color-${c.handle}-${c.name}`}
              label={c.name}
              imageUrl={c.image}
              fallbackGradient={c.gradient}
              selected={idx === selectedColorIdx}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setSelectedColorIdx(idx);
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
