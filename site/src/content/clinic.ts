/**
 * SINGLE SOURCE OF TRUTH for every client fact on the site.
 * Owner: lead architect. Section components READ this file; they never hard-code
 * clinic facts, numbers, names, links or reviews.
 *
 * The current values are a FICTIONAL DEMO (see `demo` below).
 *
 * Rules for real clients (from the clinic brief):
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

/** Per-area detail for the 3D "Where does it hurt?" explorer. Demo values in demo mode. */
export type AreaInfo = {
  area: Treatment["area"];
  label: string;
  sub: string;
  tags: string[];
  summary: string;
  notes: { k: string; v: string }[];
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
  /**
   * DEMO MODE — this build is a portfolio/sample site for a FICTIONAL clinic.
   * Every name, number and review below is sample content, labelled as such on the page.
   * When true: WhatsApp buttons open WhatsApp's share picker (no real number), the site is
   * noindex, and no business schema is emitted. For a real client set `demo: false` and
   * replace every value with the client's confirmed facts (see docs/placeholders.md).
   */
  demo: true,

  name: "Movewell Physio Studio",
  shortName: "Movewell",
  type: "Physiotherapy clinic",
  tagline: "Move without pain again.",
  locality: "Vikhroli East",
  city: "Mumbai",
  /** IANA time zone the opening hours are in (drives "Open now"). */
  timeZone: "Asia/Kolkata",

  doctor: {
    name: "Dr. Ananya Rao (PT)",
    degrees: "BPT, MPT (Musculoskeletal)",
    specialisation: "Spine, sports and post-surgery rehab",
    registrationNo: "DEMO-MSPT-0000",
    note: "I listen first, then build a plan you can actually stick to.",
    /** Path under /public, or null to show a neutral illustration. Never a stock "doctor". */
    photo: null as string | null,
  },

  /** Facts shown as big number tiles / rings. null = unknown → hidden or placeholder. */
  stats: {
    yearsExperience: 12 as number | null,
    sinceYear: 2014 as number | null,
    googleRating: 4.9 as number | null,
    googleReviewCount: 212 as number | null,
  },

  /** Fees: show only if the doctor agreed. */
  fees: {
    show: true,
    consultationFrom: "₹600",
    note: "First assessment, about 45 minutes",
  },

  /** Session packages (demo prices). Shown on the Treatments page when fees.show is true. */
  packages: [
    { name: "First assessment", price: "₹600", unit: "one visit", points: ["Full movement assessment", "Diagnosis explained simply", "Home exercise plan"], featured: false },
    { name: "Recovery pack", price: "₹5,500", unit: "10 sessions", points: ["Save ₹500 vs single sessions", "Progress check every 3rd visit", "WhatsApp support between visits"], featured: true },
    { name: "Home visit", price: "₹900", unit: "per visit", points: ["Physio comes to you", "Ideal after surgery", "Mon – Sat afternoons"], featured: false },
  ] as { name: string; price: string; unit: string; points: string[]; featured: boolean }[],

  contact: {
    /** Digits only, with country code, no "+" — used for wa.me. Ignored in demo mode. */
    whatsapp: "910000000000",
    /** E.164 for tel: links. Deliberately not a real number in the demo. */
    phone: "+910000000000",
    phoneDisplay: "+91 00000 00000",
    email: "hello@movewell.example",
  },

  address: {
    line: "2nd floor, Sample Arcade, Station Road",
    landmark: "Near Vikhroli station (East)",
    postalCode: "400083",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Vikhroli+East+Mumbai",
    /** Google Maps embed src (Share → Embed a map). Demo shows the locality, not a business. */
    mapsEmbedSrc: "https://www.google.com/maps?q=Vikhroli+East,+Mumbai&output=embed",
    access: "Lift access · 2-wheeler parking · Wheelchair friendly",
  },

  hours: [
    { day: "Mon", hours: "09:00–13:00, 17:00–21:00" },
    { day: "Tue", hours: "09:00–13:00, 17:00–21:00" },
    { day: "Wed", hours: "09:00–13:00, 17:00–21:00" },
    { day: "Thu", hours: "09:00–13:00, 17:00–21:00" },
    { day: "Fri", hours: "09:00–13:00, 17:00–21:00" },
    { day: "Sat", hours: "09:00–14:00" },
    { day: "Sun", hours: "Closed" },
  ] as DayHours[],

  homeVisits: {
    offered: true,
    areas: ["Vikhroli", "Ghatkopar", "Kanjurmarg", "Powai", "Bhandup"],
    days: "Mon – Sat, 2 pm – 5 pm",
  },

  /** Plain-words conditions, 8 cards. Lines are generic descriptions, not promises. */
  treatments: [
    { id: "back", area: "back", icon: "back", title: "Back pain", line: "Lower and upper back pain, slipped disc, sciatica." },
    { id: "neck", area: "neck", icon: "neck", title: "Neck pain", line: "Stiff neck, cervical pain, desk-work strain." },
    { id: "knee", area: "knee", icon: "knee", title: "Knee pain", line: "Arthritis, ligament strain, knee replacement rehab." },
    { id: "shoulder", area: "shoulder", icon: "shoulder", title: "Shoulder pain", line: "Frozen shoulder, rotator cuff, reduced reach." },
    { id: "sports", area: "sports", icon: "sports", title: "Sports injury", line: "Sprains, strains and a planned return to play." },
    { id: "postop", area: "other", icon: "postop", title: "Post-surgery rehab", line: "Regain strength and movement after surgery." },
    { id: "neuro", area: "other", icon: "neuro", title: "Neuro rehab", line: "Stroke and nerve-condition recovery exercises." },
    { id: "posture", area: "other", icon: "posture", title: "Posture correction", line: "Fix the habits behind recurring aches." },
  ] as Treatment[],

  /** 3D explorer detail per body area (demo content; confirm with a real client). */
  areas: [
    {
      area: "back",
      label: "Back",
      sub: "Lower and upper back",
      tags: ["Slipped disc", "Sciatica", "Desk posture"],
      summary: "We assess how your spine moves, find what is loading it, and build strength around it so the pain stops coming back.",
      notes: [
        { k: "Typical plan", v: "6–8 sessions" },
        { k: "Session length", v: "40 min" },
        { k: "Home exercises", v: "3–4 a day" },
        { k: "Home visit", v: "Available" },
      ],
    },
    {
      area: "neck",
      label: "Neck",
      sub: "Stiffness and cervical pain",
      tags: ["Cervical spondylosis", "Tech neck", "Headaches"],
      summary: "Gentle mobilisation and posture work for the neck and upper back, with a desk set-up you can actually keep.",
      notes: [
        { k: "Typical plan", v: "4–6 sessions" },
        { k: "Session length", v: "35 min" },
        { k: "Home exercises", v: "2–3 a day" },
        { k: "Home visit", v: "Available" },
      ],
    },
    {
      area: "shoulder",
      label: "Shoulder",
      sub: "Reach, lift and rotate",
      tags: ["Frozen shoulder", "Rotator cuff", "Impingement"],
      summary: "Restore range step by step, then rebuild strength so you can reach, lift and sleep without the ache.",
      notes: [
        { k: "Typical plan", v: "8–10 sessions" },
        { k: "Session length", v: "40 min" },
        { k: "Home exercises", v: "3 a day" },
        { k: "Home visit", v: "Available" },
      ],
    },
    {
      area: "knee",
      label: "Knees",
      sub: "Walk and climb stairs again",
      tags: ["Arthritis", "Ligament strain", "Knee replacement"],
      summary: "Strength and control around the knee, from first steps after surgery to climbing stairs without holding the rail.",
      notes: [
        { k: "Typical plan", v: "8–12 sessions" },
        { k: "Session length", v: "45 min" },
        { k: "Home exercises", v: "3–4 a day" },
        { k: "Home visit", v: "Recommended post-op" },
      ],
    },
    {
      area: "sports",
      label: "Sports",
      sub: "Ankles, sprains, return to play",
      tags: ["Ankle sprain", "Hamstring", "Runner's knee"],
      summary: "A staged return-to-play plan with clear tests at each step, so you go back stronger, not just sooner.",
      notes: [
        { k: "Typical plan", v: "5–8 sessions" },
        { k: "Session length", v: "45 min" },
        { k: "Return-to-play tests", v: "Every 2 weeks" },
        { k: "Home visit", v: "On request" },
      ],
    },
    {
      area: "other",
      label: "Whole body",
      sub: "Post-surgery, neuro, posture",
      tags: ["Post-op rehab", "Stroke recovery", "Posture"],
      summary: "Longer programmes for recovery after surgery or a neurological event, built around your daily routine.",
      notes: [
        { k: "Typical plan", v: "Weekly review" },
        { k: "Session length", v: "45–60 min" },
        { k: "Carer guidance", v: "Included" },
        { k: "Home visit", v: "Available" },
      ],
    },
  ] as AreaInfo[],

  whyUs: [
    { icon: "award", title: "12 years of practice", line: "Spine, sports and post-op cases every week." },
    { icon: "star", title: "4.9★ from 212 reviews", line: "Rated by patients on Google." },
    { icon: "activity", title: "One-to-one sessions", line: "Your physio, your full session. No sharing." },
  ] as { icon: IconName; title: string; line: string }[],

  /** Demo: sample reviews (labelled "Sample reviews" on the page). Real clients: real reviews only. */
  reviews: [
    { name: "Rohit K.", source: "Google", rating: 5, text: "Six weeks of sessions and my lower back pain is finally under control. Clear exercises I can do at home." },
    { name: "Meera S.", source: "Google", rating: 5, text: "Frozen shoulder for months. Dr. Rao explained everything and I can reach the top shelf again." },
    { name: "Arjun P.", source: "Google", rating: 5, text: "Came in after an ankle sprain before a football tournament. Very structured return-to-play plan." },
    { name: "Lata D.", source: "Google", rating: 4, text: "Home visits after my knee replacement were a big help. Punctual and patient." },
  ] as Review[],

  faq: [
    { q: "How much does a session cost?", a: "The first assessment is ₹600. Follow-up session fees are shared after your assessment." },
    { q: "What should I bring?", a: "Any reports, X-rays or prescriptions, and comfortable clothes you can move in." },
    { q: "How long is a session?", a: "About 45 minutes for the first visit, 30–40 minutes after that." },
    { q: "Do you do home visits?", a: "Yes, Mon–Sat afternoons in Vikhroli, Ghatkopar, Kanjurmarg, Powai and Bhandup." },
    { q: "Is insurance accepted?", a: "We give itemised bills you can submit to your insurer for reimbursement." },
  ],

  social: {
    instagram: "https://www.instagram.com/",
    facebook: "https://www.facebook.com/",
    google: "https://www.google.com/maps/search/?api=1&query=Vikhroli+East+Mumbai",
    googleReviews: "https://www.google.com/maps/search/?api=1&query=Vikhroli+East+Mumbai",
    practo: "https://www.practo.com/",
  },

  site: {
    url: "https://movewell-demo.pages.dev", // [ADD DOMAIN] for a real client
    credit: "Website by Dhruv Sharma",
  },
} as const;

export type Clinic = typeof clinic;
