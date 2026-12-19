"use client";
import { useSyncExternalStore } from "react";

const minute = () => Math.floor(Date.now() / 60000);
const sub = (cb: () => void) => {
  const t = setInterval(cb, 30000);
  return () => clearInterval(t);
};
/** Current time, refreshed each minute. null on the server and first paint (no hydration mismatch). */
export function useNow(): Date | null {
  const m = useSyncExternalStore(sub, minute, () => null);
  return m === null ? null : new Date(m * 60000);
}
