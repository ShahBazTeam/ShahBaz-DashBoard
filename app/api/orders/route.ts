import type { NextRequest } from "next/server";
import { ORDER_STATUS_ORDER } from "@/lib/constants";
import { orders } from "@/lib/mock-data";
import { json, latency } from "@/lib/server/http";
import { toLatinDigits } from "@/lib/utils";
import type { OrderSortKey, OrderStatus, OrdersResponse, SortDirection } from "@/types";

const SORT_KEYS: OrderSortKey[] = ["date", "total", "customerName"];

/**
 * GET /api/orders?q=&from=YYYY-MM-DD&to=YYYY-MM-DD&status=&sort=date|total|customerName&dir=asc|desc&page=1&pageSize=10
 * Server-side search, filtering, sorting and pagination over the mock dataset.
 */
export async function GET(request: NextRequest) {
  await latency(260);
  const params = request.nextUrl.searchParams;
  const q = toLatinDigits((params.get("q") ?? "").trim().toLowerCase());
  const statusParam = params.get("status") ?? "all";
  const status = (ORDER_STATUS_ORDER as string[]).includes(statusParam) ? (statusParam as OrderStatus) : "all";
  const sortParam = params.get("sort") as OrderSortKey | null;
  const sort: OrderSortKey = sortParam && SORT_KEYS.includes(sortParam) ? sortParam : "date";
  const dir: SortDirection = params.get("dir") === "asc" ? "asc" : "desc";
  const pageSize = Math.min(50, Math.max(1, Number(params.get("pageSize")) || 10));

  const from = params.get("from");
  const to = params.get("to");
  const searched = orders.filter((o) => {
    if (from && o.date.slice(0, 10) < from) return false;
    if (to && o.date.slice(0, 10) > to) return false;
    return !q || o.id.toLowerCase().includes(q) || o.customerName.includes(q) || o.city.includes(q);
  });

  const counts = { all: searched.length } as OrdersResponse["counts"];
  for (const s of ORDER_STATUS_ORDER) counts[s] = 0;
  for (const o of searched) counts[o.status] += 1;

  const filtered = status === "all" ? searched : searched.filter((o) => o.status === status);
  const factor = dir === "asc" ? 1 : -1;
  const sorted = [...filtered].sort((a, b) => {
    if (sort === "total") return (a.total - b.total) * factor;
    if (sort === "customerName") return a.customerName.localeCompare(b.customerName, "fa") * factor;
    return a.date.localeCompare(b.date) * factor;
  });

  const pageCount = Math.max(1, Math.ceil(sorted.length / pageSize));
  const page = Math.min(pageCount, Math.max(1, Number(params.get("page")) || 1));
  const body: OrdersResponse = {
    items: sorted.slice((page - 1) * pageSize, page * pageSize),
    total: sorted.length,
    page,
    pageCount,
    pageSize,
    counts,
  };
  return json(body);
}
