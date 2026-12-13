import { getDrop01Products } from "@/lib/shopify/client";
import { HorizontalLookbookHero } from "@/components/home/HorizontalLookbookHero";
import { BrandManifesto } from "@/components/home/BrandManifesto";
import { Footer } from "@/components/layout/Footer";

export const revalidate = 60;

export default async function HomePage() {
  const products = await getDrop01Products();

  return (
    <main>
      <HorizontalLookbookHero products={products} />
      <BrandManifesto />
      <Footer />
    </main>
  );
}
