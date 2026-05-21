# ─────────────────────────────────────────────────────────────────────────────
# Enterprise Playwright Framework — Makefile
# Run `make help` to see all available commands.
# ─────────────────────────────────────────────────────────────────────────────

.DEFAULT_GOAL := help
.PHONY: help install clean lint typecheck format test test-smoke test-regression \
        test-chrome test-firefox test-webkit test-mobile test-visual test-a11y \
        test-perf test-headed test-debug test-ui report-allure report-html \
        docker-build docker-run docker-smoke docker-chrome docker-firefox \
        k8s-apply k8s-delete k8s-logs install-browsers update-snapshots ci

# Colors
CYAN  := \033[0;36m
GREEN := \033[0;32m
RESET := \033[0m

help: ## Show this help message
	@echo ""
	@echo "$(CYAN)Enterprise Playwright Framework$(RESET)"
	@echo "=================================="
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | \
		awk 'BEGIN {FS = ":.*?## "}; {printf "  $(GREEN)%-28s$(RESET) %s\n", $$1, $$2}'
	@echo ""

# ── Setup ─────────────────────────────────────────────────────────────────────
install: ## Install npm dependencies
	npm ci

install-browsers: ## Install all Playwright browsers + OS deps
	npx playwright install --with-deps

setup: install install-browsers ## Full project setup
	cp -n .env.example .env.staging || true
	@echo "$(GREEN)Setup complete! Edit .env.staging with your credentials.$(RESET)"

# ── Code quality ──────────────────────────────────────────────────────────────
lint: ## Run ESLint
	npm run lint

lint-fix: ## Run ESLint with auto-fix
	npm run lint:fix

typecheck: ## Run TypeScript type checking
	npm run typecheck

format: ## Format code with Prettier
	npm run format

format-check: ## Check code formatting
	npm run format:check

quality: typecheck lint format-check ## Run all quality checks

# ── Testing ───────────────────────────────────────────────────────────────────
test: ## Run all tests
	npm test

test-smoke: ## Run @smoke tagged tests only
	npm run test:smoke

test-regression: ## Run @regression tagged tests only
	npm run test:regression

test-critical: ## Run @critical tagged tests only
	npm run test:critical

test-chrome: ## Run tests on Chromium only
	npm run test:chrome

test-firefox: ## Run tests on Firefox only
	npm run test:firefox

test-webkit: ## Run tests on WebKit (Safari) only
	npm run test:webkit

test-mobile: ## Run tests on mobile viewports
	npm run test:mobile

test-visual: ## Run visual regression tests
	npm run test:visual

test-a11y: ## Run accessibility tests
	npm run test:a11y

test-perf: ## Run performance tests
	npm run test:perf

test-headed: ## Run tests in headed mode (visible browser)
	npm run test:headed

test-debug: ## Run tests in debug mode (step-by-step)
	npm run test:debug

test-ui: ## Launch Playwright UI mode
	npm run test:ui

update-snapshots: ## Update visual regression baseline screenshots
	npm run test:update-snapshots

# ── Reporting ──────────────────────────────────────────────────────────────────
report-allure: ## Generate and open Allure report
	npm run report:allure

report-html: ## Open Playwright HTML report
	npm run report:html

# ── CI ─────────────────────────────────────────────────────────────────────────
ci: quality ## Full CI run: quality checks + tests
	npm run test:ci

# ── Clean ──────────────────────────────────────────────────────────────────────
clean: ## Remove all generated test artifacts
	npm run clean

# ── Docker ─────────────────────────────────────────────────────────────────────
docker-build: ## Build the Docker test runner image
	docker build -f docker/Dockerfile -t enterprise-playwright:latest .

docker-run: ## Run all tests in Docker
	docker compose -f docker/docker-compose.yml up playwright

docker-smoke: ## Run smoke tests in Docker
	docker compose -f docker/docker-compose.yml run --rm playwright-smoke

docker-chrome: ## Run Chromium tests in Docker
	docker compose -f docker/docker-compose.yml run --rm playwright-chrome

docker-firefox: ## Run Firefox tests in Docker
	docker compose -f docker/docker-compose.yml run --rm playwright-firefox

docker-down: ## Stop and remove Docker containers
	docker compose -f docker/docker-compose.yml down -v

# ── Kubernetes ─────────────────────────────────────────────────────────────────
k8s-apply: ## Apply all Kubernetes manifests
	kubectl apply -f k8s/namespace.yml
	kubectl apply -f k8s/configmap.yml
	kubectl apply -f k8s/secret.yml
	kubectl apply -f k8s/test-runner-job.yml

k8s-delete: ## Delete Kubernetes test job
	kubectl delete -f k8s/test-runner-job.yml --ignore-not-found

k8s-logs: ## Stream logs from running K8s test pod
	kubectl logs -n playwright-tests -l app=playwright-tests -f --tail=100
