"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ChevronLeft, ChevronRight, MoreVertical } from "lucide-react";
import { Product } from "@/lib/shopify/types";
import { formatPrice, isDarkHex } from "@/lib/shopify/format";
import { LiquidGlass } from "@/components/layout/LiquidGlass";

interface HorizontalLookbookHeroProps {
  products: Product[];
}

const LOOKBOOK_PHOTO_CLASS =
  "ob-lookbook-photo h-full w-full rounded-[22px] object-cover object-top";

export function HorizontalLookbookHero({ products }: HorizontalLookbookHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [productIndex, setProductIndex] = useState(0);
  const [activeBeat, setActiveBeat] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const active = products[productIndex] || products[0];
  const next = products[(productIndex + 1) % products.length] || products[0];
  const activePhotos = active.characterImages?.length ? active.characterImages : active.images;
  const nextPhotos = next.characterImages?.length ? next.characterImages : next.images;

  // Scroll-driven progress across the 300vh sticky container (0 -> 0.5 -> 1)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest < 0.22) setActiveBeat(0);
    else if (latest < 0.56) setActiveBeat(1);
    else setActiveBeat(2);
  });

  // Multi-speed horizontal parallax with a hold plateau (0.72 -> 0.90) on Keyframe 3
  const photo1X = useTransform(scrollYProgress, [0, 0.38, 0.72, 1], ["0vw", "-110vw", "-150vw", "-150vw"]);
  const photo2X = useTransform(scrollYProgress, [0, 0.38, 0.72, 1], ["0vw", "-38vw", "-95vw", "-95vw"]);
  const photo3X = useTransform(scrollYProgress, [0, 0.38, 0.72, 1], ["0vw", "-54vw", "-135vw", "-135vw"]);
  const photo4X = useTransform(scrollYProgress, [0, 0.38, 0.72, 1], ["0vw", "-34vw", "-102vw", "-102vw"]);
  const photo5X = useTransform(scrollYProgress, [0, 0.38, 0.72, 1], ["0vw", "-12vw", "-102vw", "-102vw"]);
  const ghostX = useTransform(scrollYProgress, [0, 0.38, 0.72, 1], ["0vw", "-18vw", "-36vw", "-36vw"]);

  // Details block (peaks at 0.38)
  const detailsX = useTransform(scrollYProgress, [0, 0.2, 0.38, 0.56, 0.72], [
    "55vw",
    "25vw",
    "0vw",
    "-30vw",
    "-60vw",
  ]);
  const detailsOpacity = useTransform(scrollYProgress, [0.12, 0.3, 0.46, 0.6], [0, 1, 1, 0]);

  // Offer block & Teaser: arrives by 0.72, HOLDS steady 0.72 -> 0.90, then fades/exits 0.90 -> 1.00
  const offerX = useTransform(scrollYProgress, [0.45, 0.72, 0.9, 1], ["50vw", "0vw", "0vw", "-12vw"]);
  const offerOpacity = useTransform(scrollYProgress, [0.52, 0.7, 0.9, 1], [0, 1, 1, 0]);
  const offerMaskY = useTransform(scrollYProgress, [0.56, 0.72, 0.9, 1], ["100%", "0%", "0%", "-100%"]);
  const offerRotate = useTransform(scrollYProgress, [0.56, 0.72, 0.9, 1], [3.5, 0, 0, -2]);
  const teaserX = useTransform(scrollYProgress, [0.52, 0.72, 0.9, 1], ["120%", "0%", "0%", "120%"]);

  const scrollToBeat = (beat: number) => {
    const el = containerRef.current;
    if (!el) return;
    const maxScroll = el.offsetHeight - window.innerHeight;
    const stops = [0, 0.38, 0.78]; // Beat 2 lands squarely in the hold plateau
    const targetTop = el.offsetTop + (stops[beat] ?? 0) * maxScroll;
    window.scrollTo({ top: targetTop, behavior: "smooth" });
  };

  const handleNext = () => {
    if (activeBeat < 2) {
      scrollToBeat(activeBeat + 1);
    } else {
      setProductIndex((p) => (p + 1) % products.length);
      scrollToBeat(0);
    }
  };

  const handlePrev = () => {
    if (activeBeat > 0) {
      scrollToBeat(activeBeat - 1);
    } else {
      setProductIndex((p) => (p - 1 + products.length) % products.length);
      scrollToBeat(2);
    }
  };

  const selectProduct = (idx: number) => {
    setProductIndex(idx);
    setMenuOpen(false);
    scrollToBeat(0);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const isDarkStage = isDarkHex(active.stageBgHex);

  return (
    <div
      ref={containerRef}
      style={{ backgroundColor: active.stageBgHex }}
      className="ob-lookbook-stage relative h-[380vh] w-full transition-colors duration-700 ease-out"
    >
      <section
        style={
          {
            backgroundColor: active.stageBgHex,
            "--stage-glow": active.stageGlowHex || "rgba(255, 255, 255, 0.35)",
          } as React.CSSProperties
        }
        className={`ob-lookbook-stage ob-ambient-stage sticky top-0 h-[100dvh] w-full overflow-hidden transition-colors duration-700 ease-out ${
          isDarkStage ? "text-[#FAF9F6]" : "text-[#141414]"
        }`}
      >
        {/* Top subtle scroll-beat indicator under global navbar */}
        <div className="pointer-events-none absolute top-[84px] left-[4.9vw] z-40">
          <LiquidGlass
            variant="pill"
            refract
            className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5"
          >
            <span
              style={{ backgroundColor: active.accentBarHex }}
              className="h-1.5 w-1.5 rounded-full"
            />
            <span className="font-mono-spec text-[9px] font-medium uppercase tracking-[0.2em]">
              0{activeBeat + 1} / 03 · Lookbook
            </span>
          </LiquidGlass>
        </div>

        {/* LAYER 2 (z-10): BACKGROUND CUTOUT PHOTOS (Photo 2 & Photo 4 — behind Watermark!) */}
        <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
          <motion.div
            style={prefersReducedMotion ? undefined : { x: photo2X }}
            className="absolute bottom-[22vh] left-[42vw] hidden h-[42vh] w-[20vw] max-w-[240px] will-change-transform md:block"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activePhotos[1] || activePhotos[0]}
              alt=""
              className={LOOKBOOK_PHOTO_CLASS}
            />
          </motion.div>

          <motion.div
            style={prefersReducedMotion ? undefined : { x: photo4X }}
            className="absolute bottom-[22vh] left-[114vw] hidden h-[42vh] w-[20vw] max-w-[240px] will-change-transform md:block"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activePhotos[3] || activePhotos[0]}
              alt=""
              className={LOOKBOOK_PHOTO_CLASS}
            />
          </motion.div>
        </div>

        {/* LAYER 3 (z-20): GIANT LIQUID LENS GLASS WATERMARK TEXT */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 flex items-center overflow-hidden select-none"
        >
          <motion.div
            style={prefersReducedMotion ? undefined : { x: ghostX }}
            className="pl-[6vw] will-change-transform"
          >
            <span className="ob-liquid-lens-text whitespace-nowrap text-[clamp(64px,9.6vw,144px)] leading-none font-semibold uppercase tracking-[0.04em]">
              {activeBeat === 0 ? "ORIGINAL BEING" : active.title}
            </span>
          </motion.div>
        </div>

        {/* LAYER 4 (z-30): EDITORIAL COPY, OFFER CTA & NEXT TEASER CARD */}
        <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
          {/* Slide 2: THE DETAILS Floating Liquid Glass Card */}
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { x: detailsX, opacity: detailsOpacity }
            }
            className="pointer-events-auto absolute top-1/2 left-[8vw] max-w-[290px] -translate-y-1/2 md:left-[56vw]"
          >
            <div className="liquid-glass-card rounded-3xl p-6">
              <div className="flex items-center gap-2">
                <span className="inline-block h-px w-4 bg-[#141414]/40" />
                <span className="font-mono-spec text-[9px] uppercase tracking-[0.18em] text-[#7A7A7A]">
                  The Details
                </span>
              </div>
              <h2 className="mt-2.5 text-[17px] font-semibold tracking-tight text-[#141414]">
                {active.colorwayName} · {active.category}
              </h2>
              <p className="mt-2.5 text-[12px] leading-[1.6] text-[#3A3A3A]">
                {active.story}
              </p>
              <span className="mt-4 inline-block rounded-full border border-[#141414]/15 bg-white/60 px-3 py-1 font-mono-spec text-[10px] uppercase tracking-[0.14em] text-[#141414]">
                {active.gsmSpec}
              </span>
            </div>
          </motion.div>

          {/* Slide 3: OFFER BLOCK (Masked Skew Reveal) */}
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { x: offerX, opacity: offerOpacity }
            }
            className="pointer-events-auto absolute inset-0 flex items-center justify-end pr-[4.9vw] md:justify-center md:pl-[38vw]"
          >
            <div className="flex flex-col items-center text-center">
              <div className="overflow-hidden">
                <motion.h2
                  style={
                    prefersReducedMotion
                      ? undefined
                      : { y: offerMaskY, rotate: offerRotate }
                  }
                  className={`text-[36px] leading-tight font-semibold uppercase tracking-[0.06em] md:text-[52px] ${
                    isDarkStage ? "text-[#FAF9F6]" : "text-[#141414]"
                  }`}
                >
                  {active.title}
                </motion.h2>
              </div>

              <div className="mt-4 overflow-hidden">
                <motion.div
                  style={prefersReducedMotion ? undefined : { y: offerMaskY }}
                  className="flex items-center justify-center gap-4 text-[15px]"
                >
                  <span
                    className={`font-semibold ${
                      isDarkStage ? "text-[#FAF9F6]" : "text-[#141414]"
                    }`}
                  >
                    {formatPrice(active.price, active.currency)}
                  </span>
                  <span
                    className={`line-through ${
                      isDarkStage ? "text-[#FAF9F6]/55" : "text-[#7A7A7A]"
                    }`}
                  >
                    {formatPrice(active.price + (active.currency === "INR" ? 500 : 35), active.currency)}
                  </span>
                </motion.div>
              </div>

              <div className="mt-8">
                <motion.div
                  style={
                    prefersReducedMotion
                      ? undefined
                      : { y: offerMaskY, rotate: offerRotate }
                  }
                >
                  <Link
                    href={`/products/${active.handle}`}
                    className={`ob-cta-primary inline-flex h-[48px] items-center justify-center rounded-full px-9 text-[11px] font-semibold uppercase tracking-[0.2em] shadow-[0_10px_28px_rgba(20,20,20,0.18)] transition-all hover:-translate-y-0.5 active:scale-[0.97] ${
                      isDarkStage
                        ? "bg-[#FAF9F6] text-[#141414] hover:bg-white"
                        : "bg-[#141414] text-[#FAF9F6] hover:bg-black"
                    }`}
                  >
                    Purchase Item
                  </Link>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Photo 6: Framed Teaser Card peeking at right edge on Slide 3 */}
          <motion.button
            onClick={() => {
              setProductIndex((p) => (p + 1) % products.length);
              scrollToBeat(0);
            }}
            aria-label={`Next product: ${next.title}`}
            style={
              prefersReducedMotion
                ? undefined
                : { x: teaserX, opacity: offerOpacity }
            }
            className="liquid-glass-card pointer-events-auto absolute top-1/2 right-0 hidden h-[333px] w-[124px] -translate-y-1/2 overflow-hidden rounded-l-2xl md:block"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={nextPhotos[0]}
              alt={next.title}
              className="h-full w-full object-cover object-top opacity-90 transition-opacity hover:opacity-100"
            />
            <span className="liquid-glass absolute bottom-3 left-2.5 rounded-full px-2.5 py-1 font-mono-spec text-[9px] uppercase tracking-[0.14em] text-[#141414]">
              Next →
            </span>
          </motion.button>
        </div>

        {/* LAYER 5 (z-40): FOREGROUND CUTOUT PHOTOS (Photos 1, 3, 5 — in FRONT of Watermark & Copy!) */}
        <div className="pointer-events-none absolute inset-0 z-40 overflow-hidden">
          <motion.div
            style={prefersReducedMotion ? undefined : { x: photo1X }}
            className="absolute bottom-[8vh] left-[7vw] h-[68vh] w-[42vw] max-w-[390px] will-change-transform md:bottom-[7vh] md:left-[9vw] md:h-[74vh]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activePhotos[0]}
              alt={active.title}
              className={LOOKBOOK_PHOTO_CLASS}
            />
          </motion.div>

          <motion.div
            style={prefersReducedMotion ? undefined : { x: photo3X }}
            className="absolute bottom-[6vh] left-[69vw] h-[72vh] w-[42vw] max-w-[430px] will-change-transform md:bottom-[5vh] md:h-[78vh]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activePhotos[2] || activePhotos[0]}
              alt=""
              className={LOOKBOOK_PHOTO_CLASS}
            />
          </motion.div>

          <motion.div
            style={prefersReducedMotion ? undefined : { x: photo5X }}
            className="absolute bottom-[6vh] left-[120vw] hidden h-[76vh] w-[38vw] max-w-[390px] will-change-transform md:block"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activePhotos[0]}
              alt=""
              className={LOOKBOOK_PHOTO_CLASS}
            />
          </motion.div>
        </div>

        {/* LAYER 6 (z-50): FIXED CHROME — Bottom-Left Liquid Glass Counter Pill */}
        <div className="absolute bottom-5 left-[4.9vw] z-50">
          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{ y: 16, opacity: 0, scaleY: 0.92 }}
                animate={{ y: 0, opacity: 1, scaleY: 1 }}
                exit={{ y: 12, opacity: 0, scaleY: 0.94 }}
                transition={{ type: "spring", stiffness: 280, damping: 28 }}
                style={{ transformOrigin: "bottom" }}
                className="liquid-sheet-backdrop liquid-sheet-lip mb-3 w-[290px] rounded-2xl p-2 text-[#1A1A1A]"
              >
                <p className="px-3 py-1.5 font-mono-spec text-[9px] uppercase tracking-[0.18em] text-[#5A5A5A]">
                  Collection ({products.length})
                </p>
                <div className="max-h-60 space-y-1 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  {products.map((p, idx) => (
                    <button
                      key={p.id}
                      onClick={() => selectProduct(idx)}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs transition-colors ${
                        idx === productIndex
                          ? "liquid-glass-card font-medium text-[#141414]"
                          : "hover:bg-white/50"
                      }`}
                    >
                      <span className="truncate capitalize">{p.title}</span>
                      <span className="font-mono-spec text-[10px] opacity-75">
                        {p.indexLabel}
                      </span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <LiquidGlass
            variant="pill"
            refract
            interactive
            className="flex h-[52px] w-[270px] overflow-hidden rounded-full sm:w-[290px]"
          >
            <button
              onClick={handleNext}
              className="flex flex-1 items-center gap-3 px-5 text-left text-[13px] font-medium text-[#141414] transition-colors hover:bg-white/35"
            >
              <span className="shrink-0 font-mono-spec text-[12px]">
                {active.indexLabel}
              </span>
              <span className="inline-block h-px w-5 shrink-0 bg-[#141414]/40" />
              <span className="shrink-0 font-mono-spec text-[12px]">
                {String(products.length).padStart(2, "0")}
              </span>
              <span className="ml-1 truncate capitalize">{active.title}</span>
            </button>

            <button
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Open all products menu"
              className="flex w-[44px] shrink-0 items-center justify-center border-l border-[#141414]/10 text-[#141414] transition-colors hover:bg-white/35"
            >
              <MoreVertical className="h-4 w-4" />
            </button>
          </LiquidGlass>
        </div>

        {/* LAYER 6 (z-50): FIXED CHROME — Bottom-Right Liquid Glass Arrow Pill */}
        <LiquidGlass
          variant="pill"
          refract
          interactive
          className="absolute right-[4.9vw] bottom-5 z-50 flex items-center gap-1 rounded-full p-1"
        >
          <button
            onClick={handlePrev}
            aria-label="Previous slide"
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#1A1A1A] transition-colors hover:bg-white/55 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1A1A1A]"
          >
            <ChevronLeft className="h-5 w-5 stroke-[1.25]" />
          </button>
          <button
            onClick={handleNext}
            aria-label="Next slide"
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#1A1A1A] transition-colors hover:bg-white/55 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1A1A1A]"
          >
            <ChevronRight className="h-5 w-5 stroke-[1.25]" />
          </button>
        </LiquidGlass>
      </section>
    </div>
  );
}
