# Research notes: first recordings and recording dates (#221–#230)

Notes on how the first recording and the recording dates in
[`src/data/songs-221-230.ts`](../src/data/songs-221-230.ts) were chosen. Written November 2026.

**Status:** Spotify matching done 2026-11-12 (see [Spotify matching](#spotify-matching)); the candidate tables
under [Pending Spotify match](#pending-spotify-match) are kept as the research record.

## Method

| Source | Used for | Notes |
|---|---|---|
| JazzStandards.com page text (local copy) | Song history, facts, "Jazz History Notes", sample lists | Rarely gives session dates. |
| ClassicJazzStandards.com | Intended main date source | **Has no page for any tune in this batch** (the alphabetical index does not list them and the guessed slugs returned 404). |
| Wikipedia song/album articles | First recordings, session dates | Often year-only. |
| UCSB DAHR (via search snippets) | Spring Is Here matrix date | |
| SecondHandSongs | Not used (bot check) | |

Certainty: `documented` = a source read says it was the first recording; `earliest-known` = earliest dated
recording found. Dates are session dates; where only a release year or a year was found, the table says so.
Because CJS was unavailable, many candidate session dates below are only years. They are flagged "year only"
or "date not found"; refine them before matching if possible.

## Per-song findings

### 221. Chelsea Bridge — `earliest-known`
- Ellington orchestra (Blanton–Webster band), Victor, **1941**. Search results gave September 1941 as the
  most-cited session (a 29 September take with Blanton and Strayhorn; a 17 September transcription also turned
  up), plus February and December 1941 listings. Unresolved, so the year only is used. Worth checking in a
  discography (Jepsen) or DAHR.
- Ben Webster with strings (Ralph Burns arr.), *Music for Loving*, 1954: May 28, 1954 per a Fremeaux listing;
  Wikipedia's album article lists March 30, May 28 and December 15, 1954 for the album. Partly confirmed.
- Mulligan–Webster album sessions: Nov 3 – Dec 2, 1959 (Radio Recorders, LA); track date not assigned.

### 222. Have You Met Miss Jones — `earliest-known`
- Wikipedia: Joe Rines and His Orchestra (1937) and a Benny Goodman Camel Caravan broadcast (1937). Order
  unknown; Rines used since listed first. No exact dates.

### 223. In Your Own Sweet Way — `earliest-known`
- Miles Davis Quintet with Rollins, March 1956 (pickup session at Van Gelder's, issued on *Collectors' Items*).
  Brubeck's solo version: April 18–19, 1956 (Wikipedia), about a month later (Stereophile snippet).
  Wikipedia mentions an earlier concert recording of unknown date. Miles with Coltrane: May 11, 1956
  (library catalog snippet).

### 224. Bugle Call Rag — `documented`
- New Orleans Rhythm Kings, **1922-08-29**, Richmond, Indiana, Gennett 4967-B (Wikipedia). JazzStandards.com
  says outright it was the first recording; the 78 was labeled "Bugle Call Blues".

### 225. When You're Smiling — `earliest-known`
- Seger Ellis, 1928 (Wikipedia "first popular recording"; no date). Armstrong 1929. Wilson/Holiday/Young
  1938-01-06 (Wikipedia). Cliff Bruner 1938-09-13.

### 226. I'm Coming Virginia — `earliest-known`
- Ethel Waters, **1926-09-18**, Columbia (Wikipedia; JazzStandards.com cites redhotjazz.com). Bix/Trumbauer
  May 1927 (JS), day not found.

### 227. I Hear a Rhapsody — `earliest-known`
- Charlie Barnet 1940-10-14; Jimmy Dorsey 1940-12-09; Ellington 1941-01-15 (unissued till the 1970s)
  (Wikipedia). Coltrane **1957-05-31** (Wikipedia, *Lush Life* track list via search snippet; Van Gelder
  Studio, with Red Garland, Paul Chambers, Albert Heath).

### 228. Spring Is Here — `earliest-known`
- Leo Reisman / Felix Knight, **1938-05-05**, New York, Victor 25842 (DAHR BS-022989). Buddy Clark's version
  also charted in 1938; its date was not found.

### 229. I'm Beginning to See the Light — `earliest-known`
- Harry James / Kitty Kallen 1944-11-21 (Columbia); Ellington / Joya Sherrill 1944-12-01 (Victor 20-1618)
  (Wikipedia). Ella and the Ink Spots (Decca): date not found.

### 230. Just in Time — `earliest-known`
- Tony Bennett 1956-09-19 (Wikipedia). Original-cast album date not found; the show opened in 1956.

## Pending Spotify match

"Year only" / "date not found" rows need a better session date before use. Personnel only where read.

### 221. Chelsea Bridge (aim 8)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington Orch. (**earliest-known**) | Ben Webster, Jimmy Blanton, Billy Strayhorn (piano on some takes) | 1941 (year only; Sept most cited) | Search results, unresolved | Victor 78 | *Never No Lament: The Blanton–Webster Band* | 3:00–3:30 | Swing |
| Ben Webster with strings | Ralph Burns arr. | 1954-05-28 (partly confirmed) | Fremeaux listing; Wikipedia *Music for Loving* | *Music for Loving* (Norgran/Verve, 1955) | *Music for Loving* / *Ballads* | 3:30–5:00 | Swing / strings |
| Ella Fitzgerald with Ellington orch. | | 1957 (year only) | JS | *Ella Fitzgerald Sings the Duke Ellington Song Book* | same | 3:30–5:00 | Vocal jazz (wordless) |
| Four Freshmen | | 1958 | JS | *Voices in Latin* | same | 2:30–3:30 | Vocal group / Latin |
| Gerry Mulligan & Ben Webster | | 1959-11-03 to 12-02 (track date not assigned) | Wikipedia album article | *Gerry Mulligan Meets Ben Webster* (Verve) | same | 5:00–7:00 | Cool / mainstream |
| Billy Strayhorn | | 1961 (year only) | JS | *The Peaceful Side* | *Lush Life* compilation | 3:00–5:00 | Mainstream (composer, piano) |
| Billy Strayhorn | Willie Ruff, Clark Terry | 1965 (year only) | JS | Red Baron | *Lush Life* (Red Baron/Sony) | 4:00–6:00 | Mainstream |
| Milt Jackson, Vince Guaraldi Trio, Kenny Burrell | | date not found | JS samples only | *For Someone I Love*; *Vince Guaraldi Trio*; *Ellington Is Forever* | | | Vibes / piano trio / guitar |

### 222. Have You Met Miss Jones (aim 8)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| Joe Rines Orch. (**earliest-known**) | | 1937 (year only) | Wikipedia | | | 2:30–3:30 | Dance band |
| George Shearing | | 1947 (year only) | Wikipedia | | *Best of / early Shearing* | 2:30–3:30 | Bebop |
| Red Norvo | Charles Mingus, Tal Farlow | 1950 (year only) | Wikipedia | | Red Norvo Trio compilations | 3:00–4:00 | Chamber swing |
| Stan Getz | | 1953 (year only) | Wikipedia | *The Artistry of Stan Getz* | same | 3:00–4:30 | Cool |
| Lennie Niehaus Octet | | 1954 (year only) | JS | *Zounds!* | same | 3:00–4:00 | West Coast |
| Cal Tjader | | 1956 (year only) | JS | *Tjader Plays Mambo* | same | 3:00–4:00 | Latin |
| Ella Fitzgerald | Buddy Bregman Orch. | 1956 (year only) | Wikipedia | *Sings the Rodgers & Hart Song Book* | same | 3:00–4:00 | Vocal jazz |
| Roy Eldridge & Illinois Jacquet | | 1956-10 | JS | Verve | *Flying Home: Best of the Verve Years* (Jacquet) / Eldridge Verve sessions | 4:00–6:00 | Swing / jump |
| Art Tatum & Ben Webster | | 1956 (year only) | JS | Verve | *The Tatum Group Masterpieces* | 4:00–6:00 | Swing |
| McCoy Tyner Trio | Henry Grimes, Roy Haynes | 1962 (JS) / album 1963 (Wikipedia) | JS; Wikipedia | *Reaching Fourth* | same | 4:00–6:00 | Post-bop |
| Joe Williams | Harry Edison | 1962 (year only) | JS | *A Swingin' Night at Birdland* | same | 3:00–5:00 | Vocal jazz |
| Oscar Peterson Trio, Coleman Hawkins, Tal Farlow | | date not found | JS samples only | *We Get Requests*; *The Hawk in Hi-Fi*; *Tal Farlow's Finest Hour* | | | |

### 223. In Your Own Sweet Way (aim 8)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| Miles Davis Quintet (**earliest-known**) | Sonny Rollins, Tommy Flanagan, Paul Chambers, Art Taylor | 1956-03 (day unconfirmed) | Search snippets, Wikipedia | *Collectors' Items* (Prestige) | same | 6:00–7:30 | Hard bop |
| Dave Brubeck (solo) | | 1956-04-18/19 | Wikipedia | *Brubeck Plays Brubeck* (Columbia) | same | 4:00–6:00 | Piano solo |
| Miles Davis Quintet | John Coltrane | 1956-05-11 (library-catalog snippet) | Search snippet | *Workin'* (Prestige) | same | 6:00–7:30 | Hard bop |
| Dave Brubeck Quartet | Desmond | 1956 (Newport; day not found) | Wikipedia | *Dave Brubeck and Jay & Kai at Newport* | same | | Cool / West Coast |
| Wes Montgomery | | 1960 (year only) | Wikipedia | *The Incredible Jazz Guitar of Wes Montgomery* | same | 4:00–6:00 | Guitar jazz |
| Dave Brubeck Quartet | Paul Desmond | 1961 (year only, Basin Street East) | JS | Columbia | *Brandenburg Gate: Revisited* is a different (1963) album; check | | Cool |
| Bill Evans (solo and trio) | | 1962 (year only) | JS | Riverside | *Time Remembered* / *Complete Riverside* | | Post-bop |
| Keith Jarrett Trio | | 1994 (year only) | Wikipedia | *At the Blue Note* | same | | Post-bop |
| Robert Glasper | | 2006 | Wikipedia | | *Blue Note Jazz Series* sample | | Contemporary |

### 224. Bugle Call Rag (aim 8)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| New Orleans Rhythm Kings (**first**) | | 1922-08-29, Richmond IN | Wikipedia; JS | Gennett 4967-B ("Bugle Call Blues") | NORK compilations | 2:30–3:30 | Early jazz |
| Chocolate Dandies | Coleman Hawkins, Benny Carter, Jimmy Harrison, Bobby Stark | 1930 (date not found) | JS | | *The Chocolate Dandies 1928–1940* | 2:30–3:30 | Early swing |
| The Rhythmakers | Red Allen, Pee Wee Russell | 1932 (date not found) | JS | | *Rhythmakers 1932* | 2:30–3:30 | Chicago / trad |
| Benny Goodman | | date not found | JS sample | | *Greatest Hits* | 2:50–3:30 | Swing |
| Glenn Miller | | date not found | JS sample | | *The Great Instrumentals 1938–1942* | 2:30–3:30 | Swing |
| Ella Fitzgerald & Oscar Peterson | | 1957 (year only) | JS | Verve | | | Vocal jazz |
| Ray Charles | | 1963 (year only) | JS | | | | Vocal / big band |
| Stuff Smith | | 1965 (year only, "Bugle Call Blues") | JS | *Live in Paris* | | | Swing violin |
| Buddy Rich Big Band | | 1967 (year only) | JS | | *No Funny Hats* | | Big band |

### 225. When You're Smiling (aim 8)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| Seger Ellis (**earliest-known**) | | 1928 (year only) | Wikipedia | | compilation | 2:30–3:30 | Pop / dance |
| Louis Armstrong | | 1929 (year only) | JS | OKeh | *All Time Greatest Hits* / Hot Fives & Sevens-era sets | 3:00–3:30 | Early jazz |
| Teddy Wilson (instrumental) | Pee Wee Russell, Hot Lips Page, Chu Berry | weeks before 1938-01-06 (date not found) | JS | | *Teddy Wilson 1937–1938* | 2:50–3:30 | Swing |
| Teddy Wilson with Billie Holiday | Lester Young, Buck Clayton, Freddie Green, Walter Page, Jo Jones | 1938-01-06 | Wikipedia; JS | Brunswick | *Complete Billie Holiday–Lester Young* | 2:50–3:30 | Swing / vocal |
| Cliff Bruner's Texas Wanderers | Moon Mullican | 1938-09-13 | Wikipedia | | | 2:30–3:10 | Western swing |
| Louis Armstrong | | 1956 (year only) | JS | *Satchmo: A Musical Autobiography* | same | | Trad |
| Art Pepper | | date not found | JS sample | *Modern Art* | same | 4:00–6:00 | West Coast |
| Nat King Cole, Benny Goodman Trio | | date not found | JS samples | | | | Vocal / swing |
| Bill Stewart | Lovano, Holland, Copland | 1990 (year only) | JS | | | | Post-bop |

### 226. I'm Coming Virginia (aim 7)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| Ethel Waters (**earliest-known**) | Will Marion Cook's Singing Orch. | 1926-09-18 | Wikipedia; JS (redhotjazz) | Columbia | Ethel Waters compilations | 3:00–3:30 | Blues / vocal |
| Bing Crosby with Paul Whiteman Orch. | | 1927-04-29 | Wikipedia | | Whiteman / Crosby compilations | 2:30–3:30 | Dance band |
| Frankie Trumbauer & His Orch. (Bix Beiderbecke) | Eddie Lang | 1927-05 (day not found) | JS | OKeh | *Bix Beiderbecke Vol. 1* | 2:50–3:30 | Early jazz |
| Teddy Wilson | | 1937 (year only) | Wikipedia | | | | Swing |
| Benny Goodman (Carnegie Hall) | Bobby Hackett | 1938 concert (day not read) | JS | | *Live at Carnegie Hall 1938* | 4:00–5:00 | Swing |
| Jimmy Rushing | | 1958 (year only) | JS; Wikipedia | | | | Blues shouter / big band |
| Charlie Byrd | | 1974 (live, Redondo Beach; year only) | Wikipedia | *Byrd by the Sea* | same | | Guitar jazz |

### 227. I Hear a Rhapsody (aim 8)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| Charlie Barnet Orch., Bob Carroll (**earliest-known**) | | 1940-10-14 | Wikipedia | Bluebird | Barnet compilations | 2:50–3:20 | Swing |
| Jimmy Dorsey Orch., Bob Eberly | | 1940-12-09 | Wikipedia | Decca | Dorsey compilations | 2:50–3:20 | Swing |
| Frank Sinatra | Jeff Alexander Choir | 1952 (year only) | Wikipedia | single | | 2:50–3:20 | Vocal |
| George Shearing | | 1955 (year only) | Wikipedia | *When Lights Are Low* | same | | Cool / piano |
| Zoot Sims & Bob Brookmeyer | | 1956 (year only) | Wikipedia; JS | | *Tonite's Music Today* | | Cool |
| John Coltrane | Red Garland, Paul Chambers, Albert Heath | 1957-05-31 | Wikipedia *Lush Life* via search snippet | *Lush Life* (Prestige) | same | 6:01 | Hard bop |
| Jackie McLean | | 1957 (year only) | JS | *Makin' the Changes* | same | | Hard bop |
| Art Blakey & Jazz Messengers | | 1961 (year only) | Wikipedia | | | | Hard bop |
| Bill Evans & Jim Hall | | 1962 (year only) | JS | *Undercurrent* | same | | Chamber jazz |

### 228. Spring Is Here (aim 8)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| Leo Reisman Orch., Felix Knight (**earliest-known**) | | 1938-05-05, New York | DAHR | Victor 25842 | Reisman compilations | 2:50–3:20 | Dance band |
| Stan Getz & Bob Brookmeyer | | 1953 (year only) | JS | Verve | *Stan Getz Plays* / Getz compilation | | Cool |
| Dave Pell Octet | Ronnie Lang, Donn Trenner, Don Fagerquist | date not found | JS | | *Rodgers and Hart* | | West Coast |
| Shelly Manne & His Men | Bill Holman, Joe Maini | date not found | JS | | *West Coast Sound* | | West Coast |
| Ella Fitzgerald | | 1956 (year only; album) | JS | *Rodgers and Hart Song Book* | same | | Vocal jazz |
| Frank Sinatra | | 1958 (year only) | JS sample | *For Only the Lonely* | same | | Vocal |
| Shirley Scott Trio | | 1960 | JS | *Like Cozy* | same | | Piano trio (Scott plays piano here) |
| Miles Davis (Carnegie Hall) | Hank Mobley, Wynton Kelly, Paul Chambers, Jimmy Cobb, Gil Evans orch. | 1961 (year only) | JS sample | | *At Carnegie Hall* | | Modal / orchestral |
| Cal Tjader | | date not found | JS sample | *Soul Sauce* | same | | Latin |
| Charlie Haden & Kenny Barron | | 1998 | JS | *Night and the City* | same | | Duo |

### 229. I'm Beginning to See the Light (aim 8)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| Harry James Orch., Kitty Kallen (**earliest-known**) | | 1944-11-21 | Wikipedia | Columbia | *Trumpet Blues: Best of Harry James* | 3:00–3:20 | Swing |
| Duke Ellington Orch., Joya Sherrill | Johnny Hodges, Lawrence Brown | 1944-12-01, New York | Wikipedia | Victor 20-1618 | Ellington 1944 compilations | 3:00–3:20 | Swing |
| Ella Fitzgerald & Ink Spots | | 1944–45 (date not found) | Wikipedia | Decca | compilations | 3:00 | Vocal pop |
| Don Byas | | 1946 | JS | | *Complete 1946–51 European Small Group* | | Swing / bop |
| Gerry Mulligan Quartet | Chet Baker, Carson Smith | 1953 (year only) | JS; Wikipedia | Pacific Jazz | *The Original Quartet with Chet Baker* | 2:50–3:30 | Cool |
| Count Basie & Joe Williams | | 1956 (year only) | Wikipedia | *The Greatest!!* | same | | Swing / vocal |
| Peggy Lee | | 1958 (year only) | Wikipedia | *Things Are Swingin'* | same | | Vocal jazz |
| Ellington & Armstrong | | date not found | JS sample | *Together for the First Time* | *The Great Summit* | | Trad / swing |

### 230. Just in Time (aim 8)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| Tony Bennett (**earliest-known**) | | 1956-09-19, NYC | Wikipedia | Columbia single | *Tony Bennett: The Beat of My Heart* / hits sets | 2:30–3:00 | Vocal pop / jazz |
| Peggy Lee | | 1958 (year only) | Wikipedia | *Jump for Joy* | same | | Vocal jazz |
| Frank Sinatra | Billy May arr. | 1958 (year only; album Come Dance With Me!) | JS; Wikipedia says 1959 | Capitol | same | 2:10–2:30 | Vocal swing |
| Blossom Dearie | | 1959 (year only) | Wikipedia | *Sings Comden and Green* | same | | Vocal jazz |
| Shirley Horn | | 1960 | Wikipedia | *Embers and Ashes* | same | | Vocal jazz |
| Sarah Vaughan | | 1962 | Wikipedia | *Sarah + 2* | same | | Vocal jazz |
| Anita O'Day & Cal Tjader | | 1962 (year only) | JS | *Time for 2* | same | | Vocal / Latin |
| Jimmy Heath & Brass | | 1963 (year only) | JS | *Swamp Seed* | same | | Hard bop |
| Scott Hamilton | | 1986 | JS | *The Right Time* | same | | Mainstream |
| Joshua Redman Quartet | | released 1995, session date not found | JS | *Spirit of the Moment* (live) | same | | Contemporary post-bop |

## Spotify matching

Done 2026-11-12: one batch of 48 query lines through `tracks:search` (no DAILY CAP or RATE LIMITED), then
`tracks:verify 221-230` (0 flags). Session dates were looked up by web search (Wikipedia album/song articles,
DAHR, Mosaic, bixbeiderbecke.com, michaelminn.net, AllMusic, ECU library catalog); the DAHR matrix pages for
Chelsea Bridge (HTTP 403) and the Wikipedia album articles were seen only through search-result summaries.
Rows with only a year, or whose track/session could not be tied to a date, were left out.

- **221 Chelsea Bridge.** Matched: Ellington, 1941-12-02 Hollywood (Victor 27740; Wikipedia song article and DAHR
  matrix PBS-061687 say December 2; this also settles the earlier "year only" question), *Never No Lament: The
  Blanton-Webster Band*, 2:53. Strayhorn solo, 1961 (year only, sources disagree on the month),
  *The Peaceful Side Of Jazz*, 3:17 (Wikipedia lists 3:15). Left out: Ben Webster with strings (the album page lists
  three 1954 dates and the song is credited to an earlier album; no track date), Mulligan/Webster (track date not
  assigned within Nov 3 - Dec 2, 1959), Ella (Song Book, year only), Four Freshmen, Strayhorn 1965, others without dates.
- **222 Have You Met Miss Jones.** Matched: Ella Fitzgerald, 1956-08-30 (Wikipedia/AllMusic give Aug 21-31; the day is
  from a session database), *Rodgers And Hart Song Book*, 3:45; McCoy Tyner Trio, 1962-11-14, *Reaching Fourth*, 3:46.
  Left out: Rines (no Spotify hit), Getz and Shearing (year only, only compilations found), Tjader (discography dates
  this track 1956-02-21 but no named page read), Lennie Niehaus, Roy Eldridge, Art Tatum, Joe Williams (year only).
- **223 In Your Own Sweet Way.** Matched: Miles Davis/Rollins, 1956-03-16 (Wikipedia *Collectors' Items*), RVG remaster, 4:37
  (marked first recording); Brubeck solo, 1956-04, *Brubeck Plays Brubeck*, 4:57; Wes Montgomery, 1960-01 (Jan 26 and 28),
  *The Incredible Jazz Guitar*, 4:55; Keith Jarrett Trio, 1994-06 (June 3-5), *At The Blue Note*, 17:59. Left out: Davis with
  Coltrane on *Workin'* (May 11 vs Oct 26, 1956 sessions; could not tell which holds this track), Newport Brubeck, Bill Evans,
  Glasper (no dated session).
- **224 Bugle Call Rag.** Matched: New Orleans Rhythm Kings, 1922-08-29 (first recording), issued as "Bugle Call Blues",
  Spotify album *Crying*, 2:22 (verify passes; the same group's *Bugle Call Rag* 2:16 on a Brunis compilation was not
  taken since its session is unknown). Left out: Chocolate Dandies, Rhythmakers (MusicBrainz 1932-04-18 only,
  personnel for this track unconfirmed), Goodman, Miller, Ella, Ray Charles, Stuff Smith, Buddy Rich (no sourced dates).
- **225 When You're Smiling.** Matched: Teddy Wilson/Billie Holiday/Lester Young, 1938-01-06 (DAHR matrix B22194, Mosaic),
  take 3 as on Brunswick 8070, *Lady Day: The Complete Billie Holiday On Columbia*, 2:49. Left out: Seger Ellis, Bruner
  (no Spotify hit), Armstrong 1929 (DAHR says 1929-09-11 but only later remakes surfaced), Armstrong 1956, Art Pepper
  (original *Modern Art* tracklist does not show the tune; Spotify copy is of unclear provenance), Wilson instrumental.
- **226 I'm Coming Virginia.** Matched: Ethel Waters 1926-09-18 (first), *Complete Jazz Series 1926 - 1929*, 3:05;
  Trumbauer/Bix 1927-05-13 (matrix 81083-B, OKeh 40843), *Bix And Tram*, 3:14; Whiteman/Crosby 1927-04-29 (Wikipedia song
  article), *The Essential Bing Crosby*, 3:11; Charlie Byrd live 1974-03 (Mar 1-3, venue disputed), *Byrd by the Sea*, 5:18.
  Left out: Teddy Wilson 1937, Goodman Carnegie Hall, Jimmy Rushing (not found / year only).
- **227 I Hear a Rhapsody.** Matched: Coltrane 1957-05-31, *Lush Life*, 6:01; Jackie McLean 1957-02-15, *Makin' the Changes*, 5:08.
  Left out: Barnet and Dorsey (only compilations of uncertain provenance with disagreeing lengths), Evans/Hall (sessions
  Apr 24 and May 14, 1962; track not assigned), Sinatra, Shearing, Sims/Brookmeyer, Blakey (year only).
- **228 Spring Is Here.** Matched: Leo Reisman/Felix Knight 1938-05-05 (DAHR, first), *Leo Reisman Hits Collection 1921-40*, 3:11;
  Miles Davis at Carnegie Hall 1961-05-19, complete-concert edition, 4:02; Haden/Barron live, Iridium, 1996-09 (Sept 20-22),
  *Night And The City*, 10:20. Left out: Shirley Scott (same performance appears on both *Like Cozy* and *The Shirley Scott
  Trio*, whose sessions differ), Getz (year only, long versions), Pell, Manne, Ella, Sinatra, Tjader.
- **229 I'm Beginning to See the Light.** Matched: Mulligan Quartet with Chet Baker 1953-04 (Apr 27/29/30), 10" LP take, 3:37;
  Basie/Joe Williams 1956 (Apr 28 and May 1), *The Greatest!!*, 3:06. Left out: Harry James/Kallen and Ellington/Sherrill
  (only unlabelled compilations or later remakes found), Ella/Ink Spots (no session date found), Peggy Lee (1:48 track,
  no sourced date), Don Byas, Armstrong/Ellington.
- **230 Just in Time.** Matched: Tony Bennett 1956-09-19 (first), *The Columbia Singles, Vol. 4*, 2:32; Shirley Horn 1960
  (year only), *Embers and Ashes*; Sarah Vaughan 1962-08-07, *Sarah Plus Two*, 2:20; Blossom Dearie 1959-04 (Apr 8-9),
  *Sings Comden and Green*; Joshua Redman Quartet 1995-03 (Mar 21-26), *Spirit of the Moment*, 8:49. Left out: Scott
  Hamilton (only a different album found), Sinatra, Peggy Lee, Anita O'Day, Jimmy Heath (year only, no search).
- **Not queried (year-only rows, no budget spent):** Seger Ellis search found nothing; Lennie Niehaus, Roy Eldridge, Art Tatum,
  Joe Williams, Four Freshmen, Strayhorn/Ruff, Stuff Smith, Ray Charles, Buddy Rich, Sinatra, Shearing and similar.
