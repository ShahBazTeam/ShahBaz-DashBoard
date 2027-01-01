import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Panel } from "@/components/ui/panel";
import { OrderSteps } from "@/features/orders/order-steps";
import { OrderSummary } from "@/features/orders/order-summary";
import { ORDER_STATUS_LABELS } from "@/lib/constants";
import { orders } from "@/lib/mock-data";
import { formatDateTime, formatToman } from "@/lib/utils";

/**
 * Server Component, rendered on the server (SSG for recent orders, on-demand SSR for the rest).
 * The static GitHub Pages build has no server, so it pre-renders every order instead.
 * Reads the same data source as GET /api/orders/:id directly, avoiding a network hop.
 */
type Params = { params: Promise<{ id: string }> };

// dynamicParams is left at its default (true): the server build renders unlisted orders on demand.
// It is not written out because `output: "export"` rejects an explicit `dynamicParams = true`.

export function generateStaticParams() {
  const list = process.env.NEXT_PUBLIC_DEPLOY_TARGET === "pages" ? orders : orders.slice(0, 20);
  return list.map((o) => ({ id: o.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const order = orders.find((o) => o.id === id);
  if (!order) return { title: "سفارش پیدا نشد" };
  return {
    title: `سفارش ${order.id}`,
    description: `سفارش ${order.customerName} از ${order.city} به مبلغ ${formatToman(order.total)}، وضعیت: ${ORDER_STATUS_LABELS[order.status]}`,
  };
}

export default async function OrderPage({ params }: Params) {
  const { id } = await params;
  const order = orders.find((o) => o.id === id);
  if (!order) notFound();

  return (
    <div className="mx-auto max-w-3xl">
      <Link href="/dashboard/orders" className="focus-ring mb-4 inline-flex items-center gap-1.5 rounded-lg text-sm font-semibold text-brand-700 hover:underline dark:text-brand-200">
        <ArrowRight className="size-4" aria-hidden />
        بازگشت به سفارش‌ها
      </Link>
      <h1 className="text-page font-extrabold tracking-tight">
        سفارش <span dir="ltr">{order.id}</span>
      </h1>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">ثبت‌شده در {formatDateTime(order.date)}</p>
      <Panel className="mt-6 space-y-8 p-5 sm:p-7">
        <OrderSteps status={order.status} />
        <OrderSummary order={order} />
      </Panel>
    </div>
  );
}
