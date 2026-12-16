"use client";

import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { motion } from "motion/react";

/** Connector behind the step cards: horizontal on lg, vertical on mobile. Draws on scroll. */
export function StepsLine() {
  const reduce = useReducedMotionSafe();
  const anim = reduce
    ? { initial: { pathLength: 1 }, animate: { pathLength: 1 } }
    : {
        initial: { pathLength: 0 },
        whileInView: { pathLength: 1 },
        viewport: { once: true, margin: "0px 0px -20% 0px" },
        transition: { duration: 1.4, ease: [0.22, 1, 0.36, 1] as const },
      };
  const common = { stroke: "currentColor", strokeWidth: 3, strokeDasharray: "1 0", vectorEffect: "non-scaling-stroke" as const };
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 text-brand-300">
      <svg className="absolute inset-y-0 left-1/2 hidden h-full w-3 -translate-x-1/2 max-lg:block" viewBox="0 0 2 100" preserveAspectRatio="none">
        <motion.line x1="1" y1="0" x2="1" y2="100" {...common} {...anim} />
      </svg>
      <svg className="absolute inset-x-0 top-1/2 hidden h-3 w-full -translate-y-1/2 lg:block" viewBox="0 0 100 2" preserveAspectRatio="none">
        <motion.line x1="0" y1="1" x2="100" y2="1" {...common} {...anim} />
      </svg>
    </div>
  );
}
