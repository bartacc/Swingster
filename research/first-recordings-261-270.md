# Research notes: first recordings and recording dates (#261–#270)

Notes for [`src/data/songs-261-270.ts`](../src/data/songs-261-270.ts). Written November 2026.

**Status:** Spotify is off limits (API access banned), so no track is matched; every song has
`recordings: []` with a `// TODO pending Spotify match` comment. Candidates are in the
[Pending Spotify match](#pending-spotify-match) tables below.

## Method

- Page text from JazzStandards.com (song history, "Listen and Compare" lists).
- ClassicJazzStandards.com has **no page for any of these ten tunes** (not in its alphabetical index; guessed
  slugs returned 404), so dates come from Wikipedia song/album articles and UCSB DAHR (via search results).
- `documented` only when a source says outright it was the first recording; otherwise `earliest-known`.
- Dates are session dates, never reissue dates. Where only a year is known it is written as a year.

## Per-song findings

### 261. That's All — `earliest-known`
- **Earliest:** Nat King Cole, **1953** (Wikipedia calls it the first recording; JazzStandards.com: "introduced the song in 1953"). No session date found.
- Ben Webster, New York, **1953-05-21** (Wikipedia, King of the Tenors). JazzStandards.com says 1952; not supported.
- Bobby Darin album sessions Dec 19/22/24, 1958 (a fan blog; partly confirmed). Released March 1959.

### 262. Once in a While — `earliest-known`
- **Earliest:** Tommy Dorsey (Jack Leonard and quartet), **1937-07-21**, Victor BS-011363 ([DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/200028306)). Harriet Hilliard/Ozzie Nelson 1937-11-02.
- Art Blakey live at Birdland: 1954-02-21 is the commonly cited date but was not confirmed here (released 1954 only).

### 263. Naima — `earliest-known`
- **Earliest:** Coltrane with Cedar Walton, Paul Chambers, Lex Humphries, **1959-03-26** (two alternates, unissued until reissues; [Wikipedia Giant Steps](https://en.wikipedia.org/wiki/Giant_Steps)).
- **Album take:** 1959-12-02, Kelly/Chambers/Cobb, released Feb 1960. JazzStandards.com's "May 1959, Flanagan/Taylor" conflicts with Wikipedia ("May 1959 sessions did not include Naima"); Wikipedia followed.
- Village Vanguard: 1961-11-01 and 1961-11-03 takes (Complete 1961 Village Vanguard Recordings, Wikipedia).

### 264. Them There Eyes — `earliest-known`
- **Earliest:** Gus Arnheim/Bing Crosby and the Rhythm Boys, **1930-11-20** (Wikipedia).
- Louis Armstrong, Chicago, **1931-04-29** (OKeh W404872, DAHR). Billie Holiday, **1939-07-05**, matrix W24879 (DAHR search snippet; label given as Columbia/Vocalion variously).

### 265. Almost Like Being in Love — `earliest-known`
- **Earliest dated:** Sinatra, **1947** (candidate days 1947-01-09 or 1947-03-11, unresolved). Other 1947 versions: Mildred Bailey, Mary Martin/Guy Lombardo (Decca 74011), Victor cast recording (Marion Bell), Gordon Jenkins (Decca) - all undated here.
- Charlie Parker with Joe Lippman, **1952-03-25** (MusicBrainz via search). Sonny Rollins/MJQ **1953-10-07** (JazzStandards.com's "1951" text is wrong). Konitz Meets Mulligan: 1953, day not found.

### 266. As Time Goes By — `earliest-known`
- **Earliest:** Rudy Vallée, **1931-07-25**, Victor (Wikipedia calls it the first recording). Frances Williams also recorded it in 1931 (JazzStandards.com) - undated, so label kept conservative.
- JazzStandards.com says the show opened Oct 13, 1931, Wikipedia says Oct 31; the data file avoids the date.
- Billie Holiday for Commodore, 1944 (JazzStandards.com); exact date not found.

### 267. Indian Summer — `earliest-known`
- **Earliest dated vocal version:** Dorsey/Jack Leonard, **1939-09-27** (DAHR, BS-042738). JazzStandards.com's "Dorsey with Sinatra, 1940" not confirmed.
- Glenn Miller/Ray Eberle 1939-11-05; Bechet **1940-02-05** (DAHR BS-046832); Coleman Hawkins 1945 (Esquire All-Stars); Getz 1949 (year only).

### 268. Margie — `earliest-known`
- **Earliest:** Rega Dance Orchestra, **1920-10** (DAHR OKeh S-7615). ODJB **1920-12-01** (Victor B-24581; one source claims earlier unissued takes 1920-11-24).
- Rhythmakers/Eddie Condon group and Cab Calloway versions: 1932 and 1933, days not found.

### 269. Sugar (That Sugar Baby O' Mine) — `documented`
- **First:** Ethel Waters with Pinkard at piano, **1926-02-20**, Columbia W141707 ([DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/2000031471)); JazzStandards.com states it was the first recording.
- Condon's 1927-12-08 "Sugar" (OKeh W82030) may be a different tune (Wikipedia credits different writers); not used as a candidate.

### 270. I Loves You Porgy — `earliest-known`
- **Earliest found:** Anne Brown/Todd Duncan, **1942-05-23**, Decca 70754 (DAHR). 1935 "selections" by Tibbett/Jepson may predate it; not checked.
- Holiday **1948-12-10**, Decca 74652 (DAHR); JazzStandards.com's "1944" is for a different track.
- Miles Davis/Gil Evans **1958-08-18** (Wikipedia). Nina Simone: late 1957 (Dec?), Beltone, New York.

## Pending Spotify match

Key personnel/albums filled only where read in a source. "(partial)" = date partly confirmed. First recording marked **FIRST**.

### 261. That's All
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Nat King Cole **FIRST** | | 1953 (partial) | Wikipedia | | | ~2:30 | vocal jazz |
| Ben Webster | | 1953-05-21 | Wikipedia (King of the Tenors) | | King of the Tenors | ~4:00 | swing/ballad |
| Lester Young | Oscar Peterson Trio + drums | 1955 (partial) | JazzStandards.com | | Night Out With Verve | | swing |
| Bobby Darin | | 1958-12 (partial) | fan blog | That's All, 1959 | That's All | ~2:05 | vocal pop |
| Sarah Vaughan | | 1958 (partial) | Wikipedia | Sarah Vaughan à Paris | | | vocal jazz |
| Johnny Griffin | | 1962 (partial) | JazzStandards.com | | Do Nothing 'Til You Hear From Me | | hard bop |
| Ray Brown Trio | | live, year not found | | | Soular Energy | | contemporary |

### 262. Once in a While
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Tommy Dorsey **FIRST** | Jack Leonard | 1937-07-21 | DAHR | Victor 25686 | The Best of Tommy Dorsey | ~3:10 | swing |
| Louis Armstrong | | 1937/1938 (partial) | Wikipedia/JS | | The Ultimate Collection | | swing |
| Don Byas | Johnny Guarnieri, celeste | 1945 (partial) | JazzStandards.com | | Complete American Small-Group Recordings | | swing/bop |
| Art Blakey Quintet | Clifford Brown | 1954 (live, Birdland; day not confirmed) | JazzStandards.com | A Night at Birdland Vol. 1 | same | ~5:30 | hard bop |
| Sonny Clark | | 1954 (partial) | Wikipedia | Jimmy Raney Visits Paris | | | bebop |
| Ramsey Lewis Trio | | year not found | | | Perform a Tribute to Clifford Brown | | soul jazz |
| Jimmy Smith | | live, date not found | | | Cool Blues | | organ |

### 263. Naima
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| John Coltrane (alternates) **FIRST** | Cedar Walton, Chambers, Lex Humphries | 1959-03-26 | Wikipedia | reissue bonus | Giant Steps (Deluxe) | | hard bop |
| John Coltrane | Kelly, Chambers, Cobb | 1959-12-02 | Wikipedia | Giant Steps, 1960 | Giant Steps | ~4:21 | modal/hard bop |
| John Coltrane (live) | Dolphy, Tyner, Workman, Jones | 1961-11-01 / 11-03 | Wikipedia | | Complete 1961 Village Vanguard | ~7:40 / 7:07 | modal |
| Archie Shepp | Roswell Rudd | 1964 (partial) | JazzStandards.com | Four for Coltrane | | | free/avant |
| John Handy Quintet / Bobby Hutcherson | | year not found | | | New View! | | modern |
| Karrin Allyson | | 2001 | JazzStandards.com | | Ballads | | vocal |

### 264. Them There Eyes
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Gus Arnheim / Rhythm Boys **FIRST** | Bing Crosby | 1930-11-20 | Wikipedia | | In Hollywood (1928-1933) | ~3:00 | dance band |
| Louis Armstrong | Lindsay, Hall | 1931-04-29 | DAHR | OKeh 41501 | Satchmo: A Musical Autobiography | ~3:00 | early jazz |
| Kansas City Five | Lester Young | 1938 (partial) | JazzStandards.com | Commodore | The "Kansas City" Sessions | | swing |
| Billie Holiday | Tab Smith, Charlie Shavers | 1939-07-05 | DAHR | | Quintessential Vol. 8 | ~3:00 | vocal jazz |
| Gene Ammons | | 78 era, date not found | | | Gene Ammons Story: The 78 Era | | bebop/soul |
| Carmen McRae | | live, not found | | | Live at Midem | | vocal |
| Diane Schuur | | 1990s | JazzStandards.com | | In Tribute | | contemporary |

### 265. Almost Like Being in Love
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Frank Sinatra **FIRST (earliest-known)** | Axel Stordahl | 1947 (Jan 9 or Mar 11, partial) | Classic Sinatra db / box-set listing | Columbia 37382 | Columbia Years | ~3:00 | pop vocal |
| Charlie Parker | Joe Lippman big band | 1952-03-25 | MusicBrainz | | Big Band | | bebop |
| Sonny Rollins / MJQ | Lewis, Jackson, Heath, Clarke | 1953-10-07 | album listings | Prestige | Sonny Rollins with the MJQ | | cool/hard bop |
| Konitz Meets Mulligan | Mulligan, Konitz, Baker | 1953 (day not found) | JazzStandards.com | | Konitz Meets Mulligan | | cool/West Coast |
| Red Garland | Chambers, Taylor | 1957 | Wikipedia | Red Garland's Piano | | | hard bop |
| Ella Fitzgerald | Gillespie orchestra | 1962 | Wikipedia | Ella Sings Broadway | | | vocal jazz |
| Lester Young | Oscar Peterson Trio | 1950s (partial) | JazzStandards.com | | Lester Young With the OP Trio | | swing |

### 266. As Time Goes By
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Rudy Vallée **FIRST (earliest-known)** | | 1931-07-25 | Wikipedia | Victor | | ~3:00 | dance band |
| Jacques Renard | | 1931 (day not found) | Wikipedia | Brunswick | | | sweet band |
| Billie Holiday | | 1944 (day not found) | JazzStandards.com | Commodore | Commodore Master Takes | ~3:10 | vocal jazz |
| Lucky Thompson | soprano sax | 1965 (partial) | JazzStandards.com | | Happy Days | | mainstream |
| Chet Baker | | year not found | | | As Time Goes By | | cool |
| Jo Stafford | | year not found | | | Great Film Songs of the '40s | | vocal |

### 267. Indian Summer
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Tommy Dorsey **FIRST (earliest-known)** | Jack Leonard | 1939-09-27 | DAHR | Victor 20-2446 | The Best of Tommy Dorsey | ~3:10 | swing |
| Glenn Miller | Ray Eberle | 1939-11-05 | Wikipedia | | Indian Summer | | swing |
| Sidney Bechet | New Orleans Feetwarmers | 1940-02-05 | DAHR | Bluebird B-10623 | The Legendary Sidney Bechet | ~3:00 | trad |
| Charlie Barnet | | year not found | | | | | swing |
| Coleman Hawkins | Esquire All-Stars | 1945 (partial) | JazzStandards.com | | Esquire's All-American Hot Jazz | | swing |
| Stan Getz | | 1949 (partial) | JazzStandards.com | | Yesterdays | | cool |
| Paul Desmond | | year not found | | | Skylark | | cool/contemporary |

### 268. Margie
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Rega Dance Orchestra **FIRST (earliest-known)** | | 1920-10 | DAHR | OKeh 4211 | | ~3:00 | dance band |
| Original Dixieland Jazz Band | J. Russel Robinson | 1920-12-01 | DAHR | Victor 18717 | | ~3:00 | early jazz |
| The Rhythmakers / Condon group | Red Allen, Pee Wee Russell, Krupa | 1932 (day not found) | JazzStandards.com | | Rhythmakers 1932 | | Chicago jazz |
| Cab Calloway | Al Morgan | 1933 (day not found) | JazzStandards.com | | Early Years 1930-34 | | swing |
| Jimmie Lunceford | Trummy Young | 1938 (partial) | JazzStandards.com | | | | swing |
| Louis Armstrong All Stars | | live, not found | | | The California Concerts | | trad |
| Gene Krupa | Mulligan arrangement | year not found | | | Plays Gerry Mulligan Arrangements | | big band |

### 269. Sugar (That Sugar Baby O' Mine)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Ethel Waters **FIRST** | Maceo Pinkard, piano | 1926-02-20 | DAHR | Columbia 14146-D | | ~3:00 | early blues/jazz |
| Billie Holiday | Teddy Wilson septet, Benny Carter | 1939 (partial) | JazzStandards.com | | | | swing |
| Muggsy Spanier / Lee Wiley | Jess Stacy | 1940 (partial) | JazzStandards.com | Commodore | Songbooks and Quiet Sensuality | | Chicago jazz |
| Teddy Wilson | | year not found | | | Moments Like This | | swing |
| Benny Goodman Quartet | | year not found | | | Complete RCA Victor Small Group | | swing |
| Jo Stafford | | year not found | | | Great Ladies of Song | | vocal |

### 270. I Loves You Porgy
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Anne Brown / Todd Duncan **FIRST (earliest-known)** | Decca Symphony | 1942-05-23 | DAHR | Decca | Porgy and Bess selections | ~3:30 | opera/cast |
| Billie Holiday | Bobby Tucker trio | 1948-12-10 | DAHR | Decca 24638 | The Complete Decca Recordings | ~3:00 | vocal jazz |
| Nina Simone | | 1957-12 (partial) | MusicBrainz/Wikipedia | Little Girl Blue, 1958/59 | Little Girl Blue | ~3:45 | vocal jazz |
| Miles Davis | Gil Evans orch. | 1958-08-18 | Wikipedia | Porgy and Bess, 1959 | Porgy and Bess | ~3:20 | cool/orchestral |
| Ella Fitzgerald | | 1958-04-25 (live, Rome) | JazzStandards.com | | Ella in Rome | | vocal jazz |
| Bill Evans | solo | 1963 (Solo Sessions) | JazzStandards.com | | The Solo Sessions Vol. 2 | | modern |
| Keith Jarrett | | year not found | | | The Melody at Night, With You | | contemporary |
