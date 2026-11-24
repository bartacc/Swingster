# Research notes: first recordings and recording dates (#981–#1000, LIGHT tier)

How Swingster decided, for each tune in this batch, which recording was the first, and where the dates in
[`src/data/songs-981-1000.ts`](../src/data/songs-981-1000.ts) come from. Written in November 2026.

**Status:** Spotify matching pending: **no Spotify track has been matched yet**. Every song has
`recordings: []` marked `// TODO pending Spotify match`. The candidates are in [Pending Spotify match](#pending-spotify-match).

## Method

- None of these 20 tunes has a ClassicJazzStandards.com page (checked against the slug list).
- JazzStandards.com pages are stubs: credits and a few audio samples (the "Listen and Compare" lists).
- Session dates come from Wikipedia song/album articles and UCSB DAHR (found through web search; DAHR
  pages were not fetched directly, so several dates are from search snippets). Other sources are named per song.
- `documented` only when a source says it was the first recording; otherwise `earliest-known`.
- Dates are session dates, never reissue dates. Where only a year or release date is known, the table says so.
- Not checked: earlier 78s for most tunes (light tier), so every `earliest-known` is "earliest found".

Extended research (November 2026): sources were Wikipedia song and album articles (year-only entries count as dated), DAHR matrix pages (cited as adp.library.ucsb.edu; most seen only as search snippets, marked "(snippet)"), Radio Swiss Jazz database, AllMusic and MusicBrainz snippets (crowd-edited; flagged), albowlly.club and originals.be listings. A direct fetch of a DAHR matrix page answered 403 and was not retried. MusicBrainz and SecondHandSongs were not fetched. Jazz coverage of several tunes (989 to 991, 994 to 996, 998) could not be dated from sources reachable this session, so those stay under 8.

## Per-song findings

- **981 Rudolph the Red-Nosed Reindeer** (`earliest-known`): Gene Autry, 1949-06-27 (Columbia 38610, issued September 1949), Wikipedia. Marks adapted the 1939 Montgomery Ward story. Dated candidates: 10.
- **982 Back Water Blues** (`earliest-known`): Bessie Smith with James P. Johnson, 1927-02-17, New York (Wikipedia; DAHR Columbia W143491). Written by Smith; Wikipedia ties it to the Nashville flood of Christmas 1926, not the April 1927 Mississippi flood. Dated candidates: 6.
- **983 Maybe** (`earliest-known`): Franklyn Baur with two pianos, Victor BVE-37119, 1926-12-10 (DAHR, via the Ira Gershwin DAHR listing). Edgar Fairchild/Ralph Rainger piano-duet medley including "Maybe", 1926-12-13. Gertrude Lawrence/Harold French (London) is dated only 1927. A Victor Arden/Phil Ohman "Maybe" is mentioned in one list but not found in DAHR. Not checked: Lawrence's New York recording. Dated candidates: 4.
- **984 I Wish You Love** (`earliest-known`): French original "Que reste-t-il de nos amours ?": Roland Gerbeau, February 1943, then Trenet July 1943 (Wikipedia). English lyric by Albert A. Beach; Keely Smith introduced it (1957 album, Nelson Riddle). MusicBrainz lists a 1956 Smith/Riddle version, so the Smith date is unsettled. The `firstRecording` is the French song under another title. Dated candidates: 9.
- **985 Riverboat Shuffle** (`earliest-known`): Bix Beiderbecke and the Wolverines, 1924-05-06, Gennett 5454-A (Wikipedia). JazzStandards.com's year 1939 is the year of the lyric. Dated candidates: 9.
- **986 All By Myself** (`earliest-known`): Frank Crumit, Columbia matrix 79807, dated 1921-04-21 via the DAHR listing of Columbia A3415. Ted Lewis Jazz Band: 1921-06-11 (Columbia A3434 listing, matrix 79884). Wikipedia names other 1921 versions (Aileen Stanley, Benny Krueger, Vaughn De Leath, Ben Selvin, Marion Harris) without dates; these could be earlier. Dated candidates: 10.
- **987 They Say** (`earliest-known`): Sammy Kaye/Tommy Ryan, Victor BS-027918, 1938-10-14 (DAHR Victor 26075 listing, Bolig files). Wikipedia says 1939 for Kaye; DAHR's release date of 1938-10-26 contradicts that. Teddy Wilson/Billie Holiday and Ethel Waters/Edward Mallory both 1938-11-09; Artie Shaw/Helen Forrest 1938-12-19. Dated candidates: 6.
- **988 Charleston** (`earliest-known`): Arthur Gibbs and His Gang, Victor B-28729, 1923-10-10 (DAHR). Forum posts call it first (not authoritative). JazzStandards.com's year 1920 is wrong or refers to something else: the song is from Runnin' Wild (1923). Rank/year kept as in the batch list. Dated candidates: 5.
- **989 It Came Upon a Midnight Clear** (`null`): a hymn; no source gives a dated recording. Dated candidates: 6.
- **990 Let's Dance** (`earliest-known`): Benny Goodman, Columbia, 1939-10-24 (Wikipedia). Wikipedia lists broadcast recordings "1934–35 ff." without dates, which may be earlier. Dated candidates: 3.
- **991 Superstition** (`earliest-known`): Stevie Wonder, summer 1972, Electric Lady Studios (Wikipedia); single released 1972-10-24. Jeff Beck's version released March 1973. Dated candidates: 2.
- **992 Lullaby of Broadway** (`earliest-known`): Richard Himber/Joey Nash, RCA Victor 24868-A, 1935-02-11 (Wikipedia). Wini Shaw's film recording has no session date (issued 1976). Dated candidates: 14.
- **993 What Kind of Fool Am I?** (`earliest-known`): Anthony Newley, Decca F 11376, UK release 1961-07-28; session date not found, so `recorded` is "1961". Dated candidates: 10.
- **994 Harvard Blues** (`earliest-known`): Count Basie with Jimmy Rushing, Okeh 6564, 1941-11-17, New York (discography listings seen only as search snippets). Harvard Magazine and Wikipedia (Jimmy Rushing) for background. Dated candidates: 1.
- **995 Dream of You** (`documented`): Jimmie Lunceford, Decca 38915, 1934-10-29 (DAHR). Wikipedia's 1934-songs listing says "first recorded by Jimmie Lunceford". Composer credit varies (Moran vs. Morgan). Dated candidates: 2.
- **996 Wives and Lovers** (`earliest-known`): Jack Jones, Kapp, 1963 (released September 1963); session date not found. Dated candidates: 3.
- **997 This Is All I Ask** (`earliest-known`): Nat King Cole, 1958, The Very Thought of You (release date 1958-11-01 per Wikipedia); session date not found. Dated candidates: 11.
- **998 Doggin' Around** (`earliest-known`): Count Basie, Decca 63920, 1938-06-06 (DAHR; Mosaic discography). The Jones-Smith Inc. session (1936-11-09) is a different session and did not include this tune as far as the sources show. Dated candidates: 2.
- **999 I Won't Dance** (`earliest-known`): Eddy Duchin/Lew Sherwood, Victor BVE-83975, 1935-02-15 (DAHR). George Hall 1935-03-05 (Victor BS-88773); Guy Lombardo 1935-03-15 (Decca DLA 143). The 1934 London version and Astaire's film soundtrack have no known recording date. Dated candidates: 12.
- **1000 To Each His Own** (`earliest-known`): Eddy Howard, Majestic 7188, 1946-04-16 (Wikipedia; released June 1946). Dated candidates: 10.

Extended-research note (November 2026): 983 has an issued-record doubt and two possibly earlier dated records (see its table). Counts: documented 1, earliest-known 18, null 1.

## Pending Spotify match

Cells are blank where I did not read a source. "Style" is a loose guess from the artist and era, not a sourced fact.
Likely Spotify albums for stub-listed samples come from the JazzStandards.com "Listen and Compare" list; the session date of those is usually unknown.
Rows marked **(first)** are the `firstRecording` entry.

### 981. Rudolph the Red-Nosed Reindeer
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Gene Autry **(first)** | | 1949-06-27 | Wikipedia | Columbia 38610, Sept 1949 | | | country/pop novelty |
| Billy May | vocal: Alvin Stoller (per Wikipedia mirror) | 1953 (year only; partly confirmed) | Wikipedia mirror, mambo version | | The Best of Christmas Cocktails (JS list) | | Latin/mambo swing |
| Ella Fitzgerald | Frank DeVol, arr./cond. | 1960-07-15 | Radio Swiss Jazz database; castalbums.org | Verve, 1960 | Ella Wishes You a Swinging Christmas | | vocal jazz |
| Harry Connick Jr. | | not found | | | When My Heart Finds Christmas (JS list) | | New Orleans/vocal |
| Bing Crosby | John Scott Trotter orch.; Rhythmaires | 1950-06-22 (snippet) | DAHR Decca L 5695: https://adp.library.ucsb.edu/index.php/matrix/refer/2000272118 | Decca, 1950 |  |  | pop vocal |
| Spike Jones and His City Slickers |  | 1950 (year) | Wikipedia: https://en.wikipedia.org/wiki/Rudolph_the_Red-Nosed_Reindeer_(song) |  |  |  | novelty |
| Red Foley and The Little Foleys |  | 1951 (year) | same Wikipedia page |  |  |  | country/pop |
| The Cadillacs |  | 1956 (year) | same Wikipedia page |  |  |  | doo-wop (not jazz) |
| Gene Autry (second recording) | orchestra and chorus | 1957 (fall) | same Wikipedia page | Challenge, 1957 |  |  | country/pop |
| Dean Martin |  | 1959 (year) | same Wikipedia page; also https://www.originals.be/en/originals/5261 | A Winter Romance | A Winter Romance |  | vocal pop/swing |
| David Seville and the Chipmunks |  | 1960 (year) | same Wikipedia page |  |  |  | novelty |
| Burl Ives |  | 1964 (TV soundtrack; re-recorded 1965) | same Wikipedia page |  | Have a Holly Jolly Christmas |  | folk/pop |

Dated candidates: 10 (Autry 1949, Crosby, Jones, Foley, Cadillacs, Autry 1957, Martin, Chipmunks, Fitzgerald, Ives; Billy May 1953 only partly confirmed, not counted)

### 982. Back Water Blues
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Bessie Smith **(first)** | James P. Johnson, piano | 1927-02-17 | Wikipedia; DAHR W143491 | Columbia, 1927 | | | classic blues |
| Lonnie Johnson | | 1960-04-05 (album Blues & Ballads, Van Gelder Studio) | search result (highresaudio listing) | | Blues & Ballads | | blues/guitar |
| Lonnie Johnson, first version | | 1927 (OKeh W80831, release listing 1927-05-03; session date not found) | DAHR | OKeh 8466 | | | classic blues |
| Chris Barber | | about 1961 (cover list, partly confirmed) | cover-list site | | 40 Years Jubilee | | trad jazz |
| Dinah Washington | | not found | | | Ultimate Dinah Washington (JS list) | | vocal blues |
| Dinah Washington | Blue Mitchell, Clark Terry, Melba Liston, Wynton Kelly, Max Roach and others; arr. Ernie Wilkins | 1957-12-30 / 1958-01-20 | Wikipedia: https://en.wikipedia.org/wiki/Dinah_Sings_Bessie_Smith | EmArcy, 1958 | Dinah Sings Bessie Smith | 5:00 | vocal blues/big band |
| Archie Shepp and Horace Parlan | Shepp ts, Parlan p | 1980-02-06, Copenhagen | Radio Swiss Jazz: https://www.radioswissjazz.ch/en/music-database/title/1280f7f14483f6402eff65ae5a1e63c92638 | Steeple Chase (issued 1988) | Trouble in Mind |  | post-bop duo |
| Sonny Terry and Brownie McGhee |  | 1961-12-29, Sugar Hill, San Francisco (snippet) | AllMusic: https://www.allmusic.com/album/backwater-blues-mw0000243849 |  | Backwater Blues |  | folk blues |

Dated candidates: 6 (fewer than 8: Bessie Smith, Lonnie Johnson 1927 release, Dinah Washington, Shepp/Parlan, Terry/McGhee, Barber 1961 via https://www.originals.be/en/originals/360; the Lonnie Johnson 1960 row and a Dave Van Ronk 1959 release carry no retained URL so are not counted; DAHR direct fetch gave 403)

### 983. Maybe
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Franklyn Baur **(first)** | two pianos | 1926-12-10 | DAHR (Ira Gershwin listing) | Victor BVE-37119 | | | pop vocal |
| Gertrude Lawrence and Harold French | His Majesty's Theatre Orchestra | 1927 (year only) | castalbums.org listing | | | | show cast |
| Ella Fitzgerald | | not found | | | (JS list gives no album) | | vocal jazz |
| Dick Haymes with Harry James | | not found | | | How High The Moon (JS list) | | swing vocal |
| George Gershwin (piano) |  | 1926-11-12 (snippet) | DAHR Columbia W142932 (Columbia 812-D per snippet): https://adp.library.ucsb.edu/index.php/matrix/refer/2000032690 | Columbia 812-D (to be confirmed) |  |  | piano solo, same title |
| Franklyn Baur and Virginia Rea |  | 1926-11-30 (snippet) | DAHR Brunswick E20842: https://adp.library.ucsb.edu/index.php/matrix/refer/2000222686 | Brunswick |  |  | pop vocal |

Dated candidates: 4 (fewer than 8: obscure show tune; Lawrence 1927 year only; Gershwin and Baur/Rea dates are snippets).

**EARLIER FIRST RECORDING FOUND:** George Gershwin, solo piano, Columbia matrix W142932, 1926-11-12 (Columbia 812-D per DAHR search snippet; source https://adp.library.ucsb.edu/index.php/matrix/refer/2000032690). Also Franklyn Baur with Virginia Rea, Brunswick matrix E20842, 1926-11-30 (https://adp.library.ucsb.edu/index.php/matrix/refer/2000222686). Both predate the current Baur/Victor 1926-12-10. **Doubt:** a search summary of DAHR page https://adp.library.ucsb.edu/index.php/matrix/refer/800011372 (Victor BVE-37119) suggested it may be marked Destroy/Hold, i.e. possibly unissued; unverified (DAHR direct fetch blocked with 403). Issue status of all three needs checking.

### 984. I Wish You Love
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Roland Gerbeau **(first, as the French song)** | | 1943-02 (release month) | Wikipedia | | | | French chanson |
| Keely Smith | Nelson Riddle, arr./cond. | 1956 (MusicBrainz) / album 1957; unsettled | MusicBrainz; Wikipedia | Capitol, I Wish You Love | Great Ladies Of Song / Spotlight On Keely Smith (JS list) | about 2:36 | vocal pop/jazz |
| Nat King Cole | | 1960-01-14 (MusicBrainz, labeled "cover and live"; partly confirmed) | MusicBrainz | | The Very Best Of Nat King Cole (JS list) | | vocal jazz |
| Gloria Lynne | | 1963 | Wikipedia (Everest) | Everest | | | soul/vocal jazz |
| Blossom Dearie | | 1964-02-13 to 1964-02-15 | MusicBrainz | | May I Come In? (JS list) | | vocal jazz |
| Charles Trenet (French original) |  | 1943-07 | Wikipedia: https://en.wikipedia.org/wiki/Que_reste-t-il_de_nos_amours_%3F | Columbia DF 3116 |  |  | French chanson |
| Lucienne Boyer (French original) |  | 1944-03 | same Wikipedia page | Columbia BF 68 |  |  | French chanson |
| Andy Williams |  | 1960 (album year) | same Wikipedia page | Under Paris Skies | Under Paris Skies |  | vocal pop |
| Eartha Kitt |  | 1966 (year) | same Wikipedia page | Love for Sale |  |  | vocal |

Dated candidates: 9 (Gerbeau, Trenet, Boyer, Smith, Williams, Cole, Lynne, Dearie, Kitt; Wikipedia months for the French versions may be release months; Bing Crosby 1956 radio recording unissued until 2009, not counted)

### 985. Riverboat Shuffle
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Bix Beiderbecke and the Wolverines **(first)** | | 1924-05-06 | Wikipedia | Gennett 5454-A | | | early jazz |
| Frank Trumbauer and His Orchestra (Bix Beiderbecke) | | 1927 (month not found) | Wikipedia | Okeh 40822 | Bix Beiderbecke, Volume I: Singin' The Blues (JS list) | | early jazz |
| Red Nichols and His Five Pennies | | 1927 (re-issued 1950 by Capitol) | Wikipedia | | | | early jazz |
| Muggsy Spanier Ragtime Band | | 1939 (year only) | Wikipedia | | 1939-1944 (JS list) | | Dixieland |
| Sidney Bechet with Claude Luter | | 1949 (year only) | Wikipedia | | | | New Orleans revival |
| Benson Orchestra of Chicago |  | 1925 (year) | Wikipedia: https://en.wikipedia.org/wiki/Riverboat_Shuffle | Victor 19688B |  |  | dance band |
| Jimmy Joy's St. Anthony's Hotel Orchestra | Jimmy Maloney, vocal | 1925 (year) | same Wikipedia page | OKeh 40388 |  |  | dance band |
| Adrian Rollini and His Orchestra |  | 1934 (year) | same Wikipedia page | Decca 265B |  |  | swing |
| Glen Gray and the Casa Loma Orchestra |  | 1939 (year) | same Wikipedia page | Decca 2398B |  |  | swing |

Dated candidates: 9 (Wolverines, Benson, Joy, Nichols, Trumbauer, Rollini, Casa Loma, Spanier, Bechet; all but the first are year-only)

### 986. All By Myself — `earliest-known` (confirmed in sweep)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Frank Crumit **(first)** | | 1921-04-21 | DAHR (Columbia A3415 listing) | Columbia, matrix 79807 | | | pop vocal |
| Ted Lewis Jazz Band | | 1921-06-11 | DAHR (Columbia A3434 listing) | Columbia matrix 79884 | | | early jazz dance band |
| Bob Crosby's Bobcats | Marion Mann, vocal | 1940-02-06 | Wikipedia | | | | swing/Dixieland |
| Gene Krupa and His Orchestra | | not found (JS album titled 1946 Vol. III) | | | Hop, Skip & Jump 1946-Vol.III | | swing |
| Ella Fitzgerald | | 1958 (year only) | Wikipedia | | | | vocal jazz |
| Aileen Stanley |  | 1921-04-21 or 1921-05-16 (DAHR sources disagree; snippet) | existing sweep note; year per Wikipedia: https://en.wikipedia.org/wiki/All_by_Myself_(Irving_Berlin_song) | Victor B-25174 |  |  | pop vocal |
| Vaughn De Leath |  | 1921-05 (snippet) | Wikipedia (year 1921): same page | OKeh S-7918 |  |  | pop vocal |
| Benny Krueger's Orchestra |  | 1921 (about July; snippet) | same Wikipedia page | Brunswick 6108 |  |  | dance band |
| Bing Crosby | John Scott Trotter orch. | 1946-07-18 | same Wikipedia page | Decca | Blue Skies |  | vocal pop |
| Skyrockets Orchestra | Paul Fenoulhet, cond.; Doreen Lundy, vocal | 1946-11-14, London | same Wikipedia page | HMV BD 5955 |  |  | dance band |
| Kay Starr |  | 1960 (album year) | same Wikipedia page | Kay Starr: Jazz Singer | Jazz Singer |  | vocal jazz |

Dated candidates: 10 (Crumit, Lewis, Stanley, De Leath, Krueger, Bob Crosby, Bing Crosby, Skyrockets, Fitzgerald 1958, Starr)
- **Sweep:** confirmed. DAHR (search snippets): Aileen Stanley Victor B-25174 is listed under 1921-04-21 on DAHR’s date page but 5/16/1921 elsewhere, so at best a tie with Crumit; Vaughn De Leath OKeh S-7918 May 1921; Ted Lewis Columbia 79884 1921-06-11; Benny Krueger Brunswick 6108 about July 1921. Nothing dated earlier than Crumit’s 1921-04-21; entry left as is.

### 987. They Say — `earliest-known` (confirmed in sweep)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Sammy Kaye (Tommy Ryan) **(first)** | | 1938-10-14 (Wikipedia says 1939; partly confirmed) | DAHR Victor 26075 listing | Victor 26075, 1938-10-26 | | | sweet band |
| Teddy Wilson and His Orchestra (Billie Holiday) | arr. Benny Carter (Wikipedia) | 1938-11-09 | DAHR | Brunswick B23690 | The Complete Billie Holiday On Verve (JS list lists a Verve set; the original is Brunswick) | | swing vocal |
| Artie Shaw (Helen Forrest) | | 1938-12-19 | DAHR (Victor BS-030733) | Bluebird B-10075 | | | swing |
| Mildred Bailey | | 1938 (year only) | Wikipedia | | | | swing vocal |
| Geraldo and His Orchestra |  | 1939-01-10 (snippet) | albowlly.club: https://albowlly.club/78s/they-say.html |  |  |  | British dance band |

Dated candidates: 6 (fewer than 8: short tune history; Kaye https://adp.library.ucsb.edu/index.php/matrix/refer/200034234, Waters/Mallory .../200034435 and Shaw .../200035159 are DAHR snippets; Wikipedia article https://en.wikipedia.org/wiki/They_Say_(jazz_standard); a Tex Beneke Victor D9VB-1771 version is undated)
- **Sweep:** confirmed. DAHR (search snippets) again gives Sammy Kaye / Tommy Ryan, Victor BS-027918, 1938-10-14; Edward Mallory with Ethel Waters (Victor BS-028389) and Teddy Wilson with Billie Holiday both 1938-11-09; Artie Shaw 1938-12-19. Wikipedia’s 1939 for Kaye is a release/chart year. Entry left as is.

### 988. Charleston
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Arthur Gibbs and His Gang **(first)** | | 1923-10-10 | DAHR B-28729 | Victor 19165, 1923-11-23 | | | early jazz dance band |
| The Golden Gate Orchestra | | 1925 (year only) | Wikipedia | | | | early jazz |
| Chubby Checker | | 1961 (year only) | Wikipedia | | | | rock and roll (not jazz) |
| James P. Johnson | | not found | | | Carolina Shout (JS list) | | stride piano |
| Paul Whiteman | | not found | | | Paul Whiteman - King of Jazz 1920-1927 (JS list) | | dance band |
| Paul Whiteman Orchestra |  | 1925-05-07 (snippet) | DAHR Victor BVE-32576: https://adp.library.ucsb.edu/index.php/matrix/refer/800006837 | Victor |  |  | dance band |
| Tennessee Tooters |  | 1925-08-12, New York (snippet) | DAHR Brunswick 1130W: https://adp.library.ucsb.edu/index.php/matrix/refer/2000219940 | Brunswick |  |  | early jazz |

Dated candidates: 5 (fewer than 8: Gibbs, Whiteman, Tooters, Golden Gate 1925, Checker 1961; Selvin Brunswick 789W and Columbia W140514 have no date in snippets; Wikipedia https://en.wikipedia.org/wiki/Charleston_(1923_song))

### 989. It Came Upon a Midnight Clear — `earliest-known` (changed in sweep: was null)
No dated recordings found; all dates blank.
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Frank Sinatra | | | | | A Jolly Christmas From Frank Sinatra (JS list) | | vocal pop |
| Ella Fitzgerald | | | | | Ella Fitzgerald's Christmas (JS list) | | vocal jazz |
| Billy Harper | | | | | A Jazz Christmas (JS list) | | post-bop |
| Jack Wilkins | | | | | Christmas Jazz Guitar (JS list) | | guitar jazz |
| Frank Sinatra | Gordon Jenkins; Ralph Brewster Singers | 1957-07-10 to 07-17 | Wikipedia: https://en.wikipedia.org/wiki/A_Jolly_Christmas_from_Frank_Sinatra | Capitol, 1957 | A Jolly Christmas From Frank Sinatra | 2:51 | vocal pop |
| Owen Bradley |  | 1957-09-20 (snippet) | DAHR Decca NA 9966: https://adp.library.ucsb.edu/index.php/matrix/refer/2000348052 | Decca |  |  | pop instrumental |

Dated candidates: 6 (fewer than 8: a hymn; Victor Oratorio Chorus 1914-10-07, Edison Carol Singers 1915-09-21, Victor Orchestra 1915-10-20, Criterion Quartet 1923 per existing sweep (DAHR snippets, URLs above); Fitzgerald/Harper/Wilkins dates not found)
- **Sweep:** was null. DAHR (search snippets): Victor Oratorio Chorus, Victor C-15262, 1914-10-07, Camden, issued Victor 35412 / Gramophone 04609; Edison Carol Singers matrix 4133, 1915-09-21 (Edison 50303, Blue Amberol 2769); Victor Orchestra B-16681, 1915-10-20; Criterion Quartet Columbia 81178, 1923. No earlier cylinder found. Set to `earliest-known`. Sources: https://adp.library.ucsb.edu/index.php/matrix/refer/700000254 , https://adp.library.ucsb.edu/index.php/matrix/refer/2000151647

### 990. Let's Dance
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Benny Goodman **(first, earliest dated)** | | 1939-10-24 | Wikipedia | Columbia, 1939 | The Essential Benny Goodman (JS list) | | swing |
| Les Brown | | not found | | | Jogging Jazz: Big Band Workout (JS list) | | big band |
| Johnny Morgan and His Orchestra | | not found | | | Dancing In The Dark (JS list) | | dance band |
| Benny Goodman (Capitol album) |  | 1954 (year, snippet) | search result summarising Wikipedia: https://en.wikipedia.org/wiki/Let%27s_Dance_(Benny_Goodman_song) | Capitol, 1954 |  |  | swing |
| The Modernaires (vocal tribute) |  | 1954 (year) | Wikipedia: https://en.wikipedia.org/wiki/Let%27s_Dance_(Benny_Goodman_song) |  |  |  | vocal group |

Dated candidates: 3 (fewer than 8: signature theme, few other recordings; Harry James compilation version undated; Columbia 35301 issue date seen only on a blog)

### 991. Superstition
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Stevie Wonder **(first)** | Steve Madaio, tpt; Trevor Lawrence, ts | summer 1972 | Wikipedia | Tamla/Motown single 1972-10-24; Talking Book | Talking Book | | funk/soul |
| Beck, Bogert and Appice | | not found (album released March 1973) | Wikipedia | | | | rock/fusion |
| Mel Tormé | live | not found | | | Live At The Maisonette (JS list) | | vocal jazz |
| Beck, Bogert and Appice | Jeff Beck g, Tim Bogert b, Carmine Appice d | 1972-12-11 to 1972-12-22 (sessions; album Dec 1972 to Jan 1973) | Wikipedia: https://en.wikipedia.org/wiki/Beck,_Bogert_%26_Appice_(album) | Epic, 1973-03 | Beck, Bogert and Appice |  | hard rock/fusion |

Dated candidates: 2 (fewer than 8: no jazz covers with sourced dates found; Nnenna Freelon 2002 album Works of Wonder and Sergio Mendes cited only in an unreachable list)

### 992. Lullaby of Broadway
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Richard Himber (Joey Nash) **(first, earliest dated)** | | 1935-02-11 | Wikipedia | RCA Victor 24868-A | | | dance band |
| Andrews Sisters | | 1944-08-24 | Wikipedia | Decca | | | vocal swing |
| Doris Day with Harry James | | 1950-12-28 | Wikipedia | | Young Man With A Horn (JS list) | | swing vocal |
| Ella Fitzgerald | | 1959 (year only) | Wikipedia | Verve | Sings Sweet Songs for Swingers (JS list) | | vocal jazz |
| Dianne Reeves | | 2003 (year only) | Wikipedia | | A Little Moonlight (JS list) | | contemporary vocal jazz |
| The Dorsey Brothers Orchestra | Bob Crosby, vocal | 1935 (year) | Wikipedia: https://en.wikipedia.org/wiki/Lullaby_of_Broadway_(song) |  |  |  | swing |
| Hal Kemp | Bob Allen, vocal | 1935 (year) | same Wikipedia page |  |  |  | dance band |
| Chick Bullock |  | 1935 (year) | same Wikipedia page |  |  |  | vocal |
| Doris Day with Norman Luboff Choir and Buddy Cole Quartet |  | 1950-12-08 | same Wikipedia page | Lullaby of Broadway, 1951 | Lullaby of Broadway |  | vocal pop |
| Tony Bennett |  | 1957 (album year) | same Wikipedia page | The Beat of My Heart | The Beat of My Heart |  | vocal jazz |
| Connie Francis |  | 1962/1963 | same Wikipedia page | Award Winning Motion Picture Hits, 1963 |  |  | vocal pop |
| Caterina Valente |  | 1964 (album year) | same Wikipedia page | I Happen to Like New York |  |  | vocal jazz |

Dated candidates: 14 (Himber, Dorsey, Little, Foresythe, Kemp, Bullock, Andrews, Day x2, Bennett, Fitzgerald, Francis, Valente, Reeves; Bing Crosby 1956 radio unissued until 2009, not counted)

### 993. What Kind of Fool Am I?
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Anthony Newley **(first, earliest found)** | | 1961 (session date not found) | Wikipedia; Decca F 11376 released 1961-07-28 | Decca | | | show vocal |
| Sammy Davis Jr. | | 1962 (year only) | Wikipedia | Reprise | | | vocal pop |
| Vince Guaraldi | | 1964 (year only) | Wikipedia | | The Latin Side of Vince Guaraldi | | Latin jazz |
| Bill Evans | | 1975-12 | Wikipedia | released 1977 | Alone (Again) | | solo piano |
| Sarah Vaughan | | not found | | | Nice Work If You Can Get It (JS list) | | vocal jazz |
| Andy Williams |  | 1963 (album year) | Wikipedia: https://en.wikipedia.org/wiki/What_Kind_of_Fool_Am_I%3F | Days of Wine and Roses and Other TV Requests |  |  | vocal pop |
| Shirley Bassey |  | 1963 (year) | same Wikipedia page | Columbia |  |  | vocal pop |
| Lesley Gore |  | 1963 (album year) | same Wikipedia page | I'll Cry If I Want To |  |  | pop |
| Perry Como |  | 1963 (album year) | same Wikipedia page | The Songs I Love |  |  | vocal pop |
| James Brown |  | 1970 (album year) | same Wikipedia page | Soul on Top | Soul on Top |  | soul/big band |
| Jacky Terrasson and Tom Harrell |  | 1991 (album year) | same Wikipedia page | Moon and Sand |  |  | post-bop |

Dated candidates: 10 (Newley, Davis, Williams, Bassey, Gore, Como, Guaraldi, Brown, Evans, Terrasson/Harrell). Date conflict: Wikipedia gives Newley as 1962 ('during the US tour'); the existing row rests on Decca F 11376 released 1961-07-28.

### 994. Harvard Blues
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Count Basie (Jimmy Rushing) **(first, earliest found)** | Don Byas, ts (Wikipedia) | 1941-11-17 | discography listings (search snippet) | Okeh 6564 | | | swing |
| Don Byas | | not found | | | Tenor Giant (JS list) | | swing/bop |
| Jimmy Rushing with Humphrey Lyttelton Big Band | | not found | | | The Humphrey Lyttelton Big Band with Jimmy Rushing (JS list) | | mainstream |

Dated candidates: 1 (fewer than 8: only the Basie session is dated; Woody Herman 1944 V-Disc listing is unclear; no Lyttelton or Byas date found; Wikipedia page Harvard_Blues does not exist)

### 995. Dream of You
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Jimmie Lunceford **(first)** | Sy Oliver, tpt/vocal | 1934-10-29 | DAHR | Decca 453 (the matrix 38915 side; confirm) | | | swing |
| Django Reinhardt | | not found (Rome, 1949/1950 per JS album title) | | | Django In Rome 1949/1950 - CD B | | gypsy jazz |
| Helen Merrill | | not found | | | Dream Of You (JS list) | | vocal jazz |
| Jo Stafford | | not found | | | Jo + Jazz (JS list) | | vocal jazz |
| Scott Hamilton | | not found | | | The Red Door (JS list) | | mainstream |
| Helen Merrill with Gil Evans | Art Farmer, Hank Jones, Oscar Pettiford, Joe Morello and others | 1956-07-26 to 1957-02-27 | Wikipedia: https://en.wikipedia.org/wiki/Dream_of_You_(Helen_Merrill_album) | EmArcy, 1957 | Dream of You | 2:53 | vocal jazz |

Dated candidates: 2 (fewer than 8: obscure tune; Zoot Sims, Hamilton, Stafford, Reinhardt, Sy Oliver Decca 103102 undated; JazzStandards.com https://jazzstandards.com/compositions-9/dreamofyou.htm gives no years)

### 996. Wives and Lovers
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Jack Jones **(first, earliest found)** | Pete King, cond. | 1963 (session date not found) | Wikipedia | Kapp, Sept 1963 | | | vocal pop |
| Frank Sinatra with Count Basie | Quincy Jones, producer | 1964 (year only) | Wikipedia | Reprise | It Might as Well Be Swing | | big band vocal |
| Grant Green | | not found | | | Matador (JS list) | | soul jazz |
| Wes Montgomery | | not found | | | Tequila (JS list) | | guitar jazz |
| Julie London | | not found | | | The Very Best Of Julie London (JS list) | | vocal pop |
| Grant Green | McCoy Tyner p, Bob Cranshaw b, Elvin Jones d | 1964-06-12, Van Gelder Studio | Wikipedia: https://en.wikipedia.org/wiki/Matador_(Grant_Green_album) | CD bonus track on Matador (not the original LP) | Matador (CD) | 9:01 | soul jazz/post-bop |

Dated candidates: 3 (fewer than 8: few jazz versions found with dates; Sinatra/Basie sessions given as 1964-06-09 to 06-12 only in a search summary; Wes Montgomery Tequila does not contain the tune)

### 997. This Is All I Ask
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Nat King Cole **(first)** | | 1958 (session date not found) | Wikipedia | The Very Thought of You, 1958-11-01 | The Very Thought Of You | | vocal jazz |
| Tony Bennett | | 1960 (album Alone Together; one source says 1963-04-26 for a single; unsettled) | Wikipedia; search result | | | | vocal jazz |
| Frank Sinatra | Gordon Jenkins, arr. | 1965 (year only) | Wikipedia | September of My Years | | | vocal pop |
| Bobby Timmons | Johnny Lytle | 1964 (year only) | Wikipedia | | | | soul jazz |
| George Benson | | 1989 (year only) | Wikipedia | Tenderly | | | contemporary |
| Gordon Jenkins (instrumental) |  | 1962 (year) | Wikipedia: https://en.wikipedia.org/wiki/This_Is_All_I_Ask | Columbia 42608 |  |  | orchestral |
| Burl Ives |  | 1962 (year) | same Wikipedia page | Decca DL 4433, Singin' Easy | Singin' Easy |  | folk/pop |
| Perry Como |  | 1963 (album year) | same Wikipedia page | The Songs I Love |  |  | vocal pop |
| Robert Goulet |  | 1963 (TV); album 1964 | same Wikipedia page | My Love Forgive Me |  |  | vocal pop |
| Andy Williams |  | 1964 (album year) | same Wikipedia page |  |  |  | vocal pop |
| Johnny Mathis |  | 1965 (album year) | same Wikipedia page | Love Is Everything |  |  | vocal pop |
| Harry Nilsson |  | 1973 (album year) | same Wikipedia page | A Little Touch of Schmilsson in the Night |  |  | vocal pop |

Dated candidates: 11 (year-only entries from Wikipedia; the article carries a 'needs more citations' tag)

### 998. Doggin' Around
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Count Basie **(first, earliest found)** | Herschel Evans, ts (composer) | 1938-06-06 | DAHR; Mosaic discography | Decca | | | swing |
| Buddy Tate and Abdullah Ibrahim | | not found | | | Buddy Tate Meets Abdullah Ibrahim (JS list) | | mainstream/modern |
| Count Basie, Basie Jam 2 | Benny Carter as, Eddie Lockjaw Davis ts, Al Grey tb, Clark Terry tpt, Joe Pass g, Louie Bellson d | 1976 (year) | Wikipedia: https://en.wikipedia.org/wiki/Basie_Jam_2 | Pablo, 1976 | Basie Jam 2 | 10:59 | mainstream jam |

Dated candidates: 2 (fewer than 8: obscure Basie tune; a Roulette take near 1960-06 is listed in Mosaic's Roulette discography https://www.mosaicrecords.com/?p=11626 but its date is not confirmed; Buddy Tate/Ibrahim undated)

### 999. I Won't Dance
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Eddy Duchin (Lew Sherwood) **(first, earliest found)** | | 1935-02-15 | DAHR BVE-83975 | Victor 24871 | | | dance band |
| George Hall (Loretta Lee, Sonny Schuyler) | Hotel Taft Orchestra | 1935-03-05 | DAHR BS-88773 | Victor | | | dance band |
| Guy Lombardo | | 1935-03-15 | DAHR (Decca DLA 143) | Decca | | | sweet band |
| Anita O'Day | | 1956 (year only) | Wikipedia | Pick Yourself Up with Anita O'Day | Pick Yourself Up | | cool/vocal |
| Frank Sinatra | | 1957 (year only) | Wikipedia | A Swingin' Affair! | A Swingin' Affair! | | swing vocal |
| Kaye Ballard and Jack Cassidy |  | 1952 (year) | Wikipedia: https://en.wikipedia.org/wiki/I_Won%27t_Dance | Roberta studio cast |  |  | show cast |
| Carmen Cavallaro |  | 1956 (album year) | same Wikipedia page | Eddy Duchin Remembered |  |  | piano |
| Blossom Dearie |  | 1957 (album year) | same Wikipedia page | Blossom Dearie |  |  | vocal jazz |
| Margaret Whiting |  | 1960 (album year) | same Wikipedia page | Sings the Jerome Kern Songbook |  |  | vocal |
| Ella Fitzgerald |  | 1961 (album year) | same Wikipedia page | Ella Swings Brightly with Nelson | Ella Swings Brightly with Nelson |  | vocal jazz |
| Frank Sinatra with Count Basie |  | 1962 (album year) | same Wikipedia page | Sinatra-Basie | Sinatra-Basie: An Historic Musical First |  | big band vocal |
| Peggy Lee |  | 1963 (album year) | same Wikipedia page | Mink Jazz | Mink Jazz |  | vocal jazz |

Dated candidates: 12 (Duchin, Hall, Lombardo, plus the rows above and Anita O'Day and Sinatra 1957; many are year-only)

### 1000. To Each His Own
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Eddy Howard **(first, earliest found)** | | 1946-04-16 | Wikipedia | Majestic 7188, June 1946 | The Best Of The Mercury Years (JS list; a later Mercury recording?) | | pop dance band |
| Freddy Martin (Stuart Wade) | | 1946 (DAHR matrix D6VB-2071, no session date shown) | DAHR | Victor | | | dance band |
| Johnny Hartman | | 1959 (year only) | Wikipedia | And I Thought About You | And I Thought About You | | vocal jazz |
| Claude Thornhill | | not found | | | 1949-1953 Performances (JS list) | | cool/swing |
| Benny Goodman | | not found | | | Sugar Foot Stomp (JS list) | | swing |
| Tony Martin |  | 1946 (year) | Wikipedia: https://en.wikipedia.org/wiki/To_Each_His_Own_(Jay_Livingston_and_Ray_Evans_song) | Mercury |  |  | vocal pop |
| The Modernaires with Paula Kelly |  | 1946 (year) | same Wikipedia page | Columbia |  |  | vocal group |
| The Ink Spots |  | 1946 (year) | same Wikipedia page | Decca |  |  | vocal group |
| Margie Rayburn |  | 1958 (year) | same Wikipedia page |  |  |  | pop |
| The Platters |  | 1960 (year) | same Wikipedia page |  |  |  | vocal group |
| Marty Robbins |  | 1961 (year) | same Wikipedia page | Just a Little Sentimental |  |  | country/pop |
| Sam Cooke |  | 1965 (album year) | same Wikipedia page | Try a Little Love |  |  | soul |

Dated candidates: 10 (Howard, Freddy Martin, Tony Martin, Modernaires, Ink Spots, Rayburn, Hartman, Platters, Robbins, Cooke; 1946 rows are year-only)

Note on 1000: the Eddy Howard album in the JazzStandards.com list is a Mercury-years compilation, so the Spotify track may be a later re-recording, not the 1946 Majestic record. Check before accepting.

## Spotify matching

Done 2026-11-23 in two runs: the first stopped at the shared daily cap after 35 of 127 query lines, the other 92 lines were run later (search2.txt) and are applied below. Work folder: `.matching/match/981-1000/` (queries.txt, search.txt, unrun.txt = search2.txt = second run). `tracks:verify` flags 4 of 75 recordings; all are justified exceptions (French title of the Trenet and Boyer records, Jimmie's Joys credit, Spotify's placeholder album date for Merrill).

**Change of first recording, 983 Maybe.** George Gershwin's piano solo (Columbia W142932, 1926-11-12) replaces Franklyn Baur (Victor BVE-37119, 1926-12-10) as the first recording. A DAHR search result lists W142932 as issued on Columbia 812-D (coupled with "Someone to watch over me"). The DAHR page itself returned 403 and was not read, so this rests on a search snippet. The Baur/Victor side may be unissued (unverified), and Baur/Rea Brunswick E20842 (1926-11-30) is later than Gershwin and its issue is unconfirmed. Tune `year` (1926) is unchanged.

**Matched** (Spotify album, length):
- 981: Autry 1949 (A Gene Autry Christmas, 3:06, with the Pinafores); Crosby 1950 (That Christmas Feeling, 2:14; date from a DAHR snippet); Dean Martin 1959 (A Winter Romance, 2:15); Ella Fitzgerald 1960 (Ella Wishes You a Swinging Christmas, 2:51; year only, album sessions July 15–16 and Aug 5, 1960); Autry 1957 (The Original, 2:58). Left out: Spike Jones 1950 (3:26 vs 1:22 versions, unclear), Red Foley (album date conflicts), Cadillacs (not jazz), Chipmunks (1960 vs 1962 album), Burl Ives (1964 vs 1965 re-recording unclear).
- 982: Bessie Smith (Classic Sessions Vol. 1, 3:15); Dinah Washington (Ultimate Dinah Washington, 4:55; date is the album's 1958 release year since the article gives two sessions); Shepp/Parlan (Trouble in Mind, 2:42); Terry/McGhee (Backwater Blues live at Sugar Hill, 4:27; AllMusic snippet). Left out: Lonnie Johnson (only 1960 remakes found, 5:07; the 1927 OKeh 8466 date had no readable source), Chris Barber (partly confirmed).
- 983: Gershwin (Gershwin Plays Gershwin 1919–1931, 3:17). Baur and Baur/Rea not on Spotify.
- 984: Gerbeau's song is on Spotify only in French compilations (3:30); nothing shows these are the 1943 record, so none matched.
- 985: Bix and the Wolverines (Bix Beiderbecke and the Wolverines 1924, 2:34).
- 986: Crumit (1920's Popular & Comic Vocals [Recorded 1920-1924], 2:55). 987 Kaye and 988 Gibbs: not found.
- 990: Goodman 1939 (The Essential Benny Goodman, 2:32); Goodman 1954 (B.G. in Hi-Fi, 2:15; year only).
- 991: Wonder (Talking Book, 4:26). 992: Himber (Volume 3, 1934–1935, 2:30). 993 Newley: three candidates (Stop the World cast album, Tony, An Idol on Parade; 2:06–2:08), none certain, so none matched.
- 994: Basie "Harvard Blues" is on Spotify (Swinging the Blues, 3:17) but no readable page states the 1941-11-17 date (discography snippets only), so it was not added.
- 995: Lunceford (Rhythm Is Our Business, 3:14). 996: Jack Jones (Wives and Lovers, 2:29; date is the 1963 release year). 997: Cole (The Very Thought of You, Expanded Edition, 4:29; album recorded May 2, 6 and 8, 1958, so `recorded` is 1958-05; the first-recording date was refined the same way). 998: Basie 1938 (The Complete Decca Recordings, 3:04) and Basie Jam 2 (1976; 10:58). 999: Duchin (Big Band Swing From The '20s & '30s, 3:01, with Lew Sherwood). 1000: Eddy Howard (To Each His Own, 1946, 3:01; the Mercury Years compilation was avoided).

**Doubtful, kept and flagged:** 993 Newley 1961-07-28 (UK release) vs 1962 (Wikipedia); 984 Keely Smith 1956 vs 1957; 986 Stanley 1921-04-21 or 05-16 vs Crumit; 982 Lonnie Johnson 1927 has no readable date source (DAHR OKeh 8466 listing seen only as search snippet) and was not used.

**Second run (search2.txt, the 92 remaining lines)** was applied the same day; nothing is left unrun. Added, with the Spotify album and length:
- 984: Trenet (The Extraordinary Garden, 3:12) and Boyer (Lucienne Boyer 1930-1948, 3:20), both shown as release dates (Wikipedia's months may be release months); Andy Williams (Under Paris Skies, 3:45). Left out: Keely Smith (3:49 album track vs 2:36 single, date 1956/57 unsettled), Cole (live 1960 only), Gloria Lynne, Dearie 1964 (date only from MusicBrainz, no URL), Kitt (only a 2002 compilation).
- 985: Trumbauer (Complete Jazz Series 1927-1928, 3:09), Benson (Chicago Hot Bands, 2:42), Jimmie Joy (Jimmie's Joys, 3:13), Rollini (1934-1938, 2:49), Casa Loma (2:08 to 3:08 candidates; 3:08 single taken), Spanier (1939-1944, 2:44). Left out: Nichols (reissue unclear), Bechet (only a 1954 live version).
- 986: Stanley (1921, year only because DAHR conflicts), Bob Crosby (Vol. 3: 1940, 2:56), Bing Crosby (Blue Skies, 3:19), Ella (Irving Berlin Song Book, 2:29), Kay Starr (Jazz Singer, 2:59). Left out: Ted Lewis (no URL for the DAHR date), De Leath and Krueger (not found).
- 987: Ethel Waters (Jazz Archives 1938-1939, 2:30; DAHR snippet) and Artie Shaw/Forrest (2:49 compilation, less certain). Left out: Wilson/Holiday (no DAHR URL in the notes), Bailey (several candidate lengths), Geraldo (3:24 foxtrot compilations too long for the 78).
- 988: Whiteman (Original Recordings 1921-1927, 2:42) and Tennessee Tooters (Complete 1924-6 Sessions, 2:50); both dates are DAHR snippets. Left out: Golden Gate Orchestra (4:09, too long).
- 989: Sinatra (A Jolly Christmas, 2:48; sessions July 10-17, 1957). Left out: Owen Bradley and the Victor 1914-15 records (not on Spotify).
- 991 to 993: Wonder stays the only 991 entry (Beck, Bogert and Appice is rock and was not added). 992: Andrews Sisters (budget compilation), Dorsey Brothers/Bob Crosby, Hal Kemp/Bob Allen, Doris Day 1950-12-08, Bennett, Dianne Reeves. Left out: Ella (Spotify album date 1958 vs Wikipedia 1959), Day/James (version unclear), Francis, Bullock, Valente. 993: Davis, Williams, Gore, Como, Guaraldi, Brown, Evans (1975-12). Left out: Newley (three candidates), Bassey, Terrasson/Harrell (not found).
- 994: Basie "Harvard Blues" added with year 1941 only (Harvard Magazine); the day 1941-11-17 is not on a readable page.
- 995: Helen Merrill/Gil Evans (Dream of You, 2:55; release year 1957). 996: Sinatra/Basie 1964 and Grant Green 1964-06-12 (Matador CD bonus track, 9:01).
- 997: Sinatra, Como, Mathis, Nilsson, Benson (all year only). Left out: Bennett (album/single date conflict), Ives (1962 vs Spotify 1963), Goulet (1963 TV vs 1964 album), Jenkins, Timmons (not found).
- 999: O'Day, Sinatra 1957, Dearie, Whiting, Ella 1961, Sinatra/Basie, Peggy Lee (all year only). Left out: Hall and Lombardo (DAHR dates without URLs), Cavallaro.
- 1000: Tony Martin, Modernaires, Ink Spots (1946, year only, compilation tracks, less certain), Hartman 1959. Left out: Freddy Martin (undated), Platters, Robbins (not jazz), Rayburn (not found).
- Tunes with no match from either run: none. 989 and 984 have only French/Christmas versions.

## Doubts pass (Nov 2026)

- **#983 Maybe: first recording kept; second source found for the date only.** Gershwin's solo, Columbia W142932, 1926-11-12, issued on Columbia 812-D (coupled with "Someone to Watch Over Me"). Both DAHR pages (matrix and release 812-D, seen in search results; pages return 403) agree. IMSLP's list of Gershwin's recordings independently gives "Maybe, November 1926" as a solo disc (no day, no label). The 812-D issue still rests on DAHR; no non-DAHR source gives the number. Sources added to the data.
- **#994 Harvard Blues: session day found.** DAHR (via the Count Basie talent page) lists Columbia matrix 31768, Count Basie Orchestra with Jimmy Rushing, 1941-11-17 (issued on Okeh 6564); Wikipedia's Don Byas article also says November 17, 1941. `recorded` is now 1941-11-17 and the tune `year` lowered from 1942 to 1941 to match the first recording.
