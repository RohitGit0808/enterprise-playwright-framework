import * as path from 'path';

export const STORAGE_STATES = {
  STANDARD_USER: path.join(process.cwd(), '.auth', 'standard-user.json'),
} as const;

export const ROUTES = {
  HOME: '/',
  INVENTORY: '/inventory.html',
  CART: '/cart.html',
  CHECKOUT_STEP_ONE: '/checkout-step-one.html',
  CHECKOUT_STEP_TWO: '/checkout-step-two.html',
  CHECKOUT_COMPLETE: '/checkout-complete.html',
} as const;

export const TIMEOUTS = {
  ELEMENT_VISIBLE: 10_000,
  PAGE_LOAD: 30_000,
  ANIMATION: 500,
  API_RESPONSE: 15_000,
} as const;

export const SORT_OPTIONS = {
  NAME_ASC: 'az',
  NAME_DESC: 'za',
  PRICE_ASC: 'lohi',
  PRICE_DESC: 'hilo',
} as const;

export const PERFORMANCE_THRESHOLDS = {
  LCP_MS: 2500,
  FID_MS: 100,
  CLS: 0.1,
  TTFB_MS: 600,
  FCP_MS: 1800,
  PAGE_LOAD_MS: 5000,
} as const;
