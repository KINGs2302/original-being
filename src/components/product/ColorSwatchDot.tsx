"use client";

import React, { useEffect, useState } from "react";
import { buildColorGradient } from "@/lib/shopify/format";

const gradientCache = new Map<string, string>();

function rgbToHex(r: number, g: number, b: number): string {
  const toHex = (n: number) =>
    Math.max(0, Math.min(255, Math.round(n)))
      .toString(16)
      .padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

/**
 * Sample the dominant garment color from the center chest area of a mockup image
 * and build a subtle 2-stop gradient swatch. Falls back silently on CORS/load failure.
 */
function sampleGarmentGradient(imageUrl: string): Promise<string | null> {
  if (!imageUrl) return Promise.resolve(null);
  const cached = gradientCache.get(imageUrl);
  if (cached) return Promise.resolve(cached);

  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.decoding = "async";

    img.onload = () => {
      try {
        const size = 32;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        if (!ctx) {
          resolve(null);
          return;
        }

        // Crop center torso region of the garment mockup
        const sx = Math.floor(img.naturalWidth * 0.28);
        const sy = Math.floor(img.naturalHeight * 0.3);
        const sw = Math.max(1, Math.floor(img.naturalWidth * 0.44));
        const sh = Math.max(1, Math.floor(img.naturalHeight * 0.44));
        ctx.drawImage(img, sx, sy, sw, sh, 0, 0, size, size);

        const { data } = ctx.getImageData(0, 0, size, size);
        const buckets = new Map<
          string,
          { count: number; rSum: number; gSum: number; bSum: number }
        >();
        let validPixels = 0;
        let nonWhitePixels = 0;

        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const a = data[i + 3];
          if (a < 180) continue;
          validPixels++;

          if (r > 242 && g > 242 && b > 242) continue;
          nonWhitePixels++;

          const key = `${Math.round(r / 24)}-${Math.round(g / 24)}-${Math.round(b / 24)}`;
          const entry = buckets.get(key) ?? { count: 0, rSum: 0, gSum: 0, bSum: 0 };
          entry.count++;
          entry.rSum += r;
          entry.gSum += g;
          entry.bSum += b;
          buckets.set(key, entry);
        }

        let gradient: string;
        if (validPixels > 0 && nonWhitePixels / validPixels < 0.16) {
          // Predominantly white tee/hoodie
          gradient = buildColorGradient("#FAF9F6", "#DFDDD6");
        } else {
          let best: { count: number; rSum: number; gSum: number; bSum: number } | null =
            null;
          for (const bucket of buckets.values()) {
            if (!best || bucket.count > best.count) best = bucket;
          }
          if (!best || best.count === 0) {
            resolve(null);
            return;
          }
          const primaryHex = rgbToHex(
            best.rSum / best.count,
            best.gSum / best.count,
            best.bSum / best.count
          );
          gradient = buildColorGradient(primaryHex);
        }

        gradientCache.set(imageUrl, gradient);
        resolve(gradient);
      } catch {
        resolve(null);
      }
    };

    img.onerror = () => resolve(null);
    img.src = imageUrl;
  });
}

interface ColorSwatchDotProps {
  label: string;
  imageUrl?: string;
  fallbackGradient: string;
  selected: boolean;
  size?: "sm" | "md";
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

export function ColorSwatchDot({
  label,
  imageUrl,
  fallbackGradient,
  selected,
  size = "sm",
  onClick,
}: ColorSwatchDotProps) {
  const [gradient, setGradient] = useState<string>(
    (imageUrl && gradientCache.get(imageUrl)) || fallbackGradient
  );

  useEffect(() => {
    let active = true;
    if (!imageUrl) {
      setGradient(fallbackGradient);
      return;
    }
    const cached = gradientCache.get(imageUrl);
    if (cached) {
      setGradient(cached);
      return;
    }
    sampleGarmentGradient(imageUrl).then((sampled) => {
      if (active && sampled) setGradient(sampled);
    });
    return () => {
      active = false;
    };
  }, [imageUrl, fallbackGradient]);

  const dim = size === "md" ? "h-7 w-7" : "h-4 w-4";

  return (
    <button
      type="button"
      onClick={onClick}
      title={label}
      aria-label={`Select color ${label}`}
      aria-pressed={selected}
      style={{ background: gradient }}
      className={`${dim} relative shrink-0 rounded-full border border-[#141414]/20 shadow-[inset_0_1px_1px_rgba(255,255,255,0.45)] transition-transform duration-200 ${
        selected
          ? "scale-110 ring-2 ring-[#141414] ring-offset-2 ring-offset-[#FAF9F6]"
          : "hover:scale-105"
      }`}
    />
  );
}
