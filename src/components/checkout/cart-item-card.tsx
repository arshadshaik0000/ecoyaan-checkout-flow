import Image from "next/image";
import { CartItem } from "@/types";
import { formatCurrency } from "@/lib/format";

interface CartItemCardProps {
  item: CartItem;
}

export function CartItemCard({ item }: CartItemCardProps) {
  const lineTotal = item.product_price * item.quantity;

  return (
    <div className="flex gap-4 rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-gray-50">
        <Image
          src={item.image}
          alt={item.product_name}
          fill
          className="object-cover"
          sizes="80px"
        />
      </div>
      <div className="flex flex-1 flex-col justify-between min-w-0">
        <h3 className="text-sm font-semibold text-gray-900 leading-snug">
          {item.product_name}
        </h3>
        <div className="flex items-end justify-between gap-2 mt-1">
          <p className="text-xs text-gray-500">
            {formatCurrency(item.product_price)} × {item.quantity}
          </p>
          <p className="text-sm font-bold text-gray-900 whitespace-nowrap">
            {formatCurrency(lineTotal)}
          </p>
        </div>
      </div>
    </div>
  );
}
