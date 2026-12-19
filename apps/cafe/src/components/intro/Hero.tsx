"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useReducedMotion } from "@demos/ui/motion";
import { cafe } from "@/content/cafe";
import { directionsHref } from "@/lib/links";
import { OrderButton } from "@/components/ui/Buttons";
import { Motes } from "./Motes";
import { TitleSequence } from "./TitleSequence";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();

  // Footage: play only when motion is allowed and the hero is on screen; fade in once frames exist.
  useEffect(() => {
    const v = video.current;
    const el = root.current;
    if (!v || !el) return;
    if (reduced) {
      v.pause();
      return;
    }
    const ready = () => el.classList.add("vid-ready");
    if (v.readyState >= 2) ready();
    else v.addEventListener("loadeddata", ready, { once: true });
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(el);
    return () => {
      v.removeEventListener("loadeddata", ready);
      io.disconnect();
    };
  }, [reduced]);

  useGSAP(
    () => {
      const el = root.current!;
      const q = gsap.utils.selector(el);
      const mm = gsap.matchMedia();

      mm.add({ motion: "(prefers-reduced-motion: no-preference)", wide: "(min-width: 1024px)" }, (ctx) => {
        const { motion, wide } = ctx.conditions as { motion: boolean; wide: boolean };
        if (!motion) return;

        // Slow cinematic push-in on the footage.
        gsap.fromTo(q("[data-push]"), { scale: 1.16 }, { scale: 1.04, duration: 9, ease: "power1.out" });

        /* ---------- Scroll scene */
        if (wide) {
          el.setAttribute("data-pinned", "true");
          const description = q("[data-desc-body]");
          gsap.set(description, { autoAlpha: 0 });
          const st = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: el, start: "top top", end: "+=180%", pin: true, scrub: 0.8, invalidateOnRefresh: true },
          });
          st.to(q("[data-copy]"), { autoAlpha: 0, y: -60, duration: 0.35, ease: "power2.in" }, 0)
            .to(q("[data-cue]"), { autoAlpha: 0, duration: 0.15 }, 0)
            .to(q("[data-grain]"), { autoAlpha: 0, duration: 0.15 }, 0)
            .to(q("[data-scrim]"), { opacity: 0.2, duration: 0.6 }, 0)
            .fromTo(
              q("[data-frame]"),
              { clipPath: "inset(0% 0% 0% 0% round 0px)" },
              { clipPath: "inset(11% 50% 11% 5% round 32px)", duration: 1, ease: "power2.inOut", immediateRender: false },
              0,
            )
            .to(q("[data-media]"), { xPercent: -22.5, duration: 1, ease: "power2.inOut" }, 0)
            .fromTo(q("[data-ring]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, 0.8)
            .from(q("[data-desc-eyebrow]"), { autoAlpha: 0, x: 30, duration: 0.3, ease: "power2.out" }, 0.6)
            .from(q("[data-desc-line]"), { yPercent: 115, duration: 0.45, stagger: 0.09, ease: "power3.out" }, 0.65)
            .set(description, { autoAlpha: 1 }, 0.72)
            .from(q("[data-desc-end]"), { autoAlpha: 0, y: 24, duration: 0.3, stagger: 0.08, ease: "power2.out" }, 1.45)
            .to({}, { duration: 0.35 });
        } else {
          // Phones / tablets: the frame lifts into a rounded card as the hero scrolls away.
          gsap.fromTo(
            q("[data-frame]"),
            { clipPath: "inset(0% 0% 0% 0% round 0px)" },
            {
              clipPath: "inset(3% 3% 6% 3% round 28px)",
              ease: "none",
              immediateRender: false,
              scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 0.5 },
            },
          );
          gsap.to(q("[data-copy]"), { y: -50, autoAlpha: 0.2, ease: "none", scrollTrigger: { trigger: el, start: "35% top", end: "bottom top", scrub: 0.5 } });
          gsap.to(q("[data-grain]"), { autoAlpha: 0, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "20% top", scrub: true } });
        }

        return () => {
          el.removeAttribute("data-pinned");
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const { video: v, poster } = cafe.hero;

  return (
    <>
      <TitleSequence />
      <section
        ref={root}
        id="top"
        aria-labelledby="hero-title"
        className="cine group/h relative h-svh min-h-[36rem] overflow-hidden bg-[#0d0806] text-bean-50"
      >
        {/* Footage frame (clip-path animates on scroll) */}
        <div data-frame className="absolute inset-0 overflow-hidden">
          <div data-media className="absolute inset-0">
            <div data-push className="absolute inset-0">
              <picture>
                <source media="(max-width: 767px)" srcSet={poster.tall} />
                <img src={poster.wide} alt="" fetchPriority="high" decoding="async" className="absolute inset-0 size-full object-cover" />
              </picture>
              <video ref={video} muted loop playsInline preload="auto" aria-hidden tabIndex={-1} className="vid absolute inset-0 size-full object-cover">
                <source media="(max-width: 767px)" src={v.tall} type="video/mp4" />
                <source src={v.wide} type="video/mp4" />
              </video>
            </div>
          </div>
          {/* Grade: vignette, readability scrims, light leak, motes, film grain */}
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(120%_95%_at_62%_38%,transparent_38%,rgba(10,5,3,.78)_100%)]" />
          <div aria-hidden data-scrim className="absolute inset-0 bg-[linear-gradient(to_top,#0d0806_2%,rgba(13,8,6,.72)_32%,transparent_62%),linear-gradient(90deg,rgba(13,8,6,.62),transparent_55%)]" />
          <div aria-hidden className="absolute -right-[10%] -top-[20%] h-[70%] w-[60%] bg-[radial-gradient(closest-side,rgba(255,170,90,.22),transparent)] mix-blend-screen" />
          <Motes className="absolute inset-0 size-full" />
          <div data-grain aria-hidden className="film-grain absolute inset-0" />
        </div>

        {/* Card outline once the frame has slid aside (desktop) */}
        <div aria-hidden data-ring className="pointer-events-none absolute bottom-[11%] left-[5%] top-[11%] hidden w-[45%] rounded-[32px] opacity-0 ring-1 ring-bean-200/25 shadow-[0_60px_120px_-50px_rgba(0,0,0,.95)] group-data-[pinned=true]/h:block" />

        {/* Name, tagline, buttons */}
        <div data-copy className="absolute inset-x-0 bottom-0 z-10 mx-auto max-w-7xl px-5 pb-[calc(6.5rem+env(safe-area-inset-bottom))] sm:px-8 md:pb-14">
          <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.22em] text-bean-200">
            <span aria-hidden className="h-px w-10 bg-bean-300" />
            {cafe.locality} · since {cafe.since}
          </p>
          <h1 id="hero-title" className="wordmark mt-4 text-[clamp(3.5rem,12.5vw,9.25rem)] leading-[0.9] text-bean-50 drop-shadow-[0_10px_40px_rgba(0,0,0,.45)]">
            {cafe.name}
          </h1>
          <p className="mt-4 max-w-md text-xl text-bean-100/90 sm:text-2xl">
            {cafe.tagline}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <OrderButton />
            <a href="#menu" className="inline-flex min-h-14 items-center rounded-full bg-bean-50 px-7 text-[1.05rem] font-semibold text-bean-950 transition-colors hover:bg-white">
              See menu
            </a>
            <a href={directionsHref()} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center px-3 font-semibold text-bean-200 underline decoration-bean-500 underline-offset-4 hover:text-white">
              Get directions
            </a>
          </div>
        </div>

        {/* Scroll cue */}
        <div data-cue aria-hidden className="absolute bottom-14 right-8 z-10 hidden items-center gap-3 text-sm font-semibold uppercase tracking-[0.22em] text-bean-200 lg:flex">
          Scroll
          <span className="cue-line relative block h-12 w-px overflow-hidden bg-bean-200/25" />
        </div>

        {/* Description beside the cup (desktop scroll scene) */}
        <div className="cine-desc absolute inset-y-0 right-0 z-10 hidden w-[45%] items-center pr-[5vw]">
          <IntroCopy variant="pinned" />
        </div>
      </section>

      {/* Same description in normal flow: phones, tablets, reduced motion and no-JS */}
      <section aria-labelledby="intro-flow-h" className="desc-flow bg-[#0d0806] px-5 pb-20 pt-6 text-bean-50 sm:px-8">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[1fr_1.1fr] md:items-center">
          <img
            src={cafe.photos.latte.src}
            width={cafe.photos.latte.w}
            height={cafe.photos.latte.h}
            alt={cafe.photos.latte.alt}
            loading="lazy"
            decoding="async"
            className="aspect-[4/3] w-full rounded-[1.75rem] object-cover ring-1 ring-bean-200/20"
          />
          <IntroCopy variant="flow" />
        </div>
      </section>
    </>
  );
}

