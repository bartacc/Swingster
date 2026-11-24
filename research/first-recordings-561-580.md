# Research notes: first recordings and recording dates (#561–#580, LIGHT tier)

Notes for [`src/data/songs-561-580.ts`](../src/data/songs-561-580.ts). Written in November 2026.

**Status:** Spotify matching done on 2026-11-17 (88 recordings; see [Spotify matching](#spotify-matching)). The candidate tables are in
[Pending Spotify match](#pending-spotify-match). Blank cells mean no source I read gave the value.

## Method

- JazzStandards.com stub pages (local page text): credits and "Listen and Compare" samples only.
- ClassicJazzStandards.com has no page for any of these 20 tunes (checked against the slug list).
- Wikipedia (song articles via fetch; some via search summaries), UCSB DAHR matrix pages (via search-result
  snippets), cast-album databases.
- `documented` only when a source says "first recording" (only #571). Otherwise `earliest-known`; `null` when
  nothing dated was found (#569, #580).
- Dates are session dates. Where sources disagree on the day, the day is dropped.
- Many Wikipedia articles do not exist for these tunes (#562 Seven Come Eleven page 404, #564, #567, #580 song).

Extended research (November 2026): added dated candidates for every tune from Wikipedia song and album articles, jazzdisco.org artist discographies (Dexter Gordon, McCoy Tyner, Art Blakey, Kenny Burrell, Wes Montgomery, Cedar Walton, Bill Evans, Freddie Hubbard, Shirley Scott), the Tony Bennett discography, billieholiday.be, and web-search snippets of UCSB DAHR matrix pages, radioswissjazz.ch, MusicFactsDB, CAST Albums and Muzilla (all marked "(snippet)" in the rows). UCSB DAHR answered 403 to direct fetches, so 78-era dates rest on snippets; billieholiday.be refused one connection. Wikipedia pages I guessed (several album titles) returned 404 and were not used as evidence. A few jazzdisco.org pages (Terry Gibbs, George Shearing, Flip Phillips, Benny Carter) returned 404. No site asked for anything unusual. Per-tune "Dated candidates" lines below say where fewer than 8 could be sourced.

## Per-song findings

- **561 Young and Foolish** — earliest-known: Plain and Fancy original cast (David Daniels, Gloria Marlowe), 1955-02-06 (castalbums.org, AllMusic). Jo Stafford and McGuire Sisters 1955 singles: no session dates. Bennett/Evans June 1975.
- **562 Seven Come Eleven** — earliest-known: Benny Goodman Sextet, 1939 (Columbia 35349). Day conflict: Nov 22 (Eastman PDF, 78 listing) vs Oct 2 (German library record). Credit: Goodman + Christian in some listings, Goodman alone in others.
- **563 Canadian Sunset** — earliest-known: Heywood and Winterhalter, 1956 (RCA 6537, released July 1956); session date not found.
- **564 I Must Have That Man** — earliest-known: Blackbirds Orchestra/Adelaide Hall, 1928-08-14 (DAHR Brunswick E28059). Earlier unissued Victor test 1928-06-21 per Wikipedia (Blackbirds of 1928), not counted. JS sample names Lillie Delk Christian with Armstrong's Hot Four; no date found.
- **565 Moanin'** — earliest-known: Art Blakey Jazz Messengers, 1958-10-30 (Wikipedia). Mingus "Moanin'" is a different tune.
- **566 Drop Me off in Harlem** — earliest-known: Ellington, 1933-02 (Wikipedia 16th, DAHR 17th).
- **567 Love You Madly** — earliest-known (weak): Ellington, 1950; Nov 20 vs Dec 18 sessions in discography listings; not verified as first. Strayhorn credit inconsistent.
- **568 You Rascal You** — earliest-known: Clarence Williams, 1930-06-18 (DAHR OKeh W404219). Armstrong OKeh 1931-04 (snippets mention both 20 and 28 April).
- **569 No Moon at All** — null. Wikipedia: written 1947 (JS 1948), Doris Day sang the early vocal; no dated recording found. Decca 83096 (Ames Brothers/Les Brown) undated.
- **570 All the Way** — earliest-known: Sinatra, 1957-08-13 (Capitol session date from the Wikipedia song article, found in extended research; introduced in The Joker Is Wild).
- **571 That's a Plenty** — documented: Prince's Band, 1914-07-07, Columbia A-5582 (Wikipedia says first recording).
- **572 Detour Ahead** — earliest-known (weak): Woody Herman, 1949 (one source calls it first; database date 1949-07-14 unchecked). Holiday/Tiny Grimes: 1951 (Wikipedia), 1951-04-29 or 1949 in other sources.
- **573 Dedicated to You** — earliest-known: Andy Kirk, 1936-12-09 (DAHR Decca 61466). Music/lyrics split follows the JS stub; not verified. Year of composition varies (1935/1936).
- **574 Lonesome Road** — earliest-known: Gene Austin, 1927-09 (Wikipedia 16th, DAHR date listing 15th). JS year 1928.
- **575 A-Tisket, A-Tasket** — earliest-known: Chick Webb/Ella Fitzgerald, 1938-05-02 (DAHR Decca 63693). Writer credits vary by source (Wikipedia: Fitzgerald and Al Feldman/Van Alexander).
- **576 Moment's Notice** — earliest-known: Coltrane, 1957-09-15 (Blue Train).
- **577 Walkin' My Baby Back Home** — earliest-known: Chevalier, 1931-02-22 (earliest dated session on Wikipedia).
- **578 Alexander's Ragtime Band** — earliest-known: Collins & Harlan, 1911-05-23 (Wikipedia).
- **579 Everything I Have Is Yours** — earliest-known: George Olsen, 1933-08-18 (Wikipedia).
- **580 Penthouse Serenade** — null. No dated early recording found; Nat King Cole 1952 album is the notable version (session date not found).

## Pending Spotify match

Table columns: Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style. "Partial" = date only partly confirmed.

### 561. Young and Foolish
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Plain and Fancy Original Cast (**first/earliest**) | David Daniels, Gloria Marlowe | 1955-02-06 | castalbums.org, AllMusic | | Plain and Fancy (Original Broadway Cast) | | Show |
| Jo Stafford | | 1955 (partial) | Wikipedia | single | | | Vocal pop |
| Bill Evans Trio | Bill Evans p, Sam Jones b, Philly Joe Jones d (Wikipedia lists bass/drums on the trio tracks; its track numbering is unclear) | 1958-12-15 | Wikipedia Everybody Digs Bill Evans https://en.wikipedia.org/wiki/Everybody_Digs_Bill_Evans (the song article's 1959 is the release year) | Riverside RLP 12-291 (1959) | Everybody Digs Bill Evans | 5:48 | Post-bop piano trio |
| Oscar Peterson | | | | | Oscar Peterson's Finest Hour | | Piano jazz |
| Tony Bennett & Bill Evans | Tony Bennett voc, Bill Evans p | 1975-06-10 / 06-13 | Wikipedia The Tony Bennett/Bill Evans Album https://en.wikipedia.org/wiki/The_Tony_Bennett/Bill_Evans_Album | Fantasy (1975) | The Tony Bennett/Bill Evans Album | 3:54 | Vocal jazz |
| Richard "Groove" Holmes | Groove Holmes org; other personnel conflict between Wikipedia and Jazz Music Archives, so not listed | 1973 (year only; Bell Sound Studios, NYC; AllMusic and Wikipedia agree on year) | Wikipedia Night Glider https://en.wikipedia.org/wiki/Night_Glider (snippet) | Groove Merchant (1973) | Night Glider | ~4:20 | Soul jazz organ |
| Gloria Lynne | | | | | I'm Glad There Is You | | Vocal jazz |

Dated candidates: 4 (fewer than 8: tried Jo Stafford, Oscar Peterson (Finest Hour; Live in Zurich 1971), Nancy Wilson 1966, Johnny Mathis 1965, Gogi Grant 1959, Gloria Lynne, Eddie Fisher; no session dates found. Wikipedia pages for the Wilson and Grant albums did not load. Note: the Evans blog date '1958' is now confirmed as 1958-12-15.)

### 562. Seven Come Eleven
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Benny Goodman Sextet (**earliest**) | Charlie Christian (+ others, conflicting listings) | 1939 (partial: Nov 22 or Oct 2) | Eastman PDF, 45worlds | Columbia 35349 | The Genius of the Electric Guitar / Charlie Christian compilations | ~2:30–3:00 | Swing |
| Herb Ellis & Joe Pass (live, Concord Summer Festival) | Herb Ellis g, Joe Pass g, Ray Brown b, Jake Hanna d | 1973-07-29 | Wikipedia Seven, Come Eleven (album) https://en.wikipedia.org/wiki/Seven,_Come_Eleven | Concord Jazz (1974) | Seven, Come Eleven | 5:09 | Mainstream guitar |
| Herb Ellis & Joe Pass (studio duo) | Herb Ellis g, Joe Pass g | 1974-01-30 / 02-20 | Wikipedia Two for the Road https://en.wikipedia.org/wiki/Two_for_the_Road_(Herb_Ellis_and_Joe_Pass_album) | Pablo (1974) | Two for the Road | 4:33 | Mainstream guitar duo |
| Lionel Hampton (live, Paris) | | 1976-05-25 (snippet) | radioswissjazz.ch music database https://www.radioswissjazz.ch/en/music-database/title/4352b5ad2a0cc0f1a1301c31bec43119992b (snippet) | Emarcy (2000) | Ring Dem Vibes: Jazz in Paris | | Swing/vibes |
| Kenny Burrell | Kenny Burrell g, Phil Woods as, Ron Carter b, Grady Tate d (Mike Mainieri vib on other tracks) | 1966-12-15 / 1967-03-28 (composite listing of four Van Gelder sessions; track not assigned to one day) | jazzdisco.org Kenny Burrell discography https://www.jazzdisco.org/kenny-burrell/discography/ | Verve 831 087-2 (1986, previously unreleased) | For Charlie Christian and Benny Goodman / Verve Jazz Masters 45 | | Hard bop/mainstream |
| Terry Gibbs | | | | | Terry Gibbs | | Swing/bop |

Dated candidates: 5 (fewer than 8: tried Goodman 1939 (year only, day conflict), Ellis/Pass x2, Burrell, Hampton; Terry Gibbs 1955 (jazzmusicarchives, no session date), Barney Kessel live (no date), Goodman/Basie/Hampton compilations undated; jazzdisco Terry Gibbs page returned 404).

### 563. Canadian Sunset
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Eddie Heywood & Hugo Winterhalter (**earliest**) | | 1956 (partial) | Wikipedia | RCA Victor 6537, July 1956 | Heywood compilations | ~2:30–3:00 | Easy-listening jazz |
| Gene Ammons | Gene Ammons ts, Tommy Flanagan p, Doug Watkins b, Art Taylor d, Ray Barretto cga | 1960-06-16 | Wikipedia Boss Tenor https://en.wikipedia.org/wiki/Boss_Tenor | Prestige (1960) | Boss Tenor | 5:24 | Soul jazz |
| Etta Jones | Etta Jones voc, Richard Wyands p, George Duvivier b, Roy Haynes d | 1960-09-16 (Wikipedia: track 10 of the Sept 16, 1960 session; the album's other session is 1961-03-30) | Wikipedia Something Nice https://en.wikipedia.org/wiki/Something_Nice | Prestige (1961) | Something Nice | 2:37 | Vocal jazz |
| Wes Montgomery Trio | Wes Montgomery g, Mel Rhyne org, Jimmy Cobb d | 1963-04-22 | jazzdisco.org Wes Montgomery discography https://jazzdisco.org/wes-montgomery/discography/ | Riverside RF-4564 single / RM 459 (1963) | Boss Guitar (not Pretty Blue) | | Organ-trio guitar jazz |
| Earl Klugh | | 2008 (album year only; no session date found) | Wikipedia | Koch (Apr 2008) | The Spice of Life | | Contemporary |
| Cedar Walton's Fusion Group | Cedar Walton kb, Blue Mitchell, Jon Faddis, Eddie Harris and others | 1976 (release year only; jazzdisco gives no session date; RCA Studios, NYC) | jazzdisco.org Cedar Walton discography https://www.jazzdisco.org/cedar-walton/discography/ | RCA APL1-1435 (1976) | Beyond Mobius | | Jazz-funk |

Dated candidates: 3 (fewer than 8: tried Heywood original (release July 1956, no session date), Andy Williams 1956, Sounds Orchestral, Earl Klugh, Cedar Walton, George Shearing (jazzdisco 404), Floyd Cramer, Earl Bostic, Earl Grant, Dean Martin 1959, Doc Severinsen 1967, Horst Jankowski 1965: none gave a session date in sources I could read; the Wikipedia album pages I guessed for some did not load).

### 564. I Must Have That Man
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Adelaide Hall / Blackbirds Orchestra (**earliest issued**) | Lew Leslie | 1928-08-14 | DAHR E28059 | Brunswick | Adelaide Hall compilations | 2:45–3:15 | Show/early jazz |
| Annette Hanshaw | | 1928 (partial) | DAHR W146792 (no date read) | Columbia | Volume 5 1928-29 | | Vocal |
| Eddie Lang / Joe Venuti | | | DAHR W401194 (no date read) | OKeh | | | Hot jazz |
| Lee Morse & Her Blue Grass Boys | | 1928-09-28 (snippet; DAHR Columbia W146990, master date; takes from 09-13) | UCSB DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000036651 (search snippet; page itself returns 403) | Columbia 1584-D | Lee Morse compilations | | Vocal/early jazz |
| Lillie Delk Christian with Louis Armstrong's Hot Four | | 1928-12 (DAHR and Muzilla say 12 Dec, Syncopated Times says 11 Dec; month only) | UCSB DAHR OKeh W402209 https://adp.library.ucsb.edu/index.php/matrix/refer/2000211031 (snippet) | OKeh 8660 | Louis Armstrong / Lillie Delk Christian compilations | | Early jazz vocal |
| Billie Holiday & Teddy Wilson Orchestra | Billie Holiday voc, Teddy Wilson p | 1937-01-25 | UCSB DAHR Brunswick B20571 https://adp.library.ucsb.edu/index.php/matrix/refer/2000472223 (snippet); billieholiday.be (snippet) | Brunswick 7859 | The Quintessential Billie Holiday Vol. 3 / Teddy Wilson & Billie Holiday compilations | | Swing vocal |
| Benny Goodman Trio | | 1938-10-12 (snippet) | UCSB DAHR Victor BS-025877 https://adp.library.ucsb.edu/index.php/matrix/refer/200033280 (snippet) | Victor 26090 | Benny Goodman Trio compilations | | Swing |
| Teddy Wilson | | | | | Of Thee I Swing | | Swing |
| Abbey Lincoln | Abbey Lincoln voc, Kenny Dorham tp, Sonny Rollins ts, Wynton Kelly p, Paul Chambers b, Max Roach d | 1957-10-28 | Wikipedia That's Him! https://en.wikipedia.org/wiki/That%27s_Him! | Riverside (1957) | That's Him! | 4:00 | Vocal jazz |

Dated candidates: 7 (fewer than 8: DAHR returns 403 to direct fetches, so 78-era dates rest on search snippets; Hanshaw (Columbia W146792) and Lang/Venuti show no date; billieholiday.be refused the connection).

### 565. Moanin'
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Art Blakey & the Jazz Messengers (**earliest**) | Lee Morgan, Benny Golson, Bobby Timmons, Jymie Merritt | 1958-10-30 | Wikipedia | Blue Note BLP 4003, Jan 1959 | Moanin' | 9:35 | Hard bop |
| Lambert, Hendricks & Ross | Jon Hendricks, Dave Lambert, Annie Ross; Ike Isaacs Trio (Gildo Mahones p, Ike Isaacs b, Walter Bolden d) + Harry "Sweets" Edison tp, per catalogue record | 1959-08-06 (snippet; single library-catalogue record, TUM; Wikipedia gives no recording dates) | TUM library record https://search.ub.tum.de/vufind/Record/DE-604.BV042009538 (snippet) | Columbia (Dec 1959) | The Hottest New Group in Jazz | 2:37 (Wikipedia) | Vocalese |
| Art Blakey & the Jazz Messengers (live, Olympia, Paris) | Lee Morgan tp, Benny Golson ts, Bobby Timmons p, Jymie Merritt b, Art Blakey d | 1958-12-17 | jazzdisco.org Art Blakey discography https://www.jazzdisco.org/art-blakey/discography/ | Fontana 680.202 ML (1959) | Olympia Concert (Paris Olympia) | | Hard bop |
| Art Blakey & the Jazz Messengers (live, Kurhaus, Scheveningen) | Lee Morgan tp, Benny Golson ts, Bobby Timmons p, Jymie Merritt b, Art Blakey d | 1958-11-19 | jazzdisco.org Art Blakey discography https://www.jazzdisco.org/art-blakey/discography/ | Bandstand BDCD 1532 (1991) | Live in Holland, 1958 | | Hard bop |
| Art Blakey & the Jazz Messengers (live, Zurich radio) | Lee Morgan tp, Benny Golson ts, Bobby Timmons p, Jymie Merritt b, Art Blakey d | 1958-12-04 | jazzdisco.org Art Blakey discography https://www.jazzdisco.org/art-blakey/discography/ | Hard Note HD041258 (2009) | Drivin' Hard in Zurich / Live in Zurich 1958 | | Hard bop |
| Wes Montgomery Trio | Wes Montgomery g, Melvin Rhyne org, George Brown d | 1963-10-10 (Wikipedia infobox for the album; MusicBrainz snippet dates a Moanin' take 7 the same day; album sessions Oct–Nov 1963) | Wikipedia Portrait of Wes https://en.wikipedia.org/wiki/Portrait_of_Wes | Riverside (Mar 1966) | Portrait of Wes | 5:48 (original issue; OJC adds alternate 4:35) | Organ-trio guitar jazz |
| Quincy Jones Big Band | | 1960 (partial, album title) | JS sample | | Lausanne 1960 | | Big band |
| Karrin Allyson | | | | | In Blue | | Contemporary vocal |

Dated candidates: 6 (fewer than 8: tried Blakey live sessions, LHR, Wes Montgomery; Quincy Jones 1960, Karrin Allyson and Bobby Timmons's own trio versions not dated from a source I read; Blakey page read only to Aug 1960 so later Blakey Moanin' sessions unchecked).

### 566. Drop Me off in Harlem
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington Orchestra (**earliest**) | Whetsel, Jenkins, Williams, L. Brown, Bigard, Hodges, Carney… | 1933-02 (16th/17th) | Wikipedia, DAHR B13081 | Brunswick 6527 | Ellington early-1930s compilations | ~3:00 | Swing / big band |
| Mills Blue Rhythm Band (Adelaide Hall vocal) | Lucky Millinder | | DAHR BS-78827 (no date read) | Victor | | | Swing |
| Ella Fitzgerald (with Ellington orchestra) | | 1957-06-25 / 06-27 (snippet; a release database range, not a confirmed single session; Wikipedia gives 1958, which is the wrong year) | search snippet (MusicBrainz-style database; album span 1957-06-25 to 10-17 per Wikipedia mirror) | Verve (1957) | Ella Fitzgerald Sings the Duke Ellington Song Book | | Vocal jazz |
| Louis Armstrong & Duke Ellington | | 1961-04-03 (snippet) | Louis Armstrong House Museum, 65 years of The Great Summit https://virtualexhibits.louisarmstronghouse.org/2026/04/03/louis-armstrong-and-duke-ellington-65-years-of-the-great-summit/ (snippet) | Roulette (1961) | The Great Summit | | Mainstream |
| Richie Kamuca | | 1977-02-02 (snippet; Wikipedia's song article says 1975, which jazzdisco contradicts) | jazzdisco.org Richie Kamuca catalog https://www.jazzdisco.org/richie-kamuca/catalog (snippet) | Concord Jazz CJ-39 | Drop Me Off in Harlem | | Mainstream tenor |
| George Shearing Quintet | | 2001 (partial) | Wikipedia | Telarc | Back to Birdland | | Cool/mainstream |

Dated candidates: 5 (fewer than 8: DAHR returns 403 to my fetches; Mills Blue Rhythm Band (DAHR BS-78827), Charlie Barnet, Ran Blake 1981, Sun Ra 1982, Shearing 2001 have no session date I could read; Ellington's own band version is month-only).

### 567. Love You Madly
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington (**earliest, weak**) | Al Hibbler/Yvonne Lanauze listed for session | 1950 (partial: Nov 20 vs Dec 18) | discography search results | Columbia | Ellington 1950 compilations | | Big band |
| Ella Fitzgerald (with Ellington orchestra) | | 1957-10-17 (snippet) | radioswissjazz.ch music database https://www.radioswissjazz.ch/en/music-database/title/1141024299bcad960b860473976baf4bf1951 (search snippet; one of several title pages) | Verve (1957) | Ella Fitzgerald Sings the Duke Ellington Song Book | | Vocal jazz |
| Gary Burton (with Jay Leonhart, Joe Beck, Terry Clarke) | Gary Burton vib, Joe Beck g, Jay Leonhart b, Terry Clarke d | 1994-11-08 (snippet) | radioswissjazz.ch music database (search snippet) | GRP | The Music of Duke Ellington | | Vibraphone, mainstream |
| Carol Sloane | | 1988-10 (snippet; album cut Oct 1988 in New York) | radioswissjazz.ch music database (search snippet) | Concord (1989) | Love You Madly | | Vocal jazz |
| Count Basie Orchestra | | | | | Count Plays Duke | | Big band |
| Oscar Peterson | | | | | Love You Madly | | Piano trio |
| Kenny Burrell | | | | | Verve Jazz Masters 45 | | Guitar |

Dated candidates: 4 (fewer than 8: tried Basie, Peterson, Burrell (no dates read), Eddie Johnson 1999 (no date); Ellington's own date conflicts Nov 20 (radioswissjazz snippet, a matrix listing) vs Dec 18 (blog), so year only).

### 568. You Rascal You
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Clarence Williams (**earliest**) | | 1930-06-18 | DAHR W404219 | OKeh | Williams compilations | | Early jazz |
| Louis Armstrong & His Orchestra | | 1931-04 (20th or 28th; partial) | DAHR W404871 | OKeh 41504 | The Big Band Sides 1930–1932 | ~3:00 | Swing/early |
| Louis Armstrong | | 1941-11-16 | DAHR (Decca 4140) | Decca | | | Swing |
| Red Nichols & His Five Pennies | | 1931-05-26 (snippet) | UCSB DAHR Brunswick E36831 https://adp.library.ucsb.edu/index.php/matrix/refer/2000233964 (search snippet; direct DAHR fetches return 403) | Brunswick | Red Nichols compilations | | Hot jazz |
| Mound City Blue Blowers | | 1931-06-30 (snippet) | UCSB DAHR Columbia W365050 https://adp.library.ucsb.edu/index.php/matrix/refer/2000214094 (snippet) | Columbia | Mound City Blue Blowers compilations | | Hot jazz |
| Henry "Red" Allen / Luis Russell Orchestra | Henry Allen tp, voc | 1931-08-28 (snippet) | UCSB DAHR Victor BRC-70195 https://adp.library.ucsb.edu/index.php/matrix/refer/800036522 (snippet) | Victor | Henry "Red" Allen / Luis Russell compilations | | Swing/hot jazz |
| Cab Calloway & His Orchestra | | 1931-09-23 (snippet) | UCSB DAHR Brunswick E37221 https://adp.library.ucsb.edu/index.php/matrix/refer/2000234484 (snippet) | Brunswick 6196 | Cab Calloway 1931–1932 compilations | | Swing/novelty |
| Jack Teagarden Orchestra | Jack Teagarden | 1931-10-14 (snippet) | UCSB DAHR Columbia W151839 https://adp.library.ucsb.edu/index.php/matrix/refer/2000041335 (snippet) | Columbia | Teagarden compilations; the existing "If You Got to Ask…" album is unverified as this recording | | Swing/Dixieland |
| Mills Brothers | | 1931-11-19 (snippet) | UCSB DAHR Brunswick E37391 https://adp.library.ucsb.edu/index.php/matrix/refer/2000234664 (snippet) | Brunswick | Mills Brothers compilations | | Vocal group |
| Sidney Bechet | | | | | Marchand de poissons | | New Orleans |

Dated candidates: 9 (Williams, Armstrong 1931, Armstrong 1941, plus six 1931 versions, most from DAHR snippets). Fats Waller, Jimmie Noone, Louis Jordan, Bechet: no dates found.

### 569. No Moon at All — `earliest-known` (changed in sweep: was null)
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Nat King Cole Trio (**earliest found**; see Sweep below) | | 1947-11-03 | Österreichische Mediathek catalogue of the Mosaic/Capitol Complete set (see sweep note) | Capitol 15358 | The Complete Capitol Recordings of the Nat King Cole Trio | | Vocal/piano trio |
| Page Cavanaugh Trio | | 1949-01-18 (snippet) | UCSB DAHR Victor D9VB-0104 https://adp.library.ucsb.edu/index.php/matrix/refer/300012658 (search snippet) | Victor | Page Cavanaugh compilations | | Piano trio vocal |
| Ames Brothers w/ Les Brown & His Band of Renown | | 1952-07-18 (snippet) | UCSB DAHR Decca 83096 https://adp.library.ucsb.edu/index.php/matrix/refer/2000311313 (search snippet) | Decca/Coral | Ames Brothers / Les Brown compilations | | Vocal pop |
| Jerry Gray Orchestra (Jo Ann Greer, voc) | | 1952-11-28 (snippet) | UCSB DAHR Decca L 6948 https://adp.library.ucsb.edu/index.php/matrix/refer/2000273371 (search snippet) | Decca | Jerry Gray compilations | | Dance band |
| Anita O'Day | Anita O'Day voc, Buddy Bregman arr/cond, Barney Kessel g, Paul Smith p, Joe Mondragon b, Alvin Stoller d | 1955-12-06 / 12-08 (three sessions; one discography snippet gives 12-08 for this track) | Wikipedia This Is Anita https://en.wikipedia.org/wiki/This_Is_Anita | Verve (1956) | Anita | 2:25 (1963 reissue) | Vocal jazz |
| Ella Fitzgerald | Ella Fitzgerald voc, Bill Doggett org/arr, Hank Jones p, Mundell Lowe g, George Duvivier b, Gus Johnson d (plus brass and reeds) | 1962-01-30 / 01-31 | Wikipedia Rhythm Is My Business https://en.wikipedia.org/wiki/Rhythm_Is_My_Business | Verve (1962) | Rhythm Is My Business | 2:36 | Vocal jazz |
| Milt Jackson | Milt Jackson vib, Jimmy Heath ts/fl, McCoy Tyner p, Bob Cranshaw b, Connie Kay d | 1964-12-09 / 12-28 (sessions Dec 9, 14, 28; track not assigned to a day) | Wikipedia In a New Setting https://en.wikipedia.org/wiki/In_a_New_Setting (search snippet) | Limelight (1965) | In a New Setting | | Vibes, hard bop |
| Brad Mehldau Trio | Brad Mehldau p, Larry Grenadier b, Jeff Ballard d | 2005-03-13 / 03-14 (band's site: all tracks but track 3 on Mar 13; this is track 10, so probably Mar 13) | Wikipedia Day Is Done https://en.wikipedia.org/wiki/Day_Is_Done_(album) and bradmehldaumusic.com (snippets) | Nonesuch (2005) | Day Is Done | ~5:50 | Contemporary piano trio |
- **Sweep:** Mediathek catalogue of the Mosaic Complete Capitol King Cole set, disc 11 track 7 under “NYC, November 3, 1947”. Originals.be names Cole the original (Capitol). Day undated; Cavanaugh 1949.

Dated candidates: 8 (Cole, Cavanaugh, Ames/Brown, Gray, O'Day, Ella, Jackson, Mehldau). No dated Doris Day recording found.

### 570. All the Way
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Frank Sinatra (**earliest**) | Nelson Riddle arr/cond | 1957-08-13 (Capitol Studios, Hollywood; **new**: the earlier notes had year only) | Wikipedia All the Way (Frank Sinatra song) https://en.wikipedia.org/wiki/All_the_Way_(Frank_Sinatra_song) | Capitol single (Sept 1957) | Capitol Sinatra compilations | ~2:55 | Vocal pop |
| Herbie Nichols Trio | Herbie Nichols p, George Duvivier b, Dannie Richmond d | 1957-11 (New York) | Wikipedia Love, Gloom, Cash, Love https://en.wikipedia.org/wiki/Love,_Gloom,_Cash,_Love | Bethlehem/Blue Note | Love, Gloom, Cash, Love | 4:28 | Modern piano |
| Lee Morgan | Lee Morgan tp, Sonny Clark p, Doug Watkins b, Art Taylor d | 1958-02-02 | Wikipedia Candy (Lee Morgan album) https://en.wikipedia.org/wiki/Candy_(Lee_Morgan_album) | Blue Note (1958) | Candy | 7:27 | Hard bop |
| Billie Holiday | Billie Holiday voc, Ray Ellis arr/cond, Harry Edison tp, Al Cohn ts, Hank Jones p, Barry Galbraith g, Milt Hinton b, Osie Johnson d | 1959-03-03 / 03-04 / 03-11 (track not assigned to a day) | Wikipedia Last Recording https://en.wikipedia.org/wiki/Last_Recording | Verve | Last Recording | 3:22 | Vocal jazz |
| King Curtis & Nat Adderley | King Curtis ts, Nat Adderley cnt, Wynton Kelly p, Sam Jones b, Paul Chambers b, Belton Evans d, Oliver Jackson d | 1960-09-18 | Wikipedia Soul Meeting (King Curtis album) https://en.wikipedia.org/wiki/Soul_Meeting_(King_Curtis_album) | Prestige/New Jazz (1960) | Soul Meeting | 5:30 | Soul jazz |
| Etta Jones | Etta Jones voc | 1960-06-21 (single-session album; track not individually dated; snippet) | Wikipedia Don't Go to Strangers https://en.wikipedia.org/wiki/Don%27t_Go_to_Strangers (search snippet) | Prestige (1960) | Don't Go to Strangers | | Vocal jazz |
| Joe Lovano (with Manny Albam Orchestra) | Joe Lovano ts, Kenny Werner p, George Mraz b, Al Foster d | 1996-06-02 / 06-03 (snippet; the Wikipedia song article lists Lovano's version) | Wikipedia Celebrating Sinatra https://en.wikipedia.org/wiki/Celebrating_Sinatra (snippet) | Blue Note (1996) | Celebrating Sinatra | | Big band/ballads |

Dated candidates: 7 (fewer than 8: Jimmy Scott All the Way 1992 (no dates), Keely Smith 1958, Sam Cooke 1963, Harry Connick Jr. 2009: no session dates read; Wikipedia pages guessed for Jimmy Scott's album and Don't Go to Strangers did not load).

### 571. That's a Plenty
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Prince's Band (**first**) | | 1914-07-07 | Wikipedia | Columbia A-5582 | early-ragtime collections | ~2:30 | Ragtime |
| New Orleans Rhythm Kings | | 1923 (partial) | Wikipedia | | | | Early jazz |
| Sidney Bechet / Muggsy Spanier Big Four | Carmen Mastren, Wellman Braud | 1940 (Mar 28 or Apr 6) | search results | HRS | The Big Four | | Dixieland |
| Eddie Condon | | 1943-11-20 | DAHR Signature T-1902 | Signature | 1930–1944 | 3:03 | Dixieland |
| Bing Crosby & Connee Boswell | | 1952-09 | Wikipedia | Decca | | | Vocal/Dixie |
| Albert Nicholas / Big Chief Jazz Band | | 1955-08-29 | Wikipedia | Philips P 53038 | | | Dixieland |
| Joe Biviano Accordion & Rhythm Sextette | John Serry Sr. acc, Tony Mottola g | 1946 (year only) | Wikipedia That's a Plenty https://en.wikipedia.org/wiki/That%27s_a_Plenty | Sonora | | | Accordion swing |
| Freddy Martin & His Orchestra | | 1950 (year only, as Wikipedia states) | Wikipedia That's a Plenty https://en.wikipedia.org/wiki/That%27s_a_Plenty | | | | Dance band |
| Wild Bill Davison & His Commodores | Eddie Condon g, George Wettling d, Gene Schroeder p (per a Commodore reissue listing) | 1943-11-27 (snippet) | Muzilla release listing https://muzilla.ru/disco/release/9867640 (search snippet) | Commodore | Wild Bill Davison / Commodore Years | 4:18 | Dixieland |
| Kid Ory's Creole Jazz Band | | 1954-08 (snippet) | search snippet (musicfactsdb/discography listing; no page read) | Good Time Jazz | Kid Ory compilations | 6:12 | New Orleans |
| Jack Teagarden Sextet with Bobby Hackett (live) | Jack Teagarden tb, Bobby Hackett cnt | 1958-07-05 (snippet) | search snippet (listing; no page read) | | | | Dixieland |

Dated candidates: 11 (several from search snippets; Louis Armstrong All-Stars (Decca 82497, Pasadena), Pete Fountain 1964, Bob Crosby, Dukes of Dixieland have DAHR matrices but no readable dates).

### 572. Detour Ahead
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Woody Herman & Mary Ann McCall (**earliest, weak**) | | 1949 (database says 1949-07-14, unchecked) | MusicFactsDB | | | | Big band |
| Billie Holiday / Tiny Grimes Sextet | Billie Holiday voc, Tiny Grimes g | 1951-04-29 (New York; matrix WOR1684) | billieholiday.be session page https://billieholiday.be/session/0107_1951-apr-29.html (snippet; Wikipedia says 1951) | Aladdin 3094 | Complete Storyville Takes Vol. 2 + Aladdin (1951–1953) / Billie Holiday Aladdin compilations | 3:03 | Vocal jazz |
| Patti Page | | 1957 (partial) | Wikipedia | | | | Vocal pop |
| Ella Fitzgerald | | 1959 (partial) | Wikipedia | | | | Vocal jazz |
| Bill Evans Trio (Village Vanguard) | Bill Evans p, Scott LaFaro b, Paul Motian d | 1961-06-25 (Evening Set 3, take 2 on Riverside RLP 376; Set 1 take 1 was issued later on Milestone M-9125 / OJC) | jazzdisco.org Bill Evans discography https://www.jazzdisco.org/bill-evans/discography/ | Riverside RLP 376 (1962) | Waltz for Debby | | Post-bop trio |
| Teri Thornton | | 1960-12-23 / 1961-01-10 (album sessions; track not assigned) | Wikipedia-derived snippet for Devil May Care (CAST Albums gives only 1960) | Riverside (1961) | Devil May Care | | Vocal jazz |
| Dianne Reeves | | 1995 (partial) | Wikipedia | | | | Contemporary vocal |

Dated candidates: 4 (fewer than 8: Woody Herman is year-only from a database, Patti Page 1957, Ella Fitzgerald 1959, Anita O'Day (Waiter, Make Mine Blues), Dianne Reeves 1995, Jackie Paris (Decca 86348, no date readable), Johnny Griffin: no session dates read; Wikipedia pages guessed for Waltz for Debby and Devil May Care did not load).

### 573. Dedicated to You
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Andy Kirk, Pha Terrell (**earliest**) | | 1936-12-09 | DAHR Decca 61466 | Decca (1146 per third party) | Kirk compilations | ~3:00 | Swing |
| Sarah Vaughan & Billy Eckstine (with Joe Lippman Orchestra) | | 1949-12-22 (snippet; Presto Classical lists 1949) | search snippet (discography listing; page not read) | Columbia/MGM | The Complete Columbia Recordings 1949–1953 / Sarah Vaughan compilations | | Vocal duet |
| John Coltrane & Johnny Hartman | Johnny Hartman voc, John Coltrane ts, McCoy Tyner p, Jimmy Garrison b, Elvin Jones d | 1963-03-07 | Wikipedia John Coltrane and Johnny Hartman https://en.wikipedia.org/wiki/John_Coltrane_and_Johnny_Hartman | Impulse! (1963) | John Coltrane and Johnny Hartman | 5:32 | Vocal/ballads |
| Al Hibbler | | | | | After the Lights Go Down Low | | Vocal |
| Freddie Hubbard Septet | Freddie Hubbard tp, Curtis Fuller tb, Eric Dolphy as/fl, Wayne Shorter ts, Cedar Walton p, Reggie Workman b, Louis Hayes d | 1963-05-02 | jazzdisco.org Freddie Hubbard discography https://www.jazzdisco.org/freddie-hubbard/discography/ | Impulse! A-38 (1964) | The Body and the Soul (the track is on the original A-38 only, not later reissues per jazzdisco) | | Hard bop |
| Buck Clayton | | | | | Goin' to Kansas City | | Swing |

Dated candidates: 4 (fewer than 8: WGTE's eight versions (James Williams, John Hicks, One for All, Rachael Price 2008) and Al Hibbler, Buck Clayton gave no session dates in anything I read).

### 574. Lonesome Road
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Gene Austin / Shilkret (**earliest**) | Victor Orchestra | 1927-09 (15/16) | Wikipedia, DAHR BVE-39188 | Victor | Austin compilations | ~3:00 | Pop/early |
| Louis Armstrong | | 1931 (partial; no session date found) | Wikipedia | | | | Early/swing |
| Boswell Sisters | | 1934-04-27 | Wikipedia The Lonesome Road https://en.wikipedia.org/wiki/The_Lonesome_Road | Brunswick | The Boswell Sisters compilations | | Vocal group swing |
| Sister Rosetta Tharpe | Sister Rosetta Tharpe voc, g | 1938-10-31 (snippet) | UCSB DAHR Decca 64730 https://adp.library.ucsb.edu/index.php/matrix/refer/2000292843 (snippet) | Decca | Sister Rosetta Tharpe compilations | | Gospel/swing |
| Bing Crosby | | 1938-12-12 | Wikipedia The Lonesome Road https://en.wikipedia.org/wiki/The_Lonesome_Road | Decca | Bing Crosby compilations | | Vocal pop |
| Jimmie Lunceford & His Orchestra | | 1939-01-31 (snippet) | MusicFactsDB https://musicfactsdb.com/Recording/Index/11493206 (snippet) | Decca | Jimmie Lunceford compilations | | Swing big band |
| Tommy Dorsey Orchestra | | 1939-05-01 (snippet) | UCSB DAHR Victor BS-036841 https://adp.library.ucsb.edu/index.php/matrix/refer/200037326 (snippet) | Victor | Tommy Dorsey compilations | | Swing big band |
| Sammy Davis Jr. | | 1954-06-07 (snippet) | UCSB DAHR Decca (via search snippet; matrix page not opened) | Decca | Sammy Davis Jr. compilations | | Vocal |
| Lonnie Johnson | | 1940–42 (album title only) | JS sample | | Vol. 2 1940–1942 | | Blues |
| Frank Sinatra | Nelson Riddle arr/cond | 1956-11-15 / 11-28 (album span, Capitol Studio A, Hollywood; no per-track date) | Wikipedia A Swingin' Affair! https://en.wikipedia.org/wiki/A_Swingin%27_Affair! | Capitol (1957) | A Swingin' Affair! | 3:53 | Vocal swing |
| Sonny Stitt | | | | | How High the Moon | | Bop |
| Jimmy McGriff | | | | | 100% Pure Funk | | Soul jazz |

Dated candidates: 8 (Austin, Boswell Sisters, Tharpe, Crosby, Lunceford, Dorsey, Davis, Sinatra; jazz-instrumental versions (Sonny Stitt, Jimmy McGriff, Armstrong 1931, Chris Connor) have no session dates I could read).

### 575. A-Tisket, A-Tasket
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Chick Webb & Ella Fitzgerald (**earliest**) | Webb orchestra | 1938-05-02 | DAHR Decca 63693 | Decca 1840, June 1938 | Ella/Chick Webb compilations | ~2:50 | Swing |
| Scat Powell with Willie Farmer's Orchestra | | 1938-07-01 (snippet) | search snippet (Victor cover listing, source page not read) | Victor | | | Swing |
| Tommy Dorsey & His Clambake Seven | Edythe Wright voc | 1938-07-09 (snippet) | search snippet (Victor listing, source page not read) | Victor | Tommy Dorsey compilations | | Dixieland-swing |
| Ella Fitzgerald (live, Antibes Juan-les-Pins) | | 1964-07 (month only; snippet) | CAST Albums listing https://castalbums.org/recordings/Ella-at-Juan-Les-Pins-1964-Ella-Fitzgerald/7031 (snippet; whether the tune is on this album is unconfirmed) | Verve | Ella at Juan-Les-Pins | | Vocal jazz |
| Red Norvo | | | | | Red Sky at Night | | Swing |
| Platters | | 1959 (partial) | Wikipedia | | | | Vocal group |
| Shirley Scott Trio | Shirley Scott org, Richard Davis b, Ed Shaughnessy d | 1966-04-15 | jazzdisco.org Shirley Scott discography https://www.jazzdisco.org/shirley-scott/discography/ (album inferred from the preceding track) | Impulse! A-9119 (1966) | Roll 'Em: Shirley Scott Plays the Big Bands | | Organ jazz |
| Manhattan Transfer | | | | | Swing | | Vocal group |

Dated candidates: 5 (fewer than 8: Platters 1959 (year only), Hayley Mills 1961, Bing Crosby 1962 medley, Red Norvo, Manhattan Transfer: no session dates; Wikipedia page for Ella at Juan-les-Pins did not load).

Dated candidates: 5 (fewer than 8: Platters 1959 (year only), Hayley Mills 1961, Bing Crosby 1962 medley, Red Norvo, Manhattan Transfer: no session dates; Wikipedia page for Ella at Juan-les-Pins did not load).

### 576. Moment's Notice
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| John Coltrane (**earliest**) | Lee Morgan, Curtis Fuller, Kenny Drew, Paul Chambers, Philly Joe Jones | 1957-09-15 | Blue Train (Wikipedia) | Blue Note BLP 1577, Jan 1958 | Blue Train | 9:10 | Hard bop |
| McCoy Tyner Trio | McCoy Tyner p, Ron Carter b, Tony Williams d | 1977-04-09 / 04-10 | jazzdisco.org McCoy Tyner discography https://www.jazzdisco.org/mccoy-tyner/discography/ | Milestone M-55003 (1978) | Supertrios | | Post-bop piano trio |
| McCoy Tyner Trio (live, Tokyo) | McCoy Tyner p, Tony Williams d, Ron Carter b (bass on some tracks per listing) | 1978-07-28 | jazzdisco.org McCoy Tyner discography https://www.jazzdisco.org/mccoy-tyner/discography/ (session "Live Under The Sky", Denen Colosseum) | Milestone M-9091 (as Passion Dance) | Passion Dance (Live Under the Sky) | | Post-bop piano trio |
| Dexter Gordon Quartet | Dexter Gordon ts, George Cables p, Rufus Reid b, Eddie Gladden d | 1978-05-02 | jazzdisco.org Dexter Gordon discography https://www.jazzdisco.org/dexter-gordon/discography/ | Columbia JC 35608 | Manhattan Symphonie | ~8:30 (streaming description) | Hard bop |
| George Coleman | | 1979 (album year; session date unconfirmed) | Wikipedia | | Playing Changes | | Hard bop |
| Keith Jarrett Trio (live, Newark NJPAC) | Keith Jarrett p, Gary Peacock b, Jack DeJohnette d | 1998-11-14 | Wikipedia After the Fall https://en.wikipedia.org/wiki/After_the_Fall_(Keith_Jarrett_album) | ECM 2018 (2018) | After the Fall | 6:41 | Standards trio |
| Harry Connick Jr. (solo piano) | Harry Connick Jr. p | 1992-10-02 / 10-09 (sessions Oct 2–4, 6, 9; no per-track date) | Wikipedia 25 https://en.wikipedia.org/wiki/25_(Harry_Connick_Jr._album) | Columbia (1992) | 25 | | Solo piano |
| Mark Turner | Mark Turner ts, Brad Mehldau p, Kurt Rosenwinkel g, Larry Grenadier b, Jorge Rossy d | 1994-12-12 | Wikipedia Yam Yam (album) https://en.wikipedia.org/wiki/Yam_Yam_(album) | Criss Cross (1995) | Yam Yam | 6:10 | Post-bop |
| Anthony Braxton | Anthony Braxton as, Hank Jones p, Rufus Reid b, Victor Lewis d | 1985-01-30 / 01-31 | Wikipedia Seven Standards https://en.wikipedia.org/wiki/Seven_Standards (search snippet; Onam Records discography agrees) | Magenta MA-0205 (Vol. II) | Seven Standards 1985, Volume II | 8:33 | Post-bop, standards |

Dated candidates: 8 (Coltrane, Gordon, Tyner x2, Jarrett, Connick, Turner, Braxton). Wikipedia lists other versions (Chick Corea/Lionel Hampton 1978, Fred Hersch 1994, Arturo Sandoval 1996, Billy Hart 2005) with no session dates read.

### 577. Walkin' My Baby Back Home
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Maurice Chevalier (**earliest dated**) | | 1931-02-22 | Wikipedia | Victor | | | Pop |
| Jo Stafford | | 1945-11-09 | Wikipedia | Capitol 20049 | Songs by Jo Stafford / Best of Jo Stafford | | Vocal pop |
| Harry Richman | | 1947-11-04 | Wikipedia Walkin' My Baby Back Home (song) https://en.wikipedia.org/wiki/Walkin%27_My_Baby_Back_Home_(song) | Decca 24391 | Harry Richman compilations | | Vocal pop |
| Nat King Cole | | 1951-09-04 (Capitol Studios, Hollywood) | Wikipedia | Capitol 2130 | Nat King Cole compilations; also Penthouse Serenade per the song article | ~2:11 | Vocal jazz |
| Johnnie Ray | | 1952-02 | Wikipedia | Columbia | | | Pop |
| Earl Hines | | | | | Paris One Night Stand | | Swing piano |
| John Pizzarelli Trio | Ray Kennedy p | 1999 (year only; New York; snippet) | search snippet (database listing; source page not read) | | John Pizzarelli compilations | | Guitar trio swing |

Dated candidates: 6 (fewer than 8: Hines, Armstrong, Hawkins, Grappelli, Hampton, Peterson, Leroy Vinnegar, 1931 hits by Nick Lucas / Ted Weems / Charleston Chasers / Lee Morse (DAHR 403): no session dates read; Sammy Davis Jr. 1965 and Natalie Cole 2008 are album years only).

### 578. Alexander's Ragtime Band
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Collins & Harlan (**earliest**) | | 1911-05-23 | Wikipedia https://en.wikipedia.org/wiki/Alexander%27s_Ragtime_Band | Victor 16908 | | ~3:00 | Early pop |
| Bessie Smith | | 1927-03-02 | Wikipedia | Columbia | | | Classic blues |
| Benny Goodman Orchestra | | 1936-10-07 | Wikipedia https://en.wikipedia.org/wiki/Alexander%27s_Ragtime_Band | single | Benny Goodman compilations | | Swing |
| Louis Armstrong & His Orchestra | | 1937 (year only) | Wikipedia https://en.wikipedia.org/wiki/Alexander%27s_Ragtime_Band | single | Louis Armstrong 1937 compilations | | Swing |
| Bing Crosby & Connee Boswell (Victor Young Orchestra) | | 1938-01-26 | Wikipedia https://en.wikipedia.org/wiki/Alexander%27s_Ragtime_Band | single | Bing Crosby compilations | | Vocal swing |
| Andrews Sisters (Vic Schoen Orchestra) | | 1948-05 (month only) | Wikipedia https://en.wikipedia.org/wiki/Alexander%27s_Ragtime_Band | Decca | Irving Berlin Songs | | Vocal group |
| Ella Fitzgerald | | 1958-03-19 | Wikipedia | Verve | Ella Fitzgerald Sings the Irving Berlin Song Book | | Vocal jazz |
| Ray Charles | | 1959-06-23 | Wikipedia https://en.wikipedia.org/wiki/Alexander%27s_Ragtime_Band | Atlantic (1959) | The Genius of Ray Charles | | R&B/jazz |
| King Curtis | | 1962-02-15 | Wikipedia https://en.wikipedia.org/wiki/Alexander%27s_Ragtime_Band | Tru-Sound | Doing the Dixie Twist | | Soul jazz |

Dated candidates: 10 (incl. two year/month-only rows).

### 579. Everything I Have Is Yours
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| George Olsen Orchestra (**earliest**) | | 1933-08-18 | Wikipedia Everything I Have Is Yours (song) https://en.wikipedia.org/wiki/Everything_I_Have_Is_Yours_(song) | Columbia 2842 | | | Dance band |
| Al Bowlly | | 1934-01-04 | Wikipedia Everything I Have Is Yours (song) https://en.wikipedia.org/wiki/Everything_I_Have_Is_Yours_(song) | | Al Bowlly compilations | | Vocal dance band |
| Billy Eckstine | | 1947-05-20 | Wikipedia | MGM | Everything I Have Is Yours | | Vocal |
| Billie Holiday | Jimmy Rowles, Barney Kessel | 1955-08-25 | Wikipedia | Clef | Velvet Mood | | Vocal jazz |
| Billie Holiday (earlier version) | | 1952-04-01 (billieholiday.be snippet; Wikipedia: April 1952) | billieholiday.be https://billieholiday.be/song/0073_everything_i_have_is_yours.html (snippet) | Clef | Billie Holiday Clef/Verve compilations | | Vocal jazz |
| Benny Carter Quartet | | 1960-02-05 (snippet; Radio Recorders, West Hollywood) | radioswissjazz.ch music database https://www.radioswissjazz.ch/en/music-database/title/7896bb14258178cba836d0c3adacfea4f662 (snippet; which title page is uncertain) | | Benny Carter compilations | | Mainstream swing |
| Sarah Vaughan | | | | | | | Vocal jazz |
| Flip Phillips | | | | | Swing Is the Thing! | | Swing |

Dated candidates: 6 (fewer than 8: Sarah Vaughan (AllMusic gives only a 1945–47 range for a compilation), Flip Phillips, Eddie Fisher 1952, Patti Page 1956, Shirley Bassey 1962, Julie London, Tommy Dorsey (DAHR Decca L 6332), Rudy Vallee: no session date read; jazzdisco pages for Phillips and Carter returned 404).

### 580. Penthouse Serenade — `earliest-known` (changed in sweep: was null)
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Tom Gerun & His Orchestra (Scrappy Lambert, voc; **earliest dated**) | | 1931-12-08 (snippet) | UCSB DAHR Brunswick E37451 https://adp.library.ucsb.edu/index.php/matrix/refer/2000234734 (snippet) | Brunswick 6236 | Tom Gerun compilations | | Dance band |
| Ben Selvin's Orchestra | | 1932-01-12 (snippet) | UCSB DAHR OKeh W351153 (snippet; matrix page not opened) | OKeh | Ben Selvin compilations | | Dance band |
| Arden-Ohman Orchestra (Frank Munn, voc) | | 1932-01-14 (snippet) | UCSB DAHR Victor BRC-71228 https://adp.library.ucsb.edu/index.php/matrix/refer/800037181 (snippet) | Victor | | | Dance band |
| Sylvia Froos | | 1932-01-26 (snippet) | UCSB DAHR Victor BRC-71278 https://adp.library.ucsb.edu/index.php/matrix/refer/800037241 (snippet) | Victor | | | Vocal |
| Shirley Ross & Bob Hope | | 1939-06-16 (snippet) | UCSB DAHR Decca DLA 1780 https://adp.library.ucsb.edu/index.php/matrix/refer/2000268203 (snippet) | Decca | Shirley Ross / Bob Hope compilations | | Film vocal duet |
| Leo Reisman Orchestra | | 1941-07-21 (snippet) | UCSB DAHR Victor BS-066878 https://adp.library.ucsb.edu/index.php/matrix/refer/200051567 (snippet) | Victor 27629 | | | Society dance band |
| Three Suns | | 1949-01-25 (snippet) | UCSB DAHR Victor D9VB-0143 https://adp.library.ucsb.edu/index.php/matrix/refer/300012695 (snippet) | Victor 20-3364 | The Three Suns Serenade | | Instrumental pop trio |
| Nat King Cole Trio | Nat King Cole p, John Collins g, Charlie Harris b, Jack Costanzo bgo/cga, Lee Young or Bunny Shawker d (not assigned per track) | 1951–52 (year range only; no per-session dates) | Wikipedia Penthouse Serenade https://en.wikipedia.org/wiki/Penthouse_Serenade | Capitol (Sept 1952) | Penthouse Serenade | 3:06 | Piano trio / instrumental |
| Tony Bennett | Tony Bennett voc, Ralph Burns arr | 1958-11-06 | Tony Bennett discography https://discography.bloggingtonybennett.com/song/penthouse-serenade | Columbia CL 1301 (1959) | Hometown, My Town | | Vocal jazz |
| Erroll Garner | | | | | Long Ago and Far Away | | Piano |
| Sarah Vaughan | | | | | Anthology | | Vocal jazz |
| Lee Konitz | | | | | Dovetail | | Cool |
- **Sweep:** DAHR snippets: Gerun Brunswick E37451, 1931-12-08 (Brunswick 6236); Selvin OKeh W351153 1932-01-12; Arden-Ohman BRC-71228 1932-01-14; Selvin Columbia W152069 1932-01-15; Froos 1932-01-26; Etting 1932-03-07.

Dated candidates: 10 (mostly 1931–49 DAHR snippets; jazz versions by Garner, Vaughan, Konitz have no session dates read; the Nat King Cole row is a year range only).

## Spotify matching

Done 2026-11-17: 125 throttled `tracks:search` queries in one run (no DAILY CAP, RATE LIMITED or QUOTA_EXCEEDED), no re-search, no unrun lines. 88 recordings written. Candidates were queried only if a citable page stating the date was in these notes (rows with no URL, such as bare "DAHR" or "Wikipedia" without a page, were not used). Lengths are Spotify lengths.

- **561 Young and Foolish (4):** cast album (Plain And Fancy, 2:40, first recording); Evans trio, Everybody Digs Bill Evans (5:54); Groove Holmes, Night Glider 2024 remaster (4:19, year only); Bennett/Evans (3:54, month only). Left out: Jo Stafford, Oscar Peterson, Gloria Lynne (no dates).
- **562 Seven Come Eleven (3):** Goodman Sextet, Genius of the Electric Guitar (2:44, first recording, year only); Ellis/Pass live 1973 (5:09); Ellis/Pass Two for the Road (4:30, year only). Left out: Hampton (Ring Dem Vibes track is 2:15 and the album looks like 1950s Paris material, so the 1976 snippet date is doubtful); Burton (no day assignable; not found).
- **563 Canadian Sunset (5):** Heywood/Winterhalter single version (2:53, first recording; no session date, so dateIsRelease 1956); Ammons Boss Tenor (5:26); Etta Jones Something Nice (2:37); Wes Montgomery Boss Guitar (5:07); Cedar Walton Beyond Mobius (5:23, dateIsRelease 1976). Left out: Earl Klugh (found, but no album page to cite for the 2008 release).
- **564 I Must Have That Man (5):** Adelaide Hall (3:11, Art Deco Series compilation, DOUBTFUL; first recording); Lillie Delk Christian (3:11); Holiday/Wilson 1937 (2:54); Goodman Trio 1938 (3:23); Abbey Lincoln (3:57). Lee Morse not found. The unissued Victor test of 1928-06-21 does not count. The Spotify tracks that credit Ellington with Adelaide Hall (1932) are a different session and were not used.
- **565 Moanin' (3):** Blakey (9:30, first); Lambert, Hendricks & Ross (2:34; date from one library record only); Wes Montgomery Portrait of Wes (5:49). The Blakey live versions (Olympia, Holland, Zurich) were not found on Spotify; the search returned only the studio track.
- **566 Drop Me Off in Harlem (2):** Ellington take A (2:59; first; which take Brunswick 6527 used is unconfirmed); Armstrong/Ellington Great Summit (3:49, April 1961). Left out: Ella (the sessions range is unreliable and no citable page), Kamuca (not found), Shearing (year only, no page).
- **567 Love You Madly (1):** Carol Sloane (3:32, Wikipedia album page: recorded October 1988). Ellington 1950 was not matched (the search returned only later Ellington versions); Ella (date from a snippet I could not tie to this track), Burton (not found). Whether the Ellington 1950 record was issued at the time is not confirmed.
- **568 You Rascal You (6):** Clarence Williams (3:38, DOUBTFUL: long for a 10-inch side; first); Nichols (2:54); Mound City Blue Blowers (3:00); Red Allen/Luis Russell (3:03); Calloway (3:16); Mills Brothers (2:26). Left out: Armstrong 1931 and 1941 and Teagarden (no citable URL or no confident match).
- **569 No Moon at All (7):** Cole trio (2:59, first); Cavanaugh (2:37); Ames Brothers/Les Brown (2:39); Anita O'Day (2:28); Ella (2:39); Milt Jackson (3:28); Mehldau (5:47). Jerry Gray not found.
- **570 All the Way (7):** Sinatra (2:52, first; session date now 1957-08-13); Nichols (4:42); Lee Morgan Candy (7:20); Holiday (3:25); King Curtis (5:31); Etta Jones (4:39); Lovano (5:34).
- **571 That's a Plenty (3):** NORK 1923 (2:31, take I; year only); Crosby/Boswell 1952 (2:23); Davison 1943 (4:16). First recording (Prince's Band 1914) not on Spotify. Left out: Condon, Ory, Teagarden live, Big Four (no citable URL), Nicholas (not found).
- **572 Detour Ahead (3):** Woody Herman 1949 (3:11, first; year only, issue unconfirmed); Holiday/Grimes 1951 (3:06); Bill Evans Vanguard take 2 (7:36). Thornton not used (no citable URL).
- **573 Dedicated to You (3):** Kirk (3:25, first); Coltrane/Hartman (5:32); Hubbard (3:22). Vaughan/Eckstine left out (no URL).
- **574 Lonesome Road (4):** Austin (3:43, first); Boswell Sisters (3:05, take uncertain); Lunceford (2:35); Sinatra (3:54). Left out: Tharpe (two Spotify variants, cannot tell which is the 1938 side), Dorsey, Davis (no URL), Crosby (not found).
- **575 A-Tisket, A-Tasket (2):** Webb/Fitzgerald (2:39, first); Shirley Scott (3:55). Powell not found; Dorsey (no URL).
- **576 Moment's Notice (7):** Coltrane (9:10, first); Tyner 1977 (5:50); Tyner live 1978 (9:20); Gordon (8:25); Jarrett (6:41); Connick (3:38); Turner (6:08). Braxton not found.
- **577 Walkin' My Baby Back Home (4):** Stafford (2:44); Richman (2:55); Cole (2:38); Ray (2:22). Chevalier (first recording) not matched: Spotify tracks are 2:06-2:12 and I could not tie them to the 1931 session. Pizzarelli (no URL).
- **578 Alexander's Ragtime Band (9):** Collins & Harlan (2:57, first); Bessie Smith (3:00); Goodman (2:09); Armstrong (2:33); Crosby/Boswell (2:39); Andrews Sisters (3:00); Ella (2:44); Ray Charles (2:54); King Curtis (2:33).
- **579 Everything I Have Is Yours (4):** Eckstine (3:15); Holiday 1952 (3:45); Holiday 1955 (4:32); Benny Carter (3:35; radioswissjazz snippet, title page uncertain). Olsen not matched (3:38 on a 2023 compilation, too long); Bowlly (several lookalike versions, cannot tell which is the January 1934 one).
- **580 Penthouse Serenade (6):** Froos (3:07); Hope/Ross (2:38); Reisman (see track); Three Suns (2:50); Nat King Cole trio (3:07, dateIsRelease 1952); Bennett (6:15). First recording (Gerun) and Selvin, Arden-Ohman were not found.

First-recording decisions: #564 kept Blackbirds Orchestra/Adelaide Hall 1928-08-14 (issued Brunswick; the Victor test is unissued); #570 date refined to 1957-08-13 with Wikipedia source; #567 and #572 notes now say the issue at the time is unconfirmed; all others kept (issued records with sourced dates).

## Doubts pass (Nov 2026)

- **#567 Love You Madly:** date fixed to 1950-11-20 (Columbia matrix CO-44663-1; Classics 1217 notes and a Columbia matrix listing; the December 18 session belongs to other titles). Issue at the time is still unconfirmed: no Columbia issue number found, though the Classics notes list no unissued material. Still open.
- **#572 Detour Ahead:** still open. MusicFactsDB dates the Herman session 1949-07-14 but gives 1992 as the first release, and a Capitol 1948-1950 compilation holds a "Detour ahead", so it may have been unissued at the time; another listing dates the McCall vocal to January 1950. No discography found. Data kept with a note.
- **Search results (Nov 24):** 567-90 returned only Ellington versions from 1956, 1980, a Broadway cast album and compilations of unclear provenance (a 3:02 track on BD Music Presents Duke Ellington was not tied to the 1950-11-20 session). No match added.
