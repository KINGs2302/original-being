"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  AnimatePresence,
  MotionValue,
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

const AmbientStageCanvas = dynamic(
  () =>
    import("@/components/home/AmbientStageCanvas").then(
      (mod) => mod.AmbientStageCanvas
    ),
  { ssr: false }
);

interface HorizontalLookbookHeroProps {
  products: Product[];
}

interface JourneyStep {
  step: string;
  label: string;
  detail: string;
}

interface PhotoSlotConfig {
  slotIndex: number;
  x: MotionValue<string>;
  className: string;
  compact?: boolean;
  priorityAlt?: boolean;
}

const LOOKBOOK_PHOTO_CLASS =
  "ob-lookbook-photo h-full w-full rounded-[22px] object-cover object-top";

const FALLBACK_IMAGE = "/images/brand/original-being-logo.jpg";

const JOURNEY_BY_CATEGORY: Record<string, { origin: string; craft: string }> = {
  "T-Shirts": {
    origin: "Long-staple combed organic jersey knitted for crisp drape.",
    craft: "High-ribbed zero-torque collar with twin-needle coverstitch seams.",
  },
  Hoodies: {
    origin: "Custom-milled heavyweight fleece engineered for sculptural volume.",
    craft: "Double-layered structured hood, wide cuffs, and zero drawstrings.",
  },
  Jackets: {
    origin: "Weather-ready Italian wool and dry-waxed twill outer shells.",
    craft: "Concealed storm plackets, horn hardware, and tailored layering fit.",
  },
};

function getQualityJourney(product: Product): JourneyStep[] {
  const profile = JOURNEY_BY_CATEGORY[product.category] ?? {
    origin: "Small-batch custom-milled textile selected for enduring weight.",
    craft: "Reinforced seam architecture engineered to hold form over time.",
  };

  return [
    {
      step: "01",
      label: `Material · ${product.gsmSpec}`,
      detail: profile.origin,
    },
    {
      step: "02",
      label: "Construction · Tailored Block",
      detail: profile.craft,
    },
    {
      step: "03",
      label: "Finish · Quiet Permanence",
      detail:
        "Enzyme garment-washed and pre-shrunk in numbered runs for lasting depth.",
    },
  ];
}

/** Pick the last uploaded design photo for a product, falling back cleanly if needed. */
function getLastDesignPhoto(product: Product): string {
  const pool = product.characterImages?.length
    ? product.characterImages
    : product.images;
  return pool[pool.length - 1] || product.images[0] || FALLBACK_IMAGE;
}

function LookbookPhotoSlot({
  product,
  x,
  className,
  compact = false,
  priorityAlt = false,
  prefersReducedMotion,
}: {
  product: Product;
  x: MotionValue<string>;
  className: string;
  compact?: boolean;
  priorityAlt?: boolean;
  prefersReducedMotion: boolean;
}) {
  return (
    <motion.div
      style={prefersReducedMotion ? undefined : { x }}
      className={`${className} pointer-events-auto`}
    >
      <Link
        href={`/products/${product.handle}`}
        aria-label={`View details for ${product.title}`}
        className="group relative block h-full w-full overflow-hidden rounded-[22px]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={getLastDesignPhoto(product)}
          alt={priorityAlt ? product.title : ""}
          className={`${LOOKBOOK_PHOTO_CLASS} transition-transform duration-500 ease-out group-hover:scale-[1.025]`}
        />

        {compact ? (
          <div className="pointer-events-none absolute inset-x-2 bottom-2.5 flex translate-y-2 flex-col items-center gap-1 rounded-2xl border border-white/60 px-2.5 py-2 text-center opacity-0 shadow-[0_8px_20px_rgba(20,20,20,0.16)] transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 liquid-glass-sheet">
            <p className="w-full truncate text-[10px] font-medium tracking-tight text-[#141414]">
              {product.title}
            </p>
            <span className="rounded-full bg-[#141414] px-2.5 py-1 font-mono-spec text-[8px] font-medium uppercase tracking-[0.14em] text-[#FAF9F6]">
              View Details →
            </span>
          </div>
        ) : (
          <div className="pointer-events-none absolute inset-x-3 bottom-3 flex translate-y-2 items-center justify-between gap-2 rounded-2xl border border-white/60 px-3.5 py-2.5 opacity-0 shadow-[0_10px_28px_rgba(20,20,20,0.16)] transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 liquid-glass-sheet">
            <div className="min-w-0">
              <p className="truncate text-[12px] font-medium tracking-tight text-[#141414]">
                {product.title}
              </p>
              <p className="font-mono-spec text-[9px] uppercase tracking-[0.14em] text-[#5A5A5A]">
                {formatPrice(product.price, product.currency)}
              </p>
            </div>
            <span className="shrink-0 rounded-full bg-[#141414] px-3 py-1.5 font-mono-spec text-[9px] font-medium uppercase tracking-[0.16em] text-[#FAF9F6]">
              View Details →
            </span>
          </div>
        )}
      </Link>
    </motion.div>
  );
}

