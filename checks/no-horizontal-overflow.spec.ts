import { test, expect } from '@playwright/test';
import { BASE_URL, ROUTES } from './routes';

test.use({ viewport: { width: 375, height: 812 } });

for (const route of ROUTES) {
  test(`fits a 375px screen: ${route}`, async ({ page }) => {
    await page.goto(BASE_URL + route, { waitUntil: 'networkidle' });
    const offenders = await page.evaluate(() => {
      const w = document.documentElement.clientWidth;
      return [...document.querySelectorAll('body *')]
        .filter((el) => el.getBoundingClientRect().right > w + 1)
        .slice(0, 10)
        .map((el) => `${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''}.${[...el.classList].join('.')}`);
    });
    expect(offenders, `wider than the screen:\n${offenders.join('\n')}`).toEqual([]);
  });
}
