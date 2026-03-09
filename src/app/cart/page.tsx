import { fetchCart } from "@/lib/api";
import { CartClient } from "./cart-client";

export default async function CartPage() {
  const cart = await fetchCart();
  return <CartClient cart={cart} />;
}
