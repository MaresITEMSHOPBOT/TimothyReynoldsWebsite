import type { CartItem } from "./cart";

export type ShippingMethod = "packeta" | "courier" | "store-pickup";
export type PaymentMethod = "card" | "apple-pay" | "google-pay" | "bank-transfer";

export type Address = {
  firstName: string;
  lastName: string;
  street: string;
  city: string;
  zip: string;
  country: string;
  company?: string;
};

export type Order = {
  id: string;
  number: string;
  createdAt: string;
  status: "pending" | "paid" | "fulfilled" | "shipped" | "delivered" | "cancelled";
  items: CartItem[];
  email: string;
  phone: string;
  shipping: {
    method: ShippingMethod;
    address?: Address;
    pickupPointId?: string;
    cost: number;
  };
  payment: {
    method: PaymentMethod;
    status: "pending" | "paid" | "failed" | "refunded";
  };
  totals: {
    subtotal: number;
    shipping: number;
    tax: number;
    discount: number;
    total: number;
  };
};
