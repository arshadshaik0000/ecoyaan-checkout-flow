import { z } from "zod";

export const shippingAddressSchema = z.object({
  fullName: z
    .string()
    .min(1, "Full name is required")
    .max(100, "Full name must be 100 characters or less"),
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  phone: z
    .string()
    .min(1, "Phone number is required")
    .regex(/^\d{10}$/, "Phone number must be exactly 10 digits"),
  pinCode: z
    .string()
    .min(1, "PIN code is required")
    .regex(/^\d{6}$/, "PIN code must be exactly 6 digits"),
  city: z
    .string()
    .min(1, "City is required")
    .max(50, "City must be 50 characters or less"),
  state: z
    .string()
    .min(1, "State is required")
    .max(50, "State must be 50 characters or less"),
});

export type ShippingAddressFormData = z.infer<typeof shippingAddressSchema>;
