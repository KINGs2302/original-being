import { getDrop01Products } from "@/lib/shopify/client";
import { ProductCategory } from "@/lib/shopify/types";
import { ShopStoreClient } from "@/components/shop/ShopStoreClient";
import { Footer } from "@/components/layout/Footer";

export const revalidate = 60;

export const metadata = {
  title: "Store — ORIGINAL BEING",
  description:
    "Explore the Original Being collection: heavyweight tees, French terry hoodies, and tailored outerwear.",
};

const VALID_CATEGORIES = new Set<ProductCategory>(["T-Shirts", "Hoodies", "Jackets", "Shorts"]);

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const initialCategory: "All" | ProductCategory =
    category && VALID_CATEGORIES.has(category as ProductCategory)
      ? (category as ProductCategory)
      : "All";
  const products = await getDrop01Products();

  return (
    <main>
      <ShopStoreClient products={products} initialCategory={initialCategory} />
      <Footer />
    </main>
  );
}
