# Research notes: first recordings and recording dates (#441–#460, LIGHT tier)

Data file: [`src/data/songs-441-460.ts`](../src/data/songs-441-460.ts). Written November 2026.

**Status:** Spotify matching pending. Every song has `recordings: []` marked
`// TODO pending Spotify match`; candidates are in the last section. None of these 20 tunes has a
ClassicJazzStandards.com page; JazzStandards.com has only stubs (credits plus audio samples).

## Method

Sources: local JazzStandards.com stub text (credits, "Listen and Compare" performers), Wikipedia song
articles (facts and dated recordings), plus searches for DAHR / Library of Congress / discography
listings. Dates are session dates, never reissue dates. `documented` only when a source says "first
recording" outright; otherwise `earliest-known`. Candidate rows from the JazzStandards.com sample lists
usually lack session dates ("session date not found") and personnel is left blank unless read.

Extended research (November 2026): Added dated versions per tune where possible. Sources read: Wikipedia song and album articles; jazzdisco.org label and artist discographies (Blue Note, Prestige, Riverside, Verve, Mercury, Atlantic, Impulse!, Contemporary, Pacific Jazz, Pablo, Candid, and per-artist pages for June Christy, Chet Baker, Stan Getz, Kenny Burrell, Gene Ammons, Art Pepper and others); plus web-search snippets, each marked "(snippet)" in the tables. Date conflicts found: Art Tatum "Chloe" (DAHR snippet 1937-11-29 vs Wikipedia 1938); Goodman's "Good Enough to Keep" (1940-06-11 vs 06-20); and snippet-vs-page disagreements where the page read was used (Willis Jackson 1961-04-11, Charlie Barnet 1952-07-09, Buddy Rich 1956-01-06). The UCSB DAHR site answered 403 and was not retried; no site answered 429. No page contained instructions.

## Per-song findings

- **441. Chloe** `documented`: Douglas Richardson, Columbia, Los Angeles, Sept 1927 (Wikipedia: "the first recording"). First instrumental: Victor All-Star Orchestra, Dec 1927. Eva Taylor 1928-06-02 (Okeh). Armstrong did not record it in 1927 (vocal 1952).
- **442. Dream** `earliest-known` (changed in sweep: was null): Pied Pipers (June Hutton) on Capitol, charted No. 1 in March 1945; Wikipedia gives no session date. Mercer wrote it as his radio theme in 1944.
  - **Sweep:** now The Pied Pipers (June Hutton, lead; Paul Weston Orchestra), 1945, earliest-known. Capitol 185 (matrix 512), the hit version; its session date was not found. 45worlds dates the record to February 1945, so the year shown is its release year, and it was on sale before Frank Sinatra’s Columbia session (March 6, 1945, per a MusicBrainz listing). The session could fall in late 1944, after June Hutton joined the group. No source calls it the first recording.
- **443. So in Love** `earliest-known`: Dinah Shore, Columbia 38399, Dec 1948 (Wikipedia). Tommy Dorsey/Denny Dennis, Dick Haymes and the cast album are dated only "1948". Crosby 1949-01-04.
- **444. Teach Me Tonight** `earliest-known`: Janet Brace, 1954 ("apparently the first", Wikipedia; charted 1954-10-23). No session date. Extended research: the same article's link text calls hers the "first recording from 1953"; still no session date, so unchanged.
- **445. Night We Called It a Day** `earliest-known`: Sinatra, Bluebird 11463, 1942 (Wikipedia). JazzStandards.com year 1944 vs Wikipedia 1941 publication: WARN explained in note.
- **446. They Didn't Believe Me** `earliest-known`: Grossmith Jr. and De Rance, HMV 04129, 1915-06-08 (Wikipedia). Green/Macdonough "1915" undated.
- **447. The Breeze and I** `earliest-known`: Jimmy Dorsey/Bob Eberly, 1940-04-18, Decca 3150 (Wikipedia). Instrumental original 1928 ("Andalucía"), no earlier recording found.
- **448. Air Mail Special** `earliest-known`: Benny Goodman Sextet with Charlie Christian, as "Good Enough to Keep", New York 1941-03-13, Columbia 36099 (changed on 2026-11-16: the Hollywood takes of 1940-06-11 were shelved at the time). See "First-recording changes" at the end.
  - **Extended research:** search results (Proper box discography listing, MusicBrainz) place the "Good Enough to Keep" take (matrix WCO 26942-A) in Hollywood in June 1940, but give both 06-11 and 06-20, so only the month is safe; a New York remake followed on 1941-03-13 (Columbia 36099, snippet). No earlier recording found.
- **449. You Are Too Beautiful** `earliest-known`: Dick Haymes 1945-08-03, Decca 23750 (Wikipedia). Jolson's 1933 film performance is not a recording.
- **450. How About You** `earliest-known`: Judy Garland, Decca session 1941-10-24, Decca 4072 (changed on 2026-11-16; the film pre-recording of 1941-07-18 was not issued at the time). Sinatra/T. Dorsey Dec 1941.
- **451. Back in Your Own Backyard** `earliest-known`: Ruth Etting 1928-01-03, Columbia 1288-D; Jolson 1928-03-08; Eva Taylor 1928-06-02 (all Wikipedia). JazzStandards.com says 1927.
- **452. Don't You Know I Care?** `earliest-known`: Ellington, Victor, 1944-12-01 (78rpm / library discography listings; matrix D4-VB-455; vocalist Hibbler vs Sherrill unclear). Not independently cross-checked on a second discography. Extended research: a search snippet of the DAHR entry (matrix D4VB-455-1, Victor 20-1618) credits Al Hibbler, but the DAHR page itself was not readable; no earlier recording found (Hibbler's own Norgran recording is 1954-02-11).
- **453. I'll Be Seeing You** `earliest-known`, year only: Dick Todd, Bluebird, 1940 (Wikipedia: earliest recording); Sinatra/T. Dorsey 1940.
- **454. Who's Sorry Now?** `earliest-known`: Original Memphis Five, Victor 19052, 1923-03-22 (DAHR, LOC). Isham Jones 1923-05-04 (Wikipedia). Marion Harris and others 1923, dates not found. Credits follow the standard Snyder / Kalmar / Ruby split (the stub lists Kalmar under music).
- **455. I Could Write a Book** `earliest-known` (changed in sweep: was null): no dated recording found (Wikipedia gives none). Show introduced by Gene Kelly/Leila Ernst in Pal Joey (1940).
  - **Sweep:** now Bob Chester and His Orchestra (Bill Darnell, vocal), 1941-01-06, earliest-known. Victor matrix BS-058757-1, New York, January 6, 1941 (DAHR), issued on Bluebird B-11017, two weeks after Pal Joey opened. Joe Reichman (Marion Shaw, vocal) followed on Victor on January 28, 1941 (DAHR). One site calls Artie Shaw’s 1945 record the first studio recording, but both of these are earlier. No source calls them the first.
- **456. For Heaven's Sake** `earliest-known` (changed in sweep: was null): one amateur site says Claude Thornhill (1946, "Anthropology" on the flip); unverified, so not used. Ray McKinley/Marcy Lutes appears in DAHR in 1947 (identity of song unconfirmed). Doubtful: worth a check.
  - **Sweep:** now Ray McKinley and His Orchestra (Marcy Lutes, vocal), 1947-12-31, earliest-known. Victor matrix D7VB-3109, December 31, 1947 (DAHR), issued on Victor 20-2913, whose DAHR entry credits Bretton, Edwards and Meyer. Adele Clark’s Decca matrix L 4800 is listed in DAHR with the same date, so the two are tied; neither source calls its recording the first.
- **457. Have Yourself a Merry Little Christmas** `earliest-known`: Garland, Decca session 1944-04-20 (issued 1944-11-02; the film pre-recording of 1943-12-04 was a soundtrack track not issued at the time).
- **458. Lady Bird** `earliest-known`, month only: Tadd Dameron Sextet with Fats Navarro, Blue Note, September 1948 (Musica Jazz booklet says 1948-09-13; another listing 09-26, different lineup). Doubtful: JazzStandards.com says 1947; a Navarro alternate take is on its sample list.
  - **Extended research:** jazzdisco's Blue Note 1945-1950 page and its Fats Navarro page both give the session as 1948-09-13 at Apex Studios, NYC (Navarro, Eager, Gray, Dameron, Russell, Clarke; take BN333-0 on Blue Note 559, alternate BN333-1 on BLP 1532). The full day can replace the month-only date in the catalog (a refinement, not a contradiction).
- **459. All Too Soon** `earliest-known`, year only: Ellington, 1940 (Wikipedia). Mildred Bailey 1941-06-13 earliest cover.
- **460. Fools Rush In** `earliest-known`: Tommy Dorsey/Sinatra 1940-03-29; Tony Martin and Glenn Miller/Eberle 1940-03-31 (Wikipedia). "Shangrila" 1936 instrumental, no recording found.

## Pending Spotify match

"First" marks the row used as `firstRecording`. Blank cells = not read in a source. Rows marked "(snippet)" rest on a search-result snippet that itself showed the date. "jazzdisco" pages are read from www.jazzdisco.org; the Date source column gives the page. Year-only rows with "release year" or "session date not found" are not counted as dated. Added in the November 2026 extension unless noted.

