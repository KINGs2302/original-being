import { DROP_01_PRODUCTS } from "./mock";
import { CART_CREATE_MUTATION, GET_DROP_01_PRODUCTS_QUERY } from "./queries";
import { Product, ProductCategory, ProductVariant } from "./types";

const domain = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN;
const storefrontToken = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN;
const apiVersion = process.env.SHOPIFY_API_VERSION || "2026-01";

export function isShopifyConfigured(): boolean {
  return Boolean(domain && storefrontToken);
}

export async function shopifyFetch<T>({
  query,
  variables,
}: {
  query: string;
  variables?: Record<string, unknown>;
}): Promise<T> {
  if (!domain || !storefrontToken) {
    throw new Error("Shopify Storefront credentials are not configured.");
  }

  const res = await fetch(`https://${domain}/api/${apiVersion}/graphql.json`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": storefrontToken,
    },
    body: JSON.stringify({ query, variables }),
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    throw new Error(`Shopify API error: ${res.status} ${res.statusText}`);
  }

  const json = await res.json();
  if (json.errors) {
    throw new Error(json.errors.map((e: { message: string }) => e.message).join(", "));
  }
  return json.data as T;
}

interface ShopifyProductResponse {
  products: {
    edges: Array<{
      node: {
        id: string;
        handle: string;
        title: string;
        productType: string;
        tags?: string[];
        description: string;
        images: { edges: Array<{ node: { url: string } }> };
          variants: {
          edges: Array<{
            node: {
              id: string;
              title: string;
              availableForSale: boolean;
              selectedOptions?: Array<{ name: string; value: string }>;
              price: { amount: string; currencyCode: string };
            };
          }>;
        };
        stageBgHex?: { value: string } | null;
        accentBarHex?: { value: string } | null;
        watermarkLabel?: { value: string } | null;
        gsmSpec?: { value: string } | null;
      };
    }>;
  };
}

const CATEGORY_PALETTES: Record<
  ProductCategory,
  Array<{ stageBgHex: string; stageGlowHex: string; accentBarHex: string }>
> = {
  "T-Shirts": [
    { stageBgHex: "#D8DCE2", stageGlowHex: "#EEF1F6", accentBarHex: "#141414" },
    { stageBgHex: "#E3DCD2", stageGlowHex: "#F5EFE6", accentBarHex: "#3A322C" },
    { stageBgHex: "#DEC8BC", stageGlowHex: "#F3E1D8", accentBarHex: "#6B4235" },
  ],
  Hoodies: [
    { stageBgHex: "#CFD4C9", stageGlowHex: "#E8EDE2", accentBarHex: "#2F3A32" },
    { stageBgHex: "#D3D6DC", stageGlowHex: "#ECEFF5", accentBarHex: "#1C1E22" },
    { stageBgHex: "#DDD5CB", stageGlowHex: "#F2EAE0", accentBarHex: "#463C34" },
  ],
  Jackets: [
    { stageBgHex: "#C9CFCB", stageGlowHex: "#E3E9E5", accentBarHex: "#1E2622" },
    { stageBgHex: "#D5CEC6", stageGlowHex: "#EDE6DE", accentBarHex: "#2A2420" },
    { stageBgHex: "#242629", stageGlowHex: "#3A3F47", accentBarHex: "#FAF9F6" },
  ],
  Shorts: [
    { stageBgHex: "#DCDAD4", stageGlowHex: "#F1EFEA", accentBarHex: "#2B2B2B" },
    { stageBgHex: "#CFD6D2", stageGlowHex: "#E8EEEB", accentBarHex: "#23302B" },
    { stageBgHex: "#E0D6CC", stageGlowHex: "#F5ECE2", accentBarHex: "#4A3A2E" },
  ],
};

function splitShopifyImages(rawImages: string[]): {
  images: string[];
  characterImages: string[];
} {
  return {
    images: rawImages.slice(0, 4),
    characterImages: rawImages.slice(-4),
  };
}

function pickDesignPalette(
  title: string,
  category: ProductCategory,
  idx: number
): { stageBgHex: string; stageGlowHex: string; accentBarHex: string } {
  const lower = title.toLowerCase();
  if (lower.includes("red") || lower.includes("crimson") || lower.includes("burgundy")) {
    return { stageBgHex: "#421D21", stageGlowHex: "#6D2E35", accentBarHex: "#FAF9F6" };
  }
  if (lower.includes("black") || lower.includes("obsidian") || lower.includes("noir")) {
    return { stageBgHex: "#202124", stageGlowHex: "#363940", accentBarHex: "#FAF9F6" };
  }
  if (lower.includes("wild") || lower.includes("forest") || lower.includes("green") || lower.includes("moss")) {
    return { stageBgHex: "#2B362E", stageGlowHex: "#445749", accentBarHex: "#FAF9F6" };
  }
  if (lower.includes("blue") || lower.includes("navy") || lower.includes("slate")) {
    return { stageBgHex: "#222B36", stageGlowHex: "#374759", accentBarHex: "#FAF9F6" };
  }
  const pool = CATEGORY_PALETTES[category];
  return pool[idx % pool.length];
}

