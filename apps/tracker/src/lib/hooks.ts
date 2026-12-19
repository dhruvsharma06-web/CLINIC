"use client";

import { useSyncExternalStore } from "react";
import { todayIST } from "./format";

const noop = () => () => {};

/** Today's date in Asia/Kolkata. Empty string during prerender (data views render after hydration anyway). */
export function useToday() {
  return useSyncExternalStore(noop, todayIST, () => "");
}

const subs = new Map<string, (cb: () => void) => () => void>();
function mq(query: string) {
  let s = subs.get(query);
  if (!s) {
    s = (cb: () => void) => {
      const m = window.matchMedia(query);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    };
    subs.set(query, s);
  }
  return s;
}

export function useMedia(query: string, server = false) {
  return useSyncExternalStore(mq(query), () => window.matchMedia(query).matches, () => server);
}

export const useReducedMotion = () => useMedia("(prefers-reduced-motion: reduce)", true);
export const useDesktop = () => useMedia("(min-width: 1024px)");

/** False during prerender and hydration, true after. */
export const useIsClient = () => useSyncExternalStore(noop, () => true, () => false);
