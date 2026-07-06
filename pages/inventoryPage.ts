import { expect } from '@playwright/test';
import { BasePage } from './basePage';

export class InventoryPage extends BasePage {

  private addBtn = this.page.locator('button[id^="add-to-cart"]');
  private cartBadge = this.page.locator('.shopping_cart_badge');
  private cartIcon = this.page.locator('.shopping_cart_link');
  private sortDropdown = this.page.locator('.product_sort_container');
  private productLink = this.page.locator('#item_4_title_link');
  //private productName = this.page.locator('#menu_button_container');

  async addFirstItem() {
    await this.addBtn.first().click();
  }

  async addMultiple(count: number) {
    for (let i = 0; i < count; i++) {
      await this.addBtn.nth(i).click();
    }
  }

  async verifyCartCount(count: number) {
    await expect(this.cartBadge).toHaveText(String(count));
  }

  async openCart() {
    await this.cartIcon.click();
  }

  async sortLowToHigh() {
    await this.sortDropdown.selectOption('lohi');
  }

  async clickOnProductLink(){
    await this.productLink.click();
  }
  async verifyProductName(text:string){
    await expect( this.page.locator('#menu_button_container')).toHaveText(text);
  }

  
  
}