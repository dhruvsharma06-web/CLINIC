"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { cafe } from "@/content/cafe";
import { byId, rupees } from "@/content/menu";
import { directionsHref } from "@/lib/links";
import { PourCup } from "./PourCup";
import { FoodArt } from "@/components/art/FoodArt";
import { AddButton } from "@/components/cart/AddButton";
import { OrderButton } from "@/components/ui/Buttons";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const SEEN = "mm-intro";
const DECK = ["espresso", "cappuccino", "latte", "cold-brew", "mocha"].map((id) => byId.get(id)!);
const DECK_TINTS = ["bg-bean-300", "bg-bean-200", "bg-bean-400", "bg-bean-500", "bg-bean-300"];

/**
 * Landing sequence (brief Part 3):
 *  0–0.5s black + a thin line · 0.5–3s espresso pour, crema glow, steam, logo draws ·
 *  3–5s milk + latte art, name rises letter by letter · 5s+ buttons + nav settle, steam loops.
 * Plays on the first visit only (localStorage), with a Skip intro button.
 * On scroll (desktop, motion allowed) the cup shrinks to the side and five drink cards slide in.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const html = document.documentElement;
      const q = gsap.utils.selector(el);
      const done = () => {
        html.classList.add("intro-done");
        try {
          localStorage.setItem(SEEN, "1");
        } catch {}
      };
      const mm = gsap.matchMedia();

      mm.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          wide: "(min-width: 1024px)",
        },
        (ctx) => {
          const { motion, wide } = ctx.conditions as { motion: boolean; wide: boolean };
          if (!motion) {
            done();
            return;
          }

          /* ---------- Steam loop (always, once motion is allowed) */
          q("[data-steam]").forEach((p, i) => {
            gsap.fromTo(
              p,
              { y: 40, opacity: 0, scale: 0.6 },
              { y: -90 - (i % 3) * 20, x: gsap.utils.random(-16, 16), opacity: 0.22, scale: 1.4, duration: 3.4, repeat: -1, delay: i * 0.42, ease: "sine.out", yoyoEase: false, repeatRefresh: true },
            );
          });

          /* ---------- Intro timeline */
          const play = html.classList.contains("intro-seen") === false;
          const tl = gsap.timeline({ paused: true, defaults: { ease: "power3.out" }, onComplete: done });
          tl.set(q("[data-p='art']"), { scale: 0, transformOrigin: "200px 232px" })
            .set(q("[data-p='milk']"), { opacity: 0 })
            .set(q("[data-p='liquid']"), { scale: 0.45, y: 18, transformOrigin: "200px 232px" })
            .set(q("[data-p='stream']"), { scaleY: 0, opacity: 1, transformOrigin: "200px 40px" })
            .set(q("[data-p='machine']"), { opacity: 1, y: -60 })
            .set(q("[data-ring]"), { strokeDashoffset: 340 })
            .set(q("[data-char]"), { yPercent: 115 })
            .set(q("[data-settle]"), { autoAlpha: 0, y: 24 })
            .set(q("[data-cup]"), { autoAlpha: 0, scale: 0.92 })
            .set(q("[data-line]"), { scaleY: 0, autoAlpha: 1 })
            // 0–0.5s: black, a thin line fades in at the centre
            .to(q("[data-line]"), { scaleY: 1, duration: 0.5, ease: "power2.inOut" }, 0)
            // 0.5–3s: the pour
            .to(q("[data-line]"), { autoAlpha: 0, duration: 0.4 }, 0.55)
            .to(q("[data-cup]"), { autoAlpha: 1, scale: 1, duration: 1.1 }, 0.5)
            .to(q("[data-p='machine']"), { y: 0, duration: 0.8 }, 0.55)
            .to(q("[data-p='stream']"), { scaleY: 1, duration: 0.45, ease: "power2.in" }, 1.1)
            .to(q("[data-p='liquid']"), { scale: 1, y: 0, duration: 1.7, ease: "power1.out" }, 1.3)
            .fromTo(q("[data-p='glow']"), { opacity: 0.2 }, { opacity: 1, duration: 1.2, yoyo: true, repeat: 1 }, 1.4)
            .to(q("[data-ring]"), { strokeDashoffset: 0, duration: 1.8, ease: "power2.inOut" }, 0.9)
            // 3–5s: milk + latte art, the name rises in
            .to(q("[data-p='stream']"), { fill: "#fff2e2", duration: 0.25 }, 3)
            .to(q("[data-p='milk']"), { opacity: 1, duration: 1.4, ease: "power1.inOut" }, 3.1)
            .to(q("[data-p='art']"), { scale: 1, duration: 1.5, ease: "power2.out" }, 3.4)
            .to(q("[data-p='stream']"), { scaleY: 0, transformOrigin: "200px 230px", duration: 0.4, ease: "power2.in" }, 4.4)
            .to(q("[data-p='machine']"), { y: -70, opacity: 0, duration: 0.7, ease: "power2.in" }, 4.6)
            .to(q("[data-char]"), { yPercent: 0, duration: 0.9, stagger: 0.045 }, 3.2)
            // 5s+: settle
            .to(q("[data-settle]"), { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.1 }, 4.9)
            .add(() => html.classList.add("intro-done"), 4.9)
            .to(skipRef.current, { autoAlpha: 0, duration: 0.3 }, 4.9);

          if (play) {
            el.classList.add("intro-playing");
            tl.play(0);
          } else {
            tl.progress(1);
          }
          const skip = () => {
            tl.progress(1);
            done();
          };
          const btn = skipRef.current;
          btn?.addEventListener("click", skip);

          /* ---------- Scroll scene: cup to the side, drink cards slide in */
          if (wide) {
            el.setAttribute("data-pinned", "true");
            const cards = q("[data-card]");
            const st = gsap.timeline({
              scrollTrigger: { trigger: el, start: "top top", end: "+=260%", pin: true, scrub: 0.7, invalidateOnRefresh: true },
            });
            st.to(q("[data-copy]"), { autoAlpha: 0, y: -60, duration: 0.6 }, 0)
              .to(q("[data-cup]"), { x: () => -window.innerWidth * 0.5, scale: 0.78, duration: 1 }, 0)
              .fromTo(q("[data-deck-title]"), { autoAlpha: 0, x: 80 }, { autoAlpha: 1, x: 0, duration: 0.6 }, 0.35);
            cards.forEach((c, i) => {
              st.fromTo(
                c,
                { xPercent: 130, rotate: 8, autoAlpha: 0 },
                { xPercent: 0, rotate: (i - 2) * 2.5, autoAlpha: 1, duration: 0.8, ease: "power3.out" },
                0.6 + i * 0.55,
              );
            });
            st.to({}, { duration: 0.4 });
          }

          return () => {
            btn?.removeEventListener("click", skip);
            el.removeAttribute("data-pinned");
            el.classList.remove("intro-playing");
          };
        },
      );
      return () => mm.revert();
    },
    { scope: root },
  );

  const nameChars = Array.from(cafe.name);

  return (
    <section
      ref={root}
      id="top"
      aria-labelledby="hero-title"
      className="hero group/h grain relative overflow-hidden bg-bean-950 text-bean-50 data-[pinned=true]:h-svh"
    >
      {/* warm light behind the cup */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_55%_at_50%_42%,rgba(168,100,47,.45),transparent_70%)]" />

      <button
        ref={skipRef}
        type="button"
        className="skip-intro absolute right-4 top-20 z-20 min-h-11 rounded-full px-4 text-sm font-semibold text-bean-200 ring-1 ring-bean-200/30 transition-colors hover:bg-white/10 sm:right-8 sm:top-24"
      >
        Skip intro
      </button>

      <div aria-hidden data-line className="intro-line pointer-events-none absolute left-1/2 top-[18%] h-[38%] w-px origin-top bg-bean-200/70" />

      <div className="relative mx-auto grid min-h-svh max-w-7xl grid-rows-[1fr_auto] px-4 pb-10 pt-24 sm:px-8 group-data-[pinned=true]/h:h-full group-data-[pinned=true]/h:min-h-0 lg:grid-cols-[1.05fr_1fr] lg:grid-rows-1 lg:items-center lg:gap-8 lg:pb-12">
        {/* Cup + logo ring */}
        <div className="relative grid place-items-center lg:order-2">
          <div data-cup className="intro-hide relative w-[min(78vw,26rem)] lg:w-[min(56vh,32rem)]">
            <svg viewBox="0 0 120 120" aria-hidden className="absolute -inset-[8%] h-[116%] w-[116%] overflow-visible">
              <circle data-ring cx="60" cy="60" r="54" fill="none" stroke="var(--bean-400)" strokeWidth="0.6" strokeDasharray="340" opacity=".7" />
              <circle cx="60" cy="60" r="58" fill="none" stroke="var(--bean-600)" strokeWidth="0.3" strokeDasharray="1.5 3" />
            </svg>
            <PourCup className="relative w-full" />
          </div>

          {/* Desktop scroll deck */}
          <div className="deck pointer-events-none absolute inset-y-0 right-0 hidden w-[128%] items-center group-data-[pinned=true]/h:flex">
            <div className="pointer-events-auto relative h-[min(62vh,34rem)] w-full">
              <p data-deck-title className="display absolute -top-6 left-0 text-5xl text-bean-100 xl:text-6xl">
                Pick your cup.
              </p>
              {DECK.map((d, i) => (
                <article
                  key={d.id}
                  data-card
                  className={`absolute flex w-[14.5rem] flex-col rounded-[1.75rem] p-4 text-bean-950 shadow-block xl:w-[15.5rem] ${DECK_TINTS[i]}`}
                  style={{ left: `${i * 19}%`, top: `${16 + (i % 2) * 16}%`, zIndex: i }}
                >
                  <div className="grid aspect-square place-items-center rounded-[1.25rem] bg-bean-50/50">
                    <FoodArt art={d.art} className="w-[78%]" />
                  </div>
                  <div className="mt-3 flex flex-col items-start gap-2">
                    <h3 className="max-w-[8.5rem] text-2xl leading-none">{d.name}</h3>
                    <div className="flex items-center gap-3">
                      <AddButton id={d.id} name={d.name} />
                      <p className="font-semibold">{rupees(d.price)}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Name, tagline, buttons */}
        <div data-copy className="relative text-center lg:order-1 lg:text-left">
          <h1 id="hero-title" className="text-[clamp(3.6rem,15vw,8.5rem)] leading-[0.9] text-bean-50">
            <span className="sr-only">{cafe.name}</span>
            <span aria-hidden className="inline-block overflow-hidden pb-[0.12em] align-bottom">
              {nameChars.map((ch, i) => (
                <span key={i} data-char className="inline-block whitespace-pre">
                  {ch}
                </span>
              ))}
            </span>
          </h1>
          <div className="mt-5 flex flex-col items-center gap-6 lg:items-start">
            <p data-settle className="intro-hide max-w-md text-xl text-bean-200 sm:text-2xl">
              {cafe.tagline} {cafe.locality}, since {cafe.since}.
            </p>
            <div data-settle className="intro-hide flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <OrderButton />
              <a href="#menu" className="inline-flex min-h-14 items-center rounded-full bg-bean-50 px-7 text-[1.05rem] font-semibold text-bean-950 transition-colors hover:bg-white">
                See menu
              </a>
              <a href={directionsHref()} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center px-3 font-semibold text-bean-200 underline decoration-bean-500 underline-offset-4 hover:text-white">
                Get directions
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile / reduced-motion deck: a swipe row */}
      <div className="relative group-data-[pinned=true]/h:hidden">
        <h2 className="sr-only">Pick your cup</h2>
        <ul className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-12 [scrollbar-width:none] sm:px-8">
          {DECK.map((d, i) => (
            <li key={d.id} className={`w-[72vw] max-w-[17rem] shrink-0 snap-start rounded-[1.75rem] p-4 text-bean-950 ${DECK_TINTS[i]}`}>
              <div className="grid aspect-square place-items-center rounded-[1.25rem] bg-bean-50/50">
                <FoodArt art={d.art} className="w-[78%]" />
              </div>
              <div className="mt-3 flex items-end justify-between gap-2">
                <div>
                  <h3 className="text-2xl">{d.name}</h3>
                  <p className="mt-0.5 font-semibold">{rupees(d.price)}</p>
                </div>
                <AddButton id={d.id} name={d.name} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
