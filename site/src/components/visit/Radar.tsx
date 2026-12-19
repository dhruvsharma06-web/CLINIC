import { Icon } from "@/components/ui/Icon";

/** Decorative location radar: rings pulse out from a teal pin. Static under reduced motion. */
export function Radar({ className = "" }: { className?: string }) {
  const rings = [0, 1, 2, 3];
  return (
    <div aria-hidden className={`pointer-events-none select-none ${className}`}>
      <style>{`
        @keyframes vr-ring { 0% { transform: scale(.25); opacity: .55; } 100% { transform: scale(1); opacity: 0; } }
        @keyframes vr-spin { to { transform: rotate(360deg); } }
        .vr-ring { transform-box: fill-box; transform-origin: center; animation: vr-ring 6s cubic-bezier(.2,.6,.3,1) infinite; }
        .vr-orbit { transform-box: fill-box; transform-origin: center; animation: vr-spin 60s linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          .vr-ring { animation: none; opacity: .22; transform: none; }
          .vr-orbit { animation: none; }
        }
      `}</style>
      <div className="relative aspect-square w-full">
        <div className="absolute inset-[18%] rounded-full bg-[radial-gradient(closest-side,var(--color-brand-300),transparent)] opacity-[.30]" />
        <svg viewBox="0 0 400 400" className="absolute inset-0 size-full">
          <g fill="none" stroke="var(--brand-600)" strokeWidth="1.2">
            {rings.map((i) => (
              <circle
                key={i}
                className="vr-ring"
                cx="200"
                cy="200"
                r={196 - i * 14}
                style={{ animationDelay: `${i * 1.5}s` }}
              />
            ))}
          </g>
          <g className="vr-orbit" fill="none" stroke="var(--brand-400)" strokeWidth="1" strokeDasharray="2 7" strokeLinecap="round">
            <circle cx="200" cy="200" r="120" />
            <circle cx="200" cy="200" r="70" opacity=".6" />
            <circle cx="320" cy="200" r="5" fill="var(--brand-600)" stroke="none" />
          </g>
          <g stroke="var(--line)" strokeWidth="1">
            <path d="M200 20v360M20 200h360" />
          </g>
        </svg>
        <div className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-brand-700 text-white shadow-[0_14px_34px_-8px_rgb(27_89_97/0.6)] ring-8 ring-white/60">
          <Icon name="map" className="size-7" />
        </div>
      </div>
    </div>
  );
}
