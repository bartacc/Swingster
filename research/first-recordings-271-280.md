# Research notes: first recordings and recording dates (#271–#280)

Notes for [`src/data/songs-271-280.ts`](../src/data/songs-271-280.ts). Written in November 2026.

**Status:** Spotify matching done on 2026-11-14 (70 recordings across the ten tunes); see
[Spotify matching](#spotify-matching) at the end. The candidate tables under "Pending Spotify match" are kept as
the research record.

## Method

| Source | Used for |
|---|---|
| JazzStandards.com page text (local dumps) | Song history, credits, "Listen and Compare" and history notes |
| ClassicJazzStandards.com | **No page exists for any tune in this batch** (checked in the alphabetical index) |
| Wikipedia song and album articles | Session dates, track lists, lengths |
| UCSB DAHR, jazzdisco.org, Columbia JDisc, Songbook, Sondheim Guide | Dates for 78-era sides; mostly read via search-result snippets (DAHR direct pages not fetched) |
| SecondHandSongs | Not fetched (bot check); only mentioned in search snippets, not relied on |

Extended research (November 2026): second round for every tune, adding album-level session dates from Wikipedia album articles (recording infobox, track lists, lengths), jazzdisco.org discographies (Curtis Fuller, Paul Desmond, Horace Silver), and UCSB DAHR dates seen only in search-result snippets (flagged "snippet"; Goodman, Waller, Miller and Crosby/Andrews "Jingle Bells"), plus JazzStandards.com "Listen and Compare" lists to pick versions. Where only an album's session range is known, the range is given. Conflicts are noted in the rows (Crosby/Andrews 27 vs 29 Sept 1943; Sinatra "I'll Be Around" day; Wes Montgomery 1965; Chris Connor band listing). allaboutjazz.com answered 403 once (not retried); Wikipedia and jazzdisco.org answered normally, with a few guessed album titles returning 404 and then found by search. DAHR, SecondHandSongs and MusicBrainz were not fetched. Result mix: all ten tunes now have 8 or more dated rows (counting year-only and released-only rows, as noted), no first recording changed. Side finding: Sarah Vaughan's *At Mister Kelly's* (1957-08-06/08) carries both "September in the Rain" and "Thou Swell".

Labels: `documented` = a source says explicitly it was first; `earliest-known` = earliest dated one found;
`null` = no reliable first recording could be dated. Dates are session dates, not release dates.

## Per-song findings

### 271. Scrapple from the Apple — `earliest-known`
- **Earliest:** Charlie Parker Quintet (Miles Davis, Duke Jordan, Tommy Potter, Max Roach), **1947-11-04**, New York,
  Dial (JazzStandards.com; Wikipedia's Savoy and Dial sessions article). Nobody states "first recording".
- Wikipedia's version list gives only years for the other versions; days below come from album articles.

### 272. I’ll Be Around — `documented`
- **First:** Cab Calloway and His Orchestra, **1942-02-02**, Chicago, matrix C-4181-1 (jazzdisco.org via search
  snippet), Columbia 36611, reissued Okeh 6717 (1944). Wikipedia: "first recorded by Cab Calloway and his Orchestra in 1942".
- Mills Brothers (Decca 18318, "Paper Doll" on the other side): **1942-02-18** (search snippet quoting Wikipedia's
  Paper Doll article; not re-read). First hit (No. 17).
- Mildred Bailey with Red Norvo's orchestra: 1942, Columbia; exact session date not found.

### 273. The Night Has a Thousand Eyes — `earliest-known` (changed in sweep: was null)
- Several 1947–48 vocal recordings exist (Buddy Clark, Columbia 38263, matrix CO38357; Eddie Heywood Trio, RCA Victor
  20-3012; Vic Damone, Mercury 5170, Aug 1948; Bing Crosby), but only through search snippets and Internet Archive
  listings with publication years, **no session dates**. SecondHandSongs reportedly lists Buddy Clark first, unread.
  So `firstRecording` is null.
- JazzStandards.com calls Horace Silver's 1956 version essentially the first *jazz* recording.
- **Sweep:** now Guy Lombardo and His Royal Canadians, 1947-12-03, earliest-known. Decca matrix 74197, New York, December 3, 1947 (DAHR; issued on Decca 24487 and Brunswick UK 04013), cut ahead of the 1948 film’s release. The DAHR excerpt does not show composer credits, but an unrelated 1940 song of the same title (Mizzy–Taylor, Russ Morgan) is far older, so this late-1947 side is taken to be the Brainin–Bernier film song. The Heywood Trio’s Victor D7VB-2611 (December 8, 1947), credited to Brainin and Bernier, follows five days later. No source calls either the first recording.

### 274. September in the Rain — `earliest-known`
- **Earliest:** Shep Fields and His Rippling Rhythm Orchestra (Bobby Goday), **1937-02-01**, Bluebird B-6825 (one
  source says B-6805) (Songbook; DAHR Goday listing, via snippet).
- Guy Lombardo, Victor, **1937-02-02** (Wikipedia "1937 in music"). James Melton (introducer on film), Decca, 1937-04-20
  (Songbook, single source). Rhythm Wreckers (Muggsy Spanier, cornet), **1937-06-16**.

### 275. Jingle Bells — `earliest-known`
- JazzStandards.com: first recording Edison Male Quartette, 1898; second Hayden Quartet 1902. Wikipedia: first
  recorded 1889 on an Edison cylinder (lost); the 1898 one survives. We use 1898 as the earliest *known/surviving*.
- Chart versions' session dates (Goodman 1935, Miller 1941, Crosby/Andrews 1943) were not found.

### 276. The Shadow of Your Smile — `earliest-known` (changed in sweep: was Wes Montgomery, 1965)
- The soundtrack (Jack Sheldon on trumpet) predates the others but no session date was found. Wes Montgomery's
  *Bumpin'* was cut on March 16 and May 18–20, 1965 (track not matched), which may precede Tony Bennett
  (**1965-09-26**, Wikipedia: "first rendition to become a chart hit"). Used Wes Montgomery with year 1965 only, flagged.
- **Sweep:** now Johnny Mandel (film soundtrack, Robert Armbruster conducting), 1965-04, earliest-known. the Sandpiper soundtrack was recorded at MGM Studios, Hollywood, between April 6 and 29, 1965 (AllMusic), with the theme played over the credits and sung by a chorus at the end. That is earlier than Wes Montgomery’s Verve session of May 18, 1965 (jazzdisco.org, master 65VK335) and Tony Bennett’s of September 26, 1965. No source calls any of them the first recording.

### 277. Good Bait — `earliest-known`
- **Earliest:** Dizzy Gillespie (Don Byas, Trummy Young, Clyde Hart, Oscar Pettiford, drummer Irv Kluger or Shelly
  Manne), **1945-01-09**, Manor (Columbia JDisc; JazzStandards.com says 1945, Manor). Note Wikipedia says only
  "introduced in 1944" (copyright).
- Tadd Dameron/Fats Navarro radio broadcasts: 1948-08-29 and 1948-10-02 (Wikipedia; broadcasts, not studio).

### 278. Thou Swell — `earliest-known`
- **Earliest:** Ben Selvin's Broadway Nitelites (Franklyn Baur), Columbia W144961, **1927-11-07** (DAHR, Syncopated
  Times, via snippet). Show opened 1927-11-03.
- Bix Beiderbecke and His Gang, Okeh 41030, **1928-04-17** (DAHR matrix W400617).
- Lester Young with John Lewis: most sources 1951-01-16; a Discogs entry says July 1950 for that track. Marked partial.

### 279. It’s All Right with Me — `earliest-known`
- **Earliest:** original cast album, Capitol S-452, **1953-05-17** (Sondheim Guide; track listing has Peter Cookson,
  1:56). Show opened May 1953.
- Sinatra film version recorded 1959-08-27 (Wikipedia); Garner Concert by the Sea 1955-09-19.

### 280. Oleo — `documented`
- **First:** Miles Davis with Sonny Rollins, **1954-06-29**, Van Gelder Studio (Wikipedia song article states the first
  version was 1954; album article gives the date).
- Davis's *Relaxin'* version: 1956-10-26. Plaza: 1958-09-09. Evans: 1958-12-15.

## Pending Spotify match

Columns: Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style. ★ = first/earliest row. "partial" = date only partly confirmed.

### 271. Scrapple from the Apple
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| ★ Charlie Parker | Miles Davis, Duke Jordan, Tommy Potter, Max Roach | 1947-11-04 | JazzStandards.com; Wikipedia | Dial 1021 (Discogs) | Complete Dial Sessions / Charlie Parker on Dial | | Bebop |
| Phil Woods with Red Garland | | 1957-07-19 | Wikipedia (Sugan) | Status ST 8304 (1965) | Sugan | | Hard bop |
| Sonny Stitt with Oscar Peterson Trio | Peterson, Ray Brown, Ed Thigpen | 1959-05-18 | Wikipedia | Verve 1959 | Sonny Stitt Sits In with the Oscar Peterson Trio | 4:20 | Bebop/mainstream |
| Dexter Gordon | Bud Powell, Pierre Michelot, Kenny Clarke | 1963-05-23 | Wikipedia (Our Man in Paris) | Blue Note BLP 4146 | Our Man in Paris | ~7:21 | Hard bop |
| Keith Jarrett Trio | Gary Peacock, Jack DeJohnette (Wikipedia credits trio) | 1998-11-14 | Wikipedia (After the Fall) | ECM 2018 | After the Fall | | Contemporary; partial (track listed only in Wikipedia's version list) |
| Gene Ammons | Eddie Buster organ, Gerald Donovan drums | 1961-08-29 | Wikipedia (Just Jug) https://en.wikipedia.org/wiki/Just_Jug | Argo LP 698 (1962, as *Just Jug*) | Live! In Chicago (Prestige reissue, adds 2 bonus tracks; Scrapple is track 1 on both) | 5:17 | Soul jazz/hard bop |
| Gerry Mulligan and Stan Getz | Lou Levy piano, Ray Brown bass, Stan Levey drums | 1957-10-12 | Wikipedia (Gerry Mulligan Meets Stan Getz) https://en.wikipedia.org/wiki/Gerry_Mulligan_Meets_Stan_Getz | Verve MGV 8249 (1957); Scrapple was a bonus track on the CD reissue (originally on LP MGV-8348) | Gerry Mulligan Meets Stan Getz | 8:05 | Cool/mainstream |
| Blue Mitchell | Wynton Kelly piano, Sam Jones bass, Roy Brooks drums | 1960-08-25 | Wikipedia (Blue's Moods; tracks 1-4 and 7 recorded Aug 25) https://en.wikipedia.org/wiki/Blue%27s_Moods | Riverside 1960 | Blue's Moods | 4:00 | Hard bop |
| Curtis Fuller (Jazz Ambassadors) | Benny Bailey, Freddie Hubbard trumpets; Curtis Fuller, Ake Persson trombones; Phil Woods alto; Eric Dixon tenor; Sahib Shihab baritone/flute; Patti Bown piano; Buddy Catlett bass; Stu Martin drums; Quincy Jones cond. (jazzdisco.org; Jazz Music Archives lists a shorter lineup for this track) | 1961-03-11 (Zurich) | jazzdisco.org Curtis Fuller catalog https://www.jazzdisco.org/curtis-fuller/catalog | Smash MGS-27034 (1962 per Wikipedia discography; AllMusic says March 1961, conflict on release year only) | Jazz Conference Abroad (Smash) / Jazz Conference in Europe (Philips) | | Big-band hard bop |
| Sonny Stitt | John Lewis piano, Jim Hall guitar, Richard Davis bass, Connie Kay drums | 1963-01-29 | Wikipedia (Stitt Plays Bird) https://en.wikipedia.org/wiki/Stitt_Plays_Bird | Atlantic SD 1418 (July 1964) | Stitt Plays Bird | 3:49 | Bebop |
| Sonny Criss with Tal Farlow | Cedar Walton piano, Bob Cranshaw bass, Lenny McBrowne drums | 1967-08-18 | Wikipedia (Up, Up and Away) https://en.wikipedia.org/wiki/Up,_Up_and_Away_(Sonny_Criss_album) | Prestige PR 7530 (1967) | Up, Up and Away | 6:47 | Hard bop |

### 272. I’ll Be Around
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| ★ Cab Calloway | the Cabaliers (vocal) | 1942-02-02 | jazzdisco.org; Wikipedia | Columbia 36611 / Okeh 6717 | compilation (Classics 682) | | Swing |
| Mills Brothers | | 1942-02-18 (partial) | Wikipedia via snippet | Decca 18318 | | | Vocal group |
| Mildred Bailey / Red Norvo | Norvo, xylophone | 1942 (day not found) | JazzStandards.com | Columbia | The Incomparable Mildred Bailey | | Swing vocal |
| Frank Sinatra | Bill Miller piano, Paul Smith cello, George Van Eps guitar, Phil Stephens bass, Alvin Stoller drums, Nelson Riddle arr. | 1955-02-08 (per-track personnel table; the same article's general "Recording" section lists other February/April 1955 dates without a per-track assignment, so treat the day as single-source) | Wikipedia (In the Wee Small Hours) https://en.wikipedia.org/wiki/In_the_Wee_Small_Hours | Capitol H-581 (released 1955-04-25) | In the Wee Small Hours | 2:59 | Vocal jazz |
| Helen Merrill | Buddy Weed piano, Bill Mure guitar, Milt Hinton bass, Sol Gubin drums, Hal Mooney arr./cond. | 1957-02-21 | Wikipedia (Merrill at Midnight; track 10 listed under the Feb 21 session) https://en.wikipedia.org/wiki/Merrill_at_Midnight | EmArcy MG 36107 (1957) | Merrill at Midnight | 2:42 | Vocal jazz |
| George Shearing Quintet | (Chuck Wayne guitar, Don Elliott vibes, John Levy bass, Denzil Best drums per a search-result summary of an All About Jazz page; page itself answered 403, not read) | 1951 (JazzStandards.com history notes; a search-result summary of a Complete Quintet Studio Sessions listing gives 1951-02-05, snippet, unverified) | JazzStandards.com https://www.jazzstandards.com/compositions-2/illbearound.htm | MGM | Verve Jazz Masters 57 | | Cool/"smooth" |
| Tony Bennett | Bobby Hackett cornet, Dick Hyman arr. (per search summary) | released 1964-01-20 (session date not found on Wikipedia) | Wikipedia (The Many Moods of Tony) https://en.wikipedia.org/wiki/The_Many_Moods_of_Tony | Columbia 1964 | The Many Moods of Tony | 3:05 | Vocal |
| Frank Morgan | Ronnie Mathews piano, Essiet Essiet bass, Billy Hart drums | 2005-11-14 | Wikipedia (Reflections) https://en.wikipedia.org/wiki/Reflections_(2006_Frank_Morgan_album) | HighNote HCD 7154 (2006) | Reflections | 4:51 | Mainstream/bop |

Dated candidates: 8 (Calloway, Mills Brothers (partial day), Bailey (year), Sinatra, Merrill, Shearing (year), Bennett (released 1964), Morgan). Tried also: Marian McPartland (Wilder tribute album, 1973-06-21 per a search summary only; Maybeck live 1991 date not found), Lucky Thompson (*Lucky Is Back*, 1965 per Radio Swiss Jazz summary, no day or label confirmed; Wikipedia 404), Billie Holiday and Ruby Braff (named on a Tony Bennett discography blog, no album or date found), Peggy Lee, Bobby Darin, Doris Day, Rosemary Clooney, Cleo Laine/Dudley Moore (years only on Wikipedia, no albums).

### 273. The Night Has a Thousand Eyes (no first recording dated)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| Buddy Clark (vocal) | Dick Jones orchestra | 1947–48, day not found | IA listing, snippet | Columbia 38263 | | | Pop vocal; possibly earliest |
| Horace Silver Quintet | Donald Byrd, Hank Mobley, Doug Watkins, Art Taylor | 1956-07-18 | Wikipedia (Silver's Blue) | Epic 1957 | Silver's Blue | 8:56 | Hard bop |
| John Coltrane | McCoy Tyner, Steve Davis, Elvin Jones (not verified) | 1960-10-26 | Wikipedia | Atlantic SD 1419 (1964) | Coltrane's Sound | 6:51 | Modal/post-bop |
| Sonny Rollins | Jim Hall, Bob Cranshaw, Ben Riley | 1962-04-05 | Wikipedia (What's New?) | RCA Victor 1962 | What's New? | 9:08 | Latin/hard bop |
| Paul Desmond with Jim Hall | Jim Hall guitar, Gene Wright bass, Connie Kay drums | 1964-07-29 (issued master, take PRA1-6046; the 1963-06-14 take PRA1-5126 with Eugene Cherico on bass is an alternate that was unreleased until the Mosaic set, which resolves the earlier 1963/1964 conflict) | jazzdisco.org Paul Desmond discography https://www.jazzdisco.org/paul-desmond/discography/ ; Wikipedia (Bossa Antigua; album sessions July 28-29, Aug 20, Sept 8, 1964 at RCA Studio A) https://en.wikipedia.org/wiki/Bossa_Antigua | RCA Victor LPM-3320 (1964/65) | Bossa Antigua (track 2) | 5:04 | Cool/bossa |
| Guy Lombardo and His Royal Canadians | | 1947-12-03 | DAHR (Decca matrix 74197) https://adp.library.ucsb.edu/index.php/matrix/refer/2000302414 (as recorded in the catalog; not re-fetched) | Decca 24487 | | | Dance band; earliest-known |
| Eddie Heywood Trio | | 1947-12-08 | DAHR (Victor matrix D7VB-2611) https://adp.library.ucsb.edu/index.php/matrix/refer/300010357 (as recorded in the catalog; not re-fetched) | RCA Victor 20-3012 | | | Jazz trio |
| Carmen McRae | Peter Matz arr./cond. | 1964-08-04 / 1964-09-26 (album sessions; per-track date not given) | Wikipedia (Second to None) https://en.wikipedia.org/wiki/Second_to_None_(Carmen_McRae_album) | Mainstream (Nov 1964) | Second to None (track 7) | 3:09 | Vocal jazz |
| Pharoah Sanders | William Henderson piano, Stafford James bass, Eddie Moore drums, Cheikh Tidiane Fall percussion | 1989-10-12 / 1989-10-23 (Paris; per-track date not given) | Wikipedia (Moon Child) https://en.wikipedia.org/wiki/Moon_Child_(Pharoah_Sanders_album) | Timeless SJP 326 (1990) | Moon Child (track 3) | 12:19 | Post-bop |

Dated candidates: 8 with a date (Buddy Clark row remains undated). Not used: Stan Getz (1969), Lee Konitz (1983), Freddie Hubbard (1983 *Sweet Return*, credited there to Mercer/Mancini, so likely a different song), Sonny Stitt (*Stitt Goes Green*, credited to Mizzy-Taylor, a different song), Toshiko Akiyoshi (*Night and Dream* 1994, 19-24 June; Wikipedia stub does not list the track), Ahmad Jamal, Gloria Lynne, Earl Klugh, Irene Kral (no dated album found).

### 274. September in the Rain
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| ★ Shep Fields | Bobby Goday, vocal | 1937-02-01 | Songbook; DAHR snippet | Bluebird B-6825 | | | Dance band |
| Guy Lombardo | | 1937-02-02 | Wikipedia | Victor 25526 | | | Dance band |
| Rhythm Wreckers | Pauline Byron, Muggsy Spanier | 1937-06-16 | Songbook snippet | Vocalion | | | Early jazz |
| Muggsy Spanier Ragtimers | | 1944-04 (day uncertain, 22 or 26) | Discogs, Syncopated Times | Commodore C 1517 | Masters of Classic Jazz: The Trumpet | | Dixieland |
| Don Byas | | 1946-05-17 (partial; personnel doubtful) | jazzdisco.org snippet | Savoy 621 | Savoy Jam Party | | Bebop |
| George Shearing Quintet | | 1949-02-17 | Discogs; Verve notes | MGM 10426 | The Definitive George Shearing | | Cool |
| Red Garland Trio | | 1956-08-17 | Wikipedia | Prestige | A Garland of Red | 4:48 | Hard bop |
| Frank Sinatra | Nelson Riddle arr./cond., Buddy Collette tenor/flute | 1960-08-22/23/31 and 1960-09-01 (album sessions at Capitol Studio A; no per-track dates) | Wikipedia (Sinatra's Swingin' Session!!!) https://en.wikipedia.org/wiki/Sinatra%27s_Swingin%27_Session!!! | Capitol (released 1961-01-03) | Sinatra's Swingin' Session!!! | 2:58 | Vocal |
| Sarah Vaughan | Jimmy Jones piano, Richard Davis bass, Roy Haynes drums | 1957-08-06/08 (live, Mister Kelly's, Chicago; no per-track dates) | Wikipedia (At Mister Kelly's) https://en.wikipedia.org/wiki/At_Mister_Kelly%27s | EmArcy (February 1958) | At Mister Kelly's (opening track) | 3:34 | Vocal jazz, live |
| Dinah Washington | | released 1960 (no session date on Wikipedia) | Wikipedia (September in the Rain, album) https://en.wikipedia.org/wiki/September_in_the_Rain_(album) | Mercury 1960 | September in the Rain | | Vocal/R&B jazz |
| Lester Young | Hank Jones or John Lewis piano; Ray Brown, Gene Ramey or Joe Shulman bass; Buddy Rich, Bill Clark or Jo Jones drums (which of the sessions 1949-09-17, June 1950, 1951-01-16, 1951-03-08 holds the track not stated) | 1949-1951, session not identified (a Jazz Journal review of *Lester Young Collates* lists these dates, snippet) | Jazz Journal https://jazzjournal.co.uk/2021/07/18/lester-young-quartet-with-john-lewis-hank-jones-collates/ (snippet) | Clef/Verve (Collates compilation) | Lester Young Collates | | Mainstream; date unconfirmed, not counted |

Dated candidates: 10 (Lester Young not counted). Possibly still on the list for later: Erroll Garner 1949, Red Norvo trio with Tal Farlow and Charles Mingus, Lionel Hampton 1955, Dave Brubeck Octet (years from Wikipedia list; no sources read).

### 275. Jingle Bells
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| ★ Edison Male Quartette | | 1898 | JazzStandards.com | Edison cylinder | unlikely on Spotify | | Early |
| Benny Goodman | Bunny Berigan trumpet (Spud Murphy arr. per most sources; DAHR label credit is Fletcher Henderson, conflict noted) | 1935-07-01 (New York) | Bunny Berigan site https://bunnyberiganmrtrumpet.com/2019/12/08/jingle-bells-1935-with-benny-goodman/ (snippet); DAHR matrix BS-92549 https://adp.library.ucsb.edu/index.php/matrix/refer/200020620 (title seen in search results only) | Victor 25145 | The Birth of Swing | | Swing |
| Fats Waller and His Rhythm | Herman Autrey trumpet, Gene Sedric clarinet, Charles Turner bass (DAHR snippet; other database adds Al Casey guitar, Slick Jones drums) | 1936-11-29 (Chicago) | DAHR matrix BS-01805 (vocal) https://adp.library.ucsb.edu/index.php/matrix/refer/200024889 (snippet; DAHR not fetched directly) | Victor 25490 ("Swingin’ Them Jingle Bells") | Santa Swings | | Swing |
| Benny Carter | London pick-up group | 1936 (day not found) | JazzStandards.com | | A Vintage Jazz Christmas | | Swing |
| Glenn Miller | Tex Beneke, Ernie Caceres, Modernaires (vocals; Marion Hutton per Wikipedia/JazzStandards, conflict) | 1941-10-20 (New York, Studio 2; matrix BS-071192) | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200053569 (search-result snippet; DAHR not fetched directly) | Bluebird B-11353 | | | Big band |
| Bing Crosby and Andrews Sisters | Vic Schoen orchestra | 1943-09 (late September: DAHR gives 29 Sept, Los Angeles, matrix L 3199; a 45worlds comment and a MusicBrainz-based listing say 27 Sept; sources conflict, only the month agrees) | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000269622 (snippet) | Decca 23281 | | | Vocal |
| Frank Sinatra | | date not found | | | A Jolly Christmas | | Vocal; not counted |
| Duke Ellington and His Orchestra | Cat Anderson, Ray Nance, Johnny Hodges, Paul Gonsalves, Harry Carney, Sam Woodyard et al.; Mercer Ellington arr. | 1962-06-28 (New York) | Wikipedia (Jingle Bell Jazz) https://en.wikipedia.org/wiki/Jingle_Bell_Jazz_(album) | Columbia, 1962-10-17 | Jingle Bell Jazz (compilation, original issue) | 3:00 | Big band |
| Ella Fitzgerald | Frank DeVol arr./cond. | 1960-07-15/16 and 1960-08-05 (album sessions; per-track date not given) | Wikipedia (Ella Wishes You a Swinging Christmas) https://en.wikipedia.org/wiki/Ella_Wishes_You_a_Swinging_Christmas | Verve 1960 | Ella Wishes You a Swinging Christmas | 2:21 | Vocal jazz |
| Jimmy Smith | Kenny Burrell, Quentin Warren guitars; Billy Hart drums; Jimmy Smith arr. (Jingle Bells is one of the tracks with Warren and Hart) | 1964-04-20 or 1964-09-29 (album dates; track not assigned) | Wikipedia (Christmas '64) https://en.wikipedia.org/wiki/Christmas_Cookin%27 | Verve 1964 | Christmas '64 / Christmas Cookin' | 3:15 | Soul jazz organ |

Dated candidates: 9 (Frank Sinatra not counted; Jingle Bells by Vince Guaraldi exists only on the 2022 Super Deluxe *A Charlie Brown Christmas* from sessions of September 1965, not the original LP, so left out; Glenn Miller and Crosby/Andrews remain year-only).

### 276. The Shadow of Your Smile (no first dated)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| Wes Montgomery | Don Sebesky arrangements | 1965-03-16 or 1965-05-18/20 (partial) | Wikipedia (Bumpin') | Verve | Bumpin' | 2:15 | Soul jazz/pop |
| Tony Bennett | Jimmy Rowles, Mandel | 1965-09-26 | Wikipedia | Columbia single | The Movie Song Album | 3:34 | Vocal |
| Astrud Gilberto | Don Sebesky, Claus Ogerman, João Donato | between 1964-10-21 and 1965-02-04 (album range; implausible for this song, partial) | Wikipedia | Verve | The Shadow of Your Smile | 2:31 | Bossa nova |
| Oscar Peterson Trio | | 1965-12-03 or 1966-05-04 (partial) | Wikipedia (Blues Etude) | MPS | Blues Etude | 4:39 | Mainstream |
| Modern Jazz Quartet | Milt Jackson, John Lewis | 1967-03-16/17 | Wikipedia | Atlantic | Live at the Lighthouse | 5:32 | Third stream/cool |
| Blossom Dearie, Ella Fitzgerald, Johnny Hartman | | not researched | | | listed by JazzStandards.com | | Vocal jazz |
| ★ Johnny Mandel / Robert Armbruster (Jack Sheldon, trumpet) | MGM studio orchestra and chorus | 1965-04 (April 6-29, 1965) | AllMusic (The Sandpiper soundtrack) https://www.allmusic.com/album/the-sandpiper-mw0000182639 (as recorded in the tune notes) | MGM soundtrack 1965 | The Sandpiper (soundtrack) | | Film score; earliest-known |
| Johnny Mathis | | 1966-01-12 | Wikipedia (The Shadow of Your Smile, song) https://en.wikipedia.org/wiki/The_Shadow_of_Your_Smile | Mercury 1966 | The Shadow of Your Smile | | Pop vocal |
| Sarah Vaughan | Luchi de Jesus arr., Bob James | 1966 (year only; Wikipedia gives no dates) | Wikipedia (The New Scene) https://en.wikipedia.org/wiki/The_New_Scene | Mercury 1966 | The New Scene (track 10) | 3:56 | Vocal jazz |
| Bill Evans (overdubbed pianos) | solo, overdubbed | 1967-08-09 (Webster Hall, New York) | Wikipedia (Further Conversations with Myself) https://en.wikipedia.org/wiki/Further_Conversations_with_Myself | Verve V6-8727 (Dec 1967) | Further Conversations with Myself | 8:03 | Piano, post-bop |
| Lou Donaldson | Blue Mitchell trumpet, Lonnie Smith organ, Jimmy Ponder guitar, Leo Morris (Idris Muhammad) drums | 1967-10-27 | Wikipedia (Mr. Shing-A-Ling) https://en.wikipedia.org/wiki/Mr._Shing-A-Ling | Blue Note BST 84271 (Jan 1968) | Mr. Shing-A-Ling | 6:25 | Soul jazz |

Dated candidates: 10 (Wes Montgomery, Astrud Gilberto and Oscar Peterson rows are still "partial"; Wikipedia gives Wes's *Bumpin'* as March 16 or May 18-20 while jazzdisco.org gives May 18 for the master, a conflict left as is). Also seen but not researched: Lou Rawls Live! (1966-01-31/02-01), Hampton Hawes *I'm All Smiles* (recorded 1966, released 1973), Oliver Nelson, Art Farmer, Erroll Garner, Milt Jackson, Chico Hamilton, Ahmad Jamal.

### 277. Good Bait
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| ★ Dizzy Gillespie | Don Byas, Trummy Young, Clyde Hart, Oscar Pettiford | 1945-01-09 | Columbia JDisc | Manor | Complete 1945 collections | | Bebop |
| Dizzy Gillespie big band | | 1947-12 (day not found) | JazzStandards.com | RCA Victor | The Complete RCA Victor Recordings | 2:46 | Bop big band |
| Tadd Dameron with Fats Navarro | Allen Eager | 1948-08-29 (broadcast) | Wikipedia | | Fats Navarro Featured with the Tadd Dameron Band | | Bebop |
| Nina Simone | Jimmy Bond bass, Tootie Heath drums | late 1957 (possibly December; exact date unknown) | Wikipedia (Little Girl Blue) https://en.wikipedia.org/wiki/Little_Girl_Blue_(Nina_Simone_album) | Bethlehem, February 1959 | Little Girl Blue | 5:28 | Vocal/piano trio (instrumental track) |
| John Coltrane | Red Garland, Paul Chambers, Art Taylor | 1958-02-07 | Wikipedia | Prestige | Soultrane | 12:08 | Hard bop |
| Don Patterson / Sonny Stitt | | 1969 (year per Wikipedia; day not found) | | Prestige | Brothers-4 | | Soul jazz |
| Dizzy Gillespie | James Moody flute/alto/tenor, Kenny Barron piano, Chris White bass, Rudy Collins drums | 1963-04-23/25 (A&R Studios, New York; no per-track date) | Wikipedia (Something Old, Something New) https://en.wikipedia.org/wiki/Something_Old,_Something_New_(album) | Philips 1963 | Something Old, Something New | 3:03 | Bebop |
| Dexter Gordon Trio | Niels-Henning Orsted Pedersen bass, Alex Riel drums | 1976-06-15 (Copenhagen) | Wikipedia (Lullaby for a Monster) https://en.wikipedia.org/wiki/Lullaby_for_a_Monster | SteepleChase SCS 1156 (1981); Good Bait is labelled a CD-reissue bonus track | Lullaby for a Monster (CD) | 8:29 | Post-bop trio |

Dated candidates: 8 (counting Simone as a late-1957 year, the Patterson row as year-only, and the Navarro/Dameron row as a broadcast). Not researched further: Max Roach *In the Light* (1982), Duke Jordan (1977), Roland Hanna (1978), Steve Grossman (1991), Joe Pass *Live at Yoshi's* (1992), Charlie Parker with Gillespie's band (1948 live); Wikipedia names these but gives no dates.

### 278. Thou Swell
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| ★ Ben Selvin / Franklyn Baur | | 1927-11-07 | DAHR; Syncopated Times | Columbia | compilation | | Dance band |
| Bix Beiderbecke and His Gang | | 1928-04-17 | DAHR | Okeh 41030 | The Genius of Bix Beiderbecke | | Early jazz |
| Lester Young | John Lewis, Gene Ramey, Jo Jones | 1951-01-16 (partial) | Jazz Journal snippet | Verve/Clef | Lester Swings | | Mainstream |
| Ella Fitzgerald | Buddy Bregman | 1956-08-21/31 (album range) | Wikipedia | Verve | Ella Fitzgerald Sings the Rodgers and Hart Song Book | | Vocal jazz |
| Blossom Dearie | Herb Ellis guitar, Ray Brown bass, Jo Jones drums | 1956-09-11/12 (album sessions; no per-track date) | Wikipedia (Blossom Dearie, album) https://en.wikipedia.org/wiki/Blossom_Dearie_(album) | Verve, April 1957 | Blossom Dearie | 2:59 | Vocal jazz |
| Horace Silver Trio | Gene Ramey bass, Art Blakey drums | 1952-10-09 (WOR Studios, New York; take BN450-6 tk.15) | jazzdisco.org Horace Silver discography https://jazzdisco.org/horace-silver/discography | Blue Note 1608 (single), BLP 5018 | New Faces, New Sounds / Horace Silver Trio (Blue Note) | | Bop piano trio |
| Betty Carter with Ray Bryant | Ray Bryant piano, Jerome Richardson flute (not on this track per the list), Wendell Marshall bass, Philly Joe Jones or Jo Jones drums (listings inconsistent) | 1955-05-13 | Wikipedia (Meet Betty Carter and Ray Bryant) https://en.wikipedia.org/wiki/Meet_Betty_Carter_and_Ray_Bryant | Columbia 1955 | Meet Betty Carter and Ray Bryant | 1:40 | Vocal jazz |
| Sarah Vaughan | Jimmy Jones piano, Richard Davis bass, Roy Haynes drums | 1957-08-06/08 (live at Mister Kelly's, Chicago; no per-track date) | Wikipedia (At Mister Kelly's) https://en.wikipedia.org/wiki/At_Mister_Kelly%27s | EmArcy (February 1958) | At Mister Kelly's | 2:45 | Vocal jazz, live |

Dated candidates: 8 (Lester Young row still "partial" on the day; Ella's row is an album range of August 21-31, 1956, track 2:03 per a search summary of Wikipedia's *Rodgers & Hart Song Book* page). Not used: Charlie Parker (*The Washington Concerts*, no date found), Oscar Peterson (Rodgers songbook, bonus track, date not found), Nat King Cole, Bobby Hackett, Stacey Kent, Supremes (1967), Bing Crosby (1976).

### 279. It’s All Right with Me
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| ★ Original cast (Peter Cookson) | Milton Rosenstock | 1953-05-17 | Sondheim Guide | Capitol S-452 | Can-Can (Original Broadway Cast) | 1:56 | Show |
| Erroll Garner | Denzil Best | 1955-09-19 | Wikipedia | Columbia | Concert by the Sea | 3:40 | Mainstream |
| Ella Fitzgerald | | 1956-02/03 (album sessions Feb 7–9, Mar 27) | Wikipedia | Verve | Ella Fitzgerald Sings the Cole Porter Song Book | 3:07 | Vocal |
| Frank Sinatra | Nelson Riddle | 1959-08-27 | Wikipedia | Capitol | Can-Can soundtrack | 4:12 | Vocal |
| Art Farmer–Benny Golson Jazztet | | 1960-02 (Feb 6, 9, 10) | Wikipedia | Argo | Meet the Jazztet | 3:53 | Hard bop |
| Chris Connor | Ralph Sharon piano, Milt Hinton bass, Osie Johnson drums, Joe Puma guitar, J.J. Johnson and Kai Winding trombones, Herbie Mann flute (liner notes; one reissue listing assigns tracks 1-6 to a Sy Oliver orchestra, conflict) | 1955-04 (day not given) | Wikipedia (This Is Chris) https://en.wikipedia.org/wiki/This_Is_Chris | Bethlehem BCP-20 (Aug 1955) | This Is Chris | 2:28 | Vocal jazz |
| Sonny Rollins | Ray Bryant piano, George Morrow bass, Max Roach drums | 1955-12-02 (Van Gelder Studio, Hackensack) | Wikipedia (Work Time) https://en.wikipedia.org/wiki/Work_Time | Prestige 1956 | Work Time | 6:06 | Hard bop |
| Ike Quebec | Grant Green guitar, Paul Chambers bass, Philly Joe Jones drums (Dec 16 lineup; Dec 23 listed only for "Count Every Star") | 1961-12-16 / 12-23 (album sessions; the CD bonus track is not assigned to a day) | Wikipedia (Blue & Sentimental) https://en.wikipedia.org/wiki/Blue_%26_Sentimental | Blue Note BLP 4098 (1962); this track is a bonus on the 1988 CD | Blue & Sentimental (CD) | 6:05 | Soul/hard bop |
| Brad Mehldau Trio | Larry Grenadier bass, Jorge Rossy drums | 1997-07-29 / 1997-08-03 (live, Village Vanguard; no per-track date) | Wikipedia (Live at the Village Vanguard: The Art of the Trio Volume Two) https://en.wikipedia.org/wiki/Live_at_the_Village_Vanguard:_The_Art_of_the_Trio_Volume_Two | Warner Bros. 9362-46848-2 (1998-03-10) | Art of the Trio Vol. 2: Live at the Village Vanguard | 12:39 | Contemporary post-bop |

Dated candidates: 9. Seen but not researched: J.J. Johnson/Kai Winding (Savoy 1954, Bethlehem 1955), Warne Marsh, Zoot Sims in Copenhagen (recorded 1978; Wikipedia page 404 under the guessed title), Peggy Lee *Dream Street* (1957), Rita Reys (1956), Vic Damone, Jeri Southern, Mel Tormé.

### 280. Oleo
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| ★ Miles Davis | Sonny Rollins, Horace Silver, Percy Heath, Kenny Clarke | 1954-06-29 | Wikipedia | Prestige 7014 | Miles Davis with Sonny Rollins / Bags' Groove | 5:14 | Hard bop |
| Miles Davis Quintet | Coltrane, Red Garland, Paul Chambers, Philly Joe Jones (not verified) | 1956-10-26 | Wikipedia | Prestige | Relaxin' | 6:18 | Hard bop |
| Miles Davis Sextet (live) | Coltrane, Adderley, Evans | 1958-09-09 | Wikipedia | Columbia (1973) | Jazz at the Plaza | 10:39 | Hard bop |
| Bill Evans Trio | | 1958-12-15 | Wikipedia | Riverside | Everybody Digs Bill Evans | 4:04 | Piano trio |
| Sonny Rollins | Don Cherry, Bob Cranshaw, Billy Higgins | 1962-07-27 to 30 (track night not found) | Wikipedia | RCA | Our Man in Jazz | 25:26 | Free/post-bop |
| Joe Pass | | 1978-11-19 | Wikipedia | Pablo | Chops | 5:07 | Guitar |
| Keith Jarrett | | 2001-07-22 | Wikipedia | ECM | My Foolish Heart | 6:37 | Contemporary |
| Miles Davis Quintet (live) | Hank Mobley tenor, Wynton Kelly piano, Paul Chambers bass, Jimmy Cobb drums | 1961-04-21 (Friday, first set, Black Hawk, San Francisco) | Wikipedia (In Person Friday and Saturday Nights at the Blackhawk, Complete) https://en.wikipedia.org/wiki/In_Person_Friday_and_Saturday_Nights_at_the_Blackhawk,_Complete | Columbia, September 1961 (Oleo is on the Complete 2003 set, 6:56) | In Person Friday and Saturday Nights at the Blackhawk, Complete | 6:56 | Hard bop live |
| Eric Dolphy | Bent Axen piano, Erik Moseholm bass, Jorn Elniff drums | 1961-09-06 or 1961-09-08 (Copenhagen; not assigned per track) | Wikipedia (Eric Dolphy in Europe) https://en.wikipedia.org/wiki/Eric_Dolphy_in_Europe | Prestige PR 7304 (1964) | Eric Dolphy in Europe, Vol. 1 | 7:12 | Post-bop |
| Lee Konitz Trio | Dick Katz piano, Wilbur Little bass | 1975-01 (New York, day not given) | Wikipedia (Oleo, album) https://en.wikipedia.org/wiki/Oleo_(Lee_Konitz_album) | Sonet SNTF 690 (1975) | Oleo | | Cool/post-bop |

Dated candidates: 10. Wikipedia also names Michael Brecker, Pat Martino, Patrice Rushen and Larry Coryell without albums or dates (a Pat Martino 1970-03-09 date appeared only on a MusicBrainz snippet, not used).

## Spotify matching

Done 2026-11-14 from one batch of 91 throttled `tracks:search` queries (no DAILY CAP or RATE LIMITED). No
`firstRecording` was changed. Dates were checked against the pages named in each recording's `sources`; per-track
Wikipedia dates and personnel were re-read for the album articles (Wikipedia, jazzdisco.org). A day's
conflicts are noted in the recording's `note`.

### 271. Scrapple from the Apple (10)
- Matched: Parker 1947-11-04 (Complete Savoy & Dial Master Takes, 2:56, first recording); Gordon 1963 (Our Man in Paris RVG, 7:22); Stitt/Peterson 1959 (4:19); Mulligan/Getz 1957-10-12 (Getz Meets Mulligan in Hi-Fi Expanded, 8:09, CD bonus track); Woods/Garland 1957 (Sugan, 7:38); Blue Mitchell 1960 (Blue's Moods, 3:58); Stitt 1963 (Stitt Plays Bird, 3:46); Ammons 1961 (Live! In Chicago, 5:17); Curtis Fuller 1961-03-11 (Jazz Conference Abroad, 10:18, jazzdisco; line-up conflict so no personnel); Jarrett 1998 (After the Fall, 8:46).
- Left out: Sonny Criss (no hit).

### 272. I'll Be Around (7)
- Matched: Calloway 1942-02-02 (Hi De Ho Man, 3:05, first recording); Mills Brothers 1942-02-18 (Anthology 1931-1968, 3:00; Wikipedia "Paper Doll" article); Mildred Bailey/Red Norvo 1942 (Complete Columbia Vol. 3, 3:19, year from JazzStandards only); Sinatra 1955-02-08 (track 11, per Wikipedia's per-track session table); Merrill 1957-02-21 (2:43); Bennett 1964 (release date 1964-01-20, `dateIsRelease`); Morgan 2005-11-14 (4:51).
- Left out: Shearing 1951 (year from JazzStandards only, and three different Spotify lengths 2:43/2:56/3:02 cannot be tied to one session).

### 273. The Night Has a Thousand Eyes (5)
- Matched: Silver 1956-07-18 (Wikipedia: track 7 on the July 18 session; 8:56); Coltrane 1960-10-26 (Wikipedia track table; 6:49); Rollins 1962-04-05 (jazzdisco, matrix N2PW1952; 9:10); Desmond 1964-07-29 (jazzdisco, PRA1-6046, the issued 5:08 master, not the 7:33 alternate of 1963); Sanders 1989-10 (12:19; album sessions Oct 12 and 23).
- Left out: Lombardo 1947 (first recording, not on Spotify), Heywood (no hit), McRae (no hit), Buddy Clark (no date).

### 274. September in the Rain (6)
- Matched: Shep Fields 1937-02-01 (DAHR BS-04355, Bluebird B-6805; Old School Big Band Jazz 2:19, same length as a second compilation, with Goday credited; first recording; another compilation, "All The Hits And More", runs 2:14 and was not used); Lombardo 1937-02-02 (DAHR BS-04553, Victor 25526; 2:54); Garland 1956-08-17 (4:45); Vaughan 1957-08 live (3:34); Sinatra 1960 (2:58); Dinah Washington 1960 (2:09, `dateIsRelease`, album release year).
- Left out: Spanier 1944 (compilation 3:39; date source had no URL), Byas 1946 (partial date, jazzdisco snippet only, personnel doubtful), Shearing 1949 (Discogs/Verve notes, no URL), Rhythm Wreckers (no hit). The Songbook page cited earlier is now a private site, so DAHR is used for the 1937 dates.

### 275. Jingle Bells (8)
- Matched: Edison Male Quartette 1898 (Cylinder Christmas, 2:28, first recording); Goodman 1935-07-01 (Birth of Swing, 2:37; DAHR snippet); Waller 1936-11-29 (budget album, 3:01, issued as "Swingin' Them Jingle Bells"; DAHR snippet); Crosby/Andrews 1943-09 (27 vs 29 Sept conflict; 2:35); Ellington 1962-06-28 (Jingle Bell Jazz, 3:03); Fitzgerald 1960 (2:22); Jimmy Smith 1964 (3:15); Benny Carter 1936 (album "1936", 3:16, year only).
- Left out: Glenn Miller 1941 (two lengths 3:02 and 3:23, cannot tell which is the Bluebird side).

### 276. The Shadow of Your Smile (6)
- Matched: Wes Montgomery 1965-05-18 (Bumpin', 2:19; jazzdisco, Wikipedia gives a range); Bennett 1965-09-26 (Movie Song Album, 3:41); Evans 1967-08-09 (8:01); Donaldson 1967-10-27 (6:25); Mathis 1966-01-12 (3:08); Vaughan 1966 (3:54, year only).
- Left out: Mandel soundtrack (first recording, not on Spotify), Astrud Gilberto (album session range of Oct 1964 to Feb 1965 predates the film score), MJQ (no hit), Peterson (only 1971 In Tune).

### 277. Good Bait (6)
- Matched: Coltrane 1958-02-07 (12:04); Gillespie big band 1947-12 (RCA, 2:47; month from JazzStandards only); Gillespie 1963-04 (3:06); Gordon 1976-06-15 (CD bonus track, 8:29); Simone 1957 (late 1957, 5:27); Patterson/Stitt 1969 (8:31, year).
- Left out: Gillespie Manor 1945 (first recording; Spotify 3:02/3:05 hits cannot be tied to the Manor session), Navarro/Dameron 1948 (two broadcasts, which take unclear).

### 278. Thou Swell (6)
- Matched: Bix Beiderbecke 1928-04-17 (DAHR W400617; 2:59); Fitzgerald 1956-08 (2:05); Dearie 1956-09 (3:01); Silver 1952-10-09 (jazzdisco; 2:55); Carter 1955-05-13 (1:42); Vaughan 1957-08 live (2:45).
- Left out: Selvin 1927 (first recording; 3:18 vs 3:29 hits likely different versions or pseudonym labels), Lester Young (partial date, 1956 version also exists).

### 279. It's All Right with Me (8)
- Matched: Can-Can cast 1953-05-17 (Cookson, 1:58, first recording); Garner 1955-09-19 (3:30); Fitzgerald 1956-02 (3:08); Rollins 1955-12-02 (6:06); Jazztet 1960-02 (3:56); Connor 1955-04 (2:28); Quebec 1961-12 (CD bonus track, 6:04); Mehldau 1997 (12:38).
- Left out: Sinatra 1959 Can-Can soundtrack (only the 1984 remake found).

### 280. Oleo (8)
- Matched: Davis/Rollins 1954-06-29 (Ken Burns Definitive Sonny Rollins, 5:14, first recording); Davis 1956-10-26 (Relaxin', 6:20); Davis 1958-09-09 (Plaza, 10:38); Evans 1958-12-15 (4:09); Rollins 1962-07 (25:25, live range July 27-30); Dolphy 1961-09 (7:35); Pass 1978-11-19 (5:08); Jarrett 2001-07-22 (6:37).
- Left out: Blackhawk 1961, Konitz 1975 (no hits).

