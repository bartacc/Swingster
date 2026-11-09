# Research notes: first recordings and recording dates (#231–#240)

How Swingster decided, for each tune in this batch, which recording was the **first**, and how the dates in
[`src/data/songs-231-240.ts`](../src/data/songs-231-240.ts) were chosen. Written in November 2026.

**Status:** Spotify access is banned, so no track is matched. Every song has `recordings: []` marked
`// TODO pending Spotify match`; candidates are in [Pending Spotify match](#pending-spotify-match).

## Method

| Source | Used for | Notes |
|---|---|---|
| JazzStandards.com page text (local dumps) | History, "Jazz History Notes" candidates | Rarely gives session days. |
| ClassicJazzStandards.com | Not used | Its alphabetical index has no page for any of these ten tunes. |
| Wikipedia song and album articles | Session dates, personnel, first-recording statements | Album pages often give only a date range, not per-track dates. |
| UCSB DAHR | 78-rpm matrix dates | Direct fetches returned 403; dates come from web-search snippets, flagged "snippet". |
| SecondHandSongs | Not used (bot check) | |

Certainty labels: `documented` = a source explicitly says it was first; `earliest-known` = earliest dated
recording found. Dates are session dates, never reissue dates; where only an album range was available the
date is shortened to the month or year.

## Per-song findings

### 231. Just Squeeze Me (But Don't Tease Me) — `earliest-known`
- **Earliest:** the instrumental "Subtle Slough", 1941-07-03, Hollywood, Victor PBS-061343, credited to
  Rex Stewart's orchestra but called an Ellington unit by DAHR (snippet). It is the tune before Lee Gaines' lyric.
- **Under the song's title:** Ellington band 1946-07-09 (JazzStandards.com; DAHR Victor D6VB-2096 snippet;
  a slower remake reportedly 1946-07-11). Paul Weston with Matt Dennis, Capitol, about July 1946 (NYPL
  catalog; day not found).
- JazzStandards.com's reading is that the Ellington 1946 session is the first recording of the song; nobody
  says "first". Re-check the 1941 date.

### 232. What Is There to Say — `earliest-known`
- **Earliest:** The Connecticut Yankees (Rudy Vallée), 1933-11-24, Victor BS-78590 (DAHR snippet), before
  the January 1934 Ziegfeld Follies opening. Emil Coleman (Columbia) is dated "1933" by a Belgian discography,
  no day.
- No source states a first recording. The 1934 cast album is undated.

### 233. Cottontail — `earliest-known`
- **Earliest:** Duke Ellington, 1940-05-04, Victor (DAHR 5/4/1940; JazzStandards.com; Wikipedia text). The
  Wikipedia recordings list says May 2; we use May 4.
- Flip Phillips (Clef/Mercury, June 1952; 9th vs 10th unresolved) and Ben Webster (Norgran 1953; 21 May or
  12 Aug disagree) were left out of the usable list.

### 234. Ill Wind — `earliest-known`
- **Earliest:** Eddy Duchin with Harold Arlen vocal, 1934-02-28, Victor BS-81755 (DAHR snippet).
  SecondHandSongs reportedly lists an unnamed first recording on 1934-02-06 (not verified).
- Leo Reisman (Thelma Nevins or Phil Neely vocal; sources disagree) undated.

### 235. You and the Night and the Music — `earliest-known`
- **Earliest:** Richard Himber / Libby Holman, 1934-12-19, Victor BS-86484 (DAHR snippet), same day as
  George Hall / Loretta Lee (BS-86481). Reisman/Dewey and the Kostelanetz cast recording are undated.

