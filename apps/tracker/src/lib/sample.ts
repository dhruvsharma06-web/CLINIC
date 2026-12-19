/**
 * Sample data, built relative to today so it always looks current. Every record carries
 * `sample: true` and the UI shows a "Sample data" banner with a one-click clear.
 * Businesses are made up; phone numbers are the demo number 919999999999.
 */
import { addDays, addMonths, monthKey } from "./format";
import type { AddOn, Client, Data, DateStr, Expense, Payment } from "./types";

const PHONE = "919999999999";
const add = (id: string, name: string, price: number): AddOn => ({ id, name, price });

type Seed = Partial<Client> & Pick<Client, "name" | "type" | "contact" | "area" | "packageId" | "price" | "status">;

export function makeSample(today: DateStr): Pick<Data, "clients" | "payments" | "expenses"> {
  const T = (n: number) => addDays(today, n);
  const stamp = new Date().toISOString();
  const seeds: (Seed & { key: string })[] = [
    { key: "c1", name: "Smile Lane Dental", type: "clinic", contact: "Dr. Neha", area: "Ghatkopar", packageId: "business", price: 10000, addOns: [add("booking", "Booking form", 2000)], status: "maintenance", startDate: T(-300), previewDate: T(-297), launchDate: T(-290), liveUrl: "https://example.com", domain: "smilelane.in", domainRenewal: T(12), hostingRenewal: T(64), plan: "care", monthlyFee: 800 },
    { key: "c2", name: "Chai Chapter Café", type: "cafe", contact: "Rohan", area: "Bandra West", packageId: "pro", price: 22000, addOns: [add("qr", "QR table menu", 1500), add("cart", "WhatsApp cart", 2500)], status: "live", startDate: T(-200), previewDate: T(-196), launchDate: T(-186), liveUrl: "https://example.com", domain: "chaichapter.in", domainRenewal: T(25), hostingRenewal: T(160), plan: "grow", monthlyFee: 1500, notes: "Wants a Diwali offers banner every October." },
    { key: "c3", name: "Iron Yard Fitness", type: "gym", contact: "Vikram", area: "Powai", packageId: "business", price: 10000, status: "building", startDate: T(-6), previewDate: T(-3), launchDate: T(3), domain: "ironyard.fit", notes: "Send trainer photos by Friday." },
    { key: "c4", name: "Saffron Courtyard", type: "restaurant", contact: "Mrs. Kapoor", area: "Andheri West", packageId: "custom", price: 12000, addOns: [add("photos", "Photo shoot", 3000)], status: "preview", startDate: T(-4), previewDate: T(-1), launchDate: T(6) },
    { key: "c5", name: "Gloss & Grace Salon", type: "salon", contact: "Anjali", area: "Malad West", packageId: "starter", price: 6000, status: "lead", previewDate: T(4), notes: "Found via Instagram. Call after 4 pm." },
    { key: "c6", name: "Kiran Physio Care", type: "clinic", contact: "Dr. Kiran", area: "Thane", packageId: "starter", price: 6000, status: "call", previewDate: T(1) },
    { key: "c7", name: "Bombay Brew Bar", type: "cafe", contact: "Farhan", area: "Lower Parel", packageId: "pro", price: 25000, status: "lead" },
    { key: "c8", name: "Studio Tress", type: "salon", contact: "Meera", area: "Chembur", packageId: "business", price: 10000, addOns: [add("booking", "Booking form", 2000)], status: "live", startDate: T(-120), previewDate: T(-117), launchDate: T(-110), liveUrl: "https://example.com", domain: "studiotress.in", domainRenewal: T(210), hostingRenewal: T(-3) },
    { key: "c9", name: "Coastal Curry House", type: "restaurant", contact: "Mr. D'Souza", area: "Dadar", packageId: "business", price: 10000, addOns: [add("qr", "QR table menu", 1500)], status: "maintenance", startDate: T(-240), previewDate: T(-237), launchDate: T(-230), liveUrl: "https://example.com", domain: "coastalcurry.in", domainRenewal: T(125), hostingRenewal: T(18), plan: "care", monthlyFee: 800 },
    { key: "c10", name: "PowerHouse Yoga", type: "gym", contact: "Sana", area: "Borivali", packageId: "starter", price: 6000, status: "lost", notes: "Went with a cheaper option. Check back in 6 months." },
    { key: "c11", name: "Little Steps Paediatrics", type: "clinic", contact: "Dr. Iyer", area: "Vikhroli", packageId: "business", price: 10000, status: "live", startDate: T(-62), previewDate: T(-59), launchDate: T(-54), liveUrl: "https://example.com", domain: "littlesteps.in", domainRenewal: T(300), hostingRenewal: T(300) },
    { key: "c12", name: "Tiffin Tales", type: "restaurant", contact: "Suresh", area: "Matunga", packageId: "starter", price: 6000, status: "live", startDate: T(-150), previewDate: T(-147), launchDate: T(-143), liveUrl: "https://example.com", domain: "tiffintales.in", domainRenewal: T(215) },
    { key: "c13", name: "Mehfil Kitchen", type: "restaurant", contact: "Imran", area: "Kurla", packageId: "starter", price: 6000, status: "live", startDate: T(-330), previewDate: T(-327), launchDate: T(-322), liveUrl: "https://example.com", domain: "mehfilkitchen.in", domainRenewal: T(29) },
    { key: "c14", name: "Cut & Co Barbers", type: "salon", contact: "Aakash", area: "Mulund", packageId: "business", price: 10000, addOns: [add("logo", "Logo design", 2500)], status: "live", startDate: T(-262), previewDate: T(-259), launchDate: T(-252), liveUrl: "https://example.com", domain: "cutandco.in", domainRenewal: T(98) },
  ];

  const clients: Client[] = seeds.map(({ key, ...s }) => ({
    id: `sample-${key}`,
    phone: PHONE,
    addOns: [],
    startDate: "",
    previewDate: "",
    launchDate: "",
    liveUrl: "",
    domain: "",
    domainRenewal: "",
    hostingRenewal: "",
    plan: "none",
    monthlyFee: 0,
    notes: "",
    createdAt: stamp,
    updatedAt: stamp,
    sample: true,
    ...s,
  }));

  let n = 0;
  const pay = (key: string, date: DateStr, amount: number, kind: Payment["kind"], method: Payment["method"], note = ""): Payment => ({
    id: `sample-p${++n}`, clientId: `sample-${key}`, date, amount, kind, method, note, createdAt: stamp, sample: true,
  });

  const payments: Payment[] = [
    pay("c13", T(-327), 3000, "advance", "upi", "Advance at preview"),
    pay("c13", T(-322), 3000, "final", "upi"),
    pay("c1", T(-297), 5000, "advance", "upi", "Advance at preview"),
    pay("c1", T(-290), 7000, "final", "bank"),
    pay("c14", T(-259), 5000, "advance", "cash"),
    pay("c14", T(-252), 7500, "final", "upi", "Includes logo"),
    pay("c9", T(-237), 5000, "advance", "upi", "Advance at preview"),
    pay("c9", T(-230), 6500, "final", "bank"),
    pay("c2", T(-196), 10000, "advance", "bank", "Advance at preview"),
    pay("c2", T(-186), 12000, "final", "bank", "Balance ₹4,000 after menu goes live"),
    pay("c12", T(-147), 3000, "advance", "upi"),
    pay("c12", T(-143), 3000, "final", "cash"),
    pay("c8", T(-117), 5000, "advance", "upi", "Advance at preview"),
    pay("c8", T(-110), 5000, "final", "upi"),
    pay("c11", T(-59), 5000, "advance", "upi", "Advance at preview"),
    pay("c11", T(-54), 5000, "final", "bank"),
    pay("c3", T(-3), 5000, "advance", "upi", "Advance at preview"),
  ];

  // Monthly maintenance on the 5th, from the month after launch. Coastal Curry hasn't paid this month yet.
  const thisMonth = monthKey(today);
  const monthly = (key: string, launch: DateStr, fee: number, includeThisMonth: boolean) => {
    for (let m = addMonths(monthKey(launch), 1); m <= thisMonth; m = addMonths(m, 1)) {
      if (m === thisMonth && !includeThisMonth) break;
      const date = `${m}-05`;
      if (date > today) break;
      payments.push(pay(key, date, fee, "maintenance", "upi", "Monthly plan"));
    }
  };
  monthly("c1", T(-290), 800, true);
  monthly("c9", T(-230), 800, false);
  monthly("c2", T(-186), 1500, true);

  let e = 0;
  const exp = (date: DateStr, amount: number, category: Expense["category"], note: string, key = ""): Expense => ({
    id: `sample-e${++e}`, date, amount, category, note, clientId: key ? `sample-${key}` : "", createdAt: stamp, sample: true,
  });
  const expenses: Expense[] = [
    exp(T(-325), 899, "domain", "mehfilkitchen.in", "c13"),
    exp(T(-292), 899, "domain", "smilelane.in", "c1"),
    exp(T(-254), 899, "domain", "cutandco.in", "c14"),
    exp(T(-232), 899, "domain", "coastalcurry.in", "c9"),
    exp(T(-188), 899, "domain", "chaichapter.in", "c2"),
    exp(T(-145), 899, "domain", "tiffintales.in", "c12"),
    exp(T(-112), 899, "domain", "studiotress.in", "c8"),
    exp(T(-56), 899, "domain", "littlesteps.in", "c11"),
    exp(T(-200), 1200, "tools", "Stock photos pack"),
    exp(T(-90), 1700, "tools", "Design tool, yearly"),
    exp(T(-20), 2400, "hosting", "Hosting upgrade for menu sites"),
  ];

  return { clients, payments, expenses };
}

