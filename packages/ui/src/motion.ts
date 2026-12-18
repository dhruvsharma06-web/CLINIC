"use client";
import { useSyncExternalStore } from "react";

const RM = "(prefers-reduced-motion: reduce)";
const sub = (cb: () => void) => {
  const m = window.matchMedia(RM);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};
/** true when the visitor asked for reduced motion. Server render assumes motion is fine. */
export function useReducedMotion() {
  return useSyncExternalStore(sub, () => window.matchMedia(RM).matches, () => false);
}
/** Shared easing (from the portfolio). */
export const EASE_OUT = [0.23, 1, 0.32, 1] as const;
export const EASE_IN_OUT = [0.77, 0, 0.175, 1] as const;
