import { ShippingAddress } from "@/types";

interface AddressSummaryProps {
  address: ShippingAddress;
}

export function AddressSummary({ address }: AddressSummaryProps) {
  return (
    <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
      <h2 className="mb-3 text-base font-bold text-gray-900">
        Shipping Address
      </h2>
      <div className="space-y-1 text-sm text-gray-600">
        <p className="font-medium text-gray-900">{address.fullName}</p>
        <p>{address.email}</p>
        <p>{address.phone}</p>
        <p>
          {address.city}, {address.state} — {address.pinCode}
        </p>
      </div>
    </div>
  );
}
