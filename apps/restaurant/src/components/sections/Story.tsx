"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { restaurant } from "@/content/restaurant";
import { SampleTag } from "@/components/ui/Buttons";
import { Reveal } from "@demos/ui/Reveal";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const s = restaurant.story;

/** Chef and story: a flame plate behind a quote that lights up word by word as you scroll. */
export function Story() {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = video.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Load the flame loop only when the section is close.
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) {
          el.pause();
          return;
        }
        if (!el.src) {
          el.src = restaurant.flame.video;
          el.addEventListener("loadeddata", () => (el.style.opacity = "0.55"), { once: true });
        }
        el.play().catch(() => {});
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo("[data-word]", { opacity: 0.14 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: "[data-quote]", start: "top 80%", end: "bottom 45%", scrub: true } });
        gsap.fromTo("[data-chef]", { yPercent: -8 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: "[data-chef-frame]", start: "top bottom", end: "bottom top", scrub: true } });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="story" aria-labelledby="story-h" className="relative isolate scroll-mt-16 overflow-hidden px-4 py-24 sm:px-8 sm:py-36">
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[34rem] sm:h-[42rem]">
        <img src={restaurant.flame.poster} alt="" width={720} height={406} loading="lazy" className="absolute inset-0 size-full object-cover opacity-30" />
        <video ref={video} muted playsInline loop preload="none" className="absolute inset-0 size-full object-cover opacity-0 mix-blend-screen transition-opacity duration-1000" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(23,6,12,.55),#17060c_92%)]" />
      </div>

      <div className="mx-auto max-w-7xl">
        <h2 id="story-h" className="sr-only">
          Our story
        </h2>
        <blockquote data-quote className="max-w-5xl font-display text-[clamp(3rem,9vw,8rem)] font-medium leading-[0.92] tracking-[-0.03em]">
          {s.quote.split(" ").map((w, i) => (
            <span key={i} data-word className={`inline-block pr-[0.22em] ${i >= 3 ? "italic text-wine-300" : ""}`}>
              {w}
            </span>
          ))}
        </blockquote>

        <div className="mt-16 grid gap-4 sm:mt-24 lg:grid-cols-12 lg:gap-5">
          <Reveal className="lg:col-span-5">
            <figure data-chef-frame className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-wine-900">
              <img data-chef src={s.chef.photo} alt={`${s.chef.name} at the stove, steam rising from the pans`} width={576} height={720} loading="lazy" decoding="async" className="absolute inset-x-0 -top-[10%] h-[120%] w-full max-w-none object-cover" />
              <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgba(14,3,7,.9),transparent_50%)]" />
              <figcaption className="absolute inset-x-0 bottom-0 p-6">
                <p className="font-display text-4xl">{s.chef.name}</p>
                <p className="mt-1 text-wine-200">{s.chef.role}</p>
              </figcaption>
            </figure>
          </Reveal>
          <div className="flex flex-col gap-4 lg:col-span-7 lg:gap-5">
            <Reveal delay={0.08}>
              <div className="card p-6 sm:p-9">
                <p className="font-display text-[clamp(1.6rem,2.6vw,2.2rem)] leading-[1.2]">{s.lines[0]}</p>
                <p className="mt-4 text-lg text-wine-200 sm:text-xl">{s.lines[1]}</p>
                {restaurant.demo && <SampleTag className="mt-6">Fictional chef for the demo</SampleTag>}
              </div>
            </Reveal>
            <ul className="grid flex-1 gap-4 sm:grid-cols-3 lg:gap-5">
              {s.stats.map((x, i) => (
                <li key={x.label}>
                  <Reveal delay={0.12 + i * 0.07} className="h-full">
                    <div className="card flex h-full flex-col justify-between gap-6 p-6">
                      <p className="tnum font-display text-[clamp(3rem,5vw,4.2rem)] font-medium leading-none">{x.value}</p>
                      <div>
                        <p className="text-lg text-wine-100">{x.label}</p>
                        {x.sample && restaurant.demo && <p className="mt-2 text-sm font-semibold text-wine-300">Sample</p>}
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
