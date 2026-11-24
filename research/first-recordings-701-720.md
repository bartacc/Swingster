# Research notes: first recordings and recording dates (#701–#720, LIGHT tier)

Data file: [`src/data/songs-701-720.ts`](../src/data/songs-701-720.ts). Written November 2026.

**Status:** Spotify matching was done on 2026-11-19 (see "Spotify matching" at the end); the earlier note said
`// TODO pending Spotify match`. Candidates below are for the later matching.

## Method

- Credits: JazzStandards.com stub pages (local text dumps), checked against Wikipedia where an article exists.
- ClassicJazzStandards.com has no page for any tune in this batch (checked against the slug list).
- Dates: Wikipedia song/album articles, UCSB DAHR matrix pages, and search snippets from library catalogs,
  45worlds, SecondHandSongs, NEPM. No direct fetch of DAHR/jazzdisco succeeded, so most dates are secondary.
- `earliest-known` everywhere: no source literally calls any of these the first recording. Earlier
  recordings were looked for only in the sources named; no full discography was checked.
- Candidate tables: performers and albums from the JazzStandards.com "Listen and Compare" lists (album
  title only; the list gives no dates). Dates appear only where a source I read gave one; "rel." = original
  release year only, session date not found. Personnel left blank unless a source gave it. Lengths not known.

