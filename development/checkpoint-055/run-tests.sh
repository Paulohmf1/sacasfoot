#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
ROOT="$(realpath "${SACAS_ROOT:-output}")"
node ../checkpoint-0541/tests/portal.cjs "$ROOT/app/index.html"
for f in "$ROOT/app/index.html" "$ROOT/channel-preview/football/game.html"; do
 node ../checkpoint-051/tests/football.cjs "$f"
 node ../checkpoint-0541/tests/tactics.cjs "$f" fm
 node ../checkpoint-052/tests/checkpoint52.cjs "$f" fm
 node ../checkpoint-054/tests/quality.cjs "$f"
done
for f in "$ROOT/app/index.html" "$ROOT/cs/app/index.html"; do
 (cd ../checkpoint-051 && node tests/rounds.cjs "$f")
 (node tests/rivals.cjs "$f")
 node ../checkpoint-0541/tests/tactics.cjs "$f" cs
 node ../checkpoint-052/tests/checkpoint52.cjs "$f" cs
 node ../checkpoint-054/tests/quality.cjs "$f"
done
node ../checkpoint-0541/tests/vm.cjs "$ROOT/app/index.html" fm+cs+portal
node ../checkpoint-0541/tests/vm.cjs "$ROOT/cs/app/index.html" cs
node ../checkpoint-0541/tests/vm.cjs "$ROOT/channel-preview/football/game.html" fm
node tests/circuit.cjs "$ROOT/app/index.html"
node tests/circuit.cjs "$ROOT/cs/app/index.html"
