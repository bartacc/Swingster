# Research notes: first recordings and recording dates

These notes record how Swingster decides, for each tune, which recording was the **first**, and
how the recording dates in [`src/data/songs.ts`](../src/data/songs.ts) were chosen. They were
written in November 2026 from the research behind the catalog.

## Method

**Sources, in order of reliance**

| Source | Used for | Notes |
|---|---|---|
| [JazzStandards.com](https://www.jazzstandards.com/compositions/index.htm) song pages | Song history, origin, "Recommendations for This Tune" | Often names the introducer or first hit, but rarely gives exact session dates. |
| [ClassicJazzStandards.com](https://www.classicjazzstandards.com/songs/songs-alphabetical-order/) (CJS) song pages | Dated recording lists (YYYY.MM.DD); sometimes states the first recording outright | The main source for session dates. Has no page for 'Round Midnight. |
| Wikipedia song and album articles | First recordings (Summertime, 'Round Midnight), session dates for albums not on CJS | |
| [UCSB Discography of American Historical Recordings](https://adp.library.ucsb.edu/) (DAHR) | Cross-check of 78-rpm session dates | |
| SecondHandSongs | Only one search-result snippet (Stella by Starlight) | The site is behind a bot check. It was **not** browsed directly, so nothing was cross-checked there. |

**What the certainty labels mean** (field `firstRecording.certainty`)

- `documented`: a source explicitly says this is the first recording.
- `earliest-known`: no source says so explicitly; this is the earliest dated recording we found.
  The app shows "earliest known recording" for these.

**Rules**

- Dates are **recording session** dates. Spotify's `release_date` is the reissue date, so it was
  never used as a recording date.
- When sources disagree on the day, the date is shortened to what they agree on (`YYYY-MM` or
  `YYYY`), and the recording's `note` explains why.
- Stage or film premieres don't count as recordings. A soundtrack or rehearsal recording does
  count if it was later issued (as with Summertime).
- A Spotify track counts as the first recording only if its album, credited artist and length fit
  the session. A 1920s–40s 78-rpm side runs about 2:30–3:30, or about 4:30 on a 12-inch record.
  Anything much longer is a later remake.

## Per-song findings

### 1. Body and Soul — `documented`
- **First:** Jack Hylton and His Orchestra (Pat O'Malley, vocal), **1930-02-07**, London.
- CJS states it outright: the first recording "was carried out by Jack Hylton's orchestra".
  JazzStandards.com also names Hylton first, and Louis Armstrong (1930-10-09) as the first jazz
  artist to record it.
- Spotify: `3hwKac1ht3oTUpRs8whJsC`, on the compilation *On the Sunny Side of the Street
  (1930–1931)*, 3:30. That fits a 1930 78, and it is the only Hylton recording of the song we know
  of.
- Not included: Armstrong's 1930 OKeh side. Every Spotify "Body and Soul" by Armstrong runs
  4:38–5:49, too long for a 1930 78, so none of them could be confirmed as the 1930 recording.

### 2. All the Things You Are — `earliest-known`
- **Earliest:** Tommy Dorsey and His Orchestra (Jack Leonard, vocal), **1939-10-20**. That is
  before the show opened on 1939-11-17.
- CJS, DAHR (Victor session listing) and 45worlds all give 1939-10-20; one blog gives 10-24 and is
  the outlier.
- **Unresolved:** a blog post (blog.danreitz.com) claims Eddie Duchin's orchestra recorded it on
  1939-10-18, two days earlier, but no independent source confirms it. That is why the label is
  `earliest-known`. Artie Shaw followed on 1939-10-26.

### 3. Summertime — `documented`
- **First:** Abbie Mitchell with George Gershwin (piano and conductor), **1935-07-19**. This was a
  Porgy and Bess rehearsal recording, issued decades later.
- Wikipedia says it was "first recorded by Abbie Mitchell on July 19, 1935". The Spotify track
  title confirms the date: "Porgy and Bess Rehearsal Performance, July 19, 1935", on *Gershwin
  Performs Gershwin: Rare Recordings 1931–1935*.
- The first commercial record was Billie Holiday's: CJS gives **1936-07-10**. Wikipedia's
  "September 1936" is when it entered the charts, not the recording date.

### 4. 'Round Midnight — `documented`
- **First:** Cootie Williams and His Orchestra, **1944-08-22**.
- Wikipedia and JazzStandards.com agree. Monk first recorded it himself on 1947-11-21.
- Spotify track `2HVNKRADLLI5gQqWOiDKzU` has "(08-22-44)" in its title.
- CJS has no page for this tune, so dates for this song come from the Wikipedia song and album
  articles.

### 5. I Can't Get Started — `earliest-known`
- **Earliest:** Hal Kemp and His Orchestra (Skinnay Ennis, vocal), **1936-01-18**. That is less
  than two weeks before the Ziegfeld Follies of 1936 opened on 1936-01-30.
- CJS lists it as the earliest entry, without calling it the first. JazzStandards.com mentions
  Kemp's chart hit but gives no date.
- Bunny Berigan's first, small-group recording (Vocalion) was on 1936-04-13. His famous Victor
  version is from 1937-08-07.
- Spotify: `2OpzaoFuRe3yRjW0uY51go`, on a 2023 compilation, 2:43. It was the only Hal Kemp result
  for this song.

### 6. My Funny Valentine — `earliest-known`
- **Earliest:** Hal McIntyre and His Orchestra (Ruth Gaylor, vocal), **1944-12-29**.
- The song was introduced on stage by Mitzi Green in 1937, but one source says no recording of
  her singing it is known. CJS's earliest entry and JazzStandards.com's "first chart hit (1945)"
  both point to McIntyre.

### 7. Lover Man — `documented`
- **First:** Billie Holiday with Toots Camarata's orchestra, **1944-10-04** (Decca 23391).
- CJS: "It was the first time this song was recorded." The 1942–44 musicians' union recording ban
  explains the gap since the song's 1942 publication.

### 8. What Is This Thing Called Love? — `earliest-known`
- **Earliest dated:** Fred Rich and His Orchestra, **1930-01-08**. Leo Reisman followed on
  1930-01-20 and James P. Johnson on 1930-01-21.
- **Unresolved:** CJS gives 1929-03-27 as the "release" of an Elsie Carlisle version. That is also
  the date the revue opened at the London Pavilion, where Carlisle introduced the song, so CJS may
  have mixed up the premiere with a record release. A 1929 British record may exist, but we
  couldn't confirm one, so the label stays `earliest-known`.

### 9. Yesterdays — `earliest-known`
- **Earliest:** Leo Reisman and His Orchestra, **1933-11-09**, nine days before Roberta opened.
- CJS gives the date. JazzStandards.com says Reisman's record charted about a week after the
  opening.
- **Caveat on the Spotify take:** JazzStandards.com credits Frank Luther as vocalist, while one
  Spotify compilation credits Frances Maddux. We used `1yvXIBYz61ex58vxhG2nf3`, which credits no
  vocalist, and left personnel blank.

### 10. Stella by Starlight — `earliest-known`
- **Earliest:** Victor Young and His Concert Orchestra, **1945-08-30**, issued November 1945.
- This comes from a SecondHandSongs listing seen only as a search-result snippet (see the access
  note above). DAHR lists a Decca matrix, L 3943, by the Victor Young Orchestra but gives no date.
- The theme was first heard on the soundtrack of *The Uninvited*, released 1944-02-10; that
  soundtrack is not counted as a record. CJS's earliest entry is Harry James, 1947-02-17.
- **Not on Spotify in a confirmable form:** the Victor Young "Stella" tracks on Spotify are on
  undated soundtrack compilations, so none was included.

### 11. Autumn Leaves — `earliest-known`, recorded "1947"
- **Earliest:** Cora Vaucaire, in French. Wikipedia says "1947 or 1948"; other sources say 1946 or
  1948. The catalog stores `1947`, and the note says "1947 or 1948".
- Background: Kosma's melody grew out of his ballet *Le Rendez-vous* (1945), and Yves Montand sang
  it in the film *Les Portes de la nuit* (premiered 1946-12-03). Juliette Gréco recorded it in
  1949. Montand's 1949 Columbia record was the big seller.
- The first recording in English was Jo Stafford's, **1950-02-07**; CJS calls it the "first
  English version".
- **Not included:** Vaucaire and Montand both recorded the song several times. The Spotify tracks
  sit on undated compilations, so we couldn't tell which recording each one is.

### 12. Star Dust — `documented`
- **First:** Hoagy Carmichael and His Pals, **1927-10-31**, Gennett Records, Richmond, Indiana. It
  was an up-tempo instrumental, still titled "Stardust".
- CJS states this explicitly, and JazzStandards.com agrees.
- **Not on Spotify:** the Carmichael "Stardust" tracks found are later vocal versions, from 1942
  onwards.

### 13. Willow Weep for Me — `earliest-known`, recorded `1932-10`
- **Earliest:** Ted Fio Rito and His Orchestra (Muzzy Marcellino, vocal), October 1932, Brunswick.
  The day is unknown.
- CJS and JazzStandards.com both describe it, but JazzStandards.com notes that Paul Whiteman, who
  bought the song from Ann Ronell, may have *performed* it first. Whiteman's record with Irene
  Taylor is from 1932-11-17.
- **Not on Spotify:** no Fio Rito recording was found.

### 14. What's New? — `documented`
- **First:** Bob Crosby and His Orchestra, as the instrumental **"I'm Free"**, **1938-10-19**.
- JazzStandards.com says the band recorded it the same month Bob Haggart wrote it, October 1938,
  and CJS gives the day. Johnny Burke's lyrics, and the new title, came in 1939.
- The verify script flags the title "I'm free" as a mismatch; it is listed in `KNOWN_OK` on
  purpose.

### 15. Honeysuckle Rose — `earliest-known`
- **Earliest dated:** McKinney's Cotton Pickers (Dave Wilborn, vocal), **1930-02-03**.
- CJS dates it. JazzStandards.com says the 1930–31 records didn't chart, and that Fletcher
  Henderson's recording of 1932-12-09 made the song a hit.
- **Unresolved:** one web search snippet claimed a Fats Waller Victor recording "released August
  2, 1929", but neither Wikipedia nor CJS mentions it.

### 16. Sweet Georgia Brown — `documented`
- **First:** Ben Bernie and His Hotel Roosevelt Orchestra, **1925-03-19**, Vocalion 15002.
- CJS names it as the first recording. The Spotify track is titled "(Vocalion 15002) [Recorded
  1925]".

### 17. Caravan — `documented`
- **First:** Barney Bigard and His Jazzopaters, **1936-12-19**, Los Angeles, Variety label. This
  was a small group from Ellington's band.
- CJS and JazzStandards.com agree. Ellington's full-orchestra version followed on 1937-05-14.

### 18. The Man I Love — `documented`
- **First:** Marion Harris, **1927-12-08**, Victor.
- CJS: "the first recording was made by Marion Harris on 8 December 1927 for the Victor label."
- **Conflict rejected:** a Spotify compilation labels a Paul Whiteman/Vaughn De Leath track
  "(Columbia 50068D) [Recorded 1927]". CJS dates Whiteman's recording to 1928-05-16, and Whiteman
  only joined Columbia in 1928, so the "1927" label looks wrong. That track was not used.

### 19. In a Sentimental Mood — `documented`
- **First:** Duke Ellington and His Orchestra, **1935-04-30**, Brunswick, with Otto Hardwick on
  alto.
- CJS and JazzStandards.com agree. The Spotify track comes from *The Duke: The Columbia Years
  1927–1962*, the album JazzStandards.com recommends for the 1935 version.

### 20. St. Louis Blues — `earliest-known`
- **Earliest dated:** Prince's Orchestra, **1916-01-03**.
- CJS lists it as the earliest entry without calling it the first. JazzStandards.com mentions
  Prince's 1916 chart record, and credits the Original Dixieland Jazz Band with the first *jazz*
  recording (CJS: 1921-05-25).
- Earlier recordings from 1914–15 may exist; we found none with a date.
- **Not on Spotify:** no Prince's Orchestra recording was found.

## Other date decisions

| Recording | Decision | Why |
|---|---|---|
| Bill Evans & Jim Hall, "My Funny Valentine" | `1962` | *Undercurrent* was recorded on 1962-04-24 and 1962-05-14. Wikipedia puts this track on April 24 and CJS on May 14. |
| Lee Konitz/Mehldau/Haden, "What Is This Thing Called Love?" | `1996` | AllMusic gives November 21–22, 1996; Wikipedia and a library catalog give December 1996. |
| Billie Holiday, "Yesterdays" | `1939-04-20` | JazzStandards.com lists the Commodore recording as 1944. CJS and the Commodore session (the one that produced "Strange Fruit") give 1939. |
| Jimmy Smith, "Lover Man" (*House Party*) | `1958-02-25` | JazzStandards.com says 1957. *House Party* combines sessions from August 1957 and February 1958, and CJS dates this track 1958-02-25. |
| Clifford Brown with Strings (3 tracks) | `1955-01` | The album was recorded over January 18–20, 1955, and track-level days vary between sources. |
| Coltrane, "What's New?" (*Ballads*) | `1962-09-18` | Several discographies agree. Sources disagree on the album's other tracks, but not this one. |
| Miles Davis, "'Round Midnight" (*'Round About Midnight*) | `1956-09-10` | Wikipedia and MusicBrainz agree. |
| Thelonious Monk, *Thelonious Himself* | `1957-04` | The album was recorded over several April 1957 sessions. |
| Dexter Gordon, *Homecoming* | `1976-12` | Recorded December 11–12, 1976. |
| Wes Montgomery, "What's New?" (*Smokin' at the Half Note*) | `1965-09-22`, Van Gelder Studio | This track comes from the album's studio side, not the live Half Note set. |

## Candidates left out

These versions were considered but left out, because no Spotify track could be matched to the
documented session with confidence:

- Louis Armstrong, "Body and Soul" (1930): track lengths don't fit a 1930 78.
- Art Tatum, "Willow Weep for Me" (1949): the only matches are the 1953–55 *Solo Masterpieces*
  or undated tracks.
- Gerry Mulligan Quartet with Chet Baker, "My Funny Valentine" (1952/1953): sources disagree on
  which session it was.
- Chet Baker, "I Can't Get Started" (1956): it sits on the *Young Chet* compilation, and the
  session is unclear.
- Thad Jones–Mel Lewis, "Willow Weep for Me": CJS's date (1966-02-07) is the band's Village
  Vanguard debut, while the Spotify track comes from the later studio album.
- Diana Krall, "Willow Weep for Me": the only Spotify version is from 2006, with no date to match.
- Lionel Hampton, "Stardust" (1947): the many live versions and compilations couldn't be matched.
- W. C. Handy's own "St. Louis Blues": he recorded it several times between 1917 and 1923, and the
  Spotify track is undated.
- Yves Montand and Cora Vaucaire, "Les feuilles mortes": several recordings each, on undated
  compilations.
- Linda Ronstadt, "What's New?" (1983): no exact session date was found.

## Top-up pass (Nov 2026)

### 3. Summertime — first recording changed
- The first recording is now Helen Jepson with Alexander Smallens conducting, Victor matrix CS-95465,
  recorded **1935-10-23** in New York with Gershwin as session supervisor (DAHR), issued on Victor 11881
  (*Highlights from Porgy and Bess*, album C-25; DAHR release date 1935-12-18). It is the earliest recording
  issued at the time. Abbie Mitchell's rehearsal take (1935-07-19) was first issued decades later, so it no
  longer carries `isFirstRecording`; it stays as an ordinary recording. Billie Holiday's Vocalion record
  (1936-07-10, DAHR master 19537) was the first jazz version, not the first record.
- DAHR pages could not be fetched (403); the Jepson date and issue were read from search-result snippets.

### 4. 'Round Midnight — citation
- `rm-monk-1957` (*Thelonious Himself*) now cites the album's Wikipedia article (recorded April 5 and 16, 1957)
  instead of the song article.

### Phase 2 (Spotify)
- #3 Summertime: added Helen Jepson (Victor 1935-10-23; Spotify "Lullaby: Summertime / Livin's Easy", credited Jepson and
  Smallens, 2:31, on *Gershwin: Porgy and Bess (Original Cast Recordings) (1935-1942)*; a compilation, but artist,
  conductor and length fit the Victor side) and flagged it `isFirstRecording`. Its date and issue rest on DAHR search
  snippets plus MusicBrainz, flagged in the data note.

## Doubts pass (Nov 2026)

- **MusicBrainz audit, #3 Summertime (Jepson):** the date (Victor matrix CS-95465, 1935-10-23) and the issue (Victor 11881) are both in DAHR search snippets (the DAHR pages return 403), so they do not rest on MusicBrainz alone. MusicBrainz (crowd-edited) only supports that the Jepson side was the first release of the song. Notes in the data reworded. Miles Davis 'Round Midnight 1956-09-10 is given by Wikipedia as well.
