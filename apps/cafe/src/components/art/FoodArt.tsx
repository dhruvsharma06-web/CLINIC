import { useId } from "react";
import type { ArtId } from "@/content/menu";

/**
 * Flat illustrated drinks and food (SVG, viewBox 200x200), drawn in the coffee palette.
 * Stand-ins until the café's own photos arrive: see public/placeholders/README.md.
 */
const C = {
  ink: "var(--bean-950)",
  deep: "var(--bean-800)",
  coffee: "var(--bean-700)",
  crema: "var(--bean-400)",
  caramel: "var(--bean-500)",
  milk: "#fffaf3",
  foam: "var(--bean-100)",
  latte: "var(--bean-300)",
  cup: "#fffdf9",
  glass: "rgba(255,255,255,.42)",
  steel: "#c9cdd3",
  steelDark: "#8f959e",
  choc: "#3a1d10",
  bread: "#e2a35c",
  breadDark: "#b8742f",
  green: "#6f9a3a",
  red: "#c4442c",
};

function Steam({ x = 100, y = 46 }: { x?: number; y?: number }) {
  return (
    <g className="steam" fill="none" stroke={C.milk} strokeWidth="5" strokeLinecap="round" opacity=".9">
      <path d={`M${x - 18} ${y} c-8 -10 8 -16 0 -28`} />
      <path d={`M${x} ${y - 4} c-8 -10 8 -16 0 -28`} />
      <path d={`M${x + 18} ${y} c-8 -10 8 -16 0 -28`} />
    </g>
  );
}

/** Ceramic cup + saucer seen from three-quarters, showing the drink's surface. */
function Cup({ surface, art, small = false }: { surface: string; art?: React.ReactNode; small?: boolean }) {
  const w = small ? 46 : 58;
  return (
    <g>
      <ellipse cx="100" cy="160" rx="84" ry="20" fill={C.deep} opacity=".18" />
      <ellipse cx="100" cy="150" rx="78" ry="20" fill={C.cup} stroke={C.ink} strokeWidth="4" />
      <ellipse cx="100" cy="148" rx="40" ry="9" fill="none" stroke={C.ink} strokeWidth="2.5" opacity=".25" />
      <path
        d={`M${100 + w + 2} 96 c26 -4 34 22 10 34 l-12 4`}
        fill="none"
        stroke={C.ink}
        strokeWidth="11"
        strokeLinecap="round"
      />
      <path
        d={`M${100 + w + 2} 96 c26 -4 34 22 10 34 l-12 4`}
        fill="none"
        stroke={C.cup}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d={`M${100 - w} 86 L${100 - w + 10} 130 Q100 ${small ? 156 : 160} ${100 + w - 10} 130 L${100 + w} 86 Z`}
        fill={C.cup}
        stroke={C.ink}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <ellipse cx="100" cy="86" rx={w} ry="17" fill={C.cup} stroke={C.ink} strokeWidth="4" />
      <ellipse cx="100" cy="87" rx={w - 7} ry="12" fill={surface} />
      {art}
    </g>
  );
}

function Heart({ fill = C.milk }: { fill?: string }) {
  return <path d="M100 96 c-14 -6 -22 -14 -12 -19 c6 -3 10 1 12 4 c2 -3 6 -7 12 -4 c10 5 2 13 -12 19 Z" fill={fill} />;
}

function Rosetta() {
  return (
    <g fill={C.milk}>
      <ellipse cx="100" cy="87" rx="26" ry="8" opacity=".25" />
      <path d="M78 88 q22 -14 44 0 q-22 8 -44 0 Z" />
      <path d="M84 84 q16 -9 32 0" stroke={C.latte} strokeWidth="2" fill="none" />
      <path d="M86 91 q14 5 28 0" stroke={C.latte} strokeWidth="2" fill="none" />
      <circle cx="122" cy="87" r="3.5" />
    </g>
  );
}

/** Tall glass with layers and ice. */
function Glass({ layers, ice = true, top }: { layers: { h: number; fill: string }[]; ice?: boolean; top?: React.ReactNode }) {
  const id = useId();
  // Stack layers upwards from the glass bottom (y = 168).
  const tops = layers.map((_, i) => 168 - layers.slice(0, i + 1).reduce((a, l) => a + l.h, 0));
  const y = tops[tops.length - 1] ?? 168;
  return (
    <g>
      <ellipse cx="100" cy="174" rx="54" ry="10" fill={C.deep} opacity=".18" />
      <clipPath id={id}>
        <path d="M58 40 L68 168 Q100 178 132 168 L142 40 Z" />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        {layers.map((l, i) => (
          <rect key={i} x="50" y={tops[i]} width="100" height={l.h + 1} fill={l.fill} />
        ))}
        {ice && (
          <g fill="#fff" opacity=".55" stroke="#fff" strokeWidth="2">
            <rect x="72" y={y + 6} width="24" height="22" rx="5" transform={`rotate(-12 84 ${y + 17})`} />
            <rect x="102" y={y + 14} width="24" height="22" rx="5" transform={`rotate(14 114 ${y + 25})`} />
            <rect x="84" y={y + 36} width="22" height="20" rx="5" transform={`rotate(6 95 ${y + 46})`} />
          </g>
        )}
        <rect x="64" y="40" width="10" height="130" fill="#fff" opacity=".25" />
      </g>
      {top}
      <path d="M58 40 L68 168 Q100 178 132 168 L142 40" fill="none" stroke={C.ink} strokeWidth="4" strokeLinejoin="round" />
      <ellipse cx="100" cy="40" rx="42" ry="9" fill={C.glass} stroke={C.ink} strokeWidth="4" />
    </g>
  );
}

