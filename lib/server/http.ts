import { NextResponse } from "next/server";
import type { ZodError } from "zod";
import type { ApiError } from "@/types";

/** Simulated network latency so loading states are visible in the demo. */
export async function latency(ms = 320): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

export function json<T>(data: T, init?: ResponseInit) {
  return NextResponse.json(data, {
    ...init,
    headers: { "Cache-Control": "no-store", ...(init?.headers ?? {}) },
  });
}

export function error(status: number, message: string, zod?: ZodError) {
  const body: ApiError = {
    message,
    issues: zod?.issues.map((i) => ({ path: i.path.join("."), message: i.message })),
  };
  return json(body, { status });
}
