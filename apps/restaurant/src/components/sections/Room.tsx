"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { restaurant } from "@/content/restaurant";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@demos/ui/Reveal";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** The room: masonry of stills, each photo drifting inside its frame as you scroll. */
export function Room() {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-par]").forEach((img, i) => {
          const amt = 6 + (i % 3) * 3;
          gsap.fromTo(img, { yPercent: -amt }, { yPercent: amt, ease: "none", scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <Section id="room" title={<>The <span className="italic text-wine-300">room</span></>} lead="Brass lanterns, low light, candles on every table and a fire you can see from your seat.">
      <div ref={root} className="columns-1 gap-4 sm:columns-2 lg:columns-3 lg:gap-5">
        {restaurant.room.map((r, i) => (
          <Reveal key={r.src} delay={(i % 3) * 0.08} className="mb-4 break-inside-avoid lg:mb-5">
            <figure className="relative overflow-hidden rounded-[1.5rem] bg-wine-900" style={{ aspectRatio: `${r.w} / ${r.h}` }}>
              <img data-par src={r.src} alt={r.alt} width={r.w} height={r.h} loading="lazy" decoding="async" className="absolute inset-x-0 -top-[12%] h-[124%] w-full max-w-none object-cover" />
              <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgba(14,3,7,.75),transparent_45%)]" />
              <figcaption className="absolute bottom-0 left-0 p-4 font-display text-2xl italic text-wine-50 sm:p-5">{r.caption}</figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
