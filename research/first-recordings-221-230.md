# Research notes: first recordings and recording dates (#221–#230)

Notes on how the first recording and the recording dates in
[`src/data/songs-221-230.ts`](../src/data/songs-221-230.ts) were chosen. Written November 2026.

**Status:** Spotify matching done 2026-11-12 and re-matched 2026-11-13 from the extended candidates (see [Spotify matching](#spotify-matching)).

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

Extended research (November 2026): each tune now has 8 or more candidates with a session date, a year, or a
documented session range. Sources read: Wikipedia song and album articles (infobox "Recorded", track lists),
jazzdisco.org (Art Pepper and Teddy Wilson discographies), jazzstandards.com pages, and, only through web-search
snippets (flagged "snippet"), UCSB DAHR matrix pages, oldtimeblues.net, sessiondays.com, AllMusic, 45worlds,
Jazz Music Archives and Mosaic. No site answered 429 or 403 this round, but several guessed Wikipedia album
titles returned 404 (Voices in Latin, Art Tatum - Ben Webster, Stuff Smith and the Oscar Peterson Trio, Cal Tjader
Plays Mary Stallings Sings, When Lights Are Low, Spring Is Here (song), For Only the Lonely): those versions were
searched by web search instead, and stay undated where nothing was found. No fetched page contained instructions.
Changes worth noting: Nina Simone's "Just in Time" is 1961-03 (the 1962 year is the release); Peggy Lee's is
1957-12/1958-01 (not 1958); Art Pepper's "When You're Smiling" is 1957-01-14 and jazzdisco says it was issued on
*Modern Art* (the first pass doubted this); Miles Davis/Coltrane "In Your Own Sweet Way" is the May 11, 1956 session.
No dated recording earlier than any tune's current firstRecording was found.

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
| Duke Ellington Orch. (**earliest-known**) | Ben Webster tenor sax, Juan Tizol valve trombone, Billy Strayhorn piano | 1941-12-02, Hollywood | Wikipedia song article https://en.wikipedia.org/wiki/Chelsea_Bridge_(song) (earlier rows said "1941 year only"; Dec 2 is settled by this and DAHR) | Victor 27740/27856 (78; sources differ on the number) | *Never No Lament: The Blanton–Webster Band* | 2:53 | Swing |
| Ben Webster with strings | Ralph Burns arr. | 1954 (sessions Mar 30, May 28, Dec 15; track date not assigned) | https://en.wikipedia.org/wiki/Music_for_Loving (search result; track not seen on list) | *Music for Loving* (Norgran/Verve, 1955) | *Music for Loving* / *Ballads* | 3:30–5:00 | Swing / strings |
| Ella Fitzgerald with Ellington orch. (wordless) | | 1957 (Wikipedia gives two different range dates: June 25–Oct 17 or June 15–Oct 27, 1957) | https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_the_Duke_Ellington_Song_Book (track 3:20, listed on the album; the 1999 reissue adds rehearsal takes) | *Ella Fitzgerald Sings the Duke Ellington Song Book* (Verve, 1957) | same | 3:20 | Vocal jazz (wordless) |
| Tommy Flanagan Trio | Wilbur Little bass, Elvin Jones drums | 1957-08-15, Metronome Studio, Stockholm | https://en.wikipedia.org/wiki/Overseas_(album) | *Overseas* (Prestige, 1958) | same | 3:46 | Piano trio / hard bop |
| Gerry Mulligan & Ben Webster | Jimmy Rowles piano, Leroy Vinnegar bass, Mel Lewis drums | 1959-11-03 / 12-02 (track date not assigned) | https://en.wikipedia.org/wiki/Gerry_Mulligan_Meets_Ben_Webster (opening track) | *Gerry Mulligan Meets Ben Webster* (Verve, 1960) | same | 7:22 | Cool / mainstream |
| Billy Strayhorn | Piano solo | 1961-05, Barclay Studios, Paris (earlier note said sources disagree on month; this Wikipedia page says May 1961; use 1961 if matching is strict) | https://en.wikipedia.org/wiki/The_Peaceful_Side | *The Peaceful Side* (United Artists, 1963) | *The Peaceful Side of Billy Strayhorn* / *Lush Life* comp. | 3:15 | Mainstream (composer, solo piano) |
| Joe Henderson | Mike Lawrence trumpet, Grachan Moncur III trombone, Kenny Barron piano, Ron Carter bass, Louis Hayes drums | 1967-08-10, Plaza Sound, NYC | https://en.wikipedia.org/wiki/The_Kicker_(Joe_Henderson_album) | *The Kicker* (Milestone, 1968) | same | 4:40 | Hard bop / post-bop |
| Kenny Burrell | | 1975-02-04/05, Fantasy Studios, Berkeley (snippet) | Search snippet quoting https://en.wikipedia.org/wiki/Ellington_Is_Forever | *Ellington Is Forever* (Fantasy, 1975) | *Ellington Is Forever, Vol. 1* | 4:37 | Guitar jazz |
| Joe Lovano with Gunther Schuller arrangements | Jack Walrath trumpet, James Chirillo guitar, Judi Silvano vocals and others | 1994-04-06 to 06-12 (album range) | https://en.wikipedia.org/wiki/Rush_Hour_(Joe_Lovano_album) | *Rush Hour* (Blue Note, 1995) | same | 3:41 | Contemporary / third stream |
| Ahmad Jamal Trio | Ephriam Wolfolk bass, Arti Dixson drums | 1994-06-02/03 | https://en.wikipedia.org/wiki/I_Remember_Duke,_Hoagy_%26_Strayhorn | *I Remember Duke, Hoagy & Strayhorn* (Telarc, 1995) | same | 4:41 | Piano trio |
| Four Freshmen (Pete Rugolo orch.) | | 1958-03 per a SecondHandSongs listing seen in a search result (date unconfirmed; album *Voices in Latin* not confirmed to hold the track) | search result only | Capitol | | | Vocal group |
| Milt Jackson, Vince Guaraldi, Bobby Hutcherson | | date not found | JS samples only | | | | |

Dated candidates: 10 of 8 needed (target met).

### 222. Have You Met Miss Jones (aim 8)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| Joe Rines Orch. (**earliest-known**) | | 1937 (year only; order vs Goodman unknown) | https://en.wikipedia.org/wiki/Have_You_Met_Miss_Jones%3F | | | 2:30–3:30 | Dance band |
| George Shearing | | 1947 (year only) | https://en.wikipedia.org/wiki/Have_You_Met_Miss_Jones%3F | | *Best of / early Shearing* | 2:30–3:30 | Bebop |
| Red Norvo | Charles Mingus, Tal Farlow | 1950 (year only) | https://en.wikipedia.org/wiki/Have_You_Met_Miss_Jones%3F | | Red Norvo Trio compilations | 3:00–4:00 | Chamber swing |
| Stan Getz | Jazz Music Archives lists Duke Jordan piano, Jimmy Raney guitar, Bill Crow bass, Frank Isola drums; Mosaic lists Bob Brookmeyer on a Hollywood session of 1953-07-27; personnel/date conflict | 1953 (only the year is agreed; one chart listing says 1953-04-16) | Search results: https://www.jazzmusicarchives.com/album/stan-getz/the-artistry-of-stan-getz ; https://www.audaud.com/?p=17433 (Mosaic) | *The Artistry of Stan Getz* (Clef MGC-143, 1953) | same | 3:00–4:30 | Cool |
| Lennie Niehaus Octet | | 1954 (year only; JS album year, not confirmed original) | JS | *Zounds!* | same | 3:00–4:00 | West Coast |
| Cal Tjader | | 1956 (year only; a discography reportedly says 1956-02-21, no page read) | JS | *Tjader Plays Mambo* | same | 3:00–4:00 | Latin |
| Ella Fitzgerald | Buddy Bregman Orch. | 1956-08 (Aug 21–31; day 08-30 from a session database, unsourced here) | https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_the_Rodgers_%26_Hart_Song_Book | *Sings the Rodgers & Hart Song Book* (Verve, 1956) | same | 3:45 | Vocal jazz |
| Roy Eldridge & Illinois Jacquet | | 1956-10 (JS) | JS | Verve | *Flying Home: Best of the Verve Years* | 4:00–6:00 | Swing / jump |
| Art Tatum & Ben Webster | | 1956 (year only) | JS | Verve | *The Tatum Group Masterpieces* | 4:00–6:00 | Swing |
| Anita O'Day with Billy May | Jimmy Rowles piano, Joe Mondragon bass, Alvin Stoller drums | 1960-06-06/08 | https://en.wikipedia.org/wiki/Anita_O%27Day_and_Billy_May_Swing_Rodgers_and_Hart | *Anita O'Day and Billy May Swing Rodgers and Hart* (Verve, 1960) | same | 1:55 | Vocal swing |
| Frank Sinatra with Billy May | | 1961-05-18/19/23, United Western Recorders, Hollywood | https://en.wikipedia.org/wiki/Swing_Along_with_Me | *Swing Along with Me* (Reprise, 1961) | same (also issued as *Sinatra Swings*) | 2:30 | Vocal swing |
| McCoy Tyner Trio | Henry Grimes bass, Roy Haynes drums | 1962-11-14 | https://en.wikipedia.org/wiki/Reaching_Fourth | *Reaching Fourth* (Impulse!, 1963) | same | 3:46 | Post-bop |
| Joe Williams | Harry Edison | 1962 (year only) | JS | *A Swingin' Night at Birdland* | same | 3:00–5:00 | Vocal jazz |
| Oscar Peterson Trio | Ray Brown bass, Ed Thigpen drums | 1964-10-19, RCA Studios NYC | https://en.wikipedia.org/wiki/We_Get_Requests (track 5, 4:10; tracks 1, 5, 7 cut Oct 19) | *We Get Requests* (Verve, 1964) | same | 4:10 | Piano trio |
| Ahmad Jamal Trio | Jamil Sulieman bass, Frank Gant drums | 1968 (live, Village Gate; no day) | https://en.wikipedia.org/wiki/Ahmad_Jamal_at_the_Top:_Poinciana_Revisited | *Ahmad Jamal at the Top: Poinciana Revisited* (Impulse!, 1969) | same | 3:47 | Piano trio, live |
| Joe Pass (solo) | Guitar | 1973-08-28, MGM Studios, Los Angeles | https://en.wikipedia.org/wiki/Virtuoso_(Joe_Pass_album) | *Virtuoso* (Pablo, 1973) | same | 4:42 | Solo guitar |
| Coleman Hawkins, Tal Farlow | | date not found | JS samples only | *The Hawk in Hi-Fi*; *Tal Farlow's Finest Hour* | | | |

Dated candidates: 12 (Ella, Anita O'Day, Sinatra, Tyner, Peterson, Jamal, Pass, Getz-year, plus year-only rows). Date conflict: Wikipedia song article says Tyner 1963, the album article gives 1962-11-14 (album released 1963).

### 223. In Your Own Sweet Way (aim 8)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| Miles Davis Quintet (**earliest-known**) | Sonny Rollins tenor sax, Tommy Flanagan piano, Paul Chambers bass, Art Taylor drums | 1956-03-16 | https://en.wikipedia.org/wiki/Collectors%27_Items (as used in the earlier matching pass) | *Collectors' Items* (Prestige) | same | 4:37 (RVG) | Hard bop |
| Dave Brubeck (solo) | Piano | 1956-04-18/19 | https://en.wikipedia.org/wiki/In_Your_Own_Sweet_Way | *Brubeck Plays Brubeck* (Columbia, 1956) | same | 4:57 | Piano solo |
| Miles Davis Quintet | John Coltrane tenor sax, Red Garland piano, Paul Chambers bass, Philly Joe Jones drums | **1956-05-11** (settles the earlier May 11 vs Oct 26 doubt: the album page assigns this track to May 11) | https://en.wikipedia.org/wiki/Workin%27_with_the_Miles_Davis_Quintet | *Workin'* (Prestige, released 1960) | same | 5:45 | Hard bop |
| Dave Brubeck Quartet | Paul Desmond alto sax, Norman Bates bass, Joe Dodge drums | 1956-07-06, Newport Jazz Festival (live) | https://en.wikipedia.org/wiki/Dave_Brubeck_and_Jay_%26_Kai_at_Newport (track 1, 9:31) | *Dave Brubeck and Jay & Kai at Newport* (Columbia, 1956) | same | 9:31 | Cool / West Coast, live |
| Wes Montgomery | Tommy Flanagan piano, Percy Heath bass, Albert Heath drums | 1960-01-26 / 01-28 (track date not assigned) | https://en.wikipedia.org/wiki/The_Incredible_Jazz_Guitar_of_Wes_Montgomery | *The Incredible Jazz Guitar of Wes Montgomery* (Riverside, 1960) | same | 4:55 | Guitar jazz |
| Dave Brubeck Quartet | Paul Desmond | 1961 per discography, 1963 per text of Wikipedia article (conflict; live, Basin Street East) | https://en.wikipedia.org/wiki/In_Your_Own_Sweet_Way | *Brandenburg Gate: Revisited* (Columbia) | same | | Cool; date unconfirmed |
| Bill Evans Trio | personnel not read | 1962 (*How My Heart Sings* sessions 1962-05-17, 05-29, 06-05; infobox track mapping points to 06-05, inferred) | Search snippet of https://en.wikipedia.org/wiki/How_My_Heart_Sings | *How My Heart Sings!* (Riverside, 1962) | same | | Post-bop piano trio |
| Clare Fischer (solo piano) | Piano | 1963 (recorded), released on *Easy Livin'* 1966 | https://en.wikipedia.org/wiki/In_Your_Own_Sweet_Way | *Easy Livin'* (Revelation, 1966) | same | | Piano solo |
| Keith Jarrett Trio | Gary Peacock bass, Jack DeJohnette drums | 1994-06-03/05, Blue Note NYC (live) | https://en.wikipedia.org/wiki/Keith_Jarrett_at_the_Blue_Note | *At the Blue Note* (ECM) | same | 17:59 | Post-bop, live |
| Norma Winstone & John Taylor | Vocal and piano | 1988-08, Guildhall School (released 2019) | https://en.wikipedia.org/wiki/In_Your_Own_Sweet_Way | *In Concert* (Enodoc, 2019) | same | | Vocal / piano |
| Robert Glasper | | 2006 (year only) | https://en.wikipedia.org/wiki/In_Your_Own_Sweet_Way | | *Blue Note Jazz Series* sample | | Contemporary |

Dated candidates: 11 incl. year-only rows; strictly day-level or range-level: 8.

### 224. Bugle Call Rag (aim 8)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| New Orleans Rhythm Kings (**first**) | | 1922-08-29, Richmond IN | https://en.wikipedia.org/wiki/Bugle_Call_Rag; JS | Gennett 4967-B ("Bugle Call Blues") | NORK compilations | 2:22 | Early jazz |
| The Washingtonians (Duke Ellington Orch.) | | 1928-01-09, New York (snippet of DAHR matrix 145490; DAHR notes it as a listing for Ellington) | https://adp.library.ucsb.edu/index.php/matrix/refer/2000035205 (snippet) | Harmony 577-H | Ellington early-years compilations | 2:30–3:30 | Early big band |
| Chocolate Dandies | Coleman Hawkins, Benny Carter, Jimmy Harrison, Bobby Stark, Rex Stewart cornet (DAHR) | 1930-12-30 (DAHR; another site says 12-31) | https://adp.library.ucsb.edu/index.php/matrix/refer/2000213633 (OKeh matrix W404598; snippet) | OKeh | *The Chocolate Dandies 1928–1940* | 2:30–3:30 | Early swing |
| The Rhythmakers | Henry "Red" Allen trumpet, Pee Wee Russell clarinet (compilation lists; track lineup not confirmed) | 1932-04-18 (database listing seen in a search result, snippet) | search result (muzilla.ru discography listing; 2:48) | | *Rhythmakers 1932 / Complete Set* | 2:48 | Chicago / trad |
| Benny Goodman and his Music Hall Orch. | | 1934-08-16 (snippet) | https://oldtimeblues.net/tag/ben-kantor/ (search snippet) | Columbia 2958-D | Goodman compilations | 2:50–3:30 | Swing |
| Benny Goodman Orch. (Victor) | | 1936-11-05 (DAHR matrix BS-02460) | https://adp.library.ucsb.edu/index.php/matrix/refer/200025129 (snippet) | Victor 25467 | *Greatest Hits* etc. | 2:50–3:30 | Swing |
| Glenn Miller Orch. | | 1940-04-28, New York Victor Studio 2 (DAHR matrix BS-048964; issue status disputed: DAHR shows Bluebird B-10740, Spragg says never issued) | https://adp.library.ucsb.edu/index.php/matrix/refer/200043671 (snippet) | Bluebird B-10740 (?) | Miller compilations | 2:30–3:30 | Swing |
| Stuff Smith Trio | Jimmy Jones piano, John Levy bass | 1943-11-17 (DAHR matrix C 24961) | https://adp.library.ucsb.edu/index.php/matrix/refer/2000359270 (snippet) | Decca | Stuff Smith compilations | | Swing violin |
| Buddy Rich Big Band | | 1967-02/03, Chez Club, Los Angeles (sessiondays snippet) | https://sessiondays.com/2022/03/01/1967-buddy-rich-big-swing-face/ (snippet) | *Big Swing Face* (Pacific Jazz, 1967), track 9 | same | | Big band |
| Ella Fitzgerald & Oscar Peterson, Ray Charles | | not found (no page showed this tune on an album; the Ella attribution looks doubtful) | | | | | |

Dated candidates: 9 (first + 8 others; most dates via search-result snippets of DAHR pages, flagged). Not found: Ellington 1930s, Mills Brothers, Ray Noble (no date), Ted Lewis.

### 225. When You're Smiling (aim 8)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| Seger Ellis (**earliest-known**) | | 1928 (year only) | https://en.wikipedia.org/wiki/When_You%27re_Smiling | | compilation | 2:30–3:30 | Pop / dance |
| Louis Armstrong | | 1929-09-11 (DAHR, as found in the first matching pass; DAHR page not re-read) / 1929 (Wikipedia) | https://en.wikipedia.org/wiki/When_You%27re_Smiling (year); DAHR date from earlier pass | OKeh | Armstrong 1929 compilations | 3:00–3:30 | Early jazz |
| Ted Wallace & His Campus Boys | | 1930 (year only) | https://en.wikipedia.org/wiki/When_You%27re_Smiling | | | | Dance band |
| Teddy Wilson (instrumental) | Hot Lips Page trumpet, Pee Wee Russell clarinet, Chu Berry tenor sax, Allan Reuss guitar | 1937-12-17, NYC (jazzdisco lists this session; it gives matrix B22194-1, which DAHR assigns to the 1938-01-06 session, and lists a vocal by Sally Gooding: treat with caution) | https://jazzdisco.org/teddy-wilson/discography/ | Meritt 22 (*Chu Berry: The Calloway Years*) | *Teddy Wilson 1937–1938* | 2:50–3:30 | Swing |
| Teddy Wilson with Billie Holiday | Buck Clayton trumpet, Benny Morton trombone, Lester Young tenor sax, Freddie Green guitar, Walter Page bass, Jo Jones drums | 1938-01-06 | https://jazzdisco.org/teddy-wilson/discography/ ; DAHR B22194 https://adp.library.ucsb.edu/index.php/matrix/refer/2000472243 | Brunswick 8070 | *Lady Day: The Complete Billie Holiday on Columbia* | 2:49 | Swing / vocal |
| Cliff Bruner's Texas Wanderers | Moon Mullican vocal | 1938-09-13 | https://en.wikipedia.org/wiki/When_You%27re_Smiling | | | 2:30–3:10 | Western swing |
| The Teddy Wilson Trio | Al Lucas bass, Jo Jones drums | 1956-09, NYC | https://jazzdisco.org/teddy-wilson/discography/ | Verve MGV-8299 (*These Tunes Remind Me of You*) | same | | Piano trio |
| Louis Armstrong | | 1956 (album *Satchmo: A Musical Autobiography* per Wikipedia as a re-issue of 1929; treat as 1929 recording, not 1956) | https://en.wikipedia.org/wiki/When_You%27re_Smiling | | | | Trad |
| Art Pepper Quartet | Russ Freeman piano, Ben Tucker bass, Chuck Flores drums | **1957-01-14**, Master Recorders, Los Angeles | https://www.jazzdisco.org/art-pepper/discography/ (matrix MR2804) | Intro ILP-606 *Modern Art* (1957) | *Modern Art* (note: the first matching pass said the original tracklist did not show the tune; jazzdisco says it was issued on Intro ILP-606) | 4:00–6:00 | West Coast |
| Frank Sinatra | Capitol studio orchestra | 1960-08-22 (discography entry in a search result; sessions Aug 22–Sep 1, 1960, Capitol Studio A, Hollywood) | https://en.wikipedia.org/wiki/Sinatra%27s_Swingin%27_Session!!! (snippet) | *Sinatra's Swingin' Session!!!* (Capitol, 1961), track 1 | same | | Vocal swing |
| Nat King Cole, Benny Goodman Trio, Benny Waters | | date not found (JS samples; Benny Waters album 1980, Duke Jordan 1979/1985 per Jazz Music Archives) | JS | | | | |

Dated candidates: 9 (including three year-only rows); strictly day-level: 5.

### 226. I'm Coming Virginia (aim 8)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| Ethel Waters (**first**: Wikipedia calls it the first recording) | Will Marion Cook's Singing Orch. | 1926-09-18 | https://en.wikipedia.org/wiki/I%27m_Coming_Virginia ; JS (redhotjazz) | Columbia | *Complete Jazz Series 1926–1929* | 3:05 | Blues / vocal |
| Bing Crosby with Paul Whiteman Orch. | | 1927-04-29 | https://en.wikipedia.org/wiki/I%27m_Coming_Virginia | | *The Essential Bing Crosby* | 3:11 | Dance band |
| Fletcher Henderson Orch. | Fats Waller piano | 1927-05-11, New York | https://en.wikipedia.org/wiki/I%27m_Coming_Virginia (new row: Wikipedia lists it, no label or album stated) | | Henderson / Waller compilations (unconfirmed) | | Early big band |
| Frankie Trumbauer & His Orch. | Bix Beiderbecke cornet, Eddie Lang guitar | 1927-05-13 (matrix 81083-B) | https://bixbeiderbecke.com/?p=2756 ; Wikipedia | OKeh 40843 | *Bix and Tram* | 3:14 | Early jazz |
| Teddy Wilson | | 1937 (year only) | https://en.wikipedia.org/wiki/I%27m_Coming_Virginia | | | | Swing |
| Benny Goodman (Carnegie Hall concert) | Bobby Hackett cornet | 1938-01-16, Carnegie Hall, New York (live) | Search snippet quoting the album page (Wikipedia, *The Famous 1938 Carnegie Hall Jazz Concert*) https://www.wikipedia.org/wiki/Carnegie_Hall_Jazz_Concert | Columbia SL-160 (1950) | *Live at Carnegie Hall 1938* | 2:06–2:15 | Swing, live |
| Art Tatum (solo) | Piano | 1953-12 to 1954-04 (the *Genius of Art Tatum* solo sessions; one listing says 1953-12-28; track date not firmly assigned; snippet) | Search snippets (jazzmusicarchives / AllMusic) | *The Genius of Art Tatum #3* (Clef) | *The Genius of Art Tatum* sets | | Solo piano |
| Jimmy Rushing | Big band | 1958-02-20/27, New York (album range per AllMusic snippet; DAHR matrix CO60472) | https://adp.library.ucsb.edu/index.php/matrix/refer/2000728114 ; https://www.allmusic.com/album/little-jimmy-rushing-and-the-big-brass-mw0000868680/corrections | *Little Jimmy Rushing and the Big Brass* (Columbia CL-1152, 1958), track 1 | same | | Blues shouter / big band |
| Charlie Byrd | | 1974-03-01/03, live (venue disputed) | https://www.jazzmusicarchives.com/album/charlie-byrd/byrd-by-the-sea(live) | *Byrd by the Sea* (Fantasy) | same | 5:18 | Guitar jazz |
| Stéphane Grappelli with George Shearing | | 1976 (year only) | https://en.wikipedia.org/wiki/I%27m_Coming_Virginia | *The Reunion* | | | Jazz violin / piano |

Dated candidates: 11 (with 3 year-only/range rows). Note the first-recording claim stays with Waters; no earlier recording found.

### 227. I Hear a Rhapsody (aim 8)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| Charlie Barnet Orch., Bob Carroll (**earliest-known**) | Bob Carroll vocal | 1940-10-14 | https://en.wikipedia.org/wiki/I_Hear_a_Rhapsody | Bluebird (1941) | Barnet compilations | 2:50–3:20 | Swing |
| Jimmy Dorsey Orch., Bob Eberly | Bob Eberly vocal | 1940-12-09 | https://en.wikipedia.org/wiki/I_Hear_a_Rhapsody | Decca 3570 (April 1941) | Dorsey compilations | 2:50–3:20 | Swing |
| Duke Ellington Orch. | Herb Jeffries vocal, Ben Webster | 1941-01-15, Hollywood (first released in the 1970s) | https://en.wikipedia.org/wiki/I_Hear_a_Rhapsody | unissued until 1970s | Ellington 1941 compilations / *Never No Lament* era sets | | Swing |
| Tommy Dorsey Orch. with Frank Sinatra (NBC radio broadcast, not a studio recording) | Sinatra vocal | 1941-01-30 (broadcast) | https://en.wikipedia.org/wiki/I_Hear_a_Rhapsody | *The Song Is You* (1994) | same | | Swing / vocal, broadcast |
| Zoot Sims & Bob Brookmeyer | Hank Jones piano, Wyatt Reuther bass, Gus Johnson drums | 1956-01-31, New York | https://en.wikipedia.org/wiki/Tonite%27s_Music_Today (track 2, 2:27) | *Tonite's Music Today* (Storyville, 1956) | same | 2:27 | Cool / mainstream |
| Jackie McLean | Mal Waldron piano, Arthur Phipps bass | 1957-02-15 | https://en.wikipedia.org/wiki/Makin%27_the_Changes | *Makin' the Changes* (New Jazz, 1960) | same | 5:08 | Hard bop |
| John Coltrane | Red Garland piano, Paul Chambers bass, Albert Heath drums | 1957-05-31 | https://en.wikipedia.org/wiki/Lush_Life_(John_Coltrane_album) | *Lush Life* (Prestige, 1961) | same | 6:01 | Hard bop |
| Art Blakey & the Jazz Messengers | Lee Morgan trumpet, Curtis Fuller trombone, Wayne Shorter tenor sax, Bobby Timmons piano, Jymie Merritt bass | 1961-06-13/14, Van Gelder Studio | https://en.wikipedia.org/wiki/Art_Blakey!!!!!_Jazz_Messengers!!!!! (track 5, 6:30) | *Art Blakey!!!!! Jazz Messengers!!!!!* (Impulse!, 1961; Japan: *Alamode*) | same | 6:30 | Hard bop |
| Bill Evans & Jim Hall | Piano and guitar | 1962-04-24 (page's session note assigns original track 2 to Apr 24; inferred from track numbering) | https://en.wikipedia.org/wiki/Undercurrent_(Bill_Evans_and_Jim_Hall_album) | *Undercurrent* (United Artists, 1962) | same | 4:36 | Chamber jazz |
| Frank Sinatra, George Shearing, Patti Page | | date not found (Wikipedia gives releases only: Sinatra 1952 single; Shearing *When Lights Are Low* 1955; Page 1956) | https://en.wikipedia.org/wiki/I_Hear_a_Rhapsody | | | | |

Dated candidates: 8 (plus one broadcast).

### 228. Spring Is Here (aim 8)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| Leo Reisman Orch., Felix Knight (**earliest-known**) | Felix Knight vocal | 1938-05-05, New York | DAHR matrix BS-022989 https://adp.library.ucsb.edu/index.php/matrix/refer/200032278 | Victor 25842 | *Leo Reisman Hits Collection 1921-40* | 3:11 | Dance band |
| Stan Getz Quintet (Getz & Bob Brookmeyer) | John Williams piano, Teddy Kotick bass, Frank Isola drums | 1953-07-30, Hollywood (snippet: consistent across sources) | Search snippet of https://www.Wikipedia.org/wiki/Interpretations_by_the_Stan_Getz_Quintet | *Interpretations by the Stan Getz Quintet* (Norgran, 1954) | same / *Complete 1953–54 Quintet Studio Recordings* | | Cool |
| Ella Fitzgerald | | 1956-08 (Aug 21–31, Hollywood, Capitol Studios; track not confirmed on the album page by me) | album pages cited under 222 | *Sings the Rodgers & Hart Song Book* | same | | Vocal jazz |
| Frank Sinatra, Nelson Riddle arr. (Felix Slatkin cond.) | | 1958-05-29, Capitol Tower, Hollywood (snippet: track listing assigns it to the May 29 session) | Search snippet of https://wikipedia.com/wiki/Sinatra_Sings_For_Only_The_Lonely | *Frank Sinatra Sings for Only the Lonely* (Capitol, 1958) | same | | Vocal ballad |
| John Coltrane | Wilbur Harden trumpet, Red Garland piano, Paul Chambers bass, Jimmy Cobb drums | 1958-07-11, Van Gelder Studio, Hackensack | Search snippet of https://en.wikipedia.org/wiki/List_of_John_Coltrane_recording_sessions | *Standard Coltrane* (Prestige, 1962) | same | | Hard bop ballad |
| Anita O'Day with Billy May | Jimmy Rowles piano, Joe Mondragon bass, Alvin Stoller drums | 1960-06-06/08 | https://en.wikipedia.org/wiki/Anita_O%27Day_and_Billy_May_Swing_Rodgers_and_Hart (closing track, 2:43) | *Anita O'Day and Billy May Swing Rodgers and Hart* (Verve, 1960) | same | 2:43 | Vocal swing |
| Shirley Scott | | 1960 (year only; two issues, sessions differ) | JS | *Like Cozy* | same | | Organ/piano trio |
| Miles Davis (Carnegie Hall) | Hank Mobley, Wynton Kelly, Paul Chambers, Jimmy Cobb, Gil Evans orch. | 1961-05-19 | https://en.wikipedia.org/wiki/Miles_Davis_at_Carnegie_Hall | *At Carnegie Hall* | complete-concert edition | 4:02 | Modal / orchestral, live |
| Charlie Haden & Kenny Barron | Bass and piano | 1996-09-20/22, Iridium NYC (live) | https://en.wikipedia.org/wiki/Night_and_the_City_(album) | *Night and the City* (Verve, 1998) | same | 10:20 | Duo |
| Dave Pell Octet, Shelly Manne & His Men, Cal Tjader, Frank Sinatra (other), Kenton | | date not found | JS samples | | | | |

Dated candidates: 9 (Reisman, Getz, Sinatra, Coltrane, O'Day, Miles, Haden/Barron, Ella-range, Scott-year); strictly sourced day or range: 8.

### 229. I'm Beginning to See the Light (aim 8)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| Harry James Orch., Kitty Kallen (**earliest-known**) | Kitty Kallen vocal | 1944-11-21 | https://en.wikipedia.org/wiki/I%27m_Beginning_to_See_the_Light | Columbia | *Trumpet Blues: Best of Harry James* | 3:00–3:20 | Swing |
| Duke Ellington Orch., Joya Sherrill | Joya Sherrill vocal (Hodges/Brown solos per earlier notes) | 1944-12-01, New York | https://en.wikipedia.org/wiki/I%27m_Beginning_to_See_the_Light | RCA Victor 20-1618 (78) | Ellington 1944 compilations | 3:00–3:20 | Swing |
| Ella Fitzgerald & Ink Spots | Bill Kenny | 1944–45 (date not found) | https://en.wikipedia.org/wiki/I%27m_Beginning_to_See_the_Light | Decca | compilations | 3:00 | Vocal pop (date unconfirmed) |
| Don Byas | | 1946 | JS | | *Complete 1946–51 European Small Group* | | Swing / bop (date unconfirmed; album year may be a compilation) |
| Gerry Mulligan Quartet | Chet Baker trumpet, Carson Smith bass, Larry Bunker drums | 1953-04-27/29/30 (track day not assigned) | https://en.wikipedia.org/wiki/Gerry_Mulligan_Quartet_Volume_2 | Pacific Jazz 10-inch LP | *The Original Quartet with Chet Baker* | 3:37 | Cool |
| Count Basie Orch. & Joe Williams | | 1956-04-28 / 05-01, Capitol Studios, Hollywood (track day not assigned) | https://en.wikipedia.org/wiki/The_Greatest!!_Count_Basie_Plays,_Joe_Williams_Sings_Standards | *The Greatest!!* (Verve MGV 2016) | same | 3:06 | Swing / vocal |
| Mel Tormé | Marty Paich piano, Larry Bunker vibes, Don Fagerquist trumpet, Max Bennett bass, Mel Lewis drums | 1957-02-22, Crescendo, Hollywood (live) | https://en.wikipedia.org/wiki/Mel_Torm%C3%A9_at_the_Crescendo (track 12, 2:23) | *Gene Norman Presents Mel Tormé at the Crescendo* (Bethlehem, 1957) | same | 2:23 | Vocal jazz, live |
| Peggy Lee | Jack Marshall arr.; Barney Kessel, Howard Roberts guitars, Shelly Manne drums | 1958-05-19 to 05-30, Hollywood (album range) | https://en.wikipedia.org/wiki/Things_Are_Swingin%27 (track 8, 1:48) | *Things Are Swingin'* (Capitol, 1959) | same | 1:48 | Vocal swing |
| Cal Tjader & Mary Stallings | Clare Fischer piano (varies by database) | 1961-05-19 (jazzdisco session index and 45worlds, via search snippet) | https://jazzdisco.org/fantasy-records/discography-1981-present/session-index (as quoted in search result) | *Cal Tjader Plays, Mary Stallings Sings* (Fantasy 3325) | same | | Latin vocal jazz |
| Frank Sinatra, Neal Hefti arr. | | 1962-04-10/11, United Recording and Goldwyn, Los Angeles (track day not assigned) | https://en.wikipedia.org/wiki/Sinatra_and_Swingin%27_Brass (track 4, 2:34) | *Sinatra and Swingin' Brass* (Reprise, 1962) | same | 2:34 | Vocal swing |
| Dee Dee Bridgewater | Cyrus Chestnut piano, Wynton Marsalis trumpet, Steve Turre trombone, Charles McPherson alto sax, Ira Coleman bass, Jeff Hamilton drums | 1996-02-03/08 and 05-06/07 (album range; Paramount, Ocean Way, Hit Factory and others) | https://en.wikipedia.org/wiki/Prelude_to_a_Kiss:_The_Duke_Ellington_Album (track 2, 5:03) | *Prelude to a Kiss: The Duke Ellington Album* (Philips, 1996) | same | 5:03 | Vocal jazz |
| Ellington & Armstrong | | not found (JS sample *Together for the First Time*) | JS | | *The Great Summit* | | |

Dated candidates: 11 (target met). Note: the earlier "Peggy Lee 1958 (year only)" row is now a May 19–30, 1958 range.

### 230. Just in Time (aim 8)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| Tony Bennett (**earliest-known**) | | 1956-09-19, Columbia 30th Street Studio, NYC | https://en.wikipedia.org/wiki/Just_in_Time_(song) | Columbia single (1956-10-08) | *The Columbia Singles, Vol. 4* / hits sets | 2:32 | Vocal pop / jazz |
| Peggy Lee, Nelson Riddle arr. | | 1957-12-05 / 12-20 / 1958-01-03 (album sessions; track date not assigned; the earlier "1958" was the release year) | https://en.wikipedia.org/wiki/Jump_for_Joy_(Peggy_Lee_album) (track 5, 2:50) | *Jump for Joy* (Capitol, 1958) | same | 2:50 | Vocal jazz |
| Frank Sinatra, Billy May arr. | | 1958-12-09 / 12-22 / 12-23, Capitol Studio A (track date not assigned) | https://en.wikipedia.org/wiki/Come_Dance_with_Me!_(album) (track 3, 2:24) | *Come Dance with Me!* (Capitol, 1959) | same | 2:24 | Vocal swing |
| Blossom Dearie | Ray Brown bass, Kenny Burrell guitar, Ed Thigpen drums | 1959-04-08/09 | https://en.wikipedia.org/wiki/Blossom_Dearie_Sings_Comden_and_Green | *Blossom Dearie Sings Comden and Green* (Verve) | same | | Vocal jazz |
| Shirley Horn | Joe Benjamin bass | 1960 (year only) | https://en.wikipedia.org/wiki/Embers_and_Ashes | *Embers and Ashes* (Stere-O-Craft) | same | | Vocal jazz |
| Dean Martin, Nelson Riddle arr. | | **1960-05-17**, Capitol Recording Studio, Hollywood | https://en.wikipedia.org/wiki/This_Time_I%27m_Swingin%27! (side B track 6, 2:16) | *This Time I'm Swingin'!* (Capitol, 1960) | same | 2:16 | Vocal swing |
| Nina Simone | Al Schackman guitar, Chris White bass, Bobby Hamilton drums | 1961-03 (late March), Village Gate, NYC (live; the Wikipedia song article's "1962" is the release year) | https://en.wikipedia.org/wiki/Nina_at_the_Village_Gate (track 1, 6:34) | *Nina at the Village Gate* (Colpix, 1962) | same | 6:34 | Vocal jazz, live |
| Sarah Vaughan | Barney Kessel guitar, Joe Comfort bass | 1962-08-07, Los Angeles | https://en.wikipedia.org/wiki/Sarah_%2B_2 ; https://michaelminn.net/discographies/vaughan/1960s/index.html | *Sarah + 2* (Roulette) | same | 2:20 | Vocal jazz |
| Anita O'Day & Cal Tjader | | 1962 (year only; not re-checked) | JS | *Time for 2* | same | | Vocal / Latin |
| Jimmy Heath & Brass | | 1963 (year only; not re-checked) | JS | *Swamp Seed* | same | | Hard bop |
| Barbra Streisand | Arrangers Ray Ellis, Sid Ramin, Peter Daniels, Peter Matz | 1963-01-29 / 10-30 / 11-20 / 1964-01-06 (album sessions; track date not assigned) | https://en.wikipedia.org/wiki/The_Third_Album_(Barbra_Streisand_album) (side 1 track 2, 2:16) | *The Third Album* (Columbia, 1964) | same | 2:16 | Vocal pop / theatre |
| Scott Hamilton | | 1986 (JS; not re-checked) | JS | *The Right Time* | same | | Mainstream |
| Joshua Redman Quartet | Peter Martin piano, Christopher Thomas bass, Brian Blade drums | 1995-03-21/26, Village Vanguard (live) | https://librarycatalog.ecu.edu/catalog/1003866 ; AllMusic | *Spirit of the Moment* (Warner Bros.) | same | 8:49 | Post-bop, live |

Dated candidates: 13 (target met). Date correction: Wikipedia song article lists Nina at the Village Gate as 1962 (release), recorded March 1961.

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

### Re-match, 2026-11-13

One batch of 44 query lines through `tracks:search` (no DAILY CAP or RATE LIMITED; all 44 ran), plus reuse of
the 2026-11-12 output for candidates already searched (Webster, Mulligan/Webster, *Workin'*, Undercurrent, Sinatra
*Swing Along*, Ella/Ink Spots, Peggy Lee, Art Pepper, Bridgewater). Then `tracks:verify 221-230`: 0 flags. Every
earlier recording was kept. Dates were re-read on the album page where one exists; DAHR pages answer 403, so DAHR
dates come from search-result snippets of the matrix pages. Recordings per tune: 221 2→10, 222 2→8, 223 4→7,
224 1→6, 225 1→3, 226 4→8, 227 2→6, 228 3→8, 229 2→9, 230 5→10 (26→75).

- **221 Chelsea Bridge.** Added: Ben Webster with strings 1954-05-28 (the *Music for Loving* page dates this track to
  May 28 and says it first appeared on *Music with Feeling*), *Music For Loving*, 3:56; Ella Fitzgerald 1957 (album
  page gives two different 1957 ranges), Song Book Expanded Edition master take, 3:25 (rehearsal takes skipped);
  Tommy Flanagan 1957-08-15, *Overseas*, 3:46; Mulligan/Webster 1959 (Nov 3 – Dec 2), Complete Sessions master
  take, 7:17; Joe Henderson 1967-08-10, *The Kicker*, 4:38; Kenny Burrell 1975-02 (Feb 4–5), *Ellington Is Forever,
  Vol. 1*, 4:37; Joe Lovano 1994 (Apr–Jun range), *Rush Hour*, 3:41; Ahmad Jamal 1994-06 (Jun 2–3), 4:37. Left out:
  Four Freshmen, Strayhorn 1965 (no date). Ellington's firstRecording stays year-only: the Dec 2, 1941 Victor master
  is dated, but earlier 1941 transcription/broadcast performances are reported, so it is not called the first.
- **222 Have You Met Miss Jones.** Added: Tatum–Webster Quartet 1956-09-11 (album page), *Tatum Group Masterpieces
  Vol. 8*, 4:45 (main take, not the alternate); Anita O'Day 1960-06, *Swings Rodgers And Hart*, 1:51; Sinatra
  1961-05, *Swing Along With Me*, 2:31; Oscar Peterson 1964-10-19, *We Get Requests*, 4:10; Ahmad Jamal 1968 (live,
  Village Gate), 3:47; Joe Pass 1973-08-28, *Virtuoso*, 4:43. Left out: Cal Tjader (AllMusic gives only the album
  range Sep 1954 – Feb 1956; the 1956-02-21 track date comes from an unnamed session database), Getz (year only,
  personnel conflict), Rines, Shearing, Norvo, Niehaus, Eldridge, Joe Williams (year only or no match).
- **223 In Your Own Sweet Way.** Added: Miles Davis/Coltrane 1956-05-11, *Workin'*, 5:42; Bill Evans Trio
  1962-06-05 (album page assigns the track), take 1 (the original-album take), 6:57; Norma Winstone & John Taylor,
  live August 1988 (song article), *In Concert*, 8:45. Left out: Brubeck at Newport (search found only the solo
  studio version), Clare Fischer (no match), Brubeck Basin Street (date conflict), Glasper (no album).
- **224 Bugle Call Rag.** Added: The Washingtonians (Ellington) 1928-01-09 (DAHR Columbia matrix 145490, snippet),
  *Ellington In Order, Vol. 1*, 2:40; Chocolate Dandies 1930-12 (DAHR says Dec 30, others Dec 31), 2:53; Benny
  Goodman Music Hall Orch. 1934-08-16 (oldtimeblues/45worlds, Columbia 2958-D), credited as the Music Hall
  Orchestra, 2:56; Goodman Victor 1936-11-05 (DAHR BS-02460, snippet), RCA *Sing, Sing, Sing*, 2:58; Stuff Smith
  Trio 1943-11-17 (DAHR C 24961, snippet), track titled "(11-17-43)", 2:13 (= take 2). Left out: Rhythmakers (the
  1932-04-18 date rests on a Discogs mirror and MusicBrainz; another page lists only July/October 1932 sessions),
  Buddy Rich (the Spotify track is titled "Chez Club, Hollywood/1966" while the album page says Feb–Mar 1967, so
  the session is unclear), Glenn Miller (issue disputed), Ray Charles, Ella.
- **225 When You're Smiling.** Added: Art Pepper 1957-01-14 (jazzdisco; the *Modern Art* Wikipedia page lists the
  tune as track 3 of the original Intro LP, which settles the first pass's doubt), *Modern Art*, 4:51; Sinatra 1960
  (Aug 22 – Sep 1 sessions), *Swingin' Session!!!*, 2:00. Left out: Armstrong 1929 (DAHR shows two matrices made on
  Sep 11, 1929, a vocal and an instrumental; Spotify offered only the 1950s Decca remake and an unlabelled
  compilation), Teddy Wilson Trio 1956 (no match), Seger Ellis, Bruner (no match). Fewer than 5.
- **226 I'm Coming Virginia.** Added: Fletcher Henderson 1927-05-11 (DAHR Columbia W144133, snippet; Wikipedia),
  Columbia 1059-D, Frémeaux *Quintessence*, 3:08 (only compilations carry it; the only Henderson recording of the
  tune found); Goodman Carnegie Hall 1938-01-16, 2:08; Jimmy Rushing 1958 (song article; DAHR CO60472), *Little
  Jimmy Rushing and the Big Brass*, 2:19; Grappelli & Shearing 1976-04-11 (album page), *The Reunion*, 3:01. Left
  out: Teddy Wilson 1937 (year only, not queried), Art Tatum (session range spans two years).
- **227 I Hear a Rhapsody.** Added: Tommy Dorsey/Sinatra NBC broadcast 1941-01-30 (song article), *The Song Is You*,
  2:10; Zoot Sims & Bob Brookmeyer 1956-01-31, *Tonite's Music Today*, 2:31; Blakey 1961-06 (Jun 13–14), 6:33; Bill
  Evans & Jim Hall 1962-04-24 (album note assigns original track 2 to Apr 24), *Undercurrent*, 4:40. Left out:
  Barnet and Jimmy Dorsey (compilations with disagreeing lengths), Ellington 1941 (one budget compilation, 4:08,
  too long for a 1941 side).
- **228 Spring Is Here.** Added: Getz Quintet 1953-07-30 (album page assigns the track), *Interpretations*, 6:08;
  Ella 1956-08, *Rodgers and Hart Song Book*, 3:41; Sinatra 1958 (May 29 / Jun 24 / Jun 26; the page does not
  assign the track), *Only the Lonely* 1958 mono mix, 4:43; Coltrane 1958-07-11, *Standard Coltrane*, 6:53; Anita
  O'Day 1960-06, 2:43. Left out: Shirley Scott (two issues, sessions differ).
- **229 I'm Beginning to See the Light.** Added: Harry James/Kitty Kallen 1944-11-21 (first recording; compilation
  *The Kitty Kallen Story* credits Kallen, 3:15; James's 1950s remake has no Kallen vocal); Ella Fitzgerald & the Ink
  Spots 1945-02-26 (newly dated: DAHR Decca matrix 72746, Decca 23399), *The War Years*, 2:42; Mel Tormé
  1957-02-22, *At the Crescendo*, 2:25; Peggy Lee 1958-05, *Things Are Swingin'*, 1:48; Cal Tjader & Mary Stallings
  1961-05-19 (45worlds and MusicFactsDB listings; flagged as database-only), 3:07; Sinatra 1962-04, *Swingin'
  Brass*, 2:34; Dee Dee Bridgewater 1996, *Prelude to a Kiss*, 5:03. Left out: Ellington/Joya Sherrill 1944 (only
  compilations; Sherrill also sang it on broadcasts, so the session can't be confirmed), Don Byas.
- **230 Just in Time.** Added: Sinatra 1958-12, *Come Dance With Me!*, 2:24; Dean Martin 1960-05-17, *This Time I'm
  Swingin'*, 2:15; Nina Simone 1961-03, *At the Village Gate*, 6:36; Anita O'Day & Cal Tjader 1962-02 (Feb 26–28),
  *Time for 2*, 2:50; Jimmy Heath 1963, *Swamp Seed*, 5:30. Left out: Peggy Lee (sessions span Dec 1957 – Jan
  1958, so not even a year), Streisand (sessions span 1963–64), Scott Hamilton (different album).
- **Earlier first recordings:** none raised by the extended research (it states that no dated recording earlier
  than any current firstRecording was found); all firstRecording entries unchanged.

## Doubts pass (Nov 2026)

- **#225 When You're Smiling:** the jazzdisco/DAHR matrix conflict concerns the instrumental Teddy Wilson session of 1937-12-17 (jazzdisco gives matrix B22194-1 and a Sally Gooding vocal), which is not in the data. The recording used is the Wilson/Holiday/Young side of 1938-01-06, Brunswick 8070, matrix B22194 per DAHR and Mosaic. Confirmed, no change.
