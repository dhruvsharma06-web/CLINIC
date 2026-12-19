"use client";

import type { Ref } from "react";
import { gsap } from "gsap";
import { lockScroll } from "@demos/ui/SmoothScroll";
import { site } from "@/content/site";

const sessionKey = "ds-landing-film";
const filmDuration = 5;
const framesPerSecond = 25;
const cuts = ["cafe", "restaurant", "salon", "gym"].map((id) => site.demos.find((demo) => demo.id === id)!);

function seenFilm() {
  try {
    return sessionStorage.getItem(sessionKey) === "1";
  } catch {
    return false;
  }
}

function markSeen() {
  try {
    sessionStorage.setItem(sessionKey, "1");
  } catch {
    // Storage can be disabled even when video playback is allowed.
  }
}

function filmTimeline(dialog: HTMLDialogElement, video: HTMLVideoElement) {
  const q = gsap.utils.selector(dialog);
  const timecode = q("[data-time]")[0];
  const counter = q("[data-count]")[0];
  const flash = q("[data-flash]");
  const timeline = gsap.timeline({ paused: true });
  let lastFrame = -1;
  let lastPercent = -1;

  timeline.fromTo(q("[data-progress]"), { scaleX: 0 }, {
    scaleX: 1, duration: filmDuration, ease: "none",
    onUpdate() {
      const progress = this.progress();
      const frame = Math.floor(progress * filmDuration * framesPerSecond);
      const percent = Math.floor(progress * 100);
      if (frame !== lastFrame) {
        const seconds = String(Math.floor(frame / framesPerSecond)).padStart(2, "0");
        const frames = String(frame % framesPerSecond).padStart(2, "0");
        timecode.textContent = `00:00:${seconds}:${frames}`;
        lastFrame = frame;
      }
      if (percent !== lastPercent) {
        counter.textContent = String(percent);
        lastPercent = percent;
      }
    },
  }, 0);

  q("[data-cut]").forEach((card, index) => {
    const at = 1.25 * index;
    timeline.set(card, { opacity: 1 }, at)
      .from(card, { scale: 1.08, duration: 0.24, ease: "power3.out", immediateRender: false }, at)
      .set(card, { opacity: 0 }, Math.min(at + 1.25, 4));
    if (index) {
      timeline.fromTo(flash, { opacity: 0.35 }, { opacity: 0, duration: 0.12, immediateRender: false }, at)
        .fromTo(video, { scale: 1.08 }, { scale: 1, duration: 0.35, ease: "power3.out", immediateRender: false }, at);
    }
  });

  return timeline
    .to(q("[data-end]"), { opacity: 1, duration: 0.12 }, 4)
    .from(q("[data-end] em"), { yPercent: 18, duration: 0.5, ease: "power3.out" }, 4)
    .to(dialog, { yPercent: -100, duration: 0.9, ease: "expo.inOut" }, filmDuration);
}

/** Called in the hero's motion context so preference changes revert both timelines. */
export function playLandingFilm(dialog: HTMLDialogElement | null, reveal: () => void) {
  if (!dialog?.showModal || seenFilm()) {
    reveal();
    return;
  }

  const video = dialog.querySelector("video")!;
  const footage = dialog.querySelector<HTMLElement>("[data-footage]")!;
  const skip = dialog.querySelector("button")!;
  const listeners = new AbortController();
  const { signal } = listeners;
  let started = false;
  let revealed = false;
  let syncVideo = false;

  function revealHero() {
    if (revealed) return;
    revealed = true;
    reveal();
  }

  function releaseVideo() {
    if (!video.hasAttribute("src")) return;
    footage.style.opacity = "0";
    video.pause();
    video.removeAttribute("src");
    video.load();
  }

  const cleanup = () => {
    if (signal.aborted) return;
    listeners.abort();
    cancelAnimationFrame(frame);
    clearTimeout(fallback);
    clearTimeout(failsafe);
    timeline.kill();
    releaseVideo();
    dialog.close();
    lockScroll(false);
  };

  function finish() {
    if (!started) markSeen();
    cleanup();
    revealHero();
  }

  // Let the words rise as the lower edge of the film clears the headline.
  const timeline = filmTimeline(dialog, video)
    .call(revealHero, [], 5.4)
    .eventCallback("onComplete", finish);

  function start(withVideo: boolean) {
    if (started || signal.aborted) return;
    started = true;
    markSeen();
    clearTimeout(fallback);
    syncVideo = withVideo;
    if (withVideo) footage.style.opacity = "1";
    else releaseVideo();
    if (!document.hidden) timeline.play();
  }

  dialog.showModal();
  lockScroll(true);
  skip.addEventListener("click", finish, { signal });
  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    finish();
  }, { signal });
  video.addEventListener("playing", () => start(true), { once: true, signal });
  // A stalled frame would put the footage out of sync with the next cut.
  video.addEventListener("waiting", () => {
    if (started) {
      syncVideo = false;
      releaseVideo();
    }
  }, { signal });
  // Keep titles on the footage clock; pause both together when playback stops.
  video.addEventListener("pause", () => {
    if (started && syncVideo) timeline.pause();
  }, { signal });
  video.addEventListener("playing", () => {
    if (started && syncVideo && !document.hidden) timeline.play();
  }, { signal });
  video.addEventListener("timeupdate", () => {
    if (started && syncVideo && !video.paused && Math.abs(video.currentTime - timeline.time()) > 0.1) {
      timeline.time(Math.min(video.currentTime, filmDuration));
    }
  }, { signal });
  document.addEventListener("visibilitychange", () => {
    if (!started) return;
    if (document.hidden) {
      timeline.pause();
      if (syncVideo) video.pause();
    } else if (syncVideo) {
      void video.play().catch(() => {
        syncVideo = false;
        releaseVideo();
        timeline.play();
      });
    } else {
      timeline.play();
    }
  }, { signal });
  const fallback = window.setTimeout(() => start(false), 1500);
  // Close the modal and release scroll even if the animation stalls.
  const failsafe = window.setTimeout(finish, 9000);
  const frame = requestAnimationFrame(() => {
    if (started) return;
    video.muted = true;
    video.src = matchMedia("(max-aspect-ratio: 4/5)").matches ? "/media/landing-portrait.mp4" : "/media/landing.mp4";
    void video.play().catch(() => start(false));
  });
  return cleanup;
}

