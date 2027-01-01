import { customers } from "@/lib/mock-data";
import { json, latency } from "@/lib/server/http";

export async function GET() {
  await latency();
  return json(customers);
}
