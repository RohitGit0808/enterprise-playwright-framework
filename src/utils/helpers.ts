import { Page } from '@playwright/test';
import { IPerformanceMetrics } from '../types';

export async function waitForNetworkIdle(page: Page, timeout = 3000): Promise<void> {
  await page.waitForLoadState('networkidle', { timeout });
}

export async function collectPerformanceMetrics(page: Page): Promise<IPerformanceMetrics> {
  return page.evaluate((): IPerformanceMetrics => {
    const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
    const paint = performance.getEntriesByType('paint');

    const fcp = paint.find((e) => e.name === 'first-contentful-paint')?.startTime ?? 0;

    return {
      ttfb: Math.round(nav.responseStart - nav.requestStart),
      fcp: Math.round(fcp),
      lcp: 0,
      cls: 0,
      domContentLoaded: Math.round(nav.domContentLoadedEventEnd - nav.startTime),
      loadComplete: Math.round(nav.loadEventEnd - nav.startTime),
    };
  });
}

export async function mockNetworkRoute(
  page: Page,
  urlPattern: string | RegExp,
  responseBody: unknown,
  status = 200,
): Promise<void> {
  await page.route(urlPattern, async (route) => {
    await route.fulfill({
      status,
      contentType: 'application/json',
      body: JSON.stringify(responseBody),
    });
  });
}

export async function interceptAndCapture<T>(
  page: Page,
  urlPattern: string | RegExp,
): Promise<T> {
  return new Promise<T>((resolve) => {
    void page.waitForResponse(urlPattern).then((response) => {
      void response.json().then((data: T) => resolve(data));
    });
  });
}

export function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}

export function parsePrice(priceText: string): number {
  return parseFloat(priceText.replace('$', '').trim());
}

export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function generateRandomEmail(): string {
  const timestamp = Date.now();
  return `test.user.${timestamp}@automation.example.com`;
}

export function generateRandomString(length = 8): string {
  return Math.random().toString(36).substring(2, length + 2).toUpperCase();
}
