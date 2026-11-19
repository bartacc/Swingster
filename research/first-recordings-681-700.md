# Research notes: first recordings and recording dates (#681–#700, LIGHT tier)

These notes record how each tune in [`src/data/songs-681-700.ts`](../src/data/songs-681-700.ts) got its first recording and candidate versions. Written in November 2026.

**Status:** Spotify matching done on 2026-11-19 (see "Spotify matching" at the end). The tables below are the input that was used.

## Method

- Credits: JazzStandards.com stub pages (local page text), checked against Wikipedia.
- Dates: Wikipedia song and album articles, UCSB DAHR matrix pages and discography pages seen through web-search snippets (DAHR direct fetches were not made), billieholiday.be, castalbums.org. None of these tunes has a ClassicJazzStandards.com page.
- `earliest-known` = earliest dated recording found; `documented` only where a source says it was the first.
- Dates are session dates, not release dates. Several cells below say “year only” where no session date was found. Items marked “via search” were read in a search-result summary, not on the page itself, so are partly confirmed.
- Performer, personnel, album and length cells are blank unless a source I read gave them. “Likely Spotify album” entries that merely repeat the JazzStandards.com “Listen and Compare” album name are marked “JS list”.
- Rank 700’s Wikipedia article was not found; #686 and #692 also lack Wikipedia pages at the URLs tried.
- Extended research (November 2026): sources read were Wikipedia album and song articles (fetched directly), jazzdisco.org (Sonny Rollins discography), plosin.com Miles Ahead Bird sessions (Charlie Parker), and web-search snippets of UCSB DAHR, All About Jazz, AllMusic, Jazz Music Archives, billieholiday.be, Mosaic, 45worlds, SecondHandSongs, Radio Swiss Jazz and library catalogs (marked “snippet”). UCSB DAHR answered HTTP 403 on direct fetches (not retried); several guessed Wikipedia album titles returned 404 and were looked up by search instead. Two page addresses on jazzdisco.org (Louis Armstrong 1930s) were guessed in error and returned 404. No page asked for any action. Session dates are given as day, range or year as the sources agree; “date unconfirmed” marks year-only or conflicting cases. Not every tune could reach 8 dated rows, and the “12-15 versions tried” target was not met for every tune because of a usage-limit interruption and slow per-version lookups.

## Per-song findings

### 681. Strange Fruit — `earliest-known`
- **First recording:** Billie Holiday (Commodore), **1939-04-20**. Holiday’s Commodore session is the version usually cited as the first recording, but no source I read states it outright. Her label Columbia declined the song, so she recorded it for the small Commodore label, with Vocalion handling distribution. She recorded it again for Commodore in 1944.
- Earliest dated recording: Billie Holiday, Commodore, 1939-04-20 (Wikipedia; a web search summary of Wikipedia/Britannica-type pages gives the same date and names Frank Newton, trumpet, and Sonny White, piano). Café Society performances in early 1939 came first but are not recordings. Not checked: any earlier recording by another singer; Meeropol’s own performances.

### 682. Lazy River — `earliest-known`
- **First recording:** Hoagy Carmichael and His Orchestra (Victor), **1930-11-20**. The UCSB DAHR lists Victor matrix BVE-64365, “Lazy river”, by the Hoagy Carmichael Orchestra with a first recording date of 1930-11-20. The year field of 1931 is the publication year. A jazz.com page claims a Fats Waller recording came a day earlier; I could not confirm that, so it is not used. No source I read says outright that this was the first recording.
- Earliest: Hoagy Carmichael Orchestra, Victor BVE-64365, 1930-11-20 (DAHR, seen via search snippet; the DAHR page itself was not fetched). Armstrong’s OKeh session was 1931-11-03, Chicago. Not checked: Fats Waller claim (jazz.com), Mildred Bailey’s recording.

### 683. Once I Loved — `earliest-known`
- **First recording:** Agostinho dos Santos (as “O Amor em Paz”), **1960**. Wikipedia names Agostinho dos Santos’s 1960 recording as the first, giving the year only. The Portuguese original is “O Amor em Paz”. I could not find a session date. This predates JazzStandards.com’s year of 1963 because the English-lyric version came later.
- Earliest: Agostinho dos Santos, 1960, year only (Wikipedia). Later dated sessions from Wikipedia album articles. Not checked: the exact date of the dos Santos record.

### 684. Moon River — `earliest-known` (confirmed in sweep)
- **First recording:** Henry Mancini and His Orchestra (RCA Victor), **1960-12-08**. Wikipedia dates the instrumental album version by Mancini’s orchestra to 8 December 1960. Audrey Hepburn’s film vocal (also 1960-61) has no session date in the sources I read, so it may be earlier. No source states which was first.
- Earliest dated: Mancini orchestra, 1960-12-08 (Wikipedia). Hepburn’s soundtrack vocal undated in what I read (its album release was 1993). Jazz dates come from one database seen via a search summary, so they are unconfirmed. Not checked: Hepburn’s session; Andy Williams (first recorded 1962, per Wikipedia).
- **Sweep:** confirmed Mancini 1960-12-08 (Wikipedia: album version “recorded … on December 8, 1960”). Hepburn’s film vocal: no session date found in Wikipedia or search results (first issued 1993); Jerry Butler 1961. Wikipedia does not say which was recorded first, so the entry stays as is.

### 685. Meditation — `earliest-known`
- **First recording:** Maysa (as “Meditação”), **1959**. Wikipedia names Maysa’s 1959 album Maysa é Maysa... é Maysa, é Maysa! as the first recording, year only. Recorded under the Portuguese title “Meditação”. No session date found. This predates JazzStandards.com’s 1962 year, which is when the English-lyric version came out.
- Earliest: Maysa, 1959, year only (Wikipedia). Not checked: exact date of Maysa’s record; Wikipedia’s year for Dexter Gordon (1969).

### 686. I’m Crazy ’Bout My Baby — `earliest-known`
- **First recording:** Cab Calloway and His Orchestra, **1931-03-09**. Earliest session date I found among the 1931 DAHR entries (listed on the DAHR Alex Hill page, seen via search snippet). Fats Waller’s Columbia W151417 recording is dated March 12-13, 1931 only by a fan blog, and the DAHR date was not seen; Alex Hill’s own earliest session was not checked. No source calls any version the first.
- **Extended research (Nov 2026): earlier recording found.** UCSB DAHR Columbia matrix W151396, Ted Lewis and His Band, is dated 1931-03-05 (search snippet; direct DAHR fetch refused with 403), four days before Cab Calloway (1931-03-09). The catalog first recording should be updated to Ted Lewis 1931-03-05 if confirmed. Waller’s Columbia W151417 is dated 1931-03-13 on DAHR (snippet). Wikipedia article not found at the URL tried. All dates from DAHR entries seen as search snippets. Earliest found: Cab Calloway 1931-03-09. Waller’s Columbia version (March 12-13, per blog) and Alex Hill’s own records not confirmed against DAHR.

### 687. Do You Know What It Means to Miss New Orleans — `earliest-known`
- **First recording:** Louis Armstrong and Billie Holiday (soundtrack for New Orleans), **1946-09**. Billie Holiday’s discography site (billieholiday.be) lists the film takes at Hal Roach Studios, Culver City, on 1946-09-11 and 1946-09-30, so only the month is given. Armstrong’s Dixieland Seven recorded it in October or December 1946 (sources disagree). Marilyn Maxwell sang it on radio on 1947-04-17 (a broadcast, not a recording session).
- Earliest: Armstrong/Holiday film takes, September 1946 (billieholiday.be, seen via search results). Armstrong with the Dixieland Seven: October 1946 per a blog, December 1946 on RCA Victor per SecondHandSongs listing; conflicting, so not used for precise date. Not checked: DAHR or Decca listings.

### 688. Lost in the Stars — `documented` (changed in sweep: was earliest-known)
- **First recording:** Lotte Lenya, **1943**. Wikipedia (as relayed by search) and SecondHandSongs describe Lenya’s 1943 recording as the first, which would predate the 1949 show; I did not read either page directly, so the label stays earliest-known. No session date found. It predates the 1949 year because JazzStandards.com dates the tune to the Broadway show. The Broadway cast album with Todd Duncan was recorded for Decca on 1949-11-07 (castalbums.org).
- Facts drawn from search results (Wikipedia musical page, castalbums.org) rather than full page reads. Earliest: Lotte Lenya 1943 (year only; claim not verified directly). Cast album 1949-11-07 per castalbums.org.
- **Sweep:** Read Wikipedia directly: Lenya “became the first to record the song … in 1943”. KWF discography: Bost BA8, recorded 1943, contents begin “Lost in the Stars”. Upgraded to documented, year only.

### 689. It’s Magic — `earliest-known` (changed in sweep: was null)
- **First recording: none dated.**
- No dated recording found. Wikipedia lists Doris Day (Columbia 38188) with a 1947 release year, which looks too early given the 1948 film and chart peak, and gives no session date, so firstRecording is null. Not checked: DAHR/Columbia session date for Day (probably early 1948).
- **Sweep:** 45worlds snippet: “Recorded New York, NY, November 12, 1947”, Columbia 38188, released 26 Apr 1948; Presto: Nov 1947, George Siravo Orch. DAHR: Martin D7VB-2117 1947-11-19; Haymes L 4712 1947-12-21.

### 690. How Come You Do Me Like You Do — `earliest-known`
- **First recording:** Marion Harris (Brunswick, with Phil Ohman), **1924-03-28**. UCSB DAHR lists Brunswick matrix 12757-12759 (issued on Brunswick 2610) dated 1924-03-28, credited to Gene Austin and Roy Bergere. Viola McCoy’s Plaza version is dated May 1924. Not checked: whether Gene Austin himself recorded it earlier.
- Earliest: Marion Harris, 1924-03-28 (DAHR, via search snippet). Fletcher Henderson with Armstrong: 1924-11-17 per a discography page (Banner 1445), personnel for this title not verified. Not checked: Gene Austin’s own session.

### 691. Doxy — `earliest-known`
- **First recording:** Miles Davis with Sonny Rollins (Prestige), **1954-06-29**. Wikipedia’s Bags’ Groove article lists “Doxy” among the tracks recorded on 29 June 1954 (Davis, Rollins, Horace Silver, Percy Heath, Kenny Clarke), first issued on the 10-inch LP Miles Davis with Sonny Rollins. No source states that it was the tune’s first recording; I did not look for an earlier Rollins date.
- Earliest: Miles Davis/Rollins, 1954-06-29 (Wikipedia: Bags’ Groove). Saxophone Colossus (1956) does not contain Doxy. Rollins’s own versions are not dated in what I read.

### 692. Stuffy — `earliest-known`
- **First recording:** Coleman Hawkins and His Orchestra (Capitol), **1945-02**. A library catalog record gives Hollywood, 23 February 1945; a reissue summary says the Capitol sessions were in February and March 1945, so only the month is used. Issued on Capitol 15254. Not checked: any earlier version; no Wikipedia page was found.
- Earliest: Coleman Hawkins, Hollywood, 1945-02-23 per a German library record, February/March per a reissue summary. Facts are thin; no CJS or Wikipedia page was found. Not checked: personnel for this specific title.

