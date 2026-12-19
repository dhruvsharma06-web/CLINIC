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

/** Starts at the first scroll event and ends once scroll motion has settled. */
export function observeScrollActivity(onChange: (scrolling: boolean) => void) {
  let scrolling = false;
  let idleTimer = 0;
  const onScroll = () => {
    if (!scrolling) {
      scrolling = true;
      onChange(true);
    }
    window.clearTimeout(idleTimer);
    idleTimer = window.setTimeout(() => {
      scrolling = false;
      onChange(false);
    }, 180);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  return () => {
    window.clearTimeout(idleTimer);
    window.removeEventListener("scroll", onScroll);
  };
}

/** Shared easing (from the portfolio). */
export const EASE_OUT = [0.23, 1, 0.32, 1] as const;
export const EASE_IN_OUT = [0.77, 0, 0.175, 1] as const;
