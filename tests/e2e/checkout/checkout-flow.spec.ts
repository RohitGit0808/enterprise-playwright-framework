import { test, expect } from '../../../src/fixtures';
import { CheckoutInfoFactory } from '../../../src/data/factories/checkout.factory';

test.describe('Checkout Flow', () => {
  test.beforeEach(async ({ inventoryPage, header }) => {
    await inventoryPage.goto();
    await header.resetAppState();
    // Add products to cart before each checkout test
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.addProductToCart('Sauce Labs Bike Light');
    await inventoryPage.navigateToCart();
  });

  // ── Happy path ─────────────────────────────────────────────────────────────

  test('should complete full checkout flow end-to-end @smoke @critical', async ({
    cartPage,
    checkoutStepOne,
    checkoutStepTwo,
    checkoutComplete,
  }) => {
    const checkoutInfo = CheckoutInfoFactory.createUS();

    // Step 1: Proceed to checkout
    await cartPage.proceedToCheckout();
    await checkoutStepOne.assertOnPage();

    // Step 2: Fill customer information
    await checkoutStepOne.fillCheckoutInfo(checkoutInfo);
    await checkoutStepOne.continue();

    // Step 3: Verify order summary
    await checkoutStepTwo.assertOnPage();
    await checkoutStepTwo.assertItemInSummary('Sauce Labs Backpack');
    await checkoutStepTwo.assertItemInSummary('Sauce Labs Bike Light');

    // Verify total includes tax
    const subtotal = await checkoutStepTwo.getSubtotal();
    const total = await checkoutStepTwo.getTotal();
    expect(total).toBeGreaterThan(subtotal);

    // Step 4: Finish
    await checkoutStepTwo.finish();
    await checkoutComplete.assertOrderComplete();
  });

  test('should show order confirmation page after checkout @regression', async ({
    cartPage,
    checkoutStepOne,
    checkoutStepTwo,
    checkoutComplete,
    page,
  }) => {
    await cartPage.proceedToCheckout();
    await checkoutStepOne.fillCheckoutInfo(CheckoutInfoFactory.create());
    await checkoutStepOne.continue();
    await checkoutStepTwo.finish();

    await expect(page).toHaveURL(/checkout-complete\.html/);
    await checkoutComplete.assertOrderComplete();
  });

  test('should allow navigating back to products from order confirmation @regression', async ({
    cartPage,
    checkoutStepOne,
    checkoutStepTwo,
    checkoutComplete,
    page,
  }) => {
    await cartPage.proceedToCheckout();
    await checkoutStepOne.fillCheckoutInfo(CheckoutInfoFactory.create());
    await checkoutStepOne.continue();
    await checkoutStepTwo.finish();
    await checkoutComplete.backToProducts();

    await expect(page).toHaveURL(/inventory\.html/);
  });

  // ── Validation ─────────────────────────────────────────────────────────────

  test('should show validation error for empty first name @regression', async ({
    cartPage,
    checkoutStepOne,
  }) => {
    await cartPage.proceedToCheckout();
    await checkoutStepOne.fillCheckoutInfo(CheckoutInfoFactory.createWithEmptyFirstName());
    await checkoutStepOne.continue();

    await checkoutStepOne.assertErrorMessage('First Name is required');
  });

  test('should show validation error for empty last name @regression', async ({
    cartPage,
    checkoutStepOne,
  }) => {
    await cartPage.proceedToCheckout();
    await checkoutStepOne.fillCheckoutInfo(CheckoutInfoFactory.createWithEmptyLastName());
    await checkoutStepOne.continue();

    await checkoutStepOne.assertErrorMessage('Last Name is required');
  });

  test('should show validation error for empty postal code @regression', async ({
    cartPage,
    checkoutStepOne,
  }) => {
    await cartPage.proceedToCheckout();
    await checkoutStepOne.fillCheckoutInfo(CheckoutInfoFactory.createWithEmptyPostalCode());
    await checkoutStepOne.continue();

    await checkoutStepOne.assertErrorMessage('Postal Code is required');
  });

  // ── Cancel flow ────────────────────────────────────────────────────────────

  test('should cancel checkout and return to cart @regression', async ({
    cartPage,
    checkoutStepOne,
    page,
  }) => {
    await cartPage.proceedToCheckout();
    await checkoutStepOne.assertOnPage();
    await checkoutStepOne.cancelButton.click();

    await expect(page).toHaveURL(/cart\.html/);
  });
});
