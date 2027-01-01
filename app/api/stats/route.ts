import { dailySales, kpis, orders, salesByCity, topProducts } from "@/lib/mock-data";
import { json, latency } from "@/lib/server/http";
import type { DashboardStats } from "@/types";

export async function GET() {
  await latency();
  const body: DashboardStats = {
    kpis,
    dailySales,
    topProducts,
    salesByCity,
    recentOrders: orders.slice(0, 6),
    openOrders: orders.filter((o) => o.status === "pending" || o.status === "processing").length,
  };
  return json(body);
}
