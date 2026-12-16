"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Ruler } from "lucide-react";
import { Product } from "@/lib/shopify/types";
import { formatPrice } from "@/lib/shopify/format";
import { useCart } from "@/components/cart/CartContext";
import { SizeGuideModal } from "./SizeGuideModal";
import { ProductCard } from "./ProductCard";
import { LiquidTabs } from "@/components/layout/LiquidTabs";
import { LiquidGlass } from "@/components/layout/LiquidGlass";
import { ColorSwatchDot } from "./ColorSwatchDot";

interface ProductDetailClientProps {
  product: Product;
  initialColorHandle?: string;
  relatedProducts?: Product[];
}

export function ProductDetailClient({
  product,
  initialColorHandle,
  relatedProducts = [],
}: ProductDetailClientProps) {
  const colorOptions = product.colorOptions;
  const initialColorIdx = colorOptions?.length
    ? Math.max(
        0,
        colorOptions.findIndex((c) => c.handle === initialColorHandle)
      )
    : 0;
  const [selectedColorIdx, setSelectedColorIdx] = useState<number>(initialColorIdx);
  const activeColor = colorOptions?.[selectedColorIdx];
  const activeVariants = activeColor?.variants?.length
    ? activeColor.variants
    : product.variants;
  const activeColorName = activeColor?.name || product.colorwayName;
  const activeStageBg = activeColor?.stageBgHex || product.stageBgHex;
  const activeAccentBar = activeColor?.accentBarHex || product.accentBarHex;
  const activeHandle = activeColor?.handle || product.handle;

  const defaultSize =
    activeVariants.find((v) => v.size === "M" && v.availableForSale)?.size ||
    activeVariants.find((v) => v.availableForSale)?.size ||
    activeVariants[0]?.size ||
    "M";
  const [selectedSize, setSelectedSize] = useState<string>(defaultSize);
  const [activeImage, setActiveImage] = useState(0);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const { addItem } = useCart();

  const activeVariant =
    activeVariants.find((v) => v.size === selectedSize && v.availableForSale) ||
    activeVariants.find((v) => v.availableForSale);

  const rawGallery = activeColor?.images?.length ? activeColor.images : product.images;
  const galleryImages = Array.from(new Set(rawGallery)).slice(0, 4);

  const handleAdd = () => {
    if (!activeVariant) return;
    addItem({
      variantId: activeVariant.id,
      productId: product.id,
      handle: activeHandle,
      title: product.title,
      colorwayName: activeColorName,
      size: activeVariant.size,
      price: activeVariant.price,
      currency: product.currency,
      image: galleryImages[0] || product.images[0],
    });
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] pt-[68px] text-[#141414]">
      {/* Breadcrumb Bar */}
      <div className="border-b border-[#E2DFD7] px-5 py-4 md:px-10 lg:px-14">
        <div className="mx-auto flex max-w-6xl items-center gap-2 font-mono-spec text-[10px] uppercase tracking-[0.18em] text-[#7A7A7A]">
          <Link href="/" className="hover:text-[#141414]">
            Lookbook
          </Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-[#141414]">
            Store
          </Link>
          <span>/</span>
          <Link
            href={`/shop?category=${encodeURIComponent(product.category)}`}
            className="hover:text-[#141414]"
          >
            {product.category}
          </Link>
          <span>/</span>
          <span className="truncate text-[#141414]">{product.title}</span>
        </div>
      </div>

      {/* Main 2-Column PDP */}
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-8 sm:gap-10 sm:px-5 sm:py-12 md:grid-cols-12 md:px-10">
        {/* Left: 4-Angle Gallery */}
        <div className="md:col-span-7">
          <div
            style={{ backgroundColor: activeStageBg }}
            className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl transition-colors duration-300"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={galleryImages[activeImage] || galleryImages[0]}
              alt={`${product.title} angle ${activeImage + 1}`}
              className="h-full w-full object-cover object-top"
            />
            {galleryImages.length > 1 && (
              <LiquidGlass
                variant="pill"
                refract
                className="absolute bottom-4 left-4 rounded-full px-3.5 py-1.5 font-mono-spec text-[10px] tracking-[0.18em] text-[#141414]"
              >
                {String(activeImage + 1).padStart(2, "0")} /{" "}
                {String(galleryImages.length).padStart(2, "0")}
              </LiquidGlass>
            )}
          </div>

          {galleryImages.length > 1 && (
            <div className="mt-3 grid grid-cols-4 gap-3">
              {galleryImages.map((img, idx) => (
                <button
                  key={`${product.id}-gallery-${idx}`}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  style={{ backgroundColor: activeStageBg }}
                  className={`aspect-[3/4] overflow-hidden rounded-xl border transition-all ${
                    activeImage === idx
                      ? "border-[#141414] opacity-100"
                      : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img}
                    alt=""
                    className="h-full w-full object-cover object-top"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Info, Size Selector, Specs */}
        <div className="md:col-span-5 md:pt-2">
          <p className="font-mono-spec text-[10px] uppercase tracking-[0.2em] text-[#7A7A7A]">
            {product.category} · {product.gsmSpec}
          </p>
          <h1 className="mt-3 text-2xl font-medium tracking-tight sm:text-3xl">{product.title}</h1>
          <div className="mt-2 flex items-center gap-2.5">
            <span
              style={{ backgroundColor: activeAccentBar }}
              className="inline-block h-2.5 w-2.5 rounded-full"
            />
            <p className="font-mono-spec text-xs uppercase tracking-wider text-[#7A7A7A]">
              Color: {activeColorName}
            </p>
          </div>

          <div className="mt-5">
            <span className="inline-block border-b border-[#141414] pb-1 text-lg font-semibold">
              {formatPrice(activeVariant?.price ?? product.price, product.currency)}
            </span>
          </div>

          <p className="mt-6 text-sm leading-relaxed text-[#3A3A3A]">{product.story}</p>

          {/* Color Gradient Selector */}
          {colorOptions && colorOptions.length > 1 && (
            <div className="mt-8">
              <div className="flex items-center justify-between">
                <span className="font-mono-spec text-[10px] uppercase tracking-[0.18em] text-[#7A7A7A]">
                  Select Color · {activeColorName}
                </span>
                <span className="font-mono-spec text-[10px] uppercase tracking-[0.16em] text-[#7A7A7A]">
                  {colorOptions.length} Shades
                </span>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                {colorOptions.map((c, idx) => (
                  <ColorSwatchDot
                    key={`${product.id}-pdp-color-${c.handle}-${c.name}`}
                    label={c.name}
                    imageUrl={c.image}
                    fallbackGradient={c.gradient}
                    size="md"
                    selected={idx === selectedColorIdx}
                    onClick={() => {
                      setSelectedColorIdx(idx);
                      setActiveImage(0);
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Size Selector + Size Guide Trigger */}
          <div className="mt-8">
            <div className="flex items-center justify-between">
              <span className="font-mono-spec text-[10px] uppercase tracking-[0.18em] text-[#7A7A7A]">
                Select Size
              </span>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(true)}
                className="liquid-glass liquid-glass-interactive inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#141414] active:scale-[0.96]"
              >
                <Ruler className="h-3 w-3" />
                <span>Size Guide</span>
              </button>
            </div>

            <div className="mt-3 flex max-w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <LiquidTabs
                className="w-fit shrink-0"
                items={activeVariants.map((variant) => ({
                  id: variant.id,
                  label: variant.size,
                  disabled: !variant.availableForSale,
                }))}
                activeIndex={Math.max(
                  0,
                  activeVariants.findIndex(
                    (v) => v.size === selectedSize && v.availableForSale
                  )
                )}
                onSelect={(_item, idx) => {
                  const chosen = activeVariants[idx];
                  if (chosen?.availableForSale) setSelectedSize(chosen.size);
                }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            disabled={!activeVariant}
            className="mt-8 flex h-12 w-full items-center justify-center rounded-full bg-[#141414] text-[11px] font-medium uppercase tracking-[0.2em] text-[#FAF9F6] transition-all hover:bg-black active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-[#B5B2AA]"
          >
            {activeVariant ? `Add to Bag — ${activeVariant.size}` : "Sold Out"}
          </button>

          {/* Specs */}
          <div className="mt-10 space-y-3 text-xs">
            <div className="liquid-glass-card rounded-2xl p-4">
              <p className="font-mono-spec text-[10px] uppercase tracking-[0.16em] text-[#7A7A7A]">
                Fabric &amp; Construction
              </p>
              <p className="mt-1.5 text-[#3A3A3A]">
                {product.gsmSpec}. Pre-shrunk, enzyme-washed, and double-needle stitched.
              </p>
            </div>
            <div className="liquid-glass-card rounded-2xl p-4">
              <p className="font-mono-spec text-[10px] uppercase tracking-[0.16em] text-[#7A7A7A]">
                Garment Care
              </p>
              <p className="mt-1.5 text-[#3A3A3A]">
                Machine wash cold inside out with like colors. Lay flat to dry to preserve
                silhouette and fabric density.
              </p>
            </div>
            <div className="liquid-glass-card rounded-2xl p-4">
              <p className="font-mono-spec text-[10px] uppercase tracking-[0.16em] text-[#7A7A7A]">
                Shipping &amp; Returns
              </p>
              <p className="mt-1.5 text-[#3A3A3A]">
                Dispatches within 48 hours via Shopify Fulfillment. 14-day unworn exchanges.{" "}
                <Link href="/shipping-returns" className="underline underline-offset-4">
                  Full Policy
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Related Pieces */}
      {relatedProducts.length > 0 && (
        <section className="border-t border-[#E2DFD7] px-5 py-16 md:px-10 lg:px-14">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono-spec text-[10px] uppercase tracking-[0.2em] text-[#7A7A7A]">
                  Complete the Uniform
                </p>
                <h2 className="font-serif-editorial mt-2 text-3xl text-[#141414]">
                  More Essentials
                </h2>
              </div>
              <Link
                href="/shop"
                className="liquid-glass liquid-glass-interactive rounded-full px-4 py-2 font-mono-spec text-[10px] uppercase tracking-[0.18em] text-[#141414]"
              >
                View All
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-4 md:gap-x-6">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      <SizeGuideModal
        isOpen={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
        category={product.category}
      />
    </div>
  );
}
