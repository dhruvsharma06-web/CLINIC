"use client";
import { useEffect, useRef } from "react";

/** Muted ambient loop over a poster <img>. Fades in on first frame, only plays in view, never for reduced motion. */
export function LoopVideo({ src, poster, alt, width, height, className = "" }: { src: string; poster: string; alt: string; width: number; height: number; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const show = () => v.classList.add("opacity-100");
    v.addEventListener("loadeddata", show);
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        if (!v.src) v.src = src;
        v.play().catch(() => {});
      } else v.pause();
    });
    io.observe(v);
    return () => {
      io.disconnect();
      v.removeEventListener("loadeddata", show);
    };
  }, [src]);
  return (
    <>
      <img src={poster} alt={alt} width={width} height={height} loading="lazy" decoding="async" className={`absolute inset-0 size-full object-cover ${className}`} />
      <video ref={ref} poster={poster} muted playsInline loop preload="none" aria-hidden tabIndex={-1} className={`absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-700 ${className}`} />
    </>
  );
}
