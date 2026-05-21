import { Page, Locator, expect } from '@playwright/test';

/** Reusable header component shared across all authenticated pages */
export class HeaderComponent {
  constructor(private readonly page: Page) {}

  get menuButton(): Locator {
    return this.page.locator('#react-burger-menu-btn');
  }

  get closeMenuButton(): Locator {
    return this.page.locator('#react-burger-cross-btn');
  }

  get cartLink(): Locator {
    return this.page.locator('.shopping_cart_link');
  }

  get cartBadge(): Locator {
    return this.page.locator('.shopping_cart_badge');
  }

  get appLogo(): Locator {
    return this.page.locator('.app_logo');
  }

  // ── Menu items ────────────────────────────────────────────────────────────
  private menuItem(label: string): Locator {
    return this.page.locator('.menu-item', { hasText: label });
  }

  async openMenu(): Promise<void> {
    await this.menuButton.click();
    await expect(this.page.locator('.bm-menu-wrap')).toBeVisible();
  }

  async closeMenu(): Promise<void> {
    await this.closeMenuButton.click();
  }

  async logout(): Promise<void> {
    await this.openMenu();
    await this.menuItem('Logout').click();
  }

  async resetAppState(): Promise<void> {
    await this.openMenu();
    await this.menuItem('Reset App State').click();
  }

  async navigateToAbout(): Promise<void> {
    await this.openMenu();
    await this.menuItem('About').click();
  }

  async assertCartCount(expectedCount: number): Promise<void> {
    if (expectedCount === 0) {
      await expect(this.cartBadge).toBeHidden();
    } else {
      await expect(this.cartBadge).toHaveText(String(expectedCount));
    }
  }

  async assertAppLogoVisible(): Promise<void> {
    await expect(this.appLogo).toBeVisible();
  }
}
