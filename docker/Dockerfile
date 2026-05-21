# ─────────────────────────────────────────────────────────────────────────────
# Stage 1: deps — install only production-safe devDependencies
# ─────────────────────────────────────────────────────────────────────────────
FROM mcr.microsoft.com/playwright:v1.44.0-jammy AS deps

WORKDIR /app

COPY package*.json ./
RUN npm ci

# ─────────────────────────────────────────────────────────────────────────────
# Stage 2: test runner — copy source and run tests
# ─────────────────────────────────────────────────────────────────────────────
FROM mcr.microsoft.com/playwright:v1.44.0-jammy AS runner

LABEL maintainer="qa-team@company.com" \
      description="Enterprise Playwright Test Runner" \
      version="1.0.0"

# Non-root user for security
RUN groupadd -r pwuser && useradd -r -g pwuser pwuser

WORKDIR /app

# Copy node_modules from deps stage
COPY --from=deps /app/node_modules ./node_modules
COPY --chown=pwuser:pwuser . .

# Create directories with correct permissions
RUN mkdir -p test-results allure-results playwright-report .auth \
    && chown -R pwuser:pwuser /app

USER pwuser

# Environment defaults (override at runtime)
ENV TEST_ENV=staging \
    CI=true \
    BASE_URL=https://www.saucedemo.com

# Health check — verify Playwright is installed
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD npx playwright --version || exit 1

ENTRYPOINT ["npx", "playwright", "test"]
CMD ["--project=chromium", "--reporter=html,json"]
