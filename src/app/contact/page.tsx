import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";

export const metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact Us — ORIGINAL BEING",
  description:
    "Get in touch with Original Being for orders, sizing help, and studio inquiries.",
};

export default function ContactPage() {
  return (
    <PageShell
      eyebrow="Client Care · Support"
      title="Contact Us"
      intro="Every Original Being garment is designed and manufactured in-house. Reach out to our studio team for order assistance, sizing guidance, damaged or wrong items, or general inquiries."
    >
      <section className="ob-glass grid gap-10 rounded-3xl p-6 md:grid-cols-2 md:p-10">
          <div className="space-y-6 border-b border-line pb-8 md:border-b-0 md:border-r md:pb-0 md:pr-10">
            <div>
              <p className="font-mono-spec text-[10px] uppercase tracking-[0.18em] text-muted">
                Customer Support Email
              </p>
              <a
                href="mailto:getoriginalbeing@gmail.com"
                className="mt-2 block text-base font-medium text-ink hover:underline"
              >
                getoriginalbeing@gmail.com
              </a>
              <p className="mt-1 text-xs text-body">
                Please include your order number for faster assistance.
              </p>
            </div>

            <div>
              <p className="font-mono-spec text-[10px] uppercase tracking-[0.18em] text-muted">
                Support Hours
              </p>
              <p className="mt-2 text-sm text-ink">
                Monday – Saturday · 10:00 AM – 6:00 PM IST
              </p>
              <p className="mt-1 text-xs text-body">
                We respond to all email inquiries within 24 business hours.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <p className="font-mono-spec text-[10px] uppercase tracking-[0.18em] text-muted">
                Orders &amp; Claims
              </p>
              <p className="mt-2 text-sm leading-relaxed text-body">
                Received a damaged, defective or wrong item? Email us within 7 days of delivery with
                your order number and photos. Orders cannot be cancelled or exchanged once placed.
              </p>
              <div className="mt-4 flex flex-wrap gap-3 text-xs">
                <Link
                  href="/shipping-returns"
                  className="border-b border-ink pb-0.5 text-ink hover:opacity-70"
                >
                  Shipping Policy
                </Link>
                <Link
                  href="/refund-policy"
                  className="border-b border-ink pb-0.5 text-ink hover:opacity-70"
                >
                  Refund &amp; Cancellation
                </Link>
                <Link
                  href="/size-guide"
                  className="border-b border-ink pb-0.5 text-ink hover:opacity-70"
                >
                  Size Guide
                </Link>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/shop"
                className="ob-btn ob-btn-solid"
              >
                Shop Drop 01
              </Link>
            </div>
          </div>
      </section>
    </PageShell>
  );
}
