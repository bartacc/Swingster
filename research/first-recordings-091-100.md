# Research notes: first recordings and recording dates (#91–#100)

These notes record how Swingster decides, for each tune in this batch, which recording was the
**first**, and how the recording dates in [`src/data/songs-091-100.ts`](../src/data/songs-091-100.ts)
were chosen. Written in November 2026.

**Status:** Spotify search was rate-limited (the shared app was banned for about 23 hours) on the
very first query of this batch, so **no Spotify track has been matched yet**. Every song is fully
written in the data file, but its `recordings` list is empty and marked
`// TODO pending Spotify match`. The researched candidates are listed under
[Pending Spotify match](#pending-spotify-match) below, with the album each one most likely appears
under on Spotify and the track length to expect.

## Method

**Sources, in order of reliance**

| Source | Used for | Notes |
|---|---|---|
| [JazzStandards.com](https://www.jazzstandards.com/compositions/index.htm) song pages | Song history, origin, "Recommendations for This Tune" | Often names the introducer or first hit, but rarely gives exact session dates. |
| [ClassicJazzStandards.com](https://www.classicjazzstandards.com/songs/songs-alphabetical-order/) (CJS) song pages | Dated recording lists (YYYY.MM.DD) | The main source for session dates. No page for Things Ain't What They Used to Be or Here's That Rainy Day. |
| Wikipedia song and album articles | First recordings (Blue Moon, I Surrender Dear, Smoke Gets in Your Eyes, My One and Only Love, Things Ain't What They Used to Be); album session dates | |
| [UCSB DAHR](https://adp.library.ucsb.edu/) | 78-rpm matrix dates (via search-result snippets; direct fetches returned 403) | |
| SecondHandSongs | Not used | Behind a bot check. |

**What the certainty labels mean** (field `firstRecording.certainty`)

- `documented`: a source explicitly says this is the first recording.
- `earliest-known`: no source says so explicitly; this is the earliest dated recording we found.

**Rules**

- Dates are **recording session** dates, never Spotify `release_date`s.
- When sources disagree on the day, the date is shortened to what they agree on.
- Stage or film premieres don't count as recordings.
- A Spotify track will count only if album, credited artist and length fit the session. A
  pre-1950 78-rpm side runs about 2:20–3:40 (up to about 4:50 on a 12-inch record).

## Per-song findings

### 91. My Romance — `earliest-known`
- **Earliest:** Paul Whiteman and His Orchestra with Donald Novis and Gloria Grafton (the show's
  stars), **1936-03-10**, New York, Victor 25269 (matrix BS-99444).
- JazzStandards.com lists it as "1935, original cast recording"; CJS and DAHR (matrix BS-99444,
  [DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/200023217)) give 1936-03-10. The
  session date wins. No source calls it the first recording, and no 1935 recording was found.
- It was the only charting version (No. 18, one week).

### 92. Things Ain't What They Used to Be — `documented`
- **First:** Johnny Hodges and His Orchestra (Ellington small group), **1941-07-03**, Hollywood,
  Bluebird (with "Squaty Roo"; issued March 1942).
- JazzStandards.com calls it the "premiere recording" on RCA Victor (July 1941). Wikipedia: "Johnny
  Hodges played it first, in Hollywood on July 3, 1941."
- No CJS page; later dates come from Wikipedia album articles.

### 93. Do Nothin' Till You Hear from Me — `earliest-known`
- **Earliest (as "Concerto for Cootie"):** Duke Ellington and His Famous Orchestra, **1940-03-15**,
  Chicago, Victor 26598. CJS and JazzStandards.com both say the song is Bob Russell's lyric set to
  this instrumental's theme. No source calls it the song's first recording in so many words, so the
  label is `earliest-known`.
- **First under the vocal title:** Woody Herman and His Orchestra, **1943-11-08**, Decca 71499
  (Decca 18578), per CJS and [DAHR](https://adp.library.ucsb.edu/index.php/date/browse/1943-11-08).
  Stan Kenton followed on 1943-11-19.
- CJS: Ellington's band first performed the vocal version on a broadcast on 1943-08-14 (Al Hibbler),
  but did not record it commercially until **1947-11-18** (Columbia). JazzStandards.com's "1943
  introduction" refers to the broadcast performances.
- If "Concerto for Cootie" is matched on Spotify, the verifier will flag the title mismatch; that is
  a justified exception.

### 94. Blue Moon — `documented`
- **First:** Ted Fio Rito and His Orchestra (Muzzy Marcellino, vocal), **1934-10-19**, Brunswick
  7315.
- Wikipedia: "first recorded in October 1934 by Ted Fio Rito", with the date and catalogue number in
  its Background section.
- JazzStandards.com calls Frankie Trumbauer's (Bunny Berigan, trumpet; Dick Robertson, vocal) the
  first **jazz** recording; CJS dates it **1934-11-20**. Glen Gray's No. 1 hit was recorded
  1934-11-16 (CJS).

### 95. I Surrender Dear — `documented`
- **First:** Gus Arnheim and His Cocoanut Grove Orchestra (Bing Crosby, vocal), **1931-01-19**,
  Victor, Hollywood.
- Wikipedia: Crosby "first recorded January 19, 1931" with Arnheim; infobox gives take 2 at Victor's
  Hollywood studio. CJS gives the same date. Earl Burtnett followed on 1931-02-13.

### 96. You Stepped Out of a Dream — `earliest-known`
- **Earliest:** Kay Kyser and His Orchestra (Harry Babbitt, vocal), **1940-12-03** (CJS).
- Tony Martin (who sang it in the film): Decca DLA 2363, **1941-01-15** (DAHR, via search snippet).
  Glenn Miller (Ray Eberle and the Modernaires): Victor BS-058887, **1941-01-17**, issued Bluebird
  B-11042 ([DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/200048089)).
  JazzStandards.com's "Glenn Miller's 1940 recording" is therefore off by a few weeks.
- Guy Lombardo's version: undated in our sources, so it could not be ruled out as earlier.

### 97. My One and Only Love — `documented`
- **First:** Vic Damone, as **"Music from Beyond the Moon"** (lyrics by Jack Lawrence), **1947**,
  Mercury 5072 (B-side of "I'll Always Be in Love with You"; a discography lists it as a December
  1947 release).
- JazzStandards.com: Damone "recorded the original version" (gives 1948). CJS: "Vic Damone (1948)".
  Wikipedia: recorded 1947. The release in December 1947 makes 1948 impossible, so `1947` is used.
  No session date found.
- Under the final title and Mellin lyric: Frank Sinatra, **1953-05-02** (CJS).

### 98. 'S Wonderful! — `earliest-known`
- **Earliest:** Frank Crumit, **1927-10-25**, New York, Victor BVE-40507 (issued Victor 21029). CJS
  and [DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/800014738) agree.
- No source names a first recording. Wikipedia mentions Adele Astaire's 1928 recording with Bernard
  Clifton (London) as "one of the earliest". Others: Ipana Troubadors 1927-11-30 (CJS), Tom Stacks
  1927-12-06 and Arden-Ohman 1927-12-08 (DAHR).

### 99. Smoke Gets in Your Eyes — `documented`
- **First:** Gertrude Niesen (Ray Sinatra directing), **1933-10-13**, Victor (coupled with Isham
  Jones' "Jealousy").
- Wikipedia: "first recorded by Gertrude Niesen ... on October 13, 1933." Paul Whiteman's No. 1 hit
  followed on 1933-11-03 (CJS). Both predate the show's opening (1933-11-18).

### 100. Here's That Rainy Day — `earliest-known`
- **Earliest:** Frank Sinatra, **1959-03-25**, Capitol Studio A, Hollywood, for *No One Cares*
  (Gordon Jenkins). Wikipedia's song article gives the date.
- The show closed after six performances. No cast album or 1950s commercial record by Dolores Gray
  was found (web searches, jacksonupperco.com). An earlier recording could exist; hence
  `earliest-known`.
- No CJS page.

## Pending Spotify match

None of these has a Spotify ID yet. "Spotify album" is where the track most likely sits; "length"
is the range to accept. Sources: CJS = the song's ClassicJazzStandards.com page.

### 91. My Romance (aim: 8–10)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Paul Whiteman Orch., Donald Novis & Gloria Grafton (**first**) | | 1936-03-10, New York | CJS, DAHR BS-99444 | Victor 25269 | Whiteman compilations; "My Romance (from Jumbo)" | 2:45–3:30 | Dance band / show |
| Ruby Braff & Ellis Larkins | | 1955-02-17 | CJS | *Two by Two* (Vanguard) | *Two by Two* / *Duets* | 2:30–5:00 | Mainstream (duo) |
| Red Garland Trio | Paul Chambers, Art Taylor | 1956-08-17 | CJS | *A Garland of Red* (Prestige) | same | 4:00–6:00 | Hard bop piano trio |
| Ella Fitzgerald | Buddy Bregman Orch. | 1956-08-30 | CJS | *Sings the Rodgers & Hart Song Book* (Verve) | same | 2:30–3:30 | Vocal jazz |
| Carmen McRae | Don Abney, Kenny Napper, Phil Seamen | 1958-12-02 (London) | CJS | — | *Carmen McRae Sings Great American Songwriters* (JS rec.) — check the album contains the London session | 2:30–4:30 | Vocal jazz |
| Gene Ammons Quintet | Tommy Flanagan, Doug Watkins, Art Taylor, Ray Barretto | 1960-06-16 | CJS | *Boss Tenor* (Prestige) | same | 5:00–6:30 | Soul jazz |
| Bill Evans Trio | Scott LaFaro, Paul Motian | 1961-06-25, Village Vanguard | CJS | *Waltz for Debby* (Riverside) | same (take 1; avoid "take 2" unless intended) | 7:00–7:30 | Post-bop piano trio |
| Ben Webster & Harry Edison | Hank Jones, George Duvivier, Clarence Johnson | 1962-06-07 | CJS | *Ben and Sweets* (Columbia) | same | 6:00–8:00 | Swing / mainstream |
| Hampton Hawes Trio | Red Mitchell, Donald Bailey | 1966-04-30 (live, Mitchell's Studio Club) | CJS | *The Séance* (Contemporary) | same | 5:00–9:00 | Hard bop piano trio |
| Milt Jackson Quartet | Gene Harris, Ray Brown, Mickey Roker | 1983-12-01 | CJS | *Soul Route* (Pablo) | same | 4:00–7:00 | Mainstream / soul jazz |
| Kevin Mahogany | Kirk Whalum, Michael Brecker, Bob James | 1998-05-11 | CJS | *My Romance* (Warner Bros.) | same | 4:00–7:00 | Contemporary vocal jazz |

### 92. Things Ain't What They Used to Be (aim: 5–7)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Johnny Hodges and His Orchestra (**first**) | Ellington small group | 1941-07-03, Hollywood | JS; Wikipedia song article | Bluebird 78 (with "Squaty Roo") | Hodges / Ellington Bluebird compilations | 2:40–3:20 | Swing (small group) |
| Charles Mingus | John Handy, Booker Ervin, Don Ellis, Jimmy Knepper, Roland Hanna, Dannie Richmond | 1959-11 (Nov 1 or 13; track not assigned) | [Wikipedia: Mingus Dynasty](https://en.wikipedia.org/wiki/Mingus_Dynasty) | *Mingus Dynasty* (Columbia) | same | 7:20–7:50 | Post-bop |
| Cecil Taylor | Clark Terry, Roswell Rudd, Steve Lacy, Archie Shepp, Charles Davis, Buell Neidlinger, Billy Higgins | 1961-01 (Jan 9–10) | [Wikipedia: Jumpin' Punkins](https://en.wikipedia.org/wiki/Jumpin%27_Punkins) | *Jumpin' Punkins* / *New York City R&B* (Candid) | same | 8:40–9:10 | Avant-garde |
| Duke Ellington & Ray Brown | | 1972-12-05, Las Vegas | [Wikipedia: This One's for Blanton!](https://en.wikipedia.org/wiki/This_One%27s_for_Blanton!) | *This One's for Blanton!* (Pablo) | same | 3:50–4:10 | Piano–bass duo |
| Oscar Peterson Jam | Dizzy Gillespie, Clark Terry, Eddie "Lockjaw" Davis, NHØP, Bobby Durham | 1977-07-14, Montreux (live) | [Wikipedia: Montreux '77](https://en.wikipedia.org/wiki/Oscar_Peterson_Jam_%E2%80%93_Montreux_%2777) | *Oscar Peterson Jam – Montreux '77* (Pablo) | same | 12:30–12:55 | Mainstream jam |

Not usable yet (no session date found): Charlie Barnet 1942 (Harlem Hit Parade No. 8), Oscar Peterson
*Duke Ellington Song Book* (1952 or 1959), Ella Fitzgerald 1970 Reprise album, Johnny Hodges *At
Sportpalast Berlin* (1961), Booker Little (track 7 of *Booker Little 4 and Max Roach*: date disputed,
1959-01-30 or 1959-04-15).

### 93. Do Nothin' Till You Hear from Me (aim: 8–10)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington Famous Orch., "Concerto for Cootie" (**first**, other title) | Cootie Williams, Ben Webster, Jimmy Blanton … | 1940-03-15, Chicago | CJS | Victor 26598 | *Never No Lament: The Blanton–Webster Band* | 3:15–3:30 | Swing |
| Woody Herman Orch. | Woody Herman, vocal | 1943-11-08 | CJS; DAHR | Decca 18578 | Herman Decca compilations | 2:50–3:20 | Swing / dance band |
| Stan Kenton Orch. | Red Dorris, vocal | 1943-11-19 | CJS | Capitol 78 | Kenton Capitol compilations | 2:50–3:20 | Big band |
| King Cole Trio | Oscar Moore, Johnny Miller | 1944-05-23 | CJS | — | Cole trio compilations | 2:40–3:20 | Vocal / piano trio |
| Duke Ellington Orch., Al Hibbler | | 1947-11-18, Liederkranz Hall | CJS | Columbia 78 | *Duke Ellington – Greatest Hits* (Columbia/Legacy) | 2:50–3:30 | Swing / vocal |
| Oscar Peterson Trio | Barney Kessel, Ray Brown | 1952-12-01 | CJS | Clef | *Plays Duke Ellington* | 2:30–4:00 | Mainstream piano trio |
| Billie Holiday | Harry Edison, Ben Webster, Jimmy Rowles | 1956-08-14 | CJS | Verve | *All or Nothing at All* / Verve master takes | 3:00–5:00 | Vocal jazz |
| Ella Fitzgerald | Ben Webster, Stuff Smith | 1956-09-04 | CJS | *Duke Ellington Song Book* (Verve) | same | 3:30–5:00 | Vocal jazz |
| Wynton Kelly Trio | Paul Chambers, Jimmy Cobb | 1959-03-10 | CJS | *Kelly Blue* (Riverside) | same | 5:00–6:30 | Hard bop piano trio |
| Charles Mingus Nonet | Eric Dolphy, Booker Ervin, Yusef Lateef … | 1960-05-25 | CJS | *Pre-Bird* (Mercury) | *Pre-Bird* / *Mingus Revisited* | 3:30–4:30 | Post-bop |
| Louis Armstrong & Duke Ellington | | 1961-04-03 | CJS | *Together for the First Time* (Roulette) | *The Great Summit* | 4:00–4:30 | Vocal / trad |

### 94. Blue Moon (aim: 9–11)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Ted Fio Rito Orch., Muzzy Marcellino (**first**) | | 1934-10-19 | Wikipedia | Brunswick 7315 | 1934 hits compilations | 2:40–3:20 | Dance band |
| Glen Gray & Casa Loma Orch., Kenny Sargent | | 1934-11-16 | CJS | Decca 78 | Casa Loma compilations | 2:40–3:20 | Dance band |
| Frankie Trumbauer Orch., Dick Robertson | Bunny Berigan, Artie Shaw, Glenn Miller | 1934-11-20 | CJS; JS | Victor 78 | Trumbauer / Berigan compilations | 2:40–3:20 | Swing |
| Benny Goodman Orch., Helen Ward | | 1935-01-15 | CJS | Columbia 78 | Goodman 1935 compilations | 2:40–3:20 | Swing |
| Coleman Hawkins & Michel Warlop Orch. | Django Reinhardt, Stéphane Grappelli (p) | 1935-03-02, Paris | CJS | French 78 | Hawkins in Europe compilations | 2:40–3:30 | Swing |
| Mel Tormé, Pete Rugolo Orch. | | 1949-02-21 | CJS | Capitol 78 | *The Velvet Fog* / Capitol compilations | 2:40–3:20 | Vocal / pop |
| Billie Holiday | Charlie Shavers, Flip Phillips, Oscar Peterson | 1952-03-26 | CJS | Clef | *Billie Holiday Sings* / Verve master takes | 3:00–4:00 | Vocal jazz |
| Elvis Presley | | 1954-08-19 | CJS | RCA (1956) | *Elvis Presley* / Sun-session compilations | 2:30–2:50 | Rockabilly ballad |
| Dizzy Gillespie & Roy Eldridge | Oscar Peterson, Herb Ellis, Ray Brown, Louis Bellson | 1954-10-29 | CJS | *Roy and Diz* (Clef) | *Roy and Diz* | 5:00–9:00 | Mainstream |
| Clifford Brown with Strings | Neal Hefti arr. | 1955-01-20 | CJS | EmArcy | *Clifford Brown with Strings* | 3:00–3:30 | Jazz with strings |
| Carmen McRae | Tadd Dameron Orch. | 1956-03-28 | CJS | Decca | *Blue Moon* (Decca) | 2:30–3:30 | Vocal jazz |
| Art Blakey Jazz Messengers | Hubbard, Fuller, Shorter, Walton | 1962-03-18 (live, Village Gate) | CJS | *Three Blind Mice* (UA) | same | 5:00–8:00 | Hard bop |
| Kenny Barron Trio | Ray Drummond, Ben Riley | 1996-04-03 | CJS | *Live at Bradley's* (Sunnyside, 2002) | same | 7:00–12:00 | Contemporary piano trio |

### 95. I Surrender Dear (aim: 8–10)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Gus Arnheim Cocoanut Grove Orch., Bing Crosby (**first**) | | 1931-01-19, Hollywood | Wikipedia; CJS | Victor 78 | Crosby early-years compilations | 2:50–3:20 | Dance band / crooner |
| Louis Armstrong Orch. | | 1931-04-20, Chicago | CJS | OKeh 78 | Armstrong OKeh compilations | 2:50–3:30 | Early jazz / vocal |
| Red Norvo Swing Septet | Artie Shaw, Charlie Barnet, Teddy Wilson | 1934-09-26 | CJS | Columbia 78 | Norvo compilations | 2:40–3:20 | Swing (small group) |
| Benny Goodman Sextet | Charlie Christian, Lionel Hampton, Johnny Guarnieri | 1940-04-10 | CJS | Columbia 78 | *Featuring Charlie Christian* | 2:40–3:20 | Swing (small group) |
| The Chocolate Dandies | Roy Eldridge, Benny Carter, Coleman Hawkins | 1940-05-25 | CJS | Commodore 78 | Commodore compilations | 2:50–4:40 | Swing |
| Lennie Tristano Trio | Billy Bauer, Clyde Lombardi | 1946-10-08 | CJS | Keynote | *Out on a Limb* / Keynote compilations | 2:40–3:20 | Cool / bebop |
| Django Reinhardt & Stéphane Grappelli | Gianni Safred, Marco Pecori, Aurelio de Carolis | 1949-01 (Rome) | CJS | — | *Djangology* / *Django in Rome* | 2:40–3:40 | Gypsy jazz |
| Thelonious Monk (solo) | | 1956-10-15 | CJS | *Brilliant Corners* (Riverside) | same | 5:20–5:35 | Bebop solo piano |
| Eddie "Lockjaw" Davis | Shirley Scott, Jerome Richardson | 1958-12-05 | CJS | Prestige | *Jaws in Orbit* / *Bacalao* (check) | 4:00–7:00 | Soul jazz / organ |
| Paul Gonsalves | Wynton Kelly, Sam Jones, Jimmy Cobb | 1960-12-20 | CJS | *Gettin' Together* (Jazzland) | same | 4:00–6:00 | Hard bop |

### 96. You Stepped Out of a Dream (aim: 9–11)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Kay Kyser Orch., Harry Babbitt (**earliest**) | | 1940-12-03 | CJS | Columbia 78 | Kyser compilations | 2:40–3:20 | Dance band |
| Tony Martin | | 1941-01-15 | DAHR (DLA 2363) | Decca 78 | Tony Martin compilations | 2:40–3:20 | Pop vocal |
| Glenn Miller Orch., Ray Eberle & Modernaires | | 1941-01-17, New York | DAHR BS-058887 | Bluebird B-11042 | Miller Bluebird compilations | 2:50–3:20 | Swing / dance band |
| George Shearing (solo) | | 1941-12-09, London | CJS | Decca (UK) | Shearing early compilations | 2:40–3:20 | British swing piano |
| Stan Getz Quartet | Tony Aless, Percy Heath, Don Lamond | 1950-04-14 | CJS | Prestige | *Stan Getz Quartets* | 2:40–3:20 | Cool jazz |
| Nat King Cole | Pete Rugolo-era Capitol orch. | 1952-01-11 | CJS | Capitol | Capitol compilations | 2:30–3:10 | Vocal / pop |
| Chris Connor | Ralph Burns Orch. | 1956-06-06 | CJS | *He Loves Me, He Loves Me Not* (Atlantic) | same | 2:30–3:30 | Vocal jazz |
| Sonny Rollins | J.J. Johnson, Horace Silver, Paul Chambers, Art Blakey | 1957-04-14 | CJS | *Sonny Rollins Vol. 2* (Blue Note) | same | 5:00–5:30 | Hard bop |
| Max Roach | Booker Little, Ray Draper, George Coleman, Art Davis | 1958-09-04 | CJS | *Deeds, Not Words* (Riverside) | same | 5:00–7:00 | Hard bop |
| Sarah Vaughan | Jimmy Jones Orch. | 1960-10-19 | CJS | Roulette | *The Divine One* / Roulette compilations | 2:30–3:30 | Vocal jazz |
| Dexter Gordon | Sonny Clark, Butch Warren, Billy Higgins | 1962-08-29 | CJS | *A Swingin' Affair* (Blue Note) | same | 6:00–8:00 | Hard bop |
| McCoy Tyner | Hubert Laws, Ron Carter, Billy Cobham, strings | 1976-01-21 | CJS | *Fly with the Wind* (Milestone) | same | 6:00–9:00 | Post-bop with orchestra |
| Stefon Harris | Steve Turre, Greg Osby, Jason Moran | 1999-02-15 | CJS | *Black Action Figure* (Blue Note) | same | 5:00–9:00 | Contemporary |

### 97. My One and Only Love (aim: 8–10)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Vic Damone, "Music from Beyond the Moon" (**first**, other title) | | 1947 | Wikipedia; JS | Mercury 5072 | *Early Rarities 1947–50* / Mercury compilations | 2:40–3:20 | Pop vocal |
| Frank Sinatra | Nelson Riddle Orch. | 1953-05-02 | CJS | Capitol 78 | Capitol singles compilations | 3:00–3:20 | Vocal / pop |
| Carmen McRae | Herbie Mann, Mundell Lowe | 1955-06-16 | CJS | *By Special Request* (Decca) | *Here to Stay* / *By Special Request* | 2:30–4:00 | Vocal jazz |
| Horace Silver Quintet | Art Farmer, Hank Mobley | 1957-05-08 | CJS | *The Stylings of Silver* (Blue Note) | same | 5:00–7:00 | Hard bop |
| Grant Green with Ike Quebec | Sonny Clark, Sam Jones, Louis Hayes | 1962-03-01 | CJS; [Wikipedia](https://en.wikipedia.org/wiki/Born_to_Be_Blue_(Grant_Green_album)) (JS says 1961) | *Born to Be Blue* (Blue Note, 1985) | same | 6:00–7:30 | Soul jazz / hard bop |
| John Coltrane & Johnny Hartman | McCoy Tyner, Jimmy Garrison, Elvin Jones | 1963-03-07 | CJS | *John Coltrane and Johnny Hartman* (Impulse!) | same | 4:50–5:00 | Vocal jazz |
| Sonny Rollins | Herbie Hancock, Bob Cranshaw, Mickey Roker | 1964-07-02 | CJS | *Now's the Time* (RCA) | same | 4:00–7:00 | Post-bop |
| Chick Corea Trio | Miroslav Vitouš, Roy Haynes | 1968-03-14 | CJS | *Now He Sings, Now He Sobs* (Solid State, CD bonus) | same | 6:00–8:00 | Post-bop piano trio |
| Louis Armstrong | Oliver Nelson orch. | 1970-05-26 | CJS | *Louis Armstrong and His Friends* | same | 3:00–4:00 | Vocal |
| Cassandra Wilson | Mulgrew Miller, Lonnie Plaxico, Terri Lyne Carrington | 1988-02 | CJS | *Blue Skies* (JMT) | same | 5:00–7:00 | Contemporary vocal |
| Kurt Elling | Ernie Watts, Laurence Hobgood, strings | 2009-01-21 | CJS | *Dedicated to You* (Concord) | same | 4:00–9:00 | Contemporary vocal |

### 98. 'S Wonderful! (aim: 9–11)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Frank Crumit (**earliest**) | Jack Shilkret, Lou Raderman | 1927-10-25, New York | CJS; DAHR BVE-40507 | Victor 21029 | 1920s compilations | 2:50–3:30 | Vaudeville vocal |
| Ipana Troubadors (Sam Lanin), Scrappy Lambert | | 1927-11-30 | CJS | Columbia 78 | 1920s compilations | 2:50–3:30 | Dance band |
| Benny Goodman Quartet | Teddy Wilson, Lionel Hampton, Gene Krupa | 1938-10-12 | CJS | Victor 78 | Goodman quartet compilations | 2:40–3:20 | Swing (small group) |
| Lee Wiley | Max Kaminsky, Bud Freeman, Joe Bushkin | 1939-11-13 | CJS | Liberty Music Shop (Gershwin album) | *Sings Gershwin and Cole Porter* | 2:50–3:30 | Vocal jazz |
| Coleman Hawkins Quintet | Roy Eldridge, Teddy Wilson | 1944-01-31 | CJS | Keynote | Keynote compilations | 2:40–3:30 | Swing |
| Artie Shaw Orch. | Roy Eldridge, Dodo Marmarosa, Barney Kessel | 1945-01-09 | CJS | Victor 78 | Shaw compilations | 2:40–3:30 | Big band |
| Stan Getz Quartet | Horace Silver | 1950-12-10 | CJS | Roost | *The Complete Roost Recordings* | 2:40–3:20 | Cool jazz |
| Fred Astaire | Charlie Shavers, Flip Phillips, Oscar Peterson | 1952-12 | CJS | *The Astaire Story* (Clef) | same | 3:00–4:30 | Vocal |
| Helen Merrill | Clifford Brown, Quincy Jones | 1954-12-22 | CJS | *Helen Merrill* (EmArcy) | same | 3:30–4:30 | Vocal jazz |
| Jimmy Smith | Lee Morgan, Kenny Burrell, Donald Bailey | 1957-08-25 | CJS | Blue Note | *House Party* or *Confirmation*: check which holds this session | 6:00–9:00 | Organ / soul jazz |
| Red Garland Quartet | Paul Chambers, Art Taylor, Ray Barretto | 1958-04-11 | CJS | *Manteca* (Prestige) | same | 5:00–6:30 | Hard bop / Latin |
| Ella Fitzgerald | Nelson Riddle Orch. | 1959-07-16 | CJS | *George and Ira Gershwin Song Book* (Verve) | same | 2:50–3:40 | Vocal jazz |
| Eddie Harris | Cedar Walton, Ron Carter, Billy Higgins | 1965-08-30 | CJS | *The In Sound* (Atlantic) | same | 4:00–6:00 | Soul jazz |
| Diana Krall | Claus Ogerman Orch., Dori Caymmi | 2001-06-04 | CJS | *The Look of Love* (Verve) | same | 4:30–5:30 | Contemporary vocal / bossa |

### 99. Smoke Gets in Your Eyes (aim: 9–11)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Gertrude Niesen (**first**) | Ray Sinatra, dir. | 1933-10-13 | Wikipedia | Victor 78 | 1930s compilations | 2:50–3:30 | Pop vocal |
| Paul Whiteman Orch., Bob Lawrence | | 1933-11-03 | CJS | Victor 78 | Whiteman compilations | 2:50–3:30 | Dance band |
| Leo Reisman Orch., Tamara | | 1933-11-28 | CJS | Brunswick 78 | 1930s compilations | 2:50–3:30 | Dance band / show |
| Tommy Dorsey Orch. | Bud Freeman, Dave Tough | 1937-07-20 | CJS | Victor 78 | Dorsey compilations | 2:40–3:20 | Swing |
| Artie Shaw & Gramercy Five | Billy Butterfield, Johnny Guarnieri | 1940-12-05 | CJS; JS | Victor 78 | *The Complete Gramercy Five Sessions* | 2:50–3:30 | Swing (small group) |
| King Cole Trio | Oscar Moore, Johnny Miller | 1946-10-30 | CJS | Capitol | Capitol trio compilations | 2:40–3:20 | Vocal / piano trio |
| Thelonious Monk Quintet | Ray Copeland, Frank Foster, Curly Russell, Art Blakey | 1954-05-11 | CJS | Prestige | *Monk* (Prestige) | 4:30–5:30 | Bebop |
| Clifford Brown with Strings | Neal Hefti arr. | 1955-01-19 | CJS | EmArcy | *Clifford Brown with Strings* | 3:00–3:30 | Jazz with strings |
| Dinah Washington | Paul Quinichette, Wynton Kelly, strings | 1955-11-10 | CJS | EmArcy | *For Those in Love*? — check | 3:00–4:00 | Vocal jazz |
| The Platters | | 1958-09-24 | CJS | Mercury | *Remember When?* / hits compilations | 2:30–2:45 | Doo-wop / R&B |
| Sarah Vaughan with Count Basie Orch. (without Basie) | Thad Jones, Frank Wess | 1958-12-15 | CJS | *No Count Sarah* (Mercury) | same | 3:00–4:30 | Vocal jazz |
| Keith Jarrett Trio | Gary Peacock, Jack DeJohnette | 1989-10-15 (live, Cologne) | CJS | *Tribute* (ECM) | same | 6:00–12:00 | Contemporary piano trio |

### 100. Here's That Rainy Day (aim: 7–9)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Frank Sinatra (**earliest**) | Gordon Jenkins arr./cond. | 1959-03-25, Capitol Studio A | [Wikipedia song](https://en.wikipedia.org/wiki/Here%27s_That_Rainy_Day) | *No One Cares* (Capitol) | same | 3:30–3:40 | Vocal / ballad |
| Carmen McRae | Norman Simmons, Mundell Lowe, Victor Sproles, Curtis Boyd | 1964-05-20 | [Wikipedia: Bittersweet](https://en.wikipedia.org/wiki/Bittersweet_(Carmen_McRae_album)) | *Bittersweet* (Focus) | same | 3:00–5:00 | Vocal jazz |
| Elvin Jones & Richard Davis | Frank Foster, Billy Greene | 1967-06 (June 19–20; probably 20) | [Wikipedia: Heavy Sounds](https://en.wikipedia.org/wiki/Heavy_Sounds) | *Heavy Sounds* (Impulse!) | same | 6:00–9:00 | Post-bop |
| Bill Evans (solo) | | 1968 (Sept–Oct sessions; track undated) | [Wikipedia: Alone](https://en.wikipedia.org/wiki/Alone_(Bill_Evans_album)) | *Alone* (Verve) | same | 5:30–6:30 | Solo piano |
| Gary Burton & Stéphane Grappelli | Steve Swallow, Bill Goodwin | 1969-11-04, Paris | [Wikipedia: Paris Encounter](https://en.wikipedia.org/wiki/Paris_Encounter) | *Paris Encounter* (Atlantic) | same | 3:00–6:00 | Jazz violin / vibes |
| Joe Pass (solo) | | 1973-08-28, Los Angeles | [Wikipedia: Virtuoso](https://en.wikipedia.org/wiki/Virtuoso_(Joe_Pass_album)) | *Virtuoso* (Pablo) | same | 3:30–5:00 | Solo guitar |
| Michel Petrucciani Trio | Palle Danielsson, Eliot Zigmund | 1985-12-20, RCA Studio C | [Wikipedia: Pianism](https://en.wikipedia.org/wiki/Pianism) | *Pianism* (Blue Note) | same | 9:45–10:00 | Contemporary piano trio |

Not usable yet (no exact date found): Wes Montgomery *Bumpin'* (1965), Paul Desmond *Easy
Living* (1963–65 sessions), Ella Fitzgerald (JS: 1965), Charles McPherson *Live at the Five Spot*
(1966), Kenny Rankin (1976).

## Other date decisions

| Recording | Decision | Why |
|---|---|---|
| Whiteman/Novis/Grafton, "My Romance" | `1936-03-10` | JS says 1935; Victor matrix and CJS give March 10, 1936. |
| Vic Damone, "Music from Beyond the Moon" | `1947` | JS and CJS say 1948; Wikipedia says 1947, and the record was released December 1947. |
| Glenn Miller, "You Stepped Out of a Dream" | `1941-01-17` | JS says 1940; DAHR gives the January 1941 session. |
| Grant Green, "My One and Only Love" | `1962-03-01` | JS says 1961; CJS and Wikipedia give March 1, 1962. |
| Mingus, "Things Ain't What They Used to Be" | `1959-11` | Album recorded Nov 1 and 13, 1959; track not assigned to a day. |
| Elvin Jones/Richard Davis, "Here's That Rainy Day" | `1967-06` | June 20 is only inferred from the album notes. |

## Candidates left out

- Billie Holiday with the Esquire All-Stars, "Do Nothin'" (1944-01-18): a concert recording; not
  pursued.
- The Marcels, "Blue Moon": CJS gives only "1960.??.??" for the session.

## Spotify matching

Done on 2026-11-10/11 in two search batches (72 query lines; the first stopped on a rate limit after
line 41, the second ran the 30 remaining lines). Tracks were accepted only when title, credited artist,
album and length fit the documented session. Spotify release dates (reissues) were never used as
`recorded`.

### 91. My Romance (7 matched)
- Matched: Braff/Larkins, *Two by Two* (3:29); Red Garland Trio, *A Garland of Red* (6:48); Ella Fitzgerald, Rodgers and Hart Song Book (3:45); Gene Ammons, *Boss Tenor* (4:16); Bill Evans Trio, *Waltz for Debby* take 1 (7:11); Webster/Edison, *Ben and Sweets* (4:14); Hampton Hawes Trio, *The Seance* (live; the Spotify title says April 30 and May 1, 1966, CJS says 04-30).
- Left out: Whiteman/Novis/Grafton 1936 (only a 2:23 Whiteman track with no vocalists credited, shorter than a Victor side of this kind; doubtful).

### 92. Things Ain't What They Used to Be (4 matched)
- Matched: Hodges 1941 (*The Great Ellington Units*, 3:41, first recording); Mingus, *Mingus Dynasty* (7:35); Cecil Taylor, *Jumpin' Punkins* (8:56); Ellington/Ray Brown, *This One's for Blanton* (3:56).
- Left out: Oscar Peterson Jam, Montreux '77 (only a 13:02 track on a different Peterson album, not the *Montreux '77* album).

### 93. Do Nothin' Till You Hear from Me (5 matched)
- Matched: Ellington "Concerto for Cootie" 1940 (*Never No Lament*, 3:18, first); Woody Herman 1943 (*The Turning Point*, 3:29; compilation, moderately confident); Oscar Peterson Trio (*Plays Duke Ellington*, 2:48); Ella Fitzgerald (*Ellington Song Book*, 7:42, longer than the expected 3:30-5:00 but the album is the documented source); Mingus (*Pre-Bird*, 3:39).
- Left out: Ellington/Hibbler 1947 (only an unclear compilation, *Best of the Vocal*); Kenton, Cole Trio, Kelly, Armstrong/Ellington (not queried).

### 94. Blue Moon (6 matched)
- Matched: Casa Loma (*The Big Broadcast, Vol. 6*, 3:12); Trumbauer (*Complete Jazz Series 1932-1936*, track titled 11-20-34, 3:12); Goodman (*Benny Goodman 1931-1935*, 3:09); Roy and Diz (9:05); Clifford Brown with Strings (3:13); Art Blakey, *Three Blind Mice* (6:01).
- Left out: Ted Fio Rito (the first recording; no Spotify hit); Hawkins/Warlop, Tormé, Holiday, Presley, McRae, Barron (not queried).

### 95. I Surrender Dear (4 matched)
- Matched: Red Norvo (*Complete Jazz Series 1933-1936*, titled 09-26-34, 3:13); Tristano (Keynote collection, 3:10); Monk (*Brilliant Corners*, 5:26); Gonsalves (*Gettin' Together!*, 4:21).
- Left out: Arnheim/Crosby (only a Crosby-credited compilation track, 3:40); Armstrong 1931 (only 1949-58 Decca versions, 6:38); Goodman Sextet 1940 (only a budget BD Music track); Chocolate Dandies, Django, Davis (not queried).

### 96. You Stepped Out of a Dream (8 matched)
- Matched: Kyser (*Legend of Kay Kyser*, 2:52, first); Miller (*RCA Original Masters*, 2:59); Getz (*Stan Getz Quartets*, 2:51); Rollins (*Volume Two*, 6:24); Roach (*Deeds, Not Words*, 7:47); Vaughan (*The Divine One*, 2:20); Gordon (*A Swingin' Affair*, 6:34); Tyner (*Fly with the Wind*, 6:55).

### 97. My One and Only Love (5 matched)
- Matched: Sinatra 1953 (Capitol Singles Collection, 3:12); Silver (*Stylings of Silver*, 6:59); Grant Green/Ike Quebec (*Born to Be Blue*, 5:50); Coltrane/Hartman (4:55); Carmen McRae (*By Special Request*, 3:08).
- Left out: Vic Damone (no hit; the first recording); Rollins 1964 (only *The Standard Sonny Rollins* repackaging, session not confirmed); Corea, Armstrong, Wilson, Elling (not queried).

### 98. 'S Wonderful! (7 matched)
- Matched: Crumit 1927 (*1920's Popular & Comic Vocals*, 3:28, earliest); Goodman Quartet (*Complete RCA Victor Small Group*, take 1, 3:23); Lee Wiley (3:17); Getz (*Complete Roost*, 2:55); Helen Merrill (*Helen Merrill*, 3:12); Ella Fitzgerald (Gershwin Song Book, 3:31); Diana Krall (*The Look of Love*, 4:28).
- Left out: Jimmy Smith 1957 (only a 5:00 track on a Blue Note compilation, far shorter than expected); others not queried.

### 99. Smoke Gets in Your Eyes (6 matched)
- Matched: Tommy Dorsey (*Indispensable, Vol. 3 & 4*, 3:05); Shaw's Gramercy Five (*Complete Gramercy Five Sessions*, 3:15); Monk (*Monk*, 4:29); Clifford Brown with Strings (3:12); Sarah Vaughan (*No Count Sarah*, 4:00); Keith Jarrett Trio (*Tribute*, live, 8:26).
- Left out: Gertrude Niesen (the first recording; no hit); Whiteman 1933 (only budget compilations of unclear provenance); Dinah Washington (album-to-session link unconfirmed); others not queried.

### 100. Here's That Rainy Day (6 matched)
- Matched: Sinatra (*No One Cares*, 3:34, earliest); Carmen McRae (*Bittersweet*, 2:44, shorter than the 3:00-5:00 guessed); Elvin Jones/Richard Davis (*Heavy Sounds*, 7:02); Burton/Grappelli (*Paris Encounter*, 5:28); Joe Pass (*Virtuoso*, 3:36); Petrucciani (*Pianism*, 8:22, shorter than the 9:45-10:00 guessed, but it is the only version on the album).
- Left out: Bill Evans *Alone* (not queried; track undated).

## Top-up pass (Nov 2026)

No first-recording or citation change in #91-100.

- **#91 My Romance (7 -> 9):** added Milt Jackson Quartet (*Soul Route*, 4:16; CJS 1983-12-01, sessions Nov 30-Dec 1) and Kevin Mahogany (*My Romance*, 4:22; CJS 1998-05-11, AllMusic May 11-13). Left out: McRae 1958 (only a 1993 compilation), Jarrett (no hit).
- **#92 Things Ain't What They Used to Be (4 -> 8):** added Ellington solo (*The Duke Plays Ellington*, 2:56; 1953-04-14, Wikipedia *Piano Reflections*), Brubeck (*Newport 1958*, 7:02; 1958-07-03), Charlie Barnet (*Hop On the Skyliner!!*, 2:41; DAHR matrix 71100, Decca 18507, 1942-07-17; **date seen only in a DAHR search snippet, the page returns 403; compilation, moderately confident**), Jim Hall Trio (*Jazz Guitar*, 5:49 full-length master; Wikipedia: Jan 10 and 24, 1957, stored 1957-01). Left out: Ellington 1945 (only 1950s versions found).
- **#93 Do Nothin' Till You Hear from Me (5 -> 8):** added Wynton Kelly Trio (*Kelly Blue*, 4:23; CJS 1959-03-10; Wikipedia lists it as a bonus track and gives sessions Feb 19 and Mar 10), Armstrong/Ellington (*The Complete Louis Armstrong - Duke Ellington Sessions*, 2:39; 1961-04-03), Stan Kenton (*The Chronological Classics 1940-1944*, 3:10; CJS date only, compilation). Left out: Cole Trio (broadcast transcription only), Holiday 1956 (hits are 1955 versions), Ellington/Hibbler 1947 (no match).
- **#94 Blue Moon (6 -> 9):** added Carmen McRae (*Blue Moon*, 2:33; CJS 1956-03-28), Billie Holiday (*Solitude*, 3:27; CJS 1952-03-26), Coleman Hawkins/Warlop (*Coleman Hawkins in Europe*, 3:16; CJS 1935-03-02, compilation). Left out: Elvis (hit is not the 1954 Sun take), Tormé (only the 1960 remake), Barron (no hit).
- **#95 I Surrender Dear (4 -> 7):** added Louis Armstrong 1931 (*All that Jazz, Vol. 5*, 3:08; CJS only, compilation), The Chocolate Dandies (*Tenor Giants*, 4:37; CJS 1940-05-25, compilation; same length as a Hawkins track on another compilation, so some doubt), Eddie "Lockjaw" Davis (*Cookbook Vol. 2*, 5:26; 1958-12-05, Wikipedia). Left out: Goodman Sextet (budget track), Hawkins 1949 (can't tell it from the 1940 session), Eckstine (title carries "1947?").
- **#97 My One and Only Love (5 -> 8):** added Chick Corea Trio (*Now He Sings, Now He Sobs*, expanded CD, 3:34; bonus track of the March 14/19/27, 1968 sessions), Louis Armstrong (*Louis Armstrong and His Friends*, 3:19; 1970-05-26), Kurt Elling (live, *Dedicated to You*, 3:26; 2009-01-21). Left out: Cassandra Wilson (no hit), Rollins 1964 (only repackagings).
- **#98 'S Wonderful (7 -> 10):** added Red Garland (*Manteca*, 6:43; 1958-04-11), Eddie Harris (*The In Sound*, 4:42; CJS 1965-08-30, Wikipedia Aug 9 and 30), Coleman Hawkins (*Keynote Collection 6*, 2:41; 1944-01-31). Left out: Shaw 1945 and Ipana Troubadors (no match).
- **#99 Smoke Gets in Your Eyes (6 -> 9):** added The Platters (1958-09-24, CJS; Mercury single, 2:37), King Cole Trio (*Complete Capitol Recordings*, 2:56; 1946-10-30), Leo Reisman/Tamara (*Hits Collection 1921-40*, 2:52; 1933-11-28, compilation). Left out: Dinah Washington (*Dinah!* link to the 1955-11-10 session unconfirmed).
- **#100 Here's That Rainy Day (6 -> 9):** added Paul Desmond (*Easy Living*, 5:42; 1965-06-01, Wikipedia), Wes Montgomery (*Bumpin'*, 4:59; year only, sessions March and May 1965), Bill Evans (*Alone*, 5:21; year only, six sessions Sept-Oct 1968).
