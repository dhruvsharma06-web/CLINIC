"use client";
import { useEffect, useRef } from "react";

/**
 * Ember sparks rising through the hero film (canvas VFX). Additive blend, DPR capped at 1.5,
 * paused off screen, disabled under reduced motion.
 */
export function Sparks({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current;
    if (!c || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = 0;
    let h = 0;
    const size = () => {
      w = c.clientWidth;
      h = c.clientHeight;
      c.width = Math.round(w * dpr);
      c.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();
    const spawn = (p: { x: number; y: number; vx: number; vy: number; life: number; max: number; r: number }, fresh = false) => {
      p.x = w * (0.1 + Math.random() * 0.8);
      p.y = fresh ? Math.random() * h : h + 6;
      p.vx = (Math.random() - 0.5) * 0.4;
      p.vy = -(0.5 + Math.random() * 1.3);
      p.max = 140 + Math.random() * 160;
      p.life = fresh ? Math.random() * p.max : 0;
      p.r = 0.7 + Math.random() * 1.5;
      return p;
    };
    const ps = Array.from({ length: 34 }, () => spawn({ x: 0, y: 0, vx: 0, vy: 0, life: 0, max: 1, r: 1 }, true));

    let raf = 0;
    let on = false;
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (const p of ps) {
        p.life += 1;
        p.vx += (Math.random() - 0.5) * 0.06;
        p.x += p.vx;
        p.y += p.vy;
        if (p.life > p.max || p.y < -10) spawn(p);
        const k = 1 - p.life / p.max;
        ctx.strokeStyle = `rgba(255,${140 + Math.round(80 * k)},60,${0.85 * k})`;
        ctx.lineWidth = p.r;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - p.vx * 5, p.y - p.vy * 5);
        ctx.stroke();
      }
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !on) {
        on = true;
        raf = requestAnimationFrame(tick);
      } else if (!e.isIntersecting && on) {
        on = false;
        cancelAnimationFrame(raf);
      }
    });
    io.observe(c);
    const ro = new ResizeObserver(size);
    ro.observe(c);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none ${className}`} />;
}
