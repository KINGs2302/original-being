export type ProductCategory = string;

export interface ProductCollection {
  handle: string;
  title: string;
}

export interface ProductVariant {
  id: string;
  size: string;
  color?: string;
  image?: string;
  availableForSale: boolean;
  price: number;
}

export interface ProductColorOption {
  name: string;
  handle: string;
  hex: string;
  gradient: string;
  image: string;
  images: string[];
  stageBgHex: string;
  stageGlowHex?: string;
  accentBarHex: string;
  variants: ProductVariant[];
}

export interface Product {
  id: string;
  handle: string;
  indexLabel: string;
  title: string;
  category: ProductCategory;
  collections?: ProductCollection[];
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
  colorOptions?: ProductColorOption[];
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
