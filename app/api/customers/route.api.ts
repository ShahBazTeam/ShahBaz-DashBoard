import { listCustomers } from "@/lib/mock-api/handlers";
import { latency, respond } from "@/lib/server/http";

export async function GET() {
  await latency();
  return respond(listCustomers());
}
