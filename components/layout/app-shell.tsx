"use client";

import type { ReactNode } from "react";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { uiActions } from "@/lib/store/slices/ui-slice";
import styles from "./app-shell.module.scss";
import { Footer } from "./footer";
import { DesktopSidebar, MobileSidebar } from "./sidebar";
import { Topbar } from "./topbar";

export function AppShell({ children }: { children: ReactNode }) {
  const dispatch = useAppDispatch();
  const { sidebarCollapsed, mobileNavOpen } = useAppSelector((s) => s.ui);

  return (
    <div className={styles.shell}>
      <a href="#main-content" className={styles.skipLink}>
        پرش به محتوای اصلی
      </a>
      <DesktopSidebar collapsed={sidebarCollapsed} onToggleCollapsed={() => dispatch(uiActions.toggleSidebar())} />
      <MobileSidebar open={mobileNavOpen} onClose={() => dispatch(uiActions.setMobileNavOpen(false))} />
      <div className={styles.content}>
        <Topbar onOpenMenu={() => dispatch(uiActions.setMobileNavOpen(true))} menuOpen={mobileNavOpen} />
        <main id="main-content" tabIndex={-1} className={styles.main}>
          {children}
        </main>
        <Footer />
      </div>
    </div>
  );
}
