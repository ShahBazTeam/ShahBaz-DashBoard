import { Tag } from "antd";
import { ORDER_STATUS_LABELS, TIER_LABELS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { CustomerTier, OrderStatus } from "@/types";

/** Tinted pills from the palette. Tailwind `!` wins over antd's unlayered CSS-in-JS. */
const statusTone: Record<OrderStatus, string> = {
  pending: "bg-saffron-100! text-saffron-800! dark:bg-saffron-900/50! dark:text-saffron-200!",
  processing: "bg-slate-100! text-slate-700! dark:bg-slate-800! dark:text-slate-200!",
  shipped: "bg-brand-50! text-brand-700! dark:bg-brand-900/60! dark:text-brand-200!",
  delivered: "bg-firouzeh-50! text-firouzeh-700! dark:bg-firouzeh-900/50! dark:text-firouzeh-200!",
  cancelled: "bg-anar-50! text-anar-700! dark:bg-anar-900/50! dark:text-anar-200!",
};

const pill = "m-0! inline-flex! items-center gap-1.5 rounded-full! border-0! px-2.5! text-xs! leading-6! font-medium";

export function OrderStatusTag({ status }: { status: OrderStatus }) {
  return (
    <Tag bordered={false} className={cn(pill, statusTone[status])}>
      <span className="size-1.5 rounded-full bg-current" aria-hidden />
      {ORDER_STATUS_LABELS[status]}
    </Tag>
  );
}

const tierTone: Record<CustomerTier, string> = {
  gold: "bg-saffron-100! text-saffron-800! dark:bg-saffron-900/50! dark:text-saffron-200!",
  silver: "bg-brand-50! text-brand-700! dark:bg-brand-900/60! dark:text-brand-200!",
  bronze: "bg-slate-100! text-slate-700! dark:bg-slate-800! dark:text-slate-200!",
  new: "bg-firouzeh-50! text-firouzeh-700! dark:bg-firouzeh-900/50! dark:text-firouzeh-200!",
};

export function TierTag({ tier }: { tier: CustomerTier }) {
  return (
    <Tag bordered={false} className={cn(pill, tierTone[tier])}>
      {TIER_LABELS[tier]}
    </Tag>
  );
}
