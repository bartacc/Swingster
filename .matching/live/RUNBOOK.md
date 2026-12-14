# Live recordings: daily runbook

Goal (user request 2026-12-11): add live recordings of the tunes the game already has, tagged `live: true`.
This folder holds the pipeline; each day uses one day's Spotify quota with as few Claude tokens as possible.
Branch: `claude/bold-davinci-8b3jt8`. Rules from `.matching/extras/match-brief.md` still apply (session date,
never a reissue date; never a doubtful match; stop on DAILY CAP / RATE LIMITED / QUOTA_EXCEEDED).

## What is already done

- `live` flag, the start-screen "Live recordings only" switch and the admin `?live=1` switch.
- 636 existing recordings tagged live (`existing-live-*.txt`, review in `existing-review-verdicts.tsv`).
- The user's named albums: `albums*.txt`, `album-matches.tsv`, `album-picks.jsonl` (64 recordings added).
- `mb-live.jsonl`: every official live recording MusicBrainz lists under each tune's title (no Spotify used).
- `enriched.jsonl`: the selected candidates (artists already in the game, best per artist, 2–4 per tune by
  rank) with a concert date from MusicBrainz or the album's Wikipedia infobox.
- `queries-all.txt` / `candidates.json`: one Spotify search line per dated candidate.

## Each day (one session)

0. Fresh container: `git fetch origin claude/bold-davinci-8b3jt8 && git checkout claude/bold-davinci-8b3jt8`, then `npm ci`.
   If `enriched.jsonl` has fewer lines than `candidates.tsv` minus 1, resume the concert-date lookup in the
   background (MusicBrainz and Wikipedia only, resumable, slow because MusicBrainz answers this IP with 503s):
   `cd .matching/live && NODE_USE_ENV_PROXY=1 NODE_EXTRA_CA_CERTS=/root/.ccr/ca-bundle.crt nohup bash scripts/pipeline.sh >> pipeline.log 2>&1 &`
   Each chunk picks up whatever it has dated so far. Commit `enriched.jsonl` with each chunk.
1. `git pull` the branch. Never call Spotify other than through the scripts below. Spotify's quota is a rolling
   24 h window: the throttle state in /tmp is lost with the container, so start no earlier than 24 h after the
   previous day's first request (the scheduled run starts at 13:40 UTC).
2. Run, as a background Bash task (timeout 2 h):

   ```bash
   .matching/live/scripts/run-chunk.sh 170
   ```

   It searches the next 170 unsearched lines (about 2 h at the 30 s gap), auto-matches them
   (`automatch.ts`: title, artist, album released after the concert, and length within 10 s of
   MusicBrainz's length, or a live album named like the candidate's release), writes the matches into
   `src/data` (`apply.ts`), typechecks and runs `tracks:verify` on the new tracks (from the cache).
3. When it finishes, read only its last ~10 lines. If verify flags something, remove that recording
   (or add a `KNOWN_OK` reason in `scripts/spotify-tracks.mjs` if the flag is a known credit quirk).
   Review the recordings the chunk added (`git diff -U0 src/data | grep "id:"`, and their key, album, venue and
   disambiguation from `matched.jsonl`). Reject, by adding `<key> # reason` to `rejects.txt` and removing the
   recording from `src/data`:
   - a studio venue (Capitol Studios, Plaza Sound, Van Gelder, etc.) or an album known to be a studio record,
     even when MusicBrainz tags it live (e.g. Chet Baker in Paris 1955, Tony Bennett In Person! 1958);
   - a Spotify album that is plainly a different, studio record from the concert's release;
   - a year-only date with nothing showing a concert, or a disambiguation saying "unverified";
   - a second release of a performance the tune already has (apply.ts already skips same tune + same full date).
   Audience recordings in a studio (MTV Unplugged, Dinah Jams) and broadcasts from a ballroom or club count as live.
   Then `npx tsc --noEmit && npx vitest run`, commit (`.matching/live`, `src/data`) and push.
4. Repeat step 2 until the output says DAILY CAP (stop for the day) or ALL QUERY LINES SEARCHED.
   About 3–4 chunks a day: Spotify stopped us with QUOTA_EXCEEDED at 718 requests on 2026-12-11, so plan ~700 a day.
