"use client";

import { Table, type TableProps } from "antd";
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
      <Link href={`/dashboard/orders/${id}`} dir="ltr" className="focus-ring tabular rounded text-[13px] text-brand-700 hover:underline dark:text-brand-200">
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
      <Table<Order> className="mt-4" rowKey="id" size="middle" columns={columns} dataSource={items} loading={loading} pagination={false} scroll={{ x: 560 }} />
    </Panel>
  );
}
