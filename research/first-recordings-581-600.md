# Research notes: first recordings and recording dates (#581–#600, LIGHT tier)

Data file: [`src/data/songs-581-600.ts`](../src/data/songs-581-600.ts). Written November 2026.
**Status:** Spotify matching done for #581-#600 (#581-#598 and part of #599 on 2026-11-17, the rest on 2026-11-18; see the last section).

## Method
- Credits: JazzStandards.com stub pages (local page text). None of these 20 tunes has a ClassicJazzStandards.com page.
- Facts and first recordings: Wikipedia song articles, plus UCSB DAHR (adp.library.ucsb.edu) matrix pages found via web search.
- `earliest-known` = earliest dated recording found; no source read explicitly calls any of these the first recording, so none is `documented`.
- Dates are session dates. Where a recording is only dated by year, that precision is used.
- "Listen and Compare" lists on JazzStandards.com give performer and album but no dates; those rows below have a blank date ("session date not found") and are candidates only.
- Extended research (November 2026): jazzdisco.org per-artist discographies (Thelonious Monk, Oscar Peterson, Charlie Parker, Bill Evans, Art Farmer, Wes Montgomery; Teddy Wilson catalog; Frank Morgan; Mercury 1961 page); Wikipedia song and album articles (recording dates, personnel, track lengths); DAHR (adp.library.ucsb.edu) only through web-search snippets, because direct DAHR fetches returned HTTP 403 (those rows are marked "snippet"); a few search-result snippets from MusicFactsDB, 45worlds, Radio Swiss Jazz, jazzmusicarchives.com, AllMusic, Storyville and blogs, also flagged "snippet". No site returned 429; the DAHR 403s were not retried. No fetched page contained instructions aimed at the reader. Dates not agreed by sources are marked as conflicts in the table rather than resolved.

## Per-song findings (first recording / note)
### 581. Lulu's Back in Town
Fats Waller and His Rhythm, 1935-05 (Wikipedia 8 May, DAHR date browse 9 May; month kept). Victor 25063.
- **Extended research:** no earlier dated recording found; next dated are Wingy Manone 1935-05-27 and Art Tatum's 1935-09-26 broadcast (both snippets).

### 582. How Am I to Know?
Chester Gaylord, 1929-08 (DAHR, Brunswick 4512); Bob Haring Orch. also Aug 1929; Smith Ballew/Trumbauer 1929-09-18. Film: Dynamite (1929) per Santa Cruz sheet-music catalog.
- **Extended research:** DAHR (search snippets) gives an exact date for Ben Selvin (Columbia W148870), 1929-08-13, the earliest exactly dated version; Gaylord (E30707) and Haring (E30675/76) are month-only, so they may be earlier or later. `firstRecording` can stay as is, or be changed to Selvin 1929-08-13 if only exact dates are wanted.

### 583. Just a Gigolo — `earliest-known` (changed in sweep: was Leo Reisman and His Orchestra, 1931-01-05)
Leo Reisman 1931-01-05 (Wikipedia); German/Italian 1929-30 versions undated, so the true first is likely earlier.
- **Extended research:** no contradiction; Dajos Béla 1929-08-22 stays the earliest-known (hedged). Added Bing Crosby 1931-03-02, Louis Armstrong 1931-03-09, Louis Prima 1956-04-23 (Wikipedia) and Monk sessions (jazzdisco.org).
- **Sweep:** bpb.de: “Die vermutlich erste Einspielung … Aufnahme vom 22. August 1929 mit dem Orchester Dajos Béla … Refraingesang von Kurt Mühlhardt.” Hedged (“vermutlich”), so earliest-known. DAHR lists Marek Weber 1929-10-30 (snippet). Reisman 1931-01-05 is first English version.

### 584. My Heart Belongs to Daddy
Larry Clinton/Bea Wain 1938-11-11 (DAHR object listing). Mary Martin cast recording and Pat Kirkwood: 1938, no exact date.

### 585. Cocktails for Two
Duke Ellington 1934-04-12 (DAHR PBS-79156).
- **Earlier dated recording found (extended research):** Herman Waldman Orchestra with Gene Harvey, Victor BVE-82792, recorded 1934-04-03 (DAHR, via search snippet; the DAHR page itself returned 403). That is nine days before Ellington; the catalog's `firstRecording` should be updated (still `earliest-known`: Johnny Green (Brunswick) and Will Osborne (Melotone) also recorded it in 1934 but no dates were found, and the film soundtrack is undated).

### 586. Lullaby in Rhythm
Benny Goodman 1938-04-08 (DAHR BS-022415). Credits: Goodman, Sampson, Profit; lyric Walter Hirsch.

### 587. My Little Suede Shoes
Charlie Parker 1951-03 session; day given as "12.3.1951" in one discography, read as 12 March (day/month order not verified).
- **Extended research:** jazzdisco.org's Parker discography gives "NYC, March 12, 1951" (Charlie Parker's Jazzers, matrix 540-6, Verve MGV-8008), so the day is confirmed as 12 March.

