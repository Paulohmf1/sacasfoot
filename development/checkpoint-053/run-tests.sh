#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
ROOT="$(realpath "${SACAS_ROOT:-../..}")"
SACAS_ROOT="$ROOT" bash ../checkpoint-052/run-tests.sh
node tests/tactics.cjs "$ROOT/app/index.html" cs+fm
node tests/tactics.cjs "$ROOT/cs/app/index.html" cs
node tests/tactics.cjs "$ROOT/channel-preview/football/game.html" fm
