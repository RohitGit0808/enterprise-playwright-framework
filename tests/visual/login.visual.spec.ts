import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/login.page';

/**
 * Visual regression tests use Playwright's built-in screenshot comparison.
 * Run `npm run test:update-snapshots` to regenerate baseline snapshots.
 */
test.describe('Visual Regression — Login Page @visual', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test('login page matches baseline screenshot', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    // Mask dynamic elements to prevent false positives
    await expect(page).toHaveScreenshot('login-page.png', {
      fullPage: true,
      animations: 'disabled',
      maxDiffPixelRatio: 0.02,
    });
  });

  test('login page with error message matches baseline', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('locked_out_user', 'secret_sauce');

    await expect(page).toHaveScreenshot('login-error-state.png', {
      fullPage: true,
      animations: 'disabled',
    });
  });
});

test.describe('Visual Regression — Inventory Page @visual', () => {
  test('inventory page matches baseline screenshot', async ({ page }) => {
    await page.goto('/inventory.html');

    await expect(page).toHaveScreenshot('inventory-page.png', {
      fullPage: true,
      animations: 'disabled',
      maxDiffPixelRatio: 0.03,
    });
  });
});
