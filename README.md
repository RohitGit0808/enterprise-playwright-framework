# Enterprise Playwright Automation Framework

> A production-grade, enterprise-level test automation framework built with Playwright, TypeScript, CI/CD pipelines, and full DevOps integration.

[![CI](https://github.com/RohitGit0808/enterprise-playwright-framework/actions/workflows/ci.yml/badge.svg)](https://github.com/RohitGit0808/enterprise-playwright-framework/actions/workflows/ci.yml)
[![Nightly Regression](https://github.com/RohitGit0808/enterprise-playwright-framework/actions/workflows/nightly-regression.yml/badge.svg)](https://github.com/RohitGit0808/enterprise-playwright-framework/actions/workflows/nightly-regression.yml)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.4-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Playwright](https://img.shields.io/badge/Playwright-1.44-green?logo=playwright)](https://playwright.dev)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

## Architecture Overview

```
enterprise-playwright-framework/
├── .github/
│   └── workflows/
│       ├── ci.yml                     # Main CI: quality → shard(4x) → merge → deploy
│       ├── pr-checks.yml              # PR smoke tests + auto-comment results
│       ├── nightly-regression.yml     # Full cross-browser matrix at 02:00 UTC
│       └── deploy-reports.yml         # Auto-deploy HTML report to GitHub Pages
│
├── src/
│   ├── config/
│   │   ├── environments.ts            # Multi-environment config (staging/production)
│   │   └── constants.ts               # Routes, timeouts, thresholds, sort options
│   ├── types/
│   │   └── index.ts                   # Shared TypeScript interfaces & types
│   ├── pages/                         # Page Object Model (POM)
│   │   ├── base.page.ts               # Abstract base with logging & common actions
│   │   ├── login.page.ts
│   │   ├── inventory.page.ts
│   │   ├── cart.page.ts
│   │   └── checkout.page.ts           # 3-step checkout flow
│   ├── components/
│   │   └── header.component.ts        # Reusable header (nav, cart, menu)
│   ├── fixtures/
│   │   └── index.ts                   # Custom Playwright fixtures for all pages
│   ├── data/
│   │   ├── users.ts                   # Test users from env config
│   │   ├── products.ts                # Product catalog with test helpers
│   │   └── factories/
│   │       └── checkout.factory.ts    # Faker-powered data factory
│   └── utils/
│       ├── logger.ts                  # Timestamped color logger
│       ├── helpers.ts                 # Performance metrics, network utils
│       └── assertions.ts             # Custom assertion helpers
│
├── tests/
│   ├── setup/
│   │   └── auth.setup.ts              # Global auth setup (saves storage state)
│   ├── e2e/
│   │   ├── auth/                      # Login + logout tests
│   │   ├── inventory/                 # Product list + sorting tests
│   │   ├── cart/                      # Cart add/remove/persist tests
│   │   └── checkout/                  # Full checkout flow + validation
│   ├── visual/
│   │   └── login.visual.spec.ts       # Screenshot baseline comparison
│   ├── accessibility/
│   │   └── a11y.spec.ts               # WCAG 2.1 AA via axe-core
│   └── performance/
│       └── page-load.spec.ts          # Core Web Vitals + load thresholds
│
├── docker/
│   ├── Dockerfile                     # Multi-stage, non-root, health-checked
│   ├── docker-compose.yml             # Full suite + Allure report server
│   └── docker-compose.ci.yml          # CI override (no volumes, resource limits)
│
├── k8s/
│   ├── namespace.yml                  # Isolated namespace
│   ├── configmap.yml                  # Non-secret env config
│   ├── secret.yml                     # Credentials (base64-encoded)
│   └── test-runner-job.yml            # Parallel sharded K8s Job
│
├── scripts/
│   ├── run-tests.sh                   # Flexible CLI runner with all options
│   └── generate-report.sh             # Allure report generation + serve
│
├── playwright.config.ts               # Full config: 5 projects, sharding, reporters
├── Makefile                           # 30+ dev/CI/Docker/K8s commands
└── .github/workflows/                 # 4 GitHub Actions pipelines
```

---

## Tech Stack

| Layer | Technology |
|---|---|
| Test Framework | Playwright v1.44 |
| Language | TypeScript 5.4 (strict mode) |
| Design Pattern | Page Object Model + Fixture + Factory |
| Assertions | Playwright expect + axe-core (a11y) |
| Reporting | Allure + HTML + JSON + JUnit |
| CI/CD | GitHub Actions (4 workflows) |
| Containerization | Docker + Docker Compose |
| Orchestration | Kubernetes (Jobs + ConfigMap + Secrets) |
| Code Quality | ESLint + Prettier + Husky + lint-staged |
| Test Data | @faker-js/faker (randomized factories) |
| Logging | Custom structured logger (timestamped) |

---

## Quick Start

### Prerequisites

- Node.js >= 20
- npm >= 10
- Docker (optional)

### 1. Install

```bash
git clone https://github.com/your-org/enterprise-playwright-framework.git
cd enterprise-playwright-framework
make setup
```

### 2. Configure environment

```bash
cp .env.example .env.staging
# The staging env is pre-configured for saucedemo.com — no changes needed
```

### 3. Run tests

```bash
# All tests
make test

# Smoke tests only (fastest feedback)
make test-smoke

# Full cross-browser
make test-chrome
make test-firefox
make test-webkit

# Mobile viewports
make test-mobile

# Visual regression
make test-visual

# Accessibility (WCAG 2.1 AA)
make test-a11y

# Performance (Core Web Vitals)
make test-perf
```

### 4. View reports

```bash
make report-html      # Playwright HTML report
make report-allure    # Full Allure report (requires allure CLI)
```

---

## Running with Docker

```bash
# Build image
make docker-build

# Run all tests
make docker-run

# Smoke tests only
make docker-smoke

# With Allure report server (http://localhost:5050)
docker compose --profile report up
```

---

## CI/CD Pipeline

### `ci.yml` — Main Pipeline

```
push/PR → Quality Gate (lint + typecheck)
              ↓
    ┌─────────┬──────────┬──────────┐
  Shard 1   Shard 2   Shard 3   Shard 4   (parallel)
    └─────────┴──────────┴──────────┘
              ↓
       Merge Reports
              ↓
    Deploy to GitHub Pages
              ↓
    Slack Notification
```

### `pr-checks.yml` — PR Validation
- Runs `@smoke` tests on Chromium only (fastest feedback)
- Auto-comments results directly on the PR

### `nightly-regression.yml` — Scheduled (02:00 UTC)
- Full regression suite across Chrome + Firefox + Safari matrix
- Generates Allure report with 30-run history
- Slack notification on failure

### `deploy-reports.yml` — Auto-deployment
- Triggers on successful CI run on `main`
- Publishes HTML report to GitHub Pages

---

## Test Tags

| Tag | Purpose | Used For |
|---|---|---|
| `@smoke` | Critical happy paths | PR checks, quick validation |
| `@regression` | Full test coverage | Nightly, release gates |
| `@critical` | Business-critical flows | High-priority alerts |
| `@visual` | Screenshot comparison | UI change detection |
| `@a11y` | Accessibility | Compliance checks |
| `@performance` | Core Web Vitals | Performance regression |

```bash
# Run specific tag
npx playwright test --grep @smoke
npx playwright test --grep "@critical|@smoke"
```

---

## Sharding (Parallel Execution)

The framework supports native Playwright sharding for distributing tests across multiple machines/containers:

```bash
# 4-way shard (run on separate machines)
npx playwright test --shard=1/4
npx playwright test --shard=2/4
npx playwright test --shard=3/4
npx playwright test --shard=4/4

# Merge results
npx playwright merge-reports --reporter html ./blob-reports
```

In CI, this runs automatically across 4 parallel GitHub Actions runners, reducing total execution time by ~75%.

---

## Kubernetes Deployment

```bash
# Apply all manifests
make k8s-apply

# Monitor pod logs
make k8s-logs

# Clean up
make k8s-delete
```

---

## Environment Management

| File | Purpose |
|---|---|
| `.env.example` | Template — commit this |
| `.env.staging` | Staging values — gitignored |
| `.env.production` | Production values — gitignored |

Override at runtime:
```bash
TEST_ENV=production BASE_URL=https://prod.app.com npx playwright test
```

---

## Code Quality Gates

| Tool | Check | Stage |
|---|---|---|
| TypeScript | `tsc --noEmit` | Pre-push hook, CI |
| ESLint | 30+ rules (strict TS + Playwright) | Pre-commit hook, CI |
| Prettier | Format enforcement | Pre-commit hook, CI |
| Husky | Git hooks | Local dev |
| lint-staged | Only lint staged files | Local dev |

---

## Performance Thresholds

| Metric | Threshold |
|---|---|
| TTFB | < 600ms |
| FCP | < 1800ms |
| Page Load | < 5000ms |
| LCP | < 2500ms |
| CLS | < 0.1 |

---

## Contributing

1. Branch from `develop`
2. Write tests with appropriate tags (`@smoke`, `@regression`, etc.)
3. Ensure `make quality` passes before opening a PR
4. PR triggers smoke tests automatically — check the auto-comment for results

---

## License

MIT © Enterprise QA Team
