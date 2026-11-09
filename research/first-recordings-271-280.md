# Research notes: first recordings and recording dates (#271–#280)

Notes for [`src/data/songs-271-280.ts`](../src/data/songs-271-280.ts). Written in November 2026.

**Status:** Spotify is off limits (account banned), so no track is matched. Every song has
`recordings: []` marked `// TODO pending Spotify match`. Candidates are in
[Pending Spotify match](#pending-spotify-match).

## Method

| Source | Used for |
|---|---|
| JazzStandards.com page text (local dumps) | Song history, credits, "Listen and Compare" and history notes |
| ClassicJazzStandards.com | **No page exists for any tune in this batch** (checked in the alphabetical index) |
| Wikipedia song and album articles | Session dates, track lists, lengths |
| UCSB DAHR, jazzdisco.org, Columbia JDisc, Songbook, Sondheim Guide | Dates for 78-era sides; mostly read via search-result snippets (DAHR direct pages not fetched) |
| SecondHandSongs | Not fetched (bot check); only mentioned in search snippets, not relied on |

Labels: `documented` = a source says explicitly it was first; `earliest-known` = earliest dated one found;
`null` = no reliable first recording could be dated. Dates are session dates, not release dates.

## Per-song findings

### 271. Scrapple from the Apple — `earliest-known`
- **Earliest:** Charlie Parker Quintet (Miles Davis, Duke Jordan, Tommy Potter, Max Roach), **1947-11-04**, New York,
  Dial (JazzStandards.com; Wikipedia's Savoy and Dial sessions article). Nobody states "first recording".
- Wikipedia's version list gives only years for the other versions; days below come from album articles.

### 272. I’ll Be Around — `documented`
- **First:** Cab Calloway and His Orchestra, **1942-02-02**, Chicago, matrix C-4181-1 (jazzdisco.org via search
  snippet), Columbia 36611, reissued Okeh 6717 (1944). Wikipedia: "first recorded by Cab Calloway and his Orchestra in 1942".
- Mills Brothers (Decca 18318, "Paper Doll" on the other side): **1942-02-18** (search snippet quoting Wikipedia's
  Paper Doll article; not re-read). First hit (No. 17).
- Mildred Bailey with Red Norvo's orchestra: 1942, Columbia; exact session date not found.

### 273. The Night Has a Thousand Eyes — `earliest-known` (changed in sweep: was null)
- Several 1947–48 vocal recordings exist (Buddy Clark, Columbia 38263, matrix CO38357; Eddie Heywood Trio, RCA Victor
  20-3012; Vic Damone, Mercury 5170, Aug 1948; Bing Crosby), but only through search snippets and Internet Archive
  listings with publication years, **no session dates**. SecondHandSongs reportedly lists Buddy Clark first, unread.
  So `firstRecording` is null.
- JazzStandards.com calls Horace Silver's 1956 version essentially the first *jazz* recording.
- **Sweep:** now Guy Lombardo and His Royal Canadians, 1947-12-03, earliest-known. Decca matrix 74197, New York, December 3, 1947 (DAHR; issued on Decca 24487 and Brunswick UK 04013), cut ahead of the 1948 film’s release. The DAHR excerpt does not show composer credits, but an unrelated 1940 song of the same title (Mizzy–Taylor, Russ Morgan) is far older, so this late-1947 side is taken to be the Brainin–Bernier film song. The Heywood Trio’s Victor D7VB-2611 (December 8, 1947), credited to Brainin and Bernier, follows five days later. No source calls either the first recording.

### 274. September in the Rain — `earliest-known`
- **Earliest:** Shep Fields and His Rippling Rhythm Orchestra (Bobby Goday), **1937-02-01**, Bluebird B-6825 (one
  source says B-6805) (Songbook; DAHR Goday listing, via snippet).
- Guy Lombardo, Victor, **1937-02-02** (Wikipedia "1937 in music"). James Melton (introducer on film), Decca, 1937-04-20
  (Songbook, single source). Rhythm Wreckers (Muggsy Spanier, cornet), **1937-06-16**.

### 275. Jingle Bells — `earliest-known`
- JazzStandards.com: first recording Edison Male Quartette, 1898; second Hayden Quartet 1902. Wikipedia: first
  recorded 1889 on an Edison cylinder (lost); the 1898 one survives. We use 1898 as the earliest *known/surviving*.
- Chart versions' session dates (Goodman 1935, Miller 1941, Crosby/Andrews 1943) were not found.

### 276. The Shadow of Your Smile — `earliest-known` (changed in sweep: was Wes Montgomery, 1965)
- The soundtrack (Jack Sheldon on trumpet) predates the others but no session date was found. Wes Montgomery's
  *Bumpin'* was cut on March 16 and May 18–20, 1965 (track not matched), which may precede Tony Bennett
  (**1965-09-26**, Wikipedia: "first rendition to become a chart hit"). Used Wes Montgomery with year 1965 only, flagged.
- **Sweep:** now Johnny Mandel (film soundtrack, Robert Armbruster conducting), 1965-04, earliest-known. the Sandpiper soundtrack was recorded at MGM Studios, Hollywood, between April 6 and 29, 1965 (AllMusic), with the theme played over the credits and sung by a chorus at the end. That is earlier than Wes Montgomery’s Verve session of May 18, 1965 (jazzdisco.org, master 65VK335) and Tony Bennett’s of September 26, 1965. No source calls any of them the first recording.

### 277. Good Bait — `earliest-known`
- **Earliest:** Dizzy Gillespie (Don Byas, Trummy Young, Clyde Hart, Oscar Pettiford, drummer Irv Kluger or Shelly
  Manne), **1945-01-09**, Manor (Columbia JDisc; JazzStandards.com says 1945, Manor). Note Wikipedia says only
  "introduced in 1944" (copyright).
- Tadd Dameron/Fats Navarro radio broadcasts: 1948-08-29 and 1948-10-02 (Wikipedia; broadcasts, not studio).

### 278. Thou Swell — `earliest-known`
- **Earliest:** Ben Selvin's Broadway Nitelites (Franklyn Baur), Columbia W144961, **1927-11-07** (DAHR, Syncopated
  Times, via snippet). Show opened 1927-11-03.
- Bix Beiderbecke and His Gang, Okeh 41030, **1928-04-17** (DAHR matrix W400617).
- Lester Young with John Lewis: most sources 1951-01-16; a Discogs entry says July 1950 for that track. Marked partial.

### 279. It’s All Right with Me — `earliest-known`
- **Earliest:** original cast album, Capitol S-452, **1953-05-17** (Sondheim Guide; track listing has Peter Cookson,
  1:56). Show opened May 1953.
- Sinatra film version recorded 1959-08-27 (Wikipedia); Garner Concert by the Sea 1955-09-19.

### 280. Oleo — `documented`
- **First:** Miles Davis with Sonny Rollins, **1954-06-29**, Van Gelder Studio (Wikipedia song article states the first
  version was 1954; album article gives the date).
- Davis's *Relaxin'* version: 1956-10-26. Plaza: 1958-09-09. Evans: 1958-12-15.

## Pending Spotify match

Columns: Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style. ★ = first/earliest row. "partial" = date only partly confirmed.

### 271. Scrapple from the Apple
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| ★ Charlie Parker | Miles Davis, Duke Jordan, Tommy Potter, Max Roach | 1947-11-04 | JazzStandards.com; Wikipedia | Dial 1021 (Discogs) | Complete Dial Sessions / Charlie Parker on Dial | | Bebop |
| Phil Woods with Red Garland | | 1957-07-19 | Wikipedia (Sugan) | Status ST 8304 (1965) | Sugan | | Hard bop |
| Sonny Stitt with Oscar Peterson Trio | Peterson, Ray Brown, Ed Thigpen | 1959-05-18 | Wikipedia | Verve 1959 | Sonny Stitt Sits In with the Oscar Peterson Trio | 4:20 | Bebop/mainstream |
| Dexter Gordon | Bud Powell, Pierre Michelot, Kenny Clarke | 1963-05-23 | Wikipedia (Our Man in Paris) | Blue Note BLP 4146 | Our Man in Paris | ~7:21 | Hard bop |
| Keith Jarrett Trio | Gary Peacock, Jack DeJohnette (Wikipedia credits trio) | 1998-11-14 | Wikipedia (After the Fall) | ECM 2018 | After the Fall | | Contemporary; partial (track listed only in Wikipedia's version list) |
| Gene Ammons | | date not found | | | Live! In Chicago | | Soul jazz/hard bop |

### 272. I’ll Be Around
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| ★ Cab Calloway | the Cabaliers (vocal) | 1942-02-02 | jazzdisco.org; Wikipedia | Columbia 36611 / Okeh 6717 | compilation (Classics 682) | | Swing |
| Mills Brothers | | 1942-02-18 (partial) | Wikipedia via snippet | Decca 18318 | | | Vocal group |
| Mildred Bailey / Red Norvo | Norvo, xylophone | 1942 (day not found) | JazzStandards.com | Columbia | The Incomparable Mildred Bailey | | Swing vocal |
| Frank Sinatra | | 1955 (year per Wikipedia list; day not found) | | Capitol | In the Wee Small Hours | | Vocal jazz |
| Helen Merrill | | 1957 (year per Wikipedia list; day not found) | | | Merrill at Midnight | | Vocal jazz |
| George Shearing | | 1951 (JazzStandards.com; day not found) | | MGM/Verve | Verve Jazz Masters 57 | | Cool/"smooth" |

### 273. The Night Has a Thousand Eyes (no first recording dated)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| Buddy Clark (vocal) | Dick Jones orchestra | 1947–48, day not found | IA listing, snippet | Columbia 38263 | | | Pop vocal; possibly earliest |
| Horace Silver Quintet | Donald Byrd, Hank Mobley, Doug Watkins, Art Taylor | 1956-07-18 | Wikipedia (Silver's Blue) | Epic 1957 | Silver's Blue | 8:56 | Hard bop |
| John Coltrane | McCoy Tyner, Steve Davis, Elvin Jones (not verified) | 1960-10-26 | Wikipedia | Atlantic SD 1419 (1964) | Coltrane's Sound | 6:51 | Modal/post-bop |
| Sonny Rollins | Jim Hall, Bob Cranshaw, Ben Riley | 1962-04-05 | Wikipedia (What's New?) | RCA Victor 1962 | What's New? | 9:08 | Latin/hard bop |
| Paul Desmond with Jim Hall | | 1963 or 1964 (conflicting) | Qobuz/AllMusic snippets | RCA | Complete RCA Victor Recordings | | Cool; partial |

### 274. September in the Rain
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| ★ Shep Fields | Bobby Goday, vocal | 1937-02-01 | Songbook; DAHR snippet | Bluebird B-6825 | | | Dance band |
| Guy Lombardo | | 1937-02-02 | Wikipedia | Victor 25526 | | | Dance band |
| Rhythm Wreckers | Pauline Byron, Muggsy Spanier | 1937-06-16 | Songbook snippet | Vocalion | | | Early jazz |
| Muggsy Spanier Ragtimers | | 1944-04 (day uncertain, 22 or 26) | Discogs, Syncopated Times | Commodore C 1517 | Masters of Classic Jazz: The Trumpet | | Dixieland |
| Don Byas | | 1946-05-17 (partial; personnel doubtful) | jazzdisco.org snippet | Savoy 621 | Savoy Jam Party | | Bebop |
| George Shearing Quintet | | 1949-02-17 | Discogs; Verve notes | MGM 10426 | The Definitive George Shearing | | Cool |
| Red Garland Trio | | 1956-08-17 | Wikipedia | Prestige | A Garland of Red | 4:48 | Hard bop |
| Frank Sinatra | | 1960-08/09 (track day not found) | Wikipedia | Capitol | Sinatra's Swingin' Session!!! | | Vocal |

### 275. Jingle Bells
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| ★ Edison Male Quartette | | 1898 | JazzStandards.com | Edison cylinder | unlikely on Spotify | | Early |
| Benny Goodman | Bunny Berigan | 1935 (day not found) | JazzStandards.com | Victor | The Birth of Swing | | Swing |
| Fats Waller | | 1936 (day not found) | JazzStandards.com | Victor ("Swingin’ Them Jingle Bells") | Santa Swings | | Swing |
| Benny Carter | London pick-up group | 1936 (day not found) | JazzStandards.com | | A Vintage Jazz Christmas | | Swing |
| Glenn Miller | Tex Beneke, Modernaires | 1941 (day not found) | Wikipedia | Bluebird 11353 | | | Big band |
| Bing Crosby and Andrews Sisters | | 1943 (day not found) | Wikipedia | Decca 23281 | | | Vocal |
| Frank Sinatra | | date not found | | | A Jolly Christmas | | Vocal |

### 276. The Shadow of Your Smile (no first dated)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| Wes Montgomery | Don Sebesky arrangements | 1965-03-16 or 1965-05-18/20 (partial) | Wikipedia (Bumpin') | Verve | Bumpin' | 2:15 | Soul jazz/pop |
| Tony Bennett | Jimmy Rowles, Mandel | 1965-09-26 | Wikipedia | Columbia single | The Movie Song Album | 3:34 | Vocal |
| Astrud Gilberto | Don Sebesky, Claus Ogerman, João Donato | between 1964-10-21 and 1965-02-04 (album range; implausible for this song, partial) | Wikipedia | Verve | The Shadow of Your Smile | 2:31 | Bossa nova |
| Oscar Peterson Trio | | 1965-12-03 or 1966-05-04 (partial) | Wikipedia (Blues Etude) | MPS | Blues Etude | 4:39 | Mainstream |
| Modern Jazz Quartet | Milt Jackson, John Lewis | 1967-03-16/17 | Wikipedia | Atlantic | Live at the Lighthouse | 5:32 | Third stream/cool |
| Blossom Dearie, Ella Fitzgerald, Johnny Hartman | | not researched | | | listed by JazzStandards.com | | Vocal jazz |

### 277. Good Bait
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| ★ Dizzy Gillespie | Don Byas, Trummy Young, Clyde Hart, Oscar Pettiford | 1945-01-09 | Columbia JDisc | Manor | Complete 1945 collections | | Bebop |
| Dizzy Gillespie big band | | 1947-12 (day not found) | JazzStandards.com | RCA Victor | The Complete RCA Victor Recordings | 2:46 | Bop big band |
| Tadd Dameron with Fats Navarro | Allen Eager | 1948-08-29 (broadcast) | Wikipedia | | Fats Navarro Featured with the Tadd Dameron Band | | Bebop |
| Nina Simone | | 1957 (late; day not found) | Wikipedia | Bethlehem | Little Girl Blue | | Vocal/piano |
| John Coltrane | Red Garland, Paul Chambers, Art Taylor | 1958-02-07 | Wikipedia | Prestige | Soultrane | 12:08 | Hard bop |
| Don Patterson / Sonny Stitt | | 1969 (year per Wikipedia; day not found) | | Prestige | Brothers-4 | | Soul jazz |

### 278. Thou Swell
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| ★ Ben Selvin / Franklyn Baur | | 1927-11-07 | DAHR; Syncopated Times | Columbia | compilation | | Dance band |
| Bix Beiderbecke and His Gang | | 1928-04-17 | DAHR | Okeh 41030 | The Genius of Bix Beiderbecke | | Early jazz |
| Lester Young | John Lewis, Gene Ramey, Jo Jones | 1951-01-16 (partial) | Jazz Journal snippet | Verve/Clef | Lester Swings | | Mainstream |
| Ella Fitzgerald | Buddy Bregman | 1956-08-21/31 (album range) | Wikipedia | Verve | Ella Fitzgerald Sings the Rodgers and Hart Song Book | | Vocal jazz |
| Blossom Dearie | | 1957 (year per Wikipedia; day not found) | | Verve | Blossom Dearie | | Vocal jazz |

### 279. It’s All Right with Me
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| ★ Original cast (Peter Cookson) | Milton Rosenstock | 1953-05-17 | Sondheim Guide | Capitol S-452 | Can-Can (Original Broadway Cast) | 1:56 | Show |
| Erroll Garner | Denzil Best | 1955-09-19 | Wikipedia | Columbia | Concert by the Sea | 3:40 | Mainstream |
| Ella Fitzgerald | | 1956-02/03 (album sessions Feb 7–9, Mar 27) | Wikipedia | Verve | Ella Fitzgerald Sings the Cole Porter Song Book | 3:07 | Vocal |
| Frank Sinatra | Nelson Riddle | 1959-08-27 | Wikipedia | Capitol | Can-Can soundtrack | 4:12 | Vocal |
| Art Farmer–Benny Golson Jazztet | | 1960-02 (Feb 6, 9, 10) | Wikipedia | Argo | Meet the Jazztet | 3:53 | Hard bop |

### 280. Oleo
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| ★ Miles Davis | Sonny Rollins, Horace Silver, Percy Heath, Kenny Clarke | 1954-06-29 | Wikipedia | Prestige 7014 | Miles Davis with Sonny Rollins / Bags' Groove | 5:14 | Hard bop |
| Miles Davis Quintet | Coltrane, Red Garland, Paul Chambers, Philly Joe Jones (not verified) | 1956-10-26 | Wikipedia | Prestige | Relaxin' | 6:18 | Hard bop |
| Miles Davis Sextet (live) | Coltrane, Adderley, Evans | 1958-09-09 | Wikipedia | Columbia (1973) | Jazz at the Plaza | 10:39 | Hard bop |
| Bill Evans Trio | | 1958-12-15 | Wikipedia | Riverside | Everybody Digs Bill Evans | 4:04 | Piano trio |
| Sonny Rollins | Don Cherry, Bob Cranshaw, Billy Higgins | 1962-07-27 to 30 (track night not found) | Wikipedia | RCA | Our Man in Jazz | 25:26 | Free/post-bop |
| Joe Pass | | 1978-11-19 | Wikipedia | Pablo | Chops | 5:07 | Guitar |
| Keith Jarrett | | 2001-07-22 | Wikipedia | ECM | My Foolish Heart | 6:37 | Contemporary |
