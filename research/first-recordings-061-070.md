# Research notes: first recordings and recording dates (#61–#70)

These notes record how Swingster decides, for each tune, which recording was the **first**, and
how the recording dates in [`src/data/songs-061-070.ts`](../src/data/songs-061-070.ts) were chosen.
They were written in November 2026.

## Method

**Sources, in order of reliance**

| Source | Used for | Notes |
|---|---|---|
| [JazzStandards.com](https://www.jazzstandards.com/compositions/index.htm) song pages | Song history, origin, "Recommendations for This Tune" | Names introducers and chart hits; rarely gives session dates. |
| [ClassicJazzStandards.com](https://www.classicjazzstandards.com/songs/songs-alphabetical-order/) (CJS) song pages | Dated recording lists (YYYY.MM.DD); sometimes states the first recording outright | The main source for session dates. Has no page for Angel Eyes. |
| Wikipedia song and album articles | First recordings (The Nearness of You), session dates for albums | |
| Web search results (discographies, 45worlds, NPR, patsyclinediscography.com) | Cross-checks for Angel Eyes, The Nearness of You, If I Had You | The UCSB DAHR site returned HTTP 403 to direct fetches, so it was only seen through search snippets. |
| SecondHandSongs | Not used | Behind a bot check. |

**What the certainty labels mean** (field `firstRecording.certainty`)

- `documented`: a source explicitly says this is the first recording. (A source saying only that the
  performer "introduced" the song on record is not enough; those are `earliest-known`.)
- `earliest-known`: no source says so explicitly; this is the earliest dated recording we found.

**Rules**

- Dates are **recording session** dates, never Spotify `release_date` values.
- When sources disagree, the date is shortened to what they agree on, and the note explains why.
- Stage or film premieres don't count as recordings; a later-issued soundtrack recording does.

**Spotify status.** The shared Spotify app was banned from search for about 23 hours
(`RATE LIMITED: Spotify asked to wait 82059s`) on the very first search call of this batch, so
**no track was matched**. Every song in the `.ts` file has an empty `recordings` list and a
`// TODO pending Spotify match` comment. The researched candidates are listed under
[Pending Spotify match](#pending-spotify-match) below.

## Per-song findings

### 61. I Got It Bad (and That Ain't Good) — `earliest-known`
- **Earliest:** Duke Ellington and His Famous Orchestra (Ivie Anderson, vocal), **1941-06-26**,
  Victor 27531, two weeks before *Jump for Joy* opened on 1941-07-10.
- CJS gives the date and says Ellington recorded it "little time before" the premiere; Wikipedia
  names Anderson as introducer and the Victor single. Neither says "first recording", hence
  `earliest-known`. JazzStandards.com dates the Ellington record "October 1941" — that is when it
  charted (CJS: chart entry 1941-10-11), not the session.
- Next: Ella Fitzgerald 1941-07-31; Benny Goodman (Peggy Lee) 1941-10-02.

### 62. Skylark — `earliest-known`
- **Earliest:** Gene Krupa and His Orchestra (Anita O'Day, vocal; Roy Eldridge), **1941-11-25**.
- CJS dates it; JazzStandards.com mentions it as a 1941 recording. Wikipedia lists Harry James
  "1941" as its earliest entry, but CJS dates the James session 1942-01-29, so Krupa remains the
  earliest dated.
- The 1942 chart versions (CJS): Glenn Miller 1942-01-08, Bing Crosby 1942-01-24, Harry James
  1942-01-29, Dinah Shore 1942-02-10 (Wikipedia agrees on Shore).

### 63. Over the Rainbow — `earliest-known`
- **Earliest:** Judy Garland's soundtrack recording for *The Wizard of Oz*, **1938-10-07**, MGM
  (Murray Cutter arrangement) — Wikipedia.
- The song was written for the film, so this is almost certainly the first recording, but no source
  says so explicitly, hence `earliest-known`.
- First commercial record: Glenn Miller (Ray Eberle), 1939-07-12 (CJS). Garland's Decca record:
  CJS 1939-07-28, Wikipedia "July 28–29, 1939" → `1939-07`.

### 64. The Nearness of You — `documented` (date: year only)
- **First:** Chick Bullock and His Orchestra (Vocalion), **1940**.
- Wikipedia: the song "was first recorded by Chick Bullock and his Orchestra on Vocalion". No
  date given. A discography listing seen in search results dates it 1940-04-26 (coupled with
  "Fools Rush In"); a reader comment on udiscovermusic says March 1940. Unresolved, so `1940`.
- Glenn Miller (Ray Eberle), 1940-04-28 (CJS, Wikipedia, DAHR date listing) was the first hit.
- Our read of JazzStandards.com associated Sarah Vaughan's 1949 recording (which includes the rarely
  sung verse) with a "first"; it is clearly not the first recording of the song, since Bullock and
  Miller recorded it in 1940. It may be the first recording to include the verse (unverified).

### 65. If I Had You — `documented`
- **First:** Fred Elizalde and His Music (Al Bowlly, vocal), **1928-11-21**, London, Brunswick.
- CJS: "The first recording of 'If I Had You' was made by the British singer Al Bowlly". CJS and
  Wikipedia's [Al Bowlly discography](https://en.wikipedia.org/wiki/Al_Bowlly_discography) give
  c. 1928-11-21; DAHR (via search snippet) gives "November 1928" for the Brunswick issue (BB146-1).
- Rudy Vallée followed 1929-01-10 (CJS).

### 66. (I Don't Stand A) Ghost of a Chance — `earliest-known` (changed in review: "introduced" is not an explicit first-recording claim)
- **First:** Bing Crosby with Lennie Hayton and the Brunswick Studio Orchestra, **1932-10-14**,
  New York (Brunswick 6454, B-side of "Just an Echo in the Valley").
- JazzStandards.com: Crosby "introduced" the song with his Brunswick record (it says "1933", which
  is the chart year). CJS and Wikipedia give the session date 1932-10-14.

### 67. Angel Eyes — `documented` (date: year uncertain)
- **First:** Herb Jeffries with Buddy Baker and His Orchestra (Exclusive label), **1947**.
- JazzStandards.com reports Matt Dennis saying Jeffries recorded it first; several web sources
  agree. 45worlds and originals.be date the Exclusive 78 to 1947 (45worlds: September 1947); DAHR
  (search snippet, Exclusive EX-1116) gives 12/31/1949, which looks like a placeholder date. The
  1947 year is used with a note; it is not fully settled.
- No CJS page exists. Next dated: Ella Fitzgerald with Sy Oliver, 1952-06-26 (JazzStandards.com).

### 68. Out of Nowhere — `earliest-known` (changed in review: "introduced" is not an explicit first-recording claim)
- **First:** Bing Crosby (Brunswick Studio Orchestra), **1931-03-30**, Los Angeles.
- JazzStandards.com: Crosby "introduced 'Out of Nowhere' on the Brunswick label" (April 1931 — the
  release/chart month). CJS gives the session date. *Dude Ranch* premiered 1931-05-16.
- Leo Reisman (Frank Munn) followed 1931-04-07.

### 69. Lover Come Back to Me — `earliest-known`
- **Earliest:** Arden–Ohman Orchestra (The Revelers, vocal), Victor, **1928-10-25** (CJS).
- Neither JazzStandards.com nor Wikipedia names a first recording; Wikipedia lists the Arden–Ohman
  record first, under 1929 (its chart year). Paul Whiteman 1929-02-07 and Rudy Vallée 1929-02-12
  followed (CJS).

### 70. Darn That Dream — `earliest-known`
- **Earliest:** Benny Goodman and His Orchestra (Mildred Bailey, vocal), **1939-11-22** (CJS), a
  week before the show opened.
- No source names a first recording. Tommy Dorsey (Anita Boyer) 1939-11-24; Blue Barron
  1939-12-01 (CJS).

## Date decisions where sources disagree

| Recording | Date used | Why |
|---|---|---|
| Chick Bullock, "The Nearness of You" | `1940` | Undated in Wikipedia; one listing says 1940-04-26, a comment says March 1940. |
| Herb Jeffries, "Angel Eyes" | `1947` | Record listings say 1947; DAHR says 1949 (likely a placeholder). |
| Judy Garland, "Over the Rainbow" (Decca) | `1939-07` | CJS 07-28; Wikipedia July 28–29. |
| Thelonious Monk, *Thelonious Himself* | `1957-04` | Album recorded April 12 and 16, 1957; CJS gives 04-12 for "Ghost of a Chance". Same policy as batch 001–020. |
| Frank Sinatra, "Angel Eyes" | `1958-05-29` | NPR and Sinatra session listings; a May 5, 1958 alternate take exists (bonus track on the 60th-anniversary edition) — make sure the album take is used. |
| Mark Murphy, *Rah* | `1961` (Sept–Oct) | Wikipedia gives only "September and October 1961"; no per-track date → `1961`. |
| MJQ, *Fontessa* | `1956` | Recorded January 22 and February 14, 1956; no per-track date found → `1956`. |

## Pending Spotify match

None of these has a Spotify ID yet. Lengths are **expected** ranges (78-era sides 2:20–3:40; LP
tracks estimated), meant to help reject remakes and live versions. "Spotify album" is where the
track most likely appears. Abbreviation: CJS(x) = `https://www.classicjazzstandards.com/songs/x/`.

### 61. I Got It Bad (and That Ain't Good)
| Performer | Personnel | Session | Source | Original release | Likely Spotify album | Length |
|---|---|---|---|---|---|---|
| Duke Ellington and His Famous Orchestra (**first**) | Ivie Anderson, voc; Johnny Hodges | 1941-06-26, Hollywood | CJS(i-got-it-bad-and-that-ain-t-good) | Victor 27531 | *Never No Lament: The Blanton–Webster Band* (RCA) | 3:00–3:30 |
| Benny Goodman and His Orchestra | Peggy Lee, voc; Cootie Williams | 1941-10-02 | CJS(i-got-it-bad-and-that-ain-t-good) | Okeh 78 | Goodman Columbia/Okeh compilations; Peggy Lee early compilations | 2:40–3:20 |
| Thelonious Monk Trio | Oscar Pettiford, Kenny Clarke | 1955-07-21 | CJS(i-got-it-bad-and-that-ain-t-good) | *Thelonious Monk Plays Duke Ellington* (Riverside) | same | 5:00–6:30 |
| Ella Fitzgerald with Duke Ellington Orchestra | Johnny Hodges | 1957-06-25 | CJS(i-got-it-bad-and-that-ain-t-good) | *Ella Fitzgerald Sings the Duke Ellington Song Book* (Verve) | same | 3:30–4:30 |
| Etta Jones | Lem Winchester, Richard Wyands, George Duvivier, Roy Haynes | 1960-09-16 | CJS(i-got-it-bad-and-that-ain-t-good) | *Hollar!* (Prestige) | same | 3:00–4:30 |
| Benny Goodman Quartet | Lionel Hampton, Teddy Wilson, Gene Krupa | 1963-02-14 | CJS(i-got-it-bad-and-that-ain-t-good) | *Together Again!* (RCA Victor) | same | 3:30–5:00 |
| McCoy Tyner Trio | Jimmy Garrison, Elvin Jones | 1964-12-02 | CJS(i-got-it-bad-and-that-ain-t-good) | *McCoy Tyner Plays Ellington* (Impulse!) | same | 5:00–6:30 |
| Shirley Horn | Charles Ables, Steve Williams | 1987-05-12 | CJS(i-got-it-bad-and-that-ain-t-good) | *I Thought About You* (Verve, live) | same | 4:00–7:00 |
| Keith Jarrett (solo piano) | — | 1998, Cavelight Studio, NJ | [Wikipedia](https://en.wikipedia.org/wiki/The_Melody_at_Night,_with_You), CJS | *The Melody at Night, with You* (ECM) | same | 6:00–7:30 |

### 62. Skylark
| Performer | Personnel | Session | Source | Original release | Likely Spotify album | Length |
|---|---|---|---|---|---|---|
| Gene Krupa and His Orchestra (**first**) | Anita O'Day, voc; Roy Eldridge | 1941-11-25 | CJS(skylark) | Okeh 78 | *Uptown* (Columbia/Sony) or O'Day/Krupa compilations | 2:40–3:20 |
| Glenn Miller and His Orchestra | Ray Eberle, voc | 1942-01-08 | CJS(skylark) | Bluebird 78 | Miller RCA compilations | 2:50–3:30 |
| Harry James and His Orchestra | Helen Forrest, voc | 1942-01-29 | CJS(skylark) | Columbia 78 | James/Forrest compilations | 2:50–3:30 |
| Dinah Shore | Rosario Bourdon Orchestra | 1942-02-10 | CJS(skylark), [Wikipedia](https://en.wikipedia.org/wiki/Skylark_(song)) | Bluebird 78 | Shore compilations | 2:50–3:30 |
| Hoagy Carmichael | Art Pepper, Jimmy Rowles; Johnny Mandel, dir | 1956-09-13 | CJS(skylark) | *Hoagy Sings Carmichael* (Pacific Jazz) | same | 3:00–4:00 |
| Carmen McRae | Ben Webster; Ralph Burns, dir | 1958-08-04 | CJS(skylark) | *Birds of a Feather* (Decca) | same | 3:00–4:00 |
| Art Blakey and the Jazz Messengers | Freddie Hubbard, Curtis Fuller, Wayne Shorter, Cedar Walton, Reggie Workman | 1962-10-24 | CJS(skylark) | *Caravan* (Riverside) | same | 5:00–6:30 |
| Sonny Rollins Quartet | George Cables, Bob Cranshaw, David Lee | 1972-07 | CJS(skylark) | *Next Album* (Milestone) | same | 9:00–11:30 |
| Paul Desmond | Bob James, Gábor Szabó, Gene Bertoncini, Ron Carter, Jack DeJohnette | 1973-12-04 | CJS(skylark) | *Skylark* (CTI) | same | 6:00–8:00 |
| Stan Getz & Jimmy Rowles | — | 1975-10 | CJS(skylark) | *The Peacocks* (Columbia) | same | 3:00–6:00 |
| Cassandra Wilson | Gib Wharton, Lonnie Plaxico, Dougie Bowne | 1995 | CJS(skylark) | *New Moon Daughter* (Blue Note) | same | 4:00–6:00 |

### 63. Over the Rainbow
| Performer | Personnel | Session | Source | Original release | Likely Spotify album | Length |
|---|---|---|---|---|---|---|
| Judy Garland, film soundtrack (**first**) | MGM orchestra, Murray Cutter arr. | 1938-10-07 | [Wikipedia](https://en.wikipedia.org/wiki/Over_the_Rainbow) | *The Wizard of Oz* soundtrack (issued later) | *The Wizard of Oz (Original Motion Picture Soundtrack)* (Rhino/WaterTower) — pick the film take, not the Decca single | 2:00–2:50 |
| Glenn Miller and His Orchestra | Ray Eberle, voc | 1939-07-12 | CJS(over-the-rainbow) | Bluebird 78 | Miller RCA compilations | 3:00–3:30 |
| Bob Crosby and His Orchestra | Teddy Grace, voc | 1939-07-24 | CJS(over-the-rainbow) | Decca 78 | Bob Crosby compilations | 2:50–3:20 |
| Judy Garland (Decca) | Victor Young Orchestra | 1939-07 | CJS, Wikipedia | Decca 2672 | Garland Decca compilations | 2:40–3:10 |
| Bud Powell Trio | Curly Russell, Max Roach | 1951-05-01 | CJS(over-the-rainbow) | Blue Note | *The Amazing Bud Powell, Vol. 1* | 2:30–3:30 |
| Stan Kenton Orchestra | | 1953-01-28 | CJS(over-the-rainbow) | Capitol | *Sketches on Standards* | 2:30–3:30 |
| Aretha Franklin | Tyree Glenn, Ray Bryant | 1960-08-01 | CJS(over-the-rainbow) | *Aretha* (Columbia, 1961) | *Aretha* / *The Great Aretha Franklin: The First 12 Sides* | 3:00–4:00 |
| Ella Fitzgerald | Billy May Orchestra | 1961-01-15 | CJS(over-the-rainbow) | *Ella Fitzgerald Sings the Harold Arlen Song Book* (Verve) | same | 4:00–5:30 (with verse) |
| Chet Baker Sextet | Bobby Jaspar, René Thomas, Daniel Humair | 1962-01-05 | CJS(over-the-rainbow) | *Chet Is Back!* (RCA Italiana) | same | 4:00–6:00 |
| Ben Webster Quartet | Hank Jones, Richard Davis, Osie Johnson | 1964-03-11 | CJS(over-the-rainbow) | *See You at the Fair* (Impulse!) | same | 4:00–6:00 |
| Art Pepper Quartet | George Cables, George Mraz, Elvin Jones | 1977-07-28, Village Vanguard | CJS(over-the-rainbow) | *More for Les at the Village Vanguard* (Contemporary) | same | 8:00–12:00 |
| Mary Lou Williams (solo) | — | 1978-07-16, Montreux | CJS(over-the-rainbow) | *Solo Recital (Montreux 1978)* (Pablo) | same | 3:00–6:00 |
| Eva Cassidy | (with Chuck Brown sessions) | 1992 | CJS(over-the-rainbow), Wikipedia | *The Other Side* (1992) | same | 4:30–5:30 |
| Keith Jarrett (solo) | — | 1995-02-13, La Scala, Milan | CJS(over-the-rainbow) | *La Scala* (ECM) | same | 4:00–6:00 |
| Jane Monheit | Ed Shearmur, dir | 2004-05-10 | CJS(over-the-rainbow) | *Taking a Chance on Love* (Sony) | same | 4:00–6:00 |

### 64. The Nearness of You
| Performer | Personnel | Session | Source | Original release | Likely Spotify album | Length |
|---|---|---|---|---|---|---|
| Chick Bullock and His Orchestra (**first**) | | 1940 | [Wikipedia](https://en.wikipedia.org/wiki/The_Nearness_of_You) | Vocalion 78 | Probably not on Spotify | 2:40–3:20 |
| Glenn Miller and His Orchestra | Ray Eberle, voc | 1940-04-28 | CJS(the-nearness-of-you), Wikipedia | Bluebird 78 | Miller RCA compilations | 3:00–3:30 |
| Sarah Vaughan | Joe Lippman Orchestra | 1949-12-21 | CJS(the-nearness-of-you) | Columbia 78 | Vaughan Columbia compilations | 2:40–3:30 |
| Gerry Mulligan Quartet | Chet Baker, Carson Smith, Larry Bunker | 1953-04-30 | CJS(the-nearness-of-you) | Pacific Jazz | *The Original Quartet with Chet Baker* (Blue Note) — check it is not the 1954 Paris live version | 3:00–4:00 |
| Lionel Hampton Quartet | Oscar Peterson, Ray Brown, Buddy Rich | 1953-09-02 | CJS(the-nearness-of-you) | Clef | Hampton–Peterson Clef/Verve sets | 4:00–7:00 |
| Ella Fitzgerald & Louis Armstrong | Oscar Peterson, Herb Ellis, Ray Brown, Buddy Rich | 1956-08-16 | CJS(the-nearness-of-you) | *Ella and Louis* (Verve) | same | 5:30–6:00 |
| Helen Merrill | Bill Evans, Bobby Jaspar, Oscar Pettiford, Jo Jones | 1958-02-21 | CJS(the-nearness-of-you) | *The Nearness of You* (EmArcy) | same | 3:00–4:30 |
| George Shearing Quintet with Nancy Wilson | | 1960-07-06 | CJS(the-nearness-of-you) | *The Swingin's Mutual!* (Capitol) | same | 2:30–3:30 |
| Branford Marsalis Trio | Milt Hinton, Jeff Watts | 1988-01-03 | CJS(the-nearness-of-you) | *Trio Jeepy* (Columbia) | same | 4:00–7:00 |
| Roy Hargrove | Ron Blake, Stephen Scott, David "Fathead" Newman | 1995-01 | CJS(the-nearness-of-you) | *Family* (Verve) | same | 5:00–8:00 |
| Bill Charlap Trio | Peter Washington, Kenny Washington | 2001-09 | CJS(the-nearness-of-you) | *Stardust* (Blue Note) | same | 4:00–7:00 |

Not proposed: Norah Jones (*Come Away with Me* was recorded between 2000-09-20 and 2001-12;
CJS says 2002; no track date).

### 65. If I Had You
| Performer | Personnel | Session | Source | Original release | Likely Spotify album | Length |
|---|---|---|---|---|---|---|
| Fred Elizalde and His Music (**first**) | Al Bowlly, voc | 1928-11-21, London | CJS(if-i-had-you), [Wikipedia](https://en.wikipedia.org/wiki/Al_Bowlly_discography) | Brunswick 3948 | Al Bowlly / Elizalde compilations | 2:50–3:30 |
| Rudy Vallée & His Connecticut Yankees | | 1929-01-10 | CJS(if-i-had-you) | Victor 78 | Vallée compilations | 2:50–3:20 |
| Benny Goodman Sextet | Lou McGarity, Mel Powell | 1941-10-28 | CJS(if-i-had-you) | Columbia 78 | *Small Groups 1941–1945* (Columbia/Sony) | 2:50–3:20 |
| Ike Quebec Swingtet | Jonah Jones, Tyree Glenn, Tiny Grimes, Oscar Pettiford, J.C. Heard | 1944-09-25 | CJS(if-i-had-you) | Blue Note 78 | Blue Note/Quebec compilations | 3:00–4:40 (12-inch) |
| Frank Sinatra | Axel Stordahl Orchestra | 1947-08-11 | CJS(if-i-had-you) | Columbia | Sinatra Columbia compilations | 2:50–3:20 |
| King Cole Trio | Irving Ashby, Johnny Miller | 1947-11-06 | CJS(if-i-had-you) | Capitol | *The Complete Capitol Recordings of the Nat King Cole Trio* | 2:30–3:10 |
| Art Blakey Quintet | Clifford Brown, Lou Donaldson, Horace Silver, Curly Russell | 1954-02-21, Birdland | CJS(if-i-had-you) | *A Night at Birdland Vol. 2* (Blue Note) | same | 3:00–4:30 |
| Lennie Tristano Quartet | Lee Konitz, Gene Ramey, Art Taylor | 1955-06-11 | CJS(if-i-had-you) | *Lennie Tristano* (Atlantic) | same / *The New Tristano* reissues | 4:00–6:00 |
| Etta Jones | Frank Wess, Richard Wyands, Skeeter Best, George Duvivier, Roy Haynes | 1960-06-21 | CJS(if-i-had-you) | *Don't Go to Strangers* (Prestige) | same | 3:00–4:30 |
| Eddie "Lockjaw" Davis & Johnny Griffin | Norman Simmons, Victor Sproles, Ben Riley | 1960-09-02 | CJS(if-i-had-you) | *Battle Stations* (Prestige) | same | 4:00–7:00 |

Not proposed: Red Norvo Trio (JazzStandards.com says 1950, CJS 1951-04-13 — unresolved);
Diana Krall (CJS dates a duo with Benny Green, 1995-10-03, while JazzStandards.com recommends the
*All for You* trio album — unclear which session).

### 66. (I Don't Stand A) Ghost of a Chance
| Performer | Personnel | Session | Source | Original release | Likely Spotify album | Length |
|---|---|---|---|---|---|---|
| Bing Crosby (**first**) | Lennie Hayton, Brunswick Studio Orchestra | 1932-10-14, New York | CJS(ghost-of-a-chance), [Wikipedia](https://en.wikipedia.org/wiki/I_Don%27t_Stand_a_Ghost_of_a_Chance_with_You) | Brunswick 6454 | Crosby Brunswick compilations — **not** the 1954 *Musical Autobiography* remake | 2:50–3:20 |
| Bobby Hackett and His Orchestra | Pee Wee Russell, Eddie Condon | 1938-11-04 | CJS(ghost-of-a-chance) | Vocalion 78 | Hackett compilations | 2:40–3:20 |
| Mildred Bailey | John Kirby Sextet | 1939-06-01 | CJS(ghost-of-a-chance) | Vocalion 78 | Bailey compilations | 2:40–3:20 |
| Cab Calloway and His Orchestra | Chu Berry, ts; Dizzy Gillespie | 1940-06-27 | CJS(ghost-of-a-chance) | Okeh 78 | Calloway / Chu Berry compilations | 2:50–3:20 |
| Clifford Brown–Max Roach Quintet | Harold Land, Richie Powell, George Morrow | 1954-08-06 | CJS(ghost-of-a-chance) | EmArcy | *Brown and Roach Incorporated* | 3:00–4:00 |
| Billie Holiday | Harry Edison, Benny Carter, Jimmy Rowles, Barney Kessel | 1955-08-23 | CJS(ghost-of-a-chance) | Clef/Verve | *Music for Torching* | 3:00–4:30 |
| Thelonious Monk (solo) | — | 1957-04 | CJS(ghost-of-a-chance) | *Thelonious Himself* (Riverside) | same | 2:30–3:30 |
| Frank Sinatra | Gordon Jenkins Orchestra | 1959-03-24 | CJS(ghost-of-a-chance) | *No One Cares* (Capitol) | same | 3:00–4:00 |
| Benny Carter Quartet | Jimmy Rowles, Leroy Vinnegar, Mel Lewis | 1960-02-05 | CJS(ghost-of-a-chance) | *Sax à la Carter!* (United Artists) | same | 3:00–5:00 |
| Wes Montgomery Quintet | James Clay, Victor Feldman, Sam Jones, Louis Hayes | 1960-10-12 | CJS(ghost-of-a-chance) | *Movin' Along* (Riverside) | same | 4:00–6:00 |
| Illinois Jacquet Quartet | Barry Harris, Ben Tucker, Alan Dawson | 1968-03-26 | CJS(ghost-of-a-chance) | *Bottoms Up* (Prestige) | same | 4:00–6:00 |
| Diana Krall | Russell Malone, Christian McBride | 1997 | CJS(ghost-of-a-chance) | *Love Scenes* (Impulse!/GRP) | same | 4:00–6:00 |

### 67. Angel Eyes (no CJS page)
| Performer | Personnel | Session | Source | Original release | Likely Spotify album | Length |
|---|---|---|---|---|---|---|
| Herb Jeffries (**first**) | Buddy Baker Orchestra | 1947 (uncertain) | [JazzStandards.com](https://www.jazzstandards.com/compositions-0/angeleyes.htm), 45worlds | Exclusive 78 | Jeffries compilations; **not** the 1957 *Say It Isn't So* remake | 2:40–3:20 |
| Ella Fitzgerald | Sy Oliver Orchestra | 1952-06-26 | JazzStandards.com | Decca 78 | *The Last Decca Years 1949–1954* | 2:50–3:20 |
| Nat King Cole | Billy May Orchestra | 1953-01-14, Capitol Studios | [patsyclinediscography.com](https://patsyclinediscography.com/natkingcole/nat-king-cole-capitol-1953-1957.php) | Capitol 2498 (B-side of "Return to Paradise") | Cole Capitol singles compilations | 2:40–3:10 |
| Modern Jazz Quartet | Lewis, Jackson, Heath, Kay | 1956 (Jan 22 or Feb 14) | [Wikipedia](https://en.wikipedia.org/wiki/Fontessa) | *Fontessa* (Atlantic) | same | 3:30–4:30 |
| Frank Sinatra | Nelson Riddle arr. (Felix Slatkin cond.) | 1958-05-29, Capitol, Hollywood | [NPR](https://www.npr.org/1998/05/16/1007009/sinatra-song), [Wikipedia](https://en.wikipedia.org/wiki/Frank_Sinatra_Sings_for_Only_the_Lonely) | *Frank Sinatra Sings for Only the Lonely* | same (avoid the May 5 alternate bonus take) | 3:40–3:50 |
| Gene Ammons | Frank Wess (fl), Johnny "Hammond" Smith (org), Doug Watkins, Art Taylor | 1960-06-17, Van Gelder Studio | [Wikipedia](https://en.wikipedia.org/wiki/Angel_Eyes_(Gene_Ammons_album)) | *Angel Eyes* (Prestige, 1965) | same | 8:30–9:00 (soul jazz / organ) |
| Mark Murphy | Ernie Wilkins arr.; Bill Evans or Wynton Kelly | 1961 (Sept–Oct) | [Wikipedia](https://en.wikipedia.org/wiki/Rah_(Mark_Murphy_album)) | *Rah* (Riverside) | same | 2:30–4:00 |

### 68. Out of Nowhere
| Performer | Personnel | Session | Source | Original release | Likely Spotify album | Length |
|---|---|---|---|---|---|---|
| Bing Crosby (**first**) | Brunswick Studio Orchestra | 1931-03-30, Los Angeles | CJS(out-of-nowhere) | Brunswick 78 | Crosby early compilations | 2:50–3:20 |
| Leo Reisman Orchestra | Frank Munn, voc | 1931-04-07 | CJS(out-of-nowhere) | Victor 78 | Reisman compilations | 2:50–3:20 |
| Coleman Hawkins All Star Jam Band | Benny Carter, Django Reinhardt, Stéphane Grappelli (p) | 1937-04-28, Paris | CJS(out-of-nowhere) | Swing 78 | Hawkins/Django compilations | 2:50–3:20 |
| Lena Horne | Teddy Wilson, Emmett Berry, Benny Morton | 1941-09-16 | CJS(out-of-nowhere) | Victor 78 | *The Fabulous Lena Horne: 22 Hits* or similar | 2:50–3:20 |
| Don Byas Quintet | Buck Clayton, Johnny Guarnieri, Eddie Safranski, Denzil Best | 1945-06-27 | CJS(out-of-nowhere) | 78 | Byas compilations | 2:50–3:20 |
| Charlie Parker Quintet | Miles Davis, Duke Jordan, Tommy Potter, Max Roach | 1947-11-04 | CJS(out-of-nowhere) | Dial 78 | *Complete Dial Sessions / Master Takes* — three takes exist; pick the master | 2:50–4:10 |
| Tadd Dameron Orchestra | Fats Navarro, Dexter Gordon, Kai Winding; Rae Pearl, voc; Cuban percussion | 1949-01-18 | CJS(out-of-nowhere) | Capitol 78 | Dameron/Navarro Capitol compilations | 2:40–3:10 |
| Stan Getz Quartet | Horace Silver, Joe Calloway, Walter Bolden | 1950-12-10 | CJS(out-of-nowhere) | Roost | Getz Roost compilations | 2:40–3:30 |
| Ahmed Abdul-Malik | Tommy Turrentine, Bilal Abdurrahman, Eric Dixon, Calo Scott, Andrew Cyrille | 1961-05-23 | CJS(out-of-nowhere) | *The Music of Ahmed Abdul-Malik* / *Jazz Sounds of Africa* (New Jazz/Prestige) | same | 4:00–8:00 |
| Joe Williams & Harry "Sweets" Edison | Jimmy Forrest, Tommy Potter | 1961-01-31 | CJS(out-of-nowhere) | *Together* (Roulette) | *Together / Have a Good Time* | 3:00–4:00 |
| Sonny Stitt Quintet | Bill Hardman, Walter Davis Jr., George Duvivier, Jimmy Cobb | 1982-06-09 | CJS(out-of-nowhere) | *The Last Stitt Sessions* (Muse) | same | 4:00–7:00 |

### 69. Lover Come Back to Me
| Performer | Personnel | Session | Source | Original release | Likely Spotify album | Length |
|---|---|---|---|---|---|---|
| Arden–Ohman Orchestra (**earliest**) | The Revelers, voc | 1928-10-25 | CJS(lover-come-back-to-me) | Victor 78 | Probably compilations only | 2:50–3:20 |
| Paul Whiteman and His Orchestra | Jack Fulton, voc | 1929-02-07 | CJS(lover-come-back-to-me) | Columbia 78 | Whiteman compilations | 2:50–3:20 |
| Mildred Bailey | Chu Berry, Teddy Wilson, Dave Tough | 1938-01-10 | CJS(lover-come-back-to-me) | Vocalion 78 | Bailey compilations | 2:40–3:10 |
| Artie Shaw and His Orchestra | Georgie Auld, Tony Pastor | 1939-01-17 | CJS(lover-come-back-to-me), Wikipedia | Bluebird 78 | Shaw RCA compilations | 2:50–3:20 |
| Billie Holiday | Eddie Heywood Orchestra | 1944-04-08 | CJS(lover-come-back-to-me) | Commodore 78 | *The Complete Commodore Recordings* | 2:50–3:20 |
| Dinah Washington | Clifford Brown, Harold Land, Herb Geller, Max Roach | 1954-08-14 | CJS(lover-come-back-to-me) | *Dinah Jams* (EmArcy) | same | 6:00–10:00 |
| Hampton Hawes Trio | Red Mitchell, Chuck Thompson | 1956-01-25 | CJS(lover-come-back-to-me) | *Everybody Likes Hampton Hawes* (Contemporary) | same | 3:30–6:00 |
| Ben Webster & Oscar Peterson Trio | Herb Ellis, Ray Brown, Stan Levey | 1957-10-15 | CJS(lover-come-back-to-me) | *Soulville* (Verve) | same | 6:00–7:30 |
| John Coltrane Quintet | Donald Byrd, Red Garland, Paul Chambers, Art Taylor | 1958-05-23 | CJS(lover-come-back-to-me) | *Black Pearls* (Prestige, 1964) | same | 7:00–8:00 |
| Arnett Cobb Quintet | Tommy Flanagan, Sam Jones, Art Taylor, Danny Barrajanos (conga) | 1960-02-16 | CJS(lover-come-back-to-me) | *More Party Time* (Prestige) | same | 3:30–6:00 |
| Cassandra Wilson | Nicholas Payton, Jason Moran, Marvin Sewell | 2007 | CJS(lover-come-back-to-me) | *Loverly* (Blue Note, 2008) | same | 3:00–6:00 |

Not proposed: Jimmy Smith (CJS 1956-06-18 trio session vs JazzStandards.com *At the Organ,
Vol. 3* — album match unverified); Sun Ra (*Sound Sun Pleasure*, no session date found).

### 70. Darn That Dream
| Performer | Personnel | Session | Source | Original release | Likely Spotify album | Length |
|---|---|---|---|---|---|---|
| Benny Goodman and His Orchestra (**earliest**) | Mildred Bailey, voc | 1939-11-22 | CJS(darn-that-dream) | Columbia 78 | Goodman / Bailey compilations | 2:50–3:20 |
| Tommy Dorsey and His Orchestra | Anita Boyer, voc | 1939-11-24 | CJS(darn-that-dream) | Victor 78 | Dorsey RCA compilations | 2:50–3:20 |
| Count Basie and His Orchestra | Lester Young, Buck Clayton | 1940-02-20 | CJS(darn-that-dream) | Columbia/Okeh 78 | *America's #1 Band* (Sony) | 2:50–3:20 |
| Miles Davis (Birth of the Cool nonet) | Kenny Hagood, voc; Gerry Mulligan arr. | 1950-03-09 | CJS(darn-that-dream) | Capitol 78 | *Birth of the Cool* | 3:00–3:40 — **not** the 1948 Royal Roost broadcast |
| Gerry Mulligan Quartet | Chet Baker, Carson Smith, Larry Bunker | 1953-04-29 | CJS(darn-that-dream) | Pacific Jazz | *The Original Quartet with Chet Baker* | 3:00–4:00 |
| Kenny Dorham Quintet | Jimmy Heath, Walter Bishop Jr., Percy Heath, Kenny Clarke | 1953-12-15 | CJS(darn-that-dream) | *Kenny Dorham Quintet* (Debut) | same | 3:00–5:00 |
| Thelonious Monk Trio | Oscar Pettiford, Art Blakey | 1956-04-03 | CJS(darn-that-dream) | *The Unique Thelonious Monk* (Riverside) | same | 6:00–7:00 |
| Billie Holiday | Harry Edison, Ben Webster, Jimmy Rowles | 1957-01-07 | CJS(darn-that-dream) | *Body and Soul* (Verve) | same | 3:00–4:30 |
| George Shearing & the Montgomery Brothers | Wes, Buddy and Monk Montgomery | 1961-10-09 | CJS(darn-that-dream) | *George Shearing and the Montgomery Brothers* (Jazzland) | same | 3:00–5:00 |
| Bill Evans & Jim Hall | — | 1962-05-14, Sound Makers, NYC | CJS(darn-that-dream), [Wikipedia](https://en.wikipedia.org/wiki/Undercurrent_(Bill_Evans_and_Jim_Hall_album)) | *Undercurrent* (United Artists) | same | 4:30–6:00 |
| Dexter Gordon Quartet | Kenny Drew, N.-H. Ørsted Pedersen, Art Taylor | 1964-06-02, Paris | CJS(darn-that-dream) | *One Flight Up* (Blue Note) | same | 8:00–9:00 |
| Dianne Reeves | Romero Lubambo, g | 2002-12-07 | CJS(darn-that-dream) | *A Little Moonlight* (Blue Note) | same | 4:00–6:00 |

## Spotify matching

Done 2026-11-10 with `tracks:search` (one query per candidate with a sourced session date) and a single
`tracks:verify` run. Lengths are Spotify's. Spotify release dates were never used as `recorded`.

### 61. I Got It Bad
Matched: Ellington 1941 (*Greatest Hits*, RCA, 3:17; the *Never No Lament* copy is labelled "Take 1", so the unlabelled master copy was chosen; first recording); Goodman/Peggy Lee 1941 (*Benny Goodman Featuring Peggy Lee*, 3:14); Monk 1955 (*Plays Duke Ellington*, 5:52); Ella 1957 (*Duke Ellington Song Book*, 6:14); Etta Jones 1960 (*Hollar!!*, 4:11); McCoy Tyner 1964 (*Plays Ellington*, 5:57); Shirley Horn (*I Thought About You (Live at Vine St.)*, 4:58); Keith Jarrett 1998 (*The Melody at Night, with You*, 7:06).
Left out: Goodman Quartet 1963 (not queried, enough versions).

### 62. Skylark
Matched: Krupa/O'Day 1941 (*Uptown*, Columbia, 3:08; first recording); Miller 1942 (*The Essential Glenn Miller*, 3:31); Hoagy Carmichael 1956 (*Hoagy Sings Carmichael*, 4:03); Carmen McRae 1958 (*Birds of a Feather*, 3:00); Blakey 1962 (*Caravan*, 4:48); Sonny Rollins 1972 (*Milestone Profiles*, 10:21: the Milestone label compilation, since *Next Album* itself did not turn up; length fits); Paul Desmond 1973 (*Skylark*, CTI, 5:18, album take not "alt. take"); Cassandra Wilson 1995 (*New Moon Daughter*, 4:08).
Left out (not queried to save requests): Harry James 1942, Dinah Shore 1942, Stan Getz/Jimmy Rowles 1975.

### 63. Over the Rainbow
Matched: Judy Garland film take (*The Wizard of Oz* soundtrack, 2:45; first recording; not the Decca single); Glenn Miller 1939 (*The Essential Glenn Miller*, 2:31); Bud Powell 1951 (*The Amazing Bud Powell*, 3:00); Aretha Franklin 1960 (Spotify lists the 1961 Columbia LP under the title *Aretha In Person with the Ray Bryant Combo (Expanded Edition)*, 2:41, released 1961-02-27); Ella 1961 (*Harold Arlen Song Book*, 4:15); Chet Baker 1962 (*Chet Is Back*, 3:28); Ben Webster 1964 (*See You at the Fair*, 4:42); Keith Jarrett 1995 (*La Scala*, 6:02).
Left out: Art Pepper 1977 (only compilations/other sessions of the wrong length turned up); Mary Lou Williams, Eva Cassidy, Jane Monheit, Bob Crosby, Decca Garland (not queried).

### 64. The Nearness of You
Matched: Glenn Miller 1940 (*Candlelight Miller*, RCA, 3:14); Sarah Vaughan 1949 (*Columbia Jazz Profile*, 3:19); Mulligan/Baker 1953 (*The Original Quartet with Chet Baker*, 2:53); Ella and Louis 1956 (5:42); Helen Merrill 1958 (*The Nearness of You*, 4:02); Shearing/Nancy Wilson 1960 (*The Swingin's Mutual!*, 3:00); Branford Marsalis 1988 (*Trio Jeepy*, 10:30, longer than guessed but the only studio version on the album); Roy Hargrove 1995 (*Family*, 7:03); Bill Charlap 2001 (*Stardust*, 7:27).
Left out: Chick Bullock 1940 (first recording; not on Spotify, search found nothing); Lionel Hampton 1953 (not queried).

### 65. If I Had You
Matched: Elizalde/Al Bowlly 1928 (*The Al Bowlly Story*, credited "Al Bowlly with Fred Elizalde & His Music", 2:49; compilation, but artist, title and length fit; first recording); Goodman Sextet 1941 (*Small Groups 1941-1945*, 3:01); Ike Quebec 1944 (*Tenor Sax: Blue Harlem*, Blue Note, 3:25); Nat King Cole Trio 1947 (*Complete Capitol Recordings*, 3:03); Art Blakey Quintet 1954 (*A Night at Birdland, Vol. 2*, 3:30); Tristano 1955 (*Lennie Tristano*, 6:26); Etta Jones 1960 (*Don't Go to Strangers*, 3:50).
Left out: Rudy Vallée, Sinatra, Eddie Davis/Griffin (not queried).

### 66. (I Don't Stand A) Ghost of a Chance
Matched: Cab Calloway 1940 (*The Columbia and Victor Sessions, Vol. 3*, track labelled "78rpm Version", 3:02); Brown/Roach 1954 (*Brown and Roach Incorporated*, 7:22); Billie Holiday 1955 (*Music for Torching*, 4:28); Monk 1957 (*Thelonious Himself*, 4:24, the album master, not take 5); Sinatra 1959 (*No One Cares*, 3:16); Wes Montgomery 1960 (*Movin' Along*, 5:00); Diana Krall 1997 (*Love Scenes*, 6:15).
Left out: Bing Crosby 1932 (first recording; the only candidate, on *Classic Crosby*, is credited to Victor Young rather than Lennie Hayton, so the session is doubtful); Bobby Hackett 1938 (compilations of unclear provenance); Illinois Jacquet 1968 (*Bottoms Up* not found, hits were other sessions); Mildred Bailey, Benny Carter (not queried).

### 67. Angel Eyes
Matched: Nat King Cole 1953 (*Ballads of the Day*, Capitol singles album, 3:15); MJQ 1956 (*Fontessa*, 3:51); Sinatra 1958 (*Sings for Only the Lonely*, 1958 mono mix, 3:42); Gene Ammons 1960 (*Angel Eyes*, 8:48); Mark Murphy 1961 (*Rah*, 3:12).
Left out: Herb Jeffries (first recording, year-only/uncertain date, not queried); Ella Fitzgerald 1952 (search only returned later versions).

### 68. Out of Nowhere
Matched: Bing Crosby 1931 (*Hits of the 1930s, Vol. 2*, credited with Johnny Green, 3:11; budget compilation, but title, artist and length fit and Crosby's other compilations of this track are 3:10-3:11; first recording); Hawkins All Star Jam Band 1937 (*All Star Sessions*, 3:20); Lena Horne with Teddy Wilson 1941 (*Billie, Ella, Lena, Sarah!*, 3:29); Charlie Parker 1947 (*Complete Savoy & Dial Master Takes*, 3:48); Stan Getz 1950 (*Complete Roost Recordings*, 2:29); Joe Williams/Sweets Edison 1961 (*Together*, 4:08); Sonny Stitt 1982 (*The Last Stitt Sessions*, 5:02).
Left out: Don Byas 1945 (only budget compilations); Ahmed Abdul-Malik 1961 (the album was not found); Leo Reisman, Dameron (not queried).

### 69. Lover Come Back to Me
Matched: Artie Shaw 1939 (*Greatest Hits*, RCA, 3:29); Dinah Washington/Clifford Brown 1954 (*Dinah Jams*, 9:54); Hampton Hawes 1956 (*Everybody Likes Hampton Hawes*, 5:10); Ben Webster Quintet 1957 (*Soulville*, 8:28); Coltrane 1958 (*Black Pearls*, 7:24); Cassandra Wilson 2007 (*Loverly*, 4:14).
Left out: Arden-Ohman 1928 (earliest; only compilations of unclear provenance); Mildred Bailey 1938 (compilations, several takes); Billie Holiday 1944 (only the 1950s Verve versions turned up, not the Commodore session); Whiteman, Arnett Cobb (not queried).

### 70. Darn That Dream
Matched: Goodman/Mildred Bailey 1939 (*The Complete Columbia Recording Sessions, Vol. 3*, 2:56; earliest recording); Miles Davis nonet 1950 (*The Complete Birth of the Cool*, 3:23, not the 1948 Royal Roost broadcast); Mulligan/Baker 1953 (*The Original Quartet with Chet Baker*, 3:50, not the alternate take); Monk 1956 (*The Unique Thelonious Monk*, 6:28); Billie Holiday 1957 (*Body and Soul*, 6:15; the same length on three compilations); Shearing/Montgomery Brothers 1961 (4:21); Bill Evans/Jim Hall 1962 (*Undercurrent*, 5:09); Dexter Gordon 1964 (*One Flight Up*, 7:29).
Left out: Count Basie 1940 (only a live version found); Dorsey, Dorham, Dianne Reeves (not queried).

## Top-up pass (Nov 2026)
- #65: Sinatra 1947-08-11 (*The Columbia Years*, 3:06). Left out: Norvo, Konitz, Green, Peterson/Grappelli (not tied to a session).
- #66: Benny Carter 1960-02-05 (*Sax ala Carter!*, 2:50). Left out: Lester Young, McRae/Shearing, Lateef (one version was enough).
- #67 (no CJS page): Kenny Burrell 1968 (*Blues - The Common Ground*, 4:03 against 4:59 on the article, doubtful length;
  release year, `dateIsRelease`, because the album was made in Dec 1967 and Feb 1968); J.J. Johnson 1956-07 (*J Is for
  Jazz*, 3:36). Left out: Bud Shank/Bill Perkins (the Dec 11, 1956 session is a Perkins quintet date, not a Shank one),
  Brubeck (no hit), Ella 1952 (no dated source). The MJQ 1956 track keeps its year-only date: *Fontessa* was recorded
  Jan 22 and Feb 14, 1956 and no per-track date exists, so no 1956-01-22 was set.
- #68: Charlie Parker with Strings 1950-07-05 (3:06). Left out: Farlow, Waldron (no hit), Django 1939.
- #69: Stan Getz 1952-12-12 (*Stan Getz Plays*, 2:56); Gillespie/Stitt/Getz 1956-10-16 (*For Musicians Only*, 9:31); Donald
  Byrd 1958-12-21 (*Off to the Races*, 6:50). Left out: Jimmy Smith (not tied to the session), Chris Connor.
