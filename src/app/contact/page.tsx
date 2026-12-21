import Link from "next/link";
import { Footer } from "@/components/layout/Footer";

export const metadata = {
  title: "Contact Us — ORIGINAL BEING",
  description:
    "Get in touch with Original Being for orders, sizing help, and studio inquiries.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#FAF9F6] pt-[68px] text-[#141414]">
      <section className="border-b border-[#D6D3CD] bg-[#EBE6E1]/50 px-5 py-14 md:px-10 lg:px-14">
        <div className="mx-auto max-w-4xl">
          <p className="font-mono-spec text-[10px] uppercase tracking-[0.2em] text-[#7A7A7A]">
            Client Care · Support
          </p>
          <h1 className="font-serif-editorial mt-3 text-4xl md:text-5xl">
            Contact Us
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#3A3A3A]">
            Every Original Being garment is designed and manufactured in-house.
            Reach out to our studio team for order assistance, sizing guidance,
            returns, or general inquiries.
          </p>
        </div>
      </section>

      <section className="px-5 py-14 md:px-10 lg:px-14">
        <div className="mx-auto grid max-w-4xl gap-10 md:grid-cols-2">
          <div className="space-y-6 border-b border-[#E2DFD7] pb-8 md:border-b-0 md:border-r md:pb-0 md:pr-10">
            <div>
              <p className="font-mono-spec text-[10px] uppercase tracking-[0.18em] text-[#7A7A7A]">
                Customer Support Email
              </p>
              <a
                href="mailto:getoriginalbeing@gmail.com"
                className="mt-2 block text-base font-medium text-[#141414] hover:underline"
              >
                getoriginalbeing@gmail.com
              </a>
              <p className="mt-1 text-xs text-[#3A3A3A]">
                Please include your order number for faster assistance.
              </p>
            </div>

            <div>
              <p className="font-mono-spec text-[10px] uppercase tracking-[0.18em] text-[#7A7A7A]">
                Support Hours
              </p>
              <p className="mt-2 text-sm text-[#141414]">
                Monday – Saturday · 10:00 AM – 6:00 PM IST
              </p>
              <p className="mt-1 text-xs text-[#3A3A3A]">
                We respond to all email inquiries within 24 business hours.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <p className="font-mono-spec text-[10px] uppercase tracking-[0.18em] text-[#7A7A7A]">
                Orders, Exchanges &amp; Returns
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#3A3A3A]">
                Need to cancel an order before dispatch, request a size exchange,
                or check tracking details? Review our policies below or email us
                directly.
              </p>
              <div className="mt-4 flex flex-wrap gap-3 text-xs">
                <Link
                  href="/shipping-returns"
                  className="border-b border-[#141414] pb-0.5 text-[#141414] hover:opacity-70"
                >
                  Shipping &amp; Returns
                </Link>
                <Link
                  href="/refund-policy"
                  className="border-b border-[#141414] pb-0.5 text-[#141414] hover:opacity-70"
                >
                  Refund &amp; Cancellation
                </Link>
                <Link
                  href="/size-guide"
                  className="border-b border-[#141414] pb-0.5 text-[#141414] hover:opacity-70"
                >
                  Size Guide
                </Link>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/shop"
                className="inline-block bg-[#141414] px-8 py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#FAF9F6] transition-colors hover:bg-black"
              >
                Shop Drop 01
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
