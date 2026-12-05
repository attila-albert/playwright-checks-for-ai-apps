import { test, expect } from '@playwright/test';
import { BASE_URL, ROUTES } from './routes';

for (const route of ROUTES) {
  test(`clickable things show a pointer: ${route}`, async ({ page }) => {
    await page.goto(BASE_URL + route, { waitUntil: 'networkidle' });
    const bad = await page.evaluate(() =>
      [...document.querySelectorAll('button:not([disabled]), a[href], [role="button"]')]
        .filter((el) => (el as HTMLElement).offsetParent !== null)
        .filter((el) => getComputedStyle(el).cursor !== 'pointer')
        .map((el) => (el.textContent || el.getAttribute('aria-label') || el.tagName).trim().slice(0, 40)),
    );
    expect(bad, `no pointer cursor:\n${bad.join('\n')}`).toEqual([]);
  });
}
