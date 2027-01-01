import type { Metadata } from "next";
import { Suspense } from "react";
import { Skeleton } from "antd";
import { OrdersView } from "@/features/orders/orders-view";

export const metadata: Metadata = { title: "سفارش‌ها" };

export default function OrdersPage() {
  return (
    <Suspense fallback={<Skeleton active paragraph={{ rows: 10 }} />}>
      <OrdersView />
    </Suspense>
  );
}
