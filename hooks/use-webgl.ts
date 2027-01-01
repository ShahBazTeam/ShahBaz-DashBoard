import { useSyncExternalStore } from "react";

let cached: boolean | null = null;

function detect(): boolean {
  if (cached !== null) return cached;
  try {
    const canvas = document.createElement("canvas");
    cached = !!(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    cached = false;
  }
  return cached;
}

const noop = () => () => {};

/** null on the server / before hydration, then whether WebGL is available. */
export function useWebGL(): boolean | null {
  return useSyncExternalStore<boolean | null>(noop, detect, () => null);
}
