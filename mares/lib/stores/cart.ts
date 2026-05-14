"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

import type { CartItem, CartTotals, PromoCode } from "@/types/cart";
import type { ProductSize } from "@/types/product";
import { BRAND } from "@/lib/constants/brand";

const CZK_TAX_RATE = 0.21;

const PROMO_CODES: Record<string, PromoCode> = {
  WELCOME10: { code: "WELCOME10", type: "percent", value: 10, description: "10 % na první nákup" },
  OPENYOUREYES: {
    code: "OPENYOUREYES",
    type: "shipping",
    value: 0,
    description: "Doprava zdarma",
  },
  TREE: { code: "TREE", type: "fixed", value: 200, description: "Sleva 200 Kč" },
};

type CartState = {
  items: CartItem[];
  isOpen: boolean;
  promo?: PromoCode;
  hasHydrated: boolean;
  setHasHydrated: (value: boolean) => void;
  open: () => void;
  close: () => void;
  toggle: () => void;
  add: (input: Omit<CartItem, "id" | "quantity"> & { quantity?: number }) => void;
  remove: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clear: () => void;
  applyPromo: (code: string) => boolean;
  clearPromo: () => void;
};

function lineId(productSlug: string, size: ProductSize, side?: string) {
  return `${productSlug}__${size}__${side ?? "default"}`;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      hasHydrated: false,
      setHasHydrated: (value) => set({ hasHydrated: value }),
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      toggle: () => set((s) => ({ isOpen: !s.isOpen })),
      add: ({ quantity = 1, ...rest }) => {
        const id = lineId(rest.productSlug, rest.size, rest.side);
        const existing = get().items.find((it) => it.id === id);
        if (existing) {
          set({
            items: get().items.map((it) =>
              it.id === id ? { ...it, quantity: it.quantity + quantity } : it,
            ),
          });
        } else {
          set({
            items: [...get().items, { id, quantity, ...rest }],
          });
        }
      },
      remove: (id) =>
        set({ items: get().items.filter((it) => it.id !== id) }),
      updateQuantity: (id, quantity) =>
        set({
          items:
            quantity <= 0
              ? get().items.filter((it) => it.id !== id)
              : get().items.map((it) => (it.id === id ? { ...it, quantity } : it)),
        }),
      clear: () => set({ items: [], promo: undefined }),
      applyPromo: (code) => {
        const promo = PROMO_CODES[code.toUpperCase()];
        if (!promo) return false;
        set({ promo });
        return true;
      },
      clearPromo: () => set({ promo: undefined }),
    }),
    {
      name: "mares-cart",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items, promo: state.promo }),
      onRehydrateStorage: () => (state) => state?.setHasHydrated(true),
    },
  ),
);

export function selectItemCount(state: CartState) {
  return state.items.reduce((sum, it) => sum + it.quantity, 0);
}

export function selectTotals(state: CartState): CartTotals {
  const subtotal = state.items.reduce((sum, it) => sum + it.price * it.quantity, 0);
  const freeShippingRemaining = Math.max(0, BRAND.freeShippingThresholdCzk - subtotal);
  const freeShippingPct = Math.min(
    100,
    Math.round((subtotal / BRAND.freeShippingThresholdCzk) * 100),
  );

  let discount = 0;
  let baseShipping = subtotal === 0 || subtotal >= BRAND.freeShippingThresholdCzk ? 0 : 99;
  if (state.promo) {
    if (state.promo.type === "percent") {
      discount = Math.round(subtotal * (state.promo.value / 100));
    } else if (state.promo.type === "fixed") {
      discount = Math.min(subtotal, state.promo.value);
    } else if (state.promo.type === "shipping") {
      baseShipping = 0;
    }
  }

  const taxableBase = Math.max(0, subtotal - discount);
  const taxCzk = Math.round((taxableBase * CZK_TAX_RATE) / (1 + CZK_TAX_RATE));
  const total = taxableBase + baseShipping;

  return {
    subtotal,
    shippingCzk: baseShipping,
    taxCzk,
    total,
    freeShippingRemaining,
    freeShippingPct,
  };
}
