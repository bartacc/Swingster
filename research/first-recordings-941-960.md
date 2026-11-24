# Research notes: first recordings and recording dates (#941–#960, LIGHT tier)

Data file: [`src/data/songs-941-960.ts`](../src/data/songs-941-960.ts). Written November 2026.

**Status:** Spotify matching done on 2026-11-22/23 (all 93 query lines ran; see "Spotify matching" at the end).
`// TODO pending Spotify match`; candidates are in the last section. Extended research (November 2026) done: dated-candidate counts are given per tune.

## Method

- JazzStandards.com stub pages (local text dumps): credits, year, "Listen and Compare" performers.
- ClassicJazzStandards.com has **no page** for any tune in this batch (checked against the slug list).
- Wikipedia song/album articles (fetched through the API): facts, several first-recording dates.
- UCSB DAHR dates came from search-result snippets only (direct fetches return 403); SecondHandSongs
  dates are likewise from search snippets (site not fetched).
- `documented` = a source explicitly says first recording; otherwise `earliest-known`.
- Earlier versions were looked for with web searches only; nothing deeper (no Dorsey/Lunceford ledgers).

- **Extended research (November 2026):** Sources read: Wikipedia song and album articles (fetched one at a time, no 429), billieholiday.be (Holiday session list), the Colorado Glenn Miller Archive page for "A String of Pearls", freddiegreen.org (Basie transcription page), and DAHR dates that appeared in search-result summaries (cited as adp.library.ucsb.edu; the alternate DAHR hosts shown in search results were never fetched). One direct DAHR fetch (adp.library.ucsb.edu objects/refer/59936) answered 403 and was not retried; SecondHandSongs, MusicBrainz and Discogs were not fetched and no database mirror was cited. Wikipedia lists with a bare year (for example the "So Rare", "Christmas Time Is Here", "Heat Wave" and "What a Wonderful World" articles) give release or unspecified years: those rows are marked "released YYYY" or "year per Wikipedia" and are counted only where a URL is given. Rows with no URL (carried over from round one) are marked "NOT counted". Fewer than 8 dated candidates is common here: most remaining versions of these tunes have no date in any source read. Nothing on fetched pages asked for any action.

## Per-song findings

### 941. Fine and Mellow: `documented`
Billie Holiday, 1939-04-20, Commodore (Wikipedia: "first recorded"). Wikipedia dates the Sound of Jazz TV performance to 1957 (day not stated).
- Dated candidates: 6.
### 942. Four Brothers: `earliest-known`
Woody Herman, 1947-12-27, Columbia (Wikipedia). Giuffre's own recordings: 1955 album (AllMusic: sessions 1954-02-19 to 1955-01-31), 1958 *The Four Brothers Sound* (sessions 1958-06-23 to 09-01).
- Dated candidates: 6.
### 943. Christmas Time Is Here: `earliest-known`, `1965`
Album sessions 1965-09-17 to 10-28 (Wikipedia); no per-track date found. Year on JazzStandards.com (1966) is later than the TV special (Dec 1965).
- Dated candidates: 9.
### 944. Time Out: `earliest-known`
Basie, Decca matrix 62513, 1937-08-09 (DAHR via search). Only one Wikipedia-like track listing seen credits Durham alone; JazzStandards.com credits Battle and Durham, kept.
- Dated candidates: 2.
### 945. What a Wonderful World: `documented`
Louis Armstrong, 1967-08-16 (Wikipedia). Thiele = "George Douglas" pseudonym; the data lists Thiele and Weiss.
- Dated candidates: 7.
### 946. So Rare: `earliest-known`
Carl Ravell, 1937-06-04 (Wikipedia calls it the earliest recording; unclear whether first released, so not `documented`).
- Dated candidates: 7. Extended research: Jimmy Ray (1937-07-09) and Lombardo (1937-07-16) are DAHR dates (search); both are after Ravell 1937-06-04. Edgar Hayes: DAHR says 1937-09-07, Wikipedia lists 1942.
### 947. You Made Me Love You: `earliest-known`
Al Jolson, 1913-06-04 (Wikipedia: "one of the earliest"). Grace La Rue 1913-08-22.
- Dated candidates: 7.
### 948. Opus One: `earliest-known`
Tommy Dorsey as "Opus No. 1", 1944-11-14, Victor D4VB-1033. Anita O'Day/Krupa 1945-08-21 (78rpm listing; MusicBrainz shows a conflicting 1945-08-02 entry). Year 1943 is JazzStandards.com's.
- Dated candidates: 2.
### 949. Easy Does It — `earliest-known` (changed in sweep: was Bob Chester 1940)
Bob Chester, 1940-01-02 (DAHR BS-044546). Dorsey Victor BS-044018 has a lower matrix number; **its date was not seen, so Dorsey may be earlier.** Basie Columbia/Okeh matrix WCO 26659: 1940-03-20 per one discography, "April 1940" per SecondHandSongs. Co-writer shown as Trummy Young (one Victor label says Jimmy Young).
- **Sweep:** the old entry was Bob Chester, 1940-01-02. DAHR (search snippets): Tommy Dorsey Orchestra, Victor BS-044018, 1939-10-25, Chicago Studio A, take 2 issued on Victor 26429 (release 1939-12-08, coupled with BS-044016 “Am I proud?”). Changed to Dorsey, `earliest-known`; added two DAHR facts. Source: https://adp.library.ucsb.edu/index.php/matrix/refer/200041010
- Dated candidates: 4.
### 950. All My Life: `earliest-known`
Phil Regan, 1936-02-20 (SecondHandSongs via snippet; unverified). Willie Bryant/Taft Jordan 1936-04-09 (Victor BS-99973); Fats Waller listed "08.04.1936" (ambiguous day/month).
- Dated candidates: 1 (extended research: Fats Waller 1936-04-08 confirmed by DAHR via search, Victor 25296 BS-101189; round-one rows lack URLs). A Teddy Wilson listing dated 1936-03-17 was seen in a search summary only.
### 951. Straighten Up and Fly Right: `earliest-known`
King Cole Trio, 1943-11-30 (Wikipedia). JazzStandards.com says 1944. Andrews Sisters 1944 (chart year, no session date).
- Dated candidates: 4.
### 952. Maiden Voyage: `earliest-known`
Hancock, 1965-03-17 (Wikipedia). An earlier attempt on 1965-03-11 (derived from "six days earlier") was rejected and lost.
- Dated candidates: 5.
### 953. The Creole Love Call: `earliest-known`
Ellington, 1927-10-26, Victor 21137 (discography entries; New York vs Camden NJ disputed). JazzStandards.com's 1928 is the release/chart year. Composer credit on JazzStandards.com is Ellington alone; Wikipedia adds Miley and Jackson.
- Dated candidates: 3.
### 954. Singin' in the Rain: `earliest-known`
The Rounders, 1929-04-26 (SecondHandSongs via snippet; **unverified**). Cliff Edwards 1929-05-28 (Columbia 1869-D).
- Dated candidates: 6.
### 955. Idaho — `earliest-known` (changed in sweep: was Goodman 1942)
Benny Goodman, 1942-05-14. **Doubtful:** Yvonne King (Victor, 1941) and Alvino Rey (1941) mentioned without session dates, and could be earlier.
- **Sweep:** the old entry was Goodman, 1942-05-14. DAHR (search snippets): Alvino Rey Orchestra with Yvonne King, Victor BS-067885, 1941-09-19, issued Bluebird B-11331 (1941-10-24) with BS-067886; 45worlds gives the same session date. Changed to Rey/King, `earliest-known`. Source: https://adp.library.ucsb.edu/index.php/objects/refer/59936
- Dated candidates: 2. Extended research: DAHR (search) confirms Alvino Rey/Yvonne King 1941-09-19 "Idaho", composer Jesse Stone, Bluebird B-11331 (released 1941-10-24). Wikipedia dates the Stone sheet music to 1942 and does not name a first recording.
### 956. Sweethearts on Parade: `earliest-known`
Guy Lombardo, 1928-11-10, Chicago. Dec 1928 / 1930 Armstrong versions follow.
- Dated candidates: 4.
### 957. Temptation: `earliest-known`
Bing Crosby, 1933-10-22 (Wikipedia).
- Dated candidates: 8.
### 958. Auld Lang Syne — `earliest-known` (changed in sweep: was null)
Traditional; no dated first recording found.
- **Sweep:** was null. DAHR (search snippets): Berliner matrix 899, Diamond Four, October 1897, New York, issued Berliner 899 (7-in.). Other early versions: Walter B. Rogers / Sousa’s Band Victor pre-matrix A-375, 1900-10-05; Leeds & Catlin cylinder by George J. Gaskin, 1899–1902; Edison Male Quartette cylinder 2202, “circa 1898” (tinfoil.com, read). originals.be’s claim of an 1890 Berliner recording is unsourced. Set to `1897-10`, `earliest-known`. Sources: https://adp.library.ucsb.edu/index.php/matrix/refer/2000148272 , https://tinfoil.com/cm-1212.htm
- Dated candidates: 3.
### 959. Heat Wave: `earliest-known`
Ethel Waters, 1933-10-10 (DAHR via snippet). Casa Loma/Mildred Bailey 1933 hit undated.
- Dated candidates: 6.
### 960. String of Pearls: `earliest-known`
Glenn Miller, **1941-11-03** (corrected in extended research from 11-08: DAHR Victor BS-068068 snippet, Colorado Glenn Miller Archive and Spragg notes give 11-03; Wikipedia contradicts itself, infobox 11-03 vs text 11-08). `src/` still has 1941-11-08. Dated candidates: 3.

