import { deriveColorSwatch, deriveStageGlowHex } from "./format";
import { DROP_01_PRODUCTS } from "./mock";
import {
  CART_CREATE_MUTATION,
  GET_DROP_01_PRODUCTS_QUERY,
  GET_SHOP_POLICIES_QUERY,
} from "./queries";
import {
  Product,
  ProductCategory,
  ProductCollection,
  ProductColorOption,
  ProductVariant,
} from "./types";

const domain = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN;
const storefrontToken = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN;
const apiVersion = process.env.SHOPIFY_API_VERSION || "2026-01";

export function isShopifyConfigured(): boolean {
  return Boolean(domain && storefrontToken);
}

export async function shopifyFetch<T>({
  query,
  variables,
  fresh = false,
}: {
  query: string;
  variables?: Record<string, unknown>;
  /** Never cache: needed for mutations, or shoppers end up sharing one cart */
  fresh?: boolean;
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
    ...(fresh ? { cache: "no-store" as const } : { next: { revalidate: 60, tags: ["shopify"] } }),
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
    pageInfo?: {
      hasNextPage: boolean;
      endCursor: string | null;
    };
    edges: Array<{
      node: {
        id: string;
        handle: string;
        title: string;
        createdAt?: string;
        productType: string;
        category?: {
          id: string;
          name: string;
        } | null;
        tags?: string[];
        description: string;
        collections?: {
          edges: Array<{
            node: { handle: string; title: string };
          }>;
        };
        options?: Array<{
          name: string;
          optionValues?: Array<{
            name: string;
            swatch?: {
              color?: string | null;
              image?: { previewImage?: { url: string } | null } | null;
            } | null;
          }>;
        }>;
        images: { edges: Array<{ node: { url: string; altText?: string | null } }> };
        variants: {
          edges: Array<{
            node: {
              id: string;
              title: string;
              availableForSale: boolean;
              image?: { url: string } | null;
              selectedOptions?: Array<{ name: string; value: string }>;
              price: { amount: string; currencyCode: string };
            };
          }>;
        };
        stageBgHex?: { value: string } | null;
        accentBarHex?: { value: string } | null;
        watermarkLabel?: { value: string } | null;
        gsmSpec?: { value: string } | null;
        designGroup?: { value: string } | null;
        colorPattern?: {
          references?: {
            edges: Array<{
              node: {
                fields?: Array<{ key: string; value: string }>;
              };
            }>;
          } | null;
        } | null;
      };
    }>;
  };
}

const DEFAULT_PALETTE = [
  { stageBgHex: "#D8DCE2", stageGlowHex: "#EEF1F6", accentBarHex: "#141414" },
  { stageBgHex: "#E3DCD2", stageGlowHex: "#F5EFE6", accentBarHex: "#3A322C" },
  { stageBgHex: "#CFD4C9", stageGlowHex: "#E8EDE2", accentBarHex: "#2F3A32" },
];

const CATEGORY_PALETTES: Record<
  string,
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

/** Alt text that marks a photo as the on-model shot, in any upload position */
const MODEL_ALT_PATTERN = /\bmodel\b|\bon[- ]?body\b/i;

function splitShopifyImages(photos: Array<{ url: string; altText?: string | null }>): {
  images: string[];
  modelImage?: string;
  characterImages: string[];
} {
  const rawImages = photos.map((p) => p.url);
  const tagged = photos.find((p) => MODEL_ALT_PATTERN.test(p.altText ?? ""))?.url;
  return {
    images: rawImages.filter((url) => url !== tagged).slice(0, 4),
    // Without alt text: photos 1-4 are front, back and sleeves; the last one after them is the model
    modelImage: tagged ?? (rawImages.length > 4 ? rawImages[rawImages.length - 1] : undefined),
    // Pull up to the last 7 uploaded images so newly appended design shots drive the lookbook
    characterImages: rawImages.slice(-7),
  };
}