### 693. Serenade in Blue — `earliest-known`
- **First recording:** Glenn Miller and His Orchestra (Ray Eberle and the Modernaires), **1942-05-20**. Wikipedia gives Chicago, 20 May 1942, RCA Victor 27935-A; DAHR lists the matching Victor matrix PBS-072284 (date not seen). The film premiered in 1942; no source calls this the first recording.
- Earliest: Glenn Miller, 1942-05-20 (Wikipedia). Other dated: Eckstine 1947-04-21 (Wikipedia list), Erroll Garner 1950-05-12 (search result). Mingus Bohemia date conflicts between 1955 and 1956 in sources; not used as exact.

### 694. Dindi — `earliest-known` (changed in review: "first to record it in Portuguese" is not an explicit first-recording claim)
- **First recording:** Sylvia Telles (Portuguese version), **1959**. Wikipedia says Telles was the first singer to record the song in Portuguese; only the year (1959) is given. English-lyric versions by Jobim and Astrud Gilberto followed in 1965, the year JazzStandards.com gives, so the 1959 date predates it. No session date found.
- Wikipedia: Telles “was the first singer to record this song in Portuguese”, 1959 (year only), so labelled documented for the Portuguese-language first. Not checked: session date; whether an instrumental preceded it.

### 695. Day by Day — `earliest-known`
- **First recording:** Frank Sinatra (Columbia, Axel Stordahl), **1945-08-22**. A Wikipedia-derived page and a Columbia box-set listing give 22 August 1945, released January 1946. The Wikipedia text itself says only “1946” for Sinatra. A live radio performance on 1945-12-12 also exists. Not checked: other 1945 studio versions.
- Earliest: Sinatra 1945-08-22 (search summary of a Wikipedia-derived page and a Columbia box-set listing; not read directly). Wikipedia itself shows 1946 and says it is a stub; Johnny Long 1946 radio transcription.

### 696. Tuxedo Junction — `earliest-known`
- **First recording:** Erskine Hawkins and His Orchestra (Bluebird), **1939-07-18**. UCSB DAHR lists Victor matrix BS-038421 dated 1939-07-18, New York, issued as Bluebird B-10409 (released 1939-09-11). Wikipedia says RCA released it in 1939. No source calls it the first recording, and JazzStandards.com lists the year as 1940.
- Earliest: Erskine Hawkins, 1939-07-18 (DAHR). Glenn Miller 1940-02-05 (Wikipedia). Tommy Dorsey “1940 Air Check” and Bob Crosby Camel Caravan broadcasts are undated here.

### 697. Please Be Kind — `earliest-known`
- **First recording:** Mildred Bailey (Brunswick), **1938-02-10**. Wikipedia lists Mildred Bailey’s Brunswick 8088, recorded 1938-02-10, as the earliest dated recording; it does not call it the first. Maxine Sullivan followed on 1938-03-01.
- All dates from the Wikipedia article. Not checked: other 1938 band versions (Red Norvo, Bob Crosby) for earlier sessions.

### 698. The Look of Love — `earliest-known`
- **First recording:** Dusty Springfield (Casino Royale soundtrack), **1967-01**. Wikipedia’s song article gives a 29 January 1967 recording at Philips Studios, London, and the album article says January 1967, so only the month is used. A search result claims Stan Getz recorded an instrumental in December 1966; I could not verify this.
- **Extended research (Nov 2026): earlier recording found.** Wikipedia’s song article calls Stan Getz’s instrumental the first recording, and the album article (What the World Needs Now: Stan Getz Plays Burt Bacharach and Hal David) dates “The Look of Love” to 1966-12-02 at Van Gelder Studio (Getz ts, Herbie Hancock p, Jim Hall g, Ron Carter b, Grady Tate d; Claus Ogerman arr.), before Springfield’s 1967-01-29. The catalog first recording should be updated to Getz, 1966-12-02.
- Earliest: Dusty Springfield, January 1967 (Wikipedia, via search summary). Getz December 1966 claim unverified. Not checked: Sergio Mendes & Brasil ’66 (1967), Grover Washington, Diana Krall (2001 album per JS list) dates.

### 699. Moose the Mooche — `earliest-known`
- **First recording:** Charlie Parker’s Septet (Dial), **1946-03-28**. Wikipedia gives 28 March 1946, Los Angeles, for Dial Records. Not checked: whether any source calls it explicitly the first, or an earlier broadcast.
- Earliest: Parker, Dial, 1946-03-28 (Wikipedia). No other recording dates found; JS list covers later albums without dates.

### 700. Allen’s Alley — `earliest-known`
- **First recording:** Coleman Hawkins’s 52nd Street All Stars (RCA Victor), **1946-02**. A discography listing gives 27 February 1946 and a JazzWax piece also says February 1946, so only the month is used. The session, arranged by Leonard Feather, was credited “Allen’s Alley”, though Best titled it “Wee”. The 1946 date predates JazzStandards.com’s 1949 year (probably the year of another recording or publication). Not checked: any earlier Best recording.
- Earliest: Hawkins, February 1946 (All About Jazz/JazzWax via search, plus a discography listing with 02-27). A Charlie Parker version, issued in 1971, is undated here. JazzStandards.com dates the tune 1949.

## Pending Spotify match

### 681. Strange Fruit

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Billie Holiday | Frankie Newton tpt, Sonny White p (Newton’s Café Society band) | 1939-04-20 | Wikipedia: Strange Fruit https://en.wikipedia.org/wiki/Strange_Fruit ; billieholiday.be discography (snippet) | Commodore 526 | The Complete Commodore Recordings / Strange Fruit compilations |  | Vocal jazz; **first** (earliest-known) |
| Billie Holiday |  | 1944 (day not found) | Wikipedia: Strange Fruit | Commodore |  |  | Vocal jazz (date unconfirmed: year only) |
| Nina Simone | Nina Simone p/voc, Al Schackman g, Rudy Stevenson g, Lisle Atkinson b, Bobby Hamilton d (album credits; not assigned to this track) | 1964 / 1965 (album range; no per-track date) | Wikipedia: Pastel Blues https://en.wikipedia.org/wiki/Pastel_Blues | Philips, Pastel Blues (1965) | Pastel Blues | 3:26 | Vocal jazz / soul-jazz |
| Gene Ammons |  | 1972-10-28 / 10-30 / 11-01 (Englewood Cliffs NJ; album range from snippet) | All About Jazz (snippet) https://www.allaboutjazz.com/album/fine-and-mellow-gene-ammons ; AllMusic (snippet) | Prestige, Got My Own (PR 10058) | Fine and Mellow (Prestige CD, reissue) |  | Soul jazz / tenor (snippet) |
| Dee Dee Bridgewater | Bert van den Brink p, Hein van de Geyn b, André Ceccarelli d | 1990-07-18 (live, Montreux Jazz Festival) | Wikipedia: In Montreux https://en.wikipedia.org/wiki/In_Montreux | In Montreux (Verve) | In Montreux | 5:12 | Vocal jazz (live) |
| Cassandra Wilson | Chris Whitley resonator g, Lonnie Plaxico b, Graham Haynes cornet | 1995 (year only; some catalogs say 1995–96) | Wikipedia: New Moon Daughter https://en.wikipedia.org/wiki/New_Moon_Daughter (no date given; infobox lists studios only) | Blue Note, New Moon Daughter | New Moon Daughter | 5:33 | Contemporary vocal jazz (date unconfirmed) |
| Carmen McRae | Norman Simmons p, Mundell Lowe g, Bob Cranshaw b, Walter Perkins d (one listing; conflicts with another) | 1961-09 (days conflict: 09-19 vs 09-06) | Jazz Messengers listing; MusicBrainz (snippets); inclusion of this title not verified | Columbia, Sings Lover Man and Other Billie Holiday Classics | Sings Lover Man and Other Billie Holiday Classics |  | Vocal jazz (date unconfirmed) |
| Abbey Lincoln / Jimmy Scott / Archie Shepp |  | 1987 (Lincoln live, per a blog); others not found | kalamu.com blog (snippet) |  | Over the Rainbow (Scott); Something to Live For (Shepp, JS list) |  | Vocal / free; dates unconfirmed |

Dated candidates: 4 with exact or range dates (1939-04-20, 1972 session range, 1990-07-18, 1964-65 range) plus 1995 year-only (fewer than 8: most covers (Jimmy Scott, Shepp, Lincoln, Josh White) had no session date found in sources read).

### 682. Lazy River

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Hoagy Carmichael and His Orchestra | Tommy and Jimmy Dorsey, Joe Venuti, Red Norvo (per a blog; unverified) | 1930-11-20 | UCSB DAHR matrix BVE-64365 (search snippet) | Victor | Hoagy Sings and Plays Carmichael 1927-1939 (seen on a MusicBrainz-based listing) |  | Early jazz / pop; FIRST (earliest-known) |
| Louis Armstrong and His Orchestra |  | 1931-11-03 (Chicago) | UCSB DAHR OKeh matrix W405058 https://adp.library.ucsb.edu/index.php/matrix/refer/2000214158 | OKeh 41541 | The Big Band Recordings 1930-1932 (compilation) |  | Early jazz / swing |
| Louis Prima and His New Orleans Gang |  | 1936-02-28 | catalog listing via notebeast (snippet) https://search.notebeast.com/recording/b62cbb6c-e2b6-42cf-aa4e-ab21210111d3 |  |  |  | New Orleans swing (snippet) |
| Bob Scobey |  | 1956-03-13 / 03-16 (session range) | catalog listing (snippet) |  |  |  | Traditional / Dixieland (snippet) |
| Louis Armstrong (Decca remake) |  | 1956-12-11 (New York; a second catalog says 12-10) | UCSB DAHR Decca matrix 101149 https://adp.library.ucsb.edu/index.php/matrix/refer/2000319451 | Decca DL-4524 |  |  | Mainstream / traditional (day conflict 10 vs 11) |
| Bobby Darin |  | 1961 (year only; possible Jan 1961 NYC Atlantic session, not tied to this track) | Wikipedia: (Up A) Lazy River | Atco 45-6188 |  |  | Pop / vocal; No. 14 US |
| Sidney Bechet |  | 1940-03-28 (unverified, database snippet) | aggregated database (snippet) |  |  |  | Traditional (date unconfirmed) |

Dated candidates: 5 with a sourced exact date (Carmichael 1930-11-20, Armstrong 1931-11-03, Prima 1936-02-28, Scobey 1956 range, Armstrong 1956-12-11) (fewer than 8: JS-list jazz versions such as Bechet, Fountain, Connick had no verifiable dates in the pages found).
| Sidney Bechet, Lizzie Miles, Pete Fountain, Glenn Miller, Kenny Ball, Harry Connick Jr. |  | not found | JazzStandards.com list (albums only) |  | Portrait Of Sidney Bechet In Paris; Moans and Blues; Best Of Pete Fountain; Eleven |  | Traditional / swing / contemporary |

