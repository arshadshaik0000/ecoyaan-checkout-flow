import { NextResponse } from "next/server";
import { fetchCart } from "@/lib/api";

export async function GET() {
  try {
    const cart = await fetchCart();
    return NextResponse.json(cart);
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch cart data" },
      { status: 500 }
    );
  }
}
