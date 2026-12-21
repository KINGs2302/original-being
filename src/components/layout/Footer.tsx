import Link from "next/link";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#141414] px-5 py-16 text-[#FAF9F6] md:px-10 lg:px-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-10 h-64 w-64 rounded-full bg-white/[0.04] blur-3xl"
      />
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <BrandLogo variant="light" />
          <p className="mt-4 max-w-xs text-xs leading-relaxed text-[#A3A098]">
            Cut-and-sew heavyweight essentials &amp; print-on-demand capsules
            engineered for everyday permanence.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 text-xs md:col-span-7 md:grid-cols-3">
          <div>
            <p className="font-mono-spec text-[10px] uppercase tracking-[0.18em] text-[#7A7A7A]">
              Collection
            </p>
            <ul className="mt-4 space-y-2.5 text-[#D6D3CD]">
              <li>
                <Link href="/shop" className="hover:text-white">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/shop?category=T-Shirts" className="hover:text-white">
                  T-Shirts
                </Link>
              </li>
              <li>
                <Link href="/shop?category=Hoodies" className="hover:text-white">
                  Hoodies
                </Link>
              </li>
              <li>
                <Link href="/shop?category=Jackets" className="hover:text-white">
                  Jackets
                </Link>
              </li>
              <li>
                <Link href="/shop?category=Shorts" className="hover:text-white">
                  Shorts
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-mono-spec text-[10px] uppercase tracking-[0.18em] text-[#7A7A7A]">
              Client Care
            </p>
            <ul className="mt-4 space-y-2.5 text-[#D6D3CD]">
              <li>
                <Link href="/about" className="hover:text-white">
                  About Original Being
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/size-guide" className="hover:text-white">
                  Size Guide
                </Link>
              </li>
              <li>
                <Link href="/shipping-returns" className="hover:text-white">
                  Shipping &amp; Returns
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-2 md:col-span-1">
            <p className="font-mono-spec text-[10px] uppercase tracking-[0.18em] text-[#7A7A7A]">
              Policies
            </p>
            <ul className="mt-4 space-y-2.5 text-[#D6D3CD]">
              <li>
                <Link href="/privacy" className="hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="hover:text-white">
                  Refund &amp; Cancellation
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-14 flex max-w-7xl flex-col justify-between gap-4 border-t border-[#2A2A2A] pt-6 text-[11px] text-[#7A7A7A] sm:flex-row">
        <span>© 2026 Original Being. All rights reserved.</span>
        <span className="font-mono-spec uppercase tracking-[0.16em]">
          Drop 01 · Est. 2026
        </span>
      </div>
    </footer>
  );
}
