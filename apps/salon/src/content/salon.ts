/**
 * Single source of truth for every salon fact. DEMO: Fringe & Fable is fictional. Prices,
 * people, reviews and looks below are sample content, labelled as such on the page.
 * For a real client replace every value and set demo: false.
 */

export type CategoryId = "hair" | "colour" | "skin" | "nails" | "bridal";
export type Service = { id: string; cat: CategoryId; name: string; note: string; mins: number; from: number };
export type Stylist = { id: string; name: string; role: string; known: string; years: number; cats: CategoryId[]; img: string; alt: string };

export const salon = {
  demo: true,
  name: "Fringe & Fable",
  short: "F&F",
  kind: "Hair, skin & bridal studio",
  tagline: "Hair, skin and bridal, done slowly and properly.",
  locality: "Bandra West",
  city: "Mumbai",
  timeZone: "Asia/Kolkata",
  since: 2018,
  contact: {
    whatsapp: "919999999999",
    phone: "+919999999999",
    phoneDisplay: "+91 99999 99999",
  },
  bookMessage: "Hi Fringe & Fable! I'd like to book an appointment.",
  bridalMessage: (pkg: string) => `Hi Fringe & Fable! I'm interested in the ${pkg} bridal package. Could you share available dates?`,
  address: {
    line: "Shop 4, Sample Court, 14th Road",
    locality: "Bandra West",
    city: "Mumbai",
    pin: "400050",
    landmark: "Two minutes' walk from Linking Road, opposite the sample café",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Bandra+West+Mumbai",
    embedSrc: "https://www.google.com/maps?q=Bandra+West,+Mumbai&output=embed",
  },
  /** 24h "HH:MM-HH:MM" or "Closed". Tuesday is the weekly closed day. */
  hours: [
    { day: "Mon", hours: "10:00-20:00" },
    { day: "Tue", hours: "Closed" },
    { day: "Wed", hours: "10:00-20:00" },
    { day: "Thu", hours: "10:00-20:00" },
    { day: "Fri", hours: "10:00-21:00" },
    { day: "Sat", hours: "09:00-21:00" },
    { day: "Sun", hours: "09:00-19:00" },
  ] as { day: string; hours: string }[],
  /** Appointment slot length and booking window. */
  booking: { stepMins: 30, days: 10 },

  categories: [
    { id: "hair", label: "Hair", line: "Cuts, blow-dries and shape that grows out well.", img: "/media/svc-hair.webp", alt: "A stylist combs a client's long, glossy brown hair in the salon chair" },
    { id: "colour", label: "Colour", line: "Soft balayage, glosses and grey blending.", img: "/media/svc-colour.webp", alt: "A colourist's hands section a client's hair before colouring" },
    { id: "skin", label: "Skin", line: "Facials and clean-ups for Mumbai humidity.", img: "/media/svc-skin.webp", alt: "A therapist rolls a jade roller across a relaxed client's cheek" },
    { id: "nails", label: "Nails", line: "Neat cuticles, long-wear gels, quiet nail art.", img: "/media/svc-nails.webp", alt: "Top view of a manicurist painting a client's nails on a white table with pink flowers" },
    { id: "bridal", label: "Bridal", line: "Trials, wedding-day looks and draping.", img: "/media/svc-bridal.webp", alt: "A bride has her make-up and hair finished by two artists" },
  ] as { id: CategoryId; label: string; line: string; img: string; alt: string }[],

  /** Sample prices (₹, starting from) and typical durations. */
  services: [
    { id: "cut", cat: "hair", name: "Signature cut & blow-dry", note: "Consult, wash, cut, finish", mins: 60, from: 1500 },
    { id: "blowdry", cat: "hair", name: "Blow-dry & finish", note: "Smooth, bouncy or waves", mins: 45, from: 900 },
    { id: "fringe", cat: "hair", name: "Fringe trim", note: "Between cuts, walk-in friendly", mins: 15, from: 300 },
    { id: "updo", cat: "hair", name: "Occasion updo", note: "Buns, braids, pinned waves", mins: 60, from: 2200 },
    { id: "keratin", cat: "hair", name: "Smoothing treatment", note: "Frizz control for monsoon", mins: 150, from: 5500 },

    { id: "roots", cat: "colour", name: "Root touch-up", note: "Up to 1 inch regrowth", mins: 60, from: 1800 },
    { id: "global", cat: "colour", name: "Global colour", note: "One shade, all over", mins: 120, from: 3800 },
    { id: "balayage", cat: "colour", name: "Balayage", note: "Hand-painted, soft grow-out", mins: 180, from: 7500 },
    { id: "gloss", cat: "colour", name: "Gloss & toner", note: "Shine and tone refresh", mins: 45, from: 1600 },

    { id: "facial", cat: "skin", name: "Hydrating facial", note: "Cleanse, mask, massage", mins: 60, from: 2500 },
    { id: "cleanup", cat: "skin", name: "Brightening clean-up", note: "Quick glow before plans", mins: 45, from: 1400 },
    { id: "brows", cat: "skin", name: "Brow shaping", note: "Threading, tidy and shape", mins: 15, from: 150 },
    { id: "wax", cat: "skin", name: "Full-face wax", note: "Gentle wax for sensitive skin", mins: 30, from: 700 },

    { id: "mani", cat: "nails", name: "Classic manicure", note: "Shape, cuticles, polish", mins: 45, from: 800 },
    { id: "gel", cat: "nails", name: "Gel polish", note: "Long-wear colour, hands", mins: 60, from: 1400 },
    { id: "pedi", cat: "nails", name: "Spa pedicure", note: "Soak, scrub, massage, polish", mins: 60, from: 1200 },
    { id: "art", cat: "nails", name: "Nail art", note: "Minimal lines to full sets", mins: 30, from: 600 },

    { id: "trial", cat: "bridal", name: "Bridal trial", note: "Make-up and hair, with notes", mins: 90, from: 4000 },
    { id: "party", cat: "bridal", name: "Party make-up & hair", note: "Engagements, sangeet, guests", mins: 90, from: 4500 },
    { id: "drape", cat: "bridal", name: "Saree or dupatta draping", note: "Pinned to stay all night", mins: 30, from: 1000 },
    { id: "prebridal", cat: "bridal", name: "Pre-bridal facial", note: "Best 5–7 days before", mins: 75, from: 3200 },
  ] as Service[],

  stylists: [
    { id: "tara", name: "Tara M.", role: "Creative director", known: "Lived-in layers and curtain fringes", years: 12, cats: ["hair", "colour"], img: "/media/st-tara.webp", alt: "Tara's hands pinning a braided updo at the back of a client's head" },
    { id: "kabir", name: "Kabir S.", role: "Colour & styling", known: "Soft balayage and glossy blow-dries", years: 9, cats: ["hair", "colour", "bridal"], img: "/media/st-kabir.webp", alt: "Kabir curling a section of hair with a tong" },
    { id: "naina", name: "Naina D.", role: "Skin therapist", known: "Calm, unhurried facials", years: 7, cats: ["skin", "nails"], img: "/media/st-naina.webp", alt: "Naina in black gloves giving a client a relaxing face treatment" },
    { id: "rhea", name: "Rhea F.", role: "Bridal & make-up lead", known: "Skin-first bridal looks that last", years: 10, cats: ["bridal", "skin"], img: "/media/st-rhea.webp", alt: "Rhea, wearing a mask, applies make-up to a client facing a round mirror" },
  ] as Stylist[],

  /** Sample looks from stock footage stills. Not real client results. */
  looks: [
    { id: "soft-glam", title: "Soft glam", tag: "Make-up", img: "/media/lb-soft-glam.webp", alt: "Woman with warm, soft glam make-up and a low bun", w: 760, h: 1013 },
    { id: "copper-curls", title: "Copper curls", tag: "Colour", img: "/media/lb-copper-curls.webp", alt: "Woman with bright copper curls in golden evening light", w: 540, h: 720 },
    { id: "romantic-updo", title: "Romantic updo", tag: "Styling", img: "/media/lb-romantic-updo.webp", alt: "Profile of a woman with a loose, voluminous auburn updo", w: 540, h: 720 },
    { id: "bridal-waves", title: "Bridal waves", tag: "Bridal", img: "/media/lb-bridal-waves.webp", alt: "Smiling bride with long dark waves and a veil", w: 760, h: 1013 },
    { id: "low-knot", title: "Low knot", tag: "Styling", img: "/media/lb-low-knot.webp", alt: "Close-up of a soft low knot with a red earring", w: 540, h: 720 },
    { id: "silk-blowout", title: "Silk blow-out", tag: "Hair", img: "/media/lb-silk-blowout.webp", alt: "Long, glossy brown hair after a blow-dry", w: 540, h: 720 },
    { id: "dewy-skin", title: "Dewy skin", tag: "Skin", img: "/media/lb-dewy-skin.webp", alt: "Woman with eyes closed and glowing, dewy skin", w: 760, h: 1013 },
    { id: "copper-lengths", title: "Copper lengths", tag: "Colour", img: "/media/lb-copper-lengths.webp", alt: "Woman laughing with long copper hair falling forward", w: 540, h: 720 },
  ],

  /** Sample bridal packages (₹). */
  bridal: [
    { id: "engagement", name: "The Engagement", price: 18000, for: "One event", featured: false, includes: ["Make-up and hair trial", "Party make-up & hair", "Saree or lehenga draping", "Touch-up kit to take home"] },
    { id: "wedding", name: "The Wedding Day", price: 35000, for: "Wedding day", featured: true, includes: ["Bridal trial with notes", "HD make-up & hairstyle", "Draping and dupatta setting", "Pre-bridal facial", "Artist stays for photos"] },
    { id: "celebration", name: "The Celebration", price: 65000, for: "Three events", featured: false, includes: ["Mehendi, sangeet and wedding looks", "Two pre-bridal facials", "Manicure and pedicure", "Make-up for one family member"] },
  ],

  hygiene: [
    { id: "steril", icon: "steril", title: "Tools sterilised", line: "Combs, scissors and metal tools go through a steriliser after every client." },
    { id: "single", icon: "single", title: "Single-use files", line: "Nail files and buffers are new for you, or yours to take home." },
    { id: "patch", icon: "patch", title: "Patch tests first", line: "A skin patch test 48 hours before any new colour." },
    { id: "linen", icon: "linen", title: "Fresh linen", line: "Clean towels and capes for every appointment." },
    { id: "products", icon: "products", title: "Gentle products", line: "Ammonia-free colour options and sulphate-free care." },
    { id: "consult", icon: "consult", title: "Skin consult", line: "We ask about allergies and actives before every facial." },
  ],

  /** Sample reviews: illustrative only, labelled "Sample review" on every card. */
  reviews: [
    { id: "r1", name: "Aditi", area: "Khar", service: "Balayage", text: "Asked for 'expensive-looking but low effort'. Three months later it still grows out softly." },
    { id: "r2", name: "Sana", area: "Bandra", service: "Bridal trial", text: "The trial notes were so detailed that the wedding morning felt calm. Nobody rushed me." },
    { id: "r3", name: "Meher", area: "Santacruz", service: "Hydrating facial", text: "My skin felt calm, not stripped. They asked about my actives before starting." },
    { id: "r4", name: "Riya", area: "Pali Hill", service: "Cut & blow-dry", text: "Finally a fringe that works with my cowlick. They showed me how to style it at home." },
    { id: "r5", name: "Zara", area: "Juhu", service: "Gel polish", text: "Neat cuticles and the gel lasted through two weeks of work and a beach weekend." },
  ],

  social: { instagram: "https://www.instagram.com/", instagramHandle: "@fringeandfable.demo" },
  site: { url: "https://fringe-and-fable-demo.pages.dev", credit: "Website by Dhruv Sharma" },
} as const;

export const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
export const dur = (m: number) => (m < 60 ? `${m} min` : m % 60 === 0 ? `${m / 60} hr` : `${Math.floor(m / 60)} hr ${m % 60} min`);
export const serviceById = new Map(salon.services.map((s) => [s.id, s]));
export const stylistById = new Map(salon.stylists.map((s) => [s.id, s]));
