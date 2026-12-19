"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { lockScroll } from "@demos/ui/SmoothScroll";
import { gym } from "@/content/gym";

gsap.registerPlugin(useGSAP);

const storageKey = "gym-intro";

export function GymIntro() {
  const intro = useRef<HTMLDialogElement>(null);
  const skip = useRef<HTMLButtonElement>(null);

  useGSAP(() => {
    const dialog = intro.current;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    if (!dialog || !motion.matches) return;

    try {
      if (localStorage.getItem(storageKey)) return;
    } catch {}

    const remember = () => {
      try {
        localStorage.setItem(storageKey, "1");
      } catch {}
    };

    const timeline = gsap.timeline({ paused: true, defaults: { ease: "power4.out" } });
    function finish() {
      if (!dialog?.open) return;
      timeline.pause();
      dialog.close();
      lockScroll(false);
    }
    const onCancel = (event: Event) => {
      event.preventDefault();
      finish();
    };

    timeline
      .from("[data-intro-name]", { yPercent: 105, duration: 0.55 }, 0)
      .set("[data-intro-opening]", { opacity: 0 }, 1.15)
      .set("[data-intro-image]", { opacity: 1 }, 1.15)
      .from("[data-intro-image] img", { scale: 1.08, duration: 1.1, ease: "power2.out" }, 1.15)
      .set("[data-intro-image]", { opacity: 0 }, 2.25)
      .set("[data-intro-tagline]", { opacity: 1 }, 2.25)
      .from("[data-intro-tagline] span", { yPercent: 105, opacity: 0, duration: 0.55, stagger: 0.07 }, 2.25)
      .to(dialog, { yPercent: -100, duration: 0.6, ease: "power3.inOut" }, 4.4)
      .eventCallback("onComplete", finish);

    const button = skip.current;
    button?.addEventListener("click", finish);
    const onClose = () => {
      lockScroll(false);
      timeline.kill();
      remember();
    };
    dialog.addEventListener("cancel", onCancel);
    dialog.addEventListener("close", onClose);
    dialog.addEventListener("animationend", finish);
    motion.addEventListener("change", finish);
    window.addEventListener("pagehide", remember);
    dialog.showModal();
    lockScroll(true);
    timeline.play();
    // Record the first displayed frame, after React's development effect replay.
    const frame = requestAnimationFrame(remember);

    return () => {
      finish();
      cancelAnimationFrame(frame);
      button?.removeEventListener("click", finish);
      dialog.removeEventListener("cancel", onCancel);
      dialog.removeEventListener("close", onClose);
      dialog.removeEventListener("animationend", finish);
      motion.removeEventListener("change", finish);
      window.removeEventListener("pagehide", remember);
    };
  }, { scope: intro });

  const [lead, rest] = gym.tagline.split(", ", 2);

  return (
    <dialog ref={intro} aria-label={`${gym.name} introduction`} className="gym-intro fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden border-0 bg-em-950 p-0 text-em-50">
      <div aria-hidden="true" data-intro-opening className="absolute inset-0 grid place-items-center bg-em-400 px-4 text-em-950">
        <div className="overflow-hidden pb-[0.08em]">
          <p data-intro-name className="display text-[clamp(3rem,16vw,15rem)]">{gym.name}</p>
        </div>
      </div>
      <div aria-hidden="true" data-intro-image className="absolute inset-0 grid place-items-center bg-em-950 opacity-0">
        <img src={gym.hero.poster} alt="" width={720} height={900} className="h-full w-full object-cover sm:w-[min(100%,56rem)]" />
      </div>
      <div aria-hidden="true" data-intro-tagline className="absolute inset-0 grid place-items-center px-6 text-center opacity-0">
        <p className="display w-full max-w-5xl">
          <span className="mb-3 block text-[clamp(3rem,14vw,11rem)] leading-none text-em-400">{lead}{rest && ","}</span>
          <span className="block text-[clamp(2rem,7vw,5.5rem)] leading-[0.95]">{rest}</span>
        </p>
      </div>
      <button ref={skip} type="button" className="absolute bottom-8 right-6 min-h-11 min-w-11 rounded-full border border-em-300 bg-em-950 px-5 font-semibold text-em-50 hover:bg-em-900">
        Skip intro
      </button>
    </dialog>
  );
}
