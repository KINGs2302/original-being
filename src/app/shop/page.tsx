import { getDrop01Products } from "@/lib/shopify/client";
import { ProductCategory } from "@/lib/shopify/types";
import { ShopStoreClient } from "@/components/shop/ShopStoreClient";
import { Footer } from "@/components/layout/Footer";

export const revalidate = 60;

export const metadata = {
  alternates: { canonical: "/shop" },
  title: "Store — ORIGINAL BEING",
  description:
    "Explore the Original Being collection: heavyweight tees, French terry hoodies, and tailored outerwear.",
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; collection?: string }>;
}) {
  const { category, collection } = await searchParams;
  const products = await getDrop01Products();

  const matchedCategory = category
    ? products.find((p) => p.category.toLowerCase() === category.toLowerCase())?.category
    : undefined;
  const initialCategory: "All" | ProductCategory = matchedCategory ?? "All";

  const matchedCollection = collection
    ? products
        .flatMap((p) => p.collections ?? [])
        .find((c) => c.handle.toLowerCase() === collection.toLowerCase())?.handle
    : undefined;

  return (
    <main>
      <ShopStoreClient
        key={`${initialCategory}-${matchedCollection ?? "ALL"}`}
        products={products}
        initialCategory={initialCategory}
        initialCollection={matchedCollection ?? "ALL"}
      />
      <Footer />
    </main>
  );
}