const CATEGORY_MATCHERS: Array<{ category: ProductCategory; pattern: RegExp }> = [
  {
    category: "Hoodies",
    pattern: /\b(hoodies?|sweatshirts?|fleece|pullovers?|zip[- ]?ups?)\b/i,
  },
  {
    category: "Jackets",
    pattern: /\b(jackets?|outerwear|coats?|blousons?|windbreakers?|parkas?|bombers?|overshirts?)\b/i,
  },
  {
    category: "Shorts",
    pattern: /\b(shorts?|sweatshorts?|trunks?)\b/i,
  },
  {
    category: "T-Shirts",
    pattern: /\b(t[- ]?shirts?|tees?)\b/i,
  },
];

function matchCategoryText(text: string): ProductCategory | null {
  for (const { category, pattern } of CATEGORY_MATCHERS) {
    if (pattern.test(text)) return category;
  }
  return null;
}

function normalizeCategory(
  productType: string,
  title = "",
  tags: string[] = []
): ProductCategory {
  return (
    matchCategoryText(title) ||
    matchCategoryText(tags.join(" ")) ||
    matchCategoryText(productType) ||
    "T-Shirts"
  );
}

function extractVariantSize(
  title: string,
  selectedOptions?: Array<{ name: string; value: string }>
): string {
  const sizeOpt = selectedOptions?.find((o) => o.name.toLowerCase() === "size");
  if (sizeOpt?.value) return sizeOpt.value.trim();
  const lastSegment = title.split("/").pop()?.trim();
  return lastSegment && lastSegment !== "Default Title" ? lastSegment : "One Size";
}

export async function getDrop01Products(): Promise<Product[]> {
  if (!isShopifyConfigured()) {
    return DROP_01_PRODUCTS;
  }

  try {
    const data = await shopifyFetch<ShopifyProductResponse>({
      query: GET_DROP_01_PRODUCTS_QUERY,
      variables: { first: 50 },
    });

    const products = data.products.edges.map(({ node }, idx) => {
      const category = normalizeCategory(node.productType || "", node.title || "", node.tags || []);
      const variants: ProductVariant[] = node.variants.edges.map(({ node: v }) => ({
        id: v.id,
        size: extractVariantSize(v.title, v.selectedOptions),
        availableForSale: v.availableForSale,
        price: Number(v.price.amount),
      }));

      const firstPrice = node.variants.edges[0]?.node.price;
      const colorOpt = node.variants.edges[0]?.node.selectedOptions?.find(
        (o) => o.name.toLowerCase() === "color" || o.name.toLowerCase() === "colour"
      );

      const palette = pickDesignPalette(node.title, category, idx);
      const rawImages = node.images.edges.map((e) => e.node.url);
      const { images, characterImages } = splitShopifyImages(rawImages);

      return {
        id: node.id,
        handle: node.handle,
        indexLabel: String(idx + 1).padStart(2, "0"),
        title: node.title,
        category,
        watermarkLabel: node.watermarkLabel?.value || category,
        colorwayName: colorOpt?.value || "Studio Edition",
        price: Number(firstPrice?.amount || 0),
        currency: firstPrice?.currencyCode || "INR",
        gsmSpec: node.gsmSpec?.value || "PRINT ON DEMAND",
        story: node.description,
        stageBgHex: node.stageBgHex?.value || palette.stageBgHex,
        stageGlowHex: palette.stageGlowHex,
        accentBarHex: node.accentBarHex?.value || palette.accentBarHex,
        images,
        characterImages,
        variants,
      };
    });

    return products.length > 0 ? products : DROP_01_PRODUCTS;
  } catch {
    // shortcut: falls back to mock catalog if Shopify fetch fails; remove fallback once live products are verified
    return DROP_01_PRODUCTS;
  }
}

interface CartCreateResponse {
  cartCreate: {
    cart: { id: string; checkoutUrl: string } | null;
    userErrors: Array<{ field: string[] | null; message: string }>;
  };
}

export async function createShopifyCheckout(
  lines: Array<{ merchandiseId: string; quantity: number }>
): Promise<string> {
  const data = await shopifyFetch<CartCreateResponse>({
    query: CART_CREATE_MUTATION,
    variables: { lines },
  });

  const errors = data.cartCreate.userErrors;
  if (errors.length > 0) {
    throw new Error(errors.map((e) => e.message).join(", "));
  }
  const url = data.cartCreate.cart?.checkoutUrl;
  if (!url) {
    throw new Error("Shopify did not return a checkout URL.");
  }
  return url;
}

export async function getProductByHandle(handle: string): Promise<Product | undefined> {
  const products = await getDrop01Products();
  return products.find((p) => p.handle === handle);
}
