import { Skeleton } from "antd";
import Link from "next/link";
import { CategoryIcon } from "@/components/ui/category-icon";
import { Panel, PanelHeader } from "@/components/ui/panel";
import { formatCompactToman, formatNumber } from "@/lib/utils";
import type { Product } from "@/types";

export function TopProducts({ items, loading }: { items?: Product[]; loading: boolean }) {
  const max = Math.max(...(items ?? []).map((p) => p.sold * p.price), 1);
  return (
    <Panel className="flex h-full flex-col">
      <PanelHeader
        id="top-products-title"
        title="پرفروش‌ترین محصولات"
        description="رتبه‌بندی بر اساس مبلغ فروش"
        action={
          <Link href="/dashboard/products" className="focus-ring rounded-lg text-sm font-semibold text-brand-700 hover:underline dark:text-brand-200">
            همه محصولات
          </Link>
        }
      />
      {loading || !items ? (
        <div className="p-5">
          <Skeleton active avatar paragraph={{ rows: 4 }} />
        </div>
      ) : (
        <ol aria-labelledby="top-products-title" className="flex-1 space-y-1 p-3">
          {items.map((p, i) => {
            const revenue = p.sold * p.price;
            return (
              <li key={p.id} className="flex items-center gap-3 rounded-[var(--radius-well)] p-2">
                <span className="tabular w-4 text-center text-xs font-bold text-slate-400">{formatNumber(i + 1)}</span>
                <CategoryIcon category={p.category} className="size-10 shrink-0 rounded-[10px]" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="truncate text-sm font-semibold">{p.name}</p>
                    <p className="tabular shrink-0 text-xs font-bold">{formatCompactToman(revenue)}</p>
                  </div>
                  <div className="mt-1 flex items-center gap-2">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <div className={i === 0 ? "h-full rounded-full bg-saffron-500" : "h-full rounded-full bg-brand-600 dark:bg-brand-400"} style={{ width: `${(revenue / max) * 100}%` }} />
                    </div>
                    <span className="tabular shrink-0 text-[11px] text-slate-500 dark:text-slate-400">{formatNumber(p.sold)} فروش</span>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </Panel>
  );
}
