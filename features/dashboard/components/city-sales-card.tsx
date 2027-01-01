"use client";

import { Skeleton } from "antd";
import dynamic from "next/dynamic";
import { useState } from "react";
import { useTheme } from "@/components/providers/theme-provider";
import { Panel, PanelHeader } from "@/components/ui/panel";
import { useWebGL } from "@/hooks/use-webgl";
import { cn, formatCompactToman, formatNumber } from "@/lib/utils";
import type { CitySales } from "@/types";

const SceneFallback = () => <div className="grid h-full place-items-center text-xs text-slate-500 dark:text-slate-400">در حال آماده‌سازی نمای سه‌بعدی…</div>;

// Three.js (~600 kB) is only downloaded when this card mounts on the client.
const CityBarsScene = dynamic(() => import("./city-bars-scene"), { ssr: false, loading: SceneFallback });

/** 2D fallback when WebGL is unavailable. */
function FlatBars({ data }: { data: CitySales[] }) {
  const max = Math.max(...data.map((d) => d.revenue), 1);
  return (
    <div className="flex h-full items-end justify-center gap-3 px-6 pb-4">
      {data.map((d, i) => (
        <div key={d.city} className={cn("w-8 rounded-t-lg", i === 0 ? "bg-saffron-500" : "bg-brand-600 dark:bg-brand-400")} style={{ height: `${20 + (d.revenue / max) * 75}%` }} title={d.city} />
      ))}
    </div>
  );
}

export function CitySalesCard({ data, loading }: { data?: CitySales[]; loading: boolean }) {
  const [hovered, setHovered] = useState<number | null>(null);
  const webgl = useWebGL();
  const { resolvedTheme } = useTheme();

  return (
    <Panel className="flex h-full flex-col overflow-hidden">
      <PanelHeader title="فروش به تفکیک شهر" description="شش شهر اول در ۳۰ روز اخیر" />
      <div className="relative h-52 sm:h-56">
        {loading || !data || webgl === null ? (
          <SceneFallback />
        ) : webgl ? (
          <CityBarsScene data={data} hovered={hovered} onHover={setHovered} dark={resolvedTheme === "dark"} />
        ) : (
          <FlatBars data={data} />
        )}
      </div>
      {loading || !data ? (
        <div className="px-5 pb-5">
          <Skeleton active paragraph={{ rows: 3 }} title={false} />
        </div>
      ) : (
        <ol className="grid grid-cols-2 gap-x-4 gap-y-1 px-5 pb-5 text-sm" aria-label="فروش هر شهر">
          {data.map((d, i) => (
            <li
              key={d.city}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(i)}
              onBlur={() => setHovered(null)}
              tabIndex={0}
              className={cn(
                "focus-ring flex items-center justify-between gap-2 rounded-lg px-2 py-1 transition-colors",
                hovered === i && "bg-slate-100 dark:bg-slate-800",
              )}
            >
              <span className="flex items-center gap-2">
                <span className={cn("size-2 rounded-full", i === 0 ? "bg-saffron-500" : "bg-brand-600 dark:bg-brand-400")} aria-hidden />
                {d.city}
              </span>
              <span className="tabular text-xs text-slate-500 dark:text-slate-400" title={`${formatNumber(d.orders)} سفارش`}>
                {formatCompactToman(d.revenue, false)}
              </span>
            </li>
          ))}
        </ol>
      )}
    </Panel>
  );
}
