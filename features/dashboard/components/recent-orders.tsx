"use client";

import { Skeleton, Table, type TableProps } from "antd";
import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";
import { Panel, PanelHeader } from "@/components/ui/panel";
import { OrderStatusTag } from "@/components/ui/status-tags";
import { formatDateTime, formatToman } from "@/lib/utils";
import type { Order, OrderStatus } from "@/types";

const columns: TableProps<Order>["columns"] = [
  {
    key: "id",
    title: "شماره",
    dataIndex: "id",
    render: (id: string) => (
      <Link href={`/dashboard/orders/${id}`} dir="ltr" className="focus-ring tabular rounded text-meta text-brand-700 hover:underline dark:text-brand-200">
        {id}
      </Link>
    ),
  },
  {
    key: "customer",
    title: "مشتری",
    render: (_: unknown, o) => (
      <div className="flex items-center gap-2.5">
        <Avatar name={o.customerName} className="size-8" />
        <div className="leading-6">
          <p className="font-semibold">{o.customerName}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">{o.city}</p>
        </div>
      </div>
    ),
  },
  { key: "date", title: "زمان", dataIndex: "date", responsive: ["md"], render: (d: string) => <span className="tabular text-slate-600 dark:text-slate-300">{formatDateTime(d)}</span> },
  { key: "total", title: "مبلغ", dataIndex: "total", render: (t: number) => <span className="tabular font-bold">{formatToman(t)}</span> },
  { key: "status", title: "وضعیت", dataIndex: "status", render: (s: OrderStatus) => <OrderStatusTag status={s} /> },
];

export function RecentOrders({ items, loading }: { items?: Order[]; loading: boolean }) {
  return (
    <Panel className="h-full overflow-hidden">
      <PanelHeader
        title="سفارش‌های اخیر"
        description="شش سفارش آخر؛ برای صفحه کامل روی شماره بزنید"
        action={
          <Link href="/dashboard/orders" className="focus-ring rounded-lg text-sm font-semibold text-brand-700 hover:underline dark:text-brand-200">
            همه سفارش‌ها
          </Link>
        }
      />
      {/* Phones get a stacked list; the table starts at 640px where every column fits without side-scrolling. */}
      <ul className="mt-3 divide-y divide-slate-100 border-t border-slate-100 sm:hidden dark:divide-slate-800 dark:border-slate-800" aria-label="سفارش‌های اخیر">
        {loading || !items
          ? Array.from({ length: 4 }, (_, i) => (
              <li key={i} className="px-5 py-4">
                <Skeleton active avatar={{ size: 32 }} title={false} paragraph={{ rows: 2 }} />
              </li>
            ))
          : items.map((o) => (
              <li key={o.id}>
                <Link href={`/dashboard/orders/${o.id}`} className="focus-ring flex items-center gap-3 px-5 py-3.5 hover:bg-slate-50 dark:hover:bg-slate-800/50">
                  <Avatar name={o.customerName} className="size-9 shrink-0" />
                  <div className="min-w-0 flex-1 leading-6">
                    <p className="flex items-baseline justify-between gap-2">
                      <span className="truncate text-sm font-semibold">{o.customerName}</span>
                      <span className="tabular shrink-0 text-sm font-bold">{formatToman(o.total)}</span>
                    </p>
                    <p className="flex items-center justify-between gap-2 text-caption text-slate-500 dark:text-slate-400">
                      <span className="truncate">
                        <span dir="ltr">{o.id}</span>، {o.city}
                      </span>
                      <OrderStatusTag status={o.status} />
                    </p>
                  </div>
                </Link>
              </li>
            ))}
      </ul>
      <Table<Order> className="mt-4 hidden sm:block" rowKey="id" size="middle" columns={columns} dataSource={items} loading={loading} pagination={false} scroll={{ x: 560 }} />
    </Panel>
  );
}
