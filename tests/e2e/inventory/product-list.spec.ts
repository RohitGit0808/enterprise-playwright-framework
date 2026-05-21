import { test, expect } from '../../../src/fixtures';
import { TOTAL_PRODUCT_COUNT, MOST_EXPENSIVE_PRODUCT, CHEAPEST_PRODUCT } from '../../../src/data/products';
import { SORT_OPTIONS } from '../../../src/config/constants';
import {
  assertPricesSortedAscending,
  assertPricesSortedDescending,
  assertNamesAlphabetical,
  assertNamesReverseAlphabetical,
} from '../../../src/utils/assertions';

test.describe('Product List', () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto();
  });

  // ── Rendering ─────────────────────────────────────────────────────────────

  test('should display correct number of products @smoke', async ({ inventoryPage }) => {
    await inventoryPage.assertProductCount(TOTAL_PRODUCT_COUNT);
  });

  test('should display page header as "Products" @regression', async ({ inventoryPage }) => {
    await inventoryPage.assertOnInventoryPage();
  });

  test('should show all product names, descriptions and prices @regression', async ({
    inventoryPage,
  }) => {
    const names = await inventoryPage.getAllProductNames();
    const prices = await inventoryPage.getAllPrices();

    expect(names).toHaveLength(TOTAL_PRODUCT_COUNT);
    expect(prices).toHaveLength(TOTAL_PRODUCT_COUNT);
    prices.forEach((price) => expect(price).toBeGreaterThan(0));
  });

  // ── Sorting ────────────────────────────────────────────────────────────────

  test('should sort products by Name A→Z @regression', async ({ inventoryPage }) => {
    await inventoryPage.sortBy(SORT_OPTIONS.NAME_ASC);

    const names = await inventoryPage.getAllProductNames();
    assertNamesAlphabetical(names);
  });

  test('should sort products by Name Z→A @regression', async ({ inventoryPage }) => {
    await inventoryPage.sortBy(SORT_OPTIONS.NAME_DESC);

    const names = await inventoryPage.getAllProductNames();
    assertNamesReverseAlphabetical(names);
  });

  test('should sort products by Price low→high @regression', async ({ inventoryPage }) => {
    await inventoryPage.sortBy(SORT_OPTIONS.PRICE_ASC);

    const prices = await inventoryPage.getAllPrices();
    assertPricesSortedAscending(prices);
  });

  test('should sort products by Price high→low @regression', async ({ inventoryPage }) => {
    await inventoryPage.sortBy(SORT_OPTIONS.PRICE_DESC);

    const prices = await inventoryPage.getAllPrices();
    assertPricesSortedDescending(prices);
  });

  test('cheapest product is first when sorted Price low→high @regression', async ({
    inventoryPage,
  }) => {
    await inventoryPage.sortBy(SORT_OPTIONS.PRICE_ASC);

    const prices = await inventoryPage.getAllPrices();
    expect(prices[0]).toBe(CHEAPEST_PRODUCT.price);
  });

  test('most expensive product is first when sorted Price high→low @regression', async ({
    inventoryPage,
  }) => {
    await inventoryPage.sortBy(SORT_OPTIONS.PRICE_DESC);

    const prices = await inventoryPage.getAllPrices();
    expect(prices[0]).toBe(MOST_EXPENSIVE_PRODUCT.price);
  });

  // ── Navigation ─────────────────────────────────────────────────────────────

  test('should navigate to product detail page on click @regression', async ({
    inventoryPage,
    page,
  }) => {
    await inventoryPage.openProductDetail('Sauce Labs Backpack');

    await expect(page).toHaveURL(/inventory-item\.html/);
    await expect(page.locator('.inventory_details_name')).toHaveText('Sauce Labs Backpack');
  });
});
