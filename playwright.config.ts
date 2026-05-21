import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';
import * as path from 'path';

const environment = process.env.TEST_ENV ?? 'staging';
dotenv.config({ path: path.resolve(process.cwd(), `.env.${environment}`) });
dotenv.config({ path: path.resolve(process.cwd(), '.env'), override: false });

const CI = !!process.env.CI;
const BASE_URL = process.env.BASE_URL ?? 'https://www.saucedemo.com';

export default defineConfig({
  testDir: './tests',
  outputDir: './test-results',

  // Run tests in parallel — sharding supported via CLI --shard flag
  fullyParallel: true,

  // Fail the build on CI if test.only is accidentally committed
  forbidOnly: CI,

  // Retry on CI for flakiness resilience
  retries: CI ? 2 : 0,

  // Limit workers on CI to avoid resource contention
  workers: CI ? 4 : undefined,

  timeout: 30_000,

  expect: {
    timeout: 10_000,
    toHaveScreenshot: {
      maxDiffPixelRatio: 0.05,
      animations: 'disabled',
    },
  },

  reporter: CI
    ? [
        ['github'],
        ['allure-playwright', { resultsDir: 'allure-results', detail: true }],
        ['html', { outputFolder: 'playwright-report', open: 'never' }],
        ['json', { outputFile: 'test-results/results.json' }],
        ['junit', { outputFile: 'test-results/junit.xml' }],
        ['line'],
      ]
    : [
        ['allure-playwright', { resultsDir: 'allure-results', detail: true }],
        ['html', { outputFolder: 'playwright-report', open: 'on-failure' }],
        ['list'],
      ],

  use: {
    baseURL: BASE_URL,

    // Collect traces on first retry, retain screenshots/videos on failure
    trace: CI ? 'on-first-retry' : 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: CI ? 'retain-on-failure' : 'off',

    actionTimeout: 15_000,
    navigationTimeout: 30_000,

    // Propagate test environment to the AUT via request headers
    extraHTTPHeaders: {
      'x-test-environment': environment,
      'x-automation-run': 'true',
    },

    // Locale & timezone for deterministic date tests
    locale: 'en-US',
    timezoneId: 'America/New_York',

    // Accept insecure certs in non-prod environments
    ignoreHTTPSErrors: environment !== 'production',
  },

  projects: [
    // ── Auth setup ────────────────────────────────────────────────────────────
    {
      name: 'setup',
      testMatch: /.*\.setup\.ts/,
      use: { ...devices['Desktop Chrome'] },
    },

    // ── Desktop browsers ──────────────────────────────────────────────────────
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        storageState: '.auth/standard-user.json',
      },
      dependencies: ['setup'],
    },
    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
        storageState: '.auth/standard-user.json',
      },
      dependencies: ['setup'],
    },
    {
      name: 'webkit',
      use: {
        ...devices['Desktop Safari'],
        storageState: '.auth/standard-user.json',
      },
      dependencies: ['setup'],
    },

    // ── Mobile browsers ───────────────────────────────────────────────────────
    {
      name: 'Mobile Chrome',
      use: {
        ...devices['Pixel 5'],
        storageState: '.auth/standard-user.json',
      },
      dependencies: ['setup'],
    },
    {
      name: 'Mobile Safari',
      use: {
        ...devices['iPhone 13'],
        storageState: '.auth/standard-user.json',
      },
      dependencies: ['setup'],
    },

    // ── Unauthenticated project (login/visual/a11y) ───────────────────────────
    {
      name: 'unauthenticated',
      testMatch: [
        '**/auth/login.spec.ts',
        '**/visual/**/*.spec.ts',
        '**/accessibility/**/*.spec.ts',
        '**/performance/**/*.spec.ts',
        '**/setup/**/*.ts',
      ],
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
