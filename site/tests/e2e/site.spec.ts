import { test, expect, type Page } from '@playwright/test';

test.setTimeout(120_000);

const SECTION_ORDER = [
  'top',
  'about',
  'treatments',
  'home-visits',
  'why',
  'steps',
  'reviews',
  'faq',
  'visit',
  'footer',
];

const CONTACT_SELECTOR = 'a[href^="https://wa.me"], a[href^="tel:"], a[href^="#placeholder-"]';

// Scroll through the page slowly so scroll-reveal content mounts, then return to top.
async function scrollThrough(page: Page) {
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y <= height; y += 200) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await page.waitForTimeout(150);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
}

test.describe('page health', () => {
  test('loads with exactly one h1 and no console or page errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(`console: ${msg.text()}`);
    });
    page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));

    const response = await page.goto('/');
    expect(response?.ok()).toBeTruthy();
    await page.waitForLoadState('networkidle');

    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toBeVisible();
    expect(errors, `Errors on load:\n${errors.join('\n')}`).toEqual([]);
  });

  test('sections appear in the expected DOM order', async ({ page }) => {
    await page.goto('/');
    const found = await page.evaluate((ids) => {
      const all = Array.from(document.querySelectorAll('[id]'))
        .map((el) => el.id)
        .filter((id) => ids.includes(id));
      // keep first occurrence of each id, in document order
      return Array.from(new Set(all));
    }, SECTION_ORDER);
    expect(found).toEqual(SECTION_ORDER);
  });
});

test.describe('contact links', () => {
  test('button map: whatsapp/call links exist where expected and externals are safe', async ({ page }) => {
    await page.goto('/');

    const links = await page.locator(CONTACT_SELECTOR).evaluateAll((els) =>
      els.map((el) => ({
        href: el.getAttribute('href'),
        text: (el.textContent || el.getAttribute('aria-label') || '').trim(),
        section: el.closest('[id]')?.id || '(none)',
      })),
    );
    console.log(
      `Contact link map (${links.length}):\n` +
        links.map((l) => `  [${l.section}] ${l.href} :: ${l.text}`).join('\n'),
    );

    const countWhatsApp = (els: Element[]) =>
      els.filter((e) => {
        const h = e.getAttribute('href') || '';
        return h.startsWith('https://wa.me') || h.startsWith('#placeholder-whatsapp');
      }).length;
    const countCall = (els: Element[]) =>
      els.filter((e) => {
        const h = e.getAttribute('href') || '';
        return h.startsWith('tel:') || h.startsWith('#placeholder-phone');
      }).length;

    expect(
      await page.locator('#top a').evaluateAll(countWhatsApp),
      'whatsapp-type link in hero (#top)',
    ).toBeGreaterThanOrEqual(1);
    expect(await page.locator('#steps a').evaluateAll(countWhatsApp), 'whatsapp-type link in #steps').toBeGreaterThanOrEqual(1);
    expect(await page.locator('#reviews a').evaluateAll(countWhatsApp), 'whatsapp-type link in #reviews').toBeGreaterThanOrEqual(1);
    expect(await page.locator('header a').evaluateAll(countCall), 'call-type link in header').toBeGreaterThanOrEqual(1);

    const externals = page.locator('a[target="_blank"]');
    const externalCount = await externals.count();
    // While client details are placeholders there may be zero real external links;
    // placeholder hrefs must never open a new tab.
    expect(
      await page.locator('a[href^="#placeholder-"][target="_blank"]').count(),
      'placeholder links must not open a new tab',
    ).toBe(0);
    const badRel: string[] = [];
    for (let i = 0; i < externalCount; i++) {
      const rel = (await externals.nth(i).getAttribute('rel')) || '';
      const href = await externals.nth(i).getAttribute('href');
      if (!rel.includes('noopener')) badRel.push(`${href} rel="${rel}"`);
    }
    expect(badRel, `external links missing noopener:\n${badRel.join('\n')}`).toEqual([]);
  });
});

