import { orders } from "@/lib/mock-data";
import { error, json, latency } from "@/lib/server/http";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  await latency(200);
  const { id } = await params;
  const order = orders.find((o) => o.id === id);
  return order ? json(order) : error(404, `سفارش ${id} پیدا نشد.`);
}
