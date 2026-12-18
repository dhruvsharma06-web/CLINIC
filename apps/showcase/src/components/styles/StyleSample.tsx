"use client";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { styleById, type StyleId, type Trait } from "@/content/styles";
import "./styles.css";

const TITLE = "Your business";

/** One neutral sample card drawn in any of the styles. `extra` layers a second style's signature trait on top. */
export function StyleSample({ variant, extra, big = false }: { variant: StyleId; extra?: StyleId; big?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  const [booked, setBooked] = useState(false);

  const traits: Trait[] = [styleById(variant).trait];
  if (extra && extra !== variant) traits.push(styleById(extra).trait);
  const has = (t: Trait) => traits.includes(t);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setSeen(true);
        io.disconnect();
      }
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!has("tilt") || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.setProperty("--rx", `${(x * 22).toFixed(1)}deg`);
    e.currentTarget.style.setProperty("--ry", `${(-y * 22).toFixed(1)}deg`);
  };
  const onLeave = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  };

  return (
    <div
      ref={root}
      className={`ss ss-v-${variant} ${big ? "ss-big" : ""}`}
      data-t={traits.join(" ")}
      data-in={seen ? "1" : "0"}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      {has("curve") && (
        <div className="ss-blobs" aria-hidden="true">
          <span /><span /><span />
        </div>
      )}
      {has("pop") && (
        <div className="ss-shapes" aria-hidden="true">
          <span /><span /><span /><span />
        </div>
      )}
      {has("retro") && <div className="ss-stars" aria-hidden="true">✦ ✧ ✦</div>}
      <div className="ss-card">
        {has("sketch") && (
          <svg className="ss-sketch" viewBox="0 0 200 120" preserveAspectRatio="none" aria-hidden="true">
            <path d="M4 8 C40 3 90 9 130 4 S190 7 196 6 C198 40 193 80 197 114 C150 118 100 112 60 117 S14 113 4 115 C7 80 2 40 4 8Z" />
            <path d="M8 12 C60 8 120 11 192 10" />
          </svg>
        )}
        {has("kinetic") ? (
          <h4 className="ss-title ss-k" aria-label={TITLE}>
            {TITLE.split("").map((c, i) => (
              <span key={i} aria-hidden="true" style={{ "--i": i } as CSSProperties}>
                {c === " " ? " " : c}
              </span>
            ))}
          </h4>
        ) : (
          <h4 className="ss-title">{TITLE}</h4>
        )}
        {has("sketch") && (
          <svg className="ss-squiggle" viewBox="0 0 120 10" aria-hidden="true">
            <path d="M2 6 C12 1 18 9 28 5 S44 1 54 6 S72 9 82 4 S102 2 118 6" />
          </svg>
        )}
        <p className="ss-stat">Open · 9 am – 9 pm</p>
        {has("bars") && (
          <div className="ss-bars" aria-hidden="true">
            {[40, 65, 50, 80, 62, 95].map((h, i) => (
              <i key={i} style={{ "--h2": `${h}%`, "--i": i } as CSSProperties} />
            ))}
          </div>
        )}
        {has("steps") && (
          <div className="ss-steps" aria-hidden="true">
            <i /><i /><i />
          </div>
        )}
        {has("grid") && (
          <div className="ss-mini" aria-hidden="true">
            <i /><i /><i />
          </div>
        )}
        <button type="button" className="ss-btn" aria-pressed={booked} onClick={() => setBooked((b) => !b)}>
          {booked ? "Booked" : "Book now"}
        </button>
      </div>
    </div>
  );
}
