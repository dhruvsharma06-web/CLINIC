/**
 * Single source of truth for every café fact. This is a DEMO: the café is fictional.
 * For a real client, replace every value and set demo: false.
 */
export const cafe = {
  demo: true,
  name: "Mocha Mohalla",
  short: "Mocha Mohalla",
  tagline: "Coffee for the whole mohalla.",
  owner: "Rhea & Kabir",
  since: 2021,
  locality: "Vikhroli East",
  city: "Mumbai",
  timeZone: "Asia/Kolkata",
  vibe: ["loud", "warm", "neighbourly"],
  contact: {
    /** Demo number from the build brief. Digits only, with country code. */
    whatsapp: "919999999999",
    phone: "+919999999999",
    phoneDisplay: "+91 99999 99999",
    email: "hello@mochamohalla.example",
  },
  address: {
    line: "Shop 4, Sample Arcade, Tagore Nagar Road",
    locality: "Vikhroli East",
    city: "Mumbai",
    pin: "400083",
    landmark: "2 minutes from Vikhroli station (East exit)",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Vikhroli+East+Mumbai",
    embedSrc: "https://www.google.com/maps?q=Vikhroli+East,+Mumbai&output=embed",
  },
  /** 24h "HH:MM-HH:MM", or "Closed". */
  hours: [
    { day: "Mon", hours: "Closed" },
    { day: "Tue", hours: "08:00-23:00" },
    { day: "Wed", hours: "08:00-23:00" },
    { day: "Thu", hours: "08:00-23:00" },
    { day: "Fri", hours: "08:00-23:59" },
    { day: "Sat", hours: "09:00-23:59" },
    { day: "Sun", hours: "09:00-23:00" },
  ],
  facts: {
    seats: 38,
    tables: 12,
    wifi: true,
    laptopFriendly: true,
    outdoor: true,
    parking: "2-wheeler only",
  },
  delivery: { areas: ["Vikhroli", "Kanjurmarg", "Ghatkopar East", "Powai"], minimum: 300, charge: 40 },
  story: {
    lines: [
      "Rhea roasted beans in a home oven. Kabir fixed the espresso machine nobody wanted.",
      "In 2021 they opened a 38-seat café on the street they grew up on.",
    ],
  },
  /** Sample reviews only: clearly labelled on the page. Not real customers. */
  reviews: [
    { name: "Sample review", where: "Google (demo)", stars: 5, text: "The cold brew is strong and smooth. Staff remember your order." },
    { name: "Sample review", where: "Google (demo)", stars: 5, text: "Good place to work for a few hours. Plugs at most tables." },
    { name: "Sample review", where: "Zomato (demo)", stars: 4, text: "Bun maska and filter kaapi for breakfast. Busy on weekends." },
    { name: "Sample review", where: "Google (demo)", stars: 5, text: "The Biscoff cheesecake sells out by evening. Go early." },
  ],
  social: {
    instagram: "https://www.instagram.com/",
    instagramHandle: "@mochamohalla.demo",
    google: "https://www.google.com/maps",
    zomato: "https://www.zomato.com/",
    swiggy: "https://www.swiggy.com/",
  },
  hero: {
    /** Drop a graded clip at public/video/pour.mp4 (+ .webm) and set this to "/video/pour". */
    video: null as string | null,
    poster: null as string | null,
  },
  site: { url: "https://mocha-mohalla-demo.pages.dev", credit: "Website by Dhruv Sharma" },
} as const;

export type Cafe = typeof cafe;
