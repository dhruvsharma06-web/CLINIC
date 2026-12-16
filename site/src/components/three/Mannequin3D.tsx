"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Area } from "./MannequinScene";

// three.js + R3F are only downloaded when a mannequin is about to be seen.
const MannequinScene = dynamic(() => import("./MannequinScene"), { ssr: false, loading: () => null });

const RM = "(prefers-reduced-motion: reduce)";
const subscribeRM = (cb: () => void) => {
  const m = window.matchMedia(RM);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};

// Probed once per page: a fresh probe per render would leak WebGL contexts.
let webglCache: boolean | undefined;
function hasWebGL() {
  if (webglCache !== undefined) return webglCache;
  try {
    const c = document.createElement("canvas");
    const gl = c.getContext("webgl2") || c.getContext("webgl");
    webglCache = !!gl;
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  } catch {
    webglCache = false;
  }
  return webglCache;
}

/**
 * Lazy, viewport-aware 3D mannequin. Renders a soft placeholder until the scene loads
 * (or forever if WebGL is unavailable), pauses rendering when off-screen.
 */
export function Mannequin3D({
  area,
  onSelect,
  mode,
  className = "",
}: {
  area: Area | null;
  onSelect?: (a: Area) => void;
  mode: "hero" | "explore";
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const webgl = useSyncExternalStore(
    () => () => {},
    () => hasWebGL(),
    () => true,
  );
  const reduced = useSyncExternalStore(subscribeRM, () => window.matchMedia(RM).matches, () => false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setVisible(e.isIntersecting);
        if (e.isIntersecting) setNear(true);
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`relative ${className}`}>
      {/* Placeholder silhouette (also the no-WebGL fallback) */}
      <div aria-hidden className="pointer-events-none absolute inset-0 grid place-items-center">
        <div className="h-3/4 w-24 rounded-full bg-gradient-to-b from-white/70 to-brand-100/40 blur-xl" />
      </div>
      {near && webgl && (
        <div className="fade-in absolute inset-0">
          <MannequinScene area={area} onSelect={onSelect} reduced={reduced} mode={mode} active={visible} />
        </div>
      )}
    </div>
  );
}
