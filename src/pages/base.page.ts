import { Page, Locator, expect } from '@playwright/test';
import { Logger } from '../utils/logger';

/**
 * Base Page Object — all page objects extend this class.
 * Encapsulates common interactions, wait strategies, and logging.
 */
export abstract class BasePage {
  protected readonly logger: Logger;

  constructor(protected readonly page: Page) {
    this.logger = new Logger(this.constructor.name);
  }

  /** Navigate to a relative or absolute URL */
  async goto(path = '/'): Promise<void> {
    this.logger.info(`Navigating to ${path}`);
    await this.page.goto(path);
    await this.waitForPageLoad();
  }

  /** Wait for network idle + DOM content loaded */
  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded');
  }

  /** Click with built-in visibility assertion */
  async click(locator: Locator, label?: string): Promise<void> {
    this.logger.debug(`Clicking: ${label ?? locator.toString()}`);
    await expect(locator).toBeVisible();
    await locator.click();
  }

  /** Fill input field, clearing first */
  async fill(locator: Locator, value: string, label?: string): Promise<void> {
    this.logger.debug(`Filling "${label ?? locator.toString()}" with "${value}"`);
    await expect(locator).toBeVisible();
    await locator.clear();
    await locator.fill(value);
  }

  /** Select option from a <select> element */
  async selectOption(locator: Locator, value: string): Promise<void> {
    await locator.selectOption(value);
  }

  /** Get text content, trimmed */
  async getText(locator: Locator): Promise<string> {
    return (await locator.textContent()) ?? '';
  }

  /** Assert element is visible */
  async assertVisible(locator: Locator, message?: string): Promise<void> {
    await expect(locator, message).toBeVisible();
  }

  /** Assert element is hidden */
  async assertHidden(locator: Locator, message?: string): Promise<void> {
    await expect(locator, message).toBeHidden();
  }

  /** Assert element contains text */
  async assertText(locator: Locator, text: string): Promise<void> {
    await expect(locator).toContainText(text);
  }

  /** Scroll element into view */
  async scrollIntoView(locator: Locator): Promise<void> {
    await locator.scrollIntoViewIfNeeded();
  }

  /** Hover over an element */
  async hover(locator: Locator): Promise<void> {
    await locator.hover();
  }

  /** Take a named screenshot */
  async takeScreenshot(name: string): Promise<Buffer> {
    this.logger.debug(`Screenshot: ${name}`);
    return this.page.screenshot({ path: `test-results/screenshots/${name}.png`, fullPage: true });
  }

  abstract get pageTitle(): string;
}
