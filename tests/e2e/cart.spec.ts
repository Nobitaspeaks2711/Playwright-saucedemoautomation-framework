import { test, expect } from '@playwright/test';
import { InventoryPage } from '../../pages/inventoryPage';
import { CartPage } from '../../pages/cartPage';
import { env } from '../../utils/env';
import { Logger } from '../../utils/logger';

test.describe('Cart Tests', () => {
  let inventory: InventoryPage;
  let cart: CartPage;

  test.beforeEach(async ({ page }) => {
    Logger.info('Preparing Cart Test');

    inventory = new InventoryPage(page);
    cart = new CartPage(page);

    await page.goto(`${env.baseUrl}/inventory.html`);

    Logger.info('Adding two products');

    await inventory.addMultiple(2);
    await inventory.openCart();
  });

  test('Remove Item', async () => {
    Logger.info('Removing product from cart');

    await cart.removeItem();

    Logger.success('Product removed successfully');
  });

  test('Go To Checkout', async ({ page }) => {
    Logger.info('Navigating to checkout');

    await cart.goToCheckout();

    await expect(page).toHaveURL(/checkout-step-one\.html/);

    Logger.success('Checkout page opened successfully');
  });
});