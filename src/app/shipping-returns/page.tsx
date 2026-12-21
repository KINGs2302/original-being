import { getShopPolicies } from "@/lib/shopify/client";
import { PolicyPageView } from "@/components/layout/PolicyPageView";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Shipping & Returns — ORIGINAL BEING | Drop 01",
  description:
    "Dispatch timelines, global shipping, and 14-day return policy for Original Being Drop 01.",
};

const FALLBACK_SECTIONS = [
  {
    heading: "December 2026 Event Dispatch",
    body: "All Drop 01 orders are processed and dispatched within 48 business hours from our fulfillment studio. Tracking numbers are sent automatically via email upon carrier handoff.",
  },
  {
    heading: "Domestic & International Rates",
    body: "Complimentary express shipping is included on orders over $250 USD. International duties and taxes are calculated transparently at Shopify Checkout.",
  },
  {
    heading: "14-Day Returns & Exchanges",
    body: "Unworn garments with original tags and packaging may be returned or exchanged for a different size within 14 days of delivery. Contact getoriginalbeing@gmail.com with your order number to initiate a label.",
  },
];

export default async function ShippingReturnsPage() {
  const { shippingPolicy } = await getShopPolicies();

  return (
    <PolicyPageView
      eyebrow="Client Care · Fulfillment"
      title={shippingPolicy?.title || "Shipping & Returns"}
      shopifyHtml={shippingPolicy?.body}
      fallbackSections={FALLBACK_SECTIONS}
    />
  );
}
