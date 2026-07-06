import { test, expect } from '@playwright/test';
import { InventoryPage } from '../../pages/inventoryPage';
import { CartPage } from '../../pages/cartPage';
import { env } from '../../utils/env';

test.describe('Cart Tests', () => {
  let inventory: InventoryPage;
  let cart: CartPage;

  test.beforeEach(async ({ page }) => {
    inventory = new InventoryPage(page);
    cart = new CartPage(page);

    // 1. SKIP LOGIN FORM: Go straight to the app since session is injected via auth.json
    await page.goto(`${env.baseUrl}/inventory.html`); 

    // 2. Proceed directly with the cart preconditions
    await inventory.addMultiple(2);
    await inventory.openCart();
  });

  test('Remove Item', async () => {
    // Re-using the 'cart' instance created in beforeEach
    await cart.removeItem();
  });

  test('Go To Checkout', async ({ page }) => {
    await cart.goToCheckout();
    await expect(page).toHaveURL(/checkout-step-one\.html/);
  });
});