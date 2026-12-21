import { getShopPolicies } from "@/lib/shopify/client";
import { PolicyPageView } from "@/components/layout/PolicyPageView";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Terms & Conditions — ORIGINAL BEING",
  description:
    "Terms of service governing purchases and use of the Original Being storefront.",
};

const FALLBACK_SECTIONS = [
  {
    heading: "Overview",
    body: "This website is operated by Original Being. By accessing our storefront or purchasing a garment, you agree to be bound by these Terms & Conditions and all related store policies linked in our footer.",
  },
  {
    heading: "Products & In-House Production",
    body: "All Original Being garments are designed and manufactured in-house in small-batch runs. We make every effort to display product colors, weights, and sizing accurately, though minor variations may occur across screens and garment-dyed batches.",
  },
  {
    heading: "Pricing & Payments",
    body: "All prices displayed on product pages are listed clearly prior to checkout. Taxes, duties, and shipping fees (where applicable) are calculated transparently at Shopify Checkout. We reserve the right to cancel or refund orders placed with an obvious pricing error.",
  },
  {
    heading: "Orders & Availability",
    body: "Once your order is confirmed, you will receive an email confirmation with your order reference. In the rare event an item becomes unavailable after checkout, we will notify you immediately and issue a full refund.",
  },
  {
    heading: "Intellectual Property",
    body: "All brand marks, photography, garment designs, copy, and storefront assets belong exclusively to Original Being and may not be reproduced or redistributed without prior written permission.",
  },
  {
    heading: "Contact & Disputes",
    body: "Questions regarding these Terms & Conditions can be directed to getoriginalbeing@gmail.com.",
  },
];

export default async function TermsPage() {
  const { termsOfService } = await getShopPolicies();

  return (
    <PolicyPageView
      eyebrow="Legal · Terms of Service"
      title={termsOfService?.title || "Terms & Conditions"}
      shopifyHtml={termsOfService?.body}
      fallbackSections={FALLBACK_SECTIONS}
    />
  );
}
