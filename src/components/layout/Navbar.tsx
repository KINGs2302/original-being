"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Product } from "@/lib/shopify/types";
import { formatPrice } from "@/lib/shopify/format";
import { useCart } from "@/components/cart/CartContext";
import { BrandLogo } from "./BrandLogo";
import { LiquidGlass } from "./LiquidGlass";
import { LiquidTabs, LiquidTabItem } from "./LiquidTabs";
import { ThemeToggle } from "./ThemeToggle";

const NAV_ITEMS: LiquidTabItem[] = [
  { id: "/", label: "Lookbook", href: "/" },
  { id: "/shop", label: "Store", href: "/shop" },
  { id: "/about", label: "About", href: "/about" },
  { id: "/size-guide", label: "Size Guide", href: "/size-guide" },
];

interface NavbarProps {
  products: Product[];
}

export function Navbar({ products }: NavbarProps) {
  const pathname = usePathname();
  const { openCart, totalQuantity } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  const isHome = pathname === "/";

  const filteredProducts = searchQuery.trim()
    ? products.filter((p) => {
        const q = searchQuery.toLowerCase();
        return (
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.colorwayName.toLowerCase().includes(q) ||
          p.colorOptions?.some((c) => c.name.toLowerCase().includes(q)) ||
          p.gsmSpec.toLowerCase().includes(q)
        );
      })
    : products.slice(0, 4);

  return (
    <>
      <header className="fixed top-0 right-0 left-0 z-50 px-3 pt-3 transition-all duration-300 sm:px-[4.9vw]">
        <LiquidGlass
          variant="pill"
          refract
          className={`mx-auto flex h-[52px] max-w-[1520px] items-center justify-between gap-2 rounded-full px-3.5 sm:h-[58px] sm:px-5 ${
            scrolled || !isHome ? "" : "opacity-95"
          }`}
        >
          {/* Left: Brand Logo */}
          <Link href="/" className="group flex items-center">
            <BrandLogo variant="auto" />
          </Link>

          {/* Center: Desktop Navigation with iOS 26 Liquid Lens */}
          <nav aria-label="Primary navigation" className="hidden md:block">
            <LiquidTabs
              items={NAV_ITEMS}
              activeIndex={Math.max(
                0,
                NAV_ITEMS.findIndex((item) =>
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href!)
                )
              )}
            />
          </nav>

          {/* Right: Theme Toggle, Glass Action Pills & Mobile Toggle */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
            <div className="hidden sm:block">
              <ThemeToggle />
            </div>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search store"
              className="liquid-glass liquid-glass-interactive flex h-9 w-9 items-center justify-center rounded-full text-[#141414] active:scale-[0.96]"
            >
              <Search className="h-4 w-4 stroke-[1.5]" />
            </button>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Open shopping bag (${totalQuantity} items)`}
              className="liquid-glass liquid-glass-interactive relative flex h-9 items-center gap-1.5 rounded-full px-2.5 text-[#141414] active:scale-[0.96] sm:gap-2 sm:px-3"
            >
              <span className="hidden font-mono-spec text-[10px] font-medium uppercase tracking-[0.18em] sm:inline">
                Bag
              </span>
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#141414] font-mono-spec text-[10px] text-[#FAF9F6]">
                {totalQuantity}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="liquid-glass liquid-glass-interactive flex h-9 w-9 items-center justify-center rounded-full text-[#141414] active:scale-[0.96] md:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4 stroke-[1.5]" />
              ) : (
                <Menu className="h-4 w-4 stroke-[1.5]" />
              )}
            </button>
          </div>
        </LiquidGlass>

        {/* Mobile Pull-Down Sheet */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ y: -18, opacity: 0, scaleY: 0.94 }}
              animate={{ y: 0, opacity: 1, scaleY: 1 }}
              exit={{ y: -16, opacity: 0, scaleY: 0.95 }}
              transition={{ type: "spring", stiffness: 270, damping: 28 }}
              style={{ transformOrigin: "top" }}
              className="liquid-sheet-backdrop liquid-sheet-lip mt-2.5 rounded-3xl p-4 md:hidden"
            >
              <nav className="liquid-glass-card flex flex-col space-y-3 rounded-2xl p-4">
                <Link
                  href="/"
                  className="text-xs uppercase tracking-[0.2em] text-[#141414]"
                >
                  Lookbook
                </Link>
                <Link
                  href="/shop"
                  className="text-xs uppercase tracking-[0.2em] text-[#141414]"
                >
                  Store
                </Link>
                <div className="flex flex-col space-y-3 border-t border-[#141414]/10 pt-3">
                  <Link
                    href="/about"
                    className="text-xs uppercase tracking-[0.2em] text-[#141414]"
                  >
                    About
                  </Link>
                  <Link
                    href="/size-guide"
                    className="text-xs uppercase tracking-[0.2em] text-[#141414]"
                  >
                    Size Guide
                  </Link>
                  <Link
                    href="/shipping-returns"
                    className="text-xs uppercase tracking-[0.2em] text-[#141414]"
                  >
                    Shipping &amp; Returns
                  </Link>
                </div>
                <div className="flex items-center justify-between border-t border-[#141414]/10 pt-3 sm:hidden">
                  <span className="font-mono-spec text-[10px] uppercase tracking-[0.18em] text-[#7A7A7A]">
                    Appearance
                  </span>
                  <ThemeToggle />
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Search Pull-Down Sheet */}
      <AnimatePresence>
        {searchOpen && (
          <div className="fixed inset-0 z-[60] flex flex-col px-3 pt-3 sm:px-[4.9vw]">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28 }}
              className="fixed inset-0 bg-[#141414]/35 backdrop-blur-sm"
              onClick={() => setSearchOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              initial={{ y: -28, opacity: 0, scaleY: 0.94 }}
              animate={{ y: 0, opacity: 1, scaleY: 1 }}
              exit={{ y: -22, opacity: 0, scaleY: 0.95 }}
              transition={{ type: "spring", stiffness: 260, damping: 28, mass: 0.9 }}
              style={{ transformOrigin: "top" }}
              className="liquid-sheet-backdrop liquid-sheet-lip relative z-10 mx-auto max-h-[calc(100dvh-24px)] w-full max-w-4xl overflow-y-auto rounded-3xl px-4 py-5 sm:px-6 sm:py-7"
            >
              <div className="liquid-glass-card flex items-center justify-between rounded-full px-5 py-2.5">
                <div className="flex flex-1 items-center gap-3">
                  <Search className="h-4 w-4 text-[#7A7A7A]" />
                  <input
                    type="text"
                    autoFocus
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search designs — Tees, Hoodies, Jackets..."
                    className="w-full bg-transparent text-sm text-[#141414] placeholder:text-[#7A7A7A] focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="ml-3 flex h-8 w-8 items-center justify-center rounded-full text-[#141414] transition-colors hover:bg-white/70"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6">
                <p className="font-mono-spec text-[10px] uppercase tracking-[0.18em] text-[#5A5A5A]">
                  {searchQuery.trim()
                    ? `Results (${filteredProducts.length})`
                    : "Featured Pieces"}
                </p>

                {filteredProducts.length === 0 ? (
                  <p className="mt-4 text-xs text-[#5A5A5A]">
                    No pieces matched &ldquo;{searchQuery}&rdquo;.
                  </p>
                ) : (
                  <div className="mt-4 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
                    {filteredProducts.map((product) => (
                      <Link
                        key={product.id}
                        href={`/products/${product.handle}`}
                        onClick={() => setSearchOpen(false)}
                        className="liquid-glass-card group block rounded-2xl p-2.5"
                      >
                        <div
                          style={{ backgroundColor: product.stageBgHex }}
                          className="aspect-[3/4] w-full overflow-hidden rounded-xl"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={product.images[0]}
                            alt={product.title}
                            className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        </div>
                        <p className="mt-2 truncate text-xs font-medium text-[#141414]">
                          {product.title}
                        </p>
                        <p className="font-mono-spec text-[10px] text-[#7A7A7A]">
                          {formatPrice(product.price, product.currency)} · {product.colorwayName}
                        </p>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
