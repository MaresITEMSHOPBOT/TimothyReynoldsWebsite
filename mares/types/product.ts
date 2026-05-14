export type ProductCategory = "mikiny" | "tricka" | "nasivky";
export type MotifSlug = "slepa-socha" | "oci-zeny" | "srdce";
export type ProductSize = "XS" | "S" | "M" | "L" | "XL";
export type ProductBadge = "Drop 01" | "Limitovaná edice" | "Nízká zásoba" | "Restock" | "Novinka";

export type ProductSide = {
  name: string;
  description?: string;
};

export type ProductImage = {
  src: string;
  alt: string;
};

export type ProductReview = {
  id: string;
  author: string;
  rating: 1 | 2 | 3 | 4 | 5;
  date: string;
  body: string;
  verified?: boolean;
};

export type Product = {
  slug: string;
  name: string;
  category: ProductCategory;
  categoryLabel: string;
  motif?: MotifSlug;
  price: number;
  compareAtPrice?: number;
  sides?: ProductSide[];
  sizes: ProductSize[];
  description: string;
  shortDescription: string;
  materials: string[];
  gsm?: number;
  madeIn: string;
  leadTime: string;
  images: ProductImage[];
  inStock: boolean;
  stockLevel?: "high" | "medium" | "low";
  limited?: number;
  badges?: ProductBadge[];
  related?: string[];
  reviews?: ProductReview[];
  care?: string[];
  sustainability?: string[];
};
