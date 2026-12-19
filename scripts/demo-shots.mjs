// Phone previews for the showcase gallery: 390px wide, top ~2600px of each page, saved as PNG.
// Usage: node scripts/demo-shots.mjs <url> <out.png>
import { chromium } from "@playwright/test";
const [url, out] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, reducedMotion: "reduce" });
await ctx.addInitScript(() => { try { localStorage.setItem("mm-intro", "1"); localStorage.setItem("gym-intro", "1"); localStorage.setItem("rs-intro", "1"); localStorage.setItem("sl-intro", "1"); } catch {} });
const p = await ctx.newPage();
await p.goto(url, { waitUntil: "networkidle" });
await p.waitForTimeout(1500);
// Fixed bottom bars would land mid-image in a full-page shot: hide them.
await p.evaluate(() => { for (const el of document.querySelectorAll("body *")) { const s = getComputedStyle(el); if (s.position === "fixed" && s.bottom !== "auto" && parseFloat(s.top) > 200) el.style.visibility = "hidden"; } });
await p.screenshot({ path: out, fullPage: true, clip: { x: 0, y: 0, width: 390, height: 2600 } });
await b.close();
console.log("ok", out);
