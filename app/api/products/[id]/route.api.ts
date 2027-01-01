import { updateProduct } from "@/lib/mock-api/handlers";
import { latency, respond } from "@/lib/server/http";

/** PATCH /api/products/:id validates and returns the merged product. */
export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  await latency(450);
  const { id } = await params;
  const body: unknown = await request.json().catch(() => null);
  return respond(updateProduct(id, body));
}
