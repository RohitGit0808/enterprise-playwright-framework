import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';
import { ROUTES } from '../config/constants';
import { parsePrice } from '../utils/helpers';

export class CartPage extends BasePage {
  readonly pageTitle = 'Swag Labs';

  // ── Locators ──────────────────────────────────────────────────────────────
  get cartItems(): Locator {
    return this.page.locator('.cart_item');
  }

  get cartItemNames(): Locator {
    return this.page.locator('.inventory_item_name');
  }

  get cartItemPrices(): Locator {
    return this.page.locator('.inventory_item_price');
  }

  get checkoutButton(): Locator {
    return this.page.locator('[data-test="checkout"]');
  }

  get continueShoppingButton(): Locator {
    return this.page.locator('[data-test="continue-shopping"]');
  }

  private removeButtonFor(productName: string): Locator {
    return this.page
      .locator('.cart_item', { hasText: productName })
      .locator('button[data-test^="remove"]');
  }

  private quantityFor(productName: string): Locator {
    return this.page
      .locator('.cart_item', { hasText: productName })
      .locator('.cart_quantity');
  }

  // ── Actions ───────────────────────────────────────────────────────────────
  async goto(): Promise<void> {
    await super.goto(ROUTES.CART);
  }

  async removeItem(productName: string): Promise<void> {
    this.logger.step(1, `Remove "${productName}" from cart`);
    await this.click(this.removeButtonFor(productName), `Remove ${productName}`);
  }

  async proceedToCheckout(): Promise<void> {
    this.logger.step(1, 'Proceed to checkout');
    await this.click(this.checkoutButton, 'Checkout button');
  }

  async continueShopping(): Promise<void> {
    await this.click(this.continueShoppingButton, 'Continue Shopping button');
  }

  // ── Getters ───────────────────────────────────────────────────────────────
  async getItemNames(): Promise<string[]> {
    return this.cartItemNames.allTextContents();
  }

  async getItemPrices(): Promise<number[]> {
    const texts = await this.cartItemPrices.allTextContents();
    return texts.map(parsePrice);
  }

  async getItemQuantity(productName: string): Promise<number> {
    const text = await this.quantityFor(productName).textContent();
    return parseInt(text ?? '1', 10);
  }

  async getCartItemCount(): Promise<number> {
    return this.cartItems.count();
  }

  // ── Assertions ────────────────────────────────────────────────────────────
  async assertOnCartPage(): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(ROUTES.CART));
  }

  async assertItemPresent(productName: string): Promise<void> {
    await expect(this.page.locator('.cart_item', { hasText: productName })).toBeVisible();
  }

  async assertItemAbsent(productName: string): Promise<void> {
    await expect(this.page.locator('.cart_item', { hasText: productName })).toBeHidden();
  }

  async assertCartEmpty(): Promise<void> {
    await expect(this.cartItems).toHaveCount(0);
  }

  async assertItemCount(expectedCount: number): Promise<void> {
    await expect(this.cartItems).toHaveCount(expectedCount);
  }
}
