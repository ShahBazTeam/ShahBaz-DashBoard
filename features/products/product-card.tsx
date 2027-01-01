import { Button } from "antd";
import { Pencil, Star } from "lucide-react";
import { memo } from "react";
import { CategoryIcon } from "@/components/ui/category-icon";
import { CATEGORY_LABELS } from "@/lib/constants";
import { cn, formatNumber, formatToman } from "@/lib/utils";
import type { Product } from "@/types";

function StockLine({ stock }: { stock: number }) {
  const tone = stock === 0 ? "text-anar-600 dark:text-anar-300" : stock < 15 ? "text-saffron-700 dark:text-saffron-300" : "text-firouzeh-700 dark:text-firouzeh-300";
  const label = stock === 0 ? "ناموجود" : stock < 15 ? `${formatNumber(stock)} عدد، رو به اتمام` : `${formatNumber(stock)} عدد در انبار`;
  return <p className={cn("text-xs font-semibold", tone)}>{label}</p>;
}

function Rating({ value }: { value: number }) {
  return (
    <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400" aria-label={`امتیاز ${formatNumber(value)} از ۵`}>
      <Star className="size-3.5 fill-saffron-500 text-saffron-500" aria-hidden />
      <span className="tabular">{formatNumber(value)}</span>
    </span>
  );
}

interface Props {
  product: Product;
  onEdit: (id: string) => void;
}

/** Memoized: the grid re-renders on every filter keystroke, cards only when their product changes. */
export const ProductCard = memo(function ProductCard({ product, onEdit }: Props) {
  return (
    <article className="flex h-full flex-col rounded-[var(--radius-panel)] border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
      <CategoryIcon category={product.category} className="h-28 w-full rounded-[var(--radius-well)]" iconClassName="size-10" />
      <div className="flex flex-1 flex-col px-1 pt-3">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {CATEGORY_LABELS[product.category]}
          {product.status === "draft" ? <span className="ms-2 rounded-full bg-slate-100 px-2 py-0.5 text-caption font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">پیش‌نویس</span> : null}
        </p>
        <h3 className="mt-1 line-clamp-2 min-h-12 text-sm font-bold leading-6">{product.name}</h3>
        <div className="mt-1 flex items-center justify-between">
          <Rating value={product.rating} />
          <span className="tabular text-xs text-slate-500 dark:text-slate-400">{formatNumber(product.sold)} فروش</span>
        </div>
        <div className="mt-auto flex items-end justify-between gap-2 pt-4">
          <div className="space-y-1">
            <p className="tabular text-base font-extrabold">{formatToman(product.price)}</p>
            <StockLine stock={product.stock} />
          </div>
          <Button icon={<Pencil className="size-4" aria-hidden />} onClick={() => onEdit(product.id)} aria-label={`ویرایش ${product.name}`} />
        </div>
      </div>
    </article>
  );
});

export const ProductRow = memo(function ProductRow({ product, onEdit }: Props) {
  return (
    <article className="flex flex-col gap-4 rounded-[var(--radius-panel)] border border-slate-200 bg-white p-3 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900">
      <div className="flex min-w-0 flex-1 items-center gap-4">
        <CategoryIcon category={product.category} className="size-14 shrink-0 rounded-[var(--radius-well)]" iconClassName="size-6" />
        <div className="min-w-0">
          <h3 className="truncate text-sm font-bold">{product.name}</h3>
          <p className="mt-0.5 flex flex-wrap items-center gap-x-3 text-xs text-slate-500 dark:text-slate-400">
            <span dir="ltr">{product.sku}</span>
            <span>{CATEGORY_LABELS[product.category]}</span>
            <Rating value={product.rating} />
          </p>
        </div>
      </div>
      <div className="flex items-center justify-between gap-5 sm:justify-end">
        <StockLine stock={product.stock} />
        <p className="tabular w-36 text-sm font-extrabold sm:text-end">{formatToman(product.price)}</p>
        <Button icon={<Pencil className="size-4" aria-hidden />} onClick={() => onEdit(product.id)}>
          ویرایش
        </Button>
      </div>
    </article>
  );
});
