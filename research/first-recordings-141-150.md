# Research notes: first recordings and recording dates (#141–#150)

These notes record how Swingster decides, for each tune in this batch, which recording was the
**first**, and how the recording dates in [`src/data/songs-141-150.ts`](../src/data/songs-141-150.ts)
were chosen. Written in November 2026.

**Status:** Spotify access is banned for this account, so **no Spotify track has been matched**.
Every song is fully written in the data file, but its `recordings` list is empty and marked
`// TODO pending Spotify match`. The researched candidates are listed under
[Pending Spotify match](#pending-spotify-match) below.

## Method

**Sources, in order of reliance**

| Source | Used for | Notes |
|---|---|---|
| JazzStandards.com song pages (local text dumps) | Song history, origin, "Recommendations", "Listen and Compare" | Rarely gives exact session dates. |
| [ClassicJazzStandards.com](https://www.classicjazzstandards.com/songs/songs-alphabetical-order/) (CJS) | Dated recording lists (YYYY.MM.DD) | Pages exist for Moonlight in Vermont, Gone with the Wind, Three Little Words, Flamingo, Sometimes I'm Happy, Gee Baby. **No page** for Sweet and Lovely, Old Folks, Like Someone in Love, C Jam Blues. |
| Wikipedia song articles | Background, some dates | No article found for Flamingo. |
| [UCSB DAHR](https://adp.library.ucsb.edu/) | 78-rpm matrix dates | Direct fetches return 403; dates taken from search-result snippets of matrix pages (URLs cited). |
| [jazzdisco.org](https://www.jazzdisco.org/) | LP-era session dates (Monk, Miles Davis, Coltrane, Blakey, Dorham, Jimmy Smith, Getz, Bill Evans, Wes Montgomery, Oscar Peterson, Cecil Taylor, Savoy 1946) | |
| SecondHandSongs | Not used | Bot check. |

**Certainty labels** (`firstRecording.certainty`): `documented` = a source explicitly says this is
the first recording; `earliest-known` = the earliest dated recording found. "Introduced by" is not
treated as "first recorded".

**Rules:** session dates only, never release dates; when sources disagree, keep only the precision
they share; stage or film premieres don't count as recordings.

## Per-song findings

### 141. Moonlight in Vermont — `earliest-known`
- **Earliest:** Billy Butterfield Orchestra, Margaret Whiting vocal, **1944-09-20**, Capitol (CJS, with
  full personnel). Wikipedia: "introduced by Margaret Whiting in a 1944 recording" — introducer, not
  explicitly first recording.
- Whiting re-recorded it 1952-10-29 with Lou Busch (CJS; charted 1954).
- Gerry Mulligan Quartet: JS says 1952; CJS gives 1953-01-03 and Wikipedia says 1953. Used 1953-01-03.

### 142. Sweet and Lovely — `earliest-known`
- **Earliest:** Guy Lombardo and His Royal Canadians (Carmen Lombardo), **1931-07-17**, New York,
  Columbia 2500-D, matrix W151692 ([DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/2000041188)).
- Gus Arnheim Cocoanut Grove Orchestra / Donald Novis (the No. 1 hit): **1931-07-19**, Victor 22770,
  matrix PBVE-61099 ([DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/800031544)). JS says
  "summer of 1931" — consistent.
- Russ Columbo 1931-09-09 (DAHR BRC-70224); Bing Crosby 1931-09-14 with Victor Young (Wikipedia).
- JS speculates Crosby sang it with Arnheim before leaving; no recording of that is known.
- Doubt: Lombardo beats Arnheim by only two days; Ben Bernie's 1931 session date was not found and
  could in principle be earlier.

### 143. Gone with the Wind — `earliest-known`
- **Earliest:** Guy Lombardo (Carmen Lombardo), **1937-05-28** (CJS).
- Then Claude Thornhill/Maxine Sullivan 1937-06-14, Horace Heidt/Larry Cotton (No. 1) 1937-06-16 (CJS);
  Lennie Hayton/Paul Barry 1937-07-01, Decca 1341, matrix 62320 (DAHR via search snippet).
- JS: the 1946 Esquire All-American session (Hodges/Byas) was one of its first jazz recordings; CJS
  dates it only "1946".

### 144. Old Folks — `earliest-known`
- **Earliest:** Larry Clinton Orchestra / Bea Wain, **1938-09-01**, Victor 26056, matrix BS-026689
  ([DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/200033443)). JS: "introduced by" Clinton.
- Mildred Bailey 1938-09-14, Vocalion 4432, ARC matrix 23466
  ([DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/2000666405)); Bing Crosby, Decca matrix
  C 91512, 1938-10-14 (date from a single DAHR reissue listing — partly confirmed).
- No CJS page. Don Byas 1946-05-17 confirmed by jazzdisco (Savoy 628).

### 145. Three Little Words — `earliest-known`
- **Earliest:** Duke Ellington Orchestra with the Rhythm Boys (Crosby, Barris, Rinker), **1930-08-26**,
  Hollywood, Victor (CJS and Wikipedia agree). Recorded before the film Check and Double Check opened.
  JS mentions a Crosby test recording made for the film; it is undated and not known to survive.

### 146. Flamingo — `earliest-known`
- **Earliest:** Duke Ellington Famous Orchestra / Herb Jeffries, **1940-12-28**, Victor (JS and CJS).
  Both say this record introduced the song; neither says "first recording" outright.
- No Wikipedia article for the song was found.

### 147. Like Someone in Love — `earliest-known`
- **Earliest:** Bing Crosby, **1944-05-03**, Los Angeles, Decca 18640, matrix L 3410 (DAHR via search
  snippet). Film introducer Dinah Shore recorded it 1944-11-21, Victor 20-1617, matrix D4VB-1042
  ([DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/300001912)).
- No CJS page. Modern dates from jazzdisco.org; Chet Baker from Wikipedia (album) and reissue notes.

### 148. C Jam Blues — `earliest-known` (first under another title)
- **Earliest:** Barney Bigard and His Orchestra (Ellington unit), **"C" Blues**, **1941-09-29**,
  Hollywood, Bluebird B-11581, matrix PBS-061690
  ([DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/200049317)). Personnel (Ray Nance,
  Juan Tizol, Bigard, Harry Carney, Blanton, Greer; piano Ellington or Strayhorn) differs by source.
- **Full orchestra, as "C Jam Blues":** 1942-01-21, Victor 27856, matrix BS-070683
  ([DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/200053345)). DAHR places it in
  **Chicago**; don't say Hollywood. JS calls this the first recording under the title (not counting the
  Soundie).
- A search snippet mentioned an earlier Victor "C jam blues" take made in Hollywood on 1941-12-02
  (matrix 061943). **Not verified** — worth a second look; if real, it is the earliest under the
  "C Jam Blues" title. The Soundie *Jam Session* (late 1941) soundtrack is also undated.
- No CJS page.

### 149. Sometimes I'm Happy — `earliest-known`
- **Earliest:** Victor Arden–Phil Ohman Orchestra, **1927-04-08**, New York, Brunswick 3527, matrices
  E22320–E22323 ([DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/2000223545)).
- Charles King & Louise Groody (the show's stars) 1927-04-12, Camden, Victor 20609, matrix BVE-38601
  ([DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/800012861)); CJS gives the same date.
  CJS's text says they recorded it "two days after the show premiered in New York", which conflicts
  with its own date (Broadway opening was late April 1927); the session date was kept.
- Roger Wolfe Kahn / Franklyn Baur 1927-04-14 (CJS).
- JS says "Come On and Pet Me" was recorded by Mary McCarty in the 1920s; this looks doubtful and was
  not used. No 1925 (A Night Out) recording found.
- JS mentions a 1927 Red Nichols recording (Jimmy Dorsey, Artie Schutt, Vic Berton); CJS lists only a
  Red Nichols Five Pennies version of 1930-01-24. The 1927 date was not confirmed.

### 150. Gee Baby, Ain't I Good to You — `documented`
- **First:** McKinney's Cotton Pickers, Don Redman vocal, **1929-11-05**, Victor (issued as "Gee,
  Ain't I Good to You"). JS: "the premier recording"; Wikipedia and CJS give the date.
- JS: not recorded again until Chu Berry (1941-08-28, CJS). King Cole Trio 1943-11-30, C.P. MacGregor
  Studios, Hollywood (Wikipedia, CJS).

## Pending Spotify match

Columns: Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style. Lengths are left blank where no source gave one; pre-1950 78 sides run about 2:30–3:30.

### 141. Moonlight in Vermont (aim: 8–12)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Billy Butterfield Orch., Margaret Whiting (**earliest**) | Johnny Guarnieri, Carl Kress, Bob Haggart | 1944-09-20 | CJS | Capitol 78 | *Capitol Collectors Series* (Whiting) | | Swing-era vocal |
| King Cole Trio (instrumental) | Oscar Moore, Johnny Miller | 1947-08-13 | CJS | Capitol | *Instrumental Classics* | | Piano trio / swing |
| Johnny Smith Quintet | Stan Getz, Sanford Gold, Eddie Safranski, Don Lamond | 1952-03-11 | CJS; jazzdisco (Roost R1108) | Roost | *Moonlight in Vermont* / *The Definitive Stan Getz* | | Cool jazz |
| Marian McPartland Trio | Max Wayne, Mousie Alexander | 1952-12-12 | CJS | Savoy | *All My Life* | | Piano trio |
| Gerry Mulligan Quartet | Chet Baker, Carson Smith, Chico Hamilton | 1953-01-03 | CJS; Wikipedia (1953) | Pacific Jazz | *Gerry Mulligan Quartet* compilations | | West Coast cool |
| Betty Carter | Ray Bryant, Wendell Marshall, Jo Jones | 1955-05-13 | CJS | Epic | *Meet Betty Carter and Ray Bryant* | | Vocal jazz |
| Ella Fitzgerald & Louis Armstrong | Oscar Peterson, Herb Ellis, Ray Brown, Buddy Rich | 1956-08-16 | CJS | *Ella and Louis* (Verve) | same | | Vocal jazz |
| Billie Holiday | Harry Edison, Ben Webster, Jimmy Rowles, Barney Kessel | 1957-01-03 | CJS | *Songs for Distingué Lovers* (Verve) | same / *Billie Holiday for Lovers* | | Vocal jazz |
| Frank Sinatra | Billy May Orch. | 1957-10-03 | CJS | *Come Fly with Me* (Capitol) | same | | Vocal / pop |
| Ahmad Jamal Trio | Israel Crosby, Vernell Fournier | 1958-01-16 | CJS | Argo | *Cross Country Tour 1958–1961* | | Piano trio |
| Stan Getz with Claus Ogerman Orch. | Kenny Burrell, George Duvivier | 1963-10-28 | CJS; jazzdisco | *Reflections* (Verve) | same | | Jazz with strings |
| Joe Pass (solo) | | 1992-08-20 | CJS | *Unforgettable* (Pablo) | same | | Solo guitar |

### 142. Sweet and Lovely (aim: 8–12)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Guy Lombardo Royal Canadians, Carmen Lombardo (**earliest**) | | 1931-07-17 | DAHR W151692 | Columbia 2500-D | Lombardo compilations | | Sweet dance band |
| Gus Arnheim Cocoanut Grove Orch., Donald Novis | | 1931-07-19 | DAHR PBVE-61099 | Victor 22770 | 1930s compilations | | Dance band |
| Bing Crosby | Victor Young Orch. | 1931-09-14 | Wikipedia | Brunswick 78 | *The Essentials* / Crosby compilations | | Crooner |
| Thelonious Monk Trio | Gary Mapp, Art Blakey | 1952-10-15 | jazzdisco | Prestige 795 | *Thelonious Monk Trio* | | Bebop |
| Cecil Taylor Quartet | Steve Lacy, Buell Neidlinger, Dennis Charles | 1956-09-14, Boston | jazzdisco | *Jazz Advance* (Transition) | same | | Avant-garde |
| Ella Fitzgerald | | released 1959, session date not found | — | *Sweet Songs for Swingers* (Verve) | same | | Vocal jazz |
| Bill Evans Trio | Scott LaFaro, Paul Motian | 1961-02-02 | jazzdisco | *Explorations* (Riverside) | same | | Piano trio |
| Thelonious Monk Quartet | Charlie Rouse, John Ore, Frankie Dunlop | 1962-11-06 | jazzdisco | *Monk's Dream* (Columbia) | same | | Bebop / hard bop |
| Lou Donaldson | Duke Pearson arr., Freddie Hubbard | released 1967, session date not confirmed | — | *Lush Life* (Blue Note) | same | | Hard bop with orchestra |

Note: Cecil Taylor personnel is from general knowledge of *Jazz Advance*; confirm before use. Flip
Phillips (1944) and Dexter Gordon (1947) versions: dates not found.

### 143. Gone with the Wind (aim: 8–12)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Guy Lombardo, Carmen Lombardo (**earliest**) | | 1937-05-28 | CJS | Victor 78 | Lombardo compilations | | Sweet dance band |
| Claude Thornhill Orch., Maxine Sullivan | Frankie Newton, Buster Bailey, John Kirby | 1937-06-14 | CJS | Vocalion 78 | Maxine Sullivan compilations | | Swing vocal |
| Horace Heidt, Larry Cotton (No. 1) | | 1937-06-16 | CJS | Brunswick 7913 | 1930s compilations | | Dance band |
| Art Tatum (solo) | | 1937-11-29 | CJS; DAHR (Decca 62822) | Decca | *Art Tatum's Finest Hour* | | Stride / solo piano |
| Stan Getz Quartet | Al Haig, Tommy Potter, Roy Haynes | 1950-05-17 | CJS; jazzdisco | Roost 516 | *The Complete Roost Recordings* | | Cool jazz |
| Clifford Brown Ensemble | Zoot Sims, Bob Gordon, Russ Freeman, Shelly Manne | 1954-08-13 | CJS | Pacific Jazz | *Jazz Immortal* | | West Coast |
| Julie London | Barney Kessel, Ray Leatherwood | 1955 (day not given) | CJS | *Julie Is Her Name* (Liberty) | same | | Vocal |
| Dave Brubeck Quartet | Paul Desmond, Gene Wright, Joe Morello | 1959-04-22 | CJS | *Gone with the Wind* (Columbia) | same | | Cool jazz |
| Wes Montgomery Quartet | Tommy Flanagan, Percy Heath, Albert Heath | 1960-01 (CJS 01-28; jazzdisco "Jan 26 and 28") | CJS; jazzdisco | *The Incredible Jazz Guitar* (Riverside) | same | | Hard bop |
| Ella Fitzgerald (live, Berlin) | Paul Smith, Jim Hall | 1960-02-13 | CJS | *Mack the Knife: Ella in Berlin* (Verve) | same | | Vocal jazz |
| Ben Webster & Kenny Drew Trio | NHØP, Alex Riel | 1965-01-31 | CJS | Copenhagen live | *Gone with the Wind* (1201 Music) | | Mainstream |

### 144. Old Folks (aim: 8–11)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Larry Clinton Orch., Bea Wain (**earliest**) | | 1938-09-01 | DAHR BS-026689 | Victor 26056 | Clinton compilations | | Swing / dance band |
| Mildred Bailey | | 1938-09-14 | DAHR ARC 23466 | Vocalion 4432 | *Mildred Bailey 1938* | | Swing vocal |
| Bing Crosby (with Bob Crosby's band per JS) | | 1938-10-14 (partly confirmed) | DAHR reissue listing | Decca | Crosby compilations | | Crooner |
| Don Byas Quartet | | 1946-05-17 | jazzdisco (Savoy 628) | Savoy | *Savoy Jam Party* | | Swing-to-bop tenor |
| Wes Montgomery–Harold Land Quintet | Buddy & Monk Montgomery, Tony Bazley | 1958-04-18 (listed unissued on the LP) | jazzdisco | later on *Far Wes* CD | *Far Wes* | | Hard bop |
| Kenny Dorham | Tommy Flanagan, Paul Chambers, Art Taylor | 1959-11-13 | jazzdisco | *Quiet Kenny* (New Jazz) | same | | Hard bop |
| Jimmy Smith | Ike Quebec | 1960-03-22 | jazzdisco | *Open House* (Blue Note, later) | *Open House / Plain Talk* | | Soul jazz / organ |
| Miles Davis Quintet | Hank Mobley, Wynton Kelly, Paul Chambers, Jimmy Cobb | 1961-03-20 | jazzdisco | *Someday My Prince Will Come* (Columbia) | same | | Hard bop |
| Keith Jarrett Trio | Gary Peacock, Jack DeJohnette | released 1991 (*The Cure*, live 1990); day not confirmed | — | ECM | *The Cure* | | Contemporary piano trio |

Kenny Dorham and Miles Davis sidemen are from general knowledge of those albums; confirm before use.

### 145. Three Little Words (aim: 8–12)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington Orch. & Rhythm Boys (**earliest**) | Bing Crosby, Harry Barris, Al Rinker | 1930-08-26, Hollywood | CJS; Wikipedia | Victor 78 | *Ebony Rhapsody* / Ellington Victor compilations | | Early jazz / vocal |
| Ethel Waters | Ben Selvin Orch. | 1930-11-28 | CJS | Columbia 78 | Waters compilations | | Vocal |
| Claude Hopkins Orch. | | 1934-04-06 | CJS | 78 | Hopkins compilations | | Swing |
| Ella Fitzgerald Famous Orch. | Taft Jordan | 1941-01-08 | CJS | Decca | *Early Years* | | Swing vocal |
| Kansas City Six (Lester Young) | Bill Coleman, Dicky Wells, Joe Bushkin, Jo Jones | 1944-03-28 | CJS | Commodore | *The Kansas City Sessions* | | Swing (small group) |
| Stan Getz with Oscar Peterson Trio | Ray Brown, Herb Ellis | 1957-10-10 | CJS; jazzdisco | Verve | *Stan Getz and the Oscar Peterson Trio* | | Mainstream |
| Milt Jackson & John Coltrane | Hank Jones, Paul Chambers, Connie Kay | 1959-01-15 | CJS | *Bags & Trane* (Atlantic) | same | | Hard bop |
| Willis Jackson–Jack McDuff | Bill Jennings | 1959-05-25 | CJS | Prestige | *Together Again* | | Soul jazz / organ |
| Carmen McRae | Ernie Wilkins Orch. | 1959-11-10 | CJS | Kapp | *Here to Stay* (check) | | Vocal jazz |
| Sonny Rollins Trio | Bob Cranshaw, Mickey Roker | 1964-06-24 | CJS | RCA | *Now's the Time* (check) | | Post-bop |
| Branford Marsalis Trio | Milt Hinton, Jeff "Tain" Watts | 1988-01 | CJS | *Trio Jeepy* (Columbia) | same | | Contemporary |

### 146. Flamingo (aim: 8–12)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington Famous Orch., Herb Jeffries (**earliest**) | Strayhorn arr., Blanton, Webster, Hodges | 1940-12-28 | CJS; JS | Victor 78 | *Never No Lament: The Blanton–Webster Band* | | Swing / vocal |
| Eddie Heywood Trio | Johnny Hodges, Shelly Manne | 1944-05-26 | CJS | Commodore | *Shelly Manne and Friends* | | Swing (small group) |
| Duke Ellington & Billy Strayhorn (piano duet) | | 1950-10-03 | CJS | Mercer | *Great Times!* | | Piano duet |
| Earl Bostic Orch. (R&B No. 1) | Gene Redd, Jimmy Cobb | 1951-01-10 | CJS | King | Bostic King compilations | | Jump / R&B |
| Benny Carter Quartet with Joe Glover Orch. | | 1953-12-31 | CJS | Norgran | *New Jazz Sounds* | | Jazz with strings |
| Stan Getz Quintet | Bob Brookmeyer, John Williams | 1954-11-09 | CJS; jazzdisco | Norgran/Verve | *Stan Getz and the Cool Sounds* | | Cool jazz |
| Charles Mingus | Clarence Shaw, Jimmy Knepper | 1957-08-06 | CJS | *Tijuana Moods* (RCA) | same | | Post-bop |
| Jimmy Smith | Lee Morgan, Kenny Burrell, Art Blakey | 1958-02-25 | CJS; jazzdisco | *The Sermon!* (Blue Note) | same | | Soul jazz / organ |
| Dave Brubeck Quartet (live Newport) | Paul Desmond | 1958-07-28 | CJS | *Newport 1958* (Columbia) | same | | Cool jazz |
| Carmen McRae | Ben Webster | 1958-08-06 | CJS | *Birds of a Feather* (Decca) | same | | Vocal jazz |
| Oscar Peterson & Stéphane Grappelli | NHØP, Kenny Clarke | 1973-02-22 | CJS | Paris | *Jazz in Paris* | | Mainstream |
| Terry Gibbs | Frank Morgan, Tito Puente | 1986-05-10 | CJS | *The Latin Connection* (Contemporary) | same | | Latin jazz |

### 147. Like Someone in Love (aim: 8–12)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Bing Crosby (**earliest**) | | 1944-05-03 | DAHR L 3410 | Decca 18640 | Crosby compilations | | Crooner |
| Dinah Shore | | 1944-11-21 | DAHR D4VB-1042 | Victor 20-1617 | Shore compilations | | Pop vocal |
| Chet Baker | Russ Freeman, Jimmy Bond | 1956-07 (23 or 30) | Wikipedia (*Chet Baker Sings*) | *Chet Baker Sings* (Pacific Jazz, 1956 ed.) | same | ~2:26 | West Coast vocal |
| Stan Getz Quartet | | 1956-11-24 | jazzdisco | *The Steamer* (Verve) | same | | Cool jazz |
| John Coltrane Trio | Earl May, Art Taylor | 1957-08-16 | jazzdisco | *Lush Life* (Prestige) | same | | Hard bop |
| Ella Fitzgerald | Frank DeVol Orch. | released 1958, session date not found | — | *Like Someone in Love* (Verve) | same | | Vocal jazz |
| Art Farmer | Benny Golson, Bill Evans | 1958 (Sept sessions; day not confirmed) | — | *Modern Art* (UA) | same | | Hard bop |
| Art Blakey Jazz Messengers | Lee Morgan, Wayne Shorter, Bobby Timmons | 1960-08-14 | jazzdisco | *Like Someone in Love* (Blue Note) | same | | Hard bop |
| Eric Dolphy & Booker Little (live Five Spot) | Mal Waldron, Richard Davis, Ed Blackwell | released on *At the Five Spot Vol. 2*; 1961 (day not confirmed) | JS (1961) | Prestige | same | ~20:00 | Post-bop |
| Björk | Corky Hale (harp) | released 1993, session date not found | Wikipedia | *Debut* | same | | Art pop |

Coltrane trio sidemen from general knowledge of *Lush Life*; confirm.

### 148. C Jam Blues (aim: 8–12)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Barney Bigard Orch., "C" Blues (**earliest**, other title) | Ray Nance, Juan Tizol, Harry Carney, Jimmy Blanton, Sonny Greer | 1941-09-29, Hollywood | DAHR PBS-061690 | Bluebird B-11581 | Ellington small-group compilations | | Swing (small group) |
| Duke Ellington Famous Orch. | Nance, Rex Stewart, Webster, Nanton, Bigard | 1942-01-21, Chicago | DAHR BS-070683 | Victor 27856 | *Never No Lament* | | Big-band swing |
| Louis Armstrong All Stars (live) | Jack Teagarden, Barney Bigard, Dick Cary, Arvell Shaw, Sid Catlett | 1947-11-30, Boston | Louis Armstrong House Museum; library catalog | *Satchmo at Symphony Hall* (Decca) | same | | Dixieland / mainstream |
| Oscar Peterson (JATP, Carnegie Hall) | | 1952-09-13 | jazzdisco | Mercury | JATP compilations | | Mainstream |
| Clark Terry | Tyree Glenn | released 1957, day not confirmed | JS | *Duke with a Difference* (Riverside) | same | | Mainstream |
| Duke Ellington & Louis Armstrong, "Duke's Place" | Trummy Young, Bigard, Mort Herbert, Danny Barcelona | 1961-04 (April 3 or 4) | Louis Armstrong House Museum; Jazz Journal | Roulette | *The Great Summit* | | Vocal / mainstream |
| Oscar Peterson Trio | Ray Brown, Ed Thigpen | 1962-12 (15 or 16) | jazzdisco | *Night Train* (Verve) | same | | Piano trio |
| Charles Mingus (live Carnegie Hall) | Rahsaan Roland Kirk | released on *Mingus at Carnegie Hall*, 1974; day not confirmed here | JS (1974) | Atlantic | same | | Post-bop |

### 149. Sometimes I'm Happy (aim: 8–12)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Victor Arden–Phil Ohman Orch. (**earliest**) | | 1927-04-08, New York | DAHR E22320–E22323 | Brunswick 3527 | 1920s compilations | | Dance band |
| Charles King & Louise Groody | Frank Banta (p) | 1927-04-12, Camden | DAHR BVE-38601; CJS | Victor 20609 | show-music compilations | | Broadway vocal |
| Roger Wolfe Kahn Orch., Franklyn Baur | | 1927-04-14 | CJS | Victor 20599 | 1920s compilations | | Dance band |
| Benny Goodman Orch. | Bunny Berigan, Gene Krupa; Henderson arr. | 1935-07-01 | CJS | Victor 25090 | *The King of Swing* | | Swing |
| Benny Goodman Orch. (Carnegie Hall) | Harry James, Jess Stacy | 1938-01-16 | CJS | Columbia (1950) | *Live at Carnegie Hall 1938* | | Swing |
| Lester Young Quartet | Johnny Guarnieri, Slam Stewart, Sid Catlett | 1943-12-28 | CJS | Keynote | Keynote compilations / *Lester Young Story* | | Swing (small group) |
| Bud Powell Trio | Curley Russell, Max Roach | 1950-02 | CJS | Verve | *Jazz Giant* | | Bebop |
| King Pleasure | John Lewis, Dave Lambert Singers | 1953-09-29 | CJS | Prestige | *King Pleasure Sings* | | Vocalese |
| Carmen McRae | Dick Katz, Mundell Lowe | 1955-06-14 | CJS | *By Special Request* (Decca) | same | | Vocal jazz |
| Bennie Green Sextet | Charlie Rouse, Cándido | 1955-06-10 | CJS | Prestige | *Blows His Horn* | | Hard bop / Latin |
| Jimmy Smith Trio | Kenny Burrell, Philly Joe Jones | 1958-02-26 | CJS; jazzdisco | Blue Note | *Softly as a Summer Breeze* | | Organ / soul jazz |
| Joe Williams with Harry Edison | | 1961-07 | CJS | Roulette | *Together / Have a Good Time* | | Vocal / blues |
| Sun Ra Arkestra | John Gilmore, June Tyson | 1982-09 | CJS | *Nuclear War* | same | | Free / avant-garde |

### 150. Gee Baby, Ain't I Good to You (aim: 8–12)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| McKinney's Cotton Pickers, Don Redman (**first**) | Benny Carter, Coleman Hawkins, Joe Smith | 1929-11-05 | Wikipedia; CJS | Victor 78 | McKinney compilations | | Early jazz / big band |
| Chu Berry Jazz Ensemble | Hot Lips Page (voc), Clyde Hart, Al Casey | 1941-08-28 | CJS | Commodore | *Blowin' Up a Breeze* / Commodore compilations | | Swing |
| King Cole Trio | Oscar Moore, Johnny Miller | 1943-11-30, Hollywood | Wikipedia; CJS | Capitol | *The Best of the Nat King Cole Trio: Vocal Classics* | | Vocal / piano trio |
| Count Basie Orch., Jimmy Rushing | Lester Young, Harry Edison | 1944-05-27 | CJS | V-Disc | Basie V-Disc compilations | | Swing |
| Billie Holiday (JATP Carnegie Hall) | Buck Clayton, Lester Young | 1946-06-03 | CJS | Clef | *The Billie Holiday Story* / JATP | | Vocal jazz |
| Billie Holiday | Harry Edison, Ben Webster, Jimmy Rowles | 1957-01-09 | CJS | Verve | *Billie Holiday for Lovers* | | Vocal jazz |
| Stanley Turrentine & The Three Sounds | Gene Harris | 1960-12-16 | CJS | *Blue Hour* (Blue Note) | same | | Soul jazz |
| Art Blakey Jazz Messengers | Lee Morgan, Wayne Shorter, Curtis Fuller, Bobby Timmons | 1961-06-14 | CJS; jazzdisco | *The Jazz Messengers* (Impulse!) | same | | Hard bop |
| Kenny Burrell Trio | Major Holley, Bill English | 1963-01-08 | CJS | *Midnight Blue* (Blue Note) | same | | Soul jazz / blues |
| Dizzy Gillespie (live Newport) | James Moody, Kenny Barron | 1964-07-05 (JS says 1963) | CJS | *Dizzy for President* | same | | Bebop |
| Cassandra Wilson | Mulgrew Miller | 1988-02 | CJS | *Blue Skies* (JMT) | same | | Contemporary vocal |
| Diana Krall | Russell Malone, Paul Keller | 1995-10-03 | CJS | *All for You* (Impulse!/GRP) | same | | Contemporary vocal |

## Other date decisions

| Recording | Decision | Why |
|---|---|---|
| Mulligan Quartet, "Moonlight in Vermont" | `1953-01-03` | JS says 1952; CJS and Wikipedia say 1953. |
| Cecil Taylor, "Sweet and Lovely" | `1956-09-14` | jazzdisco; JS also says 1956. |
| Wes Montgomery, "Gone with the Wind" | `1960-01` | CJS gives the 28th; jazzdisco gives the session as Jan 26 and 28. |
| King/Groody, "Sometimes I'm Happy" | `1927-04-12` | DAHR and CJS date; CJS's prose ("two days after the NY premiere") contradicts it. |
| Ellington, "C Jam Blues" | `1942-01-21`, Chicago | DAHR; not Hollywood. |
| Gillespie, "Gee Baby" | `1964-07-05` | CJS; JS says 1963 for *Dizzy for President*. Doubtful — check. |

## Spotify matching

Done 2026-11-11 with `tracks:search` (92 query lines in one call, plus a 4-line re-search of candidates that found nothing; no DAILY CAP or RATE LIMITED; no query lines left unrun). Candidates marked year-only, release-only or unverified in the table above were not searched. Matches use the album/label release that holds the session, plus track length; Spotify release dates were not used.

### 141. Moonlight in Vermont (12)
Matched: Whiting/Butterfield (Capitol Collectors Series, 3:12; titled "1945 Version" — the 1944 session, slightly doubtful), King Cole Trio (Instrumental Classics, 3:14), Smith/Getz (Complete Roost Recordings, 3:15), McPartland (On Savoy, 3:04; All My Life is 2:59, a different transfer), Mulligan/Baker (Complete Gerry Mulligan Quartet with Chet Baker, 4:10, track title names Jan 3, 1953), Betty Carter (Meet Betty Carter and Ray Bryant, 3:26), Ella and Louis (Ella and Louis, 3:42), Holiday (Billie Holiday For Lovers, 3:47, compiles Songs for Distingué Lovers), Sinatra (Come Fly with Me Expanded, 3:32), Jamal (Cross Country Tour, 3:09), Getz (Reflections, 2:25), Pass (Unforgettable, 3:28).

### 142. Sweet and Lovely (6)
Matched: Lombardo (Hits Collection Vol. 1 1927-37, 3:14; budget compilation, only a plausible provenance), Crosby (Classic Crosby 1930-1934, 3:03), Monk Trio (Thelonious Monk Trio, 3:30), Cecil Taylor (Jazz Advance, 6:39), Bill Evans (Explorations, 5:52), Monk 1962 (Monk's Dream, 7:52).
Left out: Arnheim/Novis (only a 3:59 transfer, too long for the 78), Ella (no session date).

### 143. Gone with the Wind (8)
Matched: Maxine Sullivan (Selected Hits Vol. 1, 2:45; budget compilation), Heidt (Hits Collection 1937-45, 2:56), Tatum (Finest Hour, 2:50), Getz (Complete Roost, 2:56), Clifford Brown (Jazz Immortal RVG, 3:40), Brubeck (Gone with the Wind, 6:21), Wes Montgomery (Incredible Jazz Guitar, 6:24), Ella in Berlin (2:34).
Left out: Lombardo 1937 and Ben Webster/Kenny Drew 1965 (not found, searched twice), Julie London (year only). The first recording is not on Spotify.

### 144. Old Folks (6)
Matched: Clinton/Wain (All The Hits And More 1937-48, 3:08), Mildred Bailey (Complete Columbia Recording Sessions Vol. 2 - 1938, 2:58), Byas (Savoy Jam Party, 3:02), Dorham (Quiet Kenny, 5:13), Jimmy Smith (Open House, 4:48), Miles Davis (Someday My Prince Will Come, 5:14).
Left out: Crosby (not found, searched twice), Wes Montgomery/Harold Land (unissued, no date) and Keith Jarrett (no session date).

### 145. Three Little Words (8)
Matched: Ellington/Rhythm Boys (Ellington In Order Vol. 3, take 1, 3:05), Ethel Waters (Selected Favorites Vol. 9, 3:08), Ella 1941 (Complete Jazz Series 1940-1941, track dated 01-08-41), Kansas City Six (The Best of Lester Young, 2:52), Getz/Peterson (6:39), Jackson/Coltrane (Bags & Trane, 7:27), Willis Jackson/McDuff (Together Again!, 4:59), Carmen McRae (Something To Swing About, 1:51).
Left out: Claude Hopkins (only "Live" and generic compilation hits, unclear which is the 1934 session), Sonny Rollins (Impulse! 6:57 is the 1965 session; the 1964 RCA track could not be confirmed), Branford Marsalis (month-only date, not searched).

### 146. Flamingo (11)
Matched: Ellington (Never No Lament, 3:22), Heywood (Complete Jazz Series 1944, track dated 05-26-44), Ellington/Strayhorn (Great Times!, 2:56), Bostic (The Best Of Bostic, 2:42; budget compilation), Benny Carter (Verve Story, 2:50), Getz (Stan Getz and the Cool Sounds, 7:36), Mingus (Tijuana Moods, 5:34), Jimmy Smith (The Sermon!, 8:02), McRae (Birds of a Feather, 3:43), Peterson/Grappelli (Peterson-Grappelli Quartet Vol. 1, 5:36; not the "Jazz in Paris" album named in the table), Gibbs (The Latin Connection, 4:41).
Left out: Brubeck Newport 1958 (the CJS date 1958-07-28 looks inconsistent with the festival's early-July dates).

### 147. Like Someone in Love (5)
Matched: Crosby (The Best Of Bing Crosby, 3:05), Chet Baker (Chet Baker Sings, 2:26), Getz (The Steamer, 6:30), Coltrane (Lush Life, 4:57), Blakey (Like Someone in Love, 8:04).
Left out: Dinah Shore (only budget compilation), Ella, Art Farmer, Dolphy/Little and Björk (no session date).

### 148. C Jam Blues (4)
Matched: Barney Bigard "C" Blues (The Great Ellington Units, 2:51), Armstrong All Stars (Satchmo at Symphony Hall, 3:30), Ellington/Armstrong "Duke's Place" (The Great Summit, 5:03), Oscar Peterson (Night Train, 3:23).
Left out: Ellington 1942-01-21 (not found, searched twice), Peterson JATP 1952 (no match), Clark Terry and Mingus (no session date).

### 149. Sometimes I'm Happy (9)
Matched: Roger Wolfe Kahn (Ain't She Sweet? The Original Charleston 1927, 2:56; compilation), Goodman 1935 (The Birth Of Swing, 3:45), Goodman Carnegie Hall (4:13), Lester Young (Complete Keynote Collection 1, 3:06), Bud Powell (Jazz Giant, 3:38), King Pleasure (2:56), McRae (By Special Request, 2:32), Bennie Green (Blows His Horn, 3:54), Jimmy Smith (Softly as a Summer Breeze, 8:23).
Left out: Arden/Ohman and King/Groody (no Spotify track), Joe Williams (month only) and Sun Ra (not searched).

### 150. Gee Baby, Ain't I Good to You (8)
Matched: McKinney's Cotton Pickers (The Band Don Redman Built, 3:27), Chu Berry (Leon "Chu" Berry Vol. 2, 4:12), King Cole Trio (Complete Capitol Recordings, 2:56), Billie Holiday 1957 (Billie Holiday For Lovers, 5:34), Turrentine/Three Sounds (Blue Hour, 5:23), Blakey (Impulse!, 4:58), Kenny Burrell (Midnight Blue, 4:25), Diana Krall (All for You, 4:07).
Left out: Basie 1944 (V-Disc not identifiable), Holiday 1946 JATP (not found), Gillespie (date doubtful), Cassandra Wilson (month only, not searched).

### Query lines not run
None; the search finished without DAILY CAP.

## Top-up pass (Nov 2026)

First recordings checked, none replaced. Pending (query lines not yet run, Spotify block): 142-01..04, 144-01..04, 147-01..04, 148-01..05. #142, #144, #147 and #148 are unchanged until then. Candidate notes: `.matching/topup/111-150/candidates.md`.

Update (query lines now run): the "Pending" note above is resolved.
- **#142 Sweet and Lovely (+2, now 8):** Mulligan Meets Monk 1957-08 (7:17), Lou Donaldson *Lush Life* 1967-01-20 (5:58 CD bonus track, first issued 1980). Left out: Mulligan Sextet 1955-10-22 (Spotify 5:05, but the album article lists 2:40 and no longer edition, so a different take or release; removed on recheck); Ella *Sweet Songs for Swingers* (sessions 1958-11-24 / 1959-07-11, no track date or release date read).
- **#144 Old Folks (+4, now 10):** Max Roach 1958-11-04 (4:22), Jarrett *The Cure* 1990-04-21 (11:18), Pat Metheny 1989-12-21 (6:36), Ernestine Anderson 1980-08 (7:13; some listings say 1981, ECU catalog and AllMusic say Aug 1980).
- **#147 Like Someone in Love (+4, now 9):** Ella 1957-10 (3:10), Art Farmer 1958-09 (5:57), Dolphy/Little 1961-07-16 (19:56; album article lists 19:58 for the original Vol. 2 LP, recorded 16 July 1961, so it matches), Björk *Debut* (4:33, release 1993-07-05 with `dateIsRelease`).
- **#148 C Jam Blues (+2, now 6):** Mingus Carnegie Hall 1974-01-19 (24:39), Clark Terry *Duke with a Difference* 1957 (3:04). Left out: Ellington 1942 (only later remakes), Doggett (no album match), Miller/NHOP (2020 album, no date).
