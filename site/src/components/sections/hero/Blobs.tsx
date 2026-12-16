"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

/** Large blurred teal blobs drifting slowly behind the hero. Static under reduced motion. */
export function Blobs() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>(".blob").forEach((el, i) => {
          gsap.to(el, {
            x: i % 2 ? -70 : 80,
            y: i === 1 ? 60 : -50,
            scale: 1.15,
            duration: 14 + i * 4,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="blob absolute -left-24 -top-20 size-[22rem] rounded-full bg-brand-300/50 blur-3xl sm:size-[30rem]" />
      <div className="blob absolute -right-28 top-1/3 size-[20rem] rounded-full bg-brand-400/30 blur-3xl sm:size-[28rem]" />
      <div className="blob absolute -bottom-32 left-1/4 size-[18rem] rounded-full bg-brand-200/70 blur-3xl sm:size-[26rem]" />
    </div>
  );
}
