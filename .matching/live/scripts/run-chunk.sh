#!/usr/bin/env bash
# Searches the next N unsearched lines of queries-all.txt on Spotify, auto-matches them, writes the matches into
# src/data, typechecks, verifies the new tracks (from the cache, ~free) and commits. Usage: run-chunk.sh [N=170]
# ~170 lines take about 2 hours at the 30 s gap (some lines need a second request). Stops cleanly at DAILY CAP.
set -uo pipefail
cd "$(dirname "$0")/../../.."
L=.matching/live
N=${1:-170}
export SPOTIFY_DAILY_CAP=${SPOTIFY_DAILY_CAP:-700} NODE_USE_ENV_PROXY=1 NODE_EXTRA_CA_CERTS=${NODE_EXTRA_CA_CERTS:-/root/.ccr/ca-bundle.crt}
mkdir -p $L/search
touch $L/searched.txt
node --experimental-strip-types --no-warnings $L/scripts/queries.ts  # picks up newly dated candidates
grep -hoE '^## L[0-9]+-[0-9]+' $L/search/*.txt 2>/dev/null | cut -c4- | sort -u > $L/searched.txt
TODO=$(grep -vFf <(sed 's/$/ |/' $L/searched.txt) $L/queries-all.txt | head -n "$N")
[ -z "$TODO" ] && { echo "ALL QUERY LINES SEARCHED"; exit 0; }
OUT=$L/search/$(date -u +%Y%m%d-%H%M).txt
echo "$TODO" | npm run -s tracks:search > "$OUT" 2> "$OUT.err"
grep -E 'DAILY CAP|RATE LIMITED|QUOTA' "$OUT.err" "$OUT" | head -3
node --experimental-strip-types --no-warnings $L/scripts/automatch.ts "$OUT"
BEFORE=$(git rev-parse HEAD)
node --experimental-strip-types --no-warnings $L/scripts/apply.ts
npx tsc --noEmit || { echo "TSC FAILED"; exit 1; }
git diff -U0 src/data | grep -oE "spotifyId: '\w+'" | grep -oE "'\w+'" | tr -d "'" > $L/new-ids.txt
if [ -s $L/new-ids.txt ]; then
  npm run -s tracks:verify -- @$L/new-ids.txt > $L/verify-last.txt 2>&1
  grep -E 'CHECK|need attention' $L/verify-last.txt
fi
echo "searched $(grep -c '^## ' "$OUT") lines; total searched $(grep -hoE '^## L' $L/search/*.txt | wc -l) of $(wc -l < $L/queries-all.txt)"
