import { getShopPolicies } from "@/lib/shopify/client";
import { PolicyPageView } from "@/components/layout/PolicyPageView";

export const dynamic = "force-dynamic";

export const metadata = {
  alternates: { canonical: "/refund-policy" },
  title: "Refund & Cancellation Policy — ORIGINAL BEING",
  description:
    "Cancellations, damaged or wrong items, and refund timelines for Original Being.",
};

const FALLBACK_SECTIONS = [
  {
    heading: "Cancellations",
    body: "Orders cannot be cancelled or changed once placed.",
  },
  {
    heading: "Returns & Exchanges",
    body: "We do not accept returns or exchanges for change of mind, wrong size selection, or colour preference. Please use the size guide before ordering.",
  },
  {
    heading: "Damaged, Defective or Wrong Items",
    body: "We will replace your item if it arrived damaged, has a manufacturing or print defect, or is not what you ordered. Email getoriginalbeing@gmail.com within 7 days of delivery with your order number and clear photos of the item, label and packaging. If a replacement is not available, we give a full refund including shipping. Any return we ask for is at our cost.",
  },
  {
    heading: "Refund Timelines",
    body: "Approved refunds go back to your original payment method. We start them within 2 business days of approval, and they usually arrive in 5 to 7 business days.",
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
