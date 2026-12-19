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
    whatsapp: "919099990328",
    email: "writetodhruvsharma@gmail.com",
    instagram: "https://www.instagram.com/starversebydhruv/",
    instagramHandle: "@starversebydhruv",
    linkedin: "https://www.linkedin.com/in/dhruv-sharma-9b1b83242",
    github: "https://github.com/dhruvsharma06-web",
    portfolio: "https://www.dhruvsharma.earth/",
  },
  /** Audience Dhruv promotes client launches to (his numbers, approximate). */
  reach: [
    { id: "instagram", value: "7,000+", label: "Instagram followers" },
    { id: "linkedin", value: "1,500+", label: "LinkedIn connections" },
    { id: "projects", value: "25+", label: "Projects built" },
  ],
  previewMessage: "Hi Dhruv, I'd like a free website preview for my business",
  about: {
    line: "B.Tech IT student and developer. Apps, websites and IoT, from sensor to screen.",
    facts: [
      { value: "25+", label: "Projects built" },
      { value: "Godrej", label: "Intern" },
      { value: "1", label: "Patent filed (Pura Air)" },
      { value: "~20", label: "Hackathons" },
    ],
    experience: [
      { role: "Intern", org: "Godrej", line: "Industry internship at Godrej." },
      { role: "Research intern", org: "K. J. Somaiya College of Physiotherapy", line: "Hardware and firmware for HemoPhysio, a haemophilia rehab device." },
      { role: "Research intern", org: "R&D Cell, K. J. Somaiya Institute of Technology", line: "Pura Air: an IoT + AI indoor air quality system. Patent filed." },
    ],
    photo: "/work/dhruv.jpg" as string | null,
  },
  /** Demo gallery. `href: null` = demo not live yet (card shows "Coming soon"). */
  demos: [
    { id: "clinic", type: "Clinic", name: "Movewell Physio Studio", href: "https://movewell-physio-demo-five.vercel.app", shot: "/demos/clinic.webp", note: "3D body explorer, WhatsApp booking" },
    { id: "cafe", type: "Café", name: "Mocha Mohalla", href: "https://mocha-mohalla-cafe-demo.vercel.app", shot: "/demos/cafe.webp", note: "Cinematic pour intro, WhatsApp cart, QR menu" },
    { id: "gym", type: "Gym", name: "Forge 83", href: "https://forge83-gym-demo.vercel.app", shot: "/demos/gym.webp", note: "Film hero, plans, coaches, timetable, free trial" },
    { id: "restaurant", type: "Restaurant", name: "Kesar & Koyla", href: "https://kesar-koyla-restaurant-demo.vercel.app", shot: "/demos/restaurant.webp", note: "Fire-lit hero, full menu, table booking" },
    { id: "salon", type: "Salon", name: "Fringe & Fable", href: "https://fringe-fable-salon-demo.vercel.app", shot: "/demos/salon.webp", note: "Services, stylists, appointment builder" },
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
      for: "Two pages that get you calls",
      includes: ["2 pages: home + menu or services", "Works on phone and PC", "WhatsApp + call buttons", "Google Map + timings", "Basic SEO", "7-day build"],
    },
    {
      id: "business",
      name: "Business",
      price: 10000,
      was: 12000,
      from: false,
      featured: true,
      for: "The full site most businesses need",
      includes: ["Up to 5 pages", "Works on phone and PC", "Your design style + an extra", "Scroll animations", "Gallery + reviews", "QR menu or booking via WhatsApp", "SEO + Google schema"],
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
    { id: "cart", name: "WhatsApp cart", price: "₹2,000" },
    { id: "qr", name: "QR table menu", price: "₹1,500" },
    { id: "booking", name: "Booking form", price: "₹2,000" },
    { id: "payments", name: "Online payments", price: "₹3,000" },
    { id: "language", name: "Extra language", price: "₹2,000" },
    { id: "logo", name: "Logo design", price: "₹2,500" },
    { id: "photos", name: "Photo shoot", price: "₹4,000" },
  ],
  maintenance: [
    { id: "care", name: "Care plan", what: "Hosting check, small text and price edits", price: "₹800/month" },
    { id: "grow", name: "Grow plan", what: "Care + new sections, offers and seasonal updates", price: "₹2,000/month" },
  ],
  steps: [
    { id: "call", name: "Call", line: "15 minutes on your business. ₹0 to start." },
    { id: "preview", name: "See it first", line: "Your site, half built, on a private link. Then pay 50%." },
    { id: "build", name: "Build", line: "Your changes, content and photos." },
    { id: "launch", name: "Launch", line: "All your changes done. Pay the other 50%, go live." },
    { id: "maintain", name: "Maintenance", line: "Updates whenever you need them." },
  ],
  /** 7-day build: preview on day 3 or 4 with 50% advance, the other 50% on day 7. */
  timeline: [
    { day: "Day 0", what: "Call, pick package, send content. No payment." },
    { day: "Day 1–3", what: "First version built" },
    { day: "Day 3–4", what: "See your site, then pay 50%", key: true },
    { day: "Day 5–6", what: "Your changes, finishing touches" },
    { day: "Day 7", what: "Every change done, pay 50%, go live" },
  ],
  /** Free launch promotion on Dhruv's own channels. */
  promo: {
    title: "Free launch promotion",
    line: "After launch I post about your business on Instagram (7,000+ followers) and LinkedIn (1,500+ connections). Free.",
  },
  /** Live projects. `shot` is a 1440×900 capture; the card loads the live site on hover. */
  work: [
    { id: "home", name: "B4 home design", tag: "3D · Personal", what: "A walk-through design preview of my own home, made before it was even built.", href: "https://homedesign-kappa.vercel.app", shot: "/work/home.jpg" },
    { id: "hemophysio", name: "HemoPhysio", tag: "Research internship", what: "Rehab device and app for haemophilia, with K. J. Somaiya College of Physiotherapy. I built the hardware and firmware.", href: "https://hemophysio-overview.vercel.app", shot: "/work/hemophysio.jpg" },
    { id: "nasa", name: "ASTRA Academy", tag: "NASA Space Apps Challenge", what: "A junior-astronaut trainer: practise spacecraft procedures in a 3D cabin and get scored. Built for NASA's Space Apps Challenge.", href: "https://dhruvsharma06-web.github.io/nasa-space-apps/", shot: "/work/nasa.jpg", noFrame: true },
    { id: "pluto", name: "Pluto Drone Verifier", tag: "Hackathon · Team of 4", what: "Point a phone at a drone and it checks every propeller is fitted the right way before take-off.", href: "https://pluto-drone.vercel.app", shot: "/work/pluto.jpg" },
    { id: "rivermind", name: "RiverMind", tag: "Climate · AI", what: "Spots pollution on the Yamuna, posts a funded cleanup quest, checks the before-and-after photos with AI and pays the volunteer.", href: "https://river-mind.vercel.app", shot: "/work/rivermind.jpg" },
    { id: "portfolio", name: "My portfolio", tag: "Personal", what: "My work across apps, IoT and space, laid out as a solar system you fly through.", href: "https://www.dhruvsharma.earth/", shot: "/work/portfolio.jpg" },
  ],
  credit: "Website by Dhruv Sharma",
} as const;

export const isPlaceholder = (v: string | null | undefined) => !v || v.startsWith("[ADD");
export const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
