"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { restaurant } from "@/content/restaurant";
import { ReserveButton, GhostButton, Arrow } from "@/components/ui/Buttons";
import { Embers } from "./Embers";
import { OpenNow } from "./OpenNow";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const v = (i: number) => ({ "--i": i }) as React.CSSProperties;

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  // Pick the right cut (portrait on phones), never under reduced motion or Save-Data.
  useEffect(() => {
    const el = video.current;
    if (!el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const save = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduce || save) return;
    const portrait = matchMedia("(max-aspect-ratio: 4/5)").matches;
    el.src = portrait ? restaurant.hero.videoPortrait : restaurant.hero.video;
    const ready = () => el.classList.add("ready");
    el.addEventListener("loadeddata", ready, { once: true });
    el.play().catch(() => {});
    return () => el.removeEventListener("loadeddata", ready);
  }, []);

  // Remember the first visit so the letterbox intro plays once (read by the inline script in layout).
  useEffect(() => {
    const t = setTimeout(() => {
      try {
        localStorage.setItem("rs-intro", "1");
      } catch {}
    }, 3600);
    return () => clearTimeout(t);
  }, []);

  // Scroll exit: the copy drifts up and dims while the fire pushes in.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.5 };
        gsap.to("[data-media]", { scale: 1.12, yPercent: 8, ease: "none", scrollTrigger: st });
        gsap.to("[data-copy]", { yPercent: -18, opacity: 0.15, ease: "none", scrollTrigger: st });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const skip = () => {
    document.documentElement.classList.add("intro-seen");
    try {
      localStorage.setItem("rs-intro", "1");
    } catch {}
  };

  return (
    <section ref={root} id="top" aria-labelledby="hero-h" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-black">
      {/* Media plane: poster is the LCP image; the video fades in over it. */}
      <div data-media className="absolute inset-0 -z-10">
        <div className="hero-media absolute inset-0">
          <picture>
            <source media="(max-aspect-ratio: 4/5)" srcSet={restaurant.hero.posterPortrait} />
            <img src={restaurant.hero.poster} alt={restaurant.hero.alt} width={1280} height={720} fetchPriority="high" decoding="async" className="absolute inset-0 size-full object-cover object-[50%_60%]" />
          </picture>
          <video ref={video} muted playsInline autoPlay loop preload="metadata" poster={restaurant.hero.poster} aria-hidden className="hero-video absolute inset-0 size-full object-cover object-[50%_60%]" />
        </div>
      </div>
      <Embers className="-z-10 mix-blend-screen" />

      {/* Grade: vignette + bottom and left scrims keep the type readable. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(120%_90%_at_60%_40%,transparent_35%,rgba(10,2,5,.75)_100%)]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_top,#17060c_0%,rgba(23,6,12,.86)_24%,rgba(23,6,12,.25)_58%,rgba(23,6,12,.35)_100%)]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 hidden bg-[linear-gradient(to_right,rgba(23,6,12,.7),transparent_55%)] md:block" />
      <div aria-hidden className="intro-veil absolute inset-0 z-20 bg-black" />

      {/* First-visit letterbox + title card (CSS shows these only for JS + motion-OK first visits). */}
      <div aria-hidden className="lb lb-top" />
      <div aria-hidden className="lb lb-bot" />
      <div aria-hidden className="intro-cap pointer-events-none absolute inset-0 z-30 flex-col items-center justify-center gap-3 text-center">
        <span className="font-display text-[clamp(1.4rem,3vw,2.2rem)] italic text-wine-100">{restaurant.meaning}</span>
        <span className="text-sm font-medium tracking-[0.3em] text-wine-300">POWAI · MUMBAI · {restaurant.since}</span>
      </div>
      <button type="button" onClick={skip} className="intro-skip absolute bottom-[3svh] right-4 z-40 min-h-11 items-center rounded-full px-5 font-semibold text-wine-100 ring-1 ring-wine-50/30 hover:bg-wine-50/10 sm:right-8">
        Skip intro
      </button>

      <div data-copy className="mx-auto mt-auto w-full max-w-[90rem] px-5 pb-32 pt-36 sm:px-10 sm:pb-16 lg:pb-20">
        <p className="fade-in flex flex-wrap items-center gap-x-3 text-[1.05rem] font-medium text-wine-100" style={v(0)}>
          {restaurant.cuisine} · {restaurant.locality}, since {restaurant.since}
        </p>
        <h1 id="hero-h" className="mt-4 text-[clamp(5.4rem,15vw,13.5rem)] font-medium leading-[0.82] tracking-[-0.035em]">
          <span className="block overflow-hidden pb-[0.06em]">
            <span className="rise block" style={v(1)}>Kesar</span>
          </span>
          <span className="block overflow-hidden pb-[0.08em]">
            <span className="rise block pl-[0.5em] sm:pl-[1.1em]" style={v(2)}>
              <span className="italic text-wine-300">&amp;</span> Koyla
            </span>
          </span>
        </h1>
        <div className="mt-6 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="fade-in max-w-md text-xl leading-snug text-wine-50 sm:text-[1.35rem]" style={v(3)}>
              {restaurant.tagline} A North-Indian grill, plated for the evening.
            </p>
            <div className="fade-in mt-8 flex flex-wrap items-center gap-3" style={v(4)}>
              <ReserveButton />
              <GhostButton href="#menu">
                See the menu <Arrow />
              </GhostButton>
            </div>
          </div>
          <div className="fade-in flex items-center gap-5" style={v(5)}>
            <OpenNow className="bg-black/35 ring-1 ring-wine-50/15 backdrop-blur-md" />
            <a href="#signature" className="hidden min-h-11 items-center gap-3 text-[0.95rem] font-medium text-wine-100 lg:inline-flex" aria-label="Scroll to signature dishes">
              <span className="relative block h-10 w-6 overflow-hidden rounded-full ring-1 ring-wine-50/40">
                <span className="cue-dot absolute left-1/2 top-2 block size-1.5 -translate-x-1/2 rounded-full bg-wine-50" />
              </span>
              Scroll
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
