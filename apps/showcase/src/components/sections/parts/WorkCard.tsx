"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { extAttrs } from "@/lib/links";

type Work = { id: string; name: string; tag: string; what: string; href: string; shot: string; noFrame?: boolean };

const FRAME_W = 1440;
const FRAME_H = 900;

/** Bento card: screenshot is always the base; on fine-pointer desktops a live iframe fades in after a short hover. */
export function WorkCard({ w, large = false, priority = false }: { w: Work; large?: boolean; priority?: boolean }) {
  const [canPreview, setCanPreview] = useState(false);
  const [live, setLive] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [scale, setScale] = useState(0.3);
  const stage = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const hover = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setCanPreview(hover.matches && !reduce.matches);
    update();
    hover.addEventListener("change", update);
    reduce.addEventListener("change", update);
    return () => {
      hover.removeEventListener("change", update);
      reduce.removeEventListener("change", update);
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const measure = () => setScale(el.clientWidth / FRAME_W);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const start = () => {
    if (!canPreview || timer.current) return;
    timer.current = setTimeout(() => setLive(true), 400);
  };
  const stop = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
    setLive(false);
    setLoaded(false);
  };

  const showFrame = live && !w.noFrame;
  const panning = live && !!w.noFrame;

  return (
    <article
      onPointerEnter={start}
      onPointerLeave={stop}
      onFocus={start}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) stop();
      }}
      className="glass group flex h-full flex-col gap-4 rounded-[2rem] p-3 transition-transform duration-300 hover:-translate-y-1 sm:p-4"
    >
      <div className="overflow-hidden rounded-2xl bg-v-950 ring-1 ring-v-200/60">
        <div className="flex items-center gap-1.5 bg-v-100 px-3 py-2" aria-hidden>
          <i className="size-2.5 rounded-full bg-v-300" />
          <i className="size-2.5 rounded-full bg-v-300" />
          <i className="size-2.5 rounded-full bg-v-300" />
          <span className="ml-2 min-w-0 flex-1 truncate rounded-full bg-white px-3 py-0.5 text-xs text-v-800">{w.href.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span>
          <span className="hidden items-center gap-1 rounded-full bg-v-950 px-2 py-0.5 text-xs font-semibold text-white [@media(hover:hover)_and_(pointer:fine)]:inline-flex">
            <i className={`size-1.5 rounded-full ${live ? "bg-emerald-400" : "bg-v-300"}`} />
            Live preview
          </span>
        </div>
        <div ref={stage} className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={w.shot}
            alt={`Screenshot of ${w.name}`}
            fill
            sizes={large ? "(min-width:1024px) 60vw, 100vw" : "(min-width:1024px) 32vw, 100vw"}
            priority={priority}
            className={`object-cover object-top ${w.noFrame ? "transition-transform duration-[9000ms] ease-linear" : ""} ${panning ? "scale-[1.35] translate-y-[-6%]" : "scale-100"}`}
          />
          {showFrame && (
            <iframe
              src={w.href}
              title={`Live preview of ${w.name}`}
              loading="lazy"
              sandbox="allow-scripts allow-same-origin"
              tabIndex={-1}
              aria-hidden
              onLoad={() => setLoaded(true)}
              style={{ width: FRAME_W, height: FRAME_H, transform: `scale(${scale})`, transformOrigin: "top left" }}
              className={`pointer-events-none absolute left-0 top-0 max-w-none border-0 bg-white transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`}
            />
          )}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-2 px-2 pb-2">
        <span className="glass w-fit rounded-full px-3 py-1 text-sm font-semibold text-v-800">{w.tag}</span>
        <h3 className={large ? "text-3xl sm:text-4xl" : "text-2xl"}>{w.name}</h3>
        <p className="text-base text-v-800">{w.what}</p>
        <a
          href={w.href}
          {...extAttrs(w.href)}
          className="mt-auto inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-v-950 px-5 font-semibold text-white transition-colors hover:bg-v-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-v-700"
        >
          Open live site<span className="sr-only"> (new tab)</span>
          <span aria-hidden>↗</span>
        </a>
      </div>
    </article>
  );
}
