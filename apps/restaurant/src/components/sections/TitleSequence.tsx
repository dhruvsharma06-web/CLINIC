"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { lockScroll } from "@demos/ui/SmoothScroll";
import { restaurant } from "@/content/restaurant";

const introKey = "rs-intro";

export function TitleSequence() {
  const dialog = useRef<HTMLDialogElement>(null);
  const skipButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const intro = dialog.current;
    const skip = skipButton.current;
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    if (!intro || !skip || !intro.showModal || !motion.matches) return;
    try {
      if (localStorage.getItem(introKey)) return;
    } catch {
      return;
    }

    const animation = gsap.context(() => {}, intro);
    let closed = false;

    const finish = () => {
      close();
      try {
        localStorage.setItem(introKey, "1");
      } catch {}
    };
    const cancel = (event: Event) => {
      event.preventDefault();
      finish();
    };
    const updateMotion = () => {
      if (!motion.matches) finish();
    };
    const failsafe = window.setTimeout(finish, 9000);
    const close = () => {
      if (closed) return;
      closed = true;
      window.clearTimeout(failsafe);
      skip.removeEventListener("click", finish);
      intro.removeEventListener("cancel", cancel);
      intro.removeEventListener("close", finish);
      motion.removeEventListener("change", updateMotion);
      if (intro.open) intro.close();
      animation.revert();
      lockScroll(false);
    };

    intro.showModal();
    lockScroll(true);
    skip.addEventListener("click", finish);
    intro.addEventListener("cancel", cancel);
    intro.addEventListener("close", finish);
    motion.addEventListener("change", updateMotion);

    animation.add(() => {
      gsap.timeline({ defaults: { ease: "power3.out" }, onComplete: finish })
        .from("[data-intro-fire]", { opacity: 0, duration: 0.9 }, 0)
        .from("[data-intro-fire]", { scale: 1.12, duration: 4.8, ease: "none" }, 0)
        .from("[data-intro-meaning]", { opacity: 0, y: 14, duration: 0.65 }, 0.15)
        .to("[data-intro-meaning]", { opacity: 0, y: -14, duration: 0.4 }, 1.7)
        .from("[data-intro-name]", { yPercent: 108, duration: 0.85 }, 1.95)
        .from("[data-intro-rule]", { scaleX: 0.92, opacity: 0, duration: 0.7 }, 2.2)
        .from("[data-intro-tagline]", { opacity: 0, y: 14, duration: 0.7 }, 3.2)
        .to("[data-intro-skip]", { opacity: 0, duration: 0.4 }, 4.5)
        .to("[data-intro-card]", { opacity: 0, y: -16, duration: 0.5 }, 4.6)
        .to(intro, { opacity: 0, duration: 0.8 }, 4.75);
    });

    return close;
  }, []);

  return (
    <dialog ref={dialog} aria-label={restaurant.name} className="title-sequence">
      <img data-intro-fire src={restaurant.flame.poster} alt="" decoding="async" className="absolute inset-0 size-full object-cover" />
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(23,6,12,.68),rgba(10,2,5,.95)_85%)]" />
      <div className="absolute inset-0 grid place-items-center px-4 text-center sm:px-8">
        <div data-intro-meaning className="col-start-1 row-start-1">
          <div aria-hidden className="absolute left-1/2 top-1/2 -z-10 h-[min(24rem,60vh)] w-[min(60rem,100vw)] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(10,2,5,.85),transparent_70%)]" />
          <p className="font-display text-[clamp(2.6rem,7vw,6.5rem)] leading-none text-wine-50 italic [text-shadow:0_2px_24px_rgba(0,0,0,.9)]">{restaurant.meaning}</p>
        </div>
        <div data-intro-card className="col-start-1 row-start-1">
          <p className="overflow-hidden pb-[0.13em] font-display text-[clamp(3.4rem,12vw,12rem)] leading-[0.84] font-medium tracking-[-0.045em]">
            <span data-intro-name className="block">{restaurant.name}</span>
          </p>
          <div data-intro-rule aria-hidden className="mx-auto mt-4 h-px w-16 bg-wine-300/75 sm:mt-7 sm:w-24" />
          <p data-intro-tagline className="mx-auto mt-4 max-w-[26ch] font-display text-[clamp(1.55rem,3.25vw,3rem)] leading-none text-wine-100 italic sm:mt-6 sm:max-w-none">
            {restaurant.tagline}
          </p>
        </div>
      </div>
      <button ref={skipButton} data-intro-skip type="button" className="absolute right-4 top-[max(1rem,env(safe-area-inset-top))] inline-flex min-h-12 min-w-11 items-center justify-center rounded-full bg-wine-50 px-6 text-base font-semibold text-wine-950 shadow-lg hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine-50 sm:right-8 sm:top-8">
        Skip intro
      </button>
    </dialog>
  );
}
