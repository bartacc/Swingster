# Research notes: first recordings and recording dates (#291–#300)

These notes record how Swingster decides, for each tune in this batch, which recording was the
**first**, and how the dates in [`src/data/songs-291-300.ts`](../src/data/songs-291-300.ts) were
chosen. Written in November 2026.

**Status:** Spotify matching done on 2026-11-14 (see [Spotify matching](#spotify-matching)). The candidates
are listed under [Pending Spotify match](#pending-spotify-match).

## Method

| Source | Used for | Notes |
|---|---|---|
| JazzStandards.com page text (local copies) | Song history, credits, "Jazz History Notes", Listen and Compare list | Rarely gives session dates. |
| ClassicJazzStandards.com | Not used | None of these ten tunes has a CJS page (checked in the alphabetical index). |
| Wikipedia song and album articles | First recordings, album session dates | Some pages gave years only. |
| UCSB DAHR (via search-result snippets) | 78-rpm matrix dates | Direct fetches returned 403. |
| SecondHandSongs | Only snippets that appeared in search results | Site not fetched. |

Extended research (November 2026): sources were Wikipedia song and album articles (fetched for several song pages; album facts mostly read from search-result snippets and Wikipedia mirrors, flagged "snippet" in the rows), JazzStandards.com Listen and Compare lists, UCSB DAHR via search-result snippets only, jazzdisco.org (snippets), AllMusic, library catalog records, Presto, SecondHandSongs and MusicFactsDB snippets, Jazz Journal, Frémeaux, and a few blogs. No site answered 429 or 403 in this round; DAHR, SecondHandSongs and MusicBrainz were not fetched directly. A few rows rest on a single snippet and say so. Earlier first recordings were found for #292 (Hildegarde, 1941-02-02), #296 (Jimmy Dorsey, 1937-02-26) and possibly #299 (Jo Stafford, 1944-01-21, unverified label); the `firstRecording` entries in the data file have not been changed.

**Certainty labels:** `documented` = a source explicitly says it was the first recording;
`earliest-known` = earliest dated recording found. Dates are session dates, never release dates; where
only a release year or a JazzStandards.com year was available, the table says so.

## Per-song findings

### 291. Li’l Darlin’ — `earliest-known`
- **Earliest:** Count Basie and His Orchestra, **1957-10** (Capitol Studios, New York), *The Atomic Mr. Basie*
  (Roulette). The album article says October 21–22, 1957; the song article lists the track on October 21
  but prints the year as 1958 (an apparent error), so only the month is used.
- JazzStandards.com says the Basie band introduced the song. Lambert, Hendricks & Ross with Basie, May 26, 1958
  (Wikipedia, initially unissued), is a later vocal version.
- Barney Kessel, *Exploring the Scene!*: AllMusic gives Aug 30–Sep 1, 1960. Taft Jordan: the *Mood Indigo*
  compilation mixes a March 31, 1960 Swingville session (tracks 8–13) and a June 30, 1961 Moodsville session;
  which one holds this tune is unconfirmed.

### 292. My Ship — `earliest-known`
- **Earliest:** Gertrude Lawrence (Victor), **1941**, DAHR matrix BS-060682 (no date on the snippet). A cast-album
  site lists Feb 23, 1941, single source, not used.
- Jeri Southern: DAHR Decca matrix 100255, batch dated 7/6/1956 (Camarata orchestra). Miles Davis/Gil Evans:
  May 10, 1957, Columbia 30th Street (takes 6, 7, master 10), per a Miles Ahead session page.
- **Extended research:** DAHR snippets show earlier dated recordings: Hildegarde (Decca 68648) 1941-02-02, Sammy Kaye
  1941-02-03, Bob Chester 1941-02-04, all before Lawrence’s 1941-02-23. Catalog `firstRecording` should become Hildegarde.
- Sarah Vaughan (Mercury): 1956 per Cast Albums; Wikipedia says 1958 for the album; session date not found.

### 293. Airegin — `documented`
- **First:** Miles Davis Quintet (Rollins, Silver, Heath, Clarke), **1954-06-29**, Van Gelder Studio, Hackensack.
  Wikipedia: "first recorded in 1954 by the Miles Davis Quintet"; day from session listings.
- Later dates (Wikipedia): Davis *Cookin’* 1956; LHR *The Swingers!* 1958; Montgomery 1960 (sessions Jan 26 and 28,
  1960); Grant Green 1962 (unissued until 1980); Ferguson 1964; Stitt/Patterson 1969; Manhattan Transfer 1985.
- Art Pepper + Eleven: sessions March–May 1959 (mirrors say Mar 14/28, May 12; others Mar 12/24, May 12);
  which session holds Airegin unknown, so 1959 only.

### 294. Besame Mucho — `earliest-known`
- **Earliest:** Emilio Tuero, **1941**, Mexico (Victor/RCA); no session date found. JazzStandards.com also names
  Chela Campos for 1941.
- Jimmy Dorsey (Eberly/Kallen): **1943-10-07**, Los Angeles, Decca 18574, matrix L 3214 (DAHR, Wikipedia).
- Conniff: March 25, 1960 (Wikipedia). Edmond Hall (1944) and Artie Shaw Gramercy Five (early 1953) from
  JazzStandards.com, year only.

### 295. Deep Purple — `earliest-known`
- **Earliest:** Paul Whiteman Concert Orchestra, **1934-09-11**, New York, Victor 36131 (DAHR CS-84259);
  released Sept 26, 1934 (the date Wikipedia gives). Instrumental; the lyric was added 1938–39.
- Larry Clinton/Bea Wain: Dec 23, 1938; Crosby: Mar 22, 1939 (Wikipedia); Artie Shaw/Helen Forrest:
  **1939-03-12**, Bluebird B-10178 (DAHR); Art Tatum: **1939-04-12**, Decca 2456, DLA 1760 (DAHR).

### 296. All God’s Chillun Got Rhythm — `earliest-known`
- **Earliest:** Ivie Anderson and Her Boys from Dixie, **1937-06-08**, New York, Variety (DAHR M520). Ellington’s
  orchestra recorded vocal and instrumental versions the same day (JazzStandards.com); order unknown.
- **Extended research:** DAHR (snippet, single source) gives Jimmy Dorsey, Decca DLA 728, 1937-02-26, earlier than
  the June 8 session; catalog `firstRecording` should become Dorsey. Judy Garland: DLA 861, 1937-08-30 (DAHR snippet).
- Judy Garland (Decca 1937): date not found (see previous line). Brown/Roach *In Concert*: sources conflict (Aug 30/31, 1954
  or April 1954), so 1954. Getz *Award Winner*: 1957 per JazzStandards.com.

### 297. Whisper Not — `earliest-known`
- **Earliest documented:** Lee Morgan Sextet, **1956-12-02**, Van Gelder Studio (Wikipedia album article; Silver,
  Mobley, Chambers, Persip).
- Conflict: JazzStandards.com says Gillespie’s big band recorded it first in Nov 1956, but *Birks’ Works* is
  dated April 7–8, 1957 (Wikipedia). Wikipedia’s song article says sources split between Gillespie and Morgan.
- Thad Jones, *Mad Thad*: Dec 24, 1956 and Jan 6, 1957 sessions; this track likely Jan 6, 1957 (weak). Golson’s
  own *New York Scene*: 1957. Anita O’Day with the Three Sounds: Wikipedia 1962 (JazzStandards.com says 1958).

### 298. Close Your Eyes — `earliest-known`
- **Earliest:** Freddy Martin (Elmer Feldkamp, vocal), **1933**, Brunswick (Wikipedia); JazzStandards.com says
  Ray Noble first recorded it in 1933. No exact dates found; order unknown.
- Lee Konitz trio (Rowles, Vinnegar, Manne): 1956 (JazzStandards.com); one search placed that trio date
  Dec 21, 1956 but did not tie this track to it. Ella Fitzgerald 1957 (Wikipedia).

### 299. Long Ago (and Far Away) — `earliest-known`
- **Earliest:** Helen Forrest and Dick Haymes, **1944-01-27**, Decca 23317, matrix 71714 (DAHR).
- **Extended research:** two search snippets (SecondHandSongs, 45worlds) date a Jo Stafford/Paul Weston recording
  1944-01-21, six days before Forrest/Haymes; the label is unclear (Capitol vs Columbia), so unverified.
- Crosby: May 3, 1944 (Wikipedia). Chet Baker *Sings and Plays* 1955; Ammons/Stitt 1962 (Wikipedia).
  Howard Rumsey: "original recording 1955" (JazzStandards.com).

### 300. I Fall in Love Too Easily — `earliest-known`
- **Earliest:** Frank Sinatra (Stordahl), **1944-12-01**, New York, Columbia (Wikipedia, SecondHandSongs).
  MusicBrainz and another database list Sept 4–5, 1944 sessions (probably film soundtrack); unconfirmed.
- Chet Baker: Feb 15, 1954, Capitol (one listing; Wikipedia’s Chet Baker Sings article may conflict). Bill Evans
  *Moon Beams*: May 17–June 2, 1962. Miles Davis *Seven Steps to Heaven*: April 16–17 (Los Angeles) and
  May 14, 1963 (New York); track session unknown.

## Pending Spotify match

Key personnel and album only where a source was read. "Partial" marks dates only partly confirmed.

### 291. Li’l Darlin’
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Count Basie (FIRST)** | Hefti arr.; Thad Jones, Joe Newman, Frank Foster, Marshal Royal, Freddie Green, Sonny Payne | 1957-10 (21–22) | Wikipedia | Roulette 1958 | The Atomic Mr. Basie | ~5:00 | Big band |
| Red Garland (live, Prelude Club, NYC) | Jimmy Rowser bass, Specs Wright drums | 1959-10-02 | Wikipedia, https://en.wikipedia.org/wiki/Lil%27_Darlin%27 (the album article; via search snippet) | Status ST 8314 | Lil’ Darlin’ (Red Garland; the same night is also on Red Garland at the Prelude) | 10:07 | Hard bop piano trio |
| Barney Kessel (Poll Winners) | Shelly Manne drums, Ray Brown bass | 1960-08-30 / 08-31 / 09-01 | Wikipedia, https://en.wikipedia.org/wiki/Exploring_the_Scene! (via search snippet; Contemporary Studio, Los Angeles) | Contemporary 1960 | The Poll Winners: Exploring the Scene! | 5:28 (Wikipedia; Jazz Music Archives says 5:26) | Guitar trio |
| Taft Jordan | Hilton Jefferson, Al Sears | 1960 (partial; date unconfirmed: the Mood Indigo compilation mixes March 1960 and June 1961 sessions) | Search | Swingville | Mood Indigo | ~5:00 | Swing |
| Joe Newman with Frank Foster | Tommy Flanagan piano (album personnel; Eddie Jones/Wendell Marshall bass, Oliver Jackson/Bill English drums on the album) | 1961-03-17 | Wikipedia and AllMusic, https://en.wikipedia.org/wiki/Good_%27n%27_Groovy (via search snippet; one Wikipedia mirror says 1960-03-17, so conflict on the year in mirrors) | Swingville SVLP 2019, 1961 | Good ’n’ Groovy | | Mainstream |
| Mark Murphy | Clark Terry, Joe Wilder, Ernie Royal trumpets; Jimmy Cleveland, Urbie Green trombones; Wynton Kelly piano; Barry Galbraith guitar; George Duvivier bass; Jimmy Cobb drums (AllAboutJazz list for this track; sources conflict on album lineup) | 1961-09 / 1961-10 (New York) | Wikipedia, https://en.wikipedia.org/wiki/Rah_(Mark_Murphy_album) (via search snippet) | Riverside 1961 | Rah! | 5:01 | Vocal jazz (Jon Hendricks lyric) |
| Ray Charles (live, Newport Jazz Festival) | Ray Charles Septet | 1960-07-02 | Frémeaux listing, https://www.fremeaux.com/en/1412-ray-charles-live-at-newport-1960-3561302564326-fa5643.html; ArtsJournal, https://artsjournal.com/aboutlastnight/2019/11/replay-ray-charles-plays-lil-darlin.html (snippets) | Not an Atlantic issue; first issue year not read (Frémeaux 2-CD “Live at Newport 1960”) | Live at Newport 1960 (Frémeaux; Spotify availability unknown) | 6:27 | Live soul jazz |
| Mel Tormé / Marty Paich (as “Don’t Dream of Anybody But Me”, Bart Howard lyric) | Marty Paich arr., Art Pepper reeds, Jack Sheldon trumpet | 1959 (year only: sources disagree whether sessions were April 23/28/29 or spanned April–August) | Wikipedia, https://en.wikipedia.org/wiki/Back_in_Town_(Mel_Torm%C3%A9_album) (snippet) | Verve 1959 | Back in Town | ~2:43 | Vocal jazz |
| Bobby Darin (as “Don’t Dream of Anybody But Me”) | Richard Wess arr. | released 1960-01 (session date not found) | Wikipedia, https://en.wikipedia.org/wiki/This_Is_Darin (snippet) | Atco, January 1960 (original issue) | This Is Darin | 4:08 | Pop vocal |
| Kurt Elling | | 2001-01-29 (track date from Presto listing only, https://www.prestomusic.com:443/jazz/products/8834157--flirting-with-twilight; album session range 2001-01-29 / 02-01 per AllMusic and Wikipedia; Capitol Studios, Hollywood) | Presto, AllMusic, Wikipedia | Blue Note 2001 | Flirting with Twilight | | Vocal jazz |
| Hendricks & Company (Jon Hendricks lyric) | Jon, Judith and Michele Hendricks, Leslie Dorsey, Bob Gurland vocals; Jimmy Smith / David Hazeltine piano; Marvin “Smitty” Smith drums | 1981-09 or 1981-11 (track A5, Russian Hill Recording, San Francisco; discography note via search, not read in full) | Jazz Music Archives, https://jazzmusicarchives.com/album/jon-hendricks/love (snippet) | Muse MR 5258, 1982 | Love | | Vocalese |
| Joe Pass (live, Villingen) | | 1970-06 | Radio Swiss Jazz database via search snippet, https://www.radioswissjazz.ch/en/music-database/title/126689c7fe150b5fc61bb35377b518c2bd9de (snippet; details unconfirmed) | | Jazz-Club: Guitar (compilation; not verified on Spotify) | | Guitar |
| New York Allstars (Randy Sandke and others) | | 1996-11-11 | Wikipedia, https://en.wikipedia.org/wiki/Li%27l_Darlin%27 (song article, recordings list) | label not read | Swingin’ the Blues: Count Basie Remembered, Vol. 2 | | Mainstream tribute |
| Lambert, Hendricks & Ross with Count Basie | | 1958-05-26 | Wikipedia, https://en.wikipedia.org/wiki/Li%27l_Darlin%27 (initially unissued; later issue not read) | unissued at the time | unknown | | Vocalese |

Dated candidates: 12 with a date (Mark Murphy 1961, Kessel, Garland, Newman, Charles, Tormé, Darin released-1960, Elling, Hendricks & Co, Pass, New York Allstars, LHR, plus Basie). Update: Wikipedia’s song article prints Basie’s date as 21 October 1958 (an apparent year error; the album article says October 21–22, 1957).

### 292. My Ship
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Hildegarde (FIRST, new earliest found)** | Harry Sosnik orch.; Hildegarde vocal and piano | 1941-02-02 (New York, Decca matrix 68648, take A, master) | DAHR via search snippet, https://adp.library.ucsb.edu/index.php/matrix/refer/2000296761 (snippet) | Decca 23208 (album A-208), also Brunswick UK 03513 | Hildegarde compilations / Lady in the Dark songs (not verified on Spotify) | | Cabaret vocal |
| Sammy Kaye (Swing and Sway), Arthur Wright vocal | | 1941-02-03 (New York, Victor BS-060461, take 1) | DAHR via snippet, https://adp.library.ucsb.edu/index.php/matrix/refer/200048661 (snippet) | Victor 27339 (released 1941-02-21) | Sammy Kaye compilations | | Dance band |
| Bob Chester Orchestra, Betty Bradley vocal | | 1941-02-04 (New York, Victor BS-060615, take 1) | DAHR via snippet, https://adp.library.ucsb.edu/index.php/matrix/refer/200048692 (snippet) | Bluebird B-11043 | Bob Chester compilations | | Dance band |
| Gertrude Lawrence (originally marked FIRST) | Sydney Green arrangement | 1941-02-23 (New York, Victor BS-060682, take 2, master) | DAHR via snippet, https://adp.library.ucsb.edu/index.php/matrix/refer/200048756 (snippet) | Victor 27330 (released 1941-03); also album P-60 | Lady in the Dark (1941 cast) | ~3:00 | Show tune |
| Jeri Southern | Camarata orch. | 1956-07-06 (batch date) | DAHR | Decca DL-8394 | The Very Thought of You | ~3:00 | Vocal |
| Sarah Vaughan | Hal Mooney orch., Jimmy Jones piano | 1957-03-20 (read from an Archive.org discography PDF snippet; layout ambiguous) | https://archive.org/download/cd_the-complete-sarah-vaughan-on-mercury-vol._sarah-vaughan-sarah-vaughan-billy-eckstin/cd_the-complete-sarah-vaughan-on-mercury-vol._sarah-vaughan-sarah-vaughan-billy-eckstin.pdf (snippet; earlier note said 1956/1958, conflict) | Mercury | The Complete Sarah Vaughan on Mercury Vol. 2 (Lyreka listing; Sings Broadway track not confirmed) | | Vocal jazz |
| Miles Davis / Gil Evans | Gil Evans arr. | 1957-05-10 | plosin.com Miles Ahead session page, https://www.plosin.com/MilesAhead/Sessions.aspx?s=570510 (snippet); Wikipedia lists album sessions May 6, 10, 23, 27 and Aug 22, 1957 | Columbia 1957 | Miles Ahead | ~4:30 | Cool/orchestral |
| Rahsaan Roland Kirk | | 1964 (JazzStandards.com; date unconfirmed) | | Mercury | Rahsaan: Complete Mercury Recordings | | Hard bop/flute |
| Johnny Hartman | Hank Jones piano (per album; track personnel not read) | 1964-09-24 (tracks 6–11; album sessions Sept 22 and 24, 1964) | Library catalog and Wikipedia mirror via snippet, https://en.wikipedia.org/wiki/The_Voice_That_Is! (retailer listings say August 1964: conflict on the month; Sept 22/24 is from catalog plus Wikipedia) | Impulse 1964 | The Voice That Is! | ~4:00 | Vocal |
| Cal Tjader | Oliver Nelson arr. | 1966-02-11 (album sessions Feb 9, 10, 11, 1966, Van Gelder Studio) | Wikipedia, https://en.wikipedia.org/wiki/Soul_Burst (track-to-day mapping read from a mirror via snippet) | Verve 1966 | Soul Burst | | Latin jazz |
| June Christy | | date unconfirmed (Wikipedia: Ballads for Night People 1959; SecondHandSongs: Feb 1960; Presto: 1960-09-10; conflict) | https://en.wikipedia.org/wiki/Ballads_for_Night_People | Capitol | Ballads for Night People | | Vocal |

Findings: **Earlier first recording found.** Hildegarde, Decca 68648, **1941-02-02** (DAHR snippet), precedes Sammy Kaye (02-03), Bob Chester (02-04) and Gertrude Lawrence (1941-02-23, DAHR). The catalog’s `firstRecording` should change from Lawrence 1941 to Hildegarde 1941-02-02 (earliest-known). The January 23 stage opening may have had earlier radio or cast recordings; none found. Danny Kaye’s Columbia sides (Feb/March 1941, per search snippet) were not dated. Phineas Newborn’s “My Ship” (jazzdisco: Stockholm 1958-09-22 versus Rome 1958-05-28) conflicts, so not added.

### 293. Airegin
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Miles Davis Quintet (FIRST)** | Rollins, Silver, Heath, Clarke | 1954-06-29 | Wikipedia/session list | Prestige 10" | Bags’ Groove | ~4:15 | Hard bop |
| Miles Davis Quintet | Coltrane tenor, Red Garland piano, Paul Chambers bass, Philly Joe Jones drums | 1956-10-26 (Van Gelder Studio, Hackensack) | Wikipedia, https://en.wikipedia.org/wiki/Cookin%27_with_the_Miles_Davis_Quintet (via search snippet) | Prestige PRLP 7094, 1957 | Cookin’ with the Miles Davis Quintet | ~4:20 | Hard bop |
| Phil Woods / Gene Quill | Gene Quill alto, George Syran piano, Nick Stabulas drums | 1957-03-29 (Van Gelder Studio, Hackensack) | jazzdisco.org Phil Woods discography via snippet, https://www.jazzdisco.org/phil-woods/catalog (snippet) | Prestige PRLP 7115 (Phil & Quill with Prestige), 1957 | Phil & Quill with Prestige | | Bebop alto |
| Lambert, Hendricks & Ross | Jon Hendricks lyric; Zoot Sims, Russ Freeman / Jim Hall guitar credits vary | released 1959 (World Pacific WP-1264, original issue); session date in conflict: Crescendo, LA, 1959-03-21 / 03-24 (Pacific Jazz discography) versus 1958-10-01 (Elvin Jones discography, with caution) | jazzdisco.org Pacific Jazz 1959-1960 session index, https://www.jazzdisco.org/pacific-jazz-records/discography-1959-1960/session-index (snippet) | World Pacific 1959 (the earlier “Columbia 1958” label was wrong) | The Swingers! | | Vocalese |
| Art Pepper + Eleven | Marty Paich arr. | 1959 (year only: mirrors disagree on days: Mar 12/14, 24/28, May 12) | Wikipedia | Contemporary | Modern Jazz Classics (Art Pepper + Eleven) | | West Coast |
| Wes Montgomery | Percy Heath | 1960-01 (26, 28) | Wikipedia album article | Riverside | The Incredible Jazz Guitar of Wes Montgomery | ~4:20 | Hard bop guitar |
| Grant Green | Sonny Clark piano, Sam Jones bass, Art Blakey drums | 1962-01-13 (Van Gelder Studio, Englewood Cliffs) | Wikipedia (mirror via snippet), https://en.wikipedia.org/wiki/Nigeria_(Grant_Green_album) | Blue Note LT-1032, 1980 | Nigeria | | Hard bop |
| Maynard Ferguson | Lanny Morgan alto | 1964-09-15 / 09-16 | AllMusic via snippet, https://www.allmusic.com/album/color-him-wild-mw0000877544 (Wikipedia says 1964) | Mainstream 56031 (released 1964/65; Dues reissue later) | Color Him Wild | 4:20 | Big band |
| Don Patterson with Sonny Stitt | Charles McPherson alto, Pat Martino guitar, Billy James drums | 1968-09-24 (New York; released 1969; the earlier “1969” was the release year) | Wikipedia, https://en.wikipedia.org/wiki/Funk_You! (snippet) | Prestige PR 7613, 1969 | Funk You! | 4:31 | Soul jazz organ |
| Manhattan Transfer | Jon Hendricks lyric | 1985 (year only) | Wikipedia | Atlantic | Vocalese | | Vocal |

### 294. Besame Mucho
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Emilio Tuero (FIRST)** | | 1941 (year only) | JazzStandards.com | Victor Mexico | compilations | ~3:00 | Bolero |
| Jimmy Dorsey | Bob Eberly, Kitty Kallen | 1943-10-07 | DAHR | Decca 18574 | Jimmy Dorsey compilations | ~3:00 | Big band |
| Charlie Spivak (live, Hollywood Palladium) | | 1943 (June/July, from the track title in JazzStandards.com’s list; no other source read) | JazzStandards.com, https://www.jazzstandards.com/compositions-2/besamemucho.htm | broadcast/transcription | Charlie Spivak compilation (not verified) | | Big band |
| Edmond Hall | | 1944 (year only) | JazzStandards.com | Associated Transcriptions | From Swing to Bebop | | Swing |
| Andy Russell | | 1944 (year only; session date not found; Capitol 149, released March 1944 per a 78 listing) | Wikipedia, https://en.wikipedia.org/wiki/B%C3%A9same_Mucho (1944, Capitol 78 rpm) | Capitol 149, 1944 | Andy Russell compilations | | Pop vocal |
| Artie Shaw Gramercy Five | Tal Farlow guitar, Joe Roland vibes, Hank Jones piano, Tommy Potter bass, Irv Kluger drums | 1953-09 (Bell 1023; JazzStandards.com says “early 1953”: conflict, so 1953 only) | 78rpm blog, https://78rpmblog.blogspot.com/2017/02 (snippet) | Bell 1023 (78) | The Last Recordings Vol. 1 / compilations (a MusicWeb review dates a Nimbus issue’s Besame Mucho to Feb-Mar 1954: conflict) | | Swing |
| Ray Conniff | | 1960-03-25 | Wikipedia | Columbia, issued 1960-08-08 | Say It with Music (A Touch of Latin) | | Easy listening |
| Wes Montgomery | Mel Rhyne organ (not read; check), album trio | 1963-04-22 (Plaza Sound Studios, NYC) | Wikipedia, https://en.wikipedia.org/wiki/Boss_Guitar (snippet) | Riverside, July 1963 | Boss Guitar | | Hard bop guitar |
| Art Pepper (live, Tokyo) | George Cables piano, Tony Dumas bass, Billy Higgins drums | 1979-07-16 / 07-23 (Shiba Yubin Chokin Hall) | Wikipedia, https://en.wikipedia.org/wiki/Besame_Mucho_(album) (snippet) | JVC 1981 (Japan), later Galaxy | Besame Mucho (Live in Tokyo ’79) | 9:11 (2004 JVC CD; Jazz Music Archives says 8:40) | Modern jazz |
| Cal Tjader with Carmen McRae | | released 1982-01 (Concord Jazz, original issue); session date not found | Wikipedia (Heat Wave album) via snippet, https://worddisk.com/wiki/Heat_Wave_(Cal_Tjader_and_Carmen_McRae_album) | Concord Jazz 1982 | Heat Wave | | Latin jazz vocal |
| Diana Krall (live, Paris Olympia) | | 2001-11-29 to 2001-12-02 (album range; the track’s presence on the album rests on one wiki page) | Wikipedia mirror via snippet | Verve, 2002-10-01 | Live in Paris | 6:40 (one source) | Vocal jazz |

Dated candidates: 12. JazzStandards.com’s own list also names Dexter Gordon, Gonzalo Rubalcaba and a Louis Hayes Quartet with Joe Farrell version, but no dated album source was found (Gordon: only a 2010 release year; Hayes/Farrell: 1980s per a Dusty Groove listing).

### 295. Deep Purple
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Paul Whiteman Concert Orch. (FIRST)** | | 1934-09-11 | DAHR | Victor 36131 | Whiteman compilations | ~3:20 | Dance band |
| Larry Clinton / Bea Wain | | 1938-12-23 | Wikipedia | Victor | | ~3:00 | Swing |
| Artie Shaw / Helen Forrest | | 1939-03-12 | DAHR | Bluebird B-10178 | Begin the Beguine | ~3:15 | Swing |
| Art Tatum | solo | 1939-04-12 | DAHR | Decca 2456 | Complete American Decca | ~2:50 | Piano |
| Bing Crosby | Matty Malneck orch. | 1939-03-22 | Wikipedia | Decca | | ~3:00 | Pop vocal |
| Claude Thornhill | | session date not found (date unconfirmed; a search for a dated entry found nothing) | | | 1949–1953 Performances | | Cool |
| Harry James | | 1951 (year only) | Wikipedia, https://en.wikipedia.org/wiki/Deep_Purple_(song) | Columbia | Your Dance Date with Harry James and His Orchestra | | Big band |
| Earl Bostic | | 1953 (year only) | Wikipedia, https://en.wikipedia.org/wiki/Deep_Purple_(song) | King (not stated) | The Best of Earl Bostic (1963 LP; original issue not read) | | R&B/jazz alto |
| Sun Ra with Stuff Smith | | 1953 (year only) | Wikipedia, https://en.wikipedia.org/wiki/Deep_Purple_(song) | not stated | Deep Purple (Sun Ra) | | Avant-garde/swing |
| The Dominoes (Eugene Mumford vocal) | | 1957 (year only) | Wikipedia, https://en.wikipedia.org/wiki/Deep_Purple_(song) | not stated | Billy Ward and the Dominoes compilations | | Doo wop |
| Ralph Marterie | | 1959 (year only) | Wikipedia, https://en.wikipedia.org/wiki/Deep_Purple_(song) | Wing | Marvelous Marterie | | Big band |
| Earl Grant (organ) | | 1961-04-11 (Los Angeles, Decca matrix L 12456) | DAHR via snippet, https://adp.library.ucsb.edu/index.php/matrix/refer/2000342897 (snippet) | Decca | Earl Grant compilations (not verified) | | Organ pop-jazz |
| Carol Sloane | Bill Finegan arr., octet | 1961-11 / 1961-12 (30th Street Studio; released May 1962; one blog says 1962: conflict, Wikipedia gives Nov-Dec 1961) | Wikipedia, https://en.wikipedia.org/wiki/Out_of_the_Blue_(Carol_Sloane_album) (snippet) | Columbia, May 1962 | Out of the Blue | 3:10 | Vocal jazz |

Dated candidates: 12 (the original five plus seven above). Not added for lack of a dated source: Jimmy Dorsey, Guy Lombardo and Glenn Miller (1939; JazzStandards.com lists chart years only), Peggy Lee, Chet Baker (live), Benny Carter Swing Quartet, Roberta Gambarini, Eden Atwood, Diane Schuur.

### 296. All God’s Chillun Got Rhythm
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Jimmy Dorsey Orchestra (new earliest found)** | | 1937-02-26 (Los Angeles, Decca DLA 728, take A) | DAHR via snippet, https://adp.library.ucsb.edu/index.php/matrix/refer/2000267151 (snippet; single source) | Brunswick (UK) 02423; US Decca issue not read | Jimmy Dorsey compilations (not verified) | | Swing |
| Ivie Anderson & Boys from Dixie (was FIRST) | Ellington, Cootie Williams, Rex Stewart (FITT collection) | 1937-06-08 (New York, Master matrix M520) | DAHR, https://adp.library.ucsb.edu/index.php/matrix/refer/2000668042 | Variety VA 591 | Ivie & Duke, Vol. 2 | ~2:25 | Swing |
| Duke Ellington (instrumental) | Hodges, Stewart, Nanton, Carney | 1937-06-08 (New York, Master matrix M519, issued Brunswick m8001; M519 precedes M520) | DAHR via snippet, https://adp.library.ucsb.edu/index.php/matrix/refer/2000668041 (snippet) | Master Records / Brunswick | Duke Ellington 1937, Vol. 2 | ~2:40 | Swing |
| Bunny Berigan Orchestra, Ruth Bradley vocal | | 1937-06-18 (New York, Victor BS-010597) | DAHR via snippet, https://adp.library.ucsb.edu/index.php/matrix/refer/200027909 (snippet) | Victor | Bunny Berigan compilations | | Swing |
| Judy Garland | | 1937-08-30 (Decca DLA 861) | DAHR via snippet, https://adp.library.ucsb.edu/index.php/matrix/refer/2000267284 (snippet) | Decca 1432 (Sept 1937) | The Complete Decca Masters | | Pop |
| Clifford Brown / Max Roach (live) | Teddy Edwards tenor, Carl Perkins piano, George Bledsoe bass | 1954 (year only: sources conflict on the day) | search snippets, https://www.freshsoundrecords.com/max-roach-clifford-brown-quintet-albums/3790-the-historic-california-concerts-1954-digipack-edition.html | GNP Crescendo 1955/56 | In Concert / The Historic California Concerts 1954 | 6:18 (Fresh Sounds) | Hard bop |
| Stan Getz | Lou Levy piano, Leroy Vinnegar bass, Stan Levey drums | 1957-08-02 (Capitol Studios, Hollywood; track appears as non-LP bonus cut on some listings) | library catalog and Jazzwise via snippet, https://jazzwise.com/review/stan-getz-award-winner (Wikipedia gives only August 1957) | Verve 1958 | Award Winner: Stan Getz | 7:42 (reissue listing) | Cool |
| Sonny Stitt / Bud Powell / J.J. Johnson | Stitt tenor, Powell piano | 1949-12-11 per MusicFactsDB; another listing says 1950; album sessions Oct 17 and Dec 11, 1949 and Jan 26, 1950: conflict, track date unconfirmed | https://musicfactsdb.com/Recording/Index/11620168 (snippet) | Prestige PRLP 7024 (1956) | Sonny Stitt / Bud Powell / J.J. Johnson | | Bebop |
| Tony Bennett | | 1998-06 | Blogging Tony Bennett discography, https://discography.bloggingtonybennett.com/song/all-gods-chillun-got-rhythm (snippet; label assumed Columbia) | 1998 | The Playground | | Vocal |
| Art Tatum | | date not found (date unconfirmed) | | | Gene Norman Presents Art Tatum | | Piano |

Findings: **Earlier first recording found.** Jimmy Dorsey, Decca DLA 728, **1937-02-26** (DAHR snippet, one source), earlier than Ivie Anderson / Ellington (1937-06-08). The catalog’s `firstRecording` should change from Ivie Anderson to Jimmy Dorsey, 1937-02-26 (earliest-known). Also, within the June 8 session, Ellington’s instrumental is matrix M519 and the Anderson vocal M520, so the instrumental was probably cut first. Dated candidates: 10.

### 297. Whisper Not
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Lee Morgan (FIRST found)** | Mobley, Silver, Chambers, Persip | 1956-12-02 | Wikipedia | Blue Note 1541 | Lee Morgan Sextet, Vol. 2 | ~7:20 | Hard bop |
| Thad Jones | Henry Coker, Frank Wess | 1957-01-06 (partial) | Search | Period | Mad Thad | | Hard bop |
| Dizzy Gillespie big band | Golson, Ernie Henry, Wynton Kelly | 1957-04-07/08 | Wikipedia | Verve | Birks’ Works | | Big band |
| Benny Golson (with Art Farmer) | Art Farmer trumpet, Wynton Kelly piano, Paul Chambers bass, Charlie Persip drums | 1957-10-14 (likely; album sessions Oct 14 and 17, 1957; blog session log puts track 2 on Oct 14) | Wikipedia, https://en.wikipedia.org/wiki/Benny_Golson%27s_New_York_Scene (album dates; track day from a blog via snippet) | Contemporary / Riverside (release year conflicts: 1958 vs January 1959) | Benny Golson’s New York Scene | | Hard bop |
| Wynton Kelly trio | Kenny Burrell guitar, Paul Chambers bass, Philly Joe Jones drums | 1958-01-31 (Metropolitan Studios, NYC) | Wikipedia, https://en.wikipedia.org/wiki/Piano_(Wynton_Kelly_album) and jazzdisco.org Riverside 1958, https://www.jazzdisco.org/riverside-records/discography-1958/ (snippets) | Riverside 1958 | Piano (reissued as Whisper Not) | | Hard bop |
| Shelly Manne and His Men (live, Black Hawk) | Joe Gordon trumpet, Richie Kamuca tenor, Victor Feldman piano, Monty Budwig bass | 1959-09-22 to 09-24 (San Francisco) | Wikipedia, https://en.wikipedia.org/wiki/At_the_Black_Hawk_3 (snippet) | Contemporary 1960 | At the Black Hawk, Vol. 3 | | West Coast / hard bop |
| Anita O’Day / Three Sounds (Roy Eldridge on this track per a review) | | 1962-10-12 to 10-15 (album sessions; Englewood Cliffs / New York, sources differ on place) | Wikipedia, https://en.wikipedia.org/wiki/Anita_O%27Day_%26_the_Three_Sounds (snippet; track day not found) | Verve 1962/63 (Wikipedia 1963) | Anita O’Day and the Three Sounds | | Vocal |
| Ella Fitzgerald | Marty Paich orch.; Harry Edison, Jimmy Rowles, Louie Bellson (tracks 3-6), others on the rest | 1966-07-20 (United Western Recorders, Hollywood; jazzdisco Verve 1966 index lists the same date) | Wikipedia, https://en.wikipedia.org/wiki/Whisper_Not_(Ella_Fitzgerald_album) (snippet) | Verve V6-4071, 1966/67 | Whisper Not | | Vocal jazz |
| Keith Jarrett Trio (live, Paris) | Gary Peacock bass, Jack DeJohnette drums | 1999-07-05 (Palais des Congres) | Wikipedia, https://en.wikipedia.org/wiki/Whisper_Not_(Keith_Jarrett_album); ECM Reviews | ECM, October 1999 | Whisper Not | | Piano trio |

Dated candidates: 9 (Thad Jones’s date remains weak: sessions Dec 24, 1956 and Jan 6, 1957, track day unconfirmed).

### 298. Close Your Eyes
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Freddy Martin (FIRST found)** | Elmer Feldkamp | 1933 (year only) | Wikipedia | Brunswick | | ~3:00 | Dance band |
| Ray Noble | | 1933 (year only) | JazzStandards.com | | | | Dance band |
| Eddy Duchin Orchestra, Lew Sherwood vocal | | 1933-08-08 (New York, Studio 2, Victor BS-77438) | DAHR via snippet, https://adp.library.ucsb.edu/index.php/matrix/refer/800042436 (snippet) | Victor 24376 | Eddy Duchin compilations | | Dance band |
| Lee Konitz | Jimmy Rowles piano, Leroy Vinnegar bass, Shelly Manne drums; Konitz alto and tenor | 1956-12-21 (Los Angeles) | Jazz Journal review of The Complete 1956 Quartets, https://jazzjournal.co.uk/2022/09/15/lee-konitz-the-complete-1956-quartets/ (snippet; original issue not identified: the tracks came out on Atlantic, possibly Worth While, 1972) | Atlantic | Worth While / The Complete 1956 Quartets | | Cool |
| Ella Fitzgerald | | 1957 (partial; Wikipedia gives year only) | Wikipedia | Verve | Like Someone in Love | | Vocal |
| Coleman Hawkins / Milt Jackson | Tommy Flanagan piano, Kenny Burrell guitar, Eddie Jones bass, Connie Kay drums | 1958-09-12 (New York) | Wikipedia, https://en.wikipedia.org/wiki/Bean_Bags (snippet) | Atlantic (Wikipedia 1959; one mirror says April 1960) | Bean Bags (earlier note said Impulse: wrong, it is Atlantic) | ~7:00 | Mainstream |
| Art Blakey Jazz Messengers (live, Birdland) | Lee Morgan trumpet, Hank Mobley tenor, Bobby Timmons piano, Jymie Merritt bass | 1959-04-15 | Wikipedia, https://en.wikipedia.org/wiki/At_the_Jazz_Corner_of_the_World (snippet) | Blue Note 1959 | At the Jazz Corner of the World | 10:58 | Hard bop |
| Gene Ammons | Tommy Flanagan piano, Doug Watkins bass, Art Taylor drums, Ray Barretto congas | 1960-06-16 (Van Gelder Studio, Englewood Cliffs) | Wikipedia (Boss Tenor) via snippet and library catalogs | Prestige PRLP 7180, 1960 | Boss Tenor | 3:46 (Wikipedia mirror; NYPL 3:44) | Soul jazz |
| Kurt Elling | | 1994-02-14 to 1994-11-02 (Tone Zone Recording, Chicago; album sessions Feb 14-17, Aug 28, Sept 28, Oct 20, Nov 2; the earlier “1995” is the release year) | Wikipedia and AllMusic via snippet, https://www.wikipedia.org/wiki/Close_Your_Eyes_(Kurt_Elling_album) | Blue Note 1995 | Close Your Eyes | | Vocal |

Dated candidates: 9 (Freddy Martin and Ray Noble are year-only). Not added for lack of a dated source: Ruth Etting and Al Bowlly (1933), Doris Day (Day by Night, 1957), Oscar Peterson (1959), Dick Hyman, Keith Jarrett, Stacey Kent.

### 299. Long Ago (and Far Away)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Helen Forrest & Dick Haymes (FIRST found)** | Camarata orch. | 1944-01-27 | DAHR | Decca 23317 | compilations | ~3:00 | Pop/swing |
| Jo Stafford | Paul Weston orch. | 1944-01-21 (SecondHandSongs and a 45worlds 78 listing, both via snippets; the 45worlds entry names a Columbia Cover Girl release, one Wikipedia mirror says Capitol 153: label conflict, so Capitol session not verified) | SecondHandSongs, https://secondhandsongs.com/performance/1426430; 45worlds, https://mail.45worlds.com/78rpm/record/nc787800us (snippets) | Capitol 153 (per one mirror) | Capitol Collectors Series | | Vocal |
| Perry Como | | 1944-02-08 (New York, Victor D4VB-0031) | DAHR via snippet, https://adp.library.ucsb.edu/index.php/matrix/refer/300001163 (snippet) | Victor 20-1569 | Perry Como compilations | | Pop vocal |
| Guy Lombardo and His Royal Canadians | | 1944-03-10 (New York, Decca 71853, take A) | DAHR via snippet, https://adp.library.ucsb.edu/index.php/matrix/refer/2000300070 (snippet) | Decca 25044 | Guy Lombardo compilations | | Dance band |
| Bing Crosby | | 1944-05-03 (Los Angeles, Decca L 3409) | Wikipedia; DAHR, https://adp.library.ucsb.edu/index.php/matrix/refer/2000269832 | Decca 18608 | Bing Crosby compilations | ~3:00 | Pop vocal |
| Johnny Hartman | Rudy Traylor orch. | 1959-03 (SecondHandSongs listing via snippet only; unconfirmed) | SecondHandSongs, https://secondhandsongs.com/release/45356 (snippet) | | Johnny Hartman compilations (not verified) | | Vocal |
| Howard Rumsey Lighthouse All-Stars | Bud Shank, Conte Candoli | 1955 (year only: JazzStandards.com “original recording 1955”) | JazzStandards.com | Contemporary | Lighthouse All-Stars Vol. 6 | | West Coast |
| Chet Baker | Carson Smith bass (inferred from listing) | 1955-03-07 (Capitol Studios, Los Angeles; other tracks Feb 28) | Wikipedia, https://en.wikipedia.org/wiki/Chet_Baker_Sings_and_Plays (snippet) | Pacific Jazz PJ 1202, 1955 | Chet Baker Sings and Plays | 3:57 | Cool vocal |
| Benny Carter / Oscar Peterson | Buddy Rich (not confirmed) | date not found (Cosmopolite sessions Dec 4, 1952, Dec 31, 1953, Jan 4, 1954; track not tied to a day; date unconfirmed) | https://en.wikipedia.org/wiki/Cosmopolite_(album) | Norgran 1956 | Cosmopolite | | Swing/mainstream |
| Gene Ammons / Sonny Stitt | Don Patterson organ, Paul Weeden guitar, Billy James drums | 1962-02-18 (Wikipedia; AllMusic says Englewood Cliffs, Fresh Sounds says NYC) | Wikipedia, https://en.wikipedia.org/wiki/Boss_Tenors_in_Orbit! (snippet) | Verve V6-8468, 1962 | Boss Tenors in Orbit! | 6:18 (reissue listing) | Soul jazz |

Findings: **Possible earlier first recording.** Jo Stafford 1944-01-21 (two snippets) would precede Forrest/Haymes (1944-01-27, DAHR). The label (Capitol vs Columbia) is unclear and no Capitol or DAHR page was read, so the catalog should not change without checking. Dated candidates: 10.

### 300. I Fall in Love Too Easily
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Frank Sinatra (FIRST found)** | Stordahl | 1944-12-01 | Wikipedia/SHS | Columbia | Anchors Aweigh / compilations | ~3:00 | Pop vocal |
| Eugenie Baird / Mel-Tones | Tony Pastor orch. | 1945 (chart only) | JazzStandards.com | | | | Vocal group |
| Chet Baker (vocal) | | 1954-02-15 (Wikipedia infobox for Chet Baker Sings; Wikipedia’s text also says Baker sang this tune and “The Thrill Is Gone” in October 1953, so an earlier unissued-then take may exist) | Wikipedia, https://www.wikipedia.org/wiki/Chet_Baker_Sings (snippet) | Pacific Jazz 1954 | Chet Baker Sings | ~3:00 | Cool vocal |
| Tony Bennett (Chuck Wayne arr. and guitar) | | 1954-08-06 (single source; album sessions August-December 1954) | https://discography.bloggingtonybennett.com/song/i-fall-in-love-too-easily/ (snippet) | Columbia | Cloud 7 | | Vocal jazz |
| Anita O’Day | Buddy Bregman orch. | 1955 (year only; Capitol Studios, Los Angeles) | Presto, https://www.prestoclassical.co.uk/jazz/products/8704235--the-complete-anita-oday-verve-clef-sessions (snippet) | Verve (original LP not identified) | Anita Sings the Most / The Complete Anita O’Day Verve-Clef Sessions (not verified) | | Vocal jazz |
| Bill Evans Trio | Israels, Motian | 1962-05-17 to 06-02 | Wikipedia | Riverside | Moon Beams | 2:42 | Piano trio |
| Miles Davis | George Coleman tenor, Victor Feldman piano, Ron Carter bass, Frank Butler drums | 1963-04-16 / 04-17 (Hollywood; sources disagree between the 16th and 17th for the day; New York tracks were May 14) | Wikipedia mirror via snippet, https://www.wikipedia.org/wiki/Seven_Steps_to_Heaven; plosin.com session page | Columbia 1963 | Seven Steps to Heaven | | Post-bop |
| Keith Jarrett Trio (live, Blue Note, New York) | Gary Peacock bass, Jack DeJohnette drums | 1994-06-03 to 06-05 (album sessions; MusicFacts says June 4, jazzdisco first set June 3: conflict, so month only for the track) | ECM Reviews, https://ecmreviews.com/tag/keith-jarrett/page/6/; jazzdisco Standards discography (snippets) | ECM 1575-80, 1994/95 | At the Blue Note: The Complete Recordings (track “I Fall in Love Too Easily / The Fire Within”) | | Piano trio |
| Keith Jarrett Trio (studio, Power Station) | Peacock, DeJohnette | 1983-01 (New York; released 2008) | MusicFactsDB via snippet, https://musicfactsdb.com/Recording/Index/1551347 | ECM 2008 | Setting Standards: New York Sessions | | Piano trio |
| Brad Mehldau Trio | Larry Grenadier bass (personnel not confirmed for the track), Jorge Rossy drums | 1996-09-04 / 09-05 (Mad Hatter Studios, Los Angeles; released 1997-01-28) | Wikipedia, https://www.wikipedia.org/wiki/The_Art_of_the_Trio_Volume_One (snippet) | Warner Bros. 1997 | The Art of the Trio, Volume One | | Piano trio |
| Tony Bennett (second version) | Ralph Sharon arr. | 1992-06 | Blogging Tony Bennett via snippet | Columbia CK 52965, 1992 | Perfectly Frank | | Vocal |

Dated candidates: 11. Not added: Eugenie Baird (1943/1945 per sources, chart year only), Jacky Terrasson (1995, Blue Note, no session date).


## Spotify matching

Done on 2026-11-14: 97 throttled `tracks:search` queries plus a second run of 11 re-searches for candidates that
found nothing; no DAILY CAP or rate limit occurred. Spotify release dates were never used as `recorded`. DAHR page
URLs for several rows were found by web search on 2026-11-14 (matrix pages: Whiteman CS-84259, Dorsey L 3214,
Shaw BS-032964, Forrest/Haymes 71714; Tatum cited by the Decca 2456 object page).

### First-recording decisions
- **#292 My Ship:** changed to Hildegarde (Decca matrix 68648, 1941-02-02, Decca 23208, DAHR snippet). Dated by DAHR,
  issued, same song, so it meets the rule; Sammy Kaye (02-03) and Bob Chester (02-04) are also before Lawrence
  (02-23). Spotify has a Hildegarde "Lady in the Dark" compilation track (3:08), flagged as a provenance doubt.
- **#296 All God's Chillun:** changed to Jimmy Dorsey (Decca DLA 728, 1937-02-26; Brunswick UK 02423 issue), single
  DAHR snippet, flagged as single-source. Spotify track is a mono compilation cut (2:53), flagged.
- **#299 Long Ago:** changed to Jo Stafford, Capitol 153, 1944-01-21: SecondHandSongs and a 45worlds listing agree
  on date and label (the Cover Girl in the 45worlds entry is the film), which resolves the Capitol/Columbia
  conflict. Neither is a primary discography, so this is the weakest of the three; revert to Forrest/Haymes
  (1944-01-27, DAHR) if a stricter source is wanted.

### 291. Li'l Darlin' (8)
Matched: Basie (The Complete Atomic Basie, 4:50; first recording), Kessel (Exploring the Scene, 5:26), Newman/Foster
(Good 'N' Groovy, 5:37), Murphy (Rah, 5:01), Tormé and Darin as "Don't Dream of Anybody But Me" (Back in Town 2:43;
This Is Darin 4:11), Elling (Flirting with Twilight, 5:40), Lambert/Hendricks/Ross with Basie (Sing A Song Of &
Along With Basie, 4:37; 1958-05-26). Left out: Garland (Spotify only has Bright and Breezy, 7:21, a different
session from the 10:07 Prelude set), Ray Charles Newport (not found, re-searched), Hendricks & Company (not found),
Taft Jordan, Joe Pass, New York Allstars (not searched, no sourced session date or no Spotify).

### 292. My Ship (6)
Matched: Hildegarde (3:08), Bob Chester/Betty Bradley (1940-1941, 3:22), Lawrence (Lady in the Dark, 2:58; which
compilation holds the Victor take is uncertain), Miles Davis (Miles Ahead mono, 4:30), Hartman (The Voice That Is!,
3:10), Tjader (Soul Burst, 2:59). Left out: Sammy Kaye (not found twice), Southern (no DAHR URL found; Spotify
album When Your Heart's On Fire fits but the date is only a batch date), Vaughan (dates conflict 1956/1957),
June Christy (dates conflict) and Kirk (no date) were not searched.

### 293. Airegin (9)
Matched: Davis 1954 (Bags' Groove RVG remaster, 4:59; found only on the second search), Davis 1956 (Cookin', 4:24),
Woods/Quill (6:25), LHR (The Swingers!, 3:32; release year only because the session date conflicts), Pepper
(3:00; year only), Montgomery (4:28), Green (Nigeria, 7:34), Patterson/Stitt (Legends of Acid Jazz vol. 2, a
Prestige compilation of the Funk You! session, 4:33), Manhattan Transfer (3:21). Left out: Ferguson (Spotify only has
Dues/Highstream/other albums, 4:31-4:34 against 4:20 on Color Him Wild).

### 294. Besame Mucho (6)
Matched: Tuero (RCA compilation, 2:58; year only), Dorsey (Presenting Jimmy Dorsey, 3:04), Hall (Classics, track
title dated 12-04-44; year only), Shaw Gramercy Five (Besamé Mucho, 2:46; year only), Montgomery (Boss Guitar, 6:31),
Tjader/McRae (Heat Wave, 5:22; release month). Left out: Russell (unclear which of four Spotify tracks is Capitol 149),
Conniff (easy listening, Wikipedia URL not confirmed), Krall (Spotify hit is the studio The Look of Love, not the
Paris live album), Pepper Tokyo (only the 10:59 Live in Japan found, not the 9:11 Tokyo '79 track), Spivak (not found),
Edmond Hall kept as year-only.

### 295. Deep Purple (5)
Matched: Whiteman (The Concert Whiteman, 4:53 on a 12-inch side), Shaw/Forrest (3:13), Tatum (3:16), Grant (3:11),
Sloane (3:11). Left out: Larry Clinton (3:42, longer than a 78 side), Bostic (four different lengths on Spotify),
Dominoes (unsure which release), Sun Ra (only the 1993 Stuff Smith tribute found), Marterie and Crosby (not found),
Harry James (original album not found).

### 296. All God's Chillun Got Rhythm (6)
Matched: Dorsey (2:53), Anderson (Ivie and Duke Vol. 2, 2:29), Berigan (Classics, dated 06-18-37), Brown/Roach
(In Concert, 6:11; year only), Getz (Award Winner expanded, 7:42), Bennett (The Playground, 2:09).
Left out: Ellington's instrumental (Ellington in Order lists both takes, unclear which was issued), Garland (lengths
differ), Stitt/Powell (1949 vs 1950 conflict).

### 297. Whisper Not (8)
Matched: Morgan (first), Gillespie (Birks' Works, 5:16), Golson (6:01), Kelly (Piano, 7:07), Manne (Black Hawk 3,
10:06), O'Day/Three Sounds (2:55), Ella (3:04), Jarrett (8:04). Left out: Thad Jones (the date spans two years).

### 298. Close Your Eyes (8)
Matched: Duchin (Talk of the Town, 2:59), Noble (3:20; year only), Konitz (3:53), Ella (2:56; year only), Hawkins/
Jackson (6:49), Blakey (10:57), Ammons (3:47), Elling (6:08). Left out: Freddy Martin (not found twice).

### 299. Long Ago (and Far Away) (6)
Matched: Stafford (Capitol Collectors Series, 2:55; first recording), Forrest/Haymes (3:22), Como (3:10), Rumsey
(Lighthouse Vol. 6, 6:29; year only), Baker (3:57), Ammons/Stitt (6:17). Left out: Lombardo and Crosby (not found twice),
Hartman (date unconfirmed).

### 300. I Fall in Love Too Easily (9)
Matched: Sinatra (3:12; first recording), Bennett 1954 (Cloud 7, 2:47; year only), O'Day (Anita, 2:53; year only),
Evans (Moon Beams, 2:42; year only), Davis (6:43), Jarrett 1983 (5:12), Jarrett Blue Note 1994 (27:08 medley),
Mehldau (7:18), Bennett 1992 (2:01). Left out: Chet Baker Sings (1953/1954 date conflict).

Not run: nothing; every query line was searched.

## Doubts pass (Nov 2026)

- **#292 My Ship:** already applied (Hildegarde, Decca 68648, 1941-02-02, ahead of Kaye 02-03, Chester 02-04 and Lawrence 02-23). Confirmed.
- **#296:** already applied. DAHR (search results) shows Decca DLA 728, Jimmy Dorsey, Los Angeles, 1937-02-26, issued on Brunswick (UK) 02423; this is earlier than Ellington/Anderson 1937-06-08. DAHR is the only source; still flagged single-source.
- **#299 Long Ago (and Far Away):** Jo Stafford, Capitol 153, 1944-01-21 (SecondHandSongs and a 45worlds listing agree) is already the first recording, six days before the Decca duet of 01-27. No primary discography found; kept as earliest-known.
