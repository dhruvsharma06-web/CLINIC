import { test, expect, type Page } from '@playwright/test';

/** The three demo pages (trailingSlash static output). */
const PAGES = [
  { path: '/', name: 'Home' },
  { path: '/treatments/', name: 'Treatments' },
  { path: '/visit/', name: 'Visit & book' },
] as const;

/** Collects console errors and uncaught page errors. */
function watchErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(`console: ${msg.text()}`);
  });
  page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
  return errors;
}

test.describe('page health', () => {
  for (const p of PAGES) {
    test(`${p.name} (${p.path}) loads 200 with one h1 and no console errors`, async ({ page }) => {
      const errors = watchErrors(page);
      const response = await page.goto(p.path);
      expect(response?.status()).toBe(200);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('h1')).toBeVisible();
      expect(errors, `errors on ${p.path}:\n${errors.join('\n')}`).toEqual([]);
    });
  }
});

test.describe('no horizontal overflow at 360px', () => {
  test.use({ viewport: { width: 360, height: 800 } });

  for (const p of PAGES) {
    test(`${p.path} has no horizontal scroll`, async ({ page }) => {
      await page.goto(p.path);
      await page.waitForLoadState('load');
      const sw = await page.evaluate(() => document.documentElement.scrollWidth);
      expect(sw, `scrollWidth on ${p.path} at 360px`).toBeLessThanOrEqual(360);
    });
  }
});

test.describe('top bar navigation', () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test('desktop tabs navigate between the 3 pages and mark the active tab with aria-current', async ({ page }) => {
    await page.goto('/');
    const nav = page.getByRole('navigation', { name: 'Pages', exact: true });
    const tabs = nav.getByRole('link');
    await expect(tabs).toHaveCount(3);

    const expectActive = async (label: string) => {
      for (const p of PAGES) {
        const link = nav.getByRole('link', { name: p.name, exact: true });
        if (p.name === label) {
          await expect(link).toHaveAttribute('aria-current', 'page');
        } else {
          await expect(link).not.toHaveAttribute('aria-current');
        }
      }
    };

    await expectActive('Home');

    await nav.getByRole('link', { name: 'Treatments', exact: true }).click();
    await expect(page).toHaveURL(/\/treatments\/$/);
    await expect(page.locator('h1')).toHaveCount(1);
    await expectActive('Treatments');

    await nav.getByRole('link', { name: 'Visit & book', exact: true }).click();
    await expect(page).toHaveURL(/\/visit\/$/);
    await expectActive('Visit & book');

    await nav.getByRole('link', { name: 'Home', exact: true }).click();
    await expect(page).toHaveURL(/\/$/);
    await expectActive('Home');
  });
});

test.describe('mobile menu', () => {
  test.use({ viewport: { width: 360, height: 800 } });

  test('opens from the toggle and closes with Escape', async ({ page }) => {
    await page.goto('/');
    const menu = page.locator('#mobile-menu');
    const toggle = page.getByRole('button', { name: 'Open menu' });

    await expect(menu).toBeHidden();
    await toggle.click();
    await expect(menu).toBeVisible();
    await expect(page.getByRole('button', { name: 'Close menu' })).toHaveAttribute('aria-expanded', 'true');

    await page.keyboard.press('Escape');
    await expect(menu).toBeHidden();
    await expect(page.getByRole('button', { name: 'Open menu' })).toHaveAttribute('aria-expanded', 'false');
  });
});

test.describe('home explorer', () => {
  test('clicking a body-area tab sets aria-selected and changes the tabpanel heading', async ({ page }) => {
    await page.goto('/');
    const back = page.getByRole('tab', { name: /^Back/ });
    const neck = page.getByRole('tab', { name: /^Neck/ });
    const panelHeading = page.locator('#explore-panel h3');

    await expect(back).toHaveAttribute('aria-selected', 'true');
    await expect(panelHeading).toHaveText('Back');

    await neck.click();
    await expect(neck).toHaveAttribute('aria-selected', 'true');
    await expect(back).toHaveAttribute('aria-selected', 'false');
    await expect(panelHeading).toHaveText('Neck');
  });
});

