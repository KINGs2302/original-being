"use client";

import React, { useRef } from "react";

type GlassVariant = "pill" | "sheet" | "dark";

interface LiquidGlassProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: GlassVariant;
  refract?: boolean;
  interactive?: boolean;
  as?: "div" | "nav" | "header" | "aside";
}

export function LiquidGlass({
  variant = "pill",
  refract = true,
  interactive = false,
  as: Component = "div",
  className = "",
  onMouseMove,
  children,
  ...props
}: LiquidGlassProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--gx", `${e.clientX - rect.left}px`);
      el.style.setProperty("--gy", `${e.clientY - rect.top}px`);
    }
    onMouseMove?.(e);
  };

  const variantClasses =
    variant === "dark"
      ? "liquid-glass-dark"
      : variant === "sheet"
        ? "liquid-glass liquid-glass-sheet"
        : "liquid-glass";

  return (
    <Component
      ref={ref as never}
      onMouseMove={handleMouseMove}
      className={[
        variantClasses,
        refract && variant !== "dark" ? "liquid-glass-refract" : "",
        interactive ? "liquid-glass-interactive" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}
    </Component>
  );
}
