"use client";
import { useEffect, useRef } from "react";

/**
 * Warm dust motes drifting through the light above the cup (canvas VFX).
 * ~40 soft particles, DPR capped at 1.5, paused when off screen, off under reduced motion.
 */
export function Motes({ className = "" }: { className?: string }) {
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
    // One pre-rendered glow sprite, drawn with globalAlpha (no per-frame gradients).
    const sprite = document.createElement("canvas");
    sprite.width = sprite.height = 32;
    {
      const g = sprite.getContext("2d")!;
      const gr = g.createRadialGradient(16, 16, 0, 16, 16, 16);
      gr.addColorStop(0, "rgba(255,214,160,1)");
      gr.addColorStop(1, "rgba(255,214,160,0)");
      g.fillStyle = gr;
      g.fillRect(0, 0, 32, 32);
    }
    const N = w < 700 ? 22 : 42;
    const ps = Array.from({ length: N }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.6 + Math.random() * 1.8,
      vx: (Math.random() - 0.5) * 0.12,
      vy: -0.08 - Math.random() * 0.22,
      t: Math.random() * Math.PI * 2,
      s: 0.006 + Math.random() * 0.012,
    }));

    let raf = 0;
    let on = false;
    const tick = () => {
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, w, h);
      for (const p of ps) {
        p.t += p.s;
        p.x += p.vx + Math.sin(p.t) * 0.08;
        p.y += p.vy;
        if (p.y < -8) {
          p.y = h + 8;
          p.x = Math.random() * w;
        }
        // Brighter in the upper-middle light pool, fading toward the edges.
        const light = Math.max(0, 1 - Math.hypot((p.x - w * 0.58) / (w * 0.55), (p.y - h * 0.35) / (h * 0.7)));
        const a = (0.15 + 0.55 * light) * (0.55 + 0.45 * Math.sin(p.t * 2));
        const rr = p.r * 3;
        ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = a < 0 ? 0 : a;
        ctx.drawImage(sprite, p.x - rr, p.y - rr, rr * 2, rr * 2);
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
