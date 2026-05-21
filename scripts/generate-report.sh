#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────────
# generate-report.sh — Generate and optionally serve Allure report
# Usage: ./scripts/generate-report.sh [--serve] [--port 8080]
# ─────────────────────────────────────────────────────────────────────────────

set -euo pipefail

SERVE=false
PORT=8080
ALLURE_RESULTS="allure-results"
ALLURE_REPORT="allure-report"

while [[ $# -gt 0 ]]; do
  case $1 in
    --serve)  SERVE=true; shift ;;
    --port)   PORT="$2"; shift 2 ;;
    *)        echo "Unknown option: $1"; exit 1 ;;
  esac
done

if [[ ! -d "$ALLURE_RESULTS" ]]; then
  echo "No allure-results directory found. Run tests first."
  exit 1
fi

echo "Generating Allure report from $ALLURE_RESULTS..."
allure generate "$ALLURE_RESULTS" --clean -o "$ALLURE_REPORT"
echo "Report generated at: $ALLURE_REPORT/index.html"

if [[ "$SERVE" == "true" ]]; then
  echo "Serving report at http://localhost:$PORT"
  allure open "$ALLURE_REPORT" --port "$PORT"
fi
