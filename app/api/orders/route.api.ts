import type { NextRequest } from "next/server";
import { listOrders } from "@/lib/mock-api/handlers";
import { latency, respond } from "@/lib/server/http";

/**
 * GET /api/orders?q=&from=YYYY-MM-DD&to=YYYY-MM-DD&status=&sort=date|total|customerName&dir=asc|desc&page=1&pageSize=10
 * Server-side search, filtering, sorting and pagination over the mock dataset.
 */
export async function GET(request: NextRequest) {
  await latency(260);
  return respond(listOrders(Object.fromEntries(request.nextUrl.searchParams)));
}
