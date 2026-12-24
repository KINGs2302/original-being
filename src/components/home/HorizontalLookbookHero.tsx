"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  AnimatePresence,
  MotionValue,
  motion,
  transform,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ChevronLeft, ChevronRight, MoreVertical, X } from "lucide-react";
import { Product } from "@/lib/shopify/types";
import { formatPrice, isDarkHex } from "@/lib/shopify/format";
import { LiquidGlass } from "@/components/layout/LiquidGlass";
import { sampleGarmentGradient } from "@/components/product/ColorSwatchDot";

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
  style: React.CSSProperties;
  compact?: boolean;
  priorityAlt?: boolean;
}

const REFERENCE_WIDTH = 1440;
const REFERENCE_HEIGHT = 900;

const LOOKBOOK_PHOTO_CLASS =
  "ob-lookbook-photo h-full w-full rounded-[22px] object-cover object-top";

/** Panel-space size of the largest photo frame, and the centre of each spotlight frame */
const TALLEST_PHOTO = { width: 430, height: 702, bottom: 45 };
const SPOTLIGHT_CENTERS = [315, 1185, 2155, 2155];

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

const NEUTRAL_STAGE = "#c4c2b8";

/** A soft tint of the garment's own colour, so the dark or pale piece still stands out on it. */
function stageTint(garmentHex: string): string {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(garmentHex.slice(i, i + 2), 16));
  // Cream and white pieces need real depth behind them, or everything washes out
  if ((r + g + b) / 3 > 200) return r - b > 10 ? "#c6b592" : "#b4b8b2";
  const soften = (c: number) => Math.round(c + (255 - c) * 0.52).toString(16).padStart(2, "0");
  return `#${soften(r)}${soften(g)}${soften(b)}`;
}

