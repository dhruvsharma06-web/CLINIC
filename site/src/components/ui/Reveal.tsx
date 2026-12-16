"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/**
 * Fade-and-rise on scroll, CSS-driven:
 *  - Hidden state applies only when <html> has the `js` class (set by an inline script
 *    in layout.tsx) AND the user has no reduced-motion preference — so content is never
 *    stuck invisible without JS or for reduced-motion users.
 *  - An IntersectionObserver adds `.in` once the block enters the viewport.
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

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      el.classList.add("in");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            el.classList.add("in");
            io.disconnect();
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const style = { "--rd": `${delay}s`, "--ry": `${y}px` } as CSSProperties;
  return (
    <div ref={ref} className={`reveal ${className}`} style={style}>
      {children}
    </div>
  );
}
