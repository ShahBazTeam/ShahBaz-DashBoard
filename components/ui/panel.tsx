import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Shell-level surface: 20px radius, 1px line, no shadow (see DESIGN.md, principle 3). */
export function Panel({ className, ...props }: HTMLAttributes<HTMLElement>) {
  return <section className={cn("min-w-0 rounded-[var(--radius-panel)] border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900", className)} {...props} />;
}

interface PanelHeaderProps {
  title: string;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
  id?: string;
}

export function PanelHeader({ title, description, action, className, id }: PanelHeaderProps) {
  return (
    <header className={cn("flex flex-wrap items-start justify-between gap-3 px-5 pt-5", className)}>
      <div className="min-w-0">
        <h2 id={id} className="text-base font-bold text-slate-900 dark:text-slate-50">
          {title}
        </h2>
        {description ? <p className="mt-0.5 text-[13px] leading-6 text-slate-500 dark:text-slate-400">{description}</p> : null}
      </div>
      {action}
    </header>
  );
}
