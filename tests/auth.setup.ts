import { test as setup } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { env } from '../utils/env';
import { User } from '../test-data/users';

setup('authenticate', async ({ page }) => {
  const login = new LoginPage(page);

  // 1. Open base url
  await login.open(env.baseUrl);

  // 2. Pass the entire User object matching your updated POM implementation
  await login.login(User.validUser); 

  // 3. CRITICAL: Wait for the network/URL redirection to complete
  await page.waitForURL(/.*inventory\.html/); 

  // 4. Save the storage state down to the file
  await page.context().storageState({ path: 'auth.json' });
});