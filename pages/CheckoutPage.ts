import { Page } from '@playwright/test';

export class CheckoutPage {
  constructor(private page: Page) {}

  async clickCheckout() {
    await this.page.click('#checkout');
  }

  async fillDetails(firstName: string, lastName: string, postalCode: string) {
    await this.page.fill('#first-name', firstName);
    await this.page.fill('#last-name', lastName);
    await this.page.fill('#postal-code', postalCode);
  }

  async continue() {
    await this.page.click('#continue');
  }

  async finish() {
    await this.page.click('#finish');
  }

  getSuccessMessage() {
    return this.page.locator('.complete-header');
  }
}