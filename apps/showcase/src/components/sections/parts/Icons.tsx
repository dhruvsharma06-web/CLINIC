import type { ReactNode } from "react";

const P: Record<string, ReactNode> = {
  page: <><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 8h6M9 12h6M9 16h3" /></>,
  pages: <><rect x="4" y="6" width="12" height="15" rx="2" /><path d="M8 3h11a1 1 0 0 1 1 1v13" /></>,
  phone: <><rect x="7" y="2" width="10" height="20" rx="2.5" /><path d="M11 18h2" /></>,
  chat: <><path d="M4 5h16v11H9l-5 4z" /></>,
  map: <><path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></>,
  search: <><circle cx="11" cy="11" r="6" /><path d="m20 20-4-4" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  palette: <><path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.5-2s0-2 1.5-2h2a3 3 0 0 0 3-3A9 9 0 0 0 12 3z" /><circle cx="8" cy="11" r="1" /><circle cx="12" cy="7.5" r="1" /><circle cx="16" cy="11" r="1" /></>,
  motion: <><path d="M3 12h4l3-7 4 14 3-7h4" /></>,
  image: <><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="9" cy="10" r="2" /><path d="m4 18 5-5 4 4 3-3 4 4" /></>,
  qr: <><rect x="4" y="4" width="6" height="6" /><rect x="14" y="4" width="6" height="6" /><rect x="4" y="14" width="6" height="6" /><path d="M14 14h3v3h-3zM19 19h1M17 20v0" /></>,
  cube: <><path d="M12 3 4 7v10l8 4 8-4V7z" /><path d="M4 7l8 4 8-4M12 11v10" /></>,
  card: <><rect x="3" y="6" width="18" height="12" rx="2" /><path d="M3 10h18" /></>,
  admin: <><circle cx="12" cy="12" r="3" /><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" /></>,
  calendar: <><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M4 10h16M9 3v4M15 3v4" /></>,
  bolt: <><path d="M13 2 5 14h6l-1 8 8-12h-6z" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></>,
  pen: <><path d="m4 20 1-4L16 5l3 3L8 19z" /></>,
  camera: <><rect x="3" y="7" width="18" height="13" rx="2" /><circle cx="12" cy="13.5" r="3.5" /><path d="M8 7l1.5-3h5L16 7" /></>,
  wrench: <><path d="M14 6a4 4 0 0 0 5 5l-9 9-4-4 9-9a4 4 0 0 0-1-1z" /></>,
  check: <><path d="m5 12 5 5 9-10" /></>,
  rocket: <><path d="M12 3c4 2 6 6 5 11l-3 3h-4l-3-3C6 9 8 5 12 3z" /><circle cx="12" cy="10" r="1.5" /><path d="M9 18l-2 3M15 18l2 3" /></>,
  eye: <><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></>,
  hammer: <><path d="M14 4l6 6-3 3-6-6zM12 9 4 17l3 3 8-8" /></>,
  heart: <><path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z" /></>,
  star: <><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" /></>,
};

export type IconName = keyof typeof P;

export function Ico({ name, className = "size-6" }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {P[name] ?? P.star}
    </svg>
  );
}

const KEYS: [RegExp, string][] = [
  [/payment|razorpay/i, "card"], [/admin/i, "admin"], [/booking form|booking/i, "calendar"], [/qr/i, "qr"],
  [/3d|video/i, "cube"], [/whatsapp|call/i, "chat"], [/map|timing/i, "map"], [/seo|schema/i, "search"],
  [/build|priority|changes/i, "bolt"], [/mobile/i, "phone"], [/style|design/i, "palette"], [/animation|motion/i, "motion"],
  [/gallery|review/i, "image"], [/pages/i, "pages"], [/one-page|page/i, "page"], [/everything/i, "check"],
];
export const iconFor = (text: string) => KEYS.find(([r]) => r.test(text))?.[1] ?? "check";
