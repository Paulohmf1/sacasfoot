#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
ROOT="$(realpath "${SACAS_ROOT:-../..}")"
SACAS_ROOT="$ROOT" bash ../checkpoint-053/run-tests.sh
node tests/quality.cjs "$ROOT/app/index.html"
node tests/quality.cjs "$ROOT/cs/app/index.html"
node tests/quality.cjs "$ROOT/channel-preview/football/game.html"
node tests/catalog.mjs
