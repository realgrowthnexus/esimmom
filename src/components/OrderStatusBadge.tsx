import type { OrderStatus } from "@/lib/db/types";

const MAP: Record<OrderStatus, [string, string]> = {
  pending_payment: ["Awaiting payment", "bg-amber-50 text-amber-800"],
  paid: ["Preparing eSIM", "bg-plum-50 text-plum-700"],
  fulfilled: ["Ready", "bg-mint-50 text-mint-700"],
  fulfilment_failed: ["Needs attention", "bg-red-50 text-red-800"],
  cancelled: ["Cancelled", "bg-gray-100 text-gray-700"],
};

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  const [label, cls] = MAP[status];
  return <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${cls}`}>{label}</span>;
}
