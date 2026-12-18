"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Lenis smooth scroll synced to GSAP. Off for reduced motion and touch screens. */
export const lockScroll = (on: boolean) => {
  document.documentElement.style.overflow = on ? "hidden" : "";
  window.dispatchEvent(new CustomEvent("lenis", { detail: on ? "stop" : "start" }));
};

export function SmoothScroll({ offset = -88 }: { offset?: number }) {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || matchMedia("(pointer: coarse)").matches) return;
    const lenis = new Lenis({ lerp: 0.11, anchors: { offset } });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    // Dialogs pause smooth scrolling with: window.dispatchEvent(new CustomEvent("lenis", { detail: "stop" }))
    const onCmd = (e: Event) => ((e as CustomEvent).detail === "stop" ? lenis.stop() : lenis.start());
    window.addEventListener("lenis", onCmd);
    return () => {
      window.removeEventListener("lenis", onCmd);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [offset]);
  return null;
}
