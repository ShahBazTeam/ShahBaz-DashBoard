import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/features/landing/hero";
import styles from "@/features/landing/landing.module.scss";
import { DEMO_NOW, dailySales, orders } from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/**
 * Server Component: the headline, copy and today's numbers are rendered to HTML on
 * the server (good for SEO and first paint); only the 3D stage hydrates on the client.
 */
export default function LandingPage() {
  const todayOrders = dailySales.at(-1)?.orders ?? 0;
  const openOrders = orders.filter((o) => o.status === "pending" || o.status === "processing").length;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "داشبورد هوشمند فروشگاه",
    applicationCategory: "BusinessApplication",
    inLanguage: "fa-IR",
    operatingSystem: "Web",
    creator: { "@type": "Organization", name: "شهباز تیم", url: "https://shahbazteam.ir" },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero todayOrders={todayOrders} openOrders={openOrders} todayLabel={`امروز، ${formatDate(DEMO_NOW.toISOString(), { year: undefined, weekday: "long" })}`} />

      <main id="main-content" className="bg-slate-50 dark:bg-slate-950">
        <section className={styles.section} aria-labelledby="inside-title">
          <h2 id="inside-title" className={styles.sectionTitle}>
            کاری که مدیر فروشگاه هر روز انجام می‌دهد، در سه صفحه
          </h2>
          <div className={styles.columns}>
            <div>
              <h3>سفارش‌ها</h3>
              <p>جستجو با شماره یا نام مشتری، فیلتر وضعیت و بازه تاریخ، و جزئیات هر سفارش در یک کشو؛ بدون ترک جدول.</p>
              <Link href="/dashboard/orders">رفتن به سفارش‌ها</Link>
            </div>
            <div>
              <h3>محصولات</h3>
              <p>افزودن و ویرایش کالا با اعتبارسنجی فارسی، هشدار موجودی رو به اتمام و نمای شبکه‌ای یا فهرستی.</p>
              <Link href="/dashboard/products">رفتن به محصولات</Link>
            </div>
            <div>
              <h3>مشتریان</h3>
              <p>سطح‌بندی مشتریان بر اساس خرید، تاریخچه سفارش‌های اخیر و راه تماس هر مشتری کنار جدول.</p>
              <Link href="/dashboard/customers">رفتن به مشتریان</Link>
            </div>
          </div>
          <p className={styles.stack}>
            ساخته‌شده با <strong>Next.js</strong> و <strong>React</strong>، مدیریت وضعیت با <strong>Redux Toolkit</strong> و RTK Query روی یک REST API نمونه، اجزای داده‌ای با <strong>Ant Design</strong>، و چیدمان با SCSS Modules و Tailwind. همه داده‌ها ساختگی‌اند.
          </p>
        </section>
        <footer className="border-t border-slate-200 px-5 py-6 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
          طراحی و توسعه: تیم شهباز —{" "}
          <a href="https://shahbazteam.ir" target="_blank" rel="noopener noreferrer" dir="ltr" className="focus-ring rounded font-bold text-brand-700 hover:underline dark:text-saffron-400">
            shahbazteam.ir
          </a>
        </footer>
      </main>
    </>
  );
}
