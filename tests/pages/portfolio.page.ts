import { type Locator, type Page } from '@playwright/test';

export type Section = 'About Me' | 'Experience' | 'Skills' | 'Projects' | 'Contact';

export class PortfolioPage {
  readonly opening: Locator;
  readonly flag: Locator;
  readonly menuButton: Locator;
  readonly menu: Locator;
  readonly themeButton: Locator;
  readonly cvLinks: Locator;
  readonly photoFrame: Locator;
  readonly storyWords: Locator;

  readonly jobs: Locator;
  readonly axis: Locator;
  readonly legend: Locator;

  readonly search: Locator;
  readonly technology: Locator;
  readonly clearFilters: Locator;
  readonly projectTitles: Locator;
  readonly projectLogos: Locator;

  readonly name: Locator;
  readonly email: Locator;
  readonly message: Locator;
  readonly sendButton: Locator;

  constructor(readonly page: Page) {
    this.opening = page.locator('#home');
    this.flag = this.opening.getByRole('img', { name: 'Turkey' });
    this.menuButton = page.getByRole('button', { name: /(open|close) menu/i });
    this.menu = page.getByRole('navigation', { name: 'Main' });
    this.themeButton = page.getByRole('button', { name: 'Dark theme' });
    this.cvLinks = page.getByRole('group', { name: 'Download my CV' }).getByRole('link');
    this.photoFrame = page.locator('.photo-frame');
    this.storyWords = page.locator('.about-story span');

    this.jobs = page.locator('#experience ol').getByRole('listitem');
    this.axis = page.locator('.timeline-years');
    this.legend = page.getByRole('list', { name: 'What the bars mean' }).getByRole('listitem');

    this.search = page.getByRole('searchbox', { name: 'Search' });
    this.technology = page.getByRole('combobox', { name: 'Technology' });
    this.clearFilters = page.getByRole('button', { name: 'Clear Filters' });
    this.projectTitles = page.getByRole('article').getByRole('heading');
    this.projectLogos = page.locator('.projectLogos img');

    this.name = page.getByRole('textbox', { name: 'Name' });
    this.email = page.getByRole('textbox', { name: 'Email' });
    this.message = page.getByRole('textbox', { name: 'Message' });
    this.sendButton = page.getByRole('button', { name: /^send/i });
  }

  async open() {
    await this.page.goto('/');
    // Vue marks its root element once the page is ready to use
    await this.page.locator('#app[data-v-app]').waitFor();
  }

  heading(section: Section) {
    return this.page.getByRole('heading', { name: section, exact: true });
  }

  /** One row of the Experience timeline, found by its role. */
  job(role: string) {
    const row = this.jobs.filter({ has: this.page.getByRole('heading', { name: role }) });
    return {
      button: row.getByRole('button', { name: role }),
      track: row.locator('.job-track'),
      bar: row.locator('.job-track .bar'),
      detail: row.locator('.job-detail'),
    };
  }

  /** Uses the navigation the way a visitor would, opening the menu first on small screens. */
  async goTo(section: Section) {
    if (await this.menuButton.isVisible()) await this.menuButton.click();
    await this.menu.getByRole('link', { name: section }).click();
  }

  async sendMessage(message: { name: string; email: string; message: string }) {
    await this.name.fill(message.name);
    await this.email.fill(message.email);
    await this.message.fill(message.message);
    await this.sendButton.click();
  }
}
