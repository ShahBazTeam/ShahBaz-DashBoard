"use client";

import "@ant-design/v5-patch-for-react-19";
import { App, ConfigProvider } from "antd";
import faIR from "antd/locale/fa_IR";
import type { ReactNode } from "react";
import { useMemo } from "react";
import { getAntdTheme } from "@/lib/antd-theme";
import { useTheme } from "./theme-provider";

/** RTL + Persian locale + DESIGN.md tokens for every antd component; <App> enables message/notification hooks. */
export function AntdProvider({ children }: { children: ReactNode }) {
  const { resolvedTheme } = useTheme();
  const themeConfig = useMemo(() => getAntdTheme(resolvedTheme), [resolvedTheme]);
  return (
    <ConfigProvider direction="rtl" locale={faIR} theme={themeConfig}>
      <App component={false}>{children}</App>
    </ConfigProvider>
  );
}