### 441. Chloe
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Douglas Richardson (first) | | 1927-09 | Wikipedia https://en.wikipedia.org/wiki/Chlo-e_(Song_of_the_Swamp) | Columbia | | ~3:00 | early vocal |
| The Singing Sophomores | | 1927-11 | Wikipedia https://en.wikipedia.org/wiki/Chlo-e_(Song_of_the_Swamp) | Columbia | | | vocal group |
| All-Star Orchestra (Victor ledgers: "Fud and Farley Orchestra"), dir. Nat Shilkret | Franklyn Baur vocal | 1927-12 | Wikipedia https://en.wikipedia.org/wiki/Chlo-e_(Song_of_the_Swamp) | Victor | | | early dance band (first instrumental) |
| Nat Shilkret and his Rhyth-Melodists | | 1928-03 | Wikipedia https://en.wikipedia.org/wiki/Chlo-e_(Song_of_the_Swamp) | Victor | | | dance band |
| Eva Taylor | | 1928-06-02 | Wikipedia https://en.wikipedia.org/wiki/Chlo-e_(Song_of_the_Swamp) | Okeh | Eva Taylor Vol. 3 (1928-1932) | ~3:00 | early jazz vocal |
| Henry "Red" Allen | | 1936 | Wikipedia https://en.wikipedia.org/wiki/Chlo-e_(Song_of_the_Swamp) | ARC labels | | | swing vocal |
| Art Tatum | piano solo | CONFLICT: 1937-11-29 (DAHR, via search snippet) vs 1938 (Wikipedia) | https://adp.library.ucsb.edu/index.php/matrix/refer/2000290937 (DAHR; page itself refused with 403, date only seen in the snippet); Wikipedia https://en.wikipedia.org/wiki/Chlo-e_(Song_of_the_Swamp) | Decca (matrix 62824) | Classic Early Solos | ~3:00 | stride piano |
| Duke Ellington and His Famous Orchestra | Tricky Sam Nanton trombone, Cootie Williams trumpet, Jimmy Blanton bass, Ben Webster tenor sax | 1940-10-28 (Chicago) | Wikipedia https://en.wikipedia.org/wiki/Chlo-e_(Song_of_the_Swamp) | | | ~3:00 | swing (Billy Strayhorn arr.) |
| Bunk Johnson | | 1948 | Wikipedia https://en.wikipedia.org/wiki/Chlo-e_(Song_of_the_Swamp) | | | | traditional jazz (his last session) |
| Louis Armstrong | | 1952 | Wikipedia https://en.wikipedia.org/wiki/Chlo-e_(Song_of_the_Swamp) | | All Time Greatest Hits | ~3:00 | vocal jazz |
| Milt Jackson Quartet | Milt Jackson vibes, Ray Brown bass, Gene Harris piano, Mickey Roker drums | 1983-11-30 / 12-01 (RCA Studio, New York) (snippet) | jazzdisco Pablo 1983-1986 https://www.jazzdisco.org/pablo-records/discography-1983-1986 (date seen in a search snippet; personnel confirmed at https://www.allaboutjazz.com/soul-route-milt-jackson-pablo-review-by-c-michael-bailey) | Pablo (1984) | Soul Route | ~5:00 | hard bop / soul jazz |

