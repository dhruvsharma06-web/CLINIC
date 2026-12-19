"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { signatures, rupees, items } from "@/content/menu";
import { restaurant } from "@/content/restaurant";
import { VegMark, Spice } from "@/components/ui/Marks";
import { SampleTag, Arrow } from "@/components/ui/Buttons";
import { AddButton } from "@/components/cart/AddButton";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Signature dishes. Desktop (≥1024px, motion OK): the section pins and the row of plates
 * scrubs sideways with the scroll, each photo drifting inside its frame. Everywhere else:
 * a native swipe row with scroll-snap.
 */
export function Signature() {
  const root = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const t = track.current!;
        gsap.set(viewport.current, { overflow: "visible" });
        gsap.set(bar.current, { scaleX: 0 });
        const updateBar = gsap.quickSetter(bar.current, "scaleX");
        const distance = () => Math.max(0, t.scrollWidth - window.innerWidth);
        const tween = gsap.to(t, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: pin.current,
            pin: true,
            start: "top top",
            end: () => `+=${distance()}`,
            scrub: 0.8,
            invalidateOnRefresh: true,
            onUpdate: (s) => updateBar(s.progress),
          },
        });
        t.querySelectorAll<HTMLElement>("[data-card]").forEach((card, i) => {
          const img = card.querySelector("img");
          gsap.fromTo(img, { xPercent: -6 }, { xPercent: 6, ease: "none", scrollTrigger: { trigger: card, containerAnimation: tween, start: "left right", end: "right left", scrub: true } });
          const txt = card.querySelectorAll("[data-txt]");
          const from = { y: 40, opacity: 0, stagger: 0.08, duration: 0.9, ease: "power3.out" };
          // The first plate is already on screen when the pin starts: reveal it on the vertical scroll.
          if (i === 0) gsap.from(txt, { ...from, scrollTrigger: { trigger: pin.current, start: "top 55%" } });
          else gsap.from(txt, { ...from, scrollTrigger: { trigger: card, containerAnimation: tween, start: "left 75%" } });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="signature" aria-labelledby="signature-h" className="scroll-mt-0">
      <div ref={pin} className="flex flex-col justify-center py-20 lg:h-[100svh] lg:overflow-hidden lg:py-0 lg:pt-20">
        <div className="mx-auto flex w-full max-w-[90rem] flex-wrap items-end justify-between gap-x-10 gap-y-5 px-4 sm:px-10">
          <div>
            <h2 id="signature-h" className="text-[clamp(3rem,7.5vw,6.25rem)]">
              Five plates <span className="italic text-wine-300">from the fire</span>
            </h2>
            <p className="mt-4 max-w-lg text-lg text-wine-200 sm:text-xl">What the regulars order first. Each one meets the charcoal before it meets you.</p>
          </div>
          <div className="flex items-center gap-4">
            {restaurant.demo && <SampleTag>Sample prices</SampleTag>}
            <div aria-hidden className="hidden h-[3px] w-40 overflow-hidden rounded-full bg-wine-800 lg:block">
              <div ref={bar} className="h-full origin-left scale-x-0 bg-wine-300" />
            </div>
          </div>
        </div>

        <div ref={viewport} className="no-bar mt-10 snap-x snap-mandatory overflow-x-auto scroll-px-4 lg:mt-12">
          <ul ref={track} className="flex w-max gap-4 px-4 sm:gap-6 sm:px-10 lg:gap-8">
            {signatures.map((d, i) => (
              <li key={d.id} data-card className="w-[84vw] snap-start sm:w-[62vw] lg:w-[min(60vw,62rem)]">
                <article className="zoom relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-[1.75rem] bg-wine-900 sm:aspect-[16/10] lg:aspect-auto lg:h-[calc(100svh-21.5rem)] lg:min-h-[22rem]">
                  <img src={d.signature.img} alt={d.signature.alt} width={1280} height={720} loading="lazy" decoding="async" className="absolute inset-y-0 -left-[8%] -z-10 h-full w-[116%] max-w-none object-cover" />
                  <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(14,3,7,.94)_0%,rgba(14,3,7,.55)_38%,transparent_70%)]" />
                  <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4 p-5 sm:p-8 lg:p-10">
                    <div className="min-w-0 max-w-xl">
                      <p data-txt className="flex flex-wrap items-center gap-x-3 gap-y-2 whitespace-nowrap text-[0.95rem] text-wine-200">
                        <VegMark veg={d.veg} />
                        <span className="tnum hidden sm:inline">No. {i + 1} of {signatures.length}</span>
                        <Spice level={d.spice} />
                        {d.chefPick && <span className="rounded-full bg-wine-50/12 px-2.5 py-0.5 text-sm font-semibold text-wine-50 ring-1 ring-wine-50/20">Chef&apos;s pick</span>}
                      </p>
                      <h3 data-txt className="mt-3 text-[clamp(2.3rem,4.6vw,4.4rem)]">{d.name}</h3>
                      <p data-txt className="mt-2 text-lg text-wine-100">{d.line}</p>
                    </div>
                    <div data-txt className="flex items-center gap-4">
                      <span className="tnum font-display text-4xl">{rupees(d.price)}</span>
                      <AddButton id={d.id} name={d.name} tone="light" />
                    </div>
                  </div>
                </article>
              </li>
            ))}
            <li className="flex w-[70vw] snap-start sm:w-[40vw] lg:w-[26rem]">
              <a href="/menu/" className="card lift group flex w-full flex-col justify-between p-7 sm:p-9">
                <span className="font-display text-[clamp(2.4rem,4vw,3.6rem)] leading-[0.95]">
                  {items.length - signatures.length} more on <span className="italic text-wine-300">the menu</span>
                </span>
                <span className="mt-8 inline-flex min-h-11 items-center gap-3 font-semibold">
                  Open the full menu <Arrow className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