Extended research (November 2026): per-tune version lists came from Wikipedia song and album articles (read one page per request; recording dates, personnel and track lengths copied from those articles), jazzdisco.org (Prestige 1952, Big Maybelle catalog), Discogs release notes, DAHR matrix pages (only as search-result snippets: direct DAHR fetches returned 403), musicfactsdb.com, jpcavanaugh.com, The Listener's Club, Fresh Sound, Time Out Lisboa, WYSO, and library-catalog / Radio Swiss Jazz / MusicBrainz data seen only in search snippets (marked "snippet"). Sites that refused or blocked: SecondHandSongs (403), DAHR (403), allaboutjazz.com (403), jazzmusicarchives.com (403), Presto (403), MusicBrainz (browser-check page, not bypassed), sandybrownjazz.co.uk and brainz.musichoarders.xyz (no DNS). No instructions were found in fetched pages. Some earlier candidate rows turned out to be wrong and are noted in the tune's "Dated candidates" line (e.g. 709 Chet Baker/Getz, Shearing, Barnet, Flanagan; 706 Getz "Reflections" is Schifrin's tune; 711 Ray Brown/Jackson). Album track-presence is stated only where a page read this session lists the track; edition-specific cases are flagged (e.g. 710 Ella/Basie outtakes, 714 none, 716 Nat Cole bonus track, 708 Drew CD edition, 706 Monk solo).

## Per-song findings

| # | Song | First recording | Certainty | Notes |
|---|---|---|---|---|
| 701 | A Sleepin’ Bee | House of Flowers original cast, 1955-01-09 | earliest-known | Cast album (Columbia, CBS 30th St); singer on this track unconfirmed. Wikipedia’s earliest dated jazz entry is Ernestine Anderson 1958. |
| 702 | I’ve Got a Feeling I’m Falling | Smith Ballew, 1929-04-03 | earliest-known | Wikipedia list; Lambert 04-05, Continental 04-17, Gene Austin 06-26, Waller 08-02. |
| 703 | Chinatown My Chinatown | American Quartet (Billy Murray), 1914 | earliest-known | Victor B-15555; day not found. Written 1906. |
| 704 | The Party’s Over | Bells Are Ringing cast, 1956-12-02 | earliest-known | Album session date. |
| 705 | Witchcraft | Frank Sinatra, 1957-05-20 | earliest-known | JazzStandards says 1951; Take Five revue claim disputed. |
| 706 | Reflections | Monk Trio (Prestige), 1952-12-18 | earliest-known | Extended research: jazzdisco.org Prestige 1952 lists Reflections (matrix 402) on Dec 18, resolving the Oct 15 vs Dec 18 conflict. |
| 707 | Send in the Clowns | Frank Sinatra, 1973 | earliest-known | Cast album and Bobby Short undated in Wikipedia; earlier version possible. |
| 708 | A Felicidade | João Gilberto, 1959 | earliest-known | Odeon 14.491; no session date. JS stub lists Salvet under music; Wikipedia says he wrote the French lyric, so placed under lyrics. |
| 709 | Strollin’ | Horace Silver Quintet, 1960-07-08 | earliest-known | Horace-Scope; "8th" from Radio Swiss Jazz/track list. |
| 710 | Robbin’s Nest | Illinois Jacquet, 1947-05-21 | earliest-known | NEPM + discography listing; DAHR shows a later Basie version (1947-12-12). |
| 711 | Squatty Roo | Johnny Hodges, 1941-07-03 | earliest-known | DAHR PBS-061346; Bluebird B-11447 issued Feb 1942. Personnel sources conflict, so none stated. |
| 712 | Jumpin’ with Symphony Sid | none | null | Sources conflict: SecondHandSongs "October 1946 / January 1947", another site Dec 1947. No agreed date. |
| 713 | Desafinado | none | null | Gilberto 78 listed as 1958 or 1959 (release only); no session date found. |
| 714 | The Mooche | Ellington/OKeh, 1928-10-01 | earliest-known | DAHR W401175; Victor remake 1928-10-30. JS year 1929. |
| 715 | Loveless Love | Ernest Hare, 1921-01-04 | earliest-known | Edison 7717; Noble Sissle Jan 1921 (Pathé 20493) undated, may be earlier. |
| 716 | Candy | Mercer/Pied Pipers/Stafford, 1944-12-06 | earliest-known | 45worlds master listing; partly confirmed. |
| 717 | What Are You Doing the Rest of Your Life | Michael Dees (film), 1969 | earliest-known | Released 1969-12-21; session date not found. A 1938 Ted Weems title is not shown to be the same song. |
| 718 | Isfahan | Ellington orchestra, 1963-07-18 | earliest-known | Extended research: Wikipedia’s track-by-track table for Studio Sessions New York 1963 (issued 1987–88) dates Isfahan 1963-07-18. Famous version Dec 1966. |
| 719 | Somewhere | West Side Story cast, 1957-09-29 | earliest-known | Wikipedia mirror/track database. |
| 720 | Estate | none | null | Written 1960 (Martino/Brighetti); no dated first recording found. |


## Per-song detail

### 701. A Sleepin’ Bee — `earliest-known`
- First recording: House of Flowers original cast, 1955-01-09. Cast album (Columbia, CBS 30th St); singer on this track unconfirmed. Wikipedia’s earliest dated jazz entry is Ernestine Anderson 1958.

### 702. I’ve Got a Feeling I’m Falling — `earliest-known`
- First recording: Smith Ballew, 1929-04-03. Wikipedia list; Lambert 04-05, Continental 04-17, Gene Austin 06-26, Waller 08-02.

### 703. Chinatown My Chinatown — `earliest-known`
- First recording: American Quartet (Billy Murray), 1914. Victor B-15555; day not found. Written 1906.

### 704. The Party’s Over — `earliest-known`
- First recording: Bells Are Ringing cast, 1956-12-02. Album session date.

### 705. Witchcraft — `earliest-known`
- First recording: Frank Sinatra, 1957-05-20. JazzStandards says 1951; Take Five revue claim disputed.

### 706. Reflections — `earliest-known`
- First recording: Monk Trio (Prestige), 1952-12-18 (Gary Mapp b, Max Roach d). Extended research (November 2026): jazzdisco.org’s Prestige 1952 discography (read) lists “Reflections” as matrix 402 at the Dec 18 session, so the Oct 15 session (other tunes) is ruled out. Source: https://www.jazzdisco.org/prestige-records/discography-1952/ . Catalog `recorded` can be refined from `1952` to `1952-12-18`.

### 707. Send in the Clowns — `earliest-known` (changed in sweep: was Sinatra 1973)
- First recording: Frank Sinatra, 1973. Cast album and Bobby Short undated in Wikipedia; earlier version possible.
- **Sweep:** Checked Sondheim Guide (cast album recorded March 18, 1973, Columbia 30th Street, Lieberson; read) and search results (Ovrtur gives March 4, 1973; Sinatra’s album sessions June 4–Aug 20, 1973). Changed to the original Broadway cast (Glynis Johns), `1973-03` (day disputed). Source: https://sondheimguide.com/nightrecs.html

### 708. A Felicidade — `earliest-known`
- First recording: João Gilberto, 1959. Odeon 14.491; no session date. JS stub lists Salvet under music; Wikipedia says he wrote the French lyric, so placed under lyrics.

### 709. Strollin’ — `earliest-known`
- First recording: Horace Silver Quintet, 1960-07-08. Horace-Scope; "8th" from Radio Swiss Jazz/track list.

### 710. Robbin’s Nest — `earliest-known`
- First recording: Illinois Jacquet, 1947-05-21. NEPM + discography listing; DAHR shows a later Basie version (1947-12-12).

### 711. Squatty Roo — `earliest-known`
- First recording: Johnny Hodges, 1941-07-03. DAHR PBS-061346; Bluebird B-11447 issued Feb 1942. Personnel sources conflict, so none stated.

### 712. Jumpin’ with Symphony Sid — `earliest-known` (changed in sweep: was null)
- First recording: none. Sources conflict: SecondHandSongs "October 1946 / January 1947", another site Dec 1947. No agreed date.
- **Sweep:** Read the Discogs release notes via the Discogs API: Blue Note’s 1995 Complete Aladdin Recordings puts tracks 1-17 to 2-4 (incl. this tune) in Chicago, October 1946; the 1978 Aladdin Sessions LP put the same Chicago session on Feb. 18, 1947 (the 1995 notes give Feb. 18, 1947 to a Los Angeles session instead). SecondHandSongs (search snippet) says Oct 1946 / Jan 1947; one liner summary says Dec 1947. Set Lester Young Sextet, `1946-10`, following the newer notes, conflict explained. Sources: https://www.discogs.com/release/2595673 , https://www.discogs.com/release/4814900

### 713. Desafinado — `documented` (changed in sweep: was null)
- First recording: none. Gilberto 78 listed as 1958 or 1959 (release only); no session date found.
- **Sweep:** Time Out Lisboa (read) says the first recording (“primeiro registo”) was by João Gilberto on Nov 10, 1958; the same date is in other bossa nova histories seen in search. Set João Gilberto, `1958-11-10`, documented. Source: https://www.timeout.pt/lisboa/pt/musica/dez-versoes-de-desafinado

### 714. The Mooche — `earliest-known`
- First recording: Ellington/OKeh, 1928-10-01. DAHR W401175; Victor remake 1928-10-30. JS year 1929.

### 715. Loveless Love — `earliest-known`
- First recording: Ernest Hare, 1921-01-04. Edison 7717; Noble Sissle Jan 1921 (Pathé 20493) undated, may be earlier.

### 716. Candy — `earliest-known`
- First recording: Mercer/Pied Pipers/Stafford, 1944-12-06. 45worlds master listing; partly confirmed.

### 717. What Are You Doing the Rest of Your Life — `earliest-known`
- First recording: Michael Dees (film), 1969. Released 1969-12-21; session date not found. A 1938 Ted Weems title is not shown to be the same song.

### 718. Isfahan — `earliest-known`
- First recording: Ellington orchestra, 1963-07-18. Extended research (November 2026): Wikipedia’s Studio Sessions New York 1963 table (read) gives 1963-07-18 for “Isfahan” (A&R Studio, New York; with Action in Alexandria, Tajm, July 18th Blues). Source: https://en.wikipedia.org/wiki/Studio_Sessions_New_York_1963 . Catalog can be refined from `1963` to `1963-07-18`. Famous version Dec 19–21, 1966.

### 719. Somewhere — `earliest-known`
- First recording: West Side Story cast, 1957-09-29. Wikipedia mirror/track database.

### 720. Estate — `earliest-known` (changed in sweep: was null)
- First recording: none. Written 1960 (Martino/Brighetti); no dated first recording found.
- **Sweep:** Italian Wikipedia (read): Martino’s 45 Estate / Ed è subito sera (La Voce del Padrone) was issued in 1960; infobox date July 12, 1960 is a release date. No session date found. Set Bruno Martino, `1960`. Source: https://it.wikipedia.org/wiki/Estate_(Bruno_Martino)

## Pending Spotify match

Columns: Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style. `*` = first recording.

### 701. A Sleepin’ Bee
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| House of Flowers cast* | | 1955-01-09 | AllMusic/Sony listing | Columbia 1955 | House of Flowers (cast) | | Show |
| Carmen McRae | Ernie Wilkins arr./dir., Art Farmer tp, Phil Woods as, Zoot Sims ts, Dick Katz p | 1959-11-10 / 11-12 (range, NYC) | Wikipedia https://en.wikipedia.org/wiki/Something_to_Swing_About | Kapp, 1960 | Something to Swing About | 2:27 | Vocal jazz / big band |
| Mel Tormé | Marty Paich arr./p, Art Pepper as, Bill Perkins ts, Frank Rosolino tb, Mel Lewis d | 1960 (only year given) | Wikipedia https://en.wikipedia.org/wiki/Mel_Tormé_Swings_Shubert_Alley | Verve, 1960 | Mel Tormé Swings Shubert Alley | 3:29 | Vocal jazz / Marty Paich Dek-tette |
| Nancy Wilson/Cannonball Adderley | Cannonball Adderley as, Nat Adderley cornet, Joe Zawinul p, Sam Jones b, Louis Hayes d | 1961-06-27 / 06-29 (vocals; instrumental tracks 08-23/24; per-track date not given) | Wikipedia https://en.wikipedia.org/wiki/Nancy_Wilson/Cannonball_Adderley | Capitol, Feb 1962 | Nancy Wilson/Cannonball Adderley | 2:32 | Soul jazz / vocal |
| Barbra Streisand | Peter Matz arr., Mel Lewis d | 1963-01-23 / 01-25 (NYC, Columbia Studio A) | Wikipedia https://en.wikipedia.org/wiki/The_Barbra_Streisand_Album | Columbia, 1963-02-25 | The Barbra Streisand Album | 4:21 | Vocal pop/jazz |
| Johnny Hartman | Illinois Jacquet ts, Kenny Burrell g, Hank Jones p, Milt Hinton b, Elvin Jones d | 1963-10-17 (Van Gelder Studio) | Wikipedia https://en.wikipedia.org/wiki/I_Just_Dropped_by_to_Say_Hello | Impulse!, 1964 | I Just Dropped by to Say Hello | 2:15 | Vocal jazz |
| Bill Evans Trio | Bill Evans p, Gary Peacock b, Paul Motian d | 1963-12-18 (Webster Hall, NYC) | Wikipedia https://en.wikipedia.org/wiki/Trio_64 | Verve, 1964 | Trio 64 | 5:30 | Modern/trio |
| Art Farmer | Art Farmer flh, Goran Strandberg p, Jan Schaffer g, Red Mitchell b (per Wikipedia discography) | 1974-01-04 / 01-06 (snippet) | AllMusic https://www.allmusic.com/album/mw0001012552 | Sonet/Grammofonverket, 1974-76 | A Sleeping Bee | | Mainstream |
| Stan Getz | Stan Getz ts, Gary Burton vib, Kenny Burrell g, George Duvivier b, Joe Hunt d, Lalo Schifrin arr./cond. | 1963-10-21 (tracks 3–5 and 8 on that date; NYC) | Wikipedia https://en.wikipedia.org/wiki/Reflections_(Stan_Getz_album) | Verve, 1964 | Reflections | 2:41 | Cool / bossa-strings |
| Ernestine Anderson | | | | rel. 1958 | Ernestine Anderson | | Vocal jazz |
| June Christy | Pete Rugolo arr. | Aug 1960 (Off-Beat; 08-08 vs 08-19 conflict, track not dated) | Wikipedia (search snippet) | Capitol 1960 | Off-Beat | | Vocal jazz |

Dated candidates: 9 (incl. first and Tormé year-only; Art Farmer is a snippet; Anderson and Christy tracks undated)

### 702. I’ve Got a Feeling I’m Falling
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Smith Ballew* | | 1929-04-03 | Wikipedia https://en.wikipedia.org/wiki/I%27ve_Got_a_Feeling_I%27m_Falling | OKeh 41238 | (compilation) | | Dance band |
| Miff Mole and his Little Molers | | 1929-04-19 | same Wikipedia page | OKeh 41232 | | | Early jazz |
| Jesse Crawford (organ) | | 1929-05-07 | same Wikipedia page | Victor 21981 | | | Theatre organ (not jazz) |
| Fats Waller | | 1929-08-02 | same Wikipedia page | Victor 22092 | | | Early jazz / stride |
| Earl Hines Trio | | 1944-02-26 | same Wikipedia page | Signature 28109 | | | Swing |
| James P. Johnson | | 1944-06-08 | same Wikipedia page | Decca 23593 | | | Stride |
| Ella Fitzgerald and the Daydreamers | | 1947-12-23 | same Wikipedia page | Decca 24332 | | | Vocal jazz |
| Louis Armstrong All-Stars | Louis Armstrong tp, Trummy Young tb, Barney Bigard cl, Billy Kyle p, Arvell Shaw b, Barrett Deems d | 1955-04 / 05 (month range only) | Wikipedia https://en.wikipedia.org/wiki/Satch_Plays_Fats | Columbia, 1955 | Satch Plays Fats | | Dixieland |
| Dinah Washington | Ernie Wilkins arr./cond., Eddie Chamblee ts, Jack Wilson p, Richard Evans b, Charlie Persip d | 1957-10-01 / 10-02 / 10-04 and 11-20 (range; track not dated) | Wikipedia https://en.wikipedia.org/wiki/Dinah_Washington_Sings_Fats_Waller | EmArcy, 1957 | Dinah Washington Sings Fats Waller (The Fats Waller Songbook) | 2:23 | Vocal jazz / big band |
| Benny Goodman Sextet | | | | | Benny Goodman Sextet | | Swing (date not found; no session found in search) |

Dated candidates: 9 (Goodman undated)

### 703. Chinatown My Chinatown
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| American Quartet (Billy Murray)* | | 1914 (late 1914; day not found) | Wikipedia https://en.wikipedia.org/wiki/Chinatown,_My_Chinatown | Victor (matrix B-15555) | | | Pop |
| Red Nichols & His Five Pennies | Benny Goodman cl | 1929-08-29 | Wikipedia (same page) | Brunswick | | | Early jazz |
| Fletcher Henderson | | 1930-10-03 | Wikipedia (same page) | Columbia | | | Big band |
| Louis Armstrong and His Orchestra | Louis Armstrong tp, voc | 1931-11-03 (Chicago) | DAHR OKeh matrix W405059 (search snippet) https://adp.library.ucsb.edu/index.php/matrix/refer/2000214159 | OKeh 41534 | | | Early jazz / vocal |
| The Mills Brothers | | 1932-04-14 (snippet; MusicBrainz via search result, not read) | MusicBrainz work page https://musicbrainz.org/work/5e66dc31-15fe-3c1b-a5ae-44ac512673b1 | | The 1930's Recordings, Chronological Vol. 1 (listed on lyreka.com; track not verified) | | Vocal group |
| Slim Gaillard / Slam Stewart | Leo Watson | 1938-02-17 (snippet; MusicBrainz via search result, not read) | MusicBrainz work page (same) | | Ice Cream on Toast 1937–’47 | | Swing/novelty |
| Kid Ory’s Creole Jazz Band | | 1949 (year only) | Wikipedia (same page) | | | | Traditional jazz |
| Bing Crosby with Buddy Cole Trio | Buddy Cole | 1956-08-22 (Decca Studios, Hollywood) | Wikipedia (same page) | Decca; album New Tricks, 1957 | New Tricks | | Vocal pop |
| Jack Teagarden | | | | | Jazz Masters | | Dixieland (date not found) |

Dated candidates: 8 (Armstrong, Mills Brothers, Slim & Slam dates from search snippets; Murray and Ory are year-level; fewer sources checked: Tatum/Dorsey/Reinhardt versions mentioned by Wikipedia have no dates and no DAHR page was found)

### 704. The Party’s Over
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Bells Are Ringing cast (Judy Holliday)* | | 1956-12-02 | library catalog (earlier finding) | Columbia | Bells Are Ringing | | Show |
| Nat King Cole | Billy May arr./cond. | 1957-07-10 / 07-19 / 07-31 / 08-07 (album range; track not dated) | Wikipedia https://en.wikipedia.org/wiki/Just_One_of_Those_Things_(album) | 1957 | Just One of Those Things | 2:45 | Vocal jazz |
| Stan Kenton Orchestra | Stan Kenton p/cond., Lennie Niehaus as/arr., Bill Perkins ts, Jack Sheldon tp, Jerry McKenzie d | 1958-09-22 (Riverside Plaza Hotel, NYC) | Wikipedia https://en.wikipedia.org/wiki/The_Stage_Door_Swings | Capitol ST 1166, 1959 | The Stage Door Swings | 2:58 | Big band |
| Blossom Dearie | Blossom Dearie p/voc, Kenny Burrell g, Ray Brown b, Ed Thigpen d | 1959-04-08 / 04-09 | Wikipedia https://en.wikipedia.org/wiki/Blossom_Dearie_Sings_Comden_and_Green | Verve, 1959 | Blossom Dearie Sings Comden and Green | 4:22 | Vocal jazz |
| Judy Holliday & Gerry Mulligan | Gerry Mulligan bs, Bob Brookmeyer vtb/arr., Bernie Leighton p, Bill Crow b, Mel Lewis d | 1961-04-10 / 04-11 / 04-12 / 04-14 / 04-17 (Olmsted Studios, NYC) | Wikipedia https://en.wikipedia.org/wiki/Holliday_with_Mulligan | DRG, 1980 (unissued until then) | Holliday with Mulligan | 2:26 | Vocal / big band |
| Gene Ammons | Gene Ammons ts, Patti Bown p, George Duvivier b, Walter Perkins d | 1962 (infobox says 1962-04-13, track note 1962-09-05: conflict) | Wikipedia https://en.wikipedia.org/wiki/Late_Hour_Special | Prestige, 1964 | Late Hour Special | 5:42 | Soul jazz |
| Anita O’Day & Cal Tjader | Cal Tjader vib, Lonnie Hewitt/Bob Corwin p, Freddy Schreiber b, Johnny Rae d | 1962-02-26 / 02-28 (RCA Studios, Los Angeles) | Wikipedia https://en.wikipedia.org/wiki/Time_for_2 | Verve V6-8472, 1962 | Time for 2 | 2:20 | Latin / vocal |
| Bobby Darin | Billy May arr./cond. | 1962 (year only) | Wikipedia https://en.wikipedia.org/wiki/Oh!_Look_at_Me_Now_(album) | Capitol, 1962 | Oh! Look at Me Now | 2:26 | Vocal / big band |
| Julie London | | | | rel. 1960 | Around Midnight | | Vocal jazz (date not found) |

Dated candidates: 9 (Ammons date conflict; Darin year-only)

### 705. Witchcraft
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Frank Sinatra* | Nelson Riddle arr. | 1957-05-20 | Wikipedia https://en.wikipedia.org/wiki/Witchcraft_(1957_song) | Capitol single, 1957 | The Complete Capitol Singles Collection | | Vocal pop/jazz |
| Donald Byrd | Donald Byrd tp, Charlie Rouse ts, Pepper Adams bs, Walter Davis Jr. p, Sam Jones b, Art Taylor d | 1959-05-31 (Van Gelder Studio) | Wikipedia https://en.wikipedia.org/wiki/Byrd_in_Hand | Blue Note BLP 4019, 1959 | Byrd in Hand | 8:29 | Hard bop |
| Bill Evans Trio | Bill Evans p, Scott LaFaro b, Paul Motian d | 1959-12-28 (Reeves Sound Studios, NYC) | Wikipedia https://en.wikipedia.org/wiki/Portrait_in_Jazz | 1960 | Portrait in Jazz | 4:37 | Modern/trio |
| Ella Fitzgerald (live, Berlin) | Ella Fitzgerald voc, Lou Levy p, Herb Ellis g, Wilfred Middlebrooks b, Gus Johnson d | 1961-02-11 | Wikipedia https://en.wikipedia.org/wiki/Ella_Returns_to_Berlin | 1961 | Ella Returns to Berlin | 2:55 | Vocal jazz (live) |
| Sarah Vaughan | Quincy Jones arr./cond. | 1962 (year only; Chicago) | Wikipedia https://en.wikipedia.org/wiki/You%27re_Mine_You | 1962 | You’re Mine You | 2:55 | Vocal jazz |
| Shorty Rogers and His Giants | Shorty Rogers flh/arr., Emil Richards vib (on this track per Jazz Music Archives) | 1962-12 (United Recording, Los Angeles; track not dated) | search result for Wikipedia https://en.wikipedia.org/wiki/Jazz_Waltz_(Shorty_Rogers_album) (snippet) | Reprise, 1962–63 | Jazz Waltz | ~2:55 | West Coast |
| Frank Sinatra (remake) | Nelson Riddle arr. | 1963-04-30 | Wikipedia https://en.wikipedia.org/wiki/Witchcraft_(1957_song) | Reprise, 1963 | Sinatra’s Sinatra | | Vocal pop/jazz |
| Marvin Gaye | | 1961 (two-week sessions before June 1961 release; no dates) | Wikipedia https://en.wikipedia.org/wiki/The_Soulful_Moods_of_Marvin_Gaye | 1961-06-08 | The Soulful Moods of Marvin Gaye | 2:22 | Vocal/soul |
| Chris Connor | | | | rel. 1959 (Atlantic SD-8032) | Witchcraft | | Vocal jazz (date not found; Wikipedia page for album 404; discography lists release only) |

Dated candidates: 8 (Vaughan year only, Rogers month only)

### 706. Reflections
**Finding:** jazzdisco.org's Prestige 1952 discography (read) lists "Reflections" (matrix 402) at the **1952-12-18** session (Monk p, Gary Mapp b, Max Roach d; with Trinkle Tinkle, These Foolish Things, Bemsha Swing). The Oct 15 session (Art Blakey d) has other tunes only. So the first recording is dated 1952-12-18, resolving the conflict in the catalog (catalog can be updated from "1952" to "1952-12-18"). Source: https://www.jazzdisco.org/prestige-records/discography-1952/ . The existing "Stan Getz, Reflections" candidate is a different tune (Lalo Schifrin’s “Reflections”, track 4 of Getz’s 1964 album); do not use for Monk’s tune.

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Thelonious Monk Trio* | Thelonious Monk p, Gary Mapp b, Max Roach d | 1952-12-18 (New York) | jazzdisco.org https://www.jazzdisco.org/prestige-records/discography-1952/ | Prestige PRLP 142 (10-in.) | Thelonious / Thelonious Monk Trio (Prestige) | 2:48 | Bebop |
| Sonny Rollins (Monk on piano) | Sonny Rollins ts, Thelonious Monk p, Paul Chambers b, Art Blakey d (J.J. Johnson tb: sources disagree on whether he plays on this track) | 1957-04-14 (snippet) | Wikipedia Sonny Rollins, Vol. 2 (search result) https://en.wikipedia.org/wiki/Sonny_Rollins,_Vol._2 | Blue Note BLP 1558, Oct 1957 | Sonny Rollins, Vol. 2 | | Hard bop |
| Steve Lacy | Steve Lacy ss, Mal Waldron p, Buell Neidlinger b, Elvin Jones d | 1958-10-17 (Van Gelder Studio) | Wikipedia https://en.wikipedia.org/wiki/Reflections_(Steve_Lacy_album) | Prestige/New Jazz, 1959 | Reflections: Steve Lacy Plays Thelonious Monk | 4:09 | Modern / Monk repertoire |
| Thelonious Monk (solo) | Thelonious Monk p | 1959-10-21 / 10-22 (San Francisco; snippet. Track appears only on some CD/remaster editions, not the original LP) | Wikipedia Thelonious Alone in San Francisco (search result) https://en.wikipedia.org/wiki/Thelonious_Alone_in_San_Francisco | Riverside, 1959 | Thelonious Alone in San Francisco | ~5:02-5:08 | Solo piano |
| Tommy Flanagan Trio | Tommy Flanagan p, George Mraz b, Art Taylor d | 1982-11-30 / 12-01 (Eurosound, NYC) | Wikipedia https://en.wikipedia.org/wiki/Thelonica | 1983 | Thelonica | 7:22 | Mainstream piano trio |
| Frank Morgan Allstars | Frank Morgan as, Joe Henderson ts, Bobby Hutcherson vib, Mulgrew Miller p, Ron Carter b, Al Foster d | 1988-01-11 / 01-12 (Fantasy Studios, Berkeley; snippet) | Wikipedia Reflections (1989 Frank Morgan album) (search result) https://en.wikipedia.org/wiki/Reflections_(1989_Frank_Morgan_album) | Contemporary C-14052, 1989 | Reflections | | Post-bop |
| Wynton Marsalis | Wynton Marsalis tp, Wessell Anderson as, Wycliffe Gordon tb, Eric Reed p, Herlin Riley d | 1993-09-17 / 09-18 and 1994-10-03 / 10-04 (range) | Wikipedia (search result) https://en.wikipedia.org/wiki/Standard_Time,_Vol._4:_Marsalis_Plays_Monk | Columbia, 1999 | Standard Time Vol. 4: Marsalis Plays Monk | 6:15 | Contemporary |
| Fred Hersch (solo) | Fred Hersch p | 1997-02 (Ambient Recording Company, Stamford; snippet; medley "Crepuscule with Nellie / Reflections") | Nonesuch listing (search result) https://nonesuch.com/albums/thelonious-fred-hersch-plays-monk | Nonesuch, 1997 | Thelonious: Fred Hersch Plays Monk | | Solo piano |

Dated candidates: 8 (several dates are snippets as noted; Monk solo track availability depends on edition)

### 707. Send in the Clowns
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| A Little Night Music original Broadway cast (Glynis Johns)* | Goddard Lieberson prod. | 1973-03 (03-18 per Sondheim Guide; 03-04 per another listing) | Sondheim Guide https://sondheimguide.com/nightrecs.html | Columbia, 1973 | A Little Night Music (OBC) | | Show |
| Frank Sinatra | Gordon Jenkins arr./cond. (page does not say which arranger did this track) | 1973-06-04 to 08-20 (album sessions, Samuel Goldwyn Studios; track not dated) | Wikipedia https://en.wikipedia.org/wiki/Ol%27_Blue_Eyes_Is_Back | Reprise, 1973 | Ol’ Blue Eyes Is Back | 4:10 | Vocal |
| Sarah Vaughan (Mainstream) | Paul Griffiths arr. (track 1) | 1973–74 (year range only; NYC and LA; discography says Mainstream dates are poor) | Wikipedia https://en.wikipedia.org/wiki/Send_In_the_Clowns_(1974_Sarah_Vaughan_album) | Mainstream, 1974 | Send In the Clowns (1974) | 3:27 | Vocal jazz |
| Stan Kenton Orchestra | Stan Kenton p/cond., Tim Hagans tp, Dave Barduhn arr., Gary Hobbs d | 1975-12-03 / 12-05 (Universal Recording, Chicago; album range) | Wikipedia https://en.wikipedia.org/wiki/Kenton_%2776 | Creative World, 1976 | Kenton ’76 | 5:09 | Big band |
| Barbara Carroll | | 1976-05-27 (Kendun Recorders, Burbank; blog transcription of a session list, snippet) | https://blp1553.blogspot.com/2021/04/bn-la-645-g.html | 1976 | (not verified) | | Piano jazz |
| Sarah Vaughan with the Count Basie Orchestra | Andy Simpkins b, George Gaffney p, Freddie Green g, Harold Jones d, Sammy Nestico/Allyn Ferguson arr. | 1981-02-16 / 02-17 and 05-16 (Group IV, Hollywood; track not dated) | Wikipedia https://en.wikipedia.org/wiki/Send_In_the_Clowns_(1981_Sarah_Vaughan_album) | Pablo, 1981 | Send In the Clowns (1981) | 6:22 | Vocal jazz / big band |
| Carmen McRae | | | | | Black Magic | | Vocal jazz (date not found) |
| Zoot Sims/Bucky Pizzarelli | Buddy Rich | | | | Somebody Loves Me | | Swing (date not found) |

Dated candidates: 6 (fewer than 8: Wikipedia lists almost no dated jazz versions; ~15 versions tried — Short, Sinatra, Collins, Vaughan x2, Kenton, Basie, Evans, McRae, Zoot Sims, Carroll, Mulligan-style searches for Getz/Baker/Gordon/Peterson/Fitzgerald/Pass found no dated album)

### 708. A Felicidade
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| João Gilberto* | | 1959 (day not found) | Wikipedia https://en.wikipedia.org/wiki/A_Felicidade | Odeon 14.491 (78), 1959 | (compilation; also Chega de Saudade-era anthologies) | | Bossa nova |
| Bob Brookmeyer | Bob Brookmeyer vtb, Gary McFarland vib, Jim Hall g, Jimmy Raney g, Willie Bobo d | 1962-08-21 / 08-23 / 09-14 (NYC; track not dated) | Wikipedia https://en.wikipedia.org/wiki/Trombone_Jazz_Samba | 1962 | Trombone Jazz Samba | 3:12 | Bossa/cool |
| Charlie Byrd | Charlie Byrd g, Keter Betts b, Bill Reichenbach d | 1964 (year only; NYC) | Wikipedia https://en.wikipedia.org/wiki/Byrd_Song | 1964 | Byrd Song | 2:42 | Bossa/jazz |
| Ramsey Lewis Trio (live) | Ramsey Lewis p, Eldee Young b, Redd Holt d | 1965-05-13 / 05-14 / 05-15 (Bohemian Caverns, Washington) | Wikipedia https://en.wikipedia.org/wiki/The_In_Crowd_(Ramsey_Lewis_album) | Argo LP 757, 1965 (track titled “Felicidade (Happiness)”) | The In Crowd | 3:29 | Soul jazz |
| Bola Sete (live) | Bola Sete g, Sebastião Neto b, Paulinho da Costa d | 1966-09-17 (Monterey Jazz Festival) | Wikipedia https://en.wikipedia.org/wiki/Bola_Sete_at_the_Monterey_Jazz_Festival | 1967 (label not stated; part of a medley with Manhã de Carnaval and Samba de Orfeu) | Bola Sete at the Monterey Jazz Festival | medley 13:35 (LP) / 17:28 (CD) | Latin jazz guitar |
| Kenny Drew Trio | Kenny Drew p, Niels-Henning Ørsted Pedersen b, Albert “Tootie” Heath d | 1974-05-21 / 05-22 (Copenhagen; track not on original LP per one source, listed on CD edition) | search result for Wikipedia https://en.wikipedia.org/wiki/Dark_Beauty (snippet) | SteepleChase SCS-1016, 1974 | Dark Beauty | 6:00 | Piano trio |
| Ella Fitzgerald | Erich Bulling arr./cond., Joe Pass g, Clark Terry tp, Zoot Sims ts, Toots Thielemans harmonica, Oscar Castro-Neves g | 1980-09-17 / 09-19 and 1981-03-18 / 03-20 (Hollywood; track not dated) | Wikipedia https://en.wikipedia.org/wiki/Ella_Abra%C3%A7a_Jobim | 1981 | Ella Abraça Jobim | 2:19 | Vocal jazz / Brazilian |
| Joe Henderson | Joe Henderson ts, Eliane Elias p, Oscar Castro-Neves g, Nico Assumpção b, Paulo Braga d | 1994-09-19 / 09-20 and 1994-11-05 / 11-06 (album range; track not dated) | Wikipedia https://en.wikipedia.org/wiki/Double_Rainbow:_The_Music_of_Antonio_Carlos_Jobim | 1995 | Double Rainbow: The Music of Antonio Carlos Jobim | 4:45 | Contemporary / post-bop |
| Billy Eckstine | | | | rel. 1963 | Now Singing in 12 Great Movies | | Vocal (date not found) |
| Cal Tjader | | 1968-01-15 (Solar Heat session per NYPL/AllMusic snippet; this track not confirmed) | | Skye, 1968 | Solar Heat | | Latin jazz (not counted) |

Dated candidates: 9

### 709. Strollin’
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Horace Silver Quintet* | Blue Mitchell tp, Junior Cook ts, Horace Silver p, Gene Taylor b, Roy Brooks d | 1960-07-08 (tracks 1–3; Englewood Cliffs) | Wikipedia Horace-Scope (via search snippet) https://en.wikipedia.org/wiki/Horace-Scope ; Radio Swiss Jazz (earlier finding) | Blue Note, Nov 1960 | Horace-Scope | 4:59 | Hard bop |
| Blue Mitchell (with strings, Tadd Dameron arr.) | Blue Mitchell tp, Julian Priester tb, Britt Woodman tb, Tommy Flanagan p, Tommy Williams b, Charlie Persip d | 1960-12-27 (NYC; tracks 4–6, 8) | Wikipedia https://en.wikipedia.org/wiki/Smooth_as_the_Wind | 1961 | Smooth as the Wind | 3:16 | Hard bop with strings |
| Chet Baker Trio (live, Münster) | Chet Baker tp, Philip Catherine g, Jean-Louis Rassinfosse b | 1985-06 (7th Münster Jazz Festival) | Wikipedia https://en.wikipedia.org/wiki/Strollin%27 | Enja, 1986 | Strollin’ | 9:10 | Cool / post-bop |
| New George Shearing Quintet | George Shearing p, Louis Stewart g, Steve Nelson vib, Neil Swainson b, Dennis Mackrell d | 1994-02-14 / 02-16 (Power Station, NYC; album range, from library/search snippets) | search results (pointculture, jazzmusicarchives, library catalogs) https://www.jazzmusicarchives.com/album/george-shearing/that-shearing-sound | Telarc CD-83347, 1994 | That Shearing Sound | ~4:13 | Cool |
| Louis Hayes | Louis Hayes d, Josh Evans tp, Abraham Burton ts, Steve Nelson vib, David Bryant p, Dezron Douglas b | not found | All About Jazz review https://www.allaboutjazz.com/serenade-for-horace-by-victor-l-schermer | Blue Note, 2018 | Serenade for Horace | | Hard bop tribute (no date; not counted) |

Dated candidates: 4 (fewer than 8: the tune has few recordings; ~12 searched. Earlier row "Chet Baker–Stan Getz" was wrong: the Strollin’ album is a Chet Baker trio live set with no Getz. The earlier "George Shearing / September in the Rain" and "Charlie Barnet" rows are not supported by any source seen: Shearing’s “September in the Rain” is a 1949 recording of a different tune, and no Barnet version of this tune was found. Tommy Flanagan’s Alone Too Long has a track titled "Strollin’" credited to Kenny Clarke, a different tune.)

### 710. Robbin’s Nest
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Illinois Jacquet* | Sir Charles Thompson p, Joe Newman tp, Leo Parker bs, Al Lucas b, Shadow Wilson d | 1947-05-21 | NEPM; AAJ (earlier finding) | Apollo 769 | The Fabulous Apollo Sessions | | Swing/bop |
| Claude Thornhill Orchestra | Claude Thornhill p, Gil Evans arr., Lee Konitz as, Barry Galbraith g, Joe Shulman b, Bill Exiner d | 1947-10-16 / 10-17 | jpcavanaugh.com blog (not a discography) https://jpcavanaugh.com/2019/11/08/claude-thornhill-robbins-nest/ | Columbia, B-side, Mar 1948 | Great Dance Favorites / Thornhill compilations | | Dance band / cool prelude |
| Count Basie Orchestra | | 1947-12-12 | DAHR Victor D7VB-2186 (earlier finding; DAHR returned 403 this time) | Victor | | | Big band |
| Buck Clayton All Stars (live, Basel) | Buck Clayton, Emmett Berry tp, Dickie Wells tb, Earle Warren as, Buddy Tate ts, Sir Charles Thompson p, Gene Ramey b, Oliver Jackson d | 1961-05-02 (Stadtcasino, Basel; snippet) | AllMusic https://www.allmusic.com/album/swiss-radio-days-jazz-series-vol-7-basel-1961-mw0000046952 | TCB, 1996 | Swiss Radio Days Jazz Series Vol. 7: Basel 1961 | ~9:20 | Mainstream |
| Ella Fitzgerald with Count Basie Orchestra (alternate takes, not the original LP) | Quincy Jones arr., Count Basie p | 1963-07-15 / 07-16 (A&R Recording, NYC) | Wikipedia https://en.wikipedia.org/wiki/Ella_and_Basie! | Verve, Sept 1963; the tune only on the 1997 CD reissue as bonus/outtakes (takes 3:40, 3:09, 2:55) | Ella and Basie! (1997 reissue) | 3:40 | Vocal jazz / big band |
| Tommy Flanagan & Hank Jones (two pianos) | Tommy Flanagan p, Hank Jones p | 1978-01-28 (Fantasy Studios, Berkeley) | Wikipedia https://en.wikipedia.org/wiki/Our_Delights | 1978 (CD reissue adds alternate take 7:28) | Our Delights | 7:19 | Mainstream |
| Joe Pass Trio | Joe Pass g, Niels-Henning Ørsted Pedersen b, Martin Drew d | 1982-05-25 / 07-08 (Group IV, Hollywood; one search listing says 1986 release) | Wikipedia https://en.wikipedia.org/wiki/Eximious | (Eximious) | Eximious | 4:07 | Guitar trio |
| Sir Charles Thompson (live) | | 2000-08-03 / 08-04 (Jazz Showcase, Chicago; snippet) | AllMusic/AAJ via search result https://www.allmusic.com/album/mw0000105813 | Delmark, 2000 | Robbins’ Nest: Live at the Jazz Showcase | | Mainstream piano |
| Ella Fitzgerald and the Day Dreamers | | not found (DAHR Decca matrix 74393 refused; 12-20-1947 is the date of nearby matrices 74322/74324 only) | | Decca | | | Vocal (not counted) |

Dated candidates: 8 (Thornhill from a blog; Clayton and Thompson from snippets; Ella tune only on CD-reissue outtakes)

### 711. Squatty Roo
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Johnny Hodges Orchestra* | (sources conflict; none stated) | 1941-07-03 (Hollywood) | DAHR PBS-061346 https://adp.library.ucsb.edu/index.php/matrix/refer/200049159 ; MacEwan collection record (snippet) | Bluebird B-11447 (1942) | Jazz Masters 35 | 2:24 | Swing |
| Ahmad Jamal Trio (live, Spotlite Club, Washington) | Ahmad Jamal p, Israel Crosby b, Vernell Fournier d | 1958-09-06 | Wikipedia https://en.wikipedia.org/wiki/Ahmad%27s_Blues | (Ahmad’s Blues) | Ahmad’s Blues | 2:18 | Piano trio |
| Ella Fitzgerald (Duke Ellington Song Book) | Duke Ellington arr./cond., Ray Brown b (per track-level database) | 1957 (album range 06-25 to 10-17 or 06-15 to 10-27: Wikipedia conflicts; one database snippet says 1957-10-17 for this track) | Wikipedia https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_the_Duke_Ellington_Song_Book | 1957 | Ella Fitzgerald Sings the Duke Ellington Song Book | 3:38 | Vocal jazz |
| Clare Fischer | | 1976 and 1977-09/10 (album range per Jazzwise snippet; track not confirmed) | Jazzwise review https://jazzwise.com/review/clare-fischer-out-of-the-blue | Out of the Blue (Discovery / reissue) | Out of the Blue (listing: Squatty Roo 5:24; note: not the album the earlier row named) | 5:24 | Contemporary |
| Ray Brown / Milt Jackson / Oscar Peterson | | | | | What’s Up? | | Mainstream (earlier row unsupported: Ray Brown / Milt Jackson (1965) does not contain this tune; no source found) |

Dated candidates: 4 (fewer than 8: obscure Hodges tune. ~14 versions tried: Hodges, Ellington, Jamal, Ella, Fischer, Ray Brown/Jackson, Ray Brown/Carter/Peterson/Terry (AllMusic lists it, no date), Blues in Orbit, Greatest Jazz Concert in the World (neither contains it), Carl Fischer's Orchestra (a cosine.club listing only, no date))

### 712. Jumpin’ with Symphony Sid
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Lester Young Sextet (Aladdin)* | | 1946-10 (conflict: 1947-02-18 / Dec 1947 in other notes; see first-recording findings) | Discogs release notes https://www.discogs.com/release/2595673 | Aladdin | The Complete Aladdin Recordings of Lester Young | | Swing/bop |
| Dizzy Gillespie Orchestra | Dizzy Gillespie tp, J.J. Johnson tb, Yusef Lateef ts, Ernie Henry as, James Forman p, Al McKibbon b, Teddy Stewart d, Vince Guerra cga (as listed by source) | 1949-07-06 | musicfactsdb https://musicfactsdb.com/Recording/Index/2303163 | RCA Victor | The Complete RCA Victor Recordings | 3:05 | Big band bebop |
| King Pleasure (vocal version) | | 1952-12-12 (SecondHandSongs snippet says Dec 12, 1952, also lists 1953: unresolved) | SecondHandSongs (snippet; site returned 403) https://secondhandsongs.com/performance/306990/all | | Jumpin’ with Symphony Sid / Parker’s Mood (King Pleasure) | | Vocalese |
| Charlie Parker (live, Hi-Hat, Boston) | Charlie Parker as, Herbie Williams tp, Jay Migliori ts, Rollins Griffith p, Jimmy Woode b, George Solano d | 1954-01-23 (closing-theme fragment, track 16, 1:07; another version in the 01-18 to 01-24 set, 2:34, undated) | Fresh Sound listing https://www.freshsoundrecords.com/charlie-parker-albums/1639-live-at-the-hi-hat-1953-54-vol2.html | Live at the Hi-Hat 1953–54 Vol. 2 | Live at the Hi-Hat, 1953–54 Vol. 2 | 1:07 | Bebop (radio broadcast fragment) |
| Poncho Sanchez | | not found (recorded at Kimball’s East, Emeryville) | jazzmusicarchives (403 on fetch; search snippet only) | | A Night at Kimball’s East | | Latin jazz |
| George Shearing Quintet | | not found | | | (last.fm: 3:40) | | Cool |
| Earl Grant | | 1959 (Decca matrix L 11429, year only) | DAHR search result (not read) | Decca | | | Organ pop (not counted) |
| Lester Young (live, Boston 1950) | | 1950 (fragment with announcer; date not read) | jazzmusicarchives search result | | Boston 1950 | | Swing (not counted) |

Dated candidates: 4 (fewer than 8: ~15 versions tried; the tune is rare on dated jazz LPs, and SecondHandSongs, DAHR and jazzmusicarchives refused or could not be read. Django Reinhardt row in the earlier list could not be supported: no version found.)

### 713. Desafinado
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| João Gilberto* | João Gilberto voc/g | 1958-11-10 | Time Out Lisboa https://www.timeout.pt/lisboa/pt/musica/dez-versoes-de-desafinado (Wikipedia Chega de Saudade page gives only "1959" for the album) | Odeon 78, then Chega de Saudade (1959) | Chega de Saudade | 1:58 | Bossa nova |
| Stan Getz / Charlie Byrd | Stan Getz ts, Charlie Byrd g, Keter Betts b, Buddy Deppenschmidt d, Bill Reichenbach d | 1962-02-13 (All Souls Unitarian Church, Washington) | Wikipedia https://en.wikipedia.org/wiki/Jazz_Samba | Verve, 1962 | Jazz Samba | 5:51 (2:00 single edit on CD) | Bossa/cool |
| Dizzy Gillespie (live, Jazz à Juan) | Dizzy Gillespie tp, Leo Wright as/fl, Lalo Schifrin p, Elek Bacsik g, Chris White b, Rudy Collins d, Charlie Ventura ts | 1962 (year only) | Wikipedia https://en.wikipedia.org/wiki/Dizzy_on_the_French_Riviera | Philips, May 1962 | Dizzy on the French Riviera | 3:27 | Latin jazz |
| Coleman Hawkins | Coleman Hawkins ts, Barry Galbraith g, Howard Collins g, Major Holley b, Eddie Locke d, Willie Rodriguez perc | 1962-09-17 (Van Gelder Studio) | Wikipedia https://en.wikipedia.org/wiki/Desafinado_(album) | Impulse! AS-28, 1962 | Desafinado | 5:48 | Mainstream bossa |
| Ella Fitzgerald (“Desafinado (Slightly Out of Tune)” single) | | 1962-10 (month only; snippet) | WYSO / search result https://www.wyso.org/post/ella-101-desafinado-day-25-101 | Verve single, 1962 | Jukebox Ella Vol. 1 | | Vocal jazz |
| Stan Getz / João Gilberto | Stan Getz ts, João Gilberto g/voc, Antônio Carlos Jobim p, Sebastião Neto b, Milton Banana d | 1963-03-18 / 03-19 (A&R Studios, NYC) | Wikipedia https://en.wikipedia.org/wiki/Getz/Gilberto | Verve | Getz/Gilberto | 4:09 | Bossa nova |
| Antonio Carlos Jobim | Jobim p/g, George Duvivier b, Edison Machado d, Leo Wright fl, Claus Ogerman arr. | 1963-05-09 / 05-10 (A&R Studios, NYC) | Wikipedia https://en.wikipedia.org/wiki/The_Composer_of_Desafinado_Plays | Verve, 1963 | The Composer of Desafinado, Plays | 2:44 | Bossa nova |
| Ella Fitzgerald (“Off Key (Desafinado)”) | Erich Bulling arr./cond., Joe Pass g, Clark Terry tp, Zoot Sims ts, Toots Thielemans harmonica | 1980-09-17 / 09-19 and 1981-03-18 / 03-20 | Wikipedia https://en.wikipedia.org/wiki/Ella_Abra%C3%A7a_Jobim | 1981 | Ella Abraça Jobim | 3:41 | Vocal jazz / Brazilian |
| Julie London | | | | | Very Best of Julie London | | Vocal (date not found) |

Dated candidates: 8

### 714. The Mooche
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington Orchestra (OKeh)* | Bubber Miley tp, Lonnie Johnson g, Barney Bigard cl, Baby Cox voc | 1928-10-01 | DAHR W401175 (earlier finding); The Listener’s Club https://thelistenersclub.com/2023/11/24/duke-ellingtons-the-mooche-three-classic-recordings/ | OKeh 8623 | (Ellington early compilations) | ~3:20 | Early jazz |
| Duke Ellington (Victor remake) | | 1928-10-30 | Wikipedia (earlier finding); MusicBrainz via search snippet (Victor matrix BVE-47799-2) | Victor | | | Early jazz |
| Duke Ellington (Fargo dance date) | | 1940-11-07 (snippet; Fargo, North Dakota) | MusicBrainz via search result (not read) | Fargo concert releases | Fargo, North Dakota, November 7, 1940 | 5:23 | Big band, live |
| Duke Ellington Orchestra (Ellington Uptown) | Duke Ellington p, Clark Terry/Cat Anderson/Willie Cook tp, Jimmy Hamilton cl/ts, Paul Gonsalves ts, Harry Carney bs, Louis Bellson d | 1952-07-01 (New York) | Wikipedia https://en.wikipedia.org/wiki/Ellington_Uptown | | Ellington Uptown | 6:36 | Big band |
| Louis Armstrong & Duke Ellington | Duke Ellington p, Louis Armstrong tp/voc, Barney Bigard cl, Trummy Young tb, Mort Herbert b, Danny Barcelona d | 1961-04-03 / 04-04 (RCA Victor Studio One, NYC) | Wikipedia https://en.wikipedia.org/wiki/The_Great_Summit | 1961 (Together for the First Time) | The Great Summit: The Master Takes | 3:38 | Mainstream |
| Duke Ellington (live, L’Olympia, Paris) | | 1963-02-23 (snippet) | MusicBrainz via search result (not read) | | (Paris concert releases) | | Big band, live |
| Duke Ellington (live, Jazz à Juan; medley Black and Tan Fantasy / Creole Love Call / The Mooche) | | 1966-07-29 (snippet) | MusicBrainz via search result (not read) | Verve | Côte d’Azur Concerts | 9:45 (medley) | Big band, live |
| Toots Thielemans (live, North Sea Jazz) | Toots Thielemans harmonica, Joe Pass g, Niels-Henning Ørsted Pedersen b | 1980-07-13 (snippet; matched to the album by track list) | library catalog via search result https://catalog.lib.ecu.edu/catalog/1484246 | Original Jazz Classics/Pablo, 1982 | Live in the Netherlands | | Mainstream |
| Pierre Dørge New Jungle Orchestra | | | | | Live at Birdland | | Contemporary (date not found) |

Dated candidates: 9 (4 from search snippets: Fargo, Olympia, Jazz à Juan, Thielemans)

### 715. Loveless Love
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Ernest Hare* | | 1921-01-04 | DAHR/UCSB (Edison 7717) https://adp.library.ucsb.edu/index.php/matrix/refer/2000154721 | Edison 50767 | | | Pop |
| Noble Sissle Sizzling Syncopators | | Jan 1921 (day unconfirmed) | search snippet (earlier) | Pathé 20493 | | | Early jazz |
| Fats Waller | | 1927-01-14 (snippet) | DAHR Victor matrix BVE-37359 https://adp.library.ucsb.edu/index.php/matrix/refer/800011613 | Victor 23260 | (Fats Waller early recordings compilations) | | Stride/early jazz |
| Seger Ellis | | 1931-02-17 (New York; snippet) | DAHR Brunswick matrix E36085 https://adp.library.ucsb.edu/index.php/matrix/refer/2000233253 | Brunswick 6050 | | | Vocal/piano |
| Little Ramblers (Fred McElmurry) | | 1935-07-31 (New York; snippet) | DAHR Victor matrix BS-92797 https://adp.library.ucsb.edu/index.php/matrix/refer/200020711 | Victor/Bluebird | | | Swing |
| Billie Holiday with Benny Carter All Star Orchestra | Billie Holiday voc, Benny Carter as/cl, Bill Coleman tp, Georgie Auld ts, Sonny White p, Ulysses Livingston g, Wilson Myers b, Yank Porter d | 1940-10-15 (take 1 listed; Columbia matrix 28875) | musicfactsdb https://musicfactsdb.com/Recording/Index/16504200 | Okeh/Columbia (take 1 first issued 1972) | The Quintessential Billie Holiday, Vol. 9 (1940-1942) | 3:16 (take 1) | Vocal jazz |
| Harry James | | | | | I’ve Heard That Song Before (last.fm lists Loveless Love 2:25) / Bandstand Memories | | Swing (date not found) |
| Casa Loma Orchestra | | | | | Essence of Swing | | Swing (no version confirmed) |
| Louis Armstrong | | | | | Swinging with the Mills Brothers | | Mainstream (no version confirmed) |

Dated candidates: 5 (fewer than 8: no further dated jazz versions found; ~12 tried: Hare, Sissle, Waller, Ellis, McElmurry, Holiday, Calloway, Chocolate Dandies/King Oliver (Brunswick E36474, no date), Sissle Brunswick E36122 (no date), James, Casa Loma, Armstrong)

### 716. Candy
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Johnny Mercer/Pied Pipers/Jo Stafford* | | 1944-12-06 (partly confirmed) | 45worlds https://mail.45worlds.com/78rpm/record/nc216013us | Capitol 183 (Feb 1945) | Capitol Collectors Series | | Pop/swing |
| Dinah Shore | Albert Sack cond. | conflict: 1945-01-03 (DAHR matrix D4VB-1063 page, Hollywood) vs 1944-12-15 (DAHR date-browse page); not counted | DAHR (search snippets) https://adp.library.ucsb.edu/index.php/matrix/refer/300001933 | RCA Victor 20-1632 (1945) | | | Pop |
| Duke Ellington Orchestra (live radio, Treasury Show) | Ray Nance voc, Duke Ellington p, Johnny Hodges as, Harry Carney bs, Sonny Greer d | 1945-07-14 (RKO Boston Theatre) | musicfactsdb https://musicfactsdb.com/Recording/Index/7157190 | The Treasury Shows Vol. 8 (2003) | The Treasury Shows, Vol. 8 | 2:42 | Big band, live |
| Nat King Cole Trio | Nat King Cole p/voc, John Collins g, Charlie Harris b, Lee Young d | 1956-08 / 09 (After Midnight sessions, Capitol Studios; track not dated) | Wikipedia https://en.wikipedia.org/wiki/After_Midnight_(Nat_King_Cole_album) | Bonus track on The Complete After Midnight Sessions (1987 CD), not on the original LP | The Complete After Midnight Sessions | 3:54 | Vocal jazz |
| Big Maybelle | | 1956-05-14 (Van Gelder Studio, Hackensack; snippet; take SBM6854) | jazzdisco.org Big Maybelle catalog https://www.jazzdisco.org/big-maybelle/catalog/ | Savoy 1195 (1956) | Blues, Candy & Big Maybelle / Savoy compilations | | R&B (Grammy Hall of Fame 1999) |
| Lee Morgan | Lee Morgan tp, Sonny Clark p, Doug Watkins b, Art Taylor d | 1958-02-02 (Van Gelder Studio) | Wikipedia https://en.wikipedia.org/wiki/Candy_(Lee_Morgan_album) | Blue Note BLP 1590, Nov 1958 | Candy | 7:06 | Hard bop |
| Chet Baker Trio | Chet Baker tp/voc, Michel Graillier p, Jean-Louis Rassinfosse b | 1985-06 (Sonet studio, Lidingö, Sweden) | Wikipedia https://en.wikipedia.org/wiki/Candy_(Chet_Baker_album) | 1985 | Candy | 5:04 | Cool / post-bop |
| Candy Dulfer | | | | | Candy Store | | Contemporary (title coincidence? not verified as this tune) |

Dated candidates: 6 (fewer than 8: modest jazz history; Wikipedia lists only Mercer, Shore, Big Maybelle, Manhattan Transfer, Chet Baker; ~10 versions tried; Dulfer row unverified)

### 717. What Are You Doing the Rest of Your Life
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Michael Dees (film)* | | 1969 | Wikipedia https://en.wikipedia.org/wiki/What_Are_You_Doing_the_Rest_of_Your_Life%3F | rel. 1969-12-21 | The Happy Ending soundtrack | 3:34 | Film |
| Bill Evans | Bill Evans p/Fender Rhodes, Eddie Gómez b, Marty Morell d, Sam Brown g, Michael Leonard cond./arr. | 1969-10-14 / 10-21 / 11-13 and 1970-03-26 / 03-28 / 04-23 / 04-29 / 05-01 / 05-20 (album range; one database snippet says this track 1970-03-26) | Wikipedia https://en.wikipedia.org/wiki/From_Left_to_Right | MGM, 1970–71 (opening track; alternate take 4:44 on the 1998 CD) | From Left to Right | 4:05 | Modern jazz with orchestra |
| Sarah Vaughan with Michel Legrand | Michel Legrand arr./cond./p, Shelly Manne d, Ray Brown b, Dave Grusin keys | 1972-04-17 / 04-20 | Wikipedia https://en.wikipedia.org/wiki/Sarah_Vaughan_with_Michel_Legrand | 1972 | Sarah Vaughan with Michel Legrand | 3:56 | Vocal jazz |
| Frank Sinatra | Don Costa/Gordon Jenkins arr. (page does not say which for this track) | 1973-12-10 to 1974-05-24 (album range, Hollywood; track not dated) | Wikipedia https://en.wikipedia.org/wiki/Some_Nice_Things_I%27ve_Missed | Reprise, 1974 | Some Nice Things I’ve Missed | 4:05 | Vocal |
| Mel Tormé (live, St. Regis) | Al Porcino and His Orchestra | 1974-09 (month only) | Wikipedia https://en.wikipedia.org/wiki/Mel_Torm%c3%a9_live_at_the_Maisonette | 1975 | Live at the Maisonette | 3:44 | Vocal jazz, live |
| Art Farmer | | 1983-10 (Tokyo; snippet) | Wikipedia (search-result snippet) | Ambrosia | Ambrosia (Art Farmer) | | Mainstream |
| Chris Botti featuring Sting | Billy Childs arr., Bobby Colomby prod. | 2005 (year only; per-track dates not given) | Wikipedia https://en.wikipedia.org/wiki/To_Love_Again:_The_Duets | 2005 | To Love Again | 5:05 | Contemporary |
| Woody Herman | | not found | | | (Thundering Herd/Big Band in Poland; track listing only) | | Big band |

Dated candidates: 6 (fewer than 8: song is from 1969 and well recorded by singers but few jazz albums have dates in the sources reached; ~14 tried: Dees, Streisand, Evans, Vaughan, Sinatra, Tormé, Herman, Botti, Farmer, Bennett/Horn/Williams/McRae/Gordon/Getz/Hartman/Laine — no dated jazz album found for the last group)

### 718. Isfahan
**Finding:** the 1963 studio version is now firmly dated 1963-07-18 (A&R Studio, New York), track 8 of Studio Sessions New York 1963, per the album’s Wikipedia track-by-track date table (read). Before: "1963 (07-18 per one listing)". Source: https://en.wikipedia.org/wiki/Studio_Sessions_New_York_1963 . No contradiction with the existing first recording; the catalog can be set to 1963-07-18. A mention found only in search snippets: Ellington band performed it on the TV programme Jazz 625 on 1964-02-20 (not a recording row).

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington Orchestra (1963 studio)* | | 1963-07-18 (New York, A&R Studio) | Wikipedia https://en.wikipedia.org/wiki/Studio_Sessions_New_York_1963 | LMR / Saja (issued 1987–88 per Wikipedia and catalog snippet) | Studio Sessions New York 1963 (The Private Collection Vol. 4) | 3:19 | Big band |
| Duke Ellington Orchestra (Far East Suite) | Johnny Hodges as, Duke Ellington p, Cootie Williams tp, Lawrence Brown tb, Paul Gonsalves ts, Harry Carney bs, John Lamb b, Rufus Jones d | 1966-12-19 / 12-20 / 12-21 (New York; track not dated) | Wikipedia https://en.wikipedia.org/wiki/Far_East_Suite | RCA/Bluebird, 1967 | The Far East Suite | 4:02 | Big band |
| Gary Burton Quartet | Gary Burton vib, Jim Odgren as, Steve Swallow b, Mike Hyman d | 1980-06 (Tonstudio Bauer, Ludwigsburg) | Wikipedia https://en.wikipedia.org/wiki/Easy_as_Pie_(Gary_Burton_album) | ECM 1184, March 1981 | Easy as Pie | 8:05 | Post-bop/chamber |
| Arnett Cobb | Arnett Cobb ts, Derek Smith p, Ray Drummond b, Ronnie Bedford d | 1980-01-22 (Big Apple Studio, NYC) | Wikipedia https://en.wikipedia.org/wiki/Funky_Butt_(album) | 1980s LP | Funky Butt | 6:10 | Swing/mainstream |
| Art Farmer | Art Farmer flh, Clifford Jordan ts, James Williams p, Rufus Reid b, Marvin Smith d | 1987-01-14 / 01-15 (New York) | Wikipedia https://en.wikipedia.org/wiki/Something_to_Live_For:_The_Music_of_Billy_Strayhorn | 1987 | Something to Live For: The Music of Billy Strayhorn | 7:25 | Post-bop |
| Joe Henderson | Joe Henderson ts, Wynton Marsalis tp, Stephen Scott p, Christian McBride b, Gregory Hutchinson d | 1991-09-03 / 09-06 / 09-08 (Van Gelder Studio) | Wikipedia https://en.wikipedia.org/wiki/Lush_Life:_The_Music_of_Billy_Strayhorn | 1992 | Lush Life: The Music of Billy Strayhorn | 5:59 | Post-bop |
| Joe Jackson with Steve Vai | Steve Vai g | 2011 (infobox) vs 2012 (catalog): year conflict; not counted | Wikipedia mirror (search snippet) https://en.wikipedia.org/wiki/The_Duke_(Joe_Jackson_album) | 2012 | The Duke | | Contemporary tribute |
| André Previn | David Finck b | not found | | | We Got It Good and That Ain’t Bad: A Duke Ellington Songbook | | Piano trio (not counted) |
| Joe Pass | | not found | | | Akron Concert (medley) | | Guitar (not counted; the album/medley could not be verified) |

Dated candidates: 6 (fewer than 8: the tune dates only from 1963 and the sources list few dated covers; ~13 tried: Ellington x2, Burton, Cobb, Farmer, Henderson, Previn, Pass, Jackson, Grace Kelly, Heard Ranier Ferguson, Gary-type listings)

### 719. Somewhere
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| West Side Story cast (Reri Grist)* | | 1957-09-29 | Wikipedia mirror (earlier finding) | Columbia, Oct 1957 | West Side Story (OBC) | | Show |
| Dave Brubeck Quartet with the New York Philharmonic (Bernstein) | Dave Brubeck p, Paul Desmond as, Eugene Wright b, Joe Morello d | 1960-01-30 to 02-14 (album window; one database gives 1960-02-14 for this track, snippet) | Wikipedia https://en.wikipedia.org/wiki/Bernstein_Plays_Brubeck_Plays_Bernstein | 1961 | Bernstein Plays Brubeck Plays Bernstein | 4:13 | Cool |
| Cal Tjader (medley “I Feel Pretty / Somewhere”) | Cal Tjader vib, Clare Fischer p, Lonnie Hewitt p, Red Mitchell b, Shelly Manne d | 1960-10-18 | Wikipedia https://en.wikipedia.org/wiki/West_Side_Story_(Cal_Tjader_album) | Fantasy, Jan 1961 | West Side Story (Cal Tjader) | 6:39 (medley) | Latin jazz with strings |
| Stan Kenton Orchestra (“Somewhere – Finale”) | Stan Kenton p/cond., Gabe Baltazar as, Sam Donahue ts, Conte Candoli tp, Jerry McKenzie d | 1961-03-15 / 03-16 and 1961-04-11 (Goldwyn Sound Stage #5, Hollywood; track not dated) | Wikipedia https://en.wikipedia.org/wiki/Kenton%27s_West_Side_Story | 1961 | Kenton’s West Side Story | 3:10 | Big band |
| Oscar Peterson Trio | Oscar Peterson p, Ray Brown b, Ed Thigpen d | 1962-01-24 / 01-25 (Webster Hall, NYC) | Wikipedia https://en.wikipedia.org/wiki/West_Side_Story_(Oscar_Peterson_Trio_album) | Verve, 1962 | West Side Story | 5:38 | Piano trio |
| Barbra Streisand (pop/theatre) | | 1985-12 | Wikipedia https://en.wikipedia.org/wiki/Somewhere_(West_Side_Story_song) | Columbia, 1985 | The Broadway Album | | Vocal pop (not jazz) |
| Bill Charlap Trio | Bill Charlap p, Peter Washington b, Kenny Washington d | 2003-10-15 / 10-16 (Hit Factory, NYC; library catalog snippet) | ECU library record via search result https://lib.ecu.edu/catalog-preview/catalog/3803710 | Blue Note, 2004 | Somewhere: The Songs of Leonard Bernstein | 2:58 | Piano trio |
| Bobby Sanabria Multiverse Big Band (live) | | 2017-11-19 (Dizzy’s Club, NYC; snippet) | search result (AllMusic/library) https://www.allmusic.com/album/west-side-story-reimagined-mw0003180309 | Jazzheads, 2018 | West Side Story Reimagined | | Latin jazz big band |
| Cannonball/Nat Adderley | | | | | Nat Adderley and Cannonball Adderley | | Hard bop (date not found; no source tying the album to this tune) |

Dated candidates: 8

### 720. Estate
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Bruno Martino* | | 1960 (release date 1960-07-12 only; session not found) | Italian Wikipedia https://it.wikipedia.org/wiki/Estate_(Bruno_Martino) | La Voce del Padrone single, 1960 | | | Italian pop |
| João Gilberto | João Gilberto g/voc, Claus Ogerman arr./cond., Jim Hughart b, Grady Tate d, Ralph Grierson keys | 1976-11-17 / 11-19 (Rosebud, NYC) and 1977-01-03 / 01-07 (Capitol, Hollywood); track not dated | Wikipedia https://en.wikipedia.org/wiki/Amoroso_(album) | 1977 | Amoroso | 6:30 | Bossa nova |
| Michel Petrucciani Trio | Michel Petrucciani p, Furio Di Castri b, Aldo Romano d | 1982-03 / 04 / 05 (Forum Recording Studio, Rome) | Wikipedia https://en.wikipedia.org/wiki/Estate_(album) | 1982 | Estate | 5:48 | Piano trio |
| Chet Baker (live, Moonlight club, Macerata) | Chet Baker tp/voc, Michel Graillier p, Massimo Moriconi b | 1985-11 (performance month; album release per snippet: Philology) | JazzWax https://www.jazzwax.com/p/perfection-chet-baker-estate-1985html | Philology (Live from the Moonlight, 2017; per snippet) | Live from the Moonlight | | Cool |
| Shirley Horn with strings | Johnny Mandel arr./cond. | 1991-09 (Clinton Recording Studios, NYC; AllMusic says 1991–92) | Wikipedia (search-result snippet) https://en.wikipedia.org/wiki/Here%27s_to_Life | Verve, 1992 | Here’s to Life | | Vocal jazz |
| Grover Washington Jr. | Grover Washington Jr. ss, Hank Jones p, George Mraz b, Billy Hart d | 1994-02-22 / 02-24 (Van Gelder Studio) | musicfactsdb https://musicfactsdb.com/Recording/Index/512101 | 1994-07-12 | All My Tomorrows | 8:56 | Mainstream |
| Twobones | | 2000-05-07 (snippet) | Radio Swiss Jazz database via search result | | Ballads for Bluehorns | | Contemporary |
| Stewy von Wattenwyl (live) | | 2001-02-08 (Schönried; snippet) | Radio Swiss Jazz database via search result | | Cookin’ Live | | Contemporary |
| Royce Campbell | Fred Hersch p | 2005 (Indianapolis; snippet) | Radio Swiss Jazz database via search result | | Plays for Lovers | | Guitar |
| Eliane Elias with Toots Thielemans | Toots Thielemans harmonica, Oscar Castro-Neves g, Marc Johnson b, Paulo Braga d, Rob Mathes arr. | 2008 (release; session dates not given; Avatar NYC/Abbey Road) | Wikipedia https://en.wikipedia.org/wiki/Bossa_Nova_Stories | Blue Note, 2008-06-24 | Bossa Nova Stories | 5:20 | Bossa/vocal (not counted) |

Dated candidates: 9 (Twobones, von Wattenwyl, Campbell, Horn, Baker from snippets/performance month)


## Spotify matching

Done on 2026-11-19 with one throttled `tracks:search` call over 134 query lines (one per dated candidate). Each spotifyId was matched to the documented session by album, credited artists and track length; Spotify release dates (reissues) were never used as `recorded`. Rows with only a year or release year are marked in the data (`dateIsRelease` where the release year is used).

First-recording checks: #707 stays the original cast album (recorded 1973-03-18 per Sondheim Guide and AllMusic, Ovrtur says 03-04; issued April 1973), earlier than Sinatra (sessions June to August 1973, issued October 1973). #715 stays Ernest Hare 1921-01-04: Noble Sissle's Pathe 020493 (matrix 69062) is dated only "Jan. 1921" by the Harlem Fuss discography (https://harlem-fuss.com/pdf/bands/harlem_fuss_bands_sissle_noble_and_his_bands.pdf), so no sourced earlier date.

### 701. A Sleepin’ Bee
- Matched: House of Flowers original Broadway cast (1955-01-09) [first recording]: House of Flowers (Original Broadway Cast Recording), 5:19.
- Matched: Carmen McRae (1959-11): Something To Swing About, 2:27.
- Matched: Mel Tormé (1960): Mel Torme: Swings Shubert Alley, 3:34.
- Matched: Nancy Wilson and Cannonball Adderley (1961-06): Nancy Wilson/Cannonball Adderley, 2:34.
- Matched: Barbra Streisand (1963-01): The Barbra Streisand Album: Arranged and Conducted by Peter Matz, 4:21.
- Matched: Bill Evans Trio (1963-12-18): Trio 64, 5:28.
- Matched: Art Farmer (1974-01): A Sleeping Bee, 8:35.
- Left out: Hartman (I Just Dropped by to Say Hello) and Getz (Reflections): no Spotify result. Ernestine Anderson and Christy: tracks undated.

### 702. I’ve Got a Feeling I’m Falling
- Matched: Miff Mole and his Little Molers (1929-04-19): 1928-1930, 2:58.
- Matched: Fats Waller (1929-08-02): The Complete Recorded Works, Vol. 2: A Handful Of Keys, CD A, 2:53.
- Matched: Earl Hines Trio (1944-02-26): Complete Jazz Series 1942 - 1945, 2:43.
- Matched: James P. Johnson (1944-06-08): Complete Jazz Series 1944, 3:00.
- Matched: Louis Armstrong and His All-Stars (1955): Satch Plays Fats (Mono Version), 3:13.
- Matched: Dinah Washington (1957): Dinah Washington Sings Fats Waller, 2:26.
- Left out: Smith Ballew 1929-04-03: only hit is credited to Ted Wallace and His Campus Boys, so not confirmed as the OKeh 41238 side. Ella Fitzgerald 1947: no result. Goodman: undated.

### 703. Chinatown My Chinatown
- Matched: Red Nichols and His Five Pennies (1929-08-29): 1928 - 1929, Vol. 4, 3:15.
- Matched: Fletcher Henderson and His Orchestra (1930-10-03): The Quintessence Fletcher Henderson 1924-1936: New York Chicago, 3:02.
- Matched: Louis Armstrong and His Orchestra (1931-11-03): Ken Burns Jazz-Louis Armstrong, 3:15.
- Matched: The Mills Brothers (1932-04-14): The 1930's Recordings - Chronological Volume 1, 2:41.
- Matched: Kid Ory (1949): Live At The Beverly Cavern - The 1949 Radio Transcription Series (Digitally Remastered), 3:13.
- Matched: Bing Crosby with Buddy Cole Trio (1956-08-22): New Tricks (Deluxe Edition), 1:38.
- Left out: Billy Murray 1914: no Spotify result. Slim and Slam 1938-02-17: snippet date, track not tied to the session. Teagarden: undated.

### 704. The Party’s Over
- Matched: Judy Holliday, Bells Are Ringing original Broadway cast (1956-12-02) [first recording]: Bells Are Ringing (Original Broadway Cast), 2:42.
- Matched: Nat King Cole (1957): Just One Of Those Things, 2:44.
- Matched: Stan Kenton (1958-09-22): The Stage Door Swings, 2:58.
- Matched: Blossom Dearie (1959-04): Sings Comden and Green, 4:22.
- Matched: Judy Holliday and Gerry Mulligan (1961-04): Their Only Recordings Together, 2:31.
- Matched: Gene Ammons (1962): Late Hour Special, 5:43.
- Matched: Anita O'Day and Cal Tjader (1962-02): Time For 2, 2:23.
- Matched: Bobby Darin (1962): Oh! Look At Me Now, 2:26.
- Left out: None left out; Julie London undated.

### 705. Witchcraft
- Matched: Frank Sinatra (1957-05-20) [first recording]: Frank Sinatra: The Complete Capitol Singles Collection, 2:53.
- Matched: Donald Byrd (1959-05-31): Byrd In Hand, 8:29.
- Matched: Bill Evans Trio (1959-12-28): Portrait In Jazz, 4:32.
- Matched: Ella Fitzgerald (1961-02-11): Ella Returns To Berlin, 2:55.
- Matched: Sarah Vaughan (1962): You're Mine You, 2:55.
- Matched: Shorty Rogers and His Giants (1962-12): Jazz Waltz, 2:57.
- Matched: Frank Sinatra (1963-04-30): Sinatra's Sinatra, 2:37.
- Left out: Marvin Gaye 1961 (not jazz, year only) and Chris Connor (undated) not queried or not used.

### 706. Reflections
- Matched: Thelonious Monk Trio (1952-12-18) [first recording]: Thelonious Monk Trio [RVG Remaster], 2:44.
- Matched: Steve Lacy (1958-10-17): Reflections: Steve Lacy Plays Thelonious Monk, 4:07.
- Matched: Thelonious Monk (1959-10): The Complete Riverside Recordings, 5:07.
- Matched: Tommy Flanagan Trio (1982): Thelonica, 7:35.
- Matched: Frank Morgan Allstars (1988-01): Reflections, 7:16.
- Matched: Wynton Marsalis (1993): Marsalis Plays Monk - Standard Time Vol. 4, 6:15.
- Left out: Rollins (only on Rollins compilations, not tied to the Blue Note LP track) and the Hersch medley "Crepuscule with Nellie / Reflections" left out.

### 707. Send in the Clowns
- Matched: Glynis Johns, original Broadway cast (1973-03-18) [first recording]: A Little Night Music (Original Broadway Cast Recording), 3:27.
- Matched: Frank Sinatra (1973): Ol' Blue Eyes Is Back, 4:10.
- Matched: Sarah Vaughan (1974): Send In The Clowns, 3:33.
- Matched: Stan Kenton and His Orchestra (1975-12): Kenton '76, 5:18.
- Matched: Sarah Vaughan with the Count Basie Orchestra (1981): Send In The Clowns, 6:20.
- Left out: Barbara Carroll 1976 (not verified), McRae and Zoot Sims (undated) not queried.

### 708. A Felicidade
- Matched: Bob Brookmeyer (1962): Trombone Jazz Samba, 3:14.
- Matched: Charlie Byrd (1964): Byrd Song, 2:38.
- Matched: Ramsey Lewis Trio (1965-05): The 'In' Crowd, 3:29.
- Matched: Kenny Drew Trio (1974-05): Dark Beauty, 6:00.
- Matched: Ella Fitzgerald (1980): Ella Abraca Jobim: Ella Fitzgerald Sings The Antonio Carlos Jobim Songbook, 2:18.
- Left out: Gilberto 1959 Odeon 78: only compilations of uncertain provenance, so the first recording is not on Spotify. Bola Sete (only a different 1967 live track), Henderson (no result), Eckstine (undated).

### 709. Strollin’
- Matched: Horace Silver Quintet (1960-07-08) [first recording]: Horace - Scope, 4:59.
- Matched: Blue Mitchell (1960-12-27): Smooth As The Wind (Remastered 1996), 3:18.
- Matched: George Shearing Quintet (1994-02): That Shearing Sound, 4:11.
- Left out: Chet Baker live Munster 1985 (9:10): Spotify has only Crystal Bells and Mister B (7:26, 7:24), not the Enja album, so left out.

### 710. Robbin’s Nest
- Matched: Illinois Jacquet (1947-05-21) [first recording]: Complete Jazz Series 1946 - 1947, 2:56.
- Matched: Tommy Flanagan and Hank Jones (1978-01-28): Our Delights (Remastered 1992), 7:19.
- Matched: Joe Pass Trio (1982): Eximious, 4:09.
- Matched: Sir Charles Thompson (2000-08): Robbins' Nest, 4:23.
- Left out: Thornhill (date from a blog only), Basie 1947-12-12 (no matching track), Clayton Basel 1961 (album and length uncertain), Ella and Basie outtake (3:23 take versus 3:40 expected) left out.

### 711. Squatty Roo
- Matched: Johnny Hodges and His Orchestra (1941-07-03) [first recording]: Things Ain't What They Used To Be, 2:28.
- Matched: Ahmad Jamal Trio (1958-09-06): Ahmad's Blues, 2:18.
- Matched: Ella Fitzgerald (1957): Ella Fitzgerald Sings The Duke Ellington Song Book, 3:43.
- Left out: Clare Fischer: album range only, track not confirmed. Ray Brown/Jackson/Peterson: unsupported.

### 712. Jumpin’ with Symphony Sid
- Matched: Lester Young Sextet (1946-10) [first recording]: The Complete Aladdin Recordings Of Lester Young, 3:10.
- Matched: Dizzy Gillespie and His Orchestra (1949-07-06): Dizzier & Dizzier, 3:06.
- Left out: King Pleasure (date unresolved, Dec 1952 or 1953), Parker Hi-Hat (fragment not found), Poncho Sanchez and Shearing (undated).

### 713. Desafinado
- Matched: João Gilberto (1958-11-10) [first recording]: Chega de saudade by João Gilberto, 1:58.
- Matched: Stan Getz and Charlie Byrd (1962-02-13): Jazz Samba, 5:49.
- Matched: Dizzy Gillespie (1962): Dizzy On The French Riviera, 3:27.
- Matched: Coleman Hawkins (1962-09-17): Desafinado, 5:49.
- Matched: Ella Fitzgerald (1962-10): Jukebox Ella: The Complete Verve Singles, Vol. 1, 2:09.
- Matched: Stan Getz and João Gilberto (1963-03): Getz/Gilberto, 4:15.
- Matched: Antônio Carlos Jobim (1963-05): The Composer Of Desafinado, Plays, 2:45.
- Matched: Ella Fitzgerald (1980): Ella Abraca Jobim: Ella Fitzgerald Sings The Antonio Carlos Jobim Songbook, 3:39.
- Left out: None left out.

### 714. The Mooche
- Matched: Duke Ellington Orchestra (1952-07-01): Ellington Uptown (Expanded Edition), 6:36.
- Matched: Louis Armstrong and Duke Ellington (1961-04): The Great Summit - The Master Tapes, 3:38.
- Matched: Toots Thielemans (1980-07-13): Live In The Netherlands, 5:08.
- Left out: Ellington OKeh 1928-10-01 and Victor 1928-10-30: Spotify hits (Ken Burns Jazz 3:14, others) not tied to a specific version. Fargo 1940, L'Olympia 1963 and Jazz a Juan 1966 not found. Ellington Uptown is flagged by verify because Spotify gives the Expanded Edition a 1948 date (the session was 1952-07-01; KNOWN_OK).

### 715. Loveless Love
- Matched: Fats Waller (1927-01-14): The Compete Recorded Works Vol. 1, CD B, 3:15.
- Matched: Seger Ellis (1931-02-17): Top 100 Classics - The Very Best of Seger Ellis, 2:58.
- Matched: Billie Holiday with Benny Carter and His All Star Orchestra (1940-10-15): Lady Day: The Complete Billie Holiday On Columbia - Vol. 6, 3:14.
- Left out: Hare 1921-01-04 (first recording) and Noble Sissle Jan 1921: not found on Spotify (Sissle "The Sound of Harlem" 3:18 not tied to the Pathe session). Little Ramblers 1935: no result. Pathe 20493 stays undated, so the first recording remains Hare.

### 716. Candy
- Matched: Johnny Mercer, the Pied Pipers and Jo Stafford (1944-12-06) [first recording]: Capitol Collectors Series, 3:12.
- Matched: Nat King Cole Trio (1956): After Midnight: The Complete Session, 3:55.
- Matched: Big Maybelle (1956-05-14): Blues, Candy & Big Maybelle, 2:42.
- Matched: Lee Morgan (1958-02-02): Candy, 7:00.
- Matched: Chet Baker Trio (1985-06): Candy, 5:05.
- Left out: Dinah Shore and the Ellington Treasury Show: not matched or conflicting.

### 717. What Are You Doing the Rest of Your Life
- Matched: Bill Evans (1970): From Left To Right (Expanded Edition), 4:05.
- Matched: Frank Sinatra (1974): Some Nice Things I've Missed, 4:01.
- Matched: Mel Tormé (1974-09): Live At The Maisonette, 3:47.
- Matched: Chris Botti featuring Sting (2005): To Love Again, 5:05.
- Left out: Michael Dees film version 1969 (first recording): Spotify has only 2:03 and shorter score cues, not the 3:34 version. Sarah Vaughan with Legrand 1972: only a 1975 live track found.

### 718. Isfahan
- Matched: Duke Ellington and His Orchestra (1963-07-18) [first recording]: The Private Collection, Vol. 4: Studio Sessions New York 1963, 3:19.
- Matched: Duke Ellington and His Orchestra (1966-12): Far East Suite, 4:04.
- Matched: Gary Burton Quartet (1980-06): Easy As Pie, 8:09.
- Matched: Arnett Cobb (1980-01-22): Funky Butt, 6:10.
- Matched: Art Farmer (1987-01): Something To Live For - The Music Of Billy Strayhorn, 7:23.
- Matched: Joe Henderson (1991-09): Lush Life: The Music of Billy Strayhorn, 5:58.
- Left out: None left out.

### 719. Somewhere
- Matched: Dave Brubeck Quartet with the New York Philharmonic (1960): Love Classics, 4:13.
- Matched: Cal Tjader (1960-10-18): West Side Story, 6:41.
- Matched: Stan Kenton and His Orchestra (1961): Kenton's West Side Story, 3:08.
- Matched: Oscar Peterson Trio (1962-01): West Side Story, 5:32.
- Matched: Bill Charlap Trio (2003-10): Somewhere: The Songs Of Leonard Bernstein, 2:58.
- Matched: Bobby Sanabria Multiverse Big Band (2017-11-19): West Side Story Reimagined, 3:55.
- Left out: West Side Story original cast 1957-09-29 (first recording): Spotify has the album, but I found no source naming this date beyond a Wikipedia mirror, so it is not added. Streisand (not jazz) not queried.

### 720. Estate
- Matched: João Gilberto (1976): Amoroso, 6:27.
- Matched: Michel Petrucciani Trio (1982): Estate, 5:48.
- Matched: Chet Baker (1985-11-24): Estate (Live At The Moonlight November 24,1985), 17:38.
- Matched: Shirley Horn (1991-09): Here's To Life, 7:38.
- Matched: Grover Washington Jr. (1994-02): All My Tomorrows, 8:56.
- Matched: Eliane Elias with Toots Thielemans (2008): Bossa Nova Stories, 5:18.
- Left out: Bruno Martino 1960 (first recording): only later compilation takes (3:08, 3:51), so not matched. Twobones, von Wattenwyl, Royce Campbell: not queried.

