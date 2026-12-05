import { test, expect } from '@playwright/test';
import { BASE_URL, ROUTES } from './routes';

const seen = new Map<string, string>();

for (const route of ROUTES) {
  test(`title and description: ${route}`, async ({ page }) => {
    await page.goto(BASE_URL + route);
    const title = (await page.title()).trim();
    const desc = await page.locator('meta[name="description"]').getAttribute('content');
    expect(title.length, 'missing <title>').toBeGreaterThan(0);
    expect(desc?.trim().length ?? 0, 'missing meta description').toBeGreaterThan(0);
    const other = seen.get(title);
    expect(other, `same title as ${other}`).toBeUndefined();
    seen.set(title, route);
  });
}