### 236. Ol' Man River — `earliest-known`
- **Earliest:** "Kenn" Sisson and His Orchestra (Irving Kaufman), 1927-12-27 (Wikipedia: "first known
  recording"). The date equals the show's opening day, so double-check; no DAHR entry found.
- Whiteman (Crosby, Bix): 1928-01-11, Victor BVE-41607 (snippet). Robeson with Whiteman: 1928-03-01
  (Wikipedia). Bix and His Gang: 1928-07-07, OKeh W400994 (DAHR snippet). Horace Henderson:
  1933-10-03, Columbia W265152 (DAHR snippet). Cootie Williams: 1938-04-04 (DAHR snippet).

### 237. Day Dream — `documented`
- **First:** Johnny Hodges and His Orchestra, 1940-11-02, Victor BS-053603 (DAHR snippet). Wikipedia:
  "first recorded by saxophonist Johnny Hodges and his ensemble on November 2, 1940." JazzStandards.com
  says 1941; Wikipedia's talk page reportedly says that is wrong. The location (Chicago) is from a secondary
  listing only.

### 238. Stars Fell on Alabama — `earliest-known`
- **Earliest:** Guy Lombardo, 1934-08-27, Decca 104 (Wikipedia; DAHR snippet). Goodman 1934-09-11
  (JazzStandards.com: "first jazz artist"), Teagarden 1934-09-18, Himber 1934-10-05 (Victor BS-84439, snippet).

### 239. St. James Infirmary — `earliest-known`
- **Earliest:** Fess Williams, "Gamblers' Blues", 1927-02-25 (JazzStandards.com, quoting Rob Walker).
  Wikipedia says Williams' band "became the first to record the song" yet also mentions an undated 1924
  "Charleston Cabin" fragment. JazzStandards.com's own text calls Armstrong (1928-12-12, OKeh W402225) "first",
  which holds only for the title. Hence `earliest-known`.
- Harlem Hot Chocolates (Ellington band, Mills vocal), March 1930 (JazzStandards.com, no day). Artie Shaw
  with Hot Lips Page: 1941-11-12 (DAHR snippet BS-068195/6).

### 240. Someday My Prince Will Come — `earliest-known`
- **Earliest:** Adriana Caselotti's film soundtrack, 1937 (Wikipedia infobox); Victor J-8 album issued January
  1938. A catalog's 1937-12-10 is unverified. A film soundtrack counts as a recording.
- Jazz firsts: JazzStandards.com says Donald Byrd and Dave Brubeck both recorded it in 1957; Byrd's date
  and album could not be found.

## Pending Spotify match

Table columns: Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style.

### 231. Just Squeeze Me (aim 6–7)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington unit, "Subtle Slough" (**earliest**, other title) | Rex Stewart, Lawrence Brown, Ben Webster, Harry Carney, Jimmy Blanton, Sonny Greer | 1941-07-03 (snippet) | DAHR PBS-061343 | Victor | Ellington Blanton–Webster compilations | 2:40–3:20 | Swing |
| Duke Ellington Orch. | | 1946-07-09 | JS; DAHR D6VB-2096 | Victor | Ellington 1946 compilations | 2:30–3:30 | Big band |
| Miles Davis Quintet | Coltrane, Garland, Chambers, P.J. Jones | 1955-11-16 | Wikipedia | *Miles* (Prestige) | *Miles Davis Plays for Lovers* / *Miles* | 4:00–6:00 | Hard bop |
| Clark Terry | Hodges, Gonsalves, Britt Woodman, Tyree Glenn, Woode, Woodyard | 1957-09-06 | Wikipedia | *Duke with a Difference* (Riverside) | same | 6:00–6:30 | Mainstream |
| Shelly Manne & His Men | Joe Gordon, Richie Kamuca, Victor Feldman, Monty Budwig | 1959 (Blackhawk, day not found) | deaddisc.com | *At the Blackhawk Vol. 4* | same | 5:00–8:00 | West Coast hard bop (live) |
| Louis Armstrong & Duke Ellington | Bigard, Trummy Young, Herbert, Barcelona | 1961-04 (3 or 4) | Wikipedia | *The Great Reunion* (Roulette) | *The Great Summit* | 3:50–4:10 | Vocal / trad |
| Ernie Andrews | big band | 1969 (year only) | JS | | *Ernie Andrews* (GNP) | | Vocal / R&B big band |

### 232. What Is There to Say (aim 6–8)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Connecticut Yankees, Rudy Vallée (**earliest**) | | 1933-11-24 | DAHR BS-78590 (snippet) | Victor | Vallée compilations | 2:40–3:20 | Dance band |
| Bud Freeman & his Windy City Five | Bunny Berigan, Claude Thornhill, Eddie Condon, Cozy Cole | 1935-12-04 | DAHR Decca 60190 (snippet) | Decca 18113 | *Complete Commodore & Decca*-type compilations | 2:40–3:20 | Swing |
| Ella Fitzgerald & Ellis Larkins | | 1954-03-29/30 | Wikipedia | *Songs in a Mellow Mood* (Decca) | same | 3:00–4:00 | Vocal jazz |
| Nat King Cole | Juan Tizol, Willie Smith, Harry Edison, Stuff Smith | 1956-08/09 (day not found) | Wikipedia | *After Midnight* (Capitol, bonus track) | *After Midnight: The Complete Session* | 2:30–4:00 | Vocal / small group |
| Sonny Rollins | Sonny Clark, Paul Chambers, Roy Haynes | 1957-06 (11, 12 or 19) | Wikipedia | *The Sound of Sonny* (Riverside) | same | 4:50–5:00 | Hard bop |
| Bill Evans Trio | Sam Jones, Philly Joe Jones | 1958-12-15 | Wikipedia | *Everybody Digs Bill Evans* (Riverside) | same | 4:40–4:55 | Post-bop piano trio |
| Gerry Mulligan Quartet | Art Farmer, Bill Crow, Dave Bailey | 1959-01-15 | Wikipedia | *What Is There to Say?* (Columbia) | same | 4:00–6:00 | Cool jazz |

### 233. Cottontail (aim 8–9)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington Famous Orch. (**earliest**) | Ben Webster, Jimmy Blanton | 1940-05-04 | JS; DAHR; Wikipedia | Victor | *Never No Lament* / Blanton–Webster | 3:00–3:20 | Swing |
| Flip Phillips | Charlie Shavers, Oscar Peterson, Ray Brown | 1952-06 (day unconfirmed) *partial* | search snippets | Clef/Mercury 78 | *The Clef Years* | 3:00–3:30 | JATP swing |
| Clark Terry | Hodges, Gonsalves | 1957-09-06 | Wikipedia | *Duke with a Difference* | same | 6:40–7:10 | Mainstream |
| Lambert, Hendricks & Ross | | 1960 (May–Aug) *partial* | search snippet | *Sing Ellington* (Columbia) | *Sing Ellington* / *Everybody's Boppin'* | 2:30–3:30 | Vocalese |
| Louis Armstrong & Duke Ellington | | 1961-04 (3 or 4) | Wikipedia | *Together for the First Time* (Roulette) | *The Great Summit* | 3:30–3:50 | Trad / swing |
| Wes Montgomery | Hank Jones, Ron Carter, Ray Barretto, Lex Humphries | 1961-08-04 | Wikipedia | *So Much Guitar!* (Riverside) | same | 3:30–3:45 | Hard bop guitar |
| Ella Fitzgerald & Duke Ellington | | 1965-10-18/20 | Wikipedia | *Ella at Duke's Place* (Verve) | same | 3:30–3:50 | Vocal / big band |

### 234. Ill Wind (aim 6–8)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Eddy Duchin Orch., Harold Arlen (**earliest**) | | 1934-02-28 | DAHR BS-81755 (snippet) | Victor | Duchin / Arlen compilations | 2:40–3:20 | Dance band |
| Frank Sinatra | Nelson Riddle | 1955-02-16 | Wikipedia | *In the Wee Small Hours* (Capitol) | same | 2:50–3:30 | Vocal |
| Art Blakey's Jazz Messengers | Byrd, Mobley, H. Silver, Watkins | 1956-04-06 or 05-04 *partial* | Wikipedia | *Originally* (Columbia, 1982) | *The Jazz Messengers* (CD reissue) | 2:50–3:00 | Hard bop |
| Billie Holiday | | 1956-08-14 | bloggingtonybennett | Verve | *All or Nothing at All* | 3:00–4:00 | Vocal jazz |
| Ben Webster | Peterson, Ellis, Brown, Levey | 1957-10-15 | Wikipedia | *Soulville* (Verve) | same | 3:20–3:35 | Swing / tenor |
| Horace Silver Quintet | | 1958-01-13 *partial* | MusicFactsDB snippet | *Further Explorations* (Blue Note) | same | 5:00–7:00 | Hard bop |
| Lee Morgan | McLean, Mobley, Hancock, Ridley, Higgins | 1965-09-18 | Wikipedia | *Cornbread* (Blue Note, 1967) | same | 7:50–8:05 | Hard bop |

### 235. You and the Night and the Music (aim 5–6)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Richard Himber Orch., Libby Holman (**earliest**) | | 1934-12-19 | DAHR BS-86484 (snippet) | Victor 24839 | Holman / 1934 compilations | 2:40–3:20 | Dance band |
| Shelly Manne & His Men | Marty Paich (p) | 1953-04-06 | radioswissjazz | *The West Coast Sound* (Contemporary) | same | 3:00–6:00 | West Coast |
| Chet Baker | Herbie Mann, Pepper Adams, Bill Evans, Chambers | 1958-12-30 or 1959-01-19 *partial* | Wikipedia | *Chet* (Riverside) | same | 4:30–6:00 | Cool / ballad |
| Keith Jarrett Trio | Peacock, DeJohnette | 1986-07-13 *partial* | search snippet | *Still Live* (ECM) | same | 8:00–14:00 | Contemporary piano trio |
Undated: Tommy Dorsey 1950, Lennie Niehaus 1955.

### 236. Ol' Man River (aim 9–10)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| "Kenn" Sisson Orch., Irving Kaufman (**earliest**) | | 1927-12-27 | Wikipedia | | rare; may be absent | 2:50–3:20 | Dance band |
| Paul Whiteman Orch. | Bing Crosby, Bix Beiderbecke | 1928-01-11 | Victor BVE-41607 (snippet) | Victor | *The Roaring Twenties* | 3:00–3:30 | Dance band |
| Bix Beiderbecke and His Gang | | 1928-07-07 | DAHR W400994 (snippet) | OKeh | Bix compilations | 3:00–3:30 | Early jazz |
| Horace Henderson Orch. | Red Allen, Hawkins | 1933-10-03 | DAHR W265152 (snippet) | Columbia / Decca 18172 | *Blue Rhythm* | 2:50–3:20 | Swing |
| Cootie Williams & His Rug Cutters | Duke Ellington (p) | 1938-04-04 | DAHR; 45worlds | Vocalion 4086 | *Reefer Madness* | 2:50–3:20 | Swing |
| Django Reinhardt & Stéphane Grappelli | | 1947-11 (two sessions) | JS | | *Intégrale Django Reinhardt Vol. 15* | 2:40–3:30 | Gypsy jazz |
| Gene Ammons | | 1961-01-27 | Wikipedia | *Jug* (Prestige) | same | 5:00–8:00 | Soul jazz |
| Jimmy Smith | | 1962 (release May; session date not found) | udiscovermusic | *Bashin'* (Verve) | same | 8:00–10:00 | Organ |

### 237. Day Dream (aim 5–6)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Johnny Hodges Orch. (**first**) | Duke Ellington/Strayhorn (p) | 1940-11-02 | Wikipedia; DAHR | Bluebird B-11021 | *Passion Flower 1940–46* | 2:50–3:20 | Swing |
| Johnny Hodges, Leroy Lovett (celeste) | | 1952-01 (13 or 17) *partial* | jazzdisco | Clef/Norgran | *Memories of Ellington* | 2:50–3:30 | Mainstream |
| Steve Lacy | Wynton Kelly, Neidlinger, Dennis Charles | 1957-11-01 | Wikipedia | *Soprano Sax* (Prestige) | same | 4:15–4:30 | Hard bop / soprano |
| Ella Fitzgerald | | 1957-06/10 *partial* | Wikipedia | *Duke Ellington Song Book* (Verve) | same | 3:00–5:00 | Vocal |
| Duke Ellington Orch. | Hodges | 1967-08-28 to 11-15 *partial* | Wikipedia | *…And His Mother Called Him Bill* | same | 4:15–4:30 | Big band |

### 238. Stars Fell on Alabama (aim 8–9)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Guy Lombardo Royal Canadians (**earliest**) | Carmen Lombardo | 1934-08-27 | Wikipedia | Decca 104 | Lombardo compilations | 2:50–3:20 | Dance band |
| Benny Goodman Orch. | | 1934-09-11 | JS; MusicFactsDB | | *1934–1935* | 2:50–3:20 | Swing |
| Jack Teagarden | Benny Goodman (cl) | 1934-09-18 | search snippet | | Teagarden compilations | 2:50–3:20 | Swing / trad |
| Richard Himber Orch. | Joey Nash | 1934-10-05 | DAHR (snippet) | Victor | | 2:40–3:20 | Dance band |
| Louis Armstrong All-Stars | Teagarden | 1947 (Boston Symphony Hall; day not found) | JS | | *Satchmo at Symphony Hall* | 4:00–6:00 | Trad |
| Stan Getz | Jimmy Raney, Duke Jordan | 1952-12 (12 or 29) | Wikipedia | Clef MGC 137 | *Stan Getz Plays* | 3:15–3:30 | Cool |
| Ben Webster | Teddy Wilson | 1955-02-03 *partial* | Wikipedia | CD only, 1995 | *Music for Loving* (Polygram) | 4:30–4:45 | Ballad with strings |
| Frank Sinatra | Nelson Riddle | 1956-11 (15–28) | Wikipedia | *A Swingin' Affair!* (Capitol) | same | 2:30–3:10 | Vocal |

### 239. St. James Infirmary (aim 8–9)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Fess Williams Royal Flush Orch., "Gamblers' Blues" (**earliest**) | | 1927-02-25 | JS | | Williams compilations | 2:50–3:20 | Early jazz |
| Louis Armstrong & Savoy Ballroom Five | Earl Hines | 1928-12-12 | DAHR W402225 | OKeh | Armstrong Hot Five/Seven | 3:00–3:30 | Early jazz |
| Harlem Hot Chocolates / Hotsy Totsy Gang | Ellington band, Mills vocal | 1930 (day not found) | JS | | *Irving Mills Vol. 2* | 2:50–3:20 | Dance band |
| Artie Shaw Orch., Hot Lips Page | Ray Conniff | 1941-11-12 | DAHR BS-068195/6 (snippet) | Victor 27895 | Shaw compilations | 2:50–3:20 | Swing |
| Louis Armstrong All-Stars | Jack Teagarden | 1947 (Town Hall; day not found) | JS | | *Complete Town Hall Concert* | 4:00–6:00 | Trad (live) |
| Lou Rawls | | 1963 (year only) | Wikipedia | | *Black and Blue* | 4:00–5:30 | Soul jazz |
Undated: Django Reinhardt in Rome 1949/50.

### 240. Someday My Prince Will Come (aim 7–8)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Adriana Caselotti (**earliest**) | | 1937 | Wikipedia | Victor J-8 (1938) | *Snow White* soundtrack | 2:00–3:00 | Film |
| Dave Brubeck Quartet | Paul Desmond | 1957 (Jun 29/30, Aug 8) *partial* | Wikipedia | *Dave Digs Disney* (Columbia) | same | 5:00–8:00 | Cool |
| Bill Evans Trio | LaFaro, Motian | 1959-12-28 | Wikipedia | *Portrait in Jazz* (Riverside) | same | 4:55–5:00 | Piano trio |
| Miles Davis Sextet | Mobley, Coltrane, Kelly, Chambers, Cobb | 1961-03 (7/20/21) *partial* | Wikipedia | *Someday My Prince Will Come* (Columbia) | same | 9:00–9:05 | Post-bop |
| Paul Desmond | Hancock, Carter, Sebesky | 1968-10/12 *partial* | Wikipedia | *Summertime* (CTI) | same | 3:00–6:00 | Jazz / bossa |
| Cassandra Wilson | Breit, Regina Carter, Plaxico | 1997-12 to 1998-09 *partial* | Wikipedia | *Traveling Miles* (Blue Note) | same | 3:50–3:55 | Contemporary vocal |
| Ron Carter | Stephen Scott, Kroon | 1997 | JS | *The Bass and I* | same | | Contemporary |
