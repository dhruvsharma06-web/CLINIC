import data from "./menu.json";

export type CategoryId = "starters" | "tandoor" | "curries" | "breads" | "sweet";
export type MenuItem = {
  id: string;
  cat: CategoryId;
  name: string;
  price: number;
  veg: boolean;
  /** 0 = none, 3 = hot */
  spice: number;
  line: string;
  chefPick: boolean;
  signature?: { img: string; alt: string };
};

/** The whole menu lives in menu.json: edit prices there and rebuild. */
export const menu = data as { currency: string; categories: { id: CategoryId; label: string }[]; items: MenuItem[] };
export const items = menu.items;
export const byId = new Map(items.map((i) => [i.id, i]));
export const signatures = items.filter((i) => i.signature) as (MenuItem & { signature: { img: string; alt: string } })[];
export const rupees = (n: number) => `${menu.currency}${n.toLocaleString("en-IN")}`;
