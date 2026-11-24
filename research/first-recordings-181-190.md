# Research notes: first recordings and recording dates (#181–#190)

These notes record how Swingster decides, for each tune in this batch, which recording was the
**first**, and how the recording dates in [`src/data/songs-181-190.ts`](../src/data/songs-181-190.ts)
were chosen. Written in November 2026.

**Status:** Spotify matching was done on 2026-11-12 (see [Spotify matching](#spotify-matching) at the end).
The "Pending Spotify match" tables below are the original candidate lists, kept for reference.

## Method

**Sources, in order of reliance**

| Source | Used for | Notes |
|---|---|---|
| JazzStandards.com song pages (local text dumps) | Song history, origin, recommendations, "Listen and Compare" | Rarely gives exact session dates. |
| [ClassicJazzStandards.com](https://www.classicjazzstandards.com/songs/songs-alphabetical-order/) (CJS) | Dated recording lists | Only Basin Street Blues and Cheek to Cheek have pages; the other eight slugs returned 404. |
| Wikipedia song and album articles | First recordings (Blue Monk, Liza, Wrap Your Troubles in Dreams, I've Got the World on a String, It Never Entered My Mind); album session dates | |
| [UCSB DAHR](https://adp.library.ucsb.edu/) | 78-rpm matrix dates | Read through search-result snippets; direct fetches returned 403. |
| jazzdisco.org, 45worlds, MusicBrainz-derived listings | Modern-jazz session dates, a few 78 dates | Via search snippets; single-source dates are marked "partly confirmed". |
| SecondHandSongs | Not used | Behind a bot check. |

The web-search budget ran out near the end of the research, so a few candidate dates (marked
below) rest on one source or on JazzStandards.com's "original recording" year only.

**What the certainty labels mean** (field `firstRecording.certainty`)

- `documented`: a source explicitly says this is the first recording.
- `earliest-known`: no source says so explicitly; this is the earliest dated recording we found.

**Rules**

- Dates are **recording session** dates, never release dates.
- When sources disagree on the day, the date is shortened to what they agree on.
- Stage or film premieres don't count as recordings; "introduced by" is not enough for `documented`.

## Per-song findings

### 181. It Never Entered My Mind — `earliest-known`
- **Earliest:** Larry Clinton and His Orchestra (Terry Allen, vocal), **1940-02-27**, New York,
  Victor matrix BS-047716, Victor 26534 ([DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/200042811)).
- Shirley Ross, who introduced it in Higher and Higher, recorded it for Decca on **1940-03-02**
  (matrix 67259, with Ray Sinatra's orchestra per one DAHR entry). JazzStandards.com says she recorded
  it "with the Larry Clinton Orchestra"; DAHR shows those are two separate records (Clinton's vocalist
  was Terry Allen). Worth a second look.
- Benny Goodman with Helen Forrest: **1940-03-01** in two discography databases, not confirmed in DAHR.
  JazzStandards.com's recommendation says "Original Recording 1938", which is impossible for a 1940
  song; its Getting Started text says 1940.
- Shirley Howard, Bluebird B-10716, **1940-04-24** (DAHR).

### 182. Basin Street Blues — `documented`
- **First:** Louis Armstrong and His Orchestra, **1928-12-04**, Chicago, OKeh. CJS: "The first recording
  of 'Basin Street Blues' was made by Louis Armstrong ... on 4 December 1928". Wikipedia agrees on 1928.
- Jack Teagarden first recorded it with the Louisiana Rhythm Kings (CJS **1929-06-11**); the Charleston
  Chasers session with the Teagarden/Miller lyric was **1931-02-09** (CJS).
- CJS dates Teddy Charles's trio version **1951-11-10**; JazzStandards.com says 1953.
- Miles Davis: CJS gives **1963-04-16**; Wikipedia says April 16 or 17 and calls it a quartet track
  without George Coleman, whom CJS lists.

### 183. Don't Be That Way — `earliest-known` (changed in review: "first chance to hear" is not an explicit first-recording claim)
- **First:** Chick Webb and His Orchestra, **1934-11-19**, New York, Decca matrix 39140, Decca 483
  ([DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/2000287253)).
- JazzStandards.com: Sampson's arrangement "was premiered by Chick Webb in 1934", and of the 1934
  record, "This is our first chance to hear the song". Re-checked: this is an explicit statement about
  the recording, so `documented` stands, but it is the weakest of the three documented claims.
- Lionel Hampton (with Sampson, Hodges) **1938-01-18**, Victor BS-018338; Benny Goodman **1938-02-16**,
  Victor BS-019831 (both DAHR). Goodman's Carnegie Hall concert performance was 1938-01-16.

### 184. I've Got the World on a String — `earliest-known`
- **Earliest:** Cab Calloway and His Orchestra, **1932-11-09**, New York (matrix 12543-A, coupled with
  "Harlem Holiday"), per 45worlds and a MusicBrainz-derived database; not found in DAHR. Partly confirmed.
- Bing Crosby with the Dorsey Brothers: **1933-01-26** (Wikipedia). Louis Armstrong: **1933-01-26**,
  Chicago, Victor BS-74891 (DAHR). Ellington with Ivie Anderson: **1933-02-15**, Columbia W265051 (DAHR).

### 185. Blue Monk — `documented`
- **First:** Thelonious Monk Trio (Percy Heath, Art Blakey), **1954-09-22**, Van Gelder studio,
  Hackensack, Prestige. JazzStandards.com: "He first recorded it on September 22, 1954"; Wikipedia's
  list of Monk compositions says the same. Re-checked: explicit in both.

### 186. Groovin' High — `earliest-known`
- **Earliest:** Dizzy Gillespie Sextet with Dexter Gordon (Frank Paparelli, Chuck Wayne, Murray
  Shipinski; drums Shelly Manne or Irv Kluger, sources differ), **1945-02-09**, Guild.
- JazzStandards.com calls it a studio recording of a "new composition" that pre-dated the Parker
  version by weeks; Wikipedia says the tune was "first performed" that day. On re-check neither says
  "first recording" explicitly, so it was downgraded from `documented` to `earliest-known`.
- The famous version: Gillespie with Charlie Parker, Clyde Hart, Remo Palmieri, Slam Stewart, Cozy
  Cole, **1945-02-28**, Guild 1001 (one listing's "February 29" is a typo).

### 187. Cheek to Cheek — `earliest-known`
- **Earliest:** Fred Astaire with Leo Reisman and His Orchestra, **1935-06-26**, New York, Brunswick
  (CJS and Wikipedia agree). Top Hat premiered on 1935-08-30 (CJS). No source says "first recording".
- CJS gives Ahmad Jamal's version as 1958-06-30, but JazzStandards.com describes it as the live
  Washington set on Ahmad's Blues (usually dated January 1958); left out of the candidates.

### 188. You'd Be So Nice to Come Home To — `earliest-known`
- **Earliest:** Dinah Shore, Paul Weston (Wetstein) arranging and conducting, **1942-07-30**, Hollywood,
  Victor matrix PBS-072561, Victor 20-1519 ([DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/200054478)).
- The film was released in 1943; Shore's record was released in November 1942 and charted in January 1943.
- Cecil Taylor's Jazz Advance: Wikipedia gives **1956-09-14**, Boston (not 1955).

### 189. Liza (All the Clouds'll Roll Away) — `earliest-known`
- **Earliest:** Al Jolson, Brunswick, **1929-07**. Wikipedia: July 6, 1929; DAHR lists his "Liza" as
  matrix E30098, while listings of the Brunswick 4402 issue point to matrices dated July 25, 1929.
  Only the month is used.
- Ipana Troubadours (Columbia 1903-D) and Leo Reisman (Victor 22069) both **1929-07-09** (Wikipedia).
- Wikipedia's Show Girl dates (Boston opening June 25, 1929) differ from JazzStandards.com's July 2
  (Broadway opening); not used as a recording date either way.

### 190. Wrap Your Troubles in Dreams — `earliest-known`
- **Earliest:** Bing Crosby with the Gus Arnheim Orchestra, **1931-03-02**, Victor matrix PBVE-61077
  take 2 ([DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/800031522)); Wikipedia calls it
  the "original 1931 hit recording". JazzStandards.com says Crosby "introduced" the song on this record,
  which is not enough for `documented`.
- Armstrong **1931-11-04**, Chicago, OKeh W405060 (same day as "Stardust", DAHR). Erskine Hawkins:
  DAHR **1941-12-22**, Bluebird B-11485 (charted 1942).

## Pending Spotify match

None of these has a Spotify ID yet. "Spotify album" is filled only where a source names the album;
blank otherwise. **(first)** marks the first/earliest recording; *partly confirmed* marks single-source
or year-only dates.

### 181. It Never Entered My Mind (aim: 8–10)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Larry Clinton Orch., Terry Allen (**first**) | | 1940-02-27, New York | DAHR BS-047716 | Victor 26534 | | 2:40–3:20 | Swing dance band |
| Benny Goodman Orch., Helen Forrest | | 1940-03-01 (*partly confirmed*) | discography databases | Columbia 78 | *Essential Benny Goodman* (JS) | 2:50–3:10 | Swing |
| Shirley Ross | Ray Sinatra Orch. | 1940-03-02 | DAHR Decca 67259 | Decca 78 | | 2:40–3:20 | Vocal / show |
| Frank Sinatra | | 1947-11-05 | Wikipedia | *Frankly Sentimental* (1949) | | 2:40–3:30 | Vocal pop |
| Miles Davis Quartet | Horace Silver, Percy Heath, Art Blakey | 1954-03-06, Hackensack | jazzdisco.org | *Miles Davis, Vol. 3* (Blue Note BLP 5040) | *Volume 3* / *Ballads and Blues* (JS) | 3:50–4:10 | Hard bop / cool |
| Miles Davis Quintet | Coltrane, Red Garland, Paul Chambers, Philly Joe Jones | 1956-05-11, Hackensack | jazzdisco.org | *Workin'* (Prestige 7166) | *Workin'* | 5:15–5:30 | Hard bop |
| Coleman Hawkins & Ben Webster | Oscar Peterson, Herb Ellis, Ray Brown, Alvin Stoller | 1957-10-16, Los Angeles | Wikipedia | *Coleman Hawkins Encounters Ben Webster* (Verve) | same | 5:40–5:55 | Mainstream swing |
| Johnny Hartman | Hank Jones (credit disputed) | 1964-09 (22 or 24) | album listings | *The Voice That Is!* (Impulse! AS-74) | same | 3:30–3:45 | Vocal jazz |

### 182. Basin Street Blues (aim: 8–12)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Louis Armstrong Orch. (**first**) | Earl Hines, Fred Robinson, Jimmy Strong, Mancy Cara, Zutty Singleton | 1928-12-04, Chicago | CJS | OKeh 78 | | 3:00–3:30 | Early jazz |
| Louisiana Rhythm Kings | Red Nichols, Jack Teagarden, Glenn Miller, Pee Wee Russell | 1929-06-11 | CJS | 78 | | 2:50–3:30 | Early jazz / Chicago |
| Charleston Chasers | Benny Goodman, Jack Teagarden (voc), Glenn Miller, Gene Krupa | 1931-02-09 | CJS | 78 | *Benny Goodman 1931–1935* (JS) | 2:50–3:30 | Hot dance band |
| Bing Crosby & Connee Boswell | John Scott Trotter Orch. | 1937-09-25 | CJS, Wikipedia | Decca 78 | | 2:40–3:20 | Vocal pop |
| Esquire All Stars | Armstrong, Teagarden, Eldridge, Hawkins, Teddy Wilson, Sid Catlett | 1944-01-18 (live, Met Opera House) | CJS | V-Disc / later LP | *Esquire Jazz Concert 1944* | 4:00–6:00 | Swing all-stars |
| Sidney Bechet's Blue Note Jazzmen | Wild Bill Davison, Art Hodes | 1949-03-23 | CJS | Blue Note | *Best of Sidney Bechet* (JS) | 3:00–4:00 | New Orleans revival |
| Teddy Charles Trio | Don Roberts, Kenny O'Brien | 1951-11-10 (JS says 1953) | CJS | *New Directions* (Prestige) | *New Directions* | 2:50–4:00 | Cool |
| Duke Ellington & Johnny Hodges | Harry Edison, Les Spann, Sam Jones, Jo Jones | 1959-02-20 | CJS | *Side by Side* (Verve) | same | 4:00–5:00 | Mainstream |
| Dave Brubeck Quartet | Paul Desmond, Gene Wright, Joe Morello | 1959-04-22 | CJS | *Gone with the Wind* (Columbia) | same | 4:00–5:30 | West Coast / cool |
| Miles Davis | Victor Feldman, Ron Carter, Frank Butler | 1963-04-16, Hollywood | CJS; Wikipedia (16 or 17) | *Seven Steps to Heaven* (Columbia) | same | 10:20–10:35 | Post-bop |
| Shirley Horn | Roy Hargrove, Ron Carter, Al Foster | 1997-12-05 | CJS | *I Remember Miles* (Verve) | same | | Vocal jazz |

(Esquire All Stars personnel per CJS: Armstrong, Roy Eldridge, Teagarden, Barney Bigard, Coleman Hawkins, Teddy Wilson, Al Casey, Oscar Pettiford, Sid Catlett, Lionel Hampton.)

### 183. Don't Be That Way (aim: 6–8)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Chick Webb Orch. (**first**) | Edgar Sampson (as, arr) | 1934-11-19, New York | DAHR Decca 39140 | Decca 483 | *Spinnin' the Webb* (JS) | 2:50–3:20 | Swing |
| Lionel Hampton Orch. | Edgar Sampson, Johnny Hodges, Jess Stacy | 1938-01-18 | DAHR BS-018338 | Victor 26173 | | 2:40–3:20 | Small-group swing |
| Benny Goodman Orch. (Carnegie Hall, live) | Harry James, Gene Krupa | 1938-01-16 | JS | *The Famous 1938 Carnegie Hall Jazz Concert* (Columbia, 1950) | | 3:00–4:00 | Swing |
| Benny Goodman Orch. | Harry James | 1938-02-16, New York | DAHR BS-019831 | Victor 25792 | *Essential Benny Goodman* (JS) | 3:00–3:20 | Swing |
| Lionel Hampton Quintet | Buddy DeFranco, Oscar Peterson, Ray Brown, Buddy Rich | 1954-04-13 (*partly confirmed*) | Tower Records listing | *The Lionel Hampton Quintet* (Clef) | same | | Mainstream |
| Ella Fitzgerald & Louis Armstrong | Oscar Peterson, Herb Ellis, Ray Brown, Louis Bellson | 1957-08-13 (*partly confirmed*) | jazzdaten.ch | *Ella and Louis Again* (Verve) | same | | Vocal jazz |
| Gene Harris Quartet | Ron Eschete, Ray Brown | released 1989, session date not found | JS | *Listen Here!* (Concord) | same | | Soul jazz |

### 184. I've Got the World on a String (aim: 8–10)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Cab Calloway Orch. (**first**) | | 1932-11-09 (*partly confirmed*) | 45worlds, MusicBrainz-derived | Brunswick 78 (with "Harlem Holiday") | | 3:05–3:15 | Dance band |
| Bing Crosby | Dorsey Brothers Orch. | 1933-01-26 | Wikipedia | Brunswick 78 | | 2:50–3:20 | Vocal pop |
| Louis Armstrong Orch. | Teddy Wilson (p) | 1933-01-26, Chicago | DAHR BS-74891 | Victor 24245 | *Sugar: The Best of the RCA Victor Recordings* (JS) | 3:00–3:30 | Early swing |
| Duke Ellington, Ivie Anderson | Lawrence Brown, Cootie Williams | 1933-02-15, New York | DAHR W265051 | Columbia (UK) CB-625 | | 2:50–3:20 | Swing |
| Ella Fitzgerald | Sy Oliver Orch., Hank Jones, Ray Brown | 1950-03-06 | DAHR Decca 75937 | Decca 27120 | | 2:50–3:20 | Vocal jazz |
| Frank Sinatra | Nelson Riddle Orch. | 1953-04-30 | Wikipedia | Capitol single | | 2:00–2:30 | Vocal pop |
| Anita O'Day | Oscar Peterson, Herb Ellis, Ray Brown, John Poole | 1957-01-31 | Wikipedia | *Anita Sings the Most* (Verve) | same | | Vocal jazz |
| Diana Krall | Christian McBride, Lewis Nash | released 1995, session date not found | JS | *Only Trust Your Heart* (GRP) | same | | Contemporary vocal |

### 185. Blue Monk (aim: 8–10)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Thelonious Monk Trio (**first**) | Percy Heath, Art Blakey | 1954-09-22, Hackensack | JS; Wikipedia | *Thelonious Monk Plays* (Prestige 189) | *Thelonious Monk Trio* (JS) | 7:30–7:45 | Bebop |
| Art Blakey's Jazz Messengers with Monk | Bill Hardman, Johnny Griffin, Spanky DeBrest | 1957-05-14, New York | album listings | Atlantic LP | same | | Hard bop |
| Monk Quartet with John Coltrane (live) | Ahmed Abdul-Malik, Shadow Wilson | 1957-11-29, Carnegie Hall | Wikipedia | *At Carnegie Hall* (Blue Note, 2005) | same | 6:25–6:35 | Hard bop |
| Thelonious Monk (solo) | | 1959-10 (*partly confirmed*) | Wikipedia | *Thelonious Alone in San Francisco* (Riverside) | same | | Solo piano |
| Abbey Lincoln | Booker Little, Coleman Hawkins, Eric Dolphy, Mal Waldron, Max Roach | 1961-02-22, New York | Wikipedia | *Straight Ahead* (Candid) | same | 6:30–6:40 | Vocal / post-bop |
| Carmen McRae ("Monkery's the Blues") | Clifford Jordan, Eric Gunnison, George Mraz, Al Foster | session date not found (JS: 1990) | JS | *Carmen Sings Monk* (Novus) | same | | Vocal jazz |
| Fred Hersch & Bill Frisell | | released 1998, session date not found | JS | *Songs We Know* (Nonesuch) | same | | Contemporary duo |

### 186. Groovin' High (aim: 8–10)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Dizzy Gillespie Sextet (**first**) | Dexter Gordon, Frank Paparelli, Chuck Wayne, Murray Shipinski | 1945-02-09, New York | JS; Wikipedia | Guild 78 | | 2:40–3:10 | Bebop |
| Dizzy Gillespie Sextet | Charlie Parker, Clyde Hart, Remo Palmieri, Slam Stewart, Cozy Cole | 1945-02-28, New York | JS; Wikipedia | Guild 1001 | *Ken Burns Jazz: Dizzy Gillespie* (JS) | 2:40–2:50 | Bebop |
| Gillespie & Parker (live) | Al Haig, Curley Russell, Max Roach | 1945-06-22, Town Hall | JS | *Town Hall, New York City, June 22, 1945* (Uptown, 2005) | same | | Bebop |
| Gillespie & Parker (live) | John Lewis, Al McKibbon, Joe Harris | 1947-09-29, Carnegie Hall | JS; Wikipedia | later LP | | | Bebop |
| Lou Donaldson | Donald Byrd, Curtis Fuller, Sonny Clark, George Joyner, Art Taylor | 1957-12-15 | Wikipedia | *Lou Takes Off* (Blue Note) | same | | Hard bop |
| Cannonball Adderley & Milt Jackson | Wynton Kelly, Percy Heath, Art Blakey | 1958-10-28 (*partly confirmed*: track listing from JS) | Wikipedia (album date) | *Things Are Getting Better* (Riverside) | same | | Hard bop |
| Art Pepper + Eleven | Marty Paich (arr) | 1959 (Mar–May; exact session not found) | Wikipedia | *Art Pepper + Eleven* (Contemporary) | same | 3:15–3:30 | West Coast |
| Booker Ervin | Carmell Jones, Richard Davis, Alan Dawson | 1964 (*partly confirmed*: JS year only) | JS | *Groovin' High* (Prestige, 1966) | same | | Hard bop |
| Al Jarreau | | released 2004, session date not found | JS | *Accentuate the Positive* (GRP) | same | | Contemporary vocal |

### 187. Cheek to Cheek (aim: 8–12)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Fred Astaire, Leo Reisman Orch. (**first**) | | 1935-06-26, New York | CJS; Wikipedia | Brunswick 78 | | 3:00–3:30 | Film / dance band |
| Boswell Sisters | Artie Shaw, Will Bradley, Carl Kress | 1935-10-08 | CJS | Decca 78 | | 2:40–3:20 | Vocal group |
| Count Basie Orch. | Clark Terry, Paul Gonsalves | 1949-04-11 | CJS | Victor 78 | | 2:40–3:20 | Swing big band |
| Red Norvo Trio | Tal Farlow, Charles Mingus | 1950-05-03 | CJS | Discovery 78 | *The Savoy Sessions* (JS) | | Cool chamber jazz |
| Fred Astaire | Charlie Shavers, Flip Phillips, Oscar Peterson, Barney Kessel, Ray Brown, Alvin Stoller | 1952-12 | CJS | *The Astaire Story* (Clef) | *Steppin' Out: Astaire Sings* (JS) | | Vocal / mainstream |
| Billie Holiday | Harry Edison, Ben Webster, Barney Kessel, Jimmy Rowles | 1956-08-14 | CJS | Verve | *All or Nothing at All* (JS) | | Vocal jazz |
| Ella Fitzgerald & Louis Armstrong | Oscar Peterson, Herb Ellis, Ray Brown, Buddy Rich | 1956-08-16, Hollywood | CJS; Wikipedia | *Ella and Louis* (Verve) | same | 5:50–5:55 | Vocal jazz |
| Gene Ammons All Stars | Jerome Richardson, Mal Waldron, George Joyner, Art Taylor | 1958-01-03 | CJS | *The Big Sound* (Prestige) | same | | Hard bop |
| Sarah Vaughan | Thad Jones, Frank Wess (Basie men) | 1958-12-23 | CJS | Roulette | *Irving Berlin Songbook* (JS sample) | | Vocal jazz |
| Teddy Edwards Quartet | Kenny Drew, Jesper Lundgaard, Billy Hart | 1980-12-05, Copenhagen | CJS | *Out of This World* (SteepleChase) | same | | Hard bop |
| Jane Monheit | Alan Broadbent Orch. | 2002-09-23 | CJS | *Live at the Rainbow Room* (N-Coded) | same | | Contemporary vocal |

### 188. You'd Be So Nice to Come Home To (aim: 8–10)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Dinah Shore (**first**) | Paul Weston (arr, cond) | 1942-07-30, Hollywood | DAHR PBS-072561 | Victor 20-1519 | | 2:40–3:20 | Vocal pop |
| Helen Merrill | Clifford Brown, Quincy Jones (arr) | 1954-12 (22–24) | Wikipedia | *Helen Merrill* (EmArcy) | same | 4:15–4:40 | Vocal jazz |
| Cecil Taylor (solo piano) | | 1956-09-14, Boston | Wikipedia | *Jazz Advance* (Transition) | same | | Avant-garde |
| Art Pepper | Red Garland, Paul Chambers, Philly Joe Jones | 1957-01-19, Los Angeles | Wikipedia | *Art Pepper Meets the Rhythm Section* (Contemporary) | same | 5:20–5:30 | West Coast / hard bop |
| Coleman Hawkins & Ben Webster | Oscar Peterson, Herb Ellis, Ray Brown, Alvin Stoller | 1957-10-16, Los Angeles | Wikipedia | *Coleman Hawkins Encounters Ben Webster* (Verve) | same | 4:10–4:20 | Mainstream swing |
| Sarah Vaughan (live) | Thad Jones, Frank Wess, Ronnell Bright, Richard Davis, Roy Haynes | 1958-03-07, London House, Chicago | Wikipedia | *After Hours at the London House* (Mercury) | same | | Vocal jazz |
| Lee Konitz Trio | Sonny Dallas, Elvin Jones | 1961-08-29, New York | Wikipedia | *Motion* (Verve) | same | | Cool / post-bop |
| Ella Fitzgerald (live) | Tommy Flanagan trio, Roy Eldridge | 1964 (*partly confirmed*: JS year only) | JS | *Ella at Juan-Les-Pins* (Verve) | same | | Vocal jazz |

### 189. Liza (All the Clouds'll Roll Away) (aim: 8–10)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Al Jolson (**first**) | | 1929-07 (Wikipedia: 07-06) | Wikipedia; DAHR E30098 | Brunswick 4402 | | 2:50–3:20 | Vocal / show |
| Ipana Troubadours, Smith Ballew | | 1929-07-09 | Wikipedia | Columbia 1903-D | | 2:50–3:20 | Dance band |
| Leo Reisman Orch. | | 1929-07-09 | Wikipedia | Victor 22069 | | 2:50–3:20 | Dance band |
| Fletcher Henderson Orch. | see note | 1934-09-25 | Wikipedia | Decca 555 | *Wrappin' It Up* (JS) | 2:40–3:10 | Swing |
| Art Tatum | | 1934-10-09 (*partly confirmed*: Wikipedia credits "Art Tatum Swingsters"; JS describes a 1934 piano solo) | Wikipedia | Decca 1373 | *Classic Early Solos (1934–1937)* (JS) | | Stride / solo piano |
| Benny Goodman Quartet | Lionel Hampton, Teddy Wilson, Gene Krupa | 1937-08-02 | Wikipedia | Victor 25660 | *Complete RCA Victor Small Group Recordings* (JS) | | Small-group swing |
| Chick Webb Orch. | | 1938-05-03 | Wikipedia | Decca 1840 | | | Swing |
| Quintet of the Hot Club of France | Django Reinhardt, Stéphane Grappelli | 1946-01-02 | Wikipedia | Decca | | | Gypsy jazz |
| Thelonious Monk Quartet | Charlie Rouse | 1964 (*partly confirmed*) | Wikipedia; JS | *Monk.* (Columbia) | same | | Bebop / post-bop |

(Fletcher Henderson personnel: JazzStandards.com credits the alto solo to Benny Carter; that is from JS, not a discography, so the column is left for the matcher to confirm.)

### 190. Wrap Your Troubles in Dreams (aim: 6–8)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Bing Crosby, Gus Arnheim Orch. (**first**) | | 1931-03-02 | DAHR PBVE-61077; Wikipedia | Victor 78 | | 2:50–3:20 | Vocal pop / dance band |
| Mildred Bailey | | 1931-09-15 | Wikipedia | Brunswick 6184 | | 2:50–3:20 | Vocal |
| Louis Armstrong Orch. | | 1931-11-04, Chicago | DAHR W405060 | OKeh 41530 | *The Big Band Recordings 1930–1932* (JS) | 3:00–3:30 | Early swing |
| Erskine Hawkins Orch., Jimmy Mitchell | | 1941-12-22, New York | DAHR BS-068714 | Bluebird B-11485 | | 2:50–3:20 | Swing |
| Hampton Hawes Quartet | Harold Land, Scott LaFaro, Frank Butler | 1958-03-17, Los Angeles | Wikipedia | *For Real!* (Contemporary) | same | 9:15–9:25 | West Coast hard bop |
| Bill Evans | Freddie Hubbard, Jim Hall, Percy Heath, Philly Joe Jones | 1962-07 (16 or 17), New York | Wikipedia | *Interplay* (Riverside) | same | 6:20–6:30 | Post-bop |
| Tony Bennett | Ralph Sharon Trio, George Siravo (arr) | released 1964, session date not found | Wikipedia; JS | *Who Can I Turn To* (Columbia) | same | | Vocal |
| Keith Jarrett Trio (live) | Gary Peacock, Jack DeJohnette | 1999-07-05, Paris | Wikipedia | *Whisper Not* (ECM) | same | 5:45–5:50 | Contemporary piano trio |

## Spotify matching

Done on 2026-11-12: one batch of 71 query lines (only candidates with a sourced session date), no
DAILY CAP or RATE LIMITED. `tracks:verify 181-190` reports 0 flags. Lengths are Spotify's.

### 181. It Never Entered My Mind (5)
- Matched: Shirley Ross (*Composers on Broadway: Rodgers & Hart*, Ray Sinatra credited, 3:13); Miles Davis 1954
  (*Volume 2*, Blue Note, 4:03); Miles Davis Quintet 1956 (*Workin'*, 5:23); Hawkins/Webster (*Encounters Ben
  Webster*, 5:46); Johnny Hartman (*The Voice That Is!*, 3:39).
- Left out: Larry Clinton (first recording; not on Spotify); Goodman/Forrest (not queried, date only partly
  confirmed); Sinatra 1947 (only his 1955 Capitol remake found, *Frankly Sentimental* not found).

### 182. Basin Street Blues (7)
- Matched: Louisiana Rhythm Kings (*Complete Jazz Series 1929-1930*, title has date, 3:19); Crosby/Boswell
  (*Singin' the Blues*, 2:58); Esquire All Stars (*First Esquire Concert 1944*, 4:44); Bechet Blue Note Jazzmen
  (3:20); Ellington/Hodges (*Back to Back*, 8:01; CJS names *Side by Side* but this is the album carrying the
  tune, doubtful); Miles Davis (*Seven Steps to Heaven*, 10:27); Shirley Horn (*I Remember Miles*, 5:30).
- Left out: Armstrong 1928 first recording (only later 1950s/1960s versions or unlabelled compilations); Charleston
  Chasers (only budget compilations with several lengths); Teddy Charles (CJS says 1951, JS 1953, date unresolved);
  Brubeck (Spotify track is labelled "Live" on a studio album).

### 183. Don't Be That Way (4)
- Matched: Chick Webb (first, *Spinnin' the Webb*, 2:32); Hampton 1938 (*Complete Victor Hampton Sessions Vol. 1*, 2:36);
  Goodman Carnegie Hall (*Live at Carnegie Hall 1938 Complete*, 4:12); Goodman studio (*Essential Benny Goodman*, 3:21).
- Left out: Hampton 1954, Ella and Louis 1957, Gene Harris (partly confirmed or no session date; not queried).

### 184. I've Got the World on a String (7)
- Matched: Calloway (first, *Chronological Calloway Vol 1*, 3:13; date partly confirmed); Crosby/Dorsey Brothers
  (*16 Most Requested Songs*, 3:07); Armstrong (*Complete RCA Victor Recordings*, 3:17); Ellington/Ivie Anderson
  (*Ellington in Order Vol. 5*, 3:21); Ella 1950 (*The First Lady of Song*, Decca compilation, 3:14; no album
  named in sources); Sinatra 1953 (*Classic Sinatra*, 2:10); Anita O'Day (*Anita Sings the Most*, 4:01).
- Left out: Diana Krall (no session date).

### 185. Blue Monk (4)
- Matched: Monk Trio 1954 (first, *Thelonious Monk*, Prestige, 7:36); Blakey with Monk (*Art Blakey's Jazz
  Messengers with Thelonious Monk*, 7:48); Monk solo (*Alone in San Francisco*, 3:47; only month 1959-10 sourced);
  Abbey Lincoln (*Straight Ahead*, 6:38).
- Left out: Monk/Coltrane Carnegie Hall (not found; only a Monk Meets Messengers track), McRae and Hersch/Frisell (no session date).

### 186. Groovin' High (3)
- Matched: Gillespie/Parker Town Hall (*Legendary Town Hall Concert June 22nd 1945*, 7:16); Lou Donaldson
  (*Complete Blue Note Lou Donaldson Sessions 1957-60*, 6:25); Adderley/Jackson (*Things Are Getting Better*, 5:19).
- Left out: the Feb 9 (Dexter Gordon) and Feb 28 (Parker) 1945 Guild sessions: Savoy compilations of about 2:43
  credit only "Dizzy Gillespie" and cannot be assigned to one session, so the first recording is not matched;
  Pepper, Ervin, Jarreau, 1947 Carnegie Hall (no exact date or not queried).

### 187. Cheek to Cheek (7)
- Matched: Astaire/Reisman (first, *Leo Reisman Hits Collection 1921-40*, 3:18); Red Norvo Trio (*Savoy Sessions*, 2:40);
  Billie Holiday (*All or Nothing at All*, 3:37); Ella and Louis (5:53); Gene Ammons (*The Big Sound*, 14:11);
  Teddy Edwards (*Out of This World*, 6:08); Jane Monheit (*Live at the Rainbow Room*, 5:15).
- Left out: Boswell Sisters and Basie 1949 (only recent budget reissues with differing lengths); Astaire 1952
  (the 5:38 track on a 1962 album is not clearly *The Astaire Story*); Sarah Vaughan 1958 (the hits are other sessions).

### 188. You'd Be So Nice to Come Home To (7)
- Matched: Dinah Shore (first, album *Dinah Shore* dated 1942, 2:56); Helen Merrill (*Helen Merrill*, 4:19);
  Cecil Taylor (*Jazz Advance*, 9:17; Wikipedia lists a trio of Taylor, Neidlinger and Charles for the album,
  not solo piano as the candidate table said); Art Pepper (*Meets the Rhythm Section*, 5:24); Hawkins/Webster
  (4:15); Sarah Vaughan London House (4:00); Lee Konitz (*Motion*, 10:45).
- Left out: Ella at Juan-les-Pins (year only).

### 189. Liza (7 queried, 5 matched)
- Matched: Jolson (first, *Say It With Songs*, 2:51, compilation, month only); Ipana Troubadours (title says
  "Recorded 1929", 2:57); Fletcher Henderson (*Fletcher Henderson 1934*, 2:39); Benny Goodman Quartet (*Complete RCA
  Victor Small Group Recordings*, 3:23); Quintette du Hot Club de France (*in London*, 2:57; doubtful, assumed to be
  the January 1946 Decca London session).
- Left out: Leo Reisman 1929 (only budget compilations), Art Tatum (Wikipedia credits "Swingsters", JS a solo, Spotify
  holds solo takes), Chick Webb 1938 (lengths 2:30-2:54, cannot tell which), Monk 1964 (partly confirmed).

### 190. Wrap Your Troubles in Dreams (6)
- Matched: Crosby/Arnheim (first, *Nippers 30's Vol. 1*, 3:22, RCA Victor imprint; doubtful, no album names the
  Arnheim orchestra); Mildred Bailey (*Complete Jazz Series 1929-1932*, title has date, 3:07); Erskine Hawkins
  (*Dream Your Troubles Away*, 3:19); Hampton Hawes (*For Real!*, 9:20); Bill Evans (*Interplay*, 6:19);
  Keith Jarrett Trio (*Whisper Not*, 5:46).
- Left out: Armstrong 1931 (only 3:40 compilations, length too long for the OKeh side); Tony Bennett (no session date).

## Top-up pass (Nov 2026)

### Phase 1 (first recordings and citations)
- **Citations:** the song's Wikipedia page was replaced by the album's article for these recordings (the date is the album's session date): `it-never-entered-my-mind--coleman-hawkins-ben-webster-1957` -> Coleman Hawkins Encounters Ben Webster; `it-never-entered-my-mind--johnny-hartman-1964` -> The Voice That Is!; `basin-street-blues--miles-davis-1963` -> Seven Steps to Heaven; `ive-got-the-world-on-a-string--anita-oday-1957` -> Anita Sings the Most; `groovin-high--lou-donaldson-1957` -> Lou Takes Off; `groovin-high--cannonball-adderley-milt-jackson-1958` -> Things Are Getting Better; `cheek-to-cheek--ella-fitzgerald-louis-armstrong-1956` -> Ella and Louis; `youd-be-so-nice-to-come-home-to--helen-merrill-1954` -> Helen Merrill (album); `youd-be-so-nice-to-come-home-to--cecil-taylor-1956` -> Jazz Advance; `youd-be-so-nice-to-come-home-to--art-pepper-1957` -> Art Pepper Meets the Rhythm Section; `youd-be-so-nice-to-come-home-to--coleman-hawkins-ben-webster-1957` -> Coleman Hawkins Encounters Ben Webster; `youd-be-so-nice-to-come-home-to--sarah-vaughan-london-house-1958` -> After Hours at the London House; `youd-be-so-nice-to-come-home-to--lee-konitz-1961` -> Motion (Lee Konitz album); `wrap-your-troubles-in-dreams--hampton-hawes-1958` -> For Real! (Hampton Hawes album); `wrap-your-troubles-in-dreams--bill-evans-1962` -> Interplay (Bill Evans album); `wrap-your-troubles-in-dreams--keith-jarrett-trio-1999` -> Whisper Not (Keith Jarrett album).

### Phase 2 (searches of Nov 23)
- **#183 Don't Be That Way (4 -> 6):** Ella Fitzgerald and Louis Armstrong 1957-08-13 (Ella and Louis Again, 4:59); Lionel Hampton Quintet 1954-04-13 (Complete Hampton Quartets and Quintets with Peterson, 9:25, Clef matrix 1563-3). Left out: Ozzie Nelson 1938 (3:29 on a compilation, too long for the 78).
- **#185 Blue Monk (4 -> 7):** Bill Evans 1963-05-20 (Conversations with Myself, 4:32); Kai Winding and J. J. Johnson 1960-11-02 (The Great Kai & J.J., 4:28); Thelonious Monk Quartet, live in Tokyo 1963-05-21 (Monk in Tokyo, 13:18). Left out: Monk Orchestra at Town Hall (no hit).
- **#186 Groovin' High (3 -> 7):** Dizzy Gillespie Big Band 1957-04-08 (Birks' Works, 3:53); Gillespie and the Double Six of Paris 1963-07-08 (2:27); Tommy Flanagan Trio 1978-01-30 (Something Borrowed, Something Blue, 6:16); Hampton Hawes Quartet 1956-11-12 (All Night Session! Vol. 1, 5:45). Left out: Gil Fuller / Monterey Jazz Festival Orchestra 1965 (a hit exists; left out to keep the spread of styles).

## Doubts pass (Nov 2026)

- **MusicBrainz audit, #184 I've Got the World on a String:** Cab Calloway 1932-11-09, matrix 12543-A: a 45worlds listing of the UK Brunswick 78 (01542) says both sides were recorded in New York on November 9, 1932, and MusicFactsDB agrees, so the date does not rest on MusicBrainz alone. Not found in DAHR. A Dippermouth blog mentions a Calloway Victor session on November 2, which is a different session. Data note updated.
