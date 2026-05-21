// ─── Product ──────────────────────────────────────────────────────────────────

export interface IProduct {
  readonly id: number;
  readonly name: string;
  readonly description: string;
  readonly price: number;
  readonly imageUrl: string;
}

export interface ICartItem extends IProduct {
  quantity: number;
}

// ─── Checkout ─────────────────────────────────────────────────────────────────

export interface ICheckoutInfo {
  readonly firstName: string;
  readonly lastName: string;
  readonly postalCode: string;
}

export interface IOrderSummary {
  readonly items: ICartItem[];
  readonly subtotal: number;
  readonly tax: number;
  readonly total: number;
}

// ─── User ─────────────────────────────────────────────────────────────────────

export type UserRole = 'standard' | 'locked' | 'problem' | 'perfGlitch';

export interface IUser {
  readonly username: string;
  readonly password: string;
  readonly role: UserRole;
}

// ─── Performance ──────────────────────────────────────────────────────────────

export interface IPerformanceMetrics {
  readonly ttfb: number;
  readonly fcp: number;
  readonly lcp: number;
  readonly cls: number;
  readonly domContentLoaded: number;
  readonly loadComplete: number;
}

// ─── API ──────────────────────────────────────────────────────────────────────

export interface IApiResponse<T> {
  readonly status: number;
  readonly data: T;
  readonly headers: Record<string, string>;
  readonly duration: number;
}

// ─── Test Tags ────────────────────────────────────────────────────────────────

export type TestTag = '@smoke' | '@regression' | '@critical' | '@visual' | '@a11y' | '@performance';
