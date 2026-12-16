"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

/** Counts 0 → value on mount. Renders the final value directly under reduced motion / no JS. */
export function CountUp({ value, className }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const node = ref.current?.firstChild;
      if (!node) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const o = { v: 0 };
        node.nodeValue = "0";
        gsap.to(o, {
          v: value,
          duration: 1.6,
          ease: "power2.out",
          onUpdate: () => {
            node.nodeValue = String(Math.round(o.v));
          },
        });
      });
    },
    { scope: ref, dependencies: [value] },
  );

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}
