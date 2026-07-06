import { expect } from '@playwright/test';
import { BasePage } from './basePage';

export class CheckoutPage extends BasePage {
  private readonly firstName = this.page.locator('#first-name');
  private readonly lastName = this.page.locator('#last-name');
  private readonly postalCode = this.page.locator('#postal-code');
  private readonly continueBtn = this.page.locator('#continue');
  private readonly finishBtn = this.page.locator('#finish');
  private readonly successMsg = this.page.locator('.complete-header');

  async completeCheckout(
    firstName: string,
    lastName: string,
    postalCode: string
  ): Promise<void> {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.postalCode.fill(postalCode);

    await this.continueBtn.click();
    await this.finishBtn.click();

    await expect(this.successMsg).toHaveText('Thank you for your order!');
  }
}