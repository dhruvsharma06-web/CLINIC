"use client";

import { useEffect, useRef } from "react";

/** Current year: build-time value in the HTML, refreshed on the client so it never goes stale. */
export function Year({ fallback }: { fallback: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (ref.current) ref.current.textContent = String(new Date().getFullYear());
  }, []);
  return <span ref={ref}>{fallback}</span>;
}
