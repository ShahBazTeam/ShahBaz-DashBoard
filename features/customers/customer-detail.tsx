"use client";

import { Skeleton } from "antd";
import { CalendarDays, Mail, MapPin, Phone, ShoppingBag, UserRound } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { EmptyState } from "@/components/ui/empty-state";
import { OrderStatusTag, TierTag } from "@/components/ui/status-tags";
import { useGetCustomerQuery } from "@/lib/store/api";
import { formatDate, formatNumber, formatToman, toPersianDigits } from "@/lib/utils";

/** Loads GET /api/customers/:id (profile + recent orders) for the selected customer. */
export function CustomerDetail({ customerId }: { customerId: string | null }) {
  const { data, isFetching } = useGetCustomerQuery(customerId ?? "", { skip: !customerId });

  if (!customerId) {
    return <EmptyState icon={UserRound} title="مشتری‌ای انتخاب نشده" description="یک ردیف از جدول را انتخاب کنید تا جزئیاتش اینجا بیاید." />;
  }
  if (!data || (isFetching && data.customer.id !== customerId)) {
    return <Skeleton active avatar paragraph={{ rows: 6 }} />;
  }

  const { customer, recentOrders } = data;
  const avg = customer.ordersCount ? customer.totalSpent / customer.ordersCount : 0;
  const rows = [
    { icon: Mail, label: "ایمیل", value: <span dir="ltr">{customer.email}</span> },
    { icon: Phone, label: "موبایل", value: <span dir="ltr">{toPersianDigits(customer.phone.replace(/(\d{4})(\d{3})(\d{4})/, "$1 $2 $3"))}</span> },
    { icon: MapPin, label: "شهر", value: customer.city },
    { icon: CalendarDays, label: "عضویت", value: formatDate(customer.joinedAt) },
    { icon: ShoppingBag, label: "تعداد سفارش", value: `${formatNumber(customer.ordersCount)} سفارش` },
  ];

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <Avatar name={customer.name} className="size-14 text-base" />
        <div>
          <p className="text-base font-bold">{customer.name}</p>
          <div className="mt-1">
            <TierTag tier={customer.tier} />
          </div>
        </div>
      </div>

      <dl className="grid grid-cols-2 divide-x divide-x-reverse divide-slate-200 rounded-[var(--radius-well)] border border-slate-200 dark:divide-slate-800 dark:border-slate-800">
        <div className="p-3">
          <dt className="text-xs text-slate-500 dark:text-slate-400">مجموع خرید</dt>
          <dd className="tabular mt-1 text-sm font-extrabold">{formatToman(customer.totalSpent)}</dd>
        </div>
        <div className="p-3">
          <dt className="text-xs text-slate-500 dark:text-slate-400">میانگین هر سفارش</dt>
          <dd className="tabular mt-1 text-sm font-extrabold">{formatToman(avg)}</dd>
        </div>
      </dl>

      <dl className="space-y-2.5 text-sm">
        {rows.map(({ icon: Icon, label, value }) => (
          <div key={label} className="flex items-center justify-between gap-3">
            <dt className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
              <Icon className="size-4" aria-hidden />
              {label}
            </dt>
            <dd className="truncate font-medium">{value}</dd>
          </div>
        ))}
      </dl>

      <section aria-labelledby="customer-orders">
        <h3 id="customer-orders" className="mb-2 text-sm font-bold">
          سفارش‌های ۳۰ روز اخیر
        </h3>
        {recentOrders.length === 0 ? (
          <p className="rounded-[var(--radius-well)] bg-slate-50 p-3 text-sm text-slate-500 dark:bg-slate-800/50 dark:text-slate-400">در ۳۰ روز گذشته سفارشی ثبت نکرده است.</p>
        ) : (
          <ul className="divide-y divide-slate-200 rounded-[var(--radius-well)] border border-slate-200 dark:divide-slate-800 dark:border-slate-800">
            {recentOrders.map((o) => (
              <li key={o.id} className="flex items-center justify-between gap-2 px-3 py-2.5 text-sm">
                <div>
                  <p className="tabular text-xs text-slate-500" dir="ltr">
                    {o.id}
                  </p>
                  <p className="tabular font-bold">{formatToman(o.total)}</p>
                </div>
                <OrderStatusTag status={o.status} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
