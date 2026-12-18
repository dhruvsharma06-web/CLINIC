/** Geometric ember-duotone portrait: bold silhouette + initials. Decorative; name is in the card text. */
export function Portrait({ initials, seed }: { initials: string; seed: number }) {
  const shift = (seed % 4) * 14;
  return (
    <svg viewBox="0 0 240 280" className="h-full w-full" role="img" aria-label={`Illustrated portrait, initials ${initials}`} preserveAspectRatio="xMidYMid slice">
      <rect width="240" height="280" className="portrait-bg" />
      <circle cx={70 + shift} cy="70" r="90" className="portrait-sun" />
      <path d={`M0 280 L0 ${210 - shift / 2} L70 170 L120 205 L170 160 L240 ${200 - shift / 2} L240 280Z`} className="portrait-hill" />
      <circle cx="120" cy="108" r="38" className="portrait-body" />
      <path d="M44 280c0-56 34-96 76-96s76 40 76 96Z" className="portrait-body" />
      <text x="120" y="262" textAnchor="middle" className="portrait-init">{initials}</text>
    </svg>
  );
}
