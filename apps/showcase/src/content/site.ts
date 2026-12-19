/**
 * Every fact on the showcase site. Edit here, not in components.
 * Values marked "[ADD …]" are placeholders Dhruv still has to fill (rendered visibly flagged).
 */
export const site = {
  owner: "Dhruv Sharma",
  brand: "Dhruv Sharma · Websites",
  url: "https://dhruvsharma.earth/services",
  tagline: "Websites that bring local businesses more customers",
  contact: {
    /** Demo number from the build brief. Replace with your real WhatsApp number (digits, country code). */
    whatsapp: "919999999999",
    instagram: "https://www.instagram.com/starversebydhruv/",
    instagramHandle: "@starversebydhruv",
  },
  previewMessage: "Hi Dhruv, I'd like a free website preview for my business",
  about: {
    line: "B.Tech IT student, intern at Godrej, patent filed.",
    facts: [
      { value: "B.Tech", label: "Information Technology" },
      { value: "Godrej", label: "Intern" },
      { value: "1", label: "Patent filed" },
      { value: "~20", label: "Hackathons" },
    ],
    /** Put your photo at public/placeholders/dhruv.webp and set this to "/placeholders/dhruv.webp". */
    photo: null as string | null,
  },
  /** Demo gallery. `href: null` = demo not live yet (card shows "Coming soon"). */
  demos: [
    { id: "clinic", type: "Clinic", name: "Movewell Physio Studio", href: "https://clinicdemo-weld.vercel.app", shot: "/demos/clinic.webp", note: "3D body explorer, WhatsApp booking" },
    { id: "cafe", type: "Café", name: "Mocha Mohalla", href: "[ADD CAFE DEMO URL]", shot: "/demos/cafe.webp", note: "Cinematic pour intro, WhatsApp cart, QR menu" },
    { id: "gym", type: "Gym", name: "Forge 83", href: "[ADD GYM DEMO URL]", shot: "/demos/gym.webp", note: "Film hero, plans, coaches, timetable, free trial" },
    { id: "restaurant", type: "Restaurant", name: "Kesar & Koyla", href: "[ADD RESTAURANT DEMO URL]", shot: "/demos/restaurant.webp", note: "Fire-lit hero, full menu, table booking" },
    { id: "salon", type: "Salon", name: "Fringe & Fable", href: "[ADD SALON DEMO URL]", shot: "/demos/salon.webp", note: "Services, stylists, appointment builder" },
    { id: "brand", type: "Personal brand", name: "Personal brand demo", href: null, shot: null, note: "Story, work, speaking, contact" },
  ],
  /** Desktop first screens for the showreel (1280×800 captures of each demo). */
  reel: [
    { id: "cafe", mood: "Warm, slow, cinematic", shot: "/reel/cafe.webp" },
    { id: "restaurant", mood: "Fire-lit, rich, evening", shot: "/reel/restaurant.webp" },
    { id: "salon", mood: "Soft, light, luxurious", shot: "/reel/salon.webp" },
    { id: "gym", mood: "Loud, bold, kinetic", shot: "/reel/gym.webp" },
    { id: "clinic", mood: "Calm, clear, trusted", shot: "/reel/clinic.webp" },
  ],
  packages: [
    {
      id: "starter",
      name: "Starter",
      price: 6000,
      was: 8000,
      from: false,
      for: "One page that gets you calls",
      includes: ["One-page site", "Mobile-first", "WhatsApp + call buttons", "Google Map + timings", "Basic SEO", "7-day build"],
    },
    {
      id: "business",
      name: "Business",
      price: 10000,
      was: 12000,
      from: false,
      featured: true,
      for: "The full site most businesses need",
      includes: ["Up to 5 pages", "Your design style + an extra", "Scroll animations", "Gallery + reviews", "QR menu or booking via WhatsApp", "SEO + Google schema"],
    },
    {
      id: "pro",
      name: "Pro",
      price: 20000,
      was: null as number | null,
      from: true,
      for: "Custom motion, payments and an admin panel",
      includes: ["Everything in Business", "Custom 3D or video hero", "Online payments (Razorpay)", "Admin panel to edit menu/prices", "Booking form", "Priority changes"],
    },
  ],
  addOns: [
    { id: "cart", name: "WhatsApp cart", price: "[ADD PRICE]" },
    { id: "qr", name: "QR table menu", price: "[ADD PRICE]" },
    { id: "booking", name: "Booking form", price: "[ADD PRICE]" },
    { id: "payments", name: "Online payments", price: "[ADD PRICE]" },
    { id: "language", name: "Extra language", price: "[ADD PRICE]" },
    { id: "logo", name: "Logo design", price: "[ADD PRICE]" },
    { id: "photos", name: "Photo shoot", price: "[ADD PRICE]" },
  ],
  maintenance: [
    { id: "care", name: "Care plan", what: "Hosting check, small text and price edits", price: "[ADD PRICE]/month" },
    { id: "grow", name: "Grow plan", what: "Care + new sections, offers and seasonal updates", price: "[ADD PRICE]/month" },
  ],
  steps: [
    { id: "call", name: "Call", line: "15 minutes on what your business needs." },
    { id: "preview", name: "Free preview", line: "A first version on a private link." },
    { id: "build", name: "Build", line: "Your changes, content and photos." },
    { id: "launch", name: "Launch", line: "Live on your own domain." },
    { id: "maintain", name: "Maintenance", line: "Updates whenever you need them." },
  ],
  /** From the client briefs: 7-day build with the preview and advance on day 3. */
  timeline: [
    { day: "Day 0", what: "Call, pick package, send content" },
    { day: "Day 1–3", what: "First version built" },
    { day: "Day 3", what: "Preview link + ₹5,000 advance", key: true },
    { day: "Day 4–6", what: "Your changes, finishing touches" },
    { day: "Day 7", what: "Final review, balance, live" },
  ],
  work: [
    { name: "Khopoli villa", what: "Villa research and site", href: "https://b4-khopoli-research-analysis.vercel.app" },
    { name: "HemoPhysio", what: "Physiotherapy product overview", href: "https://hemophysio-overview.vercel.app" },
    { name: "B4 home design", what: "3D home design studio", href: "https://homedesign-kappa.vercel.app" },
  ],
  credit: "Website by Dhruv Sharma",
} as const;

export const isPlaceholder = (v: string | null | undefined) => !v || v.startsWith("[ADD");
export const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
