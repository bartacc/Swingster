# Research plan: concerts not yet researched

Written 2026-12-14, after the album phase finished. These are the concerts listed as "Not researched in the budget" in `research/live-concert-proposals-2.md`. Nothing here has been fetched yet. Nothing is added until the user approves.

## Already in the catalog (from the line-by-line search)

Rough counts from `src/data` (the matches are on names and dates, so they may include tracks from other years):

| Concert | Recordings already in | Note |
|---|---|---|
| Ella & Duke, Côte d'Azur (Juan-les-Pins, July 1966) | ~4 | The album could add more tunes. |
| Ella, Montreux '75 | ~12 rows match "Montreux '75" or July 1975 | Some of these may be other July 1975 Montreux sets. |
| Armstrong, Town Hall 1947 (1947-05-17) | ~6 | Mostly from compilations. The full concert may add more. |
| Monterey Jazz Festival | ~15 | Spread over many years and artists. |
| Mahalia Jackson | ~6 | Not checked whether any are from Newport 1958. |
| Dinah Washington at Newport (1958) | 0 | |
| Goodman, Carnegie Hall 1978 (1978-01-17) | 0 | |
| Jimmy Smith & Wes Montgomery, *Further Adventures* | 0 | Mostly a studio album: check first whether any track is live. |
| Gillespie big band, Carnegie Hall 1947 (Arco) | 0 | |

## Steps (same method as the P, Q and JATP rounds)

1. **One research agent (sonnet), in two halves of about 5 concerts each.**
   - Sources in this order: Wikipedia raw wikitext, jazzdisco.org session pages, then MusicBrainz. Flag facts that come from MusicBrainz alone.
   - For each concert, write per-track date and venue, studio tracks, and doubtful nights.
   - Output goes to `research/not-researched-track-dates.md`, in the same format as `proposal-2-track-dates.md`.
   - Monterey is too broad for one entry. The agent should pick the 3–4 best-known Monterey albums that hold our tunes.
   - Candidates: Ellington *Monterey 1960*, Coltrane *Live at Monterey*, Charles Lloyd *Forest Flower*, Dizzy *Monterey 1965*. These four are examples, not verified.
2. **Approval.** I show you the list of verdicts (ADD, ADD-PARTIAL or SKIP) and wait for your go-ahead.
3. **Fetch.** Run `npm run tracks:album` with short titles plus the main artist; long exact titles failed most often today. This costs about 2 Spotify requests per album, so roughly 30 for 10–14 albums, well within one day's cap.
4. **Add.** Run `albummatch`, add the overrides from the research to `album-meta.tsv`, then `albumpicks` and `apply`. Then review, tsc, vitest, commit and push.

## Cost

- **Claude:** about the same as the JATP research round (two agent runs), plus one short add session.
- **Spotify:** about 30–40 requests, so it fits into one day next to nothing else.

## Albums that were not found on Spotify (kept for reference)

- **Jazz at the Philharmonic:** J01, J03, J05, J06, J07, J08, J09, J10, J11, J12, J14, J17, J22, J24, J25, J27.
  - Several title and artist variants were tried. These Verve/Pablo LPs seem to be off Spotify or under compilation names.
  - Their performances partly reach the game through the line-by-line search.
- **Second proposal list (Q):** Q09 *Live in London* (both volumes), Q14 *Benny Goodman in Moscow*, Q26 *Diz 'n Bird*.
- **Wrong album found, left out:**
  - Q23 Bill Evans *Trio Live* 1964: only a 1972 Hamburg set was found.
  - Q24 Chet Baker at Ronnie Scott's: *Love for Sale* is a Montreal set.
  - J16 JATP Montreux 1975: only *The Montreux Collection*, which mixes several nights.
  - Q26: only the studio *Bird & Diz* was found.
- **P13** Monk & Coltrane at Carnegie Hall: not on Spotify.
