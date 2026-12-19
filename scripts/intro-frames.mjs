// First-visit intro frames over time. Usage: node scripts/intro-frames.mjs <url> <name> <width> <height> <ms...>
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";
const [url, name, w, h, ...times] = process.argv.slice(2);
const out = fileURLToPath(new URL("../docs/screenshots/", import.meta.url));
const b = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
const p = await b.newPage({ viewport: { width: +w, height: +h } });
const errs = [];
p.on("pageerror", (e) => errs.push(e.message));
await p.goto(url, { waitUntil: "domcontentloaded" });
const t0 = Date.now();
for (const t of times.map(Number)) {
  await p.waitForTimeout(Math.max(0, t - (Date.now() - t0)));
  await p.screenshot({ path: `${out}intro-${name}-${t}.png` });
}
console.log("pageerrors", errs);
await b.close();
