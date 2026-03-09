import { CartItem } from "@/types";

export function computeSubtotal(items: CartItem[]): number {
  return items.reduce(
    (sum, item) => sum + item.product_price * item.quantity,
    0
  );
}

export function computeGrandTotal(
  subtotal: number,
  shippingFee: number,
  discount: number
): number {
  return subtotal + shippingFee - discount;
}
