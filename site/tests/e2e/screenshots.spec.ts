import { test, type Page } from '@playwright/test';
import path from 'node:path';

/** CLINIC/screenshots, resolved from this file (site/tests/e2e -> ../../../screenshots). */
const SHOT_DIR = path.resolve(__dirname, '../../../screenshots');

const PAGES = [
  { path: '/', file: 'home' },
  { path: '/treatments/', file: 'treatments' },
  { path: '/visit/', file: 'visit' },
] as const;

const WIDTHS = [390, 1440] as const;

test.setTimeout(120_000);

/** Scrolls through the page so scroll-reveal blocks mount, then returns to top. */
async function scrollThrough(page: Page) {
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y <= height; y += 300) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await page.waitForTimeout(100);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(600);
}

for (const p of PAGES) {
  for (const width of WIDTHS) {
    test(`full-page screenshot ${p.file} at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
      await page.goto(p.path);
      await page.waitForLoadState('load');
      await scrollThrough(page);
      await page.screenshot({ path: path.join(SHOT_DIR, `${p.file}-${width}.png`), fullPage: true });
    });
  }
}