export function HorizontalLookbookHero({ products }: HorizontalLookbookHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [productIndex, setProductIndex] = useState(0);
  const [activeBeat, setActiveBeat] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const prefersReducedMotion = Boolean(useReducedMotion());

  // Each of the 7 photo frames showcases a distinct randomized design
  const slotProducts = Array.from(
    { length: 7 },
    (_, offset) => products[(productIndex + offset) % products.length] || products[0]
  );

  // Beat-synced spotlight product so Details, Quality Journey & Offer match the centered photo
  const spotlightIndexByBeat = [0, 2, 4, 6];
  const active = slotProducts[spotlightIndexByBeat[activeBeat] ?? 0] || products[0];

  const batchAdvance = products.length > 7 ? 7 : 1;
  const journeySteps = getQualityJourney(active);

  // Scroll-driven progress across the 480vh sticky container (4 beats: 0 -> 0.30 -> 0.55 -> 0.80)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest < 0.18) setActiveBeat(0);
    else if (latest < 0.44) setActiveBeat(1);
    else if (latest < 0.68) setActiveBeat(2);
    else setActiveBeat(3);
  });

  // Multi-speed horizontal parallax across 7 lookbook photo frames with a hold plateau (0.74 -> 0.90) on Beat 4
  const photo1X = useTransform(
    scrollYProgress,
    [0, 0.3, 0.55, 0.74, 1],
    ["0vw", "-95vw", "-155vw", "-180vw", "-180vw"]
  );
  const photo2X = useTransform(
    scrollYProgress,
    [0, 0.3, 0.55, 0.74, 1],
    ["0vw", "-34vw", "-82vw", "-110vw", "-110vw"]
  );
  const photo3X = useTransform(
    scrollYProgress,
    [0, 0.3, 0.55, 0.74, 1],
    ["0vw", "-46vw", "-106vw", "-138vw", "-138vw"]
  );
  const photo4X = useTransform(
    scrollYProgress,
    [0, 0.3, 0.55, 0.74, 1],
    ["0vw", "-26vw", "-96vw", "-145vw", "-145vw"]
  );
  const photo5X = useTransform(
    scrollYProgress,
    [0, 0.3, 0.55, 0.74, 1],
    ["0vw", "-18vw", "-98vw", "-165vw", "-165vw"]
  );
  const photo6X = useTransform(
    scrollYProgress,
    [0, 0.3, 0.55, 0.74, 1],
    ["0vw", "-22vw", "-78vw", "-148vw", "-148vw"]
  );
  const photo7X = useTransform(
    scrollYProgress,
    [0, 0.3, 0.55, 0.74, 1],
    ["0vw", "-20vw", "-68vw", "-158vw", "-158vw"]
  );
  const ghostX = useTransform(
    scrollYProgress,
    [0, 0.3, 0.55, 0.74, 1],
    ["0vw", "-14vw", "-28vw", "-42vw", "-42vw"]
  );

  const backgroundSlots: PhotoSlotConfig[] = [
    {
      slotIndex: 1,
      x: photo2X,
      compact: true,
      className:
        "absolute bottom-[22vh] left-[42vw] hidden h-[42vh] w-[20vw] max-w-[240px] will-change-transform md:block",
    },
    {
      slotIndex: 3,
      x: photo4X,
      compact: true,
      className:
        "absolute bottom-[22vh] left-[114vw] hidden h-[42vh] w-[20vw] max-w-[240px] will-change-transform md:block",
    },
    {
      slotIndex: 5,
      x: photo6X,
      compact: true,
      className:
        "absolute bottom-[22vh] left-[162vw] hidden h-[42vh] w-[20vw] max-w-[240px] will-change-transform md:block",
    },
  ];

  const foregroundSlots: PhotoSlotConfig[] = [
    {
      slotIndex: 0,
      x: photo1X,
      priorityAlt: true,
      className:
        "absolute bottom-[8vh] left-[7vw] h-[68vh] w-[42vw] max-w-[390px] will-change-transform md:bottom-[7vh] md:left-[9vw] md:h-[74vh]",
    },
    {
      slotIndex: 2,
      x: photo3X,
      className:
        "absolute bottom-[6vh] left-[69vw] h-[72vh] w-[42vw] max-w-[430px] will-change-transform md:bottom-[5vh] md:h-[78vh]",
    },
    {
      slotIndex: 4,
      x: photo5X,
      className:
        "absolute bottom-[6vh] left-[124vw] h-[68vh] w-[42vw] max-w-[390px] will-change-transform md:h-[76vh] md:w-[38vw]",
    },
    {
      slotIndex: 6,
      x: photo7X,
      className:
        "absolute bottom-[6vh] left-[182vw] h-[68vh] w-[42vw] max-w-[390px] will-change-transform md:h-[76vh] md:w-[38vw]",
    },
  ];

  // Beat 2: Details card (peaks at 0.30)
  const detailsX = useTransform(
    scrollYProgress,
    [0, 0.16, 0.3, 0.42, 0.52],
    ["55vw", "24vw", "0vw", "-28vw", "-58vw"]
  );
  const detailsOpacity = useTransform(
    scrollYProgress,
    [0.1, 0.24, 0.36, 0.46],
    [0, 1, 1, 0]
  );

  // Beat 3: Extra Premium Quality Journey card (peaks at 0.55)
  const journeyX = useTransform(
    scrollYProgress,
    [0.36, 0.46, 0.55, 0.66, 0.76],
    ["55vw", "22vw", "0vw", "-28vw", "-58vw"]
  );
  const journeyOpacity = useTransform(
    scrollYProgress,
    [0.4, 0.5, 0.62, 0.71],
    [0, 1, 1, 0]
  );

  // Beat 4: Offer block & Teaser: arrives by 0.74, HOLDS steady 0.74 -> 0.90, then fades/exits 0.90 -> 1.00
  const offerX = useTransform(
    scrollYProgress,
    [0.6, 0.74, 0.9, 1],
    ["50vw", "0vw", "0vw", "-12vw"]
  );
  const offerOpacity = useTransform(
    scrollYProgress,
    [0.64, 0.73, 0.9, 1],
    [0, 1, 1, 0]
  );
  const offerMaskY = useTransform(
    scrollYProgress,
    [0.66, 0.74, 0.9, 1],
    ["100%", "0%", "0%", "-100%"]
  );
  const offerRotate = useTransform(
    scrollYProgress,
    [0.66, 0.74, 0.9, 1],
    [3.5, 0, 0, -2]
  );

  const scrollToBeat = (beat: number) => {
    const el = containerRef.current;
    if (!el) return;
    const maxScroll = el.offsetHeight - window.innerHeight;
    const stops = [0, 0.3, 0.55, 0.8]; // Beat 3 lands squarely in the hold plateau
    const targetTop = el.offsetTop + (stops[beat] ?? 0) * maxScroll;
    window.scrollTo({ top: targetTop, behavior: "smooth" });
  };

  const handleNext = () => {
    if (activeBeat < 3) {
      scrollToBeat(activeBeat + 1);
    } else {
      setProductIndex((p) => (p + batchAdvance) % products.length);
      scrollToBeat(0);
    }
  };

  const handlePrev = () => {
    if (activeBeat > 0) {
      scrollToBeat(activeBeat - 1);
    } else {
      setProductIndex(
        (p) => (p - batchAdvance + products.length) % products.length
      );
      scrollToBeat(3);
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

  if (!active) return null;

  const isDarkStage = isDarkHex(active.stageBgHex);
  const activeListIndex = products.findIndex((p) => p.id === active.id);
  const activeCounterLabel = String(
    (activeListIndex >= 0 ? activeListIndex : productIndex) + 1
  ).padStart(2, "0");

  return (
    <div
      ref={containerRef}
      style={{ backgroundColor: active.stageBgHex }}
      className="ob-lookbook-stage relative h-[480vh] w-full transition-colors duration-700 ease-out"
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
        {/* LAYER 1 (z-0): SUBTLE THREE.JS AMBIENT FABRIC WAVE & MOTES */}
        <AmbientStageCanvas
          scrollYProgress={scrollYProgress}
          accentHex={active.accentBarHex}
          isDarkStage={isDarkStage}
          disabled={prefersReducedMotion}
        />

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
              0{activeBeat + 1} / 04 · Lookbook
            </span>
          </LiquidGlass>
        </div>

        {/* LAYER 2 (z-10): BACKGROUND CUTOUT PHOTOS (Photos 2, 4, 6 — behind Watermark!) */}
        <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
          {backgroundSlots.map((slot) => (
            <LookbookPhotoSlot
              key={`bg-${slot.slotIndex}`}
              product={slotProducts[slot.slotIndex]}
              x={slot.x}
              className={slot.className}
              compact={slot.compact}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}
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
              ORIGINAL BEING
            </span>
          </motion.div>
        </div>

        {/* LAYER 4 (z-30): EDITORIAL COPY, QUALITY JOURNEY, OFFER CTA & NEXT TEASER CARD */}
        <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
          {/* Beat 2: THE DETAILS Floating Liquid Glass Card */}
          <motion.div
            style={
              prefersReducedMotion
                ? { opacity: activeBeat === 1 ? 1 : 0 }
                : { x: detailsX, opacity: detailsOpacity }
            }
            className={`absolute top-1/2 left-[8vw] max-w-[290px] -translate-y-1/2 md:left-[56vw] ${
              activeBeat === 1 ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
            <div className="liquid-glass-card rounded-3xl p-6 backdrop-blur-md">
              <div className="flex items-center gap-2">
                <span className="inline-block h-px w-4 bg-[#141414]/40" />
                <span className="font-mono-spec text-[9px] uppercase tracking-[0.18em] text-[#7A7A7A]">
                  The Details
                </span>
              </div>
              <h2 className="mt-2.5 text-[17px] font-semibold tracking-tight text-[#141414]">
                {active.colorwayName} · {active.category}
              </h2>
              <p className="mt-2.5 line-clamp-5 text-[12px] leading-[1.6] text-[#3A3A3A]">
                {active.story}
              </p>
              <span className="mt-4 inline-block rounded-full border border-[#141414]/15 bg-white/60 px-3 py-1 font-mono-spec text-[10px] uppercase tracking-[0.14em] text-[#141414]">
                {active.gsmSpec}
              </span>
            </div>
          </motion.div>

          {/* Beat 3: PREMIUM QUALITY JOURNEY Floating Liquid Glass Card */}
          <motion.div
            style={
              prefersReducedMotion
                ? { opacity: activeBeat === 2 ? 1 : 0 }
                : { x: journeyX, opacity: journeyOpacity }
            }
            className={`absolute top-1/2 left-[8vw] max-w-[310px] -translate-y-1/2 md:left-[56vw] ${
              activeBeat === 2 ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
            <div className="liquid-glass-card rounded-3xl p-6 backdrop-blur-md">
              <div className="flex items-center gap-2">
                <span className="inline-block h-px w-4 bg-[#141414]/40" />
                <span className="font-mono-spec text-[9px] uppercase tracking-[0.18em] text-[#7A7A7A]">
                  Quality Journey
                </span>
              </div>
              <h2 className="mt-2.5 text-[16px] font-semibold tracking-tight text-[#141414]">
                From Mill to Studio Finish
              </h2>
              <div className="mt-3.5 space-y-3">
                {journeySteps.map((item) => (
                  <div
                    key={item.step}
                    className="border-t border-[#141414]/10 pt-2.5 first:border-t-0 first:pt-0"
                  >
                    <p className="font-mono-spec text-[9px] font-medium uppercase tracking-[0.16em] text-[#5A5A5A]">
                      {item.step} · {item.label}
                    </p>
                    <p className="mt-1 text-[11.5px] leading-[1.55] text-[#3A3A3A]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Beat 4: ORIGINAL BEING BRAND FINALE & STORE ACCESS */}
          <motion.div
            style={
              prefersReducedMotion
                ? { opacity: activeBeat === 3 ? 1 : 0 }
                : { x: offerX, opacity: offerOpacity }
            }
            className="pointer-events-none absolute inset-0 flex items-center justify-end pr-[4.9vw] md:justify-center md:pl-[38vw]"
          >
            <div
              className={`flex max-w-[380px] flex-col items-center text-center ${
                activeBeat === 3 ? "pointer-events-auto" : "pointer-events-none"
              }`}
            >
              <div className="overflow-hidden">
                <motion.p
                  style={prefersReducedMotion ? undefined : { y: offerMaskY }}
                  className={`font-mono-spec text-[10px] uppercase tracking-[0.22em] ${
                    isDarkStage ? "text-[#FAF9F6]/70" : "text-[#7A7A7A]"
                  }`}
                >
                  Original Being · Full Collection
                </motion.p>
              </div>

              <div className="mt-2 overflow-hidden">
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
                  ORIGINAL BEING
                </motion.h2>
              </div>

              <div className="mt-4 overflow-hidden">
                <motion.p
                  style={prefersReducedMotion ? undefined : { y: offerMaskY }}
                  className={`text-[13px] leading-[1.65] ${
                    isDarkStage ? "text-[#FAF9F6]/80" : "text-[#3A3A3A]"
                  }`}
                >
                  Small-batch heavyweight cotton, loopback French terry, and
                  tailored essentials — crafted for quiet permanence across
                  every silhouette.
                </motion.p>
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
                    href="/shop"
                    className={`ob-cta-primary inline-flex h-[48px] items-center justify-center rounded-full px-9 text-[11px] font-semibold uppercase tracking-[0.2em] shadow-[0_10px_28px_rgba(20,20,20,0.18)] transition-all hover:-translate-y-0.5 active:scale-[0.97] ${
                      isDarkStage
                        ? "bg-[#FAF9F6] text-[#141414] hover:bg-white"
                        : "bg-[#141414] text-[#FAF9F6] hover:bg-black"
                    }`}
                  >
                    Explore Store →
                  </Link>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* LAYER 5 (z-40): FOREGROUND CUTOUT PHOTOS (Photos 1, 3, 5, 7 — in FRONT of Watermark & Copy!) */}
        <div className="pointer-events-none absolute inset-0 z-40 overflow-hidden">
          {foregroundSlots.map((slot) => (
            <LookbookPhotoSlot
              key={`fg-${slot.slotIndex}`}
              product={slotProducts[slot.slotIndex]}
              x={slot.x}
              className={slot.className}
              priorityAlt={slot.priorityAlt}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}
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
                        p.id === active.id
                          ? "liquid-glass-card font-medium text-[#141414]"
                          : "hover:bg-white/50"
                      }`}
                    >
                      <span className="truncate capitalize">{p.title}</span>
                      <span className="font-mono-spec text-[10px] opacity-75">
                        {String(idx + 1).padStart(2, "0")}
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
                {activeCounterLabel}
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
