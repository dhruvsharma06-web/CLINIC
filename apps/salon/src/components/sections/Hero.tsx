"use client";
import { useEffect, useRef, useSyncExternalStore } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { salon, serviceById, inr, dur } from "@/content/salon";
import { BookButton, GhostLink, SampleTag } from "@/components/ui/Buttons";
import { openStatus, minuteNow, subscribeMinute } from "@/lib/time";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const css = (v: Record<string, string | number>) => v as React.CSSProperties;
const [W1, W2] = salon.name.split(" & ");
const FEATURE = serviceById.get("blowdry")!;

function Letters({ word, start }: { word: string; start: number }) {
  return (
    <>
      {[...word].map((ch, i) => (
        <span key={i} className="h-in inline-block" style={css({ "--i": start + i })}>
          {ch}
        </span>
      ))}
    </>
  );
}

function Status() {
  const m = useSyncExternalStore(subscribeMinute, minuteNow, () => null);
  const s = m === null ? null : openStatus(new Date(m * 60000));
  return (
    <span className={`inline-flex min-h-9 items-center gap-2 rounded-full bg-white/70 px-3.5 text-[0.95rem] font-medium text-blush-900 ring-1 ring-blush-950/10 ${s ? "" : "invisible"}`}>
      <span aria-hidden className={`size-2 rounded-full ${s?.open ? "bg-blush-600" : "bg-blush-300"}`} />
      {s?.label ?? "Open now"}
    </span>
  );
}

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  // First visit: remember the curtain intro so it plays once (read by the inline script in layout).
  useEffect(() => {
    const t = setTimeout(() => {
      try {
        localStorage.setItem("sl-intro", "1");
      } catch {}
    }, 2300);
    return () => clearTimeout(t);
  }, []);

  // Video: fade in once frames exist; never play for reduced motion (poster stays).
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.pause();
      return;
    }
    const show = () => v.classList.add("opacity-100");
    if (v.readyState >= 2) show();
    v.addEventListener("loadeddata", show);
    v.play().catch(() => {});
    return () => v.removeEventListener("loadeddata", show);
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.7 };
        gsap.to("[data-par='media']", { yPercent: 9, scale: 1.08, ease: "none", scrollTrigger: st });
        gsap.to("[data-par='title']", { yPercent: -18, ease: "none", scrollTrigger: st });
        gsap.to("[data-par='chip']", { y: -90, ease: "none", scrollTrigger: st });
        gsap.to("[data-par='ghost']", { xPercent: -12, ease: "none", scrollTrigger: st });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const skip = () => {
    document.documentElement.classList.add("intro-seen");
    try {
      localStorage.setItem("sl-intro", "1");
    } catch {}
  };

  return (
    <>
      {/* First-visit curtain intro: CSS shows it only for JS + motion-OK visitors who haven't seen it. */}
      <div className="sl-intro fixed inset-0 z-[70] overflow-hidden" aria-hidden="false">
        <div className="curtain-l absolute inset-y-0 left-0 w-[calc(50%+2px)] bg-blush-100 [background-image:repeating-linear-gradient(90deg,rgba(67,42,37,.035)_0_2px,transparent_2px_46px)]" />
        <div className="curtain-r absolute inset-y-0 right-0 w-[calc(50%+2px)] bg-blush-100 [background-image:repeating-linear-gradient(90deg,rgba(67,42,37,.035)_0_2px,transparent_2px_46px)]" />
        <div aria-hidden className="beam pointer-events-none absolute inset-y-0 left-1/2 w-[22vw] -translate-x-1/2 bg-[linear-gradient(90deg,transparent,rgba(255,250,246,.9),transparent)]" />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 px-6 text-center">
          <p className="mono-wrap font-display text-[clamp(3rem,12vw,7rem)] leading-none text-blush-950">
            <span className="mono ln">
              {[...salon.name].map((ch, i) => (
                <span key={i} style={css({ "--i": i })}>
                  {ch === " " ? " " : ch === "&" ? <em>&amp;</em> : ch}
                </span>
              ))}
            </span>
          </p>
          <p className="intro-line text-lg text-blush-800">
            {salon.locality}, {salon.city} · since {salon.since}
          </p>
        </div>
        <button type="button" onClick={skip} className="press absolute bottom-[max(1.5rem,env(safe-area-inset-bottom))] right-5 min-h-11 rounded-full bg-white/80 px-5 font-medium text-blush-950 ring-1 ring-blush-950/15 hover:bg-white">
          Skip intro
        </button>
      </div>

      <section ref={root} id="top" aria-labelledby="hero-h" className="relative isolate overflow-hidden bg-blush-50 pb-16 pt-24 sm:pt-28 lg:flex lg:min-h-[100dvh] lg:items-center lg:pb-12">
        {/* Soft window light from the right */}
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_80%_35%,var(--b-100),transparent_70%)]" />
        {/* Ghost word behind the arch */}
        <p aria-hidden data-par="ghost" className="pointer-events-none absolute -right-[6vw] bottom-6 -z-10 hidden select-none font-display text-[22vw] italic leading-none text-blush-100 lg:block">
          {salon.since}
        </p>

        <div className="mx-auto grid w-full max-w-7xl gap-y-10 px-4 sm:px-8 lg:grid-cols-[1.15fr_.85fr] lg:gap-x-10 lg:gap-y-0">
          <div data-par="title" className="order-1 lg:order-none lg:col-start-1 lg:row-start-1 lg:self-end">
            <p className="h-fade flex flex-wrap items-center gap-x-3 gap-y-1 text-[1.0625rem] text-blush-800" style={css({ "--i": 0 })}>
              <span className="hidden sm:inline">{salon.kind}</span>
              <span aria-hidden className="hidden h-px w-8 bg-blush-400 sm:inline-block" />
              <span>
                {salon.locality} · since {salon.since}
              </span>
            </p>
            <h1 id="hero-h" aria-label={salon.name} className="mt-5 text-[clamp(4.1rem,13.5vw,9.75rem)] leading-[0.86] tracking-[-0.035em]">
              <span aria-hidden className="ln">
                <Letters word={W1} start={0} />{" "}
                <em className="h-in inline-block font-normal text-blush-600" style={css({ "--i": W1.length })}>
                  &amp;
                </em>
              </span>
              <span aria-hidden className="ln pl-[0.6em] lg:pl-[1.1em]">
                <Letters word={W2} start={W1.length + 1} />
              </span>
            </h1>
            <p className="h-fade mt-6 max-w-[30rem] text-xl leading-snug sm:mt-7 text-blush-900 sm:text-[1.375rem]" style={css({ "--i": 1 })}>
              {salon.tagline} A calm studio for cuts, colour, skin and brides.
            </p>
          </div>

          <div data-par="title" className="order-3 mt-4 lg:order-none lg:col-start-1 lg:row-start-2 lg:mt-0 lg:self-start">
            <div className="h-fade flex flex-wrap items-center gap-3 lg:mt-9" style={css({ "--i": 2 })}>
              <BookButton />
              <GhostLink href="#services">See services</GhostLink>
            </div>
            <div className="h-fade mt-8 flex flex-wrap items-center gap-2" style={css({ "--i": 3 })}>
              <Status />
              {salon.demo && <SampleTag>Demo salon · sample prices</SampleTag>}
            </div>
          </div>

          {/* Arched window with the blow-dry footage */}
          <div className="relative order-2 mx-auto w-full max-w-[26rem] sm:max-w-[30rem] lg:order-none lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mx-0 lg:w-fit lg:max-w-none lg:self-center lg:justify-self-end">
            <div className="h-arch arch arch-45 sweep relative aspect-[4/5] w-full bg-blush-200 shadow-[0_50px_90px_-50px_rgba(67,42,37,.7)] lg:w-[min(64vh,36.8rem)]">
              <div data-par="media" className="absolute inset-0">
                <div className="h-zoom absolute inset-0">
                  <img src="/media/hero.webp" alt="A stylist blow-dries a client's long hair in front of a round salon mirror" width={576} height={720} fetchPriority="high" decoding="async" className="absolute inset-0 size-full object-cover" />
                  <video
                    ref={video}
                    className="hero-video absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-700"
                    src="/media/hero.mp4"
                    poster="/media/hero.webp"
                    muted
                    playsInline
                    autoPlay
                    loop
                    preload="metadata"
                    aria-hidden
                    tabIndex={-1}
                  />
                </div>
              </div>
              <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-blush-950/35 to-transparent" />
            </div>
            <div data-par="chip" className="h-fade glass absolute -bottom-6 left-3 right-3 rounded-3xl p-4 sm:-left-8 sm:right-auto sm:w-[19rem] lg:-left-14" style={css({ "--i": 4 })}>
              <p className="text-sm font-medium text-blush-800">Signature service</p>
              <p className="mt-0.5 font-display text-2xl leading-tight">{FEATURE.name}</p>
              <p className="mt-1 text-blush-900">
                {dur(FEATURE.mins)} · from {inr(FEATURE.from)}
                {salon.demo && <span className="text-blush-700"> (sample)</span>}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
