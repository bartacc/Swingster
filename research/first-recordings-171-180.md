# Research notes: first recordings and recording dates (#171–#180)

These notes record how Swingster decides, for each tune in this batch, which recording was the
**first**, and how the recording dates in [`src/data/songs-171-180.ts`](../src/data/songs-171-180.ts)
were chosen. Written in November 2026.

**Status:** Spotify matching done on 2026-11-12 (see "Spotify matching" at the end).

## Method

**Sources, in order of reliance**

| Source | Used for | Notes |
|---|---|---|
| [JazzStandards.com](https://www.jazzstandards.com/compositions/index.htm) song pages (`compositions-1/`) | Song history, origin, recommendations | Read from the local page-text dumps. Year-level dates only, and a few are wrong (see below). |
| [ClassicJazzStandards.com](https://www.classicjazzstandards.com/songs/songs-alphabetical-order/) (CJS) | Dated recording lists (YYYY.MM.DD) | Pages exist only for I'm Getting Sentimental Over You and That Old Black Magic. |
| [UCSB DAHR](https://adp.library.ucsb.edu/) | 78-rpm matrix dates | Read via search-result snippets; direct fetches return 403. |
| [jazzdisco.org](https://www.jazzdisco.org/) artist discographies | LP-era session dates and personnel | Fetched once per artist. No pages for Basie, Ellington, Henderson, Hawkins, Lester Young, Django, Tatum, Bechet. |
| Wikipedia song and album articles | First recordings (Black Magic, Sentimental, Woody'n You, Imagination); album session dates | Album dates taken from infobox "recorded" fields. |
| MusicBrainz, Syncopated Times | Cross-checks (Buster Bailey, Squeeze Me) | Via search snippets. |
| SecondHandSongs | Not used | Behind a bot check. |

The shared web-search budget ran out part-way through; the remaining dates come from jazzdisco.org
and Wikipedia fetched directly. Candidates that could not be dated were left out (listed per song).

**Certainty labels** (`firstRecording.certainty`): `documented` = a source explicitly says this was
the first recording; `earliest-known` = the earliest dated recording we found.

**Rules:** session dates only, never release or reissue dates; when sources disagree on the day, the
date is shortened to what they agree on; stage or film premieres don't count as recordings.

## Per-song findings

### 171. Squeeze Me — `documented`
- **First:** William "Buster" Bailey (cl), Clarence Todd (p), Buddy Christian (bj), **1925-05**, New
  York, Banner 1563 (also Domino 3534, Regal 9863; Oriole 442 as "Billy Ward").
- JazzStandards.com: "An obscure 1925 recording by clarinetist Buster Bailey is the inauspicious
  debut of 'Squeeze Me'". jazzdisco.org gives the session as "NYC, May 20–27, 1925"; MusicBrainz says
  May 20. Only the month is used.
- Next: Halfway House Orchestra (Albert Brunies), **1925-09-25**, New Orleans, Columbia W140997 /
  541-D (DAHR) — JS calls it the first *important* recording. Then Clarence Williams' Blue Five with
  Eva Taylor, Armstrong and Hawkins, **1925-10-26**, OKeh 73738 / 8254 (DAHR).
- JS dates Bessie Smith's record to May 1926; DAHR gives the session as **1926-03-05** (May 10 is the
  catalogue/release date).

### 172. Somebody Loves Me — `earliest-known`
- **Earliest:** Paul Whiteman and His Orchestra, **1924-07-11**, New York, Victor B-30380 take 4,
  Victor 19414 (DAHR; Library of Congress National Jukebox agrees). No. 1 hit.
- Wikipedia lists the first recordings as a group (Whiteman, Ray Miller, Marion Harris, Cliff
  Edwards, 1924–25) without naming one first. Ray Miller's date was not found, so it can't be ruled out.
  Aileen Stanley recorded it for Victor in August and on 1924-09-09 (DAHR).

### 173. Woody'n You — `documented`
- **First:** Coleman Hawkins and His Orchestra (Gillespie, Pettiford, Roach, Don Byas, Budd Johnson
  …), **1944-02-16**, New York, Apollo matrix R-1000, Apollo 751 (jazzdisco.org; Wikipedia *Rainbow Mist*).
- JS recommendation text: Hawkins "is responsible for the first recording". Wikipedia: "introduced on
  record in 1944 by Coleman Hawkins".
- Gillespie's big band "Algo Bueno": **1947-12-22**, Victor D7VB-2932 (DAHR; jazzdisco). Not
  December 30 (that date is "Manteca").

### 174. Limehouse Blues — `earliest-known`
- **Earliest:** The Queen's Dance Orchestra (Jack Hylton), **1922-08**, HMV, London, instrumental.
  Date from JS only ("In August, 1922, they introduced"; recut a month later as Jack Hylton's Jazz
  Band). No matrix or day found.
- Wikipedia: the song premiered in the 1921 West End revue *A to Z*; Ferde Grofé cut an Ampico piano
  roll in June 1922 (a roll, not a sound recording). DAHR has a Columbia (UK) 3161 version by the
  "Radio Dance Orchestra" dated **1922-09-14**.
- Gertrude Lawrence recorded it only in 1931.

### 175. One O'clock Jump — `earliest-known`
- **Earliest studio recording:** Count Basie and His Orchestra (Lester Young, Herschel Evans, Buck
  Clayton), **1937-07-07**, New York, Decca 62332 / Decca 1363 (DAHR).
- JS and Wikipedia call it "the original" recording, but JS dates it wrongly to Basie's first Decca
  session (January 21, 1937) and also says a June 1937 broadcast already closes with the tune.
  Wikipedia says "Decca in June 1937". Because an earlier broadcast recording may exist, the label is
  `earliest-known`.

### 176. I'm Getting Sentimental Over You — `documented`
- **First:** Dorsey Brothers Orchestra, Jean Bowes (vocal), Bunny Berigan (tp), **1932-09-24**, New
  York (CJS; MusicBrainz and a UK Brunswick 1386 listing agree on the date).
- Wikipedia: "first released in 1932 by the Dorsey Brothers Orchestra with Jean Bowes on vocals on
  Brunswick Records". JS: Dorsey's "premier version from 1932". CJS names Columbia as the label; the
  label is left out of the data.
- JS's history text muddles this as "Columbia (36065) on September 24 [1934]"; the second
  recording is Decca, **1934-08-15** (Bob Crosby), per CJS and Wikipedia.
- JS gives the year 1933, the copyright date (Wikipedia).

### 177. Don't Worry 'Bout Me — `earliest-known`
- **Earliest:** Les Brown and His Orchestra, Miriam Shaw (vocal), **1939-02-28**, New York, Victor
  BS-033774, Bluebird B-10161, released 1939-03-15 (DAHR).
- JS: cover versions began "with Les Brown's early big band in February". Cab Calloway introduced it
  at the Cotton Club, but no 1939 Calloway record was found. Hal Kemp had the first hit (Wikipedia).

### 178. Imagination — `earliest-known`
- **Earliest:** Ella Fitzgerald and Her Famous Orchestra, **1940-02-15**, New York, Decca 67198 /
  Decca 3078 (DAHR; Wikipedia). DAHR's matrix page lists Sandy Williams as a credited artist; it is
  Ella's band.
- Others that month: Georgie Auld (February 1940, no day), Glenn Miller **1940-02-19** (Victor
  BS-047067, Bluebird B-10622), Chick Bullock 1940-02-21 (Wikipedia). Fred Waring introduced the song,
  but no dated Waring record was found.

### 179. If I Should Lose You — `earliest-known`
- **Earliest:** Richard Himber and His Ritz-Carlton Hotel Orchestra, Stuart Allen (vocal),
  **1935-10-21**, Victor BS-95540 / Victor 25179 (DAHR).
- JS says Himber recorded it in 1936; that is the chart year (No. 15). No earlier recording found.

### 180. That Old Black Magic — `documented`
- **First:** Gordon Jenkins and His Orchestra, **1942-07-09**.
- Wikipedia: "It was first recorded by Gordon Jenkins and his Orchestra on July 9, 1942." One
  secondary site says Johnny Johnston sang; not confirmed, so not in the data.
- Then (CJS / Wikipedia): Glenn Miller 1942-07-15, Charlie Barnet 1942-07-17, Horace Heidt
  1942-07-23, Judy Garland 1942-07-26, Freddie Slack & Margaret Whiting 1942-07-31.

## Pending Spotify match

None of these has a Spotify ID yet. "Spotify album" is where the track most likely sits (left blank
when no source we read names one); "length" is the range to accept. A pre-1950 78-rpm side runs
about 2:20–3:40. Sources: CJS = the song's ClassicJazzStandards.com page; JD = jazzdisco.org;
JS = JazzStandards.com.

### 171. Squeeze Me (aim: 5–7)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Buster Bailey (**first**) | Clarence Todd, Buddy Christian | 1925-05 (May 20–27), NYC | JD | Banner 1563 | | 2:50–3:10 | Early jazz |
| Halfway House Orchestra | Albert Brunies | 1925-09-25, New Orleans | DAHR W140997 | Columbia 541-D | | 2:50–3:20 | New Orleans jazz |
| Clarence Williams' Blue Five, Eva Taylor | Louis Armstrong, Coleman Hawkins | 1925-10-26, NYC | DAHR 73738 | OKeh 8254 | | 2:50–3:20 | Early jazz / vocal |
| Bessie Smith | Clarence Williams (p) | 1926-03-05, NYC | DAHR W141768 | Columbia 14133-D | *The Complete Recordings, Vol. 3* (JS) | 2:50–3:20 | Classic blues |
| Louis Armstrong and His Hot Five | Earl Hines, Mancy Carr, Fred Robinson | 1928-06-29, Chicago | DAHR W400974 | OKeh 8641 | Hot Five & Hot Seven compilations | 2:50–3:20 | Early jazz |
| Mildred Bailey and Her Alley Cats | Bunny Berigan, Johnny Hodges, Teddy Wilson, Grachan Moncur | 1935-12-06, NYC | DAHR (search snippet, matrix 60203) | Decca | | 2:55–3:10 | Swing vocal |
| Jimmy Smith Trio | Quentin Warren, Donald Bailey | 1962-01-23, Van Gelder Studio | JD | *Plays Fats Waller* (Blue Note BLP 4100) | *Jimmy Smith Plays Fats Waller* (JS sample) | 5:20–5:35 | Soul jazz / organ |

Left out (no date found): Fats Waller & His Rhythm (JS: 1937), Bechet–Spanier Big Four (JS: 1940),
Wild Bill Davison (1944), Johnny Hodges *Side by Side* (1959), Dinah Washington.

### 172. Somebody Loves Me (aim: 6–8)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Paul Whiteman Orch. (**earliest**) | | 1924-07-11, NYC | DAHR B-30380 | Victor 19414 | | 2:50–3:20 | Dance band |
| Fletcher Henderson Orch. | Benny Carter arr., Bobby Stark, Jimmy Harrison (voc), Coleman Hawkins | 1930-10-03 | DAHR W150858 | Columbia 2329-D | | 2:50–3:20 | Hot dance / early swing |
| Teddy Wilson (solo) | | 1934-05-22, NYC | discography snippet (matrix 152751-1) | unissued at the time | Mosaic Wilson set | 2:50–3:10 | Swing piano |
| Lester Young Trio | Nat King Cole, Buddy Rich | 1946 (March–April; one source says Dec 1945) — **partly confirmed** | Wikipedia (search snippet) | Mercury/Clef | *The Lester Young Trio* (JS sample) | 3:45–4:00 | Swing / small group |
| Bud Powell Trio | Curly Russell, Max Roach | 1947-01-10, NYC | JD | Roost 509 | *Bud Powell Trio* (Roost) | 2:50–3:05 | Bebop piano trio |
| The Four Lads | | 1952-08-18 | Wikipedia | Columbia 39865 | | 2:30–3:10 | Pop vocal group |

Left out (no exact date): Ella Fitzgerald *Get Happy!* (sessions 1957–59), Chris Connor (1957),
Erroll Garner Savoy (1949), Bill Charlap (2005), Don Byron *Ivey-Divey* (2004).

### 173. Woody'n You (aim: 8–10)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Coleman Hawkins Orch. (**first**) | Dizzy Gillespie, Don Byas, Clyde Hart, Oscar Pettiford, Max Roach | 1944-02-16, NYC | JD; Wikipedia | Apollo 751 | *Rainbow Mist* (JS) | 2:55–3:05 | Early bebop |
| Dizzy Gillespie Orch., "Algo Bueno" | Chano Pozo (?), John Lewis | 1947-12-22, NYC | DAHR D7VB-2932; JD | Victor 20-3186 | *Complete RCA Victor Recordings* (JS) | 2:50–3:10 | Afro-Cuban big band |
| Miles Davis | J.J. Johnson, Jackie McLean, Gil Coggins, Oscar Pettiford, Kenny Clarke | 1952-05-09, WOR Studios | search (Blue Note session) | Blue Note | *Miles Davis Volume 1* (JS) | 3:20–3:40 | Bebop |
| Bud Powell Trio (live) | Charles Mingus, Roy Haynes | 1953-04-05, Club Kavakos, DC | JD; Wikipedia *Inner Fires* | *Inner Fires* (1982) | same | 7:45–8:00 | Bebop piano trio |
| Dizzy Gillespie & Roy Eldridge, "Algo Bueno" | Oscar Peterson, Herb Ellis, Ray Brown, Louis Bellson | 1954-10-29, NYC | JD | Clef | *Roy and Diz* | 4:00–8:00 | Mainstream |
| Miles Davis Quintet | John Coltrane, Red Garland, Paul Chambers, Philly Joe Jones | 1956-05-11, Van Gelder Studio | JD; Wikipedia | *Relaxin'* (Prestige) | same | 4:55–5:10 | Hard bop |
| Max Roach Quintet | Kenny Dorham, Sonny Rollins, Ray Bryant, George Morrow | 1956-09-19, NYC | JD | *Max Roach + 4* (EmArcy) | same | 4:00–7:00 | Hard bop |
| Sonny Rollins Trio (live) | Wilbur Ware, Elvin Jones | 1957-11-03, Village Vanguard (evening) | JD | *A Night at the Village Vanguard* (Blue Note) | same | 5:00–9:00 | Hard bop (pianoless) |
| Jimmy Smith | Roy Hargrove, Nicholas Payton, Mark Turner, Christian McBride … | 1995-01 (24 and 25), NYC | JD | *Damn!* (Verve) | same (JS sample) | 4:00–8:00 | Contemporary organ |

### 174. Limehouse Blues (aim: 6–8)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Queen's Dance Orch. (Jack Hylton) (**earliest**) | | 1922-08, London — **month from JS only** | JS | HMV | | 2:50–3:20 | British dance band |
| Radio Dance Orchestra | | 1922-09-14 (London) | DAHR (search snippet) | Columbia (UK) 3161 | | 2:50–3:20 | Dance band |
| Sonny Rollins with John Lewis Trio (live) | John Lewis, Percy Heath, Connie Kay | 1958-08-03, Music Inn, Lenox | JD | | *Sonny Rollins and the Big Brass* (JS sample; check it carries the Music Inn track) | 4:00–7:00 | Hard bop |
| Cannonball Adderley Quintet | John Coltrane, Wynton Kelly, Paul Chambers, Jimmy Cobb | 1959-02-03, Chicago | JD | *Cannonball Adderley Quintet in Chicago* (Mercury) | same / *Cannonball & Coltrane* | 4:30–4:50 (avoid the 45 edit) | Hard bop |
| Rosemary Clooney | Nelson Riddle Orch. | 1960 (May 25–June 2 sessions; track day unknown) | Wikipedia | *Rosie Solves the Swingin' Riddle!* | same | 2:30–3:30 | Vocal jazz |
| Joe Henderson with Wynton Kelly Trio (live) | Paul Chambers, Jimmy Cobb | 1968-04-21, Baltimore | JD | *Straight, No Chaser* (Verve) | same (JS) | 6:00–12:00 | Post-bop |

Left out (no date found): Duke Ellington 1931, Fletcher Henderson 1934, Django Reinhardt 1936, Chu
Berry 1937, Sidney Bechet 1941, Art Tatum 1943, Roy & Diz 1954, Grappelli & Kessel 1969, Red Nichols 1928.

### 175. One O'clock Jump (aim: 8–10)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Count Basie Orch. (**earliest**) | Lester Young, Herschel Evans, Buck Clayton, Walter Page, Jo Jones | 1937-07-07, NYC | DAHR 62332 | Decca 1363 | Basie Decca compilations | 2:55–3:10 | Swing (Kansas City) |
| Benny Goodman Orch. (live) | Jess Stacy, Harry James, Gene Krupa | 1938-01-16, Carnegie Hall | Wikipedia | *The Famous 1938 Carnegie Hall Jazz Concert* (1950) | *Live at Carnegie Hall 1938 Complete* (JS sample) | 6:00–10:00 | Swing |
| Count Basie Orch. (live) | Lester Young, Illinois Jacquet, Roy Eldridge, Jo Jones | 1957-07-07, Newport | Wikipedia | *Count Basie at Newport* (Verve) | same | 8:00–10:00 | Swing / jam |
| Lambert, Hendricks & Ross | | 1957 (Aug 26–Nov 26 sessions) | Wikipedia | *Sing a Song of Basie* | same | 3:00–4:00 | Vocalese |
| Red Garland Trio (live) | Jimmy Rowser, Specs Wright | 1959-10-02, Prelude Club | JD | *At the Prelude* (Prestige) | same | 3:00–8:00 | Hard bop piano trio |
| Jimmy Smith | Stanley Turrentine, Kenny Burrell, Donald Bailey | 1960-04-25, Van Gelder Studio | JD | *Midnight Special* (Blue Note) | same | 8:00–9:30 | Soul jazz / organ |

Left out (no date found): Basie Columbia 1939/1942/1950, Harry James, Lester Young with Oscar
Peterson (1954), Ray Bryant (1980).

### 176. I'm Getting Sentimental Over You (aim: 9–11)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Dorsey Brothers Orch., Jean Bowes (**first**) | Bunny Berigan, Tommy & Jimmy Dorsey | 1932-09-24, NYC | CJS; Wikipedia | Brunswick (Wikipedia) / Columbia (CJS) | *Mood Hollywood* (Hep) (JS) | 2:45–2:55 | Dance band |
| Dorsey Brothers Orch., Bob Crosby | Glenn Miller, Ray McKinley | 1934-08-15 | CJS | Decca 115 | Dorsey compilations | 2:50–3:20 | Dance band |
| Tommy Dorsey Orch. | | 1935-10-18, NYC | CJS; Wikipedia | Victor | Dorsey compilations | 3:00–3:30 | Swing |
| The Ink Spots | Bill Kenny | 1939-10-11 | CJS | | | 2:40–3:10 | Vocal group |
| Stan Getz & Swedish All Stars | Bengt Hallberg | 1951-03-23, Stockholm | CJS; JD | Metronome (Sweden) | | 2:50–3:30 | Cool jazz |
| Jimmy Smith & Lou Donaldson | | 1957-02-12, NYC | CJS; JD | *A Date with Jimmy Smith Vol. 2* (Blue Note) | same | 5:00–9:00 | Organ / soul jazz |
| Thelonious Monk (solo) | | 1957-04 (CJS 04-12, JD 04-16) — **day unconfirmed** | CJS; JD | *Thelonious Himself* (Riverside) | same | 3:50–4:00 | Solo piano |
| Ella Fitzgerald | Paul Smith (p) | 1960-04-19 | CJS | *Let No Man Write My Epitaph* (Verve) | *Intimate Ella* (JS) | 3:00–4:00 | Vocal ballad |
| Bill Evans & Jim Hall | | 1962-04-24, NYC | CJS; JD | *Undercurrent* (United Artists) | same | 5:30–5:45 | Piano–guitar duo |
| Charles Mingus (solo piano) | | 1963-07-30 | CJS; Wikipedia | *Mingus Plays Piano* (Impulse!) | same | 4:00–5:00 | Solo piano |
| Shirley Scott Trio | Bob Cranshaw, Otis Finch | 1964-05-14, NYC | CJS; JD | Impulse! A-67 | | 3:00–6:00 | Soul jazz / organ |
| Eddy Louiss Trio | Jimmy Gourley, Kenny Clarke | 1972-12-17 | CJS | *Bohemia After Dark* (Musidisc) | | 6:00–10:00 | Organ / post-bop |
| Phil Woods Quintet | Tom Harrell, Hal Galper | 1984-12-28 | CJS | *Heaven* | *Heaven* (JS) | 5:00–9:00 | Bebop / contemporary |

### 177. Don't Worry 'Bout Me (aim: 7–9)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Les Brown Orch., Miriam Shaw (**earliest**) | | 1939-02-28, NYC | DAHR BS-033774 | Bluebird B-10161 | | 2:50–3:10 | Dance band |
| Stan Getz Quartet | Hank Jones, Curly Russell, Max Roach | 1946-07-31, NYC | JD | Savoy 932 | *The Complete Savoy Recordings* (JS) | 2:40–3:10 | Bebop / early cool |
| Sarah Vaughan with Teddy Wilson Octet | | 1946-08-19 | Wikipedia | Musicraft 421 | *Everything I Have Is Yours* (JS) | 2:50–3:10 | Vocal jazz |
| Dave Brubeck Quartet (live) | Paul Desmond | 1954-05, Univ. of Michigan — **month only** | JD | *Jazz Goes to College* (Columbia) | same (JS sample) | 6:00–8:00 | Cool / West Coast |
| Barney Kessel, Shelly Manne, Ray Brown | | 1957-03 (18 or 19) | Wikipedia | *The Poll Winners* (Contemporary) | same | 4:00–5:00 | West Coast |
| Billie Holiday | Ray Ellis Orch., Gene Quill | 1959-03-11 | Wikipedia | MGM (1959) | *Last Recording* | 3:20–3:50 | Vocal jazz |
| Red Garland Trio | Larry Ridley, Frank Gant | 1961-11-30, NYC | JD | *The Nearness of You* (Jazzland) | same | 4:00–6:00 | Piano trio ballad |
| Lou Donaldson Quartet | John Patton, Grant Green, Ben Dixon | 1963-01-24, Van Gelder Studio | JD | *Good Gracious!* (Blue Note) | same | 4:00–6:00 | Soul jazz |

Left out (no date found): Hal Kemp 1939 (first hit), Count Basie with Helen Humes 1939, Artie Shaw
1939 broadcast, Joe Williams with Basie 1956, Chris Connor 1959.

### 178. Imagination (aim: 7–9)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Ella Fitzgerald and Her Famous Orch. (**earliest**) | | 1940-02-15, NYC | DAHR 67198; Wikipedia | Decca 3078 | *The Great Ella Fitzgerald* (JS) | 2:50–3:10 | Swing vocal |
| Glenn Miller Orch., Ray Eberle | | 1940-02-19, NYC | DAHR BS-047067 (search) | Bluebird B-10622 | Miller compilations | 3:00–3:20 | Dance band |
| Tommy Dorsey Orch., Frank Sinatra | Axel Stordahl arr. | 1940-04-10, NYC | DAHR BS-048430 | Victor 26581 | *The Essential Frank Sinatra with the Tommy Dorsey Orchestra* (JS) | 3:00–3:20 | Swing / vocal |
| Stan Getz Quartet | Horace Silver, Joe Calloway, Walter Bolden | 1950-12-10, NYC | JD | Roost RLP 402 | *The Complete Roost Recordings* (JS) | 2:25–2:45 | Cool jazz |
| Art Pepper | Red Garland, Paul Chambers, Philly Joe Jones | 1957-01-19, Los Angeles | JD | *Art Pepper Meets the Rhythm Section* (Contemporary) | same | 5:30–6:00 | West Coast |
| Curtis Fuller Sextette | Thad Jones, Benny Golson, McCoy Tyner | 1959-12-17, Van Gelder Studio | JD | *Imagination* (Savoy) | same (master, not take 3) | 4:00–7:00 | Hard bop |
| Johnny Griffin | Junior Mance, Larry Gales, Ben Riley | 1960-11 (4 or 10) | JD | *Tough Tenors* (Jazzland) | same (JS sample) | 4:00–6:00 | Hard bop ballad |

Left out (no date found): Coleman Hawkins Keynote 1944, Sonny Stitt (JS: 1950/1952), Ella with Ellis
Larkins 1954, Cal Tjader 1954, Helen Humes 1961, Harry Connick Jr. 1988.

### 179. If I Should Lose You (aim: 5–7)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Richard Himber Ritz-Carlton Orch., Stuart Allen (**earliest**) | | 1935-10-21, NYC | DAHR BS-95540 | Victor 25179 | | 2:50–3:20 | Dance band |
| Charlie Parker with Strings | Mitch Miller, Stan Freeman, Ray Brown, Buddy Rich; Jimmy Carroll arr. | 1949-11-30, NYC | JD | Mercury 11037 | *Charlie Parker with Strings: The Master Takes* (JS) | 2:40–2:55 | Bebop with strings |
| Wynton Kelly Trio | Oscar Pettiford, Lee Abrams | 1951-07-25, WOR Studios | JD | Blue Note | *Piano Interpretations* (JS) | 2:30–3:10 | Bebop piano trio |
| Hank Mobley Quartet | Wynton Kelly, Paul Chambers, Art Blakey | 1960-02-07, Van Gelder Studio | JD; Wikipedia | *Soul Station* (Blue Note) | same (JS sample) | 5:10–5:25 | Hard bop |
| Roy Haynes Quartet | Roland Kirk, Tommy Flanagan, Henry Grimes | 1962-05-16, Van Gelder Studio | JD | *Out of the Afternoon* (Impulse!) | same | 5:00–6:00 | Post-bop |
| Carmen McRae & George Shearing | | 1980-06 | Wikipedia | *Two for the Road* (Concord) | same | 3:30–6:00 | Vocal duo |

Left out (no date found): Nat King Cole *Penthouse Serenade* (1951–52 sessions), Lennie Niehaus (1955),
Joe Williams *Music for Lovers* (1959), Walt Dickerson (1961), Jimmy Scott.

### 180. That Old Black Magic (aim: 10–12)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Gordon Jenkins Orch. (**first**) | | 1942-07-09 | Wikipedia | | | 2:50–3:20 | Studio orchestra |
| Glenn Miller Orch., Skip Nelson & Modernaires | | 1942-07-15 | CJS; Wikipedia | Victor 20-1523 | Miller compilations | 3:00–3:20 | Dance band |
| Judy Garland | David Rose cond. | 1942-07-26 | Wikipedia | Decca | Garland Decca compilations | 2:50–3:10 | Pop vocal |
| Freddie Slack Orch., Margaret Whiting | | 1942-07-31 | CJS | Capitol 126 | | 2:50–3:10 | Swing / vocal |
| Mel Powell Sextet | Frank Beach, Bumps Myers, Red Callender, Lee Young | 1947-12-31 | CJS | | | 2:50–3:30 | Swing / small group |
| Dizzy Gillespie Orch., Johnny Hartman | Yusef Lateef, Al McKibbon | 1949-04-14 | CJS; JD | Victor 20-3481 | Gillespie RCA compilations | 2:50–3:10 | Bebop big band |
| Erroll Garner Quartet | Wyatt Ruther, Eugene Heard, Candido | 1954-07-27 | CJS | *Mambo Moves Garner* | same | 3:00–5:00 | Latin jazz piano |
| Bud Powell Trio | Percy Heath, Max Roach | 1954-12-16, Fine Sound | CJS; JD | Norgran MGN-1017 | *Bud Powell '57* / Verve master takes (master take 2140-4) | 3:00–4:00 | Bebop piano trio |
| Louis Prima & Keely Smith | Sam Butera & the Witnesses | 1958-08-25 | CJS | Capitol single | Prima/Smith compilations | 2:30–2:45 | Jump / vocal |
| Ella Fitzgerald | Billy May Orch., Plas Johnson | 1961-01-14 | CJS | *Harold Arlen Song Book* (Verve) | same | 3:30–4:30 | Vocal jazz |
| Ike Quebec Quartet | Grant Green, Paul Chambers, Philly Joe Jones | 1961-12-23 | CJS; Wikipedia | *Blue & Sentimental* (Blue Note) | same | 5:00–7:00 | Soul jazz / hard bop |
| Shirley Horn | Quincy Jones Orch., Jimmy Cleveland | 1963-12-15 | CJS | *Loads of Love* | *Loads of Love / Shirley Horn with Horns* (JS sample) | 2:30–4:00 | Vocal jazz / bossa |
| Johnny Hartman | Oliver Nelson cond., Plas Johnson, Herb Ellis | 1966-09-28 | CJS | Impulse! | *Unforgettable* (JS sample) | 2:30–3:30 | Vocal jazz |
| Herbie Hancock Trio | Ron Carter, Tony Williams | 1981 (CJS 06-27; JD 07-28, Tokyo) — **day disputed** | CJS; JD | *Herbie Hancock Trio '81* (CBS/Sony) | same | 6:00–10:00 | Post-bop piano trio |

## Other date decisions

| Recording | Decision | Why |
|---|---|---|
| Buster Bailey, "Squeeze Me" | `1925-05` | jazzdisco: May 20–27; MusicBrainz: May 20. |
| Bessie Smith, "Squeeze Me" | `1926-03-05` | JS says May 1926; DAHR session date is March 5 (May 10 = release). |
| Count Basie, "One O'clock Jump" | `1937-07-07` | JS says January 21, 1937; Wikipedia says June 1937; DAHR matrix gives July 7. |
| Himber, "If I Should Lose You" | `1935-10-21` | JS says 1936 (chart year); DAHR session October 21, 1935. |
| Dorsey Bros., "Sentimental" | `1932-09-24` | JS history text implies September 1934 on Columbia; CJS, MusicBrainz and a UK Brunswick listing give 1932-09-24. |
| Monk, "Sentimental" | `1957-04` | CJS April 12, jazzdisco April 16. |
| Max Roach + 4, "Woody'n You" | `1956-09-19` | Album sessions Sept 17/19/20; jazzdisco puts the track on the 19th. |
| Gillespie, "Algo Bueno" | `1947-12-22` | Often given as December 30 (the "Manteca" date). |
| Benny Carter, "That Old Black Magic" | left out | CJS: 1954-09-04 with Kessel/J.C. Heard; jazzdisco: 1954-09-14 with Bill Harris/Buddy Rich (matches JS). Not used until settled. |
| Oscar Peterson Trio, JATP Tokyo | left out | CJS: 1953-11-04; jazzdisco: November 4, 7 and 8, 1953 — track day uncertain. |

## Spotify matching

Done 2026-11-12 with `tracks:search` (69 query lines, one per candidate with a sourced session date; no DAILY CAP or
RATE LIMITED) and `tracks:verify` (0 flags). Year-only, month-only-from-one-source and snippet-only candidates were
not queried. 51 recordings written; 5 first recordings are on Spotify (Bailey, Hawkins, Basie, Dorsey Brothers, Himber).

- **171 Squeeze Me (6):** Bailey (*Complete Jazz Series 1925–1940*, track titled 05-20-25, 2:57); Halfway House Orchestra (*1925–1928*, 2:56); Blue Five/Eva Taylor (*1924–1926*, 3:07); Bessie Smith (*Complete Recordings Vol. 3*, 2:52); Armstrong Hot Five (*Hot Fives & Sevens Vol. 3*, 3:26); Jimmy Smith (*Plays Fats Waller*, 5:27). Not queried: Mildred Bailey 1935.
- **172 Somebody Loves Me (2):** Henderson 1930 (*The Fletcher Henderson Story*, 3:01); Bud Powell 1947 (*The Bud Powell Trio Plays*, 2:48). Left out: Whiteman 1924 (only 2:37–2:40 compilation tracks, length too short to trust); Four Lads (1:52, too short); Teddy Wilson (unissued) and Lester Young (date unconfirmed) not queried.
- **173 Woody'n You (6):** Hawkins 1944 (*Bop Lives!*, 3:00; compilation, original Apollo album not found); Gillespie "Algo Bueno" (*Complete RCA Victor*); Miles 1956 (*Relaxin'*); Max Roach (*Max Roach Plus Four*); Rollins (*A Night at the Village Vanguard*, evening take); Jimmy Smith (*Damn!*). Left out: Miles 1952 (not found), Bud Powell 1953 (no clear *Inner Fires* track), Roy & Diz 1954 not queried.
- **174 Limehouse Blues (2):** Cannonball (*In Chicago*); Joe Henderson (*Straight, No Chaser*). Left out: Rollins (only the studio *Big Brass* track found, not the Music Inn live session), Clooney (2:17, outside expected length and day unknown); Hylton and Radio Dance Orchestra not queried (month from one source / snippet).
- **175 One O'Clock Jump (4):** Basie 1937 (*Complete Decca*, 3:02); Goodman Carnegie Hall (6:47); Basie Newport (9:26); Jimmy Smith (*Midnight Special*, 7:00). Left out: Red Garland *At the Prelude* (several differing lengths, 2:42/3:23, unclear which is the original); Lambert, Hendricks & Ross not queried (sessions span months).
- **176 I'm Getting Sentimental Over You (7):** Dorsey Brothers/Bowes (*Mood Hollywood*, 2:52); Getz & Swedish All Stars (*Swedish All Stars Vol. 2*); Ella (*Let No Man Write My Epitaph*); Evans/Hall (*Undercurrent*, credited to Jim Hall on Spotify); Mingus; Shirley Scott (*Great Scott!!*); Phil Woods (*Heaven*). Left out: Dorsey/Crosby 1934 (2:37, doubtful), Tommy Dorsey (only 4:27 and later versions), Ink Spots (no provenance), Jimmy Smith/Donaldson (only a 1985 live track found); Monk and Getz-era others not queried (day unconfirmed).
- **177 Don't Worry 'Bout Me (5):** Getz 1946 (*Complete Savoy*); Sarah Vaughan (*Complete Masters 1944–1952*); Poll Winners; Billie Holiday (*Last Recording* / Ray Ellis; recorded `1959-03`, one compilation title says 3/4/59 while Wikipedia says March 11); Lou Donaldson (*Good Gracious!*). Left out: Les Brown 1939 and Red Garland (not found; the Garland hit is Grappelli). Brubeck not queried (month only).
- **178 Imagination (5):** Glenn Miller (*Complete Glenn Miller*); Dorsey/Sinatra (*Essential Frank Sinatra with the Tommy Dorsey Orchestra*); Getz (*Complete Roost*); Art Pepper; Curtis Fuller (*Imagination*). Left out: Ella 1940 (only 1950s Ellis Larkins versions found); Johnny Griffin not queried (day uncertain).
- **179 If I Should Lose You (6):** Himber 1935 (*Top 100 Classics*, 2:55; budget compilation, accepted because artist, title and length fit and nothing better exists); Parker with Strings (*Complete Master Takes*); Wynton Kelly (*Piano Interpretations*); Mobley (*Soul Station*); Roy Haynes (*Out of the Afternoon*); Carmen McRae/George Shearing (*Two for the Road*, 2:17).
- **180 That Old Black Magic (9):** Miller (*Complete Glenn Miller*); Garland (Decca, on a 2022 tribute compilation); Slack/Whiting; Gillespie/Hartman (*Complete RCA Victor*); Garner (*Mambo Moves Garner*); Prima/Keely Smith (*Pennies from Heaven*, accepted as the 1958 session by CJS date); Ella (*Harold Arlen Song Book*); Ike Quebec (*Blue & Sentimental*); Hartman (*Unforgettable*). Left out: Jenkins 1942 (first recording, not on Spotify); Bud Powell 1954 (master take unclear: 2:14/2:20 vs expected 3:00+); Shirley Horn (Spotify release date earlier than the claimed session); Herbie Hancock and Mel Powell not queried.

Personnel instruments are given only where a source states them; other names stand alone.

## Top-up pass (Nov 2026)

### Phase 1 (first recordings and citations)
- **Citations:** the song's Wikipedia page was replaced by the album's article for these recordings (the date is the album's session date): `woody-n-you--miles-davis-1956` -> Relaxin' with the Miles Davis Quintet; `one-o-clock-jump--count-basie-1957` -> Count Basie at Newport; `im-getting-sentimental-over-you--charles-mingus-1963` -> Mingus Plays Piano; `dont-worry-bout-me--poll-winners-1957` -> The Poll Winners; `dont-worry-bout-me--billie-holiday-1959` -> Last Recording; `if-i-should-lose-you--hank-mobley-1960` -> Soul Station; `if-i-should-lose-you--carmen-mcrae-george-shearing-1980` -> Two for the Road (Carmen McRae and George Shearing album); `that-old-black-magic--ike-quebec-1961` -> Blue %26 Sentimental.

### Phase 2 (searches of Nov 23)
- **#172 Somebody Loves Me (2 -> 6):** Benny Goodman 1936-11-05 (The Birth of Swing, 2:52; Wikipedia, 45worlds Victor 25497); Oscar Peterson Trio 1952-12 (Oscar Peterson Plays George Gershwin, 3:22); Chris Connor 1957-05-01 (Gershwin Almanac of Song, 2:25); Sonny Clark Trio 1958-12-07 (Blues in the Night, 4:15). Left out: Hodges/Davis (no hit).
- **#174 Limehouse Blues (2 -> 5):** Roy Eldridge and Dizzy Gillespie 1954-10-29 (Roy and Diz, 9:54); Oscar Peterson and Milt Jackson 1983-01-20 (Two of the Few, 4:27); Oscar Peterson and Benny Green 1997-09 (Oscar and Benny, 4:18). Left out: Sonny Rollins at Music Inn (only the studio Big Brass track, 6:32, was found); Rich Versus Roach 1959-04 (cannot tell Roach's side from Rich's).
- **#175 One O'Clock Jump (4 -> 7):** Lester Young and Harry Edison 1955-11-01 (Pres and Sweets, 5:21); Stanley Turrentine 1963-10-21 (A Chip Off the Old Block, 7:51, take 25; the 8:19 "first version" is the unissued October 14 septet try or another take, so not used); Oscar Peterson Quartet 1955-12-27 (Plays Count Basie, 5:46). Left out: Count Basie Kansas City 5 (no hit).
