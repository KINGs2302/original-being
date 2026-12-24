import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { Product } from "@/lib/shopify/types";
import { getDrop01Products, getProductByHandle } from "@/lib/shopify/client";
import { ProductDetailClient } from "@/components/product/ProductDetailClient";
import { Footer } from "@/components/layout/Footer";

export const revalidate = 60;

export async function generateStaticParams() {
  const products = await getDrop01Products();
  const handles = new Set<string>();
  for (const p of products) {
    handles.add(p.handle);
    p.colorOptions?.forEach((c) => handles.add(c.handle));
  }
  return Array.from(handles).map((handle) => ({ handle }));
}

const displayName = (title: string) => title.replace(/\b[a-z]/g, (c) => c.toUpperCase());

function summary(product: Product): string {
  const text = product.story.replace(/\s+/g, " ").trim();
  if (!text) return `${displayName(product.title)} by ${SITE_NAME}.`;
  return text.length <= 155 ? text : `${text.slice(0, 154).replace(/\s+\S*$/, "")}…`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ handle: string }>;
}): Promise<Metadata> {
  const { handle } = await params;
  const product = await getProductByHandle(handle);
  if (!product) return { title: "Product not found — ORIGINAL BEING", robots: { index: false } };

  const title = `${displayName(product.title)} — ORIGINAL BEING`;
  const description = summary(product);
  // Colour handles all point search engines at one address
  const url = `/products/${product.handle}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_IN",
      title,
      description,
      url,
      images: product.images.slice(0, 1),
    },
    twitter: { card: "summary_large_image", title, description, images: product.images.slice(0, 1) },
  };
}

function productLd(product: Product) {
  const url = `${SITE_URL}/products/${product.handle}`;
  const variants = product.colorOptions?.flatMap((c) => c.variants) ?? product.variants;
  const prices = variants.map((v) => v.price);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: displayName(product.title),
        description: product.story,
        image: product.images,
        category: product.category,
        brand: { "@type": "Brand", name: SITE_NAME },
        offers: {
          "@type": "AggregateOffer",
          url,
          priceCurrency: product.currency,
          lowPrice: Math.min(...prices),
          highPrice: Math.max(...prices),
          offerCount: variants.length,
          availability: variants.some((v) => v.availableForSale)
            ? "https://schema.org/InStock"
            : "https://schema.org/OutOfStock",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Store", item: `${SITE_URL}/shop` },
          { "@type": "ListItem", position: 2, name: displayName(product.title), item: url },
        ],
      },
    ],
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;
  const allProducts = await getDrop01Products();
  const product = allProducts.find(
    (p) => p.handle === handle || p.colorOptions?.some((c) => c.handle === handle)
  );

  if (!product) {
    notFound();
  }

  const relatedProducts = allProducts
    .filter((p) => p.handle !== product.handle)
    .slice(0, 4);

  return (
    <>
      <JsonLd data={productLd(product)} />
      <ProductDetailClient
        product={product}
        initialColorHandle={handle}
        relatedProducts={relatedProducts}
      />
      <Footer />
    </>
  );
}
