# Research notes: first recordings and recording dates (#191–#200)

These notes record how Swingster decides, for each tune in this batch, which recording was the
**first**, and how the recording dates in [`src/data/songs-191-200.ts`](../src/data/songs-191-200.ts)
were chosen. Written in November 2026.

**Status:** Spotify access is banned for this account, so **no Spotify track has been matched**.
Every song is fully written in the data file, but its `recordings` list is empty and marked
`// TODO pending Spotify match`. The researched candidates are listed under
[Pending Spotify match](#pending-spotify-match) below.

## Method

**Sources, in order of reliance**

| Source | Used for | Notes |
|---|---|---|
| JazzStandards.com song pages (local text dumps of `compositions-1/…`) | Song history, origin, recommendations, "Listen and Compare" | Often names the introducer or first recording; recommendation years are sometimes off (see below). |
| [ClassicJazzStandards.com](https://www.classicjazzstandards.com/songs/songs-alphabetical-order/) (CJS) | Dated recording lists (YYYY.MM.DD) | Pages exist only for I Only Have Eyes for You, Sweet Sue and I'm in the Mood for Love. The other seven slugs returned 404. |
| Wikipedia song and album articles (raw wikitext) | First recordings (Donna Lee, Blue Lou, Rose Room, Jitterbug Waltz, Poor Butterfly 1916 sessions); album session dates and track-to-session splits | |
| [UCSB DAHR](https://adp.library.ucsb.edu/) | 78-rpm matrix dates | Read through search-result snippets; direct fetches return 403. |
| Web search (jazzdisco, BnF/NYPL catalogues, MusicBrainz) | Single cross-checks | Weaker sources; candidates resting only on these are marked "partly confirmed". |
| SecondHandSongs | Not used | Behind a bot check. |

**Certainty labels** (field `firstRecording.certainty`)

- `documented`: a source explicitly says this is the first recording.
- `earliest-known`: no source says so; this is the earliest dated recording we found.

**Rules**: session dates only, never release dates; when sources disagree on the day the date
is shortened to what they agree on; stage and film premieres don't count as recordings.

**Totals:** 5 `documented`, 5 `earliest-known`, 0 `null`.

## Per-song findings

### 191. I Only Have Eyes for You — `earliest-known`
- **Earliest:** Totem Lodge Orchestra, **1934-06-01**, Victor matrix BS-82579 (issued on Montgomery
  Ward M-4504), per DAHR search snippets. This is three months before *Dames* was released (Sept 1,
  1934, per CJS).
- CJS's earliest is Eddy Duchin (Lew Sherwood, vocal), **1934-06-15**; Ben Selvin (Howard Phillips,
  vocal) followed on **1934-06-28** (CJS and DAHR, Columbia 2936-D, matrix W152766). Anson Weeks
  recorded it 1934-07-20 and Jane Froman 1934-09-14 (DAHR; CJS gives Froman only as "1934.09.??").
- No Dick Powell commercial recording turned up. No source names a first recording.
- The Totem Lodge date rests on a DAHR snippet only (the matrix page returns 403); worth a second look.

### 192. She's Funny That Way — `earliest-known`
- **Earliest:** Gene Austin, **1928-11-07**, Victor 21779 (matrix BVE-48135), Nathaniel Shilkret
  credited on the release (DAHR). JazzStandards.com: "introduced by vocalist Gene Austin and released
  in early 1929 on a Victor recording". "Introduced" is not "first recorded", so `earliest-known`.
- Dorsey Brothers Orchestra followed on **1928-11-21** (OKeh 41158, matrix W401386, DAHR); Jean
  Goldkette on 1929-01-17 (Victor BVE-48671, DAHR snippet).
- Wikipedia says the song was written for the MGM short *Gems of MGM* (1929) for Marion Harris. That
  contradicts the 1928 copyright and recordings; not used.
- No CJS page.

### 193. Sweet Sue, Just You — `earliest-known`
- **Earliest:** Charlie Straight and His Orchestra (Frank Sylvano, vocal), **1928-03-17**, Brunswick
  3900. CJS: "the first recording of the song of which I am aware". JazzStandards.com: it "may have
  been the first". Both are hedged, so `earliest-known`.
- Earl Burtnett (hit, 1928-03-30) and Ben Pollack (1928-04-26) per CJS.

### 194. Donna Lee — `documented`
- **First:** Charlie Parker All Stars (Miles Davis, Bud Powell, Tommy Potter, Max Roach),
  **1947-05-08**, Savoy, New York; master is take 4 (Wikipedia, citing plosin.com).
- JazzStandards.com: "first recorded in May, 1947, by Charlie Parker's All Stars".
- Credited to Parker on the 78s; JazzStandards.com and Wikipedia both describe Davis as the composer,
  so the data file credits Miles Davis.

### 195. I'm in the Mood for Love — `earliest-known`
- **Earliest:** Leo Reisman and His Orchestra (Frank Luther, vocal), **1935-06-15** (CJS), before the
  film's August 2, 1935 release.
- Little Jack Little (No. 1) 1935-06-28; Frances Langford 1935-07-31; Louis Armstrong 1935-10-03
  (CJS; Armstrong also DAHR Decca 60021). No source names a first recording.

### 196. Poor Butterfly — `earliest-known`
- **Earliest dated:** Victor Military Band (Edward T. King), **1916-11-29**, Camden, Victor 35605,
  matrix C-18763 (Wikipedia and DAHR agree).
- Grace Kerns (as "Catherine Clark"), Columbia A-2167, was recorded "November 1916" (Wikipedia, no
  day), so it may predate the Victor band. Lucy Isabelle Marsh 1916-12-07 (unissued takes, DAHR);
  Edna Brown (Elsie Baker) 1916-12-15 (Victor 18211); Prince's Orchestra December 1916.
- No CJS page. No source names a first recording.

### 197. Since I Fell for You — `documented`
- **First:** Buddy Johnson and His Orchestra (Ella Johnson, vocal), **1945-11-07**, New York, Decca
  matrix 73105, issued on Decca 48016 (DAHR; release around Dec 1946/Jan 1947).
- JazzStandards.com recommendation: Johnson "also was the first to record it".

### 198. Blue Lou — `documented`
- **First:** Benny Carter and His Orchestra, **1933-10-16**, Columbia, New York. Wikipedia: "The first
  recording was made by Benny Carter and his Orchestra on October 16, 1933." JazzStandards.com agrees
  and calls it the original recording. Matrix number not found.
- Chick Webb (Sampson's arrangement) **1934-11-19**, Decca matrix 39142 (DAHR; a MusicFactsDB entry
  also lists a Sept 19, 1934 date that looks spurious).

### 199. Rose Room — `documented`
- **First:** Joseph C. Smith's Orchestra, **1918-06-03**, New York, Victor 18473, matrix B-21882 take 2
  (DAHR; Library of Congress Jukebox agrees). JazzStandards.com: "The first recording of 'Rose Room'
  was made by Joseph C. Smith's Orchestra for Victor Records in June, 1918."
- Art Hickman's Orchestra **1919-09-19**, Columbia A2858, matrix 78676 (DAHR and Wikipedia; Syncopated
  Times says Sept 20).

### 200. Jitterbug Waltz — `documented`
- **First:** Fats Waller and His Rhythm, **1942-03-16**, Victor Studio 2, New York, matrix BS-073443,
  Bluebird B-11518 (DAHR; Wikipedia infobox). Wikipedia: "Initially recorded the same year by his
  jazz combo, Fats Waller and His Rhythm"; JazzStandards.com: introduced "on their March 16, 1942,
  RCA Victor recording date".
- JazzStandards.com's history notes also say 1943 and list the Waller CD as "1937"; both are errors.

## Pending Spotify match

None of these has a Spotify ID yet. "Spotify album" is filled only where a source names the album.
Sources: CJS = the song's ClassicJazzStandards.com page; JS = JazzStandards.com recommendation or
Listen and Compare; WP = Wikipedia album/song article. "(partial)" = date only partly confirmed.

### 191. I Only Have Eyes for You (aim: 10–12)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Totem Lodge Orchestra (**earliest known**) | | 1934-06-01 | DAHR BS-82579 | Victor / Montgomery Ward M-4504 | | 2:45–3:20 | Dance band |
| Eddy Duchin Orch., Lew Sherwood (voc) | | 1934-06-15 | CJS | Victor | | 2:45–3:20 | Dance band |
| Ben Selvin Orch., Howard Phillips (voc) | | 1934-06-28 | CJS, DAHR W152766 | Columbia 2936-D | | 2:45–3:20 | Dance band |
| Coleman Hawkins with the Ramblers | Theo Uden Mosman (p, dir; spelling as in CJS), Anny de Reuver (voc) | 1935-02-04 (Netherlands) | CJS | Decca (Holland) | *In Holland: Dutch Treat* (JS) | 2:45–3:20 | Swing |
| Coleman Hawkins Quintet | Roy Eldridge, Teddy Wilson, Billy Taylor, Cozy Cole | 1944-01-31 | CJS | Signature | | 2:45–3:30 | Swing |
| Erroll Garner Trio | John Simmons, Alvin Stoller | 1949-03-29 | CJS | | | 2:30–3:30 | Piano trio |
| Billie Holiday | Charlie Shavers, Flip Phillips, Oscar Peterson, Barney Kessel, Ray Brown, Alvin Stoller | 1952-03-26 | CJS, WP | *Billie Holiday Sings* (Mercury/Clef) | *Billie Holiday Sings* / *Solitude* | 2:50–3:05 | Vocal jazz |
| Oscar Peterson Trio | Herb Ellis, Ray Brown | 1954-11-15 | CJS | Clef | | 3:00–5:00 | Piano trio |
| Sidney Bechet–Martial Solal Quartet | Lloyd Thompson, Al Levitt | 1957-03-12 | CJS | Vogue | *When a Soprano Meets a Piano* (JS) | 3:00–5:00 | Mainstream / modern |
| Joe Williams | Jimmy Jones Orch. (Harry Edison, Ben Webster per JS) | 1959-07-16 | CJS | Roulette | *Music for Lovers* (JS) | 2:30–3:30 | Vocal jazz |
| The Flamingos (partial) | | 1959 (CJS "1959.03.??") | CJS, WP | End, *Flamingo Serenade* | *Flamingo Serenade* | 3:10–3:30 | Doo-wop (non-jazz, only if wanted) |
| Etta Jones | Oliver Nelson, Lem Winchester, Richard Wyands, George Duvivier, Roy Haynes | 1960-09-16 | CJS, WP (track 5 of 9/16 session) | *Something Nice* (Prestige) | same | 3:05–3:25 | Vocal jazz |
| Ella Fitzgerald | Nelson Riddle Orch. | 1961-11-14 | CJS; WP album sessions Nov 13–15 & Dec 27, 1961 | *Ella Swings Brightly with Nelson* (Verve) | same | 2:30–2:45 | Vocal jazz |
| René Marie | Chris Potter, Jeremy Pelt, Mulgrew Miller | 2001-02-22 | CJS | *Vertigo* (MaxJazz) | same | 4:00–7:00 | Contemporary vocal |
| Harry Connick Jr. | | 2003-05-22 | CJS; WP album May 13–22, 2003 | *Only You* (Columbia) | same | 4:05–4:20 | Contemporary vocal |

### 192. She's Funny That Way (aim: 8–10)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Gene Austin (**earliest known**) | Nathaniel Shilkret (orch.) | 1928-11-07 | DAHR BVE-48135 | Victor 21779 | | 2:50–3:20 | Crooner / pop |
| Dorsey Brothers Orchestra | Tommy Dorsey (tp), vocal quartet | 1928-11-21 | DAHR W401386 | OKeh 41158 | | 2:50–3:20 | Hot dance band |
| Billie Holiday ("He's Funny That Way") | Buck Clayton, Lester Young, Buster Bailey, Claude Thornhill, Freddie Green, Walter Page, Jo Jones | 1937-09-13 | DAHR Vocalion 21689; JAAH | Vocalion 3748 | *A Musical Romance* (JS) or Lady Day compilations | 2:50–3:10 | Swing vocal |
| Lester Young (partial) | Joe Albany, Irving Ashby, Red Callender, Chico Hamilton | 1946-08 (day not found) | web discographies | Aladdin | *The Complete Aladdin Recordings* (JS) | 3:00–3:30 | Swing / early bop |
| Billie Holiday (partial) | Joe Newman, Paul Quinichette, Oscar Peterson | 1952-07-27 ("probably", NYPL; BnF) | BnF, NYPL catalogues | *An Evening with Billie Holiday* (Clef) | same | 3:05–3:20 | Vocal jazz |
| Ella Fitzgerald (partial) | Nelson Riddle Orch. | 1961-11 to 1962-04 (track not assigned) | WP album | *Ella Swings Gently with Nelson* (Verve) | same | 3:10–3:20 | Vocal jazz |
| Count Basie & Oscar Peterson | Ray Brown (JS) | 1977-09-22 | WP | *Satch and Josh...Again* (Pablo) | same | 5:30–5:45 | Mainstream piano |
| Kurt Elling | | 1997-12 to 1998-01 (partial) | WP album | *This Time It's Love* (Blue Note) | same | 5:10–5:20 | Contemporary vocal |

JS gives 1974 for the Basie–Peterson "Satch & Josh Again"; Wikipedia dates that album to
September 22, 1977 (the 1974 album is the first *Satch and Josh*). The 1977 date is used.

### 193. Sweet Sue, Just You (aim: 10–12)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Charlie Straight Orch., Frank Sylvano (voc) (**earliest known**) | | 1928-03-17 | CJS | Brunswick 3900 | | 2:50–3:20 | Dance band |
| Ben Pollack Californians, Franklyn Baur (voc) | Jimmy McPartland, Glenn Miller, Benny Goodman, Bud Freeman | 1928-04-26 | CJS | Victor | | 2:50–3:20 | Hot dance band |
| Jimmie Noone's Apex Club Orchestra | Joe Poston, Earl Hines, Bud Scott, Johnny Wells | 1928-05-16 | CJS | Vocalion | | 2:50–3:20 | Chicago jazz |
| Paul Whiteman Orch. | Bix Beiderbecke, Jack Fulton (voc) | 1928-09-18 | CJS, WP | Columbia | | 3:00–3:30 | Dance band / symphonic jazz |
| Joe Venuti Blue Five | Jimmy Dorsey, Frank Signorelli, Eddie Lang, Joe Tarto | 1930-11-12 | CJS | | | 2:45–3:20 | Hot jazz |
| Mills Brothers | | 1932-04-14 | CJS | Brunswick | | 2:30–3:00 | Vocal group |
| Fats Waller & His Rhythm | Herman Autrey, Rudy Powell, James Smith, Charles Turner, Arnold Bolden | 1935-06-24 | CJS, WP | Victor 25087 | | 2:50–3:20 | Swing / stride |
| Benny Goodman Quartet | Teddy Wilson, Lionel Hampton, Gene Krupa | 1936-11-18 | CJS, WP | Victor 25473 | *The Complete RCA Victor Small Group Recordings* (JS; "take 1") | 2:45–3:20 | Swing small group |
| Dicky Wells Orchestra | Bill Coleman, Django Reinhardt | 1937-07-07 (Paris) | CJS | Swing | *Django Reinhardt with His American Friends* (JS) | 2:50–3:20 | Swing |
| Jimmie Lunceford Orch., Sy Oliver (voc) | | 1938-04-12 | CJS | Vocalion | | 2:45–3:15 | Swing big band |
| Bechet–Spanier Big Four | Carmen Mastren, Wellman Braud | 1940-04-06 | CJS | HRS | | 3:00–4:30 | New Orleans revival |
| Miles Davis Quintet | John Coltrane, Red Garland, Paul Chambers, Philly Joe Jones | 1956-09-10 | CJS, WP | *What Is Jazz* (Columbia, Bernstein) | *'Round About Midnight* (Legacy bonus track) | 3:30–4:00 | Hard bop |
| Hampton Hawes Quartet | Barney Kessel, Red Mitchell, Shelly Manne | 1958-01-27 | CJS, WP | *Four!* (Contemporary) | same | 5:30–5:40 | West Coast bop |
| Charlie Byrd (partial) | solo | 1964 (no day) | CJS | *Solo Flight* | same (JS) | 2:30–4:00 | Guitar / mainstream |

### 194. Donna Lee (aim: 8–10)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Charlie Parker All Stars (**first**) | Miles Davis, Bud Powell, Tommy Potter, Max Roach | 1947-05-08 | WP, JS | Savoy | *The Complete Savoy & Dial Master Takes* (JS) | 2:20–2:40 | Bebop |
| Claude Thornhill Orch. (partial) | Gil Evans (arr), Lee Konitz | 1947-11-06 | All About Jazz, Lewis Porter (label unresolved: Decca per WP / transcription per JS) | | *1947 Transcription Performances* (JS) | 2:30–3:30 | Big band / cool |
| Lee Konitz & Warne Marsh | Sal Mosca, Billy Bauer, Oscar Pettiford, Kenny Clarke | 1955-06-14 | WP | *Lee Konitz with Warne Marsh* (Atlantic) | same | 4:30–5:30 | Cool / Tristano school |
| Clifford Brown (partial) | | 1955-05 or 1956-06-25 (disputed) | JS (Catalano: May 1955) vs. LP notes (June 25, 1956) | *The Beginning and the End* (Columbia, 1973) | same | 8:00–11:00 | Hard bop (live) |
| Clark Terry Quintet | Johnny Griffin, Wynton Kelly, Paul Chambers, Philly Joe Jones | 1957-04-27 | WP | *Serenade to a Bus Seat* (Riverside) | same | 4:00–4:10 | Hard bop |
| Art Pepper + Eleven | Marty Paich (arr) | 1959-03 to 1959-05 (track not assigned) | WP | *Modern Jazz Classics* (Contemporary) | same | 3:20–3:30 | West Coast |
| Jaco Pastorius | Don Alias (congas) | 1975-10 | WP | *Jaco Pastorius* (Epic) | same | 2:25–2:30 | Fusion |
| Karrin Allyson (partial) | Gary Burton (JS) | 1996-01 to 1997-04 (track not assigned) | WP | *Daydream* (Concord) | same | 4:00–6:00 | Contemporary vocal |

Not usable yet (no date found): Wardell Gray 1952 (JS), Anthony Braxton *In the Tradition 2*, Bill
Charlap *Along With Me* (1994 release), Biréli Lagrène *Live in Marciac*, Bobby Enriquez.

### 195. I'm in the Mood for Love (aim: 10–12)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Leo Reisman Orch., Frank Luther (voc) (**earliest known**) | | 1935-06-15 | CJS | | | 2:50–3:20 | Dance band |
| Little Jack Little Orch. | | 1935-06-28 | CJS | | | 2:50–3:20 | Dance band |
| Frances Langford | Mahlon Merrick | 1935-07-31 | CJS | | | 2:50–3:20 | Film / pop vocal |
| Louis Armstrong Orch. | Luis Russell band | 1935-10-03 | CJS, DAHR Decca 60021 | Decca | *Highlights from His Decca Years* (JS) | 2:50–3:20 | Swing vocal |
| Coleman Hawkins Quintet | Roy Eldridge, Teddy Wilson, Billy Taylor, Cozy Cole | 1944-01-31 | CJS | Signature | | 2:50–3:30 | Swing |
| King Cole Trio | Oscar Moore, Johnny Miller | 1945-05-19 | CJS | | *Embraceable You* (JS) | 2:50–3:20 | Vocal / piano trio |
| James Moody Swedish Crows | Thore Swanerud, Arne Domnérus | 1949-10-12 (Stockholm) | CJS | Prestige | *Moody's Blues* (JS) | 3:00–3:20 | Bebop |
| Charlie Parker with strings | Joe Lipman Orch. | 1950-07-05 | CJS | Clef/Mercury | *The Complete Verve Master Takes* (JS) | 3:20–3:40 | Bebop ballad |
| Art Tatum | solo | 1953-12-29 | CJS | Clef | *The Art Tatum Solo Masterpieces, Vol. 1* (JS) | 3:00–4:30 | Solo piano |
| Sarah Vaughan | Hugo Peretti Orch. | 1954-10-20 | CJS | Mercury | *Sarah for Lovers*? (JS Listen and Compare; check) | 2:40–3:30 | Vocal jazz |
| Lester Young Band | Jesse Drakes, Gildo Mahones, John Ore, Connie Kay | 1954-12-10 | CJS | Norgran | Verve studio sessions (JS) | 3:00–4:30 | Swing / cool |
| Elmo Hope Trio | John Ore, Willie Jones | 1955-07-28 | CJS | Prestige | *Meditations* (JS) | 3:00–4:30 | Hard bop piano |
| James Moody Orch., Eddie Jefferson (voc) | Johnny Coles | 1956-12-14 (Chicago) | CJS, WP | *Moody's Mood for Love* (Argo) | same (title "I'm in the Mood for Love") | 3:00–4:30 | Vocalese / hard bop |
| Shirley Horn | Quincy Jones Orch. | 1963-12-16 | CJS | Mercury | *Loads of Love / Shirley Horn with Horns* (JS) | 2:30–3:30 | Vocal jazz |

### 196. Poor Butterfly (aim: 8–10)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Victor Military Band (**earliest known**) | Edward T. King (cond.) | 1916-11-29 | WP, DAHR C-18763 | Victor 35605 (12-in.) | | 3:30–4:40 | Military band / fox trot |
| Edna Brown (Elsie Baker) | Josef Pasternack (cond.) | 1916-12-15 | WP, DAHR B-18900 | Victor 18211 | | 2:50–3:20 | Popular vocal |
| Red Nichols & His Five Pennies | Scrappy Lambert (voc) | 1928-03-02 | DAHR XE26772 | Brunswick 20062 (12-in.) | *Red Nichols 1928–1929* (Classics, JS) | 4:00–4:45 | Hot jazz |
| Benny Goodman Sextet (partial) | Charlie Christian, Lionel Hampton, Johnny Guarnieri, Artie Bernstein, Nick Fatool | 1940-04 (sources say Apr 3 or Apr 10) | 45worlds, MusicBrainz | Columbia 35466 | *Benny Goodman Sextet Featuring Charlie Christian 1939–1941* | 3:00–3:30 | Swing small group |
| Sonny Rollins | J. J. Johnson (JS) | 1957-04-14 | WP | *Sonny Rollins, Vol. 2* (Blue Note) | same | 6:00–6:10 | Hard bop |
| Cannonball Adderley Quartet | Wynton Kelly, Percy Heath, Albert Heath | 1959-05-12 | WP (track 6) | *Cannonball Takes Charge* (Riverside) | same | 5:05–5:15 | Hard bop |
| Ray Brown (cello) (partial) | Russell Garcia (arr) | 1960-08-31 or 09-01 | WP | *Jazz Cello* (Verve) | same | 3:15–3:20 | Mainstream / West Coast |

Not usable yet: Bobby Hackett 1938, Goodman big band 1935, Art Tatum V-Disc, Erroll Garner, Paul
Desmond (RCA), Sarah Vaughan (JS says 1961), Tito Puente *Mucho Puente*: no session dates found.

### 197. Since I Fell for You (aim: 8–10)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Buddy Johnson Orch., Ella Johnson (voc) (**first**) | | 1945-11-07 | DAHR Decca 73105 | Decca 48016 | *Jukebox Hits 1940–1951* (JS) | 2:50–3:20 | Jump blues / R&B ballad |
| Dinah Washington (partial) | Rudy Martin Trio | 1947 (fall, Chicago; no day) | DAHR Mercury 965 | Mercury 8057 | | 2:50–3:20 | R&B / vocal jazz |
| Lee Morgan (partial) | Sonny Clark, Doug Watkins, Art Taylor | 1957-11-18 or 1958-02-02 (track not assigned) | WP | *Candy* (Blue Note) | same | 5:35–5:45 | Hard bop |
| Red Garland Trio | Paul Chambers, Art Taylor | 1958-02-07 | WP | *It's a Blue World* (Prestige, 1970) | same | 12:30–12:50 | Hard bop piano |
| Jimmy Smith | Kenny Burrell, Donald Bailey | 1958-07-15 | web discographies | Blue Note 45 single | *Home Cookin'* (CD bonus track) | 4:00–6:00 | Soul jazz / organ |
| Prestige Blues-Swingers feat. Coleman Hawkins | | 1959-02-05 | jazzdisco | *Stasch* (Swingville) | *Bean and the Boys* (JS) | 6:00–9:00 | Mainstream / blues |
| Stanley Turrentine with the Three Sounds (partial) | Gene Harris, Andrew Simpkins, Bill Dowdy | 1960 (June 29 likely; album also Dec 16) | web | *Blue Hour* (Blue Note) | same | 8:40–8:50 | Soul jazz |
| Lenny Welch | | 1963-08-13 | WP | Cadence single | | 2:50–2:55 | Pop (non-jazz, only if wanted) |
| Nina Simone (partial) | Buddy Lucas (harmonica) | 1966-12-19 to 1967-01-05 | WP | *Nina Simone Sings the Blues* (RCA) | same | 3:00–4:00 | Vocal blues/jazz |
| Ernie Andrews & Cannonball Adderley (partial) | | 1962-09-19 or 1964-10-04 | WP | *Live Session!* (Capitol) | same | 2:10–2:20 | Soul jazz vocal |

### 198. Blue Lou (aim: 8–10)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Benny Carter Orch. (**first**) | Teddy Wilson, Sid Catlett | 1933-10-16 | WP, JS | Columbia | *Benny Carter 1933–1936* (Classics, JS) | 2:50–3:20 | Swing |
| Chick Webb Orch. | Taft Jordan, Edgar Sampson, Don Kirkpatrick, John Truehart | 1934-11-19 | DAHR Decca 39142 | Decca | *Spinnin' the Webb* (JS) | 2:50–3:20 | Swing big band |
| Fletcher Henderson Orch. (partial) | Roy Eldridge, Chu Berry; Horace Henderson (arr) | 1936-03-27 (Chicago) | Italian WP / MusicFactsDB | | | 2:50–3:20 | Swing big band |
| Eddie "Lockjaw" Davis & Shirley Scott (partial) | George Duvivier, Arthur Edgehill | 1958-09-12 or 12-05 (track not assigned) | WP | *Smokin'* (Prestige) | same | 5:10–5:20 | Soul jazz / organ |

Not usable yet: Eddie Heywood (Commodore, 1944), Charlie Shavers (Keynote, 1944), Ella Fitzgerald
with Sy Oliver (JS gives both 1945 and "1950s"), Django Reinhardt in Rome (1949–50), Art Tatum
1953, Benny Carter *Jazz Giant* (1957), Bobby Hackett live 1975, Harry Allen 1999: no session date
verified. This tune needs more research before matching.

### 199. Rose Room (aim: 8–10)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Joseph C. Smith's Orchestra (**first**) | J. L. Burbeck (arr) | 1918-06-03 | DAHR B-21882, JS | Victor 18473 | | 3:00–3:30 | Society dance orchestra |
| Art Hickman's Orchestra | | 1919-09-19 | DAHR 78676, WP | Columbia A2858 | | 2:50–3:20 | Early dance band |
| Duke Ellington Orch. | Barney Bigard | 1932-02-11 | DAHR B11265 | Brunswick 6265 | *Duke Ellington Anthology Vol. 9* (JS) | 3:00–3:20 | Swing |
| Jimmie Lunceford Orch. | Willie Smith (arr) | 1934-09-04 | DAHR Decca 38533 | Decca 131 | *Sweet Rhythm* (JS) | 2:50–3:20 | Swing big band |
| Quintette du Hot Club de France (partial) | Django Reinhardt, Stéphane Grappelli, Louis Vola | 1937-04-22 (MusicBrainz only) | MusicBrainz | | *Honeysuckle Rose* (JS Listen and Compare) | 2:50–3:20 | Gypsy jazz |
| Benny Goodman Sextet | Charlie Christian | 1939-10-02 | WP (JS recommends a "1940" Goodman recording; may be a different take/session) | Columbia | *Ken Burns Jazz: Benny Goodman* (JS) | 2:50–3:20 | Swing small group |
| Cannonball Adderley | Nat Adderley, J. J. Johnson, Jerome Richardson, Cecil Payne, John Williams, Paul Chambers, Max Roach; Quincy Jones (arr) | 1955-08-05 | WP (track 8) | *Julian "Cannonball" Adderley* (EmArcy) | same | 5:45–5:55 | Hard bop |

Not usable yet: Artie Shaw (1938–39), Sidney Bechet (1941), Lester Young (Verve), Lennie Niehaus
Octet, Farlow/Norvo *On Stage*, Pee Wee Russell with Alex Welsh, Gerry Mulligan: no date verified.

### 200. Jitterbug Waltz (aim: 8–10)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Fats Waller & His Rhythm (**first**) | Waller (Hammond organ) | 1942-03-16 | DAHR BS-073443, WP | Bluebird B-11518 | *The Very Best of Fats Waller* (JS) | 3:00–3:20 | Swing |
| Dinah Washington (partial) | | 1957-10/11 (track not assigned) | WP | *Dinah Washington Sings Fats Waller* (EmArcy) | same | 2:40–2:50 | Vocal jazz |
| Michel Legrand Orch. | Miles Davis, John Coltrane, Bill Evans, Paul Chambers | 1958-06-25 | web (Jazz Journal, KCRW) | *Legrand Jazz* (Columbia) | same | 3:00–3:30 | Third stream / cool |
| Junior Mance Trio | Ron Carter, Mickey Roker | 1962-06-20 | WP | *Happy Time* (Jazzland) | same | 5:15–5:25 | Soul jazz piano |
| Eric Dolphy | Woody Shaw, Bobby Hutcherson, Eddie Khan, J.C. Moses | 1963-07-03 | WP (track 1 personnel = July 3 session) | *Conversations* (FM) | same | 7:10–7:20 | Post-bop / avant-garde |
| Dizzy Gillespie (partial) | Joe Pass, Ray Brown, Mickey Roker | 1974-09-19 (one review says Sept 17 & 19) | NYPL catalogue | *Dizzy's Big 4* (Pablo) | same | 6:45–6:55 | Mainstream |

Not usable yet: Erroll Garner 1949 (six 1949 sessions; track not assigned), Art Tatum 1953, Ted
Heath 1953, Bobby Hackett 1951, Abbey Lincoln & Hank Jones (*When There Is Love*, JS says 1992 and
1994), Greg Osby *The Invisible Hand* (2000 release), Chick Corea 2001, Joe Sample 2004.

## Other date decisions

| Recording | Decision | Why |
|---|---|---|
| Ella Fitzgerald, "I Only Have Eyes for You" | `1961-11-14` | JS says 1963; CJS gives Nov 14, 1961, inside Wikipedia's album sessions. |
| Basie & Peterson, "She's Funny That Way" | `1977-09-22` | JS says 1974; Wikipedia dates *Satch and Josh...Again* to 1977. |
| Billie Holiday, "He's Funny That Way" (Clef) | `1952-07-27` | JS says 1952; Wikipedia's album lists April and July 1952; BnF/NYPL put this track on July 27. |
| Clifford Brown, "Donna Lee" | unresolved | LP says June 25, 1956; Catalano (cited by JS) says May 1955. |
| Ella Fitzgerald, "Blue Lou" | not dated | JS's own page gives 1945 and "the 1950s"; neither verified. |
| Fats Waller, "Jitterbug Waltz" | `1942-03-16` | JS also says 1943 and lists a "1937" CD in passing; DAHR settles it. |

## Candidates left out

- Coleman Hawkins, "She's Funny That Way" (on *Sugar Foot Stomp*, JS Listen and Compare): session not
  identified.
- Bud Freeman & Jess Stacy (Commodore, 1939), Erroll Garner (Savoy, 1949), Hines/Venuti (1975), Doc
  Cheatham/Nicholas Payton (1997), Bob Brookmeyer/Metropole: no session date found.
- Flamingos and Lenny Welch are included only as non-jazz options.

## Spotify matching

Done on 2026-11-12: one search call with 71 query lines (one per dated candidate), no DAILY CAP or
RATE LIMITED. Output saved in the work folder as search.txt. Candidates marked partial or year-only in
the table above were not searched. "Source" for album-level Wikipedia dates uses the song's Wikipedia
page, because the notes record no separate album URLs; check those dates against the album articles if in
doubt. Spotify release dates are reissue dates and were not used.

### 191. I Only Have Eyes for You (10 matched)
- Matched: Eddy Duchin (*Eddy Duchin & His Orchestra*, 3:21; compilation, no original-release album found),
  Ben Selvin (*Cafe Society* soundtrack, 3:27, credit names Howard Phillips), Erroll Garner (*The Complete Savoy
  Master Takes*, 2:59), Billie Holiday (*Solitude*, 2:53), Bechet–Solal (*When a Soprano Meets a Piano*, 3:00),
  Joe Williams (*Music for Lovers*, 2:59), Etta Jones (*Something Nice*, 3:13), Ella Fitzgerald (*Ella Swings
  Brightly with Nelson*, 2:39), René Marie (*Vertigo*, 6:38), Harry Connick Jr. (*Only You*, 4:12).
- Left out: Totem Lodge Orchestra (the earliest known; no Spotify hit), Hawkins with the Ramblers 1935 (only an
  album of unissued studio recordings, so it may be another take), Hawkins Quintet 1944 (Spotify albums are
  Keynote/other compilations; the notes say Signature, not confirmed), Oscar Peterson Trio 1954 (hits were
  other sessions or unclear), Flamingos (non-jazz).

### 192. She's Funny That Way (4 matched)
- Matched: Gene Austin (*The Best of Gene Austin*, 3:13; first recording, compilation), Dorsey Brothers
  (*The Dorsey Brothers Vol. 1 - 1928*, 3:07), Billie Holiday 1937 (*Retrospective 1935-1952*, 2:41, titled
  "(I Got a Man, Crazy for Me) He's Funny That Way"), Basie & Peterson (*Satch and Josh...Again*, 5:39).
- Left out: Lester Young 1946, Billie Holiday 1952 and Ella Fitzgerald (partial dates), Kurt Elling (only a
  month range for the sessions, no day).

### 193. Sweet Sue, Just You (12 matched)
- Matched: Pollack (*Ben Pollack Vol. 1, Chicago 1926-1929*, 3:41), Noone (*At The Apex Club*, 3:16), Whiteman
  (*A Pops Concert 1927-1929*, 4:29; 12-inch length, credit names Jack Fulton), Venuti (*Jazz Figures / Venuti &
  Lang*, 2:50), Mills Brothers (*1930's Recordings Vol. 1*, 3:03), Waller (*The Best of Fats Waller*, 2:56; the
  *Essential* release carries take 1, so not used), Goodman Quartet (*Complete RCA Victor Small Group*, take 1,
  3:16), Dicky Wells (*Django Reinhardt and His American Friends*, 3:08), Lunceford (*Essential Masters*, 2:51),
  Bechet–Spanier (*Up A Lazy River*, 4:01), Miles Davis (*'Round About Midnight*, 3:40), Hampton Hawes (*Twelve
  Classic Albums*, 5:39; matched by the length in the notes, not by an album named Four!).
- Left out: Charlie Straight (first, no Spotify hit), Charlie Byrd (no day).

### 194. Donna Lee (4 matched)
- Matched: Parker All Stars (*Complete Savoy & Dial Master Takes*, 2:34, first recording), Konitz–Marsh
  (*Lee Konitz with Warne Marsh*, 6:17), Clark Terry (*Serenade to a Bus Seat*, 4:04), Jaco Pastorius (*Jaco
  Pastorius*, 2:27; session month only, genre set to Contemporary jazz).
- Left out: Thornhill 1947 (label unresolved, not searched), Clifford Brown (date disputed), Art Pepper and
  Karrin Allyson (tracks not assigned to a date).

### 195. I'm in the Mood for Love (10 matched)
- Matched: Leo Reisman (*Leo Reisman Hits Collection 1921-40*, 3:16, earliest known), Little Jack Little (*Top 20
  Classics*, 3:10), Louis Armstrong (*Highlights from His Decca Years*, 3:10), Moody Swedish Crowns 1949
  (*Original Moody's Mood for Love*, 2:52), Charlie Parker with strings (*Complete Master Takes*, 3:33), Art
  Tatum (*Solo Masterpieces Vol. 1*, 4:26), Lester Young (*Complete Studio Sessions on Verve*, 3:32), Elmo Hope
  (*Meditations*, 4:28), Moody–Jefferson (*Moody's Mood for Love*, 3:08), Shirley Horn (*Love & Horns*, 2:50,
  the 1963 horn album under a later title).
- Left out: Frances Langford (lengths 2:49 to 3:00 across albums, film or record unclear), Nat King Cole Trio
  (a track labelled "1945 Version" is 2:58 while the Capitol set has 3:13, so the 1945-05-19 session cannot be
  told apart), Hawkins 1944 (same doubt as on #191).

### 196. Poor Butterfly (4 matched)
- Matched: Victor Military Band (*Poor Butterfly*, 3:45; Spotify's 1916-09-13 date is not a real release date,
  the session was 1916-11-29), Red Nichols (*...1927-28, Vol. 2*, 4:00), Sonny Rollins (*Volume Two*, 6:06),
  Cannonball Adderley (*Cannonball Takes Charge*, 5:10).
- Left out: Edna Brown (no hit); Goodman, Ray Brown (partial dates).

### 197. Since I Fell for You (2 matched)
- Matched: Buddy Johnson (*Walk 'em Rhythm Band 1940-1950*, 3:17, first recording), Red Garland Trio (*It's a
  Blue World*, 12:43).
- Left out: Jimmy Smith and Coleman Hawkins (found on Spotify, but their dates came from web discography
  pages with no URL recorded, so no source could be cited), Lenny Welch (pop), Dinah Washington and others
  (partial dates).

### 198. Blue Lou (2 matched)
- Matched: Benny Carter 1933 (*Quintessence Teddy Wilson New York-Chicago 1933-1950*, 3:10, first recording;
  credit names Teddy Wilson, who played in the band), Chick Webb (*Spinnin' the Webb*, 2:59).
- Left out: Fletcher Henderson and Lockjaw Davis (partial dates).

### 199. Rose Room (6 matched)
- Matched: Joseph C. Smith (*Old Classics*, 2:43, first recording), Art Hickman (*Collection*, 3:20), Ellington
  (*Ellington in Order Vol. 4*, 3:00), Lunceford (*Jazz Figures / Lunceford 1930-1934*, 2:49), Goodman Sextet
  (*Ken Burns Jazz*, 2:47), Cannonball Adderley (*Julian "Cannonball" Adderley*, 5:46).
- Left out: Quintette du Hot Club (MusicBrainz-only date).

### 200. Jitterbug Waltz (4 matched)
- Matched: Fats Waller (*The Very Best of Fats Waller*, 3:23, first recording), Michel Legrand (*Legrand Jazz*,
  5:20), Junior Mance (*Happy Time*, 5:18), Eric Dolphy (*Musical Prophet: The Expanded 1963 N.Y. Studio
  Sessions*, 7:16, master take of *Conversations*).
- Left out: Dinah Washington and Dizzy Gillespie (partial dates).

### Verify
`tracks:verify 191-200`: all ok except `shes-funny-that-way--billie-holiday-1937`, flagged only because the
Columbia title is "(I Got a Man, Crazy for Me) He's Funny That Way" (the tune's alternative title).

## Top-up pass (Nov 2026)

### Phase 1 (first recordings and citations)
- **Citations:** the song's Wikipedia page was replaced by the album's article for these recordings (the date is the album's session date): `i-only-have-eyes-for-you--etta-jones-1960` -> Something Nice; `i-only-have-eyes-for-you--ella-fitzgerald-1961` -> Ella Swings Brightly with Nelson; `i-only-have-eyes-for-you--harry-connick-jr-2003` -> Only You (Harry Connick Jr. album); `shes-funny-that-way--count-basie-oscar-peterson-1977` -> Satch and Josh...Again; `sweet-sue-just-you--hampton-hawes-1958` -> Four!; `donna-lee--lee-konitz-warne-marsh-1955` -> Lee Konitz with Warne Marsh; `donna-lee--clark-terry-1957` -> Serenade to a Bus Seat; `donna-lee--jaco-pastorius-1975` -> Jaco Pastorius (album); `im-in-the-mood-for-love--james-moody-eddie-jefferson-1956` -> Moody's Mood for Love; `poor-butterfly--sonny-rollins-1957` -> Sonny Rollins, Vol. 2; `poor-butterfly--cannonball-adderley-1959` -> Cannonball Takes Charge; `since-i-fell-for-you--red-garland-trio-1958` -> It's a Blue World (Red Garland album); `rose-room--cannonball-adderley-1955` -> Julian %22Cannonball%22 Adderley (album); `jitterbug-waltz--junior-mance-1962` -> Happy Time (Junior Mance album); `jitterbug-waltz--eric-dolphy-1963` -> Conversations (Eric Dolphy album).

### Phase 2 (searches of Nov 23)
- **#192 She's Funny That Way (4 -> 7):** Lester Young and Harry Edison 1955-11-01 (Pres and Sweets, 8:27); Chico Hamilton Octet 1959-02-25 (The Three Faces of Chico, 2:49); Zoot Sims Quintet 1979-12 (The Swinger, 4:27). The Basie/Peterson recording is now dated 1977-09: the Wikipedia album article says September 22, jazzdisco September 20.
- **#194 Donna Lee (4 -> 6):** Art Pepper + Eleven 1959-03-28 (Modern Jazz Classics, original take 3:20; jazzdisco gives March 28, Wikipedia only March to May 1959); Art Pepper Quartet 1979-05 (Artworks, 5:59). Left out: Benny Golson (the April 1962 session is Golson's orchestra and the track is a stereo demo "Indiana / Donna Lee", not the Just Jazz! track).
- **#196 Poor Butterfly (4 -> 7):** Coleman Hawkins Quartet 1960-01-29 (At Ease with Coleman Hawkins, 6:05); Booker Ervin Sextet 1960-04-06 (The Book Cooks, 3:47); Don Wilkerson Quintet 1962-05-03 (Elder Don, 5:39). Left out: Paul Desmond, Take Ten (no hit).
- **#197 Since I Fell for You (2 -> 5):** Lenny Welch 1963-08-13 (Since I Fell for You, 2:53; Wikipedia; other releases of his hit run 2:44 to 2:58); Stanley Turrentine with The Three Sounds 1960-12-16 (Blue Hour, 8:49); Coleman Hawkins 1959-02-05 (Bean and the Boys, 6:56). Left out: Annie Laurie 1947 (only a compilation hit; no session or release date found).
- **#198 Blue Lou (2 -> 5):** Johnny Griffin and Eddie "Lockjaw" Davis 1962-02-05 (Tough Tenor Favorites, 4:46); Eddie "Lockjaw" Davis with Shirley Scott 1958-09-12 (Cookin' with Jaws and the Queen, 3:42, matrix 1589); Arnett Cobb 1960-02-16 (More Party Time, 3:44). Left out: Norman Granz Jam Session 1953 (compilation hits of 13:18 and 6:08 that cannot be tied to the session).
- **#200 Jitterbug Waltz (4 -> 7):** Herb Geller Sextet 1957-03-14 (Fire in the West, 5:51); Dizzy Gillespie's Big 4 1974-09 (6:55); Shirley Scott Trio 1962-12-05 (Happy Talk, 5:28). Left out: Zoot Sims (only live albums found).
