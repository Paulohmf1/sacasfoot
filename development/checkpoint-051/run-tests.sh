#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
# Run from the repository checkout. For local staging, set SACAS_ROOT to the output folder.
ROOT="${SACAS_ROOT:-../..}"
echo PORTAL
node tests/portal.cjs "$ROOT/app/index.html"
echo FOOTBALL_CHANNEL
node tests/football.cjs "$ROOT/channel-preview/football/game.html"
echo PORTAL_FOOTBALL
node tests/football.cjs "$ROOT/app/index.html"
echo CS_STANDALONE
node tests/rounds.cjs "$ROOT/cs/app/index.html"
node tests/rivals.cjs "$ROOT/cs/app/index.html"
echo CS_FROM_PORTAL
node tests/rounds.cjs "$ROOT/app/index.html"
node tests/rivals.cjs "$ROOT/app/index.html"
