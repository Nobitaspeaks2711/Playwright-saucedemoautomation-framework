import { test } from '@playwright/test';
import { LoginPage } from '../../pages/loginPage';
import { User } from '../../test-data/users';
import { env } from '../../utils/env';

// FIX: Reset the storage state to an empty object so it doesn't look for auth.json
test.use({ storageState: { cookies: [], origins: [] } });

test('Invalid login', async ({ page }) => {
  const login = new LoginPage(page);

  await login.open(env.baseUrl);
  await login.login(User.invalidUser);

  await login.verifyLoginError(
    'Epic sadface: Username and password do not match any user in this service'
  );
});