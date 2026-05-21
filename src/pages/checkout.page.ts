import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';
import { ROUTES } from '../config/constants';
import { ICheckoutInfo } from '../types';
import { parsePrice } from '../utils/helpers';

// ── Checkout Step 1 ───────────────────────────────────────────────────────────

export class CheckoutStepOnePage extends BasePage {
  readonly pageTitle = 'Swag Labs';

  get firstNameInput(): Locator {
    return this.page.locator('[data-test="firstName"]');
  }

  get lastNameInput(): Locator {
    return this.page.locator('[data-test="lastName"]');
  }

  get postalCodeInput(): Locator {
    return this.page.locator('[data-test="postalCode"]');
  }

  get continueButton(): Locator {
    return this.page.locator('[data-test="continue"]');
  }

  get cancelButton(): Locator {
    return this.page.locator('[data-test="cancel"]');
  }

  get errorMessage(): Locator {
    return this.page.locator('[data-test="error"]');
  }

  async goto(): Promise<void> {
    await super.goto(ROUTES.CHECKOUT_STEP_ONE);
  }

  async fillCheckoutInfo(info: ICheckoutInfo): Promise<void> {
    this.logger.step(1, 'Fill checkout information');
    await this.fill(this.firstNameInput, info.firstName, 'First Name');
    await this.fill(this.lastNameInput, info.lastName, 'Last Name');
    await this.fill(this.postalCodeInput, info.postalCode, 'Postal Code');
  }

  async continue(): Promise<void> {
    this.logger.step(2, 'Click Continue');
    await this.click(this.continueButton, 'Continue button');
  }

  async assertErrorMessage(text: string): Promise<void> {
    await expect(this.errorMessage).toContainText(text);
  }

  async assertOnPage(): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(ROUTES.CHECKOUT_STEP_ONE));
  }
}

// ── Checkout Step 2 ───────────────────────────────────────────────────────────

export class CheckoutStepTwoPage extends BasePage {
  readonly pageTitle = 'Swag Labs';

  get summaryItems(): Locator {
    return this.page.locator('.cart_item');
  }

  get subtotalLabel(): Locator {
    return this.page.locator('.summary_subtotal_label');
  }

  get taxLabel(): Locator {
    return this.page.locator('.summary_tax_label');
  }

  get totalLabel(): Locator {
    return this.page.locator('.summary_total_label');
  }

  get finishButton(): Locator {
    return this.page.locator('[data-test="finish"]');
  }

  get cancelButton(): Locator {
    return this.page.locator('[data-test="cancel"]');
  }

  async finish(): Promise<void> {
    this.logger.step(1, 'Click Finish');
    await this.click(this.finishButton, 'Finish button');
  }

  async getSubtotal(): Promise<number> {
    const text = (await this.subtotalLabel.textContent()) ?? '';
    return parsePrice(text.replace('Item total: ', ''));
  }

  async getTotal(): Promise<number> {
    const text = (await this.totalLabel.textContent()) ?? '';
    return parsePrice(text.replace('Total: ', ''));
  }

  async assertOnPage(): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(ROUTES.CHECKOUT_STEP_TWO));
  }

  async assertItemInSummary(productName: string): Promise<void> {
    await expect(this.page.locator('.cart_item', { hasText: productName })).toBeVisible();
  }
}

// ── Checkout Complete ─────────────────────────────────────────────────────────

export class CheckoutCompletePage extends BasePage {
  readonly pageTitle = 'Swag Labs';

  get orderConfirmationHeader(): Locator {
    return this.page.locator('.complete-header');
  }

  get orderConfirmationText(): Locator {
    return this.page.locator('.complete-text');
  }

  get ponyExpressImage(): Locator {
    return this.page.locator('.pony_express');
  }

  get backHomeButton(): Locator {
    return this.page.locator('[data-test="back-to-products"]');
  }

  async backToProducts(): Promise<void> {
    await this.click(this.backHomeButton, 'Back to Products');
  }

  async assertOrderComplete(): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(ROUTES.CHECKOUT_COMPLETE));
    await expect(this.orderConfirmationHeader).toHaveText('Thank you for your order!');
    await expect(this.ponyExpressImage).toBeVisible();
  }
}
