import { test, expect } from '../../../src/fixtures';

test.describe('Shopping Cart', () => {
  test.beforeEach(async ({ inventoryPage, header }) => {
    await inventoryPage.goto();
    // Reset cart state before each test
    await header.resetAppState();
  });

  // ── Add to cart ────────────────────────────────────────────────────────────

  test('should add a single product to cart @smoke @critical', async ({
    inventoryPage,
    header,
  }) => {
    await inventoryPage.addProductToCart('Sauce Labs Backpack');

    await header.assertCartCount(1);
  });

  test('should add multiple products and update badge count @regression', async ({
    inventoryPage,
    header,
  }) => {
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.addProductToCart('Sauce Labs Bike Light');
    await inventoryPage.addProductToCart('Sauce Labs Bolt T-Shirt');

    await header.assertCartCount(3);
  });

  test('should show all added items in cart page @regression', async ({
    inventoryPage,
    cartPage,
  }) => {
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.addProductToCart('Sauce Labs Onesie');
    await inventoryPage.navigateToCart();

    await cartPage.assertItemPresent('Sauce Labs Backpack');
    await cartPage.assertItemPresent('Sauce Labs Onesie');
    await cartPage.assertItemCount(2);
  });

  // ── Remove from cart ───────────────────────────────────────────────────────

  test('should remove product from inventory page @regression', async ({
    inventoryPage,
    header,
  }) => {
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.removeProductFromCart('Sauce Labs Backpack');

    await header.assertCartCount(0);
  });

  test('should remove product from cart page @regression @critical', async ({
    inventoryPage,
    cartPage,
  }) => {
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.addProductToCart('Sauce Labs Bike Light');
    await inventoryPage.navigateToCart();

    await cartPage.removeItem('Sauce Labs Backpack');

    await cartPage.assertItemAbsent('Sauce Labs Backpack');
    await cartPage.assertItemPresent('Sauce Labs Bike Light');
    await cartPage.assertItemCount(1);
  });

  test('cart should be empty after removing all items @regression', async ({
    inventoryPage,
    cartPage,
    header,
  }) => {
    await inventoryPage.addProductToCart('Sauce Labs Onesie');
    await inventoryPage.navigateToCart();
    await cartPage.removeItem('Sauce Labs Onesie');

    await cartPage.assertCartEmpty();
    await header.assertCartCount(0);
  });

  // ── Persistence ────────────────────────────────────────────────────────────

  test('cart items should persist after navigating away and back @regression', async ({
    inventoryPage,
    cartPage,
  }) => {
    await inventoryPage.addProductToCart('Sauce Labs Fleece Jacket');
    await inventoryPage.navigateToCart();

    // Navigate away
    await cartPage.continueShopping();
    // Navigate back
    await inventoryPage.navigateToCart();

    await cartPage.assertItemPresent('Sauce Labs Fleece Jacket');
  });

  // ── Continue shopping ──────────────────────────────────────────────────────

  test('Continue Shopping returns to inventory page @regression', async ({
    inventoryPage,
    cartPage,
    page,
  }) => {
    await inventoryPage.navigateToCart();
    await cartPage.continueShopping();

    await expect(page).toHaveURL(/inventory\.html/);
  });
});
