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
  modelImage?: string;
  stageBgHex: string;
  stageGlowHex?: string;
  accentBarHex: string;
  variants: ProductVariant[];
}

export interface Product {
  id: string;
  handle: string;
  createdAt?: string;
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
  /** On-model shot: the photo whose alt text says "model", else the last one after the four angles */
  modelImage?: string;
  /** Colour the model shot belongs to, when it is not the main one */
  lookbookHandle?: string;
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