### 683. Once I Loved

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Agostinho dos Santos |  | 1960 (year only) | Wikipedia: Once I Loved |  |  |  | Bossa nova; FIRST (earliest-known),  |
| Cannonball Adderley with Bossa Rio Sextet | Sérgio Mendes (p), Durval Ferreira (g), Octavio Bailly Jr. (b), Dom Um Romão (d), Pedro Paulo (tpt), Paulo Moura (as) | 1962-12-10 | Wikipedia: Cannonball’s Bossa Nova | Riverside RLP 455 (July 1963) | Cannonball’s Bossa Nova |  | Bossa nova / hard bop |
| Antonio Carlos Jobim |  | 1963 (year only) | Wikipedia: Once I Loved | The Composer of Desafinado Plays | Bossa Nova For Lovers (per JazzStandards.com) |  | Bossa nova |
| Frank Sinatra with Antonio Carlos Jobim | Claus Ogerman, arr. | 1967-01-30 or 1967-02-01 (track not assigned) | Wikipedia: Francis Albert Sinatra & Antonio Carlos Jobim | Reprise | Francis Albert Sinatra & Antonio Carlos Jobim | 2:37 | Vocal / bossa nova; date partly confirmed |
| Elvin Jones |  | recorded 1969 (year only) | Wikipedia: Once I Loved | The Prime Element (released 1976) |  |  | Post-bop |
| Herbie Mann (as “Amor Em Paz (Love in Peace)”) | Herbie Mann fl, Antônio Carlos Jobim p/voc (tracks 3 and 5) and others | 1962-10-15 to 10-19 (Rio de Janeiro; album range) | Wikipedia: Do the Bossa Nova with Herbie Mann https://en.wikipedia.org/wiki/Do_the_Bossa_Nova_with_Herbie_Mann | Atlantic, Do the Bossa Nova with Herbie Mann (1963) | Do the Bossa Nova with Herbie Mann | 2:36 | Bossa nova / jazz flute |
| Wes Montgomery | Oliver Nelson arr./cond.; Herbie Hancock p, George Duvivier b, Grady Tate d, Candido Camero congas, big band | 1965-11-20 / 12-07 / 12-08 / 12-22 (album range, Van Gelder Studio) | Wikipedia: Goin’ Out of My Head https://en.wikipedia.org/wiki/Goin%27_Out_of_My_Head_(album) | Verve, Goin’ Out of My Head (1966) | Goin’ Out of My Head | 4:46 | Jazz guitar / orchestral |
| Pat Martino | Trudy Pitts org, Danny Turner fl, Mitch Fine d, Vance Anderson bongos, Abdu Johnson congas | 1967-05-01 | All About Jazz review and library catalog (search snippet) https://www.allaboutjazz.com/el-hombre-pat-martino-prestige-records-review-by-martin-gladu | Prestige, El Hombre | El Hombre | 5:46 | Soul jazz / guitar |
| Joe Henderson (as “O Amor Em Paz (Once I Loved)”) | Mike Lawrence tpt, Grachan Moncur III tbn, Kenny Barron p, Ron Carter b, Louis Hayes d (not for this track necessarily; track 7 personnel not separated) | 1967-09-27 | Wikipedia: The Kicker (Joe Henderson album) https://en.wikipedia.org/wiki/The_Kicker_(Joe_Henderson_album) | Milestone, The Kicker (issued 1991) | The Kicker | 5:35 | Post-bop |
| Gene Ammons | David Axelrod arr./cond., George Duke keys, Carol Kaye el. b and others | 1973-10-30 / 1974-02-13 (album range, Fantasy Studios, Berkeley) | Wikipedia: Brasswind https://en.wikipedia.org/wiki/Brasswind | Prestige, Brasswind (1974) | Brasswind | 6:15 | Soul jazz / funk-jazz |
| McCoy Tyner | McCoy Tyner p, Ron Carter b, Elvin Jones d | 1975-02-18 / 02-19 (Fantasy Studios, Berkeley) | Wikipedia: Trident (McCoy Tyner album) https://en.wikipedia.org/wiki/Trident_(McCoy_Tyner_album) | Milestone, Trident | Trident | 7:53 | Post-bop piano trio |
| Astrud Gilberto, Shirley Horn, Dianne Reeves |  | not found | JazzStandards.com list (albums only) |  | The Astrud Gilberto Album; Close Enough For Love; When You Know |  | Latin / vocal / contemporary |

Dated candidates: 9 with a sourced session date or session range (Cannonball 1962-12-10, Mann range, Montgomery range, Martino 1967-05-01, Henderson 1967-09-27, Sinatra 1967-01-30 or 02-01, Ammons range, Tyner 1975-02-18/19; plus first recording and Elvin Jones year-only not counted).

### 684. Moon River

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Henry Mancini and His Orchestra |  | 1960-12-08 | Wikipedia: Moon River | RCA Victor single 1961 |  |  | Film / easy listening; FIRST dated (earliest-known) |
| Art Blakey and the Jazz Messengers | Freddie Hubbard tpt, Curtis Fuller tbn, Wayne Shorter ts, Cedar Walton p, Jymie Merritt b, Art Blakey d | 1961-11-28 (Van Gelder Studio; alternate take same day) | Wikipedia: Buhaina’s Delight https://en.wikipedia.org/wiki/Buhaina%27s_Delight | Blue Note, Buhaina’s Delight (1963) | Buhaina’s Delight | 5:12 | Hard bop |
| Sonny Red (with Grant Green, Barry Harris) | Sonny Red as; Grant Green g, Barry Harris p, Jimmy Cobb d, George Tucker b (per jazzdisco/forum for the December session; Wikipedia differs) | 1961-12-14 (Plaza Sound Studios, NYC) | Jazz Music Archives and jazzdisco (search snippet) https://jazzmusicarchives.com/album/sonny-red/the-mode | Jazzland JLP 59, The Mode (1962) | The Mode / Red, Blue & Green | 6:08 | Hard bop |
| Grant Green | Sonny Clark p, Sam Jones b, Louis Hayes d | 1961-12-23 (Van Gelder Studio) | Mosaic / jazzdisco listing (snippet) https://www.mosaicrecords.com/?p=8779 | Blue Note, first issued in Japan on Gooden’s Corner (GXF-3058) | The Complete Quartets With Sonny Clark | | Hard bop / guitar |
| Vince Guaraldi Trio | Vince Guaraldi p, Monty Budwig b, Colin Bailey d | 1961-11 / 1962-02 (album sessions, KQED San Francisco; track not assigned) | Wikipedia: Jazz Impressions of Black Orpheus https://en.wikipedia.org/wiki/Jazz_Impressions_of_Black_Orpheus | Fantasy, Jazz Impressions of Black Orpheus | Cast Your Fate To The Wind: Jazz Impressions Of Black Orpheus | 5:21 | Cool / West Coast |
| Quincy Jones and His Orchestra | Clark Terry tpt, Phil Woods, Zoot Sims, Roland Kirk, Toots Thielemans, Gary Burton vib and others | 1964-02-05 / 02-06 (A&R Recording) | Wikipedia: Quincy Jones Explores the Music of Henry Mancini https://en.wikipedia.org/wiki/Quincy_Jones_Explores_the_Music_of_Henry_Mancini | Mercury, Quincy Jones Explores the Music of Henry Mancini | Quincy Jones Explores the Music of Henry Mancini | 2:31 | Big band |
| Sarah Vaughan | Quincy Jones prod.; arrangers Billy Byers, Robert Farnon, Frank Foster, Bill Holman, Bob James | 1963-10 to 1964-12 (sources conflict; Wikipedia says 1965) | ECU library catalog (snippet); Wikipedia: Sarah Vaughan Sings the Mancini Songbook | Mercury | Sarah Vaughan Sings the Mancini Songbook | 2:49 | Vocal jazz (date unconfirmed: conflict) |
| Jane Monheit, Earl Klugh, Mark Sherman, David Hazeltine |  | not found | JazzStandards.com list (albums only) |  | Surrender; Naked Guitar; Live At the Birds Eye; Manhattan Autumn |  | Contemporary |

Dated candidates: 7 with a sourced exact date or range (Mancini 1960-12-08, Blakey 1961-11-28, Sonny Red 1961-12-14, Grant Green 1961-12-23, Guaraldi range, Quincy Jones 1964-02-05/06, Jerry Butler 1961 year only not counted) (fewer than 8: remaining JS-list versions had no session dates).

### 685. Meditation

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Maysa |  | 1959 (year only) | Wikipedia: Meditation https://en.wikipedia.org/wiki/Meditation_(Ant%C3%B4nio_Carlos_Jobim_song) | Maysa é Maysa... é Maysa, é Maysa! |  |  | Brazilian vocal; **first** (earliest-known) |
| João Gilberto |  | 1960 (year only) | Wikipedia: Meditation | O Amor, o Sorriso e a Flor |  |  | Bossa nova (date unconfirmed: year only) |
| Cal Tjader | Cal Tjader vib, Laurindo Almeida g, Clare Fischer p, Freddie Schreiber b, Johnny Rae d, Milt Holland perc (tracks not separated) | 1962-03-05 / 03-07 | Wikipedia: Cal Tjader Plays the Contemporary Music of Mexico and Brazil https://en.wikipedia.org/wiki/Cal_Tjader_Plays_the_Contemporary_Music_of_Mexico_and_Brazil | Verve, Cal Tjader Plays the Contemporary Music of Mexico and Brazil | Cal Tjader Plays the Contemporary Music of Mexico and Brazil | 3:32 | Latin jazz |
| Charlie Byrd | Charlie Byrd g, Keter Betts b, Bill Reichenbach d, orchestra cond. Walter Raim | 1962-04 / 1962-10 (album sessions, Plaza Sound, NYC; track not assigned) | Wikipedia: Bossa Nova Pelos Passaros https://en.wikipedia.org/wiki/Bossa_Nova_Pelos_Passaros | Riverside, Bossa Nova Pelos Passaros | Bossa Nova Pelos Passaros | 3:12 | Bossa nova guitar |
| Frank Sinatra with Antonio Carlos Jobim | Claus Ogerman, arr. | 1967-01-30 or 1967-02-01 (track not assigned) | Wikipedia: Francis Albert Sinatra & Antonio Carlos Jobim | Reprise | Francis Albert Sinatra & Antonio Carlos Jobim | 2:51 | Vocal / bossa nova |
| Dexter Gordon | Dexter Gordon ts, Barry Harris p, Buster Williams b, Albert Heath d | 1969-04-02 / 04-04 (New York) | Wikipedia: More Power! https://en.wikipedia.org/wiki/More_Power! | Prestige, More Power! | More Power! | 8:27 | Hard bop / post-bop |
| Joe Pass | Joe Pass g, Eberhard Weber b, Kenny Clare d | 1970-06-08 / 06-10 (Villingen-Schwenningen) | Wikipedia: Intercontinental (Joe Pass album) https://en.wikipedia.org/wiki/Intercontinental_(Joe_Pass_album) | MPS, Intercontinental (1970) | Intercontinental | 5:25 | Jazz guitar trio |
| Johnny Hartman |  | 1973-04 (Blue Rock Studio, NYC; album date from a search snippet of Wikipedia) | Wikipedia: I've Been There (snippet) | Perception, I've Been There | I've Been There |  | Vocal jazz (month only; track inclusion from song article) |
| Astrud Gilberto, Lena Horne, Oscar Peterson |  | not found | JazzStandards.com list (albums only) |  | The Astrud Gilberto Album; Lena Goes Latin; Soul Español |  | Bossa nova / vocal |

Dated candidates: 6 with a sourced date (Tjader, Byrd, Sinatra, Gordon, Pass, Hartman; Maysa and Gilberto are year-only) (fewer than 8: further versions on the Wikipedia list (Mann, Day, Astrud Gilberto, Damone, Blossom Dearie, Gene Harris) had no session dates found; Herbie Mann’s Right Now! page was a 404 at the address tried).

