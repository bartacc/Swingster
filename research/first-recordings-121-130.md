# Research notes: first recordings and recording dates (#121–#130)

These notes record how Swingster decides, for each tune in this batch, which recording was the
**first**, and how the recording dates in [`src/data/songs-121-130.ts`](../src/data/songs-121-130.ts)
were chosen. Written in November 2026.

**Status:** Spotify matching was done on 2026-11-11 (see [Spotify matching](#spotify-matching) at the end).
The candidates it started from are listed under [Pending Spotify match](#pending-spotify-match).

## Method

**Sources, in order of reliance**

| Source | Used for | Notes |
|---|---|---|
| [JazzStandards.com](https://www.jazzstandards.com/compositions/index.htm) song pages (local text dumps) | Song history, origin, "Recommendations", "Listen and Compare" | All ten tunes have full pages (`compositions-1/`). |
| [ClassicJazzStandards.com](https://www.classicjazzstandards.com/songs/songs-alphabetical-order/) (CJS) | Dated recording lists (YYYY.MM.DD) and personnel | No page for Little Girl Blue or If You Could See Me Now. |
| Wikipedia song and album articles | First recordings (Bye Bye Blackbird, Moonglow, If You Could See Me Now), album session dates | Raw wikitext read; per-track dates taken from track-listing notes. |
| [UCSB DAHR](https://adp.library.ucsb.edu/) | 78-rpm matrix dates | Read through search-result snippets. |
| The Listeners' Club; 45worlds | Blue Skies first recording; Musicraft 380 date | Secondary, flagged where used. |
| SecondHandSongs | Not used | Behind a bot check. |

**Certainty labels** (`firstRecording.certainty`): `documented` = a source explicitly says this is
the first recording; `earliest-known` = the earliest dated recording we found.

**Rules:** session dates only, never release dates; when sources disagree on the day, the date is
cut to what they agree on; stage/film premieres don't count. A pre-1950 78-rpm side runs about
2:20–3:40.

**Tally:** 4 `documented` (Bye Bye Blackbird, If You Could See Me Now, Moonglow, Blue Skies),
6 `earliest-known`, 0 `null`.

## Per-song findings

### 121. Autumn in New York — `earliest-known`
- **Earliest:** Richard Himber and His Ritz-Carlton Hotel Orchestra (Joey Nash, vocal),
  **1934-12-05**, Victor BS-86088 (DAHR, via the Vernon Duke name page). Three weeks before
  *Thumbs Up!* opened (December 27, 1934).
- A 360degreesound.com article says "the very first recording" came out in December 1934 but names
  no performer, so the label stays `earliest-known`.
- JazzStandards.com: Harry James and Charlie Spivak played it on radio in 1944; Louanne Hogan
  recorded it for Musicraft in 1946 (no session date found). CJS starts with Jo Stafford
  (1947-10-31); Sinatra's chart version is 1947-12-04.

### 122. Easy to Love — `earliest-known`
- **Earliest:** Frances Langford with Jimmy Dorsey's orchestra, **1936-08-03** (CJS chart table).
  Langford was in the film's cast; *Born to Dance* opened November 27, 1936.
- Then Shep Fields (1936-09-01), Ray Noble/Al Bowlly (1936-09-25), Billie Holiday with Teddy Wilson
  (1936-10-21; CJS and Wikipedia agree). Nothing calls Langford's the first.
- Wikipedia's article is titled "(You'd Be So) Easy to Love".

### 123. This Can't Be Love — `earliest-known`
- **Earliest:** Benny Goodman and His Orchestra (Martha Tilton), **1938-10-13**, Chicago, Victor
  BS-025901 / Victor 26099. CJS and DAHR agree. Les Brown followed on 1938-10-28 (DAHR BS-028341),
  Horace Heidt on 1938-11-02 (CJS).
- No source calls it the first.
- JazzStandards.com dates Artie Shaw's version to a 1939 radio broadcast (Hindsight); CJS gives
  1939-01-18 with Helen Forrest and Buddy Rich. Whether that date is the broadcast is unconfirmed.

### 124. Little Girl Blue — `earliest-known`
- **Earliest:** Paul Whiteman and His Orchestra with Gloria Grafton, **1936-03-10**, Victor
  BS-99445, the B side of Victor 25269 (A side: "My Romance", see #91). DAHR.
- No CJS page. JazzStandards.com quotes Hyland saying Billy Rose kept the songs from being played
  outside the theatre, which fits the lack of 1935 recordings; none was found.

### 125. East of the Sun (and West of the Moon) — `earliest-known`
- **Earliest confirmed:** Glen Gray and the Casa Loma Orchestra, **1935-02-20**, Decca matrix 39376,
  Decca 387 (DAHR). DAHR titles the side "Love and a dime ; East of the sun", which suggests the two
  Bowman songs share one side (a medley?); not confirmed.
- **Conflict:** Wikipedia says "first recorded by Hal Kemp for Brunswick on Dec. 1, 1934".
  JazzStandards.com says Kemp's 1934–36 Brunswick listing has only "Love and a Dime" and "Will Love
  Find a Way?", and that the Kemp claim, though widespread, seems wrong. No discography confirming a
  Kemp recording turned up, so it is not used. **Worth a second look.**
- Tom Coakley (Carl Ravazza), the No. 1 hit, 1935-05-28 (CJS).

### 126. Bye Bye Blackbird — `documented`
- **First:** Sam Lanin's Dance Orchestra (Arthur Hall, vocal), **1926-03**, Plaza matrix 6512
  (DAHR: "approximately" March 1926). Wikipedia: "first recorded by Sam Lanin's Dance Orchestra in
  March 1926".
- **Conflict:** CJS says Bennie Krueger (1926-04-21), Nick Lucas (04-23) and Gene Austin (04-29)
  were the first to record it. The Lanin side is earlier, so Wikipedia + DAHR win; CJS likely
  counted only the major labels.

### 127. If You Could See Me Now — `documented`
- **First:** Sarah Vaughan with Tadd Dameron and His Orchestra (Freddie Webster, trumpet),
  **1946-05-07**, New York, Musicraft 380.
- JazzStandards.com: "Sarah Vaughan's original 1946 recording"; Wikipedia: "Sarah Vaughan's 1946
  original recording was released through Musicraft".
- Day from the [45worlds Musicraft 380 page](https://mail.45worlds.com/78rpm/record/380us) and a
  discography listing (via search snippets); Wikipedia's Vaughan article confirms she began
  recording for Musicraft as a leader in May 1946. **Day is from secondary listings only.**

### 128. Moonglow — `documented`
- **First:** Joe Venuti and His Orchestra, **1933-09-25**, ARC (Melotone M-12831, Banner 32883,
  Perfect 15482). Wikipedia song article: "first recorded by Joe Venuti in 1933"; JazzStandards.com:
  introduced on an ARC/Banner date in September 1933. Day from Wikipedia's Joe Venuti discography.
- Venuti's second version: **1933-10-13**, Victor BS-78189, Bluebird B-5520 (DAHR, Wikipedia).
- Then Cab Calloway (1934-01-22), Benny Goodman (1934-05-14, No. 1), Casa Loma (1934-07-19, first
  with DeLange's lyric per JazzStandards.com), all CJS.

### 129. Blue Skies — `documented`
- **First:** Arthur Fields with the Plaza/ARC house band, **1926-12** (about December 10), Plaza
  matrix 6988 (DAHR, date marked approximate). The Listeners' Club calls it the first recording,
  dated December 10, 1926. Month only because DAHR's day is approximate.
- CJS's earliest is Vaughn De Leath (1927-01-11; DAHR gives OKeh W80296 on 1927-01-12, so use
  1927-01). Irving Kaufman, Columbia 143271, 1927-01-08 (DAHR). Ben Selvin's No. 1 hit,
  1927-01-15 (CJS).

### 130. April in Paris — `earliest-known`
- **Earliest:** Henry King and His Hotel Pierre Orchestra (Joe Sudy), **1933-11-29**, Victor
  BVE-78820, Victor 24478 (DAHR).
- CJS gives 1933-12-01 for both King and Freddy Martin (Elmer Feldkamp). DAHR's matrix date for King
  is used; Martin's date stays CJS-only.
- originals.be lists a 1932 Marian Chase recording as the original, with no label or date found
  anywhere; JazzStandards.com and CJS describe Chase only as singing it in clubs. Not counted.
  **Worth a second look.**

## Pending Spotify match

None of these has a Spotify ID yet. "Spotify album (likely)" is filled only from the
JazzStandards.com recommendations/samples or a Wikipedia album article actually read; otherwise
blank. Sources: CJS = the song's ClassicJazzStandards.com page; JS = JazzStandards.com; WP =
Wikipedia album article. ⚠ = date only partly confirmed.

### 121. Autumn in New York (aim: 8–12)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Richard Himber & Ritz-Carlton Hotel Orch. (**first**) | Joey Nash (voc) | 1934-12-05 | DAHR | Victor (BS-86088) | | 2:40–3:30 | Dance band |
| Jo Stafford | Paul Weston Orch. | 1947-10-31 | CJS | Capitol 78 | | 2:40–3:30 | Vocal pop/jazz |
| Frank Sinatra | Axel Stordahl Orch. | 1947-12-04 | CJS | Columbia 78 | | 3:00–3:40 | Vocal |
| Charlie Parker with Strings | Lou Stein, Bob Haggart, Don Lamond, Joe Lippman (dir) | 1952-01-22 | CJS | Clef/Mercury | *Charlie Parker with Strings: The Master Takes* (JS) | 3:00–3:40 | Bebop with strings |
| Billie Holiday | Charlie Shavers, Flip Phillips, Oscar Peterson, Ray Brown | 1952-04-01 | CJS | Clef | *Lady in Autumn: The Best of the Verve Years* (JS) | 3:30–4:30 | Vocal jazz |
| Modern Jazz Quartet | Milt Jackson, John Lewis, Percy Heath, Kenny Clarke | 1953-06-25 | CJS | Prestige | *Complete Modern Jazz Quartet Prestige & Pablo Recordings* (JS) | 3:30–4:30 | Cool / chamber jazz |
| Bud Powell Trio | George Duvivier, Art Taylor | 1953-08-14 | CJS | Blue Note | *The Amazing Bud Powell, Vol. 2* (JS) | 2:30–4:00 | Bebop piano |
| Shelly Manne & Friends ("The Three") | Shorty Rogers, Jimmy Giuffre | 1954-09-10 | CJS | Contemporary | *The Three and the Two* (JS) | 3:00–5:00 | West Coast |
| Ella Fitzgerald & Louis Armstrong | Oscar Peterson, Herb Ellis, Ray Brown, Louis Bellson | 1957-07-23 | CJS; WP lists July 23 among the album dates | Verve | *Ella and Louis Again* | 5:00–6:30 | Vocal jazz |
| Jimmy Smith Trio | Eddie McFadden, Donald Bailey | 1957-05-08 | CJS | Blue Note | | 4:00–8:00 | Organ / soul jazz |
| Sun Ra Sextet | John Gilmore, Chris Anderson | 1991-11 (day unknown) ⚠ | CJS (JS says 1993) | Rounder | *The Sun Ra Sextet at the Village Vanguard* (JS) | 5:00–10:00 | Avant-garde |

### 122. Easy to Love (aim: 8–12)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Frances Langford (**first**) | Jimmy Dorsey Orch. | 1936-08-03 | CJS | Decca 78 | | 2:40–3:20 | Vocal / dance band |
| Billie Holiday with Teddy Wilson Orch. | Ben Webster, Gene Krupa | 1936-10-21 | CJS, WP | Brunswick 78 | *Lady Day: The Best of Billie Holiday* (JS) | 2:40–3:20 | Swing vocal |
| Maxine Sullivan | Claude Thornhill Orch. | 1937-10-22 | CJS, WP | Vocalion | | 2:40–3:20 | Swing vocal |
| Charlie Parker | Bernie Leighton, Ray Brown, Buddy Rich, Joe Lippman Orch. | 1950-07-05 | CJS (WP: July 1950) | Clef/Mercury | *Charlie Parker with Strings: The Master Takes* | 2:30–3:30 | Bebop with strings |
| Don Byas | Maurice Vander, Jean-Pierre Sasson | 1951-04-19 (Paris) | CJS | French issue | *Jazz in Paris: Laura* (JS) | 3:00–4:00 | Swing tenor |
| Erroll Garner Trio | Wyatt Ruther, Eugene Heard | 1953-03-30 | CJS | Columbia | *This Is Jazz, Vol. 13* (JS) | 2:30–4:00 | Mainstream piano |
| Chet Baker Quartet | Russ Freeman, Leroy Vinnegar, Shelly Manne | 1953-07-30 | CJS | Pacific Jazz | *Chet Baker Quartet Featuring Russ Freeman* (JS) | 3:00–4:30 | West Coast cool |
| Ella Fitzgerald | Paul Smith, Joe Mondragon, Alvin Stoller | 1956-02-07 | CJS; WP (Feb 7–9, 1956) | Verve | *Ella Fitzgerald Sings the Cole Porter Song Book* | 3:00–3:40 | Vocal jazz |
| Don Wilkerson Quartet | Barry Harris, Sam Jones, Billy Higgins | 1960-05-20 | CJS | Riverside | *The Texas Twister* (JS) | 4:00–6:00 | Hard bop |
| Cannonball Adderley Sextet | Nat Adderley, Yusef Lateef, Joe Zawinul | 1963-07-14 (Tokyo) | CJS; WP has tracks 2–3 on July 14 (track no. not checked) ⚠ | Riverside | *Nippon Soul* (JS) | 5:00–8:00 | Hard bop / soul jazz |
| Lee Konitz & Red Mitchell | — | 1974-07-30 | CJS | SteepleChase | *I Concentrate on You* (JS) | 4:00–7:00 | Post-bop duo |

### 123. This Can't Be Love (aim: 8–12)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Benny Goodman Orch. (**first**) | Martha Tilton (voc), Harry James | 1938-10-13 (Chicago) | CJS, DAHR BS-025901 | Victor 26099 | *The Essential Benny Goodman* (JS) | 2:40–3:20 | Swing |
| Artie Shaw Orch. | Helen Forrest (voc), Buddy Rich | 1939-01-18 ⚠ | CJS (JS: 1939 broadcast) | Broadcast (Hindsight) | *King of the Clarinet 1938–39* (JS) | 2:30–3:30 | Swing |
| Erroll Garner Trio | John Simmons, Alvin Stoller | 1949-07 | CJS | Savoy | *Complete Savoy Master Takes* (JS) | 2:30–3:30 | Mainstream piano |
| Red Norvo Trio | Tal Farlow, Charles Mingus | 1951-04-13 | CJS (JS says 1950) ⚠ | Discovery/Savoy | *Modern Red Norvo* (JS) | 2:30–3:30 | Chamber bop |
| Cal Tjader Quintet | Manuel Duran | 1954-09 | CJS | Fantasy | *Mambo with Tjader* (JS) | 2:30–4:00 | Latin jazz |
| Art Tatum–Roy Eldridge Quartet | John Simmons, Alvin Stoller | 1955-03-29 | CJS | Clef | *The Tatum Group Masterpieces, Vol. 2* (JS) | 4:00–7:00 | Mainstream |
| Count Basie Orch. & Joe Williams | Frank Foster, Frank Wess | 1956-05-01 | CJS | Verve | *The Greatest! Count Basie Plays, Joe Williams Sings Standards* (JS) | 2:30–3:30 | Big band vocal |
| Stan Getz & Gerry Mulligan | Lou Levy, Ray Brown, Stan Levey | 1957-10-12 | CJS | Verve | *Getz Meets Mulligan in Hi-Fi* (JS) | 4:00–7:00 | Cool |
| Ella Fitzgerald | Oscar Peterson trio | 1961-02-11 (Berlin, live) | CJS, WP | Verve (1991) | *Ella Returns to Berlin* (JS) | 2:00–3:30 | Vocal jazz |
| Red Holloway w/ Jack McDuff | George Benson | 1964-02-06 | CJS | Prestige | *Brother Red* (JS) | 4:00–7:00 | Soul jazz / organ |
| Diana Krall | John Clayton, Jeff Hamilton | 1992 (day unknown) ⚠ | CJS | Justin Time | *Stepping Out* (JS) | 3:00–5:00 | Contemporary vocal |

### 124. Little Girl Blue (aim: 5–7)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Paul Whiteman Orch., Gloria Grafton (**first**) | | 1936-03-10 | DAHR BS-99445 | Victor 25269 | | 2:40–3:30 | Dance band / show |
| Dave Brubeck Quartet | Paul Desmond | 1954-10-12, 1955-07-23 or 1955-08-09 (track date not found) ⚠ | WP album | Columbia | *Jazz: Red, Hot and Cool* (JS) | ~10:40 | Cool |
| Ella Fitzgerald | Buddy Bregman Orch. | 1956-08 (21–31) ⚠ | WP album | Verve | *Ella Fitzgerald Sings the Rodgers & Hart Song Book* (JS) | 3:00–4:30 | Vocal jazz |
| Nina Simone | | 1957-12 | WP album ("December 1957 session") | Bethlehem | *Little Girl Blue* | 4:00–4:30 | Vocal jazz |
| Jimmy Smith | Kenny Burrell | 1957, session date not found ⚠ | JS | Blue Note | *Standards* (JS) | 4:00–7:00 | Organ / soul jazz |
| Keith Jarrett Trio | Gary Peacock, Jack DeJohnette | 1989-10-07 | WP album | ECM | *Standards in Norway* (JS) | 5:00–9:00 | Contemporary |

### 125. East of the Sun (and West of the Moon) (aim: 8–12)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Casa Loma Orch. (**first**, possibly a medley with "Love and a Dime") | | 1935-02-20 | DAHR 39376 | Decca 387 | | 2:40–3:30 | Dance band |
| Tom Coakley Orch. | Carl Ravazza (voc) | 1935-05-28 | CJS | Victor 78 | | 2:40–3:30 | Dance band |
| Tommy Dorsey Orch. | Frank Sinatra (voc), Bunny Berigan | 1940-04-23 | CJS | Victor | *The Essential Frank Sinatra with the Tommy Dorsey Orchestra* (JS) | 2:40–3:30 | Swing vocal |
| Dizzy Gillespie Orch. | Sarah Vaughan (voc), Georgie Auld | 1944-12-31 | CJS | Continental | *Groovin' with Diz & Co.* (JS) | 2:40–3:20 | Early bebop |
| Lester Young Quintet | Gene DiNovi, Chuck Wayne | 1947-12-29 | CJS (JS says 1946/1947) ⚠ | Aladdin | *The Complete Aladdin Recordings* (JS) | 2:40–3:20 | Swing / bop tenor |
| George Shearing Quintet | Marjorie Hyams, Chuck Wayne | 1949-07-27 | CJS | MGM | *Quintet: 1949* (JS) | 2:30–3:30 | Cool / bop |
| Sarah Vaughan | Miles Davis, Jimmy Jones, Mundell Lowe | 1950-05-19 | CJS | Columbia | *Sarah Vaughan in Hi-Fi* (JS) | 3:00–4:00 | Vocal jazz |
| Zoot Sims Quartet | Harry Biss, Art Blakey | 1951-08-14 | CJS | Prestige | *Quartets* (JS) | 10:00–12:00 | Cool tenor |
| Stan Getz Quintet | Conte Candoli, Lou Levy, Shelly Manne | 1955-08-15 | CJS; WP album (Aug 10–19, 1955) | Norgran | *West Coast Jazz* | 7:00–9:00 | West Coast |
| Charles Lloyd Quartet | Keith Jarrett, Cecil McBee, Jack DeJohnette | 1966-09-08 per CJS; JS says Monterey live ⚠ | CJS | Atlantic | *Forest Flower* (JS) — check the version | 5:00–10:00 | Post-bop |
| Diana Krall | Russell Malone | 1998 (day unknown) ⚠ | CJS | Verve (released 1999-06-08, WP) | *When I Look in Your Eyes* (JS) | 4:00–6:00 | Contemporary vocal |

### 126. Bye Bye Blackbird (aim: 8–12)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Sam Lanin's Dance Orch. (**first**) | Arthur Hall (voc) | 1926-03 (approx.) | DAHR Plaza 6512, WP | Banner / Oriole / Regal | | 2:40–3:20 | Dance band |
| Gene Austin | Dave Franklin (p) | 1926-04-29 | CJS | Victor 78 | | 2:50–3:30 | Crooner |
| Nick Lucas | | 1926-04-23 | CJS | Brunswick 78 | | 2:50–3:30 | Crooner |
| Peggy Lee | Dick Cathcart, Matty Matlock | 1955-05-10 | CJS | Decca (*Pete Kelly's Blues*) | | 2:00–3:30 | Vocal / trad |
| Miles Davis Quintet | John Coltrane, Red Garland, Paul Chambers, Philly Joe Jones | 1956-06-05 | CJS | Columbia | *'Round About Midnight* (JS) | 7:50–8:20 | Hard bop |
| Jimmy Smith Trio | Kenny Burrell, Donald Bailey | 1957-08-25 | CJS | Blue Note | *Standards* (JS) | 4:00–7:00 | Organ / soul jazz |
| Ben Webster & Oscar Peterson | Ray Brown, Ed Thigpen | 1959-11-06 | CJS, WP | Verve | *Ben Webster Meets Oscar Peterson* | 6:00–8:00 | Mainstream |
| Etta Jones | Frank Wess, Richard Wyands, Roy Haynes | 1960-06-21 | CJS | Prestige | *Don't Go to Strangers* (JS) | 3:00–4:30 | Vocal jazz |
| Miles Davis Quintet (live) | Hank Mobley, Wynton Kelly | 1961-04-21 | CJS | Columbia | *In Person Friday and Saturday Nights at the Blackhawk* (JS) | 8:00–11:00 | Hard bop |
| Keith Jarrett Trio | Gary Peacock, Jack DeJohnette | 1991-10-12 | CJS | ECM | (not JS's *At the Deer Head Inn*, which has Paul Motian) | 5:00–10:00 | Contemporary |
| Jacky Terrasson Trio | Ugonna Okegwo, Leon Parker | 1994-06 | CJS | Blue Note | *Jacky Terrasson* (JS) | 4:00–8:00 | Contemporary |

### 127. If You Could See Me Now (aim: 5–7)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Sarah Vaughan w/ Tadd Dameron Orch. (**first**) | Freddie Webster | 1946-05-07 ⚠ (day from secondary listings) | 45worlds, discography snippet | Musicraft 380 | *Ken Burns Jazz: Sarah Vaughan* (JS) | 2:50–3:20 | Vocal / bebop |
| Gil Evans & Ten | Jimmy Cleveland (JS) | 1957-09-27 | WP album (track 6) | Prestige | *Gil Evans & Ten* | 4:10–4:30 | Cool / arranged |
| Chet Baker | | 1958-12-30 | WP album (track 5) | Riverside | *Chet* | 5:00–5:20 | Cool |
| Yusef Lateef | Lonnie Hillyer | 1959-10-16 | WP album (track 7) | New Jazz | *Cry! – Tender* (JS) | 4:40–5:00 | Hard bop |
| Tadd Dameron Orch. | Barbara Winfield (voc) | 1962-02 to 1962-04 ⚠ | WP album | Riverside | *The Magic Touch* (JS) | 3:00–4:30 | Arranged / vocal |
| Bill Evans Trio | Chuck Israels, Paul Motian | 1962-05-17 to 1962-06-02 ⚠ | WP album | Riverside | *Moon Beams* (JS) | 4:20–4:40 | Post-bop piano |
| Wes Montgomery & Wynton Kelly Trio (live) | | 1965-06 (Half Note) ⚠ | WP album | Verve | *Smokin' at the Half Note* (JS) | 6:40–8:30 | Hard bop guitar |

### 128. Moonglow (aim: 8–12)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Joe Venuti Orch. (**first**) | | 1933-09-25 | WP Venuti discography; JS (Sept. 1933) | Melotone M-12831 / Banner 32883 | | 2:40–3:20 | Dance band / hot jazz |
| Joe Venuti Orch. (2nd version) | | 1933-10-13 | DAHR BS-78189 | Bluebird B-5520 | | 2:40–3:20 | Dance band / hot jazz |
| Cab Calloway Orch. | Eddie Barefield | 1934-01-22 | CJS | Brunswick | | 2:40–3:20 | Swing |
| Benny Goodman Orch. | Jack Teagarden, Teddy Wilson | 1934-05-14 | CJS | Columbia | *1931–1935* (JS) | 2:50–3:20 | Swing |
| Ethel Waters w/ Dorsey Brothers Orch. | | 1934-08-20 | CJS | Decca | *Am I Blue?* (JS) | 2:50–3:20 | Vocal |
| Art Tatum | | 1934-08-22 | CJS | Decca | *Classic Early Solos (1934–1937)* (JS) | 2:30–3:10 | Stride / swing piano |
| Duke Ellington Orch. | Johnny Hodges (ss) | 1934-09-12 | CJS | Victor | | 2:50–3:20 | Swing |
| Benny Goodman Quartet | Teddy Wilson, Lionel Hampton, Gene Krupa | 1936-08-21 | CJS | Victor | *The Very Best of Benny Goodman* (JS) | 3:10–3:30 | Swing small group |
| Billie Holiday | Charlie Shavers, Oscar Peterson | 1952-04-01 | CJS | Clef | *Solitude: The Billie Holiday Story, Vol. 2* (JS) | 3:30–4:30 | Vocal jazz |
| Dizzy Gillespie | Junior Mance, Les Spann (fl) | 1959-02-17 | CJS; WP album (Feb 17–20, 1959); JS says 1958 | Verve | *Have Trumpet, Will Excite!* | 6:15–6:35 | Bebop |
| Gene Ammons | Walter Bishop Jr., Ray Barretto | 1961-10-17 | CJS | Prestige | *Up Tight!* (JS) | 4:00–7:00 | Soul jazz |
| Benny Green & Russell Malone | | 2004 (day unknown) ⚠ | CJS | Telarc | *Bluebird* (JS) | 4:00–7:00 | Contemporary duo |

### 129. Blue Skies (aim: 8–12)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Arthur Fields w/ Imperial Dance Orch. (Plaza house band) (**first**) | | 1926-12 (≈ Dec 10) | DAHR Plaza 6988; Listeners' Club | Banner / Oriole / Paramount | | 2:40–3:20 | Dance band vocal |
| Ben Selvin's Knickerbockers | Charles Kaley (voc) | 1927-01-15 | CJS | Columbia 78 | | 2:50–3:20 | Dance band |
| George Olsen and His Music | Bob Borger, Fran Frey, Bob Rice (voc) | 1927-01-19 | CJS | Victor 78 | | 2:50–3:20 | Dance band |
| Benny Goodman Orch. | Bunny Berigan, Gene Krupa | 1935-05-25 | CJS | Victor 25136 (WP) | | 2:50–3:20 | Swing |
| Maxine Sullivan | Claude Thornhill, Frankie Newton | 1937-08-06 | CJS | Vocalion | *Moments Like This* (JS) | 2:40–3:10 | Swing vocal |
| Benny Goodman Orch. (Carnegie Hall, live) | Harry James, Gene Krupa | 1938-01-16 | CJS | Columbia (1950) | *Live at Carnegie Hall 1938 Complete* (JS) | 3:00–3:30 | Swing |
| Tommy Dorsey Orch. | Frank Sinatra (voc), Buddy Rich | 1941-07-15 | CJS | Victor | *All Time Greatest Hits, Vol. 1* (JS) | 3:00–3:40 | Swing vocal |
| Count Basie Orch. | Jimmy Rushing (voc), Illinois Jacquet | 1945-10-09 | CJS | Columbia | | 2:50–3:20 | Swing |
| Art Tatum | | 1949-09-29 | CJS | Capitol | *The Complete Capitol Recordings* (JS) | 2:30–3:30 | Solo piano |
| Ella Fitzgerald | Paul Weston Orch., Harry Edison | 1958-03-18 | CJS; WP album (Mar 13–19, 1958; track added on later reissues) | Verve | *Ella Fitzgerald Sings the Irving Berlin Song Book* | 3:40–3:50 | Vocal jazz |
| Hampton Hawes Trio | Monk Montgomery, Steve Ellington | 1964-02-17 | CJS | Contemporary | *The Green Leaves of Summer* (JS) | 5:00–8:00 | Hard bop piano |
| Cassandra Wilson | Mulgrew Miller, Lonnie Plaxico, Terri Lyne Carrington | 1988-02-05 | CJS; WP (Feb 1988) | JMT | *Blue Skies* (JS) | 4:00–7:00 | Contemporary vocal |

### 130. April in Paris (aim: 8–12)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Henry King Hotel Pierre Orch. (**first**) | Joe Sudy (voc) | 1933-11-29 | DAHR BVE-78820 (CJS: 1933-12-01) | Victor 24478 | | 2:50–3:20 | Hotel dance band |
| Freddy Martin Orch. | Elmer Feldkamp (voc) | 1933-12-01 | CJS | Brunswick/ARC 78 | | 2:50–3:20 | Sweet band |
| Coleman Hawkins Orch. | Howard McGhee, Sir Charles Thompson, Oscar Pettiford | 1945-02-23 | CJS | Capitol | | 2:40–3:20 | Swing / early bop |
| Thelonious Monk Trio | Gene Ramey, Art Blakey | 1947-10-24 | CJS | Blue Note | *The Best of the Blue Note Years* (JS) | 2:40–3:10 | Bebop |
| Coleman Hawkins All Stars | Fats Navarro, J.J. Johnson, Hank Jones, Max Roach | 1947-12-11 | CJS | RCA Victor | *Body & Soul* (JS) | 2:40–3:20 | Bebop |
| Charlie Parker with Strings | Stan Freeman, Ray Brown, Buddy Rich | 1949-11-30 | CJS | Mercury/Clef | *Charlie Parker with Strings: The Master Takes* | 3:00–3:20 | Bebop with strings |
| Sarah Vaughan | Clifford Brown, Paul Quinichette, Herbie Mann | 1954-12 (CJS 12-16, WP 12-18) ⚠ | CJS, WP | EmArcy | *Sarah Vaughan* (with Clifford Brown) (JS) | 5:30–6:30 | Vocal jazz |
| Count Basie Orch. | Thad Jones, Frank Wess, Wild Bill Davis (arr.) | 1955-07-26 | CJS, WP | Clef/Verve | *April in Paris* | 3:50–4:00 | Big band swing |
| Erroll Garner Trio (live) | Eddie Calhoun, Denzil Best | 1955-09-19 | CJS, WP | Columbia | *Concert by the Sea* | 3:00–3:30 | Mainstream piano |
| Thad Jones Quintet | Billy Mitchell, Barry Harris, Max Roach | 1956-07-14 | CJS, WP | Blue Note | *The Magnificent Thad Jones* (JS) | 7:00–8:00 | Hard bop |
| Ella Fitzgerald & Louis Armstrong | Oscar Peterson, Ray Brown, Buddy Rich | 1956-08-16 | CJS, WP | Verve | *Ella and Louis* (JS) | 6:30–6:50 | Vocal jazz |
| Thelonious Monk (solo) | | 1957-04 (CJS 04-12; WP album: April 5 & 16) ⚠ | CJS, WP | Riverside | *Thelonious Himself* (JS) | 3:50–4:00 | Solo piano |
| Kurt Elling | Laurence Hobgood | 1994-07 ⚠ (JS gives 1997, likely release) | CJS | Blue Note | *The Messenger* (JS) | 4:00–7:00 | Contemporary vocal |


## Spotify matching

Done on 2026-11-11 with `tracks:search` (86 query lines, one per candidate with a sourced session date;
rows marked year-only, release-only or unverified were not queried). The first call died with a network
timeout (ETIMEDOUT, not a rate limit or cap) after the Moonglow lines, a second one after Blue Skies/Dorsey;
the lines not yet run (plus two empty results retried with other wording) were run in a third call. No
DAILY CAP or RATE LIMITED message appeared. `tracks:verify 121-130`: 63 recordings, 0 flags.
Spotify album dates are reissue dates and were not used as `recorded`.

### 121. Autumn in New York (8)
Matched: Himber (first; *What a Difference a Day Makes*, 2:55, credits Ritz-Carlton Hotel Orch. + Joey Nash);
Stafford (*Capitol Sings Coast To Coast: Route 66*, 2:40); Sinatra (*The Columbia Years 1943-1952*, "78 rpm
Version", 3:14); Parker (*Charlie Parker With Strings: Complete Master Takes*, 3:29); Holiday (*Lady in Autumn*,
3:54); Bud Powell (*The Amazing Bud Powell, Vol. 2*, 2:56); Manne/Giuffre/Rogers (*The Three & The Two*, 4:29);
Ella & Louis (*Ella and Louis Again*, 5:56).
Left out: MJQ (only compilations of uncertain provenance; one on a combined *Concorde & Django* title);
Jimmy Smith (Spotify album date 1957-02-20 is earlier than the 1957-05-08 session, so it cannot be the same
album); Sun Ra (not queried, date unsure).

### 122. Easy to Love (9)
Matched: Langford (first; *We Call It Jazz! Vol. 28*, credit Langford + Jimmy Dorsey Orch., 2:43); Holiday
(*Complete Billie Holiday on Columbia*, 3:11); Sullivan (*Maxine Sullivan & Her Orchestra*, 1938, 3:03);
Parker (*Complete Master Takes*, 3:29); Byas (*Complete Jazz Series 1951-1952*, track titled "04-19-51", 2:57);
Garner (*This Is Jazz #13*, 2:50); Baker (*Quartet Featuring Russ Freeman*, 3:11); Ella (*Cole Porter Song
Book*, 3:26); Wilkerson (*The Texas Twister*, 4:37).
Not queried: Cannonball Adderley (date only partly confirmed), Konitz/Mitchell.

### 123. This Can't Be Love (7)
Matched: Goodman (first; *The Essential Benny Goodman*, 2:45); Garner (*Complete Savoy Master Takes*, 2:19);
Tjader (*Mambo with Tjader*, Modern Mambo Quintet credit, 3:05; genre "Other" because "Latin jazz" is not in
GENRES and it is the only such recording); Tatum/Eldridge (*Art Tatum & Roy Eldridge Quartet*, 3:52, album
not the one named in the notes, so less certain); Basie/Williams (*The Greatest!!*, 2:33); Getz/Mulligan
(*Getz Meets Mulligan in Hi-Fi*, 8:47, longer than estimated); Ella (*Ella Returns to Berlin*, 4:29).
Left out: Holloway (only *Cookin' Together* found, not *Brother Red*, so the session could not be confirmed).
Not queried: Shaw, Norvo, Krall (date doubts).

### 124. Little Girl Blue (4)
Matched: Whiteman (first; *King of Jazz: Complete A to Z Collection Vol. 24*, 2:59, no singer credited);
Ella (*Rodgers and Hart Song Book*, 3:59, month only); Simone (*Little Girl Blue*, 4:17); Jarrett (*Standards
in Norway*, 6:43).
Left out: Brubeck (*Jazz: Red, Hot and Cool*, 10:39, but the notes give three possible session dates over two
years). Not queried: Jimmy Smith (session date not found).

### 125. East of the Sun (and West of the Moon) (7)
Matched: Dorsey/Sinatra (*Essential Sinatra with the Tommy Dorsey Orchestra*, 3:19); Gillespie/Vaughan
(Naxos *Sarah Vaughan: Interlude 1944-1947*, 2:54); Lester Young (*Complete Aladdin Recordings*, 3:10, year only
because JazzStandards.com says 1946/1947); Shearing (*The Shearing Sound ~ 1949*, 3:08); Vaughan (*Columbia Jazz
Profile*, 3:07; the *In Hi-Fi* album shows a release date before the session); Zoot Sims (*Zoot Sims Quartets*,
11:07); Getz (*West Coast Jazz*, 6:21).
Left out: Casa Loma first recording (two searches, nothing found); Tom Coakley (only a budget compilation, credit
without Ravazza). Not queried: Charles Lloyd, Krall.

### 126. Bye Bye Blackbird (7)
Matched: Gene Austin (*Popular 1920's Jazz Vocals (Recorded 1925-1930)*, track marked "Recorded 1926", 3:08);
Nick Lucas (*The Grandfather of the Jazz Guitar*, 3:01); Peggy Lee (*Songs From Pete Kelly's Blues*, 3:39);
Miles Davis (*'Round About Midnight*, 7:54); Jimmy Smith (*Standards*, 6:11); Webster/Peterson (6:42); Etta
Jones (*Don't Go to Strangers*, 3:14).
Left out: Sam Lanin first recording (Spotify only has Lanin Cameo/other-label tracks; the Plaza session could
not be matched, so the first recording is not on Spotify here); Miles Davis Blackhawk (no matching album hit).
Not queried: Jarrett, Terrasson, Bennie Krueger.

### 127. If You Could See Me Now (3)
Matched: Vaughan (first; *Complete Sarah Vaughan Masters 1944-1952*, 2:51); Chet Baker (*Chet*, mono, 5:19);
Lateef (*Cry! Tender*, 4:47).
Left out: Gil Evans & Ten (no Spotify track found in two searches). Not queried: Dameron/Winfield, Bill Evans,
Wes Montgomery (session dates only approximate).

### 128. Moonglow (7)
Matched: Venuti (first; "78 rpm Version", *Venuti and Lang Columbia and Okeh Sessions Vol. 4*, 2:53, less
certain: Sony catalogue, label not shown); Calloway (*Remastered Collection Vol. 3*, 3:09); Ethel Waters
(*Moonglow (Original Recordings 1934)*, 3:23); Ellington (*Ellington in Order Vol. 6*, 3:04); Holiday
(*Solitude*, 2:59); Gillespie (*Have Trumpet, Will Excite!*, 6:24); Ammons (*Up Tight!*, 5:05).
Left out: Goodman 1934 (only an unissued-take compilation hit), Goodman Quartet 1936 (only alternate takes and
2012 budget compilations), Tatum (hits are 1953 solo masterpieces and unclear compilations). Not queried:
Venuti 2nd version, Benny Green/Malone.

### 129. Blue Skies (5)
Matched: Sullivan (*Moments Like This*, 2:58); Goodman Carnegie Hall (*Live at Carnegie Hall 1938 Complete*,
3:14); Dorsey/Sinatra (*Essential Sinatra with the Tommy Dorsey Orchestra*, 3:15); Tatum (*Complete Capitol
Recordings*, 2:52); Hawes (*The Green Leaves of Summer*, 5:22).
Left out: Arthur Fields first recording, Basie/Rushing, Cassandra Wilson (nothing found); Selvin and Olsen (only
budget compilations with a different credit); Goodman 1935 (lengths 3:36-3:43 do not fit the 78); Ella (two
Ella versions of about 3:45 on Spotify, not clearly the Song Book one).

### 130. April in Paris (6)
Matched: Monk (*Genius of Modern Music Vol. 1*, 3:20); Parker (*April in Paris: The Genius of Charlie Parker
#2*, 3:07); Basie (*April in Paris*, 3:48); Garner (*Concert by the Sea*, 4:55); Thad Jones (*The Magnificent
Thad Jones*, 6:39); Ella & Louis (*Ella and Louis*, 6:33).
Left out: Henry King first recording (nothing found); Freddy Martin (only 1940s-looking 2:58 albums); Coleman
Hawkins 1945 and 1947 (compilations, the credit with Manny Albam points to a later 1950s session). Not queried:
Sarah Vaughan/Brown, Monk solo, Elling (dates only partly confirmed).

## Top-up pass (Nov 2026)

First recordings: checked #121-#130, none replaced. Citations: nothing to change in this batch.

- **#123 This Can't Be Love (+3, now 10):** Red Norvo Trio 1951-04-13 (take 3 master, 2:27; CJS plus FlatFive jazz database, JazzStandards.com's 1950 disagrees), Diana Krall *Stepping Out*
  (1992-10-18/19, 4:30), Ella *Rodgers and Hart Song Book* (Aug 21-31, 1956, 2:57). Holloway *Brother Red*: only *Cookin' Together* found.
- **#124 Little Girl Blue (+4, now 8):** Sinatra *Songs for Young Lovers* (1953-11, 2:51), Sarah Vaughan (1958, 3:51), Anita O'Day (1960-06, 3:00), Johnny Hartman *And I Thought About You* (release March 1959 with `dateIsRelease`, 3:03).
- **#125 East of the Sun (0 added, stays 7):** Krall *When I Look in Your Eyes* matched (4:56) but no recording date or release month was found on a page, so left out; Casa Loma: no result; Coakley: only a compilation medley.
- **#126 Bye Bye Blackbird (+2, now 9):** Keith Jarrett Trio 1991-10-12 (11:11), Jacky Terrasson (1994, June-Aug, 5:21). Left out: Lanin (Encore compilation, cannot tie to the Plaza side), Miles Blackhawk (not found).
- **#127 If You Could See Me Now (+3, now 6):** Tadd Dameron *Magic Touch* (1962, 3:18, vocal version assumed), Bill Evans *Moon Beams* (1962, 4:29), Wes Montgomery/Wynton Kelly (1965-06, 8:23). Gil Evans & Ten: no result.
- **#128 Moonglow (0 added, stays 7):** Green/Malone matched (4:48) but no date source; Tatum hit was a 1953 solo album; Goodman Quartet hit was take 1 (alternate); Goodman 1934: no result.
- **#129 Blue Skies (0 added, stays 5):** only compilations of unclear provenance (Goodman 3:43 comp., Ella bonus track on a Milestones compilation, Wilson Japanese comp.); Fields/Selvin: no result.
- **#130 April in Paris (+3, now 9):** Sarah Vaughan with Clifford Brown (1954-12, 6:18), Monk *Thelonious Himself* (1957-04, 3:53), Freddy Martin (1933-12-01, 2:52, hits collection; doubtful). Hawkins hits did not fit; King: no result.