test.describe('pain finder', () => {
  test('chip shows result and hotspot is keyboard operable', async ({ page }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto('/');
    const top = page.locator('#top');

    // Text chip "Knee" (unlabelled button), not the body hotspot which is aria-labelled.
    const kneeChip = top.locator('button:not([aria-label])').filter({ hasText: /^Knee$/ }).first();
    await kneeChip.scrollIntoViewIfNeeded();
    await kneeChip.click();

    const result = top.locator('[aria-live="polite"]');
    await expect(result).toContainText('Knee pain');

    // Tab from the top of the page until a body hotspot button is focused.
    await page.locator('body').click({ position: { x: 1, y: 1 } });
    let focusedLabel: string | null = null;
    for (let i = 0; i < 120; i++) {
      await page.keyboard.press('Tab');
      focusedLabel = await page.evaluate(() => {
        const el = document.activeElement as HTMLElement | null;
        if (!el || el.tagName !== 'BUTTON' || !el.closest('#top')) return null;
        // hotspots carry aria-label plus an inline left/top style; chips do not
        return el.hasAttribute('aria-label') && el.hasAttribute('style') ? el.getAttribute('aria-label') : null;
      });
      if (focusedLabel) break;
    }
    expect(focusedLabel, 'a hotspot button should be reachable with Tab').not.toBeNull();

    await page.keyboard.press('Enter');
    await page.waitForTimeout(300);
    expect(pageErrors, `page errors after Enter on hotspot "${focusedLabel}"`).toEqual([]);
  });
});

test.describe('mobile 360px', () => {
  test.use({ viewport: { width: 360, height: 800 } });

  test('tap targets are at least 44px tall', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await scrollThrough(page);
    await page.waitForTimeout(1000);

    const candidates = page.locator('a, button, summary');
    const total = await candidates.count();
    const offenders: string[] = [];
    let checked = 0;
    for (let i = 0; i < total; i++) {
      const el = candidates.nth(i);
      if (!(await el.isVisible())) continue;
      const box = await el.boundingBox();
      if (!box) continue;
      // Visually-hidden (sr-only) helpers are 1px; they are not tap targets.
      if (box.width < 2 || box.height < 2) continue;
      checked++;
      if (box.height < 44) {
        const text = ((await el.textContent()) || (await el.getAttribute('aria-label')) || '').trim().slice(0, 60);
        const tag = await el.evaluate((e) => e.tagName.toLowerCase());
        const href = await el.getAttribute('href');
        offenders.push(
          `${tag} "${text}" href=${href} height=${box.height.toFixed(1)} width=${box.width.toFixed(1)}`,
        );
      }
    }
    console.log(`Tap target check: ${checked} visible targets, ${offenders.length} offenders`);
    expect(offenders, `Targets under 44px:\n${offenders.join('\n')}`).toEqual([]);
  });

  test('no horizontal overflow', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(scrollWidth, 'document.documentElement.scrollWidth at 360px').toBeLessThanOrEqual(360);
  });

  test('sticky bottom bar with call and whatsapp is visible after scrolling to bottom', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForTimeout(600);

    const bar = page.locator('[role="region"][aria-label="Quick contact"]');
    await expect(bar).toBeVisible();

    const box = await bar.boundingBox();
    expect(box, 'sticky bar bounding box').not.toBeNull();
    const viewport = page.viewportSize()!;
    expect(box!.y, 'bar top within viewport').toBeGreaterThanOrEqual(0);
    expect(box!.y + box!.height, 'bar bottom within viewport').toBeLessThanOrEqual(viewport.height + 1);

    const hrefs = await bar.locator('a').evaluateAll((els) => els.map((e) => e.getAttribute('href') || ''));
    const hasCall = hrefs.some((h) => h.startsWith('tel:') || h.startsWith('#placeholder-phone'));
    const hasWhatsApp = hrefs.some((h) => h.startsWith('https://wa.me') || h.startsWith('#placeholder-whatsapp'));
    expect(hasCall, `call link in bar, got ${hrefs}`).toBe(true);
    expect(hasWhatsApp, `whatsapp link in bar, got ${hrefs}`).toBe(true);
  });
});

