import type { IconName } from "@/content/clinic";

/** Inline stroke icons (24×24, currentColor). Decorative by default (aria-hidden). */
const PATHS: Record<IconName, React.ReactNode> = {
  back: (
    <>
      <path d="M12 3v18" />
      <path d="M9 6h6M8.5 10h7M9 14h6M9.5 18h5" />
    </>
  ),
  neck: (
    <>
      <circle cx="12" cy="6" r="3" />
      <path d="M10 9.5v3M14 9.5v3M6 20c0-4 2.5-7 6-7s6 3 6 7" />
    </>
  ),
  knee: (
    <>
      <path d="M9 3c0 5 1 7 3 9s2 5 1 9" />
      <path d="M15 3c0 4-.5 6-1.5 8" />
      <circle cx="12.5" cy="12" r="1.8" />
    </>
  ),
  shoulder: (
    <>
      <circle cx="12" cy="5" r="2.5" />
      <path d="M4 13c1.5-3 4-4.5 8-4.5s6.5 1.5 8 4.5M7 11.5V21M17 11.5V21" />
    </>
  ),
  sports: (
    <>
      <circle cx="14" cy="4.5" r="2" />
      <path d="M6 21l4-6 3 2 2 4M10 15l1-5 4 2 3-2M8 9l3 1" />
    </>
  ),
  posture: (
    <>
      <circle cx="12" cy="4" r="2" />
      <path d="M12 6.5V14M8 9h8M12 14l-3 7M12 14l3 7" />
    </>
  ),
  neuro: (
    <>
      <path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V5a3 3 0 0 0-3-1Z" />
      <path d="M15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1" />
    </>
  ),
  postop: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="4" />
      <path d="M12 8v8M8 12h8" />
    </>
  ),
  home: (
    <>
      <path d="M3 11 12 4l9 7" />
      <path d="M5 10v10h14V10M10 20v-5h4v5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  star: <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z" />,
  award: (
    <>
      <circle cx="12" cy="9" r="6" />
      <path d="m8.5 14-1.5 7 5-2.5 5 2.5-1.5-7" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="3" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </>
  ),
  stethoscope: (
    <>
      <path d="M6 3v6a4 4 0 0 0 8 0V3" />
      <path d="M10 13v2a5 5 0 0 0 10 0v-2" />
      <circle cx="20" cy="11" r="2" />
    </>
  ),
  activity: <path d="M3 12h4l3-8 4 16 3-8h4" />,
  map: (
    <>
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  phone: (
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
  ),
  whatsapp: (
    <>
      <path d="M4 20l1.3-3.9A8 8 0 1 1 8 19Z" />
      <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 1a4 4 0 0 1-2-2l1-1-1-2Z" />
    </>
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
};

export function Icon({
  name,
  className = "size-6",
  label,
}: {
  name: IconName;
  className?: string;
  /** Pass a label only when the icon carries meaning on its own. */
  label?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden={label ? undefined : true}
      role={label ? "img" : undefined}
      aria-label={label}
    >
      {PATHS[name]}
    </svg>
  );
}
