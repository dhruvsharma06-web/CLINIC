/**
 * SINGLE SOURCE OF TRUTH for every client fact on the site.
 * Owner: lead architect. Section components READ this file; they never hard-code
 * clinic facts, numbers, names, links or reviews.
 *
 * Rules (from the clinic brief):
 *  - Never invent reviews, ratings, patient counts, degrees or results.
 *  - Unknown values stay as "[ADD …]" placeholders (see isPlaceholder()).
 *  - Numbers that are still unknown are `null`; components must hide or show a
 *    placeholder for them, never a made-up number.
 */

export const PLACEHOLDER_PREFIX = "[ADD";
export const isPlaceholder = (v: unknown): boolean =>
  v == null || (typeof v === "string" && v.startsWith(PLACEHOLDER_PREFIX));

export type IconName =
  | "back"
  | "neck"
  | "knee"
  | "shoulder"
  | "sports"
  | "posture"
  | "neuro"
  | "postop"
  | "home"
  | "clock"
  | "star"
  | "award"
  | "calendar"
  | "stethoscope"
  | "activity"
  | "map"
  | "phone"
  | "whatsapp"
  | "menu"
  | "close";

export type Treatment = {
  id: string;
  /** Body area for the "Where does it hurt?" finder. */
  area: "back" | "neck" | "knee" | "shoulder" | "sports" | "other";
  icon: IconName;
  title: string;
  line: string;
};

export type Review = {
  name: string;
  source: "Google" | "Practo" | "Justdial";
  text: string;
  rating: 1 | 2 | 3 | 4 | 5;
};

export type DayHours = {
  day: "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat" | "Sun";
  /** e.g. "10:00–13:00, 17:00–21:00", "Closed", or a placeholder. */
  hours: string;
};

export const clinic = {
  name: "[ADD CLINIC NAME]",
  shortName: "[ADD SHORT NAME]",
  type: "Physiotherapy clinic",
  tagline: "Move without pain again.",
  locality: "[ADD LOCALITY, e.g. Vikhroli East]",
  city: "[ADD CITY]",

  doctor: {
    name: "[ADD DOCTOR NAME]",
    degrees: "[ADD DEGREES, e.g. BPT, MPT]",
    specialisation: "[ADD SPECIALISATION]",
    registrationNo: "[ADD REGISTRATION NO.]",
    note: "[ADD ONE-LINE PERSONAL NOTE FROM THE DOCTOR]",
    /** Path under /public, or null to show a neutral illustration. Never a stock "doctor". */
    photo: null as string | null,
  },

  /** Facts shown as big number tiles / rings. null = unknown → hidden or placeholder. */
  stats: {
    yearsExperience: null as number | null,
    sinceYear: null as number | null,
    googleRating: null as number | null, // e.g. 4.9
    googleReviewCount: null as number | null,
  },

  /** Fees: show only if the doctor agreed. */
  fees: {
    show: false,
    consultationFrom: "[ADD FEE, e.g. ₹500]",
    note: "Call for fees",
  },

  contact: {
    /** Digits only, with country code, no "+" — used for wa.me. */
    whatsapp: "[ADD WHATSAPP NUMBER e.g. 919800000000]",
    /** E.164 for tel: links. */
    phone: "[ADD PHONE e.g. +919800000000]",
    phoneDisplay: "[ADD PHONE AS SHOWN]",
    email: "[ADD EMAIL]",
  },

  address: {
    line: "[ADD STREET ADDRESS]",
    landmark: "[ADD LANDMARK]",
    postalCode: "[ADD PIN CODE]",
    mapsUrl: "[ADD GOOGLE MAPS LINK]",
    /** Google Maps embed src (Share → Embed a map). */
    mapsEmbedSrc: "[ADD GOOGLE MAPS EMBED SRC]",
    access: "[ADD PARKING / LIFT / WHEELCHAIR ACCESS]",
  },

  hours: [
    { day: "Mon", hours: "[ADD]" },
    { day: "Tue", hours: "[ADD]" },
    { day: "Wed", hours: "[ADD]" },
    { day: "Thu", hours: "[ADD]" },
    { day: "Fri", hours: "[ADD]" },
    { day: "Sat", hours: "[ADD]" },
    { day: "Sun", hours: "[ADD]" },
  ] as DayHours[],

  homeVisits: {
    offered: true, // [CONFIRM WITH CLIENT]
    areas: ["[ADD AREA 1]", "[ADD AREA 2]", "[ADD AREA 3]"],
    days: "[ADD DAYS]",
  },

  /**
   * Plain-words conditions, 8 cards. Lines are generic descriptions, not promises.
   * [CONFIRM WITH CLIENT] — replace with the doctor's own top 6–8 treatments before launch.
   */
  treatments: [
    { id: "back", area: "back", icon: "back", title: "Back pain", line: "Lower and upper back pain, slipped disc, sciatica." },
    { id: "neck", area: "neck", icon: "neck", title: "Neck pain", line: "Stiff neck, cervical pain, desk-work strain." },
    { id: "knee", area: "knee", icon: "knee", title: "Knee pain", line: "Arthritis, ligament strain, knee replacement rehab." },
    { id: "shoulder", area: "shoulder", icon: "shoulder", title: "Shoulder pain", line: "Frozen shoulder, rotator cuff, reduced reach." },
    { id: "sports", area: "sports", icon: "sports", title: "Sports injury", line: "Sprains, strains and safe return to play." },
    { id: "postop", area: "other", icon: "postop", title: "Post-surgery rehab", line: "Regain strength and movement after surgery." },
    { id: "neuro", area: "other", icon: "neuro", title: "Neuro rehab", line: "Stroke and nerve-condition recovery exercises." },
    { id: "posture", area: "other", icon: "posture", title: "Posture correction", line: "Fix the habits behind recurring aches." },
  ] as Treatment[],

  /** "Why choose us" — must be backed by confirmed facts; text placeholders until then. */
  whyUs: [
    { icon: "award", title: "[ADD FACT 1, e.g. 12 years of practice]", line: "[ADD ONE LINE]" },
    { icon: "star", title: "[ADD FACT 2, e.g. 4.9★ on Google]", line: "[ADD ONE LINE]" },
    { icon: "activity", title: "[ADD FACT 3, e.g. one-to-one sessions]", line: "[ADD ONE LINE]" },
  ] as { icon: IconName; title: string; line: string }[],

  /** REAL reviews only (with permission). Empty until the client provides them. */
  reviews: [] as Review[],

  faq: [
    { q: "How much does a session cost?", a: "[ADD FEES ANSWER or 'Please call us for current fees.']" },
    { q: "What should I bring?", a: "[ADD e.g. Any reports, X-rays or prescriptions, and comfortable clothes.]" },
    { q: "How long is a session?", a: "[ADD SESSION LENGTH]" },
    { q: "Do you do home visits?", a: "[ADD HOME VISIT ANSWER]" },
    { q: "Is insurance accepted?", a: "[ADD INSURANCE ANSWER]" },
  ],

  social: {
    instagram: "[ADD INSTAGRAM URL]",
    facebook: "[ADD FACEBOOK URL]",
    google: "[ADD GOOGLE PROFILE URL]",
    googleReviews: "[ADD GOOGLE REVIEWS URL]",
    practo: "[ADD PRACTO URL]",
  },

  site: {
    url: "https://example.com", // [ADD DOMAIN]
    credit: "Website by Dhruv Sharma",
  },
} as const;

export type Clinic = typeof clinic;
