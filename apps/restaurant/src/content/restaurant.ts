/**
 * Single source of truth for every restaurant fact. DEMO: Kesar & Koyla is fictional.
 * Prices, stats, the chef and the reviews are sample data, labelled on the page.
 * For a real client replace every value (and the photos in public/media) and set demo: false.
 */
export const restaurant = {
  demo: true,
  name: "Kesar & Koyla",
  meaning: "Saffron and charcoal",
  cuisine: "North-Indian grill and tandoor",
  tagline: "Saffron-slow marinades. Charcoal-fast fire.",
  locality: "Powai",
  city: "Mumbai",
  since: 2020,
  timeZone: "Asia/Kolkata",
  contact: {
    whatsapp: "919099990328",
    phone: "+919099990328",
    phoneDisplay: "+91 90999 90328",
    email: "hello@kesarkoyla.example",
  },
  address: {
    line: "Ground floor, Sample Arcade, Central Avenue",
    area: "Hiranandani Gardens",
    locality: "Powai",
    city: "Mumbai",
    pin: "400076",
    landmark: "Two minutes from Powai Lake promenade, valet at the door",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Hiranandani+Gardens+Powai+Mumbai",
    embedSrc: "https://www.google.com/maps?q=Hiranandani+Gardens,+Powai,+Mumbai&output=embed",
  },
  /** 24h ranges, comma-separated for split service. Monday is dinner only. */
  hours: [
    { day: "Mon", hours: "19:00-23:30" },
    { day: "Tue", hours: "12:30-15:30,19:00-23:30" },
    { day: "Wed", hours: "12:30-15:30,19:00-23:30" },
    { day: "Thu", hours: "12:30-15:30,19:00-23:30" },
    { day: "Fri", hours: "12:30-15:30,19:00-23:59" },
    { day: "Sat", hours: "12:30-16:00,19:00-23:59" },
    { day: "Sun", hours: "12:30-16:00,19:00-23:30" },
  ],
  reserve: {
    /** Slots every N minutes from opening until `lastSeating` minutes before each close. */
    slotEvery: 30,
    lastSeating: 60,
    /** Same-day bookings need this much notice. */
    leadMinutes: 60,
    days: 14,
    maxGuests: 12,
    occasions: ["Just dinner", "Birthday", "Anniversary", "Date night", "Business", "Family"],
  },
  delivery: { radiusKm: 5, minimum: 600, charge: 60, freeAbove: 1500 },
  story: {
    chef: { name: "Chef Arjun Mehra", role: "Head chef and co-founder", photo: "/media/chef.webp" },
    lines: [
      "Arjun grew up between his grandmother's angithi in Amritsar and the tandoors of Old Delhi.",
      "Every marinade still starts with Kashmiri kesar, every plate ends on koyla.",
    ],
    quote: "Saffron for patience. Charcoal for fire.",
    stats: [
      { value: "2020", label: "Opened in Powai", sample: false },
      { value: "24 hrs", label: "Kesar tikka marinade", sample: true },
      { value: "2 + 1", label: "Clay tandoors and a charcoal grill", sample: true },
    ],
  },
  privateDining: {
    room: "The Angithi Room",
    seated: 18,
    standing: 24,
    photo: "/media/private.webp",
    menus: [
      { name: "Koyla feast", price: 1950, per: "guest", courses: ["3 starters from the tandoor", "2 curries, dal Koyla", "Breads, biryani, phirni"] },
      { name: "Kesar royale", price: 2600, per: "guest", courses: ["Galouti and jhinga to start", "Laal maas, butter chicken", "Live naan station, two desserts"] },
    ],
  },
  /** Sample reviews: written for the demo, labelled "Sample review" on each card. */
  reviews: [
    { quote: "The kesar tikka was smoky right to the middle. We stayed for a second round of naan.", name: "Ananya R.", context: "Anniversary dinner" },
    { quote: "Booked on WhatsApp in a minute, had our window table waiting. Dal Koyla is unreal.", name: "Rohit and Meera", context: "Friday night" },
    { quote: "Hosted my team in the private room. The set menu kept coming and nobody left hungry.", name: "Karan S.", context: "Team dinner for 16" },
  ],
  orderOnline: [
    { id: "zomato", name: "Zomato", href: "https://www.zomato.com/", note: "Delivery across Powai" },
    { id: "swiggy", name: "Swiggy", href: "https://www.swiggy.com/", note: "Delivery and Dineout" },
  ],
  hero: {
    poster: "/media/hero-poster.webp",
    posterPortrait: "/media/hero-poster-portrait.webp",
    video: "/media/hero.mp4",
    videoPortrait: "/media/hero-portrait.mp4",
    alt: "Skewers of chicken tikka turning over open charcoal flames in a brick hearth",
  },
  flame: { video: "/media/flame.mp4", poster: "/media/flame-poster.webp" },
  room: [
    { src: "/media/room-lanterns.webp", w: 1100, h: 700, alt: "Brass lanterns glowing above a long marble bar", caption: "The lantern bar" },
    { src: "/media/room-candles.webp", w: 640, h: 600, alt: "Three candles burning on a dark table", caption: "Candles on every table" },
    { src: "/media/room-tandoor.webp", w: 720, h: 720, alt: "Skewers resting over live flames in the brick tandoor", caption: "The open kitchen fire" },
    { src: "/media/room-dining.webp", w: 1280, h: 720, alt: "Dining room with white tablecloths under warm pendant lamps", caption: "The main room" },
    { src: "/media/room-chilli.webp", w: 900, h: 600, alt: "Red chillies falling onto a bed of chilli powder", caption: "Mathania chilli for the laal maas" },
    { src: "/media/room-above.webp", w: 960, h: 720, alt: "Guests at tables seen from the mezzanine", caption: "From the mezzanine" },
  ],
  nav: [
    { href: "/#signature", label: "Signature" },
    { href: "/menu/", label: "Menu" },
    { href: "/#room", label: "The room" },
    { href: "/#private", label: "Private dining" },
    { href: "/#visit", label: "Visit" },
  ],
  social: { instagram: "https://www.instagram.com/", instagramHandle: "@kesarkoyla.demo" },
  site: { url: "https://kesar-koyla-demo.pages.dev", credit: "Website by Dhruv Sharma" },
} as const;

export const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
