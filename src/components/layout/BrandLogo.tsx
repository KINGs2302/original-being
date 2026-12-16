import React from "react";

interface BrandLogoProps {
  variant?: "dark" | "light" | "auto";
  showWordmark?: boolean;
  className?: string;
}

export function BrandLogo({
  variant = "dark",
  showWordmark = true,
  className = "",
}: BrandLogoProps) {
  const fill =
    variant === "auto"
      ? "currentColor"
      : variant === "dark"
        ? "#141414"
        : "#FAF9F6";

  return (
    <span
      className={`inline-flex items-center gap-2 sm:gap-3 ${
        variant === "auto" ? "text-[#141414]" : ""
      } ${className}`}
    >
      {/* Geometric Original Being Emblem */}
      <svg
        viewBox="0 0 64 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-6 w-7 shrink-0 sm:h-7 sm:w-8"
      >
        <path
          d="M41.5 3L11 30.5C18.5 32.5 23.5 34.5 27.5 39.5C29.8 42.4 30.2 46.8 28.2 53L36 44C39.2 39.8 39.5 35.2 35.5 31.2C32.2 27.9 26.8 26.8 20.5 26.5L41.5 3Z"
          fill={fill}
        />
        <path
          d="M28.5 53L56 26.5C49 23.8 43 22 39.5 17.5C37.2 14.5 37.5 10.2 40.5 4L31.5 13.5C28 17.5 27.8 22.2 31.8 26.2C35 29.4 40.5 30.5 46.5 30.8L28.5 53Z"
          fill={fill}
        />
      </svg>

      {showWordmark && (
        <span
          style={{ color: fill }}
          className="whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.18em] sm:text-[14px] sm:tracking-[0.26em]"
        >
          Original Being
        </span>
      )}
    </span>
  );
}
