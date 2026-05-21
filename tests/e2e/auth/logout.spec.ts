import { test, expect } from '../../../src/fixtures';
import { ROUTES } from '../../../src/config/constants';

test.describe('Logout', () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto();
  });

  test('should logout successfully and redirect to login page @smoke @regression', async ({
    header,
    page,
  }) => {
    await header.logout();

    await expect(page).toHaveURL(new RegExp(`${ROUTES.HOME}$`));
  });

  test('should not be able to access protected page after logout @regression', async ({
    header,
    page,
  }) => {
    await header.logout();

    // Attempt to directly navigate to inventory — must be redirected back to login
    await page.goto('/inventory.html');

    await expect(page).toHaveURL(new RegExp(`${ROUTES.HOME}$`));
  });
});
