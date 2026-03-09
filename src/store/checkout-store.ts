"use client";

import { create } from "zustand";
import { Cart, ShippingAddress, CheckoutStep } from "@/types";

interface CheckoutState {
  cart: Cart | null;
  shippingAddress: ShippingAddress | null;
  checkoutStep: CheckoutStep;
  setCart: (cart: Cart) => void;
  setShippingAddress: (address: ShippingAddress) => void;
  completePayment: () => void;
  resetCheckout: () => void;
}

export const useCheckoutStore = create<CheckoutState>((set) => ({
  cart: null,
  shippingAddress: null,
  checkoutStep: "cart",

  setCart: (cart) => set({ cart }),

  setShippingAddress: (address) =>
    set({ shippingAddress: address, checkoutStep: "payment" }),

  completePayment: () => set({ checkoutStep: "success" }),

  resetCheckout: () =>
    set({ shippingAddress: null, checkoutStep: "cart" }),
}));
