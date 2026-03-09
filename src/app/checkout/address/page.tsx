"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCheckoutStore } from "@/store/checkout-store";
import { ShippingForm } from "@/components/checkout/shipping-form";
import { OrderSummary } from "@/components/checkout/order-summary";
import { CheckoutProgress } from "@/components/checkout/checkout-progress";
import { ShippingAddress } from "@/types";

export default function AddressPage() {
  const router = useRouter();
  const cart = useCheckoutStore((s) => s.cart);
  const shippingAddress = useCheckoutStore((s) => s.shippingAddress);
  const setShippingAddress = useCheckoutStore((s) => s.setShippingAddress);

  useEffect(() => {
    if (!cart) {
      router.replace("/cart");
    }
  }, [cart, router]);

  if (!cart) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-emerald-200 border-t-emerald-600" />
      </div>
    );
  }

  const handleSubmit = (data: ShippingAddress) => {
    setShippingAddress(data);
    router.push("/checkout/payment");
  };

  const handleBack = () => {
    router.push("/cart");
  };

  return (
    <>
      <CheckoutProgress currentStep="address" />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <ShippingForm
            defaultValues={shippingAddress}
            onSubmit={handleSubmit}
            onBack={handleBack}
          />
        </div>
        <div className="lg:col-span-2">
          <div className="lg:sticky lg:top-20">
            <OrderSummary cart={cart} />
          </div>
        </div>
      </div>
    </>
  );
}
