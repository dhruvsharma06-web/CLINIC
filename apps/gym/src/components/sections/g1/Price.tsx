"use client";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { inr } from "@/content/gym";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Price that rolls up to its value on view. Final value is the server-rendered text. */
export function Price({ value, className = "" }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const el = ref.current;
        if (!el) return;
        const o = { v: 0 };
        gsap.to(o, {
          v: value,
          duration: 1.2,
          ease: "power3.out",
          paused: false,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
          onStart: () => { el.textContent = inr(0); },
          onUpdate: () => { el.textContent = inr(Math.round(o.v)); },
          onComplete: () => { el.textContent = inr(value); },
        });
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [value] },
  );
  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {inr(value)}
    </span>
  );
}
