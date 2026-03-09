"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCheckoutStore } from "@/store/checkout-store";
import { OrderSummary } from "@/components/checkout/order-summary";
import { CheckoutProgress } from "@/components/checkout/checkout-progress";
import { Button } from "@/components/ui/button";

export default function SuccessPage() {
  const router = useRouter();
  const cart = useCheckoutStore((s) => s.cart);
  const checkoutStep = useCheckoutStore((s) => s.checkoutStep);
  const resetCheckout = useCheckoutStore((s) => s.resetCheckout);

  useEffect(() => {
    if (checkoutStep !== "success" || !cart) {
      router.replace("/cart");
    }
  }, [checkoutStep, cart, router]);

  if (checkoutStep !== "success" || !cart) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-emerald-200 border-t-emerald-600" />
      </div>
    );
  }

  const handleBackToCart = () => {
    resetCheckout();
    router.push("/cart");
  };

  return (
    <>
      <CheckoutProgress currentStep="success" />
      <div className="flex flex-col items-center py-8">
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100">
          <svg
            className="h-10 w-10 text-emerald-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        <h1 className="mb-2 text-2xl font-bold text-gray-900">
          Order Successful!
        </h1>
        <p className="mb-8 max-w-md text-center text-sm text-gray-500">
          Thank you for choosing sustainable products. Your order has been placed
          and you&apos;ll receive a confirmation email shortly.
        </p>

        <div className="w-full max-w-sm space-y-4">
          <OrderSummary cart={cart} compact />
          <Button className="w-full" onClick={handleBackToCart}>
            ← Back to Cart
          </Button>
        </div>
      </div>
    </>
  );
}
