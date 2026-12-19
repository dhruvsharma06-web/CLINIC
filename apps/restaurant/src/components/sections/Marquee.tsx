"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const WORDS = ["Kesar", "Koyla", "Tandoor", "Seekh", "Dum", "Angithi", "Tikka", "Kesar", "Koyla", "Tandoor", "Seekh", "Dum", "Angithi", "Tikka"];

/** Kinetic word strip between hero and menu: two rows drift in opposite directions with the scroll. */
export function Marquee() {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const st = { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.6 };
        gsap.fromTo("[data-row='a']", { xPercent: 0 }, { xPercent: -22, ease: "none", scrollTrigger: st });
        gsap.fromTo("[data-row='b']", { xPercent: -24 }, { xPercent: -2, ease: "none", scrollTrigger: st });
      });
      return () => mm.revert();
    },
    { scope: root },
  );
  return (
    <div ref={root} aria-hidden className="overflow-hidden py-10 sm:py-14">
      <div data-row="a" className="flex w-max gap-10 whitespace-nowrap font-display text-[clamp(3.5rem,9vw,8rem)] leading-none">
        {WORDS.map((w, i) => (
          <span key={i} className={i % 2 ? "outline-text italic" : "text-wine-800"}>
            {w}
          </span>
        ))}
      </div>
      <div data-row="b" className="mt-2 flex w-max gap-10 whitespace-nowrap font-display text-[clamp(3.5rem,9vw,8rem)] leading-none">
        {[...WORDS].reverse().map((w, i) => (
          <span key={i} className={i % 2 ? "text-wine-800" : "outline-text italic"}>
            {w}
          </span>
        ))}
      </div>
    </div>
  );
}
