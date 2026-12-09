# Research notes: first recordings and recording dates (#1066–#1073, swing-dance extras)

Data file: [`src/data/songs-1066-1073.ts`](../src/data/songs-1066-1073.ts). Written December 2026.

**Status:** Spotify matching pending. Query lines are in `.matching/extras/1066-1073/queries.txt` (one per dated candidate below, keys `<rank>-<nn>` in table order).

## Method

- Web research only; no Spotify calls. Sources read: Wikipedia song and album articles (Ella Swings Lightly, Ella and Basie!, Ella Fitzgerald Sings the Harold Arlen Songbook, The Electrifying Aretha Franklin, Louis Jordan discography, Jumpin' Jive and others), and search-result snippets of the UCSB Discography of American Historical Recordings (DAHR), 45worlds, musicfactsdb, radioswissjazz and SecondHandSongs.
- "released YYYY" rows have no session date and come from a Wikipedia version list or an album listing. Snippet-only and crowd-edited dates are flagged in the Date source column.
- Sites that refused: DAHR direct fetch answered 405 (only search snippets used); Beatles Bible answered 403; Wikipedia guesses for Gotta Be This or That returned 404 (no standalone article found). No 429 responses. Nothing on fetched pages asked for any action.
- Swing-dance coverage: searches for Jonathan Stout, Gordon Webster, Glenn Crytzer, Hot Sugar Band, Naomi and Her Handsome Devils, Big Bad Voodoo Daddy, Brian Setzer, Royal Crown Revue, Squirrel Nut Zippers, Lavay Smith, Roomful of Blues and Jools Holland found no dated release of any of these eight tunes except Joe Jackson's 1981 jump-blues revival of What's the Use of Getting Sober. Search was limited to one or two queries per tune, so modern-band versions may still exist.
- None of the eight titles is already in the catalog under another title (grep of src/data/songs-*.ts for each title).
- Ambiguities: Mop! Mop! is dated 1945 in the chart list but DAHR and the Wikipedia discography give the session as 15 March 1944. When My Man Comes Home: DAHR says 30 July 1942, Wikipedia says recorded 1943; DAHR preferred. Diana Krall's Stepping Out session is 1992 (one source) or 1993 (another).

## Per-song findings

### 1066. When My Man Comes Home: `documented`
- Composers: music Buddy Johnson; J. Mayo Williams; lyrics none credited (1942).
- Origin: Blues ballad credited to the bandleader and pianist Buddy Johnson and the Decca talent man J. Mayo Williams, sung by Ella Johnson with Buddy Johnson's orchestra. Decca issued it as Decca 8655 backed with I'll Always Be with You; it topped the Harlem Hit Parade and was Johnson's biggest R&B hit.
- First recording: **Buddy Johnson and His Orchestra (Ella Johnson, vocal)**, 1942-07-30. DAHR lists Decca matrix 71273, When my man comes home, by the Buddy Johnson Orchestra with vocals credited to Warren Evans, Ella Johnson and Jimmy Lewis, taken on 30 July 1942 (read through a search snippet). Wikipedia gives 1943 as the recording year and 1944 as release, so its date conflicts with DAHR; DAHR is preferred. No earlier version is known.
- Facts: Wikipedia credits the song to Buddy Johnson and J. Mayo Williams and describes it as a 1944 Decca single by Buddy Johnson and His Orchestra with vocals by Ella Johnson. | It went to number one on the Harlem Hit Parade for one week and reached number 18 on the pop chart; Wikipedia calls it the most successful R&B hit of Buddy Johnson's career. | The flip side of the record was I'll Always Be with You (Decca 8655). | DAHR dates the Decca 8655 session to 30 July 1942 while Wikipedia says the song was recorded in 1943, so sources disagree on the date. | Etta Jones recorded it on her 1998 tribute album My Buddy: Etta Jones Sings the Songs of Buddy Johnson (search snippet).
- Sources: Wikipedia: When My Man Comes Home https://en.wikipedia.org/wiki/When_My_Man_Comes_Home ; DAHR: Decca matrix 71273, Buddy Johnson Orchestra (seen through search results) https://adp.library.ucsb.edu/index.php/matrix/refer/2000299386 ; DAHR: Decca 8655 https://adp.library.ucsb.edu/index.php/objects/refer/315591
- Dated candidates: 2

### 1067. Into Each Life Some Rain Must Fall: `documented`
- Composers: music Doris Fisher; lyrics Allan Roberts (1944).
- Origin: Ballad of 1944 by Doris Fisher (music) and Allan Roberts (words), titled after a line in Longfellow's poem The Rainy Day. The Ink Spots and Ella Fitzgerald recorded it for Decca in August 1944 and the record went to number one on both the Harlem Hit Parade and the pop chart; it is a long-standing slow-dance favourite.
- First recording: **The Ink Spots with Ella Fitzgerald**, 1944-08-30. DAHR lists Decca matrix 72370, Into each life some rain must fall, taken in New York on 30 August 1944 and issued on Decca 23356 (read through a search snippet); Wikipedia agrees on the date. Its flip side, I'm Making Believe, was cut the same day. No earlier version is known.
- Facts: Wikipedia credits music to Doris Fisher and lyrics to Allan Roberts and traces the title to Longfellow's poem Rainy Day (1842). | The Ink Spots and Ella Fitzgerald recorded it on 30 August 1944 for Decca 23356; I'm Making Believe on the other side was recorded the same day (DAHR snippet). | The record reached number one on both the Harlem Hit Parade and the pop chart (Wikipedia). | Ella Fitzgerald re-recorded it with Count Basie's orchestra, arranged by Quincy Jones, on 15-16 July 1963 for Ella and Basie! (Wikipedia). | Other versions include Teresa Brewer (Coral, charted 1953), Kay Starr (1960), Cliff Richard and the Shadows (1965) and Dianne Reeves (2005) (Wikipedia).
- Sources: Wikipedia: Into Each Life Some Rain Must Fall https://en.wikipedia.org/wiki/Into_Each_Life_Some_Rain_Must_Fall ; DAHR: Decca matrix 72370 (seen through search results) https://adp.library.ucsb.edu/index.php/matrix/refer/2000300587 ; Wikipedia: Ella and Basie! https://en.wikipedia.org/wiki/Ella_and_Basie!
- Dated candidates: 8

### 1068. Gotta Be This or That: `documented`
- Composers: music Sunny Skylar; lyrics Sunny Skylar (1944).
- Origin: Swing-era novelty by the lyricist Sunny Skylar (born Selig Shaftel), written in 1944 about a couple who cannot settle anything. Benny Goodman's 1945 Columbia record, with Skylar's own arrangement, turned it into a hit and a jitterbug favourite; Ella Fitzgerald recorded it in 1958 on Ella Swings Lightly.
- First recording: **Benny Goodman and His Orchestra**, 1945-04-27. 45worlds lists Columbia 36813 (matrices CO 34646 and CO 34647, Parts 1 and 2) recorded in New York on 27 April 1945 and released in May 1945 (read through a search snippet). A Jazz Lines listing says the Casa Loma Orchestra performed the tune before Goodman, but no earlier dated recording was found.
- Facts: Sunny Skylar wrote the tune in 1944 and arranged Goodman's 1945 version, which made it a hit (Jazz Lines Publications listing). | Goodman's Columbia 78, split into Parts 1 and 2, was recorded on 27 April 1945 and issued in May 1945 (45worlds snippet). | Glen Gray's Decca version (matrix 72861) was taken on 15 May 1945 and Sammy Kaye's Victor version (matrix D5VB-0297, Victor 20-1684) on 11 June 1945 (DAHR snippets). | Ella Fitzgerald recorded it with Marty Paich's Dek-Tette on 22-23 November 1958 for Ella Swings Lightly (Verve, 3:05). | The tune has also been recorded by Woody Herman, Count Basie, Les Brown and Louis Armstrong according to the Jazz Lines listing, with no dates given.
- Sources: 45worlds: Columbia 36813 (seen through search results) https://mail.45worlds.com/78rpm/record/36813 ; DAHR: Victor 20-1684 https://adp.library.ucsb.edu/index.php/objects/refer/16113 ; DAHR: Decca matrix 72861, Glen Gray (seen through search results) https://adp.library.ucsb.edu/index.php/matrix/refer/2000301078 ; Wikipedia: Ella Swings Lightly https://en.wikipedia.org/wiki/Ella_Swings_Lightly
- Dated candidates: 4

### 1069. Ac-Cent-Tchu-Ate the Positive: `documented`
- Composers: music Harold Arlen; lyrics Johnny Mercer (1944).
- Origin: Sermon-style novelty by Harold Arlen and Johnny Mercer, written in 1944 (Mercer's idea came from a sermon by Father Divine about accentuating the positive). Mercer sang it with the Pied Pipers and Paul Weston's orchestra on Capitol, and it was sung by Bing Crosby and the Andrews Sisters on Decca; it was heard in the film Here Come the Waves and was nominated for an Academy Award.
- First recording: **Johnny Mercer with The Pied Pipers and Paul Weston and His Orchestra**, 1944-10-04. Wikipedia states that Mercer recorded it with the Pied Pipers and Paul Weston's orchestra on 4 October 1944 for Capitol 180 (flip side There's a Fellow Waiting in Poughkeepsie). It first charted on 4 January 1945 and peaked at number two. No earlier recording is known.
- Facts: Wikipedia credits music to Harold Arlen and lyrics to Johnny Mercer; Mercer said his publicity agent heard Father Divine preach about accentuating the positive. | Mercer's Capitol 180 record reached number two on the Billboard chart in January 1945, spent 13 weeks there and also reached number four on the Harlem Hit Parade. | Bing Crosby and the Andrews Sisters recorded it for Decca (23379) on 8 December 1944 and also reached number two; Artie Shaw with Imogene Lynn cut it for Victor 20-1612 (Wikipedia, DAHR). | The song was nominated for the Academy Award for Best Original Song in 1945 and Mercer's recording went into the Library of Congress National Recording Registry in 2015. | Ella Fitzgerald sang it on her Harold Arlen Songbook (1960-61), Aretha Franklin on The Electrifying Aretha Franklin (1961-62), and Paul McCartney recorded it in 2012 (Wikipedia, Beatles Bible).
- Sources: Wikipedia: Ac-Cent-Tchu-Ate the Positive https://en.wikipedia.org/wiki/Ac-Cent-Tchu-Ate_the_Positive ; DAHR: Decca matrix L 3685, Andrews Sisters and Bing Crosby (seen through search results) https://adp.library.ucsb.edu/index.php/matrix/refer/2000270108 ; DAHR: Victor matrix D4VB-1052, Artie Shaw (seen through search results) https://adp.library.ucsb.edu/index.php/matrix/refer/300001922 ; Wikipedia: Ella Fitzgerald Sings the Harold Arlen Songbook https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_the_Harold_Arlen_Songbook
- Dated candidates: 10

### 1070. The Frim Fram Sauce: `earliest-known`
- Composers: music Joe Ricardel; lyrics Redd Evans (1945).
- Origin: Nonsense food novelty of 1945, with music by Joe Ricardel and words by Redd Evans, about a diner ordering things that do not exist (frim fram sauce, ossenfay, chafafa on the side). The King Cole Trio's Capitol 224 made it famous, and Ella Fitzgerald and Louis Armstrong recorded it for Decca in January 1946.
- First recording: **The King Cole Trio**, 1945-10-11. Wikipedia dates the King Cole Trio recording to 11 October 1945 (Capitol 224, number 19 on Billboard) but does not say it was first; no earlier recording was found, so the entry is marked earliest-known. DAHR lists the Armstrong and Fitzgerald Decca side on 18 January 1946.
- Facts: Wikipedia credits music to Joe Ricardel and words to Redd Evans, and says the King Cole Trio's 11 October 1945 record (Capitol 224) peaked at number 19 on Billboard. | Ella Fitzgerald and Louis Armstrong recorded it for Decca (matrix 73286, Decca 23496) on 18 January 1946 (DAHR snippet). | In 2002 the columnist William Safire proposed that frim-fram is a variant of flim-flam and that ussin-fay is pig Latin for fussing (Wikipedia; his interpretation). | Diana Krall recorded it twice, on Stepping Out (1992-93) and on All for You: A Dedication to the Nat King Cole Trio (1995-96). | Bob Haggart's orchestra recorded it in 1946 and a Carter big-band chart was broadcast on Armed Forces Radio in July 1946 (search snippets).
- Sources: Wikipedia: The Frim-Fram Sauce https://en.wikipedia.org/wiki/The_Frim-Fram_Sauce ; DAHR: Decca matrix 73286, Louis Armstrong and Ella Fitzgerald (seen through search results) https://adp.library.ucsb.edu/index.php/matrix/refer/2000301503 ; musicfactsdb: Diana Krall, Frim Fram Sauce https://musicfactsdb.com/Recording/Index/415807
- Dated candidates: 6

### 1071. What's the Use of Getting Sober (When You Gonna Get Drunk Again): `documented`
- Composers: music Busby Meyers; lyrics none credited (1942).
- Origin: Jump-blues dialogue of 1942, credited to Busby (Bubsy) Meyers, in which a father scolds his drinking son and the son shrugs it off. Louis Jordan and his Tympany Five recorded it for Decca and it was Jordan's first number one on the race-records chart.
- First recording: **Louis Jordan and His Tympany Five**, 1942-07-21. DAHR lists Decca matrix 71126, What's the use of gettin' sober, taken in New York on 21 July 1942 and issued on Decca 8645 (read through a search snippet); Wikipedia says July 1942. DAHR does not identify the composer. No earlier version is known.
- Facts: Wikipedia credits the song to Busby Meyers and calls the lyric a dialogue between a worried father and a son who loves to drink. | It was recorded on 21 July 1942 and issued as Decca 8645 with The Chicks I Pick Are Slender, Tender and Tall on the flip side; it was reissued on Decca 23629 in 1946. | It reached number one on Billboard's race-record chart and stayed 14 weeks; it was Jordan's first number one (Wikipedia). | Billboard's November 1942 review praised the hot trumpet work that sets the mood. | Joe Jackson covered it on his 1981 album Joe Jackson's Jumpin' Jive, which is often cited as a forerunner of the 1990s swing revival.
- Sources: Wikipedia: What's the Use of Getting Sober (When You Gonna Get Drunk Again) https://en.wikipedia.org/wiki/What%27s_the_Use_of_Getting_Sober_(When_You_Gonna_Get_Drunk_Again) ; DAHR: Decca matrix 71126, Louis Jordan (seen through search results) https://adp.library.ucsb.edu/index.php/matrix/refer/2000299239 ; Wikipedia: Louis Jordan discography https://en.wikipedia.org/wiki/Louis_Jordan_discography
- Dated candidates: 2

### 1072. Ration Blues: `documented`
- Composers: music Louis Jordan; Antonio Cosey; Collenane Clark; lyrics none credited (1943).
- Origin: Wartime jump blues of 1943 by Louis Jordan, Antonio Cosey and Collenane Clark that grumbles about rationing of sugar, meat, jelly, gasoline and rubber. Jordan's Decca record reached number one on the R&B chart and number 11 on the pop chart, and he performed it in a 1944 short film of the same name.
- First recording: **Louis Jordan and His Tympany Five**, 1943-10-04. DAHR lists Decca matrix L 3204, Ration blues, taken in Los Angeles on 4 October 1943 and issued on Decca 8654 (read through a search snippet); Wikipedia says October 1943. No earlier version is known.
- Facts: Wikipedia credits Louis Jordan, Antonio Cosey and Collenane Clark; the lyric lists the shortages of rationing, among them sugar, meat, jelly, gasoline and rubber. | It was recorded on 4 October 1943 in Los Angeles on the same session as Is You Is or Is You Ain't My Baby and issued as Decca 8654 with Deacon Jones on the flip side (DAHR snippet, Wikipedia). | It entered the Harlem Hit Parade on 18 December 1943, reached number one and stayed 21 weeks; by February 1944 it was number one on the R&B charts and number 11 on the pop chart. | Jordan and the Tympany Five performed it in a 1944 short film titled Ration Blues. | Wikipedia lists no other recorded versions of the song; this research found none either.
- Sources: Wikipedia: Ration Blues https://en.wikipedia.org/wiki/Ration_Blues ; DAHR: Decca matrix L 3204, Louis Jordan (seen through search results) https://adp.library.ucsb.edu/index.php/matrix/refer/2000269627 ; DAHR: Decca 8654 https://adp.library.ucsb.edu/index.php/objects/refer/315590
- Dated candidates: 1

### 1073. Mop! Mop!: `documented`
- Composers: music J. Mayo Williams; Claude Demetrius; lyrics none credited (1944).
- Origin: Jump-blues romp credited to J. Mayo Williams and Claude Demetrius that Louis Jordan and his Tympany Five recorded for Decca in March 1944; the record (Decca 8668) was issued in 1944-45 and the chart list that prompted this entry dates it 1945. Louis Armstrong's All-Stars played it live at the Crescendo Club in 1955.
- First recording: **Louis Jordan and His Tympany Five**, 1944-03-15. DAHR lists Decca matrix 71871, Mop mop, taken in New York on 15 March 1944 and issued on Decca 8668, with Eddie Roane trumpet, Louis Jordan alto saxophone and vocal, Arnold Thomas piano, Al Morgan bass and Wilmore Jones drums (read through a search snippet, Ruppli personnel note); the Wikipedia discography agrees on the recording date and lists the release year as 1945. No earlier version is known.
- Facts: DAHR credits J. Mayo Williams and Claude De Metrius as composers. | The Tympany Five session of 15 March 1944 produced Decca 8668; the Wikipedia discography lists the record under 1945. | Personnel given by DAHR from Ruppli: Eddie Roane (trumpet), Louis Jordan (alto sax, vocal), Arnold Thomas (piano), Al Morgan (bass) and Wilmore Slick Jones (drums). | Louis Armstrong's All-Stars played it at the Crescendo Club in West Hollywood on 21 January 1955; it is on the Decca set The California Concerts (DAHR matrix 88072). | Jordan's version has been reissued on compilations such as Let the Good Times Roll: The Anthology 1938-1953.
- Sources: DAHR: Decca matrix 71871, Louis Jordan (seen through search results) https://adp.library.ucsb.edu/index.php/matrix/refer/2000300088 ; DAHR: Decca 8668 https://adp.library.ucsb.edu/index.php/objects/refer/315604 ; Wikipedia: Louis Jordan discography https://en.wikipedia.org/wiki/Louis_Jordan_discography ; DAHR: Decca matrix 88072, Louis Armstrong All-Stars (seen through search results) https://adp.library.ucsb.edu/index.php/matrix/refer/2000316289
- Dated candidates: 2

## Pending Spotify match

Only values read in a source are filled; blank = not found. "released YYYY" rows have no session date. Lengths are from the source where given.

### 1066. When My Man Comes Home

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Buddy Johnson and His Orchestra (Ella Johnson vocal) (**first**) | Ella Johnson vocal, Buddy Johnson piano and leader | 1942-07-30 | DAHR Decca matrix 71273 (snippet) https://adp.library.ucsb.edu/index.php/matrix/refer/2000299386 ; Wikipedia gives 1943 (conflict, DAHR preferred) | Decca 8655 (78), 1942-44 | Buddy Johnson: Complete Jazz Series 1942-1947 / The Very Best of Buddy Johnson |  | Jump blues / R&B big-band ballad |
| Etta Jones with Houston Person | Etta Jones vocal, Houston Person tenor saxophone | released 1998 | Search snippet: album My Buddy: Etta Jones Sings the Songs of Buddy Johnson, 1998 (lyreka.com album page; originals.be lists a 1998 cover); session date not found | HighNote, 1998 | My Buddy: Etta Jones Sings the Songs of Buddy Johnson |  | Vocal jazz / soul jazz tribute |

Dated candidates: 2 (fewer than 8: no further versions with a sourced date turned up in the searches)

### 1067. Into Each Life Some Rain Must Fall

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| The Ink Spots with Ella Fitzgerald (**first**) | Ella Fitzgerald vocal, Bill Kenny vocal (Ink Spots) | 1944-08-30 | DAHR Decca matrix 72370 (snippet) https://adp.library.ucsb.edu/index.php/matrix/refer/2000300587 ; Wikipedia https://en.wikipedia.org/wiki/Into_Each_Life_Some_Rain_Must_Fall | Decca 23356 (78), 1944 | Ella Fitzgerald and The Ink Spots: Decca compilation |  | Vocal jazz / pop vocal group |
| Teresa Brewer |  | released 1953 | Wikipedia https://en.wikipedia.org/wiki/Into_Each_Life_Some_Rain_Must_Fall (charted 1953 on Coral, peak 23); session date not found | Coral (78), 1953 | Teresa Brewer: Coral compilation |  | Pop vocal |
| Frankie Avalon |  | released 1959 | Wikipedia (album The Young Frankie Avalon, 1959); session date not found | Chancellor, 1959 | The Young Frankie Avalon |  | Pop vocal |
| Kay Starr | Kay Starr vocal, Van Alexander orchestra | released 1960 | Wikipedia https://en.wikipedia.org/wiki/Losers,_Weepers (Capitol T-1303, 1960); session date not found | Capitol T-1303, 1960 | Losers, Weepers |  | Vocal jazz / pop vocal |
| Ella Fitzgerald with Count Basie and His Orchestra | Ella Fitzgerald vocal, Count Basie piano, Frank Wess and Frank Foster reeds, Freddie Green guitar, Sonny Payne drums, Quincy Jones arranger | 1963-07-15 / 1963-07-16 | Wikipedia https://en.wikipedia.org/wiki/Ella_and_Basie! (session July 15-16, 1963, no per-track date) | Verve V-4061, 1963 | Ella and Basie! | 3:20 | Swing big band vocal |
| Cliff Richard and The Shadows |  | released 1965 | Wikipedia (Finders Keepers soundtrack, Columbia SCX 6079, 1965); session date not found | Columbia SCX 6079, 1965 | Finders Keepers |  | Pop soundtrack |
| Smokey Robinson |  | released 1980 | Wikipedia (album Warm Thoughts, Tamla, 1980; entry garbled); session date not found | Tamla, 1980 | Warm Thoughts | 4:34 | Soul vocal |
| Dianne Reeves |  | released 2005 | Wikipedia (album Good Night, and Good Luck, 2005); session date not found | Concord, 2005 | Good Night, and Good Luck (Music from the Motion Picture) |  | Vocal jazz |

Dated candidates: 8

### 1068. Gotta Be This or That

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Benny Goodman and His Orchestra (**first**) | Benny Goodman clarinet and leader, Sunny Skylar arranger | 1945-04-27 | 45worlds Columbia 36813 (snippet) https://mail.45worlds.com/78rpm/record/36813 | Columbia 36813 (78), 1945 | Benny Goodman: Columbia 1945 compilation |  | Swing big band vocal |
| Glen Gray and the Casa Loma Orchestra |  | 1945-05-15 | DAHR Decca matrix 72861 (snippet; date as given in the search summary) https://adp.library.ucsb.edu/index.php/matrix/detail/2000301078/72861-Gotta_be_this_or_that | Decca (78), 1945 | Glen Gray and the Casa Loma Orchestra: Decca compilation |  | Swing big band |
| Sammy Kaye and His Orchestra | Nancy Norman and the Kaye Choir vocal | 1945-06-11 | DAHR Victor 20-1684 / matrix D5VB-0297 (snippet) https://adp.library.ucsb.edu/index.php/objects/refer/16113 | Victor 20-1684 (78), 1945 | Sammy Kaye: Victor 1945 compilation |  | Sweet-swing band vocal |
| Ella Fitzgerald with Marty Paich Dek-Tette | Ella Fitzgerald vocal, Bud Shank alto saxophone, Bill Holman tenor saxophone, Lou Levy piano, Joe Mondragon bass, Mel Lewis drums | 1958-11-22 / 1958-11-23 | Wikipedia https://en.wikipedia.org/wiki/Ella_Swings_Lightly (two sessions, track split unclear) | Verve MG V-4021, 1958 | Ella Swings Lightly | 3:05 | Vocal jazz / swing |

Dated candidates: 4 (fewer than 8: no further versions with a sourced date turned up in the searches)

### 1069. Ac-Cent-Tchu-Ate the Positive

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Johnny Mercer with The Pied Pipers and Paul Weston Orchestra (**first**) | Johnny Mercer vocal, The Pied Pipers vocal, Paul Weston leader | 1944-10-04 | Wikipedia https://en.wikipedia.org/wiki/Ac-Cent-Tchu-Ate_the_Positive | Capitol 180 (78), 1944 | Johnny Mercer: Capitol compilation |  | Swing vocal novelty |
| Artie Shaw and His Orchestra | Imogene Lynn vocal, Artie Shaw clarinet and leader | 1944-11-23 | DAHR Victor matrix D4VB-1052 (snippet; date as given in the search summary) https://adp.library.ucsb.edu/index.php/matrix/refer/300001922 | Victor 20-1612 (78), 1945 | Artie Shaw: Victor 1944-45 compilation |  | Swing big band vocal |
| Bing Crosby and The Andrews Sisters with Vic Schoen | Bing Crosby vocal, Andrews Sisters vocal, Vic Schoen conducting | 1944-12-08 | Wikipedia https://en.wikipedia.org/wiki/Ac-Cent-Tchu-Ate_the_Positive ; DAHR Decca matrix L 3685 https://adp.library.ucsb.edu/index.php/matrix/refer/2000270108 | Decca 23379 (78), 1945 | Bing Crosby and The Andrews Sisters: Decca compilation |  | Swing vocal |
| Louis Armstrong and His Orchestra (live, New Zanzibar) |  | 1945-02-13 | Search snippet (dippermouth.blogspot.com, 2010): live version from the New Zanzibar, New York, 13 February 1945; no studio recording exists https://dippermouth.blogspot.com/2010/01/accentuate-positive.html | Unissued at the time (later issue) | Louis Armstrong live compilation (unverified) |  | Swing live broadcast |
| Perry Como |  | released 1958 | Search snippet (SecondHandSongs/Wikipedia listing: Como recorded it in 1958 and 1980); session date not found | RCA Victor, 1958 | Perry Como: RCA Victor album |  | Pop vocal |
| Ella Fitzgerald with Billy May | Ella Fitzgerald vocal, Billy May arranger and conductor, Benny Carter alto saxophone, Plas Johnson tenor saxophone, Paul Smith piano, Joe Mondragon bass, Alvin Stoller drums | 1960-08-01 / 1961-01-14 | Wikipedia https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_the_Harold_Arlen_Songbook (infobox range; personnel section ends July 1961, no per-track date) | Verve MG VS-4057-2, 1961 | Ella Fitzgerald Sings the Harold Arlen Songbook | 3:37 | Vocal jazz |
| Aretha Franklin | Aretha Franklin vocal and piano, Richard Wess arranger | 1961-07-11 / 1962-01-25 | Wikipedia https://en.wikipedia.org/wiki/The_Electrifying_Aretha_Franklin (range for whole album, no per-track date) | Columbia, 1962 | The Electrifying Aretha Franklin | 2:18 | Soul / pop vocal |
| Dr. John |  | released 1989 | Search snippet (SecondHandSongs performance 42607, listed under Ac-Cen-Tchu-Ate the Positive, 1989); crowd-edited, session date not found https://secondhandsongs.com/performance/42607 | Warner Bros., 1989 | In a Sentimental Mood |  | New Orleans R&B vocal |
| Cliff Richard |  | released 2010 | Search snippet (Wikipedia / Beatles Bible list Cliff Richard 2010); session date not found | EMI, 2010 | Bold as Brass |  | Pop big band vocal |
| Paul McCartney |  | released 2012 | Search snippet (the-paulmccartney-project.com: released in 2012); session date not found; Beatles Bible refused (403) | Hear Music, 2012 | Kisses on the Bottom (unverified album) |  | Pop standards vocal |

Dated candidates: 10

### 1070. The Frim Fram Sauce

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| The King Cole Trio (**first**) | Nat King Cole piano and vocal, Oscar Moore guitar, Johnny Miller bass | 1945-10-11 | Wikipedia https://en.wikipedia.org/wiki/The_Frim-Fram_Sauce (personnel not given by the source; names are the trio of the period, unverified) | Capitol 224 (78), 1945 | The Nat King Cole Trio: The Complete Capitol Recordings |  | Jazz trio vocal |
| Ella Fitzgerald and Louis Armstrong | Louis Armstrong trumpet and vocal, Ella Fitzgerald vocal | 1946-01-18 | DAHR Decca matrix 73286 (snippet) https://adp.library.ucsb.edu/index.php/matrix/refer/2000301503 ; Wikipedia | Decca 23496 (78), 1946 | Ella Fitzgerald and Louis Armstrong: Decca compilation (The Complete Ella and Louis) |  | Swing vocal duet |
| Bob Haggart and His Orchestra |  | released 1946 | Search snippet (Syncopated Times / SecondHandSongs-style listing: recorded 1946); session date not found | Decca? (78), 1946 (label unverified) | Bob Haggart: 1946 compilation |  | Swing band novelty |
| Buddy Rich (live) | Buddy Rich vocal and drums | released 1991 | Search snippet (jazzmusicarchives.com: One Night Stand (live), Bandstand BDCD 1528, 1991); recording date not found | Bandstand BDCD 1528, 1991 | One Night Stand (Live) |  | Big band live |
| Diana Krall | Diana Krall piano and vocal, John Clayton bass, Jeff Hamilton drums | 1992-10 | Search snippet (radioswissjazz.ch gives 1993; another source gives October 1992 for the Stepping Out session; conflict, month from one source) https://radioswissjazz.ch/en/music-database/title/1330b6b552bf1b022e32023351b3ad6a86 | Justin Time, 1993 | Stepping Out |  | Vocal jazz trio |
| Diana Krall | Diana Krall piano and vocal, Russell Malone guitar, Paul Keller bass | 1995-10 | Search snippet (musicfactsdb.com Recording 415807: session October 1995, first released 12 March 1996; crowd-edited) https://musicfactsdb.com/Recording/Index/415807 | Impulse!, 1996 | All for You: A Dedication to the Nat King Cole Trio |  | Vocal jazz trio (Cole tribute) |

Dated candidates: 6 (fewer than 8: no further versions with a sourced date turned up in the searches)

### 1071. What's the Use of Getting Sober (When You Gonna Get Drunk Again)

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Louis Jordan and His Tympany Five (**first**) | Louis Jordan alto saxophone and vocal, Tympany Five | 1942-07-21 | DAHR Decca matrix 71126 (snippet) https://adp.library.ucsb.edu/index.php/matrix/refer/2000299239 ; Wikipedia Louis Jordan discography | Decca 8645 (78), 1942 | Louis Jordan: Let the Good Times Roll, The Anthology 1938-1953 |  | Jump blues |
| Joe Jackson | Joe Jackson vocal, Dave Houghton drums, Graham Maby bass (album band, unconfirmed for this track) | released 1981 | Wikipedia https://en.wikipedia.org/wiki/Jumpin%27_Jive (single June 1981, A&M; album Joe Jackson's Jumpin' Jive 1981); session date not found | A&M, 1981 | Joe Jackson's Jumpin' Jive |  | Jump blues revival |

Dated candidates: 2 (fewer than 8: no further versions with a sourced date turned up in the searches)

### 1072. Ration Blues

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Louis Jordan and His Tympany Five (**first**) | Louis Jordan alto saxophone and vocal, Tympany Five | 1943-10-04 | DAHR Decca matrix L 3204 (snippet) https://adp.library.ucsb.edu/index.php/matrix/refer/2000269627 ; Wikipedia https://en.wikipedia.org/wiki/Ration_Blues | Decca 8654 (78), 1943 | Louis Jordan: Let the Good Times Roll, The Anthology 1938-1953 | 3:04 | Jump blues |

Dated candidates: 1 (fewer than 8: no further versions with a sourced date turned up in the searches)

### 1073. Mop! Mop!

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Louis Jordan and His Tympany Five (**first**) | Louis Jordan alto saxophone and vocal, Eddie Roane trumpet, Arnold Thomas piano, Al Morgan bass, Wilmore Jones drums | 1944-03-15 | DAHR Decca matrix 71871 (snippet) https://adp.library.ucsb.edu/index.php/matrix/refer/2000300088 ; Wikipedia Louis Jordan discography | Decca 8668 (78), 1944-45 | Louis Jordan: Let the Good Times Roll, The Anthology 1938-1953 |  | Jump blues |
| Louis Armstrong and His All-Stars (live, Crescendo Club) | Louis Armstrong trumpet and vocal, All-Stars | 1955-01-21 | DAHR Decca matrix 88072 (snippet) https://adp.library.ucsb.edu/index.php/matrix/refer/2000316289 | Decca, The California Concerts (LP set), 1955 | The California Concerts (Live) |  | Dixieland-swing live |

Dated candidates: 2 (fewer than 8: no further versions with a sourced date turned up in the searches)

## Spotify matching (2026-12-07)

24 recordings matched from 35 search queries. Picks per tune are the row numbers of the pending tables above; rows not listed were left out.

- 1066 When My Man Comes Home: 01 (first), 02.
- 1067 Into Each Life Some Rain Must Fall: 01 (first), 03, 04, 05. Out: 02 Teresa Brewer (the hits are on the later album Time for Teresa, not the 1953 Coral single); 06 Cliff Richard (Spotify dates Finders Keepers 1966, the notes 1965; left out until checked); 07 Smokey Robinson ("Into Each Rain Some Life Must Fall" is his own, different song); 08 (no hit).
- 1068 Gotta Be This or That: 01 (first), 02, 04. Out: 03 (no hit).
- 1069 Ac-Cent-Tchu-Ate the Positive: 02, 03, 05, 06, 07, 10. Out: 01 Johnny Mercer (first; no hit); 04 Louis Armstrong (unissued live recording, source unverified); 08, 09 (no hit). 06 and 07 are dated to the release year, because the notes give only the album's session range.
- 1070 The Frim Fram Sauce: 01 (first), 02, 05, 06. Out: 03 Bob Haggart (the only hit is the Ella and Louis record, on which Haggart led the band; it is row 02); 04 Buddy Rich (the hit is on a 2020 compilation, not clearly the 1991 live album).
- 1071 What's the Use of Getting Sober: 01 (first), 02.
- 1072 Ration Blues: 01 (first). All three hits run 3:08–3:10 against the notes' 3:04.
- 1073 Mop! Mop!: 01 (first), 02.
