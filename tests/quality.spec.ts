import AxeBuilder from '@axe-core/playwright';
import { test, expect } from './fixtures';

for (const colorScheme of ['light', 'dark'] as const) {
  test.describe(`${colorScheme} theme`, () => {
    test.use({ colorScheme, contextOptions: { reducedMotion: 'reduce' } });

    test('has no accessibility violations', async ({ portfolio }) => {
      const { violations } = await new AxeBuilder({ page: portfolio.page }).analyze();
      expect(violations.map(({ id, nodes }) => `${id}: ${nodes[0].target}`)).toEqual([]);
    });
  });
}

for (const width of [360, 820, 1440]) {
  test(`nothing overflows sideways at ${width}px`, async ({ portfolio, page }) => {
    await page.setViewportSize({ width, height: 900 });
    await expect(portfolio.opening).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBe(0);
  });
}

for (const colorScheme of ['light', 'dark'] as const) {
  test.describe(`About text in the ${colorScheme} theme`, () => {
    test.use({ colorScheme });

    test('is readable before it darkens', async ({ portfolio }) => {
      const { violations } = await new AxeBuilder({ page: portfolio.page })
        .include('.about-story')
        .withRules('color-contrast')
        .analyze();
      expect(violations).toEqual([]);
    });
  });
}
