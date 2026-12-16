import { getDrop01Products } from "@/lib/shopify/client";
import { HorizontalLookbookHero } from "@/components/home/HorizontalLookbookHero";
import { BrandManifesto } from "@/components/home/BrandManifesto";
import { Footer } from "@/components/layout/Footer";

import { Product } from "@/lib/shopify/types";

export const dynamic = "force-dynamic";

function shuffleProducts(items: Product[]): Product[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const LOOKBOOK_MAX_PRODUCTS = 10;

export default async function HomePage() {
  const products = shuffleProducts(await getDrop01Products()).slice(
    0,
    LOOKBOOK_MAX_PRODUCTS
  );

  return (
    <main>
      <HorizontalLookbookHero products={products} />
      <BrandManifesto />
      <Footer />
    </main>
  );
}
