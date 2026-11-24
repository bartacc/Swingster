# Research notes: first recordings and recording dates (#111–#120)

These notes record how Swingster decides, for each tune in this batch, which recording was the
**first**, and how the recording dates in [`src/data/songs-111-120.ts`](../src/data/songs-111-120.ts)
were chosen. Written in November 2026.

**Status:** Spotify tracks were matched on 2026-11-11 with one batch of searches through the throttled
tools (see [Spotify matching](#spotify-matching) at the end). The researched candidates are listed under
[Pending Spotify match](#pending-spotify-match) below (kept as the original worklist).

## Method

**Sources, in order of reliance**

| Source | Used for | Notes |
|---|---|---|
| JazzStandards.com song pages (`compositions-1/`, via the local page-text dumps) | Song history, origin, recommendations, "Listen and Compare" | Rarely gives exact session dates. |
| [ClassicJazzStandards.com](https://www.classicjazzstandards.com/songs/songs-alphabetical-order/) (CJS) | Dated recording lists (YYYY.MM.DD) | Pages for For All We Know, Exactly Like You, It Might As Well Be Spring, Nature Boy, I Remember You, Lover. **No page** for Billie's Bounce, Goodbye, I Love You, Speak Low. |
| Wikipedia song and album articles | First recordings (Nature Boy, I Remember You, I Love You); album session dates | |
| [UCSB DAHR](https://adp.library.ucsb.edu/) | 78-rpm matrix dates (via search-result snippets) | |
| SecondHandSongs | Not used | Behind a bot check. |

**Certainty labels** (`firstRecording.certainty`): `documented` = a source explicitly says this is
the first (or original) recording; `earliest-known` = the earliest dated recording found.

**Rules:** session dates only, never release dates; when sources disagree, the date is cut to what
they agree on; stage/film premieres don't count. A pre-1950 78-rpm side runs about 2:20–3:40.

## Per-song findings

### 111. For All We Know — `earliest-known`
- **Earliest:** Hal Kemp and His Orchestra, **1934-07-10**, Chicago, Columbia matrix W152619, issued
  Brunswick 6947 (CJS; [DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/2000250127)).
- Vocalist conflict: JazzStandards.com and CJS say Skinnay Ennis; DAHR says Bob Allen. Left out of
  the performer name.
- Isham Jones (Joe Martin, vocal) followed on 1934-07-16 (CJS). Introduced on radio by Morton Downey.

### 112. Billie's Bounce — `documented`
- **First:** Charlie Parker's Re-Boppers, **1945-11-26**, WOR Studios, New York, Savoy (master take 5
  on Savoy 573). JazzStandards.com calls it Parker's "premier" of the tune and "original 1945
  recording"; Wikipedia (*The Charlie Parker Story*) gives date, studio and the five takes.
- Piano is disputed: Gillespie usually credited; the LP label named Bud Powell; Sadik Hakim said he
  did not play on this tune.

### 113. Exactly Like You — `earliest-known`
- **Earliest:** Ruth Etting, **1930-04-30**, New York, Columbia W150513 / 2199-D
  ([DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/2000040059)). CJS says Harry Richman
  (Brunswick 4747) recorded it the same day; DAHR's US matrix for Richman was not found. Tie.
- Louis Armstrong, **1930-05-04**, is the first jazz version (JazzStandards.com; CJS). Sam Lanin
  (Smith Ballew) is also dated 1930-05-04 by CJS.

### 114. It Might As Well Be Spring — `earliest-known`
- **Earliest:** Dick Haymes, **1945-07-02**, Los Angeles, Decca L 3879 / 18706
  ([DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/2000270302); CJS). Wikipedia: "first hit
  recording" (not "first recording").
- Orchestra conflict: JazzStandards.com's chart line says Paul Whiteman; CJS says Victor Young; DAHR
  credits Victor Young only on the flip side. Left blank.
- Paul Weston/Margaret Whiting 1945-07-30 (CJS). Film premiered 1945-08-29.

### 115. Nature Boy — `documented`
- **First:** Nat King Cole with Frank De Vol's orchestra, **1947-08-22**, Capitol Studios,
  Hollywood. Wikipedia: "first recorded by American jazz singer Nat King Cole". CJS agrees. Released
  1948-03-29 (Capitol 15054). Note: this is not a trio record, though JazzStandards.com's sample is
  labelled "The King Cole Trio".

### 116. I Remember You — `documented`
- **First:** Jimmy Dorsey and His Orchestra (Bob Eberly), **1941-12-10**, New York, Decca 70024-A /
  Decca 4132 (CJS; [DAHR Decca 4132](https://adp.library.ucsb.edu/index.php/objects/refer/313082);
  NYPL catalogue). Wikipedia: "originally recorded by Jimmy Dorsey in 1941" — taken as an explicit
  first-recording statement. Film released 1942-01-24.
- Harry James (Helen Forrest) 1942-01-29 (CJS).

### 117. Goodbye — `earliest-known`
- **Earliest:** Benny Goodman and His Orchestra, **1935-09-27**, Hollywood, Victor PBS-97016-1, issued
  Victor 25215 on 1936-01-08 ([DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/200022349)).
  Goodman had played it on the Let's Dance broadcasts since December 1934; no aircheck date found.
- First vocal (JazzStandards.com): Andy Kirk, 1938. DAHR: Decca 64782, **1938-12-06**, New York,
  Decca 2570. JazzStandards.com says Pha Terrell sang; the DAHR snippet seen lists Henry Wells
  (tb, voc) and was truncated, so the vocalist is unconfirmed.
- No CJS page.

### 118. Lover — `earliest-known`
- **Earliest:** Greta Keller, **1933-03-22** (CJS; unidentified orchestra). Then Guy Lombardo
  1933-03-24 and Paul Whiteman (Jack Fulton) 1933-04-04 (CJS). Film premiered 1932-08-13.
- A DAHR search found no 1932 recording; Wikipedia also starts with the 1933 records. Keller's
  recording location/label not confirmed.

### 119. I Love You — `earliest-known`
- **Earliest:** Bing Crosby, John Scott Trotter Orch., **1944-02-11**, Decca L 3314-A / 18595
  (Wikipedia "First recordings" section; DAHR). Wikipedia does not say "first".
- Original cast (Wilbur Evans) was recorded later in 1944 (castalbums.org, search snippet only).
- No CJS page.

### 120. Speak Low — `earliest-known`
- **Earliest:** Guy Lombardo and His Royal Canadians (Billy Leach), **1943-10-15**, New York, Decca
  71449 / 18573 ([DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/2000299666)). The
  1944 hit (Wikipedia, JazzStandards.com).
- Original cast: Mary Martin & Kenny Baker, **1943-11-07**, Decca 71493 (plus "Finaletto" 71494)
  ([DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/2000299710)).
- JazzStandards.com mentions a 1952 Carmen McRae version; the only McRae session found is Decca 89013,
  1955-12-16 (*Torchy*). No CJS page.

## Pending Spotify match

None of these has a Spotify ID yet. "Spotify album (likely)" is filled only where a source read
names the album; length is the range to accept. CJS = the song's ClassicJazzStandards.com page;
JS = JazzStandards.com page. *Partly confirmed* = date not tied to the exact track.

### 111. For All We Know (aim: 8–10)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Hal Kemp Orch. (**first**, earliest known) | vocal: Ennis (JS/CJS) or Bob Allen (DAHR) | 1934-07-10, Chicago | CJS; DAHR W152619 | Brunswick 6947 | | 2:40–3:20 | Sweet dance band |
| Isham Jones Orch. | Joe Martin (voc), Gordon Jenkins arr. | 1934-07-16 | CJS | | | 2:40–3:20 | Dance band |
| King Cole Trio | Irving Ashby, Joe Comfort, Jack Costanzo | 1949-03-22 | CJS | Capitol | *Best of the Nat King Cole Trio: Vocal Classics* (JS) | 2:30–3:20 | Vocal / piano trio |
| Dave Brubeck Quartet | Paul Desmond, Ron Crotty, Joe Dodge | 1953-12-14 (live) | CJS | *Jazz at the College of the Pacific* (Fantasy) | same (JS) | 4:00–8:00 | Cool / West Coast |
| Stan Getz–Cal Tjader Sextet | Vince Guaraldi, Eddie Duran, Scott LaFaro, Billy Higgins | 1958-02-08 | CJS | Fantasy | *Stan Getz & Cal Tjader Sextet* (JS) | 4:00–7:00 | Cool / West Coast |
| Billie Holiday | Ray Ellis Orch., Mal Waldron, J.J. Johnson | 1958-02-20 | CJS | *Lady in Satin* (Columbia) | same (JS) | 2:30–4:00 | Vocal jazz with strings |
| Benny Carter Quartet | Jimmy Rowles, Leroy Vinnegar, Mel Lewis | 1960-02-05 | CJS | *Sax ala Carter!* (United Artists) | same (JS) | 3:00–5:00 | Mainstream |
| Grant Green Quintet | Johnny Coles, Joe Henderson, John Patton, Ben Dixon | 1963-05-16 | CJS | *Am I Blue* (Blue Note) | same (JS) | 6:00–8:00 | Soul jazz / organ |
| Wes Montgomery Trio | Mel Rhyne, George Brown | 1963-11-27 | CJS | *Guitar on the Go* (Riverside) | same (JS) | 3:00–6:00 | Hard bop / organ trio |
| Cedar Walton Quartet | Bob Berg, Sam Jones, Billy Higgins | 1977-10-01 (live) | CJS | *First Set* (SteepleChase) | same (JS; JS says 1974, CJS 1977) | 6:00–12:00 | Post-bop |
| Wynton Marsalis | Branford Marsalis, Kenny Kirkland, Ron Carter, Jeff Watts | 1984-05-30 | CJS | *Hot House Flowers* (Columbia) | same (JS) | 4:00–7:00 | Contemporary with strings |

### 112. Billie's Bounce (aim: 8–10)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Charlie Parker's Re-Boppers (**first**) | Miles Davis, Dizzy Gillespie (p), Curley Russell, Max Roach | 1945-11-26, WOR, New York | Wikipedia (*Charlie Parker Story*) | Savoy 573 (take 5) | *The Charlie Parker Story* (JS); prefer master take 5 | 3:00–3:15 (master) | Bebop |
| Lee Konitz | Don Ferrara, Sal Mosca, Peter Ind, Shadow Wilson | 1957-05-12, New York | Wikipedia (*Very Cool*) | *Very Cool* (Verve MGV 8209) | same | 6:00–6:30 | Cool |
| Stan Getz & J.J. Johnson | Oscar Peterson, Herb Ellis, Ray Brown, Connie Kay | 1957-09-29, Chicago (stereo) / 1957-10-07, Los Angeles (mono) | Wikipedia (*At the Opera House*) | *At the Opera House* (Verve) | same; 10:15 = Chicago, 7:57 = LA | 7:45–10:30 | Mainstream / bebop |
| Wes Montgomery (Montgomery Brothers) | Freddie Hubbard, Buddy & Monk Montgomery | 1957-12-30, Indianapolis | Wikipedia (*Fingerpickin'*) | *The Montgomery Brothers and Five Others* (Pacific Jazz) | *Fingerpickin'* | 4:30–4:50 | Hard bop |
| George Benson | Herbie Hancock, Ron Carter, Billy Cobham (album) | 1968-02 (album dates; track not assigned) — *partly confirmed* | Wikipedia (*Giblet Gravy*) | bonus track on 2002 reissue | *Giblet Gravy* | 6:00–6:30 | Soul jazz |
| Dexter Gordon Quartet | Tete Montoliu, NHØP, Billy Higgins | 1975-09-14, Copenhagen | Wikipedia (*Bouncin' with Dex*) | *Bouncin' with Dex* (SteepleChase) | same | 7:50–8:10 | Hard bop |
| Ella Fitzgerald | Tommy Flanagan, Keter Betts, Bobby Durham | 1977-07-14, Montreux (live) | Wikipedia (*Montreux '77*) | *Montreux '77* (Pablo) | same | 4:40–5:00 | Vocal jazz (scat) |

Not usable yet (no session date read): Ben Webster & MJQ (1953 broadcast), Shelly Manne & Russ Freeman
(*The Three & the Two*, 1954), Betty Roché (1960), Eddie Jefferson (*Letter from Home*, 1961–62).

### 113. Exactly Like You (aim: 8–10)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Ruth Etting (**first**, earliest known; tied with Richman) | unidentified orch. | 1930-04-30, New York | CJS; DAHR W150513 | Columbia 2199-D | | 2:50–3:20 | Pop vocal |
| Harry Richman | unidentified orch. | 1930-04-30 | CJS | Brunswick 4747 | | 2:50–3:20 | Show / pop vocal |
| Louis Armstrong Orch. | Armstrong (tp, voc) | 1930-05-04 | CJS; JS | OKeh | *Louis Armstrong Collection Vol. 6: St. Louis Blues* (JS) | 3:00–3:30 | Early jazz |
| Benny Goodman Quartet | Teddy Wilson, Lionel Hampton (voc), Gene Krupa | 1936-08-26 | CJS | Victor | *After You've Gone: Original BG Trio & Quartet* (JS) | 2:50–3:20 | Swing small group |
| Count Basie Orch. | Jimmy Rushing (voc), Lester Young, Jack Washington | 1937-03-26 | CJS | Decca | *The Complete Decca Recordings* (JS) | 2:50–3:20 | Swing |
| Quintette du Hot Club de France | Django Reinhardt, Stéphane Grappelli | 1937-04-21, Paris | CJS | | | 2:40–3:20 | Gypsy jazz |
| Dizzy Gillespie–Stan Getz Sextet | Oscar Peterson, Herb Ellis, Ray Brown, Max Roach | 1953-12-09 | CJS | *Diz and Getz* (Norgran) | same (JS) | 4:00–7:00 | Bebop / mainstream |
| Mark Murphy | Ralph Burns Orch. | 1956-08-09 | CJS | Decca | *Crazy Rhythm* (JS) | 2:00–3:00 | Vocal jazz |
| Yusef Lateef Quartet | Hugh Lawson, Herman Wright, Roy Brooks | 1966-06-16 | CJS | *The Golden Flute* (Impulse!) | same (JS) | 3:30–5:30 | Post-bop (oboe) |
| Ray Brown Trio | Gene Harris, Gerryck King | 1984-08 | CJS | *Soular Energy* (Concord) | same (JS) | 4:00–7:00 | Soul jazz / mainstream |
| Dianne Reeves | Mulgrew Miller, Kevin Eubanks | 1997 (CJS gives year only) — *partly confirmed* | CJS | *That Day...* (Blue Note) | same (JS) | 4:00–6:00 | Contemporary vocal |

### 114. It Might As Well Be Spring (aim: 8–10)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Dick Haymes (**first**, earliest known) | orchestra disputed | 1945-07-02, Los Angeles | DAHR L 3879; CJS | Decca 18706 | | 2:50–3:30 | Pop vocal |
| Paul Weston Orch., Margaret Whiting | | 1945-07-30 | CJS | Capitol 214 | | 2:50–3:30 | Pop vocal |
| John Kirby Sextet, Sarah Vaughan | Buster Bailey, Russell Procope, Billy Kyle | 1946-01-19 | CJS | | *Young Sassy* (JS) | 2:40–3:20 | Small-group swing / vocal |
| Sarah Vaughan | Miles Davis, Budd Johnson, Jimmy Jones | 1950-05-18 | CJS | Columbia | *Sarah Vaughan in Hi-Fi* (JS) | 3:00–3:40 | Vocal jazz |
| Bill Harris Quintet | Ben Webster, Jimmy Rowles, Red Mitchell, Stan Levey | 1957-09-23 | CJS | *Bill Harris and Friends* (Fantasy) | same (JS) | 6:00–7:00 | Mainstream |
| Kenny Dorham / Cannonball Adderley | Cecil Payne, Cedar Walton, Paul Chambers, Jimmy Cobb | 1959-02-18 | CJS | *Blue Spring* (Riverside) | same (JS) | 5:00–7:00 | Hard bop |
| Ella Fitzgerald | Lou Levy, Herb Ellis, Wilfred Middlebrooks, Gus Johnson | 1961-05-19 (live) | CJS | *Ella in Hollywood* (Verve) | same (JS) | 3:00–4:30 | Vocal jazz |
| Ike Quebec Quartet | Freddie Roach (org), Milt Hinton, Al Harewood | 1961-12-09 | CJS | *It Might As Well Be Spring* (Blue Note) | | 5:00–7:00 | Soul jazz / organ |
| Bill Evans Trio | Chuck Israels, Paul Motian | 1962-06-05 | CJS | *Moon Beams* (Riverside) | same (JS) | 5:30–6:30 | Post-bop piano trio |
| Stan Getz Quintet, Astrud Gilberto | Gary Burton, Kenny Burrell, Gene Cherico | 1964-08-19 (live) | CJS | *Getz Au Go Go* (Verve) | same (JS) | 3:00–4:30 | Bossa nova |
| Mel Tormé & George Shearing | Brian Torff | 1982-04-15 | CJS | *An Evening with George Shearing & Mel Tormé* (Concord) | same (JS sample) | 3:00–5:00 | Vocal jazz |
| Brad Mehldau Trio | Larry Grenadier, Jorge Rossy | 1995-03-13 (CJS; JS's recommended *Progression* version is 2001) | CJS | | | 5:00–9:00 | Contemporary trio |

### 115. Nature Boy (aim: 8–10)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Nat King Cole (**first**) | Frank De Vol Orch. | 1947-08-22, Hollywood | Wikipedia; CJS | Capitol 15054 | *The Very Best of Nat King Cole* (JS) — beware the 1956 re-recording | 2:45–2:55 | Vocal pop |
| Sarah Vaughan | Earl Rodgers Choir | 1948-04-08 | CJS; Wikipedia | Musicraft | | 2:30–3:20 | Vocal |
| Frank Sinatra | Jeff Alexander Choir | 1948-04-10 | CJS | Columbia | | 2:30–3:20 | Vocal pop |
| Django Reinhardt & Stéphane Grappelli | Gianni Safred, Marco Pecori, Aurelio de Carolis | 1949-01, Rome — *partly confirmed* (month only) | CJS | | *Django in Rome 1949–1950* (JS) | 2:40–3:50 | Gypsy jazz |
| Miles Davis Quintet | Britt Woodman, Teddy Charles, Charles Mingus, Elvin Jones | 1955-07-09 | CJS | *Blue Moods* (Debut) | same (JS) | 6:00–6:30 | Cool |
| Ike Quebec & Milt Hinton | | 1961-11-26 | CJS | *Heavy Soul* (Blue Note) | same (JS) | 3:00–5:00 | Hard bop duo |
| John Coltrane Quintet | McCoy Tyner, Jimmy Garrison, Art Davis, Elvin Jones | 1965-02-17 | CJS | *The John Coltrane Quartet Plays* (Impulse!) | same (JS) | 8:00–8:30 | Modal / avant-garde |
| Johnny Hartman | Mikio Masuda, Yoshio Suzuki, Motohiko Hino | 1972-12-01, Tokyo | CJS | *For Trane* (Blue Note) | same (JS) | 4:00–6:00 | Vocal jazz |
| George Benson | Claus Ogerman (dir.) | 1976-08 — *partly confirmed* | CJS | *In Flight* (Warner Bros.) | *The George Benson Collection* (JS) | 4:30–9:00 | Jazz-soul / fusion |
| Sun Ra Arkestra | John Gilmore, Marshall Allen | 1977-10-14 | CJS | *Some Blues But Not the Kind That's Blue* | same (JS) | 5:00–10:00 | Avant-garde |
| Kurt Elling | Laurence Hobgood, Rob Amster, Paul Wertico | 1996-11-13 | CJS | *The Messenger* (Blue Note) | same (JS) | 5:00–8:00 | Contemporary vocal |

### 116. I Remember You (aim: 8–10)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Jimmy Dorsey Orch., Bob Eberly (**first**) | | 1941-12-10, New York | CJS; DAHR; NYPL | Decca 4132 | | 2:40–3:20 | Swing / dance band |
| Harry James Orch., Helen Forrest | | 1942-01-29 | CJS | Columbia | | 2:40–3:20 | Swing |
| Charlie Parker Quartet | Al Haig, Percy Heath, Max Roach | 1953-07-28 | CJS | Clef | *Charlie Parker* (Verve) (JS) | 2:50–3:10 | Bebop |
| Horace Silver Trio | Percy Heath, Art Blakey | 1953-11-23 | CJS | Blue Note | *Horace Silver Trio* (JS) | 3:00–4:30 | Hard bop trio |
| Dave Brubeck Quartet | Paul Desmond, Ron Crotty, Joe Dodge | 1953-12-14 (live) | CJS | *Jazz at the College of the Pacific* (Fantasy) | same (JS) | 4:00–8:00 | Cool / West Coast |
| Chet Baker Quartet | Russ Freeman, Carson Smith, Bob Neal | 1955-03-07 | CJS | Pacific Jazz | *Chet Baker Sings and Plays* (JS) | 3:00–3:30 | West Coast vocal |
| Tal Farlow Quartet | Claude Williamson, Red Mitchell, Stan Levey | 1955-01-17 | CJS | Norgran | *Verve Jazz Masters: Tal Farlow* (JS) | 3:00–5:00 | Cool guitar |
| Ella Fitzgerald | Nelson Riddle Orch., Paul Smith, Barney Kessel | 1964-10-21 | CJS | *Johnny Mercer Songbook* (Verve) | same (JS) | 3:00–4:00 | Vocal jazz |
| Kenny Burrell Trio | Reggie Johnson, Carl Burnett | 1977-03-23 | CJS | *Stolen Moments* (Concord) | | 4:00–7:00 | Mainstream guitar |
| Stan Getz Quartet | Kenny Barron, Rufus Reid, Victor Lewis | 1987-07-06 (live) | CJS | *Serenity* (EmArcy) | same (JS) | 6:00–10:00 | Contemporary mainstream |
| Diana Krall | Claus Ogerman (dir.), Christian McBride | 2001-06-04 | CJS | *The Look of Love* (Verve) | same (JS) | 4:30–6:00 | Contemporary vocal / bossa |

### 117. Goodbye (aim: 6–8)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Benny Goodman Orch. (**first**, earliest known) | | 1935-09-27, Hollywood | DAHR PBS-97016 | Victor 25215 | *The Centennial Collection* (JS) | 3:00–3:30 | Swing |
| Andy Kirk & His Twelve Clouds of Joy (first vocal) | vocalist unconfirmed (JS: Pha Terrell) | 1938-12-06, New York | DAHR 64782 | Decca 2570 | | 2:40–3:20 | Swing |
| Erroll Garner Trio | John Simmons, Alvin Stoller | 1949-03-29 (one database only) — *partly confirmed* | search snippet | Savoy | *Complete Savoy Master Takes* (JS) | 2:30–3:30 | Piano trio |
| Frank Sinatra | Nelson Riddle arr. | 1958 (May 29, June 24 or 26; track not assigned) — *partly confirmed* | Wikipedia (*Only the Lonely*) | *Frank Sinatra Sings for Only the Lonely* (Capitol) | same | 5:40–5:50 | Vocal ballad |
| Cannonball Adderley | Bill Evans, Percy Heath, Connie Kay | 1961-01-27, Bell Sound, NYC | Wikipedia (*Know What I Mean?*) | Riverside RLP-433 | same | 6:10–6:20 | Hard bop ballad |
| McCoy Tyner Trio | Henry Grimes, Roy Haynes | 1962-11-14, Van Gelder | Wikipedia (*Reaching Fourth*) | Impulse! A-33 | same | 5:40–5:50 | Modal / post-bop trio |
| Gene Ammons | Kenny Drew, Sam Jones, Louis Hayes | 1974-03 (18–20) — *partly confirmed* | Wikipedia (*Goodbye*) | Prestige P 10093 | *Goodbye* | 4:25–4:40 | Soul jazz ballad |

Not usable yet (no session date read): Chet Baker 1953, Chris Connor 1954, Dinah Washington 1955,
Duke Ellington *Recollections of the Big Band Era* (1962).

### 118. Lover (aim: 8–10)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Greta Keller (**first**, earliest known) | unidentified orch. | 1933-03-22 | CJS | | | 2:40–3:20 | Pop vocal |
| Paul Whiteman Orch., Jack Fulton | | 1933-04-04 | CJS | Victor | | 2:50–3:20 | Dance band |
| Gene Krupa Orch. | Charlie Ventura, Don Fagerquist | 1945-09-26 | CJS | Columbia | *20th Century Drum Master* (JS) | 2:40–3:20 | Big band swing |
| Louis Armstrong All Stars | Jack Teagarden, Barney Bigard, Sid Catlett | 1947-11-30 (live, Symphony Hall) | CJS | Decca | *Satchmo at Symphony Hall* (JS) | 3:00–5:00 | Dixieland / trad |
| Erroll Garner Trio | John Simmons, Shadow Wilson | 1950-12-26 | CJS | Columbia | *Long Ago and Far Away* (JS) | 2:30–3:30 | Piano trio |
| Peggy Lee | Gordon Jenkins Orch. | 1952-05-01 | CJS | Decca | | 2:50–3:20 | Latin pop vocal |
| Art Tatum Trio | Everett Barksdale, Slam Stewart | 1952-12-20 | CJS | Capitol | *The Complete Capitol Recordings* (JS) | 2:30–3:30 | Swing piano trio |
| Ella Fitzgerald | Buddy Bregman Orch. | 1956-08-21 | CJS | *Rodgers & Hart Song Book* (Verve) | same (JS) | 2:30–3:30 | Vocal jazz |
| Max Roach Quintet | Kenny Dorham, Sonny Rollins | 1957-03-21 | CJS | *Jazz in 3/4 Time* (EmArcy) | same (JS) | 6:00–8:00 | Hard bop (waltz) |
| Sonny Clark Quintet | Art Farmer, Jackie McLean, Paul Chambers, Philly Joe Jones | 1958-01-05 | CJS | bonus track, *Cool Struttin'* | same (JS) | 6:00–7:00 | Hard bop |
| John Coltrane Quintet | Donald Byrd, Red Garland, Paul Chambers, Louis Hayes | 1958-01-10 | CJS | Prestige | *John Coltrane and the Jazz Giants* (JS) | 5:00–7:30 | Hard bop |
| Anita O'Day | Billy May Orch. | 1960-06-08 | CJS | *Swings Rodgers and Hart* (Verve) | same (JS) | 2:00–3:00 | Vocal jazz |
| Tommy Flanagan (solo) | | 1974-02-25 | CJS | Storyville | *Solo Piano* (JS) | 2:00–5:00 | Solo piano |

### 119. I Love You (aim: 7–9)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Bing Crosby (**first**, earliest known) | John Scott Trotter Orch. | 1944-02-11 | Wikipedia; DAHR L 3314 | Decca 18595 | | 2:50–3:20 | Crooner |
| Bill Evans Trio | Teddy Kotick, Paul Motian | 1956-09 (18 or 27) — *partly confirmed* | Wikipedia (*New Jazz Conceptions*) | Riverside RLP 12-223 | *New Jazz Conceptions* | 3:50–4:00 | Post-bop piano trio |
| John Coltrane Trio | Earl May, Art Taylor | 1957-08-16, Van Gelder | Wikipedia (*Lush Life*) | *Lush Life* (Prestige, 1961) | same | 5:30–5:40 | Hard bop |
| Art Farmer | Benny Golson, Bill Evans, Addison Farmer, Dave Bailey | 1958-09 (10, 11 or 14) — *partly confirmed* | Wikipedia (*Modern Art*) | UAL 4007 | *Modern Art* | 6:50–7:05 | Hard bop |
| Anita O'Day | Billy May Orch. | 1959-04 (2 or 9) — *partly confirmed* | Wikipedia (*Swings Cole Porter*) | Verve | *Anita O'Day Swings Cole Porter with Billy May* | 2:00–3:30 | Vocal jazz |
| Art Pepper Quartet | Dolo Coker, Jimmy Bond, Frank Butler | 1960-11 (23–25) — *partly confirmed* | Wikipedia (*Intensity*) | Contemporary (1963) | *Intensity* | 5:00–7:00 | West Coast / hard bop |
| Keith Jarrett Trio | Gary Peacock, Jack DeJohnette | 2001-07-28, Munich (live) | Wikipedia (*The Out-of-Towners*) | ECM 1900 (2004) | same | 9:55–10:05 | Contemporary trio |

Not usable yet: Kenny Dorham Quintet (JS: 1953; Wikipedia page not found), Eliane Elias (JS: 2000),
Jay Clayton & Fred Hersch (*Beautiful Love*, 1995 release).

### 120. Speak Low (aim: 8–10)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Guy Lombardo Royal Canadians, Billy Leach (**first**, earliest known) | | 1943-10-15, New York | DAHR 71449 | Decca 18573 | | 2:50–3:20 | Sweet dance band |
| Mary Martin & Kenny Baker (original cast) | Maurice Abravanel (cond.) | 1943-11-07 | DAHR 71493 | Decca album | *One Touch of Venus* cast album | 2:50–3:30 | Broadway cast |
| Laurindo Almeida & Bud Shank | Harry Babasin, Roy Harte | 1953-09 or 1954-04-22 (track not assigned) — *partly confirmed* | Wikipedia (*Brazilliance*) | Pacific Jazz | *Brazilliance Vol. 1* (JS) | 1:55–2:10 | Brazilian / West Coast |
| Carmen McRae | Jack Pleis Orch. | 1955-12-16 | DAHR 89013 | *Torchy* (Decca) | | 2:30–3:30 | Vocal jazz |
| Billie Holiday | Ben Webster, Jimmy Rowles, Barney Kessel | 1956-08-14 (one database) — *partly confirmed* | radioswissjazz.ch snippet | *All or Nothing at All* (Verve) | same (JS) | 4:00–5:00 | Vocal jazz |
| Sonny Clark | Donald Byrd, Curtis Fuller, John Coltrane, Paul Chambers, Art Taylor | 1957-09-01, Van Gelder | Wikipedia (*Sonny's Crib*) | Blue Note BLP 1576 | *Sonny's Crib* | 6:45–6:55 | Hard bop / Latin tinge |
| Stan Kenton Orch. | Johnny Richards arr. | 1958-01-21, Rendezvous Ballroom, Balboa | Wikipedia (*Back to Balboa*) | Capitol T/ST 995 | *Back to Balboa* | 3:25–3:35 | Progressive big band / Latin |
| Hank Mobley | Lee Morgan, Wynton Kelly, Paul Chambers, Charlie Persip | 1958-02-09, Van Gelder | Wikipedia (*Peckin' Time*) | Blue Note BLP 1574 | *Peckin' Time* | 7:05–7:20 | Hard bop |
| McCoy Tyner Trio | Art Davis, Elvin Jones | 1962-01-11, Van Gelder | Wikipedia (*Inception*) | Impulse! A-18 | *Inception* | 6:15–6:25 | Modal / post-bop trio |
| Grant Green | Hank Mobley, Larry Young, Elvin Jones | 1965-03-31, Van Gelder | Wikipedia (*I Want to Hold Your Hand*) | Blue Note | *I Want to Hold Your Hand* | 7:10–7:20 | Soul jazz / organ |

JazzStandards.com dates the Kenton version 1959 in its history notes and 1957 in its discography
line; Wikipedia's 1958-01-21 is used.

## Spotify matching

Done on 2026-11-11: 87 query lines in one search call (`match/111-120/out.txt`), then one re-search of
8 candidates that found nothing or the wrong tracks (`out2.txt`; only Frank Sinatra and Bing Crosby
turned up). No RATE LIMITED / DAILY CAP. Candidates marked year-only, month-only or *partly confirmed*
were not searched (every tune ended with at least 3 matches). Spotify `release_date` is never used as the
session date; session dates and sources are those above. Compilation albums are named where the match
rests on title, artist and length only.

### 111. For All We Know (10)
- Matched: Hal Kemp (*Hits Collection 1930-41*, 3:15, first recording; compilation, length fits the 78);
  Isham Jones (*Classic Years of Isham Jones*, 2:56); Nat King Cole Trio (*The King Cole Trio, Vol. 4*, 3:03);
  Brubeck (*Plays For Lovers*, track titled "Live At The College Of The Pacific / 1953", 5:56); Getz–Tjader
  (*Stan Getz-Cal Tjader Sextet*, 5:45); Holiday (*Lady in Satin*, 2:55); Benny Carter (*Sax a La Carter!*,
  3:02); Grant Green (*Am I Blue?*, 13:59, much longer than the guessed 6:00–8:00 but the only version on the
  album; flagged as a doubtful length); Wes Montgomery (*Guitar On The Go*, 4:30); Marsalis (*Hot House
  Flowers*, 6:20).
- Left out: Cedar Walton *First Set* (found, 8:02): JazzStandards.com says 1974, CJS 1977, so no agreed date.

### 112. Billie's Bounce (5)
- Matched: Parker master take 5 (*The Savoy 10-inch LP Collection*, 3:11, first recording; the Spotify
  *Charlie Parker Story* offers only the unused takes 1–4); Konitz (*Very Cool*, 6:11); Getz & J.J. Johnson,
  Los Angeles 1957-10-07 (*At The Opera House* expanded edition, 7:57, matches the LA length; the Chicago
  take is 9:45, not the 10:15 in the notes, so it was left out); Wes Montgomery (*Fingerpickin'*, 4:42);
  Ella (*Montreux '77*, 5:24).
- Left out: Dexter Gordon (found only a 17:08 track on a 1990 album, not *Bouncin' with Dex*); George
  Benson (not searched, track not assigned to a date).

### 113. Exactly Like You (9)
- Matched: Ruth Etting (*The Legend of Ruth Etting*, 3:07, first recording; remastered compilation);
  Harry Richman (*Harry Richman*, 3:12); Armstrong (*Vol. 6 St. Louis Blues*, 3:29); Goodman Quartet (*After
  You've Gone*, 3:18); Basie (*The Complete Decca Recordings*, 2:43); Quintette du Hot Club de France
  (*Djangologie Vol.2 / 1936–1937*, 2:31); Diz & Getz (*Diz And Getz*, 5:01); Mark Murphy (*Crazy Rhythm*,
  4:11, longer than the guessed length but the album is the one JazzStandards.com names); Ray Brown Trio
  (*Soular Energy*, 5:45; Spotify credits Phil Edwards, CJS Gerryck King, so personnel is limited to Gene Harris).
- Left out: Yusef Lateef (no result), Dianne Reeves (year only, not searched).

### 114. It Might As Well Be Spring (11)
- Matched: Dick Haymes (*Best Of Dick Haymes*, 3:11, first recording; the Capitol collection was avoided,
  as Haymes's Capitol remakes are later); Sarah Vaughan with John Kirby (*The Early Years 1944-48*, 2:59);
  Vaughan 1950 (*The Divine Sarah Vaughan: The Columbia Years 1949-1953*, 3:10); Bill Harris (*Bill Harris
  And Friends*, 6:21); Kenny Dorham (*Blue Spring*, 7:38); Ella (*Ella in Hollywood*, 3:08); Ike Quebec
  (*It Might As Well Be Spring*, 6:18); Bill Evans (*Moon Beams*, 6:05); Getz–Astrud Gilberto (*Getz Au Go
  Go*, 4:29); Tormé–Shearing (*An Evening With George Shearing and Mel Tormé*, 4:42); Mehldau (*Introducing
  Brad Mehldau*, 7:45).
- Left out: Margaret Whiting (the Capitol compilations include a 1956 remake of similar length, so the 1945
  record could not be told apart).

### 115. Nature Boy (7)
- Matched: Sarah Vaughan (*Complete Sarah Vaughan Masters 1944-1952*, 2:54); Sinatra (*The Columbia Years
  (1943-1952): The Complete Recordings*, 3:18); Miles Davis (*Blue Moods*, 6:14); Ike Quebec (*Heavy Soul*,
  2:44); Coltrane (*The John Coltrane Quartet Plays*, 8:04); Sun Ra (*Some Blues But Not the Kind That's
  Blue*, 8:50); Kurt Elling (*The Messenger*, 6:09).
- Left out: Nat King Cole's 1947 first recording: every hit is a compilation (2:37–2:54) and Cole re-recorded
  the song later, so the 1947 Capitol take could not be identified. Johnny Hartman (no result), Django/Grappelli
  and George Benson (month only, not searched).

### 116. I Remember You (7)
- Matched: Jimmy Dorsey/Bob Eberly (*Bob Eberly's Finest Hour*, 3:02, first recording; compilation); Parker
  (*Bird: The Complete Charlie Parker On Verve*, 3:03); Horace Silver Trio (*Horace Silver Trio*, 3:52); Chet
  Baker (*Chet Baker Sings and Plays*, 3:15); Tal Farlow (*The Interpretations of Tal Farlow*, 4:13); Ella
  (*Johnny Mercer Song Book*, 3:38); Diana Krall (*The Look of Love*, 3:55).
- Left out: Harry James (only Hits Collection compilations, 3:23, over the 78 range); Brubeck (9:11 on a
  Desmond compilation, no title evidence of the 1953 concert); Kenny Burrell and Stan Getz *Serenity* (no
  result).

### 117. Goodbye (4)
- Matched: Goodman (*Sing, Sing, Sing*, 3:24, first recording; Bluebird compilation, several other Goodman
  compilations run 3:18–3:27, so this is the best-fitting Victor transfer rather than certain); Andy Kirk
  (*Selected Favorites Volume 3*, 3:07, "Original"); Cannonball Adderley (*Know What I Mean?*, 6:17);
  McCoy Tyner (*Reaching Fourth*, 5:46).
- Left out: Garner, Sinatra and Gene Ammons (partly confirmed dates, not searched).

### 118. Lover (10)
- Matched: Gene Krupa (*Drummin' Man*, 2:53); Armstrong All Stars (*Satchmo at Symphony Hall*, 2:22);
  Garner (*Long Ago and Far Away*, 3:10); Peggy Lee (*The Millennium Collection*, 3:20); Tatum (*The Complete
  Capitol Recordings*, 3:10); Ella (*Rodgers and Hart Song Book*, 3:17); Max Roach (*Jazz in 3/4 Time*, 5:35);
  Sonny Clark (*Cool Struttin'*, 7:03); Anita O'Day (*Swings Rodgers and Hart*, 2:01); Tommy Flanagan (*Solo
  Piano*, 2:43).
- Left out: Greta Keller (first recording; no result), Paul Whiteman (3:39, over the 78 range, vocalist not
  credited), Coltrane (the hits are "Lover" 7:58 on 2019/2024 compilations, no evidence it is the 1958-01-10
  Prestige session).

### 119. I Love You (3)
- Matched: Bing Crosby (*Bing: His Legendary Years 1931-1957*, track titled "1944 Single Version", 2:37,
  first recording; shorter than the guessed range, flagged as the least certain); Coltrane (*Lush Life*,
  5:30); Keith Jarrett (*The Out-of-Towners*, 10:00).
- Left out: the partly confirmed rows (Evans, Farmer, O'Day, Pepper) were not searched.

### 120. Speak Low (6)
- Matched: Mary Martin & Kenny Baker (original cast, *One Touch of Venus*, 3:22); Sonny Clark (*Sonny's
  Crib*, 6:50); Kenton (*Back To Balboa*, 3:28); Mobley (*Peckin' Time*, 7:12); McCoy Tyner (*Inception*,
  6:17); Grant Green (*I Want To Hold Your Hand*, 7:13).
- Left out: Guy Lombardo (first recording; no result); Carmen McRae *Torchy!* (found, 3:08, but the session
  date came from a DAHR snippet without a usable URL); Holiday and Almeida/Shank (partly confirmed, not searched).

## Top-up pass (Nov 2026)

First recordings: checked #111-#120, none replaced (all issued 78s/singles). Citations: nothing to change in this batch.

- **#112 Billie's Bounce (+2, now 7):** Oscar Peterson Trio, *Encore at the Blue Note* (live, 1990-03-16..18, 9:15; Wikipedia album article);
  Clare Fischer, *Surging Ahead* (6:13; no session day, so the 1963 release year with `dateIsRelease`). Left out: Dexter Gordon (only the
  17:08 *Billie's Bounce* 1990-issue album came up; its date/personnel (Montoliu, NHOP = 1975-type line-up) do not fit the 1964 Montmartre session, so unmatched).
- **#115 Nature Boy (+3, now 10):** Cole 1947 (Spotify: *Complete Capitol Recordings of the Nat King Cole Trio*, 2:39, Capitol 15054 session; credited
  "Nat King Cole Trio" there, so doubtful but the length rules out the 1956 remake) set as isFirstRecording; George Benson, *In Flight* (4:20 on Spotify vs 5:58 in the
  Wikipedia track list, date 1976); Django/Grappelli *Django in Rome* (3:34, 1949-01, CJS month). Hartman *For Trane*: no Spotify track found
  (Wikipedia says 1972-11-25, CJS 1972-12-01).
- **#116 I Remember You (+1, now 8):** Harry James 1942-01-29 (*Complete Jazz Series 1941-1942*, 3:29, title carries the date). Burrell and Getz *Serenity*: no result.
- **#117 Goodbye (+4, now 8):** Gene Ammons (4:32), Milt Jackson *Goodbye* (9:21, Dec 1973), Sinatra *Only the Lonely* (1958 mono mix, 5:41, year only),
  Erroll Garner 1949-03-29 (jazzdisco: Savoy 782, matrix B4411; *Complete Savoy Master Takes* 2:55). Left out: Chet Baker *Fifty Italian Strings* (Spotify 5:00 vs 2:30 in the album article).
- **#119 I Love You (+4, now 7):** Bill Evans (3:53), Art Farmer *Modern Art* (7:01), Anita O'Day (1:59), Art Pepper *Intensity* (5:24); dates are months from the album articles.
  Ella's Cole Porter hit was "Do I Love You?" (a different song).
- **#120 Speak Low (+1, now 7):** Carmen McRae *Torchy!* 1955-12-16 (3:08; DAHR matrix 89013). Left out: Holiday *All or Nothing at All* (sessions Aug 1956 or Jan 1957, release 1958 vs 1959 conflict), Lombardo first recording (no result), Almeida/Shank (track undated).
