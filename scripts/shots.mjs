import { fileURLToPath } from "node:url";
// Usage: node scripts/shots.mjs <baseUrl> <name> [paths...]
// Full-page + first-viewport screenshots at 375 and 1280 into docs/screenshots/, logs console errors.
import { chromium } from "@playwright/test";
import { mkdirSync } from "node:fs";
const [base, name, ...paths] = process.argv.slice(2);
const out = fileURLToPath(new URL("../docs/screenshots/", import.meta.url));
mkdirSync(out, { recursive: true });
const b = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
for (const [w, h] of [[375, 812], [1280, 800]]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h } });
  await ctx.addInitScript(() => { try { localStorage.setItem("mm-intro", "1"); localStorage.setItem("gym-intro", "1"); localStorage.setItem("rs-intro", "1"); localStorage.setItem("sl-intro", "1"); sessionStorage.setItem("ds-landing-film", "1"); } catch {} });
  const p = await ctx.newPage();
  const errs = [];
  p.on("console", (m) => m.type() === "error" && errs.push(m.text()));
  p.on("pageerror", (e) => errs.push("PAGEERROR " + e.message));
  for (const path of paths.length ? paths : ["/"]) {
    await p.goto(base + path, { waitUntil: "networkidle" });
    await p.waitForTimeout(800);
    const tag = `${name}-${path.replace(/[^a-z0-9]+/gi, "_").replace(/^_|_$/g, "") || "home"}-${w}`;
    await p.screenshot({ path: `${out}${tag}-top.png` });
    const H = await p.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y < H; y += h * 0.6) { await p.evaluate((y) => window.scrollTo(0, y), y); await p.waitForTimeout(90); }
    await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(500);
    await p.screenshot({ path: `${out}${tag}-full.png`, fullPage: true });
    const sw = await p.evaluate(() => document.documentElement.scrollWidth);
    console.log(tag, "height", H, "scrollWidth", sw, sw > w ? "OVERFLOW" : "");
  }
  console.log(w, "errors:", errs.length ? errs : "none");
  await ctx.close();
}
await b.close();
