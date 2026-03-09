"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  shippingAddressSchema,
  ShippingAddressFormData,
} from "@/lib/validation";
import { ShippingAddress } from "@/types";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface ShippingFormProps {
  defaultValues?: ShippingAddress | null;
  onSubmit: (data: ShippingAddress) => void;
  onBack: () => void;
}

export function ShippingForm({
  defaultValues,
  onSubmit,
  onBack,
}: ShippingFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ShippingAddressFormData>({
    resolver: zodResolver(shippingAddressSchema),
    defaultValues: defaultValues || {
      fullName: "",
      email: "",
      phone: "",
      pinCode: "",
      city: "",
      state: "",
    },
  });

  const onFormSubmit = (data: ShippingAddressFormData) => {
    onSubmit(data);
  };

  return (
    <form
      onSubmit={handleSubmit(onFormSubmit)}
      noValidate
      className="space-y-5"
    >
      <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
        <h2 className="mb-5 text-base font-bold text-gray-900">
          Shipping Details
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Input
              label="Full Name"
              placeholder="Enter your full name"
              required
              error={errors.fullName?.message}
              {...register("fullName")}
            />
          </div>
          <Input
            label="Email"
            type="email"
            placeholder="you@example.com"
            required
            error={errors.email?.message}
            {...register("email")}
          />
          <Input
            label="Phone Number"
            type="tel"
            placeholder="10-digit phone number"
            required
            error={errors.phone?.message}
            {...register("phone")}
          />
          <Input
            label="PIN Code"
            placeholder="6-digit PIN code"
            required
            error={errors.pinCode?.message}
            {...register("pinCode")}
          />
          <Input
            label="City"
            placeholder="Enter your city"
            required
            error={errors.city?.message}
            {...register("city")}
          />
          <div className="sm:col-span-2">
            <Input
              label="State"
              placeholder="Enter your state"
              required
              error={errors.state?.message}
              {...register("state")}
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
        <Button
          type="button"
          variant="secondary"
          onClick={onBack}
        >
          ← Back to Cart
        </Button>
        <Button type="submit" loading={isSubmitting}>
          Continue to Payment →
        </Button>
      </div>
    </form>
  );
}
