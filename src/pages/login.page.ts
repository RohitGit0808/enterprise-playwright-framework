import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';
import { ROUTES } from '../config/constants';

export class LoginPage extends BasePage {
  readonly pageTitle = 'Swag Labs';

  // ── Locators ──────────────────────────────────────────────────────────────
  private get usernameInput(): Locator {
    return this.page.locator('#user-name');
  }

  private get passwordInput(): Locator {
    return this.page.locator('#password');
  }

  private get loginButton(): Locator {
    return this.page.locator('#login-button');
  }

  get errorMessage(): Locator {
    return this.page.locator('[data-test="error"]');
  }

  get logo(): Locator {
    return this.page.locator('.login_logo');
  }

  // ── Actions ───────────────────────────────────────────────────────────────
  async goto(): Promise<void> {
    await super.goto(ROUTES.HOME);
  }

  async enterUsername(username: string): Promise<void> {
    await this.fill(this.usernameInput, username, 'username');
  }

  async enterPassword(password: string): Promise<void> {
    await this.fill(this.passwordInput, password, 'password');
  }

  async clickLogin(): Promise<void> {
    await this.click(this.loginButton, 'Login button');
  }

  async login(username: string, password: string): Promise<void> {
    this.logger.step(1, `Login as "${username}"`);
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLogin();
  }

  // ── Assertions ────────────────────────────────────────────────────────────
  async assertErrorMessage(expectedText: string): Promise<void> {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toContainText(expectedText);
  }

  async assertLoginFormVisible(): Promise<void> {
    await expect(this.usernameInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.loginButton).toBeVisible();
  }

  async assertOnLoginPage(): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(`${ROUTES.HOME}$`));
    await this.assertLoginFormVisible();
  }
}
