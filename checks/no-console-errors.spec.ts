import { test, expect } from '@playwright/test';
import { BASE_URL, ROUTES } from './routes';

for (const route of ROUTES) {
  test(`no console errors on ${route}`, async ({ page }) => {
    const problems: string[] = [];
    page.on('console', (m) => { if (m.type() === 'error') problems.push(`console: ${m.text()}`); });
    page.on('pageerror', (e) => problems.push(`pageerror: ${e.message}`));
    page.on('response', (r) => { if (r.status() >= 500) problems.push(`${r.status()} ${r.url()}`); });
    await page.goto(BASE_URL + route, { waitUntil: 'networkidle' });
    expect(problems, problems.join('\n')).toEqual([]);
  });
}
