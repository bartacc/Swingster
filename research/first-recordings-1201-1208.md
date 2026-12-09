# Research notes: first recordings and recording dates (#1201–#1208, swing-dance extras)

Data file: [`src/data/songs-1201-1208.ts`](../src/data/songs-1201-1208.ts). Written December 2026.

**Status:** Spotify matching pending. Query lines are in `.matching/extras/1201-1208/queries.txt` (one per dated candidate below, keys `<rank>-<nn>` in table order, counting every row).

## Method

- Web research only; no Spotify calls and no `tracks:*` scripts. Sources read: Wikipedia song and artist articles (G.I. Jive, Open the Door Richard!, Good Rocking Tonight, Early in the Mornin', Buzz Me, Boogie Woogie Blue Plate, Salt Pork West Virginia, Jack McVea, Dusty Fletcher, Early in the Morning by Sonny Boy Williamson I), and search-result snippets of DAHR (adp.library.ucsb.edu only), SecondHandSongs, 45worlds, MusicBrainz, Presto, Hoopla, NYPL, castalbumreviews.com, wvpublic.org, New Orleans Magazine and a Clemson-hosted discography page.
- "released YYYY" rows have no session date and come from an album or label listing. Snippet-only and crowd-edited dates are flagged. A month-only date means the source gives no day.
- Sites that refused or failed: DAHR matrix, object and name pages (HTTP 405 to the fetch tool; every DAHR date below is from a search snippet, the permitted fallback); SecondHandSongs (403; snippets only); Discogs, AllMusic, Presto (403); castalbums.org (not reachable). The NYPL record fetched with no track list. Nothing on fetched pages asked for any action. MusicBrainz is crowd-edited; where it is the sole source it is flagged.
- Left out for lack of a verified date or identification: see each tune's "Left out" line. No modern Lindy-hop swing-band cover of any title with a sourced date was found; the few revival bands below are from SecondHandSongs snippets only.
- None of the eight tunes is already in the catalog: a grep of `src` for each title found no song entry (the only hits are a Jordan B side "Is You Is or Is You Ain't My Baby?" whose origin text mentions "G.I. Jive", and the Decca 18734 note for rank 1074, which mentions "Buzz Me"). Ranks 1201–1208 were free.
- Ambiguities: (1201) DAHR dates Jordan's matrix 73719 to 10 October 1946 (Decca 24381); SecondHandSongs says first recording 1 December 1947, release 15 March 1948, which matches the date DAHR gives the other side, "Inflation Blues" (matrix L 4594); DAHR was followed. (1205) the proposed first recording (Jordan, 1943/1944) is not the first: Johnny Mercer recorded his own song for Capitol on 15 October 1943 (Capitol 141, December 1943); Jordan's DAHR session is 15 March 1944. (1207) Jack McVea's record is the first found, but the month is disputed (Wikipedia October 1946; 45worlds September 1946; a Grokipedia page late September 1946), no DAHR entry or matrix was found, and Walter Brown's Signature record (SRC 354) is dated only 1946 by DAHR, so the order between them is unsettled; Jordan's DAHR entries show two matrices (L 4341 of 11 January 1947 and L 4351 of 23 January 1947) with this title; the Fletcher date (4 January 1947) and the Three Flames date (30 January 1947) come from 45worlds only and the latter may be a release date. (1208) Roy Brown's session is July 1947 per MusicBrainz and a New Orleans history piece; Wikipedia gives only 1947; the proposed 1948 for Wynonie Harris is the release year, his session being 28 December 1947 (a discography listing and MusicBrainz). (1202) Jordan's song is not the older blues: Sonny Boy Williamson I recorded a different "Early in the Morning" on 11 November 1937 (Bluebird B-7302; Wikipedia warns not to confuse them), and Speckled Red (1938), Washboard Sam (1939) and others cut blues of the Charlie Spand "Soon This Morning" family; melodies were not compared by ear. (1206) Wikipedia dates the Jordan single 1946, but Decca 18734 was issued in December 1945 (see rank 1074). (1203) Jordan's session is 16 July 1945, not 1946, which is the release year.

## Per-song findings

### 1201. Reet, Petite and Gone: `earliest-known`
- Composers: Louis Jordan and Spencer Lee (SecondHandSongs).
- First recording: **Louis Jordan and His Tympany Five**, 1946-10-10.
- Dated candidates: 8

### 1202. Early in the Mornin': `earliest-known`
- Composers: Louis Jordan, Dallas Bartley and Leo Hickman.
- First recording: **Louis Jordan and His Tympany Five**, 1947-04-23.
- Dated candidates: 8

### 1203. Salt Pork, West Virginia: `earliest-known`
- Composers: Fleecie Moore and William J. Tennyson Jr.
- First recording: **Louis Jordan and His Tympany Five**, 1945-07-16.
- Dated candidates: 2 (fewer than 8: only verifiable versions are listed)

### 1204. Boogie Woogie Blue Plate: `earliest-known`
- Composers: Joe Burhkin and Johnny DeVries (Wikipedia; first-name spelling unconfirmed).
- First recording: **Louis Jordan and His Tympany Five**, 1947-04-23.
- Dated candidates: 1 (fewer than 8: only verifiable versions are listed)

### 1205. G.I. Jive: `earliest-known`
- Composers: Johnny Mercer.
- First recording: **Johnny Mercer with Paul Weston and His Orchestra**, 1943-10-15.
- Dated candidates: 4 (fewer than 8: only verifiable versions are listed)

### 1206. Buzz Me: `earliest-known`
- Composers: Fleecie Moore and Danny Baxter (Dave Dexter Jr.).
- First recording: **Louis Jordan and His Tympany Five**, 1945-01-19.
- Dated candidates: 2 (fewer than 8: only verifiable versions are listed)

### 1207. Open the Door, Richard: `earliest-known`
- Composers: Jack McVea, Dusty Fletcher, John Mason and Dan Howell (credits disputed; some sources add Frank Clarke).
- First recording: **Jack McVea and His All Stars**, 1946 (month disputed).
- Dated candidates: 6 (fewer than 8: only verifiable versions are listed)

### 1208. Good Rockin' Tonight: `earliest-known`
- Composers: Roy Brown.
- First recording: **Roy Brown with Bob Ogden and His Orchestra**, 1947-07.
- Dated candidates: 8

## Pending Spotify match

Only values read in a source are filled; blank = not found. Lengths are from the source where given. DAHR dates are from search snippets (pages refused fetching).

### 1201. Reet, Petite and Gone

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Louis Jordan and His Tympany Five (**first**) | Jordan alto saxophone and vocal | 1946-10-10 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000301936 (search snippet; Decca matrix 73719, take 1A, New York); SecondHandSongs https://secondhandsongs.com/work/118055/versions gives 1947-12-01 (crowd-edited; not followed) | Decca 24381 (78, coupled with "Inflation Blues"), 1947 |  |  | Jump blues |
| Five Guys Named Moe original London cast | Cast recording | 1991-02 / 1991-03 | NYPL catalogue https://www.nypl.org/research/research-catalog/bib/b17381559 (search snippet; recorded February to March 1991, London); castalbumreviews.com https://castalbumreviews.com/five-guys-names-moe/ names the song a highlight; track number and whether it is a medley were not read | Five Guys Named Moe, First Night Records, 1991 | Five Guys Named Moe (Original London Cast Recording) |  | Stage cast jump blues |
| King Pleasure and The Biscuit Boys |  | released 1988 | SecondHandSongs https://secondhandsongs.com/work/118055/versions (search snippet; crowd-edited and the sole source) | Album not found, 1988 |  |  | Revival jump blues |
| Kevin Ramsey and Company |  | released 1992 | SecondHandSongs https://secondhandsongs.com/work/118055/versions (search snippet; crowd-edited and the sole source) | Album not found, 1992 |  |  | Revival jump blues |
| The Detonators |  | released 1996 | SecondHandSongs https://secondhandsongs.com/work/118055/versions (search snippet; crowd-edited and the sole source; the snippet's 19 March 1996 is a release-type date) | Album not found, 1996 |  |  | Revival jump blues |
| Indigo Swing | Swing revival band | released 1998 | SecondHandSongs https://secondhandsongs.com/work/118055/versions (search snippet; crowd-edited and the sole source) | Indigo Swing, 1998 (album not confirmed for this title) | Indigo Swing |  | Swing revival |
| Crescent City Maulers |  | released 1999 | SecondHandSongs https://secondhandsongs.com/work/118055/versions (search snippet; crowd-edited and the sole source) | Album not found, 1999 |  |  | Revival jump blues |
| The Mannish Boys |  | released 2008 | SecondHandSongs https://secondhandsongs.com/work/118055/versions (search snippet; crowd-edited and the sole source) | Album not found, 2008 |  |  | Blues |

Dated candidates: 8

Left out: Rockin' Louie and The Mamma Jammers (1980), The Chevalier Brothers (1985, live), The Jive Giants (1998), and Peter Alex Newton and Company (a 1991 cabaret medley), all named only in the same SecondHandSongs snippets; Jackie Wilson's "Reet Petite" (a different song).

### 1202. Early in the Mornin'

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Louis Jordan and His Tympany Five (**first**) | Jordan alto saxophone and vocal; Dallas Bartley bass | 1947-04-23 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000302102 (search snippet; Decca matrix 73885, New York); Wikipedia https://en.wikipedia.org/wiki/Early_in_the_Mornin%27_(Louis_Jordan_song) | Decca 24155 (78, coupled with "Look Out"), October 1947 |  |  | Jump blues |
| Dinah Washington with the Rudy Martin Trio | Washington vocal | 1947-11-13 | Copacetic Comics Dinah Washington discography (search snippet; Chicago, matrix 968-1); SecondHandSongs https://secondhandsongs.com/work/68433/versions agrees on November 1947 (crowd-edited) | Mercury 8061 (78), 1947 | The Complete Dinah Washington on Mercury, Vol. 1 (1946 - 1949) |  | Rhythm and blues vocal |
| Five Guys Named Moe original London cast | Cast recording | 1991-02 / 1991-03 | NYPL catalogue https://www.nypl.org/research/research-catalog/bib/b17381559 (search snippet; recorded February to March 1991, London); Hoopla listing has "Early in the Morning" as track 2 | Five Guys Named Moe, First Night Records, 1991 | Five Guys Named Moe (Original London Cast Recording) |  | Stage cast jump blues |
| Buddy Guy |  | released 1991 | SecondHandSongs https://secondhandsongs.com/work/68433/versions (search snippet; crowd-edited and the sole source; album not read) | Album not found, 1991 |  |  | Blues |
| Clarence Gatemouth Brown |  | released 1994 | SecondHandSongs https://secondhandsongs.com/work/68433/versions (search snippet; crowd-edited and the sole source; album not read) | Album not found, 1994 |  |  | Blues |
| Van Morrison with Georgie Fame and Friends |  | released 1995-12 | SecondHandSongs https://secondhandsongs.com/work/68433/versions (search snippet; crowd-edited and the sole source; album not read) | Album not found, December 1995 |  |  | Rhythm and blues |
| John Mayall |  | released 2001 | SecondHandSongs https://secondhandsongs.com/work/68433/versions (search snippet; crowd-edited and the sole source; album not read) | Album not found, 2001 |  |  | Blues |
| Catherine Russell |  | released 2019-03-01 | SecondHandSongs https://secondhandsongs.com/work/68433/versions (search snippet; crowd-edited and the sole source; album not read) | Album not found, 2019 |  |  | Vocal jazz and blues |

Dated candidates: 8

Left out: older blues of the same or a close title, which are different songs and not candidates: Sonny Boy Williamson I (Bluebird B-7302, 1937-11-11, DAHR snippet; remakes 1940 and 1945), Big Bill Broonzy "At the Break of Day" (1934), Walter Roland "Early This Morning" (1934), Jimmie Gordon "Soon in the Morning" (1935), Bill Gaither "'Bout the Break of Day" (1936), Speckled Red (1938), Washboard Sam "So Early in the Morning" (1939) (the last six from a Wikipedia footnote citing Herzhaft, not checked against DAHR); Jordan's 1949 remake (not tied to an issue); the Purple Hearts' "Early in the Morning" (a different song).

### 1203. Salt Pork, West Virginia

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Louis Jordan and His Tympany Five (**first**) | Jordan alto saxophone and vocal | 1945-07-16 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000301196 (search snippet; Decca matrix 72979); Wikipedia https://en.wikipedia.org/wiki/Salt_Pork,_West_Virginia (July 1945) | Decca 18762 (78, B side to "Reconversion Blues"), 1946 |  |  | Jump blues |
| Louis Jordan | Third recording by Jordan | 1956-10-29 | West Virginia Public Broadcasting https://wvpublic.org/?p=5600 (single source; a search result adds Mercury and the 2006 Document box set American Roadsongs; album not confirmed) | Mercury, album not confirmed, 1956 or 1957 |  |  | Jump blues remake |

Dated candidates: 2 (fewer than 8)

Left out: Ramblin' Jack Elliott (performed it live on the 1975–76 Rolling Thunder Revue; no studio record found); Steve Earle, Van Morrison and Bob Dylan (live covers only, per setlist.fm); the 1946 film performance in Beware (not a retail record); Wingy Manone 1946 (not tied to this song).

### 1204. Boogie Woogie Blue Plate

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Louis Jordan and His Tympany Five (**first**) | Jordan alto saxophone and vocal | 1947-04-23 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000302099 (search snippet; Decca matrix 73882, take 1A, New York); Wikipedia https://en.wikipedia.org/wiki/Boogie_Woogie_Blue_Plate | Decca 24104 (78), released August 1947 |  | 2:52 | Jump blues |

Dated candidates: 1 (fewer than 8)

Left out: covers (none found in Wikipedia, DAHR or search results); the Five Guys Named Moe cast album (the song was not found on any track list read).

### 1205. G.I. Jive

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Johnny Mercer with Paul Weston and His Orchestra (**first**) | Mercer vocal | 1943-10-15 | Wikipedia https://en.wikipedia.org/wiki/G.I._Jive; SecondHandSongs https://secondhandsongs.com/work/123806/versions (search snippet) | Capitol 141 (78), December 1943 |  |  | Vocal novelty with orchestra |
| Louis Jordan and His Tympany Five | Jordan alto saxophone and vocal | 1944-03-15 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000300089 (search snippet; Decca matrix N 1920) | Decca 8659 (78, coupled with "Is You Is or Is You Ain't My Baby"), 1944 |  |  | Jump blues |
| The Royal Air Force Dance Orchestra | The Squadronaires; Sid Colin vocal | released 1944 | 45worlds https://mail.45worlds.com/78rpm/record/f8477&ei=1 (search snippet; UK Decca F 8477; session date not found) | Decca F 8477 (78), 1944 |  |  | Big-band swing |
| Rosemary Clooney | Scott Hamilton tenor saxophone; Warren Vache cornet; Dan Barrett trombone; John Oddo piano | 1987-08-31 | Presto Classical https://www.prestoclassical.co.uk/jazz/products/8505328--sings-the-lyrics-of-johnny-mercer (search snippet; Penny Lane Studios, New York; the date was not cross-checked) | Rosemary Clooney Sings the Lyrics of Johnny Mercer, Concord Jazz, 1987 | Rosemary Clooney Sings the Lyrics of Johnny Mercer | 5:27 to 5:32 | Vocal jazz |

Dated candidates: 4 (fewer than 8)

Left out: Sonny Dunham (a SecondHandSongs year of 1986 said to be a late release), Tommy Newsom and the L.A. Big Band All-Stars (1996), Deana Martin (2013), Dina Blade (2010), Helen Shapiro (1987), Swingadelic (2017, no album found), Duke Ellington's Orchestra (1980, unverified), the Spitfire Band (1985), Jean-Claude Pelletier (1976) (all from SecondHandSongs snippets with no verified album or date).

### 1206. Buzz Me

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Louis Jordan and His Tympany Five (**first**) | Jordan alto saxophone and vocal | 1945-01-19 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000300926 (search snippet; Decca matrix 72709, New York); Wikipedia https://en.wikipedia.org/wiki/Buzz_Me | Decca 18734 (78, B side to "Don't Worry 'bout That Mule"), December 1945 (Wikipedia says 1946) |  |  | Jump blues |
| Henry Red Allen and His Orchestra | J. C. Higginbotham trombone | 1946-01-14 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/300004411 (search snippet; Victor matrix D6VB-1561, New York); 45worlds https://mail.45worlds.com/78rpm/record/201808 | Victor 20-1808 (78), released 1946-01-28 per the Victor blue history card |  |  | Swing |

Dated candidates: 2 (fewer than 8)

Left out: Ella Mae Morse (Capitol 226; a number 15 pop and number 2 R&B hit, but no session date was found and the issue is dated December 1945 by 45worlds and 1946 by Wikipedia); Jordan's "Buzz Me Blues" single version (a different title on streaming services); the Five Guys Named Moe cast album (the song was not found on any track list read); modern swing-band versions (none was verified).

### 1207. Open the Door, Richard

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Jack McVea and His All Stars (**first**) | McVea tenor saxophone | 1946 | Wikipedia https://en.wikipedia.org/wiki/Open_the_Door,_Richard! (October 1946; month not used because 45worlds https://mail.45worlds.com/78rpm/record/792us dates the record September 1946; no DAHR entry found) | Black & White 792 (78, coupled with "Lonesome Blues"), 1946 |  |  | Jump blues novelty |
| Walter Brown with the Tiny Grimes Sextet | Brown vocal; Russell Royster trumpet; John Hardee tenor saxophone; Sammy Benskin piano; Tiny Grimes guitar | 1946 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000360032 (search snippet; Signature matrix SRC 354, New York; year only, and the order against McVea's session is not known) | Signature 1006 (78), 1947 |  |  | Jump blues |
| Count Basie Orchestra | Sweets Edison and Bill Johnson vocals | 1947-01-03 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/300008584 (search snippet; Victor matrix D7VB-0406, take 1, Hollywood) | Victor 20-2127 (78, coupled with "Me and the Blues"), 1947 |  |  | Big-band swing |
| Dusty Fletcher | Jimmy Jones and his band | 1947-01-04 | 45worlds https://mail.45worlds.com/78rpm/record/4012us (search snippet; the sole source) | National 4012 (78, two parts), January 1947 |  |  | Comedy jump blues |
| Louis Jordan and His Tympany Five | Jordan alto saxophone and vocal | 1947-01-23 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000270774 (search snippet; Decca matrix L 4351, Los Angeles; a second matrix L 4341 of 1947-01-11 has the same title) | Decca 23841 (78), 1947 |  |  | Jump blues |
| The Three Flames |  | 1947-01-30 | 45worlds https://mail.45worlds.com/78rpm/record/37268 (search snippet; the sole source; may be a release date) | Columbia 37268 (78, coupled with "Nicholas (Don't Be So Ridiculous)"), 1947 |  |  | Rhythm and blues combo |

Dated candidates: 6 (fewer than 8)

Left out: Bill Doggett's 1961 album Open the Door, Richard! (Birdology and Warner Bros. listings; the track was not confirmed); Pigmeat Markham (performed the routine; no record found); the Four Aces (a differently titled follow-up); the French Jacques Helian version and later covers (not dated by a source read); modern swing-band versions (none was verified).

### 1208. Good Rockin' Tonight

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Roy Brown with Bob Ogden and His Orchestra (**first**) | Brown vocal | 1947-07 | MusicBrainz https://musicbrainz.org/release/d053b075-362b-44ef-b0ac-99b63e1371e3 (crowd-edited; search snippet); New Orleans Magazine https://www.myneworleans.com/music-good-rocking-forever/ (July 1947); Wikipedia https://en.wikipedia.org/wiki/Good_Rocking_Tonight gives 1947 only | DeLuxe 1093 (78, coupled with "Lolly Pop Mama"), 1947 (DeLuxe 3093 is a 1950 reissue) |  |  | Jump blues and early rhythm and blues |
| Wynonie Harris | Hot Lips Page trumpet; Hal Singer tenor saxophone; Carl Wilson bass; Joe Knight piano; Clarence Donaldson drums | 1947-12-28 | Clemson-hosted discography page https://campber.people.clemson.edu/archia.html (search snippet; Cincinnati, King matrix K 5386); MusicBrainz https://musicbrainz.org/release/ef015a22-41d2-4b89-8313-139b40f8539e (crowd-edited) | King 4210 (78, coupled with "Good Morning, Mr. Blues"), February 1948 per one source |  |  | Jump blues |
| Elvis Presley |  | 1954-09-10 | Wikipedia https://en.wikipedia.org/wiki/Good_Rocking_Tonight (recorded 10 September 1954, released 25 September 1954) | Sun single, coupled with "I Don't Care If the Sun Don't Shine", 1954 |  |  | Rockabilly |
| Jerry Lee Lewis |  | 1958-03 | Wikipedia https://en.wikipedia.org/wiki/Good_Rocking_Tonight (recorded at Sun in March 1958 and June 1962; release not specified) | Not found |  |  | Rock and roll |
| The Doors | Billed as "Good Rockin'"; Jim Morrison absent | released 1972 | Wikipedia https://en.wikipedia.org/wiki/Good_Rocking_Tonight (Full Circle) | Full Circle, Elektra, 1972 | Full Circle |  | Rock |
| Montrose | Hard rock | released 1973 | Wikipedia https://en.wikipedia.org/wiki/Good_Rocking_Tonight (debut album) | Montrose, 1973 | Montrose |  | Hard rock |
| Commander Cody and His Lost Planet Airmen | Billy C. Farlow vocal; Bill Kirchen lead guitar | released 1974 | Wikipedia https://en.wikipedia.org/wiki/Good_Rocking_Tonight (live album) | Live from Deep in the Heart of Texas, 1974 | Live from Deep in the Heart of Texas |  | Country rock and roll (live) |
| The Honeydrippers | Robert Plant vocal | released 1984 | Wikipedia https://en.wikipedia.org/wiki/Good_Rocking_Tonight (EP) | The Honeydrippers: Volume One, 1984 | The Honeydrippers: Volume One |  | Rhythm and blues revival |

Dated candidates: 8

Left out: Pat Boone (Dot, chart entry February 1959, no session or release date read); Bruce Springsteen and the E Street Band (live only); Wynonie Harris's later compilations; modern swing-band versions (none was verified).

## Spotify matching (2026-12-08)

21 recordings added; `tracks:verify` reports 0 issues.

- First recordings found for 1201, 1202, 1203, 1204 and 1206 (Jordan's Decca sides on compilations). For 1201 the DAHR date (1946-10-10) is kept; SecondHandSongs says 1947-12-01.
- No first recording on Spotify: 1205 G.I. Jive (Mercer, Capitol 141) and 1207 Open the Door, Richard (McVea). Their later recordings were added.
- 1208 Good Rockin' Tonight: Roy Brown's DeLuxe original was skipped because the Spotify tracks can't be told apart from his later remakes.
- Skipped: the Three Flames' "Open the Door, Richard" (the only hit is on an unreliable compilation, and the date may be a release date); Five Guys Named Moe cast tracks mislabelled as Louis Jordan; Buddy Guy and Commander Cody hits that are other songs or unclear versions; The Doors, Honeydrippers, King Pleasure, Kevin Ramsey, Detonators, Indigo Swing, Crescent City Maulers, Van Morrison and the RAF Dance Orchestra (no hit).
- Dusty Fletcher's track joins parts 1 and 2 (6:00); its date comes from 45worlds only.
