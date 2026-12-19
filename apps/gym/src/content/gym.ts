/**
 * Single source of truth for every gym fact. DEMO: the gym is fictional and every number
 * below is sample data, labelled as such on the page. For a real client replace all values
 * and set demo: false.
 */
export const gym = {
  demo: true,
  name: "Forge 83",
  full: "Forge 83 Strength Club",
  tagline: "Strength, built one session at a time.",
  locality: "Vikhroli East",
  city: "Mumbai",
  timeZone: "Asia/Kolkata",
  since: 2019,
  contact: {
    whatsapp: "919099990328",
    phone: "+919099990328",
    phoneDisplay: "+91 90999 90328",
    email: "train@forge83.example",
  },
  trialMessage: "Hi Forge 83! I'd like to book a free trial session.",
  address: {
    line: "1st floor, Sample Towers, LBS Marg",
    locality: "Vikhroli East",
    city: "Mumbai",
    pin: "400083",
    landmark: "Opposite the bus depot, 5 minutes from Vikhroli station",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Vikhroli+East+Mumbai",
    embedSrc: "https://www.google.com/maps?q=Vikhroli+East,+Mumbai&output=embed",
  },
  /** 24h ranges, comma-separated, or "Closed". */
  hours: [
    { day: "Mon", hours: "05:30-22:30" },
    { day: "Tue", hours: "05:30-22:30" },
    { day: "Wed", hours: "05:30-22:30" },
    { day: "Thu", hours: "05:30-22:30" },
    { day: "Fri", hours: "05:30-22:30" },
    { day: "Sat", hours: "06:00-21:00" },
    { day: "Sun", hours: "07:00-12:00" },
  ],
  /** Sample numbers for the demo. */
  stats: [
    { value: 6200, suffix: " sq ft", label: "Training floor" },
    { value: 14, suffix: "", label: "Coaches" },
    { value: 38, suffix: "", label: "Classes a week" },
    { value: 17, suffix: " hrs", label: "Open on weekdays" },
  ],
  plans: [
    { id: "monthly", name: "Monthly", price: 2499, per: "month", featured: false, perks: ["Full gym floor", "Locker + shower", "1 body assessment"] },
    { id: "quarterly", name: "Quarterly", price: 6499, per: "3 months", featured: true, save: "Save ₹1,000", perks: ["Everything in Monthly", "All group classes", "Diet starter plan", "Monthly progress check"] },
    { id: "yearly", name: "Yearly", price: 21999, per: "year", featured: false, save: "Save ₹8,000", perks: ["Everything in Quarterly", "2 PT sessions a month", "Guest passes ×4", "Freeze up to 30 days"] },
    { id: "pt", name: "Personal training", price: 9999, per: "12 sessions", featured: false, perks: ["One coach, one plan", "Form checks on video", "Weekly diet review"] },
  ],
  trainers: [
    { id: "aarav", name: "Aarav M.", role: "Head coach", focus: ["Strength", "Powerlifting"], years: 9, initials: "AM", photo: "/media/coach-1.webp" },
    { id: "zoya", name: "Zoya K.", role: "Conditioning", focus: ["HIIT", "Fat loss"], years: 6, initials: "ZK", photo: "/media/coach-2.webp" },
    { id: "rohan", name: "Rohan P.", role: "Mobility", focus: ["Mobility", "Rehab-safe training"], years: 7, initials: "RP", photo: "/media/coach-3.webp" },
    { id: "meera", name: "Meera S.", role: "Group classes", focus: ["Zumba", "Yoga flow"], years: 5, initials: "MS", photo: "/media/coach-4.webp" },
  ],
  classes: [
    { id: "strength", name: "Strength 101", kind: "strength" },
    { id: "hiit", name: "HIIT 45", kind: "cardio" },
    { id: "mobility", name: "Mobility", kind: "mobility" },
    { id: "zumba", name: "Zumba", kind: "dance" },
    { id: "yoga", name: "Yoga flow", kind: "mobility" },
    { id: "boxfit", name: "Box-fit", kind: "cardio" },
  ],
  /** Weekly timetable: day → [time, classId]. */
  timetable: {
    Mon: [["06:30", "strength"], ["07:30", "hiit"], ["18:30", "zumba"], ["19:30", "strength"]],
    Tue: [["06:30", "mobility"], ["07:30", "boxfit"], ["18:30", "hiit"], ["19:30", "yoga"]],
    Wed: [["06:30", "strength"], ["07:30", "hiit"], ["18:30", "zumba"], ["19:30", "boxfit"]],
    Thu: [["06:30", "mobility"], ["07:30", "strength"], ["18:30", "hiit"], ["19:30", "yoga"]],
    Fri: [["06:30", "strength"], ["07:30", "boxfit"], ["18:30", "zumba"], ["19:30", "hiit"]],
    Sat: [["07:30", "hiit"], ["09:00", "yoga"], ["10:00", "strength"]],
    Sun: [["08:00", "mobility"]],
  } as Record<string, [string, string][]>,
  /** Sample member progress (demo data), shown as charts with a clear "Sample data" label. */
  transformations: [
    { id: "t1", label: "Member A · 16 weeks", metric: "Body weight (kg)", series: [92, 90.5, 89, 87.8, 86.4, 85.5, 84.1, 83] },
    { id: "t2", label: "Member B · 12 weeks", metric: "Deadlift (kg)", series: [60, 70, 77.5, 85, 92.5, 100, 105] },
    { id: "t3", label: "Member C · 10 weeks", metric: "5 km run (min)", series: [38, 36.5, 35, 33.2, 32, 30.8] },
  ],
  facilities: ["Power racks ×6", "Turf lane", "Cardio deck", "Boxing corner", "Showers + lockers", "Parking for bikes"],
  /** Photos for the first four facilities (demo: Mixkit stock stills, see public/media/CREDITS.md). */
  facilityPhotos: [
    { src: "/media/fac-racks.webp", w: 1200, h: 676, alt: "An athlete pressing a barbell overhead in a dark training hall" },
    { src: "/media/fac-turf.webp", w: 900, h: 506, alt: "A woman holding a kettlebell on the open training floor" },
    { src: "/media/fac-cardio.webp", w: 900, h: 506, alt: "A man skipping rope under the gym lights" },
    { src: "/media/fac-boxing.webp", w: 1200, h: 676, alt: "A boxer by the ring in front of tall windows" },
  ],
  /** Hero film: a battle-rope set, graded to the ember palette. */
  hero: { video: "/media/hero.mp4", poster: "/media/hero.webp", alt: "An athlete driving battle ropes in a dark gym" },
  social: { instagram: "https://www.instagram.com/", instagramHandle: "@forge83.demo", google: "https://www.google.com/maps" },
  site: { url: "https://forge83-demo.pages.dev", credit: "Website by Dhruv Sharma" },
} as const;

export const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
