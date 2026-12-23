"use client";

import React, { useId } from "react";
import { motion } from "framer-motion";
import "./glass.css";

export interface GlassOption {
  id: string;
  label: React.ReactNode;
  disabled?: boolean;
}

interface GlassSegmentedProps {
  options: GlassOption[];
  value: string;
  onChange: (id: string, event?: React.MouseEvent) => void;
  label?: string;
  size?: "sm" | "md";
  /** Drag across to change. Turn off when choosing an option triggers an action. */
  scrub?: boolean;
  className?: string;
}

/** iOS-style segmented control: a glass capsule that springs, stretches and follows your finger. */
export function GlassSegmented({
  options, value, onChange, label = "Options", size = "md", scrub = true, className = "",
}: GlassSegmentedProps) {
  const uid = useId();

  const handleMove = (e: React.PointerEvent) => {
    if (!scrub || e.buttons !== 1) return;
    const el = document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>("[data-option]");
    const next = options.find((o) => o.id === el?.dataset.option);
    if (next && !next.disabled && next.id !== value && e.currentTarget.contains(el!)) onChange(next.id);
  };

  return (
    <div role="group" aria-label={label} onPointerMove={handleMove} className={`ob-track flex touch-pan-y select-none rounded-full p-1 ${className}`}>
      {options.map((o) => {
        const selected = o.id === value;
        return (
          <motion.button
            key={o.id}
            type="button"
            aria-pressed={selected}
            data-option={o.id}
            disabled={o.disabled}
            onClick={(e) => onChange(o.id, e)}
            whileTap={{ scale: 0.88 }}
            transition={{ type: "spring", stiffness: 500, damping: 22 }}
            className={`relative min-w-0 flex-1 rounded-full font-semibold uppercase disabled:cursor-not-allowed disabled:line-through disabled:opacity-30 ${
              size === "sm" ? "h-7 text-[10px]" : "h-10 text-[12px]"
            }`}
          >
            {selected && (
              <motion.span layoutId={uid} transition={{ type: "spring", stiffness: 380, damping: 28, mass: 0.8 }} className="absolute inset-0">
                <motion.span
                  animate={{ scaleX: [1, 1.24, 0.96, 1], scaleY: [1, 1.14, 0.98, 1] }}
                  transition={{ duration: 0.48, times: [0, 0.35, 0.72, 1] }}
                  className="ob-thumb block h-full w-full rounded-full"
                />
              </motion.span>
            )}
            <span className={`relative inline-block transition-transform duration-300 ${selected ? "scale-[1.18]" : ""}`}>{o.label}</span>
          </motion.button>
        );
      })}
    </div>
  );
}