### 588. Christopher Columbus
Garcia Swing Band 1936-02-28 (DAHR); Fletcher Henderson recording undated; Andy Kirk 1936-03-04/07; Goodman 1936-03-20; Waller 1936-04-08.
- **Extended research:** Fletcher Henderson now dated 1936-03-27 (Chicago, Vocalion 3211). A Jazz Journal snippet (https://jazzjournal.co.uk/2021/11/15/still-clinging-to-the-wreckage-11-21/) says Roy Eldridge's Decca session of 1936-02-05 produced a rejected side with a Chu Berry solo on "Christopher Columbus"; it was unissued and is only a snippet, so it is not used as `firstRecording`, but it is earlier than Garcia if it counts.

### 589. Dear Old Southland — `earliest-known` (changed in sweep: was Louis Armstrong, 1930-04-05)
Louis Armstrong 1930-04-05 earliest dated; 1922 Whiteman/Dalhart undated.
- **Sweep:** DAHR snippets: Harmony Eight/James P. Johnson OKeh S-70350-B 1921-12-05 (OKeh 4504); Elliott Shaw Victor B-25791 1921-12-05, both takes “Destroy”; Whiteman B-26001 and Dalhart Edison 8325 both 1921-12-23; Ernest Hare Brunswick ca. Dec 1921.

### 590. This Love of Mine
Tommy Dorsey/Sinatra 1941-05-28 (DAHR BS-065917).

### 591. Maria — `earliest-known` (changed in sweep: was Johnny Mathis, 1959-11-06)
Johnny Mathis 1959-11-06 (Wikipedia). Original cast album (1957) undated in sources read; likely earlier.
- **Extended research:** no change (Larry Kert cast album 1957-09-29 remains the earliest).
- **Sweep:** Wikipedia cast-album article: recorded September 29, 1957, Columbia 30th Street; track 5 “Maria”, lead vocals Larry Kert. Replaces Mathis 1959-11-06.

### 592. Beautiful Love — `earliest-known` (changed in sweep: was Lewis James, 1931-04-20)
Lewis James 1931-04-20 (DAHR); Wayne King introduced it 1931, no session found.
- **Sweep:** DAHR snippets: Mark Fisher’s Orch. Brunswick E36219, 1931-03-04, Melotone M12146; Lewis James BRC-53038 1931-04-20; Arden-Ohman 04-24; Regent Club E36672 04-29; Melton 05-15. No 1931 Wayne King matrix found.

### 593. Somebody Stole My Gal — `earliest-known` (confirmed in sweep)
Florence Millett 1918 (year only); Ted Weems 1923-11-20 earliest exact date.
- **Sweep:** confirmed. Wikipedia lists “Florence Millett – 1918” (grainger.de also lists a 1918 Millett side), clearly earlier than every dated version found: Ted Weems 1923-11-20 (Wikipedia), Arthur Hall/Joseph Samuels Plaza 5360 1923-12 (DAHR snippet), Jack Kaufman OKeh 1924-05. No 1918–1922 matrix found in DAHR searches.

### 594. Blues in My Heart
Mildred Bailey 1931-09-15; Henderson and Blake 1931 undated.
- **Extended research:** Bailey with the Casa Loma Orchestra (Brunswick E37158, 1931-09-15, DAHR snippet) remains the earliest exact date; Bert Lown 1931-09-16, Lee Sims 1931-10-06, Fletcher Henderson 1931-10-15; Eubie Blake September 1931 (day unknown, Wikipedia).

### 595. Dearly Beloved
Glenn Miller/Skip Nelson 1942-07-14 (DAHR BS-074736); Astaire soundtrack undated.

### 596. You Must Believe in Spring — `earliest-known` (changed in sweep: was null)
`firstRecording: null`. Film soundtrack (1967) presumably first but no dated recording found.
- **Sweep:** Wikipedia film article: Jacques Revaux sings “Chanson de Maxence” (later relyricized as You Must Believe in Spring); film released 8 March 1967. No soundtrack session date read (an AllMusic snippet mentions March 1966 but was not read). Set 1967 release-year with note.
- **Extended research:** no dated soundtrack session found. Dated versions: Tony Bennett & Bill Evans 1976-09-27/30 (jazzdisco.org and Wikipedia agree, resolving the earlier "disputed" note), Bill Evans 1977-08-23/25, Frank Morgan 1992-03-10/11.

### 597. 9:20 Special
Count Basie 1941-04-10 (Wikipedia). Wikipedia credits Earle Warren, Jack Palmer, William Engvick; JazzStandards.com only Earl Warren (kept).

### 598. The Song Is Ended — `earliest-known` (changed in sweep: was Frank Farrell’s Greenwich Village Inn Orchestra, 1927-11-03)
Frank Farrell's Greenwich Village Inn Orchestra 1927-11-03 (DAHR search snippet; Jack Stillman same day). Etting/Whispering Jack Smith dates not found.
- **Sweep:** DAHR snippets: Jack Smith BVE-40509, 1927-10-25, Victor 21028; John Charles Thomas Brunswick E24870-72, 1927-10-22, status unknown/no issue; Kaufman Columbia 144936 1927-11-01 (Harmony 531-H); Farrell & Stillman 11-03; Regent Club 11-14. Replaces Farrell.

### 599. The Preacher
Horace Silver Quintet 1955-02-06 (Wikipedia-derived search summary). Personnel unverified (a blog ties Dorham/Mobley/Watkins/Blakey to the Nov 1954 session).
- **Extended research:** Wikipedia's Horace Silver and the Jazz Messengers page lists "The Preacher" as recorded Feb 6, 1955 (the Nov 13, 1954 tracks are Room 608, Creepin' In, Stop Time, Doodlin'), with Silver, Dorham, Mobley, Watkins, Blakey, so date and personnel are confirmed. That page calls BLP 5062 "Vol. 4", not Vol. 2.

### 600. Red Sails in the Sunset
Al Bowlly/Ray Noble 1935-09-18 (Wikipedia).
- **Earlier dated recording found (extended research):** Jack Jackson Orchestra (Dorchester Hotel, London), Gramophone matrix 0EA1953, recorded 1935-08-14, issued on Victor 25152 (DAHR, via search snippet), five weeks before Bowlly/Noble; Hutchinson (Parlophone R 233) is September 1935 with no day. The catalog's `firstRecording` should be updated to Jack Jackson 1935-08-14 (still `earliest-known`).


## Pending Spotify match
Blank cells = not found in a source read. "First?" marks the `firstRecording` entry.

| Tune | Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|---|
| 581 | Fats Waller and His Rhythm (first?) | | 1935-05 (8/9 conflict) | Wikipedia, DAHR | Victor 25063 | Fats Waller: Very Best of Fats Waller (JS list) | ~3 min 78 | swing |
| 581 | Thelonious Monk | Charlie Rouse ts, Butch Warren b, Ben Riley d | 1964-02-10 | jazzdisco.org Monk discography https://www.jazzdisco.org/thelonious-monk/discography/ | Columbia CL 2184 (1964) | It's Monk's Time | ~9:55 | hard bop |
| 581 | Oscar Peterson | | | session date not found (The Will To Swing is a 1991 Verve compilation; the track's source session not identified; see MPS solo row below) | | The Will To Swing | 2:05 (per a listing) | mainstream |
| 581 | Oscar Peterson (solo) | Oscar Peterson p | c. 1968-04 | jazzdisco.org Oscar Peterson discography https://www.jazzdisco.org/oscar-peterson/discography | MPS 15 181 ST, My Favorite Instrument (1968) | My Favorite Instrument | | solo piano |
| 581 | Mel Tormé with the Marty Paich Dek-Tette | Pete Candoli tp, Don Fagerquist tp, Bob Enevoldsen tb, Bud Shank as, Bob Cooper ts, Jack Montrose ts, Jack DuLong bs, Vince DeRosa fh, John Cave fh, Albert Pollan tuba, Marty Paich arr/cond, Red Mitchell b, Mel Lewis d | 1956-01-20 | Wikipedia https://en.wikipedia.org/wiki/Mel_Torm%C3%A9_and_the_Marty_Paich_Dek-Tette | Bethlehem (1956) | Mel Tormé and the Marty Paich Dek-Tette / Lulu's Back in Town | 3:06 | cool/West Coast vocal |
| 581 | Wingy Manone | | 1935-05-27 | 45worlds Vocalion label page via search result (snippet) | Vocalion | | | trad/swing |
| 581 | Mills Brothers | | 1935-10-28 | DAHR via search result (snippet) | Decca | | | vocal group |
| 581 | Art Tatum (radio broadcast) | | 1935-09-26 | Lehmstedt Tatum discography PDF via search result (snippet) https://www.wolke-verlag.de/wp-content/uploads/2023/12/Art-Tatum_Discography.pdf | broadcast (Fleischman Hour, Cleveland); not on a known official album | | | piano |
| 581 | Thelonious Monk (solo, Straight No Chaser film) | Thelonious Monk p | 1956-09 | jazzdisco.org Monk discography https://www.jazzdisco.org/thelonious-monk/discography/ | Columbia C 45358 (soundtrack) | Straight No Chaser (soundtrack) | | solo piano |
| 581 | Jimmy Smith | Quentin Warren g, Donald Bailey d | 1962-01-23 | Wikipedia Plays Fats Waller https://en.wikipedia.org/wiki/Plays_Fats_Waller | Blue Note BLP 4100 (1962) | Jimmy Smith Plays Fats Waller | 5:16 | soul jazz/organ |
| 582 | Chester Gaylord (first?) | | 1929-08 (day not given) | DAHR (Brunswick E30707; search snippet) | Brunswick 4512 | | | dance band |
| 582 | Ben Selvin and His Orchestra | | 1929-08-13 | DAHR Columbia W148870 (search snippet) https://adp.library.ucsb.edu/index.php/mastertalent/detail/111064/Selvin_Ben | Columbia | | | dance band |
| 582 | Arden-Ohman Orchestra (Scrappy Lambert, vocal) | | 1929-08-23 | DAHR Victor BVE-55651 (search snippet) https://adp.library.ucsb.edu/index.php/mastertalent/detail/301800/Arden-Ohman_Orchestra | Victor | | | dance band |
| 582 | Maurice J. Gunsky | | 1929-08-23 | DAHR Columbia W148920 (search snippet) | Columbia | | | vocal |
| 582 | Smith Ballew Orchestra | | 1929-08-30 | DAHR OKeh W402889 (search snippet) https://adp.library.ucsb.edu/index.php/mastertalent/detail/113871/Smith_Ballew_Orchestra | OKeh | | | dance band |
| 582 | Smith Ballew with Frankie Trumbauer's Orchestra | | 1929-09-18 | DAHR OKeh W402964 (search snippet) | OKeh | | | dance band |

| 582 | Billie Holiday (with Eddie Heywood and His Orchestra) | | 1944-03-25 | billieholiday.be discography https://billieholiday.be/album/0102_complete_commodore_recordings,_original_american,_vol._1_2_(jazz_factory_22820).html; Wikipedia The Complete Commodore & Decca Masters (snippet) | Commodore | The Commodore Master Takes | | vocal |
| 582 | Miles Davis Quintet | Miles Davis tp, John Coltrane ts, Red Garland p, Paul Chambers b, Philly Joe Jones d | 1955-11-16 | Wikipedia https://en.wikipedia.org/wiki/Miles:_The_New_Miles_Davis_Quintet | Prestige PRLP 7014 (1956) | Miles: The New Miles Davis Quintet (also Chronicles - Complete Prestige 1951-56) | 4:39 | hard bop |
| 582 | Shirley Horn | Shirley Horn vocal/p, Charles Ables b, Steve Williams d, Johnny Mandel arr/cond | 1991-09 | Wikipedia https://en.wikipedia.org/wiki/Here%27s_to_Life | Verve (1992) | Here's To Life | 3:23 | vocal |
| 583 | Leo Reisman (first?) | | 1931-01-05 | Wikipedia | Victor 22606 | | | dance band |
| 583 | Louis Armstrong | | 1931-03-09 | Wikipedia https://en.wikipedia.org/wiki/Just_a_Gigolo_(song) | | | | early jazz |
| 583 | Dajos Béla Orchestra (Kurt Mühlhardt, vocal), as "Schöner Gigolo" | | 1929-08-22 | bpb.de https://www.bpb.de/geschichte/zeitgeschichte/sound-des-jahrhunderts/210142/populaere-musik-der-1920er ("vermutlich erste") | German 78 | | | German dance band |
| 583 | Bing Crosby with Gus Arnheim Orchestra | | 1931-03-02 | Wikipedia https://en.wikipedia.org/wiki/Just_a_Gigolo_(song) | | | | pop/dance band vocal |
| 583 | Louis Prima with Sam Butera and the Witnesses | Sam Butera ts, James "Red" Blount tb, Willie McCumber p, Jack Marshall g, Amado Rodriques b, Bobby Morris d, Keely Smith backing vocal | 1956-04-23 | Wikipedia https://en.wikipedia.org/wiki/Just_a_Gigolo_(song) (Capitol Studios, Los Angeles) | Capitol single 1956; album The Wildest! (1956) | The Wildest! | | jump blues/swing |
| 583 | Thelonious Monk (solo, Prestige) | Thelonious Monk p | 1954-09-22 | jazzdisco.org Monk discography https://www.jazzdisco.org/thelonious-monk/discography/ (Van Gelder Studio, Hackensack; track not credited with bass/drums, so likely solo) | Prestige PRLP 189 (1954) | Thelonious Monk Trio (Prestige) | | hard bop/piano solo |
| 583 | Thelonious Monk (solo, Columbia) | Thelonious Monk p (Rouse/Ore/Dunlop not credited on this track) | 1962-11-02 | jazzdisco.org Monk discography https://www.jazzdisco.org/thelonious-monk/discography/ (matrix CO76896-1) | Columbia CL 1965 (1963) | Monk's Dream | | piano solo |
| 583 | Thelonious Monk Quartet (live, Olympia, Paris) | Charlie Rouse ts, Thelonious Monk p, John Ore b, Frankie Dunlop d (track 8 personnel numbering unclear) | 1961-04-18 | jazzdisco.org Monk discography https://www.jazzdisco.org/thelonious-monk/discography/ | Riverside RM 460/461; Milestone M-47060 | Monk In Paris: Live At The Olympia | | hard bop, live |

| 583 | Sarah Vaughan | Jimmy Jones p, Richard Davis b, Roy Haynes d | 1957-08 (06-08 per Wikipedia; one discography gives 08-06) | Wikipedia https://en.wikipedia.org/wiki/At_Mister_Kelly%27s (live, Mister Kelly's, Chicago) | EmArcy (1958) | At Mister Kelly's | 4:10 | vocal |
| 584 | Larry Clinton / Bea Wain (first?) | | 1938-11-11 | DAHR listing | Victor 26100 | | ~3 min 78 | swing |
| 584 | Ella Fitzgerald with Chick Webb and His Orchestra | | 1939-02-17 | DAHR Decca matrix 65043 (search snippet) https://adp.library.ucsb.edu/index.php/matrix/refer/2000293156; Presto Classical (snippet) | Decca 2309 (1939) | Songs in a Mellow Mood / Ella Loves Cole compilations | | swing vocal |
| 584 | Count Basie Orchestra (Helen Humes, vocal) | Count Basie p, Freddie Green g, Walter Page b, Jo Jones d | 1939-01-05 | DAHR Decca matrix 64851 (search snippet; no second source) https://adp.library.ucsb.edu/index.php/matrix/refer/2000292964 | Decca 2249 | | | swing |
| 584 | Peggy Lee | Pete Candoli tp, Jimmy Rowles p, Max Wayne b, Ed Shaughnessy d | 1953-05-01 | DAHR Decca matrix 84419 (search snippet) https://adp.library.ucsb.edu/index.php/matrix/refer/2000312636 | Decca DL 5482 (1953) | Black Coffee | | vocal |
| 584 | Gerry Mulligan Quartet with Chet Baker | Chet Baker tp, Gerry Mulligan bs, Henry Grimes b, Dave Bailey d | 1957-12-03 / 12-11 / 12-17 (no per-track date) | Wikipedia https://en.wikipedia.org/wiki/Reunion_with_Chet_Baker (snippet) | World Pacific (1958) | Reunion With Chet Baker | ~4:11 | cool |
| 584 | Dizzy Gillespie | Dizzy Gillespie tp, Junior Mance p, Les Spann g/fl, Sam Jones b, Lex Humphries d (conga player disputed) | 1959-02-17 | Radio Swiss Jazz database (snippet); album recorded 1959-02-17/18/20 per Wikipedia https://en.wikipedia.org/wiki/Have_Trumpet,_Will_Excite! | Verve MGV-8313 (1959) | Have Trumpet, Will Excite! | | hard bop |
| 584 | Anita O'Day (Jimmy Giuffre arrangements) | | 1959-04-06 / 04-08 (no per-track date) | Wikipedia https://en.wikipedia.org/wiki/Cool_Heat (snippet) | Verve (1959) | Cool Heat | | cool vocal |
| 584 | Oscar Peterson Trio | Oscar Peterson p, Ray Brown b, Ed Thigpen d | 1962-12-16 | jazzdisco.org Oscar Peterson discography https://www.jazzdisco.org/oscar-peterson/discography (matrix 62VK784, originally unissued) | Verve; issued on the 1997 CD reissue of Night Train (per Wikipedia) | Night Train (expanded) | | piano trio |
| 585 | Herman Waldman Orchestra (Gene Harvey, vocal) -- EARLIER than the current firstRecording | | 1934-04-03 | DAHR Victor BVE-82792 (search snippet) https://adp.library.ucsb.edu/index.php/mastertalent/detail/320954/Herman_Waldman_Orchestra | Victor | | | dance band |
| 585 | Duke Ellington (first?) | | 1934-04-12 | DAHR | Victor 24617 | | ~3 min 78 | swing |
| 585 | Art Tatum (solo, Decca) | Art Tatum p | 1934-08 (DAHR/Decca matrix 38392 gives 08-22; Lehmstedt discography heading gives 08-24; conflict, month kept) | search snippets (Decca catalog; https://www.wolke-verlag.de/wp-content/uploads/2023/12/Art-Tatum_Discography.pdf) | Decca | | | piano |
| 585 | Coleman Hawkins | Hawkins ts (Ben Webster ts, Oscar Peterson p, Herb Ellis g, Ray Brown b, Alvin Stoller d on the Oct 1957 LA session) | date conflict: Wikipedia track table 1958-02-07 NYC vs. personnel/other listing pointing to 1957-10-16 LA; not counted as dated | Wikipedia https://en.wikipedia.org/wiki/Coleman_Hawkins_and_Confr%C3%A8res | Verve (CD bonus track on Coleman Hawkins and Confrères) | Coleman Hawkins and Confrères / Jazz Masters 34 | 2:39 | swing/mainstream |
| 585 | Benny Carter and His Strings with the Oscar Peterson Quartet | Benny Carter as, Oscar Peterson p, Barney Kessel g, Ray Brown b, Buddy Rich d, strings | 1952-09-19 | jazzdisco.org Oscar Peterson discography https://www.jazzdisco.org/oscar-peterson/discography (Reeves Sound Studios, NYC) | Norgran MGN-21 / MGN-1058; take 881-2 on Verve CD 1996 | Benny Carter With Strings / New Jazz Sounds: The Urbane Sessions | | mainstream with strings |
| 585 | Benny Carter and His Orchestra | five saxes, three trumpets, three trombones, rhythm (individual names not read) | 1940-11-19 | DAHR Victor BS-057658 (search snippet) https://adp.library.ucsb.edu/index.php/matrix/detail/200047542/BS-057658-Cocktails_for_two | Bluebird B-10998 | | | swing big band |
| 585 | Tommy Dorsey and His Orchestra | | 1938-10-31 | Wikipedia https://en.wikipedia.org/wiki/Cocktails_for_Two | Victor 26145 | | | swing |
| 585 | Dizzy Gillespie (live, Paris) | Dizzy Gillespie tp, Don Byas ts, Art Simmons p, Joe Benjamin b, Bill Clark d, congas (per one listing) | 1952-03-25 | Radio Swiss Jazz database / Notebeast (search snippets) https://www.radioswissjazz.ch/en/music-database/mmo/12539 | Dizzy at Home and Abroad (1957) | Dizzy at Home and Abroad | | bebop |
| 585 | Mark Warnow Orchestra (Barry Wood, vocal) | | 1942-02-02 | DAHR Victor BS-071761 (search snippet) https://adp.library.ucsb.edu/index.php/mastertalent/detail/100150/Warnow_Mark | Victor | | | dance band |
| 586 | Benny Goodman (first?) | | 1938-04-08 | DAHR | Victor 25827 | | ~3 min 78 | swing |
| 586 | Peggy Lee (Jack Marshall arr/cond) | Uan Rasey, Pete Candoli, Don Fagerquist, Conrad Gozzo, Mannie Klein tp, Milt Bernhart tb, Bob Enevoldsen vtb, Justin Gordon reeds, Joe Harnell p, Howard Roberts g, Barney Kessel g, Joe Mondragon b, Shelly Manne d | 1958-05-19 / 05-30 (no per-track date) | Wikipedia https://en.wikipedia.org/wiki/Things_Are_Swingin%27 | Capitol (1959) | Things Are Swingin' | 2:16 | vocal |
| 586 | Woody Herman Orchestra | | 1938-06-08 | DAHR Decca 63931 (search snippet) https://adp.library.ucsb.edu/index.php/matrix/refer/2000292044 | Decca | | | swing |
| 586 | Charlie Barnet Orchestra | | 1938-04 (mid-April per DAHR snippet; 16-inch transcription disc) | DAHR Victor MS-023236 (search snippet) https://adp.library.ucsb.edu/index.php/matrix/refer/200032372 | Victor | | | swing |
| 586 | Jackie Cain with Charlie Ventura's Bop for the People | | 1949-01-06 | DAHR Victor D9VB-0047 (search snippet) https://adp.library.ucsb.edu/index.php/matrix/refer/300012603 | Victor 20-3346 (1949) | | | bop vocal |
| 586 | Les Brown and His Band of Renown | | 1953-04-14 | DAHR Decca L 7135 (search snippet) https://adp.library.ucsb.edu/index.php/matrix/refer/2000273558 | Coral CRL-56094 | Lullaby in Rhythm (Les Brown) | | swing big band |
| 586 | Dave Brubeck Quartet (live, College of the Pacific) | Dave Brubeck p, Paul Desmond as, Ron Crotty b, Joe Dodge d | 1953-12-14 | Wikipedia https://en.wikipedia.org/wiki/Jazz_at_the_College_of_the_Pacific | Fantasy F 3223 (1954) | Jazz at the College of the Pacific | 7:25 | cool/West Coast |
| 586 | Norman Granz' Jam Session (Eldridge, Gillespie, Harris, DeFranco, Phillips, Peterson, Ellis, Brown, Bellson) | Roy Eldridge tp, Dizzy Gillespie tp, Bill Harris tb, Buddy DeFranco cl, Flip Phillips ts, Oscar Peterson p, Herb Ellis g, Ray Brown b, Louis Bellson d | 1954-10-30 | jazzdisco.org Oscar Peterson discography https://www.jazzdisco.org/oscar-peterson/discography (NYC) | Verve MGV-8196 | Norman Granz' Jam Session #9 | | jam session/mainstream |
| 586 | Charlie Parker (private party, Chuck Kopely's, Los Angeles) | Charlie Parker as with Howard McGhee tp, Russ Freeman p, Arnold Fishkind b, Jimmy Pratt d | 1947-02-01 | jazzdisco.org Parker discography https://www.jazzdisco.org/charlie-parker/discography/ | Spotlite LP 107 (1970); Stash ST-CD-25 | Lullaby in Rhythm (Charlie Parker compilation) | | bebop, live |
| 586 | Charlie Parker Septet (live, Christy's, Framingham MA) | Howard McGhee tp, Charlie Parker as, Wardell Gray ts, Nat Pierce p, Jack Lawlor b, Joe MacDonald d (track mistitled "I May Be Wrong") | 1951-04-12 | jazzdisco.org Parker discography https://www.jazzdisco.org/charlie-parker/discography/ | Charlie Parker PLP 404 (The Happy "Bird") | | | bebop, live |
| 586 | George Shearing | | | session date not found | | Like Fine Wine | | cool |
| 586 | Dorothy Donegan | | | session date not found | | Makin' Whoopee 1979 | | piano |
| 587 | Charlie Parker (first?) | Walter Bishop Jr. p, Teddy Kotick b, Roy Haynes d, Luis Miranda conga, José Mangual bongo | 1951-03-12 (confirmed: jazzdisco gives "March 12, 1951"; day/month order resolved) | jazzdisco.org https://www.jazzdisco.org/charlie-parker/discography/ | Mercury/Clef | The Best Of Charlie Parker 20th Century Masters | | bebop/Latin |
| 587 | Art Farmer Quartet featuring Jim Hall | Art Farmer flh, Jim Hall g, Steve Swallow b, Walter Perkins d | 1963-07-29 | jazzdisco.org Art Farmer discography https://www.jazzdisco.org/art-farmer/discography/ (matches Ruppli Atlantic listing quoted on a forum) | Atlantic SD 1412 (1963) | Interaction | 5:02 | hard bop/cool |
| 587 | Art Farmer Quartet featuring Jim Hall (live, Half Note; title "Little Suede Shoes") | same | 1963-12-05 / 12-07 (no per-track date) | jazzdisco.org Art Farmer discography https://www.jazzdisco.org/art-farmer/discography/ (title slightly different) | Atlantic | Live at the Half Note | | hard bop, live |
| 587 | Charlie Parker Quintet with Strings (live, Rockland Palace, NYC) | Charlie Parker as, Walter Bishop Jr. p, Mundell Lowe g, Teddy Kotick b, Max Roach d (this track without strings) | 1952-09-26 | jazzdisco.org Parker discography https://www.jazzdisco.org/charlie-parker/discography/ | Charlie Parker CP 502; PLP 401 | Live at Rockland Palace / "Bird" Is Free | | bebop, live |
| 587 | Charlie Parker Quartet (live, Bandbox, NYC) | Charlie Parker as, Walter Bishop Jr. p, Kenny O'Brien b, Roy Haynes d | 1953-03-30 | jazzdisco.org Parker discography https://www.jazzdisco.org/charlie-parker/discography/ | Klacto MG 100 | Star Eyes | | bebop, live |
| 587 | Charlie Parker Quintet (Hi-Hat broadcast, Boston) | Herbie Williams tp, Charlie Parker as, Rollins Griffith p, Jimmy Woode b, Marquis Foster d | 1954-01-24 | jazzdisco.org Parker discography https://www.jazzdisco.org/charlie-parker/discography/ | Phoenix Jazz LP 12 | New Bird Volume 2 | | bebop, live |
| 587 | Charlie Parker Quintet (Hi-Hat broadcasts) | Herbie Williams tp, Charlie Parker as, Rollins Griffith p, Jimmy Woode b, Marquis Foster d | 1953-12-19 / 12-20 | jazzdisco.org Parker discography https://www.jazzdisco.org/charlie-parker/discography/ | Phoenix Jazz LP 10 | New Bird: Hi Hat Broadcasts 1953 | | bebop, live |
| 587 | Charlie Parker Sextet (Hi-Hat, Boston; Hi-Hat All Stars) | personnel not read for this session | 1954-01-23 | jazzdisco.org Parker discography https://www.jazzdisco.org/charlie-parker/discography/ | Fresh Sound FSR-303 | Hi-Hat All Stars, Guest Artists: Charlie Parker | | bebop, live |
| 587 | Eddie "Lockjaw" Davis & Sonny Stitt | | | session date not found | | Eddie "Lockjaw" Davis - Sonny Stitt | | hard bop |
| 588 | Garcia Swing Band (first?) | | 1936-02-28 | DAHR | Bluebird | | | swing |
| 588 | Fats Waller and His Rhythm | | 1936-04-08 | 45worlds (via search), DAHR BS-101190 | Victor | | | swing |
| 588 | Benny Goodman | | 1936-03-20 | MusicFactsDB (via search) | | | | swing |
| 588 | Roy Eldridge session (Decca, rejected/unissued; Chu Berry solo on the tune surfaced later) | Chu Berry ts | 1936-02-05 | Jazz Journal https://jazzjournal.co.uk/2021/11/15/still-clinging-to-the-wreckage-11-21/ (search snippet only; EARLIER than Garcia, but not a normal issued recording) | unissued | | | swing |
| 588 | Joe Haymes Orchestra | | 1936-03-11 | DAHR via search snippet | Melotone/Perfect or similar (label not read) | | | swing |
| 588 | Teddy Wilson and His Orchestra | | 1936-03-17 | jazzdisco.org Teddy Wilson catalog https://www.jazzdisco.org/teddy-wilson/catalog/ (NYC, matrix B18829-1) | Brunswick 7640 | | | swing |
| 588 | Fletcher Henderson and His Orchestra | Chu Berry ts (Horace Henderson arr) | 1936-03-27 | Mosaic/Henderson discography via search result (Chicago, matrix C 1331-1) | Vocalion 3211 | | | swing big band |
| 588 | Duke Ellington and His Orchestra | | 1962-11-29 | MusicFactsDB via search result (snippet) https://musicfactsdb.com/Recording/Index/1224638 (Universal Recording) | Reprise; reissued on Recollections of the Big Band Era (1974) | Will Big Bands Ever Come Back? (album not verified) | | swing big band |
| 588 | Andy Kirk | | 1936-03-04/07 | NYPL catalog | Decca | Jukebox Hits 1936-1949 | | swing |
| 589 | Harmony Eight (James P. Johnson) | | 1921-12-05 | DAHR OKeh S-70350-B via search results (see Per-song findings) https://adp.library.ucsb.edu/index.php/matrix/refer/2000202477 | OKeh 4504 | | | early dance/jazz |
| 589 | Paul Whiteman and His Orchestra | | 1921-12-23 | DAHR Victor B-26001 via search results https://adp.library.ucsb.edu/index.php/matrix/refer/700011274 | Victor | | | early dance band |
| 589 | Paul Robeson | | 1939-09-26 | Wikipedia https://en.wikipedia.org/wiki/Dear_Old_Southland | Victor 26741 | | | vocal |
| 589 | Louis Armstrong (Satchmo: A Musical Autobiography) | | 1957-01-28 | DAHR Decca matrix 102623 via search result (snippet; Wikipedia says only "1956") https://adp.library.ucsb.edu/index.php/matrix/refer/2000320925 | Decca DL7-4330 (1957) | Satchmo: A Musical Autobiography | | early jazz remake |
| 589 | Al Hirt | Al Hirt tp, Jerry Hirt tb, Pee Wee Spitelera cl, Ronnie Dupont p, Lowell Miller b, Frank Hudec d, Marty Paich arr (album-level credits) | 1962-09-04 / 09-05 | Wikipedia/Sessiondays via search result (snippet) https://en.wikipedia.org/wiki/Our_Man_in_New_Orleans | RCA Victor LPM 2607 (1963) | Our Man in New Orleans | 3:03 | New Orleans |
| 589 | Louis Armstrong (earliest dated) | | 1930-04-05 | Wikipedia | Okeh 41454 | | | early jazz |
| 589 | Duke Ellington | | 1933-12-04 | Wikipedia | Victor | | | swing |
| 589 | Sidney Bechet | | 1940-03-27 | Wikipedia | Blue Note | Classic Sides 1940 | | trad |
| 589 | Benny Goodman | | 1935-06-25 | Wikipedia | Victor | | | swing |
| 590 | Tommy Dorsey / Sinatra (first?) | | 1941-05-28 | DAHR | Victor 27508-B | | ~3 min 78 | swing/vocal |
| 590 | Sonny Rollins Quartet | Sonny Rollins ts, Kenny Drew p, Percy Heath b, Art Blakey d | 1951-12-17 (inferred from Wikipedia's track-range date, tracks 5-12) | Wikipedia https://en.wikipedia.org/wiki/Sonny_Rollins_with_the_Modern_Jazz_Quartet | Prestige (1956) | Sonny Rollins With The Modern Jazz Quartet | 2:26 | hard bop |
| 590 | Dinah Washington (Belford Hendricks arr) | | session date not found (Unforgettable album sessions 1959-08 to 1961-01-15 per Wikipedia; per-track date unknown; jazzdisco Mercury 1961 page does not list the title) | Wikipedia https://en.wikipedia.org/wiki/Unforgettable_(Dinah_Washington_album) | Mercury | Complete Dinah Washington Mercury Vol.6 | | vocal |
| 590 | Frank Sinatra (with Nelson Riddle) | Nelson Riddle arr/cond | 1955-02-17 | Wikipedia https://en.wikipedia.org/wiki/In_the_Wee_Small_Hours (per-track table; same page's text sections conflict on some other dates, not this one) | | In The Wee Small Hours | | vocal |
| 590 | Count Basie Orchestra (Billy Byers arr/cond) | Count Basie p, Freddie Green g, Buddy Catlett b, Sonny Payne d, Marshal Royal as, Frank Wess/Frank Foster/Eric Dixon reeds, Charlie Fowlkes bs, trumpets and trombones per Wikipedia | 1963-04-08 / 04-11 (no per-track date) | Wikipedia https://en.wikipedia.org/wiki/More_Hits_of_the_50%27s_and_60%27s | Verve V6-8563 (1963) | More Hits of the 50's and 60's / Frankly Basie | 3:09 | big band |
| 590 | Frank Morgan | Frank Morgan as, Ronnie Mathews p, Buster Williams b, Al Foster d | 1989-06-26 / 06-27 | jazzdisco.org Frank Morgan discography https://www.jazzdisco.org/frank-morgan/discography/ and Wikipedia https://en.wikipedia.org/wiki/Mood_Indigo_(album) (both via search snippets) | Antilles (1989) | Mood Indigo | | post-bop |
| 590 | Freddy Cole (with Eric Alexander, David Newman) | | 2005-02 (two days, day not read) | AllMusic via search snippet https://www.allmusic.com/album/this-love-of-mine-mw0000207300 | HighNote HCD 7140 (2005) | This Love of Mine | | vocal/jazz |
| 591 | Larry Kert (original Broadway cast; current `firstRecording`) | Larry Kert vocal | 1957-09-29 | Wikipedia https://en.wikipedia.org/wiki/West_Side_Story_(Original_Broadway_Cast) | Columbia (1957) | West Side Story (Original Broadway Cast) | | Broadway cast |
| 591 | Johnny Mathis | Glenn Osser orch. | 1959-11-06 | Wikipedia | single 1960 | | | pop |
| 591 | Dave Brubeck Quartet | | 1960-01-30 / 1960-02-14 (album range; one retailer says orchestral part taped 1960-07-09) | Wikipedia https://en.wikipedia.org/wiki/Bernstein_Plays_Brubeck_Plays_Bernstein (snippet) | Columbia (1961) | Bernstein Plays Brubeck Plays Bernstein | 3:16 | cool |
| 591 | Stan Kenton (Johnny Richards arr) | | 1961-03-15 | MusicFactsDB track entry (search snippet) https://musicfactsdb.com/Recording/Index/2534160; album 1961-03-15/16 and 04-11 per Wikipedia https://en.wikipedia.org/wiki/Kenton%27s_West_Side_Story | Capitol (1961) | Kenton's West Side Story | | big band |
| 591 | Coleman Hawkins - Ben Webster Quintet | Coleman Hawkins ts, Ben Webster ts, Oscar Peterson p, Herb Ellis g, Ray Brown b, Alvin Stoller d | 1957-10-16 | jazzdisco.org Oscar Peterson discography https://www.jazzdisco.org/oscar-peterson/discography (Capitol Tower, Los Angeles) | Verve MGV-8346 (1958) | Coleman Hawkins and Confrères | 6:31 | mainstream tenor |
| 591 | André Previn and His Pals (Shelly Manne, Red Mitchell) | André Previn p, Red Mitchell b, Shelly Manne d | 1959-08-24 / 08-25 | Wikipedia via search result https://en.wikipedia.org/wiki/West_Side_Story_(Andr%C3%A9_Previn_album) (snippet) | Contemporary M 3572 (1960) | West Side Story (André Previn) | | piano trio |
| 591 | Cal Tjader (Clare Fischer arr) | Cal Tjader vib, Clare Fischer p/celeste, Lonnie Hewitt p, George Roberts tb, Red Callender tuba | 1960 (Wikipedia: 1960-10-18; jazzdisco Fantasy discography: 1960-11; conflict, only year kept) | Wikipedia https://en.wikipedia.org/wiki/West_Side_Story_(Cal_Tjader_album); jazzdisco.org Fantasy 1959-1960 (snippets) | Fantasy 3310 (1961) | West Side Story (Cal Tjader) | | Latin jazz |
| 591 | Oscar Peterson Trio | Oscar Peterson p, Ray Brown b, Ed Thigpen d | 1962-01-24 / 01-25 | jazzdisco.org Oscar Peterson discography https://www.jazzdisco.org/oscar-peterson/discography (NYC) | Verve V6-8454 (1962) | West Side Story (Oscar Peterson Trio) | | piano trio |
| 591 | Buddy Rich & Maynard Ferguson | | | session date not found | | Play Selections From West Side Story | | big band |

| 592 | Mark Fisher's Orchestra (Dick Robertson, vocal; current `firstRecording`) | | 1931-03-04 | DAHR Brunswick E36219 (earlier sweep, search snippet) https://adp.library.ucsb.edu/index.php/matrix/refer/2000233407 | Melotone M12146 | | | dance band |
| 592 | Lewis James | | 1931-04-20 | DAHR | Victor 22686 | | | pop |
| 592 | Bill Evans Trio | Bill Evans p, Scott LaFaro b, Paul Motian d | 1961-02-02 | jazzdisco.org Bill Evans discography https://www.jazzdisco.org/bill-evans/discography/ (Bell Sound Studios, NYC) | Riverside RLP 351 (1961) | Explorations | | modal/piano trio |
| 592 | Bill Evans Trio (Town Hall, NYC) | Bill Evans p, Chuck Israels b, Arnold Wise d | 1966-02-21 | jazzdisco.org Bill Evans discography https://www.jazzdisco.org/bill-evans/discography/ | Verve V6-8747 | (album title not read) | | piano trio, live |
| 592 | Bill Evans Trio (Village Vanguard) | Bill Evans p, Eddie Gomez b, Arnie Wise d | 1968-02-04 | jazzdisco.org Bill Evans discography https://www.jazzdisco.org/bill-evans/discography/ | Milestone 8MCD-4421-2 | | | piano trio, live |
| 592 | Bill Evans Trio (Paris) | Bill Evans p, Marc Johnson b, Joe LaBarbera d | 1979-11-26 | jazzdisco.org Bill Evans discography https://www.jazzdisco.org/bill-evans/discography/ | Elektra Musician 60164 | | | piano trio, live |
| 592 | Bing Crosby with Victor Young and His Orchestra | | 1944-07-24 | Wikipedia https://en.wikipedia.org/wiki/Beautiful_Love_(1931_song) | Decca | | | pop vocal |
| 592 | Anita O'Day (Buddy Bregman arr) | | 1955-12-06 / 12-08 (no per-track date) | Wikipedia mirror via search result https://en.wikipedia.org/wiki/Anita_(album) (snippet) | Verve MGV-2000 (1956) | Anita | | vocal jazz |
| 592 | Michel Petrucciani with Jim Hall and Wayne Shorter (live, Montreux) | Michel Petrucciani p, Jim Hall g (Shorter not on every track) | 1986-07-14 | Wikipedia via search result https://en.wikipedia.org/wiki/Power_of_Three_(Michel_Petrucciani_album) (snippet) | Blue Note (1987; Beautiful Love is a CD-era track) | Power of Three | 7:19 | post-bop, live |
| 592 | Shirley Horn | | | session date not found | | Jazz 'Round Midnight | | vocal |
| 592 | McCoy Tyner | | | session date not found | | At The Warsaw Jazz Jamboree | | post-bop |
| 593 | Florence Millett (first?) | | 1918 | Wikipedia (year only) | | | | |
| 593 | Ted Weems | | 1923-11-20 | Wikipedia | Victor | | | dance band |
| 593 | Fats Waller & His Rhythm | Fats Waller vocal/p, Herman Autrey tp, Rudy Powell reeds, Charles Turner b, James Smith g, Scrippy Boling d | 1935-06-24 | DAHR Victor BS-88997 (search snippet) https://adp.library.ucsb.edu/index.php/matrix/detail/200019567/BS-88997-Somebody_stole_my_gal (Camden NJ) | Victor | If You Got To Ask, You Ain't Got It! | | swing |
| 593 | Benny Goodman and His Orchestra | Cootie Williams tp, Cutty Cutshall tb (per MusicFactsDB) | 1940-12-20 | MusicFactsDB via search result (snippet) https://musicfactsdb.com/Recording/Index/2448493 | Columbia 35916 (1941) | G.I. Jukebox | | swing |
| 593 | Fletcher Henderson's Orchestra | | 1924-04-16 | DAHR Columbia 81692 (search snippet) https://adp.library.ucsb.edu/index.php/matrix/refer/2000029459 | Columbia | | | early jazz |
| 593 | Bix Beiderbecke (and his Gang) | Bix Beiderbecke cnt, Bill Rank tb, Izzy Friedman cl, Min Leibrook bass sax, Harold MacDonald d (piano Roy Bargy or Tom Satterfield uncertain) | 1928-04-17 | DAHR OKeh W400616 (search snippet) https://adp.library.ucsb.edu/index.php/matrix/refer/2000209390; jazzdisco Bix catalog https://www.jazzdisco.org/bix-beiderbecke/catalog/ | OKeh | | | early jazz |
| 593 | Ted Lewis and His Band | | 1930-04-17 (DAHR snippet; Wikipedia says 1931, conflict) | DAHR Columbia W150478 (search snippet) | Columbia | | | dance band |
| 593 | Bennie Moten's Kansas City Orchestra (Jimmy Rushing vocal) | Count Basie p (per DAHR; instrumentation from Victor ledgers, unconfirmed) | 1930-10-31 | DAHR Victor BVE-62927 (search snippet) https://adp.library.ucsb.edu/index.php/matrix/detail/800032386/BVE-62927-Somebody_stole_my_gal | Victor | | | Kansas City swing |
| 594 | Mildred Bailey (first?; with Casa Loma Orchestra) | | 1931-09-15 | Wikipedia https://en.wikipedia.org/wiki/Blues_in_My_Heart; DAHR Brunswick E37158 (snippet) https://adp.library.ucsb.edu/index.php/matrix/refer/2000234450 | Brunswick 6190 | The Rockin' Chair Lady | | vocal |
| 594 | Bert Lown's Orchestra (Elmer Feldkamp, vocal) | | 1931-09-16 | DAHR Victor BRC-70237 (search snippet) https://adp.library.ucsb.edu/index.php/mastertalent/detail/110517/Feldkamp_Elmer | Victor | | | dance band |
| 594 | Eubie Blake and His Orchestra | | 1931-09 (day not found) | Wikipedia https://en.wikipedia.org/wiki/Blues_in_My_Heart | | | | early swing |
| 594 | Lee Sims | | 1931-10-06 | DAHR Brunswick C8155 (search snippet) https://adp.library.ucsb.edu/index.php/mastertalent/detail/107344/Sims_Lee | Brunswick | | | piano/vocal |
| 594 | Fletcher Henderson and His Orchestra | | 1931-10-15 | DAHR Columbia W151847 (search snippet) | Columbia | | | swing big band |
| 594 | Ray Noble and His New Mayfair Dance Orchestra (Al Bowlly, vocal) | | 1932-02-12 | Wikipedia https://en.wikipedia.org/wiki/Blues_in_My_Heart | | | | dance band |
| 594 | Chick Webb | | session date not found (DAHR shows Webb's 1931-03-30 Brunswick side is "I'm Left with the Blues in My Heart", a different song; this candidate may be a title mix-up) | DAHR via search | | Spinnin' The Webb | | swing |
| 594 | Arnett Cobb | Arnett Cobb ts (album-level: Wallace Davenport tp, Buster Cooper tb on some tracks) | session date not tied to the track (album sessions 1976-05-06 Toulouse; 05-12, 05-20, 05-30 Paris per jazzmusicarchives) | https://jazzmusicarchives.com/album/arnett-cobb/the-wild-man-from-texas (search snippet; track not verified in the listing) | Black & Blue | The Wild Man from Texas | | swing/tenor |
| 594 | Tommy Flanagan with Kenny Burrell | Tommy Flanagan p, Kenny Burrell g, George Mraz b, Lewis Nash d | 1990-04-29 / 04-30 | Wikipedia https://en.wikipedia.org/wiki/Beyond_the_Blue_Bird (search snippet; Studio 44, Monster NL) | Timeless SJP 350 (1991) | Beyond the Bluebird | | hard bop/mainstream |
| 594 | Lee Wiley with Billy Butterfield and His Orchestra (Al Cohn, Bill Finegan arr) | Billy Butterfield tp, Joe Ferrante tp, Nick Travis tp, Tony Faso tp, Rex Peer tb (listings differ) | 1957-07-23 / 07-25 (album range; whether this tune is on the album was not verified beyond Wikipedia's mention) | AllMusic via search snippet https://www.allmusic.com/album/a-touch-of-the-blues-mw0000556476/corrections | RCA Victor LPM-1566 (1958) | A Touch of the Blues | | vocal jazz |
| 595 | Glenn Miller / Skip Nelson (first?) | | 1942-07-14 | DAHR | Victor 27953 | | | swing |
| 595 | June Christy (Pete Rugolo arr) | | 1955-07-26 / 1956-01-09, 01-16, 01-23, 01-30, 05-23 (album sessions; no per-track date) | Wikipedia https://en.wikipedia.org/wiki/The_Misty_Miss_Christy | Capitol (1956) | The Misty Miss Christy | 1:36 | cool vocal |
| 595 | Dinah Shore | | 1942-07-30 | DAHR Victor PBS-072559 (search snippet) https://adp.library.ucsb.edu/index.php/mastertalent/detail/102963/kern_jerome | Victor | | | vocal |
| 595 | Alvino Rey Orchestra (Bill Schallen, vocal) | | 1942-07-24 | DAHR Victor BS-075453 (search snippet) | Victor | | | swing |
| 595 | Woody Herman Orchestra | | 1942-07-24 | DAHR Decca L 3126 (search snippet) | Decca | | | swing |
| 595 | Fred Astaire (Decca record; film version undated) | | 1942-07-26 | DAHR Decca L 3139 (search snippet) | Decca | | | vocal |
| 595 | Stanley Turrentine | Stanley Turrentine ts, Shirley Scott org, Roy Brooks d | 1961-06-08 | Wikipedia https://en.wikipedia.org/wiki/Dearly_Beloved_(Stanley_Turrentine_album) (Van Gelder Studio) | Blue Note BST 84081 (1962) | Dearly Beloved | 7:13 | soul jazz |
| 595 | Wes Montgomery Trio | Mel Rhyne org, Wes Montgomery g, Jimmy Cobb d | 1963-04-22 | jazzdisco.org Wes Montgomery discography https://www.jazzdisco.org/wes-montgomery/discography/ (Plaza Sound Studios, NYC; header lists RM 459) | Riverside RM 459; Milestone M-47057 | (album title not read; catalog numbers above) | | soul jazz/guitar |
| 595 | Lee Konitz Quartet | Lee Konitz as/ss, Harold Danko p, Jay Anderson b, Billy Drummond d | 1996-10 | Wikipedia mirror via search result https://en.wikipedia.org/wiki/Dearly_Beloved_(Lee_Konitz_album) (snippet; track listing unclear) | SteepleChase (1997) | Dearly Beloved | 10:53 | cool/post-bop |
| 595 | Sonny Rollins | Sonny Rollins ts, Sonny Clark p, Percy Heath b, Roy Haynes d | 1957-06-11 / 06-12 / 06-19 (no per-track date) | Wikipedia https://en.wikipedia.org/wiki/The_Sound_of_Sonny | Riverside (1958) | The Sound Of Sonny | 3:05 | hard bop |
| 596 | Bill Evans | Bill Evans p, Eddie Gómez b, Eliot Zigmund d | 1977-08-23 / 08-25 | jazzdisco.org Bill Evans discography https://www.jazzdisco.org/bill-evans/discography/ (Capitol Tower, Los Angeles; agrees with Wikipedia) | Warner Bros. HS 3504 (1981; Wikipedia gives 1980) | You Must Believe In Spring | | piano trio |
| 596 | Tony Bennett & Bill Evans | Tony Bennett vocal, Bill Evans p | 1976-09-27 / 09-30 (dispute resolved: jazzdisco and Wikipedia agree) | jazzdisco.org https://www.jazzdisco.org/bill-evans/discography/ ; Wikipedia https://en.wikipedia.org/wiki/Together_Again_(Tony_Bennett_and_Bill_Evans_album) (Columbia Studios, San Francisco) | | Together Again | | vocal |
| 596 | Frank Morgan (duets with Hank Jones on this track) | Frank Morgan as, Hank Jones p | 1992-03-10 / 03-11 | Wikipedia https://en.wikipedia.org/wiki/You_Must_Believe_in_Spring_(Frank_Morgan_album) (search snippet); jazzdisco.org Frank Morgan catalog | Antilles 314 512 570 (1992) | You Must Believe In Spring | 6:03 | post-bop ballad |
| 597 | Count Basie (first?) | Coleman Hawkins ts soloist (swingandbeyond.com blog, search snippet; unconfirmed) | 1941-04-10 (Chicago) | Wikipedia https://en.wikipedia.org/wiki/9:20_Special | Okeh 6244 | The Essential Count Basie Vol. III | ~3:13 | swing |
| 597 | Cab Calloway and His Orchestra (live, Cafe Zanzibar, NYC) | Jonah Jones tp, Ike Quebec ts (per listing) | 1945-07-08 | Storyville CD The Radio Years 1940-45 via search result (snippet) https://storyvillerecords.bandcamp.com/album/the-radio-years-1940-45 | Storyville | The Radio Years 1940-45 | | swing, radio broadcast |
| 597 | Glenn Miller | | 1944-05-19 | Wikipedia | | | ~3:14 | swing (broadcast) |
| 597 | Art Tatum | | 1945-10-26 | Wikipedia | | | ~2:29 | piano |
| 597 | Oscar Peterson Quartet | Oscar Peterson p, Herb Ellis g, Ray Brown b, Buddy Rich d | 1955-12-27 | jazzdisco.org Oscar Peterson discography https://www.jazzdisco.org/oscar-peterson/discography (Los Angeles; Wikipedia gives only the 1956 release year) | Clef MGC-708 (1956); Verve MGV-8092 | Oscar Peterson Plays Count Basie | 3:40 (per Wikipedia; may be unreliable) | mainstream/swing piano |
| 597 | Harry James and His Orchestra | | 1945-07-24 | 45worlds Columbia 36887 label page via search result (snippet; user comments there mention other 1945 versions, so treat as unconfirmed) https://mail.45worlds.com/78rpm/record/36887 | Columbia 36887 | | | swing big band |
| 597 | Woody Herman and the Las Vegas Herd | | 1955-12-01 | blog post on Jackpot! (artworkbymanicmark.blogspot.com) and Fremeaux catalog entry via search result (snippet) https://artworkbymanicmark.blogspot.com/2021/10/jackpot-woody-herman.html | Capitol T748 (1956) | Jackpot! | | swing big band |
| 597 | Jim Hall Trio | Jim Hall g, Carl Perkins p, Red Mitchell b | 1957-01-10 / 01-24 (no per-track date) | Wikipedia https://en.wikipedia.org/wiki/Jazz_Guitar_(album) | Pacific Jazz PJ-1227 (1957) | Jazz Guitar | 5:42 | cool guitar trio |
| 598 | Frank Farrell's Greenwich Village Inn Orch. (first?) | | 1927-11-03 | DAHR snippet | Columbia/Harmony | | | dance band |
| 598 | Nat King Cole (Billy May arr/cond) | | album sessions 1957-07-10, 07-19, 07-31, 08-07 (no per-track date; presence of this tune on the album not verified in snippets) | Wikipedia via search result https://en.wikipedia.org/wiki/Just_One_of_Those_Things_(album) | Capitol (1957) | Just One Of Those Things | | vocal |
| 598 | Whispering Jack Smith (current `firstRecording`) | | 1927-10-25 | DAHR Victor BVE-40509 https://adp.library.ucsb.edu/index.php/matrix/detail/800014740/BVE-40509-The_song_is_ended_But_the_melody_lingers_on | Victor 21028 | | | pop vocal |
| 598 | Irving Kaufman | | 1927-11-01 | DAHR via earlier search results (snippet) | Columbia 144936 / Harmony 531-H | | | pop vocal |
| 598 | Ruth Etting | | 1927-11-11 | DAHR Columbia W144969 (search snippet) https://adp.library.ucsb.edu/index.php/matrix/refer/2000034684 | Columbia 1196-D | | | vocal |
| 598 | Regent Club Orchestra | | 1927-11-14 | DAHR via earlier search results (snippet) | | | | dance band |
| 598 | Oscar Peterson Trio | Oscar Peterson p, Barney Kessel g, Ray Brown b | c. 1952-12 | jazzdisco.org Oscar Peterson discography https://www.jazzdisco.org/oscar-peterson/discography (Los Angeles; track 944-1) | Mosaic MD7-241 (2008) | The Complete Clef/Mercury Recordings of the Oscar Peterson Trio (Mosaic; not likely on Spotify) | | piano trio |
| 598 | Ella Fitzgerald (Paul Weston arr/cond) | | 1958-03-13 / 03-19 (no per-track date) | Wikipedia https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_the_Irving_Berlin_Song_Book | Verve MGV 4019-2 (1958) | Ella Fitzgerald Sings the Irving Berlin Song Book | 2:30 | vocal |
| 598 | Roy Eldridge Quintet | Roy Eldridge tp, Oscar Peterson p, Herb Ellis g, Ray Brown b, Buddy Rich d | 1954-09-14 | jazzdisco.org Oscar Peterson discography https://www.jazzdisco.org/oscar-peterson/discography (Fine Sound, NYC) | Clef MGC-683 (Little Jazz, 1955); Verve MGV-8068 | Little Jazz: Best Of The Verve Years | | swing/mainstream |
| 598 | Dinah Washington | | | session date not found | | Complete Dinah Washington Mercury Vol.6 | | vocal |
| 599 | Horace Silver Quintet (first?) | Horace Silver p, Kenny Dorham tp, Hank Mobley ts, Doug Watkins b, Art Blakey d | 1955-02-06 (confirmed by Wikipedia album page, JAAH dataset and SecondHandSongs) | Wikipedia https://en.wikipedia.org/wiki/Horace_Silver_and_the_Jazz_Messengers ; https://en.wikipedia.org/wiki/The_Preacher_(Horace_Silver_song) (Van Gelder Studio, Hackensack) | Blue Note BLP 5062 (that article calls it Vol. 4; the batch's earlier note said Vol. 2) | The Best Of Horace Silver | | hard bop |
| 599 | Jimmy Smith (live, Club Baby Grand, Wilmington) | Jimmy Smith org, Thornel Schwartz g, Donald Bailey d | 1956-08-04 | Wikipedia via search result https://en.wikipedia.org/wiki/At_Club_%22Baby_Grand%22_Wilmington,_Delaware (snippet) | Blue Note BLP 1528 (1956) | At Club Baby Grand, Vol. 1 | | soul jazz/organ, live |
| 599 | Babs Gonzales (vocalese, "Voila The Preacher") | | 1958-07-16 | jazzmusicarchives.com via search result https://jazzmusicarchives.com/album/babs-gonzales/voila-the-preacher (snippet) | | Voila The Preacher | | vocalese |
| 599 | Kenny Burrell (Babs Gonzales lyric per listing) | | 1967-12-15 | MusicFactsDB via search result https://musicfactsdb.com/Recording/Index/9690837 (snippet; A&R Recording Studio) | | | | jazz guitar |
| 599 | Oscar Peterson Trio (live, Tokyo) | Oscar Peterson p, Michel Donato b, Louis Hayes d | 1972-05-27 | jazzdisco.org Oscar Peterson discography https://www.jazzdisco.org/oscar-peterson/discography (Golden Room, Palace Hotel, Tokyo) | Denon COCY-80581 | The Oscar Peterson Trio in Tokyo | | piano trio, live |
| 599 | Claude Bolling | | | session date not found | | Jazz In Paris - Plays The Original Piano Greats | | |
| 600 | Jack Jackson Orchestra (Dorchester Hotel, London) -- EARLIER than the current firstRecording | | 1935-08-14 | DAHR Gramophone 0EA1953 (search snippet; also DAHR date-browse 1935-08-14) https://adp.library.ucsb.edu/index.php/matrix/refer/2000251052 | Victor 25152 (US issue) | | | dance band |
| 600 | Al Bowlly / Ray Noble (current `firstRecording`) | | 1935-09-18 | Wikipedia; DAHR Victor BS-95043 (search snippet) https://adp.library.ucsb.edu/index.php/matrix/refer/200021816 | Victor | | | dance band |
| 600 | Little Ramblers (Ward Pinkett) | | 1935-10-05 | DAHR Victor BS-95339 (search snippet) https://adp.library.ucsb.edu/index.php/matrix/refer/200021926 | Bluebird B-6131 | | | small-band swing |
| 600 | Henry "Red" Allen and His Orchestra | | 1935-11-08 | Wikipedia https://en.wikipedia.org/wiki/Red_Sails_in_the_Sunset_(song) | Vocalion 3097 | | | swing |
| 600 | The Three Sounds | Gene Harris p, Andrew Simpkins b, Bill Dowdy d | 1962 (Wikipedia Standards: 1962-06-27/28; jazzdisco: 1962-02-04; Blue Genes (Verve) 1962-10: conflict, only year kept) | Wikipedia https://en.wikipedia.org/wiki/Standards_(The_Three_Sounds_album) and jazzdisco.org Three Sounds catalog (search snippets) | Blue Note (released on Black Orchid, 1964) / Verve Blue Genes | Standards / Black Orchid / Blue Genes (which one carries the track is unresolved) | | soul jazz piano trio |
| 600 | Guy Lombardo | | 1935-10-11 | Wikipedia https://en.wikipedia.org/wiki/Red_Sails_in_the_Sunset_(song) | Decca 585 | | | |
| 600 | Bing Crosby / Victor Young | | 1935-11-12 | Wikipedia | Decca 616 | | | vocal |
| 600 | Albert Ammons | Albert Ammons p, Ike Perkins g, Israel Crosby b, Jack Cooley d | 1946-07-02 | MusicFactsDB https://musicfactsdb.com/Recording/Index/34378463 and ragpiano.com https://ragpiano.com/comps/aammons.shtml (search snippets; Mercury matrix 433) | Mercury (first issued 1950) | Boogie Woogie Showcase Vol. 3 | 2:31 | boogie-woogie |

### Dated candidates (tunes with fewer than 8 rows that have a sourced session date)
- 590: Dated candidates: 6 (fewer than 8: about 15 versions tried, including Wes Montgomery, Dinah Washington, Marian McPartland, Sammy Davis Jr., Bill Doggett, Ray Charles, Johnny Hodges, Bing Crosby; none gave a sourced per-track session date)
- 596: Dated candidates: 3 (fewer than 8: the 1967 film recording has no session date, Streisand's 2009 track and other covers had no per-track dates, and jazzdisco.org lists only the two Bill Evans sessions; the song is a 1967 relyricization with few early recordings)
- 599: Dated candidates: 5 (fewer than 8: about 12 versions tried, including Kai Winding, Claude Bolling, Eddie Jefferson, Silver's own live albums (not on Newport '58 or June 1977); no sourced dates for the rest)

## Spotify matching
Done 2026-11-17 with 146 throttled `tracks:search` queries (no re-searches). Spotify's daily quota ran out (`RATE LIMITED (QUOTA_EXCEEDED)`, retry after 2026-11-18 13:08) during query 147, so the last 11 lines (Babs Gonzales, Kenny Burrell and Oscar Peterson (Tokyo) for #599, and eight for #600) were run on 2026-11-18 together with the #601-#620 queries, with no re-searches. Total matched: 103 recordings.

First recordings
- #582: kept Chester Gaylord (1929-08, earliest-known). Ben Selvin (Columbia W148870, 1929-08-13) is the earliest exactly dated version, but Gaylord and Haring are month-only and could be earlier. None is on Spotify (Selvin only on a junk 2026 album, Haring on a budget album).
- #585: changed to Herman Waldman Orchestra / Gene Harvey, Victor BVE-82792, 1934-04-03, issued on Bluebird B-5437 on 1934-04-18 (DAHR via search results). Not on Spotify. Ellington's own side was not matched: Spotify has only the "Ellington In Order" take 1 and take 2 tracks and the issued take could not be told.
- #588: kept Garcia Swing Band, 1936-02-28 (Bluebird B-6303, issued 1936-03-11 per DAHR). Roy Eldridge's Decca side of 1936-02-05 was rejected and unissued, so it does not count; Fletcher Henderson (1936-03-27) is later than Garcia.
- #593: changed from Florence Millett (1918) to Ted Weems, Victor, 1923-11-20. The grainger.de page shows Millett only on the 1918 sheet-music cover and no record was found, so there is no sign she was issued.
- #600: changed to Jack Jackson Orchestra, Gramophone 0EA1953, 1935-08-14, issued on Victor 25152 (DAHR). Searched on 2026-11-18: not on Spotify (the only Jackson hit is a live Dorchester Hotel recording from a later broadcast, so it was not used).
- Others: first recordings on Spotify for #581 (Waller), #584 (Clinton), #587 (Parker), #588 (Garcia), #589 (Harmony Eight), #590 (Dorsey/Sinatra), #591 (Kert), #593 (Weems), #594 (Bailey), #595 (Miller), #596 (Revaux, soundtrack), #597 (Basie), #598 (Jack Smith), #599 (Silver). Not found on Spotify: #582, #583 (Dajos Béla; the Spotify hit is a different recording with Alfred Strauss), #585, #592, #600 (Jack Jackson not on Spotify).

Per tune (matched / left out)
- 581 (7): Waller (1934-1935 chronological set, 2:40), Monk 1964 (It's Monk's Time, 9:55), Tormé/Paich (Dek-Tette remaster, 3:05), Jimmy Smith (5:14), Peterson solo (2:05; 2014 My Favorite Instrument Vol. IV, labelled live, moderate confidence), Manone (1994 Collection Vol. 4, 2:47), Mills Brothers (Chronological Vol. 4, 3:01). Left out: Monk solo 1956 and Art Tatum broadcast (no Spotify track).
- 582 (3): Holiday/Commodore 1944-03-25 (2:47), Miles Davis 1955 (4:41), Shirley Horn (3:23). Left out: Gaylord, Selvin, Arden-Ohman, Ballew, Haring (not on Spotify or only on junk albums).
- 583 (8): Reisman (2:58), Armstrong (3:16), Crosby/Arnheim (3:23), Prima (medley, 4:44), Monk 1954 (2:58), Monk 1962 (2:27), Monk Olympia 1961 (Monk in France, 1:42), Vaughan (4:15). Left out: Dajos Béla (see above).
- 584 (8): Clinton/Wain (2:33), Ella/Webb (3:01), Basie/Humes (2:56), Peggy Lee 1953 (2:08), Mulligan/Baker (4:14), Gillespie (6:01), O'Day (2:54), Peterson (3:55, unissued until 1997).
- 585 (2): Tatum solo 1934-08 (2:47), Tommy Dorsey 1938-10-31 (3:07). Left out: Ellington (take unclear), Carter/Peterson strings 1952 (two near-identical Verve tracks, one an alternate), Benny Carter 1940 (only budget/uncertain albums), Dizzy Paris 1952 (Spotify tracks look like the studio Blue Star session), Waldman, Warnow (not found).
- 586 (4): Goodman 1938 (3:36 on Centennial Collection, a little long for a 78; moderate), Peggy Lee 1958-05 (2:16), Les Brown 1953 (3:18), Brubeck COP 1953 (7:22 on a 1949-1953 set). Left out: Herman and Barnet 1938 (ambiguous compilations), Cain/Ventura (only a live 1949 Pasadena track), Granz Jam Session and both Parker items (only different live tracks).
- 587 (2): Parker 1951-03-12 (3:03), Art Farmer/Jim Hall (5:01). Left out: Parker live items (no matching Spotify track), Farmer Half Note (no hit).
- 588 (6): Garcia (2:49), Waller (2:50), Teddy Wilson 1936-03-17 (2:46), Fletcher Henderson (3:00), Andy Kirk 1936-03-07 (2:43), Ellington 1962 (3:06). Left out: Goodman (lengths 3:32-3:37 across Spotify items and a Septet label on one; session identity unclear), Haymes (not found).
- 589 (6): Harmony Eight (3:04), Armstrong 1930 (3:16, moderate), Goodman 1935 (2:20), Robeson 1939 (2:53), Armstrong 1957 (3:54), Hirt 1962 (2:57). Left out: Whiteman (ambiguous), Ellington 1933 (take/credit unclear), Bechet (hit was a 1931-37 recording).
- 590 (6): Dorsey/Sinatra (3:43), Rollins (2:24, date inferred), Sinatra 1955 (3:33), Basie 1963 (3:07), Morgan 1989 (6:36), Freddy Cole 2005 (6:56).
- 591 (7): Kert cast album (2:37), Mathis (3:47), Brubeck (3:15, CD edition of the Bernstein album), Kenton (4:24), Hawkins/Webster (6:31), Cal Tjader (2:49), Peterson (4:53). Left out: Previn (no hit).
- 592 (4): Bill Evans 1961 (take 2 album version, 5:04) and Town Hall 1966 (6:52), Anita O'Day 1955 (2:40), Petrucciani 1986 (7:36). Left out: Fisher (no hit), Lewis James (only budget albums), Crosby 1944 (no hit), Evans 1968/1979 (the search returned only the 1961 remasters).
- 593 (6): Weems (3:02), Waller (3:30), Goodman (3:27), Henderson 1924 (3:01, compilation, moderate), Bix (2:58), Moten (3:04). Left out: Millett (no record), Ted Lewis (1930/1931 conflict).
- 594 (6): Bailey (3:08), Bert Lown (3:06), Lee Sims (3:08, compilation, moderate), Henderson (3:23), Flanagan/Burrell (7:15), Lee Wiley (3:03). Left out: Noble/Bowlly (lengths 3:12 and 3:21 conflict), Blake (no hit).
- 595 (8): Miller (2:49), Dinah Shore (2:39), Alvino Rey (3:14), June Christy (1:36, dated by 1956 release), Turrentine (7:13), Montgomery (Boss Guitar, 4:51), Rollins (2:59), Konitz (10:55). Left out: Herman (no hit), Astaire (film version unclear).
- 596 (4): Revaux soundtrack (3:54, release year), Bennett/Evans (5:46), Evans trio (5:43), Morgan (6:37).
- 597 (3): Basie (3:07), Peterson (3:39), Jim Hall (5:45). Left out: Calloway, Miller, Tatum, James (compilation tracks whose session could not be tied), Herman (no hit).
- 598 (5): Jack Smith (3:35), Irving Kaufman (2:59), Ruth Etting (3:21), Eldridge (3:32), Ella Fitzgerald (2:30). Left out: Farrell, Regent Club (not found).
- 599 (4): Silver (4:18), Jimmy Smith live (11:45), Kenny Burrell 1967-12-15 (Blues - The Common Ground, 3:00; date from one MusicFactsDB snippet), Oscar Peterson Trio live in Tokyo 1972-05-27 (4:26). Left out: Babs Gonzales (no Spotify result).
- 600 (4): Henry Red Allen 1935-11-08 (Henry Allen Collection Vol. 3, 3:04), Guy Lombardo 1935-10-11 (Enjoy Yourself, MCA hits set, 3:14; moderate), Bing Crosby 1935-11-12 (Centennial Anthology single version, 3:11), Albert Ammons 1946-07-02 (Complete Jazz Series 1939-1946, 2:31; the track title carries the date). Left out: Jack Jackson (only a later live recording), Bowlly/Noble and Little Ramblers (no hit), Three Sounds (two different recordings on Blue Genes 3:40 and Standards 4:38, and the sources disagree on the session, so the right one cannot be told).

Verify exception needed: `you-must-believe-in-spring--jacques-revaux-1967` (the song was recorded as "Chanson de Maxence", its French original).

## Doubts pass (Nov 2026)

#583 keeps Louis Prima's medley track "Just a Gigolo / I Ain't Got Nobody" (0NI42v4l2AxIbgoIrWKiBU); #415 gave it up. The note says it is used for this tune only. The tune has seven other recordings, so no further query is needed.
