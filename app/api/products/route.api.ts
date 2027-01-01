import { createProduct, listProducts } from "@/lib/mock-api/handlers";
import { latency, respond } from "@/lib/server/http";

export async function GET() {
  await latency();
  return respond(listProducts());
}

/** POST /api/products validates with the same zod schema as the client form. */
export async function POST(request: Request) {
  await latency(450);
  const body: unknown = await request.json().catch(() => null);
  return respond(createProduct(body));
}