## Pending Spotify match

Only values read in a source are filled; blank = not found. Style notes are my classification. "NOT counted" = no URL or too uncertain to count as a dated candidate. "Dated candidates" counts rows with a session date, year, or marked original release year and a source URL.

### 941. Fine and Mellow
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Billie Holiday (**first**) | Frankie Newton (tp obligato) | 1939-04-20 | Wikipedia https://en.wikipedia.org/wiki/Fine_and_Mellow ; billieholiday.be https://billieholiday.be/song/0077_fine_and_mellow.html | Commodore 526 (B-side of "Strange Fruit") | Billie Holiday Songbook / Commodore | | Vocal jazz / swing |
| Billie Holiday, The Sound of Jazz | Ben Webster, Lester Young, Vic Dickenson, Gerry Mulligan, Coleman Hawkins, Roy Eldridge, Mal Waldron | 1957-12-05 (CBS rehearsal/recording, Columbia CL1098) and 1957-12-08 (broadcast) | billieholiday.be https://billieholiday.be/song/0077_fine_and_mellow.html (Wikipedia gives 1957 only) | | The Sound of Jazz | | Mainstream |
| Billie Holiday with Chico Hamilton Quintet | | 1956-11-10 | billieholiday.be https://billieholiday.be/song/0077_fine_and_mellow.html (listing shows two Nov 10 entries; issue not checked) | | | | Vocal / cool |
| Nina Simone, At Town Hall (live, with Wilbur Ware bass, Ben Riley drums) | Nina Simone p, vo | 1959-09-12 (live; the studio tracks are Oct 1959) | Wikipedia https://en.wikipedia.org/wiki/Nina_Simone_at_Town_Hall | Colpix 1959 | At Town Hall | 3:32 | Vocal jazz |
| Ella Fitzgerald, Fine and Mellow | Harry Edison tp, Clark Terry tp, Zoot Sims ts, Eddie "Lockjaw" Davis ts, Joe Pass g, Tommy Flanagan p, Ray Brown b, Louie Bellson d | 1974-01-08 | Wikipedia https://en.wikipedia.org/wiki/Fine_and_Mellow_(Ella_Fitzgerald_album) | Pablo, 1979 | Fine and Mellow | 6:05 | Vocal jazz / swing |
| Dee Dee Bridgewater, To Billie with Love | James Carter reeds, Edsel Gomez p, Christian McBride b, Lewis Nash d | 2009-06-05 to 2009-06-07 | Wikipedia https://en.wikipedia.org/wiki/Eleanora_Fagan_(1915–1959):_To_Billie_with_Love_from_Dee_Dee_Bridgewater | EmArcy, 2010 | Eleanora Fagan (1915-1959): To Billie with Love | 4:55 | Vocal jazz |
| Alberta Hunter | | date not found | | | Alberta Hunter Vol. 4 | | Blues / vocal (NOT counted) |
| Lou Rawls | | date not found | | | Best of Lou Rawls: Capitol Jazz & Blues Sessions | | Soul jazz / vocal (NOT counted) |
| Gene Ammons, Fine and Mellow | | 1972-10-28 to 11-01 (AllMusic snippet only; page URL not pinned) | search snippet | released 2003 | Fine and Mellow | | Soul jazz (NOT counted) |

Dated candidates: 6 (fewer than 8: Rawls, Hunter, Cassidy and Carmen McRae versions have no date in any source read)

