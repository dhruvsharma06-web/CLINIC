"use client";

import { useRef } from "react";
import { useInView } from "@/lib/useInView";

/**
 * Connector behind the step cards: horizontal on lg, vertical on mobile.
 * Draws on scroll via CSS (`.draw-line` in globals.css); fully drawn without JS
 * or under reduced motion.
 */
export function StepsLine() {
  const ref = useRef<HTMLDivElement>(null);
  useInView(ref, "0px 0px -20% 0px");
  const common = {
    stroke: "currentColor",
    strokeWidth: 3,
    pathLength: 1,
    vectorEffect: "non-scaling-stroke" as const,
    className: "draw-line",
  };
  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0 text-brand-300">
      <svg className="absolute inset-y-0 left-1/2 hidden h-full w-3 -translate-x-1/2 max-lg:block" viewBox="0 0 2 100" preserveAspectRatio="none">
        <line x1="1" y1="0" x2="1" y2="100" {...common} />
      </svg>
      <svg className="absolute inset-x-0 top-1/2 hidden h-3 w-full -translate-y-1/2 lg:block" viewBox="0 0 100 2" preserveAspectRatio="none">
        <line x1="0" y1="1" x2="100" y2="1" {...common} />
      </svg>
    </div>
  );
}
