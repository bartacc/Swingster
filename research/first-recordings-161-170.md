# Research notes: first recordings and recording dates (#161–#170)

These notes record how Swingster decides, for each tune in this batch, which recording was the
**first**, and how the recording dates in [`src/data/songs-161-170.ts`](../src/data/songs-161-170.ts)
were chosen. Written in November 2026.

**Status:** Spotify matching was done on 2026-11-12 (one batch of 66 searches, no rate limit). See
[Spotify matching](#spotify-matching) at the end; the "Pending Spotify match" tables below are the
original candidate list.

## Method

**Sources, in order of reliance**

| Source | Used for | Notes |
|---|---|---|
| [JazzStandards.com](https://www.jazzstandards.com/compositions/index.htm) song pages (local text dumps) | Song history, origin, recommendations, "Listen and Compare" | Gives the Monk and Holiday first sessions outright; its Yardbird Suite date (Nov 28, 1946) is wrong. |
| [ClassicJazzStandards.com](https://www.classicjazzstandards.com/songs/songs-alphabetical-order/) (CJS) | Dated recording lists | Pages exist only for I Can't Give You Anything but Love, My Melancholy Baby, I Can't Believe That You're in Love with Me and Get Happy. Mood Indigo, Straight No Chaser, Sheik of Araby, Stairway to the Stars, Yardbird Suite and God Bless the Child have no page (the obvious slugs return 404). |
| Wikipedia song and album articles | First recordings (Mood Indigo, Yardbird Suite, God Bless the Child), album session dates | |
| [UCSB DAHR](https://adp.library.ucsb.edu/) | 78-rpm matrix dates, via search-result snippets (direct fetches return 403) | |
| SecondHandSongs | Not used | Bot check. |

**Certainty labels:** `documented` = a source explicitly says this is the first recording;
`earliest-known` = earliest dated recording we found.

**Rules:** session dates only, never release dates; when sources disagree, keep only the precision
they share; stage/film premieres don't count. The web-search budget ran out near the end, so some
modern candidates carry only a partly confirmed date (marked *partial*).

## Per-song findings

### 161. Mood Indigo — `documented`
- **First:** Duke Ellington and His Orchestra, **1930-10-17**, New York, Brunswick matrix E34928
  (Brunswick 4952; some labels read "Dreamy Blues"). Wikipedia: "first recorded by his band for
  Brunswick on October 17, 1930"; [DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/2000232472) gives the same date.
- **Second look advised:** the OKeh version (as the Harlem Footwarmers, OKeh 8840, matrix
  W404481) is dated 1930-10-30 by Syncopated Times, but its matrix number sits just below
  W404482 ("Big House Blues", 1930-10-14), so an unissued October 14 attempt is possible. We could
  not open the DAHR page to check. Victor's version followed in December 1930 (JazzStandards.com:
  "October and December, 1930").
- Credits: JazzStandards.com lists Bigard, Ellington and Mills jointly for words and music;
  Wikipedia gives Ellington and Bigard (music) and Mills (lyrics), with Mitchell Parish claiming the
  lyric. The data file follows Wikipedia.
- Some other outlets (NPR, VOA) give October 15, 1930; we keep DAHR/Wikipedia's October 17.

### 162. I Can't Give You Anything but Love — `earliest-known`
- **Earliest:** Meyer Davis' Swanee Syncopators (Al Shayne, vocal), **1928-05-10**, Brunswick
  matrix E27528 ([DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/2000226594)). A
  search-result snippet from SecondHandSongs also names it the first recording, but we could not
  read that site; DAHR gives only the date, so the label stays `earliest-known`.
- CJS's earliest is Johnny Hamp (1928-05-17); Martha Copeland (Columbia, 1928-05-26) and the
  Knickerbockers (1928-06-01) follow. The show opened as *The Blackbird Revue* on 1928-01-04 (CJS).
- JazzStandards.com dates Armstrong's version to 1928 in one place; CJS gives **1929-03-05**.

### 163. Straight No Chaser — `documented`
- **First:** Thelonious Monk Quintet (Sahib Shihab, Milt Jackson, Al McKibbon, Art Blakey),
  **1951-07-23**, Blue Note. JazzStandards.com: "Monk first recorded 'Straight, No Chaser' on
  July 23, 1951" and "his original 1951 recording"; Wikipedia (*Genius of Modern Music: Volume 2*)
  gives the same date.
- JazzStandards.com contradicts itself on the second recording (Mulligan Meets Monk, 1957, vs.
  "the first person to cover" it being Miles Davis, 1958); this doesn't affect the first.

### 164. My Melancholy Baby — `earliest-known`
- **Earliest:** Walter Van Brunt (credited as Walter Scanlan), **1914-10** (between Oct 20 and 29),
  New York, Edison matrix 3387, Edison 50923 and Blue Amberol 2542 (April 1915)
  ([DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/2000151105)).
- This is the "1915" Van Brunt hit (No. 9) in JazzStandards.com and CJS. Songs with Earlier
  Histories calls the 1915 Walter Scanlan record the first recording, but by release year only;
  kept as `earliest-known`. William Frawley's 1912 Denver performance (Wikipedia, CJS) is not a
  recording.
- CJS lists Lou Donaldson's version as 1963-06-07 with Big John Patton, while JazzStandards.com
  recommends a 1961 *A Man with a Horn* track with Grant Green and Jack McDuff. These conflict, so
  Donaldson is left out of the candidates.

### 165. Sheik of Araby — `earliest-known`
- **Earliest:** Club Royal Orchestra (Clyde Doerr), **1921-11-02**, New York, Victor matrix
  B-25747, Victor 18831 (Jan 1922) ([DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/700011009)).
  JazzStandards.com says the song "was introduced" on this record, which counts as an earliest-known
  claim, not an explicit first.
- Ray Miller's Black and White Melody Boys: Columbia matrix 80074, **1921-11-17** (DAHR; Syncopated
  Times says Nov 18). Wikipedia lists both under 1922 (release year).

### 166. I Can't Believe That You're in Love with Me — `earliest-known`
- **Earliest:** Cliff Edwards, **1927-01**, Perfect label. JazzStandards.com and CJS both say he
  introduced it at a January 1927 Perfect session; no day or matrix found.
- Roger Wolfe Kahn: **1927-03-02** (CJS). Wikipedia lists Kahn under "1926", not confirmed.

### 167. Stairway to the Stars (Park Avenue Fantasy) — `earliest-known`
- **Earliest (as "Park Avenue Fantasy"):** Paul Whiteman's Concert Orchestra, **1934-09-11**, New
  York, Victor matrix CS-84258 (12-inch, Victor 36131) per JazzStandards.com and
  [DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/200017758). It is the instrumental
  source piece, not the song.
- **First under the song title we found:** Glenn Miller (Ray Eberle), **1939-05-09**, Victor
  BS-036878, Bluebird B-10276 ([DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/200037357)).
  Jimmy Dorsey (Bob Eberly) followed 1939-06-16 (Decca 65837, DAHR) and Ella Fitzgerald 1939-06-29
  (Wikipedia). Kay Kyser and Al Donahue versions (1939) have no date in our sources.
- JazzStandards.com says the Dorsey record reached No. 3 in one place and No. 8 in its chart list;
  the data file avoids the number.

### 168. Yardbird Suite — `documented`
- **First:** Charlie Parker Septet, **1946-03-28**, Radio Recorders, Hollywood, Dial 1003 (take 4),
  with Miles Davis, Lucky Thompson, Dodo Marmarosa, Arv Garrison, Vic McMillan, Roy Porter
  (Wikipedia, which calls the February 1, 1947, home recording Parker's third known one).
  JazzStandards.com calls it the "original" recording but gives **November 28, 1946**, and omits
  Garrison; that date is wrong for the Dial session, so the data file uses Wikipedia's.
- McShann's band played the tune in 1940 but didn't record it; McShann's own version is from the
  1970s (*The Man from Muskogee*, 1972).

### 169. Get Happy — `earliest-known`
- **Earliest:** Ted Wallace and His Campus Boys (Smith Ballew, vocal), **1930-02-19**, Columbia.
  CJS: "the first recording … that I know". Not stated outright as first, so `earliest-known`.
- CJS dates the 9:15 Revue premiere to 1930-02-11 (7 performances); JazzStandards.com files the
  song under 1929 (it was written in 1929).

### 170. God Bless the Child — `documented`
- **First:** Billie Holiday with Eddie Heywood and His Orchestra (Roy Eldridge), **1941-05-09**,
  Columbia Studio A, New York, issued on OKeh. JazzStandards.com gives the date and calls it "the
  original version"; Wikipedia gives the same session.
- Wikipedia dates the writing to 1939; JazzStandards.com to May 1941. JazzStandards.com's "1951"
  for Eric Dolphy's solo bass clarinet version is a typo (Dolphy played it 1961–63, per Wikipedia).

## Pending Spotify match

None of these has a Spotify ID yet. "Spotify album" is where the track most likely sits; "length"
is the range to accept. CJS = the song's ClassicJazzStandards.com page; JS = JazzStandards.com.

### 161. Mood Indigo (aim: 8–12)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington and His Orchestra (**first**) | Arthur Whetsol, Tricky Sam Nanton, Barney Bigard | 1930-10-17, New York | Wikipedia; DAHR E34928 | Brunswick 4952 | *Early Ellington: Complete Brunswick Recordings* (JS rec.) | 2:45–3:20 | Early jazz / hot dance |
| Boswell Sisters (*partial*) | Tommy & Jimmy Dorsey, Eddie Lang (JS) | 1933 (MusicBrainz says 1933-01-09; not confirmed) | JS; MusicBrainz snippet | | Boswell Sisters compilations | 2:40–3:20 | Vocal group |
| Jimmie Lunceford Orchestra | | 1934-09-04, New York | DAHR Decca 38532 | Decca 131 | Lunceford 1930–34 compilations | 2:50–3:20 | Swing |
| Frank Sinatra | Nelson Riddle (arr.) | 1955-02-16, KHJ Studios | Wikipedia: *In the Wee Small Hours* | *In the Wee Small Hours* | same | 3:25–3:35 | Vocal |
| Thelonious Monk Trio | Oscar Pettiford, Kenny Clarke | 1955-07 (21 or 27) | Wikipedia | *Thelonious Monk Plays Duke Ellington* | same | 3:05–3:20 | Bebop piano trio |
| Duke Ellington Orchestra | Shorty Baker (tp solo) | 1957-09-09 | Wikipedia: *Ellington Indigos* | *Ellington Indigos* | same | 3:00–3:15 | Big band ballad |
| Duke Ellington & Coleman Hawkins | Hodges, Carney, Lawrence Brown, Ray Nance, Aaron Bell, Sam Woodyard | 1962-08-18, Van Gelder | Wikipedia | *Duke Ellington Meets Coleman Hawkins* | same | 5:50–6:05 | Mainstream |
| Charles Mingus | Eric Dolphy, Booker Ervin, Jaki Byard, Walter Perkins | 1963-09-20, New York | Wikipedia | *Mingus Mingus Mingus Mingus Mingus* | same | 4:35–4:50 | Post-bop |
| Jimmy Smith | Russell Malone | released 2001, session date not found | JS | *Dot Com Blues* (Blue Thumb, per JS) | same | 8:30–9:15 | Soul jazz / organ |

### 162. I Can't Give You Anything but Love (aim: 8–12)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Meyer Davis' Swanee Syncopators (**first**, earliest-known) | Al Shayne (voc) | 1928-05-10 | DAHR E27528 | Brunswick (DAHR) | unlikely on Spotify | 2:45–3:20 | Dance band |
| Red Nichols & His Five Pennies | Miff Mole, Fud Livingston, Joe Venuti, Arthur Schutt | 1928-05-31 | CJS | | *Red Nichols 1928–1929* (Classics) | 2:45–3:20 | Hot jazz |
| Cliff Edwards | | 1928-07-03 | CJS | (No. 1 hit) | Cliff Edwards compilations | 2:45–3:20 | Pop vocal |
| Louis Armstrong & His Savoy Ballroom Five | J.C. Higginbotham, Luis Russell, Eddie Condon, Lonnie Johnson | 1929-03-05 | CJS | | *The Essential Louis Armstrong* | 3:20–3:40 | Early jazz vocal |
| Ethel Waters with Duke Ellington | | 1932-12-22 | CJS | | Ethel Waters compilations | 3:00–3:30 | Vocal |
| Quintette du Hot Club de France | Django Reinhardt, Stéphane Grappelli, Freddy Taylor (voc) | 1936-05-04 | CJS | | Django compilations ("Parisian Swing", JS sample) | 2:50–3:20 | Gypsy swing |
| Billie Holiday with Teddy Wilson | Ben Webster, Benny Goodman, John Kirby, Cozy Cole | 1936-11-19 | CJS | | Lady Day compilations | 3:00–3:20 | Swing vocal |
| Benny Goodman Sextet | Cootie Williams, Georgie Auld, Charlie Christian | 1940-12-19 | CJS | | *Benny Goodman Sextet feat. Charlie Christian 1939–41* | 3:00–3:30 | Swing small group |
| Lester Young with Oscar Peterson Trio | Barney Kessel, Ray Brown, J.C. Heard | 1952-08-04 | CJS | | *Lester Young with the Oscar Peterson Trio* | 4:00–5:30 | Mainstream |
| Red Garland Trio | Paul Chambers, Art Taylor | 1957-03-22 | CJS | | *Red Garland's Piano* (JS rec.) | 5:00–6:00 | Hard bop piano trio |
| Sarah Vaughan | Benny Carter (arr.), Larry Bunker | 1962-08-15 | CJS | | *The Benny Carter Sessions* (JS rec.) | 2:30–3:30 | Vocal big band |
| Diana Krall | Russell Malone | 1998 (day not given) | CJS | *When I Look in Your Eyes* (JS) | same | 3:30–5:30 | Contemporary vocal |

### 163. Straight No Chaser (aim: 8–12)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Thelonious Monk Quintet (**first**) | Sahib Shihab, Milt Jackson, Al McKibbon, Art Blakey | 1951-07-23 | JS; Wikipedia | Blue Note | *Genius of Modern Music, Vol. 2* | 2:30–3:20 | Bebop |
| Thelonious Monk & Gerry Mulligan | Wilbur Ware, Shadow Wilson | 1957-08 (12–13), Reeves Sound | Wikipedia | *Mulligan Meets Monk* | same (take 3; alt. take 1 is 5:29) | 6:55–7:05 | Bebop / cool |
| Miles Davis Sextet | Cannonball Adderley, John Coltrane, Red Garland, Paul Chambers, Philly Joe Jones | 1958-02-04, 30th Street | Wikipedia | *Milestones* | same (avoid alt. take 10:28) | 10:35–10:45 | Hard bop |
| Thelonious Monk Quintet | Thad Jones, Charlie Rouse, Sam Jones, Art Taylor | 1959-06 (1, 2 or 4) | Wikipedia | *5 by Monk by 5* | same | 9:15–9:30 | Hard bop |
| Cannonball Adderley Quintet (*partial*) | Nat Adderley | 1959 (live, San Francisco; day not confirmed) | JS | | same | | Soul jazz / hard bop |
| Thelonious Monk Quartet (*partial*) | Charlie Rouse, Larry Gales, Ben Riley | 1966–67 (track date not found) | Wikipedia | *Straight, No Chaser* | same | 10:25–10:40 (LP) | Hard bop |
| Carmen McRae ("Get It Straight", live) | Charlie Rouse, Larry Willis, George Mraz, Al Foster | 1988-01-30 or 02-01, Great American Music Hall | Wikipedia | *Carmen Sings Monk* | same | 3:50–4:05 | Vocal jazz |
| Keith Jarrett Trio | Gary Peacock, Jack DeJohnette | 1991-10-12, Power Station | Wikipedia | *Bye Bye Blackbird* | same | 6:40–6:55 | Contemporary trio |

### 164. My Melancholy Baby (aim: 8–12)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Walter Van Brunt (as Walter Scanlan) (**first**, earliest-known) | | 1914-10 (20–29) | DAHR Edison 3387 | Edison 50923 | unlikely | 3:00–4:30 | Vaudeville vocal |
| Gene Austin | Nat Shilkret Victor Orch. | 1927-09-14 | CJS; Wikipedia | Victor 21015 (Wikipedia) | Gene Austin compilations | 2:50–3:20 | Crooner |
| Dorsey Brothers Orchestra | Adrian Rollini, Seger Ellis (voc) | 1928-04-24 | CJS | | *Tommy Dorsey Vol. 1* (Jazz Oracle) | 2:50–3:20 | Hot dance |
| Teddy Wilson Orch. with Ella Fitzgerald | Frank Newton, Benny Morton, Cozy Cole | 1936-03-17 | CJS | | *Billie, Ella, Lena, Sarah!* | 2:45–3:10 | Swing vocal |
| Benny Goodman Quartet | Teddy Wilson, Lionel Hampton, Gene Krupa | 1936-11-18 | CJS | | *After You've Gone: Original BG Trio and Quartet* | 2:50–3:20 | Swing small group |
| Charlie Parker & Dizzy Gillespie | Thelonious Monk, Curly Russell, Buddy Rich | 1950-06-06 | CJS | | *Bird and Diz* (Verve) | 3:15–3:30 | Bebop |
| Ray Charles (instrumental) | David "Fathead" Newman | 1956-11-26 | CJS (listed under vocal; JS calls it instrumental) | | same | 4:00–5:00 | Soul jazz |
| Coleman Hawkins | Oscar Peterson, Herb Ellis, Ray Brown, Alvin Stoller | 1957-10-16 | CJS | | *The Genius of Coleman Hawkins* (JS rec.) | 4:00–6:00 | Mainstream |
| Lee Konitz Quintet (live) | Warne Marsh, Bill Evans, Jimmy Garrison, Paul Motian | 1959-02-24, Half Note | CJS | | *Live at the Half Note* (JS rec.) | 6:00–9:00 | Cool / Tristano school |
| Dave Brubeck Quartet with Jimmy Rushing | Paul Desmond, Eugene Wright, Joe Morello | 1960-02-16 | CJS | | *Brubeck & Rushing* (JS rec.) | 3:30–5:00 | Vocal / cool |
| Bill Evans Trio | Eddie Gómez, Shelly Manne | 1966-10-04 | CJS | | | 3:30–6:00 | Post-bop piano trio |

### 165. Sheik of Araby (aim: 5–8)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Club Royal Orchestra (**first**, earliest-known) | Clyde Doerr (leader) | 1921-11-02, New York | DAHR B-25747 | Victor 18831 | unlikely | 2:50–3:20 | Dance band |
| Red Nichols & His Five Pennies | Jack Teagarden (tb, voc), Benny Goodman, Glenn Miller, Gene Krupa (JS) | 1930-07-03, New York | DAHR E33333 | Brunswick 4885 | *Red Nichols & His Five Pennies 1926–1930* (JS sample) | 2:50–3:20 | Hot jazz |
| Django Reinhardt & Quintette du Hot Club de France | Stéphane Grappelli | 1937-04-27 | Wikipedia | | Django compilations | 2:30–3:10 | Gypsy swing |
| Benny Goodman Sextet (*partial*) | Lionel Hampton, Charlie Christian | 1940-04 (MusicBrainz says 04-03; other listings differ) | MusicBrainz via search | | *Benny Goodman Sextet feat. Charlie Christian 1939–41* | 2:50–3:30 | Swing small group |
| Sidney Bechet one-man band | (Bechet overdubs six instruments) | 1941-04-18, New York | DAHR BS-063785 | Victor 27485 | *The Legendary Sidney Bechet* / Bechet compilations | 2:40–3:10 | New Orleans / swing |
| Oscar Peterson Trio | | released 1952 per JS, session date not found | JS | | *This Is Oscar Peterson* (RCA Bluebird) | 2:00–3:30 | Mainstream piano |
| Benny Green (live) | | session date not found | JS sample | | *Testifyin'! Live at the Village Vanguard* | | Contemporary piano trio |

### 166. I Can't Believe That You're in Love with Me (aim: 8–12)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Cliff Edwards (**first**, earliest-known) | | 1927-01 (day unknown) | JS; CJS | Perfect | | 2:40–3:20 | Pop vocal |
| Roger Wolfe Kahn Orchestra | | 1927-03-02 | CJS | | unlikely | 2:50–3:20 | Dance band |
| Louis Armstrong Orchestra | Buck Washington, Bernard Addison | 1930-04-05 | CJS | | *Portrait of the Artist as a Young Man* (JS rec.) | 3:15–3:40 | Early jazz vocal |
| Billie Holiday with Teddy Wilson Orch. | Buck Clayton, Benny Morton, Lester Young, Freddie Green, Walter Page, Jo Jones | 1938-01-06 | CJS | | *Love Songs* / Lady Day compilations | 2:50–3:20 | Swing vocal |
| Count Basie Orch. with Jimmy Rushing | Lester Young, Buck Clayton | 1939-08-04 | CJS | | *Essential Count Basie Vol. 2* | 2:45–3:10 | Swing |
| Chocolate Dandies | Roy Eldridge, Benny Carter, Coleman Hawkins, Sid Catlett | 1940-05-25 | CJS | | *Tenor Giants* (JS) | 3:00–3:30 | Swing small group |
| Lee Konitz with Gerry Mulligan Quartet | Chet Baker, Joe Mondragon, Larry Bunker | 1953-02-01 | CJS | | *Konitz Meets Mulligan* | 3:00–4:00 | Cool / West Coast |
| Brew Moore Quintet | John Marabuto | 1956-01-15 | CJS | | *Brew Moore Quintet* (OJC) | 4:00–6:00 | Cool tenor |
| Count Basie with Joe Williams | | 1956-05-01 | CJS | | *The Greatest!* (JS rec.) | 2:30–3:30 | Vocal big band |
| Art Pepper Quartet | Dolo Coker, Jimmy Bond, Frank Butler | 1960-11-23 | CJS | | *Intensity* (JS rec.) | 5:00–7:00 | West Coast / hard bop |
| Terence Blanchard with Dianne Reeves | Brice Winston, Edward Simon | 2001-01 | CJS | | *Let's Get Lost* (JS rec.) | 4:00–6:00 | Contemporary |

### 167. Stairway to the Stars (aim: 6–8)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Paul Whiteman Concert Orch. ("Park Avenue Fantasy") (**first**, earliest-known) | | 1934-09-11, New York | JS; DAHR CS-84258 | Victor 36131 (12-in.) | Whiteman compilations | 4:00–4:50 | Concert dance orchestra |
| Glenn Miller Orchestra (first with lyric) | Ray Eberle (voc), Bill Finegan (arr.) | 1939-05-09, New York | JS; DAHR BS-036878 | Bluebird B-10276 | *Essential Glenn Miller* | 3:00–3:20 | Swing |
| Jimmy Dorsey Orchestra | Bob Eberly (voc) | 1939-06-16 | DAHR Decca 65837 | Decca 2567 | Jimmy Dorsey compilations | 2:50–3:20 | Swing |
| Ella Fitzgerald and Her Famous Orchestra | | 1939-06-29 | Wikipedia | | *The Early Years, Part 2* (JS rec.) | 2:50–3:20 | Swing vocal |
| Milt Jackson & Wes Montgomery | Wynton Kelly, Sam Jones, Philly Joe Jones | 1961-12 (18–19), Plaza Sound | Wikipedia | *Bags Meets Wes!* | same (take 3; alt. take 2 is 3:47) | 3:35–3:45 | Hard bop |
| Bill Evans Trio (*partial*) | Chuck Israels, Paul Motian | 1962-05/06 (track day not confirmed) | Wikipedia | *Moon Beams* | same | 4:40–4:55 | Post-bop piano trio |
| Dexter Gordon | Bud Powell, Pierre Michelot, Kenny Clarke | 1963-05-23, Paris | Wikipedia | *Our Man in Paris* | same | 6:50–7:05 | Hard bop |
| Sonny Rollins | | released 2006, session date not found | JS sample | | *Sonny, Please* | | Contemporary |

### 168. Yardbird Suite (aim: 6–8)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Charlie Parker Septet (**first**) | Miles Davis, Lucky Thompson, Dodo Marmarosa, Arv Garrison, Vic McMillan, Roy Porter | 1946-03-28, Hollywood | Wikipedia (JS's Nov 28 is wrong) | Dial 1003 | *Genius of Charlie Parker* (JS rec.) | 2:50–3:00 | Bebop |
| Claude Thornhill Orchestra (*partial*) | Lee Konitz, Red Rodney; Gil Evans (arr.) | 1947-12-17 (from published score notes; not in DAHR) | eJazzLines score notes; Wikipedia (1947) | Columbia (score notes) | *Snowfall* / Thornhill compilations | 2:50–3:20 | Big band / proto-cool |
| Earl Coleman ("What Price Love?") (*partial*) | Fats Navarro, Don Lanphere, Max Roach | 1948-11-29 likely (Coleman–Navarro Dial session; track not confirmed) | Fresh Sound listing | Dial (single, 1948) | *Fats Navarro 1947–1949* (JS rec.) | 2:50–3:20 | Bebop vocal |
| Carmen McRae | Mat Matthews, Herbie Mann, Kenny Clarke | 1955-06-16 | DAHR Decca 88148 | *By Special Request* (Decca) | *Here to Stay* (JS rec.) | 1:50–2:05 | Vocal jazz |
| Hampton Hawes | Barney Kessel, Red Mitchell, Shelly Manne | 1958-01-27 | Wikipedia | *Four!* | same | 6:35–6:45 | West Coast |
| Roy Hargrove, Christian McBride, Stephen Scott | | released 1995, session date not found | JS | | *Parker's Mood* | | Contemporary |
| Karrin Allyson | Kim Park | released 1995, session date not found | JS; Wikipedia | | *Azure-Té* | | Contemporary vocal |

### 169. Get Happy (aim: 8–12)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Ted Wallace and His Campus Boys (**first**, earliest-known) | Smith Ballew (voc) | 1930-02-19 | CJS | Columbia (CJS) | unlikely | 2:45–3:20 | Dance band |
| Frankie Trumbauer Orchestra | Joe Venuti, Eddie Lang | 1930-05-10 | CJS | | Trumbauer compilations | 2:50–3:20 | Hot dance |
| Art Tatum | | 1940-02-22 | CJS | | *Art Tatum's Finest Hour* (JS rec.) | 2:30–3:10 | Stride / solo piano |
| Coleman Hawkins Quartet | Eddie Heywood, Oscar Pettiford, Shelly Manne | 1943-12-23 | CJS | | Hawkins compilations | 3:00–3:30 | Swing |
| Red Norvo All Stars | Dizzy Gillespie, Charlie Parker, Flip Phillips, Teddy Wilson, Slam Stewart | 1945-06-06 | CJS | | *Modern Red Norvo* / Parker compilations (two takes) | 3:00–4:30 | Swing / bebop |
| Bud Powell Trio | Curly Russell, Max Roach | 1950-02 | CJS | | *Jazz Giant* (Verve) | 2:30–3:00 | Bebop |
| J.J. Johnson Sextet | Clifford Brown, Jimmy Heath, John Lewis, Percy Heath, Kenny Clarke | 1953-06-22 | CJS | | *The Eminent Jay Jay Johnson, Vol. 1* | 2:50–3:20 | Bebop / hard bop |
| Jimmy Smith Trio (live) | Thornel Schwartz, Donald Bailey | 1956-08-04 | CJS | | *Live at the Baby Grand 2* (JS rec.) | 6:00–9:00 | Soul jazz / organ |
| Sonny Rollins Trio (live) | Wilbur Ware, Elvin Jones | 1957-11-03, Village Vanguard | CJS | | *Night at the Village Vanguard* (JS rec.) | 4:00–6:00 | Hard bop |
| Ella Fitzgerald | Billy May (arr.), Ted Nash | 1960-08-02 | CJS | | *Arlen Songbook 2* (JS rec.) | 3:00–4:00 | Vocal jazz |
| Brad Mehldau Trio | Larry Grenadier, Jorge Rossy | 2004 (day not given) | CJS | | *Anything Goes* (JS) | 5:00–8:00 | Contemporary trio |

### 170. God Bless the Child (aim: 6–8)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Billie Holiday with Eddie Heywood Orch. (**first**) | Roy Eldridge, Eddie Heywood | 1941-05-09, New York | JS; Wikipedia | OKeh | *Jazz Signatures – God Bless the Child* (JS rec.) | 2:50–3:10 | Swing vocal |
| Billie Holiday (*partial*) | Charlie Shavers, Paul Quinichette, Tony Scott, Wynton Kelly, Kenny Burrell | 1956-06 (6 or 7; inferred from track order) | Wikipedia: *Lady Sings the Blues* | *Lady Sings the Blues* | same / *Lady in Autumn* (JS) | 3:55–4:05 | Vocal jazz |
| Sonny Rollins | Jim Hall, Bob Cranshaw, H.T. Saunders | 1962-01-30, RCA Victor studios | Wikipedia | *The Bridge* | same | 7:20–7:35 | Hard bop |
| Stanley Turrentine | Shirley Scott, Major Holley, Al Harewood, Ray Barretto | 1963-02-13 (inferred), Van Gelder | Wikipedia | *Never Let Me Go* | same | 3:50–4:00 | Soul jazz / organ |
| Blood, Sweat & Tears | David Clayton-Thomas | 1968-10 (7–22), 30th Street | Wikipedia | *Blood, Sweat & Tears* | same | 5:50–6:00 | Jazz-rock fusion |
| Keith Jarrett Trio | Gary Peacock, Jack DeJohnette | 1983-01 (11–12), Power Station | Wikipedia | *Standards, Vol. 1* | same | 15:25–15:40 | Contemporary trio |
| Andy Bey & the Bey Sisters | Salome & Geraldine Bey | 1965 per JS, session date not found | JS | | *Andy Bey & the Bey Sisters* | | Vocal group / gospel jazz |


## Spotify matching

Done 2026-11-12: one search call (66 query lines), then `tracks:verify`. Candidates marked unlikely on
Spotify, year/month-only (partial) rows and release-only rows were not queried. Spotify release dates were
never used as `recorded`. Date sources for DAHR-only rows (Lunceford, Nichols 1930, Bechet, Whiteman, Miller)
had no linkable URL in these notes, so those recordings cite JazzStandards.com / Wikipedia and the matrix
number is given in the note.

**161 Mood Indigo (7).** Matched: Ellington 1930 (*Early Ellington: Complete Brunswick and Vocalion*, 2:58,
credited "The Jungle Band"; first recording); Lunceford (*King of the Swing Era Vol 1*, 2:53); Sinatra (*In the
Wee Small Hours*, 3:30); Monk (*Plays Duke Ellington*, 3:13); Ellington 1957 (*Ellington Indigos* Expanded,
3:03); Ellington/Hawkins (5:56); Mingus (4:45). Not queried: Boswell Sisters, Jimmy Smith (no sourced date).

**162 I Can't Give You Anything but Love (9).** Matched: Nichols (*1928, Vol. 3*, 2:51; album-to-session link
is moderately confident), Cliff Edwards (budget compilation, 3:07), Armstrong (*Essential*, 3:22), Waters with
Ellington (*Ellington In Order Vol. 5*, take B, 3:08), Hot Club (*Best of Django*, 3:20), Holiday (*Complete
Columbia*, 3:26), Goodman Sextet (*Best of Charlie Christian*, 3:23), Lester Young (3:23), Garland (5:01).
Left out: Sarah Vaughan 1962 (only undated compilations found), Swanee Syncopators (first; unlikely on
Spotify, not queried), Diana Krall (no day).

**163 Straight No Chaser (6).** Matched: Monk 1951 (*Genius of Modern Music Vol. 2*, 3:00; first), Mulligan
Meets Monk (take 3 on the 2025 remaster, 7:01), Davis *Milestones* (10:35), Monk *5 by Monk by 5* (9:21),
McRae live "Get It Straight" (3:55), Jarrett (6:44). Left out: Adderley 1959 and Monk 1966-67 (partial dates).

**164 My Melancholy Baby (10).** Matched: Austin (*Best of Gene Austin*, 3:23, compilation), Dorsey Brothers
(*Vol. 1 - 1928*, 3:08), Fitzgerald/Wilson (3:01), Goodman Quartet (3:27), Parker/Gillespie (master take,
3:25), Ray Charles (*The Great Ray Charles*, 4:22), Hawkins (4:08), Konitz (6:54), Brubeck/Rushing (3:59), Bill
Evans (*Complete Bill Evans on Verve*, 5:16; the 1966-10-04 session link rests on length and album only).
Left out: Van Brunt (first; unlikely on Spotify).

**165 Sheik of Araby (3).** Matched: Nichols 1930 (track titled Brunswick 4885, 3:10), Django 1937 (*Djangologie
Vol. 3*, 3:05), Bechet one-man band (2:12, shorter than the notes' estimate but a 78 side). Left out: Club Royal
(first; unlikely), Goodman Sextet, Peterson, Benny Green (partial/undated).

**166 I Can't Believe That You're in Love with Me (8).** Matched: Armstrong (3:03), Holiday/Wilson (*Complete
Columbia*, 2:51), Basie/Rushing (compilation *Jimmy Rushing*, 2:42), Chocolate Dandies (*Tenor Giants*, 4:13;
the 4:22 "#2" is the alternate), Konitz/Mulligan (3:09), Brew Moore Quintet (OJC album, 4:22; also exists as a
live album dated Jan 15 and Feb 22 1956, so the exact day is CJS-only), Basie/Joe Williams (2:39), Pepper
*Intensity* (4:24). Left out: Edwards 1927 (month only), Kahn, Blanchard.

**167 Stairway to the Stars (6).** Matched: Whiteman "Park Avenue Fantasy" (4:33; first), Miller (2:52),
Dorsey (2:51), Fitzgerald (3:17), Jackson/Montgomery (3:38), Gordon (6:57). Left out: Bill Evans, Rollins (partial/undated).

**168 Yardbird Suite (3).** Matched: Parker (*Genius of Charlie Parker*, 2:55; first), McRae (1:57), Hawes
*Four!* (6:40). Left out: Thornhill, Coleman/Navarro (partial), Hargrove, Allyson (undated).

**169 Get Happy (8).** Matched: Trumbauer (*Complete Jazz Series 1929-1931*, "05-10-30"), Tatum (2:44), Hawkins'
Swing Four (3:24), Bud Powell (2:53), J.J. Johnson (4:51), Jimmy Smith (*Baby Grand Vol. 2*, 7:25), Rollins
(*Night at the Village Vanguard*, 8:51, longer than the notes' estimate; take choice not checked against the
session), Fitzgerald (3:32). Left out: Red Norvo (several takes and two-part issues; unclear which is meant),
Ted Wallace (first; unlikely), Mehldau (no day).

**170 God Bless the Child (5).** Matched: Holiday 1956 (*Lady Sings the Blues*, 3:58), Rollins (*The Bridge*,
7:29), Turrentine (3:56), Blood, Sweat & Tears (5:54), Jarrett (15:32). Left out: the 1941 first recording: the
only candidate (3:11 on a 1985 compilation, 3:09 on Decca-era compilations) could not be tied to the Okeh
session rather than Holiday's 1950 Decca remake. Andy Bey (undated).

## Top-up pass (Nov 2026)

### Phase 1 (first recordings and citations)
- **Citations:** the song's Wikipedia page was replaced by the album's article for these recordings (the date is the album's session date): `yardbird-suite--carmen-mcrae-1955` -> By Special Request (Carmen McRae album); `god-bless-the-child--billie-holiday-1956` -> Lady Sings the Blues (Billie Holiday album).

### Phase 2 (searches of Nov 23)
- **#165 Sheik of Araby (3 -> 6):** Fats Waller 1938-04-12 (The Very Best of Fats Waller, 3:11; DAHR BS-022434; other compilations carry 3:07 to 3:16 tracks, the same Victor side); Tommy Dorsey's Clambake Seven 1938-07-09 (Complete Recordings 1935-1939, 2:29; DAHR PBS-019418); Benny Goodman Sextet 1940-04 (BD Music Presents Charlie Christian, 3:18; 45worlds and MusicBrainz differ between April 3 and 10, so month only). Left out: Club Royal Orchestra 1921 (no hit), Jack Teagarden 1939-04-14 (MusicBrainz and a 45worlds listing without the title; the hits, 2:30 to 3:13, could not be tied to the session).
- **#168 Yardbird Suite (3 -> 7):** Max Roach 4 1957-12-23 (The Max Roach 4 Plays Charlie Parker, 3:55; personnel from the December 20 session, which the listing says is the same); Al Haig Trio 1954-03-13 (Al Haig Trio, 3:06); Jimmy Smith 1957-02-12 (Jimmy Smith at the Organ Vol. 1, 8:56, BLP 1551); Gene Ammons and James Moody, live, 1971-11-21 (Chicago Concert, 14:06). Left out: Bud Powell, Bud Plays Bird (no hit).

## Doubts pass (Nov 2026)

- **MusicBrainz audit:** the Boswell Sisters date 1933-01-09 (MusicBrainz snippet only, crowd-edited, sole source) is not used in the data. #165 Sheik of Araby, Benny Goodman Sextet: April 3 (45worlds listing with matrix WCO 26718) vs April 10 (MusicBrainz); only 1940-04 is stored and the record cites 45worlds first. Nothing in the data rests on MusicBrainz alone.
