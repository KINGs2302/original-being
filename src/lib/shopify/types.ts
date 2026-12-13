export type ProductCategory = "T-Shirts" | "Hoodies" | "Jackets" | "Shorts";

export interface ProductVariant {
  id: string;
  size: string;
  availableForSale: boolean;
  price: number;
}

export interface Product {
  id: string;
  handle: string;
  indexLabel: string;
  title: string;
  category: ProductCategory;
  watermarkLabel: string;
  colorwayName: string;
  price: number;
  currency: string;
  gsmSpec: string;
  story: string;
  stageBgHex: string;
  stageGlowHex?: string;
  accentBarHex: string;
  images: string[];
  characterImages?: string[];
  variants: ProductVariant[];
}

export interface CartItem {
  variantId: string;
  productId: string;
  handle: string;
  title: string;
  colorwayName: string;
  size: string;
  price: number;
  currency: string;
  image: string;
  quantity: number;
}