5. Append one line to `tracker.txt` below: date, lines searched, recordings added.

Don't read `mb-live.jsonl`, `enriched.jsonl` or the search outputs in full: they are large. Use grep/wc.

## When all query lines are searched

Approved by the user on 2026-12-13: add every concert in `research/live-concert-proposals.md`
(`albums2.txt`, keys P01–P24), then the Jazz at the Philharmonic albums in `research/jatp-concerts.md`
("Ready to fetch" lines). Whole albums go through `npm run tracks:album` (two requests each), then the
day-1 album workflow: `albummatch.ts` lists the tracks that match our tunes, a picks jsonl (like
`album-picks.jsonl`) adds the concert date, venue and sources, and `apply.ts <picks>` writes them.
Skip studio tracks on part-studio albums and performances a tune already has, then review as above.
Order: P01–P24 (dates: `research/proposal-track-dates.md`), then JATP albums with verdict ADD/ADD-PARTIAL
(`research/jatp-track-dates.md`), then Q01–Q32 (approved 2026-12-14; `research/live-concert-proposals-2.md`,
dates in `research/proposal-2-track-dates.md`). Afterwards, propose a research plan for the "Not researched"
concerts in `research/live-concert-proposals-2.md`.

## Tracker

2026-12-11 day 1: code, 636 existing tagged, 64 album recordings; MB harvest done (2,327 candidates), dating partly done; 569 of 1,292 dated lines searched, 326 recordings added after review (rejects.txt); Spotify QUOTA_EXCEEDED at 718 requests.
2026-12-12 day 2: scheduled run started in a separate session that could not push; its work was lost when that task was deleted. Runs now fire into the main session.
2026-12-13 day 3: 3 chunks, searched lines 739 → 1,079 of 1,425; 281 recordings added after review (20 rejected); stopped at 671 Spotify requests (24 h).
2026-12-14 day 4: 2 chunks, searched lines 1,079 → 1,425 of 1,425 (search phase done); 178 recordings added after review (19 rejected); 671 Spotify requests (24 h). Next: album phase, P01–P24.
2026-12-14 album phase: P01–P24 fetched (≈52 requests); 155 picks, 76 new recordings added (rest already present). Not added: P13 Monk/Coltrane Carnegie (not on Spotify); P14 Misterioso and P19 Piano Starts Here (fetch picked the wrong album: a studio compilation and the Zenph re-performance). Retry those two by album id: 6BRZLnJXeSWPq9IxGpsAZ7 (Misterioso, 8 tracks) and 7uTKNGm7rNWmPf4BROspnm (Piano Starts Here, 13 tracks). Next: JATP ADD/ADD-PARTIAL.
2026-12-14 JATP: 6 albums found by exact title (22 added); retry with short titles found J02, J04 and P14/P19 by id (32 added). Still not found on Spotify by title (17): J01 J03 J05 J06 J07 J08 J09 J10 J11 J12 J14 J16 J17 J22 J24 J25 J27; try once with the Spotify artist "Norman Granz' Jazz At The Philharmonic" or by album id, else treat as not on Spotify. Next: Q01–Q32.
2026-12-14 Q albums: Q01–Q32 fetched, 131 added; retry found Q12 (Complete Concert), Q18 (Miles in Europe), Q28, 11 added (5 already present). Wrong album, excluded: Q23 (Hamburg 1972 twice), Q24 (Love for Sale is the Montreal Rising Sun set, not Ronnie Scott's), J16 (The Montreux Collection mixes several 1975 nights). Not found: Q09 + Vol. II, Q14, Q21, Q26, J03, J05.
2026-12-14 last retry: Q21 Stratford found (1 new; the rest were already in). Q26 matched the studio Bird & Diz, excluded. Album phase done. Research plan for the "not researched" concerts: research/not-researched-plan.md (awaiting approval).
2026-12-14 R albums (approved): added R01 (Cote d'Azur 8-CD box, per-disc nights), R05 Newport '58, R06 Mingus at Monterey (medley tracks picked by hand), R02 Montreux 1975. Not on Spotify by title: R03 Town Hall 1947, R07, R08, R09 (Monterey); R10 search found only the 1938 Carnegie concert, excluded.