test.describe('reduced motion', () => {
  test('home content is visible without scrolling', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('#how')).toBeVisible();
    await expect(page.locator('#how')).not.toBeEmpty();

    const ops = await page.locator('main .reveal').evaluateAll((els) =>
      els.map((e) => Number(getComputedStyle(e).opacity)),
    );
    expect(ops.length, 'reveal blocks on home').toBeGreaterThan(0);
    expect(Math.min(...ops), 'lowest reveal opacity without scrolling').toBe(1);
  });
});

test.describe('JavaScript disabled', () => {
  test.use({ javaScriptEnabled: false });

  for (const p of PAGES) {
    test(`${p.path} shows h1 and main content`, async ({ page }) => {
      await page.goto(p.path);
      await expect(page.locator('h1')).toBeVisible();
      await expect(page.locator('main')).toBeVisible();
      const text = (await page.locator('main').innerText()).trim();
      expect(text.length, `main text on ${p.path}`).toBeGreaterThan(50);
    });
  }
});

test.describe('visit booking builder', () => {
  test('name, area, day and time update the preview and the WhatsApp href', async ({ page }) => {
    await page.goto('/visit/');
    const name = 'Asha Rao & Co';

    await page.getByLabel('Your name').fill(name);
    await page.getByLabel('Area of pain').selectOption('Neck');
    await page.locator('label[for="b-day-Mon"]').click();
    await page.locator('label[for="b-time-Morning"]').click();

    const preview = page.getByLabel('Message preview');
    await expect(preview).toContainText(name);
    await expect(preview).toContainText('Neck');
    await expect(preview).toContainText('Mon');
    await expect(preview).toContainText('Morning');

    const href = await page.getByRole('link', { name: 'Send on WhatsApp' }).getAttribute('href');
    expect(href, 'WhatsApp href').toBeTruthy();
    expect(href!.startsWith('https://wa.me/')).toBe(true);
    expect(href, 'encoded name in href').toContain(encodeURIComponent(name));
    expect(new URL(href!).searchParams.get('text') ?? '', 'decoded message').toContain(name);
  });
});

test.describe('links', () => {
  test('every WhatsApp href starts with https://wa.me/ and every tel href starts with tel:', async ({ page }) => {
    const problems: string[] = [];
    for (const p of PAGES) {
      await page.goto(p.path);
      const hrefs = await page.locator('a[href]').evaluateAll((els) =>
        els.map((e) => ({ href: e.getAttribute('href') || '', text: (e.textContent || '').trim().slice(0, 40) })),
      );
      const wa = hrefs.filter((h) => h.href.includes('wa.me') || /whatsapp/i.test(h.text));
      const tel = hrefs.filter((h) => h.href.startsWith('tel:') || h.href.includes('placeholder-phone') || /^call/i.test(h.text));

      expect(wa.length, `WhatsApp links on ${p.path}`).toBeGreaterThan(0);
      expect(tel.length, `tel links on ${p.path}`).toBeGreaterThan(0);
      for (const h of wa) {
        if (!h.href.startsWith('https://wa.me/')) problems.push(`${p.path} WhatsApp: ${h.href} (${h.text})`);
      }
      for (const h of tel) {
        if (!h.href.startsWith('tel:')) problems.push(`${p.path} tel: ${h.href} (${h.text})`);
      }
    }
    expect(problems, problems.join('\n')).toEqual([]);
  });
});

test.describe('footer and indexing', () => {
  test('footer shows credit and demo disclaimer', async ({ page }) => {
    await page.goto('/');
    const footer = page.locator('footer');
    await expect(footer).toContainText('Website by Dhruv Sharma');
    await expect(footer).toContainText('Fictional clinic');
  });

  for (const p of PAGES) {
    test(`${p.path} is noindex (demo)`, async ({ page }) => {
      await page.goto(p.path);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    });
  }
});

test.describe('sitemap', () => {
  test('/sitemap.xml lists the 3 page urls', async ({ request }) => {
    const res = await request.get('/sitemap.xml');
    expect(res.status()).toBe(200);
    const xml = await res.text();
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    expect(locs, `sitemap locs:\n${locs.join('\n')}`).toHaveLength(3);
    for (const p of PAGES) {
      expect(locs.some((l) => new URL(l).pathname === p.path), `sitemap contains ${p.path}`).toBe(true);
    }
  });
});
