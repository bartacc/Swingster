#!/usr/bin/env bash
# Harvest (if not finished) -> select -> enrich -> queries. MusicBrainz and Wikipedia only; no Spotify.
set -uo pipefail
cd "$(dirname "$0")/.."
export NODE_USE_ENV_PROXY=1 NODE_EXTRA_CA_CERTS=${NODE_EXTRA_CA_CERTS:-/root/.ccr/ca-bundle.crt}
R="node --experimental-strip-types --no-warnings"
# while pgrep -f 'harvest.ts' >/dev/null; do sleep 30; done
# $R scripts/harvest.ts mb-live.jsonl
# $R scripts/select.ts mb-live.jsonl candidates.tsv
$R scripts/enrich.ts candidates.tsv enriched.jsonl
$R scripts/queries.ts
echo PIPELINE DONE > pipeline.done
