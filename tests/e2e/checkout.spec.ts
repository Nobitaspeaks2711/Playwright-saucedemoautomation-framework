import { test } from '@playwright/test';
import { InventoryPage } from '../../pages/inventoryPage';
import { CartPage } from '../../pages/cartPage';
import { CheckoutPage } from '../../pages/checkoutPage';
import { env } from '../../utils/env';

test.describe('Checkout Tests', () => {

  test('Complete checkout successfully', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await page.goto(`${env.baseUrl}/inventory.html`); 

    await inventoryPage.addFirstItem();
    await inventoryPage.openCart();
    await cartPage.goToCheckout();
    await checkoutPage.completeCheckout('John', 'Doe', '560001');
  });

});
