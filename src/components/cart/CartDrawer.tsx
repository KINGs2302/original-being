"use client";

import React, { useState } from "react";
import { X, Minus, Plus, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "./CartContext";
import { formatPrice } from "@/lib/shopify/format";

export function CartDrawer() {
  const { items, isOpen, closeCart, updateQuantity, removeItem, subtotal, totalQuantity } =
    useCart();
  const [checkingOut, setCheckingOut] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  const currency = items[0]?.currency || "INR";

  const handleCheckout = async () => {
    setCheckingOut(true);
    setCheckoutError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lines: items.map((item) => ({
            merchandiseId: item.variantId,
            quantity: item.quantity,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.checkoutUrl) {
        setCheckoutError(data.error || "Unable to start Shopify checkout.");
        return;
      }
      window.location.href = data.checkoutUrl;
    } catch {
      setCheckoutError("Network error while connecting to Shopify.");
    } finally {
      setCheckingOut(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Progressive Backdrop Dim & Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-[#141414]/30 backdrop-blur-[4px]"
            onClick={closeCart}
            aria-hidden="true"
          />

          {/* Sliding Liquid Sheet with Refractive Left Lip + Floating Glass Cards */}
          <motion.aside
            initial={{ x: "106%", scaleY: 0.96 }}
            animate={{ x: 0, scaleY: 1 }}
            exit={{ x: "106%", scaleY: 0.96 }}
            transition={{ type: "spring", stiffness: 280, damping: 30, mass: 0.9 }}
            className="liquid-sheet-backdrop liquid-sheet-lip-left relative z-10 m-0 flex h-full w-full max-w-[420px] flex-col text-[#141414] sm:m-3 sm:h-[calc(100%-24px)] sm:rounded-3xl"
          >
            <div className="flex items-center justify-between border-b border-[#141414]/10 px-6 py-5">
              <div className="flex items-center gap-3">
                <span className="text-xs font-medium uppercase tracking-[0.18em]">Your Bag</span>
                <span className="font-mono-spec text-[11px] text-[#7A7A7A]">({totalQuantity})</span>
              </div>
              <button
                onClick={closeCart}
                aria-label="Close bag"
                className="flex h-9 w-9 items-center justify-center rounded-full text-[#141414] transition-colors hover:bg-white/60"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5">
              {items.length === 0 ? (
                <div className="liquid-glass-card flex h-full flex-col items-center justify-center rounded-2xl p-6 text-center">
                  <p className="font-serif-editorial text-2xl text-[#141414]">Your bag is empty.</p>
                  <p className="mt-2 max-w-[240px] text-xs leading-relaxed text-[#7A7A7A]">
                    Explore essentials—heavyweight tees, French terry hoodies, and tailored outerwear.
                  </p>
                </div>
              ) : (
                <ul className="space-y-3">
                  {items.map((item) => (
                    <li
                      key={item.variantId}
                      className="liquid-glass-card flex gap-4 rounded-2xl p-3.5"
                    >
                      <div className="h-24 w-[72px] shrink-0 overflow-hidden rounded-xl bg-[#F2F0EB]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="flex min-w-0 flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h4 className="truncate text-sm font-medium text-[#141414]">{item.title}</h4>
                            <p className="mt-0.5 truncate font-mono-spec text-[10px] uppercase tracking-wider text-[#7A7A7A]">
                              {item.colorwayName} · Size {item.size}
                            </p>
                          </div>
                          <span className="shrink-0 text-sm font-medium text-[#141414]">
                            {formatPrice(item.price * item.quantity, item.currency)}
                          </span>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="flex items-center rounded-full border border-[#141414]/15 bg-white/70 px-1">
                            <button
                              onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                              aria-label="Decrease quantity"
                              className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-white"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-7 text-center font-mono-spec text-xs">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                              aria-label="Increase quantity"
                              className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-white"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <button
                            onClick={() => removeItem(item.variantId)}
                            className="text-[11px] uppercase tracking-wider text-[#7A7A7A] underline underline-offset-4 hover:text-[#141414]"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="p-4 pt-0">
                <div className="liquid-glass-card rounded-2xl p-5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="uppercase tracking-[0.14em] text-[#7A7A7A]">Subtotal</span>
                    <span className="font-semibold text-[#141414]">
                      {formatPrice(subtotal, currency)}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[11px] text-[#7A7A7A]">
                    Shipping, taxes, and promo codes calculated at Shopify checkout.
                  </p>
                  {checkoutError && (
                    <p className="mt-3 rounded-xl border border-[#8B3A3A]/30 bg-[#8B3A3A]/10 px-3 py-2 text-[11px] text-[#8B3A3A]">
                      {checkoutError}
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={handleCheckout}
                    disabled={checkingOut}
                    className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#141414] text-[11px] font-medium uppercase tracking-[0.18em] text-[#FAF9F6] transition-colors hover:bg-black disabled:opacity-60"
                  >
                    <span>{checkingOut ? "Redirecting to Shopify..." : "Proceed to Checkout"}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
