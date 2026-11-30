# Brief: R&B / jump blues artists → catalog recordings

Repo: /home/user/Swingster (Swingster, a blind-listening game for the 1000 jazz standards on JazzStandards.com).
Read README.md sections "How dates and versions were checked", "Genres" and the Spotify quota section first,
and skim research/modern-swing-bands.md (the earlier pass this one copies) plus one or two recordings in
src/data/songs-001-020.ts to see the data shape. **Do not edit anything in the repo.** Write only to your
output file in the scratchpad.

Scratchpad: /tmp/claude-0/-home-user-Swingster/d147eb61-488e-5800-b2ca-e43ad390c200/scratchpad
- `catalog-titles.txt`: every catalog tune, `#rank song-id | Title (year; composers)`. Only these tunes count.
- `existing-related.txt` (first 14 artists) — for any artist, run
  `cd /home/user/Swingster && node --experimental-strip-types <scratchpad>/existing-for.mts "<artist regex>"` to list
  recordings already in the catalog (song, recording id, performer, date, spotifyId, genre). The catalog now
  changes as batches are merged, so run it when you start. Don't add those again (same session/same Spotify track). A *different* session of the
  same tune by the same artist is fine.

## Task per artist

1. **Discography first, from the web (no Spotify)**: MusicBrainz (artist → recordings / release groups; the
   MB API at https://musicbrainz.org/ws/2/ with `fmt=json` and a 1 req/s pace is fine), Wikipedia discography and
   album pages, label discographies (e.g. jazzdisco.org, Michel Ruppli-based lists, 45cat/78rpm discographies,
   DAHR adp.library.ucsb.edu, Praguefrank's country/R&B discographies, wirz.de discographies), allmusic etc.
   Find every recording by the artist of a tune that is in `catalog-titles.txt`. Watch for title variants
   ("Sunny Side of the Street", "Indiana", "St. Louis Blues" vs "Saint Louis Blues") and for different songs
   with the same title (check composers against the catalog line). Don't count contrafacts or originals.
2. **Date each candidate**: session date (YYYY-MM-DD, or YYYY-MM / YYYY as precisely as sources agree) from a
   source you actually read. If no session date, use the original first-release date and set
   `dateIsRelease: true`. Spotify's release_date is never a recording date.
3. **Spotify match** (only for candidates that survived 1–2): use the repo script, which goes through the
   shared throttle:
   `cd /home/user/Swingster && npm run tracks:search < your-queries.txt`
   Query line: `key | title | artist | album hint (optional) | earliest plausible year (optional)`.
   Run it as `SPOTIFY_DAILY_CAP=100000 npm run tracks:search < file` — the user has lifted the daily budget:
   keep searching until Spotify itself blocks us. Every request is still spaced ≥30 s and other agents share
   the throttle, so run it in the FOREGROUND with at most 4 query lines per call and timeout 600000, and never
   leave work running in the background when you end a turn (background runs get lost). If Spotify refuses
   with a long rate limit or QUOTA_EXCEEDED, stop searching, write what you have (unsearched candidates in
   `rejected` with reason "not searched: Spotify blocked") and report.
   Never call the Spotify API except through the repo scripts / scripts/spotify-throttle.mjs.
   Match by title, credited artist, album, and **track length vs. the original session** (78/45 era sides run
   ~2:30–3:15). Reject re-recordings: e.g. Louis Jordan's 1956–57 Mercury remakes of his Decca hits, Big Joe
   Turner's later remakes, "re-recorded" budget-label versions, live versions passing as studio, fake stereo is
   OK only if it's the same take. When the only Spotify track is on a compilation, that's fine as long as it is
   the original take. Must be playable in PL (the script flags NOT PLAYABLE).
4. **Genre** — README.md "Genres" now has the rules (Jump blues / Rhythm and blues / Soul jazz etc.); summary:
   - `Jump blues`: 1940s–mid-1950s small/medium band jump: honking sax, boogie/shuffle rhythm, shouted or
     jive vocals (Louis Jordan's Tympany Five, Roy Milton, Joe Liggins, Roy Brown, Big Joe Turner's 40s–50s
     sides, Louis Prima's 1950s Witnesses shuffles, Buddy Johnson's jump numbers).
   - `Rhythm and blues`: R&B proper, ~1949 on, that isn't jump: R&B ballads, blues-based R&B vocal (B.B. King),
     R&B instrumentals (Earl Bostic's alto features), early soul/R&B arrangements.
   - `Soul jazz`: Ray Charles's instrumental/jazz-combo Atlantic sides and similar organ/piano soul-jazz.
   - `Vocal jazz`: standards sung with a pop/jazz orchestra or crooner treatment (e.g. Sam Cooke with strings,
     Ray Charles's orchestral standards albums like The Genius of Ray Charles side 2 where the existing catalog
     already used Vocal jazz – check `existing-related.txt` for how similar sessions were classified and stay
     consistent).
   - `Swing`: big-band / small-group swing (e.g. Louis Prima's 1930s–40s bands, Sammy Price's 1940s swing
     dates), `Early jazz` for pre-1930 / New Orleans revival, `Mainstream jazz`, etc. as in README.
   Say in `style` what it is precisely (e.g. "Jump blues with the Tympany Five", "R&B ballad with orchestra").
5. **Personnel** if a source lists it: `Name, instrument; Name, instrument`. Location if known.

## Output

Write one JSON file per artist to `<scratchpad>/results/<artist-slug>.json`:

```json
{
  "artist": "Louis Jordan",
  "musicbrainz": "https://musicbrainz.org/artist/<mbid>",
  "notes": "One paragraph: who they are, which discographies you used, gaps, conflicts.",
  "added": [
    {
      "songId": "is-you-is-or-is-you-aint-my-baby",
      "rank": 805,
      "track": "track name as on Spotify",
      "release": "original release (78 / LP title)",
      "spotifyAlbum": "album on Spotify",
      "spotifyLength": "2:43",
      "recording": {
        "id": "<song-id>--<artist-slug>-<year>",
        "spotifyId": "…",
        "performer": "Louis Jordan and His Tympany Five",
        "personnel": "…",
        "recorded": "1943-10-04",
        "dateIsRelease": false,
        "location": "New York City",
        "originalRelease": "Decca 8659, 1944",
        "genre": "Jump blues",
        "style": "…",
        "note": "Short: anything a reader should know (date conflicts, which take, length 2:43.)",
        "sources": ["https://…", "https://…"]
      }
    }
  ],
  "rejected": [
    { "track": "Caldonia", "release": "Decca 23419", "reason": "not in catalog" }
  ]
}
```

- Omit `dateIsRelease`, `personnel`, `location`, `note` when they don't apply. `sources` are URLs you read that
  support the date/details.
- `rejected`: list every **catalog** tune you found by the artist but didn't add, with the reason (no Spotify
  match / only a remake on Spotify / not playable in PL / undated / duplicate of existing / wrong song with same
  title …), and near-miss titles (sounds like a catalog tune but isn't). Summarise the non-catalog repertoire in
  one or a few lines ("other sides (Caldonia, Choo Choo Ch'Boogie, …): not in catalog") rather than listing
  hundreds.
- Be accurate over complete: if a match is doubtful, reject it and say why.

Your final message: a short summary per artist (added count, notable rejections, Spotify requests used).

## Surviving restarts

The container can restart at any time and kills running agents. Keep your working state in files under a
work directory of your own in the scratchpad (e.g. `work-<artist-slug>/`): candidate lists, dates found with
their source URLs, query files and every tracks:search output (`… > work-x/out-N.txt`). Update a short
`progress.md` there as you go. When you start, check whether your work directory already exists and resume
from it instead of redoing the research.

## Research-only phase (while Spotify is blocked)

If your assignment says "research only", do steps 1, 2, 4 and 5 but make **no Spotify requests**. In your work
directory write `candidates.json`: a list of objects with songId, rank, the planned `recording` fields (id,
performer, personnel, recorded, dateIsRelease, location, originalRelease, genre, style, note, sources — all but
spotifyId) plus `track` (title as on the original release) and `query` (a tracks:search line:
`key | title | artist | album hint | earliest year`, key = the recording id). Also write `rejected.json`
(same shape as the results file's `rejected`). The Spotify step will be done later from these files.
