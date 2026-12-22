import { test as base } from '@playwright/test';
import { PortfolioPage } from './pages/portfolio.page';

/** Every test starts on the opened portfolio page. */
export const test = base.extend<{ portfolio: PortfolioPage }>({
  portfolio: async ({ page }, use) => {
    const portfolio = new PortfolioPage(page);
    await portfolio.open();
    await use(portfolio);
  },
});

export { expect } from '@playwright/test';