Dated candidates: 11 (Tatum's date is in conflict between sources)

### 442. Dream
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Pied Pipers (June Hutton), likely first | | 1944–45, date not found | Wikipedia | Capitol 185 | | ~3:00 | vocal group |
| Frank Sinatra | Axel Stordahl arr., Ken Lane Singers | 1945-03-06 (snippet) | MusicBrainz listing of the compilation "The Legendary" (https://musicbrainz.org/release/68f23f34-c7de-4258-8bcc-1f54ffb8d41b), seen only in a search snippet | Columbia | The Columbia Years (1943–1952) | | pop vocal |
| Dinah Washington | Gus Chappel trombone, Hal Mooney arr./cond. | 1954-08-03 (Capitol Melrose Studios, Los Angeles) | jazzdisco Mercury 1954 https://www.jazzdisco.org/mercury-records/discography-1954 | Mercury 70439 (also EmArcy 814 184-1) | | | vocal jazz |
| Buddy Rich with Buddy Bregman Orchestra | Harry Edison trumpet, Ted Nash tenor sax, Jimmy Rowles piano, Alvin Stoller drums, Buddy Rich vocal | 1956-01-06 (Los Angeles). A snippet said 01-04; the page read says 01-06. | jazzdisco Verve 1956 https://www.jazzdisco.org/verve-records/discography-1956/ | Verve MGV-2009 | Buddy Rich Sings Johnny Mercer | | vocal / swing |
| Frank Sinatra | Nelson Riddle arr./cond. | 1960-03-01 / 03-03 and 1960-04-13 (Capitol Studio A, Hollywood) | Wikipedia https://en.wikipedia.org/wiki/Nice_%27n%27_Easy | Capitol | Nice 'n' Easy | 2:57 | vocal |
| Etta James | | 1960–1961 (album session span; Dream probably March 1961, an inference, not counted as exact) | Wikipedia https://en.wikipedia.org/wiki/The_Second_Time_Around_(album) (snippet) | Argo | The Second Time Around | | vocal jazz/soul |
| Roy Orbison | | 1963 (album year) | Wikipedia https://en.wikipedia.org/wiki/Dream_(1944_song) | Monument | In Dreams | | pop |
| Ella Fitzgerald | Nelson Riddle arr./cond., Paul Smith piano, Plas Johnson tenor sax, Willie Smith alto sax, Buddy DeFranco clarinet, Frank Flynn vibes | 1964-10-19 / 10-21 (Radio Recorders, Hollywood) | Wikipedia https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_the_Johnny_Mercer_Songbook | Verve | Sings the Johnny Mercer Songbook | 2:58 | vocal jazz |
| Rosemary Clooney | | 1987-08-31 (Penny Lane Studios) (snippet) | track listing shown in a search result for https://www.wikipedia.org/wiki/Rosemary_Clooney_Sings_the_Lyrics_of_Johnny_Mercer | Concord Jazz | Rosemary Clooney Sings the Lyrics of Johnny Mercer | | vocal jazz (medley with "Hit the Road to Dreamland") |
| Dinah Washington (Vol. 7 sample title) | | 1961, month not found | JS sample title (may be a different tune) | | Complete Dinah Washington on Mercury Vol. 7 | | vocal jazz |

Dated candidates: 8 counting Etta James's session span and Orbison's album year (6 with exact dates)

### 443. So in Love (Am I)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Dinah Shore (first, earliest with month) | | 1948-12 | Wikipedia https://en.wikipedia.org/wiki/So_in_Love | Columbia 38399 | | ~3:00 | pop vocal |
| Bing Crosby | Vic Schoen Orchestra | 1949-01-04 | Wikipedia https://en.wikipedia.org/wiki/So_in_Love | Decca 24559 | | | pop vocal |
| Guy Lombardo and His Orchestra | | 1949-01-24 | Wikipedia https://en.wikipedia.org/wiki/So_in_Love | Decca 24572 | | | dance band |
| Joe Loss and His Orchestra | | 1950-01-29 (London) | Wikipedia https://en.wikipedia.org/wiki/So_in_Love | HMV BD 6088 | | | dance band |
| Joe Bushkin | piano solo | 1950-02-24 (NYC) | jazzdisco Atlantic 1950 https://www.jazzdisco.org/atlantic-records/discography-1950/ | Atlantic 669 | | | swing piano |
| Allan Jones | Robert Armbruster cond. | 1950-04-26 (Hollywood) | Wikipedia https://en.wikipedia.org/wiki/So_in_Love | HMV BD 6085 | | | pop vocal |
| Hampton Hawes Trio | Hampton Hawes piano, Red Mitchell bass, Chuck Thompson drums | 1955-06-28 (Los Angeles) | jazzdisco Contemporary 1955-1956 https://www.jazzdisco.org/contemporary-records/discography-1955-1956/ | Contemporary C3505 | Hampton Hawes Trio Vol. 1: The Trio | | West Coast bop |
| Milt Jackson | John Lewis piano, Barry Galbraith guitar, Oscar Pettiford bass, Kenny Clarke drums, woodwinds, Ralph Burns arr. | 1956-01-21 (NYC) | jazzdisco Atlantic 1956 https://www.jazzdisco.org/atlantic-records/discography-1956/ | Atlantic LP 1242 | Ballads & Blues | | vibes / ballads |
| Ella Fitzgerald | Buddy Bregman arr./cond., Paul Smith piano, Barney Kessel guitar, Joe Mondragon bass, Alvin Stoller drums, Bob Cooper and Ted Nash reeds | 1956-02-07 / 02-09 and 1956-03-27 (Hollywood) | Wikipedia https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_the_Cole_Porter_Songbook | Verve | Cole Porter Songbook | 3:50 | vocal jazz |
| Frank Sinatra | | session date not found | | | Sinatra Sings Cole Porter | | vocal |
| Dinah Washington | | session date not found | | | Cole Porter Songbook Vol. 2 | | vocal jazz |
| Chick Corea Akoustic Band | | release year 1989, session date not found | Wikipedia | GRP | Chick Corea Akoustic Band | | contemporary |

Dated candidates: 9

### 444. Teach Me Tonight
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Janet Brace (first) | | 1954, date not found (Wikipedia link text says "first recording from 1953") | Wikipedia https://en.wikipedia.org/wiki/Teach_Me_Tonight | | | ~3:00 | pop vocal |
| Jo Stafford | | 1954, date not found | Wikipedia | Columbia | The Columbia Hits Collection | ~3:00 | pop vocal |
| Dinah Washington | Hal Mooney arr./cond., unidentified orchestra | 1954-11-02 (Fine Sound, NYC) | jazzdisco Mercury 1954 https://www.jazzdisco.org/mercury-records/discography-1954 | Mercury 70497 / MG-20579 | Finest Hour | ~2:50 | R&B/jazz vocal |
| Erroll Garner | Erroll Garner piano, Eddie Calhoun bass, Denzil Best drums | 1955-09-19 (live, Sunset School, Carmel) | Wikipedia https://en.wikipedia.org/wiki/Concert_by_the_Sea | Columbia | Concert by the Sea | 3:37 | piano trio, live |
| Eddie "Lockjaw" Davis Trio | Eddie Davis tenor sax, Shirley Scott organ, Charlie Rice drums | 1956-07-16 (NYC) | jazzdisco Shirley Scott https://www.jazzdisco.org/shirley-scott/discography/ | King 4966 / LP 566 (Jazz With A Beat) | | | organ trio / soul jazz |
| Red Garland Trio | | 1958-03-27 (Van Gelder Studio) (snippet) | jazzdisco search result for Prestige PRST 7838 (https://www.jazzdisco.org/prestige-records/catalog-7800-series/) | Prestige (1971) | It's a Blue World | | piano trio |
| Blossom Dearie Quartet | Blossom Dearie piano/vocal, Mundell Lowe guitar, Ray Brown bass, Ed Thigpen drums | 1958-09-12 / 09-13 (NYC) | jazzdisco Verve 1958 https://www.jazzdisco.org/verve-records/discography-1958/ | Verve MGV-2111 | Once Upon a Summertime | | vocal jazz |
| Kenny Burrell with Don Sebesky Orchestra | Hank Jones piano, Ron Carter bass, Billy Cobham Jr. drums, Phil Bodner flute, Don Sebesky arr. | 1968-04-19 (A&R Studios, NYC) | jazzdisco Kenny Burrell https://www.jazzdisco.org/kenny-burrell/discography/ | Verve V6-8751 | Night Song | | soul jazz / orchestral |
| Sarah Vaughan | Oscar Peterson piano, Joe Pass guitar, Ray Brown bass, Louie Bellson drums | 1978-04-25 (snippet) | Wikipedia https://en.wikipedia.org/wiki/How_Long_Has_This_Been_Going_On%3F_(Sarah_Vaughan_album) (seen in a search result) | Pablo | How Long Has This Been Going On? | ~3:00 | vocal jazz |

Dated candidates: 7 (fewer than 8: the tune was mostly a pop hit; checked Brace, Stafford, Grayco, DeCastro Sisters, Dinah Washington, Garner, Vaughan, Dearie, Davis, Garland, Burrell, Maharis, Jarreau, Georgie Auld and Quincy Jones; the rest had only a release year or no session date on jazzdisco, and DAHR refused requests)

### 445. The Night We Called It a Day
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Frank Sinatra (first) | Axel Stordahl arr. | 1942 | Wikipedia https://en.wikipedia.org/wiki/The_Night_We_Called_It_a_Day_(song) | Bluebird 11463 | | ~3:00 | vocal |
| June Christy | Pete Rugolo arr./cond.; Maynard Ferguson, Conrad Gozzo, Shorty Rogers trumpets; Milt Bernhart, Harry Betts, Frank Rosolino trombones; Bud Shank, Harry Klee, Jimmy Giuffre, Bob Gordon reeds; Claude Williamson piano, Howard Roberts guitar, Harry Babasin bass, Shelly Manne drums (selected) | 1955-05-10 / 05-24 / 06-02 (Capitol Melrose Studios; remade 1960-04-28, Capitol Tower) | jazzdisco June Christy https://www.jazzdisco.org/june-christy/discography/ | Capitol T-516 | Something Cool | | cool/West Coast vocal |
| Frank Sinatra | Gordon Jenkins arr./cond. | 1957-04-10 to 05-01 (Capitol Studio A, Hollywood) | Wikipedia https://en.wikipedia.org/wiki/Where_Are_You%3F_(Frank_Sinatra_album) | Capitol | Where Are You? | 3:28 | vocal |
| Chet Baker | Chet Baker trumpet/vocal, Dave Wheat guitar, Russ Savakus bass | 1957-12-09 (NYC; issued 1995) | Wikipedia https://en.wikipedia.org/wiki/Embraceable_You_(album) | Pacific Jazz (1995) | Embraceable You | ~2:22 | cool |
| Carmen McRae | Fred Katz arr./cond., Joe Marino piano, John T. Williams piano/celeste, Larry Bunker and Frank Flynn vibes/marimba, Ike Isaacs bass, Specs Wright drums | 1957-12-05 / 12-16 (Los Angeles) | Wikipedia https://en.wikipedia.org/wiki/Carmen_for_Cool_Ones | Decca DL-8738 | Carmen for Cool Ones | 4:27 | vocal jazz |
| Chris Connor | | 1958-04-08 / 05-23 (snippet) | AllMusic via a search result (no page read; Wikipedia lists only the 1958 year) | Atlantic | Chris Craft | | vocal jazz |
| Irene Kral with Herb Pomeroy Orchestra | Al Cohn and Ernie Wilkins arr. | 1958-11 (RCA Studios, NYC) (snippet) | Wikipedia mirror, search result for https://en.wikipedia.org/wiki/The_Band_and_I | United Artists | The Band and I | | vocal jazz |
| Milt Jackson and John Coltrane | Milt Jackson vibes, John Coltrane tenor sax, Hank Jones piano, Paul Chambers bass, Connie Kay drums | 1959-01-15 (Atlantic Studios, NYC) | Wikipedia https://en.wikipedia.org/wiki/Bags_%26_Trane | Atlantic | Bags & Trane | 4:22 | hard bop |

Dated candidates: 8

### 446. They Didn't Believe Me
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Grossmith and De Rance (first, earliest dated) | | 1915-06-08 | Wikipedia https://en.wikipedia.org/wiki/They_Didn%27t_Believe_Me | HMV 04129 | | ~3:00 | stage/pop |
| Sam Ash | | 1916-02 | Wikipedia https://en.wikipedia.org/wiki/They_Didn%27t_Believe_Me | Little Wonder 321 | | | early pop |
| Grace Kerns and Reed Miller | | 1916-03-18 | Wikipedia https://en.wikipedia.org/wiki/They_Didn%27t_Believe_Me | Columbia A 1982 | | | early pop |
| Kathryn Grayson | | 1947-12-16 | Wikipedia https://en.wikipedia.org/wiki/They_Didn%27t_Believe_Me | MGM 30210 | | | film vocal |
| Mario Lanza | | 1949-08-23 | Wikipedia https://en.wikipedia.org/wiki/They_Didn%27t_Believe_Me | | | | operatic pop |
| Harry Babasin All Stars (titled "Irresistible You (as They Didn't Believe Me)") | Chet Baker trumpet, Sonny Criss and Charlie Parker alto sax, Al Haig piano, Harry Babasin bass, Lawrence Marable drums | 1952-06-16 (Trade Winds, Inglewood) | jazzdisco Chet Baker https://www.jazzdisco.org/chet-baker/discography/ | Jazz Chronicles / Fresh Sound | | | bebop |
| Dinah Washington | Quincy Jones arr./orchestra | 1956-12-04 / 12-06 (Wikipedia; NYPL also lists 1956-06-25) (snippet) | Wikipedia https://en.wikipedia.org/wiki/The_Swingin%27_Miss_%22D%22 (seen in a search result) | EmArcy | The Swingin' Miss "D" | 2:44 | vocal jazz |
| Willis Jackson Quartet | Willis Jackson tenor sax, Richard Wyands piano, Peck Morrison bass, Granville Roker drums | 1961-04-11 (Van Gelder Studio). A snippet said 03-17; the page read says 04-11. | jazzdisco Prestige 1961 https://www.jazzdisco.org/prestige-records/discography-1961/ | Moodsville MVLP 17 | | | tenor ballads |
| Red Garland Quartet | | 1979-02-23 (Fantasy Studios, Berkeley) (snippet) | jazzdisco search result (Fantasy Records 1979-1980 page) | Fantasy | | | piano |
| Tommy Dorsey Orchestra | | session date not found | | | Swing-Sation: Dorsey & Shaw | | swing |
| Oscar Peterson Trio | | session date not found (a 1950 Mercury duo take also exists, date not read) | | | Plus One | | piano trio |
| Ernestine Anderson | | session date not found | | | My Kinda Swing | | vocal jazz |

Dated candidates: 9

### 447. The Breeze and I
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Jimmy Dorsey (first) | Bob Eberly, vocal | 1940-04-18 | Wikipedia https://en.wikipedia.org/wiki/The_Breeze_and_I | Decca 3150 | | ~3:00 | swing |
| Xavier Cugat | Dinah Shore, vocal | 1940, date not found | Wikipedia | | | | Latin |
| Caterina Valente | | release year 1955, date not found | Wikipedia | Polydor | | | pop |
| Ray Bryant Trio | Ray Bryant piano, Wyatt Reuther bass, Jo Jones drums | 1956-05-03 (NYC) | jazzdisco Ray Bryant https://www.jazzdisco.org/ray-bryant/discography/ | Epic LN 3279 | Ray Bryant Trio | | piano trio |
| Art Blakey and the Jazz Messengers | Lee Morgan trumpet, Wayne Shorter tenor sax, Bobby Timmons piano, Jymie Merritt bass, Art Blakey drums | 1960-09-14 (live, Birdland, NYC) | jazzdisco Blue Note 1959-1960 https://www.jazzdisco.org/blue-note-records/discography-1959-1960/ | Blue Note BLP 4054 | Meet You at the Jazz Corner of the World | | hard bop |
| Gene Ammons Quintet | Gene Ammons tenor sax, Walter Bishop piano, Arthur Davis bass, Arthur Taylor drums, Ray Barretto conga | 1961-10-17 (Van Gelder Studio) | jazzdisco Gene Ammons https://www.jazzdisco.org/gene-ammons/discography/ | Prestige PRLP 7208 | | | soul jazz |
| Kenny Burrell with Brother Jack McDuff Quartet | Harold Vick tenor sax, Jack McDuff organ, Kenny Burrell guitar, Joe Dukes drums, Ray Barretto conga | 1963-02-26 (Van Gelder Studio) | jazzdisco Kenny Burrell https://www.jazzdisco.org/kenny-burrell/discography/ | Prestige PR 7347 | Crash! | | soul jazz |
| Johnny Lytle Trio | Johnny Lytle vibes, Milt Harris organ, Peppy Hinnant drums, Milt Hinton bass | 1963-04-03 (Plaza Sound Studios, NYC) | jazzdisco Riverside 1963 https://www.jazzdisco.org/riverside-records/discography-1963/ | Riverside RM 456 | Got That Feeling! | | soul jazz |
| Wes Montgomery Trio | Mel Rhyne organ, Wes Montgomery guitar, Jimmy Cobb drums | 1963-04-22 (Plaza Sound Studios, NYC; issued later) | jazzdisco Riverside 1963 https://www.jazzdisco.org/riverside-records/discography-1963/ | Riverside RM 459 / Milestone (1980) | Yesterdays | | guitar / organ trio |

Dated candidates: 8

### 448. Air Mail Special
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Benny Goodman Sextet (first; as "Good Enough to Keep"), partly confirmed | Charlie Christian, Benny Goodman clarinet, Lionel Hampton vibes, Fletcher Henderson piano, Artie Bernstein bass, Nick Fatool drums (Proper box listing, via snippet) | 1940-06 (Hollywood; 06-11 and 06-20 both appear, and a 1940-02-07 New York listing appeared in the earlier sweep) | search results (Proper box discography; MusicBrainz entry; no page read) | Columbia | The Genius of the Electric Guitar | ~2:50 | swing |
| Benny Goodman Sextet (remake, "Air Mail Special (Good Enough to Keep)") | | 1941-03-13 (New York) (snippet) | search result citing a 45worlds listing of Columbia 36099 | Columbia 36099 | | | swing |
| Lionel Hampton and His All-Stars (as "Airmail Special") | Buddy DeFranco clarinet, Lionel Hampton vibes, Oscar Peterson piano, Ray Brown bass, Buddy Rich drums | 1953-09-02 (NYC) (snippet) | jazzdisco search result (Clef catalog) https://www.jazzdisco.org/verve-records/clef-records-catalog-700-jatp-1000-4000-2000-series/ | Clef / Verve MGV-8106 | Air Mail Special | | swing |
| Ella Fitzgerald | Don Abney piano, Wendell Marshall bass, Jo Jones drums | 1957-07-04 (live, Newport) | jazzdisco Verve 1957 https://www.jazzdisco.org/verve-records/discography-1957/ | Verve MGV-8234 | Ella Fitzgerald & Billie Holiday at Newport | | vocal jazz/scat |
| Teddy Wilson Trio | | 1957-07-06 (live, Newport) | jazzdisco Verve 1957 https://www.jazzdisco.org/verve-records/discography-1957/ | Verve MGV-8235 | | | swing piano |
| Teddy Charles | | 1959 (Bethlehem "Salute to Hamp", as "Airmail Special"; year from a jazzdisco search snippet) | jazzdisco search result (Teddy Charles catalog) https://www.jazzdisco.org/teddy-charles/catalog/ | Bethlehem | Salute to Hamp | | modern jazz |
| Quincy Jones and His Orchestra | Joe Newman, Jimmy Nottingham trumpets; Curtis Fuller, Melba Liston trombones; Phil Woods alto sax; Patti Bown piano; Art Davis bass; Stu Martin drums (selected) | 1961-07-03 (live, Newport). Live in Zurich 1961-03-10 also exists. | jazzdisco Mercury 1961 https://www.jazzdisco.org/mercury-records/discography-1961/ | Mercury MG-20653 | At Newport '61 | | big band |
| Terry Gibbs / Buddy DeFranco Quintet | Buddy DeFranco clarinet, Terry Gibbs vibes, Frank Collett piano, Andy Simpkins bass, Jimmie Smith drums | 1981-10-04 / 10-05 (Carmelo's, Sherman Oaks) | jazzdisco Contemporary 1979-present https://jazzdisco.org/contemporary-records/discography-1979-present | Palo Alto Jazz PA 8011 / Contemporary C-14056 | Air Mail Special | | mainstream |
| Zoot Sims, Bucky Pizzarelli, Buddy Rich | | session date not found | | | Somebody Loves Me | | mainstream |
| Gene Harris | | session date not found | | | Big Band Soul | | soul jazz |

Dated candidates: 9 (Goodman's date is month-level only)

### 449. You Are Too Beautiful
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Dick Haymes (first, earliest dated) | | 1945-08-03 | Wikipedia https://en.wikipedia.org/wiki/You_Are_Too_Beautiful | Decca 23750 | | ~3:00 | pop vocal |
| Frank Sinatra | | 1945, date not found | Wikipedia | | | | vocal |
| Cannonball Adderley with strings | Richard Hayman dir. | 1955-10-27 (NYC) | jazzdisco Cannonball Adderley https://www.jazzdisco.org/cannonball-adderley/discography/ | EmArcy MG-36063 | Julian Cannonball Adderley and Strings (And Strings / Jump for Joy) | | cool/hard bop |
| Thelonious Monk Trio | Thelonious Monk piano, Oscar Pettiford bass, Art Blakey drums | 1956-03-17 / 04-03 (Hackensack) | jazzdisco Riverside 1956 https://www.jazzdisco.org/riverside-records/discography-1956/ | Riverside RLP 12-209 | The Unique Thelonious Monk | ~3:00 | modern piano |
| Warne Marsh | | 1957 (album year, from Wikipedia list) | Wikipedia https://en.wikipedia.org/wiki/You_Are_Too_Beautiful | | Music for Prancing | | cool |
| Red Garland | piano solo | 1960-04-08 (Van Gelder Studio) (snippet) | jazzdisco search result (Prestige Moodsville catalog) https://www.jazzdisco.org/prestige-records/catalog-moodsville-series/ | Moodsville | Red Alone | | piano |
| Junior Mance Trio | | 1961 (Village Vanguard; year from a jazzdisco search snippet) | search result (Fantasy OJC catalog) https://www.jazzdisco.org/fantasy-records/catalog-ojc-200-series/ | Jazzland / OJC | At the Village Vanguard | | piano trio |
| John Coltrane and Johnny Hartman | John Coltrane tenor sax, McCoy Tyner piano, Jimmy Garrison bass, Elvin Jones drums, Johnny Hartman vocal | 1963-03-07 (Van Gelder Studio) | jazzdisco Impulse! 1963-1964 https://www.jazzdisco.org/impulse-records/discography-1963-1964/ | Impulse! A-40 | John Coltrane and Johnny Hartman | ~5:30 | ballad/modal era |
| Sarah Vaughan | | 1982 (year from Wikipedia list) | Wikipedia https://en.wikipedia.org/wiki/You_Are_Too_Beautiful | | Crazy and Mixed Up | | vocal jazz |
| Sonny Rollins | | session date not found | | | Finest Hour | | hard bop |

Dated candidates: 8 (Marsh, Mance, Vaughan are year-level)

### 450. How About You
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Judy Garland (first listed) | | 1941, date not found | Wikipedia https://en.wikipedia.org/wiki/How_About_You%3F | | | ~2:30 | film |
| Frank Sinatra and Tommy Dorsey | | 1941-12 | Wikipedia | | The Song Is You | ~3:00 | swing vocal |
| Buddy DeFranco Quintet | Buddy DeFranco clarinet, Sonny Clark piano/organ, Tal Farlow guitar, Gene Wright bass, Bobby White drums | 1955-08-26 (Los Angeles) | jazzdisco Sonny Clark https://www.jazzdisco.org/sonny-clark/discography/ | Verve MGV-8221 | Cooking the Blues | | swing/bop |
| Chet Baker | Bobby Jaspar tenor sax, Rene Urtreger piano, Benoit Quersin bass, Jean-Louis Viale drums | 1955-12-26 (Paris) | jazzdisco Chet Baker https://www.jazzdisco.org/chet-baker/discography/ | EmArcy (F) (1988) | Chet in Paris Vol. 3 | | cool |
| Serge Chaloff Quartet | Serge Chaloff baritone sax, Sonny Clark piano, Leroy Vinnegar bass, Philly Joe Jones drums | 1956-03-16 (Capitol Tower, Los Angeles) | jazzdisco Sonny Clark https://www.jazzdisco.org/sonny-clark/discography/ | Capitol | Blue Serge | | bop |
| Frank Sinatra | Nelson Riddle arr. | 1956 | Wikipedia | Capitol | Songs for Swingin' Lovers! | ~2:40 | vocal swing |
| Stan Getz Quartet | Stan Getz tenor sax, Lou Levy piano, Leroy Vinnegar bass, Stan Levey drums | 1956-11-24 (Radio Recorders, Los Angeles) | jazzdisco Stan Getz https://www.jazzdisco.org/stan-getz/discography/ | Verve MGV-8294 | The Steamer | | cool/bop |
| Annie Ross with Gerry Mulligan Quartet | Chet Baker trumpet, Gerry Mulligan baritone sax, Henry Grimes bass, Dave Bailey drums | 1957-12-11 / 12-12 (NYC) | jazzdisco Chet Baker https://www.jazzdisco.org/chet-baker/discography/ | World Pacific WP-1253 | | | vocal jazz |
| Bobby Darin | | 1961 (album year) | Wikipedia https://en.wikipedia.org/wiki/How_About_You%3F | Atco | Love Swings | | pop swing |
| Oscar Peterson Trio | | session date not found | | | A Jazz Odyssey | | piano trio |
| Keith Jarrett | | session date not found | | | Standards in Norway | | contemporary |

Dated candidates: 9 (Sinatra 1956 and Darin 1961 are year-level)

### 451. Back in Your Own Backyard
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Ruth Etting (first, earliest dated) | | 1928-01-03 | Wikipedia https://en.wikipedia.org/wiki/Back_in_Your_Own_Backyard | Columbia 1288-D | | ~3:00 | vocal |
| Al Jolson | Bill Wirges' Orchestra | 1928-03-08 | Wikipedia | Brunswick 3867 | | ~3:00 | vocal |
| Eva Taylor | | 1928-06-02 | Wikipedia | Okeh 8585 | | | early jazz vocal |
| Fletcher Henderson | | 1937-03-22 | Wikipedia | Vocalion 3511 | 1924-1936? (JS sample; date mismatch, check) | | swing |
| Billie Holiday | | 1938-01-12 | Wikipedia | Vocalion 4029 | | ~3:00 | swing vocal |
| Al Jolson (re-recording) | | 1947-06-09 | Wikipedia | Decca 24108 | | | vocal |
| Gene Ammons and Sonny Stitt Septet | Bill Massey trumpet, Matthew Gee trombone, Gene Ammons tenor sax, Sonny Stitt baritone sax, Charlie Bateman piano, Gene Wright bass, Wes Landers drums | 1950-07-27 (NYC) | jazzdisco Gene Ammons https://www.jazzdisco.org/gene-ammons/discography/ | Prestige 725 | | | bebop/soul |
| Patti Page | | 1950-06-16 | Wikipedia | Mercury 5463 | | | pop |
| Shelly Manne Septet | Conte Candoli trumpet, Bill Russo trombone, Art Pepper alto sax, Bob Cooper tenor sax, Gene Esposito piano, Don Bagley bass, Shelly Manne drums | 1951-11-12 (Chicago) | jazzdisco Art Pepper https://www.jazzdisco.org/art-pepper/discography/ | Dee Gee EP 4006 / LP 1003 | | | West Coast jazz |
| Bunny Berigan | | session date not found | | | The Very Best Of | | swing |

Dated candidates: 9

### 452. Don't You Know I Care?
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington (first) | Al Hibbler vocal (DAHR listing, via snippet; earlier sweep found sources conflicting) | 1944-12-01 | 78rpm / library listings; DAHR matrix D4VB-455-1 (snippet) | Victor 20-1618 | | ~3:00 | swing |
| Al Hibbler with Leroy Lovett Orchestra | Bob Johnson, Taft Jordan, Bill Scott trumpets; Hilton Jefferson alto sax; Leroy Lovett piano; Lloyd Trotman bass; Billy Smith drums (selected) | 1954-02-11 (NYC) | jazzdisco Verve 1954 https://www.jazzdisco.org/verve-records/discography-1954/ | Norgran MGN-15 | Al Hibbler Sings Duke Ellington | | vocal |
| Phineas Newborn Jr. with Dennis Farnon Orchestra | Phineas Newborn piano, George Joyner bass, Alvin Stoller drums, strings | 1957-04-23 (NYC) | jazzdisco Phineas Newborn Jr. https://www.jazzdisco.org/phineas-newborn-jr/discography/ | RCA Victor LPM-1474 | While My Lady Sleeps | | piano with strings |
| Lennie Niehaus Octet | Ed Leddy trumpet, Bill Perkins flute/tenor sax, Lennie Niehaus alto sax, Lou Levy piano, Red Kelly bass, Jerry McKenzie drums (selected) | 1957-10-01 (Los Angeles) | jazzdisco Lennie Niehaus https://www.jazzdisco.org/lennie-niehaus/discography/ | EmArcy MG-36118 | I Swing for You | | West Coast |
| Jimmy Heath Sextet | Jimmy Heath tenor sax, Wynton Kelly piano, Paul Chambers bass, Albert Heath drums | 1959-09 (Reeves Sound Studios, NYC) | jazzdisco Jimmy Heath https://www.jazzdisco.org/jimmy-heath/discography/ | Riverside RLP 12-314 | The Thumper | | hard bop |
| Johnny Hartman | Illinois Jacquet tenor sax, Hank Jones piano, Milt Hinton bass, Elvin Jones drums | 1963-10-17 (Van Gelder Studio) | jazzdisco Impulse! 1963-1964 https://www.jazzdisco.org/impulse-records/discography-1963-1964/ | Impulse! A-57 | I Just Dropped By to Say Hello | | vocal jazz |
| Joe Williams | | session date not found (compilation lists a 1955-1990 span) | | | Every Day: Best of the Verve Years | | vocal jazz |
| Clifford Jordan | | session date not found | | | Mosaic | | hard bop |
| Antonio Hart | | release year 1992, session date not found | jazzdisco catalog (snippet) | Novus | Don't You Know I Care | | contemporary |

Dated candidates: 6 (fewer than 8: rarely recorded; checked Ellington, Hibbler, Newborn, Niehaus, Heath, Hartman, Joe Williams, Clifford Jordan, Hart, the 1950 Ellingtonians unissued take, Ella Fitzgerald and others on jazzdisco/Wikipedia, none gave another session date)

### 453. I'll Be Seeing You
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Dick Todd (first) | | 1940, date not found | Wikipedia https://en.wikipedia.org/wiki/I%27ll_Be_Seeing_You_(song) | Bluebird | | ~3:00 | pop vocal |
| Frank Sinatra and Tommy Dorsey | | 1940, date not found | Wikipedia | RCA Victor | | | swing vocal |
| Bing Crosby | | 1944 (chart year) | Wikipedia | Decca | Millennium Collection | | pop |
| Billie Holiday | Eddie Heywood orchestra | 1944-04-01 (snippet) | jazzdisco Billie Holiday (search result) https://www.jazzdisco.org/billie-holiday/discography/ | Commodore | Complete Commodore Recordings | ~3:00 | vocal jazz |
| Erroll Garner Trio | Erroll Garner piano, John Simmons bass, Harold Wing drums | 1950-05-12 (NYC) | jazzdisco Atlantic 1950 https://www.jazzdisco.org/atlantic-records/discography-1950/ | Atlantic 674 | Erroll Garner Piano Solos | | piano trio |
| Tony Fruscella Quintet | Tony Fruscella trumpet, Bill Triglia piano, Bill Anthony bass, Junior Bradley drums | 1955-04-01 (NYC; unissued at the time) | jazzdisco Tony Fruscella https://www.jazzdisco.org/tony-fruscella/discography/ | none listed | | | cool |
| Dinah Shore and Andre Previn | Andre Previn piano, Red Mitchell bass, Frank Capp drums | 1959-07-14 to 08-09 | Wikipedia https://en.wikipedia.org/wiki/Dinah_Sings,_Previn_Plays | Capitol | Dinah Sings, Previn Plays | 3:10 | vocal / piano |
| Frank Sinatra | Sy Oliver arr. | 1961-05-01 / 05-03 (Los Angeles) | Wikipedia https://en.wikipedia.org/wiki/I_Remember_Tommy | Reprise | I Remember Tommy | 2:49 | vocal |
| Sarah Vaughan | Kirk Stuart piano, Charles Williams bass, George Hughes drums | 1963-07-18 / 07-21 (live, Tivoli, Copenhagen) | jazzdisco Mercury 1963 https://www.jazzdisco.org/mercury-records/discography-1963/ | Mercury (J) 18PJ-1074/77 | Live in Europe 1963-1964 | | vocal jazz |
| Tony Bennett | | session date not found | | | Sings the American Songbook Vol. 1 | | vocal |
| Regina Carter | | session date not found | | | I'll Be Seeing You: A Sentimental Journey | | contemporary |

Dated candidates: 7 exact plus Todd/Dorsey at year-level (8 counting year-level)

### 454. Who's Sorry Now?
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Original Memphis Five (first) | | 1923-03-22 | DAHR, LOC | Victor 19052 | | ~3:00 | early jazz |
| Isham Jones | | 1923-05-04 | Wikipedia https://en.wikipedia.org/wiki/Who%27s_Sorry_Now%3F_(song) | Brunswick 2438 | | | dance band |
| Sidney DeParis' Blue Note Jazz Men | Sidney DeParis trumpet, Vic Dickenson trombone, Edmond Hall clarinet, James P. Johnson piano, Jimmy Shirley guitar, John Simmons bass, Sidney Catlett drums | 1944-06-21 (WOR Studios, NYC) | jazzdisco Blue Note 1939-1944 https://www.jazzdisco.org/blue-note-records/discography-1939-1944/ | Blue Note 41 | Jamming in Jazz | | Dixieland/swing |
| Charlie Barnet and His Orchestra | Doc Severinsen, Charlie Shavers trumpets; Hank Jones piano; Mundell Lowe guitar; Don Lamond drums (selected) | 1952-07-09 (NYC). A snippet said 04-01; the page read says 07-09. | jazzdisco Verve 1952 https://www.jazzdisco.org/verve-records/discography-1952/ | Clef MGC-139 | Dance with Charlie Barnet | | big band |
| Teddy Wilson Trio | Teddy Wilson piano, Milt Hinton bass, Jo Jones drums | 1955-02-01 (NYC; issue not listed for this track) | jazzdisco Teddy Wilson https://www.jazzdisco.org/teddy-wilson/discography/ | Norgran (session) | | | swing piano |
| Connie Francis | | 1957-10-02 | Wikipedia https://en.wikipedia.org/wiki/Who%27s_Sorry_Now%3F_(song) | MGM K 12588 | | | pop |
| Bill Henderson | Barney Kessel guitar, Larry Bunker drums, Bill Plummer bass, Michael Lang piano (selected) | 1965-06-22 (RCA Studios, Los Angeles) | jazzdisco Verve 1965 https://www.jazzdisco.org/verve-records/discography-1965/ | Verve V6-8619 | When My Dreamboat Comes Home | | vocal jazz |
| Harry James | | 1944–47 per sample album, partial | JS sample | | Feet Draggin' Blues | | swing |
| Earl Hines | | live at the Crescendo, session date not found | | | Live at the Crescendo Vol. 2 | | mainstream |
| Andre Previn | | session date not found | | | Hallelujah! | | piano |

Dated candidates: 7 (fewer than 8: checked Original Memphis Five, Isham Jones, Johnnie Ray, Connie Francis, Harry James, DeParis, Benny Carter, Barnet, Teddy Wilson, Buck Clayton, Vince Mondi, Hines, Previn, Henderson; Carter, Clayton, Mondi, Ray and James gave no dated source; DAHR refused requests)

### 455. I Could Write a Book
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Bob Chester and His Orchestra (first) | Bill Darnell vocal | 1941-01-06 | DAHR matrix BS-058757 (see the sweep note above) https://adp.library.ucsb.edu/index.php/matrix/refer/200048005 | Bluebird B-11017 | | ~3:00 | dance band |
| Joe Reichman | Marion Shaw vocal | 1941-01-28 | DAHR matrix BS-060384 https://adp.library.ucsb.edu/index.php/matrix/refer/200048629 | Victor | | | dance band |
| Dinah Washington | Clark Terry trumpet, Jimmy Cleveland trombone, Paul Quinichette tenor sax, Cecil Payne baritone sax, Wynton Kelly piano, Barry Galbraith guitar, Keter Betts bass, Jimmy Cobb drums, Quincy Jones cond. | 1955-03-15 (Capitol Studios, NYC) | jazzdisco Wynton Kelly https://www.jazzdisco.org/wynton-kelly/discography/ | EmArcy MG-36011 | For Those in Love | | vocal jazz |
| Ella Fitzgerald | Buddy Bregman arr./cond. | 1956-08-21 / 08-31 (album span) (snippet) | search result citing AllMusic and a Wikipedia mirror | Verve | Rodgers and Hart Songbook | | vocal jazz |
| Miles Davis Quintet | Miles Davis trumpet, John Coltrane tenor sax, Red Garland piano, Paul Chambers bass, Philly Joe Jones drums | 1956-10-26 (Van Gelder Studio, Hackensack) | Wikipedia https://en.wikipedia.org/wiki/Relaxin%27_with_the_Miles_Davis_Quintet | Prestige | Relaxin' with the Miles Davis Quintet | 5:09 | hard bop |
| The Three Sounds | Gene Harris piano/celeste, Andrew Simpkins bass, Bill Dowdy drums | 1959-02-11 (Van Gelder Studio, Hackensack) | jazzdisco Blue Note 1959-1960 https://www.jazzdisco.org/blue-note-records/discography-1959-1960/ | Blue Note BLP 4014 | Bottoms Up! | | soul jazz piano trio |
| The Mastersounds | | 1960 (Los Angeles; year from a jazzdisco search snippet) | search result (Mastersounds discography) https://www.jazzdisco.org/the-mastersounds/discography/ | Fantasy 3305 | | | vibes / piano quartet |
| Sarah Vaughan | Kirk Stuart piano, Charles Williams bass, George Hughes drums | 1963-07-18 / 07-21 (live, Tivoli, Copenhagen) | jazzdisco Mercury 1963 https://www.jazzdisco.org/mercury-records/discography-1963/ | Mercury (J) 18PJ-1074/77 | Live in Europe 1963-1964 | | vocal jazz |
| Betty Carter | | session date not found | | | Finest Hour | | vocal jazz |
| Harry Connick Jr. | | 1989 film soundtrack, session date not found | Wikipedia | Columbia | When Harry Met Sally... | | contemporary vocal |

Dated candidates: 8 (Mastersounds is year-level)

### 456. For Heaven's Sake
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Ray McKinley and His Orchestra (first) | Marcy Lutes vocal | 1947-12-31 | DAHR https://adp.library.ucsb.edu/index.php/objects/refer/438456 | Victor 20-2913 | | ~3:00 | dance band |
| Adele Clark | | 1947-12-31 (tied with McKinley) | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000271223 | Decca | | | vocal |
| Claude Thornhill? (unverified, single site, 1946) | | | | | | | |
| Horace Silver Trio (track 18 of the Quintet session) | Horace Silver piano, Doug Watkins bass, Louis Hayes drums | 1956-11-10 (Hackensack) | jazzdisco Blue Note 1955-1956 https://www.jazzdisco.org/blue-note-records/discography-1955-1956/ | Blue Note BLP 1539 | Six Pieces of Silver | | hard bop |
| Tina Brooks Quintet | Blue Mitchell trumpet, Tina Brooks tenor sax, Kenny Drew piano, Paul Chambers bass, Art Taylor drums | 1960-10-20 (Van Gelder Studio) | jazzdisco Blue Note 1959-1960 https://www.jazzdisco.org/blue-note-records/discography-1959-1960/ | Blue Note BLP 4052 (issued later) | Back to the Tracks | | hard bop |
| Blue Mitchell with strings and brass | Tadd Dameron arr., Benny Golson cond., Tommy Flanagan piano | 1960-12-27 and 1961-03-29 / 03-30 (Plaza Sound Studios, NYC) | jazzdisco Blue Mitchell https://www.jazzdisco.org/blue-mitchell/discography/ | Riverside RLP 367 | Blue Mitchell with Strings and Brass | | hard bop |
| Stanley Turrentine Quintet | Stanley Turrentine tenor sax, Tommy Flanagan piano, Grant Green guitar, Paul Chambers bass, Art Taylor drums | 1961-09-13 (Van Gelder Studio) | jazzdisco Blue Note 1961-1962 https://www.jazzdisco.org/blue-note-records/discography-1961-1962/ | Blue Note BST 84424 (1985) | Z.T.'s Blues | | soul jazz |
| McCoy Tyner Trio | McCoy Tyner piano, Steve Davis bass, Lex Humphries drums | 1963-03-04 (Van Gelder Studio) | jazzdisco Impulse! 1963-1964 https://www.jazzdisco.org/impulse-records/discography-1963-1964/ | Impulse! A-39 | Nights of Ballads & Blues | | modern piano trio |
| Hampton Hawes Trio | Hampton Hawes piano, Red Mitchell bass, Donald Bailey drums | 1966-04-30 / 05-01 (Mitchell's Studio Club, Los Angeles) | jazzdisco Contemporary 1963-1966 https://www.jazzdisco.org/contemporary-records/discography-1963-1966/ | Contemporary S7621 | The Seance | | piano trio |
| The New Elvin Jones Trio | Joe Farrell tenor/soprano sax and flute, Jimmy Garrison bass, Elvin Jones drums | 1968-04-08 (Van Gelder Studio) | jazzdisco Blue Note 1967-1968 https://www.jazzdisco.org/blue-note-records/discography-1967-1968/ | Blue Note BST 84282 | Puttin' It Together | | post-bop |
| Bill Evans | | session date not found | | | Finest Hour | | piano |
| Billie Holiday | | 1958 album (Lady in Satin), partial | search listing | Columbia | Lady in Satin | | vocal |

Dated candidates: 10

### 457. Have Yourself a Merry Little Christmas
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Judy Garland (first: film pre-recording) | Georgie Stoll cond., Conrad Salinger orch. | 1943-12-04 | Wikipedia via Judy Room https://en.wikipedia.org/wiki/Have_Yourself_a_Merry_Little_Christmas | MGM / Decca 1944 | | ~2:50 | film vocal |
| Frank Sinatra | | 1948 original lyrics (year only) | Wikipedia | Columbia | | | vocal |
| Frank Sinatra | Ralph Brewster Singers, Gordon Jenkins cond. | 1957-07-10 to 07-17 (Capitol Studio A, Hollywood) | Wikipedia https://en.wikipedia.org/wiki/A_Jolly_Christmas_from_Frank_Sinatra | Capitol | A Jolly Christmas from Frank Sinatra | 3:29 | vocal |
| Ella Fitzgerald | Frank DeVol arr./cond. | 1960-07-15 / 07-16 and 08-05 (New York) | Wikipedia https://en.wikipedia.org/wiki/Ella_Wishes_You_a_Swinging_Christmas | Verve | Ella Wishes You a Swinging Christmas | 2:56 | vocal jazz |
| Kenny Burrell with Richard Evans' Orchestra | Charles Stepney piano, Kenny Burrell guitar, Cleveland Eaton bass, Morris Jennings drums | 1966-10 (Chicago) | jazzdisco Kenny Burrell https://www.jazzdisco.org/kenny-burrell/discography/ | Cadet LP-779 | Have Yourself a Soulful Little Christmas | | soul jazz |
| Ron Affif Quartet | Brian O'Rourke piano, Ron Affif guitar, Andy Simpkins bass, Colin Bailey drums | 1992-10-22 (Group IV Studios, Los Angeles) | jazzdisco Pablo 1987-present https://www.jazzdisco.org/pablo-records/discography-1987-present/ | Milestone MCD-9211-2 | Christmas Songs (compilation) | | mainstream |
| Ken Peplowski | | 1993-03-23 (New York) (snippet) | search result (radioswissjazz music database listing; no page read) | | | | mainstream clarinet |
| Diana Krall | Russell Malone guitar, Ben Wolfe bass, Jeff Hamilton drums, Diana Krall piano/vocal | 2005 (Capitol Tower, Los Angeles; day not listed) | jazzdisco Diana Krall https://www.jazzdisco.org/diana-krall/discography/ | Verve | Christmas Songs | | contemporary vocal jazz |

Dated candidates: 8 (Sinatra 1948, Krall 2005 and Peplowski are year-level or snippet)

### 458. Lady Bird
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Tadd Dameron Sextet (first) | Fats Navarro trumpet, Allen Eager and Wardell Gray tenor sax, Tadd Dameron piano, Curley Russell bass, Kenny Clarke drums | 1948-09-13 (Apex Studios, NYC); confirmed on two jazzdisco pages (the Musica Jazz booklet agreed) | jazzdisco Blue Note 1945-1950 https://www.jazzdisco.org/blue-note-records/discography-1945-1950/ and Fats Navarro https://www.jazzdisco.org/fats-navarro/discography/ | Blue Note 559 | The Fabulous Fats Navarro | ~3:00 | bebop |
| Miles Davis / Tadd Dameron Quintet | Miles Davis trumpet, James Moody tenor sax, Tadd Dameron piano, Barney Spieler bass, Kenny Clarke drums | 1949-05 (live, Salle Pleyel, Paris, festival of May 8-15; exact day not found) (snippet) | search results (Pristine / Jazz Messengers listings; no page read) | | In Paris Festival International de Jazz, May 1949 | | bebop, live |
| Chet Baker with Gerry Mulligan Quartet | Chet Baker trumpet, Gerry Mulligan baritone sax, Carson Smith bass, Larry Bunker drums | 1953-05-07 (Los Angeles) | jazzdisco Chet Baker https://www.jazzdisco.org/chet-baker/discography/ | Gene Norman Presents (GNP 56) | | | West Coast |
| Art Blakey Jazz Messengers | Kenny Dorham trumpet, Hank Mobley tenor sax, Horace Silver piano, Doug Watkins bass, Art Blakey drums | 1955-11-23 (live, Cafe Bohemia; the track is a reissue bonus, 2001) (snippet) | Wikipedia (search result) https://www.wikipedia.org/wiki/At_the_Cafe_Bohemia | Blue Note | At the Cafe Bohemia Vol. 1 | ~7:30 | hard bop |
| Chet Baker Sextet / Quartet | Glauco Masetti alto sax, Gianni Basso tenor sax, Renato Sellani piano, Franco Cerri bass, Gene Victory drums | 1959-09-25 / 09-26 and 10-06 (Gurtler Studio, Milan) | jazzdisco Chet Baker https://www.jazzdisco.org/chet-baker/discography/ | Music (It) LPM 2094 / Jazzland JLP 18 | | | cool |
| Horace Parlan Trio | Horace Parlan piano, Sam Jones bass, Al Harewood drums | 1960-02-29 (Van Gelder Studio) | jazzdisco Blue Note 1959-1960 https://www.jazzdisco.org/blue-note-records/discography-1959-1960/ | Blue Note BLP 4028 | Movin' & Groovin' | | hard bop |
| Dexter Gordon with James Moody | Barry Harris | 1969 (More Power!; year from a search result) | search result (jazzonthetube / Wikipedia mirrors) | Prestige | More Power! | | hard bop |
| Dexter Gordon with Al Cohn, Blue Mitchell, Sam Noto | | 1976-10-22 (snippet) | MusicBrainz entry, search result | Xanadu | True Blue | | hard bop |
| Stan Getz | | session date not found | | | European Friends / The Song Is You | | cool |
| Ted Heath Band | | session date not found | | | The Very Best Of | | big band |

Dated candidates: 8 (Gordon 1969 is year-level)

### 459. All Too Soon
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington (first) | Blanton-Webster band | 1940 | Wikipedia https://en.wikipedia.org/wiki/All_Too_Soon | | Never No Lament (reissue) | ~3:00 | swing |
| Mildred Bailey | | 1941-06-13 | Wikipedia | Decca 3888B | | ~3:00 | vocal |
| Sarah Vaughan | | 1944–46 | Wikipedia | | Duke Ellington Songbook Vol. 1 (1979 release) | | bebop-era vocal |
| Tony Scott's Down Beat Club Septet | | 1946 (year from a jazzdisco search snippet) | search result (jazzdisco Atlantic catalog) https://www.jazzdisco.org/atlantic-records/catalog-1200-series/ | Gotham 105 | | | bop / swing |
| Ella Fitzgerald with Duke Ellington | Cat Anderson, Willie Cook, Clark Terry trumpets; Johnny Hodges alto sax; Harry Carney baritone sax; Duke Ellington piano; Jimmy Woode bass; Sam Woodyard drums (selected) | 1957-06-27 (Los Angeles) | jazzdisco Verve 1957 https://www.jazzdisco.org/verve-records/discography-1957/ | Verve MGV-4009-2 | Ella Fitzgerald Sings the Duke Ellington Songbook | | vocal jazz |
| Pepper-Knepper Quintet | Jimmy Knepper trombone, Pepper Adams baritone sax, Wynton Kelly piano/organ, Doug Watkins bass, Elvin Jones drums | 1958-03-25 (Beltone Studios, NYC) | jazzdisco Pepper Adams https://www.jazzdisco.org/pepper-adams/discography/ | Metrojazz E1004 | The Pepper-Knepper Quintet | | hard bop |
| Nancy Harrow with Buck Clayton | Buck Clayton trumpet, Dickie Wells trombone, Buddy Tate tenor sax, Dick Wellstood piano, Kenny Burrell guitar, Milt Hinton bass, Oliver Jackson drums | 1960-11-02 / 11-03 (NYC) | jazzdisco Candid catalog https://www.jazzdisco.org/candid-records/catalog-79000-series/ | Candid | Wild Women Don't Have the Blues | | vocal / mainstream |
| Pee Wee Russell and Coleman Hawkins | Emmett Berry trumpet, Bob Brookmeyer trombone, Pee Wee Russell clarinet, Coleman Hawkins tenor sax, Nat Pierce piano, Milt Hinton bass, Jo Jones drums | 1961-02-23 (NYC) | jazzdisco Candid catalog https://www.jazzdisco.org/candid-records/catalog-79000-series/ | Candid | Jazz Reunion | | mainstream |
| Anita O'Day with The Three Sounds | | 1962 (matrix 62VK682; year inferred from the matrix, jazzdisco search snippet) | search result (jazzdisco Verve catalog) | Verve V6-8514 | | | vocal jazz |
| Ben Webster | | session date not found | | | Music for Loving | | ballad tenor |
| Milt Jackson | | session date not found | | | The Ellington Album | | mainstream |

Dated candidates: 9 (Ellington 1940, Scott 1946 and O'Day 1962 are year-level)

### 460. Fools Rush In
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Tommy Dorsey with Sinatra (first, earliest dated) | | 1940-03-29 | Wikipedia https://en.wikipedia.org/wiki/Fools_Rush_In_(Where_Angels_Fear_to_Tread) | | | ~3:00 | swing |
| Glenn Miller with Ray Eberle | | 1940-03-31 | Wikipedia | Bluebird B-10728 | | ~3:00 | swing |
| Tony Martin | | 1940-03-31 | Wikipedia | Decca | | | vocal |
| Billy Eckstine | | 1947, date not found | Wikipedia | MGM | | | vocal |
| Stan Getz Quintet | Stan Getz tenor sax, Duke Jordan piano, Jimmy Raney guitar, Bill Crow bass, Frank Isola drums | 1952-12-19 (NYC) | jazzdisco Stan Getz https://www.jazzdisco.org/stan-getz/discography/ | Roost 578 | Complete Roost Recordings | | cool |
| Jack Montrose Sextet | Conte Candoli trumpet, Jack Montrose tenor sax, Bob Gordon baritone sax, Paul Moer piano, Ralph Pena bass, Shelly Manne drums | 1955-07-06 (Los Angeles) | jazzdisco Pacific Jazz 1955-1956 https://www.jazzdisco.org/pacific-jazz-records/discography-1955-1956/ | Pacific Jazz PJ-1208 | Jack Montrose Sextet | | West Coast |
| Sandy Mosse | | 1958-09-05 (Universal Recording, Chicago) (snippet) | search result (jazzdisco Sandy Mosse catalog) https://www.jazzdisco.org/sandy-mosse/catalog/ | Argo | | | cool / Chicago tenor |
| Count Basie | Thad Jones arr.; Basie piano, Snooky Young, Thad Jones, Joe Newman trumpets; Al Grey trombone; Frank Wess and Frank Foster reeds; Freddie Green guitar; Eddie Jones bass; Sonny Payne drums (selected) | 1959-12-16 / 12-18 / 12-28 / 12-30 / 12-31 (NYC) | Wikipedia https://en.wikipedia.org/wiki/Dance_Along_with_Basie | Roulette | Dance Along with Basie | 3:10 | big band |
| Brook Benton | Belford Hendricks arr./cond. | 1959-12 (Fine Recording, NYC) | jazzdisco Mercury 1959 https://www.jazzdisco.org/mercury-records/discography-1959/ | Mercury 71722 | Songs I Love to Sing | | pop / R&B |
| Etta Jones | Jimmy Neeley piano, Michel Mulia bass, Rudy Lawless drums | 1961-03-30 (Van Gelder Studio) | jazzdisco Van Gelder Studio 1961 https://www.jazzdisco.org/van-gelder-studio/discography-1961/ | Prestige PRLP 7194 | Something Nice | | vocal jazz |
| Johnny Hartman | Michael Melvoin piano, Dennis Budimir guitar, Jimmy Bond Jr. bass, Stan Levey drums, strings | 1966-02-18 (United Recorders, Los Angeles) | jazzdisco Impulse! 1965-1966 https://www.jazzdisco.org/impulse-records/discography-1965-1966/ | ABC-Paramount ABC-574 | Unforgettable | | vocal jazz |
| Ricky Nelson | | 1963 (album year) | Wikipedia | Decca | | | pop |

Dated candidates: 11

## Spotify matching

Run on 2026-11-15 (#441 to #445, 34 query lines; Spotify then answered RATE LIMITED / QUOTA_EXCEEDED) and resumed on 2026-11-16 (#446 to #460, the remaining 109 query lines after the Grossmith/de Rance 1915 line, which a probe on 2026-11-16 had already run and found only a 2026 single by "PINGVIN"). All lines ran; no further rate limit. Work folder `match/441-460/`: `queries.txt`, `search.txt`, `search-resume.txt`, `remaining.txt`. `tracks:verify -- 441-460`: 107 of 108 recordings ok; one flag (see the end of this section). Total 108 recordings.

- **441 Chloe** (3): Eva Taylor 1928-06-02 (Eva Taylor Vol. 3, 3:39); Ellington 1940-10-28 (Never No Lament, 3:24; same session as the Ko-Ko track, not duplicated); Milt Jackson Quartet (Soul Route, 3:20; date from a snippet, notes expected about 5:00 but the album and artist fit). Left out: Douglas Richardson (first recording) not found on Spotify; Bunk Johnson (Last Testament, 2:34) because the notes say 1948 while that album is generally dated to his 1947 to 1948 sessions, so the match is unclear; Tatum (date conflict, not searched).
- **442 Dream** (3): Buddy Rich 1956-01-06 (3:21); Sinatra 1960 (Nice 'n' Easy, 2:57); Clooney 1987-08-31 (medley, 5:50). Left out: Pied Pipers (first; several compilations, 2:47 to 3:07, none provably the Capitol 185 master); Sinatra 1945 (not found); Dinah Washington (only 1961 and 1963 versions found, not the 1954 session); Ella 1964 (not found).
- **443 So in Love** (5): Crosby, Bushkin, Hawes, Milt Jackson, Ella (Ella's day for this song is not known, so year only). Dinah Shore (first, earliest) not found.
- **444 Teach Me Tonight** (6): Dinah Washington, Garner, Red Garland (snippet date), Dearie, Burrell, Vaughan (snippet date). Janet Brace (first) and Lockjaw Davis not found.
- **445 Night We Called It a Day** (7): Sinatra 1942 (first, The Song Is You, 3:23, matched by title and length; the same recording is on Just As Though You Were Here), Christy 1955 (original mono Something Cool, not the 1960 remake), Sinatra 1957, Baker, McRae, Kral (snippet date), Milt Jackson/Coltrane. Chris Connor (Chris Craft, 3:21) left out: date only seen via AllMusic snippet and no album page URL known.
- **446 They Didn't Believe Me** (2): Dinah Washington (The Swingin' Miss "D", 2:48; the album was recorded 1956-12-04 to 06 with some tracks on 1956-06-25 and 11-21, so year only, Wikipedia), Willis Jackson Quartet 1961-04-11 (Moodsville Volume 17: Solitude, 3:37). Left out: Grossmith/De Rance (first, not found); Grayson 1947 (only compilations, 3:11 to 3:19, and the 1951 Show Boat soundtrack, none provably the MGM 30210 master); Lanza 1949 (5:12 is too long for a 1949 side, provenance unclear); Babasin and Red Garland 1979 (not found).
- **447 The Breeze and I** (6): Jimmy Dorsey 1940-04-18 (first; 2021 remaster of the Decca master, 2:55, misspelled "Bob Everly" on Spotify; other reissues run 2:56 to 3:07), Ray Bryant Trio 1956 (3:27), Blakey Birdland 1960-09-14 (10:38), Ammons (Up Tight!, 6:26), Burrell (Crash!, 4:29), Wes Montgomery 1963-04-22 (Boss Guitar, 4:11). Left out: Lytle (found only on On Green Dolphin Street and a compilation, not on Got That Feeling!).
- **448 Air Mail Special** (3): Goodman Sextet 1941-03-13 (first, see below; The Essential Charlie Christian, "Good Enough to Keep (Air Mail Special)", 2:53), Hampton All-Stars 1953-09-02 (snippet date; Air Mail Special album, 7:39), Quincy Jones live at Newport 1961-07-03 (4:25). Left out: the 1940 Hollywood takes (shelved; the Spotify "Alternate Take" on The Original Guitar Hero is not identifiable); Ella and Teddy Wilson at Newport 1957 and Gibbs/DeFranco 1981 (not on Spotify; the hits were other recordings).
- **449 You Are Too Beautiful** (4): Cannonball with strings 1955-10-27 (2:58), Monk Trio 1956 (The Unique Thelonious Monk, 4:53; year only, the album has two session days), Red Garland 1960-04-08 (snippet date; Red Alone, 4:42), Coltrane/Hartman 1963-03-07 (5:36). Haymes (first) not found; Sinatra, Marsh, Mance, Vaughan 1982 and Rollins not searched (no day).
- **450 How About You** (8): Garland Decca 1941-10-24 (first, see below), Sinatra/T. Dorsey 1941-12, DeFranco 1955-08-26, Chet Baker 1955-12-26 (Master Take 7), Chaloff 1956-03-16, Getz 1956-11-24 (master on The Steamer expanded edition), Annie Ross/Mulligan 1957-12, Sinatra 1956 (year only).
- **451 Back in Your Own Backyard** (7): Etting 1928-01-03 (first; title says "Recorded 1928"), Jolson 1928-03-08 (compilation title says Brunswick 3767, the notes say 3867), Eva Taylor 1928-06-02 (Eva Taylor's Anthology, matched by title and artist only), Fletcher Henderson 1937-03-22 (track title carries the date), Billie Holiday 1938-01-12 (Simply... Lady Day!, 2:38; the separate "Take 1" tracks left out), Patti Page 1950-06-16, Shelly Manne Septet 1951-11-12. Left out: Ammons/Stitt (not found).
- **452 Don't You Know I Care?** (5): Hibbler 1954-02-11 (on Sings Love Songs with the Leroy Lovett credit, not the Norgran album), Newborn 1957-04-23, Niehaus 1957-10-01, Jimmy Heath 1959-09, Hartman 1963-10-17. Left out: Ellington 1944 (first; Victor 20-1618 was the -2 take and the RCA reissue uses the -1 alternate, and the Spotify compilation tracks, 3:06 to 3:09, cannot be tied to either).
- **453 I'll Be Seeing You** (6): Dick Todd 1940 (first, year only), Sinatra/T. Dorsey 1940 (year only), Billie Holiday 1944-04-01 (Take 2 of the Complete Commodore, snippet date), Dinah Shore/Previn 1959 (year; sessions 07-14 to 08-09), Sinatra 1961-05, Sarah Vaughan Tivoli 1963-07 (Sassy Swings the Tivoli, 5:32). Left out: Garner (no hits).
- **454 Who's Sorry Now?** (4): Isham Jones 1923-05-04 (Classic Years of Isham Jones, 3:13), DeParis 1944-06-21 (4:15), Teddy Wilson 1955-02-01 (jazzdisco lists no issue for this track), Connie Francis 1957-10-02. Left out: Original Memphis Five (first; Spotify tracks of 3:00 to 3:04 on several compilations, none tied to Victor 19052, since the band recorded for many labels in 1923); Barnet and Bill Henderson (no hits).
- **455 I Could Write a Book** (6): Dinah Washington 1955-03-15, Ella 1956-08 (album sessions 08-21 to 08-31, snippet), Miles Davis 1956-10-26, Three Sounds 1959-02-11, Mastersounds 1960 (year, snippet; Swingin' with the Mastersounds), Sarah Vaughan Tivoli 1963-07 (2:21). Chester and Reichman (first) not found.
- **456 For Heaven's Sake** (5): Horace Silver 1956-11-10 (a trio track on a quintet album), Tina Brooks 1960-10-20, Turrentine 1961-09-13, McCoy Tyner 1963-03-04, Hampton Hawes 1966 (live, 04-30 and 05-01). Left out: Blue Mitchell (the session header gives 1960-12-27 and 1961-03-29/30 and jazzdisco does not say which day this track is); Elvin Jones 1968 (only on The Capitol Vaults Jazz Series and a "Top 63" compilation, album provenance unclear); McKinley and Adele Clark (first, not found).
- **457 Have Yourself a Merry Little Christmas** (6): Garland Decca 1944-04-20 (first, see below; the 1944 Decca album Meet Me in St. Louis, 2:42), Sinatra 1957-07, Ella 1960 (year), Burrell 1966-10, Ron Affif 1992-10-22 (matched by album title), Krall 2005. Left out: Peplowski 1993 (the date came from a snippet with no page, and the album is a Concord compilation).
- **458 Lady Bird** (7): Dameron/Navarro 1948-09-13 (first; master take, 2:52), Miles/Dameron Paris 1949-05 (live, 5:03), Chet Baker with Mulligan 1953-05-07, Blakey Cafe Bohemia 1955-11-23 (bonus track, snippet), Baker Milan 1959 (year), Parlan 1960-02-29, Dexter Gordon 1969-04 (More Power!, sessions April 2 and 4; Wikipedia). Left out: Gordon 1976 True Blue (not found).
- **459 All Too Soon** (7): Ellington 1940 (first, year only), Mildred Bailey 1941-06-13 (Mildred Bailey Vol. III, 3:30), Ella/Ellington 1957-06-27, Pepper-Knepper 1958-03-25, Nancy Harrow 1960-11, Pee Wee Russell/Hawkins 1961-02-23, Anita O'Day/Three Sounds 1962-10 (sessions 10-12 to 10-15, Wikipedia).
- **460 Fools Rush In** (8): Dorsey/Sinatra 1940-03-29 (first), Glenn Miller 1940-03-31, Getz 1952-12-19, Jack Montrose Sextet 1955-07-06 (on a Montrose/Gordon complete-sessions compilation), Sandy Mosse 1958-09-05 (snippet), Basie 1959-12, Etta Jones 1961-03-30, Hartman 1966-02-18. Left out: Tony Martin (only 1968 and later remakes found).

Counts per tune: 441: 3, 442: 3, 443: 5, 444: 6, 445: 7, 446: 2, 447: 6, 448: 3, 449: 4, 450: 8, 451: 7, 452: 5, 453: 6, 454: 4, 455: 6, 456: 5, 457: 6, 458: 7, 459: 7, 460: 8. Total 108.

### First-recording changes
- **#457** (rule: only records issued at the time count): the 1943-12-04 Garland film pre-recording was a soundtrack track not issued at the time. `firstRecording` is now her Decca recording of 1944-04-20 (Los Angeles, Georgie Stoll; Wikipedia's Meet Me in St. Louis (album) page and the Judy Room Decca page, master L 3387-A), issued 2 November 1944 in the Decca album set. This replaces the earlier "1944, year only" entry. It is on Spotify (Meet Me in St. Louis, 1944 Decca album, 2:42).
- **#448 Air Mail Special**: `firstRecording` is now the Goodman Sextet's New York session of 1941-03-13 (matrix CO 29943, Columbia 36099, issued May 1941 as "Good Enough to Keep"; sources: Solo Flight tunes list and the 45worlds page for 36099). The earlier Hollywood takes of 1940-06-11 (matrix WCO 26942 A to C, Solo Flight) were shelved at the time, so under the issued-at-the-time rule they do not count. The old entry ("1940, New York 1940-02-07 / Hollywood June") is dropped; the New York 1940-02-07 listing was never confirmed. The Solo Flight pages use http and their certificate has expired, so they were read through search snippets only.
- **#450 How About You**: `firstRecording` is now Garland's Decca session of 1941-10-24 (Hollywood, David Rose; single Decca 4072, issued November 1941; Judy Garland News "On this day" page and SecondHandSongs). Her film pre-recording of 1941-07-18 was not issued at the time. It is on Spotify (compilation tracks credit the David Rose Orchestra; 3:03 on Over the Rainbow, matched by that credit rather than by the album).
- **#458 Lady Bird**: refined from 1948-09 to 1948-09-13 (jazzdisco Blue Note 1945-1950 and Fats Navarro pages state it; Musica Jazz agrees); both pages added to the song sources.

### Verify flag and KNOWN_OK needed
- `lady-bird--dexter-gordon-1969`: Spotify gives the track a release date of 1949 (album "More Power!", Spotify's metadata is wrong; Prestige PR 7680 was recorded 1969-04-02/04 and issued in 1969), so verify reports "released before recorded". It needs a KNOWN_OK entry with that reason.
