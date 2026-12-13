import { notFound } from "next/navigation";
import { getDrop01Products } from "@/lib/shopify/client";
import { ProductDetailClient } from "@/components/product/ProductDetailClient";
import { Footer } from "@/components/layout/Footer";

export const revalidate = 60;

export async function generateStaticParams() {
  const products = await getDrop01Products();
  return products.map((p) => ({ handle: p.handle }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;
  const allProducts = await getDrop01Products();
  const product = allProducts.find((p) => p.handle === handle);

  if (!product) {
    notFound();
  }

  const relatedProducts = allProducts
    .filter((p) => p.handle !== product.handle)
    .slice(0, 4);

  return (
    <>
      <ProductDetailClient product={product} relatedProducts={relatedProducts} />
      <Footer />
    </>
  );
}
