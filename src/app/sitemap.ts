import type { MetadataRoute } from "next";
import { getDrop01Products } from "@/lib/shopify/client";
import { SITE_URL } from "@/lib/site";

export const revalidate = 3600;

const PAGES = [
  "", "/shop", "/about", "/size-guide", "/contact",
  "/shipping-returns", "/refund-policy", "/privacy", "/terms",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getDrop01Products();
  return [
    ...PAGES.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...products.map((p) => ({
      url: `${SITE_URL}/products/${p.handle}`,
      images: p.images.filter((src) => src.startsWith("http")).map((src) => src.replace(/&/g, "&amp;")),
    })),
  ];
}