function pickDesignPalette(
  title: string,
  category: ProductCategory,
  idx: number,
  colorwayName = "",
  tags: string[] = []
): { stageBgHex: string; stageGlowHex: string; accentBarHex: string } {
  const lower = `${title} ${colorwayName} ${tags.join(" ")}`.toLowerCase();
  if (/\b(red|crimson|burgundy)\b/.test(lower)) {
    return { stageBgHex: "#421D21", stageGlowHex: "#6D2E35", accentBarHex: "#FAF9F6" };
  }
  if (/\b(black|obsidian|noir)\b/.test(lower)) {
    return { stageBgHex: "#202124", stageGlowHex: "#363940", accentBarHex: "#FAF9F6" };
  }
  if (/\b(wild|forest|green|moss)\b/.test(lower)) {
    return { stageBgHex: "#2B362E", stageGlowHex: "#445749", accentBarHex: "#FAF9F6" };
  }
  if (/\b(blue|navy|slate)\b/.test(lower)) {
    return { stageBgHex: "#222B36", stageGlowHex: "#374759", accentBarHex: "#FAF9F6" };
  }
  const pool = CATEGORY_PALETTES[category] ?? DEFAULT_PALETTE;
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
    pattern: /\b(shorts?(?![- ]?sleeve)|sweatshorts?|trunks?)\b/i,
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

function formatCategoryLabel(raw: string): string {
  return raw
    .trim()
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function normalizeCategory(
  shopifyCategory: string,
  productType: string,
  title = "",
  tags: string[] = []
): ProductCategory {
  const cleanedCategory = shopifyCategory.trim();
  if (cleanedCategory) {
    if (/^sweatshirts?$/i.test(cleanedCategory)) {
      return "Sweatshirts";
    }
    return matchCategoryText(cleanedCategory) || formatCategoryLabel(cleanedCategory);
  }
  const cleanedType = productType.trim();
  if (cleanedType) {
    return matchCategoryText(cleanedType) || formatCategoryLabel(cleanedType);
  }
  return (
    matchCategoryText(title) ||
    matchCategoryText(tags.join(" ")) ||
    "Other"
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
    const allEdges: ShopifyProductResponse["products"]["edges"] = [];
    let after: string | null = null;
    let hasNextPage = true;
    const maxPages = 10;

    for (let page = 0; page < maxPages && hasNextPage; page++) {
      const data: ShopifyProductResponse = await shopifyFetch<ShopifyProductResponse>({
        query: GET_DROP_01_PRODUCTS_QUERY,
        variables: { first: 50, after },
      });

      allEdges.push(...data.products.edges);
      hasNextPage = Boolean(data.products.pageInfo?.hasNextPage && data.products.pageInfo?.endCursor);
      after = data.products.pageInfo?.endCursor ?? null;
    }

    const rawMapped = allEdges.map(({ node }, idx) => {
      const category = normalizeCategory(
        node.category?.name || "",
        node.productType || "",
        node.title || "",
        node.tags || []
      );
      const collections: ProductCollection[] =
        node.collections?.edges.map((e) => ({
          handle: e.node.handle,
          title: e.node.title,
        })) ?? [];

      const tags = node.tags || [];
      const variants: ProductVariant[] = node.variants.edges.map(({ node: v }) => {
        const vColor = v.selectedOptions?.find(
          (o) => o.name.toLowerCase() === "color" || o.name.toLowerCase() === "colour"
        )?.value;
        return {
          id: v.id,
          size: extractVariantSize(v.title, v.selectedOptions),
          color: vColor,
          image: v.image?.url || undefined,
          availableForSale: v.availableForSale,
          price: Number(v.price.amount),
        };
      });

      const firstPrice = node.variants.edges[0]?.node.price;
      const colorOpt = node.variants.edges[0]?.node.selectedOptions?.find(
        (o) => o.name.toLowerCase() === "color" || o.name.toLowerCase() === "colour"
      );

      const colorPatternFields =
        node.colorPattern?.references?.edges?.[0]?.node?.fields ?? [];
      const categoryColorLabel = colorPatternFields
        .find((f) => f.key === "label")
        ?.value?.trim();
      const categoryColorHex = colorPatternFields
        .find((f) => f.key === "color")
        ?.value?.trim();

      const colorwayName = colorOpt?.value || categoryColorLabel || "Studio Edition";
      const palette = pickDesignPalette(node.title, category, idx, colorwayName, tags);
      const customStageBgHex = node.stageBgHex?.value?.trim();
      const stageBgHex = customStageBgHex || palette.stageBgHex;
      const stageGlowHex = customStageBgHex
        ? deriveStageGlowHex(customStageBgHex)
        : palette.stageGlowHex;
      const { images, characterImages, modelImage } = splitShopifyImages(
        node.images.edges.map((e) => e.node)
      );

      // Build internal colorOptions when a single Shopify product contains multiple Color variants
      const shopifyColorValues = node.options?.find(
        (o) => o.name.toLowerCase() === "color" || o.name.toLowerCase() === "colour"
      )?.optionValues;
      const distinctColors = Array.from(
        new Set(variants.map((v) => v.color).filter((c): c is string => Boolean(c)))
      );

      let colorOptions: ProductColorOption[] | undefined;
      if (distinctColors.length > 1) {
        colorOptions = distinctColors.map((cName, cIdx) => {
          const matchingVariants = variants.filter((v) => v.color === cName);
          const shopifySwatch = shopifyColorValues?.find(
            (ov) => ov.name.toLowerCase() === cName.toLowerCase()
          )?.swatch;
          const swatch = deriveColorSwatch(cName, cIdx, tags, shopifySwatch?.color);
          const cPalette = pickDesignPalette(node.title, category, cIdx, cName, tags);
          const primaryImg =
            matchingVariants.find((v) => v.image)?.image ||
            shopifySwatch?.image?.previewImage?.url ||
            images[0] ||
            "";
          const colorImages = Array.from(
            new Set([primaryImg, ...images].filter(Boolean))
          );

          return {
            name: cName,
            handle: node.handle,
            hex: swatch.hex,
            gradient: swatch.gradient,
            image: primaryImg,
            images: colorImages,
            modelImage,
            stageBgHex: customStageBgHex || cPalette.stageBgHex,
            stageGlowHex: customStageBgHex
              ? deriveStageGlowHex(customStageBgHex)
              : cPalette.stageGlowHex,
            accentBarHex: node.accentBarHex?.value || cPalette.accentBarHex,
            variants: matchingVariants,
          };
        });
      }

      const product: Product = {
        id: node.id,
        handle: node.handle,
        createdAt: node.createdAt,
        indexLabel: String(idx + 1).padStart(2, "0"),
        title: node.title,
        category,
        collections,
        watermarkLabel: node.watermarkLabel?.value || category,
        colorwayName,
        price: Number(firstPrice?.amount || 0),
        currency: firstPrice?.currencyCode || "INR",
        gsmSpec: node.gsmSpec?.value || "PRINT ON DEMAND",
        story: node.description,
        stageBgHex,
        stageGlowHex,
        accentBarHex: node.accentBarHex?.value || palette.accentBarHex,
        images,
        characterImages,
        modelImage,
        colorOptions,
        variants,
      };

      return {
        product,
        tags,
        designGroup: node.designGroup?.value?.trim() || undefined,
        categoryColorLabel: categoryColorLabel || undefined,
        categoryColorHex: categoryColorHex || undefined,
      };
    });

    const products = mergeColorGroupedProducts(rawMapped);
    return products.length > 0 ? products : DROP_01_PRODUCTS;
  } catch {
    // shortcut: falls back to mock catalog if Shopify fetch fails; remove fallback once live products are verified
    return DROP_01_PRODUCTS;
  }
}

const COLOR_WORD_SUFFIX_RE =
  /^(.*?)\s*[-–·|:]?\s*\b(black|blue|navy|red|maroon|crimson|green|olive|moss|forest|white|cream|alabaster|ivory|grey|gray|charcoal|beige|sand|brown|pink|purple|orange|yellow)\s+colou?r\s*$/i;
const COLOR_LABEL_SUFFIX_RE =
  /^(.*?)\s*[-–·|:]?\s*\bcolou?r\s+(\d+|[a-z]+)\s*$/i;

function toTitleCase(input: string): string {
  return input
    .trim()
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function formatSuffixColorLabel(rawVal: string): string {
  const trimmed = rawVal.trim();
  return /^\d+$/.test(trimmed) ? `Color ${trimmed}` : toTitleCase(trimmed);
}

function extractDesignGroup(
  title: string,
  tags: string[],
  designGroupMetafield?: string
): { groupKey: string; baseTitle: string; colorLabel: string | null } {
  const cleanTitle = title.trim();
  const stripped = cleanTitle
    .replace(/\s*[-–·|:]?\s*\bcolou?r\s+\d+\s*$/i, "")
    .replace(/\s*[-–·|:]?\s*\bcolou?r\s+[a-z]+\s*$/i, "")
    .trim();
  const suffixMatch =
    cleanTitle.match(COLOR_LABEL_SUFFIX_RE) ||
    cleanTitle.match(COLOR_WORD_SUFFIX_RE);
  const parsedColorLabel = suffixMatch ? formatSuffixColorLabel(suffixMatch[2]) : null;

  // 1. Explicit Shopify Product Metafield (custom.design_group)
  if (designGroupMetafield) {
    return {
      groupKey: `meta:${designGroupMetafield.toLowerCase()}`,
      baseTitle: toTitleCase(stripped || designGroupMetafield),
      colorLabel: parsedColorLabel,
    };
  }

  // 2. Explicit tag override (e.g. "group:nice" or "design:spider")
  for (const tag of tags) {
    const tagMatch = tag.trim().match(/^(?:group|design)\s*:\s*(.+)$/i);
    if (tagMatch) {
      return {
        groupKey: `tag:${tagMatch[1].trim().toLowerCase()}`,
        baseTitle: toTitleCase(stripped || tagMatch[1]),
        colorLabel: parsedColorLabel,
      };
    }
  }

  // 3. Pattern 1: "nice color 1", "spider design color blue"
  const labelMatch = cleanTitle.match(COLOR_LABEL_SUFFIX_RE);
  if (labelMatch && labelMatch[1].trim()) {
    const rawBase = labelMatch[1].trim();
    return {
      groupKey: rawBase.toLowerCase(),
      baseTitle: toTitleCase(rawBase),
      colorLabel: formatSuffixColorLabel(labelMatch[2]),
    };
  }

  // Pattern 2: "spider design black color"
  const wordMatch = cleanTitle.match(COLOR_WORD_SUFFIX_RE);
  if (wordMatch && wordMatch[1].trim()) {
    const rawBase = wordMatch[1].trim();
    return {
      groupKey: rawBase.toLowerCase(),
      baseTitle: toTitleCase(rawBase),
      colorLabel: toTitleCase(wordMatch[2].trim()),
    };
  }

  return {
    groupKey: cleanTitle.toLowerCase(),
    baseTitle: cleanTitle,
    colorLabel: null,
  };
}

function sortColorIndex(label: string): number {
  const num = label.match(/(\d+)/);
  return num ? parseInt(num[1], 10) : Number.MAX_SAFE_INTEGER;
}

function mergeColorGroupedProducts(
  entries: Array<{
    product: Product;
    tags: string[];
    designGroup?: string;
    categoryColorLabel?: string;
    categoryColorHex?: string;
  }>
): Product[] {
  const buckets = new Map<
    string,
    Array<{
      product: Product;
      tags: string[];
      designGroup?: string;
      categoryColorLabel?: string;
      categoryColorHex?: string;
      baseTitle: string;
      colorLabel: string | null;
    }>
  >();

  for (const entry of entries) {
    const info = extractDesignGroup(entry.product.title, entry.tags, entry.designGroup);
    const bucketKey = `${entry.product.category}::${info.groupKey}`;
    const list = buckets.get(bucketKey) ?? [];
    list.push({
      ...entry,
      baseTitle: info.baseTitle,
      colorLabel: info.colorLabel,
    });
    buckets.set(bucketKey, list);
  }

  const merged: Product[] = [];

  for (const group of buckets.values()) {
    // Products that already carry their own colour variants stay separate (never drop one)
    if (group.length === 1 || group.some((g) => g.product.colorOptions?.length)) {
      merged.push(...group.map((g) => g.product));
      continue;
    }

    // Sort numerically if labels are "Color 1", "Color 2", ...
    const sorted = [...group].sort((a, b) => {
      const na = sortColorIndex(a.colorLabel || a.product.title);
      const nb = sortColorIndex(b.colorLabel || b.product.title);
      if (na !== nb) return na - nb;
      return a.product.title.localeCompare(b.product.title);
    });

    const primary = sorted[0].product;
    const colorOptions: ProductColorOption[] = sorted.map((item, idx) => {
      const label =
        item.categoryColorLabel ||
        item.colorLabel ||
        (item.product.colorwayName !== "Studio Edition"
          ? item.product.colorwayName
          : `Edition ${idx + 1}`);
      const swatch = deriveColorSwatch(label, idx, item.tags, item.categoryColorHex);
      return {
        name: label,
        handle: item.product.handle,
        hex: swatch.hex,
        gradient: swatch.gradient,
        image: item.product.images[0] || "",
        images: item.product.images,
        modelImage: item.product.modelImage,
        stageBgHex: item.product.stageBgHex,
        stageGlowHex: item.product.stageGlowHex,
        accentBarHex: item.product.accentBarHex,
        variants: item.product.variants,
      };
    });

    // Any colour's model shot, or a newly added colour, should bring the design into the lookbook
    const withModel = primary.modelImage ? primary : sorted.find((s) => s.product.modelImage)?.product;

    merged.push({
      ...primary,
      modelImage: withModel?.modelImage,
      lookbookHandle: withModel?.handle,
      createdAt: sorted.map((s) => s.product.createdAt ?? "").sort().pop() || undefined,
      title: sorted[0].baseTitle,
      colorwayName: colorOptions[0].name,
      colorOptions,
    });
  }

  return merged.map((p, idx) => ({
    ...p,
    indexLabel: String(idx + 1).padStart(2, "0"),
  }));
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
    fresh: true,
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
  return products.find(
    (p) => p.handle === handle || p.colorOptions?.some((c) => c.handle === handle)
  );
}

export interface ShopPolicy {
  title: string;
  body: string;
  handle?: string;
  url?: string;
}

export interface ShopPolicies {
  shopName: string;
  privacyPolicy: ShopPolicy | null;
  termsOfService: ShopPolicy | null;
  refundPolicy: ShopPolicy | null;
  shippingPolicy: ShopPolicy | null;
}

interface ShopPoliciesResponse {
  shop: {
    name: string;
    privacyPolicy: ShopPolicy | null;
    termsOfService: ShopPolicy | null;
    refundPolicy: ShopPolicy | null;
    shippingPolicy: ShopPolicy | null;
  };
}

export async function getShopPolicies(): Promise<ShopPolicies> {
  if (!isShopifyConfigured()) {
    return {
      shopName: "Original Being",
      privacyPolicy: null,
      termsOfService: null,
      refundPolicy: null,
      shippingPolicy: null,
    };
  }

  try {
    const data = await shopifyFetch<ShopPoliciesResponse>({
      query: GET_SHOP_POLICIES_QUERY,
    });
    return {
      shopName: data.shop?.name || "Original Being",
      privacyPolicy: data.shop?.privacyPolicy ?? null,
      termsOfService: data.shop?.termsOfService ?? null,
      refundPolicy: data.shop?.refundPolicy ?? null,
      shippingPolicy: data.shop?.shippingPolicy ?? null,
    };
  } catch {
    return {
      shopName: "Original Being",
      privacyPolicy: null,
      termsOfService: null,
      refundPolicy: null,
      shippingPolicy: null,
    };
  }
}
