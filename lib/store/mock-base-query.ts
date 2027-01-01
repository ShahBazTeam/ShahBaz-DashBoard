import type { BaseQueryFn, FetchArgs, FetchBaseQueryError } from "@reduxjs/toolkit/query";

/**
 * Client-side stand-in for `fetchBaseQuery` in the static (GitHub Pages) build, where there is
 * no server to answer `app/api/*`. It runs the same handlers in the browser, with the same latency.
 * The handlers and mock data are loaded lazily so they never enter the normal server build's client bundle.
 */
export const mockBaseQuery: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (args) => {
  const { dispatchMock } = await import("@/lib/mock-api/handlers");
  const request: FetchArgs = typeof args === "string" ? { url: args } : args;
  const [path = "", search = ""] = request.url.split("?");
  const params: Record<string, string> = Object.fromEntries(new URLSearchParams(search));
  for (const [key, value] of Object.entries((request.params ?? {}) as Record<string, unknown>)) {
    if (value !== undefined && value !== null) params[key] = String(value);
  }
  const result = await dispatchMock(request.method ?? "GET", path, params, request.body);
  return result.status >= 400 ? { error: { status: result.status, data: result.data } } : { data: result.data };
};
