"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Heart, Plus, ShoppingBag } from "lucide-react";
import { Product, ProductCategory } from "@/lib/shopify/types";
import { formatPrice } from "@/lib/shopify/format";
import { useCart } from "@/components/cart/CartContext";
import { LiquidTabs } from "@/components/layout/LiquidTabs";
import { GlassSegmented } from "@/components/layout/GlassSegmented";

interface ShopStoreClientProps {
  products: Product[];
  initialCategory?: "All" | ProductCategory;
  initialCollection?: string;
  title?: string;
  subtitle?: string;
}

const EASE = [0.65, 0, 0.25, 1] as const;
const SIZE_ORDER = ["XXS", "XS", "S", "M", "L", "XL", "XXL", "2XL", "3XL", "4XL"];
const VIEW_LABELS = ["Front", "Back", "On model", "Details"]; // "On model" is the last uploaded photo
const WISH_KEY = "ob-wishlist";
const mod = (n: number, m: number) => ((n % m) + m) % m;
const clean = (t: string) => t.replace(/spider[\s-]*man/gi, "Spider-Man").replace(/desing/gi, "Design");

/* One backdrop per piece: [light background, deep accent] */
const PALETTE: [string, string][] = [
  ["#dde4c8", "#2f3a18"], ["#ecd6d3", "#4a201f"], ["#d3daf0", "#1b2750"], ["#e8dcc5", "#43331a"],
  ["#cde1e6", "#153a44"], ["#e0d6ec", "#33214a"], ["#f1dac6", "#52290f"], ["#cfe5d7", "#163d29"],
  ["#eee4bc", "#463c0c"], ["#d9dbe0", "#202430"], ["#efd3e0", "#4c1933"], ["#d6e0cf", "#25371f"],
  ["#e6d3c8", "#3f261a"],
];

/* We never erase pixels in the browser (it damages white garments).
   We only check whether the file already has a transparent background. */
const alphaCache = new Map<string, boolean>();

function checkTransparent(url: string, done: (clear: boolean) => void) {
  const known = alphaCache.get(url);
  if (known !== undefined) return done(known);
  const finish = (clear: boolean) => { alphaCache.set(url, clear); done(clear); };
  const img = new Image();
  img.crossOrigin = "anonymous";
  img.onerror = () => finish(false);
  img.onload = () => {
    try {
      const n = 48;
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = n;
      const ctx = canvas.getContext("2d")!;
      ctx.drawImage(img, 0, 0, n, n);
      const d = ctx.getImageData(0, 0, n, n).data;
      finish([0, n - 1, n * (n - 1), n * n - 1].filter((p) => d[p * 4 + 3] < 20).length >= 3);
    } catch {
      finish(false);
    }
  };
  img.src = url;
}

function useTransparent(url: string) {
  const [result, setResult] = useState<{ url: string; clear: boolean }>();
  useEffect(() => {
    if (!url) return;
    let live = true;
    checkTransparent(url, (clear) => { if (live) setResult({ url, clear }); });
    return () => { live = false; };
  }, [url]);
  return alphaCache.get(url) ?? (result?.url === url ? result.clear : undefined);
}

/* Name / tagline swap: old one dims out, new one rises in */
function Swap({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={id}
        className="block"
        initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        exit={{ opacity: 0, y: -6, filter: "blur(4px)" }}
        transition={{ duration: 0.22 }}
      >
        {children}
      </motion.span>
    </AnimatePresence>
  );
}

