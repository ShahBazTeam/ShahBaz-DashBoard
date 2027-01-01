import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource/vazirmatn/400.css";
import "@fontsource/vazirmatn/500.css";
import "@fontsource/vazirmatn/700.css";
import "@fontsource/vazirmatn/800.css";
import "@fontsource/lalezar/400.css";
import "./globals.css";
import { ThemeProvider, themeInitScript } from "@/components/providers/theme-provider";
import { StoreProvider } from "@/components/providers/store-provider";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { AntdProvider } from "@/components/providers/antd-provider";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "داشبورد هوشمند فروشگاه — شهباز تیم",
    template: "%s | داشبورد فروشگاه نمونه",
  },
  description:
    "نسخه نمایشی پنل مدیریت فروشگاه اینترنتی فارسی با Next.js، Redux Toolkit و Ant Design؛ سفارش‌ها، محصولات و مشتریان در یک داشبورد راست‌به‌چپ. طراحی و توسعه: تیم شهباز.",
  applicationName: "داشبورد فروشگاه نمونه",
  authors: [{ name: "تیم شهباز", url: "https://shahbazteam.ir" }],
  creator: "تیم شهباز",
  keywords: ["داشبورد فروشگاه", "پنل مدیریت", "Next.js", "React", "Redux Toolkit", "Ant Design", "شهباز تیم"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    url: "/",
    siteName: "شهباز تیم",
    title: "داشبورد هوشمند فروشگاه — شهباز تیم",
    description: "پنل مدیریت فروشگاه اینترنتی فارسی: سفارش‌ها، محصولات، مشتریان و گزارش فروش.",
  },
  twitter: { card: "summary_large_image", title: "داشبورد هوشمند فروشگاه — شهباز تیم" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2f4f7" },
    { media: "(prefers-color-scheme: dark)", color: "#0e1630" },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <AntdRegistry>
          <StoreProvider>
            <ThemeProvider>
              <AntdProvider>{children}</AntdProvider>
            </ThemeProvider>
          </StoreProvider>
        </AntdRegistry>
      </body>
    </html>
  );
}
