import { BasePage } from './basePage';

export class CartPage extends BasePage {
  private readonly checkoutBtn = this.page.locator('#checkout');
  private readonly removeBtn = this.page.locator('button[id^="remove"]').first();

  async removeItem(): Promise<void> {
    await this.removeBtn.click();
  }

  async goToCheckout(): Promise<void> {
    await this.checkoutBtn.click();
  }
}
