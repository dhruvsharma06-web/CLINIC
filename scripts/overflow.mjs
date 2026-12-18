import { chromium } from "@playwright/test";
const [url, w = 375] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
const p = await b.newPage({ viewport: { width: +w, height: 800 } });
await p.goto(url, { waitUntil: "networkidle" });
console.log(url, w, await p.evaluate(() => {
  const W = document.documentElement.clientWidth, o = [];
  for (const e of document.querySelectorAll("body *")) {
    const r = e.getBoundingClientRect();
    if (r.right > W + 1 && r.width > 0) {
      let a = e.parentElement, clipped = false;
      while (a) { const s = getComputedStyle(a); if (/(hidden|clip|auto|scroll)/.test(s.overflowX) && a.getBoundingClientRect().right <= W + 1) { clipped = true; break; } a = a.parentElement; }
      if (!clipped) o.push(e.tagName + "." + String(e.className).slice(0, 60) + " right=" + Math.round(r.right));
    }
  }
  return { scrollW: document.documentElement.scrollWidth, offenders: o.slice(0, 8) };
}));
await b.close();
