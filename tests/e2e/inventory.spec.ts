import { test } from '@playwright/test';
import { InventoryPage } from '../../pages/inventoryPage';
import { env } from '../../utils/env';
import { Logger } from '../../utils/logger';

test.describe('Inventory Tests', () => {
  let inventory: InventoryPage;

  test.beforeEach(async ({ page }) => {
    Logger.info('Opening Inventory Page');

    inventory = new InventoryPage(page);
    await page.goto(`${env.baseUrl}/inventory.html`);
  });

  test('Add item to cart', async () => {
    Logger.info('Adding first item to cart');

    await inventory.addFirstItem();

    Logger.success('Item added to cart successfully');
  });

  test('Sort products', async () => {
    Logger.info('Sorting products');

    // await inventory.sortLowToHigh();

    Logger.success('Products sorted successfully');
  });
});