import data from "./menu.json";

export type CategoryId = "coffee" | "cold" | "food" | "desserts";
export type ArtId =
  | "espresso" | "cappuccino" | "latte" | "kaapi" | "mocha" | "coldbrew" | "icedlatte" | "frappe" | "shake"
  | "bun" | "pav" | "sandwich" | "croissant" | "brownie" | "tiramisu" | "cheesecake";
export type MenuItem = {
  id: string;
  cat: CategoryId;
  name: string;
  price: number;
  veg: boolean;
  line: string;
  art: ArtId;
  signature: boolean;
};

/** The whole menu lives in menu.json: edit prices there and rebuild. */
export const menu = data as { currency: string; categories: { id: CategoryId; label: string }[]; items: MenuItem[] };
export const items = menu.items;
export const byId = new Map(items.map((i) => [i.id, i]));
export const signatures = items.filter((i) => i.signature);
export const rupees = (n: number) => `${menu.currency}${n.toLocaleString("en-IN")}`;
