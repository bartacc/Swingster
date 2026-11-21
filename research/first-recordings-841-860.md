# Research notes: first recordings and recording dates (#841–#860, LIGHT tier)

Written November 2026. Spotify matching pending (Spotify was not used in this research); every song's `recordings` list in
[`src/data/songs-841-860.ts`](../src/data/songs-841-860.ts) is empty (`// TODO pending Spotify match`).

## Method
- JazzStandards.com stub pages (local text dumps): credits, AKAs, audio-sample list. ClassicJazzStandards.com has no page for any tune in this batch.
- Wikipedia song/album articles, UCSB DAHR (via search results), jazzdisco.org and library catalog records (via search results). SecondHandSongs was seen only in search snippets (bot check).
- Dates are session dates, not release dates. `documented` only if a source says "first recorded by"; otherwise `earliest-known`; `null` if no dated recording was found. Early versions (cast albums, 78s) were not exhaustively checked.
- Several Wikipedia articles (Taboo, Sippin' at Bells, Stolen Moments, Red Top) returned 404 for my guessed URLs; those tunes rely on search snippets.
- **Extended research (November 2026):** second round to reach 8-12 dated versions per tune, no Spotify use. Sources: Wikipedia album and song articles (per-track recording dates and personnel; one search for each guessed title, several guessed titles returned 404 and said nothing about the version), jazzdisco.org (Mercury 1947), UCSB DAHR through search-result summaries only (direct fetches of DAHR pages returned 403 and were not retried or worked around), Radio Swiss Jazz and SecondHandSongs search snippets (flagged "snippet"), AllMusic and library catalogs via search results, allsolos.com tune pages, microgroove.jp (Mercury 8048), JP Cavanaugh blog (King Pleasure), the University of Colorado AMRC Tommy Dorsey PDF. MusicBrainz was cited once, as a crowd-edited sole source (Getz, #854); no MusicBrainz or Discogs mirrors are cited. Wikipedia returned no 429. No page asked me to do anything. Challenges to the catalog's first recordings are written under the tunes #841-860 below: #852 It's Wonderful (Goodman 1937-12-02), #853 Stolen Moments (Eddie Davis 1960-09-20), #855 Red Top (Ammons, Mercury, 1947-06-19), plus doubtful items on #847 (Patti Brooks film vocal) and #860 (film pre-recording issued June 1954). Dated-candidate counts count release-year-only rows.

## Per-song findings
- **841 I Could Have Danced All Night — null.** Introduced by Julie Andrews (1956 Broadway cast). Wikipedia lists no dated early recording (its earliest is 1959–60); the 1956 cast album was not checked, so unknown.
- **842 Ev'rything I've Got — earliest-known.** Ella Fitzgerald, Rodgers & Hart Song Book, sessions 1956-08-21 to 31 (ECU catalog); track day not found. Wikipedia's earliest listed. No 1942 cast recording verified.
- **843 Nobody's Sweetheart Now — earliest-known.** Isham Jones, 1924-02-22 (Brunswick), Wikipedia lists as first.
- **844 I'll String Along with You — null.** Film Twenty Million Sweethearts (1934). No dated record found (DAHR searches for Powell, Mills Brothers, Kemp, Dorsey did not surface it).
- **845 My Monday Date — earliest-known.** Armstrong Hot Five "A Monday Date" 1928-06-27 (DAHR W400962); Hines solo 1928-12-09 (DAHR W402211; a QRS version 12-08).
- **846 Shine on Harvest Moon — earliest-known (year only).** Macdonough & Stevenson, Victor 16259, "1909" per Wikipedia (may be release year). Boswell Sisters 1931-08-27; Hawkins/Webster 1957-10-16.
- **847 Close Enough for Love — documented.** Peggy Lee, 1979-05-30/31; Wikipedia: "first recorded by Peggy Lee". Kept; Patti Brooks's undated Agatha film vocal is a possible earlier version, not shown as issued.
- **848 You Make Me Feel So Young — null.** Film Three Little Girls in Blue (1946); earliest dated recording found is Sinatra, January 1956 (Jan 9 or 12 per sources).
- **849 South — earliest-known.** Moten, Victor 24893, 1928-09-07 (DAHR). Wikipedia implies an earlier (1924) recording; not found.
- **850 Taboo — earliest-known.** Cuarteto Machín "Tabú", 1934-03-20 (SecondHandSongs snippet). Kenton Decca DLA 2751 date not found.
- **851 Sippin' at Bells — earliest-known.** Miles Davis All Stars, Savoy, 1947-08-14. (JazzStandards.com's Parker/Slim Gaillard sample is a different, undated item.)
- **852 It's Wonderful — earliest-known.** Benny Goodman Orch. (Martha Tilton), Victor 25727, 1937-12-02 (DAHR matrix BS-017452, snippet); before Shep Fields 12-09 and Dorsey 1938-02-03. `year` lowered to 1937.
- **853 Stolen Moments — earliest-known.** Eddie "Lockjaw" Davis Big Band, issued as "The Stolen Moment", 1960-09-20, Prestige PR 7206 (Wikipedia); before Nelson's own 1961-02-23. `year` lowered to 1960.
- **854 Walk on By — earliest-known.** Dionne Warwick, Nov–Dec 1963 (year only), released 1964-04-26. JS year 1961 conflicts with sources (written 1963).
- **855 Red Top — earliest-known.** Gene Ammons & His Sextet, Mercury 8048, matrix 849-1, Chicago, 1947-06-19 (jazzdisco.org Mercury 1947); before Ammons's Savoy 1947-10-04 and Hampton's Decca 1947-11-03 (DAHR L 4529). Kynard (not "Ken") said he wrote it 1946.
- **856 Fever — earliest-known.** Little Willie John, King, 1956-03-01.
- **857 Blame It on My Youth — earliest-known.** Freddy Martin, 1934-10-25 (SecondHandSongs snippet).
- **858 Ow! — earliest-known.** Gillespie Orchestra, Victor D7VB-1542, 1947-08-22.
- **859 Dexterity — earliest-known.** Parker Quintet, Dial, WOR Studios, 1947-10-28.
- **860 The Man That Got Away — earliest-known.** Judy Garland film pre-recording, 1953-09-04 (Warner Bros., Burbank), issued as a Columbia single in June 1954 (Wikipedia song article), so it counts; no earlier version found.

## Pending Spotify match
Blank cells = not found in a source I read.

### 841. I Could Have Danced All Night — `earliest-known` (changed in sweep: was null)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Original Broadway cast (Julie Andrews) (**first, earliest-known**) | Philippa Bevans, ensemble | 1956-03-25 (infobox says 03-24; see Sweep) | Wikipedia (cast recording article) | Columbia OL 5090 (1956) | *My Fair Lady* (Original Broadway Cast) | | Show tune |
| Billy Taylor Trio with Quincy Jones orch. | | released 1956 (session date not found) | allaboutjazz.com album page (https://www.allaboutjazz.com/album/my-fair-lady-loves-jazz); SecondHandSongs snippet says 1957 single (conflict) | ABC-Paramount (1956) | *My Fair Lady Loves Jazz* (check before matching) | | Jazz / piano trio |
| Frank Sinatra, Billy May Orch. | | 1958-12-09, Hollywood (snippet) | Radio Swiss Jazz snippet (https://www.radioswissjazz.ch/en/music-database/title/1930193bd86ac91b9337bfcece3baeef44fe8) | Capitol (1959) | *Come Dance with Me!* | | Vocal swing |
| Chet Baker (Bill Evans piano on this track) | Herbie Mann fl, Zoot Sims, Pepper Adams bar, Bill Evans p, Earl May b, Clifford Jarvis d | 1959-07-21, Reeves Sound Studios, New York | Wikipedia https://en.wikipedia.org/wiki/Chet_Baker_Plays_the_Best_of_Lerner_and_Loewe (one MusicBrainz annotation says 07-22 for a compilation; Wikipedia track list and Radio Swiss Jazz say 07-21) | Riverside RLP 12-307 (1959) | *Chet Baker Plays the Best of Lerner and Loewe* | 3:43 | Cool / hard bop |
| Peggy Lee, Jack Marshall arr. | Jack Marshall (cond.) | released 1960-01 (session date not found) | peggylee.com https://www.peggylee.com/?p=771 ; Wikipedia song article | Capitol 1290 (Jan 1960) | *Latin ala Lee!* | | Latin / vocal (cha-cha-cha) |
| Ella Fitzgerald | Marty Paich arr./cond. | 1962-10-01/04 (album session), Capitol Studios, Hollywood | Wikipedia https://en.wikipedia.org/wiki/Ella_Sings_Broadway | Verve V6-4059 (1963) | *Ella Sings Broadway* | 2:22 | Vocal jazz |
| Thomas L'Etienne (with Denny Ilett Jr.) | Denny Ilett Jr. g/voc, Nicolas Gilliet d | 2001-01-03/04 | Radio Swiss Jazz snippet (https://www.radioswissjazz.ch/en/music-database/title/6225bb56ff25ed307c2b0163e083b6473e90) | | check before matching | | Contemporary |
| Shelly Manne & His Friends (existing row) | André Previn, Leroy Vinnegar | 1956-08-17 | NYPL catalog, Wikipedia | Contemporary C3527 (1956) | *My Fair Lady* | | West Coast / cool |
Dated candidates: 8 (Frank Sinatra, Billy Taylor and L'Etienne dates are snippet-level or release-year only; Jamie Cullum, Alan Pasqua trio and Marni Nixon not dated). Undated JS sample (kept): Alan Pasqua / Dave Carpenter / Peter Erskine, *Standards*.
- **Challenge check:** no earlier recording than the 1956 cast album found. It was issued at the time (Columbia OL 5090), so it counts.
- **Sweep:** was null. The original Broadway cast album (Julie Andrews, Philippa Bevans and ensemble), Columbia OL 5090, recorded at Columbia 30th Street Studio. Wikipedia body text and library catalogue records (search results) give 1956-03-25; the Wikipedia infobox and one CD booklet say March 24 (CastAlbums flags the booklet date as wrong). Set to `earliest-known` 1956-03-25. Source: https://en.wikipedia.org/wiki/My_Fair_Lady_(Broadway_cast_recording)

### 842. Ev'rything I've Got
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Ella Fitzgerald (**first, earliest-known**) | Buddy Bregman Orch. | 1956-08 (21–31) | ECU catalog | Verve (1956) | *Sings the Rodgers & Hart Song Book* | | Vocal jazz |
| Blossom Dearie, Herb Ellis, Ray Brown, Jo Jones | Blossom Dearie p/voc, Herb Ellis g, Ray Brown b, Jo Jones d | 1956-09-11/12 | Wikipedia https://en.wikipedia.org/wiki/Blossom_Dearie_(album) | Verve (Apr 1957) | *Blossom Dearie* | 2:27 | Vocal jazz / piano |
| Woody Herman (with Ben Webster, Bill Harris et al.) | Ben Webster ts, Bill Harris tb, Charlie Shavers, Harry Edison tp, Barney Kessel, Billy Bauer g, Jimmy Rowles, Lou Stein p, Milt Hinton, Joe Mondragon b, Jo Jones, Larry Bunker d, Marty Paich arr. | 1957-01 and 1957-03 (two sessions; no per-track date) | Wikipedia https://en.wikipedia.org/wiki/Songs_for_Hip_Lovers | Verve MGV 2069 (1957) | *Songs for Hip Lovers* | 3:02 | Swing / vocal |
| Chico Hamilton Quintet with strings | Fred Katz arr. | 1958-10-26/27, Los Angeles | Wikipedia https://en.wikipedia.org/wiki/The_Chico_Hamilton_Quintet_with_Strings_Attached ; AllMusic (search result) | Warner Bros. WS 1245 (1958 or 1959, sources differ) | *The Chico Hamilton Quintet with Strings Attached* (check before matching: the old note used the title "With Strings Attached") | 2:02 | Cool / chamber jazz |
| Johnny Pace with Chet Baker | Chet Baker tp, Herbie Mann fl, Joe Berle p, Vinnie Burke b, Philly Joe Jones / Ed Thigpen d | 1958-12-29, Reeves Sound Studios, New York | Wikipedia https://en.wikipedia.org/wiki/Chet_Baker_Introduces_Johnny_Pace | Riverside RLP 12-292 (1959) | *Chet Baker Introduces Johnny Pace* | 2:44 | Vocal / cool |
| Lee Konitz with Jimmy Giuffre arr. | Jimmy Giuffre arr./cond., Sonny Dallas b, Roy Haynes d, Jim Hall g and Bill Evans p (assignments per track differ by source) | 1959-10-29/30, New York (album sessions) | Wikipedia https://en.wikipedia.org/wiki/You_and_Lee ; AllMusic (search result); track title per jazzmusicarchives (search snippet) | Verve MGV 8362 (1959) | *You and Lee* | 4:44 (snippet) | Cool / modern |
| Rosemary Clooney | | released 1989 (session date not found) | Wikipedia song article https://en.wikipedia.org/wiki/Ev%27rything_I%27ve_Got | (1989) | *Show Tunes* | | Vocal jazz |
| Kristin Korb | | released 2006 (session date not found) | Wikipedia song article | | *Why Can't You Behave* | | Contemporary vocal |
| Cécile McLorin Salvant | | released 2018 (session date not found) | Wikipedia song article | (2018) | *The Window* | | Contemporary vocal / duo |
| Holly Cole | | | | | *Don't Smoke in Bed* | | Contemporary vocal (date not found; not counted) |
Dated candidates: 9 (counting 3 release-year rows: Clooney, Korb, Salvant)
- **Challenge check:** By Jupiter (Broadway 1942): no cast album issued at the time was found; no earlier issued recording found. A DAHR page for Johnny Costa (Decca matrix 100991, Coral CRL-57117) returned 403 and was not retried; its date is unknown (not an earlier-than-1942 recording, as Coral LPs are 1950s).
- Existing Ella row: only the August 1956 range is known; "ECU catalog" source URL not re-read in this round.

### 843. Nobody's Sweetheart Now
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Isham Jones Orch. (**first, earliest-known**) | | 1924-02-22 | Wikipedia https://en.wikipedia.org/wiki/Nobody%27s_Sweetheart ("first recorded on February 22, 1924") | Brunswick (78) | compilations | 2:30–3:30 | Dance band |
| Billy Murray & Aileen Stanley | Charles Adams Prince cond. | 1924-06-05 (take 4; DAHR snippet) | DAHR matrix B-30248, label listing Victor 19373: https://adp.library.ucsb.edu/index.php/matrix/refer/800004392 (date seen in search-result summary of https://adp.library.ucsb.edu/index.php/objects/refer/14327; snippet) | Victor 19373 (Aug 1924) | compilations (check before matching) | | Vocal duet / pre-jazz |
| Red Nichols & His Five Pennies | | 1928 (year per Wikipedia; may be release year) | Wikipedia | | | | Early jazz |
| Paul Whiteman Orch. | | 1929-10-09 | Wikipedia | | *Jazz Sound Lexicon 1935 Vol. 3* (JS) | | Dance band |
| Louis Armstrong | | 1930 (year per Wikipedia; single) | Wikipedia | | | | Early jazz |
| Roy Fox & His Band, Al Bowlly vocal | Al Bowlly voc | 1931-12-07 | Wikipedia | | Bowlly / Fox compilations (check before matching) | | British dance band |
| Benny Goodman Trio | | 1936 (year only) | Wikipedia | | *The Early Years* (JS sample, unconfirmed) | | Swing |
| Connee Boswell | | 1940-08-22 | Wikipedia | Decca 3425A | Boswell compilations (check before matching) | | Vocal |
| Kay Starr | | 1950 (year per Wikipedia) | Wikipedia | Capitol 1194 (single) | Starr compilations (check before matching) | | Pop / jazz vocal |
| Johnnie Ray | | 1954 (year per Wikipedia) | Wikipedia | Columbia (single) | Ray compilations (check before matching) | | Pop vocal |
| Della Reese | | 1964 (year per Wikipedia) | Wikipedia | *Della Reese at Basin Street East* | same | | Vocal (live) |
| Leon Redbone | | 1977 (year per Wikipedia) | Wikipedia | *Double Time* | same | | Retro / folk-jazz |
Dated candidates: 12 (year-only rows taken from Wikipedia's recordings table; several may be release years)
- **Challenge check:** Wikipedia states Isham Jones as first recorded (1924-02-22, Brunswick); no earlier issued record found. Aileen Stanley/Billy Murray (June 1924) is later. Not exhaustively checked for 1923.

### 844. I'll String Along with You — `earliest-known` (changed in sweep: was null)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Tom Coakley & His Palace Hotel Orch., Carl Ravazza vocal (**first, earliest-known**) | Carl Ravazza voc | 1934-03-24, San Francisco | DAHR matrix PBS-79127 (search snippets): https://adp.library.ucsb.edu/index.php/matrix/refer/800043691 | Victor 24600 (1934-04-18) | compilations (check before matching) | | Dance band |
| Dave Harman Orch., Paula Fraser vocal | | 1934-04-03 | DAHR matrix BVE-82777 (search snippets): https://adp.library.ucsb.edu/index.php/matrix/refer/200016850 | Victor | | | Dance band |
| Douglas Newman / Nye Mayhew Orch. | | 1934-04-09 | DAHR matrix ARC 15050 (search snippet): https://adp.library.ucsb.edu/index.php/matrix/refer/2000652798 | Vocalion 2692 | | | Dance band |
| Ted Fio Rito Orch., Muzzy Marcellino vocal | Muzzy Marcellino voc | 1934 (year only; exact date not found) | SecondHandSongs/search snippets say it was a 1934 Brunswick hit (no date) | Brunswick (1934) | compilations (check before matching) | | Dance band |
| Clifford Brown / Max Roach (track 4: Powell, Morrow, Roach; Brown not credited per Wikipedia) | Richie Powell p, George Morrow b, Max Roach d | 1954-08-05, Capitol Studios, Hollywood | Wikipedia https://en.wikipedia.org/wiki/Brown_and_Roach_Incorporated | EmArcy MG 36008 (1955) | *Brown and Roach Incorporated* | | Hard bop |
| Louis Armstrong with Sy Oliver | Sy Oliver arr./cond., Billy Kyle p, Everett Barksdale / George Barnes g, Phil Urso / Lucky Thompson ts, Joe Benjamin / Sid Block b, Rudy Taylor d | 1957-01-29/30, New York (album sessions) | Wikipedia https://en.wikipedia.org/wiki/Louis_and_the_Angels | Decca DL 8488 (1957) | *Louis and the Angels* | 3:05 | Vocal / trad |
| Diana Krall (Johnny Mandel strings) | Ben Wolfe b | 1999 (year only; Avatar Studios, NYC) | Presto Classical listing (search snippet; https://www.prestoclassical.co.uk/jazz/products/8549654--when-i-look-in-your-eyes) | Verve (1999) | *When I Look in Your Eyes* | 4:45 | Contemporary vocal |
| Al Bowlly / Ray Noble (not counted) | | 1934 (Wikipedia Bowlly discography marks it unverified) | Wikipedia Al Bowlly discography | | *Diamond Master Series* (JS sample) | | Dance band (date unverified) |
JS audio samples still undated: Sarah Vaughan (*Complete Sarah Vaughan on Mercury Vol. 3*), Dave Pell Octet (*Harry Warren Songbook*), André Previn (*Hallelujah!*).
Dated candidates: 7 (fewer than 8: Vaughan, Pell, Previn, Bowlly sessions not dated in sources read; Wikipedia song page lists no recordings)
- **Sweep:** was null. DAHR (search-result snippets): Tom Coakley and His Palace Hotel Orchestra, Carl Ravazza vocal, Victor matrix PBS-79127, 1934-03-24, San Francisco, issued Victor 24600 (released 1934-04-18). Later: Dave Harman Orchestra (Victor BVE-82777, 1934-04-03), Douglas Newman / Nye Mayhew (ARC 15050, 1934-04-09, Vocalion 2692). No Dick Powell commercial record of it was found. Set to `earliest-known`. Sources: https://adp.library.ucsb.edu/index.php/matrix/refer/800043691 , https://adp.library.ucsb.edu/index.php/objects/refer/22377
- **Challenge check:** Ted Fio Rito's Brunswick version (SecondHandSongs calls it the original; session date not found) could be earlier than Coakley (1934-03-24). It was a 1934 record; nearby Fio Rito Brunswick sessions in the snippets are Oct-Nov 1934, so it was probably later, but this is unverified. Dick Powell's film recording (1934) was not issued as a record that was found.

### 845. My Monday Date
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Louis Armstrong & His Hot Five (**first, earliest-known**, as "A Monday Date") | Earl Hines p, Fred Robinson tb, Mancy Cara bj (DAHR; partial) | 1928-06-27, Chicago | DAHR W400962 https://adp.library.ucsb.edu/index.php/matrix/refer/2000209782 (Syncopated Times gives 07-27; DAHR date preferred) | OKeh 8609 | Armstrong Hot Five collections | 3:00 | Early jazz |
| Earl Hines (solo, QRS version) | Earl Hines p | 1928-12-08, Long Island City | Syncopated Times https://syncopatedtimes.com/earl-fatha-hines-1903-1983 (via search snippet) | QRS R-7037 | Hines 1928 compilations (check before matching) | | Early jazz piano |
| Earl Hines (solo, OKeh version) | Earl Hines p | 1928-12-09, Chicago | DAHR W402211 https://adp.library.ucsb.edu/index.php/matrix/refer/2000211033 | OKeh 8832 | Hines compilations | | Early jazz piano |
| Louis Armstrong All-Stars (*Satchmo at Pasadena*, "My Monday Date") | Jack Teagarden tb, Barney Bigard cl, Earl Hines p, Arvell Shaw b, Cozy Cole d, Velma Middleton voc (per search summary of DAHR) | 1951-01-30, Pasadena Civic Auditorium | Wikipedia Satchmo at Pasadena (search result) ; DAHR matrix 82493 https://adp.library.ucsb.edu/index.php/matrix/refer/2000310710 (page returned 403 when fetched; date from search summaries) | Decca (1951) | *Satchmo at Pasadena* | 6:37 | Dixieland / live |
| Earl Hines, *A Monday Date* (Riverside LP remake) | | 1961-09-07/08 (snippet) | search snippet (rarevinyl / jazz catalog results, secondary) | Riverside RLP 9398 | *A Monday Date* (check before matching) | | Piano / mainstream |
| Earl Hines, *The Quintessential Recording Session* (solo remake of all 8 tunes of 1928) | | 1970-03-15 | AllMusic (search snippet): https://www.allmusic.com/album/the-quintessential-recording-session-mw0000896586 | Chiaroscuro / Halcyon (catalog number sources differ) | *The Quintessential Recording Session* | | Solo piano |
| Bob Crosby | | | | | *22 Original Big Band Hits* | | Swing (date not found; not counted) |
| Claude Bolling | | | | | *Jazz in Paris* | | Piano (date not found; not counted) |
Dated candidates: 6 (fewer than 8: obscure tune; Crosby and Bolling versions not found in any source with a date; Armstrong Decca 102614 date not found)
- **Challenge check:** Armstrong Hot Five 1928-06-27 predates Hines's solos (December 1928). Hines composed it; no earlier issued record found.

### 846. Shine on Harvest Moon — `earliest-known` (changed in sweep: date refined from 1909)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Harry Macdonough & Elise Stevenson (**first, earliest-known**) | | 1908-12-23 (take mastered; takes of 12-15 destroyed; 1909-01-15 further take) | DAHR matrix B-6666 (search snippets): https://adp.library.ucsb.edu/index.php/matrix/refer/200007620 | Victor 16259 (1909) | | | Pre-jazz |
| Art Gillham (piano) | | 1931-01-05 | Wikipedia https://en.wikipedia.org/wiki/Shine_On,_Harvest_Moon | Columbia 2374D | Gillham compilations (check before matching) | | Early vocal / piano |
| Ruth Etting | | 1931 (year only; one listing says 07-28, matrix W150648; not confirmed) | Wikipedia; search snippet | Columbia / Perfect 12737 (per snippet) | Etting compilations (check before matching) | | Vocal |
| Ethel Waters | | 1931-08-10 (snippet) | DAHR matrix W151719 (search snippet): https://adp.library.ucsb.edu/index.php/matrix/refer/2000041215 | Columbia 2511-D | Waters compilations (check before matching) | | Vocal / jazz |
| Boswell Sisters | | 1931-08-27 | Wikipedia | Brunswick 6173 | Boswell compilations | | Vocal group |
| Jerry Gray & His Orch. | | 1951-08-24 | Wikipedia https://en.wikipedia.org/wiki/Shine_On,_Harvest_Moon | Decca 27868 | Gray compilations (check before matching) | | Dance band |
| Coleman Hawkins & Ben Webster | Oscar Peterson p, Herb Ellis g, Ray Brown b, Alvin Stoller d | 1957-10-16, Los Angeles | Wikipedia https://en.wikipedia.org/wiki/Coleman_Hawkins_Encounters_Ben_Webster | Verve MG V-8327 (Nov 1959) | *Coleman Hawkins Encounters Ben Webster* | 4:49 | Mainstream |
| Dave Brubeck Quartet & Jimmy Rushing | Paul Desmond as, Gene Wright b, Joe Morello d | 1960-01-29 to 1960-08-04 (album range; no per-track date) | Wikipedia https://en.wikipedia.org/wiki/Brubeck_and_Rushing | Columbia CL 1553 (1960) | *Brubeck and Rushing* | 2:10 | Cool / vocal |
| Betty Carter | | | | | *'Round Midnight* | | Vocal (date not found; not counted) |
Dated candidates: 8
- **Sweep:** the old entry had only the year 1909 (Wikipedia). DAHR (search snippets) gives Victor matrix B-6666, Harry Macdonough and “Miss Walton” (believed to be Elise Stevenson): takes 1–3 on 1908-12-15 destroyed; take mastered for Victor 16259 on 1908-12-23 (take 4 vs 5 conflict on the page); a further take 1909-01-15. Ada Jones/Billy Murray Edison 10134 was a 1909 release (45worlds: April 1909), session not dated. Set recorded to 1908-12-23, still `earliest-known`. Sources: https://adp.library.ucsb.edu/index.php/matrix/refer/200007620 , https://adp.library.ucsb.edu/index.php/objects/refer/10175
- **Challenge check:** Wikipedia says the four 1909 releases (Victor 16259, Edison 10134, Indestructible 1075, Columbia 668) were the earliest; only the Victor session date is known (1908-12-23). The Edison/Indestructible/Columbia sessions are undated, so one of them could in theory be earlier; not resolved.

### 847. Close Enough for Love
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Peggy Lee (**first, documented per Wikipedia; see challenge**) | Lee's regular quartet | 1979-05-30/31 | Wikipedia https://en.wikipedia.org/wiki/Close_Enough_for_Love_(Peggy_Lee_album) ; AllMusic (search snippet) | DRG SL 5190 (1979) | *Close Enough for Love* | | Vocal jazz |
| Andy Williams | Jeremy Lubbock arr./cond., Duncan Lamont ts, Andy MacIntosh as, Ray Russell g, Paul Westwood b, Chris Karan / Frank Ricotti d | 1986-09-22/24, AIR Studios, London | Wikipedia https://en.wikipedia.org/wiki/Close_Enough_for_Love_(Andy_Williams_album) | Atco 90561-1 (1986) | *Close Enough for Love* | | Vocal / pop-jazz |
| Shirley Horn | Charles Ables b, Steve Williams d, Buck Hill ts (guest, per search summary) | 1988-11-14/16, A&R Recording, New York | Wikipedia https://en.wikipedia.org/wiki/Close_Enough_for_Love_(Shirley_Horn_album) ; ECU catalog (search result) | Verve (1989) | *Close Enough for Love* | 4:44 | Vocal jazz |
| Tony Bennett (Johnny Mandel arr.) | Johnny Mandel arr. | 2004 (year only) | Wikipedia https://en.wikipedia.org/wiki/The_Art_of_Romance | Columbia (2004-11-19) | *The Art of Romance* | 4:28 | Vocal |
| Dianne Reeves (not counted) | | 1997-11-04 (one discography listing in a search summary; page and album not identified) | | | check before matching | | Contemporary vocal |
| Marian McPartland, Stan Getz, Monty Alexander | | | | | *Twilight World* / *Plays for Lovers* / (Alexander unverified) | | (dates not found; not counted) |
Dated candidates: 4 (fewer than 8: recent (1979) song; Getz, McPartland, Alexander, Lena Horne versions named on Wikipedia carry no dates in any source read; Mandel's own recording not found)
- **Challenge (doubtful "first"):** Wikipedia's song article says Patti Brooks sang the original version over the end credits of the film *Agatha* (1979). That film vocal was almost certainly recorded before Peggy Lee's May 1979 sessions, but no date was found, and no single or soundtrack album with Brooks was found (so it is probably not an issued record at the time). Peggy Lee's DRG album is therefore still the first issued recording found; status `documented` rests on Wikipedia's "first recorded by Peggy Lee" and should be checked against the Brooks film vocal.

### 848. You Make Me Feel So Young — `earliest-known` (changed in sweep: was null)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Dick Haymes (**first, earliest-known**) | | 1946-08-10 | DAHR matrix Decca L 4262 (search snippets): https://adp.library.ucsb.edu/index.php/matrix/refer/2000270685 | Decca 18914 (1946) | Haymes Decca compilations (check before matching) | | Vocal / pop |
| Frank Sinatra, Nelson Riddle Orch. | Nelson Riddle arr. | 1956-01-09 (sources differ: 01-09 or 01-12) | Radio Swiss Jazz (search snippet); MusicBrainz (crowd-edited) | Capitol (LP released 1956-03-05) | *Songs for Swingin' Lovers!* | 2:57 | Vocal swing |
| Oscar Peterson Trio | Ray Brown b, Ed Thigpen d (per MusicBrainz credit in a search summary) | 1959-05-18, Paris | Radio Swiss Jazz (search snippet) | Verve (Jun 1959) | *A Jazz Portrait of Frank Sinatra* (check before matching) | | Piano trio |
| Ella Fitzgerald, Frank DeVol Orch. | Frank DeVol arr./cond., Lou Levy p, Herb Ellis g, Joe Mondragon b, Alvin Stoller d | 1959-07-11, Radio Recorders, Hollywood | Wikipedia https://en.wikipedia.org/wiki/Get_Happy!_(Ella_Fitzgerald_album) | Verve V6-4036 (1959) | *Get Happy!* | 2:19 | Vocal jazz |
| Frank Sinatra with Count Basie Orch. (*Sinatra at the Sands*) | Quincy Jones arr./cond., Count Basie / Bill Miller p, Harry Edison tp | 1966-01 and 1966-02 (live, Copa Room, Las Vegas) | Wikipedia https://en.wikipedia.org/wiki/Sinatra_at_the_Sands | Reprise FS 1019 (Jul 1966) | *Sinatra at the Sands* | 3:21 | Big-band vocal (live) |
| John Pizzarelli with Clayton-Hamilton Jazz Orch. | John Clayton b/arr., Jeff Hamilton d | 2005-06-29/30 | Wikipedia https://en.wikipedia.org/wiki/Dear_Mr._Sinatra | Telarc (2006-07-18) | *Dear Mr. Sinatra* | 4:00 | Contemporary vocal |
| David Hazeltine | | | | | *The Classic Trio* | | Piano trio (date not found; not counted) |
Dated candidates: 6 (fewer than 8: song is mostly a Sinatra vehicle; Reddy, Bublé, Hazeltine versions have no session dates in any source read)
- **Sweep:** was null. DAHR (search snippets): Dick Haymes, Decca L 4262, 1946-08-10, issued Decca 18914 (coupled with “On the Boardwalk”, also remade). An earlier Haymes/Celeste Holm duet, Decca L 4223 (1946-07-01, Gordon Jenkins Orchestra), has no issue shown; treated as unissued, so it does not count. No other 1946 version dated earlier. Set to `earliest-known` 1946-08-10. Sources: https://adp.library.ucsb.edu/index.php/matrix/refer/2000270685 , https://adp.library.ucsb.edu/index.php/objects/refer/318071
- **Challenge check:** the film (*Three Little Girls in Blue*, 1946) voices (Carol Stewart, Del Porter) were film tracks with no issued record found; Haymes/Holm 1946-07-01 is unissued. No earlier issued version found.

### 849. South — `earliest-known` (changed in sweep: was Victor 1928)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Bennie Moten's Kansas City Orch. (**first, earliest-known**) | | 1924-11-29, St. Louis | DAHR matrix OKeh 8769 (search snippets): https://adp.library.ucsb.edu/index.php/matrix/detail/2000200908/8769-South | OKeh 8194 | Moten compilations (check before matching) | | Kansas City jazz |
| Bennie Moten's Kansas City Orch. (remake) | Moten, Thamon Hayes, Harlan Leonard, Leroy Berry (DAHR; partial) | 1928-09-07, Camden NJ | DAHR BVE-42935 https://adp.library.ucsb.edu/index.php/matrix/refer/800017118 | Victor 21 / V-38021 (search summary; 1928-29) | Moten compilations | 3:00 | Kansas City jazz |
| Count Basie Orch. | | 1947-05-22 (DAHR, search summary) | DAHR matrix D7VB-0908: https://adp.library.ucsb.edu/index.php/matrix/refer/300009027 | Victor 20-2346 (released 1947-07-28) | Basie Victor / RCA compilations (check before matching) | | Big band |
| Buddy Rich | | | | | *Legendary 1946-48* | | Swing (date not found; not counted) |
| Eddie Condon | | | | | *Dr. Jazz, Vol. 1* | | Dixieland (date not found; not counted) |
| Dutch Swing College Band | | | | | *1955* | | Trad (year in title; not counted) |
Dated candidates: 3 (fewer than 8: instrumental Kansas City tune with few jazz-era covers; Rich, Condon and DSC versions could not be dated; Dick Hyman and Louis Mazetier (a Radio Swiss Jazz broadcast, not a recording date) not counted)
- **Sweep:** the old entry was the 1928-09-07 Victor remake. DAHR (search snippets) lists OKeh matrix 8769 “South”, Bennie Moten’s Kansas City Orchestra, 1924-11-29, St. Louis, take B issued on OKeh 8194 (with 8770 “Vine Street Blues”). Syncopated Times also places the first version in 1924. Changed to 1924-11-29, `earliest-known`. Sources: https://adp.library.ucsb.edu/index.php/matrix/detail/2000200908/8769-South , https://adp.library.ucsb.edu/index.php/objects/refer/251581
- **Challenge check:** Wikipedia says only that Moten's orchestra introduced it in 1924; DAHR confirms the issued OKeh 8194 take (1924-11-29). No earlier version found.

### 850. Taboo
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Cuarteto Machín, "Tabú" (**first, earliest-known**; partly confirmed) | | 1934-03-20 | SecondHandSongs snippet (bot-check site; seen only in search results): https://secondhandsongs.com/performance/393413/versions ; originals.be lists Machín as first recording | | Machín compilations | | Cuban |
| Xavier Cugat, Waldorf-Astoria Orch. | | 1935-01-09 | SecondHandSongs snippet (same list) | | Cugat compilations (check before matching) | | Latin dance band |
| Tony Martin with David Rose Orch. | | 1941 (year only) | SecondHandSongs snippet | | | | Vocal |
| Stan Kenton Orch. | Kenton arr./dir. | 1941-09-11, Los Angeles (Decca DLA 2751) | DAHR Kenton listing and date page (search summaries): https://adp.library.ucsb.edu/names/205348 ; https://adp.library.ucsb.edu/index.php/date/browse/1941-09-11 | Decca 4037/4038 era (per Billboard review snippet; exact number not confirmed) | *Concepts of Artistry in Rhythm* (JS sample; probably a different, later Capitol version; check before matching) | | Big band |
| Desi Arnaz | | 1947-06-02 | SecondHandSongs snippet | | Arnaz compilations (check before matching) | | Latin |
| Yusef Lateef | Wilbur Harden flugelhorn, Hugh Lawson p, Ernie Farrow b, Oliver Jackson d | 1957-10-11, Van Gelder Studio | Wikipedia https://en.wikipedia.org/wiki/Other_Sounds | New Jazz NJLP 8218 (1959) | *Other Sounds* | 9:11 | Hard bop / world |
| Caterina Valente | | 1961 (year only) | SecondHandSongs snippet | | | | Vocal |
| Dizzy Gillespie, Leo Wright, Lalo Schifrin et al. | Leo Wright as, Charlie Ventura ts (per retailer listing, doubtful), Lalo Schifrin p | 1962, New York (retailer catalog listing; sole source, snippet) | Presto Classical *Talkin' Verve* listing (search snippet): https://www.prestoclassical.co.uk/jazz/products/8496631--talkin-verve | Philips / Verve | *Talkin' Verve* | | Latin jazz |
| Chet Baker | | | | | *The Very Best* | | Cool (date not found; not counted) |
Dated candidates: 8 (counting 2 year-only rows and 1 retailer-snippet row; Gillespie 1962 and Valente are weak)
- **Challenge check:** Cuarteto Machín 1934-03-20 is still the earliest found; Kenton's Decca DLA 2751 session is now dated 1941-09-11 (later). Kenton's Decca "Taboo" was issued at the time per the Billboard/Decca 4037-4038 context (not fully verified). Original Lecuona/Machín issue not verified on a primary page (SecondHandSongs snippet only).

### 851. Sippin' at Bells
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Miles Davis All Stars (**first, earliest-known**) | Charlie Parker (ts; some sources say as), John Lewis p, Nelson Boyd b, Max Roach d | 1947-08-14 | Wikipedia/search; allsolos.com tune page https://www.allsolos.com/tune/946/sippin-at-bells | Savoy | Parker/Davis Savoy compilations (*The Complete Savoy & Dial Master Takes*) | ~3:00 | Bebop |
| Sonny Clark | Art Farmer tp, Jackie McLean as, Paul Chambers b, Philly Joe Jones d | 1958-01-05, Van Gelder Studio, Hackensack | Wikipedia https://en.wikipedia.org/wiki/Cool_Struttin%27 | Blue Note (1958) | *Cool Struttin'* | 8:18 | Hard bop |
| George Russell Sextet | Al Kiger tp, Dave Baker tb, Dave Young ts, George Russell p, Chuck Israels b, Joe Hunt d | 1960-09-20, New York (Five Spot album) | DAHR matrix Decca 109600 (search result): https://adp.library.ucsb.edu/index.php/matrix/refer/2000327902 ; Wikipedia https://en.wikipedia.org/wiki/George_Russell_Sextet_at_the_Five_Spot (search result) | Decca DL7-9220 | *George Russell Sextet at the Five Spot* (title differs from the old note "At the Five Spot") | 7:19 | Post-bop |
| Joe Lovano Nonet | Steve Slagle as, George Garzone, Ralph Lalama ts, Gary Smulyan bs, Tim Hagans tp, Conrad Herwig tb, John Hicks p, Dennis Irwin b, Lewis Nash d | 1999-11-03/04, Avatar Studios, New York | Wikipedia https://en.wikipedia.org/wiki/52nd_Street_Themes | Blue Note (2000-04-25) | *52nd Street Themes* | 5:11 | Contemporary big-small group |
| Chet Baker (*Chet in Chicago*, Enja) | | 1986-05 (search summary; whether "Sippin' at Bells" is on it not verified) | search summary only | Enja | *Chet in Chicago* | | Cool (not counted) |
Dated candidates: 4 (fewer than 8: bebop-era composition covered rarely; searches of JazzStandards.com, allsolos.com tune page (lists only Davis) and 3 further searches found only these)
- **Challenge check:** Davis Savoy session 1947-08-14 was issued at the time (Savoy 78s); no earlier version.

### 852. It's Wonderful — `earliest-known` (changed in sweep: was null)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **EARLIER (challenge):** Benny Goodman Orch., Martha Tilton vocal | Martha Tilton voc | 1937-12-02 | DAHR matrix BS-017452 (search summary of the DAHR label listing Victor 25727): https://adp.library.ucsb.edu/index.php/matrix/refer/200030341 ; https://adp.library.ucsb.edu/index.php/objects/refer/285499 (DAHR pages returned 403 to direct fetch, so the date comes from search results; snippet) | Victor 25727 (released 1937-12-15) | Goodman compilations (check before matching) | | Swing |
| Shep Fields & His Rippling Rhythm Orch., Bobby Goday vocal | Bobby Goday voc | 1937-12-09 | DAHR matrix BS-017489 (search summary): https://adp.library.ucsb.edu/index.php/matrix/refer/200030368 | Bluebird B-7333 (released 1937-12-22) | | | Sweet dance band |
| Mildred Bailey with Red Norvo Orch. | | 1938-01-21, New York | DAHR matrix Brunswick B22324 (search summary): https://adp.library.ucsb.edu/index.php/matrix/refer/2000658802 | Brunswick (issue number not confirmed; A-81572 is a German pressing) | Mildred Bailey 1938 compilations; JS sample *Rock It for Me* (Red Norvo) | | Swing vocal |
| Tommy Dorsey Orch., Jack Leonard vocal (existing "first") | Jack Leonard voc | 1938-02-03, RCA Studio #3, New York | Univ. of Colorado AMRC Tommy Dorsey 1938 PDF https://www.colorado.edu/amrc/dorsey1938 ; DAHR BS-019621 https://adp.library.ucsb.edu/index.php/matrix/refer/200031167 | Victor 25795-B | Dorsey compilations | | Swing |
| Maxine Sullivan (Claude Thornhill) | Claude Thornhill dir. | 1938-02-04 | per first-round notes (ARC 22368); not re-read this round | Vocalion 3993 | Sullivan compilations (check before matching) | | Vocal swing |
| Ella Fitzgerald & Her Savoy Eight | | 1938 (year only; Decca matrix 63225, take date not shown) | DAHR matrix Decca 63225 (search result): https://adp.library.ucsb.edu/index.php/matrix/refer/2000291338 ; 45worlds snippet | Decca (1938) | *One Side of Me* (JS sample; check before matching) | | Vocal swing |
| Louis Armstrong & His Orch. | | 1938-05-18 | search summary (musicfactsdb); first-round note | Decca | Armstrong Decca compilations (check before matching) | | Early swing |
Dated candidates: 7 (fewer than 8: obscure Stuff Smith tune; Stuff Smith's own recording not found in DAHR searches)
- **Sweep:** was null. The University of Colorado AMRC Tommy Dorsey 1938 PDF (read in full) lists the Victor session of 1938-02-03, RCA Studio #3, New York: BS 019621-1 “It’s Wonderful” (Parish–Stuff Smith), vocal Jack Leonard, issued Victor 25795-B; it also notes a 1938-01-07 broadcast performance (not a record). DAHR snippets confirm the matrix and date. Maxine Sullivan’s ARC 22368 (Vocalion 3993) is 1938-02-04; Armstrong 1938-05-18. Set to `earliest-known`. Sources: https://www.colorado.edu/amrc/dorsey1938 , https://adp.library.ucsb.edu/index.php/matrix/refer/200031167
- **CHALLENGE (earlier first recording):** Benny Goodman Orch. with Martha Tilton, Victor BS-017452, session 1937-12-02, issued Victor 25727 on 1937-12-15 (DAHR, via search summaries; I could not fetch the DAHR pages). This is 2 months before the Dorsey session (1938-02-03) now set as first. It was issued at the time and is the same song (Parish-Stuff Smith title "It's wonderful"). Shep Fields (1937-12-09, Bluebird B-7333) is also earlier than Dorsey. Please verify the DAHR page and update the catalog; Goodman 1937-12-02 looks like the first recording. (Wikipedia gave 1937 for Stuff Smith's composition.)

### 853. Stolen Moments
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **EARLIER (challenge):** Eddie "Lockjaw" Davis Big Band, as "The Stolen Moment" | Clark Terry, Richard Williams, Bob Bryant tp, Melba Liston, Jimmy Cleveland tb, Jerome Richardson, George Barrow, Eric Dolphy, Oliver Nelson (reeds), Bob Ashton bs, Richard Wyands p, Wendell Marshall b, Roy Haynes d; Nelson arr. | 1960-09-20, Van Gelder Studio, Englewood Cliffs | Wikipedia https://en.wikipedia.org/wiki/Trane_Whistle ; song article https://en.wikipedia.org/wiki/Stolen_Moments_(Oliver_Nelson_song) (gives year 1960 only) | Prestige PR 7206 (1960) | *Trane Whistle* | 7:54 | Big band hard bop |
| Oliver Nelson Sextet (existing "first") | Hubbard, Dolphy, Nelson, George Barrow, Bill Evans, Paul Chambers (first-round note; drummer not re-checked) | 1961-02-23 | Wikipedia (song article, album) | Impulse! (Aug 1961) | *The Blues and the Abstract Truth* | ~8:45 | Post-bop |
| J.J. Johnson (big band, Oliver Nelson arr.) | Thad Jones tp, Hank Jones p, Bob Cranshaw b, Grady Tate d, Oliver Nelson reeds | 1964-12-08, Webster Hall, New York | Wikipedia https://en.wikipedia.org/wiki/J.J.! | RCA Victor LPM 3458 (1965) | *J.J.!* | 5:50 | Big band |
| Herbie Mann | Chick Corea p, Dave Pike vib, Earl May b, Bruno Carr d, Patato Valdes cga | 1965-05-24 or 1965-07-03 (live; per-track date not given) | Wikipedia https://en.wikipedia.org/wiki/Standing_Ovation_at_Newport | Atlantic SD 1445 (1965) | *Standing Ovation at Newport* | 9:35 | Jazz flute / live |
| Booker Ervin | Charles Tolliver, John Hicks, Red Mitchell, Lenny McBrowne | 1966-12 (14–16; one discography) | search (existing row) | Pacific Jazz | *Structurally Sound* | | Hard bop (partial) |
| Ahmad Jamal Trio | Jamil Nasser b, Frank Gant d | 1970-02-02/03, Plaza Sound Studios, New York | Wikipedia https://en.wikipedia.org/wiki/The_Awakening_(Ahmad_Jamal_album) | Impulse! (1970) | *The Awakening* | 6:27 | Piano trio |
| Kenny Burrell | John Heard b, Roy McCurdy d, Kenneth Nash perc | 1979-12 | Wikipedia https://en.wikipedia.org/wiki/Moon_and_Sand | Concord (1979) | *Moon and Sand* | 7:54 | Guitar jazz |
| Grover Washington Jr. | | released 1988 (session date not found) | Wikipedia song article | | *Then and Now* | | Contemporary |
| Lee Ritenour | | released 1990 (session date not found) | Wikipedia song article | | *Stolen Moments* | | Fusion/contemporary |
| Milt Jackson | | | | | *At the Kosei Nenkin* | | Mainstream (date not found; not counted) |
Dated candidates: 9 (counting 2 release-year rows)
- **CHALLENGE (earlier first recording):** Eddie "Lockjaw" Davis Big Band, "The Stolen Moment" (Nelson's composition and arrangement), recorded 1960-09-20 at Van Gelder Studio, issued on Prestige PR 7206 *Trane Whistle* (1960). That is five months before Nelson's own 1961-02-23 session (the current `firstRecording`). Same composition (Wikipedia: the piece "first appeared as 'The Stolen Moment'"). Issued at the time. Sources: https://en.wikipedia.org/wiki/Trane_Whistle , https://en.wikipedia.org/wiki/Stolen_Moments_(Oliver_Nelson_song).

### 854. Walk on By
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Dionne Warwick (**first, earliest-known**) | | 1963-11/12, Bell Sound Studios, New York (same session as "Anyone Who Had a Heart") | Wikipedia https://en.wikipedia.org/wiki/Walk_On_By_(song) (one mirror says 1964-07-09; Wikipedia says Nov-Dec 1963) | Scepter, 1964-04-26 | *Make Way for Dionne Warwick* / hits | ~2:55 | Pop/soul |
| Bobby Kris & the Imperials | | released 1965 (late 1965; session date not found) | Wikipedia song article | | | | Pop |
| Stanley Turrentine | Blue Mitchell tp, James Spaulding as, Pepper Adams bs, McCoy Tyner p, Grant Green g, Bob Cranshaw b, Mickey Roker d, Duke Pearson arr. | 1966-07-01, Van Gelder Studio | Wikipedia https://en.wikipedia.org/wiki/Rough_%27n%27_Tumble | Blue Note (Oct 1966) | *Rough 'n' Tumble* | 5:57 | Soul jazz |
| Stan Getz (Bacharach/David album) | Chick Corea p (per MusicBrainz) | 1967-08-31 (MusicBrainz, crowd-edited, sole source; snippet) | MusicBrainz track credit (search snippet) | Verve (1968) | *What the World Needs Now: Stan Getz Plays the Burt Bacharach and Hal David Songbook* (check before matching) | | Cool / pop-jazz |
| George Benson | Eric Gale g, Bob Cranshaw b, Pepper Adams, Ernie Royal, Snooky Young, Jimmy Owens, Alan Raph (horns), Tom McIntosh arr./cond. | 1968-02 (A&R and Capitol Studios, New York; no per-track date) | Wikipedia https://en.wikipedia.org/wiki/Giblet_Gravy | Verve (1968) | *Giblet Gravy* | 3:26 | Soul jazz |
| Isaac Hayes | Harold Beane g solo, The Bar-Kays (Willie Hall d, James Alexander b, Michael Toles g), Marvell Thomas keys | 1969-03 to 1969-05, Memphis and Detroit (no per-track date) | Wikipedia https://en.wikipedia.org/wiki/Hot_Buttered_Soul | Enterprise (Jun 1969) | *Hot Buttered Soul* | 12:03 | Soul |
| Gloria Gaynor | | 1975 (year per Wikipedia) | Wikipedia song article | | *Experience Gloria Gaynor* | | Disco |
| The Stranglers | | released 1978-07 (single) | Wikipedia song article | | *Black and White* EP/single | | Rock |
| Gabrielle | | released 1997-01-20 | Wikipedia song article | | *Gabrielle* | | Pop/soul |
| Sonny Stitt | | | | | *Brothers 4* | | Soul jazz (date not found; not counted) |
Dated candidates: 9 (counting release-year rows; only Turrentine, Getz, Benson are jazz; Stitt not found)
- **Challenge check:** Wikipedia's song article does not name an earlier version (Cher / Gene McDaniels not mentioned). Not exhaustively checked; the last 45k characters of the long Wikipedia article were not read.

### 855. Red Top
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **EARLIER (challenge):** Gene Ammons & His Sextet (Mercury) | Gail Brockman tp, Gene Ammons ts, James Craig p, Gene Wright b, Chuck Williams d, George Stone arr. | 1947-06-19, Chicago (matrix 849-1) | jazzdisco.org Mercury 1947 https://jazzdisco.org/mercury-records/discography-1947 ; microgroove.jp https://microgroove.jp/mercury/8048.shtml | Mercury 8048 (78 rpm, coupled with "Idaho"); EmArcy EMS-2-400 | Ammons Mercury/EmArcy compilations (*The Gene Ammons Story: The 78 Era*; check before matching) | | Bebop / R&B tenor |
| Gene Ammons (Savoy, Detroit; existing "first", single source) | Howard McGhee tp, Leo Parker bs, Junior Mance p, Gene Wright b, Chuck Williams d (per a search summary) | 1947-10-04, Detroit | TUM library record https://search.ub.tum.de/vufind/Record/DE-604.BV042705388 (search result); AllMusic (search result) | Savoy; the *Red Top: The Savoy Sessions* LP is 1976 (Arista/Savoy SJL 1103); a 1947 issue is not confirmed | Ammons Savoy collections | | Bebop/R&B |
| Lionel Hampton Orch. | Ben Kynard (as), Morris Lane (ts) per DAHR | 1947-11-03, Los Angeles | DAHR L 4529 https://adp.library.ucsb.edu/index.php/matrix/refer/2000270952 | Decca 24281 | Hampton compilations | ~3:00 | Swing/jump |
| King Pleasure (vocalese; Prestige) | | 1952-12-12, New York | JP Cavanaugh blog (secondary): https://jpcavanaugh.com/2020/07/17/red-top-two-versions-to-double-your-pleasure/ | Prestige 45 (1953) | *King Pleasure Sings* (check before matching) | | Vocalese |
| Jimmy Smith with Stanley Turrentine | Quentin Warren g, Donald Bailey d | 1963-02-08, Van Gelder Studio | Wikipedia https://en.wikipedia.org/wiki/Prayer_Meetin%27 | Blue Note BST 84164 (1964) | *Prayer Meetin'* | 7:38 | Soul jazz organ |
| Woody Herman | | | | | *At Carnegie Hall, 1946* | | (probably mismatched: a 1946 concert predates the 1947 tune; not counted) |
Dated candidates: 5 (fewer than 8: after 3 searches no further dated jazz versions found; Woody Herman row appears to be a mismatch)
- **CHALLENGE (earlier first recording):** Gene Ammons & His Sextet, "Red Top" (matrix 849-1), recorded Chicago 1947-06-19, issued on Mercury 8048 (78 rpm; EmArcy EMS-2-400 reissue). jazzdisco.org (Mercury 1947 discography) and microgroove.jp. This is four months before the Savoy (1947-10-04) and Hampton (1947-11-03) sessions and was issued as a 78 (release date not found, but a 78 catalog number; assumed issued at the time). Same composition (credited to Ammons on the label; Hampton/Kynard elsewhere). The previous "earliest found" (Savoy 1947-10-04) is not the earliest; additionally the Savoy session's contemporary issue is unconfirmed (the known issue is the 1976 LP). A Grokipedia page gives "October 4" for the Ammons recording, which conflicts with the discography (not used).

### 856. Fever
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Little Willie John (**first, earliest-known**) | | 1956-03-01 | Wikipedia https://en.wikipedia.org/wiki/Fever_(Little_Willie_John_song) (reportedly persuaded by Henry Glover) | King 4935 (Apr 1956) | *Fever* | ~2:40 | R&B |
| Peggy Lee | Jack Marshall (cond.) | 1958-05-19, Capitol, Hollywood | Wikipedia song article | Capitol single (Jun 1958) | *Things Are Swingin'* (reissue bonus) / compilations | ~3:20 | Vocal jazz |
| Sam Butera & The Witnesses | | 1958-10-06 (written 6.10.1958 in a Radio Swiss Jazz search snippet; day/month order assumed European) | Radio Swiss Jazz database (search snippet; page URL not identified) | | *The King of Jumpin' Swing* (check before matching) | | Jump / swing |
| Elvis Presley | | 1960-04-03 | Wikipedia song article | *Elvis Is Back!* (released 1960-04-08) | same | | Pop / R&B |
| James Brown | | 1967-01-25 to 1967-05 (album range, 1967 sessions; no per-track date) | Wikipedia https://en.wikipedia.org/wiki/Cold_Sweat_(album) | King 1020 (Aug 1967) | *Cold Sweat* | 3:04 | Soul / funk |
| Madonna | | 1992-08-15, Soundworks, New York | Wikipedia song article | *Erotica* (1992); single 1993-03-22 | *Erotica* | | Pop |
| Othella Dallas (Köln) | | 1995 (year only; RSJ snippet) | Radio Swiss Jazz snippet (page URL not identified) | | *Fever for Bluesy Jazz* (check before matching) | | Blues-jazz vocal |
| Ray Charles & Natalie Cole | | 2003-06 to 2004-03 (whole album range; no per-track date) | Wikipedia https://en.wikipedia.org/wiki/Genius_Loves_Company | Concord (2004-08-31) | *Genius Loves Company* | 3:30 | Vocal duet |
| Sarah Vaughan | | | | | *Fever* | | Vocal (date not found; not counted) |
| Jimmy Smith & Kenny Burrell | | | | | *Cool Talkin' Verve* | | Organ (date not found; not counted) |
| Shirley Horn | | | | | *But Beautiful* (per a search result; date not found) | | Vocal jazz (not counted) |
Dated candidates: 8 (several are pop/soul; jazz-leaning: Lee, Butera, Dallas, Charles/Cole)
- **Challenge check:** Wikipedia: Little Willie John's 1956-03-01 recording is the earliest known (issued King 4935 in April 1956). No earlier version found. Last 92k characters of the long Wikipedia article not read.

### 857. Blame It on My Youth
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Freddy Martin Orch., Terry Shand (**first, earliest found**; partly confirmed) | | 1934-10-25 | SecondHandSongs snippet (search result; bot-check site): https://secondhandsongs.com/artist/3546?sort=date | | | | Dance band |
| Jan Garber Orch., Lee Bennett vocal | Lee Bennett voc | 1934-11-12 (DAHR matrix BS-85012 per search summary; earlier notes had 11-12 / 11-28) | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200018095 (search result; not fetched) | Victor (1935 per Wikipedia) | | | Dance band |
| Dorsey Brothers Orch., Bob Crosby vocal | Bob Crosby voc | 1934-11-15 (Wikipedia; earlier snippet said 12-1934) | Wikipedia https://en.wikipedia.org/wiki/Blame_It_on_My_Youth | Decca 320 | | | Dance band |
| Nat King Cole | John Collins g, Charlie Harris b, Lee Young d, Juan Tizol tb (credited on this track) | 1956-08 to 1956-09, Capitol Studios, Hollywood (album range) | Wikipedia https://en.wikipedia.org/wiki/After_Midnight_(Nat_King_Cole_album) | Capitol W-782 (1957) | *After Midnight* | 4:06 | Vocal jazz |
| Frank Sinatra, Nelson Riddle arr. | Hollywood String Quartet (Felix Slatkin vn, Paul Shure vn, Alvin Dinkin va, Eleanor Aller vc) | 1956 (year only: song article says 05-04, album article lists sessions 03-08, 04-04/05, 11-01; conflict) | Wikipedia https://en.wikipedia.org/wiki/Close_to_You_(Frank_Sinatra_album) ; song article | Capitol (1957-01-22) | *Close to You and More* | 2:58 | Vocal |
| Keith Jarrett Trio (live, Town Hall) | Gary Peacock b, Jack DeJohnette d | 1990-04-21, Town Hall, New York | Wikipedia https://en.wikipedia.org/wiki/The_Cure_(Keith_Jarrett_album) | ECM 1440 (Oct 1991) | *The Cure* | 8:16 | Piano trio / live |
| Holly Cole Trio | Aaron Davis p, David Piltch b, Howard Levy harm | released 1993 (session date not found) | Wikipedia https://en.wikipedia.org/wiki/Don%27t_Smoke_in_Bed | Alert (Canada, 1993) | *Don't Smoke in Bed* | | Contemporary vocal |
| Brad Mehldau Trio | Larry Grenadier b, Jorge Rossy d | 1996-09-04/05, Mad Hatter Studios, Los Angeles | Wikipedia https://en.wikipedia.org/wiki/The_Art_of_the_Trio_Volume_One | Warner Bros. (1997-01-28) | *The Art of the Trio Volume One* | 6:17 | Post-bop piano trio |
Dated candidates: 8 (Sinatra: year only because Wikipedia pages disagree; Holly Cole: release year)
- **Not on album:** Keith Jarrett *Standards Vol. 2* (1983) does not contain this tune (Wikipedia track list), so the JS/Wikipedia-mirror claim of a 1983 Jarrett version is wrong; his version is on *The Cure* (1990).
- **Challenge check:** Wikipedia lists the Dorsey Brothers (1934-11-15) as the earliest listed; Martin (SecondHandSongs snippet, 1934-10-25) remains earliest found. Not verified on a primary page; whether Martin's record was issued at the time is not confirmed.

### 858. Ow!
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Dizzy Gillespie Orch. (**first, earliest-known**) | | 1947-08-22, New York | DAHR D7VB-1542 | Victor 20-2480 | Gillespie big-band Victor collections | ~3:00 | Big-band bebop |
| Sonny Clark Trio (live, Mocambo Club, Oakland) | Jerry Good b, Al Randall d | 1955-01-13 | Jazz Music Archives / AllMusic (search summary): https://jazzmusicarchives.com/album/sonny-clark/oakland-1955(live) ; https://www.allmusic.com/album/mw0000648460 | Uptown (1995; unissued until then) | *Oakland, 1955* | | Bebop / live |
| Clark Terry with Paul Gonsalves | Paul Gonsalves ts, Raymond Fol p, Jimmy Woode b, Sam Woodyard d (Decca LP credits differ on the drummer) | 1959-10, Paris (month only) | AllMusic / Storyville listing (search summary): https://storyvillerecords.com/?p=708 | Decca (*Clark Terry and His Orchestra Featuring Paul Gonsalves*, per search results; compilation *Masters of Jazz: Clark Terry*, 7:25) | *Clark Terry and His Orchestra Featuring Paul Gonsalves* (check before matching) | 7:25 | Mainstream |
| Coleman Hawkins | | | | | *Supreme* | | Mainstream (date not found; not counted) |
| Clark Terry | | | | | *OW (Live)* (1996 live CD per snippet; date not found) | | Mainstream (not counted) |
| Bob Cooper–Conte Candoli Quintet | | | | | same | | West Coast (date not found; not counted) |
Also on JazzStandards.com "Listen and Compare" without dates: Junior Mance, Emil Richards, Joe Temperley, Spike Robinson, Ella Fitzgerald ("Ow (Introduction...)").
Dated candidates: 3 (fewer than 8: JazzStandards.com page lists no albums or years; Wikipedia's Ow! (composition) article is actually a Gillespie works list with no dates; 3 searches found dates only for these)
- **Challenge check:** no earlier recording than Gillespie 1947-08-22 found; the Victor 78 was issued at the time.

### 859. Dexterity
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Charlie Parker Quintet (**first, earliest-known**) | Miles Davis, Duke Jordan, Tommy Potter, Max Roach | 1947-10-28, WOR Studios, NY | Wikipedia, jazzdisco.org; allsolos.com https://www.allsolos.com/tune/670/dexterity | Dial | Parker Dial collections | ~3:00 (3:01 per box-set track list) | Bebop |
| Charlie Parker (live, Waukegan) | | 1947-12 (month only) | themusicofmiles.com (partial) | | | | Bebop live (unissued at the time) |
| Paul Chambers Quartet | Kenny Drew p, John Coltrane ts, Philly Joe Jones d | 1956-03-01 or 1956-03-02, Western Recorders, Los Angeles (sources say "1 or 2") | Wikipedia https://en.wikipedia.org/wiki/Chambers%27_Music | Jazz West JWLP 7 (Sep 1956) | *Chambers' Music* | 6:46 | Hard bop |
| Art Ensemble of Chicago | Lester Bowie tp, Joseph Jarman, Roscoe Mitchell reeds, Malachi Favors b | 1969-08-12, Studio Saravah, Paris | Wikipedia https://en.wikipedia.org/wiki/Message_to_Our_Folks | BYG Actuel (1969) | *Message to Our Folks* | 4:05 | Avant-garde |
| Barry Harris (*Magnificent!*) | | 1969-11-25, RCA Studios, New York (single aggregator snippet; verify) | search snippet (database page not identified) | Prestige | *Magnificent!* (check before matching) | 4:27 | Bebop piano |
| Kenny Barron Quartet | Victor Lewis d (bassist for this track not credited) | 1986-02-17, Van Gelder Studio | Wikipedia https://en.wikipedia.org/wiki/What_If%3F_(Kenny_Barron_album) | Enja 5013 (1986) | *What If?* | 3:57 | Post-bop |
| Roy Hargrove | Christian McBride b, Stephen Scott p | 1995-04-12/14, Effanel Music Studio, New York | Wikipedia https://en.wikipedia.org/wiki/Parker%27s_Mood_(album) | Verve (1995) | *Parker's Mood* | 5:00 | Contemporary / hard bop |
| Yusef Lateef (UpFront release), Alex Riel (*Riel Atin'*) | | | | | | | (dates not found; not counted) |
Dated candidates: 7 (fewer than 8: Wikipedia's Dexterity article and JazzStandards.com/allsolos pages list few dated versions; Lateef and Riel undated)
- **Challenge check:** No earlier recording than the Dial 1947-10-28 session found; one track list labelling "Bongo Beep (a.k.a. Dexterity)" with 1947-12-17 appears to be a labeling error (search summary only). The Waukegan live item is unissued at the time and is not a first recording.

### 860. The Man That Got Away
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Judy Garland (**first, earliest-known; film pre-recording, see note**) | Ray Heindorf cond., Skip Martin arr. | 1953-09-04, Warner Bros. sound stage | Wikipedia https://en.wikipedia.org/wiki/The_Man_That_Got_Away (four takes, two hours; film shot 1953-10-20 after) | Columbia single (Jun 1954); soundtrack LP *A Star Is Born* | *A Star Is Born* | ~3:39–4:00 | Film / torch |
| Shirley Bassey | | released 1959 (session date not found) | Wikipedia song article | *The Fabulous Shirley Bassey* (1959) | same | | Vocal |
| Oscar Peterson Trio | Ray Brown b, Ed Thigpen d (per search result; not read on a page) | 1959-07-14 to 1959-08-09, Universal Recorders, Chicago (album range; snippet) | Wikipedia https://en.wikipedia.org/wiki/Oscar_Peterson_Plays_the_Harold_Arlen_Songbook (search result) | Verve MGVS 6091 (1959 or May 1960; sources differ) | *Oscar Peterson Plays the Harold Arlen Song Book* | | Piano trio |
| Cal Tjader (Clare Fischer arr.) | Cal Tjader vib, Buddy Motsinger p, Red Mitchell b, Johnny Rae d, strings, harp; Clare Fischer arr./cond. | 1960-06-01/02 | Wikipedia https://en.wikipedia.org/wiki/Cal_Tjader_Plays_Harold_Arlen | Fantasy 3330/8072 (Feb 1962) | *Cal Tjader Plays Harold Arlen* | 3:58 | Cool / Latin vibes |
| Ella Fitzgerald, Billy May Orch. | Billy May arr./cond., Benny Carter as, Plas Johnson ts, Paul Smith p, John Collins g, Joe Mondragon b, Alvin Stoller d, Emil Richards vib | 1960-08-01 to 1961 (five sessions; Wikipedia gives end date 1961-01-14 in the infobox and 1961-07-14 in the text; no per-track date) | Wikipedia https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_the_Harold_Arlen_Song_Book | Verve MG V-4046-2 (1961) | *Ella Fitzgerald Sings the Harold Arlen Song Book* | 5:21 | Vocal jazz |
| Julie London | | released 1963 (*Love on the Rocks*; session date not found) | Wikipedia song article | Liberty (1963) | *Love on the Rocks* (check before matching) | | Vocal |
| Cher | | released 1973 (*Bittersweet White Light*; session date not found) | Wikipedia song article | | *Bittersweet White Light* | | Pop |
| Rufus Wainwright (live, Carnegie Hall) | | released 2007 (session date not found) | Wikipedia song article | | *Rufus Does Judy at Carnegie Hall* | | Pop / theatre (live) |
| Coleman Hawkins | | | | | *On Broadway* | | Mainstream (date not found; not counted) |
Dated candidates: 8 (counting 4 release-year rows: Bassey, London, Cher, Wainwright)
- **Doubtful first recording (film pre-recording):** Garland's 1953-09-04 take was a pre-recording for the film *A Star Is Born*; Wikipedia says the Columbia single came out June 1954 (nine months later, with the film's release, as the issued soundtrack version). Under the rule that film pre-recordings issued only later do not count, check whether this should still count as "issued at the time" (it was issued with the film, not as an earlier separate record). No other earlier version found. Frank Sinatra's Capitol single "The Gal That Got Away" is undated in the sources read.

## Spotify matching
Done 2026-11-21 with `tracks:search` (104 queries in `.matching/match/841-860/queries.txt`, 7 more in `queries2.txt`; no rate limit; two ETIMEDOUT retries) and `tracks:verify`. Total 76 recordings. First recordings on Spotify: 15 of 20 (not on Spotify or not found: #843, #844, #849, #855, #857).

**Applied research challenges.** #852 first recording is now Benny Goodman (Martha Tilton), 1937-12-02, Victor 25727 (DAHR matrix BS-017452, snippet), `year` 1937. #853 is now Eddie "Lockjaw" Davis Big Band, issued as "The Stolen Moment", 1960-09-20, Prestige PR 7206 (Wikipedia), `year` 1960. #855 is now Gene Ammons & His Sextet, Mercury 8048, matrix 849-1, 1947-06-19 (jazzdisco.org). #860 Garland's 1953-09-04 film pre-recording was issued as a Columbia single in June 1954 and stays the first. #847 stays Peggy Lee 1979; Patti Brooks's undated *Agatha* film vocal is noted as a possible earlier version. #844 (undated Fio Rito) and #857 (unverified Martin snippet) unchanged.

- **841** (5): cast album (Spotify My Fair Lady, 3:29, first); Sinatra *Come Dance with Me!* (2:40; day from an RSJ snippet); Baker *Lerner & Loewe* (3:42); Ella *Sings Broadway* (2:27); Manne *My Fair Lady* (3:00). Left out: Billy Taylor, Peggy Lee, L'Etienne (release-year or snippet only).
- **842** (4): Ella *Rodgers & Hart* (3:23, first); Dearie (compilation *My Funny Valentine: The Rodgers and Hart Songbook*, 2:27, length matches; doubtful); Pace *Introduces Johnny Pace* (2:41); Konitz *You and Lee* (4:50). Left out: Woody Herman (only a "Jazz for Lovers" compilation), Chico Hamilton (not found), later release-year rows.
- **843** (3): Murray/Stanley (compilation, 3:00, DAHR snippet date); Roy Fox/Bowlly (compilation, 2:54); Red Nichols 1928 (Brunswick 3854 per title; year only). First (Isham Jones 1924) not matched: only later or undated compilations. Left out: Whiteman (A to Z Collection, take issue unclear), Boswell, Starr (1963 album), Armstrong (medley only).
- **844** (3): Dave Harman (compilation, 3:30); Brown/Roach (4:14; Wikipedia credits the track to Powell, Morrow and Roach, Spotify credits the quintet; doubtful); Armstrong *Louis and the Angels* (3:05). First (Coakley) and Mayhew not found.
- **845** (2): Hot Five (*Complete Hot Five and Hot Seven* Vol. 3, 3:11, first); Pasadena (6:35). Left out: Hines 1928 solos (two takes on the same compilation, OKeh vs QRS not distinguishable), Hines 1961 and 1970 remakes (not found).
- **846** (6): Macdonough/Stevenson (single, 2:18, first; Spotify date 1908-01-15 is wrong; doubtful which take); Waters (title carries 08-10-31); Boswell (Classics-style series, 3:15); Jerry Gray (1949-1951 series, 3:02); Hawkins/Webster (4:48); Brubeck/Rushing (2:09). Gillham not found.
- **847** (4): Lee (2002 reissue of the album, 3:55, first); Williams (3:47); Horn (5:20 vs 4:44 on Wikipedia; doubtful); Bennett (4:25).
- **848** (6): Haymes (compilation *You'll Never Know*, 2:45, first; doubtful); Sinatra (2:57); Peterson (2:36); Ella (2:22); Sinatra/Basie (3:21; show unidentified); Pizzarelli (3:59).
- **849** (2): Moten 1928 remake (*Moten Blues 1928-1929*, 2:32; doubtful); Basie 1947 (*Basie's Basement*, 2:49; doubtful). The 1924 OKeh first recording could not be told apart from the 1928 one among the Moten hits; not matched.
- **850** (3): Machín "Tabú" (compilation, 2:37, first; SecondHandSongs snippet); Kenton (*Chronological Classics 1940-1944*, 3:03); Lateef *Other Sounds* (9:12). Left out: Cugat (several remakes, no way to tell 1935), Arnaz (not found).
- **851** (3): Miles Davis All Stars (*On Savoy*, 2:24, first; take not identifiable); Clark *Cool Struttin'* (8:16); Lovano (5:11). Russell not found.
- **852** (4): Goodman (compilation, 3:11, first); Shep Fields (3:06); Bailey/Norvo (2:47); Dorsey (Bluebird chronological, 3:11). Left out: Sullivan and Armstrong (no source page with the date in the notes).
- **853** (6): Davis "The Stolen Moment" (7:54, first); Nelson (8:45); J.J. Johnson (5:51); Mann (9:35); Ervin (5:01; Wikipedia 4:59, 1966-12-16); Jamal (6:32). Burrell not found.
- **854** (3): Warwick (2:58, first); Turrentine (5:57); Benson (3:26). Left out: Getz (date only from an unlinked MusicBrainz snippet), Isaac Hayes (not jazz).
- **855** (4): Ammons Savoy (3:06; sole-source date, doubtful); Hampton (*Legendary Decca Recordings*, 3:05); King Pleasure (3:15; date from a blog); Smith/Turrentine (7:36). The new first recording (Ammons, Mercury, 1947-06-19) was searched twice and not found on Spotify.
- **856** (4): Little Willie John (2:43, first); Peggy Lee (3:19); Elvis (3:35); James Brown (3:04, year only). Left out: Butera (only a medley and a 1959 film version), Ray Charles/Natalie Cole (range of sessions).
- **857** (4): Cole (4:12, year only); Sinatra (2:58, year only); Jarrett (8:16); Mehldau (6:17). First (Martin) not found; Garber and Dorsey Brothers not matched (Garber only on a 1923-51 compilation).
- **858** (2): Gillespie (*Complete RCA Victor Recordings*, 2:56, first); Sonny Clark Trio live (6:03; album title differs from the 1995 release; doubtful). Clark Terry not found.
- **859** (5): Parker (*Master Takes*, 2:58, first); Chambers (6:46); AEC (4:01); Barron (3:57); Hargrove (5:00). Barry Harris left out (no source URL).
- **860** (3): Garland (soundtrack album, 4:20, first); Peterson (2:39, year only); Tjader (4:01). Ella (date range spans two years) left out.

**KNOWN_OK entries needed (title or artist words differ):** `nobodys-sweetheart-now--roy-fox-al-bowlly-1931` (Spotify title lacks "Now"); `nobodys-sweetheart-now--red-nichols-1928` (garbled compilation title); `taboo--cuarteto-machin-1934` (Spanish title "Tabu"); `stolen-moments--eddie-lockjaw-davis-1960` (issued as "The Stolen Moment"); `ow--dizzy-gillespie-1947` and `ow--sonny-clark-trio-1955` (punctuation: "Ow!"/"Ow").
