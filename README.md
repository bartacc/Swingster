# Swingster

A blind-listening game for jazz standards. Swingster plays a random recording of one of the
[1000 jazz standards listed on JazzStandards.com](https://www.jazzstandards.com/compositions/index.htm)
through Spotify, with no title, artist or artwork shown: just a blank paper record sleeve. Press **Reveal**
to see the album cover (the page takes on its colours) and:

- the tune's title and who is playing this version
- the **original recording date** of this version (the session date, not a reissue date)
- whether this is the tune's first recording

**More about the tune & band** opens a panel with the full lineup and who plays what, who recorded the tune
first, who wrote it, background on the tune, and links to JazzStandards.com and to the sources for every fact.

Then press **Next tune**. Within a browser session, the same recording never plays twice.

The **heard** count in the header (with a little fan of the last three sleeves) opens the wall: every tune heard this
session as a grid of album covers, newest first. Search it by title, band or year, sort it by when you heard
each tune, by recording year or by title, and pick a sleeve for its full story, with ‹ › (or ← →) to step through
the wall. The tune playing only joins the wall once it's revealed. Only the rows on screen are in the page, and
covers are fetched only for sleeves that stay in view, so a session of a thousand tunes and more scrolls smoothly.

## Running it

Requirements: Node 26+ (pinned in `.nvmrc`, so `nvm use` picks it) and a **Spotify Premium** account.
The Web Playback SDK only streams for Premium users. The catalog scripts (`npm run tracks:*`) read `.env`
when it exists, otherwise the credentials already set in the environment.

1. Create an app at <https://developer.spotify.com/dashboard> (Spotify's guide:
   <https://developer.spotify.com/documentation/web-api/concepts/apps>) and add the redirect URI
   `http://127.0.0.1:5173/` (the app's start page). Spotify no longer accepts `localhost`.
2. Copy `.env.example` to `.env` and fill in `SPOTIFY_CLIENT_ID`. `SPOTIFY_CLIENT_SECRET` is only
   needed by the catalog script; it is never bundled into the web app.
3. Install and start the app:

```bash
npm install
```

```bash
npm run dev
```

Open <http://127.0.0.1:5173>, click **Connect Spotify**, then **Drop the needle**.

Tests: `npm test`. They cover the game (screens, filters, both players, login, cover colours), the admin
dashboard and checks on the catalog data. Spotify's SDK and Web API are replaced by fakes, and most tests use the
small fixture catalog in `src/test/fixtures.ts` rather than the real one. Coverage: `npm run test:coverage` prints a
summary and writes an HTML report to `coverage/index.html`; every pull request runs the tests this way, once, in the
Unit tests workflow, which fails on a failing test and posts the coverage report as a comment on the PR (updated on
each push).

Types: `npm run typecheck` (`tsc --noEmit` over the player, the admin dashboard and the Vite configs). Every pull
request runs it in the Typecheck workflow, which fails on a type error; on `main` the deploy's builds run it too.

Keyboard: `Space` play/pause · `R` reveal · `N` next tune and `I` more about the tune & band (after reveal).

Dev-only layout preview without Spotify: `http://127.0.0.1:5173/?preview&song=caravan&rec=0&reveal`
(add `&heard=1200` for a session that has already heard 1200 tunes, to try the wall),
or `http://127.0.0.1:5173/?preview=start` for the start screen with the genre and year pickers,
or `http://127.0.0.1:5173/?preview=devices` for the remote mode's device screen with made-up devices.

### iPhone and iPad: remote mode

The Web Playback SDK needs Widevine DRM, and no browser on iPhone or iPad has it (they all run Safari's engine,
which only has Apple's FairPlay). In a browser without Widevine, Swingster switches to **remote mode**: it plays
through the Spotify app on the phone, or any other Spotify Connect device (a computer running Spotify, a speaker),
and works as the remote. Open the Spotify app and play anything for a second so it shows up, then pick it on the
device screen. Be aware that the Spotify app shows each tune's name and cover, on the lock screen too.

Remote mode needs the `user-read-playback-state` permission, so a login from before it existed is asked to connect
Spotify again. Add `?remote` to the address to use remote mode in a browser that could play by itself
(`?remote=0` turns it off again for the tab).

### Explore: find an album

`/explore/` (linked from the start, login and setup screens) asks four questions (mood, plan, voice or instruments,
sound) and suggests one album at a time, with its cover and a link to Spotify. It needs no login and plays nothing
itself. **Show another album** gives another match; **Start over** asks again. A singer or instruments only is a
strict choice; for the rest, the best-fitting albums come first, in random order, and the page says when one isn't
a perfect match.

#### Albums and recordings

Every recording belongs to an album, a compilation or a single through its `albumId`, next to the free-text
`originalRelease`. The id is a line in `src/data/album-tags.txt`, which holds the title, moods, occasions, sound and
voice (rules in [`research/album-moods.md`](research/album-moods.md)). It's the original album when that is known, and
else the release Spotify has the track on: for a 78 that's usually a compilation. Recordings still waiting for an
`albumId` are listed in `src/data/album-pending.txt`.

`src/data/albums.json` is generated from these and `src/data/album-links.json`, one album per line, so the page doesn't
have to load the whole catalog. After changing recordings, tags or links, run:

```
npm run albums:assign   # gives waiting recordings an albumId where it's known now, and updates the waiting list
npm run albums:build    # writes albums.json
```

`albums:assign` adds unknown albums to `album-tags.txt` with `?` for moods. They aren't suggested until someone replaces
the `?` with tags; singles never are, and keep it. Tests fail when a recording has neither an `albumId` nor a place on
the waiting list, an `albumId` is unknown, an album has no recordings, or `albums.json` is out of date.

Only albums with a Spotify album id are suggested, so the link always opens an album. The ids in `album-links.json`
come from Wikidata and MusicBrainz (each checked against the title Spotify gives) and from
`npm run albums:links -- 200`, which looks up 200 more albums: one request each, through the shared throttle described
under [Re-checking the Spotify IDs](#re-checking-the-spotify-ids). It does albums without a link first, then the waiting
recordings. Run `albums:assign` and `albums:build` afterwards. When Spotify only has
the recordings on a reissue or compilation with another title, that one is linked and the page names it.

The page takes its colours from the album cover, as the game does after Reveal.

### Hosting on GitHub Pages

`.github/workflows/deploy-pages.yml` builds the player and the admin dashboard and publishes them on every push to
`main` (or by hand from the Actions tab): the player at `https://bartacc.github.io/Swingster/`, the admin dashboard
at `https://bartacc.github.io/Swingster/admin/`. They are still two separate builds: the job fails if the player's
own build contains or links to the admin dashboard. One-time setup:

1. In the repository settings, set **Pages → Source** to **GitHub Actions**.
2. Under **Secrets and variables → Actions → Variables**, add `SPOTIFY_CLIENT_ID`. It is a variable, not a secret,
   because the Client ID ships in the page anyway.
3. In the Spotify dashboard, add the site's address as a redirect URI, with the trailing slash:
   `https://bartacc.github.io/Swingster/`.

The workflow reads the base path (`/Swingster/`, or `/` with a custom domain) from the Pages settings and passes it
to Vite as `BASE_PATH`. To try a production build locally under the same path:

```bash
BASE_PATH=/Swingster/ npm run build
```

```bash
BASE_PATH=/Swingster/ npx vite preview --port 5176
```

Then open <http://127.0.0.1:5176/Swingster/> (add that URL as a redirect URI too if you want to log in there).

While the Spotify app is on the **Personal** tier (called Development Mode until December 2026), only its owner and
up to five users added under **User Management** in the Spotify dashboard can log in, and each of them needs Premium.

The Personal tier lets in only five listeners, so anyone else can connect their own Spotify app instead: the login
screen's **Use your own Spotify app** (or **Change** in the footer) opens a step-by-step guide to creating one and a
field for its Client ID. That Client ID is kept in the browser's `localStorage` (`swingster.client_id`) and used in
place of the built-in one; switching apps logs out. A build without `SPOTIFY_CLIENT_ID` asks every visitor for their
own app.

### Admin dashboard

A separate, read-only dashboard about the catalog. It is its own Vite app in `admin/`. The player doesn't link to
it, its dev server returns 404 for `/admin`, and `npm run build` leaves it out. The deploy workflow publishes it
on its own at `https://bartacc.github.io/Swingster/admin/` (unlisted, with `noindex`, but not password-protected).

```bash
npm run admin
```

Open <http://127.0.0.1:5175>. It has four tabs, and every filter is kept in the URL so views can be bookmarked:

- **Songs**: how many songs have how many recordings (a histogram; click a column to list those songs), how many
  songs have their original recording on Spotify (the first recording is one of the song's playable recordings), and
  a table sortable by most or fewest recordings. Open a song to see its recordings by decade, its first recording,
  and whether that is on Spotify. The two charts filter each other: pick "Known, not on Spotify" to see how many
  recordings those songs have.
- **Years & genres**: recordings by decade (or year) and by genre. Click genres to see when they were recorded, and
  decades or years to see their genres (shift-click selects a range). The artist search narrows both charts.
- **Artists**: how many supported songs each artist is credited on, most songs first. Search for an artist to get
  one total: "count basie" counts both "Count Basie and His Orchestra" and "Ella Fitzgerald with Count Basie and His
  Orchestra", and the same record also counts for "ella fitzgerald". Band names are grouped under their leader
  ("Art Blakey’s Jazz Messengers", "Art Blakey Quintet" → Art Blakey). **Billed** counts the artists named in the
  performer credit. **Billed + featured** also counts singers and sidemen in parentheses or in `personnel`
  ("Artie Shaw and His Orchestra (Billie Holiday, vocal)").
- **Albums**: every album the playable recordings were first released on, with its songs, recordings and recording
  years; sort by most songs, title or oldest, and search by album, artist, venue or song. Open an album to see its
  tracks. The album comes from each recording's `originalRelease`, with label, catalog number, format and year taken
  off ("Columbia (Concert by the Sea, 1956)" → Concert by the Sea). Recordings with the same `albumId` are always one album. Singles and releases that name only a label and
  number ("Victor 26304 (78)") aren't listed. With **Live recordings only** on, the tab becomes **Live albums**.

`npm run admin:build` writes a static copy to `dist-admin/`, for the site's base path plus `admin/`. To try it
locally under the Pages path, build both and put the dashboard inside the player's build:

```bash
BASE_PATH=/Swingster/ npm run build
```

```bash
BASE_PATH=/Swingster/ npm run admin:build
```

```bash
cp -r dist-admin dist/admin
```

### Troubleshooting

- **"This browser can't play Spotify: it lacks Widevine DRM"**: embedded browsers (such as the one
  built into Claude Desktop) and some Linux Chromium builds have no Widevine. Use Chrome, Edge, or
  Firefox with *Play DRM-controlled content* enabled.
- **Login works but the player times out, and the console shows CORS errors for
  `apresolve.spotify.com` / `spclient.wg.spotify.com` and a failed `wss://dealer…spotify.com`**: an
  ad or tracker blocker is cutting off Spotify's connections. Allow `127.0.0.1` in uBlock Origin,
  Privacy Badger and similar add-ons, and turn off Firefox's Enhanced Tracking Protection for the
  site with the shield icon.

### Keeping the song hidden

- Audio plays through the Spotify Web Playback SDK inside the page. The app never renders the
  SDK's track metadata until you press Reveal.
- The page title stays "Swingster", and the browser/OS media controls are overwritten with
  "Mystery tune".
- The Spotify desktop or phone app on the same account will still show what's playing, so don't
  look at it.

## The catalog

`src/data/songs.ts` combines one file per batch (`songs-001-020.ts`, `songs-021-030.ts`, …
`songs-981-1000.ts`) into the full list of 1000 tunes, in the order of JazzStandards.com's ranking
(`index.htm`, `index2.htm` … `index10.htm`). Each tune has its writers, year, origin, background facts,
its first recording, and its Spotify recordings. Tunes without a matched Spotify recording are skipped by
the game. Traditional tunes ("Trad." on JazzStandards.com) have `year: null`.

**Two research tiers.** JazzStandards.com has full pages (history, analysis, recommended recordings) for
tunes #1–#300, so those were researched in depth: 3–5 facts each and 5–12 candidate versions. For
#301–#1000 the site has only a short page (writers, year, a few audio samples), so those tunes have 2–3
facts from Wikipedia or ClassicJazzStandards.com (sometimes none). Their candidate versions came from a
second research pass: only versions whose session or original-release date was found in a source that
was actually read (Wikipedia album articles, label discographies, jazzdisco.org, DAHR).

In all, the 1000 tunes have 5,772 matched recordings: a median of 8 per tune for #1–#300 and 5 for
#301–#1000. Every tune has at least one. 669 tunes have their first recording on Spotify. A later
top-up pass went back over #1–#210, which were matched first, under the same rules: it added versions to
the thinnest tunes and replaced first recordings that were not issued at the time (such as rehearsals
and concert tapes released decades later).

A thin-tunes pass (December 2026) went back over the 129 tunes that had 0–2 playable recordings, under
the same rules, and added 139 recordings. The five tunes that had none (Double Crossing Blues; Anytime, Any
Place, Anywhere; Hurry On Down; All She Wants to Do Is Rock; Shout and Feel It) all have at least one now, so
every tune in the catalog is playable. The research is in `research/thin-tunes-*.md`, the work files in
`.matching/thin/`.

### How dates and versions were checked

- **Recording dates are session dates.** They come from the dated recording lists on
  [ClassicJazzStandards.com](https://www.classicjazzstandards.com/) (which covers 150 of the tunes),
  Wikipedia song and album articles, and the [UCSB Discography of American Historical Recordings](https://adp.library.ucsb.edu/).
  Spotify's `release_date` is the date of the (re)issue on Spotify, so it is never used as a recording date.
- When no source gives a session date, a recording may instead carry the date it was first released (its
  original issue, never a reissue or compilation). It is marked `dateIsRelease: true` and the reveal card
  says "Released" instead of "Recorded".
- When sources disagree, the date is shown only as precisely as they agree, for example "1962"
  for *Undercurrent*, which was recorded on two dates, and a note explains the disagreement.
- **Spotify track IDs** were found with the Web API and matched to the session by album, credited
  artists and track length. Pre-1950 records last about 3 minutes, which rules out later remakes
  with the same title. Where a matching take couldn't be confirmed, the recording was left out.
- **First recordings** are marked either *documented* (a source literally says it was the first
  recording) or *earliest known* (the earliest dated recording found). "Introduced by" a singer or in a
  show is not treated as proof. When no source dates any early recording, the first recording is left
  unknown (`firstRecording: null`) rather than guessed, and the reveal card says so.
- The first recording isn't always on Spotify. The reveal card still names it.

Every recording has `sources: string[]`, and every song has `sources: {label, url}[]`. Both are
shown on the reveal card.

### Genres

Every recording has a `genre`, which must be one of the `GENRES` listed in `src/catalog.ts`
(TypeScript rejects anything else), and a free-text `style` with the details (for example
`genre: 'Hard bop'`, `style: 'Hard bop (live)'`). Rules used to assign genres:

- Classify by the band's style, even when there's a singer: Billie Holiday with Teddy Wilson in 1936
  is Swing, Chet Baker singing is Cool jazz. Recordings described as vocal jazz, vocal pop, crooner or
  vocalese are Vocal jazz.
- Dance and sweet bands recorded before 1930 are Early jazz; from 1930 on they are Swing.
- Today's swing-dance bands, which play 1920s–1940s style for Lindy hop and balboa dancers (Gordon Webster,
  Jonathan Stout and his Campus Five, Naomi & Her Handsome Devils and others), are Swing (modern), unless an
  arrangement is clearly in another genre, such as a Latin-rhythm one.
- Small-band jump from the late 1930s to the mid-1950s (shuffle or boogie beat, riffing horns, shouted or
  jive vocals: Louis Jordan and his Tympany Five, Roy Milton, Louis Prima with The Witnesses) is Jump blues.
  Big-band jump stays Swing. R&B from about 1950 on that isn't jump (R&B ballads and vocal groups, B. B. King,
  Earl Bostic's alto features, Etta James) is Rhythm and blues. A jazz-solo groove over organ or a funky
  combo after 1955 is Soul jazz. Each recording is classified on its own, so Ray Charles appears under
  Rhythm and blues, Soul jazz and Vocal jazz. See [`research/rhythm-and-blues-research.md`](research/rhythm-and-blues-research.md).
- Afro-Cuban, mambo, bossa nova and other Latin-rhythm jazz is Latin jazz; bossa nova sung by a singer
  is Vocal jazz.
- When a style names two genres ("Bebop / hard bop"), the first one wins.

Before starting, players choose which genres to play; the picker shows how many tunes each genre has.
The picker is built from the catalog, so a new genre needs only an entry in `GENRES` (its position
sets where it appears). The app stores the genres a player turned *off*, so newly added genres start
switched on.

### Years

Players can also limit the game to recordings made in a range of years (by the recording's
`recorded` date, not the year the tune was written). The slider's limits are the earliest and latest
recording years among playable recordings, computed from the catalog, so they move as songs are added.
An end of the range left at its limit is stored as open, so recordings added later outside the current
limits are still included; a range the player narrowed is clamped to the catalog's limits when they change.
The genre counts on the start screen follow the selected years.

### Danceable recordings

Every recording has `danceable: true` or `false`: whether swing and blues dancers (Lindy Hop, Balboa, Collegiate
Shag, Boogie Woogie, blues) can dance to it. What counts is a strong, steady rhythm section; tempo doesn't. The
**Danceable only** switch on the start screen, next to **Live recordings only**, limits the game to danceable
recordings. Each switch's tune count and the genre counts follow the other filters. The admin dashboard has the same
switch (`?dance=1`) and tags danceable recordings in its lists. TypeScript requires the field, so a new recording
can't be added without a decision. The rules, with the examples they were calibrated on, are in
[`research/danceability.md`](research/danceability.md).

While **Danceable only** is on, every tune has a **Not danceable** button (or press D), before and after Reveal. It
keeps the recording out of **Danceable only** in that browser from then on (`swingster.notDanceable` in `localStorage`;
Reset session leaves it), and the tune plays on. The start screen lists the marked recordings, to undo a mark or copy
the list and correct the catalog with it. Once the catalog marks a recording `danceable: false`, it drops off the list.

### Christmas recordings

Every recording also has `christmas: true` or `false`. It's `true` for a Christmas or holiday-season tune (carols,
Santa, snow and New Year's songs such as “Jingle Bells”, “White Christmas” or “Auld Lang Syne”), and for any other tune
recorded for a Christmas album or concert (Dean Martin's “Baby, It's Cold Outside” on *A Winter Romance*). The
**Christmas only** switch on the start screen, the last of the switches and marked with a little Santa cap, limits the game to these: 125
recordings of 22 tunes. The admin dashboard has the same switch (`?xmas=1`) and tags Christmas recordings in its
lists. Like `danceable`, TypeScript requires the field. The rules, the tune list and the Christmas albums found in
the catalog are in [`research/christmas.md`](research/christmas.md).

The research behind each tune's first recording is in [`research/`](research/), one file per batch
(for example [`research/first-recordings-001-020.md`](research/first-recordings-001-020.md)): what each
source says, where sources disagree, why each pick is labelled "documented" or "earliest known", which
date conflicts were settled and how, every correction made in review, and which candidate versions were
matched on Spotify or left out.

### Re-checking the Spotify IDs

```bash
npm run tracks:verify
```

This checks every `spotifyId` against the Spotify API for the market in `SPOTIFY_MARKET` (default
`PL`). It flags wrong titles or artists, releases dated before the recording, duplicates, and
tracks that can't be played in that market. `npm run tracks:verify -- 101-200` checks only those ranks.
`npm run tracks:find -- <recording-id>` and `npm run tracks:search < queries.txt` list candidate tracks.

Spotify apps on the Personal tier (formerly Development Mode) have a quota shared by every app on the developer
account; Spotify publishes no figures for it, and the only way to raise it (extended quota mode) is open only to
companies with at least 250k monthly users. Exceeding it got the account banned for about a day:
after 773 requests in 28 minutes, and after 1,059 requests in 3.5 hours. A later day stopped with Spotify's
`QUOTA_EXCEEDED` after 706 requests in about 6.5 hours, while the day before had passed 984. A fixed daily count can't
explain both, so the pace matters as well as the total. All catalog scripts therefore send every
request through `scripts/spotify-throttle.mjs`, shared by all running scripts:

- at least `SPOTIFY_GAP_MS` (default 30 s, so at most 120 requests an hour) between any two requests;
- at most `SPOTIFY_DAILY_CAP` (default 800) requests in any 24 hours. At the cap a script stops and
  prints when the next request is allowed;
- a long rate-limit response stops every script instead of retrying;
- access tokens are renewed when they expire (they last an hour);
- a dropped connection is retried after a minute instead of ending the run;
- when `HTTPS_PROXY` is set, a script restarts itself with `NODE_USE_ENV_PROXY=1` so Node's `fetch` uses
  the proxy (otherwise `fetch` ignores it);
- every track a request returns is cached, so `tracks:verify` asks Spotify only about tracks that no
  search has returned. Set `SPOTIFY_NO_CACHE=1` to check everything live.

Each batch was verified when it was matched (November 2026). The cache doesn't survive a reboot, so a
later full re-check costs one request per recording: about 5,800 requests, or 8 days or more at the daily cap.

The request log, the cache and the shared state live in `swingster-spotify/` in the OS temp directory.
`responses.log` there records every response; for a refused request it also records Spotify's stated
reason (for example `QUOTA_EXCEEDED`, the Development Mode daily quota, versus a plain rate limit), the
`Retry-After` header and the start of the response body.

## How tunes are picked

`Session.next()` in `src/catalog.ts` picks a tune, then one of its versions, each at random by weight.
Every weight is worked out only from the recordings that pass the genre and year filters (and any filter
added later to `Session.matches()`).

- **Tune:** (versions within the filters)^0.3, so tunes recorded more often come up slightly more; ×0.35
  for each of its versions heard this session; left out if heard in the last 15 picks.
- **Version:** divided by √(versions from its decade within the filters), so the busy 1950s and 60s don't
  crowd out the rest; ×0.1 if its performer was heard in the last 5 picks, or if the last 2 picks both came
  from its decade.
- **Across sessions:** when each recording was last heard is kept in `localStorage`. A recording heard in an
  earlier session rests for 14 days, then comes back at 10% of its weight, rising to full weight by day 60.
  Reset session clears only this session's list.
- **Never stuck:** when cooldowns and resting recordings would leave nothing, they get a tiny weight instead,
  so a session only ends once every matching recording has been heard. Recordings Spotify refuses are
  skipped for the rest of the session (not counted as heard) and tried again in the next one.

The numbers live in `PICK_TUNING`. `npm run picks:simulate` (options `--picks`, `--sessions`, `--from`,
`--to`) plays simulated sessions on the real catalog and compares the picker with the old uniform one.

## Project layout

```
src/main.ts           UI: screens, reveal card, keyboard shortcuts
src/player.ts         Web Playback SDK wrapper (plays hidden, masks media session)
src/auth.ts           Spotify Authorization Code + PKCE (no secret in the browser)
src/catalog.ts        Types, filters and the weighted random picker (Session.next)
src/explore/          The explore page: questions, matching albums to answers, its screens
src/data/songs.ts     The catalog: combines src/data/songs-<batch>.ts files (1000 tunes, with sources)
research/             Per-batch research notes on first recordings and candidate versions
scripts/spotify-tracks.mjs    Catalog finder/verifier (client-credentials flow)
scripts/spotify-search.mjs    Batch track search used while matching recordings
scripts/spotify-throttle.mjs  Shared rate limiter for all Spotify API calls
scripts/simulate-picks.ts     Simulated sessions comparing the picker with the old uniform one
```
