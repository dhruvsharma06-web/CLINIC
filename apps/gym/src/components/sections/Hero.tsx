"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { gym } from "@/content/gym";
import { TrialButton, SampleTag } from "@/components/ui/Buttons";
import { useReducedMotion } from "@demos/ui/motion";
import { Sparks } from "./Sparks";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const LINES = [
  { t: "Forge", cls: "text-em-50", shift: -9 },
  { t: "your", cls: "outline-text", shift: 12 },
  { t: "strength", cls: "bg-gradient-to-r from-em-200 via-em-400 to-em-600 bg-clip-text text-transparent", shift: -6 },
];

const FLASH = ["Lift.", "Sweat.", "Repeat."];

const opens = (hours: string) => {
  const [h, m] = hours.split("-")[0].split(":").map(Number);
  return `${h > 12 ? h - 12 : h}:${String(m).padStart(2, "0")} ${h >= 12 ? "pm" : "am"}`;
};

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  const first = gym.timetable.Mon[0];
  const firstClass = gym.classes.find((c) => c.id === first[1])?.name ?? "";

  // Film: plays only with motion allowed and while on screen; fades in once frames exist.
  useEffect(() => {
    const v = film.current;
    if (!v) return;
    if (reduced) {
      v.pause();
      return;
    }
    const ready = () => v.classList.add("on");
    if (v.readyState >= 2) ready();
    else v.addEventListener("loadeddata", ready, { once: true });
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()));
    io.observe(v);
    return () => {
      v.removeEventListener("loadeddata", ready);
      io.disconnect();
    };
  }, [reduced]);

  // Remember the first visit so the flash intro plays once (read by the inline script in layout).
  useEffect(() => {
    const t = setTimeout(() => {
      try {
        localStorage.setItem("gym-intro", "1");
      } catch {}
    }, 1600);
    return () => clearTimeout(t);
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.6 };
        gsap.utils.toArray<HTMLElement>("[data-shift]").forEach((el) => {
          gsap.to(el, { xPercent: Number(el.dataset.shift), ease: "none", scrollTrigger: st });
        });
        gsap.to("[data-plate]", { rotate: 220, yPercent: 18, ease: "none", scrollTrigger: st });
        gsap.to("[data-strip]", { xPercent: -18, ease: "none", scrollTrigger: st });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const skip = () => document.documentElement.classList.add("intro-seen");

  return (
    <>
    {/* First-visit flash intro: CSS only shows it for JS + motion-OK visitors who haven't seen it. */}
    <div className="gym-intro fixed inset-0 z-[60] items-center justify-center bg-em-950">
      {FLASH.map((w, i) => (
        <span key={w} aria-hidden className="flash display absolute text-[clamp(5rem,24vw,16rem)] text-em-400" style={{ "--i": i } as React.CSSProperties}>
          {w}
        </span>
      ))}
      <button type="button" onClick={skip} className="absolute bottom-8 right-6 min-h-11 rounded-full px-5 font-semibold text-em-200 ring-1 ring-em-700 hover:text-em-50">
        Skip intro
      </button>
    </div>

    <section ref={root} id="top" aria-labelledby="hero-h" className="relative isolate overflow-hidden pt-28 sm:pt-32">
      {/* Ember glow */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_78%_38%,rgba(240,74,18,.35),transparent_70%),radial-gradient(40%_40%_at_10%_90%,rgba(155,41,11,.35),transparent_70%)]" />

      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-8 lg:grid-cols-[1.25fr_1fr] lg:items-center">
        <div>
          <p className="k-in flex flex-wrap items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-em-300" style={{ "--i": 0 } as React.CSSProperties}>
            Strength club · {gym.locality} · since {gym.since}
          </p>
          <h1 id="hero-h" className="mt-5 text-[clamp(4.6rem,19vw,10.5rem)] leading-[0.82]">
            {LINES.map((l, i) => (
              <span key={l.t} className="block overflow-hidden pb-[0.04em]">
                <span data-shift={l.shift} className="block will-change-transform">
                  <span className={`k-in block ${l.cls}`} style={{ "--i": i + 1 } as React.CSSProperties}>
                    {l.t}
                  </span>
                </span>
              </span>
            ))}
          </h1>
          <p className="k-in mt-6 max-w-md text-xl text-em-100" style={{ "--i": 4 } as React.CSSProperties}>
            {gym.tagline} Coaches on the floor, classes all week.
          </p>
          <div className="k-in mt-8 flex flex-wrap items-center gap-3" style={{ "--i": 5 } as React.CSSProperties}>
            <TrialButton>Book a free trial on WhatsApp</TrialButton>
            <a href="#plans" className="inline-flex min-h-14 items-center rounded-full px-7 font-bold uppercase tracking-wider text-em-50 ring-1 ring-em-600 transition-colors hover:bg-em-900">
              See plans
            </a>
          </div>
          <ul className="k-in mt-8 flex flex-wrap gap-2" style={{ "--i": 6 } as React.CSSProperties}>
            <li className="rounded-full bg-em-900/80 px-4 py-2 font-semibold text-em-100 ring-1 ring-em-800">1st session free</li>
            <li className="rounded-full bg-em-900/80 px-4 py-2 font-semibold text-em-100 ring-1 ring-em-800">Opens {opens(gym.hours[1].hours)} weekdays</li>
            {gym.demo && (
              <li>
                <SampleTag>Demo gym · sample data</SampleTag>
              </li>
            )}
          </ul>
        </div>

        <div className="relative mx-auto mb-6 w-[min(80vw,25rem)] lg:mx-0 lg:mb-0 lg:justify-self-end">
          <div className="k-pop relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-em-900 shadow-[0_50px_120px_-40px_rgba(240,74,18,.65)] ring-1 ring-em-700/70">
            <img src={gym.hero.poster} width={720} height={900} alt={gym.hero.alt} fetchPriority="high" decoding="async" className="absolute inset-0 size-full object-cover" />
            <video ref={film} muted loop playsInline preload="metadata" aria-hidden tabIndex={-1} className="hero-vid absolute inset-0 size-full object-cover">
              <source src={gym.hero.video} type="video/mp4" />
            </video>
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-em-950/85 via-em-950/10 to-em-950/30" />
            <Sparks className="absolute inset-0 size-full" />
            <div aria-hidden className="film-grain absolute inset-0" />
            <p className="absolute inset-x-5 bottom-5 flex items-center justify-between gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-em-100">
              <span>{first[0]} · {firstClass}</span>
              <span className="text-em-300">Mon</span>
            </p>
          </div>
          <div data-plate className="k-pop absolute -right-5 -top-7 w-24 sm:-right-10 sm:w-32 lg:top-auto lg:right-auto lg:-bottom-10 lg:-left-16 lg:w-44">
            <Plate />
          </div>
        </div>
      </div>

      {/* Kinetic class strip */}
      <div className="mt-16 border-y border-em-800 bg-em-900/40 py-4 sm:mt-20" aria-hidden>
        <div data-strip className="flex w-max gap-8 whitespace-nowrap font-display text-[clamp(2.4rem,7vw,4.5rem)] font-black uppercase leading-none">
          {[...gym.classes, ...gym.classes, ...gym.classes].map((c, i) => (
            <span key={i} className={i % 2 ? "outline-text" : "text-em-400"}>
              {c.name} <span className="text-em-700">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
    </>
  );
}

/** Weight-plate graphic (SVG): ember rings, "83" hub, branded rim text. */
function Plate() {
  return (
    <svg viewBox="0 0 400 400" className="h-auto w-full drop-shadow-[0_40px_80px_rgba(240,74,18,.45)]" role="img" aria-label={`${gym.name} weight plate illustration`}>
      <defs>
        <radialGradient id="pl-face" cx="38%" cy="32%" r="75%">
          <stop offset="0" stopColor="#3a160b" />
          <stop offset=".6" stopColor="#1d0905" />
          <stop offset="1" stopColor="#0e0402" />
        </radialGradient>
        <linearGradient id="pl-rim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff9468" />
          <stop offset=".5" stopColor="#c8360a" />
          <stop offset="1" stopColor="#5c1a09" />
        </linearGradient>
        <path id="pl-text" d="M200 200 m-148 0 a148 148 0 1 1 296 0 a148 148 0 1 1 -296 0" />
      </defs>
      <circle cx="200" cy="200" r="196" fill="url(#pl-rim)" />
      <circle cx="200" cy="200" r="180" fill="url(#pl-face)" />
      <circle cx="200" cy="200" r="168" fill="none" stroke="#5c1a09" strokeWidth="2" />
      <text fill="#ff9468" fontSize="21" fontWeight="800" letterSpacing="6" style={{ fontFamily: "var(--font-shoulders)" }}>
        <textPath href="#pl-text">FORGE 83 · STRENGTH CLUB · 20 KG · FORGE 83 · STRENGTH CLUB · 20 KG ·</textPath>
      </text>
      <circle cx="200" cy="200" r="128" fill="none" stroke="#2b0d06" strokeWidth="14" />
      {[0, 90, 180, 270].map((a) => (
        <ellipse key={a} cx="200" cy="112" rx="26" ry="14" fill="#0e0402" stroke="#5c1a09" strokeWidth="2" transform={`rotate(${a} 200 200)`} />
      ))}
      <circle cx="200" cy="200" r="66" fill="#2b0d06" stroke="#9b290b" strokeWidth="3" />
      <circle cx="200" cy="200" r="26" fill="#0e0402" stroke="#ff6a33" strokeWidth="4" />
      <text x="200" y="166" textAnchor="middle" fill="#ffe1d4" fontSize="30" fontWeight="900" style={{ fontFamily: "var(--font-shoulders)" }}>
        83
      </text>
      <text x="200" y="252" textAnchor="middle" fill="#ff9468" fontSize="15" fontWeight="800" letterSpacing="3" style={{ fontFamily: "var(--font-shoulders)" }}>
        20 KG
      </text>
    </svg>
  );
}
