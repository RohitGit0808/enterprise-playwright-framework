import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';
import { ROUTES, SORT_OPTIONS } from '../config/constants';
import { parsePrice } from '../utils/helpers';

type SortOption = (typeof SORT_OPTIONS)[keyof typeof SORT_OPTIONS];

export class InventoryPage extends BasePage {
  readonly pageTitle = 'Swag Labs';

  // ── Locators ──────────────────────────────────────────────────────────────
  get productItems(): Locator {
    return this.page.locator('.inventory_item');
  }

  get productNames(): Locator {
    return this.page.locator('.inventory_item_name');
  }

  get productPrices(): Locator {
    return this.page.locator('.inventory_item_price');
  }

  get sortDropdown(): Locator {
    return this.page.locator('[data-test="product_sort_container"]');
  }

  get cartBadge(): Locator {
    return this.page.locator('.shopping_cart_badge');
  }

  get cartLink(): Locator {
    return this.page.locator('.shopping_cart_link');
  }

  get pageHeader(): Locator {
    return this.page.locator('.title');
  }

  private addToCartButton(productName: string): Locator {
    return this.page
      .locator('.inventory_item', { hasText: productName })
      .locator('button[data-test^="add-to-cart"]');
  }

  private removeButton(productName: string): Locator {
    return this.page
      .locator('.inventory_item', { hasText: productName })
      .locator('button[data-test^="remove"]');
  }

  productCard(productName: string): Locator {
    return this.page.locator('.inventory_item', { hasText: productName });
  }

  // ── Actions ───────────────────────────────────────────────────────────────
  async goto(): Promise<void> {
    await super.goto(ROUTES.INVENTORY);
  }

  async sortBy(option: SortOption): Promise<void> {
    this.logger.step(1, `Sort products by "${option}"`);
    await this.selectOption(this.sortDropdown, option);
    await this.page.waitForTimeout(300);
  }

  async addProductToCart(productName: string): Promise<void> {
    this.logger.step(1, `Add "${productName}" to cart`);
    await this.click(this.addToCartButton(productName), `Add ${productName}`);
  }

  async removeProductFromCart(productName: string): Promise<void> {
    this.logger.step(1, `Remove "${productName}" from cart`);
    await this.click(this.removeButton(productName), `Remove ${productName}`);
  }

  async openProductDetail(productName: string): Promise<void> {
    this.logger.step(1, `Open product detail: "${productName}"`);
    await this.page
      .locator('.inventory_item', { hasText: productName })
      .locator('.inventory_item_name')
      .click();
  }

  async navigateToCart(): Promise<void> {
    await this.click(this.cartLink, 'Cart link');
  }

  // ── Getters ───────────────────────────────────────────────────────────────
  async getAllProductNames(): Promise<string[]> {
    return this.productNames.allTextContents();
  }

  async getAllPrices(): Promise<number[]> {
    const texts = await this.productPrices.allTextContents();
    return texts.map(parsePrice);
  }

  async getCartCount(): Promise<number> {
    const badge = this.cartBadge;
    if (!(await badge.isVisible())) return 0;
    const text = await badge.textContent();
    return parseInt(text ?? '0', 10);
  }

  // ── Assertions ────────────────────────────────────────────────────────────
  async assertOnInventoryPage(): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(ROUTES.INVENTORY));
    await expect(this.pageHeader).toHaveText('Products');
  }

  async assertProductCount(expectedCount: number): Promise<void> {
    await expect(this.productItems).toHaveCount(expectedCount);
  }

  async assertCartBadgeCount(expectedCount: number): Promise<void> {
    if (expectedCount === 0) {
      await expect(this.cartBadge).toBeHidden();
    } else {
      await expect(this.cartBadge).toHaveText(String(expectedCount));
    }
  }

  async assertProductVisible(productName: string): Promise<void> {
    await expect(this.productCard(productName)).toBeVisible();
  }
}
