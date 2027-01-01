import { CreditCard, MapPin, UserRound } from "lucide-react";
import { OrderStatusTag } from "@/components/ui/status-tags";
import { PAYMENT_METHOD_LABELS } from "@/lib/constants";
import { formatNumber, formatToman } from "@/lib/utils";
import type { Order } from "@/types";

/**
 * Presentational order breakdown. No hooks, no "use client": it renders inside the
 * client Drawer and inside the server-rendered /dashboard/orders/[id] page alike.
 */
export function OrderSummary({ order }: { order: Order }) {
  const subtotal = order.items.reduce((s, it) => s + it.quantity * it.unitPrice, 0);
  return (
    <div className="space-y-6">
      <dl className="grid gap-3 rounded-[var(--radius-well)] border border-slate-200 p-4 text-sm dark:border-slate-800">
        <div className="flex items-center justify-between gap-3">
          <dt className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
            <UserRound className="size-4" aria-hidden /> مشتری
          </dt>
          <dd className="font-bold">{order.customerName}</dd>
        </div>
        <div className="flex items-center justify-between gap-3">
          <dt className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
            <MapPin className="size-4" aria-hidden /> شهر
          </dt>
          <dd className="font-medium">{order.city}</dd>
        </div>
        <div className="flex items-center justify-between gap-3">
          <dt className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
            <CreditCard className="size-4" aria-hidden /> پرداخت
          </dt>
          <dd className="font-medium">{PAYMENT_METHOD_LABELS[order.paymentMethod]}</dd>
        </div>
        <div className="flex items-center justify-between gap-3">
          <dt className="text-slate-500 dark:text-slate-400">وضعیت</dt>
          <dd>
            <OrderStatusTag status={order.status} />
          </dd>
        </div>
      </dl>

      <section aria-labelledby={`items-${order.id}`}>
        <h3 id={`items-${order.id}`} className="mb-2 text-sm font-bold">
          اقلام سفارش
        </h3>
        <ul className="divide-y divide-slate-200 rounded-[var(--radius-well)] border border-slate-200 dark:divide-slate-800 dark:border-slate-800">
          {order.items.map((it) => (
            <li key={it.productId} className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
              <div className="min-w-0">
                <p className="truncate font-medium">{it.name}</p>
                <p className="tabular text-xs text-slate-500 dark:text-slate-400">
                  {formatNumber(it.quantity)} عدد، هر عدد {formatToman(it.unitPrice)}
                </p>
              </div>
              <p className="tabular shrink-0 font-bold">{formatToman(it.quantity * it.unitPrice)}</p>
            </li>
          ))}
        </ul>
        <dl className="tabular mt-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-slate-500 dark:text-slate-400">جمع اقلام</dt>
            <dd>{formatToman(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-slate-500 dark:text-slate-400">هزینه ارسال</dt>
            <dd>{order.shippingCost === 0 ? "رایگان" : formatToman(order.shippingCost)}</dd>
          </div>
          <div className="flex justify-between border-t border-dashed border-slate-300 pt-3 text-base dark:border-slate-700">
            <dt className="font-bold">مبلغ نهایی</dt>
            <dd className="font-extrabold text-brand-700 dark:text-saffron-400">{formatToman(order.total)}</dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
