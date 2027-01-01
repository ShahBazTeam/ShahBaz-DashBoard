import { getCustomer } from "@/lib/mock-api/handlers";
import { latency, respond } from "@/lib/server/http";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  await latency(220);
  const { id } = await params;
  return respond(getCustomer(id));
}
