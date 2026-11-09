# Research notes: first recordings and recording dates (#291–#300)

These notes record how Swingster decides, for each tune in this batch, which recording was the
**first**, and how the dates in [`src/data/songs-291-300.ts`](../src/data/songs-291-300.ts) were
chosen. Written in November 2026.

**Status:** Spotify is not available for this account, so **no track has been matched**. Every song is
written in the data file with `recordings: []` marked `// TODO pending Spotify match`. The candidates
are listed under [Pending Spotify match](#pending-spotify-match).

## Method

| Source | Used for | Notes |
|---|---|---|
| JazzStandards.com page text (local copies) | Song history, credits, "Jazz History Notes", Listen and Compare list | Rarely gives session dates. |
| ClassicJazzStandards.com | Not used | None of these ten tunes has a CJS page (checked in the alphabetical index). |
| Wikipedia song and album articles | First recordings, album session dates | Some pages gave years only. |
| UCSB DAHR (via search-result snippets) | 78-rpm matrix dates | Direct fetches returned 403. |
| SecondHandSongs | Only snippets that appeared in search results | Site not fetched. |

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
- Judy Garland (Decca 1937): date not found. Brown/Roach *In Concert*: sources conflict (Aug 30/31, 1954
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
| Red Garland | | 1959-10 (live; partial) | JazzStandards.com | Prestige | Stretching Out? (unconfirmed) | | Hard bop |
| Barney Kessel | Shelly Manne, Ray Brown | 1960-08/09 | AllMusic via search | Contemporary | The Poll Winners: Exploring the Scene | ~4:00 | Guitar trio |
| Taft Jordan | Hilton Jefferson, Al Sears | 1960 (partial) | Search | Swingville | Mood Indigo | ~5:00 | Swing |
| Joe Newman | Frank Foster | 1961 (year only; JazzStandards.com) | | Swingville | Good ’n’ Groovy | ~5:00 | Mainstream |
| Mark Murphy | | released 1961, session date not found | | Riverside | Rah! | ~3:30 | Vocal jazz |

### 292. My Ship
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Gertrude Lawrence (FIRST)** | | 1941 (year only) | DAHR | Victor | Lady in the Dark (1941 cast) | ~3:00 | Show tune |
| Jeri Southern | Camarata orch. | 1956-07-06 (batch date) | DAHR | Decca DL-8394 | The Very Thought of You | ~3:00 | Vocal |
| Sarah Vaughan | Hal Mooney orch. | 1956 (partial) | Cast Albums | Mercury | Sarah Vaughan Sings Broadway | ~3:30 | Vocal jazz |
| Miles Davis / Gil Evans | | 1957-05-10 | Session page | Columbia | Miles Ahead | ~4:30 | Cool/orchestral |
| Rahsaan Roland Kirk | | 1964 (JazzStandards.com) | | Mercury | Rahsaan: Complete Mercury Recordings | | Hard bop/flute |
| Johnny Hartman | Barry Galbraith | 1964 (JazzStandards.com) | | Impulse | The Voice That Is! | ~4:00 | Vocal |
| Cal Tjader | | session date not found | | Verve | Soul Burst | | Latin |

### 293. Airegin
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Miles Davis Quintet (FIRST)** | Rollins, Silver, Heath, Clarke | 1954-06-29 | Wikipedia/session list | Prestige 10" | Bags’ Groove | ~4:15 | Hard bop |
| Miles Davis Quintet | Coltrane, Garland, Chambers, Jones | 1956 (year only) | Wikipedia | Prestige | Cookin’ | ~4:20 | Hard bop |
| Lambert, Hendricks & Ross | | 1958 (Wikipedia) | | Columbia | The Swingers! | | Vocalese |
| Art Pepper + Eleven | Paich arr. | 1959 (partial) | Search | Contemporary | Modern Jazz Classics | | West Coast |
| Wes Montgomery | Percy Heath | 1960-01 (26, 28) | Search | Riverside | The Incredible Jazz Guitar | ~4:20 | Hard bop guitar |
| Grant Green | | 1962 | Wikipedia | Blue Note (issued 1980) | Nigeria | | Hard bop |
| Sonny Stitt / Don Patterson | | 1969 | Wikipedia | Prestige | Funk You! | | Soul jazz |
| Manhattan Transfer | | 1985 | Wikipedia | Atlantic | Vocalese | | Vocal |

### 294. Besame Mucho
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Emilio Tuero (FIRST)** | | 1941 (year only) | JazzStandards.com | Victor Mexico | compilations | ~3:00 | Bolero |
| Jimmy Dorsey | Bob Eberly, Kitty Kallen | 1943-10-07 | DAHR | Decca 18574 | Jimmy Dorsey compilations | ~3:00 | Big band |
| Edmond Hall | | 1944 (year only) | JazzStandards.com | transcription | From Swing to Bebop | | Swing |
| Artie Shaw Gramercy Five | | early 1953 (partial) | JazzStandards.com | | The Artistry of Artie Shaw | | Swing |
| Ray Conniff | | 1960-03-25 | Wikipedia | Columbia | | | Easy listening |

### 295. Deep Purple
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Paul Whiteman Concert Orch. (FIRST)** | | 1934-09-11 | DAHR | Victor 36131 | Whiteman compilations | ~3:20 | Dance band |
| Larry Clinton / Bea Wain | | 1938-12-23 | Wikipedia | Victor | | ~3:00 | Swing |
| Artie Shaw / Helen Forrest | | 1939-03-12 | DAHR | Bluebird B-10178 | Begin the Beguine | ~3:15 | Swing |
| Art Tatum | solo | 1939-04-12 | DAHR | Decca 2456 | Complete American Decca | ~2:50 | Piano |
| Bing Crosby | Matty Malneck orch. | 1939-03-22 | Wikipedia | Decca | | ~3:00 | Pop vocal |
| Claude Thornhill | | session date not found | | | 1949–1953 Performances | | Cool |

### 296. All God’s Chillun Got Rhythm
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Ivie Anderson & Boys from Dixie (FIRST)** | | 1937-06-08 | DAHR | Variety | Ivie & Duke, Vol. 2 | ~3:00 | Swing |
| Duke Ellington (vocal and instrumental) | Hodges, Stewart, Nanton, Carney | 1937-06-08 | JazzStandards.com | | 1937, Vol. 2 | ~3:00 | Swing |
| Judy Garland | | 1937 (date not found) | JazzStandards.com | Decca | Complete Decca Masters | | Pop |
| Clifford Brown / Max Roach | Teddy Edwards | 1954 (conflicting day) | Search | GNP Crescendo | In Concert | | Hard bop |
| Stan Getz | Lou Levy, Leroy Vinnegar, Stan Levey | 1957 (partial) | JazzStandards.com | | Award Winner | | Cool |
| Art Tatum | | date not found | | | Gene Norman Presents Art Tatum | | Piano |

### 297. Whisper Not
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Lee Morgan (FIRST found)** | Mobley, Silver, Chambers, Persip | 1956-12-02 | Wikipedia | Blue Note 1541 | Lee Morgan Sextet, Vol. 2 | ~7:20 | Hard bop |
| Thad Jones | Henry Coker, Frank Wess | 1957-01-06 (partial) | Search | Period | Mad Thad | | Hard bop |
| Dizzy Gillespie big band | Golson, Ernie Henry, Wynton Kelly | 1957-04-07/08 | Wikipedia | Verve | Birks’ Works | | Big band |
| Wynton Kelly trio | Burrell, Chambers, Jones | 1958 (JazzStandards.com) | | Riverside | Whisper Not | | Hard bop |
| Shelly Manne | Kamuca, Joe Gordon | 1959 (JazzStandards.com) | | Contemporary | Live at the Blackhawk | | West Coast |
| Anita O’Day / Three Sounds | | 1962 (Wikipedia) | | Verve | Anita O’Day and the Three Sounds | | Vocal |
| Ella Fitzgerald | Marty Paich | released 1966, session not found | | Verve | Whisper Not | | Vocal jazz |

### 298. Close Your Eyes
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Freddy Martin (FIRST found)** | Elmer Feldkamp | 1933 (year only) | Wikipedia | Brunswick | | ~3:00 | Dance band |
| Ray Noble | | 1933 (year only) | JazzStandards.com | | | | Dance band |
| Lee Konitz | Rowles, Vinnegar, Manne | 1956 (partial) | JazzStandards.com | Atlantic | Worth While / compilation | | Cool |
| Ella Fitzgerald | | 1957 (partial) | Wikipedia | Verve | Like Someone in Love | | Vocal |
| Coleman Hawkins / Milt Jackson | | 1958 (JazzStandards.com) | | Impulse | Bean Bags | | Mainstream |
| Art Blakey Jazz Messengers | Lee Morgan, Hank Mobley | 1959 live Birdland | JazzStandards.com | Blue Note | At the Jazz Corner of the World | | Hard bop |
| Kurt Elling | | 1995 (partial) | JazzStandards.com | Blue Note | Close Your Eyes | | Vocal |

### 299. Long Ago (and Far Away)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Helen Forrest & Dick Haymes (FIRST found)** | Camarata orch. | 1944-01-27 | DAHR | Decca 23317 | compilations | ~3:00 | Pop/swing |
| Bing Crosby | | 1944-05-03 | Wikipedia | Decca 18608 | | ~3:00 | Pop vocal |
| Jo Stafford | | 1944 (date not found) | | Capitol | Capitol Collectors Series | | Vocal |
| Howard Rumsey Lighthouse All-Stars | Bud Shank, Conte Candoli | 1955 (partial) | JazzStandards.com | Contemporary | Lighthouse All-Stars Vol. 6 | | West Coast |
| Chet Baker | | 1955 (Wikipedia) | | Pacific Jazz | Chet Baker Sings and Plays | | Cool vocal |
| Benny Carter / Oscar Peterson | Buddy Rich | date not found | | Verve | Cosmopolite | | Swing/mainstream |
| Gene Ammons / Sonny Stitt | | 1962 | Wikipedia | Verve | Boss Tenors in Orbit! | | Soul jazz |

### 300. I Fall in Love Too Easily
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Frank Sinatra (FIRST found)** | Stordahl | 1944-12-01 | Wikipedia/SHS | Columbia | Anchors Aweigh / compilations | ~3:00 | Pop vocal |
| Eugenie Baird / Mel-Tones | Tony Pastor orch. | 1945 (chart only) | JazzStandards.com | | | | Vocal group |
| Chet Baker | | 1954-02-15 (partial) | Search | Pacific Jazz | Chet Baker Sings | ~3:00 | Cool vocal |
| Bill Evans Trio | Israels, Motian | 1962-05-17 to 06-02 | Wikipedia | Riverside | Moon Beams | 2:42 | Piano trio |
| Miles Davis | | 1963-04-16/17 or 05-14 | Wikipedia | Columbia | Seven Steps to Heaven | | Post-bop |
| Keith Jarrett | | session date not found | | ECM | Setting Standards | | Piano trio |
