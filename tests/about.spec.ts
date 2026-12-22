import { test, expect } from './fixtures';
import type { PortfolioPage } from './pages/portfolio.page';

const UPRIGHT = 'matrix(1, 0, 0, 1, 0, 0)';

/** How many words of the About text are already dark, that is, in the same color as the heading. */
async function readWords(portfolio: PortfolioPage) {
  const ink = await portfolio.heading('About Me').evaluate(heading => getComputedStyle(heading).color);
  return portfolio.storyWords.evaluateAll(
    (words, color) => words.filter(word => getComputedStyle(word).color === color).length,
    ink,
  );
}

test('the photo stands up and the text darkens while scrolling', async ({ portfolio }) => {
  const words = await portfolio.storyWords.count();
  await expect(portfolio.portrait).not.toHaveCSS('transform', UPRIGHT);
  expect(await readWords(portfolio)).toBeLessThan(words);

  await portfolio.heading('Experience').evaluate(heading => heading.scrollIntoView({ behavior: 'instant' }));
  await expect(portfolio.portrait).toHaveCSS('transform', UPRIGHT);
  await expect.poll(() => readWords(portfolio)).toBe(words);
});

test.describe('with reduced motion', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } });

  test('the photo stands and the text is dark from the start', async ({ portfolio }) => {
    await expect(portfolio.portrait).toHaveCSS('transform', UPRIGHT);
    await expect.poll(() => readWords(portfolio)).toBe(await portfolio.storyWords.count());
  });
});