function IntroCopy({ variant }: { variant: "pinned" | "flow" }) {
  const t = cafe.intro;
  const pinned = variant === "pinned";
  return (
    <div className="max-w-xl">
      <p data-desc-eyebrow className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.22em] text-bean-300">
        <span aria-hidden className="h-px w-10 bg-bean-400" />
        {t.eyebrow}
      </p>
      <h2 id={pinned ? "intro-pinned-h" : "intro-flow-h"} className="mt-5 text-[clamp(2.4rem,4.4vw,4.4rem)] leading-[0.98] text-bean-50">
        {t.title.map((l) => (
          <span key={l} className="block overflow-hidden pb-[0.06em]">
            <span data-desc-line className="block">
              {l}
            </span>
          </span>
        ))}
      </h2>
      <div data-desc-body className="mt-6 space-y-3 text-lg leading-snug text-bean-100 sm:text-xl">
        {t.lines.map((l) => (
            <p key={l}>{l}</p>
        ))}
      </div>
      <ul data-desc-end className="mt-7 flex flex-wrap gap-2">
        <li className="rounded-full bg-white/[0.07] px-4 py-2 font-semibold text-bean-100 ring-1 ring-white/10">{cafe.facts.seats} seats</li>
        {cafe.facts.wifi && <li className="rounded-full bg-white/[0.07] px-4 py-2 font-semibold text-bean-100 ring-1 ring-white/10">Free Wi-Fi</li>}
        {cafe.facts.outdoor && <li className="rounded-full bg-white/[0.07] px-4 py-2 font-semibold text-bean-100 ring-1 ring-white/10">Outdoor seats</li>}
        <li className="rounded-full bg-white/[0.07] px-4 py-2 font-semibold text-bean-100 ring-1 ring-white/10">Open since {cafe.since}</li>
      </ul>
      <div data-desc-end className="mt-8 flex flex-wrap gap-3">
        <a href="#menu" className="inline-flex min-h-14 items-center rounded-full bg-bean-50 px-7 text-[1.05rem] font-semibold text-bean-950 transition-colors hover:bg-white">
          See the menu
        </a>
        <a href="#story" className="inline-flex min-h-14 items-center rounded-full px-6 text-[1.05rem] font-semibold text-bean-100 ring-1 ring-white/25 transition-colors hover:bg-white/10">
          Our story
        </a>
      </div>
    </div>
  );
}
