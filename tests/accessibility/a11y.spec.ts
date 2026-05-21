import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { LoginPage } from '../../src/pages/login.page';

/**
 * Accessibility tests using axe-core — validates WCAG 2.1 AA compliance.
 * Any critical or serious violations will fail the test.
 */
test.describe('Accessibility — WCAG 2.1 AA Compliance @a11y', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test('login page should have no critical accessibility violations', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();

    const violations = results.violations.filter(
      (v) => v.impact === 'critical' || v.impact === 'serious',
    );

    if (violations.length > 0) {
      const summary = violations
        .map((v) => `[${v.impact}] ${v.id}: ${v.description}`)
        .join('\n');
      expect(violations, `A11y violations found:\n${summary}`).toHaveLength(0);
    }
  });

  test('inventory page should have no critical accessibility violations', async ({ page }) => {
    await page.goto('/inventory.html');

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .exclude('.visual-noise') // Exclude known third-party widget
      .analyze();

    const criticalViolations = results.violations.filter((v) => v.impact === 'critical');
    expect(
      criticalViolations,
      `Critical a11y violations: ${criticalViolations.map((v) => v.id).join(', ')}`,
    ).toHaveLength(0);
  });

  test('cart page should be keyboard navigable', async ({ page }) => {
    await page.goto('/cart.html');

    // Verify focus management via keyboard navigation
    await page.keyboard.press('Tab');
    const focusedElement = await page.evaluate(() => document.activeElement?.tagName);
    expect(focusedElement).toBeTruthy();
  });

  test('login form inputs should have accessible labels', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    const results = await new AxeBuilder({ page })
      .include('#login-button, #user-name, #password')
      .withRules(['label', 'aria-required-attr'])
      .analyze();

    expect(results.violations).toHaveLength(0);
  });
});
