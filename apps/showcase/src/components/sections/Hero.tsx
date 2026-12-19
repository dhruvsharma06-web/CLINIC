"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { site } from "@/content/site";
import { WhatsAppButton, SecondaryButton } from "@/components/ui/Buttons";
import { PhoneFrame } from "@demos/ui/PhoneFrame";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Fan of three real demo screens: left, centre (front), right. */
const PHONES = (["restaurant", "cafe", "salon"] as const).map((id) => site.demos.find((d) => d.id === id)!).filter((d) => d.shot);
const FAN = [
  { wrap: "z-0 w-[33%] max-w-[13rem] -rotate-[9deg] translate-y-10", depth: 18 },
  { wrap: "z-10 -mx-[5%] w-[40%] max-w-[16rem]", depth: 34 },
  { wrap: "z-0 w-[33%] max-w-[13rem] rotate-[9deg] translate-y-10", depth: 18 },
];

/**
 * Intro (from the portfolio): dark screen, a line sweeps and a counter runs to 100,
 * then lifts away; the headline rises word by word. First visit per tab only.
 * Phones float and drift apart on scroll.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const html = document.documentElement;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const play = !html.classList.contains("intro-seen");
        const words = q("[data-word]");
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        if (play) {
          const counter = { v: 0 };
          const num = q("[data-count]")[0];
          tl.to(q("[data-intro-line]"), { scaleX: 1, duration: 1.4, ease: "power2.inOut" }, 0)
            .to(counter, { v: 100, duration: 1.4, ease: "power2.inOut", onUpdate: () => num && (num.textContent = String(Math.round(counter.v))) }, 0)
            .to(q("[data-intro]"), { yPercent: -100, duration: 0.9, ease: "expo.inOut" }, 1.5)
            .add(() => {
              try {
                sessionStorage.setItem("ds-intro", "1");
              } catch {}
            });
        }
        tl.from(words, { yPercent: 110, duration: 0.9, stagger: 0.06 }, play ? 1.75 : 0.1)
          .from(q("[data-sub]"), { autoAlpha: 0, y: 20, duration: 0.7, stagger: 0.08 }, "-=0.5")
          .from(q("[data-phone]"), { autoAlpha: 0, y: 80, rotate: 0, duration: 1.1, stagger: 0.12 }, "-=0.8");

        // Idle float + scroll drift.
        q("[data-phone]").forEach((p, i) => {
          gsap.to(p, { y: i % 2 ? 14 : -14, duration: 3 + i * 0.4, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 2 });
        });
        gsap.to(q("[data-phones]"), {
          yPercent: -12,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });

        // Mouse parallax: each phone drifts by its depth, the light follows the pointer.
        const movers = q("[data-par]").map((el) => {
          const d = Number((el as HTMLElement).dataset.par);
          return { d, x: gsap.quickTo(el, "x", { duration: 0.9, ease: "power3.out" }), y: gsap.quickTo(el, "y", { duration: 0.9, ease: "power3.out" }) };
        });
        const glow = q("[data-glow]")[0] as HTMLElement | undefined;
        const onMove = (e: PointerEvent) => {
          if (e.pointerType !== "mouse" || !root.current) return;
          const r = root.current.getBoundingClientRect();
          const nx = (e.clientX - r.left) / r.width - 0.5;
          const ny = (e.clientY - r.top) / r.height - 0.5;
          movers.forEach((m) => (m.x(nx * m.d), m.y(ny * m.d * 0.6)));
          glow?.style.setProperty("--mx", `${(nx + 0.5) * 100}%`);
          glow?.style.setProperty("--my", `${(ny + 0.5) * 100}%`);
        };
        const el = root.current;
        el?.addEventListener("pointermove", onMove);
        return () => el?.removeEventListener("pointermove", onMove);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const words = site.tagline.split(" ");

  return (
    <section ref={root} id="top" aria-labelledby="hero-title" className="relative overflow-hidden bg-v-950 px-4 pb-20 pt-32 text-white sm:px-8 lg:min-h-svh lg:pb-28 lg:pt-40">
      {/* Intro curtain */}
      <div data-intro aria-hidden className="intro fixed inset-0 z-[200] bg-v-950">
        <div data-intro-line className="absolute inset-x-6 bottom-24 h-0.5 origin-left scale-x-0 bg-v-300 sm:inset-x-12" />
        <p data-count className="display absolute bottom-6 right-6 text-7xl text-white tabular-nums sm:right-12 sm:text-8xl">
          0
        </p>
        <p className="absolute bottom-8 left-6 font-semibold text-v-300 sm:left-12">{site.owner}</p>
      </div>

      {/* Soft violet light, plus a spotlight that follows a mouse */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_60%_at_78%_40%,rgba(117,82,234,.45),transparent_70%),radial-gradient(40%_40%_at_10%_90%,rgba(95,55,208,.35),transparent_70%)]" />
      <div data-glow aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(500px_circle_at_var(--mx,75%)_var(--my,45%),rgba(185,169,255,.16),transparent_60%)]" />
      <div aria-hidden className="film-grain absolute inset-0" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <h1 id="hero-title" className="text-[clamp(2.9rem,6.4vw,6.2rem)] leading-[0.9]">
            <span className="sr-only">{site.tagline}</span>
            <span aria-hidden>
              {words.map((w, i) => (
                <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                  <span data-word className={`inline-block ${w === "customers" ? "text-v-300" : ""}`}>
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
            <WhatsAppButton />
          </div>
          <dl data-sub className="mt-12 grid max-w-md grid-cols-3 gap-3">
            {[
              ["3", "days to preview"],
              ["7", "days to live"],
              ["21", "styles to pick"],
            ].map(([n, l]) => (
              <div key={l} className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                <dt className="sr-only">{l}</dt>
                <dd>
                  <span className="display block text-4xl text-white sm:text-5xl">{n}</span>
                  <span className="mt-1 block text-sm text-v-300">{l}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div data-phones className="relative mx-auto flex w-full max-w-xl items-start justify-center lg:max-w-none">
          {PHONES.map((d, i) => (
            <div key={d.id} data-phone className={`relative ${FAN[i].wrap}`}>
              <div data-par={FAN[i].depth}>
                <PhoneFrame label={`${d.type} demo: ${d.name}`}>
                  <Image src={d.shot!} alt="" fill sizes="260px" className="object-cover object-top" priority={i === 1} />
                </PhoneFrame>
                <p className="mt-4 text-center text-sm font-semibold text-v-300">{d.type}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
