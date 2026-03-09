import { Cart } from "@/types";
import { computeSubtotal, computeGrandTotal } from "@/lib/pricing";
import { formatCurrency } from "@/lib/format";

interface OrderSummaryProps {
  cart: Cart;
  compact?: boolean;
}

export function OrderSummary({ cart, compact = false }: OrderSummaryProps) {
  const subtotal = computeSubtotal(cart.cartItems);
  const grandTotal = computeGrandTotal(
    subtotal,
    cart.shipping_fee,
    cart.discount_applied
  );

  return (
    <div
      className={`rounded-xl border border-gray-100 bg-white shadow-sm ${
        compact ? "p-4" : "p-5"
      }`}
    >
      {!compact && (
        <h2 className="mb-4 text-base font-bold text-gray-900">
          Order Summary
        </h2>
      )}
      <div className="space-y-2.5">
        <div className="flex justify-between text-sm text-gray-600">
          <span>Subtotal ({cart.cartItems.length} items)</span>
          <span>{formatCurrency(subtotal)}</span>
        </div>
        <div className="flex justify-between text-sm text-gray-600">
          <span>Shipping</span>
          <span>
            {cart.shipping_fee === 0 ? (
              <span className="text-emerald-600 font-medium">Free</span>
            ) : (
              formatCurrency(cart.shipping_fee)
            )}
          </span>
        </div>
        {cart.discount_applied > 0 && (
          <div className="flex justify-between text-sm text-emerald-600">
            <span>Discount</span>
            <span>−{formatCurrency(cart.discount_applied)}</span>
          </div>
        )}
        <div className="border-t border-gray-100 pt-2.5">
          <div className="flex justify-between text-base font-bold text-gray-900">
            <span>Total</span>
            <span>{formatCurrency(grandTotal)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
