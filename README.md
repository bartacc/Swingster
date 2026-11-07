# Swingster

A blind-listening game for jazz standards. Swingster plays a random recording of one of the
[top 20 jazz standards](https://www.jazzstandards.com/compositions/index.htm) through Spotify, with
no title, artist or artwork shown. Press **Reveal** to see:

- the tune's title
- who is playing this version, with key sidemen
- the **original recording date** of this version (the session date, not a reissue date)
- whether this is the tune's first recording; if not, who recorded it first, and who wrote it
- background on the tune, with links to JazzStandards.com and to the sources for every fact

Then press **Next tune**. Within a browser session, the same recording never plays twice.

## Running it

Requirements: Node 20+ and a **Spotify Premium** account. The Web Playback SDK only streams for
Premium users.

1. Create an app at <https://developer.spotify.com/dashboard>, enable **Web Playback SDK** and
   **Web API**, and add the redirect URI `http://127.0.0.1:5173/callback`. Spotify no longer accepts
   `localhost`.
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

Keyboard: `Space` play/pause · `R` reveal · `N` next tune (after reveal).

Dev-only layout preview without Spotify: `http://127.0.0.1:5173/?preview&song=caravan&rec=0&reveal`.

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

`src/data/songs.ts` holds 20 tunes and 199 recordings, 8–12 per tune. They run from 1921 to
2011 and cover New Orleans and Dixieland, 1920s dance bands, stride, swing, bebop, cool and West
Coast jazz, hard bop, modal, soul jazz and organ, Third Stream and orchestral, free jazz, vocalese,
Latin, and contemporary jazz.

### How dates and versions were checked

- **Recording dates are session dates.** They come from the dated recording lists on
  [ClassicJazzStandards.com](https://www.classicjazzstandards.com/), cross-checked against Wikipedia
  album articles and the [UCSB Discography of American Historical Recordings](https://adp.library.ucsb.edu/).
  Spotify's `release_date` is the date of the (re)issue on Spotify, so it is never used as a
  recording date.
- When sources disagree, the date is shown only as precisely as they agree, for example "1962"
  for *Undercurrent*, which was recorded on two dates, and a note explains the disagreement.
- **Spotify track IDs** were found with the Web API and matched to the session by album, credited
  artists and track length. Pre-1950 records last about 3 minutes, which rules out later remakes
  with the same title. Where a matching take couldn't be confirmed, the recording was left out.
- **First recordings** are marked either *documented* (a source names it as the first) or
  *earliest known* (the earliest dated recording found). The app shows which.
- For some tunes the first recording isn't on Spotify. The reveal card still names it: Hoagy
  Carmichael's 1927 "Stardust", Cora Vaucaire's "Les feuilles mortes", Ted Fio Rito's "Willow Weep
  for Me", Victor Young's "Stella by Starlight" and Prince's Orchestra's "St. Louis Blues".

Every recording has `sources: string[]`, and every song has `sources: {label, url}[]`. Both are
shown on the reveal card.

The research behind each tune's first recording is in
[`research/first-recordings.md`](research/first-recordings.md): what each source says, where
sources disagree, why each pick is labelled "documented" or "earliest known", which date
conflicts were settled and how, and which candidate versions were left out.

### Re-checking the Spotify IDs

```bash
npm run tracks:verify
```

This checks every `spotifyId` against the Spotify API for the market in `SPOTIFY_MARKET` (default
`PL`). It flags wrong titles or artists, releases dated before the recording, duplicates, and
tracks that can't be played in that market. `npm run tracks:find -- <recording-id>` lists
candidate tracks when one needs replacing.

## Project layout

```
src/main.ts           UI: screens, reveal card, keyboard shortcuts
src/player.ts         Web Playback SDK wrapper (plays hidden, masks media session)
src/auth.ts           Spotify Authorization Code + PKCE (no secret in the browser)
src/catalog.ts        Types, random picker with no-repeat session memory
src/data/songs.ts     The catalog, with sources
scripts/spotify-tracks.mjs   Catalog finder/verifier (client-credentials flow)
```
