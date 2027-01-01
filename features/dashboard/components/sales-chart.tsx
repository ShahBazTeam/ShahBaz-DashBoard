"use client";

import { Segmented } from "antd";
import { useState } from "react";
import { Area, AreaChart, CartesianGrid, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis, type TooltipContentProps } from "recharts";
import { useTheme } from "@/components/providers/theme-provider";
import { Panel, PanelHeader } from "@/components/ui/panel";
import { formatDate, formatNumber, formatShortDate, formatToman } from "@/lib/utils";
import type { DailySales } from "@/types";

type Metric = "revenue" | "orders";

function ChartTooltip({ active, payload, metric }: TooltipContentProps & { metric: Metric }) {
  const point = payload?.[0]?.payload as DailySales | undefined;
  if (!active || !point) return null;
  return (
    <div dir="rtl" className="rounded-[var(--radius-well)] border border-slate-200 bg-white px-3.5 py-2.5 text-sm shadow-[var(--shadow-float)] dark:border-slate-700 dark:bg-slate-900">
      <p className="text-xs text-slate-500 dark:text-slate-400">{formatDate(point.date, { weekday: "long" })}</p>
      <p className="tabular font-bold">{metric === "revenue" ? formatToman(point.revenue) : `${formatNumber(point.orders)} سفارش`}</p>
    </div>
  );
}

/** Loaded with next/dynamic from the overview so recharts stays out of the initial bundle. */
export default function SalesChart({ data }: { data: DailySales[] }) {
  const [metric, setMetric] = useState<Metric>("revenue");
  const { resolvedTheme } = useTheme();
  const dark = resolvedTheme === "dark";
  const line = dark ? "#9eabdb" : "#233a8c";
  const axis = dark ? "#a9b1ca" : "#5a6587";
  const total = data.reduce((s, d) => s + (metric === "revenue" ? d.revenue : d.orders), 0);
  const average = total / Math.max(data.length, 1);

  return (
    <Panel className="flex h-full flex-col">
      <PanelHeader
        title="روند فروش ۳۰ روز اخیر"
        description={
          <>
            {metric === "revenue" ? `جمع ${formatToman(total)}؛ محور عمودی به میلیون تومان` : `جمع ${formatNumber(total)} سفارش`}
            <span className="mt-0.5 flex items-center gap-2">
              <span className="inline-block w-4 border-t border-dashed border-saffron-700 dark:border-saffron-400" aria-hidden />
              میانگین روزانه: {metric === "revenue" ? formatToman(Math.round(average)) : `${formatNumber(Math.round(average))} سفارش`}
            </span>
          </>
        }
        action={
          <Segmented<Metric>
            aria-label="شاخص نمودار"
            value={metric}
            onChange={setMetric}
            options={[
              { value: "revenue", label: "مبلغ" },
              { value: "orders", label: "تعداد" },
            ]}
          />
        }
      />
      <div dir="ltr" className="h-72 flex-1 p-2 pt-4 sm:p-4" role="img" aria-label={`نمودار ${metric === "revenue" ? "مبلغ فروش" : "تعداد سفارش"} روزانه در ۳۰ روز اخیر`}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 4, left: 4, bottom: 0 }}>
            <defs>
              <linearGradient id="salesFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={line} stopOpacity={dark ? 0.35 : 0.22} />
                <stop offset="100%" stopColor={line} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 5" vertical={false} stroke={dark ? "#1f2b52" : "#dfe3ec"} />
            <XAxis dataKey="date" reversed tickFormatter={(v: string) => formatShortDate(v)} tick={{ fontSize: 11, fill: axis }} tickLine={false} axisLine={false} interval="preserveStartEnd" minTickGap={28} />
            <YAxis
              orientation="right"
              width={40}
              tickFormatter={(v: number) => (metric === "revenue" ? formatNumber(v / 1_000_000, { maximumFractionDigits: 0 }) : formatNumber(v))}
              tick={{ fontSize: 11, fill: axis }}
              tickLine={false}
              axisLine={false}
            />
            <ReferenceLine
              y={average}
              stroke={dark ? "#e9a23b" : "#a27334"}
              strokeDasharray="4 4"
              strokeWidth={1}
            />
            <Tooltip cursor={{ stroke: line, strokeWidth: 1, strokeDasharray: "3 4" }} content={(props) => <ChartTooltip {...props} metric={metric} />} />
            <Area type="monotoneX" dataKey={metric} stroke={line} strokeWidth={2.25} fill="url(#salesFill)" activeDot={{ r: 5, strokeWidth: 2, stroke: dark ? "#141e3d" : "#fff", fill: "#e9a23b" }} animationDuration={700} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Panel>
  );
}
