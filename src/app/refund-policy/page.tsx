import { getShopPolicies } from "@/lib/shopify/client";
import { PolicyPageView } from "@/components/layout/PolicyPageView";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Refund & Cancellation Policy — ORIGINAL BEING",
  description:
    "Order cancellations, 14-day returns, size exchanges, and refund timelines for Original Being.",
};

const FALLBACK_SECTIONS = [
  {
    heading: "Order Cancellations",
    body: "Orders may be cancelled for a full refund before they are dispatched from our studio (typically within 24 hours of purchase). Please email getoriginalbeing@gmail.com immediately with your order number to request a cancellation.",
  },
  {
    heading: "14-Day Returns & Exchanges",
    body: "Unworn, unwashed garments with original tags and packaging may be returned or exchanged for a different size within 14 days of delivery. Items showing signs of wear, alteration, or missing tags are not eligible for return.",
  },
  {
    heading: "Refund Process & Timelines",
    body: "Once your returned garment is received and inspected at our studio, we will notify you by email. Approved refunds are issued back to your original payment method within 5 to 7 business days (bank or payment gateway processing times may vary slightly).",
  },
  {
    heading: "Damaged or Incorrect Items",
    body: "If you receive a defective, damaged, or incorrect item, contact getoriginalbeing@gmail.com within 48 hours of delivery with photos of the package and garment. We will arrange a replacement or full refund at no additional cost.",
  },
];

export default async function RefundPolicyPage() {
  const { refundPolicy } = await getShopPolicies();

  return (
    <PolicyPageView
      eyebrow="Client Care · Refunds"
      title={refundPolicy?.title || "Refund & Cancellation Policy"}
      shopifyHtml={refundPolicy?.body}
      fallbackSections={FALLBACK_SECTIONS}
    />
  );
}
