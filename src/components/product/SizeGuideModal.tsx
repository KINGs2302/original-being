"use client";

import React from "react";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { ProductCategory } from "@/lib/shopify/types";

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  category?: ProductCategory;
}

const MEASUREMENTS: Record<
  ProductCategory,
  Array<{ size: string; chest: string; length: string; shoulder: string }>
> = {
  "T-Shirts": [
    { size: "XS", chest: '21.5"', length: '26.5"', shoulder: '20.0"' },
    { size: "S", chest: '22.5"', length: '27.5"', shoulder: '21.0"' },
    { size: "M", chest: '23.5"', length: '28.5"', shoulder: '22.0"' },
    { size: "L", chest: '24.5"', length: '29.5"', shoulder: '23.0"' },
    { size: "XL", chest: '25.5"', length: '30.5"', shoulder: '24.0"' },
  ],
  Hoodies: [
    { size: "XS", chest: '23.0"', length: '25.5"', shoulder: '22.0"' },
    { size: "S", chest: '24.0"', length: '26.5"', shoulder: '23.0"' },
    { size: "M", chest: '25.0"', length: '27.5"', shoulder: '24.0"' },
    { size: "L", chest: '26.5"', length: '28.5"', shoulder: '25.0"' },
    { size: "XL", chest: '27.5"', length: '29.5"', shoulder: '26.0"' },
  ],
  Jackets: [
    { size: "XS", chest: '23.5"', length: '26.5"', shoulder: '20.5"' },
    { size: "S", chest: '24.5"', length: '27.5"', shoulder: '21.5"' },
    { size: "M", chest: '25.5"', length: '28.5"', shoulder: '22.5"' },
    { size: "L", chest: '26.5"', length: '29.5"', shoulder: '23.5"' },
    { size: "XL", chest: '27.5"', length: '30.5"', shoulder: '24.5"' },
  ],
  Shorts: [
    { size: "XS", chest: '28.0"', length: '17.0"', shoulder: '6.0"' },
    { size: "S", chest: '30.0"', length: '17.5"', shoulder: '6.5"' },
    { size: "M", chest: '32.0"', length: '18.0"', shoulder: '7.0"' },
    { size: "L", chest: '34.0"', length: '18.5"', shoulder: '7.5"' },
    { size: "XL", chest: '36.0"', length: '19.0"', shoulder: '8.0"' },
  ],
};

export function SizeGuideModal({
  isOpen,
  onClose,
  category = "T-Shirts",
}: SizeGuideModalProps) {
  const rows = MEASUREMENTS[category] ?? MEASUREMENTS["T-Shirts"];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 bg-[#141414]/35 backdrop-blur-xs"
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            initial={{ y: -24, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -18, opacity: 0, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 280, damping: 28 }}
            className="liquid-sheet-backdrop liquid-sheet-lip relative z-10 max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-3xl p-5 text-[#141414] sm:p-6 md:p-8"
          >
        <div className="flex items-start justify-between border-b border-[#E2DFD7] pb-4">
          <div>
            <p className="font-mono-spec text-[10px] uppercase tracking-[0.2em] text-[#7A7A7A]">
              Garment Specifications · {category}
            </p>
            <h3 className="font-serif-editorial mt-1 text-2xl">
              Architectural Size Guide
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close size guide"
            className="flex h-8 w-8 items-center justify-center text-[#141414] hover:opacity-60"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-[#3A3A3A]">
          All Drop 01 silhouettes are cut in a relaxed, boxy architectural fit.
          Measurements below are taken flat across the garment in inches.
        </p>

        <div className="liquid-glass-card mt-5 overflow-x-auto rounded-2xl p-4">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#141414] font-mono-spec text-[10px] uppercase tracking-[0.16em] text-[#7A7A7A]">
                <th className="py-2.5 pr-4">Size</th>
                <th className="py-2.5 pr-4">Chest (Pit-to-Pit)</th>
                <th className="py-2.5 pr-4">Body Length</th>
                <th className="py-2.5">Shoulder</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2DFD7] font-mono-spec text-[11px]">
              {rows.map((row) => (
                <tr key={row.size}>
                  <td className="py-3 pr-4 font-semibold text-[#141414]">
                    {row.size}
                  </td>
                  <td className="py-3 pr-4 text-[#3A3A3A]">{row.chest}</td>
                  <td className="py-3 pr-4 text-[#3A3A3A]">{row.length}</td>
                  <td className="py-3 text-[#3A3A3A]">{row.shoulder}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 border-t border-[#E2DFD7] pt-4 text-[11px] text-[#7A7A7A]">
          Model is 6&apos;1&quot; (185 cm), 165 lbs and wears Size L for a relaxed drape.
        </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
