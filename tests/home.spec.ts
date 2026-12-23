import { test, expect } from './fixtures';
import type { Section } from './pages/portfolio.page';

test('greets visitors with the slogan and the Turkish flag', async ({ portfolio }) => {
  await expect(portfolio.opening).toHaveText(
    /Hello there, I'm Eren 👋\s*Your friendly Neighborhood Programmer\s*based in/,
  );
  await expect(portfolio.flag).toHaveAttribute('src', 'images/turkeyFlag.png');
  await expect(portfolio.flag).toHaveJSProperty('naturalWidth', 450);
});

const sections: Section[] = ['About Me', 'Experience', 'Skills', 'Projects', 'Contact'];

for (const section of sections) {
  test(`navigation leads to ${section}`, async ({ portfolio }) => {
    await portfolio.goTo(section);
    await expect(portfolio.heading(section)).toBeInViewport();
  });
}

test('the chosen theme is kept after a reload', async ({ portfolio, page }) => {
  await expect(portfolio.themeButton).toHaveAttribute('aria-pressed', 'false');
  await portfolio.themeButton.click();
  await expect(portfolio.themeButton).toHaveAttribute('aria-pressed', 'true');

  await page.reload();
  await expect(portfolio.themeButton).toHaveAttribute('aria-pressed', 'true');
});

test('both CVs can be downloaded', async ({ portfolio, page }) => {
  await expect(portfolio.cvLinks).toHaveCount(2);
  for (const link of await portfolio.cvLinks.all()) {
    const response = await page.request.get((await link.getAttribute('href'))!);
    expect(response.ok()).toBe(true);
    expect(response.headers()['content-type']).toContain('application/pdf');
  }
});

test('recovers when the browser still holds the app.js of an older release', async ({ page }) => {
  let requests = 0;
  await page.route('**/app.js', async route => {
    requests += 1;
    if (requests > 1) return route.continue();
    const response = await route.fetch();
    // An older release does not know what the new page asks for
    await route.fulfill({ response, body: (await response.text()).replace('timeline()', 'olderName()') });
  });
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /Hello there/ })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Experience' })).toBeAttached();
  expect(requests).toBeGreaterThan(1);
});

test.describe('on a phone', () => {
  test.use({ viewport: { width: 390, height: 664 } });

  test('the menu opens, and Escape closes it', async ({ portfolio, page }) => {
    await expect(portfolio.menu).toBeHidden();
    await portfolio.menuButton.click();
    await expect(portfolio.menu).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(portfolio.menu).toBeHidden();
  });
});