### 942. Four Brothers
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Woody Herman Orchestra (**first found**) | Zoot Sims, Serge Chaloff, Herbie Steward, Stan Getz | 1947-12-27 | Wikipedia (https://en.wikipedia.org/wiki/The_Four_Brothers_Sound for the 1947 origin) | Columbia | The Era of Woody Herman | | Big band / bebop-era swing |
| Jimmy Giuffre (1955 album) | | 1954-02-19 to 1955-01-31 (album span) | AllMusic via search; https://en.wikipedia.org/wiki/Jimmy_Giuffre_(album) | Capitol, 1955 | Four Brothers | | Cool / West Coast |
| Jimmy Giuffre, The Four Brothers Sound | overdubbed tenors | 1958-06-23 to 1958-09-01 (album span) | AllMusic via search; https://en.wikipedia.org/wiki/The_Four_Brothers_Sound | Atlantic, 1959 | The Four Brothers Sound | | Cool |
| Al Cohn, Zoot Sims, Herbie Steward, Serge Chaloff: The Four Brothers... Together Again! | Elliot Lawrence p, Buddy Jones b, Don Lamond d | 1957-02-11 | Wikipedia https://en.wikipedia.org/wiki/The_Four_Brothers..._Together_Again! | Vik LX 1096 | The Four Brothers... Together Again! | 3:46 | Cool / mainstream |
| Anita O'Day Sings the Winners (vocalese, Marty Paich arr.) | Marty Paich cond. | 1958 (year only; one reissue listing says 1958-04-03, not confirmed) | Wikipedia https://en.wikipedia.org/wiki/Anita_O%27Day_Sings_the_Winners | Verve, 1958 | Anita O'Day Sings the Winners | 2:23 | Vocal jazz |
| The Manhattan Transfer Live | | 1978-04-23 (Manchester), 04-28 (Bristol), 05-02 (Hammersmith Odeon) | Wikipedia https://en.wikipedia.org/wiki/The_Manhattan_Transfer_Live | Atlantic, 1978 | The Manhattan Transfer Live | 3:56 | Vocal group |
| Serge Chaloff | | date not found | | | Boston, 1950 | | Bebop |
| Jon Hendricks; Harry Allen | | date not found | | | Sing a Song of Basie; Tenors Anyone? | | Vocal / contemporary |

Dated candidates: 6 (fewer than 8: no dates found for Chaloff, Hendricks, Allen, Supersax)

### 943. Christmas Time Is Here
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Vince Guaraldi Trio (**first found**; instrumental and children's-choir vocal) | Fred Marshall, Jerry Granelli (album credits) | 1965-09-17 to 1965-10-28 (sessions); track date not found | Wikipedia https://en.wikipedia.org/wiki/Christmas_Time_Is_Here | Fantasy, Dec 1965 | A Charlie Brown Christmas | | Cool / mainstream |
| Ron Escheté | | released 1982 | Wikipedia https://en.wikipedia.org/wiki/Christmas_Time_Is_Here | | Christmas Impressions | | Jazz guitar |
| David Benoit | | released 1983 | same | | Christmastime | | Contemporary jazz piano |
| Patti Austin | | released 1989 | same | | Happy Anniversary, Charlie Brown | | Vocal jazz |
| Rosemary Clooney | | released 1996 | same | | White Christmas | | Vocal / pop-jazz |
| Grover Washington Jr. | | released 1997 | same | | Breath of Heaven: A Holiday Collection | | Smooth jazz |
| Diana Krall | | released 2005 | same | | Christmas Songs | | Vocal jazz |
| Sarah McLachlan with Diana Krall (piano) | Diana Krall p | released 2006 (Wintersong; album recorded 1994 and spring-summer 2006, track date not found) | https://en.wikipedia.org/wiki/Wintersong | Nettwerk/Arista, 2006 | Wintersong | 3:59 | Vocal / pop-jazz |
| Tony Bennett | | released 2008 | https://en.wikipedia.org/wiki/Christmas_Time_Is_Here | | A Swingin' Christmas | | Vocal jazz |
| Dianne Reeves; Kermit Ruffins | | dates not found | | | Christmas Time Is Here; Christmas Time Is Here | | Vocal jazz (NOT counted) |

Dated candidates: 9

### 944. Time Out
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Count Basie Orchestra (**first found**) | Herschel Evans, Lester Young (per Complete Decca listing in a search summary) | 1937-08-09, New York | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000290626 (Decca matrix 62513, issued Decca 1538) | Decca 1538 | Complete Original American Decca Recordings / Swingsation | ~3:01 (Wikipedia track list) | Swing |
| Count Basie, The Count Basie Story (re-recording) | | 1960-07-13 | freddiegreen.org https://m.freddiegreen.org/transcriptions/timeout.html | Roulette SRB-1 | The Count Basie Story | | Big band |
| New Jazz Trio; Stefano Benini Quartet | | dates not found | | | First Live; Groovin' Flute | | Contemporary (NOT counted) |

Dated candidates: 2 (fewer than 8: a rarely recorded tune; no other dated version found in 2 searches)

### 945. What a Wonderful World
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Louis Armstrong (**first**) | Artie Butler arr. | 1967-08-16, United Western Recorders, Las Vegas | Wikipedia https://en.wikipedia.org/wiki/What_a_Wonderful_World | ABC single | What a Wonderful World | | Traditional / pop-jazz |
| Tony Bennett & k.d. lang | Lee Musiker p, Clayton Cameron d, Paul Langosch b, Gray Sargent g, Scott Hamilton ts | 2002-03 | Wikipedia https://en.wikipedia.org/wiki/A_Wonderful_World_(Tony_Bennett_and_k.d._lang_album) | Columbia, 2002-11-05 | A Wonderful World | 3:23 | Vocal jazz |
| Stacey Kent | Jim Tomlinson, Graham Harvey, John Parricelli, Dave Chamberlain, Matt Skelton | released 2007 (recording dates not stated) | Wikipedia https://en.wikipedia.org/wiki/Breakfast_on_the_Morning_Tram | Blue Note, 2007 | Breakfast on the Morning Tram | | Vocal jazz |
| Willie Nelson | | released 1988 | https://en.wikipedia.org/wiki/What_a_Wonderful_World | | What a Wonderful World | | Country / standards |
| Anne Murray | | released 1999 | same | | What a Wonderful World | | Pop / vocal |
| Rod Stewart with Stevie Wonder | | released 2004 (J Records, 2004-10-19) | https://en.wikipedia.org/wiki/Stardust:_The_Great_American_Songbook,_Volume_III | | Stardust: The Great American Songbook, Volume III | 4:30 | Pop standards |
| Robert Wyatt with Ros Stephen and Gilad Atzmon | | released 2010 | https://en.wikipedia.org/wiki/What_a_Wonderful_World | | For the Ghosts Within | | Vocal / contemporary |
| Toots Thielemans; Mark Sherman | | dates not found | | | Toots Thielemans & Kenny Werner; Spiral Staircase | | NOT counted |

Dated candidates: 7 (fewer than 8: most jazz versions undated in the sources read; several counted rows are release years)

### 946. So Rare
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Carl Ravell Orchestra (**first found**) | | 1937-06-04 | Wikipedia https://en.wikipedia.org/wiki/So_Rare | | (unlikely on Spotify) | | Dance band |
| Jimmy Ray Orchestra | | 1937-07-09, New York (snippet) | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200028211 | Bluebird B-7077 | | | Dance band |
| Guy Lombardo, Carmen Lombardo | | 1937-07-16, New York (snippet; take 2, issue status unknown) | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200028291 | | | | Sweet band |
| Edgar Hayes Quintet | | 1937-09-07 per DAHR snippet (Wikipedia lists 1942: conflict) | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000290688 (snippet) | Decca | | | Swing |
| Jimmy Dorsey (Fraternity hit) | Artie Malvin Singers | 1956-11-11 | Wikipedia https://en.wikipedia.org/wiki/So_Rare | Fraternity, 1957 | Big Bands of the Swingin' Years | | R&B-flavored big band |
| Mose Allison, Swingin' Machine | Jimmy Knepper tb, Jim Reider ts, Addison Farmer b, Frankie Dunlop d | 1962-11-09 | Wikipedia https://en.wikipedia.org/wiki/Swingin%27_Machine | Atlantic, 1963 | Swingin' Machine | 5:02 | Piano / vocal |
| Joe Pass and Jimmy Rowles, Checkmate | | 1981-01-12, Spectrum Studios, Venice CA | Wikipedia https://en.wikipedia.org/wiki/Checkmate_(Joe_Pass_and_Jimmy_Rowles_album) | Pablo, 1981 | Checkmate | 4:24 | Guitar / piano duo |
| Ella Fitzgerald (Like Someone in Love) | | bonus track on the 1991 CD; session of that track not confirmed (album sessions 1957-10-15 and 10-28) | Wikipedia https://en.wikipedia.org/wiki/Like_Someone_in_Love_(Ella_Fitzgerald_album) | | Like Someone in Love | 3:34 | Vocal jazz (NOT counted) |
| Henry King (Decca matrix 62255); Gus Arnheim | | date not found | | | | | NOT counted |
| George Shearing; Sidney Bechet | | dates not found | | | Like Fine Wine; High Society | | NOT counted |

Dated candidates: 7 (fewer than 8: Henry King, Arnheim, Shearing, Bechet undated)

### 947. You Made Me Love You
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Al Jolson (**earliest found**) | | 1913-06-04 | Wikipedia https://en.wikipedia.org/wiki/You_Made_Me_Love_You_(I_Didn't_Want_to_Do_It) | Columbia A-1374 | Jolson compilations | | Early popular |
| Grace La Rue (cond. Kennedy Russell) | | 1913-08-22, London | same | HMV 03343 | | | Early popular |
| Judy Garland | | 1937-09-24 | same | Decca 1463 | Garland compilations | | Pop / vocal |
| Bing Crosby with The Merry Macs | | 1940-07-23 | same | Decca | Crosby compilations | | Pop / vocal |
| Harry James Orchestra | | 1941 (search snippets conflict: 1941-05-20 per DAHR/Songfacts snippet, 1941-06-10 per a 45worlds listing; only the year is given) | same (year) | Columbia, hit late 1941 | Best of the Big Bands | | Swing |
| Al Jolson (re-recording) | | 1946-03-20 | same | Decca 23613 | | | Early popular |
| Harry Nilsson | | released 1973 | same | | A Little Touch of Schmilsson in the Night | | Vocal standards |
| Earl Hines; Pee Wee Russell; Julie London | | dates not found | | | The Earl of Hines; Pee Wee Russell with Alex Welsh; Very Best of Julie London | | NOT counted |

Dated candidates: 7 (fewer than 8: jazz versions (Hines, Russell, London) undated)

### 948. Opus One
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Tommy Dorsey Orchestra (**first found**, "Opus No. 1") | | 1944-11-14 (Victor D4VB-1033) | DAHR (snippet) https://adp.library.ucsb.edu/index.php/mastertalent/detail/103345/Dorsey_Tommy?Matrix_page=100000 ; https://en.wikipedia.org/wiki/Opus_No._1 | Victor 20-1608 | Best of Tommy Dorsey | | Swing |
| Gene Krupa Orchestra, Anita O'Day | | 1945-08-21 (one source says 08-02) | 78rpm listing; MusicBrainz (no URL kept) | Columbia 37224 (1947) | Let Me Off Uptown | | Swing vocal (NOT counted: no URL) |
| Gene Krupa Big Band, Drummer Man (Anita O'Day, Roy Eldridge) | | 1956-02-15 (snippet) | musicfactsdb https://musicfactsdb.com/Recording/Index/614640 (snippet) | Verve | Drummer Man | | Big band |
| Ted Heath; Erroll Garner; Anita O'Day (later) | | dates not found | | | Listen to My Music; Best of Erroll; Day & Night Vol. 2 | | NOT counted |

Dated candidates: 2 (fewer than 8: few dated versions found in 2 searches; Krupa 1945 lacks a URL)

### 949. Easy Does It
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Tommy Dorsey Orchestra (**first found**) | | 1939-10-25, Chicago | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200041010 (snippet) | Victor 26429 | | | Swing |
| Bob Chester Orchestra | | 1940-01-02 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200041095 | Bluebird | | | Swing |
| Smoothies | | 1940-01-03, New York | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200041851 | Bluebird B-10640 | | | Vocal group |
| Count Basie | | 1940-03-20 (one source; another says April 1940) | discography via search (no URL) | Columbia/Okeh | Basie compilations | | Swing (NOT counted: no URL) |
| Sonny Stitt with Oscar Peterson Trio | Oscar Peterson p, Ray Brown b, Ed Thigpen d | 1959-05-18 | Wikipedia https://en.wikipedia.org/wiki/Sonny_Stitt_Sits_in_with_the_Oscar_Peterson_Trio | Verve, 1959 | Sonny Stitt Sits In with the Oscar Peterson Trio | 5:21 | Bop / piano trio |
| Peggy Lee, Close Enough for Love | | 1979-05-30/31 | sessiondays (search snippet) | | Close Enough for Love | | **Different song with the same title** (Hazard/Lee), NOT counted |
| Ray Brown Trio | | date not found ("(Un)Easy Does It" 1974-05-22 seen once, not tied to the Soular Energy album) | | | Soular Energy | | Bop (NOT counted) |

Dated candidates: 4 (fewer than 8: sourced dates found for only 4 versions)

### 950. All My Life
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Phil Regan (**first found**) | | 1936-02-20 (unverified) | SecondHandSongs via search (no URL kept) | | | | Film song (NOT counted: unverified) |
| Willie Bryant Orch., Taft Jordan | | 1936-04-09 | Victor BS-99973 via search (no URL) | Victor | | | Swing (NOT counted: no URL) |
| Fats Waller and His Rhythm | | 1936-04-08, New York (DAHR matrix BS-101189; 45worlds agrees) | DAHR https://adp.library.ucsb.edu/index.php/objects/refer/23553 (Victor 25296) | Victor 25296 | | | Swing |
| Teddy Wilson Orchestra | | 1936-03-17 (listing seen in a search summary; no URL) | | | | | Swing (NOT counted) |
| Carmen McRae | | date not found | | | Carmen McRae for Lovers | | Vocal jazz |

Dated candidates: 1 (fewer than 8: round-one rows lack URLs; Wilson 1936-03-17 is later than Regan 1936-02-20 only if Regan is real)

### 951. Straighten Up and Fly Right
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| King Cole Trio (**first found**) | | 1943-11-30, Hollywood | Wikipedia | Capitol | Unforgettable Jazz / Cole compilations | | Swing trio |
| Oscar Peterson, With Respect to Nat | Hank Jones p, Ray Brown b, Herb Ellis g, Mel Lewis d, Manny Albam arr. | 1965-10-28 to 1965-11-13 (album span) | Wikipedia https://en.wikipedia.org/wiki/With_Respect_to_Nat | Mercury/Limelight, 1965 | With Respect to Nat | 2:25 | Piano / big band |
| Yusef Lateef, The Golden Flute | Hugh Lawson p, Herman Wright b, Roy Brooks d | 1966-06-16, Van Gelder Studio | Wikipedia https://en.wikipedia.org/wiki/The_Golden_Flute | Impulse! A-9125, 1967 | The Golden Flute | 3:28 | Hard bop |
| Carmen McRae, Velvet Soul | | released 1975 (round-one note said 1972; Wikipedia disambiguation page says 1975: conflict) | Wikipedia https://en.wikipedia.org/wiki/Velvet_Soul | | Velvet Soul | | Vocal jazz |
| Andrews Sisters | | 1944 (chart year) | Wikipedia | | | | Vocal group (NOT counted: chart year) |
| Buddy Tate | | 1984 album *Just Jazz* (release year) | Wikipedia (no URL kept) | | | | Swing (NOT counted) |

Dated candidates: 4 (fewer than 8: remaining versions undated; Cole row cites Wikipedia song article, URL https://en.wikipedia.org/wiki/Straighten_Up_and_Fly_Right unverified by me this round)

### 952. Maiden Voyage
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Herbie Hancock (**first found**) | George Coleman, Freddie Hubbard, Ron Carter, Tony Williams | 1965-03-17 | Wikipedia | Blue Note BLP 4195 | Maiden Voyage (Rudy Van Gelder Edition) | | Modal / post-bop |
| Bobby Hutcherson, Happenings | Herbie Hancock p, Bob Cranshaw b, Joe Chambers d | 1966-02-08, Van Gelder Studio | Wikipedia https://en.wikipedia.org/wiki/Happenings_(Bobby_Hutcherson_album) | Blue Note BST 84231, 1967 | Happenings | 5:49 | Post-bop |
| Ramsey Lewis Trio | Cleveland Eaton b, Maurice White d | 1968-04 | Wikipedia https://en.wikipedia.org/wiki/Maiden_Voyage_(Ramsey_Lewis_album) | Cadet LPS-811, 1968 | Maiden Voyage | 4:45 | Soul jazz |
| Grant Green, Alive! | Claude Bartee ts, Willie Bivens vib, Ronnie Foster org, Idris Muhammad d | 1970-08-15, Cliche Lounge, Newark (Maiden Voyage is a bonus track of the 1993 CD; date taken from the album infobox) | Wikipedia https://en.wikipedia.org/wiki/Alive!_(Grant_Green_album) | Blue Note, 1970 | Alive! | 10:58 | Soul jazz |
| Herbie Hancock, Dedication (solo) | | 1974-07-29, Tokyo | Wikipedia https://en.wikipedia.org/wiki/Dedication_(Herbie_Hancock_album) | CBS/Sony, 1974-09-21 | Dedication | 7:44 | Solo piano |
| Maynard Ferguson; Robert Glasper | | dates not found | | | Verve Jazz Masters 52; Mood | | NOT counted |

Dated candidates: 5 (fewer than 8: further versions not found with dates in this round)

### 953. The Creole Love Call
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington Orch., Adelaide Hall (**first found**) | Bubber Miley, Rudy Jackson, Louis Metcalf, Tricky Sam Nanton, Harry Carney | 1927-10-26 (Camden NJ per DAHR; one Fitt entry says New York) | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/800013629 (Victor BVE-39370) | Victor 21137 | Ellington 1920s compilations | | Early jazz / jungle style |
| Rahsaan Roland Kirk, The Inflated Tear | Rahn Burton p, Steve Novosel b, Jimmy Hopps d | 1967-11-27 to 1967-11-30, Webster Hall | Wikipedia https://en.wikipedia.org/wiki/The_Inflated_Tear | Atlantic, 1968-06-14 | The Inflated Tear | 3:53 | Post-bop |
| Herbie Mann, Today! | Dave Pike vib, Earl May b, Bruno Carr d, Patato Valdes cga, Oliver Nelson arr. | 1965 (Wikipedia gives conflicting days in Nov/Dec 1965) | Wikipedia https://en.wikipedia.org/wiki/Today!_(Herbie_Mann_album) | Atlantic, 1966 | Today! | 3:46 | Latin-ish jazz |
| Barbara Hendricks / Monty Alexander Trio | | date not found | | | Gershwin & Ellington | | NOT counted |

Dated candidates: 3 (fewer than 8: few dated versions found; the Ellington Uptown album does not contain this tune)

### 954. Singin' in the Rain
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| The Rounders (**first found, unverified**) | | 1929-04-26 | SecondHandSongs via search (no URL) | | | | NOT counted |
| Cliff Edwards | | 1929-05-28, Los Angeles | search snippet / 45worlds (no URL) | Columbia 1869-D | | | Vocal (NOT counted) |
| Annette Hanshaw | | 1929 (collection volume title) | Wikipedia https://en.wikipedia.org/wiki/Singin%27_in_the_Rain_(song) | | Volume 6 1929 | | Vocal |
| Valaida Snow with Billy Mason Orch. | | 1935-04-26 | Wikipedia https://en.wikipedia.org/wiki/Singin%27_in_the_Rain_(song) | Parlophone F-165 | | | Swing vocal |
| Sonny Stitt, Plays Jimmy Giuffre Arrangements | | released 1959 | same | | | | Bop |
| Joe Williams, Then and Now | | released 1984 | same | | | | Vocal jazz |
| Jamie Cullum, Twentysomething | | released 2003 | same | | Twentysomething | | Jazz-pop |
| Carmen Bradford, Home With You | | released 2004 | same | | Home With You | | Vocal jazz |
| Wild Bill Davison | | live 1955 Miami Beach (per album title) | JS sample | | Live 1955 Miami Beach | | Dixieland (NOT counted) |

Dated candidates: 6 (fewer than 8: the two earliest rows lack URLs; Wikipedia gives only years for later versions)

### 955. Idaho
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Alvino Rey Orch., Yvonne King (**earliest dated**; DAHR composer credit Jesse Stone) | Leonard Joy sup. | 1941-09-19, New York | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200052170 | Bluebird B-11331 (1941-10-24) | | | Swing |
| Benny Goodman (Dick Haymes, vocal) | | 1942-05-14, New York | 78rpm listing (no URL) | | The Best Of | | Swing (NOT counted: no URL) |
| Guy Lombardo | | 1942-06-02 | DAHR 70806 via search (no URL) | Decca | | | Sweet band (NOT counted) |
| Lou Donaldson, The Time Is Right | | 1959-10-31 (snippet) | musicfactsdb https://musicfactsdb.com/Recording/Index/9170727 (snippet) | Blue Note | The Time Is Right | | Hard bop |
| Art Tatum; Oscar Peterson (JATP Lausanne 1953); Erroll Garner; Al Cohn; Harry Edison/Buddy Tate | | dates not found | | | | | NOT counted |

Dated candidates: 2 (fewer than 8: most dates in round one lack URLs; many versions undated)

### 956. Sweethearts on Parade
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Guy Lombardo (**earliest dated**) | Carmen Lombardo | 1928-11-10, Chicago | Canadian Songwriters HoF https://www.cshf.ca/?p=2581 | Columbia 1628-D | | | Sweet dance band |
| Ford and Glenn | | 1928-12-12, New York | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000036977 (snippet) | Columbia | | | Vocal duo |
| Lillie Delk Christian | Louis Armstrong, Mancy Cara | 1928-12-12, Chicago (DAHR W402208; Syncopated Times says 12-11) | no URL kept | OKeh 8650 | Armstrong rare recordings | | NOT counted |
| Lew White | | 1929-02-18 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000228577 (snippet) | Brunswick | | | Organ |
| Louis Armstrong | Les Hite band | 1930-12-23, Los Angeles | Dippermouth blog https://dippermouth.blogspot.com/2020/03/six-minutes-with-satch-rockin-chair.html | OKeh / Columbia 2688-D (issued 1932) | The Big Band Recordings 1930–32 | | Early jazz |
| Pete Fountain; George Girard; Ralph Sutton | | dates not found | | | Pete Fountain's New Orleans; Sounds of New Orleans Vol. 1; Sunday Session | | NOT counted |

Dated candidates: 4 (fewer than 8: jazz versions from the LP era undated)

### 957. Temptation
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Bing Crosby, Lennie Hayton Orch. (**earliest dated**) | | 1933-10-22 | Wikipedia https://en.wikipedia.org/wiki/Temptation_(1933_song) | | Crosby compilations | | Pop / dance band |
| Ferde Grofé Orch., Al Dary | | 1933-11-21 | same | | | | Dance band |
| Artie Shaw Orch. | | 1940-09-07 | same | | The Essential Artie Shaw | | Swing |
| Bing Crosby, John Scott Trotter Orch. | | 1945-03-03 | same | | | | Pop |
| Perry Como | | 1945 (year only) | same | | | | Pop |
| Billy Eckstine | | 1947-12-30 | same | | Everything I Have Is Yours | | Vocal jazz |
| Mario Lanza | | 1951-11-29 (Radio Recorders) | same | RCA, Jan 1952 | | | Operatic pop |
| The Everly Brothers | | released 1961-05 | same | Warner Bros. WB5220 | | | Pop |
| Charlie Parker; Freddie Hubbard / Kirk Lightsey | | dates not found | | | Night and Day; Temptation | | NOT counted |

Dated candidates: 8

### 958. Auld Lang Syne
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Diamond Four (**first found**) | | 1897-10, New York | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000148272 | Berliner 899 | | | Vocal quartet (not on Spotify) |
| Guy Lombardo and his Royal Canadians | Lombardo Trio (vo) | 1947-09-29, New York | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000302309 | Decca 24260 | Lombardo New Year's compilations | | Sweet band |
| Guy Lombardo and his Royal Canadians (re-recording) | | 1961-08-04, New York | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000329201 | Decca DL7-4177 | | | Sweet band |
| Duke Ellington | | date not found (a list gives 1962 or 1964; not confirmed) | | Reprise | The Reprise Studio Recordings | | Big band (NOT counted) |
| Lou Rawls; Kenny G; Al Grey; Ted Heath; Jo Stafford | | dates not found (Kenny G "Millennium Mix" released 1999, source not pinned) | | | Lou Rawls Christmas; Faith; Christmas Stockin' Stuffer; Listen to My Music Vol. III '47–'48; Songs of Scotland | | NOT counted |

Dated candidates: 3 (fewer than 8: traditional tune; most jazz versions undated; Guy Lombardo 1949 Decca 65215 date not read)

### 959. Heat Wave
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Ethel Waters, Ben Selvin Orch. (**earliest dated**) | | 1933 (1933-10-10 per an earlier DAHR W152521 snippet, URL not kept) | Wikipedia https://en.wikipedia.org/wiki/Heat_Wave_(Irving_Berlin_song) (year) | Columbia 2826-D | The Incomparable Ethel Waters | | Vocal / show |
| Casa Loma Orch., Mildred Bailey | | 1933 (day not found) | same | | | | Dance band |
| Lee Wiley, Lee Wiley Sings Irving Berlin | | year 1952 per Wikipedia (recording vs release not stated) | same | | Lee Wiley Sings Irving Berlin | | Vocal jazz |
| Margaret Whiting | | 1955 (year per Wikipedia) | same | Capitol CL14242 | | | Vocal |
| Bing Crosby, Bing Sings Whilst Bregman Swings | | 1956 (album year per Wikipedia) | same | | Bing Sings Whilst Bregman Swings | | Vocal / swing |
| Ella Fitzgerald, Irving Berlin Song Book | Paul Weston arr. | 1958-03-13 to 1958-03-19 | Wikipedia https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_the_Irving_Berlin_Song_Book | Verve MGV 4019-2, 1958 | Ella Fitzgerald Sings the Irving Berlin Songbook | 2:25 | Vocal jazz |
| Shirley Scott; Ernestine Anderson; Bill Cunliffe | | dates not found | | | Talkin' Verve; Ernestine Anderson; Imaginacion | | NOT counted |

Dated candidates: 6 (fewer than 8: jazz versions by Scott, Anderson, Cunliffe undated)

### 960. String of Pearls
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Glenn Miller Orch. (**earliest dated**) | Bobby Hackett (cornet), Tex Beneke | **1941-11-03** (Wikipedia gives both 11-03 in the infobox and 11-08 in the text; DAHR, the Colorado Glenn Miller Archive and Spragg's notes give 11-03) | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200052318 (Victor BS-068068, snippet); https://www.colorado.edu/amrc/glenn-miller-collections/gmc-studies/string-pearls ; https://en.wikipedia.org/wiki/A_String_of_Pearls_(song) | Bluebird B-11382, 1941-12-05 | Glenn Miller compilations | | Swing |
| Connee Boswell | | 1942 (year) | Wikipedia https://en.wikipedia.org/wiki/A_String_of_Pearls_(song) | Decca | | | Vocal |
| Benny Goodman | | V-Disc issued April 1945 (session not found) | same | V-Disc 409A | The Best Of | | Swing |
| Stan Kenton (live); Jerry Gray (live); Dick Hyman; Barney Kessel; Floyd Cramer | | dates not found | | | At the Las Vegas Tropicana; Live from the Hollywood Palladium; Stompin' at the Savoy | | NOT counted |

Dated candidates: 3 (fewer than 8: Wikipedia lists many covers without dates)

## Spotify matching

Done 2026-11-22 from `.matching/match/941-960/` (queries.txt, search.txt, search.err, verify.txt). First-recording lines ran first. Spotify then answered RATE LIMITED (QUOTA_EXCEEDED, wait about 14.6 h) after 75 of 93 lines. No retry was made.

**Query lines not run (rerun tomorrow from the same folder):** 955-04 (Lou Donaldson, The Time Is Right), 956-02 (Armstrong 1930), 956-03 (Lillie Delk Christian/Armstrong 1928), 956-04 (Lew White), 957-02 (Artie Shaw), 957-03 (Eckstine), 957-04 (Grofe), 957-05 (Lanza), 957-06 (Everly Brothers), 958-02 (Lombardo 1947), 958-03 (Ellington), 959-02 (Ella Irving Berlin), 959-03 (Crosby Bregman), 959-04 (Lee Wiley), 959-05 (Margaret Whiting), 959-06 (Casa Loma/Bailey), 960-02 (Goodman V-Disc), 960-03 (Connee Boswell). Line 955-03 (Lombardo) ran but is not used (no URL for its date).

**941 Fine and Mellow (4).** Matched: Holiday, The Sound of Jazz (1957-12-05, 6:18); Nina Simone At Town Hall (1959-09-12, 3:26 vs 3:32 in notes); Ella Fitzgerald, Fine and Mellow (1974-01-08, 6:05); Dee Dee Bridgewater (2009-06, 4:55). Left out: the 1939 Commodore first recording (the one hit, "Billie Holiday (1957)" 3:16, has no provenance), Chico Hamilton 1956 (no hit). `year` lowered to 1939.
**942 Four Brothers (3).** Matched: Woody Herman 1947-12-27 first recording (Blowin' Up a Storm: The Columbia Years, 3:15); Giuffre The Four Brothers Sound (1958, 3:24); Anita O'Day Sings the Winners (1958, 2:27). Left out: Cohn/Sims/Steward/Chaloff 1957 (no hit), Manhattan Transfer Live 1978 (only the studio Pastiche was found), Giuffre 1955 (undated hit). `year` lowered to 1947.
**943 Christmas Time Is Here (5).** Matched: Guaraldi Trio 1965 vocal (2012 remaster, 2:46, first recording, year only); Krall 2005, Bennett 2008, Washington 1997, Clooney 1996 (all release years, dateIsRelease). Left out: Benoit 1983, Austin 1989 (not found), Escheté, McLachlan. `year` lowered to 1965. The instrumental take of the same session is on Spotify but was not added.
**944 Time Out (2).** Basie 1937-08-09 first recording (Complete Decca, 3:03); Basie 1960-07-13 (Count Basie Story, 2:46).
**945 What a Wonderful World (3).** Armstrong 1967-08-16 first (2:19); Bennett/k.d. lang 2002-03 (3:19); Stacey Kent 2007 (Bonus Edition, release year). Left out as not jazz: Willie Nelson, Rod Stewart.
**946 So Rare (3).** Jimmy Dorsey 1956-11-11 (So Rare / June Night, 2:41, provenance undocumented); Mose Allison 1962-11-09 (5:02); Pass/Rowles 1981-01-12 (4:26; Spotify date 1981-01-01 predates the session). Ravell first recording, Jimmy Ray, Edgar Hayes: not on Spotify. DOUBT: Edgar Hayes date conflict (DAHR 1937-09-07 vs Wikipedia 1942); Carl Ravell 1937-06-04 is from Wikipedia only.
**947 You Made Me Love You (4).** Jolson 1913-06-04 first (Prince Orchestra compilation, 3:09, genre Early jazz is the nearest fit); Garland 1937-09-24 (Decca "Dear Mr. Gable" collection, 3:09, moderately sure); Harry James 1941 (year only; snippets conflict 05-20 vs 06-10); Nilsson 1973 (release year). Left out: Jolson 1946 (genre not jazz), Crosby/Merry Macs (not found).
**948 Opus One (1).** Tommy Dorsey, "Opus No. 1", 1944-11-14 first (2:55-3:20 hits; picked the 3:02 track on "Tommy Dorsey & His Orchestra (2000)", provenance undocumented). Left out: The Stereo Sound (1950s remake), Krupa/O'Day 1945 (date has no URL), Krupa 1956.
**949 Easy Does It (1).** Sonny Stitt/Oscar Peterson 1959-05-18 (5:21). The Peggy Lee song is a different song and was not matched. First recording (Dorsey 1939-10-25) not matched: four Dorsey hits at 3:17 to 3:38, none tied to the Victor 26429 side. Bob Chester: not found. Basie 1940: no URL. `year` lowered to 1939.
**950 All My Life (now 1, see the update below).** Originally not matched. Regan 1936-02-20 is unverified; the only hits were Teddy Wilson tracks (date had no URL) and "All of My Life" by Waller (title differs). Keeps the TODO.
**951 Straighten Up and Fly Right (2).** King Cole Trio 1943-11-30 first (Complete Capitol Recordings, 2:26); Oscar Peterson, With Respect to Nat (1965, 2:29 vs 2:25). Lateef 1966 and McRae 1975 not on Spotify as those albums. Date conflict: JazzStandards lists 1944 (release); session date 1943-11-30 used; `year` lowered to 1943.
**952 Maiden Voyage (5).** Hancock 1965-03-17 first (RVG remaster); Hutcherson 1966-02-08 (5:49); Ramsey Lewis 1968-04 (4:44); Grant Green 1970-08-15 (live, CD bonus track); Hancock Dedication 1974-07-29 (7:43).
**953 The Creole Love Call (2).** Ellington/Adelaide Hall 1927-10-26 first (single credited Ellington and Hall, 3:14, album provenance undocumented); Rahsaan Roland Kirk 1967-11 (3:53). Left out: Herbie Mann Today! (Spotify 5:00 vs 3:46 in notes). Date conflict: Camden NJ (DAHR) vs New York (Fitt); date 1927-10-26 used. `year` lowered to 1927.
**954 Singin' in the Rain (4).** Hanshaw 1929 (year only, from the album title); Valaida Snow 1935-04-26; Cullum 2003 and Bradford 2004 (release years). Left out: The Rounders first recording (a Spotify hit exists, 2:44, but its date has no URL and Spotify lists 1929-04-11, earlier than the claimed 04-26 session), Cliff Edwards (no URL), Sonny Stitt and Joe Williams (no hit).
**955 Idaho (1).** Alvino Rey/Yvonne King 1941-09-19 first (Collection 1940-50, 2:47). Goodman/Haymes 1942 (hit exists, date has no URL) left out. `year` lowered to 1941.
**956 Sweethearts on Parade (1).** Lombardo 1928-11-10 first, tentatively: the 3:09 track on the budget compilation "Top 100 Hits - 1920 Vol.5" fits but provenance is uncertain (doubtful).
**957 Temptation (1).** Crosby 1933-10-22 first (The Essential Bing Crosby: The Columbia Years, 3:06).
**958 Auld Lang Syne (0).** Diamond Four 1897 not on Spotify; other lines not run. Keeps the TODO.
**959 Heat Wave (1).** Ethel Waters 1933 first (Complete Jazz Series 1931-1934, 3:01); year only because no citable DAHR page is held for the day (track title says 10-10-33).
**960 A String of Pearls (1).** Glenn Miller 1941-11-03 first (The Essential Glenn Miller, 3:13). `firstRecording.recorded` changed from 1941-11-08 to 1941-11-03 (DAHR matrix BS-068068; Colorado Glenn Miller Archive; Wikipedia gives both dates).

Verify (verify.txt): 44 recordings, 43 ok. One CHECK: opus-one--tommy-dorsey-1944, title "Opus No. 1" (the tune was issued under that title; KNOWN_OK entry needed). tsc passed.

### Second and third runs (2026-11-23): the 18 formerly unrun lines (queries2.txt, queries3.txt) all ran. No lines remain unrun.

**955 Idaho (now 2).** Added Lou Donaldson, The Time Is Right (1959-10-31, 5:11; date from a single musicfactsdb snippet, flagged).
**956 Sweethearts on Parade (still 1).** Armstrong 1930-12-23: only compilation tracks (3:15 and 3:16, undocumented provenance) found, so left out; Lillie Delk Christian and Lew White not on Spotify.
**957 Temptation (now 3).** Added Artie Shaw 1940-09-07 (The Essential Artie Shaw, 3:00) and Billy Eckstine 1947-12-30 (MGM best-of, 2:57). Left out: Grofe (not found), Lanza and Everly Brothers (not jazz).
**958 Auld Lang Syne (0).** Lombardo 1947 hits (2:30 to 2:33 on undated compilations) have no documented provenance; Ellington's date is unknown. Comment changed to "No Spotify match".
**959 Heat Wave (now 5).** Added Ella Fitzgerald 1958-03 (2:25), Bing Crosby 1956 (album release year, 2:59), Lee Wiley 1952 (year per Wikipedia, 2:22), Casa Loma/Mildred Bailey 1933 (year only, Complete Columbia Recording Sessions Vol. 1, 2:44, original issue not checked). Left out: Margaret Whiting (hits are 1945-52 compilations, not the 1955 version).
**960 A String of Pearls (still 1).** Benny Goodman V-Disc 1945 and Connee Boswell 1942 not found with a session date or hit.

Total now 51 recordings. tsc passes; verify (verify2.txt) reports 0 needing attention.

### #950 update (2026-11-23)
Added Teddy Wilson and His Orchestra with Ella Fitzgerald, Brunswick B18832-1, 1936-03-17 (DAHR lists the matrix with that date; jazzdisco.org Teddy Wilson catalog agrees and is cited; SecondHandSongs says only April 1936). Spotify: "All My Life" on "He Ain't Got Rhythm, Vol. 1", 3:15 (3wZHzbWLCDUwTWAuy98PU7); album provenance undocumented. Note: this is not Billie Holiday. Not added: Fats Waller and His Rhythm, "All My Life", Victor 25296, BS-101189, 1936-04-08 (DAHR https://adp.library.ucsb.edu/index.php/objects/refer/23553, 45worlds and a discography agree). The Spotify hit is titled "All of My Life" (Milestones of a Jazz Legend Vol. 5, 2:48) and I could not confirm it is this recording, so it is left out. Regan 1936-02-20 stays unverified and unmatched. Total now 52 recordings.

## Doubts pass (Nov 2026)

- **#946 So Rare: confirmed.** Carl Ravell's session of 1937-06-04 is also in a 45worlds listing for Perfect 7-08-07 (matrix 21224-2, New York, issued August 1937), so it was issued at the time, with a second source next to Wikipedia. Next dated versions: Henry King (DAHR Decca 62255, 1937-06-14), Jimmy Ray (07-09). The Edgar Hayes conflict (DAHR Decca 62575, 1937-09-07 vs Wikipedia 1942) is settled for DAHR; Hayes is not on Spotify and does not affect the first recording.
- **#947 You Made Me Love You: Harry James day still open (year only kept).** DAHR matrix CO30509 (Columbia 36296) says 1941-05-20; 45worlds says 1941-06-10 for CO30509 but gives 05-20 for the adjacent matrix CO30642, so its dates look swapped. 05-20 is the likelier date, but no second independent source was read, so the year stays. Jolson 1913-06-04 unchanged (not called first by any source).
- **#950 All My Life: Waller matched.** Victor 25296, BS-101189, 1936-04-08 (DAHR). Spotify "All of My Life", Milestones of a Jazz Legend - Fats Waller Vol. 5, 2:48 (5ETqZZ83CkqPHfV6uYMnrm); Presto's listing credits Sam Stept and Sidney Mitchell, and Waller recorded the song once. Added as an ordinary recording (title differs: KNOWN_OK needed). Regan 1936-02-20 stays unverified.
- **#951 Straighten Up and Fly Right: confirmed.** Session 1943-11-30; Capitol 154 was released 1944-04-14, which explains JazzStandards.com's 1944. No dispute about the session.
- **#953 Creole Love Call: confirmed.** DAHR BVE-39370 and its Victor date list for 1927-10-26; only the place is disputed (Camden per DAHR; New York in one Fitt entry that another Fitt note calls unconfirmed). Camden kept.
- **#954 Singin' in the Rain: first recording sourced.** DAHR Victor BVE-50576, The Rounders (Norman Bennett, tenor vocal), 1929-04-26, Victor 22002 (released 1929-08); SecondHandSongs agrees. Later: Sam Lanin/Harmony 05-24, Cliff Edwards 05-28, B. A. Rolfe/Edison 06-07 (DAHR 19244). Spotify hit from the first run, 7eciHFyCWCFDEoZTWbeOdj (2:44, a single dated 1929-04-11 by Spotify, a placeholder) added as the first recording; provenance not documented, so moderately sure. Cliff Edwards (DAHR W148563, 1929-05-28) has six Spotify hits of 2:11-2:31 but none tied to Columbia 1869-D, so left out.
- **#956 Sweethearts on Parade: still doubtful.** Lombardo, Columbia 1628-D, 1928-11-10 (Canadian Songwriters Hall of Fame). The Spotify track (Top 100 Hits - 1920 Vol.5, 3:09) fits a 1928 side in length and a "1920s" series, but Lombardo also remade the tune for Victor (BS-03521 / 25493, 1936-12-04) and Decca (69130), and no source ties the compilation to the 1928 master. Kept, flagged in the note.
- **#958 Auld Lang Syne: one recording.** Duke Ellington, Fine Studios, New York, 1962-12-29 (Mosaic Reprise sessions discography: take 3387-3/7, first issued on Atlantic SD 1665 "Recollections of the Big Band Era"; MusicFactsDB agrees, 2:19). Spotify "Recollections Of The Big Band Era" (3ST9nLlYx7MgDhLSfEapkH, 2:19) added. Other dated candidates (DAHR): Don Redman, Bluebird B-10095, 1938-12-06; Guy Lombardo, Decca 65215, 1939-03-07, and Decca 74092 (Decca 24260), 1947-09-29; Bing Crosby/Victor Young, 1947-03-28 (Wikipedia, Auld Lang Syne album). Lombardo's hits (2:30, 2:33) cannot be tied to one of the three Lombardo sessions, so he is left out. Queries for Redman and Crosby are in doubts/part2/queries.txt.

**#958 results (doubts queries):** added Don Redman 1938-12-06 (Bluebird B-10095, DAHR BS-030356; Spotify "Sweet Sue, Just You (In Chronological Order 1937-1939)", 2:34; the other four hits are compilations of the same length). Bing Crosby 1947: no hits. #958 now has 2 recordings.
