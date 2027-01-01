"use client";

import { Skeleton } from "antd";
import { TrendingDown, TrendingUp } from "lucide-react";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { Panel } from "@/components/ui/panel";
import { cn, formatCompactToman, formatNumber, formatPercent } from "@/lib/utils";
import type { Kpi } from "@/types";

function formatter(kpi: Kpi) {
  return (value: number) => {
    if (kpi.format === "toman") return formatCompactToman(value);
    if (kpi.format === "percent") return formatPercent(value, 1);
    return formatNumber(Math.round(value));
  };
}

/** One ledger strip with dividers instead of four identical cards (DESIGN.md, principle 4). */
export function KpiLedger({ items, loading }: { items?: Kpi[]; loading: boolean }) {
  return (
    <Panel aria-label="شاخص‌های کلیدی ۳۰ روز اخیر" className="grid grid-cols-2 xl:grid-cols-4">
      {(items ?? Array.from({ length: 4 }, () => null)).map((kpi, i) => (
        <div
          key={kpi?.key ?? i}
          className={cn(
            "flex flex-col gap-1 p-4 sm:p-5",
            i % 2 === 1 && "border-s border-slate-200 dark:border-slate-800",
            i >= 2 && "border-t border-slate-200 xl:border-t-0 dark:border-slate-800",
            i === 2 && "xl:border-s",
          )}
        >
          {loading || !kpi ? (
            <Skeleton active title={{ width: "60%" }} paragraph={{ rows: 1, width: "40%" }} />
          ) : (
            <>
              <p className="text-[13px] text-slate-500 dark:text-slate-400">{kpi.label}</p>
              <AnimatedCounter value={kpi.value} format={formatter(kpi)} className="tabular block text-xl font-extrabold tracking-tight sm:text-[26px] sm:leading-10" />
              <p className="flex flex-wrap items-center gap-x-1.5 text-xs">
                <span className={cn("inline-flex items-center gap-1 font-bold", kpi.delta >= 0 ? "text-firouzeh-700 dark:text-firouzeh-300" : "text-anar-600 dark:text-anar-300")}>
                  {kpi.delta >= 0 ? <TrendingUp className="size-3.5" aria-hidden /> : <TrendingDown className="size-3.5" aria-hidden />}
                  <span className="sr-only">{kpi.delta >= 0 ? "افزایش" : "کاهش"}</span>
                  {formatPercent(Math.abs(kpi.delta))}
                </span>
                <span className="text-slate-500 dark:text-slate-400">نسبت به ماه قبل</span>
              </p>
            </>
          )}
        </div>
      ))}
    </Panel>
  );
}
