import { test as setup, expect } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
import { LoginPage } from '../../src/pages/login.page';
import { USERS } from '../../src/data/users';
import { STORAGE_STATES, ROUTES } from '../../src/config/constants';

const authDir = path.dirname(STORAGE_STATES.STANDARD_USER);

setup.describe('Auth State Setup', () => {
  setup.beforeAll(() => {
    if (!fs.existsSync(authDir)) {
      fs.mkdirSync(authDir, { recursive: true });
    }
  });

  setup('authenticate as standard_user and save storage state', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.assertLoginFormVisible();

    await loginPage.login(USERS.STANDARD.username, USERS.STANDARD.password);

    await expect(page).toHaveURL(new RegExp(ROUTES.INVENTORY));

    // Persist cookies + localStorage so all browser projects reuse this session
    await page.context().storageState({ path: STORAGE_STATES.STANDARD_USER });
  });
});
