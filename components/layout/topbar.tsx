"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Bell, Menu, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { Avatar } from "@/components/ui/avatar";
import { currentUser } from "@/lib/mock-data";
import { cn, formatNumber } from "@/lib/utils";
import styles from "./app-shell.module.scss";
import { ThemeToggle } from "./theme-toggle";

const NOTIFICATIONS = [
  { id: 1, title: "سفارش جدید NM-14824 ثبت شد", time: "۵ دقیقه پیش", unread: true },
  { id: 2, title: "موجودی «اسپیکر قابل حمل نوا مینی» تمام شد", time: "۴۰ دقیقه پیش", unread: true },
  { id: 3, title: "نظر جدید برای «ماگ سرامیکی دست‌ساز فیروزه»", time: "۲ ساعت پیش", unread: false },
];

function Notifications() {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const unread = NOTIFICATIONS.filter((n) => n.unread).length;

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={wrapperRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={`اعلان‌ها، ${formatNumber(unread)} مورد خوانده‌نشده`}
        className="focus-ring relative grid size-10 place-items-center rounded-xl text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
      >
        <Bell className="size-5" aria-hidden />
        {unread > 0 ? <span className="absolute end-2.5 top-2.5 size-2 rounded-full bg-anar-500 ring-2 ring-white dark:ring-slate-900" aria-hidden /> : null}
      </button>
      <AnimatePresence>
        {open ? (
          <motion.div
            id={menuId}
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="absolute end-0 top-12 z-40 w-80 max-w-[calc(100vw-2rem)] origin-top-left rounded-2xl border border-slate-200 bg-white p-2 shadow-xl dark:border-slate-700 dark:bg-slate-900"
          >
            <p className="px-3 py-2 text-sm font-bold text-slate-900 dark:text-slate-50">اعلان‌ها</p>
            <ul>
              {NOTIFICATIONS.map((n) => (
                <li key={n.id} className="flex gap-3 rounded-xl px-3 py-2.5 hover:bg-slate-50 dark:hover:bg-slate-800/60">
                  <span className={cn("mt-2 size-2 shrink-0 rounded-full", n.unread ? "bg-brand-500" : "bg-slate-300 dark:bg-slate-600")} aria-hidden />
                  <div>
                    <p className="text-sm leading-6 text-slate-700 dark:text-slate-200">{n.title}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{n.time}</p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export function Topbar({ onOpenMenu, menuOpen }: { onOpenMenu: () => void; menuOpen: boolean }) {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/dashboard/orders?q=${encodeURIComponent(q)}` : "/dashboard/orders");
  };

  return (
    <header className={styles.topbar}>
      <button
        type="button"
        onClick={onOpenMenu}
        aria-label="باز کردن منو"
        aria-expanded={menuOpen}
        aria-controls="mobile-sidebar"
        className="focus-ring grid size-10 place-items-center rounded-xl text-slate-600 hover:bg-slate-100 lg:hidden dark:text-slate-300 dark:hover:bg-slate-800"
      >
        <Menu className="size-5" aria-hidden />
      </button>

      <form role="search" onSubmit={onSubmit} className="relative max-w-md flex-1">
        <label htmlFor="global-search" className="sr-only">
          جستجوی سفارش
        </label>
        <Search className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-slate-500 dark:text-slate-400" aria-hidden />
        <input
          id="global-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="جستجوی سفارش، مشتری یا شهر…"
          className="focus-ring h-10 w-full rounded-[var(--radius-well)] border border-slate-200 bg-slate-50 dark:border-slate-700 ps-9 pe-3 text-sm text-slate-900 placeholder:text-[#737e9e] dark:placeholder:text-[#7f88a8] focus-visible:ring-offset-0 dark:bg-slate-950/40 dark:text-slate-100"
        />
      </form>

      <div className="ms-auto flex items-center gap-1">
        <ThemeToggle />
        <Notifications />
        <div className="ms-2 hidden items-center gap-2.5 sm:flex">
          <Avatar name={currentUser.name} />
          <div className="leading-tight">
            <p className="text-sm font-bold text-slate-900 dark:text-slate-50">{currentUser.name}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{currentUser.role}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
