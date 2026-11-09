# Research notes: first recordings and recording dates (#101–#110)

These notes record how Swingster decides, for each tune in this batch, which recording was the
**first**, and how the recording dates in [`src/data/songs-101-110.ts`](../src/data/songs-101-110.ts)
were chosen. Written in November 2026.

**Status:** Spotify API access is unavailable for this account, so **no Spotify track has been
matched**. Every song is fully written in the data file, but its `recordings` list is empty and
marked `// TODO pending Spotify match`. The researched candidates are listed under
[Pending Spotify match](#pending-spotify-match) below.

## Method

**Sources, in order of reliance**

| Source | Used for | Notes |
|---|---|---|
| [JazzStandards.com](https://www.jazzstandards.com/compositions/index.htm) song pages (local text dumps) | Song history, origin, recommendations, "Listen and Compare" samples | Names introducers and some first recordings, rarely exact session dates. |
| [ClassicJazzStandards.com](https://www.classicjazzstandards.com/songs/songs-alphabetical-order/) (CJS) song pages | Dated recording lists (YYYY.MM.DD) and personnel | No page for Avalon or Mack the Knife. |
| Wikipedia song and album articles (English; German for Mack the Knife) | First recordings (Don't Get Around Much Anymore, Mack the Knife), album session dates | |
| [UCSB DAHR](https://adp.library.ucsb.edu/) | 78-rpm matrix dates (via search-result snippets; direct fetches return 403) | Avalon (Jolson), I Thought About You (Chester, Bradley, Crosby). |
| SecondHandSongs | Not used | Behind a bot check. |

**What the certainty labels mean** (field `firstRecording.certainty`)

- `documented`: a source explicitly says this is the first recording.
- `earliest-known`: no source says so explicitly; this is the earliest dated recording we found.

**Rules**

- Dates are **recording session** dates, never release or reissue dates.
- When sources disagree on the day or month, the date is shortened to what they agree on.
- Stage or film premieres don't count as recordings.
- Expected lengths below are rough guides for matching: a pre-1950 78-rpm side runs about
  2:20–3:40; LP-era lengths come from Wikipedia track lists where stated, otherwise they are estimates.

**Tally:** 4 `documented` (Don't Get Around Much Anymore, Undecided, The Very Thought of You,
Mack the Knife), 6 `earliest-known`, 0 `null`.

## Per-song findings

### 101. My Old Flame — `earliest-known`
- **Earliest:** Guy Lombardo and His Royal Canadians (Carmen Lombardo, vocal), **1934-04-05**, per
  the CJS chart table (entered the charts 1934-06-23, No. 7). Not found in DAHR; worth a second look.
- Duke Ellington's Victor recording with Ivie Anderson is **1934-05-09** (CJS; JS says "May, 1934").
  JS treats it as the landmark early version but does not call it the first recording.
- The film Belle of the Nineties premiered 1934-09-21 (CJS); its soundtrack with Mae West is a
  shortened performance.

### 102. Everything Happens to Me — `earliest-known`
- **Earliest:** Tommy Dorsey and His Orchestra (Frank Sinatra, vocal), **1941-02-07** (CJS; JS
  "February, 1941"). JS says Sinatra and Dorsey "introduced" it, which is not an explicit first-
  recording statement.
- Woody Herman followed on 1941-03-11 (CJS).

### 103. My Foolish Heart — `earliest-known`
- **Earliest:** Gordon Jenkins and His Orchestra, **1949-11-28** (CJS chart table), ahead of the
  film's 1949-12-25 premiere. Vocalist: JS and Wikipedia say Sandy Evans; CJS says Eileen Wilson.
- Billy Eckstine: 1949-12-14 (CJS). Mindy Carson and Hugo Winterhalter: 1949, day unknown (CJS).
- Wikipedia's song article gives no recording dates.

### 104. Don't Get Around Much Anymore — `documented`
- **First (as "Never No Lament"):** Duke Ellington and His Famous Orchestra, **1940-05-04**, RCA
  studio, Hollywood. Wikipedia: "first recorded by Ellington and his orchestra on May 4, 1940"; CJS
  agrees.
- **First vocal versions:** Glen Gray and the Casa Loma Orchestra **1942-07-27** (CJS; Wikipedia,
  Decca); the Ink Spots **1942-07-28** (CJS). JS says the Ink Spots recorded it in 1943; CJS's date
  just before the August 1942 AFM ban is preferred, but the Ink Spots date is worth a second look.
- Ellington's vocal version with Al Hibbler: 1947-11-20, Liederkranz Hall (CJS).

### 105. Undecided — `documented`
- **First:** John Kirby and His Onyx Club Boys (Charlie Shavers, Buster Bailey, Russell Procope,
  Billy Kyle, O'Neill Spencer), **1938-10-28** (CJS). JS: Shavers "participated in the first and
  still definitive recording".
- Note: the catalog year is 1939 (JS rank list); CJS gives 1938.
- Chick Webb with Ella Fitzgerald: 1939-02-17 (CJS).

### 106. Stormy Weather (Keeps Rainin' All the Time) — `earliest-known`
- **Earliest:** Leo Reisman and His Orchestra (Harold Arlen, vocal), **1933-02-28**, Victor (CJS;
  JS "late February, 1933"). JS calls it the "introductory performance"; that counts as an
  introduction, not an explicit first-recording statement.
- Ethel Waters with the Dorsey Brothers: 1933-05-03 (CJS). Wikipedia says Waters first *sang* it
  at the Cotton Club (a stage premiere, not a recording).

### 107. The Very Thought of You — `documented`
- **First:** Al Bowlly with Monia Liter (piano), **1934-04-09**, Decca (CJS). JS: "The first
  recording was with piano accompaniment by Monia Liter".
- Ray Noble and His Orchestra with Bowlly: 1934-04-21 (CJS; Wikipedia, which names Abbey Road
  Studio 1 and says this was the song's first recording). The conflict is noted in the data file.

### 108. I Thought About You — `earliest-known`
- **Earliest:** Bob Chester and His Orchestra (Dolores O'Neill, vocal), **1939-10-13**, Victor
  matrix BS-040962, Bluebird B-10489 (DAHR via search snippet).
- Will Bradley (Carlotta Dale, vocal): 1939-10-16, Columbia matrix W26174, Vocalion 5182 (DAHR via
  search snippet). Benny Goodman with Mildred Bailey: 1939-10-20 (CJS). Bob Crosby: 1939-10-23,
  Decca matrix 66791 (DAHR via search snippet).
- JS says Goodman's "barely" missed being the first jazz recording, which fits this order.

### 109. Avalon — `earliest-known`
- **Earliest:** Al Jolson, **1920-08-16**, New York, Columbia matrix 79371, Columbia A2995 (DAHR via
  search snippet).
- Paul Whiteman and His Ambassador Orchestra: 1920-08-23, Victor matrix C-24391 (Wikipedia). Paul
  Biese's College Inn Orchestra: 1920-08-25, Chicago (DAHR). Harry Raderman: 1920-09-17, Edison (DAHR).
- No CJS page.

### 110. Mack the Knife — `documented`
- **First (as "Moritat"):** Harald Paulsen, **1928**, Homocord 4-3747. German Wikipedia: "Die erste
  Schallplattenaufnahme des Songs stammt von Harald Paulsen ... vom September 1928". A Basel
  university discography (via search snippet) dates it December 1928, so only the year is used.
- Brecht recorded it himself in May 1929; Kurt Gerron with Theo Mackeben's orchestra on 1930-12-07
  (German Wikipedia).
- JS: Sidney Bechet recorded the first jazz version in France in 1954 (instrumental, "La Complainte
  de Mackie"); exact session date not found. Turk Murphy recorded versions on 1955-09-22 and Louis
  Armstrong on 1955-09-28 (English Wikipedia).
- No CJS page.

## Pending Spotify match

Columns: Performer | Key personnel | Session date | Date source | Original release | Likely Spotify
album | Expected length | Style. **First** marks the first (or earliest-known) recording.
"Likely Spotify album" is filled only from the JS recommendations / "Listen and Compare" lists or
Wikipedia album articles; "Original release" is left blank where no source we read named the label.

### 101. My Old Flame (aim: 8–10)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Guy Lombardo Royal Canadians, Carmen Lombardo (**earliest**; date from CJS only) | | 1934-04-05 | CJS | | | 2:40–3:20 | Dance band |
| Duke Ellington Orch., Ivie Anderson | Cootie Williams, Lawrence Brown, Johnny Hodges, Harry Carney | 1934-05-09 | CJS; JS | Victor 78 | | 2:50–3:30 | Early swing / vocal |
| Benny Goodman Orch., Peggy Lee | Cootie Williams, Mel Powell, Sid Catlett | 1941-10-02 | CJS | | *The Complete Recordings 1941–1947* | 2:50–3:30 | Swing |
| Billie Holiday, Eddie Heywood Orch. | Doc Cheatham, Vic Dickenson, Sid Catlett | 1944-03-25 | CJS | Commodore 78 | *The Complete Commodore Recordings* | 2:50–3:30 | Vocal jazz |
| Benny Morton All Stars | Barney Bigard, Ben Webster, Israel Crosby | 1945-01-31 | CJS | Blue Note 78 | | 3:00–4:30 | Swing (small group) |
| Charlie Parker Quintet | Miles Davis, Duke Jordan, Tommy Potter, Max Roach | 1947-11-04 | CJS | Dial 78 | *Very Best of the Dial Years* | 3:00–3:30 | Bebop |
| Gerry Mulligan Quartet | Chet Baker, Carson Smith, Larry Bunker | 1953-04-27 | CJS | Pacific Jazz | *The Original Quartet with Chet Baker* | 3:00–4:30 | Cool / West Coast |
| Dinah Washington | Barry Galbraith, Quincy Jones Orch. | 1955-03-17 | CJS | EmArcy | *For Those in Love* | 3:00–4:30 | Vocal jazz |
| Stan Kenton Orch. | Lennie Niehaus, Bill Perkins, Richie Kamuca | 1958-01-20 | CJS (JS says 1957) | Capitol | *Back to Balboa* | 3:00–4:30 | Big band (progressive) |
| J.J. Johnson Quartet | Tommy Flanagan, Wilbur Little, Albert Heath | 1958-02-19 | CJS (JS says 1957) | Columbia | *The Trombone Master* | 4:00–6:00 | Hard bop |
| Helen Humes | André Previn, Barney Kessel, Marty Paich strings | 1960-09-08 | CJS (JS says 1961) | | *Songs I Like to Sing!* | 3:00–4:00 | Vocal jazz |
| Joe Pass (solo) | | 1973-08-28 | CJS | Pablo | *Virtuoso* | 3:00–5:00 | Solo guitar |
| Sonny Rollins Quintet with brass (month only) | Jon Faddis, Clifton Anderson, Tommy Flanagan, Jack DeJohnette | 1993-07 | CJS | Milestone | *Old Flames* | 5:00–10:00 | Contemporary |

### 102. Everything Happens to Me (aim: 8–10)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Tommy Dorsey Orch., Frank Sinatra (**earliest**) | Ziggy Elman, Joe Bushkin, Buddy Rich | 1941-02-07 | CJS | RCA Victor 78 | *The Essential Frank Sinatra with the Tommy Dorsey Orchestra* | 3:00–3:20 | Swing / vocal |
| Woody Herman Orch. | Woody Herman (voc) | 1941-03-11 | CJS | | *Blues on Parade* | 2:50–3:20 | Swing |
| Charlie Parker with Strings | Stan Freeman, Ray Brown, Buddy Rich, Mitch Miller | 1949-11-30 | CJS | | *Charlie Parker with Strings: The Master Takes* | 3:00–3:20 | Bebop with strings |
| Stan Getz Quintet (live, Storyville) | Al Haig, Jimmy Raney, Teddy Kotick, Tiny Kahn | 1951-10-28 | CJS | | | 3:00–5:00 | Cool jazz |
| Art Pepper Quartet | Russ Freeman, Bob Whitlock, Bobby White | 1953-03-29 | CJS (JS says 1952) | | *Timeless Art Pepper* | 3:00–5:00 | West Coast |
| Billie Holiday, Tony Scott Orch. | Charlie Shavers, Budd Johnson, Billy Taylor | 1955-02-14 | CJS | | *Lady Sings the Blues* | 3:00–4:00 | Vocal jazz |
| Chet Baker Quartet | Kenny Drew, George Morrow, Philly Joe Jones | 1958-08-01 | CJS | *It Could Happen to You* (Riverside) | *Chet Baker Sings It Could Happen to You* | 4:30–5:30 | Cool / vocal |
| Thelonious Monk (solo) | | 1964-10-31 | CJS | *Solo Monk* (Columbia) | *Solo Monk* | 4:00–5:00 | Solo piano |
| Sonny Rollins Quartet | Ray Bryant, Walter Booker, Mickey Roker | 1965-07-08 | CJS | *Sonny Rollins on Impulse!* | same | 8:00–10:00 | Post-bop |
| Branford Marsalis Trio (live) | Robert Hurst, Jeff "Tain" Watts | 1991-09-23 | CJS | *Bloomington* (Columbia) | *Bloomington* | 6:00–10:00 | Contemporary |
| Claire Martin | Jonathan Gee, Jim Mullen | 1991-12-10 | CJS | *The Waiting Game* (Linn) | same | 3:00–5:00 | Contemporary vocal |

Not usable yet: Danilo Pérez *PanaMonk* (JS: 1996; no session date in our sources).

### 103. My Foolish Heart (aim: 8–10)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Gordon Jenkins Orch. (**earliest**) | Sandy Evans (JS/Wikipedia) or Eileen Wilson (CJS), voc | 1949-11-28 | CJS | Capitol 78 (per JS) | | 3:00–3:30 | Pop orchestra |
| Billy Eckstine | Russ Case Orch. | 1949-12-14 | CJS | | | 3:00–3:30 | Vocal / pop |
| Gene Ammons Sextet | Bill Massey, Matthew Gee | 1950-05-02 | CJS | | *Young Jug* | 2:40–3:20 | Bop / ballad |
| Carmen McRae | Jimmy Mundy Orch. | 1956-03-29 | CJS | | | 2:40–3:30 | Vocal jazz |
| Ray Brown Big Band | Harry Edison, Jimmy Giuffre, Herb Ellis, Marty Paich | 1956-11-23 | CJS | | *Bass Hit!* | 3:00–4:30 | Big band |
| Bill Evans Trio (live, Village Vanguard) | Scott LaFaro, Paul Motian | 1961-06-25 | CJS | *Waltz for Debby* (Riverside) | *Waltz for Debby* | 4:45–5:00 | Modern piano trio |
| Tony Bennett & Bill Evans | | 1975-06-10 | CJS | *The Tony Bennett/Bill Evans Album* (Fantasy) | same | 4:00–5:00 | Vocal jazz duo |
| John McLaughlin (solo) | | 1978-02-02 | CJS (JS says 1979) | *Electric Guitarist* (Columbia) | same | 3:00–4:00 | Fusion-era solo guitar |
| Kurt Elling (live, Green Mill) | Laurence Hobgood, Rob Amster, Michael Raynor | 1999-07-14 | CJS (JS says 2000) | *Live in Chicago* (Blue Note) | same | 5:00–9:00 | Contemporary vocal |
| Jane Monheit | Hank Crawford, David "Fathead" Newman, Kenny Barron, Ron Carter | 2000-01-14 | CJS | *Never Never Land* | same | 4:00–7:00 | Contemporary vocal |
| Stefon Harris & Jacky Terrasson | Tarus Mateen, Terreon Gully | 2001-01-10 | CJS (JS says 2000) | *Kindred* (Blue Note) | same | 5:00–8:00 | Contemporary |

### 104. Don't Get Around Much Anymore (aim: 9–11)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington Famous Orch., "Never No Lament" (**first**, other title) | Johnny Hodges, Ben Webster, Jimmy Blanton, Cootie Williams | 1940-05-04, Hollywood | Wikipedia; CJS | Victor 78 | *Never No Lament: The Blanton–Webster Band* | 3:00–3:20 | Swing |
| Glen Gray & Casa Loma Orch. | Kenny Sargent, LeBrun Sisters (voc) | 1942-07-27 | CJS; Wikipedia | Decca 78 | | 2:40–3:20 | Dance band |
| The Ink Spots (date partly confirmed: JS says 1943) | Bill Kenny, Hoppy Jones, Charlie Fuqua | 1942-07-28 | CJS | Decca 78 | | 2:40–3:10 | Vocal group |
| Duke Ellington Orch., Al Hibbler | Johnny Hodges, Ray Nance, Harry Carney | 1947-11-20 | CJS | Columbia 78 | *Duke Ellington – Greatest Hits* (Columbia/Legacy) | 2:50–3:30 | Swing / vocal |
| Milt Jackson Quintet | Lou Donaldson, John Lewis, Percy Heath, Kenny Clarke | 1952-04-07 | CJS | Blue Note | *Wizard of the Vibes* | 3:00–4:00 | Bebop |
| Ben Webster | Harry Edison, Benny Carter, Oscar Peterson, Herb Ellis, Ray Brown | 1953-12-08 | CJS | | *King of the Tenors* | 3:30–5:00 | Mainstream |
| Ella Fitzgerald | Ben Webster, Stuff Smith, Paul Smith | 1956-09-04 | CJS | *Duke Ellington Song Book* (Verve) | *Ella Fitzgerald Sings the Duke Ellington Songbook* | 3:00–4:00 | Vocal jazz |
| Nat Adderley Quartet (month only) | Gene Harris, Andrew Simpkins, Bill Dowdy | 1958-09 | CJS | *Branching Out* (Riverside) | same | 4:00–6:00 | Hard bop |
| Oscar Peterson Trio (month only) | Ray Brown, Ed Thigpen | 1959-07 | CJS | Verve | *Oscar Peterson Plays the Duke Ellington Song Book* | 3:00–4:00 | Piano trio |
| Duke Ellington & Louis Armstrong | Trummy Young, Barney Bigard | 1961-04-03 | CJS | *Together for the First Time* | | 3:00–4:00 | Vocal / trad |
| Dave Brubeck & Lee Konitz | | 1974-10-03 | CJS | *All the Things We Are* (Atlantic) | same | 4:00–7:00 | Cool duo |
| Harry Connick Jr. (month only) | | 1989-06 | CJS | | | 3:00–4:00 | Contemporary vocal |

Not usable yet: Kevin Mahogany *Big Band* (CJS 2005, no day), Kenny Burrell *Ellington Is
Forever* (1975 session is a vocal with Ernie Andrews; check track), Dr. John *Duke Elegant* (JS: 2000).

### 105. Undecided (aim: 8–10)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| John Kirby Onyx Club Boys (**first**) | Charlie Shavers, Buster Bailey, Russell Procope, Billy Kyle, O'Neill Spencer | 1938-10-28 | CJS; JS | | | 2:40–3:10 | Swing (small group) |
| Benny Goodman Orch. | Harry James, Ziggy Elman, Jess Stacy | 1938-12-15 | CJS | | | 2:40–3:20 | Swing |
| Chick Webb Orch., Ella Fitzgerald | Taft Jordan, Bobby Stark, Tommy Fulford | 1939-02-17 | CJS | | *Early Years, Part 2* | 2:40–3:20 | Swing / vocal |
| Charlie Shavers All American Five | Coleman Hawkins, Teddy Wilson, Denzil Best | 1944-10-18 | CJS | Keynote | | 2:50–4:30 | Swing |
| Erroll Garner Trio | John Simmons, Alvin Stoller | 1949-03-29 | CJS | Savoy | *The Complete Savoy Master Takes* | 2:40–3:20 | Piano trio |
| Roy Eldridge Quintet, Paris | Zoot Sims, Dick Hyman, Pierre Michelot | 1950-06-09 | CJS | | | 2:50–4:00 | Swing / mainstream |
| Art Tatum, Benny Carter, Louis Bellson | | 1954-06-25 | CJS | | *The Tatum Group Masterpieces, Vol. 1* | 4:00–6:00 | Mainstream |
| Cal Tjader Quintet (month only) | Manuel Duran, Carlos Duran, Luis Miranda | 1956-11 | CJS | Fantasy | *Black Orchid* | 2:40–4:00 | Latin jazz |
| Red Garland Quintet | Donald Byrd, John Coltrane, George Joyner, Art Taylor | 1957-11-15 | CJS | Prestige | | 6:00–12:00 | Hard bop |
| Curtis Fuller Quintet | Benny Golson, Tommy Flanagan, Jimmy Garrison, Al Harewood | 1959-05-21 | CJS | *Blues-ette* (Savoy) | same | 5:00–7:00 | Hard bop |
| Louis Armstrong All Stars (live, Newport) | Trummy Young, Barney Bigard, Billy Kyle | 1960-07-01 | CJS | | | 3:00–5:00 | Trad / Dixieland |
| Brother Jack McDuff Quartet (live) | Red Holloway, George Benson, Joe Dukes | 1963-06-05 | CJS | Prestige | *Brother Jack McDuff Live!* | 5:00–10:00 | Soul jazz / organ |
| Dee Dee Bridgewater | Lou Levy, Ray Brown, Grady Tate, big band | 1997-01-29 | CJS | *Dear Ella* (Verve) | same | 3:00–5:00 | Contemporary vocal |

### 106. Stormy Weather (aim: 9–11)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Leo Reisman Orch., Harold Arlen (**earliest**) | | 1933-02-28 | CJS; JS | Victor 78 | | 3:00–3:30 | Dance band |
| Ethel Waters, Dorsey Brothers Orch. | Bunny Berigan, Tommy & Jimmy Dorsey, Joe Venuti | 1933-05-03 | CJS | 78 (Brunswick per CJS, Columbia per JS) | *The Incomparable Ethel Waters* | 3:00–3:20 | Vocal / early jazz |
| Duke Ellington Famous Orch. (instrumental) | Cootie Williams, Johnny Hodges, Barney Bigard | 1933-05-16 | CJS | Brunswick 78 | | 3:00–3:30 | Early swing |
| Art Tatum (solo) | | 1937-11-29 | CJS (JS says 1940; check which take the album uses) | | *Art Tatum's Finest Hour* | 2:50–3:20 | Stride / solo piano |
| Duke Ellington Orch., Ivie Anderson | Ben Webster, Jimmy Blanton, Rex Stewart | 1940-02-14 | CJS | | | 3:00–3:30 | Swing / vocal |
| Lena Horne, Lou Busch Orch. | Mannie Klein | 1941-12-15 | CJS; Wikipedia (1941) | Victor 78 | *Lena Horne – RCA Victor Greatest Hits* | 3:00–3:30 | Vocal |
| Billie Holiday | Joe Newman, Paul Quinichette, Oscar Peterson, Freddie Green | 1952-07-27 | CJS | | *Lady in Autumn: The Best of the Verve Years* | 3:00–4:00 | Vocal jazz |
| Charles Mingus Sextet (month only) | John LaPorta, Teo Macero, Thad Jones, Jackson Wiley (cello) | 1954-12 | CJS | | *Jazzical Moods* | 3:00–5:00 | Third stream |
| Red Garland Trio | Paul Chambers, Art Taylor | 1958-11-27 | CJS (JS says 1959) | *All Kinds of Weather* (Prestige) | same | 6:00–8:00 | Piano trio |
| Charles Mingus Quartet | Ted Curson, Eric Dolphy, Dannie Richmond | 1960-10-20 | CJS | Candid | *Candid Dolphy* | 10:00–14:00 | Post-bop / avant-garde |
| Ella Fitzgerald, Billy May Orch. | | 1961-01-14 | CJS | *Harold Arlen Song Book* (Verve) | *The Complete Ella Fitzgerald Song Books* | 3:00–4:30 | Vocal jazz |

Not usable yet: Herman Chittison (CJS 1934-06, no day; JS album *Harlem Piano in Montmartre*),
Django Reinhardt & Grappelli in Rome (CJS 1949, no date), Billy Eckstine 1959-07-29 (CJS; JS
places the Roulette album in 1960; check before use).

### 107. The Very Thought of You (aim: 9–11)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Al Bowlly, Monia Liter piano (**first**) | | 1934-04-09 | CJS; JS | Decca (UK) F 3963 (per a 45worlds listing) | | 2:50–3:20 | British crooner |
| Ray Noble Orch., Al Bowlly | | 1934-04-21, London | CJS; Wikipedia | Victor 24657 (US) | | 3:00–3:30 | British dance band |
| Billie Holiday & Her Orch. | Buck Clayton, Lester Young (cl), Freddie Green, Jo Jones | 1938-09-15 | CJS | | *The Quintessential Billie Holiday, Vol. 6* | 2:50–3:20 | Vocal jazz |
| Jimmy Smith Trio | Eddie McFadden, Donald Bailey | 1957-05-08 | CJS | | | 4:00–8:00 | Organ / soul jazz |
| Art Farmer Quartet | Hank Jones, Addison Farmer, Roy Haynes | 1958-05-01 | CJS | | same | 4:00–6:00 | Hard bop |
| Nat King Cole, Gordon Jenkins strings | | 1958-05-06 | CJS | | | 3:30–4:00 | Vocal / pop |
| Pee Wee Russell Quintet | Buck Clayton, Tommy Flanagan | 1960-03-29 | CJS | | same | 4:00–6:00 | Mainstream |
| Dodo Marmarosa Trio | Sam Jones, Marshall Thompson | 1962-05-04 | CJS | | *Jug & Dodo* | 4:00–6:00 | Bebop piano trio |
| Sarah Vaughan | Barney Kessel, Joe Comfort | 1962-08-08 | CJS | | same | 3:00–4:30 | Vocal jazz |
| Sonny Rollins Quartet (month only) | George Duke, Stanley Clarke, Bill Summers | 1980-05 | CJS | *Love at First Sight* (Milestone) | same | 5:00–7:00 | Contemporary |
| Sheila Jordan & Harvie Swartz | | 1988-02-04 | CJS | *The Very Thought of Two* | same | 4:00–7:00 | Vocal / bass duo |
| Charlie Haden & Kenny Barron (live) | | 1996-09-22 | CJS | *Night and the City* (Verve) | same | 6:00–10:00 | Contemporary duo |
| Roy Hargrove with strings (month only) | Sherman Irby, Larry Willis | 1999-10 | CJS (JS says 2000) | *Moment to Moment* (Verve) | same | 4:00–6:00 | Contemporary with strings |

### 108. I Thought About You (aim: 9–11)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Bob Chester Orch., Dolores O'Neill (**earliest**) | | 1939-10-13 | DAHR (BS-040962) | Bluebird B-10489 | | 2:40–3:20 | Dance band |
| Will Bradley Orch., Carlotta Dale | Ray McKinley | 1939-10-16 | DAHR (W26174) | Vocalion 5182 | | 2:40–3:20 | Swing |
| Benny Goodman Orch., Mildred Bailey | Charlie Christian, Fletcher Henderson, Ziggy Elman | 1939-10-20 | CJS | | *The Essential Benny Goodman* | 2:40–3:20 | Swing |
| Bob Crosby Orch. | | 1939-10-23 | DAHR (Decca 66791) | Decca 2812 | | 2:40–3:20 | Swing / Dixieland band |
| Mose Allison Trio | Taylor LaFarge, Frank Isola | 1957-03-07 | CJS | *Back Country Suite* (Prestige) | same | 2:30–4:00 | Blues / piano trio |
| Johnny Hartman | Rudy Traylor Orch. | 1959-01-14 | CJS | | same | 3:00–4:00 | Vocal |
| Miles Davis Quintet | Hank Mobley, Wynton Kelly, Paul Chambers, Jimmy Cobb | 1961-03-21 | CJS | *Someday My Prince Will Come* (Columbia) | same | 4:45–5:00 | Hard bop / modal era |
| Kenny Burrell with Coleman Hawkins | Tommy Flanagan, Major Holley, Ray Barretto | 1962-09-14 | CJS (JS says 1963) | | same | 4:00–6:00 | Mainstream / soul |
| Carmen McRae (live) | Jimmy Rowles, Joe Pass | 1971-11-06 | CJS | *The Great American Songbook* (Atlantic) | same | 3:00–5:00 | Vocal jazz |
| Shirley Horn Trio (live) | Charles Ables, Steve Williams | 1987-05-13 | CJS | *I Thought About You* (Verve) | *I Thought About You (Live at Vine St.)* | 5:00–8:00 | Vocal jazz |
| Keith Jarrett Trio | Gary Peacock, Jack DeJohnette | 1991-10-12 | CJS | *Bye Bye Blackbird* (ECM) | same | 5:00–8:00 | Contemporary piano trio |
| Ray Brown with James Morrison | Geoff Keezer, Karriem Riggins | 2000-01-10 | CJS | *Some of My Best Friends Are… the Trumpet Players* (Telarc) | same | 4:00–7:00 | Contemporary |

Not usable yet: Miles Davis live at the Blackhawk (April 1961; exact night not checked), Nancy
Wilson *But Beautiful* (CJS 1969, no day), Diane Schuur *Love Songs* (CJS 1993, no day).

### 109. Avalon (aim: 9–11)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Al Jolson (**earliest**) | | 1920-08-16, New York | DAHR (Columbia 79371) | Columbia A2995 | | 2:50–3:20 | Vaudeville vocal |
| Paul Whiteman Ambassador Orch. | | 1920-08-23 | Wikipedia (Victor C-24391) | Victor 78 | | 3:00–4:30 | Dance band |
| Red Nichols & His Five Pennies (day disputed) | Pee Wee Russell | 1928-02 (25 or 27) | Wikipedia | | *Red Nichols & His Five Pennies 1926–1930* | 2:50–3:20 | Early jazz / Chicago style |
| Cab Calloway Orch. | Doc Cheatham, Foots Thomas, Morris White | 1934-09-04 | Wikipedia | 78 | | 2:40–3:10 | Swing |
| Coleman Hawkins with Michel Warlop Orch. | Django Reinhardt | 1935-03-02, Paris | Wikipedia | French 78 | | 2:40–3:20 | Swing |
| Quintette du Hot Club de France (date partly confirmed) | Django Reinhardt, Stéphane Grappelli, Louis Vola | 1935-06 (late June per MusicBrainz-derived listings) | DAHR (Decca P 77434, issued July 1935); MusicBrainz | Ultraphone 78 | *First Recordings* | 2:40–3:10 | Gypsy jazz |
| Jimmie Lunceford Orch. (date partly confirmed) | Eddie Durham arr. | 1935-09-30 | Italian Wikipedia (Classics CD article); musicfactsdb | Decca 78 | | 2:40–3:10 | Swing |
| Benny Goodman Quartet (live, Carnegie Hall) | Teddy Wilson, Lionel Hampton, Gene Krupa | 1938-01-16 | Wikipedia | *The Famous 1938 Carnegie Hall Jazz Concert* (Columbia, 1950) | *Live at Carnegie Hall – 1938 Complete* | 3:30–4:30 | Swing (small group) |
| Sonny Stitt Quartet | Bobby Timmons, Edgar Willis, Kenny Dennis | 1957-05-12 | Wikipedia (*Personal Appearance*) | *Personal Appearance* (Verve) | same | 2:50–3:00 | Bebop |
| Art Farmer–Benny Golson Jazztet (session day not stated) | Curtis Fuller, McCoy Tyner, Addison Farmer, Lex Humphries | 1960-02 (6, 9 or 10) | Wikipedia (*Meet the Jazztet*) | *Meet the Jazztet* (Argo) | same | 3:29 | Hard bop |
| Harry Connick Jr. (solo) | | 1988 (released 1988, session date not found) | JS | *20* (Columbia) | same | 3:00–4:00 | Contemporary piano |

Not usable yet: Art Pepper *Landscape* (JS: 1979 Tokyo concert; exact date not checked), James
Carter *Chasin' the Gypsy* (2000), Pearl Django (2000).

### 110. Mack the Knife (aim: 9–11)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Harald Paulsen, "Moritat" (**first**) | orchestra | 1928 (September or December) | German Wikipedia; Basel discography | Homocord 4-3747 | | 2:40–3:20 | Theatre song (German) |
| Kurt Gerron, Theo Mackeben orch. | Lewis Ruth Band | 1930-12-07 | German Wikipedia | 78 | | 2:40–3:20 | Theatre song (German) |
| Louis Armstrong All Stars | Turk Murphy arr. | 1955-09-28, New York | Wikipedia | Columbia | *The Definitive Collection* | 3:20–3:30 | Trad / vocal |
| Sonny Rollins, "Moritat" | Tommy Flanagan, Doug Watkins, Max Roach | 1956-06-22, Hackensack | Wikipedia | *Saxophone Colossus* (Prestige) | same | 10:05 | Hard bop |
| Bobby Darin | Richard Wess Orch. | 1958-12-19 | Wikipedia | *That's All* | | 3:05–3:15 | Vocal / pop swing |
| Jimmy Giuffre 3 (day not stated) | Jim Hall, Ray Brown | 1959-08 (6 or 7), Chicago | Wikipedia | *The Easy Way* (Verve) | same | 4:54 | Cool / chamber jazz |
| Wayne Shorter | Lee Morgan, Wynton Kelly, Paul Chambers, Jimmy Cobb | 1959-11-10, New York | Wikipedia | *Introducing Wayne Shorter* (Vee-Jay) | same | 4:27 | Hard bop |
| Ella Fitzgerald (live, Berlin) | Paul Smith Quartet | 1960-02-13, Deutschlandhalle | Wikipedia | *Ella in Berlin* (Verve) | *Mack the Knife: The Complete Ella in Berlin* | 4:30–5:00 | Vocal jazz |
| Ella Fitzgerald (live, Antibes) | Roy Eldridge, Tommy Flanagan, Bill Yancey, Gus Johnson | 1964-07-28 | Wikipedia (disc 1 version) | *Ella at Juan-Les-Pins* (2002 reissue) | same | 3:43 | Vocal jazz |
| Oscar Peterson Trio + Clark Terry | Ray Brown, Ed Thigpen | 1964-08-17, New York | Wikipedia | *Oscar Peterson Trio + One* | same | 5:16 | Mainstream piano trio |

Not usable yet: Sidney Bechet 1954 ("La Complainte de Mackie"; no session date), Dick Hyman 1955
(no date), Tito Puente *Mucho Puente* (released 1957, session date not found), André Previn *A Touch
of Elegance* (JS: 1961), Jessica Williams, Roger Kellaway (2005).

## Other date decisions

| Recording | Decision | Why |
|---|---|---|
| Paulsen, "Moritat" | `1928` | September (German Wikipedia) vs December (Basel discography). |
| Ink Spots, "Don't Get Around Much Anymore" | `1942-07-28` (notes only) | CJS; JS says 1943. |
| Bowlly/Liter vs Noble, "The Very Thought of You" | Bowlly/Liter first | JS and CJS put the Liter recording first; Wikipedia calls Noble's the first. |
| Lombardo, "My Old Flame" | `1934-04-05` | CJS only; not confirmed in DAHR. |
| Undecided, composition year | `1939` | Batch list / JS; CJS says 1938. |
