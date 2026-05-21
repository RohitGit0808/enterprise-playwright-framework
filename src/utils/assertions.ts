import { expect, Page } from '@playwright/test';
import { IPerformanceMetrics } from '../types';
import { PERFORMANCE_THRESHOLDS } from '../config/constants';

export async function assertPageTitle(page: Page, expectedTitle: string): Promise<void> {
  await expect(page).toHaveTitle(expectedTitle);
}

export async function assertUrl(page: Page, expectedPath: string): Promise<void> {
  await expect(page).toHaveURL(new RegExp(expectedPath));
}

export async function assertNoConsoleErrors(page: Page): Promise<void> {
  const errors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  expect(errors, `Console errors found: ${errors.join(', ')}`).toHaveLength(0);
}

export function assertPerformanceThresholds(metrics: IPerformanceMetrics): void {
  expect(
    metrics.ttfb,
    `TTFB ${metrics.ttfb}ms exceeded threshold ${PERFORMANCE_THRESHOLDS.TTFB_MS}ms`,
  ).toBeLessThan(PERFORMANCE_THRESHOLDS.TTFB_MS);

  expect(
    metrics.fcp,
    `FCP ${metrics.fcp}ms exceeded threshold ${PERFORMANCE_THRESHOLDS.FCP_MS}ms`,
  ).toBeLessThan(PERFORMANCE_THRESHOLDS.FCP_MS);

  expect(
    metrics.loadComplete,
    `Page load ${metrics.loadComplete}ms exceeded threshold ${PERFORMANCE_THRESHOLDS.PAGE_LOAD_MS}ms`,
  ).toBeLessThan(PERFORMANCE_THRESHOLDS.PAGE_LOAD_MS);
}

export async function assertElementCount(
  page: Page,
  selector: string,
  expectedCount: number,
): Promise<void> {
  await expect(page.locator(selector)).toHaveCount(expectedCount);
}

export function assertPricesSortedAscending(prices: number[]): void {
  const sorted = [...prices].sort((a, b) => a - b);
  expect(prices).toEqual(sorted);
}

export function assertPricesSortedDescending(prices: number[]): void {
  const sorted = [...prices].sort((a, b) => b - a);
  expect(prices).toEqual(sorted);
}

export function assertNamesAlphabetical(names: string[]): void {
  const sorted = [...names].sort((a, b) => a.localeCompare(b));
  expect(names).toEqual(sorted);
}

export function assertNamesReverseAlphabetical(names: string[]): void {
  const sorted = [...names].sort((a, b) => b.localeCompare(a));
  expect(names).toEqual(sorted);
}
