"use client";

import { useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

/**
 * Decorative drifting wrapper (orbs, chips). Content is always visible; the drift only
 * starts inside a no-preference media query and is cleaned up with the scope.
 */
export function Float({
  children,
  className = "",
  x = 18,
  y = 24,
  scale = 1.08,
  duration = 7,
  delay = 0,
}: {
  children?: ReactNode;
  className?: string;
  x?: number;
  y?: number;
  scale?: number;
  duration?: number;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(ref.current, {
          x,
          y,
          scale,
          duration,
          delay,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );
  return (
    <div ref={ref} aria-hidden={children ? undefined : true} className={className}>
      {children}
    </div>
  );
}
