import { Page } from '@playwright/test';

export class CartPage {
  constructor(private page: Page) {}

  verifyProductInCart() {
    return this.page.locator('.inventory_item_name');
  }

  async removeBackpack() {
    await this.page.click('#remove-sauce-labs-backpack');
  }

  isCartEmpty() {
    return this.page.locator('.shopping_cart_badge');
  }
}