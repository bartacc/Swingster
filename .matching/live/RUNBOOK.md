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

1. `git pull` the branch. Never call Spotify other than through the scripts below.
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
   Commit (`search/`, `matched.jsonl`, `unmatched.tsv`, `src/data`) and push.
4. Repeat step 2 until the output says DAILY CAP (stop for the day) or ALL QUERY LINES SEARCHED.
   About 3–4 chunks a day: Spotify stopped us with QUOTA_EXCEEDED at 718 requests on 2026-12-11, so plan ~700 a day.
5. Append one line to `tracker.txt` below: date, lines searched, recordings added.

Don't read `mb-live.jsonl`, `enriched.jsonl` or the search outputs in full: they are large. Use grep/wc.

## When all query lines are searched

Stop and report to the user. Next candidates need their approval: the concerts in
`research/live-concert-proposals.md` (whole albums via `npm run tracks:album`, two requests each).

## Tracker

2026-12-11 day 1: code, 636 existing tagged, 64 album recordings; MB harvest done (2,327 candidates), dating partly done; 569 of 1,292 dated lines searched, 326 recordings added after review (rejects.txt); Spotify QUOTA_EXCEEDED at 718 requests.