### 686. I’m Crazy ’Bout My Baby

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Ted Lewis and His Band | Fats Waller p/voc and Benny Goodman listed on this session per a personnel listing (snippet, unverified) | 1931-03-05 (New York) | UCSB DAHR Columbia matrix W151396 (search snippet; direct fetch refused with 403) https://adp.library.ucsb.edu/index.php/matrix/refer/2000040941 | Columbia 2428-D |  |  | Dance band / hot jazz; **first** dated found (earlier than the catalog's Calloway 1931-03-09) |
| Cab Calloway Orchestra |  | 1931-03-09 | UCSB DAHR (Plaza/ARC matrix 10484, search snippet) | ARC labels |  |  | Swing / hot dance; second dated (was catalog first) |
| Fats Waller and His Hot Piano |  | 1931-03-13 (DAHR matrix W151417; one blog says 03-12 or 03-13) | UCSB DAHR Columbia matrix W151417 (search snippet) https://adp.library.ucsb.edu/index.php/matrix/refer/2000040962 ; 45worlds https://mail.45worlds.com/78rpm/record/14593d | Columbia 14593-D | Very Best of Fats Waller (JS list, “and His Rhythm” version) |  | Stride / swing |
| Ben Selvin and His Orchestra (Lew Conrad vocal) |  | 1931-03-16 (New York) | UCSB DAHR Columbia matrix [W]151426 (search snippet) https://adp.library.ucsb.edu/index.php/matrix/refer/2000249564 | Columbia / Harmony 1310-H |  |  | Dance band |
| Walter Ashby and Snooks Friedman’s Memphis Stompers |  | 1931-03-25 | UCSB DAHR (Victor BRC-68823, search snippet) | Victor |  |  | Early jazz |
| Casa Loma Orchestra |  | 1931-04-01 | UCSB DAHR (search snippet) | Brunswick |  |  | Dance band |
| Fats Waller and His Rhythm |  | 1936-08-01 | UCSB DAHR (search snippet) | Victor | Very Best of Fats Waller |  | Swing |
| Louis Armstrong and the All Stars (Satch Plays Fats) | Barney Bigard cl, Trummy Young tbn, Billy Kyle p, Arvell Shaw b, Barrett Deems d | 1955-04 / 1955-05 (album range, no per-track date) | Wikipedia: Satch Plays Fats https://en.wikipedia.org/wiki/Satch_Plays_Fats | Columbia, Satch Plays Fats | Satch Plays Fats | | Mainstream / traditional |
| Ralph Sutton Quartet with Ruby Braff | Ralph Sutton p, Ruby Braff cor, Milt Hinton b, Mousey Alexander d | 1968 (live, Sunnie’s Rendezvous, Aspen; year only) | storyvillerecords.com / AllMusic listing (snippet) | On Sunnie’s Side of the Street | On Sunnie’s Side of the Street / Live at Sunnie’s Rendezvous Vol. 4 |  | Mainstream (year only) |
| Ruby Braff and Ralph Sutton | | 1979-10-29 or 10-30 (NYC; sources give either day) | Chiaroscuro catalog (snippet) https://chiaroscurojazz.org/catalog/rr/ | Chiaroscuro | R & R (JS list; album title not confirmed) |  | Mainstream (date unconfirmed) |

Dated candidates: 9 with a sourced exact date or range (Lewis, Calloway, Waller 1931, Selvin, Ashby, Casa Loma, Waller 1936, Armstrong range, Braff/Sutton 1979 two-day) (all dates from DAHR snippets; DAHR itself returned 403 on direct fetch).
**First-recording finding:** DAHR matrix W151396 (Ted Lewis and His Band, Columbia, 1931-03-05, seen as a search snippet) is dated four days earlier than the catalog’s first recording (Cab Calloway, 1931-03-09). The catalog should be updated if the matching step can confirm it. Alex Hill’s own earliest session was still not checked.

### 687. Do You Know What It Means to Miss New Orleans

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Louis Armstrong and Billie Holiday (New Orleans soundtrack) |  | 1946-09 (takes 09-11 and 09-30) | billieholiday.be discography https://billieholiday.be/session/0184_1946-sep-11.html | film soundtrack (issued later) | New Orleans soundtrack compilations |  | Traditional / vocal; **first** dated found (earliest-known) |
| Louis Armstrong and the Dixieland Seven |  | 1946-10-17 (Los Angeles) | Victor matrix listing and dippermouth blog (snippet) https://dippermouth.blogspot.com/2008/08/do-you-know-what-it-means-to-miss-new.html | RCA Victor 20-2087 (78 dated Dec 1946 on a collector database: that is the issue date, which explains the earlier “Oct or Dec” conflict) | 16 Most Requested Songs (JS list; may be a later remake) |  | Traditional |
| Jonah Jones Quartet | Jonah Jones tpt, Hank Jones p, John Brown b, Harold Austin d (per All About Jazz snippet) | 1958-01-26 to 1958-04-26 (album range, no per-track date) | AllMusic (snippet) https://www.allmusic.com/album/jumpin-with-jonah-mw0000066277 | Capitol, Jumpin’ with Jonah | Jumpin’ with Jonah |  | Swing / mainstream |
| Harry Connick Jr. with Dr. John | Harry Connick Jr. p, Dr. John org/voc | 1988-05-04 / 05-05 / 06-28 / 06-29 (RCA Studios, NYC; album range) | Wikipedia: 20 (Harry Connick Jr. album) https://en.wikipedia.org/wiki/20_(Harry_Connick_Jr._album) | Columbia, 20 | 20 | 5:17 | Vocal / piano jazz |
| Ellis Marsalis |  | 1991-02 and 1991-06 (album range: Burbank and NYC; track not assigned) | AllMusic / Jazz Music Archives (snippet) https://jazzmusicarchives.com/album/ellis-marsalis/heart-of-gold | Columbia, Heart of Gold | Heart of Gold |  | Piano jazz |
| Dee Dee Bridgewater with Irvin Mayfield and NOJO | Irvin Mayfield tpt/prod., New Orleans Jazz Orchestra (18 pieces) | 2014-03-23 to 2014-03-25 (Esplanade Studios, New Orleans) | Wikipedia: Dee Dee’s Feathers https://en.wikipedia.org/wiki/Dee_Dee%27s_Feathers | Okeh/Sony, Dee Dee’s Feathers (2015) | Dee Dee’s Feathers | 6:18 | Vocal jazz / big band |
| Fats Domino |  | 1958 (year only) | Wikipedia |  |  |  | R&B (date unconfirmed) |
| Pete Fountain, Kermit Ruffins, Little Brother Montgomery, Stefano Bollani |  | not found | JazzStandards.com list (albums only) |  | Best Of Pete Fountain; Live At Vaughan’s; At Home; Piano Solo |  | Mixed |

Dated candidates: 6 with a sourced exact date or range (Armstrong/Holiday 1946-09, Armstrong Dixieland Seven 1946-10-17, Jones 1958 range, Connick 1988, Marsalis 1991, Bridgewater 2014) (fewer than 8: Wikipedia’s 49-version list gives release years only; no session dates found for Condon, Hirt, Fountain, James, Grappelli, Bollani).
**Date conflict resolved:** the Dixieland Seven session was 1946-10-17 per the Victor matrix and a blog; “December 1946” is the 78’s issue date. Keep the catalog’s first recording (film takes September 1946).

### 688. Lost in the Stars

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Lotte Lenya |  | 1943 (year only) | Wikipedia: Lost in the Stars (song); Kurt Weill Foundation Lenya discography https://www.kwf.org/research-center/lenya-discography/ | Bost BA8, Six Songs by Kurt Weill |  |  | Art song; **first** (documented; year only) |
| Todd Duncan and original Broadway cast | Maurice Levine cond. | 1949-11-07 / 1949-11-08 (New York) | AllMusic (snippet) https://www.allmusic.com/album/lost-in-the-stars-a-decca-broadway-original-cast-album-mw0000268641 ; castalbums.org; DAHR matrix 75488 dated 11/8/1949 (snippet) | Decca DL 8028 | Lost in the Stars (Original Broadway Cast) |  | Musical theatre |
| Dick Haymes (with Victor Young Orchestra) |  | 1949-11-19 (Los Angeles) | UCSB DAHR Decca matrix L 5208 (search snippet) https://adp.library.ucsb.edu/index.php/matrix/refer/2000271631 | Decca 24828 |  |  | Vocal pop |
| Abbey Lincoln | Kenny Dorham tpt, Wynton Kelly p, Sam Jones b, Philly Joe Jones d (tracks 2, 4, 5, 7-9) or Tommy Turrentine, Julian Priester, Stanley Turrentine, Cedar Walton, Bobby Boswell, Max Roach (tracks 1, 3, 6, 10); track 9 assignment not stated | 1959 (spring and fall, New York; no per-track date) | Wikipedia: Abbey Is Blue https://en.wikipedia.org/wiki/Abbey_Is_Blue | Riverside, Abbey Is Blue | Abbey Is Blue | 4:11 | Vocal jazz |
| Sarah Vaughan with Hal Mooney orchestra |  | 1956 (year only; ECU catalog says 1954 to autumn 1956) | ECU library catalog / Qobuz (snippet) | EmArcy / Mercury, Sarah Vaughan Sings Broadway: Great Songs from Hit Shows | Sarah Vaughan Sings Broadway: Great Songs From Hit Shows |  | Vocal jazz (year only) |
| Bud Shank and Lou Levy |  | 1990-12-16 (Sage & Sound, Hollywood) | AllMusic (snippet) https://www.allmusic.com/album/lost-in-the-stars-bud-shank-and-lou-levy-play-the-sinatra-songbook-mw0001893671/corrections | Lost in the Stars: Bud Shank and Lou Levy Play the Sinatra Songbook (Contemporary?); title-track inclusion not verified | Lost in the Stars: Bud Shank and Lou Levy Play the Sinatra Songbook |  | Cool / mainstream (album title may not be this tune; verify) |
| Ken Peplowski Quartet |  | 2001-11-06 / 2001-11-07 (New York) | AllMusic and Radio Swiss Jazz (snippets) https://www.allmusic.com/album/lost-in-the-stars-mw0000322288 | Concord, Lost in the Stars | Lost in the Stars |  | Mainstream (album title track; Weill tune presumed) |
| Guido Basso / Phil Dwyer |  | 2003-03-21 to 03-23 | AllMusic (snippet) | Lost in the Stars (2003) | Lost in the Stars |  | Mainstream (title track presumed) |
| Kenny Burrell, Anita O’Day, Tony Bennett, Gerry Mulligan, John Bunch, Jane Ira Bloom |  | not found | JazzStandards.com list (albums only) |  | Ballad Essentials; Mello’day; The Complete Improv Recordings; A Jazz Romance; John Bunch Plays Kurt Weill; Art & Aviation |  | Various |

Dated candidates: 8 with a sourced exact date or range (Duncan, Haymes, Lincoln range, Shank/Levy, Peplowski, Basso/Dwyer, plus Lenya and Vaughan year-only) but the last three come from AllMusic snippets and may be albums named for other repertoire; verify track contents when matching.

