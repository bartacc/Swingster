# Swingster Spotify matching brief

Swingster (the repository root) plays a random recording of a jazz standard via Spotify with the
title and artist hidden, then reveals details of that exact recording. Each tune in `src/data/songs-<batch>.ts`
already has its metadata, facts and first recording, but `recordings: []` with a `// TODO pending Spotify
match` comment. The researched candidate versions (performer, session date with source, original release,
likely Spotify album, expected length, style) are in `research/first-recordings-<batch>.md` under
**"Pending Spotify match"**. Your job: turn those candidates into verified `recordings` entries for your batch.

## The user's rules (follow exactly)

- Each recording must reveal the performer and **the original session date of that version — never the date
  of a re-release.** Spotify's `release_date` is a reissue date: never use it as `recorded`.
- **Be extra careful that each Spotify track really is the version you claim: same artist, same session.**
  If you can't confidently match a track to a documented session, leave that version out. Fewer recordings
  is better than a wrong one.
- Include the first recording if it is on Spotify (mark it `isFirstRecording: true`, and only if it is the
  exact recording described in the song's `firstRecording`), plus other versions from **different decades and
  jazz subgenres**. Aim: about 8–12 versions per tune (5–7 is fine for less popular tunes #21–#300). Tunes
  #301–#1000 get an extended research pass first; once their notes have more dated candidates, aim for
  8–12 there too, but only from candidates with a sourced session date. Never pad with doubtful matches.
- Record the source of every date (`sources` on each recording: the URLs from the research notes that back
  up the session date).

## Spotify: be gentle — the account was banned for a day three times

- Use ONLY `npm run -s tracks:search` and `npm run -s tracks:verify`. Both go through a shared cross-process
  throttle: 30 s between any two Spotify requests from any process, and a **daily cap of 850 requests in any
  24 hours for ALL agents together** (Spotify banned the account after ~800–1,000 requests in a day). Never
  call the Spotify API any other way.
- **Every request is precious: the whole day's budget is 850, shared.** Each query line costs one request (a
  second only if the first finds fewer than 3 tracks). Query only candidates that have a sourced session
  date; skip rows marked year-only, release-only or unverified unless the tune would otherwise have fewer
  than 3 versions. Never re-run a search you already have output for.
- Put all of a batch's queries in ONE file and run ONE search call, saving its output to a file in your work
  folder (`> search.txt`). Re-search only candidates that found nothing, in one more call, saved to a second
  file. The search output shows `NOT PLAYABLE in PL` where relevant.
- `tracks:verify` reads tracks found by searches from a shared cache, so it costs almost nothing; run it
  once at the end.
- If a command prints `DAILY CAP` or `RATE LIMITED`, **stop immediately**: don't retry. The output file keeps
  the results for the lines done before the stop. Write in what you can match from them, leave the
  remaining tunes as they are (keep their `// TODO pending Spotify match`), note in the research file which
  query lines were not run yet, and report which lines are left (they'll be run the next day).

```bash
cd <repo root> && npm run -s tracks:search < /path/to/queries.txt
```

Each query line: `key | title | artist | album hint | earliest plausible year` (the year makes the script
penalise albums released before the session). Write query files to your own folder under
`.matching/extras/<batch>/`.
Output per line: `score spotifyId | track | artists | album (Spotify release date) | length`.

## Matching a track to a session

- Prefer the original album or label release, or an authoritative label compilation (Complete
  Columbia/Decca/Victor/Blue Note/Prestige sets, "Master Takes", chronological series like Classics).
- A track or album title containing the session date or year is strong evidence.
- **Track length:** a 78-rpm-era side (before ~1950) runs ~2:20–3:40 (≤ ~4:50 on a 12-inch). Much longer =
  a later remake or live version. For LP-era recordings, compare with the length in the notes when given.
- Many artists recorded a tune several times (studio vs live, 1940s vs 1950s remake). Make sure the album
  holds the session you claim. "Live", "alternate take", "remastered 2003" etc. in the title matter.
- Credited artist must match (orchestra leader for big bands; vocalist + accompanist as credited).
- A search hit whose album clearly is a budget compilation of uncertain provenance: accept only if title,
  artist and length all fit the documented session and there is no better release; otherwise skip.
- Every `spotifyId` must be unique across the whole catalog (`tracks:verify` checks this).

## Writing the recordings

Follow the format of `src/data/songs-001-020.ts` and `src/data/songs-081-090.ts` (finished batches):

```ts
{
  id: '<song-id>--<performer-slug>-<year>',   // globally unique
  spotifyId: '…',
  performer: 'Billie Holiday',                // as on the session
  personnel: 'Teddy Wilson, piano; …',        // only from a source you read
  recorded: '1939-04-20',                     // SESSION date, as precise as the sources agree
  location: 'New York',                       // optional, only if sourced
  originalRelease: 'Commodore 526 (78)',      // first issue, optional, only if sourced
  genre: 'Swing',                             // REQUIRED, one of GENRES in src/catalog.ts (see below)
  style: 'Vocal jazz',                        // short free-text subgenre label, like the existing data
  isFirstRecording: true,                     // only for the exact firstRecording session
  note: 'One sentence of interest (paraphrased).',  // optional
  sources: ['https://…', '…'],                // URLs backing the date (from the notes)
},
```

- `genre` must be exactly one of: 'Early jazz', 'Swing', 'Bebop', 'Latin jazz', 'Cool jazz', 'Hard bop', 'Soul jazz',
  'Modal & post-bop', 'Mainstream jazz', 'Avant-garde & free jazz', 'Contemporary jazz', 'Vocal jazz',
  'Other' (tsc rejects anything else). Rules (README "Genres"): classify by the band's style even with a
  singer (Billie Holiday with Teddy Wilson 1936 = Swing; Chet Baker singing = Cool jazz); recordings
  described as vocal jazz / vocal pop / crooner / vocalese = Vocal jazz; dance and sweet bands before 1930 =
  Early jazz, from 1930 on = Swing; when a style names two genres ("Bebop / hard bop") the first wins.
  Latin jazz = Afro-Cuban, mambo, bossa nova or other Latin-rhythm jazz (sung bossa nova by a singer is Vocal jazz).
  `src/data/songs-041-050.ts` shows finished examples.
- New genres are allowed when none of these fits a recording well (e.g. Gypsy jazz, Jazz
  fusion, Big band if clearly distinct from Swing): add it to `GENRES` in `src/catalog.ts` at its
  chronological position (this is the ONLY edit allowed outside your batch). Other agents may edit the
  same list: open the file fresh right before editing, change only that list, and check that the genre isn't
  already there under a similar name. Prefer an existing genre when it fits reasonably; don't add a genre
  for a single borderline recording. Name every genre you added in your report.
- `personnel` feeds the app's band list (src/lineup.ts), so write it as `Name, instrument; Name, instrument`
  (e.g. `Teddy Wilson, piano; Gene Krupa, drums; Billie Holiday, vocal`), with the instrument as the source
  words it. A name with no sourced instrument may stand alone; never guess an instrument. Leave `personnel`
  out rather than copy a vague line-up.
- Use the helpers already imported in the file (e.g. `cjs`, `wiki`) or plain URL strings.
- Remove the `// TODO pending Spotify match` comment for each tune you filled. If a tune ends with 0
  matches, keep `recordings: []` and replace the comment with `// No Spotify match: <short reason>`.
- Update the file's header comment: say the Spotify matching was done on <date> and how.
- In the research notes, add a section **"## Spotify matching"** at the end: per tune, which candidates were
  matched (with Spotify album and length) and which were left out and why.

## Check before reporting

```bash
cd <repo root> && npx tsc --noEmit
npm run -s tracks:verify -- <first rank>-<last rank>
```

Save the full `tracks:verify` output to a file in your work folder and read all of it (never just a tail),
so you can name every flag. Other agents edit other batches at the same time: if `tsc` or `tracks:verify`
fails because of an error in ANOTHER batch's file, wait a few minutes and retry; never edit it.

`tracks:verify` checks title and artist words, release before recording date, playability in Poland, and
duplicate IDs. Fix every flag, or explain why it is a justified exception (e.g. tune recorded under another
title; album credits the musicians individually). Don't edit `scripts/`. Don't edit other batches' files.
Don't run git.

## Report (under 150 words)

Recordings per tune; how many first recordings are on Spotify; doubtful matches; justified verify
exceptions as `recording-id: reason`; any RATE LIMITED.

## Waiting for a background search

To wait for a search you started in the background, wait on its PID (`while kill -0 <pid> 2>/dev/null; do sleep 30; done`) or use `pgrep -f 'node .*spotify-search.mjs'`. Never `pgrep -f spotify-search` inside a shell loop: it matches the loop's own command line, so the loop never ends.

## Citing the page that states the date

A recording's `sources` must include a page that states its session date. When the notes say "WP" for an album date, cite that album's Wikipedia article, not the song's article. If you don't know the album article's exact title, find it by web search; never cite the song page in its place.

## Earlier first recordings (#301 and later)

The extended research sometimes found a dated recording earlier than the tune's current `firstRecording`
(the notes say so under that tune's findings). For each such tune in your batch, check the evidence in the
notes and update `firstRecording` in your data file when all of these hold:
- the earlier recording has a session date from a named source (a DAHR "(snippet)" counts if the snippet
  showed the date and matrix);
- it was issued at the time (unissued tests and rejected takes don't count);
- it is the same composition, not just a similar title.
Mark it `earliest-known` (never `documented` unless a source says "first recording"), add its source, and
explain the change in the notes. If the evidence is weak (one blog, conflicting dates), keep the current
first recording and note the challenge instead. Also check the tune's `year` when the earlier recording
predates it.

## Dates: session date, else the ORIGINAL release date (user, Nov 12)

Prefer the session date, as precise as sources agree (`YYYY-MM-DD`, `YYYY-MM` or a year-only `YYYY`).
When no source gives a session date, the recording may still be added with the date it was FIRST available
to the public: the original issue (78, single or album), never a reissue, compilation or Spotify date. Then:
- put that date in `recorded` (usually just the year) and set `dateIsRelease: true`;
- cite a source that states the original release date (album Wikipedia page, label discography, Discogs
  page for the ORIGINAL issue);
- make sure the Spotify track is that original recording (same album/session), not a remake.
JazzStandards.com's album years can be reissue years, so use them only when the album is clearly the
original issue (not a "Best of", "Complete", "Collection", or a CD reissue). Count such rows as candidates.


## MusicBrainz (user, Nov 12)

MusicBrainz is crowd-edited. It may be cited as a supporting source next to others (Wikipedia, CJS, DAHR,
jazzdisco). A date that rests on MusicBrainz alone may be used only if nothing contradicts it: flag it like
a snippet ("MusicBrainz, crowd-edited, sole source"). Its pages show a bot check: never try to get past it;
use search-result snippets instead. Don't use MusicBrainz to look up Spotify links (that was tested and
doesn't help).

## MusicBrainz mirrors (Nov 13)
Never cite a third-party MusicBrainz mirror (e.g. brainz.musichoarders.xyz) in `sources`. If the research notes give a mirror link, cite the same ID on musicbrainz.org instead (https://musicbrainz.org/track/<id>, /recording/<id> or /release/<id>, matching the mirror's path), still flagged as crowd-edited. Do not fetch musicbrainz.org to check it if it shows a bot check.

## Instrumental first recordings under another title (user, Nov 13)
An earlier recording counts as the first recording even when it is an instrumental issued under another title
(e.g. before the lyric existed), as long as it is the same melody/composition, its date is sourced and the
record was issued. Set `firstRecording` to it (earliest-known), and say in the note that it was an instrumental
issued as "<title>". Example: #786 And the Angels Sing -> Ziggy Elman, "Fralich in Swing", 1938-12-28.

## Run searches from the project root (Nov 14)
`npm run` needs package.json, so always `cd <repo root>` first and pass the work-folder paths for input and output. Run from the scratchpad folder, `npm -s` fails silently with no output.

## Never change data to satisfy verify (Nov 15)
Do not shorten or alter a performer, title or date just so verify passes. Keep the correct credit (e.g. "Sun Ra and His Arkestra") and list the KNOWN_OK entry it needs, with the reason.

## Only records issued at the time count as first recordings (user, Nov 15)
A broadcast, concert, rehearsal or session tape that was not issued at the time (e.g. first issued decades later) is NEVER the first recording, even if earlier. The first recording is the earliest recording issued at the time. List the earlier unissued one as an ordinary recording if it is on Spotify and dated, and mention it in the firstRecording note. Example: #436 Jumpin' at the Woodside -> Basie's Decca side of 1938-08-22, not the Famous Door broadcast of 1938-07-23.

## DAHR host (Nov 17)
Cite DAHR as https://adp.library.ucsb.edu/... only, never an alternate host such as adpprod2.library.ucsb.edu (rewrite to the main host, same path; never fetch the alternate).

## Waiting for the search (Nov 19)
Never wait with a loop like `while pgrep -f 'node .*spotify-search.mjs'`: the pattern matches the loop's own
command line, so it never ends (an agent's loop ran 16 hours). Run the search as a background task and wait
for its completion notice, or check `search.err` / the end of `search.txt`.

