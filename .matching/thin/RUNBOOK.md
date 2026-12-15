# Thin tunes: runbook

User request (2026-12-15): research the 129 tunes with 0–2 recordings, add more Spotify recordings, and remove
from the catalog any tune that still has 0 recordings on Spotify. Branch `ccr-a58d3f79-mjkh7v`.

1. Research (done): `research/thin-tunes-T01…T12.md` and follow-ups `F1…F5`; query lines in `.matching/thin/<batch>/queries.txt`.
2. Spotify search: `search/queries-1.txt` (T batches) → `search/search-1.txt`, `search/queries-2.txt` (F) → `search/search-2.txt`.
   Spotify answered QUOTA_EXCEEDED at 2026-12-15 00:56 UTC (after other sessions' use on 12-14), retry after
   13:41 UTC. The 226 lines not yet searched are in `search/queries-3.txt` → `search/search-3.txt`.
3. Matching (Sonnet agents, `.matching/extras/match-brief.md` rules), grouped by data file so no two agents edit one file.
4. Remove tunes still at 0 recordings; update README counts; tsc + vitest; commit and push.

## Done (2026-12-15)
Searches finished (search-1..4). Matching groups M01–M13 plus second pass P1. 139 recordings added; review removed
three (a Chipmunks novelty, Ray Charles's own "Swanee River Rock", an unsourced live McNeely track). No tune is
left at 0, so none was removed. `verify-all.txt` / `verify-all.out`: all 139 new tracks ok (KNOWN_OK entries for
title and credit quirks). tsc and the full test suite pass.
