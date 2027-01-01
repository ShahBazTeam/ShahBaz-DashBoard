import { getStats } from "@/lib/mock-api/handlers";
import { latency, respond } from "@/lib/server/http";

/** GET /api/stats. Route files end in `.api.ts` so the static GitHub Pages build (see next.config.ts) leaves them out. */
export async function GET() {
  await latency();
  return respond(getStats());
}
