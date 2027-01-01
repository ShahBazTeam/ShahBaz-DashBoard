import { Check } from "lucide-react";
import { ORDER_STATUS_LABELS } from "@/lib/constants";
import { cn, formatNumber } from "@/lib/utils";
import type { OrderStatus } from "@/types";

const FLOW: OrderStatus[] = ["pending", "processing", "shipped", "delivered"];

/** Order progress timeline. Server-safe (no hooks), shared by the drawer and the SSR page. */
export function OrderSteps({ status }: { status: OrderStatus }) {
  if (status === "cancelled") {
    return (
      <p role="status" className="rounded-[var(--radius-well)] bg-anar-50 px-4 py-3 text-sm text-anar-700 dark:bg-anar-900/40 dark:text-anar-200">
        این سفارش لغو شده و مبلغ آن به کیف پول مشتری برگشته است.
      </p>
    );
  }
  const current = FLOW.indexOf(status);
  return (
    <ol className="flex items-start" aria-label="مراحل سفارش">
      {FLOW.map((step, i) => {
        const done = i <= current;
        return (
          <li key={step} className="relative flex flex-1 flex-col items-center text-center" aria-current={i === current ? "step" : undefined}>
            {i > 0 ? (
              <span
                className={cn("absolute top-3.5 h-0.5 w-full -translate-y-1/2", i <= current ? "bg-brand-600 dark:bg-brand-400" : "bg-slate-200 dark:bg-slate-700")}
                style={{ insetInlineStart: "-50%" }}
                aria-hidden
              />
            ) : null}
            <span
              className={cn(
                "relative z-10 grid size-7 place-items-center rounded-full text-xs font-bold",
                i === current ? "bg-saffron-500 text-night" : done ? "bg-brand-600 text-white dark:bg-brand-400 dark:text-night" : "bg-slate-200 text-slate-500 dark:bg-slate-700 dark:text-slate-300",
              )}
            >
              {done && i !== current ? <Check className="size-3.5" aria-hidden /> : formatNumber(i + 1)}
            </span>
            <span className={cn("mt-2 text-xs leading-5", done ? "font-semibold" : "text-slate-500 dark:text-slate-400")}>{ORDER_STATUS_LABELS[step]}</span>
          </li>
        );
      })}
    </ol>
  );
}
