"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { lockScroll } from "@demos/ui/SmoothScroll";
import { cafe } from "@/content/cafe";

gsap.registerPlugin(useGSAP);

const SEEN = "mm-intro";

export function TitleSequence() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useGSAP(() => {
    const dialog = dialogRef.current!;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    if (!motion.matches) return;
    try {
      if (localStorage.getItem(SEEN)) return;
    } catch {
      // Leave the site open when the first-visit flag is unavailable.
      return;
    }

    const q = gsap.utils.selector(dialog);
    const timeline = gsap.timeline({ paused: true, defaults: { ease: "power4.out" } });
    const [name, photo, place] = q("[data-beat]");
    timeline
      .set([photo, place], { autoAlpha: 0 }, 0)
      .from(q("[data-name]"), { yPercent: 35, opacity: 0, duration: 0.85, ease: "expo.out" }, 0)
      .to(name, { autoAlpha: 0, duration: 0.3, ease: "power2.in" }, 0.95)
      .to(photo, { autoAlpha: 1, duration: 0.3, ease: "power2.out" }, 1.25)
      .from(q("[data-photo]"), { scale: 1.09, duration: 1.7, ease: "power2.out" }, 1.25)
      .to(photo, { autoAlpha: 0, duration: 0.3, ease: "power2.in" }, 2.55)
      .to(place, { autoAlpha: 1, duration: 0.3, ease: "power2.out" }, 2.85)
      .from(q("[data-place]"), { y: 24, duration: 0.75, ease: "expo.out" }, 2.85)
      .to(place, { autoAlpha: 0, duration: 0.3, ease: "power2.in" }, 4.7);

    const skip = dialog.querySelector<HTMLButtonElement>("[data-skip]")!;
    const cleanup = () => {
      window.clearTimeout(failsafe);
      skip.removeEventListener("click", finish);
      dialog.removeEventListener("cancel", onCancel);
      dialog.removeEventListener("animationend", onAnimationEnd);
      motion.removeEventListener("change", onMotionChange);
      dialog.close();
      timeline.revert();
      lockScroll(false);
    };
    const finish = () => {
      cleanup();
      try {
        localStorage.setItem(SEEN, "1");
      } catch {}
    };
    const onAnimationEnd = (event: AnimationEvent) => {
      if (event.target === dialog && event.animationName === "title-sequence-failsafe") finish();
    };
    const onCancel = (event: Event) => {
      event.preventDefault();
      finish();
    };
    const onMotionChange = () => {
      if (!motion.matches) finish();
    };

    dialog.showModal();
    lockScroll(true);
    const failsafe = window.setTimeout(finish, 9000);
    skip.addEventListener("click", finish);
    dialog.addEventListener("cancel", onCancel);
    dialog.addEventListener("animationend", onAnimationEnd);
    motion.addEventListener("change", onMotionChange);
    timeline.eventCallback("onComplete", finish).play();

    return () => {
      if (dialog.open) cleanup();
    };
  }, { scope: dialogRef });

  return (
    <dialog
      ref={dialogRef}
      aria-label={`${cafe.name} intro`}
      className="title-sequence fixed inset-0 m-0 h-dvh w-full max-h-none max-w-none overflow-hidden bg-transparent p-0 text-bean-50 backdrop:bg-transparent"
    >
      <div aria-hidden className="absolute inset-0 overflow-hidden bg-bean-950 text-center">
        <div data-beat className="absolute inset-0 grid place-items-center bg-bean-100 px-6 text-bean-950">
          <p data-name className="display wordmark max-w-[12ch] text-[clamp(3.5rem,min(13vw,23dvh),12rem)]">
            {cafe.name}
          </p>
        </div>
        <div data-beat className="invisible absolute inset-0 grid place-items-center overflow-hidden bg-bean-950 px-6 opacity-0">
          <img data-photo src={cafe.photos.latte.src} alt="" decoding="async" className="absolute inset-0 size-full object-cover" />
          <div className="relative isolate">
            <div className="absolute -inset-6 -z-10 bg-bean-950/55 [mask-image:radial-gradient(ellipse_at_center,black_62%,transparent_100%)]" />
            <p className="display max-w-[14ch] text-[clamp(2.5rem,min(9.5vw,17dvh),8rem)]">{cafe.tagline}</p>
          </div>
        </div>
        <div data-beat className="invisible absolute inset-0 grid place-items-center px-6 opacity-0">
          <div data-place>
            <p className="display text-[clamp(2.75rem,min(10vw,17dvh),9rem)] text-bean-100">{cafe.locality}</p>
            <p className="mt-5 text-sm font-semibold uppercase tracking-[0.28em] text-bean-300">{cafe.city}</p>
          </div>
        </div>
      </div>
      <button
        data-skip
        type="button"
        className="absolute right-[max(1rem,env(safe-area-inset-right))] top-[calc(5.5rem+env(safe-area-inset-top))] min-h-11 min-w-11 rounded-full bg-bean-950 px-5 text-sm font-semibold text-bean-50 ring-1 ring-bean-300 transition-colors hover:bg-bean-800 focus-visible:outline-bean-50 focus-visible:ring-2 focus-visible:ring-bean-950 focus-visible:ring-offset-4 focus-visible:ring-offset-bean-950"
      >
        Skip intro
      </button>
    </dialog>
  );
}
