import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** True only on the client after hydration — safe for portals and browser-only APIs. */
export function useMounted(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
