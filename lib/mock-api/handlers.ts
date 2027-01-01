import { ORDER_STATUS_ORDER } from "@/lib/constants";
import { customers, dailySales, kpis, orders, products, salesByCity, topProducts } from "@/lib/mock-data";
import { toLatinDigits } from "@/lib/utils";
import { productPayloadSchema } from "@/lib/validations";
import type { ApiError, CustomerDetailResponse, DashboardStats, OrderSortKey, OrderStatus, OrdersResponse, Product, SortDirection } from "@/types";

/**
 * The mock API as plain functions. Both transports use them:
 * - `app/api/*` route handlers (the normal server build), and
 * - the client-side mock baseQuery (the static GitHub Pages build, which has no server).
 */
export type MockResult<T> = { status: number; data: T | ApiError };

type Params = Record<string, string | number | undefined | null>;

const ok = <T>(data: T, status = 200): MockResult<T> => ({ status, data });
const fail = (status: number, message: string, issues?: ApiError["issues"]): MockResult<never> => ({ status, data: { message, issues } });

const SORT_KEYS: OrderSortKey[] = ["date", "total", "customerName"];

function str(params: Params, key: string): string | null {
  const v = params[key];
  return v === undefined || v === null || v === "" ? null : String(v);
}

function newId(): string {
  const uuid = typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : Math.random().toString(16).slice(2);
  return `p-${uuid.replace(/-/g, "").slice(0, 8)}`;
}

export function getStats(): MockResult<DashboardStats> {
  return ok({
    kpis,
    dailySales,
    topProducts,
    salesByCity,
    recentOrders: orders.slice(0, 6),
    openOrders: orders.filter((o) => o.status === "pending" || o.status === "processing").length,
  });
}

/** Search, filter, sort and paginate orders. Same query contract as GET /api/orders. */
export function listOrders(params: Params): MockResult<OrdersResponse> {
  const q = toLatinDigits((str(params, "q") ?? "").trim().toLowerCase());
  const statusParam = str(params, "status") ?? "all";
  const status = (ORDER_STATUS_ORDER as string[]).includes(statusParam) ? (statusParam as OrderStatus) : "all";
  const sortParam = str(params, "sort") as OrderSortKey | null;
  const sort: OrderSortKey = sortParam && SORT_KEYS.includes(sortParam) ? sortParam : "date";
  const dir: SortDirection = str(params, "dir") === "asc" ? "asc" : "desc";
  const pageSize = Math.min(50, Math.max(1, Number(str(params, "pageSize")) || 10));

  const from = str(params, "from");
  const to = str(params, "to");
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
  const page = Math.min(pageCount, Math.max(1, Number(str(params, "page")) || 1));
  return ok({
    items: sorted.slice((page - 1) * pageSize, page * pageSize),
    total: sorted.length,
    page,
    pageCount,
    pageSize,
    counts,
  });
}

export function getOrder(id: string) {
  const order = orders.find((o) => o.id === id);
  return order ? ok(order) : fail(404, `سفارش ${id} پیدا نشد.`);
}

export function listProducts(): MockResult<Product[]> {
  return ok(products);
}

/** Validates with the same zod schema as the client form. Nothing is persisted; the RTK Query cache holds the result. */
export function createProduct(body: unknown): MockResult<Product> {
  const parsed = productPayloadSchema.safeParse(body);
  if (!parsed.success) return fail(422, "اطلاعات محصول معتبر نیست.", parsed.error.issues.map((i) => ({ path: i.path.join("."), message: i.message })));
  return ok({ ...parsed.data, id: newId(), sold: 0, rating: 5 }, 201);
}

export function updateProduct(id: string, body: unknown): MockResult<Product> {
  const parsed = productPayloadSchema.safeParse(body);
  if (!parsed.success) return fail(422, "اطلاعات محصول معتبر نیست.", parsed.error.issues.map((i) => ({ path: i.path.join("."), message: i.message })));
  const existing = products.find((p) => p.id === id);
  return ok({ sold: 0, rating: 5, ...existing, ...parsed.data, id });
}

export function listCustomers() {
  return ok(customers);
}

export function getCustomer(id: string): MockResult<CustomerDetailResponse> {
  const customer = customers.find((c) => c.id === id);
  if (!customer) return fail(404, "مشتری پیدا نشد.");
  return ok({ customer, recentOrders: orders.filter((o) => o.customerId === id).slice(0, 4) });
}

/** Simulated network latency so loading states stay visible in the demo. */
export async function latency(ms = 320): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Routes a REST-style request to a handler. Used by the static build's client-side baseQuery.
 * Paths are relative to `/api`, e.g. `orders`, `products/p-1`, `customers/c-3`.
 */
export async function dispatchMock(method: string, path: string, params: Params, body: unknown): Promise<MockResult<unknown>> {
  const [resource, id] = path.replace(/^\/+|\/+$/g, "").split("/");
  const m = method.toUpperCase();
  if (resource === "stats" && m === "GET") return (await latency(), getStats());
  if (resource === "orders" && m === "GET") return id ? (await latency(200), getOrder(id)) : (await latency(260), listOrders(params));
  if (resource === "products") {
    if (m === "GET" && !id) return (await latency(), listProducts());
    if (m === "POST" && !id) return (await latency(450), createProduct(body));
    if (m === "PATCH" && id) return (await latency(450), updateProduct(id, body));
  }
  if (resource === "customers" && m === "GET") return id ? (await latency(220), getCustomer(id)) : (await latency(), listCustomers());
  return fail(404, `مسیر ${m} /api/${path} در نسخه نمایشی وجود ندارد.`);
}
