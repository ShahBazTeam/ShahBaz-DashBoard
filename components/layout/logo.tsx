import { cn } from "@/lib/utils";

/** Falcon-wing mark on a lapis tile; wordmark set in Lalezar. */
export function Logo({ compact = false, className, tone = "default" }: { compact?: boolean; className?: string; tone?: "default" | "onDark" }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <span className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-brand-600 text-saffron-400">
        <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden>
          <path d="M3 14.5c3.2-.4 5.6-1.9 7.4-4.6L12 7.5l1.6 2.4c1.8 2.7 4.2 4.2 7.4 4.6-2.3 1.6-4.8 2.2-7.5 1.7L12 20l-1.5-3.8c-2.7.5-5.2-.1-7.5-1.7Z" />
        </svg>
      </span>
      {compact ? null : (
        <span className="leading-tight">
          <span className={cn("block font-display text-xl leading-none", tone === "onDark" ? "text-white" : "text-brand-700 dark:text-white")}>شهباز تیم</span>
          <span className={cn("mt-1 block text-caption", tone === "onDark" ? "text-slate-300" : "text-slate-500 dark:text-slate-400")}>پنل فروشگاه نمونه</span>
        </span>
      )}
    </span>
  );
}
