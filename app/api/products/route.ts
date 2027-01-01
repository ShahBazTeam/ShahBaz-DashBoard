import { products } from "@/lib/mock-data";
import { error, json, latency } from "@/lib/server/http";
import { productPayloadSchema } from "@/lib/validations";
import type { Product } from "@/types";

export async function GET() {
  await latency();
  return json(products);
}

/** POST /api/products — validates with the same zod schema as the client form. */
export async function POST(request: Request) {
  await latency(450);
  const body: unknown = await request.json().catch(() => null);
  const parsed = productPayloadSchema.safeParse(body);
  if (!parsed.success) return error(422, "اطلاعات محصول معتبر نیست.", parsed.error);
  const created: Product = { ...parsed.data, id: `p-${crypto.randomUUID().slice(0, 8)}`, sold: 0, rating: 5 };
  // Demo API: nothing is persisted; the client cache (RTK Query) holds the new product.
  return json(created, { status: 201 });
}
