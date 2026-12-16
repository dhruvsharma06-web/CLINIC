"use client";

import { useEffect, type RefObject } from "react";

/**
 * Adds the class `in` to the element once it scrolls into view (one-shot).
 * CSS decides what `.in` means; hidden states are gated on `html.js` in globals.css
 * so nothing is ever stuck invisible without JavaScript.
 */
export function useInView(ref: RefObject<Element | null>, rootMargin = "0px 0px -12% 0px") {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      el.classList.add("in");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin]);
}
