import { test, expect } from '../../../src/fixtures';
import { USERS } from '../../../src/data/users';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  // ── Happy path ────────────────────────────────────────────────────────────

  test('should login successfully with valid credentials @smoke @critical', async ({
    loginPage,
    page,
  }) => {
    await loginPage.login(USERS.STANDARD.username, USERS.STANDARD.password);

    await expect(page).toHaveURL(/inventory\.html/);
  });

  // ── Negative scenarios ────────────────────────────────────────────────────

  test('should show error for locked out user @regression', async ({ loginPage }) => {
    await loginPage.login(USERS.LOCKED.username, USERS.LOCKED.password);

    await loginPage.assertErrorMessage('Sorry, this user has been locked out');
  });

  test('should show error for incorrect password @regression', async ({ loginPage }) => {
    await loginPage.login(USERS.STANDARD.username, 'wrong_password');

    await loginPage.assertErrorMessage('Username and password do not match');
  });

  test('should show error when username is empty @regression', async ({ loginPage }) => {
    await loginPage.login('', USERS.STANDARD.password);

    await loginPage.assertErrorMessage('Username is required');
  });

  test('should show error when password is empty @regression', async ({ loginPage }) => {
    await loginPage.login(USERS.STANDARD.username, '');

    await loginPage.assertErrorMessage('Password is required');
  });

  test('should show error for completely invalid credentials @regression', async ({
    loginPage,
  }) => {
    await loginPage.login('invalid_user', 'invalid_password');

    await loginPage.assertErrorMessage('Username and password do not match');
  });

  // ── UI / accessibility helpers ────────────────────────────────────────────

  test('should render login form elements @regression', async ({ loginPage }) => {
    await loginPage.assertLoginFormVisible();
    await loginPage.assertVisible(loginPage.logo);
  });

  test('should persist login form after failed attempt @regression', async ({ loginPage }) => {
    await loginPage.login('', '');
    await loginPage.assertLoginFormVisible();
    await loginPage.assertVisible(loginPage.errorMessage);
  });
});
