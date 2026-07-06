import { Page, Locator, expect } from '@playwright/test';
import { User} from '../test-data/users'

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.usernameInput = page.locator('#user-name');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('#login-button');
  }

  async open(baseUrl: string) {
    await this.page.goto(baseUrl);
  }

  async login(user: User) {
    await this.usernameInput.fill(user.username);
    await this.passwordInput.fill(user.password);
    await this.loginButton.click();
  }

  async verifyLoginSuccess() {
    await expect(this.page).toHaveURL(/inventory.html/);
  }

  async verifyLoginError(message: string) {
    await expect(this.page.locator('[data-test="error"]')).toHaveText(message);
  }
}