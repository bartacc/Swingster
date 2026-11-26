# R&B / jump blues / soul jazz: remaining work

Status on 2026-11-26, when work was paused for the week (the weekly Claude usage limit was nearly reached).
See [`rhythm-and-blues-research.md`](rhythm-and-blues-research.md) for the artist list and genre rules, and
[`rhythm-and-blues-artists.md`](rhythm-and-blues-artists.md) for what was added and what was left out per artist.

## Done

About 670 recordings added on branch `claude/clever-johnson-fmmzus` (last commit `dab817e`, all pushed):

- The first 14 artists (Louis Prima, Lloyd Glenn, Sam Cooke, Louis Jordan, Buddy Johnson, Joe Liggins, Sammy
  Price, Carrie Smith, Ray Charles, Roy Milton, Roy Brown, B. B. King, Earl Bostic, Big Joe Turner): done,
  including a follow-up pass on the tunes first skipped for the Spotify budget. ~266 recordings.
- From the 80 further artists:
  - **Jimmy Smith**: done, 147 recordings.
  - **Shirley Scott**: done, 93.
  - **Eddie "Lockjaw" Davis**: done, 130.
  - **Hot Lips Page**: done, 11 (one tune left unsearched).
  - **Illinois Jacquet**: partly done, 26 so far.
  - **Jay McShann**: partly done, 10 so far.
  - **Arnett Cobb**: researched only, none added yet.

## Left to do

1. **Finish the three partly done artists.** Only the Spotify step is missing: the candidates are already
   researched and dated. They are saved in [`pending-spotify/`](pending-spotify/):
   - Jay McShann: ~76 candidates (`jay-mcshann.json`; query lines 27–101 of `jay-mcshann-queries.txt`).
   - Illinois Jacquet: ~26 unsearched query lines (`illinois-jacquet-queries.txt` minus the keys listed in
     `illinois-jacquet-queries-done.txt`). These include Bosses of the Ballad, Go Power! and the 1968–69 Prestige tunes.
   - Arnett Cobb: 16 dated candidates (`arnett-cobb.json`, all "not searched").
   - Hot Lips Page: one tune (`hot-lips-page.json`).
2. **The other 73 artists** from "Artists to add next": 19 High, 25 Medium and 30 Low priority (minus those above),
   plus the not-scanned four (Wild Bill Davis, The Orioles, Little Jimmy Scott, The Mighty Blue Kings).
   Next in order: Jimmy McGriff, Gene Ammons, Hank Crawford, Willis Jackson, Helen Humes, David "Fathead"
   Newman, Jack McDuff, Lionel Hampton, Jimmy Rushing, Bill Doggett, Stanley Turrentine, …
3. **Verify the newer Spotify ids** with `npm run tracks:verify`: everything added after the first 192
   recordings, i.e. the follow-up passes and all the further artists (~480 recordings). This is cheap when
   the tracks are cached.
4. **Tidy `rhythm-and-blues-artists.md`**: move each "(follow-up pass)" section next to the artist's first section.

## How long it will take

The two limits are Spotify's quota and the Claude usage limit, not wall-clock work.

- **Spotify:** the API returned QUOTA_EXCEEDED about once a day (2026-11-25 08:54 and 2026-11-26 ~08:30 UTC,
  each with a ~5–6 hour wait), after roughly 500–650 searches. One search = one query line.
  - Prolific artists cost a lot: Jimmy Smith ~200 searches, Shirley Scott + Lockjaw Davis ~295.
  - Lower-priority artists usually have 10–50 catalog tunes.
  - Estimate for the rest: ~120 searches to finish the partial artists, and about 4,000–6,000 for the other
    73 artists. That is **roughly 8–12 Spotify days** if agents search whenever the quota allows.
- **Claude:** each artist pair cost roughly 0.5–1.5 M Sonnet subagent tokens across its runs. This week
  covered 14 + 7 artists before nearly reaching the weekly limit. The remaining 73 are mostly smaller, so
  expect **about 3–5 more weeks at this week's pace**, or longer if fewer agents run at once.
- Merging, genre review and commits are quick (minutes per artist) and done by the main session.

## How to resume

- Copies of the agents' brief and helper scripts are in [`pending-spotify/`](pending-spotify/):
  - `BRIEF.md`: the agents' instructions.
  - `merge.mjs`: inserts a results file into `src/data` in date order and prints the Markdown section.
  - `existing-for.mts`: lists the catalog recordings that match a performer.

  They point at the old scratchpad path, so update the paths first.
- Run Spotify searches with `SPOTIFY_DAILY_CAP=100000 npm run tracks:search < file`, in the foreground, at most
  4 lines per call. Stop when Spotify answers QUOTA_EXCEEDED.
- Run at most two agents at a time, and start no new research agents while others wait for Spotify.
