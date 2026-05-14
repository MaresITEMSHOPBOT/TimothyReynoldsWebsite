import type { ProductSize } from "./product";

export type CartItem = {
  id: string;
  productSlug: string;
  name: string;
  category: string;
  price: number;
  side?: string;
  size: ProductSize;
  quantity: number;
  image: string;
};

export type CartTotals = {
  subtotal: number;
  shippingCzk: number;
  taxCzk: number;
  total: number;
  freeShippingRemaining: number;
  freeShippingPct: number;
};

export type PromoCode = {
  code: string;
  type: "percent" | "fixed" | "shipping";
  value: number;
  description: string;
};
