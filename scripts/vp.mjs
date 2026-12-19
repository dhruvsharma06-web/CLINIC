import { fileURLToPath } from "node:url";
// Usage: node scripts/vp.mjs <url> <name> <width> <height> <scrollYs or #ids...>
import { chromium } from "@playwright/test";
const [url, name, w, h, ...stops] = process.argv.slice(2);
const out = fileURLToPath(new URL("../docs/screenshots/", import.meta.url));
const b = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
const ctx = await b.newContext({ viewport: { width: +w, height: +h } });
if (!process.env.INTRO) await ctx.addInitScript(() => { try { localStorage.setItem("mm-intro", "1"); localStorage.setItem("gym-intro", "1"); localStorage.setItem("rs-intro", "1"); localStorage.setItem("sl-intro", "1"); sessionStorage.setItem("ds-landing-film", "1"); } catch {} });
const p = await ctx.newPage();
const errs = [];
p.on("pageerror", (e) => errs.push(e.message));
await p.goto(url, { waitUntil: "networkidle" });
for (const [i, s] of stops.entries()) {
  if (s.startsWith("t")) { await p.waitForTimeout(+s.slice(1)); }
  else {
    const y = s.startsWith("#") ? await p.evaluate((id) => { const e = document.querySelector(id); return e ? e.getBoundingClientRect().top + scrollY : 0; }, s) : +s;
    await p.evaluate((y) => window.scrollTo(0, y), y); await p.waitForTimeout(1300);
  }
  await p.screenshot({ path: `${out}vp-${name}-${i}.png` });
}
console.log("pageerrors", errs);
await b.close();
