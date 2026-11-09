# Research notes: first recordings and recording dates (#981–#1000, LIGHT tier)

How Swingster decided, for each tune in this batch, which recording was the first, and where the dates in
[`src/data/songs-981-1000.ts`](../src/data/songs-981-1000.ts) come from. Written in November 2026.

**Status:** Spotify API access is banned, so **no Spotify track has been matched**. Every song has
`recordings: []` marked `// TODO pending Spotify match`. The candidates are in [Pending Spotify match](#pending-spotify-match).

## Method

- None of these 20 tunes has a ClassicJazzStandards.com page (checked against the slug list).
- JazzStandards.com pages are stubs: credits and a few audio samples (the "Listen and Compare" lists).
- Session dates come from Wikipedia song/album articles and UCSB DAHR (found through web search; DAHR
  pages were not fetched directly, so several dates are from search snippets). Other sources are named per song.
- `documented` only when a source says it was the first recording; otherwise `earliest-known`.
- Dates are session dates, never reissue dates. Where only a year or release date is known, the table says so.
- Not checked: earlier 78s for most tunes (light tier), so every `earliest-known` is "earliest found".

## Per-song findings

- **981 Rudolph the Red-Nosed Reindeer** (`earliest-known`): Gene Autry, 1949-06-27 (Columbia 38610, issued September 1949), Wikipedia. Marks adapted the 1939 Montgomery Ward story.
- **982 Back Water Blues** (`earliest-known`): Bessie Smith with James P. Johnson, 1927-02-17, New York (Wikipedia; DAHR Columbia W143491). Written by Smith; Wikipedia ties it to the Nashville flood of Christmas 1926, not the April 1927 Mississippi flood.
- **983 Maybe** (`earliest-known`): Franklyn Baur with two pianos, Victor BVE-37119, 1926-12-10 (DAHR, via the Ira Gershwin DAHR listing). Edgar Fairchild/Ralph Rainger piano-duet medley including "Maybe", 1926-12-13. Gertrude Lawrence/Harold French (London) is dated only 1927. A Victor Arden/Phil Ohman "Maybe" is mentioned in one list but not found in DAHR. Not checked: Lawrence's New York recording.
- **984 I Wish You Love** (`earliest-known`): French original "Que reste-t-il de nos amours ?": Roland Gerbeau, February 1943, then Trenet July 1943 (Wikipedia). English lyric by Albert A. Beach; Keely Smith introduced it (1957 album, Nelson Riddle). MusicBrainz lists a 1956 Smith/Riddle version, so the Smith date is unsettled. The `firstRecording` is the French song under another title.
- **985 Riverboat Shuffle** (`earliest-known`): Bix Beiderbecke and the Wolverines, 1924-05-06, Gennett 5454-A (Wikipedia). JazzStandards.com's year 1939 is the year of the lyric.
- **986 All By Myself** (`earliest-known`): Frank Crumit, Columbia matrix 79807, dated 1921-04-21 via the DAHR listing of Columbia A3415. Ted Lewis Jazz Band: 1921-06-11 (Columbia A3434 listing, matrix 79884). Wikipedia names other 1921 versions (Aileen Stanley, Benny Krueger, Vaughn De Leath, Ben Selvin, Marion Harris) without dates; these could be earlier.
- **987 They Say** (`earliest-known`): Sammy Kaye/Tommy Ryan, Victor BS-027918, 1938-10-14 (DAHR Victor 26075 listing, Bolig files). Wikipedia says 1939 for Kaye; DAHR's release date of 1938-10-26 contradicts that. Teddy Wilson/Billie Holiday and Ethel Waters/Edward Mallory both 1938-11-09; Artie Shaw/Helen Forrest 1938-12-19.
- **988 Charleston** (`earliest-known`): Arthur Gibbs and His Gang, Victor B-28729, 1923-10-10 (DAHR). Forum posts call it first (not authoritative). JazzStandards.com's year 1920 is wrong or refers to something else: the song is from Runnin' Wild (1923). Rank/year kept as in the batch list.
- **989 It Came Upon a Midnight Clear** (`null`): a hymn; no source gives a dated recording.
- **990 Let's Dance** (`earliest-known`): Benny Goodman, Columbia, 1939-10-24 (Wikipedia). Wikipedia lists broadcast recordings "1934–35 ff." without dates, which may be earlier.
- **991 Superstition** (`earliest-known`): Stevie Wonder, summer 1972, Electric Lady Studios (Wikipedia); single released 1972-10-24. Jeff Beck's version released March 1973.
- **992 Lullaby of Broadway** (`earliest-known`): Richard Himber/Joey Nash, RCA Victor 24868-A, 1935-02-11 (Wikipedia). Wini Shaw's film recording has no session date (issued 1976).
- **993 What Kind of Fool Am I?** (`earliest-known`): Anthony Newley, Decca F 11376, UK release 1961-07-28; session date not found, so `recorded` is "1961".
- **994 Harvard Blues** (`earliest-known`): Count Basie with Jimmy Rushing, Okeh 6564, 1941-11-17, New York (discography listings seen only as search snippets). Harvard Magazine and Wikipedia (Jimmy Rushing) for background.
- **995 Dream of You** (`documented`): Jimmie Lunceford, Decca 38915, 1934-10-29 (DAHR). Wikipedia's 1934-songs listing says "first recorded by Jimmie Lunceford". Composer credit varies (Moran vs. Morgan).
- **996 Wives and Lovers** (`earliest-known`): Jack Jones, Kapp, 1963 (released September 1963); session date not found.
- **997 This Is All I Ask** (`earliest-known`): Nat King Cole, 1958, The Very Thought of You (release date 1958-11-01 per Wikipedia); session date not found.
- **998 Doggin' Around** (`earliest-known`): Count Basie, Decca 63920, 1938-06-06 (DAHR; Mosaic discography). The Jones-Smith Inc. session (1936-11-09) is a different session and did not include this tune as far as the sources show.
- **999 I Won't Dance** (`earliest-known`): Eddy Duchin/Lew Sherwood, Victor BVE-83975, 1935-02-15 (DAHR). George Hall 1935-03-05 (Victor BS-88773); Guy Lombardo 1935-03-15 (Decca DLA 143). The 1934 London version and Astaire's film soundtrack have no known recording date.
- **1000 To Each His Own** (`earliest-known`): Eddy Howard, Majestic 7188, 1946-04-16 (Wikipedia; released June 1946).

Counts: documented 1, earliest-known 18, null 1.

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

### 982. Back Water Blues
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Bessie Smith **(first)** | James P. Johnson, piano | 1927-02-17 | Wikipedia; DAHR W143491 | Columbia, 1927 | | | classic blues |
| Lonnie Johnson | | 1960-04-05 (album Blues & Ballads, Van Gelder Studio) | search result (highresaudio listing) | | Blues & Ballads | | blues/guitar |
| Lonnie Johnson, first version | | 1927 (OKeh W80831, release listing 1927-05-03; session date not found) | DAHR | OKeh 8466 | | | classic blues |
| Chris Barber | | about 1961 (cover list, partly confirmed) | cover-list site | | 40 Years Jubilee | | trad jazz |
| Dinah Washington | | not found | | | Ultimate Dinah Washington (JS list) | | vocal blues |

### 983. Maybe
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Franklyn Baur **(first)** | two pianos | 1926-12-10 | DAHR (Ira Gershwin listing) | Victor BVE-37119 | | | pop vocal |
| Gertrude Lawrence and Harold French | His Majesty's Theatre Orchestra | 1927 (year only) | castalbums.org listing | | | | show cast |
| Ella Fitzgerald | | not found | | | (JS list gives no album) | | vocal jazz |
| Dick Haymes with Harry James | | not found | | | How High The Moon (JS list) | | swing vocal |

### 984. I Wish You Love
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Roland Gerbeau **(first, as the French song)** | | 1943-02 (release month) | Wikipedia | | | | French chanson |
| Keely Smith | Nelson Riddle, arr./cond. | 1956 (MusicBrainz) / album 1957; unsettled | MusicBrainz; Wikipedia | Capitol, I Wish You Love | Great Ladies Of Song / Spotlight On Keely Smith (JS list) | about 2:36 | vocal pop/jazz |
| Nat King Cole | | 1960-01-14 (MusicBrainz, labeled "cover and live"; partly confirmed) | MusicBrainz | | The Very Best Of Nat King Cole (JS list) | | vocal jazz |
| Gloria Lynne | | 1963 | Wikipedia (Everest) | Everest | | | soul/vocal jazz |
| Blossom Dearie | | 1964-02-13 to 1964-02-15 | MusicBrainz | | May I Come In? (JS list) | | vocal jazz |

### 985. Riverboat Shuffle
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Bix Beiderbecke and the Wolverines **(first)** | | 1924-05-06 | Wikipedia | Gennett 5454-A | | | early jazz |
| Frank Trumbauer and His Orchestra (Bix Beiderbecke) | | 1927 (month not found) | Wikipedia | Okeh 40822 | Bix Beiderbecke, Volume I: Singin' The Blues (JS list) | | early jazz |
| Red Nichols and His Five Pennies | | 1927 (re-issued 1950 by Capitol) | Wikipedia | | | | early jazz |
| Muggsy Spanier Ragtime Band | | 1939 (year only) | Wikipedia | | 1939-1944 (JS list) | | Dixieland |
| Sidney Bechet with Claude Luter | | 1949 (year only) | Wikipedia | | | | New Orleans revival |

### 986. All By Myself — `earliest-known` (confirmed in sweep)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Frank Crumit **(first)** | | 1921-04-21 | DAHR (Columbia A3415 listing) | Columbia, matrix 79807 | | | pop vocal |
| Ted Lewis Jazz Band | | 1921-06-11 | DAHR (Columbia A3434 listing) | Columbia matrix 79884 | | | early jazz dance band |
| Bob Crosby's Bobcats | Marion Mann, vocal | 1940-02-06 | Wikipedia | | | | swing/Dixieland |
| Gene Krupa and His Orchestra | | not found (JS album titled 1946 Vol. III) | | | Hop, Skip & Jump 1946-Vol.III | | swing |
| Ella Fitzgerald | | 1958 (year only) | Wikipedia | | | | vocal jazz |
- **Sweep:** confirmed. DAHR (search snippets): Aileen Stanley Victor B-25174 is listed under 1921-04-21 on DAHR’s date page but 5/16/1921 elsewhere, so at best a tie with Crumit; Vaughn De Leath OKeh S-7918 May 1921; Ted Lewis Columbia 79884 1921-06-11; Benny Krueger Brunswick 6108 about July 1921. Nothing dated earlier than Crumit’s 1921-04-21; entry left as is.

### 987. They Say — `earliest-known` (confirmed in sweep)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Sammy Kaye (Tommy Ryan) **(first)** | | 1938-10-14 (Wikipedia says 1939; partly confirmed) | DAHR Victor 26075 listing | Victor 26075, 1938-10-26 | | | sweet band |
| Teddy Wilson and His Orchestra (Billie Holiday) | arr. Benny Carter (Wikipedia) | 1938-11-09 | DAHR | Brunswick B23690 | The Complete Billie Holiday On Verve (JS list lists a Verve set; the original is Brunswick) | | swing vocal |
| Artie Shaw (Helen Forrest) | | 1938-12-19 | DAHR (Victor BS-030733) | Bluebird B-10075 | | | swing |
| Mildred Bailey | | 1938 (year only) | Wikipedia | | | | swing vocal |
- **Sweep:** confirmed. DAHR (search snippets) again gives Sammy Kaye / Tommy Ryan, Victor BS-027918, 1938-10-14; Edward Mallory with Ethel Waters (Victor BS-028389) and Teddy Wilson with Billie Holiday both 1938-11-09; Artie Shaw 1938-12-19. Wikipedia’s 1939 for Kaye is a release/chart year. Entry left as is.

### 988. Charleston
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Arthur Gibbs and His Gang **(first)** | | 1923-10-10 | DAHR B-28729 | Victor 19165, 1923-11-23 | | | early jazz dance band |
| The Golden Gate Orchestra | | 1925 (year only) | Wikipedia | | | | early jazz |
| Chubby Checker | | 1961 (year only) | Wikipedia | | | | rock and roll (not jazz) |
| James P. Johnson | | not found | | | Carolina Shout (JS list) | | stride piano |
| Paul Whiteman | | not found | | | Paul Whiteman - King of Jazz 1920-1927 (JS list) | | dance band |

### 989. It Came Upon a Midnight Clear — `earliest-known` (changed in sweep: was null)
No dated recordings found; all dates blank.
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Frank Sinatra | | | | | A Jolly Christmas From Frank Sinatra (JS list) | | vocal pop |
| Ella Fitzgerald | | | | | Ella Fitzgerald's Christmas (JS list) | | vocal jazz |
| Billy Harper | | | | | A Jazz Christmas (JS list) | | post-bop |
| Jack Wilkins | | | | | Christmas Jazz Guitar (JS list) | | guitar jazz |
- **Sweep:** was null. DAHR (search snippets): Victor Oratorio Chorus, Victor C-15262, 1914-10-07, Camden, issued Victor 35412 / Gramophone 04609; Edison Carol Singers matrix 4133, 1915-09-21 (Edison 50303, Blue Amberol 2769); Victor Orchestra B-16681, 1915-10-20; Criterion Quartet Columbia 81178, 1923. No earlier cylinder found. Set to `earliest-known`. Sources: https://adp.library.ucsb.edu/index.php/matrix/refer/700000254 , https://adp.library.ucsb.edu/index.php/matrix/refer/2000151647

### 990. Let's Dance
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Benny Goodman **(first, earliest dated)** | | 1939-10-24 | Wikipedia | Columbia, 1939 | The Essential Benny Goodman (JS list) | | swing |
| Les Brown | | not found | | | Jogging Jazz: Big Band Workout (JS list) | | big band |
| Johnny Morgan and His Orchestra | | not found | | | Dancing In The Dark (JS list) | | dance band |

### 991. Superstition
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Stevie Wonder **(first)** | Steve Madaio, tpt; Trevor Lawrence, ts | summer 1972 | Wikipedia | Tamla/Motown single 1972-10-24; Talking Book | Talking Book | | funk/soul |
| Beck, Bogert and Appice | | not found (album released March 1973) | Wikipedia | | | | rock/fusion |
| Mel Tormé | live | not found | | | Live At The Maisonette (JS list) | | vocal jazz |

### 992. Lullaby of Broadway
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Richard Himber (Joey Nash) **(first, earliest dated)** | | 1935-02-11 | Wikipedia | RCA Victor 24868-A | | | dance band |
| Andrews Sisters | | 1944-08-24 | Wikipedia | Decca | | | vocal swing |
| Doris Day with Harry James | | 1950-12-28 | Wikipedia | | Young Man With A Horn (JS list) | | swing vocal |
| Ella Fitzgerald | | 1959 (year only) | Wikipedia | Verve | Sings Sweet Songs for Swingers (JS list) | | vocal jazz |
| Dianne Reeves | | 2003 (year only) | Wikipedia | | A Little Moonlight (JS list) | | contemporary vocal jazz |

### 993. What Kind of Fool Am I?
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Anthony Newley **(first, earliest found)** | | 1961 (session date not found) | Wikipedia; Decca F 11376 released 1961-07-28 | Decca | | | show vocal |
| Sammy Davis Jr. | | 1962 (year only) | Wikipedia | Reprise | | | vocal pop |
| Vince Guaraldi | | 1964 (year only) | Wikipedia | | The Latin Side of Vince Guaraldi | | Latin jazz |
| Bill Evans | | 1975-12 | Wikipedia | released 1977 | Alone (Again) | | solo piano |
| Sarah Vaughan | | not found | | | Nice Work If You Can Get It (JS list) | | vocal jazz |

### 994. Harvard Blues
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Count Basie (Jimmy Rushing) **(first, earliest found)** | Don Byas, ts (Wikipedia) | 1941-11-17 | discography listings (search snippet) | Okeh 6564 | | | swing |
| Don Byas | | not found | | | Tenor Giant (JS list) | | swing/bop |
| Jimmy Rushing with Humphrey Lyttelton Big Band | | not found | | | The Humphrey Lyttelton Big Band with Jimmy Rushing (JS list) | | mainstream |

### 995. Dream of You
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Jimmie Lunceford **(first)** | Sy Oliver, tpt/vocal | 1934-10-29 | DAHR | Decca 453 (the matrix 38915 side; confirm) | | | swing |
| Django Reinhardt | | not found (Rome, 1949/1950 per JS album title) | | | Django In Rome 1949/1950 - CD B | | gypsy jazz |
| Helen Merrill | | not found | | | Dream Of You (JS list) | | vocal jazz |
| Jo Stafford | | not found | | | Jo + Jazz (JS list) | | vocal jazz |
| Scott Hamilton | | not found | | | The Red Door (JS list) | | mainstream |

### 996. Wives and Lovers
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Jack Jones **(first, earliest found)** | Pete King, cond. | 1963 (session date not found) | Wikipedia | Kapp, Sept 1963 | | | vocal pop |
| Frank Sinatra with Count Basie | Quincy Jones, producer | 1964 (year only) | Wikipedia | Reprise | It Might as Well Be Swing | | big band vocal |
| Grant Green | | not found | | | Matador (JS list) | | soul jazz |
| Wes Montgomery | | not found | | | Tequila (JS list) | | guitar jazz |
| Julie London | | not found | | | The Very Best Of Julie London (JS list) | | vocal pop |

### 997. This Is All I Ask
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Nat King Cole **(first)** | | 1958 (session date not found) | Wikipedia | The Very Thought of You, 1958-11-01 | The Very Thought Of You | | vocal jazz |
| Tony Bennett | | 1960 (album Alone Together; one source says 1963-04-26 for a single; unsettled) | Wikipedia; search result | | | | vocal jazz |
| Frank Sinatra | Gordon Jenkins, arr. | 1965 (year only) | Wikipedia | September of My Years | | | vocal pop |
| Bobby Timmons | Johnny Lytle | 1964 (year only) | Wikipedia | | | | soul jazz |
| George Benson | | 1989 (year only) | Wikipedia | Tenderly | | | contemporary |

### 998. Doggin' Around
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Count Basie **(first, earliest found)** | Herschel Evans, ts (composer) | 1938-06-06 | DAHR; Mosaic discography | Decca | | | swing |
| Buddy Tate and Abdullah Ibrahim | | not found | | | Buddy Tate Meets Abdullah Ibrahim (JS list) | | mainstream/modern |

### 999. I Won't Dance
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Eddy Duchin (Lew Sherwood) **(first, earliest found)** | | 1935-02-15 | DAHR BVE-83975 | Victor 24871 | | | dance band |
| George Hall (Loretta Lee, Sonny Schuyler) | Hotel Taft Orchestra | 1935-03-05 | DAHR BS-88773 | Victor | | | dance band |
| Guy Lombardo | | 1935-03-15 | DAHR (Decca DLA 143) | Decca | | | sweet band |
| Anita O'Day | | 1956 (year only) | Wikipedia | Pick Yourself Up with Anita O'Day | Pick Yourself Up | | cool/vocal |
| Frank Sinatra | | 1957 (year only) | Wikipedia | A Swingin' Affair! | A Swingin' Affair! | | swing vocal |

### 1000. To Each His Own
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Eddy Howard **(first, earliest found)** | | 1946-04-16 | Wikipedia | Majestic 7188, June 1946 | The Best Of The Mercury Years (JS list; a later Mercury recording?) | | pop dance band |
| Freddy Martin (Stuart Wade) | | 1946 (DAHR matrix D6VB-2071, no session date shown) | DAHR | Victor | | | dance band |
| Johnny Hartman | | 1959 (year only) | Wikipedia | And I Thought About You | And I Thought About You | | vocal jazz |
| Claude Thornhill | | not found | | | 1949-1953 Performances (JS list) | | cool/swing |
| Benny Goodman | | not found | | | Sugar Foot Stomp (JS list) | | swing |

Note on 1000: the Eddy Howard album in the JazzStandards.com list is a Mercury-years compilation, so the Spotify track may be a later re-recording, not the 1946 Majestic record. Check before accepting.
