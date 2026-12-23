import type { Locator } from '@playwright/test';
import { test, expect } from './fixtures';
import { PortfolioPage } from './pages/portfolio.page';

const CURRENT = 'Software Development Engineer in Test';
const BACK_END = 'Junior Back-End Developer';
const DEGREE = 'Computer Engineering';

const box = async (locator: Locator) => (await locator.boundingBox())!;
const right = async (locator: Locator) => {
  const { x, width } = await box(locator);
  return x + width;
};

test('lists the newest experience first', async ({ portfolio }) => {
  await expect(portfolio.jobs.getByRole('heading')).toHaveText([
    CURRENT, BACK_END, 'IT Intern', 'Web Developer Intern', DEGREE,
  ]);
});

test('bars are as long as the time they stand for', async ({ portfolio }) => {
  const degree = await box(portfolio.job(DEGREE).bar);
  const backEnd = await box(portfolio.job(BACK_END).bar);
  // October 2020 to June 2024 is 45 months, September 2023 to June 2024 is 10
  expect(degree.width / backEnd.width).toBeCloseTo(4.5, 1);
  // Both ended in June 2024
  expect(degree.x + degree.width).toBeCloseTo(backEnd.x + backEnd.width, 0);
});

test('work, internships and education are told apart', async ({ portfolio }) => {
  await expect(portfolio.legend).toHaveText(['Work', 'Internship', 'Education']);
  const looks = await Promise.all([CURRENT, BACK_END, DEGREE].map(role =>
    portfolio.job(role).bar.evaluate(bar => getComputedStyle(bar).backgroundColor)));
  expect(new Set(looks).size).toBe(3);
});

for (const { today, length, lastYear } of [
  { today: '2025-10-20', length: '1 year', lastYear: '2025' },
  { today: '2027-06-15', length: '2 years 8 months', lastYear: '2027' },
]) {
  test(`the current job reaches today when today is ${today}`, async ({ page }) => {
    await page.clock.setFixedTime(new Date(`${today}T12:00:00`));
    const portfolio = new PortfolioPage(page);
    await portfolio.open();

    const { bar, track, detail } = portfolio.job(CURRENT);
    expect(await right(bar)).toBeCloseTo(await right(track), 0);
    await expect(detail).toContainText(`Work, ${length}`);
    await expect(portfolio.axis).toHaveText(new RegExp(`^2020.*${lastYear}$`));
  });
}

test('only the current job is open at first, and a click on a row opens it', async ({ portfolio }) => {
  await expect(portfolio.job(CURRENT).detail).toBeVisible();
  const { button, track, detail } = portfolio.job(BACK_END);
  await expect(button).toHaveAttribute('aria-expanded', 'false');
  await expect(detail).toBeHidden();

  const { width, height } = await box(track);
  await track.click({ position: { x: width / 4, y: height / 2 }, force: true });
  await expect(button).toHaveAttribute('aria-expanded', 'true');
  await expect(detail).toContainText('Backend development with Java and SQL');

  await button.click();
  await expect(detail).toBeHidden();
});

test('rows open and close with the keyboard', async ({ portfolio, page }) => {
  const { button, detail } = portfolio.job(DEGREE);
  await button.focus();
  await page.keyboard.press('Enter');
  await expect(detail).toBeVisible();
  await expect(detail).toContainText('TripWitch');
  await page.keyboard.press('Space');
  await expect(detail).toBeHidden();
});

test.describe('on a phone', () => {
  test.use({ viewport: { width: 390, height: 664 } });

  test('the title is above a bar chart as wide as the page', async ({ portfolio, page }) => {
    const { button, track } = portfolio.job(CURRENT);
    const title = await box(button);
    const chart = await box(track);
    expect(title.y + title.height).toBeLessThan(chart.y);
    expect(chart.width).toBeGreaterThan(page.viewportSize()!.width * 0.85);
  });
});

test.describe('with reduced motion', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } });

  test('rows open without movement', async ({ portfolio }) => {
    const { button, detail } = portfolio.job(DEGREE);
    await button.click();
    await expect(detail).toBeVisible();
    const seconds = await detail.evaluate(element => parseFloat(getComputedStyle(element).transitionDuration));
    expect(seconds).toBeLessThan(0.001);
  });
});
