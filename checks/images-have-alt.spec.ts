import { test, expect } from '@playwright/test';
import { BASE_URL, ROUTES } from './routes';

for (const route of ROUTES) {
  test(`images have alt text: ${route}`, async ({ page }) => {
    await page.goto(BASE_URL + route, { waitUntil: 'networkidle' });
    const missing = await page.$$eval('img:not([alt])', (imgs) => imgs.map((i) => (i as HTMLImageElement).src));
    expect(missing, `img without alt:\n${missing.join('\n')}`).toEqual([]);
  });
}
