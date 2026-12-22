#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
ROOT="$(realpath "${SACAS_ROOT:-../..}")"
SACAS_ROOT="$ROOT" bash ../checkpoint-051/run-tests.sh
node tests/checkpoint52.cjs "$ROOT/app/index.html" cs+fm
node tests/checkpoint52.cjs "$ROOT/cs/app/index.html" cs
node tests/checkpoint52.cjs "$ROOT/channel-preview/football/game.html" fm
node tests/demo.cjs
