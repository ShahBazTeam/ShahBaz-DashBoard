"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronsLeft, ChevronsRight, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { useGetStatsQuery } from "@/lib/store/api";
import { cn, formatNumber } from "@/lib/utils";
import styles from "./app-shell.module.scss";
import { Logo } from "./logo";
import { NAV_ITEMS, isActive } from "./nav-items";

function NavLinks({ collapsed = false, onNavigate }: { collapsed?: boolean; onNavigate?: () => void }) {
  const pathname = usePathname();
  const { data } = useGetStatsQuery();
  return (
    <ul className="space-y-1">
      {NAV_ITEMS.map((item) => {
        const active = isActive(pathname, item.href);
        const Icon = item.icon;
        const count = item.showQueue ? data?.openOrders : undefined;
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              title={collapsed ? item.label : undefined}
              className={cn(
                "focus-ring relative flex h-11 items-center gap-3 rounded-[var(--radius-well)] px-3 text-sm transition-colors",
                collapsed && "justify-center px-0",
                active
                  ? "bg-brand-50 font-bold text-brand-700 dark:bg-slate-800 dark:text-white"
                  : "font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/60 dark:hover:text-slate-100",
              )}
            >
              {/* saffron marker on the inline-start edge = the single highlight of the shell */}
              {active ? <span className="absolute inset-y-2.5 start-0 w-[3px] rounded-full bg-saffron-500" aria-hidden /> : null}
              <Icon className="size-5 shrink-0" strokeWidth={active ? 2.2 : 1.75} aria-hidden />
              {collapsed ? <span className="sr-only">{item.label}</span> : <span className="flex-1">{item.label}</span>}
              {count && !collapsed ? (
                <span className="tabular rounded-full bg-slate-100 px-2 text-xs font-bold text-slate-700 dark:bg-slate-700 dark:text-slate-100">
                  {formatNumber(count)}
                  <span className="sr-only"> سفارش باز</span>
                </span>
              ) : null}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function QueueStatus() {
  const { data } = useGetStatsQuery();
  const today = data?.dailySales.at(-1)?.orders ?? 0;
  const open = data?.openOrders ?? 0;
  return (
    <div className={styles.queue} aria-live="polite">
      {data ? (
        <>
          <p>
            <strong>{formatNumber(open)}</strong> سفارش منتظر ارسال
          </p>
          <p>از {formatNumber(today)} سفارش امروز</p>
          <div className={styles.queueBar} role="presentation">
            <span style={{ width: `${Math.min(100, (open / Math.max(today, 1)) * 100)}%` }} />
          </div>
        </>
      ) : (
        <p>در حال دریافت وضعیت صف…</p>
      )}
    </div>
  );
}

interface DesktopSidebarProps {
  collapsed: boolean;
  onToggleCollapsed: () => void;
}

export function DesktopSidebar({ collapsed, onToggleCollapsed }: DesktopSidebarProps) {
  return (
    <aside className={styles.sidebar} data-collapsed={collapsed} aria-label="منوی اصلی">
      <div className={styles.sidebarHead}>
        <Link href="/" className="focus-ring rounded-[var(--radius-well)]" aria-label="صفحه اصلی شهباز تیم">
          <Logo compact={collapsed} />
        </Link>
      </div>
      <nav className={cn(styles.sidebarNav, "scrollbar-thin")} aria-label="ناوبری اصلی">
        <NavLinks collapsed={collapsed} />
      </nav>
      <div className={styles.sidebarFoot}>
        {collapsed ? null : <QueueStatus />}
        <button
          type="button"
          onClick={onToggleCollapsed}
          aria-label={collapsed ? "باز کردن منو" : "جمع کردن منو"}
          aria-expanded={!collapsed}
          className="focus-ring flex h-10 w-full items-center justify-center gap-2 rounded-[var(--radius-well)] text-sm text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
        >
          {collapsed ? <ChevronsLeft className="size-4" aria-hidden /> : <ChevronsRight className="size-4" aria-hidden />}
          {collapsed ? null : <span>جمع کردن منو</span>}
        </button>
      </div>
    </aside>
  );
}

interface MobileSidebarProps {
  open: boolean;
  onClose: () => void;
}

export function MobileSidebar({ open, onClose }: MobileSidebarProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseRef.current();
    };
    document.addEventListener("keydown", onKey);
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => panelRef.current?.querySelector<HTMLElement>("a,button")?.focus(), 40);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      previous?.focus?.();
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open ? (
        <div className={styles.mobileRoot}>
          <motion.div className={styles.backdrop} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} aria-hidden />
          <motion.div
            ref={panelRef}
            id="mobile-sidebar"
            role="dialog"
            aria-modal="true"
            aria-label="منوی اصلی"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 420, damping: 42 }}
            className={styles.mobilePanel}
          >
            <div className={styles.sidebarHead}>
              <Logo />
              <button type="button" onClick={onClose} aria-label="بستن منو" className="focus-ring ms-auto rounded-[var(--radius-well)] p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">
                <X className="size-5" aria-hidden />
              </button>
            </div>
            <nav className={styles.sidebarNav} aria-label="ناوبری اصلی">
              <NavLinks onNavigate={onClose} />
            </nav>
            <div className={styles.sidebarFoot}>
              <QueueStatus />
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
