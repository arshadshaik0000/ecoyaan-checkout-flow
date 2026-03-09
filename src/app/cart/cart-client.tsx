"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Cart } from "@/types";
import { useCheckoutStore } from "@/store/checkout-store";
import { CartItemCard } from "@/components/checkout/cart-item-card";
import { OrderSummary } from "@/components/checkout/order-summary";
import { CheckoutProgress } from "@/components/checkout/checkout-progress";
import { Button } from "@/components/ui/button";

interface CartClientProps {
  cart: Cart;
}

export function CartClient({ cart }: CartClientProps) {
  const router = useRouter();
  const setCart = useCheckoutStore((s) => s.setCart);

  useEffect(() => {
    setCart(cart);
  }, [cart, setCart]);

  const handleProceed = () => {
    router.push("/checkout/address");
  };

  if (cart.cartItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <svg
          className="mb-4 h-16 w-16 text-gray-300"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z"
          />
        </svg>
        <h2 className="text-lg font-semibold text-gray-900">
          Your cart is empty
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Browse our eco-friendly products and add items to your cart.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <CheckoutProgress currentStep="cart" />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3 space-y-3">
          <h1 className="text-lg font-bold text-gray-900">
            Your Cart ({cart.cartItems.length} items)
          </h1>
          {cart.cartItems.map((item) => (
            <CartItemCard key={item.product_id} item={item} />
          ))}
        </div>

        <div className="lg:col-span-2">
          <div className="lg:sticky lg:top-20 space-y-4">
            <OrderSummary cart={cart} />
            <Button className="w-full" onClick={handleProceed}>
              Proceed to Checkout →
            </Button>
            <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
              <svg
                className="h-3.5 w-3.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
              Safe & secure checkout
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
