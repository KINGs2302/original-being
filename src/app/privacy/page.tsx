import { getShopPolicies } from "@/lib/shopify/client";
import { PolicyPageView } from "@/components/layout/PolicyPageView";

export const dynamic = "force-dynamic";

export const metadata = {
  alternates: { canonical: "/privacy" },
  title: "Privacy Policy — ORIGINAL BEING",
  description:
    "How Original Being collects, uses, and protects your personal information.",
};

const FALLBACK_SECTIONS = [
  {
    heading: "Information We Collect",
    body: "When you visit our store or place an order, we collect basic contact and order details such as your name, email address, shipping and billing addresses, phone number, and payment status processed securely through Shopify Checkout and our payment partners.",
  },
  {
    heading: "How We Use Your Information",
    body: "We use your information strictly to fulfill orders, provide shipping notifications and customer support, prevent fraudulent transactions, and improve our storefront experience. We do not sell or rent your personal information to third parties.",
  },
  {
    heading: "Payments & Security",
    body: "All online payments are processed through encrypted, PCI-compliant payment gateways (through Shopify Checkout and our payment providers). Original Being does not store your raw card or banking credentials on our servers.",
  },
  {
    heading: "Cookies & Analytics",
    body: "Our storefront uses essential cookies to keep your shopping bag and preferences working properly. You may adjust your browser settings at any time to manage cookies.",
  },
  {
    heading: "Data Requests & Contact",
    body: "You may request access to, correction of, or deletion of your personal data by emailing getoriginalbeing@gmail.com.",
  },
];

export default async function PrivacyPolicyPage() {
  const { privacyPolicy } = await getShopPolicies();

  return (
    <PolicyPageView
      eyebrow="Legal · Privacy"
      title={privacyPolicy?.title || "Privacy Policy"}
      shopifyHtml={privacyPolicy?.body}
      fallbackSections={FALLBACK_SECTIONS}
    />
  );
}
