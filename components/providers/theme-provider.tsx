"use client";

import { useCallback, useEffect, useSyncExternalStore, type ReactNode } from "react";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { themeActions } from "@/lib/store/slices/theme-slice";
import type { ThemePreference } from "@/types";

export const THEME_STORAGE_KEY = "shahbaz-dashboard-theme";

function readStored(): ThemePreference {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === "light" || stored === "dark" || stored === "system") return stored;
  } catch {
    /* storage unavailable */
  }
  return "system";
}

function subscribeSystem(onChange: () => void) {
  const mql = window.matchMedia("(prefers-color-scheme: dark)");
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}

function useSystemDark(): boolean {
  return useSyncExternalStore(
    subscribeSystem,
    () => window.matchMedia("(prefers-color-scheme: dark)").matches,
    () => false,
  );
}

/**
 * Theme state lives in Redux (`theme` slice). This component hydrates it from
 * localStorage, persists changes and applies the `dark` class on <html>.
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const dispatch = useAppDispatch();
  const { preference, hydrated } = useAppSelector((s) => s.theme);
  const systemDark = useSystemDark();

  useEffect(() => {
    dispatch(themeActions.hydrateTheme(readStored()));
  }, [dispatch]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, preference);
    } catch {
      /* ignore */
    }
    const dark = preference === "dark" || (preference === "system" && systemDark);
    const root = document.documentElement;
    root.classList.toggle("dark", dark);
    root.style.colorScheme = dark ? "dark" : "light";
  }, [preference, hydrated, systemDark]);

  return <>{children}</>;
}

export function useTheme() {
  const dispatch = useAppDispatch();
  const preference = useAppSelector((s) => s.theme.preference);
  const systemDark = useSystemDark();
  const resolvedTheme: "light" | "dark" = preference === "system" ? (systemDark ? "dark" : "light") : preference;

  const setPreference = useCallback((pref: ThemePreference) => dispatch(themeActions.setThemePreference(pref)), [dispatch]);
  const toggle = useCallback(() => {
    dispatch(themeActions.setThemePreference(resolvedTheme === "dark" ? "light" : "dark"));
  }, [dispatch, resolvedTheme]);

  return { preference, resolvedTheme, setPreference, toggle };
}

/** Inline script that applies the persisted theme before first paint (prevents flash). */
export const themeInitScript = `(function(){try{var p=localStorage.getItem('${THEME_STORAGE_KEY}');var d=p==='dark'||((!p||p==='system')&&window.matchMedia('(prefers-color-scheme: dark)').matches);var r=document.documentElement;if(d){r.classList.add('dark');}r.style.colorScheme=d?'dark':'light';}catch(e){}})();`;