/** Reads the colour from each product's front photo. */
function useStageTints(products: Product[]): Record<string, string> {
  const [tints, setTints] = useState<Record<string, string>>({});
  useEffect(() => {
    let live = true;
    products.forEach((p) => {
      sampleGarmentGradient(p.images[0]).then((gradient) => {
        const hex = gradient?.match(/#[0-9a-fA-F]{6}/)?.[0];
        if (live && hex) setTints((prev) => ({ ...prev, [p.id]: stageTint(hex) }));
      });
    });
    return () => {
      live = false;
    };
  }, [products]);
  return tints;
}

/** The on-model shot when there is one; otherwise the front of the garment, not a sleeve. */
function getLastDesignPhoto(product: Product): string {
  return product.modelImage || product.images[0] || FALLBACK_IMAGE;
}

function LookbookPhotoSlot({
  slotIndex,
  product,
  x,
  style,
  staticX,
  compact = false,
  priorityAlt = false,
  prefersReducedMotion,
  canHover,
  isSelected,
  onTouchPreview,
}: {
  slotIndex: number;
  product: Product;
  x: MotionValue<string>;
  style: React.CSSProperties;
  staticX?: string;
  compact?: boolean;
  priorityAlt?: boolean;
  prefersReducedMotion: boolean;
  canHover: boolean;
  isSelected: boolean;
  onTouchPreview: (slotIndex: number) => void;
}) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!canHover && !isSelected) {
      // First tap on touch screens acts like hover preview; second tap opens product
      e.preventDefault();
      e.stopPropagation();
      onTouchPreview(slotIndex);
    }
  };

  return (
    <motion.div
      style={prefersReducedMotion ? { ...style, x: staticX } : { ...style, x }}
      className="pointer-events-auto absolute will-change-transform"
    >
      <Link
        href={`/products/${product.lookbookHandle ?? product.handle}`}
        onClick={handleClick}
        aria-label={`View details for ${product.title}`}
        className={`group relative block h-full w-full overflow-hidden rounded-[22px] transition-all duration-300 ${
          isSelected
            ? "scale-[1.03] ring-4 ring-ink/65 shadow-[0_24px_60px_rgba(20,20,20,0.28)]"
            : ""
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={getLastDesignPhoto(product)}
          alt={priorityAlt ? product.title : ""}
          className={`${LOOKBOOK_PHOTO_CLASS} transition-transform duration-500 ease-out ${
            canHover ? "group-hover:scale-[1.025]" : ""
          }`}
        />

        {canHover &&
          (compact ? (
            <div className="ob-hover-reveal pointer-events-none absolute inset-x-2 bottom-2.5 flex flex-col items-center gap-1 rounded-2xl border border-white/60 px-2.5 py-2 text-center shadow-[0_8px_20px_rgba(20,20,20,0.16)] liquid-glass-sheet">
              <p className="w-full truncate text-[10px] font-medium tracking-tight text-ink">
                {product.title}
              </p>
              <span className="rounded-full bg-ink px-2.5 py-1 font-mono-spec text-[8px] font-medium uppercase tracking-[0.14em] text-canvas">
                View Details →
              </span>
            </div>
          ) : (
            <div className="ob-hover-reveal pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-2xl border border-white/60 px-3.5 py-2.5 shadow-[0_10px_28px_rgba(20,20,20,0.16)] liquid-glass-sheet">
              <div className="min-w-0">
                <p className="truncate text-[12px] font-medium tracking-tight text-ink">
                  {product.title}
                </p>
                <p className="font-mono-spec text-[9px] uppercase tracking-[0.14em] text-body">
                  {formatPrice(product.price, product.currency)}
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-ink px-3 py-1.5 font-mono-spec text-[9px] font-medium uppercase tracking-[0.16em] text-canvas">
                View Details →
              </span>
            </div>
          ))}
      </Link>
    </motion.div>
  );
}

export function HorizontalLookbookHero({ products }: HorizontalLookbookHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [productIndex, setProductIndex] = useState(0);
  const [activeBeat, setActiveBeat] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [previewSlotIndex, setPreviewSlotIndex] = useState<number | null>(null);
  const [canHover, setCanHover] = useState(true);
  const [viewport, setViewport] = useState({
    width: REFERENCE_WIDTH,
    height: REFERENCE_HEIGHT,
  });
  const prefersReducedMotion = Boolean(useReducedMotion());

  useEffect(() => {
    const updateViewport = () => {
      setViewport({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    updateViewport();
    window.addEventListener("resize", updateViewport);

    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const updateHover = () => setCanHover(mq.matches);
    updateHover();
    mq.addEventListener("change", updateHover);

    return () => {
      window.removeEventListener("resize", updateViewport);
      mq.removeEventListener("change", updateHover);
    };
  }, []);

  // Phones and portrait tablets get their own framing; landscape screens keep the 1440x900 runway
  const isCompactLayout =
    viewport.width < 1024 || viewport.height > viewport.width;
  const isSideBySide = isCompactLayout && viewport.width > viewport.height * 1.2;
  // Compact: one garment fills the screen, sized from the space between navbar and bottom controls
  const floorY = viewport.height - (isSideBySide ? 68 : 80);
  const headroom = isSideBySide ? 72 : viewport.width < 640 ? 112 : 124;
  const panelScale = isCompactLayout
    ? Math.min(
        (floorY - headroom) / TALLEST_PHOTO.height,
        (viewport.width * (isSideBySide ? 0.46 : 0.92)) / TALLEST_PHOTO.width
      )
    : Math.min(
        viewport.width / REFERENCE_WIDTH,
        viewport.height / REFERENCE_HEIGHT,
        1.15
      );
  // Panel offsets that centre the spotlight photo (slots 0, 2, 4) on each beat
  const focusX = viewport.width * (isSideBySide ? 0.31 : 0.5);
  const compactStops = SPOTLIGHT_CENTERS.map(
    (center) => `${Math.round(focusX / panelScale - center)}px`
  );

  // Five photo frames, one design each
  const slotProducts = Array.from(
    { length: 5 },
    (_, offset) =>
      products[(productIndex + offset) % products.length] || products[0]
  );

  // Beat-synced spotlight product so Details, Quality Journey & Backdrop match the centered photo
  const spotlightIndexByBeat = [0, 2, 4, 4];
  const active =
    slotProducts[spotlightIndexByBeat[activeBeat] ?? 0] || products[0];

  const tints = useStageTints(products);
  const stageColor = (active && tints[active.id]) || NEUTRAL_STAGE;

  const batchAdvance = products.length > 5 ? 5 : 1;
  const journeySteps = getQualityJourney(active);

  // Scroll-driven progress across the 480vh sticky container (4 beats: 0 -> 0.30 -> 0.55 -> 0.80)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const nextBeat =
      latest < 0.18 ? 0 : latest < 0.44 ? 1 : latest < 0.68 ? 2 : 3;
    if (nextBeat !== activeBeat) {
      setActiveBeat(nextBeat);
      setPreviewSlotIndex(null);
    }
  });

  // Panel-locked pixel parallax transforms inside the 1440x900 reference coordinate space
  // Guaranteed >= 60px gap between all adjacent photos at every keyframe (0% -> 100%)
  const photo1X = useTransform(
    scrollYProgress,
    [0, 0.3, 0.55, 0.74, 1],
    ["0px", "-900px", "-1700px", "-2400px", "-2400px"]
  );
  const photo2X = useTransform(
    scrollYProgress,
    [0, 0.3, 0.55, 0.74, 1],
    ["0px", "-540px", "-1520px", "-2300px", "-2300px"]
  );
  const photo3X = useTransform(
    scrollYProgress,
    [0, 0.3, 0.55, 0.74, 1],
    ["0px", "-600px", "-1480px", "-2250px", "-2250px"]
  );
  const photo4X = useTransform(
    scrollYProgress,
    [0, 0.3, 0.55, 0.74, 1],
    ["0px", "-380px", "-1480px", "-2250px", "-2250px"]
  );
  const photo5X = useTransform(
    scrollYProgress,
    [0, 0.3, 0.55, 0.74, 1],
    ["0px", "-400px", "-1570px", "-1840px", "-1840px"]
  );
  const compactX = useTransform(scrollYProgress, (v) =>
    transform(v, [0, 0.3, 0.55, 1], compactStops)
  );
  const ghostX = useTransform(
    scrollYProgress,
    [0, 0.3, 0.55, 0.74, 1],
    ["0px", "-202px", "-403px", "-605px", "-605px"]
  );

  const backgroundSlots: PhotoSlotConfig[] = [
    {
      slotIndex: 1,
      x: photo2X,
      compact: true,
      style: { left: 610, bottom: 198, width: 240, height: 378 },
    },
    {
      slotIndex: 3,
      x: photo4X,
      compact: true,
      style: { left: 1560, bottom: 198, width: 240, height: 378 },
    },
  ];

  const foregroundSlots: PhotoSlotConfig[] = [
    {
      slotIndex: 0,
      x: photo1X,
      priorityAlt: true,
      style: { left: 120, bottom: 63, width: 390, height: 666 },
    },
    {
      slotIndex: 2,
      x: photo3X,
      style: { left: 970, bottom: 45, width: 430, height: 702 },
    },
    {
      slotIndex: 4,
      x: photo5X,
      style: { left: 1960, bottom: 54, width: 390, height: 684 },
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

  // Beat 4: Brand Finale (arrives by 0.74, HOLDS steady 0.74 -> 0.90, then fades/exits 0.90 -> 1.00)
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
    const stops = [0, 0.3, 0.55, 0.8];
    const targetTop = el.offsetTop + (stops[beat] ?? 0) * maxScroll;
    window.scrollTo({ top: targetTop, behavior: "smooth" });
  };

  const handleNext = () => {
    setPreviewSlotIndex(null);
    if (activeBeat < 3) {
      scrollToBeat(activeBeat + 1);
    } else {
      setProductIndex((p) => (p + batchAdvance) % products.length);
      scrollToBeat(0);
    }
  };

  const handlePrev = () => {
    setPreviewSlotIndex(null);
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
    setPreviewSlotIndex(null);
    scrollToBeat(0);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest?.("input, textarea, select")) return;
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  if (!active) return null;

  const isDarkStage = isDarkHex(stageColor);
  const activeListIndex = products.findIndex((p) => p.id === active.id);
  const activeCounterLabel = String(
    (activeListIndex >= 0 ? activeListIndex : productIndex) + 1
  ).padStart(2, "0");
  const previewProduct =
    previewSlotIndex !== null ? slotProducts[previewSlotIndex] : null;

  // Compact cards sit as bottom sheets over the garment (beside it in landscape)
  const compactCardStyle = isCompactLayout
    ? {
        maxHeight: `${Math.round(
          viewport.height * (isSideBySide ? 0.64 : 0.44)
        )}px`,
      }
    : undefined;
  const cardPosition = !isCompactLayout
    ? "inset-x-auto top-1/2 left-[56vw] -translate-y-1/2"
    : isSideBySide
      ? "right-4 left-[52%] top-[calc(50%+8px)] mx-auto max-w-[360px] -translate-y-1/2"
      : "inset-x-4 bottom-[72px] mx-auto max-w-[360px] sm:bottom-[88px] sm:max-w-[440px]";

  return (
    <div
      ref={containerRef}
      style={{ backgroundColor: stageColor, "--stage": stageColor } as React.CSSProperties}
      className="ob-lookbook-stage relative h-[480vh] w-full transition-colors duration-700 ease-out"
    >
      <section
        onClick={() => {
          if (previewSlotIndex !== null) setPreviewSlotIndex(null);
        }}
        style={
          {
            backgroundColor: stageColor,
            "--stage": stageColor,
            "--stage-glow": "rgba(255, 255, 255, 0.45)",
          } as React.CSSProperties
        }
        className={`ob-lookbook-stage ob-ambient-stage sticky top-0 h-[100dvh] w-full overflow-hidden transition-colors duration-700 ease-out ${
          isDarkStage ? "text-canvas" : "text-ink"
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
        <div className="pointer-events-none absolute top-[72px] left-3 z-40 sm:top-[84px] sm:left-[4.9vw]">
          <LiquidGlass
            variant="pill"
            refract
            className="inline-flex items-center gap-2 rounded-full px-3 py-1 sm:px-3.5 sm:py-1.5"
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

        {/* PROPORTIONALLY SCALED 1440x900 LOOKBOOK PANEL (Background Photos + Watermark + Foreground Photos) */}
        <div
          style={{
            width: REFERENCE_WIDTH,
            height: REFERENCE_HEIGHT,
            left: isCompactLayout ? 0 : "50%",
            top: isCompactLayout
              ? `${Math.round(
                  floorY -
                    (REFERENCE_HEIGHT - TALLEST_PHOTO.bottom) * panelScale
                )}px`
              : "50%",
            transform: isCompactLayout
              ? `scale(${panelScale})`
              : `translate(-50%, -50%) scale(${panelScale})`,
            transformOrigin: isCompactLayout ? "top left" : "center center",
          }}
          className="pointer-events-none absolute z-20"
        >
          {/* BACKGROUND CUTOUT PHOTOS (Photos 2, 4, 6 — behind Watermark!) */}
          <div className="pointer-events-none absolute inset-0 z-10">
            {backgroundSlots.map((slot) => (
              <LookbookPhotoSlot
                key={`bg-${slot.slotIndex}`}
                slotIndex={slot.slotIndex}
                product={slotProducts[slot.slotIndex]}
                x={isCompactLayout ? compactX : slot.x}
                staticX={isCompactLayout ? compactStops[activeBeat] : undefined}
                style={slot.style}
                compact={slot.compact}
                prefersReducedMotion={prefersReducedMotion}
                canHover={canHover}
                isSelected={!canHover && previewSlotIndex === slot.slotIndex}
                onTouchPreview={setPreviewSlotIndex}
              />
            ))}
          </div>

          {/* GIANT LIQUID LENS GLASS WATERMARK TEXT */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 flex items-center select-none"
          >
            <motion.div
              style={prefersReducedMotion ? undefined : { x: ghostX }}
              className="pl-[86px] will-change-transform"
            >
              <span className="ob-liquid-lens-text whitespace-nowrap text-[138px] leading-none font-semibold uppercase tracking-[0.04em]">
                ORIGINAL BEING
              </span>
            </motion.div>
          </div>

          {/* FOREGROUND CUTOUT PHOTOS (Photos 1, 3, 5, 7 — in FRONT of Watermark!) */}
          <div className="pointer-events-none absolute inset-0 z-30">
            {foregroundSlots.map((slot) => (
              <LookbookPhotoSlot
                key={`fg-${slot.slotIndex}`}
                slotIndex={slot.slotIndex}
                product={slotProducts[slot.slotIndex]}
                x={isCompactLayout ? compactX : slot.x}
                staticX={isCompactLayout ? compactStops[activeBeat] : undefined}
                style={slot.style}
                priorityAlt={slot.priorityAlt}
                prefersReducedMotion={prefersReducedMotion}
                canHover={canHover}
                isSelected={!canHover && previewSlotIndex === slot.slotIndex}
                onTouchPreview={setPreviewSlotIndex}
              />
            ))}
          </div>
        </div>

        {/* UNSCALED 1x EDITORIAL CARDS, TOUCH PREVIEW & FINALE (z-30) */}
        <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
          {/* Touch-device subtle guidance on Beat 1 before any photo is tapped */}
          {!canHover && isCompactLayout && activeBeat === 0 && !previewProduct && (
            <div className="absolute inset-x-4 bottom-[72px] flex justify-center sm:bottom-[88px]">
              <div className="liquid-glass rounded-full px-4 py-2 text-center">
                <span className="font-mono-spec text-[9px] uppercase tracking-[0.18em]">
                  Tap any garment to preview · Scroll to explore
                </span>
              </div>
            </div>
          )}

          {/* Beat 2: THE DETAILS Floating Liquid Glass Card */}
          <motion.div
            style={
              prefersReducedMotion
                ? { opacity: activeBeat === 1 ? 1 : 0 }
                : { x: detailsX, opacity: detailsOpacity }
            }
            className={`absolute ${cardPosition} ${
              isCompactLayout ? "" : "max-w-[300px]"
            } ${
              activeBeat === 1 ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
            <div
              style={compactCardStyle}
              className="liquid-glass-card overflow-y-auto rounded-3xl p-4 backdrop-blur-md [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:p-6"
            >
              <div className="flex items-center gap-2">
                <span className="inline-block h-px w-4 bg-ink/40" />
                <span className="font-mono-spec text-[9px] uppercase tracking-[0.18em] text-muted">
                  The Details
                </span>
              </div>
              <h2 className="mt-2 text-[15px] font-semibold tracking-tight text-ink sm:mt-2.5 sm:text-[17px]">
                {active.colorwayName} · {active.category}
              </h2>
              <p className="mt-2 line-clamp-4 text-[11.5px] leading-[1.55] text-body sm:mt-2.5 sm:line-clamp-5 sm:text-[12px] sm:leading-[1.6]">
                {active.story}
              </p>
              <span className="mt-3 inline-block rounded-full border border-ink/15 bg-white/60 px-3 py-1 font-mono-spec text-[9px] uppercase tracking-[0.14em] text-ink sm:mt-4 sm:text-[10px]">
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
            className={`absolute ${cardPosition} ${
              isCompactLayout ? "" : "max-w-[310px]"
            } ${
              activeBeat === 2 ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
            <div
              style={compactCardStyle}
              className="liquid-glass-card overflow-y-auto rounded-3xl p-4 backdrop-blur-md [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:p-6"
            >
              <div className="flex items-center gap-2">
                <span className="inline-block h-px w-4 bg-ink/40" />
                <span className="font-mono-spec text-[9px] uppercase tracking-[0.18em] text-muted">
                  Quality Journey
                </span>
              </div>
              <h2 className="mt-2 text-[15px] font-semibold tracking-tight text-ink sm:mt-2.5 sm:text-[16px]">
                From Mill to Studio Finish
              </h2>
              <div className="mt-3 space-y-2 sm:mt-3.5 sm:space-y-3">
                {journeySteps.map((item) => (
                  <div
                    key={item.step}
                    className="border-t border-ink/10 pt-2 first:border-t-0 first:pt-0 sm:pt-2.5"
                  >
                    <p className="font-mono-spec text-[9px] font-medium uppercase tracking-[0.16em] text-body">
                      {item.step} · {item.label}
                    </p>
                    <p className="mt-0.5 text-[11px] leading-[1.5] text-body sm:mt-1 sm:text-[11.5px] sm:leading-[1.55]">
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
            className={`pointer-events-none absolute inset-0 flex justify-center px-4 ${
              !isCompactLayout
                ? "items-center pl-[54vw] pr-[3vw]"
                : isSideBySide
                  ? "items-center pl-[52%]"
                  : "items-end pb-[72px] sm:pb-[88px]"
            }`}
          >
            <div
              style={compactCardStyle}
              className={`flex h-fit flex-col items-center text-center [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
                isCompactLayout
                  ? "liquid-glass-card max-w-[360px] overflow-y-auto rounded-3xl p-5 sm:max-w-[440px]"
                  : "max-w-[380px]"
              } ${
                activeBeat === 3 ? "pointer-events-auto" : "pointer-events-none"
              }`}
            >
              <div className="overflow-hidden">
                <motion.p
                  style={prefersReducedMotion ? undefined : { y: offerMaskY }}
                  className={`font-mono-spec text-[9px] uppercase tracking-[0.22em] sm:text-[10px] ${
                    isDarkStage && !isCompactLayout
                      ? "text-[#FAF9F6]/70"
                      : "text-muted"
                  }`}
                >
                  Original Being · Full Collection
                </motion.p>
              </div>

              <div className="mt-1.5 overflow-hidden sm:mt-2">
                <motion.h2
                  style={
                    prefersReducedMotion
                      ? undefined
                      : { y: offerMaskY, rotate: offerRotate }
                  }
                  className={`text-[26px] leading-tight font-semibold uppercase tracking-[0.06em] sm:text-[34px] lg:text-[52px] ${
                    isDarkStage && !isCompactLayout
                      ? "text-[#FAF9F6]"
                      : "text-ink"
                  }`}
                >
                  ORIGINAL BEING
                </motion.h2>
              </div>

              <div className="mt-2.5 overflow-hidden sm:mt-4">
                <motion.p
                  style={prefersReducedMotion ? undefined : { y: offerMaskY }}
                  className={`text-[11.5px] leading-[1.6] sm:text-[13px] sm:leading-[1.65] ${
                    isDarkStage && !isCompactLayout
                      ? "text-[#FAF9F6]/80"
                      : "text-body"
                  }`}
                >
                  Small-batch heavyweight cotton, loopback French terry, and
                  tailored essentials — crafted for quiet permanence across
                  every silhouette.
                </motion.p>
              </div>

              <div className="mt-5 sm:mt-7 lg:mt-8">
                <motion.div
                  style={
                    prefersReducedMotion
                      ? undefined
                      : { y: offerMaskY, rotate: offerRotate }
                  }
                >
                  <Link
                    href="/shop"
                    className={`ob-cta-primary inline-flex h-[42px] items-center justify-center rounded-full px-7 text-[10px] font-semibold uppercase tracking-[0.2em] shadow-[0_10px_28px_rgba(20,20,20,0.18)] transition-all hover:-translate-y-0.5 active:scale-[0.97] sm:h-[48px] sm:px-9 sm:text-[11px] ${
                      isDarkStage && !isCompactLayout
                        ? "bg-[#FAF9F6] text-[#141414] hover:bg-white"
                        : "bg-ink text-canvas hover:opacity-90"
                    }`}
                  >
                    Explore Store →
                  </Link>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* TOUCH-ONLY UNSCALED PREVIEW BAR (1st tap on any scaled photo opens this like hover on PC) */}
        <AnimatePresence>
          {!canHover && previewProduct && (
            <motion.div
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 12, opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="pointer-events-auto absolute inset-x-3 bottom-[68px] z-50 mx-auto max-w-[380px] sm:bottom-[82px]"
            >
              <div className="liquid-sheet-backdrop flex items-center justify-between gap-2.5 rounded-2xl border border-white/70 p-3 shadow-[0_14px_34px_rgba(20,20,20,0.2)]">
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-ink">
                    {previewProduct.title}
                  </p>
                  <p className="font-mono-spec text-[10px] uppercase tracking-[0.14em] text-body">
                    {formatPrice(previewProduct.price, previewProduct.currency)} ·{" "}
                    {previewProduct.colorwayName}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <Link
                    href={`/products/${previewProduct.handle}`}
                    className="rounded-full bg-ink px-3.5 py-2 font-mono-spec text-[9px] font-medium uppercase tracking-[0.16em] text-canvas"
                  >
                    View Details →
                  </Link>
                  <button
                    type="button"
                    onClick={() => setPreviewSlotIndex(null)}
                    aria-label="Close garment preview"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white/70 text-ink"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* LAYER 6 (z-50): FIXED CHROME — Bottom-Left Liquid Glass Counter Pill */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="absolute bottom-3.5 left-3 z-50 sm:bottom-5 sm:left-[4.9vw]"
        >
          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{ y: 16, opacity: 0, scaleY: 0.92 }}
                animate={{ y: 0, opacity: 1, scaleY: 1 }}
                exit={{ y: 12, opacity: 0, scaleY: 0.94 }}
                transition={{ type: "spring", stiffness: 280, damping: 28 }}
                style={{ transformOrigin: "bottom" }}
                className="liquid-sheet-backdrop liquid-sheet-lip mb-2.5 w-[min(290px,calc(100vw-24px))] rounded-2xl p-2 text-ink sm:mb-3"
              >
                <p className="px-3 py-1.5 font-mono-spec text-[9px] uppercase tracking-[0.18em] text-body">
                  Collection ({products.length})
                </p>
                <div className="max-h-60 space-y-1 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  {products.map((p, idx) => (
                    <button
                      key={p.id}
                      onClick={() => selectProduct(idx)}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs transition-colors ${
                        p.id === active.id
                          ? "liquid-glass-card font-medium text-ink"
                          : "hover:bg-ink/10"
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
            className="flex h-[46px] max-w-[calc(100vw-112px)] overflow-hidden rounded-full sm:h-[52px] sm:w-[290px] sm:max-w-none"
          >
            <button
              onClick={handleNext}
              className="flex min-w-0 flex-1 items-center gap-2 px-3.5 text-left text-[12px] font-medium text-ink transition-colors hover:bg-ink/10 sm:gap-3 sm:px-5 sm:text-[13px]"
            >
              <span className="shrink-0 font-mono-spec text-[11px] sm:text-[12px]">
                {activeCounterLabel}
              </span>
              <span className="inline-block h-px w-3.5 shrink-0 bg-ink/40 sm:w-5" />
              <span className="shrink-0 font-mono-spec text-[11px] sm:text-[12px]">
                {String(products.length).padStart(2, "0")}
              </span>
              <span className="ml-0.5 truncate capitalize sm:ml-1">
                {active.title}
              </span>
            </button>

            <button
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Open all products menu"
              className="flex w-[38px] shrink-0 items-center justify-center border-l border-ink/10 text-ink transition-colors hover:bg-ink/10 sm:w-[44px]"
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
          className="absolute right-3 bottom-3.5 z-50 flex items-center gap-0.5 rounded-full p-1 sm:right-[4.9vw] sm:bottom-5 sm:gap-1"
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            aria-label="Previous slide"
            className="flex h-9 w-9 items-center justify-center rounded-full text-ink transition-colors hover:bg-ink/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink sm:h-10 sm:w-10"
          >
            <ChevronLeft className="h-4 w-4 stroke-[1.25] sm:h-5 sm:w-5" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            aria-label="Next slide"
            className="flex h-9 w-9 items-center justify-center rounded-full text-ink transition-colors hover:bg-ink/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink sm:h-10 sm:w-10"
          >
            <ChevronRight className="h-4 w-4 stroke-[1.25] sm:h-5 sm:w-5" />
          </button>
        </LiquidGlass>
      </section>
    </div>
  );
}