### 689. It’s Magic

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Doris Day with George Siravo’s orchestra |  | 1947-11-12 (New York) | 45worlds Columbia 38188 (search snippet) https://mail.45worlds.com/78rpm/record/38188 | Columbia 38188 (released Apr 1948) |  |  | Pop; **first** dated found (earliest-known) |
| Tony Martin |  | 1947-11-19 | UCSB DAHR Victor matrix D7VB-2117 (search snippet) https://adp.library.ucsb.edu/index.php/objects/refer/438421 | Victor 20-2862 |  |  | Vocal pop |
| Dick Haymes |  | 1947-12-21 | UCSB DAHR Decca matrix L 4712 (search snippet) | Decca |  |  | Vocal pop |
| Sarah Vaughan |  | session date not found | Wikipedia lists Musicraft 557 only | Musicraft 557 | The Complete Sarah Vaughan On Mercury Vol.1 is a later remake (JS list) |  | Vocal jazz (date unconfirmed) |
| Doris Day with Percy Faith (remake) |  | 1952 (year only) | castalbums.org listing (snippet) |  |  |  | Pop (year only) |
| Abbey Lincoln | Art Farmer tpt, Curtis Fuller tbn, Benny Golson ts, Sahib Shihab bar, Wynton Kelly p, Sam Jones b, Philly Joe Jones d (tracks 1-2, 6, 8, 10 lineup) | 1958-08-15 (New York) | Wikipedia: It’s Magic (Abbey Lincoln album) https://en.wikipedia.org/wiki/It%27s_Magic_(Abbey_Lincoln_album) | Riverside RLP 12-277, It’s Magic | It’s Magic | 4:03 | Vocal jazz / hard bop |
| Dinah Washington | Belford Hendricks arr. | 1959-02-19 to 1959-08 (album range; track not assigned) | Wikipedia: What a Diff’rence a Day Makes! (infobox, snippet) https://en.wikipedia.org/wiki/What_a_Diff%27rence_a_Day_Makes! | Mercury, What a Diff’rence a Day Makes! | What a Diff’rence a Day Makes! / The Complete Dinah Washington On Mercury Vol.6 |  | Vocal jazz / R&B |
| Keely Smith with Nelson Riddle | Nelson Riddle arr./cond. | 1959 (year; one catalog says March 1959; sources conflict) | Wikipedia: Swingin’ Pretty; SecondHandSongs (snippet) | Capitol, Swingin’ Pretty | Swingin’ Pretty | 3:45 | Vocal / swing (date unconfirmed) |
| Eric Dolphy with Booker Little | Eric Dolphy bcl, Booker Little tpt, Jaki Byard p, Ron Carter b, Roy Haynes d | 1960-12-21 (Van Gelder Studio; from a Wikipedia mirror seen as snippet) | Wikipedia: Far Cry (album) (snippet) https://en.wikipedia.org/wiki/Far_Cry_(album) | New Jazz NJLP 8270, Far Cry | Far Cry | | Post-bop |
| Diane Schuur |  | not found | JazzStandards.com list (album only) |  | Some Other Time |  | Vocal jazz |

Dated candidates: 7 with a sourced exact date (Day, Martin, Haymes, Lincoln, Dolphy) or range (Washington, Smith conflict not counted) (fewer than 8: further versions (Sammy Davis Jr., Vaughan, Diane Schuur) had no session dates in sources found).

### 690. How Come You Do Me Like You Do

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Marion Harris with Phil Ohman |  | 1924-03-28 | UCSB DAHR matrix 12757-12759 https://adp.library.ucsb.edu/index.php/matrix/refer/2000218299 | Brunswick 2610 |  |  | Popular / early jazz; **first** dated found (earliest-known) |
| Viola McCoy | Fletcher Henderson, p (per a listing) | 1924-05 (day not found) | UCSB DAHR Plaza matrix 5509 (search snippet) https://adp.library.ucsb.edu/index.php/matrix/refer/2000488574 | Plaza / Banner 1371 |  |  | Classic blues |
| Frank Crumit (Victor trial) |  | 1924-06-19 (trial recording; trial number encodes the date, snippet) | UCSB DAHR Victor matrix [Trial 1924-06-19-07] (search snippet) https://adp.library.ucsb.edu/index.php/matrix/refer/1000016326 | unissued trial (not commercial) |  |  | Pop (trial; probably not on Spotify) |
| Fletcher Henderson and His Orchestra (Louis Armstrong in band in this period) |  | 1924-11-17 (DAHR says “approximately”; Michael Minn’s Armstrong discography gives a 11-17 to 11-22 window) | UCSB DAHR Plaza/ARC matrix 5728 (search snippet) https://adp.library.ucsb.edu/index.php/matrix/refer/2000488792 ; Syncopated Times https://syncopatedtimes.com/fletcher-henderson-orchestra | Banner 1445 | Fletcher Henderson and Louis Armstrong 1924-1925 (JS list) | 1:44 | Early big band |
| Lisa Kirk | with orchestra | 1952-07-16 | Wikipedia: How Come You Do Me Like You Do? https://en.wikipedia.org/wiki/How_Come_You_Do_Me_Like_You_Do%3F | RCA Victor 20-4869 |  |  | Vocal |
| Kid Ory, Eddie Condon, Hot Lips Page, Miff Mole, Trixie Smith |  | not found | JazzStandards.com list (albums only) |  | Sounds Of New Orleans Vol. 2; Dr. Jazz Vol. 16 and 6; Masters of Classic Jazz: Dixieland; Trixie Smith Vol. 2 |  | Traditional / classic blues |

Dated candidates: 5 with a sourced exact or approximate date (Harris, McCoy month, Henderson, Kirk, plus Crumit trial, which is unissued) (fewer than 8: DAHR pages for Original Memphis Five, Red Nichols, Cab Calloway, Dinah Shore appeared as search hits without dates in the snippet and DAHR returned 403 on direct fetch; Condon, Ory, Page, Mole had no dates found).

### 691. Doxy

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Miles Davis with Sonny Rollins | Miles Davis tpt, Sonny Rollins ts, Horace Silver p, Percy Heath b, Kenny Clarke d | 1954-06-29 (Van Gelder Studio, Hackensack) | Wikipedia: Bags’ Groove; jazzdisco.org Sonny Rollins discography https://www.jazzdisco.org/sonny-rollins/discography/ | Prestige PRLP 187, Miles Davis with Sonny Rollins (10-inch) | Chronicles - The Complete Prestige Recordings 1951-1956 (JS list); Bags’ Groove | 4:55 | Hard bop; **first** dated found (earliest-known) |
| Sonny Rollins with John Lewis Trio (as “Doxy (as John’s Other Theme)”) | Sonny Rollins ts, John Lewis p (some tracks), Percy Heath b, Connie Kay d | 1958-08-03 (Music Inn, Lenox MA, live) | jazzdisco.org Sonny Rollins discography https://www.jazzdisco.org/sonny-rollins/discography/ | Metrojazz E1011, Sonny Rollins at Music Inn | Sonny Rollins At Music Inn (if on Spotify) |  | Hard bop (live) |
| Oliver Nelson | Oliver Nelson ts/as, Lem Winchester vib, Johnny “Hammond” Smith org, George Tucker b, Roy Haynes d | 1960-03-22 (Van Gelder Studio) | Wikipedia: Taking Care of Business (Oliver Nelson album) https://en.wikipedia.org/wiki/Taking_Care_of_Business_(Oliver_Nelson_album) | New Jazz / Prestige, Taking Care of Business | Taking Care of Business | 6:59 | Soul jazz |
| Sonny Rollins and Don Cherry Quartet | Don Cherry cor, Sonny Rollins ts, Bob Cranshaw b, Billy Higgins d | 1962-07-27 to 07-30 (Village Gate, NYC, live) | Wikipedia: Our Man in Jazz https://en.wikipedia.org/wiki/Our_Man_in_Jazz ; jazzdisco.org | RCA Victor LPM-2612, Our Man in Jazz | Our Man in Jazz (The Complete RCA Victor Recordings) | 15:17 | Post-bop (live) |
| Branford Marsalis Trio | Branford Marsalis ts, with bass and drums (names not read) | 1988-01-03 / 01-04 (Astoria Studios, NY; liner-note snippet) | branfordmarsalis.com Trio Jeepy page (snippet) https://www.branfordmarsalis.com/node/206 | Columbia, Trio Jeepy | Trio Jeepy |  | Contemporary post-bop |
| Terry Gibbs | Tom Ranier p, Dave Carpenter b, Jeff Hamilton d, James Moody, Nicholas Payton, Sam Most as guests | not found (album 2004) | All About Jazz track list (snippet) | Mack Avenue, 52nd and Broadway: Songs of the Bebop Era | 52nd And Broadway |  | Bebop revival (date unconfirmed) |
| Ray Brown | | not found | JazzStandards.com list (album only) |  | Autumn Leaves |  | Contemporary (date unconfirmed) |

Dated candidates: 5 with a sourced exact date or range (Davis/Rollins 1954-06-29, Rollins 1958-08-03, Nelson 1960-03-22, Rollins/Cherry 1962-07, Marsalis 1988-01-03/04) (fewer than 8: Doxy has few recordings with documented session dates; no other Rollins version found on jazzdisco’s listing, and Gibbs/Brown had no session dates).

### 692. Stuffy

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Coleman Hawkins and His Orchestra | Coleman Hawkins ts, Howard McGhee tpt, Sir Charles Thompson p, Allan Reuss g, Max Roach d (per a Point Culture listing for the set; Mosaic warns lineups reflect only titles in the set) | 1945-02-23 (Hollywood; two sources: German library catalog and Jazz Music Archives snippet) | Jazz Music Archives (snippet) https://www.jazzmusicarchives.com/album/coleman-hawkins/the-chronological-classics-coleman-hawkins-1945(compilation) ; library catalog record | Capitol 15254 | Hollywood Stampede / The Chronological Classics: Coleman Hawkins 1945 |  | Swing / bebop transition; **first** dated found (earliest-known) |
| Jimmy Smith | Jimmy Smith org, Quentin Warren g, Donald Bailey d | 1961-06-22 (Van Gelder Studio) | Wikipedia: Straight Life (Jimmy Smith album) https://en.wikipedia.org/wiki/Straight_Life_(Jimmy_Smith_album) | Blue Note, Straight Life (recorded 1961, issued 2007) | Straight Life | 5:09 | Soul jazz / organ |
| Plas Johnson and Red Holloway |  | 2001-04-24 (Englewood Cliffs NJ; Radio Swiss Jazz database snippet) | Radio Swiss Jazz music database (snippet) | Milestone, Keep That Groove Going! | Keep That Groove Going! |  | Contemporary mainstream (snippet) |
| Gene Ammons |  | not found (a GRP reissue of the 1948 Chess “Young Jug” material lists “Stuffy” 3:04; original date not seen) | ECU library catalog (snippet) |  | Young Jug (JS list) |  | Tenor / early R&B jazz (date unconfirmed) |

Dated candidates: 3 (fewer than 8: Stuffy has few documented recordings; searches for covers by other jazz artists found nothing, and the Ammons date was not found).

