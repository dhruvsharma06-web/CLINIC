"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { lockScroll } from "@demos/ui/SmoothScroll";
import { salon } from "@/content/salon";

const INTRO_KEY = "sl-intro";
const portrait = salon.looks.find(({ id }) => id === "romantic-updo")!;
let played = false;

export function SalonIntro() {
  const dialog = useRef<HTMLDialogElement>(null);
  const skip = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const overlay = dialog.current;
    const button = skip.current;
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    if (!overlay || !button || !motion.matches || played) return;
    try {
      if (localStorage.getItem(INTRO_KEY)) return;
    } catch {}

    const root = document.documentElement;
    root.classList.add("sl-wait");
    const animation = gsap.context(() => {
      gsap.fromTo("[data-intro-progress]", { scaleX: 0 }, { scaleX: 1, duration: 4.5, ease: "none" });
      gsap.timeline({ defaults: { ease: "sine.inOut" }, onComplete: finish })
        .from("[data-intro-title]", { opacity: 0, y: 20, duration: 0.9, ease: "power2.out" }, 0)
        .to("[data-intro-title]", { opacity: 0, y: -14, duration: 0.65 }, 1.45)
        .from("[data-intro-photo]", { opacity: 0, scale: 0.96, duration: 1.15 }, 1.55)
        .from("[data-intro-tagline]", { opacity: 0, y: 14, duration: 0.85 }, 2.55)
        .call(() => root.classList.remove("sl-wait"), [], 4.0)
        .to(overlay, { opacity: 0, duration: 0.9 }, 4.1);
    }, overlay);

    overlay.showModal();
    lockScroll(true);
    const failsafe = window.setTimeout(finish, 9000);
    button.addEventListener("click", finish);
    overlay.addEventListener("cancel", cancel);
    overlay.addEventListener("close", onClose);
    motion.addEventListener("change", finish);

    function cancel(event: Event) {
      event.preventDefault();
      finish();
    }

    function onClose() {
      played = true;
      try {
        localStorage.setItem(INTRO_KEY, "1");
      } catch {}
      root.classList.remove("sl-wait");
      animation.revert();
      lockScroll(false);
    }

    function finish() {
      played = true;
      try {
        localStorage.setItem(INTRO_KEY, "1");
      } catch {}
      cleanup();
    }

    function cleanup() {
      root.classList.remove("sl-wait");
      window.clearTimeout(failsafe);
      button?.removeEventListener("click", finish);
      overlay?.removeEventListener("cancel", cancel);
      overlay?.removeEventListener("close", onClose);
      motion.removeEventListener("change", finish);
      if (overlay?.open) {
        overlay.close();
      }
      lockScroll(false);
      animation.revert();
    }

    return cleanup;
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-label={salon.name}
      className="sl-intro fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-blush-50 text-blush-950"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,var(--b-50),var(--b-200))]" />
      <div className="absolute inset-0 grid place-items-center px-6 pb-14 text-center">
        <p data-intro-title className="col-start-1 row-start-1 text-balance font-display text-[clamp(3.5rem,12vw,10rem)] leading-[0.9] tracking-[-0.045em]">
          {salon.name}
        </p>
        <div className="col-start-1 row-start-1 flex flex-col items-center gap-[3dvh]">
          <div data-intro-photo className="arch arch-34 w-[min(54vw,30dvh,17rem)] border border-white/70 bg-blush-200 p-1">
            <img src={portrait.img} alt={portrait.alt} width={portrait.w} height={portrait.h} className="arch arch-34 aspect-[3/4] w-full object-cover" />
          </div>
          <p data-intro-tagline className="max-w-[19ch] text-balance font-display text-[clamp(1.8rem,5vw,4rem)] italic leading-none tracking-[-0.025em]">
            {salon.tagline}
          </p>
        </div>
      </div>
      <div aria-hidden className="absolute inset-x-0 top-0 h-[3px] bg-blush-950/10">
        <div data-intro-progress className="h-full origin-left bg-blush-950" />
      </div>
      <button ref={skip} type="button" className="press absolute right-4 top-[max(1rem,env(safe-area-inset-top))] z-10 min-h-12 min-w-12 rounded-full bg-blush-950 px-5 font-medium text-blush-50 ring-1 ring-white/60 hover:bg-blush-900">
        Skip
      </button>
    </dialog>
  );
}
