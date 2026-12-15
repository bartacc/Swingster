# Thin tunes: matching brief

Context: `.matching/thin/RUNBOOK.md`. You are a matching agent for one group in `.matching/thin/matching-groups.tsv`
(a rank range; it covers whole data files, and no other agent edits them). Your tunes are the rows of
`.matching/thin/thin-tunes.tsv` whose rank is in your range.

Follow `.matching/extras/match-brief.md` exactly (matching rules, recording format, sources, first recordings,
"never change data to satisfy verify"), with these differences:

- The candidates are in `research/thin-tunes-T*.md` and `research/thin-tunes-F*.md` (find each tune's `## <rank>`
  sections in both). The Spotify search output is ALREADY done: `.matching/thin/search/search-1.txt`,
  `search-2.txt`, `search-3.txt` and `search-4.txt`, one `## <key>` section per query line (keys `<rank>-<n>` and `<rank>-f<n>`).
  Use grep to find your keys; don't read the files whole.
- **Do not run `npm run tracks:search`** or call Spotify in any other way: the day's quota is shared and nearly spent.
  `npm run -s tracks:verify -- <first rank>-<last rank>` reads the cache and is fine (run it once at the end; if it
  prints RATE LIMITED or DAILY CAP, stop it and say so in your report).
- Every new recording needs `danceable: true|false` (rules: `research/danceability.md`) and, if it was recorded
  in front of an audience, `live: true` (see `Recording` in `src/catalog.ts`).
- Don't add a second Spotify track of a session the tune already has, and keep every `spotifyId` unique across
  the catalog (`grep -r <id> src/data` before adding).
- Apply a first-recording or date correction the research flagged only when the briefs' rules allow it (a
  named source, issued at the time); note anything you leave unchanged in your report.
- A tune that ends with 0 recordings: leave it in place, and list it in your report (the coordinator removes it).
- In each tune's research notes `research/thin-tunes-<batch>.md`, add per tune under a `### Spotify matching`
  line: which candidates were matched (album, length) and which were left out and why.
- Check: `npx tsc --noEmit`, `npx vitest run src/data`, and the verify run above. Don't run git; don't edit files
  outside your data files and the thin-tunes research notes.

## Report (under 120 words)

Per tune: recordings before → after; tunes still at 0; doubtful matches left out; verify exceptions
(`recording-id: reason`); any correction applied.

## Verify: only your new ids (coordinator, 2026-12-15 16:00)
Don't run `tracks:verify -- <range>`: it fetches every uncached track of the range from Spotify and spends the
shared quota. Write your new spotifyIds (one per line) to `.matching/thin/verify-<group>.txt` and run
`npm run -s tracks:verify -- @.matching/thin/verify-<group>.txt`; if it doesn't finish within 5 minutes, stop it
(kill only that process's PID, never pkill) and leave verification to the coordinator.

## Second pass P1 (coordinator, 2026-12-15 16:45)
Group P1 matches only the `search-4.txt` keys for ranks below 1209 (the first pass ran before they were searched):
1052-f2 1052-f3 1063-f1 1071-f1 1077-f1 1081-f1 1081-f2 1081-f3 1090-f1 1100-f1..f4 1101-f1 1104-f1 1104-f2
1105-f1 1105-f2 1108-f1 1124-f1 1130-f1 1130-f2 1166-f1 1199-f1 1193-f1. Read each tune's current recordings first
(the first pass already added some) and its `### Spotify matching` notes, and append to those notes.
