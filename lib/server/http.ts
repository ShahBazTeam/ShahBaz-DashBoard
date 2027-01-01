import { NextResponse } from "next/server";
import type { MockResult } from "@/lib/mock-api/handlers";

export { latency } from "@/lib/mock-api/handlers";

export function json<T>(data: T, init?: ResponseInit) {
  return NextResponse.json(data, {
    ...init,
    headers: { "Cache-Control": "no-store", ...(init?.headers ?? {}) },
  });
}

/** Turns a shared mock handler result into a JSON response with its status. */
export function respond<T>(result: MockResult<T>) {
  return json(result.data, { status: result.status });
}