function Plate({ children }: { children: React.ReactNode }) {
  return (
    <g>
      <ellipse cx="100" cy="150" rx="86" ry="24" fill={C.deep} opacity=".16" />
      <ellipse cx="100" cy="142" rx="82" ry="22" fill={C.cup} stroke={C.ink} strokeWidth="4" />
      <ellipse cx="100" cy="140" rx="58" ry="13" fill="none" stroke={C.ink} strokeWidth="2.5" opacity=".2" />
      {children}
    </g>
  );
}

const ART: Record<ArtId, React.ReactNode> = {
  espresso: (
    <>
      <Steam y={62} />
      <Cup small surface={C.coffee} art={<ellipse cx="100" cy="87" rx="26" ry="6" fill={C.crema} opacity=".9" />} />
    </>
  ),
  cappuccino: (
    <>
      <Steam />
      <Cup surface={C.foam} art={<Heart fill={C.crema} />} />
    </>
  ),
  latte: (
    <>
      <Steam />
      <Cup surface={C.caramel} art={<Rosetta />} />
    </>
  ),
  kaapi: (
    <g>
      <Steam y={40} />
      <ellipse cx="100" cy="164" rx="70" ry="14" fill={C.deep} opacity=".18" />
      <path d="M44 128 Q46 160 100 162 Q154 160 156 128 Z" fill={C.steel} stroke={C.ink} strokeWidth="4" />
      <ellipse cx="100" cy="128" rx="56" ry="12" fill={C.steelDark} stroke={C.ink} strokeWidth="4" />
      <path d="M70 60 L76 134 Q100 142 124 134 L130 60 Z" fill={C.steel} stroke={C.ink} strokeWidth="4" strokeLinejoin="round" />
      <ellipse cx="100" cy="60" rx="30" ry="8" fill={C.foam} stroke={C.ink} strokeWidth="4" />
      <ellipse cx="100" cy="60" rx="20" ry="4" fill={C.latte} />
      <path d="M80 72 L84 126" stroke="#fff" strokeWidth="5" opacity=".6" strokeLinecap="round" />
    </g>
  ),
  mocha: (
    <g>
      <ellipse cx="100" cy="170" rx="56" ry="10" fill={C.deep} opacity=".18" />
      <path d="M62 70 L68 164 Q100 174 132 164 L138 70 Z" fill={C.coffee} stroke={C.ink} strokeWidth="4" strokeLinejoin="round" />
      <path d="M64 100 Q100 110 136 100 L134 120 Q100 128 66 120 Z" fill={C.choc} />
      <path d="M140 92 c24 0 26 40 -4 42" fill="none" stroke={C.ink} strokeWidth="8" strokeLinecap="round" />
      <path d="M60 70 q8 -24 24 -18 q8 -18 26 -10 q18 -10 26 8 q16 0 12 20 Z" fill={C.milk} stroke={C.ink} strokeWidth="4" strokeLinejoin="round" />
      <path d="M78 58 q10 6 20 0 q10 6 20 0" fill="none" stroke={C.choc} strokeWidth="4" strokeLinecap="round" />
      <path d="M72 80 L76 158" stroke="#fff" strokeWidth="5" opacity=".25" strokeLinecap="round" />
    </g>
  ),
  coldbrew: <Glass layers={[{ h: 112, fill: C.choc }]} />,
  icedlatte: <Glass layers={[{ h: 46, fill: C.coffee }, { h: 24, fill: C.caramel }, { h: 46, fill: C.milk }]} />,
  frappe: (
    <Glass
      ice={false}
      layers={[{ h: 120, fill: C.latte }]}
      top={
        <g>
          <path d="M120 8 L108 60" stroke="#fff" strokeWidth="9" strokeLinecap="round" />
          <path d="M60 42 q4 -26 26 -22 q10 -16 28 -6 q20 -6 26 14 q6 8 0 14 Z" fill={C.milk} stroke={C.ink} strokeWidth="4" strokeLinejoin="round" />
          <path d="M70 32 q10 10 20 0 q10 10 20 0 q10 10 20 0" fill="none" stroke={C.caramel} strokeWidth="5" strokeLinecap="round" />
        </g>
      }
    />
  ),
  shake: (
    <Glass
      ice={false}
      layers={[{ h: 90, fill: C.crema }, { h: 30, fill: C.foam }]}
      top={<circle cx="100" cy="30" r="14" fill={C.milk} stroke={C.ink} strokeWidth="4" />}
    />
  ),
  bun: (
    <Plate>
      <path d="M44 128 q0 -46 56 -48 q56 2 56 48 Z" fill={C.bread} stroke={C.ink} strokeWidth="4" strokeLinejoin="round" />
      <rect x="46" y="124" width="108" height="14" rx="4" fill="#ffe08a" stroke={C.ink} strokeWidth="4" />
      <path d="M48 140 q52 14 104 0 l-2 6 q-50 12 -100 0 Z" fill={C.breadDark} stroke={C.ink} strokeWidth="4" />
      <path d="M70 100 q14 -10 30 -8" fill="none" stroke="#fff" strokeWidth="5" opacity=".4" strokeLinecap="round" />
    </Plate>
  ),
  pav: (
    <Plate>
      <ellipse cx="78" cy="126" rx="34" ry="16" fill="#7a2f16" stroke={C.ink} strokeWidth="4" />
      <circle cx="70" cy="120" r="3" fill={C.green} />
      <circle cx="84" cy="124" r="3" fill={C.green} />
      <circle cx="76" cy="130" r="2.5" fill="#ffd35c" />
      <rect x="108" y="98" width="40" height="34" rx="12" fill={C.bread} stroke={C.ink} strokeWidth="4" />
      <rect x="120" y="108" width="40" height="34" rx="12" fill={C.bread} stroke={C.ink} strokeWidth="4" />
    </Plate>
  ),
  sandwich: (
    <Plate>
      <path d="M50 132 L100 74 L150 132 Z" fill="#f3d6a8" stroke={C.ink} strokeWidth="4" strokeLinejoin="round" />
      <path d="M58 124 L100 80 L142 124" fill="none" stroke={C.green} strokeWidth="6" />
      <path d="M64 118 L100 86 L136 118" fill="none" stroke="#f2a65a" strokeWidth="7" />
      <path d="M54 132 L146 132" stroke={C.breadDark} strokeWidth="6" />
    </Plate>
  ),
  croissant: (
    <Plate>
      <path d="M40 124 q20 -48 60 -50 q40 2 60 50 q-14 10 -26 2 q-10 -26 -34 -28 q-24 2 -34 28 q-12 8 -26 -2 Z" fill={C.bread} stroke={C.ink} strokeWidth="4" strokeLinejoin="round" />
      <path d="M78 82 q6 20 -4 40 M100 76 v44 M122 82 q-6 20 4 40" fill="none" stroke={C.breadDark} strokeWidth="4" strokeLinecap="round" />
    </Plate>
  ),
  brownie: (
    <Plate>
      <path d="M52 112 L92 92 L150 106 L110 128 Z" fill="#5a2d17" stroke={C.ink} strokeWidth="4" strokeLinejoin="round" />
      <path d="M52 112 L110 128 L110 146 L52 130 Z" fill={C.choc} stroke={C.ink} strokeWidth="4" strokeLinejoin="round" />
      <path d="M110 128 L150 106 L150 124 L110 146 Z" fill="#2a140a" stroke={C.ink} strokeWidth="4" strokeLinejoin="round" />
      <g fill="#fff">
        <rect x="84" y="104" width="4" height="4" transform="rotate(20 86 106)" />
        <rect x="104" y="108" width="3" height="3" />
        <rect x="118" y="104" width="4" height="4" transform="rotate(-15 120 106)" />
      </g>
    </Plate>
  ),
  tiramisu: (
    <g>
      <ellipse cx="100" cy="170" rx="56" ry="10" fill={C.deep} opacity=".18" />
      <rect x="54" y="62" width="92" height="104" rx="14" fill={C.glass} stroke={C.ink} strokeWidth="4" />
      <rect x="58" y="130" width="84" height="30" rx="8" fill={C.coffee} />
      <rect x="58" y="106" width="84" height="24" fill={C.milk} />
      <rect x="58" y="88" width="84" height="18" fill={C.crema} />
      <rect x="58" y="74" width="84" height="14" fill={C.milk} />
      <rect x="58" y="70" width="84" height="6" fill="#5a2d17" />
      <rect x="48" y="50" width="104" height="16" rx="6" fill={C.caramel} stroke={C.ink} strokeWidth="4" />
    </g>
  ),
  cheesecake: (
    <Plate>
      <path d="M48 120 L138 84 L152 118 Z" fill="#fff3d6" stroke={C.ink} strokeWidth="4" strokeLinejoin="round" />
      <path d="M48 120 L152 118 L152 136 L48 138 Z" fill="#ffe9bf" stroke={C.ink} strokeWidth="4" strokeLinejoin="round" />
      <path d="M48 132 L152 130 L152 138 L48 140 Z" fill={C.breadDark} />
      <path d="M60 114 L140 86" stroke={C.caramel} strokeWidth="7" strokeLinecap="round" />
    </Plate>
  ),
};

export function FoodArt({ art, className = "", title }: { art: ArtId; className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title && <title>{title}</title>}
      {ART[art]}
    </svg>
  );
}
