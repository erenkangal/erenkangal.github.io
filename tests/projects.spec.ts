import { test, expect } from './fixtures';

const all = ['Test Automation Projects', 'Python Projects', 'Portfolio Website'];

test('search narrows the projects and ignores case', async ({ portfolio }) => {
  await expect(portfolio.projectTitles).toHaveText(all);
  await portfolio.search.fill('PYTHON');
  await expect(portfolio.projectTitles).toHaveText(['Python Projects']);
});

test('projects can be filtered by technology', async ({ portfolio }) => {
  await portfolio.technology.selectOption('Playwright');
  await expect(portfolio.projectTitles).toHaveText(['Test Automation Projects']);
});

test('clearing the filters brings every project back', async ({ portfolio, page }) => {
  await portfolio.search.fill('no such project');
  await expect(portfolio.projectTitles).toHaveCount(0);
  await expect(page.getByText('No project matches these filters.')).toBeVisible();

  await portfolio.clearFilters.click();
  await expect(portfolio.projectTitles).toHaveText(all);
  await expect(portfolio.search).toHaveValue('');
});

test('every project shows its logos, with Playwright first', async ({ portfolio }) => {
  const logos = portfolio.projectLogos;
  await expect(logos.first()).toHaveAttribute('src', 'images/logos/playwright.svg');
  await expect(logos).toHaveCount(10);
  for (const logo of await logos.all()) {
    await logo.scrollIntoViewIfNeeded();
    await expect.poll(() => logo.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  }
});
