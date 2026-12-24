import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import { getDrop01Products } from "@/lib/shopify/client";

export async function Footer() {
  const categories = Array.from(new Set((await getDrop01Products()).map((p) => p.category)));
  return (
    <footer className="px-3 pt-6 pb-3 text-ink sm:px-6 sm:pb-6">
      <div className="ob-glass mx-auto max-w-7xl rounded-3xl px-6 py-10 md:px-10">
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <BrandLogo variant="auto" />
          <p className="mt-4 max-w-xs text-xs leading-relaxed text-muted">
            Cut-and-sew heavyweight essentials &amp; print-on-demand capsules
            engineered for everyday permanence.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 text-xs md:col-span-7 md:grid-cols-3">
          <div>
            <p className="font-mono-spec text-[10px] uppercase tracking-[0.18em] text-muted">
              Collection
            </p>
            <ul className="mt-4 space-y-2.5 text-body">
              <li>
                <Link href="/shop" className="hover:text-ink">
                  All Products
                </Link>
              </li>
              {categories.map((category) => (
                <li key={category}>
                  <Link href={`/shop?category=${encodeURIComponent(category)}`} className="hover:text-ink">
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono-spec text-[10px] uppercase tracking-[0.18em] text-muted">
              Client Care
            </p>
            <ul className="mt-4 space-y-2.5 text-body">
              <li>
                <Link href="/about" className="hover:text-ink">
                  About Original Being
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-ink">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/size-guide" className="hover:text-ink">
                  Size Guide
                </Link>
              </li>
              <li>
                <Link href="/shipping-returns" className="hover:text-ink">
                  Shipping Policy
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-2 md:col-span-1">
            <p className="font-mono-spec text-[10px] uppercase tracking-[0.18em] text-muted">
              Policies
            </p>
            <ul className="mt-4 space-y-2.5 text-body">
              <li>
                <Link href="/privacy" className="hover:text-ink">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-ink">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="hover:text-ink">
                  Refund &amp; Cancellation
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-10 flex flex-col justify-between gap-4 border-t border-line pt-6 text-[11px] text-muted sm:flex-row">
        <span>© 2026 Original Being. All rights reserved.</span>
        <span className="font-mono-spec uppercase tracking-[0.16em]">
          Drop 01 · Est. 2026
        </span>
      </div>
      </div>
    </footer>
  );
}
