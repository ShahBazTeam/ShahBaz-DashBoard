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
        <ol aria-labelledby="top-products-title" className="flex-1 divide-y divide-slate-100 px-5 pb-3 pt-2 dark:divide-slate-800">
          {items.map((p, i) => {
            const revenue = p.sold * p.price;
            return (
              <li key={p.id} className="grid grid-cols-[1.25rem_2.5rem_minmax(0,1fr)] items-center gap-x-3 py-3">
                <span className="tabular text-center text-meta font-bold text-slate-500 dark:text-slate-400" aria-label={`رتبه ${formatNumber(i + 1)}`}>
                  {formatNumber(i + 1)}
                </span>
                <CategoryIcon category={p.category} className="size-10 rounded-[var(--radius-control)]" />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold leading-6" title={p.name}>
                    {p.name}
                  </p>
                  <p className="flex items-baseline justify-between gap-3 text-caption text-slate-500 dark:text-slate-400">
                    <span className="tabular">{formatNumber(p.sold)} فروش</span>
                    <span className="tabular font-bold text-slate-900 dark:text-slate-100">{formatCompactToman(revenue)}</span>
                  </p>
                  <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800" aria-hidden>
                    <div className={i === 0 ? "h-full rounded-full bg-saffron-500" : "h-full rounded-full bg-brand-600 dark:bg-brand-400"} style={{ width: `${(revenue / max) * 100}%` }} />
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
