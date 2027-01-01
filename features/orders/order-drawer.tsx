"use client";

import { App, Button, Drawer } from "antd";
import { ExternalLink, Printer } from "lucide-react";
import Link from "next/link";
import { formatDateTime } from "@/lib/utils";
import type { Order } from "@/types";
import { OrderSteps } from "./order-steps";
import { OrderSummary } from "./order-summary";

interface OrderDrawerProps {
  order: Order | null;
  open: boolean;
  onClose: () => void;
}

export function OrderDrawer({ order, open, onClose }: OrderDrawerProps) {
  const { message } = App.useApp();
  return (
    <Drawer
      open={open}
      onClose={onClose}
      placement="right"
      width={440}
      destroyOnHidden={false}
      title={
        order ? (
          <div>
            <p className="text-base font-bold">
              سفارش <span dir="ltr">{order.id}</span>
            </p>
            <p className="text-xs font-normal text-slate-500 dark:text-slate-400">ثبت‌شده در {formatDateTime(order.date)}</p>
          </div>
        ) : null
      }
      footer={
        order ? (
          <div className="flex flex-wrap justify-end gap-2">
            <Link href={`/dashboard/orders/${order.id}`} className="focus-ring inline-flex h-10 items-center gap-1.5 rounded-[var(--radius-well)] px-3 text-sm font-semibold text-brand-700 hover:bg-brand-50 dark:text-brand-200 dark:hover:bg-slate-800">
              <ExternalLink className="size-4" aria-hidden />
              صفحه کامل سفارش
            </Link>
            <Button type="primary" icon={<Printer className="size-4" aria-hidden />} onClick={() => message.info("فاکتور برای چاپ آماده شد (نسخه نمایشی).")}>
              چاپ فاکتور
            </Button>
          </div>
        ) : null
      }
    >
      {order ? (
        <div className="space-y-6">
          <OrderSteps status={order.status} />
          <OrderSummary order={order} />
        </div>
      ) : null}
    </Drawer>
  );
}
