"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import { useInView } from "@/lib/useInView";

/**
 * Fade-and-rise on scroll, CSS-driven (see `.reveal` in globals.css):
 *  - Hidden state applies only with `html.js` AND no reduced-motion preference,
 *    so content is never stuck invisible without JS or for reduced-motion users.
 *  - useInView adds `.in` once the block enters the viewport.
 * `delay` in seconds — small steps (0.06–0.1) for staggered grids.
 */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useInView(ref);
  const style = { "--rd": `${delay}s`, "--ry": `${y}px` } as CSSProperties;
  return (
    <div ref={ref} className={`reveal ${className}`} style={style}>
      {children}
    </div>
  );
}
