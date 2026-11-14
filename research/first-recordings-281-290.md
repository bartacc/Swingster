# Research notes: first recordings and recording dates (#281–#290)

How the first recordings and dates in [`src/data/songs-281-290.ts`](../src/data/songs-281-290.ts) were chosen.
Written in November 2026.

**Status:** Spotify matching done on 2026-11-14 (82 search lines plus one five-line re-search); 62 recordings matched, see [Spotify matching](#spotify-matching). Pollack (#281) and Dorsey (#290) first recordings are not on Spotify as far as found.

## Method

| Source | Used for | Notes |
|---|---|---|
| JazzStandards.com page text (local copy) | History, facts, "Jazz History Notes" recommendations, sample list | Rarely gives session dates. |
| ClassicJazzStandards.com | Not available | None of these ten tunes has a CJS page. |
| UCSB DAHR (adp.library.ucsb.edu) | 78-rpm matrix dates | Read through web-search result snippets; direct fetches were blocked. |
| Wikipedia song/album articles | Earliest recordings, album session dates | Often year-only. |
| SecondHandSongs | Not used | Bot check. |

Extended research (November 2026): second round for the Pending Spotify match rows. Sources read: Wikipedia album and song articles (via WebFetch: Stan Getz and the Oscar Peterson Trio, Saxophone Supremacy, A Jazz Message, Soul Shack, Oscar Peterson and Roy Eldridge, Alone, Live at Donte's, Moment to Moment, Contrasts, Ella Fitzgerald Rodgers and Hart and Cole Porter Song Books, Sonny Side Up, After Midnight, Sinatra and Strings, Lena on the Blue Side, Snowbound, Waltz for Debby, Highlights from the Plugged Nickel, Miles Davis in Europe, Moment of Truth, So Near So Far, The Famous 1938 Carnegie Hall Jazz Concert, Jazz Contrasts, Helen Merrill, Cannonball Adderley and Strings, Clifford Brown Memorial, A Date with Jimmy Smith, Far Wes, Ahmad Jamal at the Blackhawk, Standards Live, The Astaire Story, Kenton Live from the Las Vegas Tropicana, The Great Kai and J.J., Sinatra and Jobim), JazzStandards.com recommendation lists, bloggingtonybennett.com, SomethingElse Reviews, JazzWax and Michael Minn's Armstrong All-Stars discography (page truncated, only film and radio entries seen). DAHR (UCSB), MusicBrainz, jazzmusicarchives and others appear only through web-search result snippets, flagged "(snippet)" in the rows; DAHR direct fetches were not attempted. Sites that refused: allaboutjazz.com (403) and koramusic.app (403), neither retried or worked around. Several guessed Wikipedia titles returned 404 (Here's to Life, Piano Starts Here, Oscar Peterson Cole Porter Song Book, The Great Kai & J.J. under another spelling, I Concentrate on You album); the right pages were then found by search or not found, and no version was dropped on the strength of a 404. Where sources disagreed, the row says so and gives only the common ground: Milestones (1958 recording dates), Astaire Story (1952 vs 1953), Kenton Tropicana (1958 vs 1959), Great Kai and J.J. (Nov 2 common), Zardi's (1955 only), Shirley Horn (1991 vs 1991-92), Getz/Peterson CD bonus track vs 1958 LP. No page contained instructions aimed at the researcher.

`earliest-known` = earliest dated recording found, no source says it was first. `documented` = a source says
so explicitly. **No tune in this batch qualifies as `documented`.** Dates are session dates, not release dates.

## Per-song findings

### 281. Sunday — `earliest-known`
- **Earliest found:** Ben Pollack's Californians, **1926-09-14**, Webster Hotel, Chicago, Victor BVE-36238 (DAHR).
- Others in DAHR: Sam Lanin's orchestra (Irving Kaufman) approx. 1926-10-07; Jean Goldkette with Keller Sisters and Lynch 1926-10-15; Broadway Bellhops 1926-10-22; Gene Austin 1926-12-31. Cliff Edwards (No. 3, Perfect 11633, 1927): session date not found.
- Writer credits conflict: JazzStandards.com lists all four as "words and music"; Wikipedia gives music Chester Conn, lyrics Styne/Krueger/Miller; DAHR gives Miller as lyricist. I used the DAHR split.

### 282. When the Saints Go Marching In — `earliest-known`
- **Earliest:** Paramount Jubilee Singers, mid-**1923-11**, Paramount 12073, titled "When All the Saints Come Marching In" (Wikipedia). Others: Four Harmony Kings 1924-11, Elkins-Payne Jubilee Singers c. 1924-11-24.
- Louis Armstrong and his Orchestra, **1938-05-13**, New York, Decca 2230 (Dippermouth blog, JazzStandards.com): Armstrong, Shelton Hemphill, J.C. Higginbotham, Rupert Cole, Charlie Holmes, Bingie Madison, Luis Russell, Lee Blair, Pops Foster, Paul Barbarin.
- Bunk Johnson: Wikipedia gives 1944-08-02 (American Music); DAHR gives the Victor session 1945-12-19 (matrix D5VB-0996; Johnson, George Lewis, Jim Robinson, Lawrence Marrero). JazzStandards.com says the American Music record was 1945. Treat the 1944 date as Wikipedia-only.
- Tune is traditional; the 1896 Black/Purvis hymn is a different song.

### 283. A Time for Love — `earliest-known` (year only)
- Tony Bennett (arr. Johnny Mandel), Columbia single and album A Time for Love, **1966**; session date not found (bloggingtonybennett.com, Wikipedia album article). No source says first. JazzStandards.com's notes say Bill Evans 1967 in the text but "original recording 1968" in the credit; Bobby Hackett 1967; Joe Pass live 1974. 

### 284. There's a Small Hotel — `earliest-known`
- Hal Kemp (Skinnay Ennis), Brunswick 7634, **1936** (Wikipedia, year only; session date not found). Hit No. 1.
- Benny Goodman Orchestra with Helen Ward, **1936-06-16**, New York, Victor 25363 (DAHR BS-102066).
- Stan Getz Quartet (Al Haig, Tommy Potter, Roy Haynes), **1950-01-06**, New York, Prestige LP 7002 (The Jazz Tome, via search snippet).

### 285. I Know That You Know — `earliest-known`
- The Revelers, **1926-12-08**, Victor 20380 (DAHR BVE-37113). Nat Shilkret and the Victor Orchestra (Franklyn Baur), **1927-01-12**, Victor 20437 (DAHR BVE-37539). The show Oh, Please! opened in December 1926; I did not verify whether the Revelers' session preceded the opening.
- Jimmie Noone's Apex Club Orchestra, **1928-05-16**, Chicago (Joe Poston, Earl Hines, Bud Scott, Johnny Wells), Vocalion; Jazz Journal and Syncopated Times agree.

### 286. I Hadn't Anyone Till You — `earliest-known` (year only)
- Ray Noble (Tony Martin), Brunswick, 1938; a CD listing says Los Angeles, 1938-02-03 (unconfirmed, so year only).
- Tommy Dorsey (Jack Leonard), **1938-04-27**, Victor 25848 (DAHR BS-022921). Connee Boswell 1938-06-15 (Wikipedia). Billie Holiday with Jimmy Rowles, Velvet Mood, **1955-08-23/25**, Los Angeles. Coleman Hawkins, Soul, **1958-11-07**, Van Gelder Studio (Kenny Burrell, Ray Bryant, Wendell Marshall, Osie Johnson).

### 287. Milestones — `earliest-known`
- Miles Davis sextet, **1958-02-04**, Columbia 30th Street Studio (Wikipedia album article: Feb 4 and Mar 4 sessions; track split puts the title track, then called "Miles", on Feb 4).
- JazzStandards.com says "April of 1957", which contradicts this; not used.
- Extended research (Nov 2026): the Wikipedia composition article and MusicBrainz also say 1958-02-04, but AllMusic (search snippet) says 1958-04-02/03 and Wikipedia's 1958 Miles article loosely says "April 1958". Under the "give only what the sources agree on" rule the catalog date for the first recording should be read as 1958 (day disputed); `firstRecording.recorded` is left unchanged here for the catalog update to decide. Booker Little's "Milestones" is credited to John Lewis on Wikipedia, so it is probably the 1947 bebop tune, not Davis's.
- Booker Little 4 and Max Roach (George Coleman), **1958-10** (Wikipedia mirror; track credited to John Lewis on Wikipedia's track list, so confirm it is Davis's tune). Bill Evans Trio, Village Vanguard, **1961-06-25**. Miles Davis in Europe, Antibes, **1963-07-27**. Miles in Berlin, **1964-09-25**. Plugged Nickel, Chicago, December 1965 (day not verified).


### 288. China Boy — `earliest-known`
- McKenzie and Condon's Chicagoans, **1927-12-08**, Chicago, OKeh 41011 (DAHR W82031; Jimmy McPartland, Bud Freeman, Frank Teschemacher, Joe Sullivan, Eddie Condon, Jim Lanigan, Gene Krupa).
- Paul Whiteman (Bix Beiderbecke), **1929-05-03**, Columbia (DAHR W148409). Red Nichols and His Five Pennies **1930-07-02** (MusicBrainz only). Benny Goodman Trio, **1936-04-23**, Victor 25333 (DAHR; MusicBrainz says 04-24, so day uncertain). Bechet–Spanier Big Four, **1940** (28 March or 6 April, sources differ), H.R.S.

### 289. Falling in Love with Love — `earliest-known`
- Frances Langford with Harry Sosnik, **1938-12-13**, Los Angeles, Decca 25418 (DAHR DLA 1655). Show opened 1938-11-23.
- Clifford Brown with the Swedish All Stars (Quincy Jones arrangements), **1953-09-15**, Stockholm (one review gives that date; Wikipedia's track split could put it on the 1953-06-11 New York date, so partly confirmed).
- Cannonball Adderley with strings 1955, Kenny Dorham (Jazz Contrasts) 1957: session dates not found.

### 290. I Concentrate on You — `earliest-known`
- Tommy Dorsey (Anita Boyer), **1939-12-28**, Victor 26470 (DAHR BS-044527; a Portuguese article says 29 December).
- Eddy Duchin (Stanley Worth), Columbia 35369, charted 1940-09-28, session date not found. Fred Astaire, Verve/Norman Granz, **1952-12** Los Angeles. Others (Sinatra 1950, Dinah Washington 1955, Kenton 1958/59, J.J. Johnson and Kai Winding 1960): session dates not confirmed.

## Pending Spotify match

Columns: Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style. Blank = not read in a source. "*" = earliest found.

### 281. Sunday
| Performer | Personnel | Session | Date source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Ben Pollack's Californians * | | 1926-09-14 | DAHR | Victor | Ben Pollack vol. 1 (Jazz Oracle) | ~3:00 | Dance band |
| Jean Goldkette Orchestra (Keller Sisters and Lynch) | | 1926-10-15 (partial: snippet) | DAHR | | | ~3:00 | Dance band |
| Bud Freeman | | 1939-09-18 | DAHR Decca 66605 | Decca 2849 | Classics 811 (1939–40) | ~3:00 | Swing / Chicago |
| Benny Carter Orchestra | | 1941-10-16 | DAHR BS-066792 | Bluebird B-11341 | They All Had Rhythm? (page lists '45–'46, check) | ~2:41 | Swing |
| Stan Getz and the Oscar Peterson Trio | Peterson, Ray Brown, Herb Ellis | 1957-10-10 | catalog listings | Verve | Stan Getz and the Oscar Peterson Trio | | Cool / mainstream |
| Frank Sinatra | | 1954 (Swing Easy!, day not found) | Wikipedia | Capitol | Swing Easy! / Concepts | | Vocal jazz |
| Stan Getz and the Oscar Peterson Trio (update: Getz row above) | Getz tenor sax, Peterson piano, Ellis guitar, Brown bass | 1957-10-10 (Capitol Studios, Hollywood; album session date, "Sunday" is a CD bonus track first issued on the 1959 Verve LP Getz and Mulligan / Getz and the Peterson Trio) | Wikipedia https://en.wikipedia.org/wiki/Stan_Getz_and_the_Oscar_Peterson_Trio | Verve 1959 LP (not on the 1958 original) | Stan Getz and the Oscar Peterson Trio (CD, track 10) | 6:08 | Cool / mainstream |
| Sonny Stitt (Saxophone Supremacy) | Stitt alto sax, Lou Levy piano, Leroy Vinnegar bass, Mel Lewis drums | 1959-12-23 | Wikipedia https://en.wikipedia.org/wiki/Saxophone_Supremacy (Radio Recorders, Los Angeles; JazzWax agrees "December 1959") | Verve 1961 | Saxophone Supremacy | 3:54 | Bebop / mainstream |
| Sonny Stitt with Art Blakey (A Jazz Message) | Stitt tenor/alto sax, McCoy Tyner piano, Art Davis bass, Art Blakey drums | 1963-07-16 | Wikipedia https://en.wikipedia.org/wiki/A_Jazz_Message (Van Gelder Studio) | Impulse! 1963 | A Jazz Message | 7:23 | Hard bop |
| Sonny Stitt with Brother Jack McDuff (Soul Shack) | Stitt tenor sax, McDuff organ, Leonard Gaskin bass, Herbie Lovelle drums | 1963-09-17 | Wikipedia https://en.wikipedia.org/wiki/Soul_Shack (Van Gelder Studio) | Prestige 1963 | Soul Shack | 7:55 | Soul jazz |
| Oscar Peterson and Roy Eldridge | Eldridge trumpet, Peterson piano/organ | 1974-12-08 | Wikipedia https://en.wikipedia.org/wiki/Oscar_Peterson_and_Roy_Eldridge | Pablo 1975 | Oscar Peterson and Roy Eldridge | 5:48 | Mainstream duo |
Dated candidates: 10 (counting Sinatra year-only and the Goldkette partial date). Not re-checked this round: Goldkette exact day, Condon/Commodore "Sunday" (search snippets only give "1938", compilation date, not used), Vanderbilt Orchestra and Broadway Bellhops (DAHR matrices exist, dates not shown in snippets).

### 282. When the Saints Go Marching In
| Performer | Personnel | Session | Date source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Paramount Jubilee Singers * | | 1923-11 (mid) | Wikipedia | Paramount 12073 | | ~3:00 | Gospel / early |
| Louis Armstrong and his Orchestra | see above | 1938-05-13 | Dippermouth blog | Decca 2230 | Louis Armstrong: Decca sides | ~3:00 | Swing / New Orleans |
| Bunk Johnson's Band | | 1944-08-02 (Wikipedia only) or Victor 1945-12-19 | Wikipedia / DAHR | American Music / Victor | Bunk Johnson 1944 | | New Orleans revival |
| Louis Armstrong, Hollywood Bowl | | 1956-08-15 (live) | Dippermouth blog | | | | Live |
| Louis Armstrong (Mercury) | | 1966-04 | Dippermouth blog | Mercury | | | Pop-jazz |
| Kid Ory's Creole Jazz Band | Ory trombone, Alvin Alcorn trumpet, George Probert clarinet, Don Ewell piano, Minor Hall drums (snippet; other names garbled, omitted) | 1954-08-09/10 (Hollywood, Lester Koenig; snippet of liner notes) | rarevinyl listing https://uk.rarevinyl.com/products/kid-ory-kid-ory-s-creole-jazz-band-1954-us-vinyl-lp-album-record-l-12004-723343 (snippet) | Good Time Jazz L-12004, 1954 | Kid Ory's Creole Jazz Band 1954 | | New Orleans revival |
| Big Chief Jazzband | | 1953-05-10 (Oslo) | Wikipedia https://en.wikipedia.org/wiki/When_the_Saints_Go_Marching_In | HMV 78 | (unlikely on Spotify) | | Trad |
| Connee Boswell with the Original Memphis Five | | 1957 (year only) | Wikipedia (same page) | | | | Vocal / Dixieland |
| Louis Armstrong, Monterey Jazz Festival | | 1958-10-03 (live, opening night) | search snippet of koramusic.app (page 403, not read) (snippet) | released 2007 | Live at the 1958 Monterey Jazz Festival | | Live |
| Louis Armstrong, Chicago | | 1962-08-01 (live) | search snippet only, source not identified (snippet) | | | | Live |
| Al Hirt | Marty Paich arr./cond. | released 1963 (session date not found) | Wikipedia https://en.wikipedia.org/wiki/Our_Man_in_New_Orleans | RCA Victor 1963 (original issue) | Our Man in New Orleans | | Dixieland / pop-jazz |
| Louis Armstrong and his All-Stars, London (BBC) | Armstrong, Tyree Glenn, Joe Muranyi, Marty Napolean, Buddy Catlett, Danny Barcelona | 1968-07-02 | SomethingElse Reviews https://somethingelsereviews.com/2025/01/17/louis-armstrong-louis-in-london-2024/ | Greatest Hits Recorded Live (LP 1970, 9 of 13 tracks); Louis in London 2024 | Louis in London | | Live |
Dated candidates: 12 (several flagged snippet/year only). Searches also found Turk Murphy (Columbia CL 546, 1954), Dave Pell (Tops 1963) and Dukes of Dixieland with no session dates; not added. allaboutjazz.com answered 403 (not retried); koramusic.app 403.

### 283. A Time for Love
| Performer | Personnel | Session | Date source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Tony Bennett * | arr. Johnny Mandel | 1966 (day not found) | blog / Wikipedia | Columbia | A Time for Love | | Vocal |
| Bill Evans | solo | session date not found (JS: 1967/1968) | JazzStandards.com | Verve | Alone | | Modern piano |
| Bobby Hackett | | date unconfirmed (JS: 1967; a search snippet says the Project 3 album A Time for Love is 1968; no session date found) | JazzStandards.com | Project 3 | Memorable and Mellow | | Mainstream |
| Joe Pass | solo, Donte's | session date not found (JS: 1974 live) | JazzStandards.com | Pablo | Live at Donte's | | Guitar |
| Shirley Horn | arr. Johnny Mandel | released 1991, session date not found | JazzStandards.com | Verve | Here's to Life | | Vocal jazz |
| Jane Monheit / Roy Hargrove | | released ~2000 / late 1990s, dates not found | JazzStandards.com | | Surrender / Moment to Moment | | Contemporary |
| Bill Evans (update: Alone row above) | solo piano | 1968-09-23 to 1968-10-21 (sessions 09-23, 09-24, 09-30, 10-08, 10-14, 10-21; no per-track date; Webster Hall, New York) | Wikipedia https://en.wikipedia.org/wiki/Alone_(Bill_Evans_album) | Verve, April 1970 | Alone (track 2; an alternate take is on the 1988 CD) | 5:06 | Modern piano |
| Joe Pass trio, Donte's (update: Pass row above) | Pass guitar, Jim Hughart bass, Frank Severino drums | 1974-12-08/09 (Donte's, Los Angeles) | Wikipedia https://en.wikipedia.org/wiki/Live_at_Donte%27s_(Joe_Pass_album) | Pablo 1981 | Live at Donte's (the 1974 date and 1981 release are both from Wikipedia; a mirror says 1974 release, conflict) | 4:08 | Guitar trio |
| Oscar Peterson Quartet, Helsinki | Peterson piano, Joe Pass guitar, Dave Young bass, Martin Drew drums | 1987-11-17 (Kulttuuritalo, Helsinki) | search snippet of reviews/press (artsfuse.org, dlmediamusic.com) (snippet) | Mack Avenue 2021 | A Time for Love: The Oscar Peterson Quartet, Live in Helsinki, 1987 | | Piano / live |
| Shirley Horn with strings (arr. Mandel) | Mandel arr./cond. | 1991-09 (Wikipedia mirror and a review say September 1991; AllMusic says 1991-92: sources differ on span) | search snippets (snippet); album track list not read, JazzStandards.com lists the tune | Verve 1992 | Here's to Life | | Vocal jazz |
| Bill Watrous (A Time for Love: Plays the Music of Johnny Mandel) | | 1993 (Hollywood) | Radio Swiss Jazz database via search snippet https://www.radioswissjazz.ch/en/music-database/title/5580045e8e07f4298dff5456ab6830effbe5 (snippet) | | A Time for Love: Plays the Music of Johnny Mandel | | Trombone / big-band |
| Roy Hargrove Quintet with strings | Hargrove trumpet/flugelhorn, Sherman Irby alto sax, Larry Willis piano, Gerald Cannon bass, Willie Jones III drums; Monterey Jazz Festival Chamber Orchestra, strings arr. Cedar Walton | 1999-10-04/10 (Red Barn Studio, Big Sur) | Wikipedia https://en.wikipedia.org/wiki/Moment_to_Moment_(Roy_Hargrove_album) | Verve 2000 | Moment to Moment (track 8) | 6:11 | Contemporary ballads |
Bennett row update: Columbia album released 1966-08-29 (https://discography.bloggingtonybennett.com/album/a-time-for-love/; track 1, 3:22). The album pools sessions 1960-01-14, 1964-02-26, 1965-12-29 and 1966-06-11 and the page does not say which one holds the title track, so the session day stays unknown (one search snippet gave 1965-09-26 instead of 12-29 for the third session: conflict, not used). Bobby Hackett's Project 3 album: date still not found (Hackett LPs 1967/1968 per a search snippet), kept as unconfirmed.
Jane Monheit, Surrender (Concord): released 2007 (jazzmusicarchives snippet https://www.jazzmusicarchives.com/album/jane-monheit/surrender), session date not found, counted as release-only row.
Dated candidates: 9 counting Bennett (released 1966-08-29) and Monheit (released 2007).

### 284. There's a Small Hotel
| Performer | Personnel | Session | Date source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Hal Kemp (Skinnay Ennis) * | | 1936 (day not found) | Wikipedia | Brunswick 7634 | | ~3:00 | Dance band |
| Benny Goodman (Helen Ward) | | 1936-06-16 | DAHR | Victor 25363 | The Birth of Swing | ~3:00 | Swing |
| Stan Getz Quartet | Al Haig, Tommy Potter, Roy Haynes | 1950-01-06 | Jazz Tome | Prestige | Stan Getz Quartets | | Bop / cool |
| Oscar Peterson Trio | | at Zardi's, date not found | JazzStandards.com list | | At Zardi's | | Piano trio |
| Ella Fitzgerald | | Rodgers and Hart Songbook, date not found | JazzStandards.com list | Verve | Sings the Rodgers and Hart Songbook | | Vocal |
| Chet Baker Quartet (update: Chet Baker row above) | Baker trumpet, Gerard Gustin piano, Jimmy Bond bass, Nils-Bertil Dahlander drums (snippet) | 1955-10-24 (Paris; Wikipedia's Chet Baker in Europe gives sessions Oct 11, 14, 24 and this track falls on 24 per the snippet; MusicBrainz agrees) | search snippets of Wikipedia https://www.wikipedia.org/wiki/Chet_Baker_in_Europe and MusicBrainz (snippet) | Barclay | Chet Baker in Paris / Jazz in Paris compilations (3:48) | 3:48 | Cool |
| Erroll Garner Trio | Garner piano, Wyatt Ruther bass, Fats Heard drums, Candido Camero percussion | 1954-07-27 (Universal Recording Studio, Chicago) | Wikipedia https://en.wikipedia.org/wiki/Contrasts_(Erroll_Garner_album) | EmArcy 1954 | Contrasts (track 9) | 3:08 | Piano trio |
| Ella Fitzgerald (Buddy Bregman arr./cond.) | Ella Fitzgerald vocal | 1956-08-21 to 1956-08-31 (album range; no per-track date given) | Wikipedia https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_the_Rodgers_%26_Hart_Song_Book (update of the Ella row above) | Verve 1956 | Ella Fitzgerald Sings the Rodgers and Hart Song Book (side 3, track 3) | 2:48 | Vocal |
| Oscar Peterson Trio, Zardi's (update: Zardi's row above) | | 1955 (sources agree on the year only: Library and Archives Canada says July 1955, AllMusic 1955-11-08) | search snippets (snippet) | Pablo 1986 (first release; not issued in 1955) | At Zardi's (track 4) | 5:35 | Piano trio / live |
| Chuck Lee Sims | | 1936-07-07 | DAHR Decca matrix DLA 417 (search snippet; https://adpprod1.library.ucsb.edu/index.php/matrix/refer/2000266840) (snippet) | Decca | (unlikely on Spotify) | | Pop |
| Benny Carter and His Orchestra (vocal and instrumental takes) | | 1937-01 (two crowd-edited listings agree; venue not confirmed) | musicfactsdb.com and notebeast.com via snippet (snippet, sole sources, flagged) | | Benny Carter, Complete Edition vol. 7 1936-1937 | | Swing |
Hal Kemp: the exact session date is still not found (SecondHandSongs gives only 1936; Columbia reissue 35931 is 1941).
Dated candidates: 10 (Hal Kemp year only, Carter and Chet partly via snippets).

### 285. I Know That You Know
| Performer | Personnel | Session | Date source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| The Revelers * | | 1926-12-08 | DAHR | Victor 20380 | | ~3:00 | Vocal group |
| Nat Shilkret / Victor Orchestra | Franklyn Baur | 1927-01-12 | DAHR | Victor 20437 | | ~3:00 | Dance band |
| Jimmie Noone's Apex Club Orchestra | Joe Poston, Earl Hines, Bud Scott, Johnny Wells | 1928-05-16 | Jazz Journal | Vocalion | At the Apex Club | ~3:00 | Early jazz |
| Benny Goodman Orchestra | | 1936-03-20 | DAHR BS-100059 | Victor 25290 | | ~3:00 | Swing |
| Benny Goodman Quartet | Teddy Wilson | 1938-12-29 (DAHR; JS says 1937, check) | DAHR | Victor | Complete RCA Victor Small Group Recordings | | Swing |
| Sonny Rollins with Gillespie, Stitt | | 1957-12-19 | listing (partial) | Verve | Sonny Side Up | | Hard bop |
| Art Tatum, Just Jazz concert | | 1949 (day not found) | JazzStandards.com | | Piano Starts Here? | | Live piano |
| Sonny Rollins with Dizzy Gillespie and Sonny Stitt (update of the Rollins row above: now confirmed) | Gillespie trumpet, Stitt and Rollins tenor sax, Ray Bryant piano, Tommy Bryant bass, Charlie Persip drums | 1957-12-19 (Nola, New York) | Wikipedia https://en.wikipedia.org/wiki/Sonny_Side_Up | Verve, January 1959 | Sonny Side Up (side B, track 2) | 5:27 | Hard bop |
| Art Tatum, Just Jazz concert (update of the Tatum row above) | solo piano | 1949 (spring/May, Shrine Auditorium, Los Angeles, Gene Norman concert; exact day not found; JazzStandards.com says 1949 too) | search snippets of jazzviking blog and ECU catalog (snippet) | Just Jazz concert LP 1952 (per Goatless); compiled Columbia 1968 | Piano Starts Here (1933 studio tracks plus 1949 live; this tune is a 1949 live track, not the 1933 session) | | Solo piano / live |
| Nat King Cole Trio with Stuff Smith and others | Cole piano/vocal, John Collins guitar, Charlie Harris bass, Lee Young drums, Stuff Smith violin on this track | 1956-08 to 1956-09 (album recording period; no per-track date; Capitol Studios, Hollywood) | Wikipedia https://en.wikipedia.org/wiki/After_Midnight_(Nat_King_Cole_album) | Capitol 1957 | After Midnight (side B, track 3) | 2:28 | Vocal / small group |
| Coleman Hawkins Trio | | 1938-06-14 (Hilversum, Netherlands) | MusicBrainz release listing via search snippet (crowd-edited; SecondHandSongs year 1938 agrees) (snippet) | Panachord H 1048 | Coleman Hawkins, Complete Recordings 1929-1941 (compilation) | 2:52 | Swing |
| Art Tatum Trio | | 1944-06 (Comet T 2 78 listing; snippet only) | 45worlds via snippet (snippet) | Comet T 2 | | | Piano trio |
Notes: the Goodman Quartet row's 1938-12-29 vs JazzStandards.com 1937 conflict remains unresolved (JS page lists the Complete RCA Victor Small Group Recordings with 1937). DAHR matrices exist for Sidney Bechet (Victor BS-063824), Lionel Hampton (BS-07867) and Jimmie Noone (Decca 62831) but the snippets showed no dates, so none added. Bud Powell version: no dated source found.
Dated candidates: 12 (some year-only or snippet).

### 286. I Hadn't Anyone Till You
| Performer | Personnel | Session | Date source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Ray Noble (Tony Martin) * | | 1938 (CD listing: 02-03, unconfirmed) | Wikipedia | Brunswick | | ~3:00 | Dance band |
| Tommy Dorsey (Jack Leonard) | | 1938-04-27 | DAHR | Victor 25848 | | ~3:00 | Swing |
| Billie Holiday | Jimmy Rowles | 1955-08-23/25 | Wikipedia Velvet Mood | Clef | Velvet Mood | | Vocal |
| Coleman Hawkins | Burrell, Bryant, Marshall, Johnson | 1958-11-07 | Wikipedia Soul | Prestige | Soul | | Mainstream / hard bop |
| Mose Allison; Shorty Rogers (Jeri Southern) | | date unconfirmed (no date found for Allison or Rogers) | JazzStandards.com list | | | | |
| Connee Boswell | | 1938-06-15 | Wikipedia https://en.wikipedia.org/wiki/I_Hadn%27t_Anyone_Till_You | | | | Vocal / swing |
| Ella Fitzgerald (single) | | 1949 (Wikipedia, year only; a snippet shows Decca 1950 single, release 1950-04-01) | Wikipedia (same page) | Decca single | | | Vocal |
| Jeri Southern | | 1955 (Wikipedia gives year; unclear if session or release) | Wikipedia (same page) | Decca | The Southern Style | | Vocal jazz |
| Frank Sinatra (Don Costa arr./cond.) | Sinatra vocal | 1961-11-20/22 (Hollywood; no per-track date) | Wikipedia https://en.wikipedia.org/wiki/Sinatra_and_Strings | Reprise, January 1962 | Sinatra and Strings (track 1) | 3:44 | Vocal / strings |
| Lena Horne (Marty Gold arr./cond.) | Horne vocal, Andy Ackers piano, Al Caiola guitar, George Duvivier bass, Osie Johnson drums | 1961 (summer, New York; no exact dates) | Wikipedia https://en.wikipedia.org/wiki/Lena_on_the_Blue_Side | RCA Victor, February 1962 | Lena on the Blue Side (track 5) | 2:45 | Vocal |
| Sarah Vaughan (Don Costa arr./cond.) | Vaughan vocal | 1962 (year only) | Wikipedia https://en.wikipedia.org/wiki/Snowbound_(Sarah_Vaughan_album) | Roulette, October 1962 | Snowbound (track 2) | 3:21 | Vocal jazz |
| Ruby Braff | | 1980-03-12/13 (search snippet of jazzmusicarchives.com, album listed 1999) (snippet) | https://www.jazzmusicarchives.com/album/ruby-braff/it-had-to-be-us (snippet) | 1999 | It Had to Be Us | | Mainstream |
Not used: Ella's Songs in a Mellow Mood (a castalbums snippet lists the tune, but Wikipedia's track list for the 1954 album does not include it).
Dated candidates: 11 (several year-only or snippet).

### 287. Milestones
| Performer | Personnel | Session | Date source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Miles Davis * | Davis trumpet, Cannonball Adderley alto sax, Coltrane tenor sax, Red Garland piano, Paul Chambers bass, Philly Joe Jones drums | 1958 (CONFLICT: Wikipedia album article, Wikipedia composition article https://en.wikipedia.org/wiki/Milestones_(instrumental_composition) and MusicBrainz say 1958-02-04, with a second session 1958-03-04 for other tracks; AllMusic via search snippet says 1958-04-02/03 and the Wikipedia 1958 Miles article says only 'April 1958'; JazzStandards.com says April 1957) | Wikipedia https://en.wikipedia.org/wiki/Milestones_(Miles_Davis_album) | Columbia, 1958 (composition article says 1958-09-02) | Milestones | 5:45 (composition article) | Modal / hard bop |
| Booker Little 4 and Max Roach (WARNING: probably the OTHER tune) | Booker Little trumpet, George Coleman tenor sax, Tommy Flanagan piano, Art Davis bass, Max Roach drums | 1958-10 (Nola Penthouse Studios, New York) | Wikipedia https://en.wikipedia.org/wiki/Booker_Little_4_and_Max_Roach (track 1 'Milestones' 5:33 is credited to John Lewis, i.e. the 1947 bebop line, not Davis's 1958 tune; do not use unless a source shows it is Davis's tune; not counted) | United Artists 1959 | Booker Little 4 and Max Roach | 5:33 | Hard bop |
| Bill Evans Trio | Evans piano, Scott LaFaro bass, Paul Motian drums | 1961-06-25 (Village Vanguard; one source says 06-21, conflict, Wikipedia says 06-25 and most sources agree) | Wikipedia https://en.wikipedia.org/wiki/Waltz_for_Debby_(1962_album) | Riverside, 1962 | Waltz for Debby (side 2, track 3, credited Miles Davis) | 6:30 | Modern piano |
| Miles Davis Quintet, Antibes | Davis trumpet, George Coleman tenor sax, Herbie Hancock piano, Ron Carter bass, Tony Williams drums | 1963-07-27 (Festival Mondial du Jazz, Antibes) | Wikipedia https://en.wikipedia.org/wiki/Miles_Davis_in_Europe | Columbia, 1964-07-13 | Miles Davis in Europe | 9:15 | Post-bop |
| Miles Davis Quintet, Berlin | Shorter, Hancock, Carter, Williams | 1964-09-25 | Wikipedia | Columbia | Miles in Berlin | ~8:00 | Post-bop |
| Miles Davis Quintet, Plugged Nickel | Davis trumpet, Wayne Shorter tenor sax, Herbie Hancock piano, Ron Carter bass, Tony Williams drums | 1965-12-23 (third set; the other version is 12-22 second set, 14:04) | Wikipedia https://en.wikipedia.org/wiki/Highlights_from_the_Plugged_Nickel (Plugged Nickel, Chicago) | Highlights: Columbia/Sony; Complete box: Japan 1992 | Highlights from the Plugged Nickel / The Complete Live at the Plugged Nickel 1965 | 11:49 | Post-bop live |
| Gerald Wilson Orchestra | Wilson arr./cond., Carmell Jones, Teddy Edwards, Harold Land, Jack Wilson piano, Joe Pass guitar, Jimmy Bond bass, Mel Lewis drums (full list on page) | 1962-08-27 and 1962-09 (Pacific Jazz Studios, Los Angeles; per-track date not given) | Wikipedia https://en.wikipedia.org/wiki/Moment_of_Truth_(Gerald_Wilson_album) | Pacific Jazz 1962 | Moment of Truth (track 6) | 5:30 | Big band |
| Jimmy Smith and Wes Montgomery | Smith organ, Montgomery guitar, Grady Tate drums; bassist conflicts (Richard Davis per MusicBrainz, Ron Carter per a forum thread) | 1966-09-21 (MusicBrainz via snippet, Van Gelder Studio; a forum post agrees on September 1966) | search snippets (MusicBrainz release page, organissimo forum) (snippet; MusicBrainz sole source for the day) | Verve V6-8766, 1966 | Jimmy and Wes: The Dynamic Duo (album assignment not confirmed from a track list) | | Soul jazz |
| Joe Henderson with John Scofield | Henderson tenor sax, Scofield guitar, Dave Holland bass, Al Foster drums | 1992-10-12/14 (Power Station, New York) | Wikipedia https://en.wikipedia.org/wiki/So_Near,_So_Far_(Musings_for_Miles) | Verve, February 1993 | So Near, So Far (Musings for Miles) (track 5) | 5:57 | Post-bop |

Dated candidates: 8 counting Miles (1958, conflict), Evans, Antibes, Berlin (1964-09-25, existing), Plugged Nickel, Wilson, Smith/Montgomery (snippet), Henderson; Booker Little excluded (probably the Lewis tune). Not found: Maynard Ferguson, Tom Browne dated sources; Joe Pass Donte's 'Milestones' (1974-12-08/09) is credited to John Lewis, so also excluded.

### 288. China Boy
| Performer | Personnel | Session | Date source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| McKenzie and Condon's Chicagoans * | McPartland, Freeman, Teschemacher, Sullivan, Condon, Lanigan, Krupa | 1927-12-08 | DAHR | OKeh 41011 | Condon: Classic Sessions 1928–49? | ~3:00 | Chicago jazz |
| Paul Whiteman (Bix Beiderbecke) | | 1929-05-03 | DAHR | Columbia | | ~3:00 | Dance band |
| Red Nichols and His Five Pennies | | 1930-07-02 (MusicBrainz only) | MusicBrainz | Brunswick | Red Nichols 1926–30 | 2:49 | Early jazz |
| Benny Goodman Trio | Teddy Wilson, Gene Krupa | 1936-04-23 | DAHR | Victor 25333 | Legendary Small Groups | | Swing |
| Bechet–Spanier Big Four | Carmen Mastren, Wellman Braud | 1940 (03-28 or 04-06) | blogs / MusicBrainz | H.R.S. | Shake 'Em Up | | Trad / Dixieland |
| Frankie Trumbauer and His Orchestra | | 1934-02-23 | discography listing via search snippet (syncopatedtimes.com Trumbauer page) (snippet) | | (compilations) | | Swing |
| Django Reinhardt / Stephane Grappelli (Hot Club) | Django Reinhardt, Joseph Reinhardt, Pierre Ferret guitars, Grappelli violin (snippet; DAHR Decca 2081HPP lists Roger Chaput, Joseph Reinhardt, Louis Vola) | 1935-10-21 (MusicBrainz-type aggregator via snippet, crowd-edited, sole source; the DAHR snippet shows no date) | search snippet (snippet, sole source) | Decca / Ultraphone | Django Reinhardt, The Classic Early Recordings in Chronological Order | | Gypsy jazz |
| Teddy Hill NBC Orchestra | | 1937-04-23 (New York) | DAHR Victor BS-07930 https://adpprod1.library.ucsb.edu/index.php/matrix/refer/200027484 (snippet) | Victor | (unlikely on Spotify as separate) | | Swing |
| Benny Goodman, Carnegie Hall concert | Goodman small group (trio/quartet per Wikipedia inference; personnel for this track not stated) | 1938-01-16 (Carnegie Hall, New York) | Wikipedia https://en.wikipedia.org/wiki/The_Famous_1938_Carnegie_Hall_Jazz_Concert | Columbia SL-160, 1950 | The Famous 1938 Carnegie Hall Jazz Concert (side 3, track 7) | 4:53 | Swing live |
| Hammond Five (Lester Young) | Lester Young (snippet; full roster not read) | 1939-06-26 (Chicago) | DAHR Columbia WC2636 https://adp.library.ucsb.edu/index.php/matrix/refer/2000618697 (snippet) | Columbia / Vocalion | Lester Young compilations | | Swing / small group |
| Jack Teagarden and His Orchestra | | 1931-11-10 (two takes) | MusicBrainz via snippet (crowd-edited, sole source) (snippet) | | | 3:06 / 3:02 | Swing |
Dated candidates: 11 (McKenzie-Condon 1927 stays the earliest found; several rows snippet or MusicBrainz-sole flagged). Not used: Teddy Wilson 1939-01-27 / 1941-04-11 listings, Jimmy McPartland Decca 1939 (year only), Condon 1972-04, DAHR-only Whiteman-era dance bands.

### 289. Falling in Love with Love
| Performer | Personnel | Session | Date source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Frances Langford (Harry Sosnik) * | | 1938-12-13 | DAHR | Decca 25418 | | ~3:00 | Vocal / pop |
| Clifford Brown (Swedish All Stars) | Gullin, Domnerus, Farmer, Hallberg | 1953-09-15 (partial) | review | | Memorial | | Cool / West Coast |
| Cannonball Adderley with strings | | 1955 (day not found) | JazzStandards.com | EmArcy | Julian Cannonball Adderley and Strings | | Bebop |
| Kenny Dorham | Sonny Rollins, Hank Jones, Oscar Pettiford, Max Roach | 1957 (day not found) | JazzStandards.com | Riverside | Jazz Contrasts | | Hard bop |
| Oscar Peterson (London Concert; date unconfirmed), Ahmad Jamal and Keith Jarrett (confirmed in rows below) | | dates not found for Peterson | JazzStandards.com list | | London Concert / Blackhawk / Standards Live | | Piano |
| Clifford Brown and Art Farmer with the Swedish All Stars (update: Brown row above now fully confirmed) | Brown and Art Farmer trumpets, Arne Domnerus alto sax, Lars Gullin baritone sax, Ake Persson trombone, Bengt Hallberg piano, Gunnar Johnson bass, Jack Noren drums | 1953-09-15 (Stockholm; tracks 1-4 of Memorial) | Wikipedia https://en.wikipedia.org/wiki/Clifford_Brown_Memorial (Opus Forty blog and Jazz Music Archives snippets agree) | Prestige PRLP 7055, 1956 (posthumous) | Memorial (track 3) | 5:25 | Hard bop / Swedish |
| Helen Merrill with Clifford Brown (Quincy Jones arr./cond.) | Merrill vocal, Clifford Brown trumpet, Danny Bank, Jimmy Jones piano, Barry Galbraith guitar, Oscar Pettiford bass/cello, Bobby Donaldson drums (tracks 3-5; this tune is track 4) | 1954-12-22 to 1954-12-24 (Fine Sound Studios, New York) | Wikipedia https://en.wikipedia.org/wiki/Helen_Merrill_(album) | EmArcy 1955 | Helen Merrill (track 4) | 3:52 | Vocal jazz |
| Cannonball Adderley and strings (Richard Hayman dir., Bill Russo arr.) | Adderley alto sax, unidentified strings | 1955-10-27 (tracks 9-12 on 10-27; this tune is track 9; New York) | Wikipedia https://en.wikipedia.org/wiki/Julian_Cannonball_Adderley_and_Strings | EmArcy 1955 | Julian Cannonball Adderley and Strings | 2:33 | Strings / bebop |
| Kenny Dorham (update of Dorham row above) | Dorham trumpet, Sonny Rollins tenor sax, Hank Jones piano, Oscar Pettiford bass, Max Roach drums | 1957-05-21 (tracks 1, 2, 6 on 05-21; this tune is track 1; Reeves Sound Studio, New York) | Wikipedia https://en.wikipedia.org/wiki/Jazz_Contrasts | Riverside, October 1957 | Jazz Contrasts | 9:14 | Hard bop |
| Jimmy Smith | Smith organ, Donald Byrd trumpet, Lou Donaldson alto sax, Hank Mobley tenor sax, Eddie McFadden guitar, Art Blakey drums (Feb 11 personnel) | 1957-02-11 (Manhattan Towers, New York) | Wikipedia https://en.wikipedia.org/wiki/A_Date_with_Jimmy_Smith | Blue Note BLP 1547, 1957 | A Date with Jimmy Smith, Volume One | 12:09 | Soul jazz / hard bop |
| Wes Montgomery with the Montgomery Brothers | Wes Montgomery guitar, Pony Poindexter alto sax, Buddy Montgomery piano, Monk Montgomery bass, Louis Hayes drums (tracks 8-11) | 1958 (year only) | Wikipedia https://en.wikipedia.org/wiki/Far_Wes | Montgomeryland, 1958 (original title "Falling in Love", 6:16) | Far Wes (1990 reissue, track 10) / Montgomeryland | 6:13 | Hard bop |
| Ahmad Jamal Trio | Jamal piano, Israel Crosby bass, Vernel Fournier drums | 1962-01-31/02-01 (The Blackhawk, San Francisco; one search snippet said November 1961, conflict, Wikipedia and Argo listing agree on the 1962 date) | Wikipedia https://en.wikipedia.org/wiki/Ahmad_Jamal_at_the_Blackhawk | Argo LPS-703, 1962 | Ahmad Jamal at the Blackhawk (track 3) | 4:15 | Piano trio / live |
| Keith Jarrett Trio | Jarrett piano, Gary Peacock bass, Jack DeJohnette drums | 1985-07-02 (Palais des congres, Paris) | Wikipedia https://en.wikipedia.org/wiki/Standards_Live | ECM, January 1986 | Standards Live (track 3) | 8:44 | Piano trio / live |
Dated candidates: 10. Not used: Anita O'Day/Billy May 1960, Carmen McRae 1960, Sinatra Swings 1961, Sarah Vaughan 1963 and others from the Wikipedia notable-recordings list (years only for albums, not checked).

### 290. I Concentrate on You
| Performer | Personnel | Session | Date source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Tommy Dorsey (Anita Boyer) * | | 1939-12-28 | DAHR | Victor 26470 | | ~3:00 | Swing |
| Fred Astaire | Charlie Shavers, Flip Phillips | 1952-12 | listings | Verve | The Astaire Story | | Vocal / swing |
| Stan Kenton Orchestra | Lennie Niehaus, Jack Sheldon | 1959 live (JS) | JazzStandards.com | Capitol | At the Las Vegas Tropicana | | Big band |
| J.J. Johnson and Kai Winding | Bill Evans, Paul Chambers, Roy Haynes | 1960 (day not found) | JazzStandards.com | Impulse | The Great Kai and J.J. | | Hard bop |
| Dinah Washington | | 1955-ish, not confirmed | Wikipedia | Mercury | | | Vocal |
| Tito Puente | | 1960 (Wikipedia, year only) | Wikipedia | | | | Latin |
| Fred Astaire (update of the Astaire row above) | Astaire vocal, Charlie Shavers trumpet, Flip Phillips tenor sax, Oscar Peterson piano, Barney Kessel guitar, Ray Brown bass, Alvin Stoller drums | CONFLICT: Wikipedia says December 1952 (Radio Recorders, Hollywood); JazzStandards.com says a 1953 session. Treat as unconfirmed; original release 1953 (Wikipedia) | Wikipedia https://en.wikipedia.org/wiki/The_Astaire_Story and JazzStandards.com | released 1953 (Mercury/Clef, 4-LP set) | The Astaire Story (LP 3, side A, track 3) | 2:43 | Vocal / swing |
| Stan Kenton Orchestra, Tropicana (update of the Kenton row above) | Kenton piano/cond., Lennie Niehaus alto sax, Jack Sheldon trumpet, Kent Larsen trombone, Billy Root baritone sax; arr. Johnny Richards | CONFLICT: Wikipedia infobox says 1959-02-02 (Blue Room, Tropicana Hotel, Las Vegas) while its own lead says 1958; session date unconfirmed. Original release 1961 (Capitol T/ST 1460) | Wikipedia https://en.wikipedia.org/wiki/Kenton_Live_from_the_Las_Vegas_Tropicana | released 1961 | Kenton Live from the Las Vegas Tropicana / At the Las Vegas Tropicana (track 6) | 3:12 | Big band live |
| J.J. Johnson and Kai Winding (update of the Johnson/Winding row above) | Johnson and Winding trombones, Bill Evans piano, Paul Chambers bass, Roy Haynes drums | 1960-11-02 (Van Gelder Studio, Englewood Cliffs; per-track date from Wikipedia; The Jazz Tome lists the sessions as Nov 2, 4, 9 and Wikipedia as Oct 3 and Nov 2, 4, 8, so both agree on Nov 2 as a session day) | Wikipedia https://en.wikipedia.org/wiki/The_Great_Kai_%26_J._J. and https://thejazztome.info/jj-johnson-kai-winding-the-great-kai-jj (snippet) | Impulse! A-1 (1960 per infobox, 1961 per discography: conflict) | The Great Kai and J.J. (track 7) | 4:03 | Hard bop |
| Frank Sinatra with Antonio Carlos Jobim (Claus Ogerman arr./cond.) | Sinatra vocal, Jobim piano/guitar | 1967-01-30 and 1967-02-01 (United Western Recorders, Hollywood; per-track date not given) | Wikipedia https://en.wikipedia.org/wiki/Francis_Albert_Sinatra_%26_Antonio_Carlos_Jobim | Reprise FS 1021, March 1967 | Francis Albert Sinatra and Antonio Carlos Jobim (track 8) | 2:32 | Bossa nova vocal |
| Ella Fitzgerald (Buddy Bregman arr./cond.) | Ella Fitzgerald vocal, Paul Smith piano, Barney Kessel guitar, Joe Mondragon bass, Alvin Stoller drums, Harry Edison, Maynard Ferguson and others | 1956-02-07 to 1956-02-09 and 1956-03-27 (Hollywood; no per-track date) | Wikipedia https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_the_Cole_Porter_Song_Book | Verve, 1956-05-15 | Ella Fitzgerald Sings the Cole Porter Song Book (side 4, track 8) | 3:11 | Vocal |
| Dinah Washington (Dinah Washington Sings Cole Porter) | | released 1960 (session date not found; a 1955 single is also mentioned by Wikipedia) | Wikipedia https://en.wikipedia.org/wiki/I_Concentrate_on_You and AllMusic via snippet (Mercury MG-20604, Dec 1960 per 45worlds snippet) | Mercury 1960 | I Concentrate on You | | Vocal jazz |
| Tito Puente | | released 1960 (session date not found) | Wikipedia https://en.wikipedia.org/wiki/I_Concentrate_on_You | RCA Victor 1960 | Revolving Bandstand | | Latin jazz |
Dated candidates: 8 counting release-year rows (Astaire, Kenton, Washington, Puente) and the Dorsey first recording. Not used for lack of dates: Eddy Duchin (not in Wikipedia article), Carmen McRae When You're Away (1959), Oscar Peterson Cole Porter Song Book (1959), Mel Torme (1958), Dianne Reeves (2002 snippet, album unnamed).

## Spotify matching

Done 2026-11-14: one search of 82 lines, then one re-search of five lines with shorter queries (sun-stitt-mcduff, sun-pollack, ic-dorsey, ms-antibes, ms-plugged); none found a usable track. No DAILY CAP or RATE LIMITED. No track was reported "NOT PLAYABLE in PL". Spotify release dates were never used as session dates.

### 281. Sunday (7)
- Matched: Bud Freeman 1939-09-18 (Chicago Tenor compilation, 3:02; DAHR matrix 66605); Goldkette/Keller Sisters and Lynch 1926-10-15 (We Call It Jazz! Vol. 31, 2:58; archive.org page and DAHR name page for Frank Lynch, date not from a full matrix page); Getz and Oscar Peterson Trio 1957-10-10 (6:10); Stitt, Saxophone Supremacy 1959-12-23 (3:56); Stitt with Blakey, A Jazz Message 1963-07-16 (7:20); Peterson and Eldridge 1974-12-08 (5:45); Sinatra, Swing Easy! (2:28; year 1954 by release, `dateIsRelease`).
- Left out: Ben Pollack 1926 (first recording; two searches found only unrelated tracks); Benny Carter 1941 (hits 2:49/3:14 cannot be tied to the Bluebird side); Stitt/McDuff Soul Shack 1963 (no hit; a 7:56 "Night Letter" track is of unknown provenance).

### 282. When the Saints Go Marching In (5)
- Matched: Paramount Jubilee Singers 1923-11 (first; Take 1, 3:01, issued as "When All the Saints Come Marching In"; verify title is by design); Armstrong Decca 1938-05-13 (Decca Singles, 2:40; DAHR 63778); Bunk Johnson Victor 1945-12-19 (New York 1945-1946 compilation, 3:01, mild doubt on compilation provenance); Kid Ory 1954 (Kid Ory's Creole Jazz Band - 1954, 5:52; date from a dealer listing quoting liner notes, flagged); Armstrong All-Stars BBC 1968-07-02 (Louis in London, 3:42).
- Left out: Al Hirt (Wikipedia gives 1963 release but Spotify dates the album 1962-10-21, so dropped), Armstrong Monterey 1958 (no matching hit), Armstrong Hollywood Bowl and Chicago live (no hits).

### 283. A Time for Love (5)
- Matched: Bennett (first; album release 1966-08-29, 3:30, `dateIsRelease`); Evans, Alone 1968 (5:06); Joe Pass trio Donte's 1974-12 (note: Spotify title gives December 8-9, 1974); Hargrove 1999-10 (6:10); Watrous 1993 (5:52; year from a Radio Swiss Jazz snippet, flagged).
- Left out: Peterson Helsinki 1987 and Shirley Horn 1991/92 (dates only from snippets with no URL); Hackett, Monheit (no usable date).

### 284. There's a Small Hotel (6)
- Matched: Kemp 1936 (first; hits compilation, 3:02, year only); Goodman/Ward 1936-06-16 (Birth of Swing, 2:30; DAHR BS-102066); Getz 1950-01-06 (2:53); Chet Baker 1955-10-24 (3:47); Garner 1954-07-27 (3:10); Ella 1956-08 (2:49).
- Left out: Peterson at Zardi's 1955 (hit 5:39 fits, but no URL for the year-only date); Benny Carter 1937 (MusicBrainz-derived, no hit searched).

### 285. I Know That You Know (5)
- Matched: Revelers 1926-12-08 (first; 2:50; DAHR BVE-37113, title "I know, that you know"); Shilkret 1927-01-12 (2:41; DAHR BVE-37539); Noone 1928-05-16 (3:00; Jazz Journal); Rollins/Gillespie/Stitt 1957-12-19 (5:27); Nat King Cole 1956 (2:30).
- Left out: Goodman 1936 and Quartet 1938 (several near-identical hits, cannot tie to a session; 1938-12-29 vs 1937 conflict); Noone 1937 remake; Hawkins 1938-06-14 (MusicBrainz snippet only); Tatum 1949 (Spotify hits are Zenph re-performances or other concerts); Cole 1943/1946 transcriptions.

### 286. I Hadn't Anyone Till You (8)
- Matched: Noble (first; 1938, year only, 3:00); Dorsey 1938-04-27 (2:59; DAHR BS-022921); Boswell 1938-06-15 (3:06); Holiday 1955-08 (4:04); Hawkins 1958-11-07 (4:36); Sinatra 1961-11 (3:44); Lena Horne 1961 (2:47); Vaughan 1962 (3:21).
- Left out: Ella 1949, Jeri Southern, Ruby Braff (not searched; no usable date or hit).

### 287. Milestones (5)
- First recording: `firstRecording.recorded` changed to '1958' because sources split on February 4 against April 2-3. Miles Davis's first issue was titled "Miles". Booker Little's and Joe Pass's "Milestones" are John Lewis's tune and are not counted.
- Matched: Miles 1958 (first; 5:45 album); Evans Vanguard 1961-06-25 (6:32); Gerald Wilson 1962 (5:34); Miles Berlin 1964-09-25 (8:58); Henderson 1992-10 (5:58).
- Left out: Antibes 1963 and Plugged Nickel 1965 (two searches found only the studio track and compilations); Smith/Wes Montgomery 1966 (MusicBrainz snippet only, album not confirmed).

### 288. China Boy (6)
- Matched: McKenzie/Condon 1927-12-08 (first; 2:51; DAHR W82031); Whiteman 1929-05-03 (2:43; DAHR W148409); Goodman Trio 1936-04-23 (2:31; DAHR BS-100395); Goodman Carnegie 1938-01-16 (4:52); Hammond Five/Lester Young 1939-06-26 (2:49; DAHR snippet, personnel not read); Bechet/Spanier 1940-03-28 (3:57; which of two takes is on Spotify is unknown).
- Left out: Nichols 1930, Teagarden 1931, Trumbauer 1934 (dates from MusicBrainz or snippets with no URL); Django 1935, Teddy Hill 1937 (no hit searched).

### 289. Falling in Love with Love (9)
- Matched: Langford 1938-12-13 (first; 3:04; DAHR DLA 1655); Brown/Swedish All Stars 1953-09-15 (5:25); Merrill 1954-12 (3:53, CD compilation with Gil Evans); Adderley 1955-10-27 (2:35); Jimmy Smith 1957-02-11 (12:06); Dorham/Rollins 1957-05-21 (9:09); Wes Montgomery 1958 (Montgomeryland mono, 6:16); Jamal 1962 (4:20); Jarrett 1985-07-02 (8:41).

### 290. I Concentrate on You (6)
- Matched: Astaire 1953 (release; 2:44; session 1952 vs 1953 conflict); Ella 1956 (3:13); Puente 1960 (release; 3:13); Dinah Washington 1960 (release; 2:42); J.J. and Kai 1960-11-02 (4:00); Sinatra/Jobim 1967 (2:38).
- Left out: Dorsey/Boyer 1939-12-28 (first; re-search found only a 3:25 "Collection" track that cannot be tied to the session); Kenton Tropicana (hit 3:36 vs expected 3:12, session date conflict).
