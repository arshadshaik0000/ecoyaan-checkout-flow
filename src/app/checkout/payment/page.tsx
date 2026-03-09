"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useCheckoutStore } from "@/store/checkout-store";
import { OrderSummary } from "@/components/checkout/order-summary";
import { AddressSummary } from "@/components/checkout/address-summary";
import { CheckoutProgress } from "@/components/checkout/checkout-progress";
import { Button } from "@/components/ui/button";

export default function PaymentPage() {
  const router = useRouter();
  const cart = useCheckoutStore((s) => s.cart);
  const shippingAddress = useCheckoutStore((s) => s.shippingAddress);
  const completePayment = useCheckoutStore((s) => s.completePayment);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (!cart) {
      router.replace("/cart");
      return;
    }
    if (!shippingAddress) {
      router.replace("/checkout/address");
    }
  }, [cart, shippingAddress, router]);

  if (!cart || !shippingAddress) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-emerald-200 border-t-emerald-600" />
      </div>
    );
  }

  const handlePay = async () => {
    setIsProcessing(true);
    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 1500));
    completePayment();
    router.push("/checkout/success");
  };

  return (
    <>
      <CheckoutProgress currentStep="payment" />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3 space-y-4">
          <AddressSummary address={shippingAddress} />
          <Button
            variant="ghost"
            className="text-sm"
            onClick={() => router.push("/checkout/address")}
          >
            ← Edit Address
          </Button>
        </div>

        <div className="lg:col-span-2">
          <div className="lg:sticky lg:top-20 space-y-4">
            <OrderSummary cart={cart} />
            <Button
              className="w-full"
              loading={isProcessing}
              onClick={handlePay}
            >
              {isProcessing ? "Processing…" : "Pay Securely 🔒"}
            </Button>
            <p className="text-center text-xs text-gray-400">
              This is a simulated payment. No real charges will be made.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
