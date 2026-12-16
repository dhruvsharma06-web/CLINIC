import { test, type Page } from '@playwright/test';

const SHOT_DIR = 'c:/Users/maste/CLINIC/screenshots';

test.setTimeout(180_000);

async function scrollThrough(page: Page) {
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y <= height; y += 200) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await page.waitForTimeout(150);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(1500);
}

test('full-page screenshot at 360x800', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  await scrollThrough(page);
  await page.screenshot({ path: `${SHOT_DIR}/home-360.png`, fullPage: true });
});

test('full-page screenshot at 375x812', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  await scrollThrough(page);
  await page.screenshot({ path: `${SHOT_DIR}/home-375.png`, fullPage: true });
});

test('full-page screenshot at 1280x800', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  await scrollThrough(page);
  await page.screenshot({ path: `${SHOT_DIR}/home-1280.png`, fullPage: true });
});

test('full-page screenshot at 375 with reduced motion', async ({ browser }, testInfo) => {
  const context = await browser.newContext({
    reducedMotion: 'reduce',
    viewport: { width: 375, height: 812 },
    baseURL: testInfo.project.use.baseURL,
  });
  const page = await context.newPage();
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  await scrollThrough(page);
  await page.screenshot({ path: `${SHOT_DIR}/home-375-reduced.png`, fullPage: true });
  await context.close();
});