### 693. Serenade in Blue

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Glenn Miller and His Orchestra | Ray Eberle voc; the Modernaires | 1942-05-20 (Chicago) | Wikipedia: Serenade in Blue https://en.wikipedia.org/wiki/Serenade_in_Blue | RCA Victor 27935 | Glenn Miller & Friends |  | Swing; **first** dated found (earliest-known) |
| Billy Eckstine and His Orchestra |  | 1947-04-21 | Wikipedia: Serenade in Blue | National / Spotlite |  |  | Bebop big band |
| Erroll Garner |  | 1950-05-12 (single snippet; partly confirmed) | Search result |  |  |  | Piano jazz |
| Oscar Peterson Trio |  | 1954 (year only; Plays Harry Warren) and 1956 (Pastel Moods) | Wikipedia |  | Pastel Moods |  | Piano trio (year only) |
| Stan Getz | Stan Getz ts, Conte Candoli tpt, Lou Levy p, Leroy Vinnegar b, Shelly Manne d | 1955-08-10 to 08-19 (Radio Recorders, Hollywood; album range; bonus track on 1999 CD) | Wikipedia: West Coast Jazz (Stan Getz album) https://en.wikipedia.org/wiki/West_Coast_Jazz_(Stan_Getz_album) | Verve MGV 8200 | West Coast Jazz | 3:52 | Cool / West Coast |
| Charles Mingus | Eddie Bert tbn, George Barrow ts, Mal Waldron p, Charles Mingus b, Willie Jones d | 1955-12-23 (Café Bohemia, NYC, live) | Wikipedia: Mingus at the Bohemia https://en.wikipedia.org/wiki/Mingus_at_the_Bohemia | Debut, Mingus at the Bohemia | Mingus At The Bohemia | 5:57 | Hard bop (live; resolves the 1955/1956 conflict) |
| Frank Sinatra with Neal Hefti | Neal Hefti arr./cond. | 1962-04-10 / 04-11 (Los Angeles) | Wikipedia: Sinatra and Swingin’ Brass https://en.wikipedia.org/wiki/Sinatra_and_Swingin%27_Brass | Reprise, Sinatra and Swingin’ Brass | Sinatra and Swingin’ Brass | 2:58 | Vocal / big band |
| Dexter Gordon | Tommy Turrentine tpt, Dexter Gordon ts, Sir Charles Thompson p, Al Lucas b, Willie Bobo d | 1962-05-05 (Van Gelder Studio) | Blue Note spotlight and blp1553 blog (snippet) https://www.bluenote.com/spotlight/summer-of-62-dexter-gordon/ ; https://blp1553.blogspot.com/2021/04/lt-1051.html | Blue Note LT-1051, Landslide (issued 1980) | Landslide | | Hard bop |
| Scott Hamilton, Spike Robinson, Plas Johnson |  | not found | JazzStandards.com list (albums only) |  | Nocturnes And Serenades; Spike Robinson Plays Harry Warren; Keep That Groove Going! |  | Mainstream / contemporary |

Dated candidates: 8 with a sourced exact date or range (Miller, Eckstine, Garner (snippet), Getz range, Mingus, Sinatra, Dexter Gordon; Peterson is year only).
**Date conflict resolved:** Mingus at the Bohemia was recorded 1955-12-23 per Wikipedia’s album article (earlier lists gave 1955 or 1956).

### 694. Dindi

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Sylvia Telles |  | 1959 (year only) | Wikipedia: Dindi https://en.wikipedia.org/wiki/Dindi | Amor de Gente Moça (Odeon) |  |  | Bossa nova; **first** (earliest-known, Portuguese; year only) |
| Astrud Gilberto | Antônio Carlos Jobim g, Joe Mondragon b, Bud Shank as/fl, João Donato p, Stu Williamson tpt, Milt Bernhart tbn, Guildhall String Ensemble | 1965-01-27 / 01-28 (RCA Studios, Hollywood; album range) | Wikipedia: The Astrud Gilberto Album https://en.wikipedia.org/wiki/The_Astrud_Gilberto_Album | Verve, The Astrud Gilberto Album | The Astrud Gilberto Album / Gold | 2:44 | Bossa nova |
| Joe Pass with Chet Baker | Joe Pass g, Chet Baker flh, Frank Capp d, Bob Florence arr./cond. | 1965 (year only; album recording date not given) | Wikipedia: A Sign of the Times (Joe Pass album) | World Pacific, A Sign of the Times | A Sign of the Times |  | West Coast jazz (year only) |
| Frank Sinatra with Antonio Carlos Jobim | Claus Ogerman, arr. | 1967-01-30 or 1967-02-01 (album dates; track not assigned) | Wikipedia: Francis Albert Sinatra & Antonio Carlos Jobim https://en.wikipedia.org/wiki/Francis_Albert_Sinatra_%26_Antonio_Carlos_Jobim | Reprise | Francis Albert Sinatra & Antonio Carlos Jobim | 3:25 | Vocal / bossa nova |
| Wayne Shorter | Wayne Shorter ss, Walter Booker g, Maria Booker voc, Chick Corea d/vib, Miroslav Vitouš b, Jack DeJohnette d, Airto Moreira perc | 1969-09-02 (track 3; A&R Studios NYC; album also recorded 1969-08-29) | Wikipedia: Super Nova (Wayne Shorter album) https://en.wikipedia.org/wiki/Super_Nova_(Wayne_Shorter_album) | Blue Note, Super Nova | Super Nova | 9:35 | Fusion / post-bop |
| Flora Purim | George Duke keys, Stanley Clarke b, Joe Henderson fl/ts, Airto Moreira d/perc, David Amaro g | 1973-12 (Fantasy Studios, Berkeley) | Wikipedia: Butterfly Dreams https://en.wikipedia.org/wiki/Butterfly_Dreams | Milestone, Butterfly Dreams | Butterfly Dreams [Keepnews Collection] | 5:50 | Latin / fusion |
| Sarah Vaughan | Hélio Delmiro g, Andy Simpkins b, Wilson DasNeves d, Grady Tate | 1979 (year only) | Wikipedia: Copacabana (Sarah Vaughan album) https://en.wikipedia.org/wiki/Copacabana_(Sarah_Vaughan_album) | Pablo, Copacabana | Copacabana | 5:32 | Vocal jazz (year only) |
| Shirley Horn | Charles Ables b, Steve Williams d | 1987-10 or 1987-11 (Mapleshade, Baltimore; article gives both) | Wikipedia: Softly (Shirley Horn album) https://en.wikipedia.org/wiki/Softly_(Shirley_Horn_album) | Audiophile, Softly | Softly | 6:10 | Vocal jazz (month conflict) |

Dated candidates: 5 with a sourced exact date or range (Gilberto, Sinatra, Shorter, Purim month, Horn month-conflict) plus year-only Telles, Pass, Vaughan (fewer than 8: remaining Wikipedia-list versions (Charlie Byrd, Eric Gale, Willie Bobo, Lee Konitz, Eliane Elias, Karrin Allyson) not dated; Wikipedia pages for Brazilian Byrd and similar returned 404 at the addresses tried).

### 695. Day by Day

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Frank Sinatra with Axel Stordahl |  | 1945-08-22 (partly confirmed) | Wikipedia-derived page / box-set listing (via search); the Wikipedia article itself gives only 1946 | Columbia (released Jan 1946) |  |  | Vocal pop; **first** dated found (earliest-known) |
| Doris Day with Les Brown |  | 1946 (year only) | Wikipedia: Day by Day (1945 song) | Columbia |  |  | Swing vocal (year only) |
| Jo Stafford |  | 1953 (year only) | Wikipedia |  |  |  | Vocal pop (year only) |
| Doris Day with Paul Weston | Paul Weston orch. | 1956 (year only) | Wikipedia: Day by Day (Doris Day album) https://en.wikipedia.org/wiki/Day_by_Day_(Doris_Day_album) | Columbia, Day by Day | Day by Day | 3:23 | Vocal pop (year only) |
| Sarah Vaughan | Quincy Jones arr./cond., Zoot Sims ts, Ronnell Bright p, Richard Davis and Pierre Michelot b, Kenny Clarke d | 1958-07-07 to 07-12 (Paris; album range) | Wikipedia: Vaughan and Violins https://en.wikipedia.org/wiki/Vaughan_and_Violins | Mercury, Vaughan and Violins (1959) | Vaughan and Violins | 3:10 | Vocal jazz |
| Shirley Horn | Shirley Horn p/voc, Lewis Packer b, Harry “Stump” Saunders d (on this track) | 1960 (year only; album recording date not given) | Wikipedia: Embers and Ashes https://en.wikipedia.org/wiki/Embers_and_Ashes | Stere-O-Craft, Embers and Ashes | Embers and Ashes | 2:30 | Vocal jazz (year only) |
| Frank Sinatra with Nelson Riddle (Come Swing with Me!) |  | 1961-03-20 / 03-22 (Capitol Studio A, Hollywood; Wikipedia mirror snippet) | Wikipedia: Come Swing with Me! (snippet) https://en.wikipedia.org/wiki/Come_Swing_With_Me | Capitol, Come Swing with Me! | Come Swing with Me! |  | Vocal / swing |
| Astrud Gilberto | Don Sebesky, Claus Ogerman, João Donato arr.; Creed Taylor prod. | 1964-10-21 to 1965-02-04 (RCA and A&R Studios; album range) | Wikipedia: The Shadow of Your Smile (Astrud Gilberto album) https://en.wikipedia.org/wiki/The_Shadow_of_Your_Smile_(Astrud_Gilberto_album) | Verve, The Shadow of Your Smile | The Shadow of Your Smile | 2:09 | Bossa nova / vocal |
| Carmen McRae | Oliver Nelson arr. (this track) | 1967-11-27 to 11-29 (United Recording Studio, Los Angeles; album range) | Wikipedia: Portrait of Carmen https://en.wikipedia.org/wiki/Portrait_of_Carmen | Atlantic, Portrait of Carmen | Portrait of Carmen | 2:28 | Vocal jazz |
| Eliane Elias |  | 2008 (year only) | Wikipedia |  | Bossa Nova Stories |  | Contemporary / Brazilian (year only) |

Dated candidates: 5 with a sourced exact date or range (Sinatra 1945, Vaughan, Sinatra 1961, Gilberto, McRae) (fewer than 8: further versions (Four Freshmen, Vic Damone, Kimiko Kasai, Grady Tate, Ernestine Anderson) had no session dates found; the Sinatra 1945 date is from a secondary page).

