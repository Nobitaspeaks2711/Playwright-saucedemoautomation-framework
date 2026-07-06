import { test } from '@playwright/test';
import { InventoryPage } from '../../pages/inventoryPage';
import { env } from '../../utils/env';

test.describe('Inventory Tests', () => {
  let inventory: InventoryPage;

  test.beforeEach(async ({ page }) => {
    inventory = new InventoryPage(page);
    await page.goto(`${env.baseUrl}/inventory.html`); 
  });

  test('Add item to cart', async () => {
    await inventory.addFirstItem();
    // await inventory.verifyCartCount(1); // Add your asset methods if they exist
  });

  test('Sort products', async () => {
    // await inventory.sortLowToHigh(); 
  });
});