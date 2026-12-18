export type SceneKind = "counter" | "window" | "latte" | "beans" | "lights" | "pastry" | "portrait";

/** Flat SVG stand-in scenes (viewBox 400x300). Replaced by real photos later. */
export function Scene({ kind, label, className = "" }: { kind: SceneKind; label: string; className?: string }) {
  return (
    <svg viewBox="0 0 400 300" role="img" aria-label={label} preserveAspectRatio="xMidYMid slice" className={`block size-full ${className}`}>
      {kind === "counter" && (
        <g>
          <rect width="400" height="300" fill="var(--bean-200)" />
          <rect y="0" width="400" height="120" fill="var(--bean-300)" />
          {[60, 150, 240, 330].map((x) => (
            <g key={x}>
              <line x1={x} y1="0" x2={x} y2="38" stroke="var(--bean-900)" strokeWidth="3" />
              <path d={`M${x - 22} 62 a22 22 0 0 1 44 0z`} fill="var(--bean-500)" transform={`translate(0 0)`} />
            </g>
          ))}
          <rect x="30" y="100" width="130" height="70" rx="10" fill="var(--bean-800)" />
          <rect x="44" y="84" width="40" height="24" rx="5" fill="var(--bean-950)" />
          <circle cx="130" cy="130" r="14" fill="var(--bean-400)" />
          <rect y="180" width="400" height="120" fill="var(--bean-900)" />
          <rect y="172" width="400" height="16" fill="var(--bean-600)" />
          {[220, 280, 340].map((x) => (
            <g key={x}>
              <rect x={x - 16} y="146" width="32" height="26" rx="6" fill="#fffdf9" />
              <rect x={x - 12} y="150" width="24" height="5" rx="2" fill="var(--bean-700)" />
            </g>
          ))}
        </g>
      )}
      {kind === "window" && (
        <g>
          <rect width="400" height="300" fill="var(--bean-100)" />
          <rect x="40" y="30" width="320" height="150" rx="14" fill="#cfe3ff" />
          <path d="M40 150 L120 90 L190 140 L260 80 L360 150 V180 H40Z" fill="#9db8e6" />
          <circle cx="310" cy="70" r="20" fill="#ffe08a" />
          <line x1="200" y1="30" x2="200" y2="180" stroke="var(--bean-800)" strokeWidth="8" />
          <rect x="30" y="176" width="340" height="14" rx="5" fill="var(--bean-700)" />
          <rect y="190" width="400" height="110" fill="var(--bean-800)" />
          {[110, 290].map((x) => (
            <g key={x}>
              <rect x={x - 38} y="210" width="76" height="12" rx="6" fill="var(--bean-400)" />
              <rect x={x - 6} y="222" width="12" height="60" fill="var(--bean-950)" />
              <rect x={x - 22} y="276" width="44" height="8" rx="4" fill="var(--bean-950)" />
            </g>
          ))}
        </g>
      )}
      {kind === "latte" && (
        <g>
          <rect width="400" height="300" fill="var(--bean-700)" />
          <circle cx="200" cy="150" r="128" fill="#fffdf9" />
          <circle cx="200" cy="150" r="104" fill="var(--bean-500)" />
          <circle cx="200" cy="150" r="92" fill="var(--bean-300)" />
          <path d="M200 215 C130 170 140 108 200 128 C260 108 270 170 200 215Z" fill="#fffaf3" />
          <path d="M200 196 C160 164 168 134 200 146 C232 134 240 164 200 196Z" fill="var(--bean-300)" />
          <path d="M200 205 V150" stroke="var(--bean-300)" strokeWidth="5" strokeLinecap="round" />
          <path d="M326 150 a36 36 0 0 1 0 0" />
        </g>
      )}
      {kind === "beans" && (
        <g>
          <rect width="400" height="300" fill="var(--bean-900)" />
          {Array.from({ length: 28 }, (_, i) => {
            const x = (i % 7) * 62 + (Math.floor(i / 7) % 2 ? 34 : 6);
            const y = Math.floor(i / 7) * 74 + 22;
            const r = ((i * 37) % 40) - 20;
            return (
              <g key={i} transform={`translate(${x + 20} ${y + 22}) rotate(${r})`}>
                <ellipse rx="26" ry="17" fill={i % 3 ? "var(--bean-700)" : "var(--bean-600)"} />
                <path d="M-22 0 C-8 -9 8 9 22 0" fill="none" stroke="var(--bean-950)" strokeWidth="3" strokeLinecap="round" />
              </g>
            );
          })}
        </g>
      )}
      {kind === "lights" && (
        <g>
          <rect width="400" height="300" fill="var(--bean-950)" />
          <path d="M0 40 Q200 110 400 40" fill="none" stroke="var(--bean-700)" strokeWidth="3" />
          {[40, 100, 160, 220, 280, 340].map((x, i) => {
            const y = 40 + 70 * (1 - Math.pow((x - 200) / 200, 2)) * 0.5 + 18;
            return (
              <g key={x}>
                <circle cx={x} cy={y + 10} r="26" fill="#ffd27a" opacity=".22" />
                <circle cx={x} cy={y + 10} r={i % 2 ? 10 : 12} fill="#ffd27a" />
              </g>
            );
          })}
          <rect y="220" width="400" height="80" fill="var(--bean-900)" />
          <rect x="60" y="190" width="120" height="14" rx="7" fill="var(--bean-500)" />
          <rect x="110" y="204" width="12" height="56" fill="var(--bean-700)" />
          <rect x="240" y="190" width="100" height="14" rx="7" fill="var(--bean-500)" />
          <rect x="284" y="204" width="12" height="56" fill="var(--bean-700)" />
        </g>
      )}
      {kind === "pastry" && (
        <g>
          <rect width="400" height="300" fill="var(--bean-200)" />
          <rect x="30" y="30" width="340" height="230" rx="16" fill="rgba(255,255,255,.55)" stroke="var(--bean-800)" strokeWidth="6" />
          <line x1="30" y1="145" x2="370" y2="145" stroke="var(--bean-800)" strokeWidth="5" />
          {[80, 160, 240, 320].map((x, i) => (
            <g key={x}>
              <path d={`M${x - 28} 135 q28 -50 56 0z`} fill={i % 2 ? "var(--bean-500)" : "#e2a35c"} />
              <rect x={x - 26} y="250" width="52" height="0" />
              <circle cx={x} cy="238" r="22" fill="#e2a35c" />
              <circle cx={x} cy="238" r="9" fill="var(--bean-800)" />
            </g>
          ))}
        </g>
      )}
      {kind === "portrait" && (
        <g>
          <rect width="400" height="300" fill="var(--bean-300)" />
          <circle cx="130" cy="110" r="38" fill="var(--bean-700)" />
          <path d="M70 280 q10 -110 60 -110 q50 0 60 110z" fill="var(--bean-900)" />
          <circle cx="270" cy="105" r="36" fill="var(--bean-600)" />
          <path d="M214 280 q10 -105 56 -105 q46 0 56 105z" fill="var(--bean-500)" />
          <path d="M60 280 H340" stroke="var(--bean-950)" strokeWidth="14" />
          <rect x="176" y="190" width="48" height="40" rx="8" fill="#fffdf9" />
        </g>
      )}
    </svg>
  );
}
