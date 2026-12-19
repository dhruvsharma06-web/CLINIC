// Desktop hero frames for the showcase reel: 1280x800 first viewport after the intro, saved as PNG.
// Usage: node scripts/desk-shots.mjs <url> <out.png> [waitMs]
import { chromium } from "@playwright/test";
const [url, out, wait = "2500"] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
const ctx = await b.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
await ctx.addInitScript(() => { try { for (const k of ["mm-intro", "gym-intro", "rs-intro", "sl-intro"]) localStorage.setItem(k, "1"); } catch {} });
const p = await ctx.newPage();
await p.goto(url, { waitUntil: "networkidle" });
await p.waitForTimeout(Number(wait));
await p.screenshot({ path: out });
await b.close();
console.log("ok", out);