### 696. Tuxedo Junction

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Erskine Hawkins and His Orchestra |  | 1939-07-18 (New York) | UCSB DAHR matrix BS-038421 https://adp.library.ucsb.edu/index.php/matrix/refer/200038284 | Bluebird B-10409 (rel. 1939-09-11) | Tuxedo Junction (Erskine Hawkins compilations) |  | Swing / big band; **first** dated found (earliest-known) |
| Glenn Miller and His Orchestra |  | 1940-02-05 (New York) | Wikipedia: Tuxedo Junction https://en.wikipedia.org/wiki/Tuxedo_Junction ; UCSB DAHR date listing (snippet) | RCA Bluebird | The Essential Glenn Miller |  | Swing; No. 1 hit |
| Erskine Butterfield and His Blue Boys |  | 1940-02-21 | UCSB DAHR date listing for 1940-02-21 (search snippet) https://adp.library.ucsb.edu/index.php/date/browse/1940-02-21 | Decca |  |  | Boogie / swing (snippet) |
| The Andrews Sisters with Vic Schoen Orchestra |  | 1940-03-23 | UCSB DAHR Decca matrix 67384 (search snippet) https://adp.library.ucsb.edu/index.php/matrix/refer/2000295497 | Decca 3097 (released Apr 1940) |  |  | Vocal group / swing |
| Erskine Hawkins and His Orchestra (live aircheck, Blue Room, NYC) |  | 1942 (summer; day not given) | Wikipedia: Tuxedo Junction | broadcast |  |  | Swing (aircheck; date approximate) |
| Tommy Dorsey |  | 1940 aircheck (day not found) | JazzStandards.com list title |  | 1936 / 41 Broadcasts |  | Swing (date unconfirmed) |
| Jimmy Smith | Jimmy Smith org, George Benson g, Donald Bailey d | 1968 (year only; Paschal’s La Carousel, Atlanta, live) | Wikipedia: The Boss (Jimmy Smith album) https://en.wikipedia.org/wiki/The_Boss_(Jimmy_Smith_album) | Verve, The Boss | The Boss | 9:29 | Soul jazz / organ (year only) |
| Ella Fitzgerald | Gerald Wilson arr./cond., Tommy Flanagan p, Ray Brown b, Louis Bellson d, Herb Ellis g and others | 1969-05-26 to 05-30 (Hollywood; album range) | Wikipedia: Things Ain’t What They Used to Be (And You Better Believe It) https://en.wikipedia.org/wiki/Things_Ain%27t_What_They_Used_to_Be_(And_You_Better_Believe_It) | Reprise, Things Ain’t What They Used to Be (And You Better Believe It) | Things Ain’t What They Used To Be | 3:17 | Vocal jazz / big band |
| The Manhattan Transfer |  | 1975 (year only) | Wikipedia: Tuxedo Junction |  | The Manhattan Transfer |  |  Vocal group (year only) |

Dated candidates: 6 with a sourced exact date or range (Hawkins 1939, Miller, Butterfield, Andrews Sisters, Fitzgerald, plus Hawkins 1942 aircheck summer only) (fewer than 8: further versions (Stan Kenton, Harry James, Duke Ellington, Frankie Avalon) had no session dates found; Kenton’s Mellophonium Magic page returned 404 at the address tried).

### 697. Please Be Kind

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Mildred Bailey |  | 1938-02-10 | Wikipedia: Please Be Kind https://en.wikipedia.org/wiki/Please_Be_Kind | Brunswick 8088 | Rockin’ Chair (JS list) |  | Swing vocal; **first** dated found (earliest-known) |
| Maxine Sullivan |  | 1938-03-01 | Wikipedia: Please Be Kind | Victor 25802 |  |  | Swing vocal |
| Benny Goodman and His Orchestra | Martha Tilton voc | 1938-03-09 | Wikipedia: Please Be Kind | Victor 25814 |  |  | Swing |
| Django Reinhardt and the Quintet of the Hot Club of France (with Stéphane Grappelli) |  | 1938-09-01 (London) | Wikipedia: Please Be Kind | Decca (London) | Verve Jazz Masters: Django Reinhardt |  | Gypsy jazz |
| Ella Fitzgerald | Ellis Larkins p | 1954-03-29 / 03-30 | Wikipedia: Songs in a Mellow Mood https://en.wikipedia.org/wiki/Songs_in_a_Mellow_Mood | Decca, Songs in a Mellow Mood | Songs In A Mellow Mood | 3:36 | Vocal jazz |
| Art Tatum |  | 1955 (year only per Wikipedia; a search snippet suggested a 1956-09-11 Tatum/Webster session, not tied to this track) | Wikipedia: Please Be Kind | Pablo, The Complete Pablo Group Masterpieces (issued 1990) | The Complete Pablo Group Masterpieces |  | Piano jazz (date unconfirmed) |
| Jimmy Scott |  | 1956-10-03 | Wikipedia: Please Be Kind | Savoy 1507 |  |  | Vocal jazz |
| Sarah Vaughan | Quincy Jones arr./cond., Zoot Sims ts, Ronnell Bright p, Richard Davis and Pierre Michelot b, Kenny Clarke d (album credits) | 1958-07-07 to 07-12 (Paris; album range; track inclusion per Wikipedia song article) | Wikipedia: Vaughan and Violins https://en.wikipedia.org/wiki/Vaughan_and_Violins | Mercury, Vaughan and Violins | Vaughan and Violins |  | Vocal jazz |
| Frank Sinatra with Count Basie | Count Basie p, Neal Hefti arr., Freddie Green g, Sonny Payne d, Frank Wess and others | 1962-10-02 / 10-03 (United Recording, Hollywood) | Wikipedia: Sinatra-Basie https://en.wikipedia.org/wiki/Sinatra-Basie | Reprise, Sinatra-Basie: An Historic Musical First | Sinatra-Basie: An Historic Musical First | 2:43 | Vocal / big band |
| Billy May, Carmen McRae, Don Thompson and Ed Bickert |  | not found | JazzStandards.com list (albums only) |  | All Of Me; I’ll Be Seeing You; At the Garden Party |  | Various |

Dated candidates: 8 with a sourced exact date or range (Bailey, Sullivan, Goodman, Reinhardt, Fitzgerald, Scott, Vaughan range, Sinatra/Basie).

### 698. The Look of Love

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Stan Getz | Stan Getz ts, Herbie Hancock p, Jim Hall g, Ron Carter b, Grady Tate d, Artie Butler and Bobby Rosengarden perc; Claus Ogerman arr./cond. | 1966-12-02 (Van Gelder Studio, Englewood Cliffs) | Wikipedia: What the World Needs Now: Stan Getz Plays Burt Bacharach and Hal David https://en.wikipedia.org/wiki/What_the_World_Needs_Now:_Stan_Getz_Plays_Burt_Bacharach_and_Hal_David ; Wikipedia: The Look of Love (1967 song) says “first recording; instrumental” | Verve, What the World Needs Now (1968) | What the World Needs Now: Stan Getz Plays Burt Bacharach and Hal David | 2:39 | Cool / bossa-pop; **first** dated found (earlier than Dusty Springfield; see findings) |
| Dusty Springfield | Burt Bacharach, arr./cond. | 1967-01-29 (Philips Studios, London) | Wikipedia: The Look of Love (1967 song) https://en.wikipedia.org/wiki/The_Look_of_Love_(1967_song) | Colgems single (April 1967) | Casino Royale soundtrack |  | Pop; first recording with lyrics |
| Stanley Turrentine | Duke Pearson prod.; strings overdubbed | 1968-04-15 (title track, Van Gelder Studio; Wikipedia lists album sessions April 15, May 2, 13 and 27; sources conflict on May dates) | blp1553 blog track table (snippet) https://blp1553.blogspot.com/2021/03/bst-84286.html ; Wikipedia: The Look of Love (Stanley Turrentine album) | Blue Note BST 84286, The Look of Love | Return Of The Prodigal Son / The Look of Love | | Soul jazz with strings (conflicting May dates) |
| Diana Krall | Diana Krall p/voc, Christian McBride b, Russell Malone g, Peter Erskine d (tracks 2, 4, 6-10), London Symphony Orchestra, Claus Ogerman arr./cond. | 2001-01-22 to 01-27 (Avatar, NYC), 2001-03-09 to 03-11 (Abbey Road) or 2001-06-03 / 06-04 (Capitol); track 9 not assigned to one | Wikipedia: The Look of Love (Diana Krall album) https://en.wikipedia.org/wiki/The_Look_of_Love_(Diana_Krall_album) | Verve, The Look of Love | The Look Of Love | 4:42 | Contemporary vocal (date range only) |
| Sérgio Mendes & Brasil ’66 |  | 1968 (year only) | Wikipedia: The Look of Love (1967 song) | A&M, Look Around |  |  | Bossa / pop jazz (year only) |
| Grover Washington Jr., Chris Botti |  | not found | JazzStandards.com list (albums only) |  | Jazz Moods: Cool; A Thousand Kisses Deep |  | Fusion / contemporary |

Dated candidates: 4 with a sourced exact date or range (Getz, Springfield, Turrentine, Krall) (fewer than 8: few jazz versions have documented session dates; Mendes’s Look Around and Isaac Hayes’s ...To Be Continued pages were not found at the addresses tried, and Washington/Botti had no dates).
**First-recording finding:** Wikipedia’s song article calls Stan Getz’s instrumental, recorded 1966-12-02 at Van Gelder Studio (per the album article), the first recording, ahead of Dusty Springfield’s 1967-01-29 soundtrack vocal. The catalog’s first recording (Springfield, 1967-01) should be updated to Getz, 1966-12-02 (the earlier note had called the Getz claim unverified).

### 699. Moose the Mooche

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Charlie Parker Septet | Charlie Parker as, Miles Davis tpt, Lucky Thompson ts, Dodo Marmarosa p, Vic McMillan b, Arvin Garrison g, Roy Porter d | 1946-03-28 (Los Angeles) | Wikipedia: Moose the Mooche https://en.wikipedia.org/wiki/Moose_the_Mooche | Dial 1003 | Charlie Parker on Dial: The Complete Sessions (Take 2 master) |  | Bebop; **first** dated found (earliest-known) |
| Charlie Parker with Howard McGhee (live, Hi-De-Ho Club) | Charlie Parker as, Howard McGhee tpt, Hampton Hawes p, Addison Farmer b, Roy Porter d, Earl Coleman voc | 1947-03-06 (Los Angeles; private Benedetti acetate) | plosin.com Miles Ahead Bird sessions https://plosin.com/MilesAhead/BirdSessions.aspx?s=470306 | Mosaic MR10 129 (The Complete Charlie Parker on Dial / live collections) |  | 2:09 | Bebop (live, fragmentary) |
| Charlie Parker (Rockland Palace benefit) | Charlie Parker as, Walter Bishop Jr. p, Mundell Lowe g, Teddy Kotick b, Max Roach d | 1952-09-26 (New York; private tape) | plosin.com Miles Ahead Bird sessions https://www.plosin.com/milesAhead/BirdSessions.aspx?s=520926 | Jazz Classics JZCL 5014; Philology and others | Charlie Parker: live compilations (incomplete take) | 5:16 | Bebop (live) |
| Charlie Parker (Storyville, Boston) | Charlie Parker as, Red Garland p, Bernie Griggs b, Roy Haynes d | 1953-03-10 (WHDH radio broadcast) | plosin.com Miles Ahead Bird sessions https://plosin.com/milesAhead/BirdSessions.aspx?s=530310 | Blue Note BT 85108 | Charlie Parker: Live at Storyville | 5:10 | Bebop (live broadcast) |
| Dirty Dozen Brass Band with Branford Marsalis | Branford Marsalis ts | 1987-09 (month only; musicfactsdb snippet) | musicfactsdb (snippet) https://musicfactsdb.com/Recording/Index/2255539 | Columbia, Voodoo (1989) | Voodoo | 3:27 | New Orleans brass band / jazz (month from snippet) |
| Joshua Redman | Pat Metheny g, Charlie Haden b, Billy Higgins d | 1993 (year only; Power Station NYC; no day on Wikipedia) | Wikipedia: Wish (Joshua Redman album) https://en.wikipedia.org/wiki/Wish_(Joshua_Redman_album) | Warner Bros., Wish (released 1993-09-21) | Wish | 3:32 | Post-bop (year only) |
| Dodo Marmarosa, Howard McGhee and Benny Bailey, Horace Parlan, Art Blakey, George Shearing |  | not found | JazzStandards.com list (albums only) |  | Pittsburgh, 1958; Home Run; Drums Around The Corner; Like Fine Wine; Jazz Moods - Hot |  | Bebop / hard bop |

