"use client";
import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { salon } from "@/content/salon";
import { Title } from "@/components/ui/Section";
import { SampleTag, Arrow } from "@/components/ui/Buttons";
import { Reveal } from "@demos/ui/Reveal";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Scroll-driven gallery: pinned horizontal travel on ≥1024px, native swipe rail below (and for reduced motion). */
export function Lookbook() {
  const root = useRef<HTMLElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const r = rail.current!;
        const t = track.current!;
        r.style.overflowX = "hidden";
        const dist = () => Math.max(0, t.scrollWidth - window.innerWidth);
        const tween = gsap.to(t, {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${dist()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1 },
        });
        gsap.fromTo(bar.current, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${dist()}`, scrub: true, invalidateOnRefresh: true } });
        gsap.utils.toArray<HTMLElement>("[data-lb-img]").forEach((img) => {
          gsap.fromTo(img, { xPercent: 6 }, { xPercent: -6, ease: "none", scrollTrigger: { trigger: img.parentElement, containerAnimation: tween, start: "left right", end: "right left", scrub: true } });
        });
        return () => {
          r.style.overflowX = "";
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="lookbook" aria-labelledby="lookbook-h" className="relative scroll-mt-0 overflow-hidden bg-blush-950 py-24 text-blush-50 sm:py-28 lg:flex lg:min-h-[100dvh] lg:flex-col lg:justify-center lg:pb-10 lg:pt-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <div>
            <Title id="lookbook-h" lines={["The lookbook,", <em key="e">this season</em>]} className="text-[clamp(2.9rem,8.4vw,6.25rem)] lg:text-[clamp(3rem,7.5vh,5.25rem)]" />
            <Reveal delay={0.12}>
              <p className="mt-4 max-w-lg text-lg text-blush-200 sm:text-xl">Looks we love to make. Bring a screenshot, we will make it yours.</p>
            </Reveal>
          </div>
          {salon.demo && <SampleTag dark>Sample looks · stock footage</SampleTag>}
        </div>
      </div>

      <div ref={rail} className="rail mt-12 snap-x snap-mandatory scroll-px-4 overflow-x-auto sm:scroll-px-8 lg:mt-10" tabIndex={0} aria-label="Lookbook gallery, scroll sideways">
        <ul ref={track} className="flex w-max items-start gap-5 px-4 pb-2 sm:gap-7 sm:px-8 lg:gap-10 lg:pl-[max(2rem,calc((100vw_-_80rem)/2_+_2rem))] lg:pr-[8vw]">
          {salon.looks.map((l, i) => (
            <li key={l.id} className={`w-[68vw] max-w-[22rem] shrink-0 snap-start sm:w-[40vw] lg:w-auto lg:max-w-none ${i % 2 ? "lg:mt-10" : ""}`}>
              <figure>
                <div className={`relative aspect-[3/4] overflow-hidden bg-blush-900 lg:w-[33vh] ${i % 2 ? "rounded-[1.5rem]" : "arch arch-34"}`}>
                  <img data-lb-img src={l.img} alt={l.alt} width={l.w} height={l.h} loading="lazy" decoding="async" className="absolute inset-y-0 -left-[8%] h-full w-[116%] max-w-none object-cover" />
                  <span className="absolute bottom-3 left-3 rounded-full bg-blush-950/60 px-3 py-1 text-sm font-medium text-blush-50 backdrop-blur-sm">Sample look</span>
                </div>
                <figcaption className="mt-4 flex items-baseline justify-between gap-3">
                  <span className="font-display text-[1.9rem] leading-none">{l.title}</span>
                  <span className="text-blush-300">{l.tag}</span>
                </figcaption>
              </figure>
            </li>
          ))}
          <li className="flex w-[68vw] max-w-[22rem] shrink-0 snap-start items-center sm:w-[40vw] lg:w-[26rem] lg:self-center">
            <div className="flex flex-col gap-5">
              <p className="font-display text-[2.6rem] leading-[1.02]">
                Your look,
                <br />
                <em>next.</em>
              </p>
              <Link href="/services/#book" className="press inline-flex min-h-14 w-fit items-center gap-2 rounded-full bg-blush-50 px-7 font-semibold text-blush-950 hover:bg-white">
                Plan your visit <Arrow className="size-4" />
              </Link>
            </div>
          </li>
        </ul>
      </div>

      <div aria-hidden className="mx-auto mt-10 hidden w-full max-w-7xl px-8 lg:block">
        <div className="h-px w-full bg-blush-800">
          <div ref={bar} className="h-px origin-left bg-blush-200" />
        </div>
      </div>
    </section>
  );
}
