"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { site } from "@/content/site";
import { WhatsAppButton, SecondaryButton } from "@/components/ui/Buttons";
import { PhoneFrame } from "@demos/ui/PhoneFrame";
import { LandingFilm, playLandingFilm } from "./LandingFilm";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Fan of three real demo screens: left, centre (front), right. */
const PHONES = (["restaurant", "cafe", "salon"] as const).map((id) => site.demos.find((d) => d.id === id)!).filter((d) => d.shot);
const FAN = [
  { wrap: "z-0 w-[33%] max-w-[13rem] -rotate-[9deg] translate-y-10", depth: 18 },
  { wrap: "z-10 -mx-[5%] w-[40%] max-w-[16rem]", depth: 34 },
  { wrap: "z-0 w-[33%] max-w-[13rem] rotate-[9deg] translate-y-10", depth: 18 },
];

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const film = useRef<HTMLDialogElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      const motion = "(prefers-reduced-motion: no-preference)";
      // Enabling motion later should never interrupt a visit with the intro.
      let intro = matchMedia(motion).matches ? film.current : null;
      mm.add(motion, () => {
        const words = q("[data-word]");
        const tl = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });
        tl.from(words, { yPercent: 110, duration: 0.7, stagger: 0.05 }, 0)
          .from(q("[data-sub]"), { autoAlpha: 0, y: 20, duration: 0.7, stagger: 0.08 }, "-=0.5")
          .from(q("[data-phone]"), { autoAlpha: 0, y: 80, rotate: 0, duration: 1.1, stagger: 0.12 }, "-=0.8");

        // Idle float + scroll drift.
        q("[data-phone]").forEach((p, i) => {
          tl.to(p, { y: i % 2 ? 14 : -14, duration: 3 + i * 0.4, repeat: -1, yoyo: true, ease: "sine.inOut" }, 2);
        });
        gsap.to(q("[data-phones]"), {
          yPercent: -12,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });

        const stopFilm = playLandingFilm(intro, () => tl.play());
        intro = null;
        return () => {
          stopFilm?.();
        };
      });
      // Pointer effects: fine pointers with motion only. Glow is a fixed-size layer moved by transform.
      mm.add("(prefers-reduced-motion: no-preference) and (pointer: fine)", () => {
        // Mouse parallax: each phone drifts by its depth, the light follows the pointer.
        const movers = q("[data-par]").map((el) => {
          const d = Number((el as HTMLElement).dataset.par);
          return { d, x: gsap.quickTo(el, "x", { duration: 0.9, ease: "power3.out" }), y: gsap.quickTo(el, "y", { duration: 0.9, ease: "power3.out" }) };
        });
        const glow = q("[data-glow]")[0];
        const glowX = gsap.quickTo(glow, "x", { duration: 0.35, ease: "power3.out" });
        const glowY = gsap.quickTo(glow, "y", { duration: 0.35, ease: "power3.out" });
        const onMove = (e: PointerEvent) => {
          if (e.pointerType !== "mouse" || !root.current) return;
          const r = root.current.getBoundingClientRect();
          const x = e.clientX - r.left;
          const y = e.clientY - r.top;
          movers.forEach((m) => {
            m.x((x / r.width - 0.5) * m.d);
            m.y((y / r.height - 0.5) * m.d * 0.6);
          });
          glowX(x - r.width * 0.75);
          glowY(y - r.height * 0.45);
        };
        const el = root.current;
        gsap.set(glow, { autoAlpha: 1 });
        el?.addEventListener("pointermove", onMove);
        return () => el?.removeEventListener("pointermove", onMove);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const words = site.tagline.split(" ");

  return (
    <section ref={root} id="top" aria-labelledby="hero-title" className="relative overflow-hidden bg-v-950 px-4 pb-28 pt-32 text-white sm:px-8 lg:min-h-svh lg:pb-28 lg:pt-40">
      <div aria-hidden className="hero-poster absolute inset-0" />
      <div aria-hidden className="hero-scrim absolute inset-0" />
      <LandingFilm ref={film} />

      {/* Soft violet light, plus a spotlight that follows a mouse */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_60%_at_78%_40%,rgba(117,82,234,.45),transparent_70%),radial-gradient(40%_40%_at_10%_90%,rgba(95,55,208,.35),transparent_70%)]" />
      <div data-glow aria-hidden className="pointer-events-none absolute left-[75%] top-[45%] size-[600px] -ml-[300px] -mt-[300px] opacity-0 will-change-transform bg-[radial-gradient(circle_closest-side,rgba(185,169,255,.16),transparent_70%)]" />
      <div aria-hidden className="film-grain absolute inset-0 [--grain:.11]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <h1 id="hero-title" className="text-[clamp(2.9rem,5.35vw,5.4rem)] leading-[0.95]">
            <span className="sr-only">{site.tagline}</span>
            <span aria-hidden>
              {words.map((w, i) => (
                <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                  <span data-word className={`inline-block ${w === "customers" ? "text-v-300 font-normal italic text-[1.12em] tracking-normal" : ""}`} style={w === "customers" ? { fontFamily: "var(--font-accent), serif" } : undefined}>
                    {w}&nbsp;
                  </span>
                </span>
              ))}
            </span>
          </h1>
          <p data-sub className="mt-6 max-w-lg text-xl text-v-200 sm:text-2xl">
            Pick a style. See a free preview in 3 days. Go live in 7.
          </p>
          <div data-sub className="mt-8 flex flex-wrap gap-3">
            <SecondaryButton href="#demos" tone="dark">
              See demos
            </SecondaryButton>
            <WhatsAppButton className="max-md:hidden" />
          </div>
          <dl data-sub className="mt-10 grid max-w-md grid-cols-3 gap-2 sm:mt-12 sm:gap-3">
            {[
              ["3", "days to preview"],
              ["7", "days to live"],
              ["21", "styles to pick"],
            ].map(([n, l]) => (
              <div key={l} className="rounded-2xl bg-white/5 p-3 ring-1 ring-white/10 sm:p-4">
                <dt className="sr-only">{l}</dt>
                <dd>
                  <span className="display block text-3xl text-white sm:text-5xl">{n}</span>
                  <span className="mt-1 block text-[.8rem] leading-tight text-v-300 sm:text-sm">{l}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div data-phones className="relative mx-auto mb-16 flex w-full max-w-xl items-start justify-center lg:max-w-none">
          {PHONES.map((d, i) => (
            <div key={d.id} data-phone className={`relative ${FAN[i].wrap}`}>
              <div data-par={FAN[i].depth}>
                <PhoneFrame label={`${d.type} demo: ${d.name}`}>
                  <Image src={d.shot!} alt="" fill sizes="260px" className="object-cover object-top !top-[7%] !h-[93%]" priority={i === 1} />
                </PhoneFrame>
              </div>
            </div>
          ))}
          <div aria-hidden className="absolute inset-x-0 -bottom-16 z-20 grid grid-cols-3 text-center text-sm font-semibold text-v-300">
            {PHONES.map((d) => (
              <span key={d.id}>{d.type}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
