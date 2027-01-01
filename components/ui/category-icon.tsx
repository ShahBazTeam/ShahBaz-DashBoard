import { BookOpen, Coffee, Headphones, Lamp, Shirt, Sparkles, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ProductCategory } from "@/types";

const icons: Record<ProductCategory, LucideIcon> = {
  digital: Headphones,
  fashion: Shirt,
  home: Lamp,
  beauty: Sparkles,
  food: Coffee,
  books: BookOpen,
};

/** Flat material tints from the palette (no gradient washes) — see DESIGN.md. */
const tints: Record<ProductCategory, string> = {
  digital: "bg-brand-100 text-brand-700 dark:bg-brand-900/60 dark:text-brand-200",
  fashion: "bg-anar-100 text-anar-700 dark:bg-anar-900/50 dark:text-anar-200",
  home: "bg-saffron-100 text-saffron-800 dark:bg-saffron-900/50 dark:text-saffron-200",
  beauty: "bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-200",
  food: "bg-firouzeh-100 text-firouzeh-800 dark:bg-firouzeh-900/50 dark:text-firouzeh-200",
  books: "bg-brand-50 text-brand-600 dark:bg-slate-800 dark:text-brand-300",
};

export function CategoryIcon({ category, className, iconClassName }: { category: ProductCategory; className?: string; iconClassName?: string }) {
  const Icon = icons[category];
  return (
    <span className={cn("grid place-items-center", tints[category], className)} aria-hidden>
      <Icon className={cn("size-5", iconClassName)} strokeWidth={1.75} />
    </span>
  );
}
