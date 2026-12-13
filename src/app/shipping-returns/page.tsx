import Link from "next/link";
import { Footer } from "@/components/layout/Footer";

export const metadata = {
  title: "Shipping & Returns — ORIGINAL BEING | Drop 01",
  description:
    "Dispatch timelines, global shipping, and 14-day return policy for Original Being Drop 01.",
};

export default function ShippingReturnsPage() {
  return (
    <main className="min-h-screen bg-[#FAF9F6] pt-[68px] text-[#141414]">
      <section className="border-b border-[#D6D3CD] bg-[#EBE6E1]/50 px-5 py-14 md:px-10 lg:px-14">
        <div className="mx-auto max-w-4xl">
          <p className="font-mono-spec text-[10px] uppercase tracking-[0.2em] text-[#7A7A7A]">
            Client Care · Fulfillment
          </p>
          <h1 className="font-serif-editorial mt-3 text-4xl md:text-5xl">
            Shipping &amp; Returns
          </h1>
        </div>
      </section>

      <section className="px-5 py-14 md:px-10 lg:px-14">
        <div className="mx-auto max-w-4xl divide-y divide-[#E2DFD7]">
          <div className="pb-8">
            <h2 className="text-base font-medium">December 2026 Event Dispatch</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#3A3A3A]">
              All Drop 01 orders are processed and dispatched within 48 business hours
              from our fulfillment studio. Tracking numbers are sent automatically via
              email upon carrier handoff.
            </p>
          </div>

          <div className="py-8">
            <h2 className="text-base font-medium">Domestic &amp; International Rates</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#3A3A3A]">
              Complimentary express shipping is included on orders over $250 USD.
              International duties and taxes are calculated transparently at Shopify
              Checkout.
            </p>
          </div>

          <div className="py-8">
            <h2 className="text-base font-medium">14-Day Returns &amp; Exchanges</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#3A3A3A]">
              Unworn garments with original tags and packaging may be returned or
              exchanged for a different size within 14 days of delivery. Contact
              care@originalbeing.com with your order number to initiate a label.
            </p>
          </div>

          <div className="pt-8">
            <Link
              href="/shop"
              className="inline-block bg-[#141414] px-8 py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#FAF9F6]"
            >
              Shop Drop 01
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
