# Swingster: swing-dance extras, research brief (tunes #1001 and up)

Swingster plays a random recording of a jazz tune via Spotify with the title and artist hidden, then reveals
that exact recording's performer and **original recording date**. The catalog so far is JazzStandards.com's
top 1000 (#1–#1000). The user now adds swing / jump blues / R&B **dance tunes** that are not on that list.
They get ranks from 1001 up and no JazzStandards.com page (`jazzStandardsUrl` is simply left out).

ROOT below means the repository root (the checkout you are working in).

Read first, all of it: `ROOT/.matching/extras/research-brief.md` (how to research and
cite; every rule there applies, including the sections at the end on dates, MusicBrainz and DAHR) and the
"Writing the recordings" / genre rules in `ROOT/.matching/extras/match-brief.md` (for the
data file shape). `ROOT/research/rhythm-and-blues-research.md` gives the Swing / Jump blues / Rhythm and
blues / Soul jazz classification rule. `ROOT/research/modern-swing-bands.md` and
`ROOT/research/rhythm-and-blues-artists.md` list artists already in the game.

This is web research only. **Do not call the Spotify API**, do not run `npm run tracks:*`, don't run git,
don't edit `scripts/` or other batches' files.

## What the user wants

**As many versions of each tune as exist**: no upper limit. Span the full year range (1920s–2020s) and as
many genres as the tune has really been recorded in: the original era (Swing, Early jazz, Jump blues, R&B),
later jazz (Bebop, Hard bop, Soul jazz, Mainstream, Vocal jazz, Latin jazz, Contemporary), Gypsy jazz where
relevant, and the modern swing-dance bands (genre `Swing (modern)`; e.g. those in modern-swing-bands.md,
Jonathan Stout, Gordon Webster, Naomi & Her Handsome Devils, Glenn Crytzer, Hot Sugar Band, the 1990s
revival bands such as Big Bad Voodoo Daddy, Royal Crown Revue, Brian Setzer Orchestra, Squirrel Nut Zippers).
Look for versions by artists already in the game AND by new artists. Never pad: each row needs a sourced
date (session date preferred, else original release date marked `released YYYY`). Work through every
source you can find for each tune (Wikipedia song article "Recorded versions", SecondHandSongs / DAHR /
MusicBrainz search snippets, jazzdisco.org per-artist and per-label pages, Discogs original-issue pages,
artist discographies, Lindy hop DJ lists, the modern bands' Bandcamp pages for release dates) until new
searches stop turning up new versions. 25–50 rows for big tunes is normal; obscure tunes may have 5.

## Your batch: write three things

1. `ROOT/research/first-recordings-<first>-<last>.md`, laid out like `research/first-recordings-941-960.md`
   (title line, data-file link, Status, Method, Per-song findings, then "## Pending Spotify match" with one
   table per tune in the research-brief table format). For each tune: composer(s)/lyricist(s), year, origin,
   3–5 facts (paraphrased, sourced), the first recording (issued at the time; earlier instrumental under
   another title counts if same melody) with its evidence, then the candidate table. Note
   `Dated candidates: N` per tune.
2. `ROOT/src/data/songs-<first>-<last>.ts`, one `Song` per tune in the shape of the existing batch files
   (header comment saying how it was researched; id, rank, title, year, music, lyrics, origin, NO
   jazzStandardsUrl, firstRecording, facts, sources) with `recordings: []` and the comment
   `// TODO pending Spotify match`. Import only the helpers you use from `./helpers.ts`.
   Then add the batch's import and spread to `ROOT/src/data/songs.ts` (after b981_1000), and run
   `cd ROOT && npx tsc --noEmit` until it passes.
3. `ROOT/.matching/extras/<first>-<last>/queries.txt`: one Spotify query line per dated candidate, format
   `key | title | artist | album hint | earliest plausible year` with key `<rank>-<nn>` (e.g. `1001-07`).
   Use the title as the artist would have it on Spotify (alternate titles are fine). No line budget, but one
   line per candidate only.

If you find that a tune in your list IS already in the catalog under another title (grep
`ROOT/src/data/songs-*.ts`), don't add it; report it.

## Report (under 150 words)

Per tune: dated candidates and decade/genre spread; first recording; tunes with fewer than 8 and why;
anything ambiguous (e.g. two different songs with that title: say which one you chose and why); sites that
refused requests.
