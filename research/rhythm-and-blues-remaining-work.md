# R&B / jump blues / soul jazz: remaining work

Status on 2026-11-30. See [`rhythm-and-blues-research.md`](rhythm-and-blues-research.md) for the artist list
and genre rules, and [`rhythm-and-blues-artists.md`](rhythm-and-blues-artists.md) for what was added and what
was left out per artist. When an artist is complete, its leftover "not searched" notes are removed.

## Done

- The first 14 artists (Louis Prima … Big Joe Turner).
- From the further artists: Jimmy Smith, Shirley Scott, Eddie "Lockjaw" Davis, Illinois Jacquet, Arnett Cobb,
  Jay McShann, Hot Lips Page, Jimmy McGriff, Gene Ammons.

## Left to do

1. **A few unsearched tunes of finished artists** (Spotify was blocked; dated, only the search is missing):
   Ray Charles (Cry Me a River, I Cried for You, Willow Weep for Me, I Want to Talk About You, Without a Song),
   B. B. King (Auld Lang Syne) and Louis Prima (Lazy River, Sing, Sing, Sing from 1936).
2. **In progress:** Hank Crawford, David "Fathead" Newman, Willis Jackson, Jack McDuff.
3. **The remaining further artists** from "Artists to add next", in priority order: Helen Humes, Lionel Hampton,
   Jimmy Rushing, Bill Doggett, Stanley Turrentine, Tiny Grimes, Sam "The Man" Taylor, Eddie "Cleanhead" Vinson,
   Nat King Cole Trio, Nellie Lutcher, Ruth Brown, Dinah Washington, then the Medium and Low lists and the
   not-scanned four (Wild Bill Davis, The Orioles, Little Jimmy Scott, The Mighty Blue Kings).
4. **Verify the newer Spotify ids** with `npm run tracks:verify` (everything added after the first 192
   recordings). Cheap when the tracks are cached.
5. **Tidy `rhythm-and-blues-artists.md`**: move each "(follow-up pass)" section next to the artist's first section.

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

- Copies of the agents' brief and helper scripts are in [`scripts/rnb-research/`](../scripts/rnb-research/):
  - `BRIEF.md`: the agents' instructions.
  - `merge.mjs`: inserts a results file into `src/data` in date order and prints the Markdown section.
  - `existing-for.mts`: lists the catalog recordings that match a performer.

  They point at the old scratchpad path, so update the paths first.
- Run Spotify searches with `SPOTIFY_DAILY_CAP=100000 npm run tracks:search < file`, in the foreground, at most
  4 lines per call. Stop when Spotify answers QUOTA_EXCEEDED.
- Run at most two agents at a time, and start no new research agents while others wait for Spotify.
