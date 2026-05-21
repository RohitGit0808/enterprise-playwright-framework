import { test as base, Page } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { InventoryPage } from '../pages/inventory.page';
import { CartPage } from '../pages/cart.page';
import {
  CheckoutStepOnePage,
  CheckoutStepTwoPage,
  CheckoutCompletePage,
} from '../pages/checkout.page';
import { HeaderComponent } from '../components/header.component';
import { Logger } from '../utils/logger';

/** All page objects and components available as test fixtures */
export interface IPageFixtures {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutStepOne: CheckoutStepOnePage;
  checkoutStepTwo: CheckoutStepTwoPage;
  checkoutComplete: CheckoutCompletePage;
  header: HeaderComponent;
  logger: Logger;
}

const logger = new Logger('TestFixture');

function createFixture<T>(
  use: (fixture: T) => Promise<void>,
  page: Page,
  Factory: new (page: Page) => T,
): Promise<void> {
  return use(new Factory(page));
}

export const test = base.extend<IPageFixtures>({
  loginPage: async ({ page }, use) => createFixture(use, page, LoginPage),
  inventoryPage: async ({ page }, use) => createFixture(use, page, InventoryPage),
  cartPage: async ({ page }, use) => createFixture(use, page, CartPage),
  checkoutStepOne: async ({ page }, use) => createFixture(use, page, CheckoutStepOnePage),
  checkoutStepTwo: async ({ page }, use) => createFixture(use, page, CheckoutStepTwoPage),
  checkoutComplete: async ({ page }, use) => createFixture(use, page, CheckoutCompletePage),
  header: async ({ page }, use) => {
    await use(new HeaderComponent(page));
  },
  logger: async ({}, use) => {
    await use(logger);
  },
});

export { expect } from '@playwright/test';
