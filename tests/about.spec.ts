import { test, expect } from './fixtures';
import type { PortfolioPage } from './pages/portfolio.page';

/** 1 when the frame around the photo is fully open, less while it is still opening. */
const frameOpening = (portfolio: PortfolioPage) =>
  portfolio.photoFrame.evaluate((frame: HTMLElement) => frame.getBoundingClientRect().width / frame.offsetWidth);

/** How many words of the About text are already dark, that is, in the same color as the heading. */
async function readWords(portfolio: PortfolioPage) {
  const ink = await portfolio.heading('About Me').evaluate(heading => getComputedStyle(heading).color);
  return portfolio.storyWords.evaluateAll(
    (words, color) => words.filter(word => getComputedStyle(word).color === color).length,
    ink,
  );
}

test('the photo opens and the text darkens while scrolling', async ({ portfolio }) => {
  const words = await portfolio.storyWords.count();
  expect(await frameOpening(portfolio)).toBeLessThan(0.9);
  expect(await readWords(portfolio)).toBeLessThan(words);

  await portfolio.heading('Experience').evaluate(heading => heading.scrollIntoView({ behavior: 'instant' }));
  await expect.poll(() => frameOpening(portfolio)).toBeCloseTo(1);
  await expect.poll(() => readWords(portfolio)).toBe(words);
});

test.describe('with reduced motion', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } });

  test('the photo is open and the text is dark from the start', async ({ portfolio }) => {
    await expect.poll(() => frameOpening(portfolio)).toBeCloseTo(1);
    await expect.poll(() => readWords(portfolio)).toBe(await portfolio.storyWords.count());
  });
});
