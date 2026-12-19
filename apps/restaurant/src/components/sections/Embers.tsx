"use client";
import { useEffect, useRef } from "react";

/**
 * Rising embers over the hero video: a small canvas particle field with additive blending.
 * Off under reduced motion, paused off-screen and in background tabs. Purely decorative.
 */
export function Embers({ className = "", density = 1 }: { className?: string; density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = 0;
    let h = 0;
    type P = { x: number; y: number; vx: number; vy: number; r: number; life: number; max: number; hue: number; wob: number };
    let ps: P[] = [];
    const count = () => Math.round(Math.min(90, (w * h) / 16000) * density);
    const spawn = (initial = false): P => ({
      x: Math.random() * w,
      y: initial ? Math.random() * h : h + 10,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -(0.35 + Math.random() * 1.1),
      r: 0.6 + Math.random() * 1.9,
      life: initial ? Math.random() * 300 : 0,
      max: 220 + Math.random() * 260,
      hue: 18 + Math.random() * 26,
      wob: Math.random() * Math.PI * 2,
    });
    const size = () => {
      w = cv.clientWidth;
      h = cv.clientHeight;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = count();
      ps = Array.from({ length: n }, () => spawn(true));
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(cv);

    let raf = 0;
    let visible = true;
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < ps.length; i++) {
        const p = ps[i];
        p.life++;
        p.wob += 0.03;
        p.x += p.vx + Math.sin(p.wob) * 0.35;
        p.y += p.vy;
        const t = p.life / p.max;
        if (t >= 1 || p.y < -20) {
          ps[i] = spawn();
          continue;
        }
        const a = Math.sin(Math.PI * t) * (0.55 + 0.45 * Math.sin(p.life * 0.2 + p.wob));
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
        g.addColorStop(0, `hsla(${p.hue + 10},100%,78%,${a})`);
        g.addColorStop(0.35, `hsla(${p.hue},100%,55%,${a * 0.6})`);
        g.addColorStop(1, `hsla(${p.hue - 8},100%,40%,0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!raf && visible && !document.hidden) raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(cv);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);
    start();
    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [density]);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