Dated candidates: 5 with a sourced date (Parker 1946-03-28, 1947-03-06, 1952-09-26, 1953-03-10, Dirty Dozen 1987-09 snippet), plus Redman year-only (fewer than 8: JS-list albums (Marmarosa, McGhee, Parlan, Blakey, Shearing) had no session dates found in searches; Wikipedia lists Gillespie, Bud Powell, Hank Jones, Watanabe, Wonder with no dates).

### 700. Allen’s Alley

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Coleman Hawkins’s 52nd Street All Stars | Charlie Shavers tpt, Pete Brown as, Coleman Hawkins ts, Allen Eager ts, Jimmy Jones p, Mary Osborne g, Al McKibbon b, Shelly Manne d (per JazzWax/AAJ snippet; the solos on the take used are by Eager and Brown) | 1946-02-27 (SecondHandSongs listing and a discography listing agree; JazzWax says February 1946) | All About Jazz / JazzWax https://www.allaboutjazz.com/news/how-wee-became-allens-alley ; SecondHandSongs (snippet) https://secondhandsongs.com/work/196443/versions | RCA Victor (issued 1948) | Coleman Hawkins compilations |  | Bebop / swing; **first** dated found (earliest-known) |
| Terry Gibbs | not read | 1957-09 (Hollywood; album date from AllMusic snippet; this track not confirmed on the album) | AllMusic (snippet) https://www.allmusic.com/album/jazz-band-ball-mw0000046596 | VSOP, A Jazz Band Ball, Second Set | A Jazz Band Ball, Second Set |  | Bebop revival (date unconfirmed) |
| Charlie Parker |  | not found (issued 1971; may be a 1948 Royal Roost broadcast, unverified) | SecondHandSongs (snippet) |  |  |  | Bebop (date unconfirmed) |
| Miles Davis / Tadd Dameron Quintet (live) |  | not found (SecondHandSongs lists a 1977 release; session date unverified) | SecondHandSongs (snippet) |  |  |  | Bebop (date unconfirmed) |
| Coleman Hawkins (later) |  | not found | JazzStandards.com list (album only) |  | Body and Soul |  | Mainstream |

Dated candidates: 1 solid (Hawkins 1946-02-27) plus Gibbs 1957-09 as a snippet (fewer than 8: the tune is rarely recorded as “Allen’s Alley”; most later versions use the title “Wee” and were not dated in the sources found; DAHR and discography pages gave no further session dates).


## Spotify matching

Matched on 2026-11-19 with 115 `tracks:search` queries in one call plus a second call of 2 re-searches (Ammons "Once I Loved" and Bridgewater "Miss New Orleans", both found nothing). No DAILY CAP, RATE LIMITED or QUOTA_EXCEEDED message; no lines left unrun. Every spotifyId was taken from the search output by script. Candidates with year-only dates were not queried (except first recordings), and several dated candidates were left out because the date had no citable page or the track could not be tied to the session.

### First-recording decisions
- #686: changed to Ted Lewis and His Band, Columbia matrix W151396, 1931-03-05 (DAHR, https://adp.library.ucsb.edu/index.php/matrix/refer/2000040941, seen as a snippet), four days before Cab Calloway (ARC matrix 10484, 1931-03-09, DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000493546). Not matched on Spotify (six Ted Lewis compilation tracks of 3:00 to 3:15 cannot be told apart).
- #687: changed from the Armstrong/Holiday film takes (Hal Roach Studios, 1946-09) to Armstrong's Dixieland Seven, Victor 20-2087, recorded 1946-10-17 (dippermouth blog; the 78 was issued in December 1946, 45worlds listing with a Billboard of 28 December 1946). The film takes appear only on later soundtrack LPs (billieholiday.be lists Giants of Jazz LP-1025 and similar), not on a record of the time. On Spotify: The Complete RCA Victor Recordings (3:00).
- #698: changed to Stan Getz, 1966-12-02 (Wikipedia song article calls it the first recording; album article gives the date), issued on the Verve album in 1968. On Spotify (2:39).
- #684 Moon River: kept Mancini 1960-12-08 (Breakfast at Tiffany's album, 2:43). No earlier issued recording is sourced; Hepburn's film vocal has no session date and was first issued in 1993.
- #699 Moose the Mooche: kept Parker's Dial session of 1946-03-28 (3:03). Broadcasts do not count and no earlier issued record was found.
- Other first recordings unchanged. On Spotify: #682 Carmichael, #684, #687, #690 Harris, #691 Davis/Rollins, #692 Hawkins, #694 Telles, #696 Hawkins, #697 Bailey, #698, #699, #700 Hawkins. Not on Spotify or not matched: #681 (Holiday 1939: only 1950s remakes and compilations of unclear provenance), #683 dos Santos (six compilations of 2:51 to 2:53), #685 Maysa (bonus-track and compilation tracks), #686, #688 Lenya, #689 Doris Day, #693, #695 Sinatra 1945 (the 1945-08-22 date comes only from secondary pages with no citable URL).

### Per tune (matched / left out)
- 681 (3): Simone (Pastel Blues, 3:28), Ammons (Got My Own remaster, 3:35; date range from an All About Jazz snippet), Bridgewater (In Montreux, 5:28 against 5:12 in the notes, moderate). Left out: Holiday 1939 and 1944, Wilson 1995 (year only).
- 682 (2): Carmichael (compilation 1927-1938, 3:16, moderate), Armstrong 1931 (Classics vol. 7, 3:03). Left out: Prima 1936 (the hit credits Manone), Scobey (no citable URL), Armstrong 1956 (no hit).
- 683 (5): Mann (Do the Bossa Nova, 2:38), Martino (El Hombre, 5:42), Henderson (The Kicker, 5:33), Sinatra/Jobim (2:40, year only because the album has two session dates), Tyner (Trident, 7:53). Left out: dos Santos, Cannonball (the only hit is a 7:47 track on a 1999 album "Bossa Nova"), Montgomery (the hits are 1966 live tracks, not the Verve session), Ammons (no hit), Jobim and Elvin Jones (year only).
- 684 (5): Mancini (2:43), Blakey (5:11), Sonny Red (6:17), Green (5:37), Quincy Jones (2:35). Left out: Guaraldi (sessions in two different years, no per-track date), Vaughan (date conflict).
- 685 (4): Tjader (Jazz Masters Collection remaster, 3:32, moderate), Sinatra/Jobim (2:53), Gordon (More Power!, 8:28), Pass (5:24). Left out: Maysa, Gilberto (year only), Byrd (two sessions, no per-track date), Hartman (no hit).
- 686 (3): Calloway (The Early Years 1930-1934, 2:35, moderate), Armstrong (Satch Plays Fats mono, 4:29; April-May 1955), Braff/Sutton (R&r, 4:25). Left out: Lewis (first, see above), Waller 1931 and 1936, Selvin, Ashby (no hit), Casa Loma (no citable URL for the date).
- 687 (4): Armstrong 1946 (first, 3:00), Jonah Jones (2:28; January-April 1958), Connick (5:17), Marsalis (6:26). Left out: Armstrong/Holiday film takes (no hit), Bridgewater (no hit even after a re-search), Domino (year only).
- 688 (2): Duncan cast album (3:35, Decca, 1949-11), Lincoln (Abbey Is Blue, 4:10). Left out: Lenya (six compilations 3:03 to 4:04, no way to tell which is the 1943 Bost record), Haymes (no hit), Shank/Levy (Spotify's album date 1990-08-21 is before the stated 1990-12-16 session), Peplowski (the only track is a medley with "When You Wish Upon a Star"), Basso (no hit), Vaughan (year only).
- 689 (4): Martin (3:01), Lincoln (4:03), Washington (2:41, 1959 only), Dolphy (Far Cry, 5:39). Left out: Doris Day (the original Columbia 38188 cannot be told from later versions), Haymes (DAHR date without a citable URL), Smith and Day/Faith (date conflict, year only).
- 690 (3): Harris (first; Spotify's title says "Recorded March 1924", 3:09), McCoy (Vol. 2 1924-1926, 3:01, moderate), Henderson (1:43). Left out: Kirk (a 3:16 and a 2:02 track, unclear which is the RCA 78), Crumit (unissued trial).
- 691 (4): Davis/Rollins (first, 4:53), Nelson (6:56), Rollins/Cherry (Our Man in Jazz, 15:17), Marsalis (7:57). Left out: Rollins at Music Inn (no hit; the 7:58 track is from The Big Brass), Gibbs and Brown (no dates).
- 692 (2): Hawkins (first, Hollywood Stampede, 3:03), Smith (Straight Life, 5:09). Left out: Plas Johnson/Holloway (no citable URL for the date; Spotify's album date is before the session), Ammons (undated).
- 693 (6): Miller (Essential Glenn Miller, 3:25, moderate), Eckstine (title shows 04-21-47, 2:53), Getz (Cool Sounds compilation, 3:53), Mingus (6:02), Sinatra (2:58), Gordon (5:02). Left out: Garner (no hit), Peterson (year only).
- 694 (5): Telles (first, 2:34), Gilberto (2:43), Sinatra/Jobim (3:31), Shorter (9:35), Horn (6:13). Left out: Purim (Spotify 3:34 against 5:50 in the notes), Pass/Baker and Vaughan (year only).
- 695 (3): Vaughan (3:08), Sinatra 1961 (2:39), McRae (2:28). Left out: Sinatra 1945 (no citable URL for the date), Gilberto (album sessions across 1964 and 1965), Day and Horn (year only).
- 696 (4): Hawkins (first, 3:17, compilation, moderate), Miller (3:26), Andrews Sisters (3:10, compilation), Fitzgerald (3:18). Left out: Butterfield (no hit), Hawkins 1942 and Dorsey (airchecks), Smith and Manhattan Transfer (year only).
- 697 (5): Bailey (first, 2:32), Fitzgerald (3:34), Scott (2:54), Vaughan (3:13), Sinatra/Basie (2:41). Left out: Sullivan (several 3:10 to 3:14 compilations, unclear), Goodman (three different lengths), Reinhardt (credits are composers or the track is undated), Tatum (year only).
- 698 (4): Getz (first, 2:39), Springfield (3:36 on Spotify), Turrentine (4:27), Krall (4:42, year only). Left out: Mendes (year only).
- 699 (4): Parker Dial (first, 3:03), Parker at Storyville 1953 (5:15 against 5:10 in the notes, moderate), Dirty Dozen (3:23, month from one database), Redman (3:32, year only). Left out: Parker 1947 Hi-De-Ho and 1952 Rockland Palace (no hit).
- 700 (2): Hawkins (first, An Ace Face, 3:02), Gibbs (A Jazz Band Ball Second Set, 6:47; month from a snippet). Left out: Parker, Davis/Dameron (undated).

Verify exceptions needed: `once-i-loved--mann-1962` (Spotify title "Amor Em Paz (Love in Peace)", the Portuguese title), `once-i-loved--henderson-1967` (Spotify title "O Amor En Paz", Portuguese title), `meditation--gordon-1969` (Spotify gives the album year as 1949, a metadata error; More Power! is a 1969 album).
