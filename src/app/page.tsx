import { getDrop01Products } from "@/lib/shopify/client";
import { HorizontalLookbookHero } from "@/components/home/HorizontalLookbookHero";
import { BrandManifesto } from "@/components/home/BrandManifesto";
import { Footer } from "@/components/layout/Footer";

export const dynamic = "force-dynamic";

const LOOKBOOK_MAX_PRODUCTS = 5;

export const metadata = { alternates: { canonical: "/" } };

export default async function HomePage() {
  // Newest designs that have an on-model photo, in the same order on every visit
  const products = [...(await getDrop01Products())]
    .sort(
      (a, b) =>
        Number(Boolean(b.modelImage)) - Number(Boolean(a.modelImage)) ||
        (b.createdAt ?? "").localeCompare(a.createdAt ?? "")
    )
    .slice(0, LOOKBOOK_MAX_PRODUCTS);

  return (
    <main>
      <h1 className="sr-only">Original Being: heavyweight hoodies, sweatshirts and original designs</h1>
      <HorizontalLookbookHero products={products} />
      <BrandManifesto />
      <Footer />
    </main>
  );
}