test.describe('reduced motion', () => {
  test('page loads and h1 is visible with reduced motion', async ({ browser }, testInfo) => {
    const context = await browser.newContext({
      reducedMotion: 'reduce',
      viewport: { width: 375, height: 812 },
      baseURL: testInfo.project.use.baseURL,
    });
    const page = await context.newPage();
    await page.goto('/');
    await expect(page.locator('h1')).toBeVisible();
    await context.close();
  });
});

test.describe('content never stuck invisible', () => {
  const lowerIds = ['about', 'treatments', 'reviews', 'faq', 'visit'];
  const minOpacity = (ids: string[]) =>
    ids.map((id) => `#${id} .reveal`).join(', ');

  test('reduced motion: all reveal blocks fully opaque without scrolling', async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const ops = await page.locator(minOpacity(lowerIds)).evaluateAll((els) =>
      els.map((e) => Number(getComputedStyle(e).opacity)),
    );
    expect(ops.length).toBeGreaterThan(0);
    expect(Math.min(...ops)).toBe(1);
    await ctx.close();
  });

  test('JavaScript disabled: lower sections visible', async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const page = await ctx.newPage();
    await page.goto('/');
    const ops = await page.locator(minOpacity(lowerIds)).evaluateAll((els) =>
      els.map((e) => Number(getComputedStyle(e).opacity)),
    );
    expect(ops.length).toBeGreaterThan(0);
    expect(Math.min(...ops)).toBe(1);
    await expect(page.locator('#visit')).toBeVisible();
    await ctx.close();
  });
});

test.describe('mobile menu', () => {
  test('opens, navigates, closes; Escape closes', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto('/');
    const toggle = page.getByRole('button', { name: 'Open menu' });
    await expect(toggle).toBeVisible();
    await expect(page.locator('#mobile-menu')).toBeHidden();
    await toggle.click();
    await expect(page.locator('#mobile-menu')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Close menu' })).toHaveAttribute('aria-expanded', 'true');
    await page.locator('#mobile-menu').getByRole('link', { name: 'Visit' }).click();
    await expect(page.locator('#mobile-menu')).toBeHidden();
    await expect(page).toHaveURL(/#visit$/);
    await page.getByRole('button', { name: 'Open menu' }).click();
    await page.keyboard.press('Escape');
    await expect(page.locator('#mobile-menu')).toBeHidden();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(overflow).toBeLessThanOrEqual(360);
  });

  test('menu toggle hidden on desktop', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');
    await expect(page.getByRole('button', { name: 'Open menu' })).toBeHidden();
  });
});

test.describe('metadata assets', () => {
  test('share image, icons, robots and sitemap are emitted', async ({ request }) => {
    const minBytes: Record<string, number> = {
      '/og.png': 5000, '/apple-touch-icon.png': 500,
      '/icon.svg': 100, '/robots.txt': 30, '/sitemap.xml': 80,
    };
    for (const [p, min] of Object.entries(minBytes)) {
      const r = await request.get(p);
      expect(r.status(), p).toBe(200);
      expect((await r.body()).length, p).toBeGreaterThan(min);
    }
    const robots = await (await request.get('/robots.txt')).text();
    expect(robots).toContain('Sitemap:');
  });
});

test('share image and icons are referenced with correct types', async ({ page, request }) => {
  await page.goto('/');
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /\/og\.png$/);
  await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute('content', /\/og\.png$/);
  await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveAttribute('href', '/apple-touch-icon.png');
  await expect(page.locator('link[rel="icon"]')).toHaveAttribute('href', /icon\.svg/);
  for (const p of ['/og.png', '/apple-touch-icon.png']) {
    const r = await request.get(p);
    expect(r.headers()['content-type'], p).toContain('image/png');
  }
});
