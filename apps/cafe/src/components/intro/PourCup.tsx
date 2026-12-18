/**
 * The hero cup, drawn in SVG with named parts the intro timeline animates (data-p="...").
 * Server-rendered in its FINAL state (cup full, latte art on), so no-JS and reduced-motion
 * visitors see a finished latte; the timeline rewinds it to empty only when it will play.
 */
export function PourCup({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 440" className={className} role="img" aria-label="A latte with a rosetta pattern, steam rising">
      <defs>
        <radialGradient id="pc-crema" cx="50%" cy="45%" r="60%">
          <stop offset="0" stopColor="#e7a865" />
          <stop offset=".55" stopColor="#b66b2c" />
          <stop offset="1" stopColor="#5b2c12" />
        </radialGradient>
        <radialGradient id="pc-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ffb86b" stopOpacity=".55" />
          <stop offset="1" stopColor="#ffb86b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="pc-cup" x1="0" x2="1">
          <stop offset="0" stopColor="#fffaf2" />
          <stop offset=".7" stopColor="#f3e3d0" />
          <stop offset="1" stopColor="#d9bfa1" />
        </linearGradient>
        <linearGradient id="pc-stream" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a1a0b" />
          <stop offset="1" stopColor="#8a4a1d" />
        </linearGradient>
        <clipPath id="pc-surface">
          <ellipse cx="200" cy="232" rx="104" ry="27" />
        </clipPath>
        <radialGradient id="pc-puff">
          <stop offset="0" stopColor="#fff" stopOpacity=".9" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="pc-shadow">
          <stop offset=".4" stopColor="#000" stopOpacity=".45" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="pc-cglow">
          <stop offset="0" stopColor="#ffd29a" stopOpacity=".5" />
          <stop offset="1" stopColor="#ffd29a" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Glow behind the cup */}
      <ellipse data-p="glow" cx="200" cy="250" rx="190" ry="150" fill="url(#pc-glow)" />

      {/* Machine group head + spouts */}
      <g data-p="machine" opacity="0">
        <rect x="120" y="-30" width="160" height="44" rx="10" fill="#120904" />
        <rect x="150" y="12" width="100" height="16" rx="6" fill="#26140a" />
        <path d="M184 28 h12 l-2 14 h-8 Z M204 28 h12 l-2 14 h-8 Z" fill="#3a2215" />
      </g>

      {/* Saucer */}
      <ellipse cx="200" cy="378" rx="190" ry="48" fill="url(#pc-shadow)" />
      <ellipse cx="200" cy="362" rx="168" ry="40" fill="url(#pc-cup)" />
      <ellipse cx="200" cy="358" rx="92" ry="18" fill="none" stroke="#c9a989" strokeWidth="3" opacity=".6" />

      {/* Handle */}
      <path d="M318 248 c56 -10 64 62 10 78 l-20 6" fill="none" stroke="#e8d4bd" strokeWidth="20" strokeLinecap="round" />
      <path d="M318 248 c56 -10 64 62 10 78 l-20 6" fill="none" stroke="#fffaf2" strokeWidth="10" strokeLinecap="round" />

      {/* Cup body */}
      <path d="M78 232 L96 312 Q200 372 304 312 L322 232 Z" fill="url(#pc-cup)" />
      <path d="M100 248 L112 306" stroke="#fff" strokeWidth="10" strokeLinecap="round" opacity=".7" />
      <ellipse cx="200" cy="232" rx="122" ry="36" fill="#fffaf2" />

      {/* Drink surface, clipped to the rim */}
      <g clipPath="url(#pc-surface)">
        <rect x="80" y="190" width="240" height="90" fill="#2a1207" />
        <g data-p="liquid">
          <ellipse data-p="espresso" cx="200" cy="232" rx="104" ry="27" fill="url(#pc-crema)" />
          <ellipse data-p="milk" cx="200" cy="232" rx="104" ry="27" fill="#c88a55" />
          <ellipse data-p="crema-glow" cx="200" cy="230" rx="70" ry="18" fill="url(#pc-cglow)" />
        </g>
        {/* Latte art: a layered heart, drawn top-down then squashed onto the surface */}
        <g data-p="art">
          <g transform="translate(200 232) scale(1 .27) translate(-200 -232)">
            <path d="M200 318 C110 268 104 176 160 168 C184 165 196 182 200 196 C204 182 216 165 240 168 C296 176 290 268 200 318 Z" fill="#fff8ee" />
            <path d="M200 300 C134 262 132 196 170 190 C186 188 196 200 200 210 C204 200 214 188 230 190 C268 196 266 262 200 300 Z" fill="#e9c7a6" />
            <path d="M200 284 C152 256 152 214 178 210 C190 209 197 218 200 226 C203 218 210 209 222 210 C248 214 248 256 200 284 Z" fill="#fff8ee" />
            <path d="M200 268 C170 250 170 228 186 226 C194 226 198 232 200 238 C202 232 206 226 214 226 C230 228 230 250 200 268 Z" fill="#e9c7a6" />
            <path d="M200 150 L200 316" stroke="#fff8ee" strokeWidth="6" strokeLinecap="round" />
          </g>
        </g>
      </g>
      <ellipse cx="200" cy="232" rx="122" ry="36" fill="none" stroke="#e8d4bd" strokeWidth="4" />

      {/* Pour stream (scaled from the spout down to the surface) */}
      <rect data-p="stream" x="195" y="40" width="10" height="190" rx="5" fill="url(#pc-stream)" opacity="0" />

      {/* Steam: particles the timeline loops; static wisps for everyone else */}
      <g data-p="steam" fill="url(#pc-puff)">
        {[
          [170, 170, 10],
          [200, 160, 14],
          [232, 172, 11],
          [186, 140, 9],
          [218, 132, 12],
          [200, 112, 8],
          [178, 104, 7],
          [226, 96, 9],
        ].map(([cx, cy, r], i) => (
          <circle key={i} data-steam cx={cx} cy={cy} r={r * 2} opacity=".16" />
        ))}
      </g>
    </svg>
  );
}
