# Research notes: first recordings and recording dates (#151–#160)

These notes record how Swingster decides, for each tune in this batch, which recording was the
**first**, and how the recording dates in [`src/data/songs-151-160.ts`](../src/data/songs-151-160.ts)
were chosen. Written in November 2026.

**Status:** Spotify matching was done on 2026-11-12 (one batch of 107 searches through the throttled
tools; no rate limit or daily cap was hit). See [Spotify matching](#spotify-matching) at the end.

## Method

**Sources, in order of reliance**

| Source | Used for | Notes |
|---|---|---|
| JazzStandards.com song pages (local text dumps, `compositions-1/`) | Song history, origin, recommendations | Several "Original recording" years on these pages are wrong (see Other date decisions). |
| [ClassicJazzStandards.com](https://www.classicjazzstandards.com/songs/songs-alphabetical-order/) (CJS) | Dated recording lists (YYYY.MM.DD), first recordings stated for Time on My Hands and Between the Devil | No page for Come Sunday or Lullaby of Birdland. The Nice Work page exists only in Spanish (`/canciones/`). |
| Wikipedia song and album articles | Come Sunday, Lullaby of Birdland, I've Got You Under My Skin; album session dates | |
| [UCSB DAHR](https://adp.library.ucsb.edu/) | 78-rpm matrix dates | Read through search-result snippets; direct fetches return 403. |
| MusicBrainz, Fitt Collection (MacEwan), 45worlds, Radio Swiss Jazz | Spot checks for Lullaby of Birdland and Come Sunday dates | Marked as partly confirmed where they are the only source. |
| SecondHandSongs | Not used | Behind a bot check. |

**What the certainty labels mean** (field `firstRecording.certainty`)

- `documented`: a source explicitly says this is the first recording.
- `earliest-known`: no source says so explicitly; this is the earliest dated recording we found.

**Rules**

- Dates are **recording session** dates, never release dates.
- When sources disagree on the day, the date is shortened to what they agree on.
- Stage or film premieres don't count as recordings. A concert that was recorded and issued later does.

## Per-song findings

### 151. Come Sunday — `earliest-known`
- **Earliest:** Duke Ellington and His Orchestra, live at Carnegie Hall, **1943-01-23** (premiere of
  *Black, Brown and Beige*). Issued on LP in the 1970s (Wikipedia: *The Carnegie Hall Concerts:
  January 1943*, 1977). No source calls it the first recording.
- **First studio recording:** Victor, **1944-12-11**, New York, matrix D4VC-561-2 (Victor 28-0401,
  12-inch, "Black, Brown and Beige" part 2), per the Fitt Collection and a JAMU discography.
  JazzStandards.com calls it the first performance outside the suite.
- **First vocal:** Mahalia Jackson with Ellington, Columbia sessions of **1958-02-04/05 and 11/12**.
  The track is not tied to one day, so it is `1958-02`.
- JazzStandards.com calls Gerald Wilson's 1946 big-band version the first cover; no session date found.

### 152. I Let a Song Go Out of My Heart — `earliest-known`
- **Earliest:** Duke Ellington and His Famous Orchestra, instrumental, **1938-03-03**, Brunswick
  (CJS; JazzStandards.com). Both call it Ellington's original version but don't say that no one
  recorded it earlier.
- First vocal: Johnny Hodges and His Orchestra with Mary McHugh, **1938-03-28** (CJS; JS).
- Ellington's record reached No. 1 (CJS: three weeks; JS: 19 weeks on the chart in total).

### 153. Lullaby of Birdland — `earliest-known`
- **Earliest:** George Shearing Quintet, **1952-07-17**, MGM 11354 (Wikipedia; MusicBrainz).
  JazzStandards.com calls it "the original quintet recording" made for the Birdland radio theme; not
  an explicit "first", so the label is `earliest-known`.
- JazzStandards.com gives "Original recording 1950" for Erroll Garner and Stan Getz. That is
  impossible (the tune dates from 1952). Garner's Columbia session was **1953-02-27** (matrix
  CO48892, per a 45worlds listing and MusicBrainz). Getz's Roost version is dated **1952-12-19**
  (Radio Swiss Jazz, musicfactsdb).
- Sarah Vaughan: JS says December 1954; Wikipedia gives the album session as **1954-12-18**.

### 154. It's Only a Paper Moon — `earliest-known`
- **Earliest:** Paul Whiteman and His Orchestra, Peggy Healy (vocal), **1933-09-11**, Victor 24400,
  matrix BS-77645 (DAHR; CJS).
- The song was first written as "If You Believed in Me" for *The Great Magoo* (opened
  1932-12-02, per CJS). No recording under that title was found.
- Cliff Edwards (who sang it in the film *Take a Chance*) recorded it **1933-10-24** (CJS).

### 155. If I Could Be with You (One Hour Tonight) — `earliest-known`
- **Earliest:** Eva Taylor with Clarence Williams' Blue Five, **1927-02-10**, New York, OKeh 8444,
  matrix W80413-B (DAHR; CJS). JS: Taylor "introduced" the song on this record. That counts as an
  introduction, not an explicit "first", so the label is `earliest-known`.
- DAHR also lists a matrix W80252 with the same title and performers, sourced from Laird/Rust, with
  no date. It is probably an earlier, rejected or unissued attempt. **Worth a second look.**
- The James P. Johnson/Fats Waller QRS piano roll (1927) is a roll, not a sound recording.
- Mound City Blue Blowers, **1929-11-14**, recorded it as "One Hour".

### 156. Time on My Hands — `documented`
- **First:** Ray Noble and the New Mayfair Dance Orchestra, Al Bowlly (vocal), **1931-02-19**, London.
  JazzStandards.com says "the first recording ... took place in London" on that date, and CJS says
  "The first recording ... was made on 19 February 1931".
- Bowlly re-recorded it with Roy Fox (1931-03-25) and twice in early June 1931 (CJS).
- First US recording: Smith Ballew, **1931-09-25** (CJS).
- Leo Reisman/Lee Wiley: CJS gives three different dates (1930.10.26 in its jazz list, 1931.10.26 in
  its chart table, "mid-December" in its text). DAHR gives the issued take, BRC-70291-4, as
  **1931-10-26**, with a rejected take on 1931-10-19. December 12 is the chart-entry date.

### 157. Between the Devil and the Deep Blue Sea — `earliest-known`
- **Earliest:** Jack Payne and His BBC Dance Orchestra, **1931-01-27**, London (CJS: "the first
  recordings ... that I know"). Jack Hylton followed on 1931-01-28. CJS gives Roy Fox/Al Bowlly as
  "29 February 1931", which is not a real date, so that row is left out.
- These London records predate the Cotton Club revue *Rhyth-Mania* (March 1931).
- First US recording found: Cab Calloway, **1931-10-21** (CJS).

### 158. Nice Work If You Can Get It — `earliest-known`
- **Earliest:** Shep Fields and His Rippling Rhythm Orchestra, Bob Goday (vocal), **1937-09-15**,
  Bluebird B-7195, matrix BS-013807 (DAHR; CJS, Spanish page).
- Fred Astaire with Ray Noble's orchestra, **1937-10-17** (CJS), was the No. 1 hit.
- The film opened 1937-11-19 (CJS).

### 159. The Song Is You — `earliest-known`
- **Earliest:** Jack Denny and His Waldorf-Astoria Orchestra, Paul Small (vocal), **1932-11-11**,
  New York, Victor 24183, matrix BS-73946 (DAHR; CJS). DAHR also lists a long-playing matrix
  LBS-73947 by Denny. A Lawrence Tibbett Victor recording (BS-74653) exists but is later by its
  matrix number; its date was not checked.

### 160. I've Got You Under My Skin — `earliest-known`
- **Earliest found:** Jimmy Dorsey and His Orchestra, **1936-08-05**, Decca matrix DLA 537 (DAHR,
  seen only through search snippets). CJS's earliest is Hal Kemp, **1936-09-02**.
- A fan site (jimmystewartontheair.com) lists an unused MGM soundtrack take by Frances Langford dated
  1936-08-02. It is not verified, so it is not used. **Worth a second look.**
- Henry King's orchestra recorded it for Decca on 1936-09-11 (DAHR snippet).

## Pending Spotify match

### 151. Come Sunday (aim: 6–8)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington Orch., live at Carnegie Hall (**earliest**) | Johnny Hodges | 1943-01-23 | Wikipedia; JS | *The Carnegie Hall Concerts: January 1943* (issued 1977) | same | (part of the "Black" movement, ~20 min) | Swing / concert suite |
| Duke Ellington Orch. | Ray Nance, Johnny Hodges | 1944-12-11 | Fitt Collection; JAMU | Victor 28-0401 (12-in.) | *The Complete RCA Victor Mid-Forties Recordings* | 4:00–4:45 | Swing / big band |
| Duke Ellington & Mahalia Jackson | Ray Nance | 1958-02 (Feb 4–5 or 11–12) | search results quoting album notes (partly confirmed) | *Black, Brown and Beige* (Columbia) | same | 7:00–8:30 | Gospel / big band |
| Abbey Lincoln | Kenny Dorham, Les Spann, Phil Wright, Sam Jones, Philly Joe Jones | 1959 (session day not found) | Wikipedia: *Abbey Is Blue* | *Abbey Is Blue* | same | 5:13 | Vocal jazz |
| Tommy Flanagan (solo) | | 1960-05-18 | Wikipedia; jazzdiscography.com | *The Tommy Flanagan Trio* (Moodsville MVLP 9) | same | 3:25–3:40 | Solo piano |
| Eric Dolphy & Richard Davis | | 1963-07 (Wikipedia says July 1; its track list is inconsistent) | Wikipedia: *Iron Man* (partly confirmed) | *Iron Man* | same | 6:24 | Avant-garde duo |
| Ben Webster & Joe Zawinul | Richard Davis, Philly Joe Jones | 1963-09-20 | Wikipedia: *Soulmates* | *Soulmates* | same | 5:10 | Mainstream ballad |

### 152. I Let a Song Go Out of My Heart (aim: 8–10)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington Famous Orch. (**earliest**) | Johnny Hodges, Harry Carney, Barney Bigard | 1938-03-03 | CJS; JS | Brunswick 78 (JS; CJS) | *The Essential Duke Ellington* (per JS) | 2:50–3:10 | Swing |
| Benny Goodman Orch., Martha Tilton | Harry James, Ziggy Elman, Bud Freeman, Jess Stacy, Dave Tough | 1938-04-22 | CJS | 78 | Goodman compilations | 2:40–3:20 | Swing |
| Mildred Bailey, Red Norvo Orch. | Eddie Sauter arr. (JS) | 1938-04-19 | CJS | 78 | *Rock It for Me* (per JS) | 2:40–3:20 | Swing / vocal |
| Duke Ellington Orch., Joya Sherrill | Lawrence Brown, Harry Carney | 1945-05-15 | CJS | Victor | *The Best of the Complete RCA Victor Mid-Forties Recordings* | 3:00–4:30 | Big band / vocal |
| Erroll Garner Trio | Leonard Gaskin, Charlie Smith | 1949-09-08 | CJS | | Garner compilations | 2:40–3:30 | Swing piano |
| Dizzy Gillespie & Stan Getz | Oscar Peterson, Herb Ellis, Ray Brown, Max Roach | 1953-12-09 | CJS | *Diz and Getz* | *Diz and Getz* | 5:00–8:00 | Bebop |
| Dinah Washington | Clark Terry, Eddie "Lockjaw" Davis, Junior Mance | 1954-06-15 | CJS | | *After Hours with Miss D* (per JS) | 4:00–8:00 | Vocal / jam session |
| Thelonious Monk Trio | Oscar Pettiford, Kenny Clarke | 1955-07-27 | CJS | *Thelonious Monk Plays Duke Ellington* | same | 5:30–6:00 | Bebop piano trio |
| Ella Fitzgerald | Ben Webster, Stuff Smith, Barney Kessel | 1956-09-04 | CJS | *Ella Fitzgerald Sings the Duke Ellington Song Book* | same | 4:00–5:00 | Vocal jazz |
| Eddie "Lockjaw" Davis & Shirley Scott | George Duvivier, Arthur Edgehill | 1958-09-12 | CJS | | | 4:00–7:00 | Soul jazz / organ |
| Jeanne Lee & Mal Waldron | | 1994-05-26 | CJS | *After Hours* | same | 4:00–7:00 | Contemporary vocal duo |

### 153. Lullaby of Birdland (aim: 8–10)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| George Shearing Quintet (**earliest**) | Marjorie Hyams, Chuck Wayne (JS) | 1952-07-17 | Wikipedia; MusicBrainz | MGM 11354 | *Definitive George Shearing* (per JS) | 2:40–3:20 | Cool / Shearing sound |
| Stan Getz Quintet | Jimmy Raney, Duke Jordan (?), Bill Crow, Frank Isola | 1952-12-19 (partly confirmed) | Radio Swiss Jazz; musicfactsdb | issued 1989 (musicfactsdb) | *The Complete Roost Recordings* | 2:20–2:30 | Cool jazz |
| Erroll Garner Trio | Wyatt Ruther, Fats Heard | 1953-02-27 (partly confirmed) | 45worlds; MusicBrainz | Columbia, matrix CO48892 | *The Essence of Erroll Garner* (per JS) | 3:00–7:00 | Swing piano |
| Bud Powell Trio, live at Massey Hall | Charles Mingus, Max Roach | 1953-05-15 | Wikipedia: *Jazz at Massey Hall* | *Jazz at Massey Hall, Vol. 2* | *Jazz at Massey Hall* (complete) | 2:30–4:00 | Bebop |
| Ella Fitzgerald | Sy Oliver Orch., Hank Jones, Sam Taylor | 1954-06-04 | DAHR (Decca matrix 86367) | Decca 29198 | *Lullabies of Birdland* | 2:40–3:10 | Vocal jazz |
| Sarah Vaughan | Clifford Brown, Herbie Mann, Paul Quinichette, Roy Haynes | 1954-12-18 | Wikipedia: *Sarah Vaughan* (1955) | *Sarah Vaughan* (EmArcy) | same | 4:06 | Vocal jazz |
| Mel Tormé & Marty Paich Dek-tette | Red Mitchell, Mel Lewis (JS) | 1956-01-20 (single source) | Wikipedia (album) | Bethlehem | *Mel Tormé and the Marty Paich Dek-Tette* / *The Bethlehem Years* (per JS) | 4:54 | Vocal / West Coast |

Not usable yet (no reliable date): Count Basie at Birdland (JS: 1953 broadcast), Cal Tjader
*Black Orchid* (JS: 1956), Jaki Byard *Hi-Fly* (JS: 1962), Dianne Reeves *The Calling* (JS: 2001).

### 154. It's Only a Paper Moon (aim: 9–11)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Paul Whiteman Orch., Peggy Healy (**earliest**) | | 1933-09-11 | DAHR BS-77645; CJS | Victor 24400 | Whiteman compilations | 2:50–3:20 | Dance band |
| Cliff Edwards | | 1933-10-24 | CJS | 78 | Edwards compilations | 2:50–3:20 | Vaudeville vocal |
| John Kirby Sextet | Charlie Shavers, Buster Bailey, Russell Procope, Billy Kyle | 1941-07-25 | CJS | 78 | *The Biggest Little Band in the Land* | 2:40–3:10 | Swing (small group) |
| King Cole Trio | Oscar Moore, Johnny Miller | 1943-12-15 | CJS | 78 | Cole trio compilations | 2:40–3:10 | Vocal / piano trio |
| Ella Fitzgerald & the Delta Rhythm Boys | | 1945-03-27 | CJS | 78 | Decca-years compilations | 2:40–3:10 | Vocal jazz |
| Lester Young | Howard McGhee, Vic Dickenson, Willie Smith | 1946-01-15 | CJS (JS says 1945) | | Lester Young compilations | 2:50–3:20 | Swing / tenor |
| Miles Davis Quintet | Sonny Rollins, Walter Bishop Jr., Tommy Potter, Art Blakey | 1951-10-05 | CJS | | *Dig* (per JS) | 5:00–5:30 | Bebop / hard bop |
| Lionel Hampton Quintet | Buddy DeFranco, Oscar Peterson, Ray Brown, Buddy Rich | 1954-04-13 | CJS | | *The Complete Quartets & Quintets* (per JS) | 7:00–11:00 | Swing / mainstream |
| Kenny Drew Trio | Paul Chambers, Philly Joe Jones | 1956-09-26 | CJS | *Kenny Drew Trio* | same | 4:00–5:00 | Hard bop piano trio |
| Nat King Cole & trio | Harry "Sweets" Edison, John Collins, Lee Young | 1956-08-15 | CJS | *After Midnight* | *After Midnight: The Complete Session* | 3:00–3:40 | Vocal / small group |
| Art Blakey Jazz Messengers (live) | Freddie Hubbard, Curtis Fuller, Wayne Shorter, Cedar Walton | 1962-03-18 | CJS | *Three Blind Mice Vol. 2* | same | 6:00–10:00 | Hard bop |
| Stéphane Grappelli & Martin Taylor | | 1993-01 | CJS (JS says 1995) | *Reunion* | same | 3:00–5:00 | Jazz violin / guitar |

### 155. If I Could Be with You (One Hour Tonight) (aim: 8–10)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Eva Taylor, Clarence Williams' Blue Five (**earliest**) | Jabbo Smith (JS) | 1927-02-10 | DAHR W80413; CJS | OKeh 8444 | Eva Taylor / Clarence Williams compilations | 2:50–3:20 | Early jazz / vocal |
| Mound City Blue Blowers ("One Hour") | Coleman Hawkins, Pee Wee Russell, Glenn Miller, Gene Krupa | 1929-11-14 | CJS | 78 | Hawkins compilations | 3:00–3:30 | Early jazz |
| McKinney's Cotton Pickers, George Thomas | Don Redman, Joe Smith, Benny Carter | 1930-01-31 | CJS | 78 | McKinney compilations | 3:00–3:20 | Hot dance band |
| Ben Pollack Orch., Jack Teagarden | Charlie Teagarden, Matty Matlock, Ray Bauduc | 1930-06-23 | CJS | 78 | Pollack/Teagarden compilations | 2:50–3:20 | Hot dance band |
| Louis Armstrong & Sebastian New Cotton Club Orch. | Lawrence Brown, Lionel Hampton | 1930-08-19 | CJS | 78 | *Louis Armstrong Collection, Vol. 6: St. Louis Blues* (per JS) | 3:20–3:40 | Early jazz / vocal |
| Count Basie Orch., Helen Humes | Buck Clayton, Lester Young | 1939-03-19 | CJS | 78 | *The Essential Count Basie, Vol. 1* | 2:50–3:20 | Swing |
| James P. Johnson | Eddie Dougherty | 1944-09 | CJS | | *Snowy Morning Blues* (per JS) | 2:40–3:20 | Stride piano |
| Benny Carter Quartet | Earl Hines, Leroy Vinnegar, Shelly Manne | 1958-11-02 | CJS | *Swingin' the '20s* | same | 3:30–5:00 | Mainstream |
| Helen Humes | Ben Webster, André Previn, Barney Kessel | 1960-09-08 | CJS | *Songs I Like to Sing!* | same | 3:00–4:00 | Vocal jazz |
| Carmen McRae (live) | Norman Simmons, Joe Puma | 1965-12 | CJS | *Alive!* | same | 3:00–5:00 | Vocal jazz |

### 156. Time on My Hands (aim: 8–10)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| New Mayfair Dance Orch. (Ray Noble), Al Bowlly (**first**) | | 1931-02-19, London | CJS; JS | 78 | Al Bowlly / Ray Noble compilations | 2:50–3:20 | British dance band |
| Smith Ballew & Piping Rock Orch. | | 1931-09-25 | CJS | 78 | 1931 compilations | 2:50–3:20 | Dance band / vocal |
| Leo Reisman Orch., Lee Wiley | | 1931-10-26 | DAHR BRC-70291-4; CJS chart | Victor 22839 | Lee Wiley / Reisman compilations | 3:00–3:20 | Dance band / vocal |
| Django Reinhardt, Quintette du Hot Club de France | Stéphane Grappelli | 1939-03-22 | CJS | 78 | *H.C.Q. Strut* / Django compilations | 2:40–3:20 | Gypsy jazz |
| Billie Holiday | Roy Eldridge, Lester Young, Teddy Wilson | 1940-06-07 | CJS | 78 | *The Quintessential Billie Holiday Vol. 8* | 2:50–3:20 | Vocal / swing |
| Sonny Rollins Quartet | Kenny Drew, Percy Heath, Art Blakey | 1951-12-17 | CJS (JS says 1953) | | *Sonny Rollins with the Modern Jazz Quartet* (per JS) | 2:40–3:00 | Bebop |
| Stan Getz Quintet | Jimmy Raney, Duke Jordan, Bill Crow, Frank Isola | 1952-12-12 | CJS | Roost | *The Complete Roost Recordings* / *1951–1952* | 3:00–4:00 | Cool jazz |
| Ben Webster Quintet | Oscar Peterson, Herb Ellis, Ray Brown, Stan Levey | 1957-10-15 | CJS | *Soulville* (Verve) | same | 3:30–5:00 | Mainstream ballad |
| Jimmy Scott | strings | 1960-01-13 | CJS (JS says 1956) | | *The Fabulous Songs of Jimmy Scott* (per JS) | 3:00–4:00 | Vocal ballad |
| Coleman Hawkins Quartet | Barry Harris, Bob Cranshaw, Eddie Locke | 1966-12-20 | CJS | *Sirius* | same | 3:00–5:00 | Mainstream |
| Pepper Adams Quartet | Jimmy Rowles, George Mraz, Billy Hart | 1981-09-30 | CJS | *Urban Dreams* | same | 5:00–8:00 | Hard bop / baritone |

### 157. Between the Devil and the Deep Blue Sea (aim: 9–11)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Jack Payne BBC Dance Orch. (**earliest**) | | 1931-01-27, London | CJS | 78 (label not checked) | British dance-band compilations | 2:50–3:20 | British dance band |
| Cab Calloway Orch. | | 1931-10-21 | CJS | 78 | *The Early Years 1930–1934* / Calloway compilations | 2:50–3:20 | Hot dance band |
| Louis Armstrong Orch. | Zilner Randolph, Preston Jackson | 1932-01-25 | CJS | 78 | *Stardust* (per JS) | 3:00–3:30 | Early jazz / vocal |
| Boswell Sisters | Dorsey Brothers, Eddie Lang | 1932-03-21 | CJS | 78 | Boswell compilations | 2:50–3:20 | Vocal group |
| Benny Goodman Orch., Helen Ward | Bunny Berigan, Gene Krupa | 1935-06-25 | CJS | 78 | Goodman 1935 compilations | 2:40–3:20 | Swing |
| Bob Crosby Orch. | Yank Lawson, Eddie Miller, Bob Zurke | 1937-02-08 | CJS | 78 | *South Rampart Street Parade* | 2:40–3:20 | Dixieland swing |
| Count Basie Orch., Helen Humes | Lester Young, Buck Clayton | 1939-11-07 | CJS | 78 | *Essential Basie 2* | 2:40–3:20 | Swing |
| Ella Fitzgerald | Benny Carter (dir.) | 1955-04-27 | CJS | Decca | *Ella: Legendary Decca Recordings* (per JS) | 2:40–3:20 | Vocal jazz |
| Modern Jazz Quartet | Milt Jackson, John Lewis, Percy Heath, Connie Kay | 1957-04-05 | CJS | | *Modern Jazz Quartet: 1957* (per JS) | 4:00–6:00 | Cool / chamber jazz |
| Sonny Stitt Quartet | Bobby Timmons | 1957-05-12 | CJS | *Personal Appearance* | same | 3:00–5:00 | Hard bop |
| Donald Byrd Quintet (live) | Pepper Adams, Duke Pearson, Laymon Jackson, Lex Humphries | 1960-11-11 | CJS | *At the Half Note Cafe* | same | 7:00–10:00 | Hard bop |
| Thelonious Monk (solo) | | 1967-01-10 | CJS | *Straight, No Chaser* | same | 3:00–4:30 | Solo piano |

### 158. Nice Work If You Can Get It (aim: 9–11)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Shep Fields Rippling Rhythm Orch., Bob Goday (**earliest**) | | 1937-09-15 | DAHR BS-013807; CJS | Bluebird B-7195 | Shep Fields compilations | 2:40–3:10 | Sweet dance band |
| Fred Astaire, Ray Noble Orch. | | 1937-10-17 | CJS | 78 | *The Essential Fred Astaire* | 2:50–3:20 | Vocal / film song |
| Maxine Sullivan, Claude Thornhill Orch. | | 1937-10-22 | CJS | 78 | Sullivan compilations | 2:40–3:10 | Vocal / swing |
| Billie Holiday with Teddy Wilson Orch. | Buck Clayton, Prince Robinson, Vido Musso, Walter Page | 1937-11-01 | CJS | 78 | *The Quintessential Billie Holiday Vol. 5* | 2:50–3:10 | Vocal / swing |
| Thelonious Monk Trio | Gene Ramey, Art Blakey | 1947-10-24 | CJS | | *Genius of Modern Music Vol. 1* (per JS) | 2:50–3:10 | Bebop |
| Sarah Vaughan | Miles Davis, Budd Johnson, Jimmy Jones | 1950-05-19 | CJS | | *Sarah Vaughan in Hi-Fi* (per JS) | 2:50–3:10 | Vocal jazz |
| Johnny Smith Quintet | Stan Getz, Sanford Gold | 1952-11-09 | CJS | Roost | Getz *1951–1952* (per JS) | 2:40–3:30 | Cool jazz |
| Ella Fitzgerald & Ellis Larkins | | 1954-03-30 | CJS | Decca | *Pure Ella* | 2:30–3:10 | Vocal / piano duo |
| Mel Tormé, Marty Paich Dek-tette | | 1956-11-10 | CJS | Bethlehem | | 2:30–3:20 | Vocal / West Coast |
| Frank Sinatra & Count Basie | | 1962-10-02 | CJS | | | 2:30–3:00 | Vocal / big band |
| Charlie Byrd Trio | Joe Byrd, Wayne Phillips | 1978-08 | CJS | *Blue Byrd* | same | 3:00–5:00 | Guitar trio |
| Benny Green (solo) | | 2001-01 | CJS | *Green's Blues* | same | 3:00–6:00 | Contemporary solo piano |

### 159. The Song Is You (aim: 9–11)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Jack Denny Waldorf-Astoria Orch., Paul Small (**earliest**) | | 1932-11-11 | DAHR BS-73946; CJS | Victor 24183 | 1930s compilations | 2:50–3:20 | Dance band |
| Frank Sinatra | Axel Stordahl Orch. | 1942-01-19 | CJS | 78 | | 3:00–3:20 | Vocal / pop |
| Stan Getz Quintet | Al Haig, Jimmy Raney, Teddy Kotick, Tiny Kahn | 1951-10-28 | CJS | | *The Complete Roost Recordings* (per JS) | 3:00–8:00 | Cool jazz |
| Charlie Parker Quartet | Hank Jones, Teddy Kotick, Max Roach | 1952-12-30 | CJS | | *The Essential Charlie Parker* (per JS) | 2:50–3:00 | Bebop |
| Dave Brubeck Quartet (live) | Paul Desmond, Bob Bates, Joe Dodge | 1954-05 | CJS | *Jazz Goes to College* | same | 6:00–7:00 | Cool / West Coast |
| Jimmy Giuffre 3 | Jim Hall, Ralph Peña | 1956-12-03 | CJS | *Jimmy Giuffre 3* | same | 3:00–5:00 | Cool / chamber |
| Teri Thornton | Clark Terry, Wynton Kelly | 1961-01-10 | CJS | *Devil May Care* | same | 2:30–3:30 | Vocal jazz |
| Nancy Wilson | Gerald Wilson Orch. | 1963-10-08 | CJS | | *The Great American Songbook* (per JS) | 2:00–3:00 | Vocal / big band |
| Art Blakey Quartet | Sonny Stitt, McCoy Tyner, Art Davis | 1963-09-05 | CJS | *A Jazz Message* | same | 5:00–7:00 | Hard bop |
| Keith Jarrett Trio (live) | Gary Peacock, Jack DeJohnette | 1986-07-13 | CJS | *Still Live* | same | 15:00–20:00 | Contemporary piano trio |
| Wynton Marsalis Quartet | Marcus Roberts, Bob Hurst, Jeff "Tain" Watts | 1986-09-25 | CJS | *Marsalis Standard Time, Vol. 1* | same | 4:00–6:00 | Neo-bop |
| Lee Konitz, Brad Mehldau, Charlie Haden (live) | | 1996-11-21 | CJS (JS says 1997) | *Alone Together* | same | 8:00–15:00 | Contemporary |

### 160. I've Got You Under My Skin (aim: 9–11)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Jimmy Dorsey Orch. (**earliest**) | | 1936-08-05 (partly confirmed: DAHR snippet only) | DAHR DLA 537 | Decca 78 | Jimmy Dorsey compilations | 2:40–3:20 | Swing / dance band |
| Hal Kemp Orch., Skinnay Ennis | | 1936-09-02 | CJS | 78 | Hal Kemp compilations | 2:40–3:10 | Sweet dance band |
| Ray Noble Orch., Al Bowlly | | 1936-09-25 | CJS | 78 | Al Bowlly / Noble compilations | 2:50–3:20 | Dance band |
| Lee Wiley | Victor Young Orch. | 1937-02-10 | CJS; DAHR (DLA 689) | Decca 78 | Lee Wiley compilations | 2:50–3:20 | Vocal |
| Stan Getz Quartet | Al Haig, Tommy Potter, Roy Haynes | 1950-01-06 | CJS | | *Stan Getz Quartets* (per JS) | 2:40–3:10 | Cool jazz |
| Red Norvo Trio | Tal Farlow, Charles Mingus | 1950-10-13 | CJS | | *Modern Red Norvo* (per JS) | 2:40–3:20 | Cool / chamber |
| Charlie Parker Quintet | Walter Bishop Jr., Jerome Darr, Teddy Kotick, Roy Haynes | 1954-03-31 | CJS | | *The Cole Porter Songbook* (per JS) | 3:20–3:40 | Bebop / Latin intro |
| Dinah Washington | Clifford Brown, Clark Terry, Maynard Ferguson, Max Roach | 1954-08-14 | CJS | *Dinah Jams* | same | 8:00–11:00 | Vocal / jam session |
| Frank Sinatra | Nelson Riddle Orch., Milt Bernhart (tb) | 1956-01-12 | CJS | *Songs for Swingin' Lovers!* (Capitol; Wikipedia) | same | 3:40–3:45 | Vocal / swing |
| Sonny Rollins Trio (live) | Donald Bailey, Pete LaRoca | 1957-11-03 | CJS | *A Night at the Village Vanguard* | same | 9:00–11:00 | Hard bop (pianoless) |
| Bill Evans & Jim Hall | | 1966-05-10 | CJS | *Intermodulation* | same | 5:30–6:30 | Duo |
| Joe Henderson Quartet | Kenny Barron, Ron Carter, Louis Hayes | 1967-09-27 | CJS | *Tetragon* | same | 6:00–9:00 | Post-bop |
| Diana Krall | Russell Malone, Johnny Mandel orch. | 1999-06-08 | CJS | *When I Look in Your Eyes* | same | 6:00–7:00 | Contemporary vocal / bossa |

## Other date decisions

| Recording | Decision | Why |
|---|---|---|
| Garner / Getz, "Lullaby of Birdland" | `1953-02-27` / `1952-12-19` | JS says 1950 for both, which is before the tune existed. |
| Leo Reisman / Lee Wiley, "Time on My Hands" | `1931-10-26` | CJS is self-contradictory; DAHR gives the issued take. |
| Roy Fox / Al Bowlly, "Between the Devil" | left out | CJS gives "29 February 1931", which is not a real date. |
| Lester Young, "Paper Moon" | `1946-01-15` | JS says 1945; CJS gives the session. |
| Sonny Rollins, "Time on My Hands" | `1951-12-17` | JS says 1953 (album year); CJS gives the session. |
| Jimmy Scott, "Time on My Hands" | `1960-01-13` | JS says 1956; CJS gives 1960. |
| Mahalia Jackson / Ellington, "Come Sunday" | `1958-02` | The sessions ran Feb 4–5 and 11–12; the track is not tied to a day. |
| Eric Dolphy / Richard Davis, "Come Sunday" | `1963-07` | Wikipedia says July 1, but its personnel and track lists don't agree. |

## Candidates left out

- Gerald Wilson/Benny Carter big band, "Come Sunday" (1946): JS calls it the first cover, but no
  session date was found.
- Frances Langford's MGM soundtrack take of "I've Got You Under My Skin" (reported 1936-08-02): from
  a fan site only.
- Johnny Hodges' 1952 "Come Sunday": no session date checked.

## Spotify matching

Done 2026-11-12: 107 query lines in one search call, then `tracks:verify` (0 flags). Lengths are from
Spotify. No query lines are left to run.

**151. Come Sunday** (4). Matched: Ellington/Mahalia Jackson, *Black, Brown & Beige (with Mahalia Jackson)*
(track "Part IV ... aka Come Sunday", 7:58; the 3:46 "Part V" and the 5:47 a cappella track are other
pieces); Abbey Lincoln, *Abbey Is Blue* (5:12); Tommy Flanagan, *The Tommy Flanagan Trio* (Moodsville 9,
3:38, solo); Ben Webster/Zawinul, *Soulmates* (5:11). Left out: Ellington Carnegie Hall 1943 and Victor
1944 (not found; the 5:47 *Essential* track is the 1958 length), Dolphy/Davis (not on Spotify results).

**152. I Let a Song Go Out of My Heart** (8). Matched: Ellington 1938 (*Essential Duke Ellington*, 3:05, first
recording), Goodman/Tilton (*Collection 1937-52*, 3:22), Mildred Bailey (*Rock It for Me*, 3:00),
Gillespie/Getz (*Diz and Getz*, 6:19), Dinah Washington (*After Hours with Miss D*, 7:00), Monk (*Plays Duke
Ellington*, 5:39), Ella (*Duke Ellington Song Book*, 4:11), Lockjaw Davis/Shirley Scott (*Jaws*, 5:19; the
notes' album hint "Jazz Club" did not appear, *Jaws* is matched by artists and CJS date). Left out: Ellington/
Sherrill 1945 and Jeanne Lee/Waldron (no hits), Garner 1949 (*Jazz Around Midnight*, provenance unclear).

**153. Lullaby of Birdland** (5). Matched: Shearing 1952 (*Lullaby of Birdland*, 2:40, first recording), Bud Powell
(*Jazz at Massey Hall Vol. 2*, 2:32), Ella (*Lullabies of Birdland*, 2:51), Sarah Vaughan (*Sarah Vaughan*,
4:00), Tormé/Paich (*Mel Tormé with the Marty Paich Dek-Tette*, 4:53). Left out: Getz 1952-12-19 (2:26 on
*Complete Roost*, but the date is only partly confirmed and no URL source), Garner 1953 (two lengths, 3:13 and
7:00, cannot tell which is the 1953-02-27 session).

**154. It's Only a Paper Moon** (9). Matched: Whiteman/Healy (*Hits of the 1930s Vol. 2*, 3:27, first recording; a
little longer than expected), Kirby (*Complete Jazz Series 1941-1943*, date in the track title), King Cole Trio
(*The King Cole Trio*, 2:56), Ella/Delta Rhythm Boys (*Complete Decca Singles Vol. 3*, 2:43), Lester Young
(*Complete Aladdin*, 3:05), Miles Davis (*Dig*, 5:25), Kenny Drew (6:22, longer than the notes guessed),
Nat King Cole (*After Midnight*, 3:07), Grappelli/Taylor (*Reunion*, 3:42). Left out: Cliff Edwards (several
different lengths), Hampton (5:55 and 6:47, unclear), Blakey (13:27 on a Three Blind Mice CD, volume unclear).

**155. If I Could Be with You** (6). Matched: Mound City Blue Blowers (*Essential Coleman Hawkins*, 3:31, issued as
"One Hour"), McKinney's (*Complete Jazz Series 1929-1930*, date in title), Pollack (*Ben Pollack Vol. 4*, 3:02;
separate takes exist, same session), Armstrong (*Vol. 6 St. Louis Blues*, 3:35), Basie/Humes (*Essential Count
Basie Vol. 1*, 2:56), Benny Carter (*Swingin' the '20s*, 2:40). Left out: Eva Taylor 1927 (not found), James P.
Johnson 1944, Helen Humes 1960 and Carmen McRae 1965 (the right albums did not appear).

**156. Time on My Hands** (8). Matched: Reisman/Wiley (*Can't Get Out of This Mood*, 3:19; Reisman's own
collection has a 3:09 version), Billie Holiday (*Complete Columbia Vol. 6*, 3:04), Rollins (*with the MJQ*, 2:41),
Getz (*Stan Getz Plays*, 2:56; Clef album, not the Roost box the notes expected), Webster (*Soulville*, 4:19),
Jimmy Scott (2:41), Hawkins (*Sirius*, 4:04), Pepper Adams (*Urban Dreams*, 6:55). Left out: the first recording
(Noble/Bowlly 1931-02-19: Bowlly recorded the tune several times in 1931 and the Spotify tracks of 3:14 and 3:16
cannot be told apart), Smith Ballew (budget compilation only), Django (three different lengths).

**157. Between the Devil and the Deep Blue Sea** (9). Matched: Calloway (*Chronological Cab Calloway*, 3:05),
Boswell Sisters (*Collection Vol. 1 1931-1932*, 3:07), Goodman/Ward (*The Birth of Swing*, 2:49), Basie/Humes
(*Rock-A-Bye Basie*, 2:34), Ella (*Sweet and Hot*, 2:17), MJQ (*The Modern Jazz Quartet*, 6:55), Stitt (*Personal
Appearance*, 5:14), Byrd (*At the Half Note Café*, 9:55), Monk (*Straight, No Chaser*, 7:36). Left out: Jack Payne
1931 (only a "Roamin' Thru' the Roses, Vol. 6" compilation, provenance unclear), Armstrong 1932 (two *Stardust*
tracks of 2:59 and 3:16), Bob Crosby 1937 (unclear compilations).

**158. Nice Work If You Can Get It** (10). Matched: Astaire/Noble (*BD Music Presents Fred Astaire*, 2:44, budget
compilation but fits), Maxine Sullivan (date in title), Billie Holiday (*Complete Columbia Vol. 4*, 3:07), Monk
(*Genius of Modern Music Vol. 1*, 3:01), Sarah Vaughan (*In Hi-Fi*, 2:39), Ella/Larkins (*Pure Ella*, 2:37),
Tormé (*Sound of Bethlehem Records*, 3:08; a compilation, the least certain match here), Sinatra/Basie (2:35),
Charlie Byrd (*Bluebyrd*, 3:08), Benny Green (*Green's Blues*, 2:21). Left out: Shep Fields (3:21 on a
compilation, too long for the 78), Johnny Smith/Getz (no hits).

**159. The Song Is You** (10). Matched: Jack Denny (*Top 70 Classics*, 3:17, first recording, budget compilation),
Getz (live at Storyville 1951-10-28, *Stan Getz at Storyville*, 7:11), Parker (*Complete Charlie Parker on Verve*,
2:56), Brubeck (*Jazz Goes to College*, 5:38), Giuffre 3 (3:58), Teri Thornton (*Devil May Care*, 2:33), Blakey
(*A Jazz Message*, 5:06), Jarrett (*Still Live*, 17:33), Marsalis (*Standard Time Vol. 1*, 5:09), Konitz/Mehldau/
Haden (*Alone Together*, 12:55). Left out: Sinatra 1942 (credit and session did not match the tracks found),
Nancy Wilson 1963 (album not clearly the 1963 session).

**160. I've Got You Under My Skin** (10). Matched: Noble/Bowlly (*The Al Bowlly Story*, 2:58), Getz (*Quartets*,
3:14), Red Norvo Trio (*The Modern Red Norvo*, 2:24), Parker (*Cole Porter Songbook*, 3:34), Dinah Washington
(*Dinah Jams*, 5:26), Sinatra (*Songs for Swingin' Lovers!*, 3:43), Rollins (Village Vanguard, afternoon take,
9:52), Evans/Hall (*Intermodulation*, 3:21), Henderson (*Tetragon*, 4:58), Diana Krall (6:10). Left out: Jimmy
Dorsey 1936 (no hits), Hal Kemp (3:20-3:23, too long for the 78), Lee Wiley 1937 (only 4:14-4:18 versions,
which are later remakes).

## Top-up pass (Nov 2026)

### Phase 1 (first recordings and citations)
- **#151 Come Sunday: first recording changed** from the Carnegie Hall premiere (1943-01-23, first issued on LP in 1977, so not issued at the time) to Ellington's Victor session of 1944-12-11 (D4VC-561-2, Victor 28-0401, 12-in. 78; Fitt Collection and JAMU discography). The Carnegie recording stays a candidate for an ordinary recording.
- **Citations:** the song's Wikipedia page was replaced by the album's article for these recordings (the date is the album's session date): `come-sunday--duke-ellington-mahalia-jackson-1958` -> Black, Brown and Beige (1958 album); `ive-got-you-under-my-skin--frank-sinatra-1956` -> Songs for Swingin' Lovers!.

### Phase 2 (searches of Nov 23)
- **#151 Come Sunday (4 -> 6):** added Oscar Peterson Trio with Nelson Riddle's orchestra, 1963-11-08 (Oscar Peterson & Nelson Riddle, 3:20; jazzdisco) and Dizzy Gillespie Orchestra, 1960-04-27 (A Portrait of Duke Ellington, 2:58; jazzdisco). Left out: the Ellington Victor session of 1944-12-11 and the Carnegie Hall premiere of 1943 (searches found only the 1958 Columbia recording, other re-recordings and tribute versions), so no `isFirstRecording` flag is set on #151.
