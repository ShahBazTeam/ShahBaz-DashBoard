import { products } from "@/lib/mock-data";
import { error, json, latency } from "@/lib/server/http";
import { productPayloadSchema } from "@/lib/validations";
import type { Product } from "@/types";

/** PATCH /api/products/:id — validates and returns the merged product. */
export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  await latency(450);
  const { id } = await params;
  const body: unknown = await request.json().catch(() => null);
  const parsed = productPayloadSchema.safeParse(body);
  if (!parsed.success) return error(422, "اطلاعات محصول معتبر نیست.", parsed.error);
  const existing = products.find((p) => p.id === id);
  const updated: Product = { sold: 0, rating: 5, ...existing, ...parsed.data, id };
  return json(updated);
}
