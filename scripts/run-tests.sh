#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────────
# run-tests.sh — Flexible test runner with environment and tag support
# Usage: ./scripts/run-tests.sh [OPTIONS]
# ─────────────────────────────────────────────────────────────────────────────

set -euo pipefail

# ── Defaults ──────────────────────────────────────────────────────────────────
ENV="${TEST_ENV:-staging}"
BROWSER="${BROWSER:-chromium}"
TAG=""
SHARD=""
HEADED=false
WORKERS=""

# ── Color output ──────────────────────────────────────────────────────────────
RED='\033[0;31m'
GREEN='\033[0;32m'
CYAN='\033[0;36m'
YELLOW='\033[1;33m'
NC='\033[0m'

log() { echo -e "${CYAN}[$(date +'%H:%M:%S')] $*${NC}"; }
success() { echo -e "${GREEN}[$(date +'%H:%M:%S')] ✓ $*${NC}"; }
warn() { echo -e "${YELLOW}[$(date +'%H:%M:%S')] ⚠ $*${NC}"; }
error() { echo -e "${RED}[$(date +'%H:%M:%S')] ✗ $*${NC}"; exit 1; }

usage() {
  cat <<EOF

Usage: $(basename "$0") [OPTIONS]

Options:
  -e, --env <env>          Target environment (staging|production) [default: staging]
  -b, --browser <browser>  Browser to use (chromium|firefox|webkit|all) [default: chromium]
  -t, --tag <tag>          Test tag filter (e.g. @smoke, @regression)
  -s, --shard <N/M>        Test shard (e.g. 1/4)
  -w, --workers <N>        Number of parallel workers
  --headed                 Run in headed mode
  -h, --help               Show this help

Examples:
  ./scripts/run-tests.sh --tag @smoke
  ./scripts/run-tests.sh --env staging --browser firefox --tag @regression
  ./scripts/run-tests.sh --shard 1/4 --workers 4
  ./scripts/run-tests.sh --headed --tag @critical

EOF
  exit 0
}

# ── Argument parsing ──────────────────────────────────────────────────────────
while [[ $# -gt 0 ]]; do
  case $1 in
    -e|--env)       ENV="$2"; shift 2 ;;
    -b|--browser)   BROWSER="$2"; shift 2 ;;
    -t|--tag)       TAG="$2"; shift 2 ;;
    -s|--shard)     SHARD="$2"; shift 2 ;;
    -w|--workers)   WORKERS="$2"; shift 2 ;;
    --headed)       HEADED=true; shift ;;
    -h|--help)      usage ;;
    *)              error "Unknown option: $1" ;;
  esac
done

# ── Validate environment ──────────────────────────────────────────────────────
if [[ ! -f ".env.${ENV}" ]]; then
  warn ".env.${ENV} not found — creating from template"
  cp .env.example ".env.${ENV}" 2>/dev/null || error ".env.example not found"
fi

# ── Build Playwright command ──────────────────────────────────────────────────
CMD="npx playwright test"

[[ "$BROWSER" != "all" ]] && CMD="$CMD --project=$BROWSER"
[[ -n "$TAG" ]] && CMD="$CMD --grep '$TAG'"
[[ -n "$SHARD" ]] && CMD="$CMD --shard=$SHARD"
[[ -n "$WORKERS" ]] && CMD="$CMD --workers=$WORKERS"
[[ "$HEADED" == "true" ]] && CMD="$CMD --headed"

# ── Pre-flight checks ─────────────────────────────────────────────────────────
log "Enterprise Playwright Framework"
log "================================"
log "Environment : $ENV"
log "Browser     : $BROWSER"
log "Tag filter  : ${TAG:-'(all tests)'}"
log "Shard       : ${SHARD:-'(no sharding)'}"
log "Workers     : ${WORKERS:-'(default)'}"
log "Headed      : $HEADED"
echo ""

# ── Install browsers if needed ────────────────────────────────────────────────
if [[ "${INSTALL_BROWSERS:-false}" == "true" ]]; then
  log "Installing Playwright browsers..."
  npx playwright install --with-deps
fi

# ── Run tests ─────────────────────────────────────────────────────────────────
START_TIME=$(date +%s)

export TEST_ENV="$ENV"

log "Running: $CMD"
echo ""

set +e
eval "$CMD"
EXIT_CODE=$?
set -e

END_TIME=$(date +%s)
DURATION=$((END_TIME - START_TIME))

echo ""
if [[ $EXIT_CODE -eq 0 ]]; then
  success "Tests completed in ${DURATION}s — ALL PASSED"
else
  error "Tests completed in ${DURATION}s — FAILURES DETECTED (exit code: $EXIT_CODE)"
fi

exit $EXIT_CODE
