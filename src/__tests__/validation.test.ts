import { shippingAddressSchema } from "@/lib/validation";

const validData = {
  fullName: "Priya Sharma",
  email: "priya@example.com",
  phone: "9876543210",
  pinCode: "560001",
  city: "Bengaluru",
  state: "Karnataka",
};

describe("shippingAddressSchema", () => {
  it("passes for valid data", () => {
    const result = shippingAddressSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it("fails when fullName is empty", () => {
    const result = shippingAddressSchema.safeParse({
      ...validData,
      fullName: "",
    });
    expect(result.success).toBe(false);
  });

  it("fails for invalid email", () => {
    const result = shippingAddressSchema.safeParse({
      ...validData,
      email: "not-an-email",
    });
    expect(result.success).toBe(false);
  });

  it("fails for phone number with fewer than 10 digits", () => {
    const result = shippingAddressSchema.safeParse({
      ...validData,
      phone: "12345",
    });
    expect(result.success).toBe(false);
  });

  it("fails for phone number with letters", () => {
    const result = shippingAddressSchema.safeParse({
      ...validData,
      phone: "98765abcde",
    });
    expect(result.success).toBe(false);
  });

  it("fails for PIN code that is not 6 digits", () => {
    const result = shippingAddressSchema.safeParse({
      ...validData,
      pinCode: "1234",
    });
    expect(result.success).toBe(false);
  });

  it("fails for PIN code with letters", () => {
    const result = shippingAddressSchema.safeParse({
      ...validData,
      pinCode: "56000A",
    });
    expect(result.success).toBe(false);
  });

  it("fails when required fields are missing", () => {
    const result = shippingAddressSchema.safeParse({});
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues.length).toBeGreaterThanOrEqual(6);
    }
  });
});
