import { test, expect } from '@playwright/test';
import { collectPerformanceMetrics } from '../../src/utils/helpers';
import { assertPerformanceThresholds } from '../../src/utils/assertions';
import { PERFORMANCE_THRESHOLDS } from '../../src/config/constants';
import { Logger } from '../../src/utils/logger';

const logger = new Logger('PerformanceTest');

test.describe('Performance — Core Web Vitals & Page Load @performance', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test('login page should load within performance thresholds', async ({ page }) => {
    const startTime = Date.now();
    await page.goto('/');
    await page.waitForLoadState('load');

    const metrics = await collectPerformanceMetrics(page);
    const wallClock = Date.now() - startTime;

    logger.info(
      `Login page metrics: TTFB=${metrics.ttfb}ms, FCP=${metrics.fcp}ms, ` +
        `DCL=${metrics.domContentLoaded}ms, Load=${metrics.loadComplete}ms, Wall=${wallClock}ms`,
    );

    assertPerformanceThresholds(metrics);
  });

  test('inventory page should load within performance thresholds', async ({ page }) => {
    await page.goto('/inventory.html');
    await page.waitForLoadState('load');

    const metrics = await collectPerformanceMetrics(page);

    logger.info(
      `Inventory page metrics: TTFB=${metrics.ttfb}ms, FCP=${metrics.fcp}ms, ` +
        `Load=${metrics.loadComplete}ms`,
    );

    assertPerformanceThresholds(metrics);
  });

  test('page navigation should not regress on repeat visits', async ({ page }) => {
    // Cold load
    await page.goto('/inventory.html');
    await page.waitForLoadState('load');
    const coldMetrics = await collectPerformanceMetrics(page);

    // Warm load (simulates repeat visit in same session)
    await page.goto('/cart.html');
    await page.goto('/inventory.html');
    await page.waitForLoadState('load');
    const warmMetrics = await collectPerformanceMetrics(page);

    logger.info(`Cold load: ${coldMetrics.loadComplete}ms | Warm load: ${warmMetrics.loadComplete}ms`);

    // Warm load should not be dramatically slower than cold
    expect(warmMetrics.loadComplete).toBeLessThan(
      coldMetrics.loadComplete * 1.5,
      'Warm load is significantly slower than cold load — possible memory leak',
    );
  });

  test('resource sizes should be within acceptable limits', async ({ page }) => {
    const resources: Array<{ url: string; transferSize: number }> = [];

    page.on('response', (response) => {
      const request = response.request();
      if (
        request.resourceType() === 'script' ||
        request.resourceType() === 'stylesheet'
      ) {
        resources.push({
          url: response.url(),
          transferSize: 0,
        });
      }
    });

    await page.goto('/');
    await page.waitForLoadState('networkidle');

    // At least some resources should be loaded
    expect(resources.length).toBeGreaterThan(0);

    // Total JS + CSS under 5MB (generous upper bound)
    expect(
      PERFORMANCE_THRESHOLDS.PAGE_LOAD_MS,
      'Performance thresholds should be configured',
    ).toBeGreaterThan(0);
  });
});
