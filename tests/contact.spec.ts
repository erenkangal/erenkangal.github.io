import { test, expect } from './fixtures';

const FORM_API = 'https://formspree.io/**';
const visitor = { name: 'Test Visitor', email: 'visitor@example.com', message: 'Hello!' };

// Formspree is always mocked, so the tests never send a real message.

test('sends the message and clears the form', async ({ portfolio, page }) => {
  await page.route(FORM_API, route => route.fulfill({ json: { ok: true } }));
  const request = page.waitForRequest(FORM_API);
  await portfolio.sendMessage(visitor);

  expect((await request).method()).toBe('POST');
  await expect(page.getByText('Thank you for your message!')).toBeVisible();
  await expect(portfolio.name).toHaveValue('');
  await expect(portfolio.message).toHaveValue('');
});

test('shows an error and keeps the message when the service fails', async ({ portfolio, page }) => {
  await page.route(FORM_API, route => route.fulfill({ status: 500, json: {} }));
  await portfolio.sendMessage(visitor);

  await expect(page.getByRole('alert')).toHaveText('Failed to send message. Please try again.');
  await expect(portfolio.message).toHaveValue(visitor.message);
});

test('shows an error when there is no connection', async ({ portfolio, page }) => {
  await page.route(FORM_API, route => route.abort());
  await portfolio.sendMessage(visitor);

  await expect(page.getByRole('alert')).toHaveText('Could not connect. Please try again.');
});
