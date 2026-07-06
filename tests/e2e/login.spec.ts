import { test } from '@playwright/test';
import { LoginPage } from '../../pages/loginPage';
import { User } from '../../test-data/users';
import { env } from '../../utils/env';
import { Logger } from '../../utils/logger';

test.use({ storageState: { cookies: [], origins: [] } });

test('Invalid login', async ({ page }) => {
  Logger.info('Starting Invalid Login Test');

  const login = new LoginPage(page);

  Logger.info('Opening login page');
  await login.open(env.baseUrl);

  Logger.info(`Attempting login with user: ${User.invalidUser.username}`);
  await login.login(User.invalidUser);

  Logger.info('Verifying error message');
  await login.verifyLoginError(
    'Epic sadface: Username and password do not match any user in this service'
  );

  Logger.success('Invalid Login Test completed successfully');
});