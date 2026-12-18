"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { signatures, rupees } from "@/content/menu";
import { FoodArt } from "@/components/art/FoodArt";
import { AddButton } from "@/components/cart/AddButton";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const TINTS = ["bg-bean-300", "bg-bean-200", "bg-bean-400", "bg-bean-100", "bg-bean-300", "bg-bean-200"];

/**
 * Signature drinks. Server HTML and mobile / reduced motion: a CSS scroll-snap swipe row.
 * Desktop with motion allowed: the section pins and the row slides sideways as you scroll.
 */
export function SignatureReel() {
  const section = useRef<HTMLElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width:1024px) and (prefers-reduced-motion: no-preference)", () => {
        const t = track.current!;
        const w = wrap.current!;
        gsap.set(w, { minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center" });
        gsap.set(t, { overflowX: "visible", scrollSnapType: "none", paddingInline: 64 });
        const dist = () => Math.max(0, t.scrollWidth - window.innerWidth);
        gsap.to(t, {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: {
            trigger: section.current,
            pin: w,
            scrub: 0.8,
            start: "top top",
            end: () => `+=${dist()}`,
            invalidateOnRefresh: true,
          },
        });
      });
    },
    { scope: section },
  );

  return (
    <section ref={section} id="signature" className="overflow-x-clip bg-bean-900 text-bean-50" aria-labelledby="signature-h">
      <div ref={wrap} className="py-16 sm:py-20">
        <div className="mx-auto w-full max-w-6xl px-5 lg:px-16">
          <h2 id="signature-h" className="text-4xl sm:text-6xl">The ones people come back for</h2>
          <p className="mt-3 max-w-xl text-lg text-bean-200">Six house favourites. Swipe, pick, add.</p>
        </div>
        <ul
          ref={track}
          className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 [scrollbar-width:none]"
          aria-label="Signature drinks"
        >
          {signatures.map((s, i) => (
            <li
              key={s.id}
              className={`flex w-[min(82vw,21rem)] shrink-0 snap-center flex-col rounded-[1.75rem] p-5 text-bean-950 shadow-block ${TINTS[i % TINTS.length]}`}
            >
              <FoodArt art={s.art} className="mx-auto aspect-square w-4/5" />
              <div className="mt-4 flex items-baseline justify-between gap-3">
                <h3 className="text-2xl leading-tight">{s.name}</h3>
                <span className="font-display text-2xl tabular-nums">{rupees(s.price)}</span>
              </div>
              <p className="mt-2 text-base">{s.line}</p>
              <div className="mt-5">
                <AddButton id={s.id} name={s.name} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
