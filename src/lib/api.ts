import { Cart } from "@/types";
import { mockCartData } from "./mock-data";

/**
 * Simulates a backend API call with network latency.
 * In production, this would be a real database or service call.
 */
export async function fetchCart(): Promise<Cart> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return mockCartData;
}
