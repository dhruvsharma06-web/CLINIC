/** Design styles shown on the showcase site. Source: docs/briefs/Design styles reference.md */

export type Trait =
  | "blur" | "shine" | "grid" | "space" | "rule" | "bars" | "soft" | "puffy" | "paper" | "tilt" | "metal"
  | "thick" | "raw" | "pop" | "kinetic" | "steps" | "glow" | "serif" | "curve" | "sketch" | "retro";

export type StyleGroup = "Glass" | "Boxed" | "Soft and 3D" | "Bold" | "Mood";

type Def = { id: string; name: string; group: StyleGroup; suits: string; examples: string; trait: Trait };

const s = (q: string) => `https://onepagelove.com/?s=${q}`;

export const STYLES = [
  { id: "glassmorphism", name: "Glassmorphism", group: "Glass", suits: "Salons, spas, gyms, tech brands, premium cafés.", examples: "https://reflect.app", trait: "blur" },
  { id: "liquid-glass", name: "Liquid glass", group: "Glass", suits: "Premium salons, clinics wanting a modern Apple-like feel, tech.", examples: "https://www.apple.com", trait: "shine" },
  { id: "bento", name: "Bento grid", group: "Boxed", suits: "Almost any business, especially clinics, gyms and personal brands.", examples: "https://onepagelove.com/tag/bento", trait: "grid" },
  { id: "minimal", name: "Minimal", group: "Boxed", suits: "Clinics, consultants, architects, premium brands.", examples: s("minimal"), trait: "space" },
  { id: "swiss", name: "Swiss / grid", group: "Boxed", suits: "Studios, consultants, modern restaurants.", examples: s("swiss"), trait: "rule" },
  { id: "data-dense", name: "Data-dense", group: "Boxed", suits: "Gyms, clinics, any site that should show graphs.", examples: s("dashboard"), trait: "bars" },
  { id: "neumorphism", name: "Neumorphism", group: "Soft and 3D", suits: "Calm wellness brands, as accents (buttons, toggles, stat cards).", examples: s("neumorphism"), trait: "soft" },
  { id: "claymorphism", name: "Claymorphism", group: "Soft and 3D", suits: "Kids' classes, dessert shops, fun cafés, wellness apps.", examples: s("claymorphism"), trait: "puffy" },
  { id: "skeuomorphism", name: "Light skeuomorphism", group: "Soft and 3D", suits: "Bakeries, heritage cafés, restaurants, craft brands.", examples: s("skeuomorphism"), trait: "paper" },
  { id: "three-d", name: "3D and immersive", group: "Soft and 3D", suits: "Gyms, product showcases, real estate.", examples: s("3d"), trait: "tilt" },
  { id: "chrome", name: "Chrome / liquid metal", group: "Soft and 3D", suits: "Barbers, lounges, premium gyms, nightlife.", examples: s("chrome"), trait: "metal" },
  { id: "neubrutalism", name: "Neubrutalism", group: "Bold", suits: "Youth brands, cafés aimed at students, creators, startups.", examples: "https://gumroad.com", trait: "thick" },
  { id: "brutalism", name: "Brutalism", group: "Bold", suits: "Creative studios, fashion, art. Too risky for most local businesses.", examples: "https://saintgervais.ch", trait: "raw" },
  { id: "dopamine", name: "Dopamine design", group: "Bold", suits: "Cafés, ice cream and dessert shops, kids' businesses.", examples: s("colorful"), trait: "pop" },
  { id: "kinetic", name: "Kinetic typography", group: "Bold", suits: "Gyms, events, any brand that wants energy. Pairs with any style.", examples: s("kinetic+typography"), trait: "kinetic" },
  { id: "scrollytelling", name: "Scrollytelling", group: "Bold", suits: "Cafés, restaurants, clinics explaining a treatment journey.", examples: s("scrollytelling"), trait: "steps" },
  { id: "dark-premium", name: "Dark premium", group: "Mood", suits: "Gyms, lounges, barbers, fine dining.", examples: s("dark"), trait: "glow" },
  { id: "editorial", name: "Editorial", group: "Mood", suits: "Restaurants, boutiques, salons, photographers.", examples: s("editorial"), trait: "serif" },
  { id: "organic", name: "Organic / nature", group: "Mood", suits: "Physio and wellness clinics, organic cafés, yoga studios, spas.", examples: s("organic"), trait: "curve" },
  { id: "hand-drawn", name: "Hand-drawn", group: "Mood", suits: "Cafés, bakeries, kids' classes, cosy brands.", examples: s("hand+drawn"), trait: "sketch" },
  { id: "y2k", name: "Y2K / retro", group: "Mood", suits: "Cafés and brands targeting Gen Z.", examples: s("retro"), trait: "retro" },
] as const satisfies readonly Def[];

export type StyleId = (typeof STYLES)[number]["id"];
export type StyleItem = Def & { id: StyleId };

export const STYLE_GROUPS: StyleGroup[] = ["Glass", "Boxed", "Soft and 3D", "Bold", "Mood"];

export const styleById = (id: StyleId): StyleItem => STYLES.find((x) => x.id === id) as StyleItem;

/** Tone presets. h = hue (0-360), k = colour strength (charcoal is nearly grey). */
export const TONES = [
  { name: "Teal", h: 190, k: 1 },
  { name: "Coffee brown", h: 55, k: 0.75 },
  { name: "Violet", h: 295, k: 1 },
  { name: "Rose", h: 5, k: 1 },
  { name: "Forest green", h: 150, k: 0.9 },
  { name: "Ocean blue", h: 245, k: 1 },
  { name: "Terracotta", h: 35, k: 0.95 },
  { name: "Charcoal", h: 260, k: 0.1 },
] as const;
