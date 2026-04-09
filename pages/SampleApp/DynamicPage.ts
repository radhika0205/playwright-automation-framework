import { Page, Locator } from '@playwright/test';

export class DynamicPage {

  readonly page: Page;
  readonly dynamicButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.dynamicButton = page.getByRole('button', { name: 'Button with Dynamic ID' });
  }

  async navigate() {
    await this.page.goto('/dynamicid');
  }

  async clickDynamicButton() {
    await this.dynamicButton.click();
  }
}