function Garment({ url, alt, view, zoom }: { url: string; alt: string; view: number; zoom: number }) {
  const clear = useTransparent(url);
  return (
    <div className="h-full w-full [perspective:1200px]">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={view}
          initial={{ rotateY: -70, opacity: 0 }}
          animate={{ rotateY: 0, opacity: 1, scale: zoom }}
          exit={{ rotateY: 70, opacity: 0 }}
          transition={{ duration: 0.24, scale: { duration: 0.7, ease: EASE } }}
          className="flex h-full w-full items-center justify-center"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={url}
            alt={alt}
            draggable={false}
            className={`select-none ${
              clear === undefined
                ? "h-full w-full object-contain"
                : clear
                ? "h-full w-full object-contain [filter:drop-shadow(0_24px_28px_rgba(0,0,0,0.18))]"
                : "max-h-full max-w-full rounded-[28px] shadow-[0_24px_50px_rgba(0,0,0,0.14)]"
            }`}
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function ShopStoreClient({
  products,
  initialCategory = "All",
  initialCollection = "ALL",
  title = "Wear it your way",
  subtitle = "Designed and made in-house.",
}: ShopStoreClientProps) {
  const { addItem, openCart, totalQuantity } = useCart();
  const [category, setCategory] = useState<string>(initialCategory);
  const [pos, setPos] = useState(0); // unbounded, so the carousel never wraps visibly
  const [view, setView] = useState(0);
  const [colorIdx, setColorIdx] = useState(0);
  const [size, setSize] = useState("");
  const [hint, setHint] = useState("");
  const [wish, setWish] = useState<string[]>([]);
  const [narrow, setNarrow] = useState(false);

  useEffect(() => {
    try { setWish(JSON.parse(localStorage.getItem(WISH_KEY) || "[]")); } catch {}
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setNarrow(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const inCollection = useMemo(
    () => products.filter((p) =>
      initialCollection === "ALL" || p.collections?.some((c) => c.handle === initialCollection)),
    [products, initialCollection]
  );
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(inCollection.map((p) => p.category).filter(Boolean)))],
    [inCollection]
  );
  const list = useMemo(
    () => inCollection.filter((p) => category === "All" || p.category === category),
    [inCollection, category]
  );

  useEffect(() => {
    products.forEach((p) => {
      const url = p.colorOptions?.[0]?.image || p.images[0];
      if (!url) return;
      new Image().src = url;
      checkTransparent(url, () => {});
    });
  }, [products]);

  const total = list.length;
  const index = total ? mod(pos, total) : 0;
  const active = total ? list[index] : undefined;
  const color = active?.colorOptions?.[colorIdx];
  const images = (color?.images?.length ? color.images : active?.images) ?? [];
  const front = color?.image || images[0];
  const modelImage = color ? color.modelImage : active?.modelImage;

  const resetChoices = () => { setView(0); setColorIdx(0); setSize(""); setHint(""); };
  const go = (step: number) => {
    if (total < 2 || !step) return;
    setPos((p) => p + step);
    resetChoices();
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest("input, textarea, select")) return;
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const variants = (color?.variants?.length ? color.variants : active?.variants) ?? [];
  const sizes = Array.from(new Set(variants.map((v) => v.size).filter(Boolean))).sort(
    (a, b) => SIZE_ORDER.indexOf(String(a)) - SIZE_ORDER.indexOf(String(b))
  );
  const soldOut = !variants.some((v) => v.availableForSale);
  // Position in the full catalogue, so neighbours always get different backdrops
  const paletteIndex = active ? Math.max(0, products.findIndex((p) => p.id === active.id)) + colorIdx * 5 : 0;
  const [tint, deep] = PALETTE[mod(paletteIndex, PALETTE.length)];
  const colorName = color?.name || active?.colorwayName || "";

  const addToBag = () => {
    if (!active) return;
    if (sizes.length > 1 && !size) return setHint("Select a size first");
    const v = variants.find((x) => (!size || x.size === size) && x.availableForSale);
    if (!v) return setHint("That size is sold out");
    addItem({
      variantId: v.id,
      productId: active.id,
      handle: color?.handle || active.handle,
      title: clean(active.title),
      colorwayName: colorName,
      size: v.size,
      price: v.price,
      currency: active.currency,
      image: front,
    });
  };

  const toggleWish = (id: string) => {
    const next = wish.includes(id) ? wish.filter((x) => x !== id) : [...wish, id];
    setWish(next);
    try { localStorage.setItem(WISH_KEY, JSON.stringify(next)); } catch {}
  };

  // Each piece keeps its DOM position while visible, so both directions animate the same way
  const offsets = total > 1
    ? [0, 1, 2, 3, 4].map((slot) => mod(slot - pos + 2, 5) - 2)
    : total ? [0] : [];
  const spread = narrow ? 52 : 33;
  const views = VIEW_LABELS.map((label, i) => ({ label, i })).filter(
    ({ i }) => i === 0 || i === 3 || (i === 2 ? Boolean(modelImage) : i < images.length)
  );

  return (
    <MotionConfig reducedMotion="user">
      <style>{`
        .ob-store{--ink:var(--ob-ink);
          color:var(--ink);background-color:var(--tint);transition:background-color .8s ease}
        :root[data-theme="dark"] .ob-store{background-color:color-mix(in srgb,var(--deep) 45%,#0e0f0d)}
        .ob-solid{background-color:var(--deep);color:#faf9f6;transition:background-color .8s ease,transform .15s ease}
        :root[data-theme="dark"] .ob-solid{background-color:var(--tint);color:var(--deep)}
        .ob-muted{color:color-mix(in srgb,var(--ink) 58%,transparent)}
        .ob-line{border-color:color-mix(in srgb,var(--ink) 11%,transparent)}
      `}</style>

      <div
        style={{ "--tint": tint, "--deep": deep } as React.CSSProperties}
        className="ob-store flex min-h-[100svh] flex-col overflow-hidden px-4 pt-[76px] md:px-10"
      >
        {/* Category bar */}
        <div className="ob-line flex items-center justify-between gap-3 border-b py-3">
          <div className="min-w-0 overflow-x-auto [scrollbar-width:none]">
            <LiquidTabs
              compact
              className="w-max"
              items={categories.map((c) => ({ id: c, label: c }))}
              activeIndex={Math.max(0, categories.indexOf(category))}
              onSelect={(item) => { setCategory(item.id); setPos(0); resetChoices(); }}
            />
          </div>
          <button type="button" onClick={openCart} className="ob-glass flex shrink-0 items-center gap-3 rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-wider">
            <Heart className="h-3.5 w-3.5" /> {wish.length}
            <span className="ob-line hidden border-l pl-3 sm:inline">Bag {totalQuantity}</span>
          </button>
        </div>

        {!active ? (
          <p className="py-24 text-center text-sm">No products here yet. Pick another category.</p>
        ) : (
          <>
            {/* Stage */}
            <section className="relative flex min-h-[400px] flex-1 flex-col">
              <header className="pointer-events-none relative z-20 pt-4 md:absolute">
                <p className="text-[10px] font-semibold uppercase tracking-wider">{subtitle}</p>
                <h1 className="mt-1.5 max-w-[240px] text-2xl font-bold uppercase leading-[0.95] tracking-tight md:text-3xl">{title}</h1>
              </header>

              <motion.div
                onPanEnd={(_, info) => {
                  if (info.offset.x < -50) go(1);
                  if (info.offset.x > 50) go(-1);
                }}
                className="relative min-h-[320px] flex-1 cursor-grab touch-pan-y active:cursor-grabbing"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={category}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="absolute inset-0"
                  >
{offsets.map((o) => {
                        const p = list[mod(pos + o, total)];
                        const isCenter = o === 0;
                        const otherImages = p.colorOptions?.[0]?.images;
                        const url = isCenter
                          ? (view === 0 ? front : view === 2 ? modelImage ?? front : images[view] ?? front)
                          : p.colorOptions?.[0]?.image || otherImages?.[0] || p.images[0];
                        return (
                          <motion.div
                            key={pos + o}
                            initial={{ x: `${o * spread}%`, opacity: 0, scale: 0.6 }}
                            animate={{
                              x: `${o * spread}%`,
                              scale: isCenter ? 1 : 0.64,
                              opacity: isCenter ? 1 : Math.abs(o) === 1 && view !== 3 ? 0.5 : 0,
                            }}
                            transition={{ duration: 0.7, ease: EASE, opacity: { duration: 0.3 } }}
                            style={{ zIndex: isCenter ? 2 : 1 }}
                            className="pointer-events-none absolute inset-0 flex items-center justify-center py-3"
                          >
                            <div
                              onClick={() => go(o)}
                              className={`relative aspect-[4/5] h-full max-w-[72%] md:max-w-[40%] ${Math.abs(o) < 2 ? "pointer-events-auto" : ""}`}
                            >
                              <Garment
                                url={url}
                                alt={isCenter ? p.title : ""}
                                view={isCenter ? view : 0}
                                zoom={isCenter && view === 3 ? (images[3] ? 1.2 : 2.2) : 1}
                              />
                            </div>
                          </motion.div>
                        );
                      })}
                  </motion.div>
                </AnimatePresence>

                <button
                  type="button"
                  onClick={() => toggleWish(active.id)}
                  aria-label={wish.includes(active.id) ? "Remove from saved" : "Save this piece"}
                  aria-pressed={wish.includes(active.id)}
                  className="ob-glass absolute right-1 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full active:scale-90 md:right-[24%]"
                >
                  <Heart className={`h-4 w-4 ${wish.includes(active.id) ? "fill-current" : ""}`} />
                </button>
              </motion.div>

              {[[active.gsmSpec, "-left-7"], [colorName, "-right-7"]].map(([text, side]) => (
                <p key={side} className={`ob-muted pointer-events-none absolute top-1/2 hidden text-[9px] uppercase tracking-[0.25em] [writing-mode:vertical-rl] md:block ${side}`}>
                  {text}
                </p>
              ))}

              <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 pb-3">
                <LiquidTabs
                  compact
                  className="w-max"
                  items={views.map((v) => ({ id: String(v.i), label: v.label }))}
                  activeIndex={Math.max(0, views.findIndex((v) => v.i === view))}
                  onSelect={(item) => setView(Number(item.id))}
                />
                <p className="ob-muted absolute left-1/2 hidden -translate-x-1/2 text-[9px] uppercase tracking-[0.2em] lg:block">
                  — Drag to explore —
                </p>
                <Link href={`/products/${color?.handle || active.handle}`} className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider">
                  Explore the details <Plus className="h-3.5 w-3.5" />
                </Link>
              </div>
            </section>

            {/* Info panel */}
            <section className="ob-glass grid gap-5 rounded-3xl p-5 md:grid-cols-3 md:items-center md:px-7">
              <div>
                <p className="ob-muted text-[9px] uppercase tracking-[0.2em]">Original Being / {String(index + 1).padStart(3, "0")}</p>
                <h2 className="mt-1 text-2xl font-bold uppercase leading-none tracking-tight md:text-4xl">
                  <Swap id={active.id}>{clean(active.title)}</Swap>
                </h2>
                <p className="ob-muted mt-2 line-clamp-1 text-xs">
                  <Swap id={active.id}>{active.story}</Swap>
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between gap-3">
                  <p className="truncate text-[10px] uppercase tracking-wider">
                    Colour <span className="ob-muted">/ {colorName}</span>
                  </p>
                  {(active.colorOptions?.length ?? 0) > 1 && (
                    <div className="flex flex-wrap gap-2.5 p-1">
                      {active.colorOptions!.map((c, i) => (
                        <button
                          key={`${c.handle}-${c.name}`}
                          type="button"
                          title={c.name}
                          aria-label={c.name}
                          aria-pressed={i === colorIdx}
                          onClick={() => { setColorIdx(i); setView(0); setSize(""); setHint(""); }}
                          style={{ background: c.gradient }}
                          className={`h-4 w-4 rounded-full border border-black/15 transition-transform ${i === colorIdx ? "scale-110 ring-1 ring-current ring-offset-2 ring-offset-transparent" : ""}`}
                        />
                      ))}
                    </div>
                  )}
                </div>
                <div className="mt-2 flex items-center justify-between text-[10px] uppercase tracking-wider">
                  <span>Select size</span>
                  <Link href="/size-guide" className="ob-muted underline underline-offset-2">Size guide</Link>
                </div>
                <GlassSegmented
                  key={`${active.id}-${colorIdx}`}
                  label="Size"
                  className="mt-2"
                  options={sizes.map((s) => ({
                    id: String(s),
                    label: s,
                    disabled: !variants.some((v) => v.size === s && v.availableForSale),
                  }))}
                  value={size}
                  onChange={(s) => { setSize(s); setHint(""); }}
                />
              </div>

              <div>
                <div className="mb-2 flex items-end justify-between gap-3">
                  <p className="text-2xl"><Swap id={`${active.id}-${colorIdx}-${size}-price`}>
                    {!size && new Set(variants.map((v) => v.price)).size > 1 && <span className="ob-muted text-xs">From </span>}
                    {formatPrice(variants.find((v) => v.size === size)?.price ?? (variants.length ? Math.min(...variants.map((v) => v.price)) : active.price), active.currency)}
                  </Swap></p>
                  <p role="status" className="text-[11px] font-medium">{hint}</p>
                </div>
                <button type="button" onClick={addToBag} disabled={soldOut} className="ob-solid flex w-full items-center justify-between rounded-full px-6 py-4 text-[11px] font-semibold uppercase tracking-wider active:scale-[0.98] disabled:opacity-50">
                  {soldOut ? "Sold out" : "Add to bag"} <ShoppingBag className="h-4 w-4" />
                </button>
              </div>
            </section>

            {/* Progress + arrows */}
            <div className="flex items-center justify-between gap-4 py-3">
              <p className="ob-muted hidden w-40 text-[9px] uppercase tracking-[0.2em] md:block">{active.category}</p>
              <div className="flex min-w-0 flex-1 items-center justify-center gap-2 text-[10px]">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div className="flex w-full max-w-[220px] gap-1">
                  {list.map((p, i) => (
                    <button key={p.id} type="button" aria-label={p.title} onClick={() => go(i - index)} className="relative h-5 min-w-0 flex-1">
                      <span className="absolute inset-x-0 top-1/2 h-px bg-current opacity-20" />
                      {i === index && <motion.span layoutId="ob-progress" className="absolute inset-x-0 top-[9px] h-0.5 bg-current" />}
                    </button>
                  ))}
                </div>
                <span className="ob-muted">{String(total).padStart(2, "0")}</span>
              </div>
              <div className="flex w-auto justify-end gap-2 md:w-40">
                <button type="button" aria-label="Previous product" onClick={() => go(-1)} className="ob-glass rounded-xl p-2.5 active:scale-90">
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button type="button" aria-label="Next product" onClick={() => go(1)} className="ob-glass rounded-xl p-2.5 active:scale-90">
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </MotionConfig>
  );
}