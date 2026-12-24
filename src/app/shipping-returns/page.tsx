import { getShopPolicies } from "@/lib/shopify/client";
import { PolicyPageView } from "@/components/layout/PolicyPageView";

export const dynamic = "force-dynamic";

export const metadata = {
  alternates: { canonical: "/shipping-returns" },
  title: "Shipping Policy — ORIGINAL BEING",
  description:
    "Where we ship, shipping charges, and delivery timelines for Original Being.",
};

const FALLBACK_SECTIONS = [
  {
    heading: "Where We Ship",
    body: "We ship within India only. Shipping charges depend on your order and location and are shown at checkout before you pay.",
  },
  {
    heading: "Dispatch & Delivery",
    body: "We usually dispatch within 48 business hours. Delivery usually takes 4 to 8 business days after dispatch, and remote areas can take longer. We email a tracking link once your order ships.",
  },
  {
    heading: "Payment",
    body: "Orders are prepaid only. Cash on Delivery is not available.",
  },
  {
    heading: "Lost or Damaged Parcels",
    body: "If your parcel arrives damaged, or is marked delivered but you have not received it, email getoriginalbeing@gmail.com within 48 hours of the delivery date.",
  },
];

export default async function ShippingReturnsPage() {
  const { shippingPolicy } = await getShopPolicies();

  return (
    <PolicyPageView
      eyebrow="Client Care · Fulfillment"
      title={shippingPolicy?.title || "Shipping Policy"}
      shopifyHtml={shippingPolicy?.body}
      fallbackSections={FALLBACK_SECTIONS}
    />
  );
}
