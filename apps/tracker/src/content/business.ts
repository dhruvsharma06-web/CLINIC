/**
 * Dhruv's business presets: the single source of truth for packages, add-ons, maintenance plans,
 * pipeline stages and the 5-step process. Packages mirror apps/showcase/src/content/site.ts
 * (copied, not imported, so the two apps build independently). Add-on and maintenance prices are
 * not decided yet in the showcase brief, so they start at 0 and are typed in per client.
 */
export const business = {
  owner: "Dhruv Sharma",
  brand: "Dhruv Sharma · Websites",
  city: "Mumbai",
  appName: "Ledger",
  /** Used for the WhatsApp reminder sign-off and receipts until changed in Settings. */
  signOff: "Dhruv",
} as const;

export const packages = [
  { id: "starter", name: "Starter", price: 6000, from: false, line: "One page that gets calls" },
  { id: "business", name: "Business", price: 10000, from: false, line: "Up to 5 pages" },
  { id: "pro", name: "Pro", price: 20000, from: true, line: "Custom motion, payments, admin" },
] as const;

export type PackageId = (typeof packages)[number]["id"] | "custom";

export const addOnPresets = [
  { id: "cart", name: "WhatsApp cart" },
  { id: "qr", name: "QR table menu" },
  { id: "booking", name: "Booking form" },
  { id: "payments", name: "Online payments" },
  { id: "language", name: "Extra language" },
  { id: "logo", name: "Logo design" },
  { id: "photos", name: "Photo shoot" },
] as const;

export const maintenancePlans = [
  { id: "none", name: "No plan", what: "" },
  { id: "care", name: "Care plan", what: "Hosting check, small text and price edits" },
  { id: "grow", name: "Grow plan", what: "Care + new sections, offers, seasonal updates" },
  { id: "custom", name: "Custom", what: "Your own terms" },
] as const;
export type PlanId = (typeof maintenancePlans)[number]["id"];

export const businessTypes = [
  { id: "clinic", name: "Clinic" },
  { id: "cafe", name: "Café" },
  { id: "gym", name: "Gym" },
  { id: "restaurant", name: "Restaurant" },
  { id: "salon", name: "Salon" },
  { id: "other", name: "Other" },
] as const;
export type BizType = (typeof businessTypes)[number]["id"];

/** Pipeline columns, in order. `step` links a stage to the 5-step process on the showcase site. */
export const stages = [
  { id: "lead", name: "Lead", short: "Lead" },
  { id: "call", name: "Call done", short: "Call" },
  { id: "preview", name: "Free preview", short: "Preview" },
  { id: "building", name: "Building", short: "Building" },
  { id: "live", name: "Live", short: "Live" },
  { id: "maintenance", name: "Maintenance", short: "Maint." },
  { id: "lost", name: "Lost", short: "Lost" },
] as const;
export type Stage = (typeof stages)[number]["id"];

export const steps = [
  { id: "call", name: "Call", reached: ["call", "preview", "building", "live", "maintenance"] },
  { id: "preview", name: "Free preview", reached: ["preview", "building", "live", "maintenance"] },
  { id: "build", name: "Build", reached: ["building", "live", "maintenance"] },
  { id: "launch", name: "Launch", reached: ["live", "maintenance"] },
  { id: "maintain", name: "Maintenance", reached: ["maintenance"] },
] as const;

export const paymentKinds = [
  { id: "advance", name: "Advance" },
  { id: "final", name: "Final" },
  { id: "addon", name: "Add-on" },
  { id: "maintenance", name: "Maintenance" },
] as const;
export type PaymentKind = (typeof paymentKinds)[number]["id"];

export const paymentMethods = [
  { id: "upi", name: "UPI" },
  { id: "cash", name: "Cash" },
  { id: "bank", name: "Bank" },
] as const;
export type PaymentMethod = (typeof paymentMethods)[number]["id"];

export const expenseCategories = [
  { id: "domain", name: "Domain" },
  { id: "hosting", name: "Hosting" },
  { id: "tools", name: "Tools" },
  { id: "other", name: "Other" },
] as const;
export type ExpenseCategory = (typeof expenseCategories)[number]["id"];

const nameOf = <T extends readonly { id: string; name: string }[]>(list: T) => {
  const m = new Map<string, string>(list.map((x) => [x.id, x.name]));
  return (id: string) => m.get(id) ?? id;
};
export const typeName = nameOf(businessTypes);
export const stageName = nameOf(stages);
export const kindName = nameOf(paymentKinds);
export const methodName = nameOf(paymentMethods);
export const categoryName = nameOf(expenseCategories);
export const planName = nameOf(maintenancePlans);
export const packageName = (id: string) => (id === "custom" ? "Custom" : nameOf(packages)(id));
