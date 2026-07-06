import { test } from '@playwright/test';
import { InventoryPage } from '../../pages/inventoryPage';
import { CartPage } from '../../pages/cartPage';
import { CheckoutPage } from '../../pages/checkoutPage';
import { env } from '../../utils/env';
import { Logger } from '../../utils/logger';

test.describe('Checkout Tests', () => {

  test('Complete checkout successfully', async ({ page }) => {

    Logger.info('Starting Checkout Test');

    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await page.goto(`${env.baseUrl}/inventory.html`);

    Logger.info('Adding product to cart');
    await inventoryPage.addFirstItem();

    Logger.info('Opening cart');
    await inventoryPage.openCart();

    Logger.info('Proceeding to checkout');
    await cartPage.goToCheckout();

    Logger.info('Completing checkout');
    await checkoutPage.completeCheckout(
      'John',
      'Doe',
      '560001'
    );

    Logger.success('Checkout completed successfully');
  });

});