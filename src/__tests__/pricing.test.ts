import { computeSubtotal, computeGrandTotal } from "@/lib/pricing";
import { CartItem } from "@/types";

describe("computeSubtotal", () => {
  it("calculates correctly for the mock cart items", () => {
    const items: CartItem[] = [
      {
        product_id: 101,
        product_name: "Bamboo Toothbrush (Pack of 4)",
        product_price: 299,
        quantity: 2,
        image: "",
      },
      {
        product_id: 102,
        product_name: "Reusable Cotton Produce Bags",
        product_price: 450,
        quantity: 1,
        image: "",
      },
    ];
    expect(computeSubtotal(items)).toBe(1048);
  });

  it("returns 0 for an empty cart", () => {
    expect(computeSubtotal([])).toBe(0);
  });

  it("handles a single item correctly", () => {
    const items: CartItem[] = [
      {
        product_id: 1,
        product_name: "Test",
        product_price: 500,
        quantity: 3,
        image: "",
      },
    ];
    expect(computeSubtotal(items)).toBe(1500);
  });
});

describe("computeGrandTotal", () => {
  it("calculates correctly for mock cart values", () => {
    expect(computeGrandTotal(1048, 50, 0)).toBe(1098);
  });

  it("applies discount correctly", () => {
    expect(computeGrandTotal(1048, 50, 100)).toBe(998);
  });

  it("handles free shipping", () => {
    expect(computeGrandTotal(1048, 0, 0)).toBe(1048);
  });
});
