import { customers, orders } from "@/lib/mock-data";
import { error, json, latency } from "@/lib/server/http";
import type { CustomerDetailResponse } from "@/types";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  await latency(220);
  const { id } = await params;
  const customer = customers.find((c) => c.id === id);
  if (!customer) return error(404, "مشتری پیدا نشد.");
  const body: CustomerDetailResponse = { customer, recentOrders: orders.filter((o) => o.customerId === id).slice(0, 4) };
  return json(body);
}