export function LandingFilm({ ref }: { ref: Ref<HTMLDialogElement> }) {
  return (
    <dialog
      ref={ref}
      data-lenis-prevent
      aria-label="Showcase film"
      className="intro fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden overscroll-none border-0 bg-v-950 p-0 text-white backdrop:bg-transparent"
    >
      <div aria-hidden className="absolute inset-0">
        <div data-footage className="absolute inset-0 opacity-0">
          <video muted playsInline preload="none" className="absolute inset-0 size-full object-cover" />
        </div>
        <div className="film-grain absolute inset-0 [--grain:.05]" />
        <div className="absolute inset-x-0 top-1/2 h-[min(70dvh,34rem)] -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,.66),rgba(0,0,0,.4)_38%,transparent_72%)]" />
        {cuts.map((demo, index) => (
          <div
            key={demo.id}
            data-cut
            className={`absolute inset-0 flex flex-col items-center justify-center gap-[clamp(.75rem,3dvh,2rem)] [text-shadow:0_2px_30px_#0006] ${index ? "opacity-0" : ""}`}
          >
            <span className={`font-extrabold leading-[.92] tracking-[-.055em] [font-family:var(--font-display-face),sans-serif] ${demo.id === "restaurant" ? "text-[min(13.5vw,23dvh)]" : "text-[min(23vw,27dvh)]"}`}>
              {demo.type}s.
            </span>
            <span className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[.18em] [font-family:var(--font-text),sans-serif] sm:text-base">
              <span className="h-px w-8 bg-v-300" />
              {demo.name}
              <span className="h-px w-8 bg-v-300" />
            </span>
          </div>
        ))}
        <div data-flash className="absolute inset-0 bg-white opacity-0" />
        <div data-end className="absolute inset-0 flex flex-col items-center justify-center text-[min(12.5vw,17dvh)] font-extrabold leading-[.92] tracking-[-.055em] text-shadow-[0_2px_30px_#0006] opacity-0 [font-family:var(--font-display-face),sans-serif]">
          Websites that{" "}
          <em className="text-[1.4em] font-normal tracking-tight text-v-300 italic [font-family:var(--font-accent),Georgia,serif]">
            move.
          </em>
        </div>
        <div className="absolute inset-x-0 top-0 flex h-[max(3.5rem,9dvh)] items-center justify-between bg-black px-[5vw] text-sm">
          <span className="flex items-center gap-2 font-mono">
            <span className="size-2 rounded-full bg-red-500" /> REC <span data-time className="ml-1 text-white/80 tabular-nums">00:00:00:00</span>
          </span>
          <span className="font-semibold">{site.owner}</span>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 flex h-[max(4rem,9dvh)] items-center gap-[clamp(1rem,4vw,3rem)] bg-black px-[5vw]">
        <div aria-hidden className="flex min-w-0 flex-1 items-baseline gap-2">
          <div className="h-0.5 flex-1 bg-white/25">
            <div data-progress className="h-full origin-left bg-v-300" />
          </div>
          <span className="w-[4ch] shrink-0 text-right font-mono text-sm tabular-nums"><span data-count>0</span>%</span>
        </div>
        <button
          type="button"
          className="min-h-11 cursor-pointer rounded-full border border-white/50 px-5 text-sm font-semibold transition-colors hover:bg-white/15 focus-visible:outline-white"
        >
          Skip
        </button>
      </div>
    </dialog>
  );
}
