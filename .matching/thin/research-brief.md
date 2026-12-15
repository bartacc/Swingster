# Thin tunes: research brief (user request 2026-12-15)

The user: "There are some songs that have only 0, 1, or 2 recordings. Research all of them and find more
recordings if there are any on Spotify. If a song has 0 recordings on Spotify remove it from the catalog."

`.matching/thin/thin-tunes.tsv` lists the 129 tunes with 0–2 playable recordings, split into batches T01–T12,
with each tune's data file (`src/data/songs-<range>.ts`) and research notes (`research/first-recordings-<range>.md`).

This step is **web research only**. Do not call the Spotify API, do not run `npm run tracks:*`, don't edit
`src/` or `scripts/`, don't run git. A later step searches Spotify with your query lines and matches the hits.

Read first, and follow them where they apply: `.matching/extras/research-brief.md` (rules for dated
candidates, sources, MusicBrainz, DAHR, being gentle with websites, never getting past a bot check) and the
"Matching a track to a session" section of `.matching/extras/match-brief.md` (what makes a candidate findable).

## Per tune in your batch

1. Read the tune's entry in its data file (the recordings it already has: don't propose the same performer
   and session again) and its section in the research notes, including the **"Spotify matching"** section at
   the end of the notes: it says which candidates were already searched and not found, or left out and why.
2. Find more versions with a sourced date (session date, else the original release date marked `released`,
   per the briefs). Aim for **6–8 new dated candidates per tune** where they exist; obscure R&B and swing-era
   numbers may have fewer: then list what you can source and say why there aren't more. Look for:
   - versions by the original artist on other sessions (remakes, live dates, broadcasts that were issued);
   - covers from the same era (78s by other bands and singers: DAHR, Wikipedia, label discographies);
   - later jazz, jump-blues, R&B, blues, rock'n'roll, swing-revival and modern swing-dance band versions
     (for R&B and jump tunes, later blues/R&B covers are fine; release-only dates from Bandcamp or an
     album's Wikipedia page count when that is the original release);
   - well-known albums likely to be on Spotify (major labels, famous live dates, revival bands).
3. A candidate that the earlier pass searched and did **not** find may be listed again only if the earlier
   query was probably wrong (for example it put several artists in the artist field, or a wrong album), and
   then with a better query line.
4. Never invent or guess a date, personnel or album.

## Output

1. `research/thin-tunes-<batch>.md` (e.g. `research/thin-tunes-T01.md`): a short Method paragraph (sources read,
   sites that refused), then per tune a heading `## <rank> <title>` with: recordings already in the catalog
   (one line), a candidate table with the columns of `.matching/extras/research-brief.md`
   (`| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |`),
   and a line `Dated candidates: N (<why not more, if fewer than 6>)`. Mention any earlier first recording you
   find (don't change the catalog).
2. `.matching/thin/<batch>/queries.txt` (create the folder): Spotify search lines, one per candidate,
   best candidates first within each tune, **at most 6 lines per tune (8 for a tune with 0 recordings)**:

   ```
   <rank>-<n> | <track title> | <ONE artist name as Spotify credits it> | <album hint or empty> | <earliest plausible year>
   ```

   e.g. `1100-1 | Double Crossing Blues | Little Esther | | 1949`. The script searches
   `track:<title> artist:<artist>` and, only if that finds fewer than 3 tracks, `track:<title> album:<album>`.
   So: one artist name in the artist field (the leader or singer the album is filed under, not "X with Y and
   Z"); the album hint only when you know the album's title (a short distinctive word or two works best);
   the year = the session year (hits on albums released before it are penalised). Every line costs part of a
   shared daily Spotify quota, so only add lines for candidates with a sourced date.

## Report (under 120 words)

Per tune: new dated candidates found; tunes where nothing new could be found and why; any earlier first
recording found; sites that refused requests.

## Follow-up pass (F1–F5)

The first pass ran out of web searches (a limit shared by all agents running at once), so many tunes got only
a Wikipedia read. `.matching/thin/followup.tsv` lists the ranks each follow-up agent covers. For each tune:
read the first pass's notes for it (`research/thin-tunes-T*.md`, same rank) and its query lines
(`.matching/thin/T*/queries.txt`) so you don't repeat them, then look further.

- **Web searches are scarce and shared: use at most 3 web searches per tune.** Prefer direct page fetches,
  which are not limited: Wikipedia song, artist and album pages; jazzdisco.org artist and label
  discographies (find the right page from its index rather than guessing a URL); Bandcamp album pages of
  revival and swing-dance bands; label discographies (e.g. bsnpubs.com for R&B labels).
- Good leads for jump/R&B tunes: blues revival bands (Roomful of Blues, Mitch Woods, Duke Robillard,
  Kim Wilson, the Fabulous Thunderbirds), swing revival bands (Big Bad Voodoo Daddy, Royal Crown Revue,
  Brian Setzer), modern swing-dance bands (Gordon Webster, Jonathan Stout, Naomi & Her Handsome Devils,
  the Swing Shouters, Hot Sugar Band), and the original artist's later remakes and live albums.
- Write `research/thin-tunes-<F#>.md` (same format) and `.matching/thin/<F#>/queries.txt` (same line
  format, same per-tune limits counting the first pass's lines, keys `<rank>-f<n>`).
