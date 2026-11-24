# Research notes: first recordings and recording dates, tunes #81–#90

These notes record how Swingster decides, for each tune in this batch, which recording was the
**first**, and how the recording dates in [`src/data/songs-081-090.ts`](../src/data/songs-081-090.ts)
were chosen. They were written in November 2026.

## Method

Same method, sources and rules as [`first-recordings-001-020.md`](first-recordings-001-020.md):
JazzStandards.com song pages for history and recommendations; ClassicJazzStandards.com (CJS) for dated
recording lists; the UCSB Discography of American Historical Recordings (DAHR) for 78-rpm sessions;
Wikipedia album articles where CJS is silent. Certainty labels: `documented` when a source says this is
the first (or "introduced" it on record); `earliest-known` otherwise. Dates are session dates; Spotify
release dates are never used.

**Spotify rate limit.** The Spotify search API returned `RATE LIMITED` (retry-after about 82,000 s,
~23 hours) partway through song #83. Only tracks matched before the ban are in the data file. Every other
researched version is listed under **Pending Spotify match** at the end, with what is needed to match
it. CJS has **no page for Just Friends** (the slug `just-friends` returns 404).

## Per-song findings

### 81. Pennies from Heaven — `earliest-known`
- **Earliest:** Eddy Duchin and His Orchestra (Lew Sherwood, vocal), **1936-07-21**, Victor matrix
  PBS-97624, Hollywood. CJS and DAHR ([matrix](https://adp.library.ucsb.edu/index.php/matrix/refer/200022410),
  [date](https://adp.library.ucsb.edu/index.php/date/browse/1936-07-21)) agree.
- Bing Crosby (Georgie Stoll Orch.) followed on **1936-07-24** (DAHR, Decca matrix DLA 463, Decca 947:
  [matrix](https://adp.library.ucsb.edu/index.php/matrix/refer/2000266886)). **Conflict:** CJS gives
  Crosby's date as 1936.08.17, which is the date of the Decca 12-inch *Pennies from Heaven Medley* with
  Frances Langford and Louis Armstrong; DAHR's matrix record wins for the single.
- No source calls any recording the first, hence `earliest-known`.
- Spotify: Duchin `7JXgJtdmuIQpVyCWKwwN3K` (2:59, credits Lew Sherwood; Duchin recorded the song only
  once in 1936). Holiday/Wilson `7uqRn5RSVz7YEfTjd3hfRP` (3:14; the Columbia box also has a "Take 1",
  same session). Basie/Rushing `5kdSSB0JnCxMyMjr68t174` (3:02, Decca session). Other matches are on the
  original albums named in the data.
- Not included: Al Haig Sextet 1949-05-12 (`44RnWb6Q4Rvdz03hYR6Puy`, 3:20) because Spotify also credits
  Wardell Gray, who is not on that session; Dinah Washington 1953-06-17 (`3nFv8f3s1FvzWc6UFMFekC`, 2:19,
  *Complete on Mercury Vol. 3*) to keep the count at 12; Grappelli 1966 (no confident match).

### 82. I Didn't Know What Time It Was — `earliest-known` (changed in review: "introduced" is not an explicit first-recording claim)
- **First:** Benny Goodman and His Orchestra (Louise Tobin, vocal), **1939-09-13**, Columbia.
- JazzStandards.com: Goodman "introduced" it on Columbia on September 13, 1939; CJS gives the same
  date and says it was recorded before the show opened (October 18, 1939).
- Spotify: `0CFD1bQ7ErCL3e4G1HZspy` (3:18, *Jazz in the Charts Vol. 51*, a chart-hits series, so the
  issued master). An alternate take (3:21) is on *The Different Version Vol. 1* and was not used.
- Jimmy Dorsey (Bob Eberly) 1939-10-20: `6uPY75aCkzuki36cqpuI6F` (3:18). The 2:07 Dorsey tracks are a
  later remake and were rejected.
- George Shearing Quintet 1949-06-28 (CJS): `30tWRoOqPuJ6sSzJ0Y2fEp`, 3:17, on *Verve Jazz Masters 57*
  (Verve owns the MGM-era quintet masters). Moderate confidence: the date rests on CJS alone.
- Charlie Parker with Strings, 1949-11-30 (CJS; [Wikipedia](https://en.wikipedia.org/wiki/Charlie_Parker_with_Strings)).
- Jazz Giants '56 omitted: CJS says 1956-02-12, other sources say January 1956.
- Cassandra Wilson (*Blue Skies*, 1988) omitted: the only Spotify hit is on a Rodgers and Hart
  compilation, not confirmed as the *Blue Skies* take.

### 83. Memories of You — `documented`
- **First:** Ethel Waters with Ben Selvin's orchestra, **1930-08-29**, New York, Columbia matrix
  W150748, issued on Columbia 2288-D ([DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/2000040294)).
- JazzStandards.com says Waters "was the first to record it". Her session preceded the Blackbirds of
  1930 opening (October 22, 1930, per CJS; JazzStandards.com's March 1929 date is wrong for this revue).
- Spotify: `0FcTDYZCjoybM94UIgVG9d`, titled "Memories Of You (08-29-30)", 3:19: the date is in the
  title.
- Louis Armstrong 1930-10-16 (CJS): `1aFJi8bDj0yGnUrx4Jh3G7`, 3:10, credited to "Louis Armstrong & His
  Sebastian New Cotton Club Orchestra". Lionel Hampton 1939-06-13: `51oWfO6vlyOcngbUDsvfDw` on *The
  Complete Victor Lionel Hampton Sessions*.
- Ink Spots 1939-10-03 left pending: two Spotify tracks differ in length (2:56 vs 3:01), and the group
  re-recorded its hits later.

### 84. It Don't Mean a Thing (If It Ain't Got That Swing) — `documented`
- **First:** Duke Ellington and His Famous Orchestra (Ivie Anderson), **1932-02-02**, Brunswick.
- CJS says Ellington and Anderson recorded it "for the first time" on that date.
- **Conflict:** JazzStandards.com's recommendation list labels the Ellington original "1934", while its
  text says February 1932. CJS's dated 1932 session is used.

### 85. Just Friends — `earliest-known` (changed in review: "introduced" is not an explicit first-recording claim)
- **First:** Red McKenzie and His Orchestra, **1931-10-15**, New York, Columbia matrix W151844 (takes 2
  and 3 issued on Columbia 2556-D, coupled with "Time on My Hands")
  ([DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/2000041340)).
- JazzStandards.com and [Wikipedia](https://en.wikipedia.org/wiki/Just_Friends_(1931_song)) both say
  McKenzie introduced it in October 1931.
- Russ Columbo's hit: Victor matrix BRC-71218, **1932-01-12**
  ([DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/800037169)), not 1931.

### 86. They Can't Take That Away from Me — `earliest-known`
- **Earliest:** Ozzie Nelson and His Orchestra (Ozzie Nelson, vocal), **1937-03-12**, Victor matrix
  BS-06634, issued on Bluebird B-6873 ([DAHR date listing](https://adp.library.ucsb.edu/index.php/date/browse/1937-03-12);
  CJS agrees).
- Fred Astaire with Johnny Green's orchestra followed on **1937-03-14** (CJS, Wikipedia; Brunswick 7855).
  Billie Holiday on 1937-04-01. No source calls any of these the first.

### 87. Star Eyes — `earliest-known`
- **Earliest:** Jimmy Dorsey and His Orchestra (Bob Eberly, Kitty Kallen), **1943-10-07**, Decca (CJS).
- JazzStandards.com says Helen O'Connell left the band before the record was made, so Kallen replaced
  her. It describes the Dorsey record as the version that charted, not explicitly as the first recording.
  The *I Dood It* soundtrack was not issued at the time.
- Charlie Parker: CJS lists two Parker versions, a March 1950 quartet (Hank Jones, Ray Brown, Buddy Rich)
  and the 1951-01-17 quintet with Miles Davis. JazzStandards.com credits the 1951 Verve recording with
  making it a standard.

### 88. A Foggy Day — `earliest-known`
- **Earliest:** Fred Astaire with Ray Noble and His Orchestra, **1937-10-17**, Los Angeles, Brunswick
  matrix LA 1465-A, Brunswick 7982. CJS and MusicBrainz
  ([recording](https://musicbrainz.org/recording/612b5179-836f-4632-8ccb-362c2c1f6e4f)) agree.
  Not found on DAHR.
- Bob Crosby (Kay Weber) followed on 1937-11-05 (CJS).

### 89. Alone Together — `earliest-known`
- **Earliest:** Leo Reisman and His Orchestra (Frank Luther, vocal), **1932-09-06** (CJS), nine days
  before *Flying Colors* opened.
- JazzStandards.com: Artie Shaw (1939-01-31, CJS) was the first *jazz* musician to record it. It dates
  Shaw's strings remake 1940; CJS gives 1941-01-23.

### 90. Just You, Just Me — `documented`
- **First:** Cliff Edwards, **1929-06-14**, Columbia (CJS). JazzStandards.com explicitly names Edwards
  as the first recording; CJS gives the date.

## Verifier exceptions

- `pennies-from-heaven--jj-johnson-1955`: Spotify dates the album *The Eminent J.J. Johnson, Vol. 2*
  1954-01-01. That is the date of the original 10-inch volume; this June 6, 1955 track was added on the
  12-inch Vol. 2 LP. The session date is from CJS.

## Pending Spotify match

Dates are from CJS unless another source is given. "Spotify album" is where the track most likely
appears. "Length" is the expected track length.

### 81. Pennies from Heaven
| Performer | Personnel | Session | Original release | Likely Spotify album | Length |
|---|---|---|---|---|---|
| Bing Crosby with Georgie Stoll's orchestra | — | 1936-07-24, Los Angeles ([DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/2000266886)) | Decca 947 | *The Decca Singles*, Crosby Decca compilations (avoid the 4:18–4:25 *Medley* and the 3:31 *So Rare* radio take) | 3:00–3:15 (Wikipedia: 3:08) |

### 83. Memories of You
| Performer | Personnel | Session | Original release | Likely Spotify album | Length |
|---|---|---|---|---|---|
| Benny Goodman Sextet | Lionel Hampton, Fletcher Henderson, Charlie Christian, Artie Bernstein, Nick Fatool | 1939-11-22 | Columbia 78 | Goodman/Christian Columbia sets (*The Genius of the Electric Guitar*, *Charlie Christian Selected Favorites Vol. 6* `5DtOOVKuIa8ccfQ5QugHii`, 3:11; reject "[broadcast]") | 3:05–3:20 |
| The Ink Spots | Bill Kenny, Hoppy Jones, Charlie Fuqua, Deek Watson | 1939-10-03 | Decca 78 | *The Anthology* (MCA) `4hQz8039EjNsKvsNPQZzdW` 2:56. Check that it is not a remake. | 2:50–3:05 |
| Zoot Sims Quartet | John Lewis, Curly Russell, Don Lamond | 1950-09-16 | Prestige 78; *Quartets* (OJC) | *Zoot Sims Quartets* | 2:45–3:30 |
| Thelonious Monk (solo) | — | 1956-03-17 | *The Unique Thelonious Monk* (Riverside) | same | 2:40–3:10 |
| Art Tatum–Buddy DeFranco Quartet | Red Callender, Bill Douglas | 1956-02-06 | *The Tatum Group Masterpieces Vol. 7* (Pablo) | same | 4–6 min |
| Ray Brown | Russ Garcia orchestra | 1960-08-31 | *Jazz Cello* (Verve) | same | 2:30–4:00 |
| Charles Mingus (solo piano) | — | CJS 1963-06-30 (not cross-checked; I recall July 30, 1963, but haven't verified it. Check the album's Wikipedia page before using a day) | *Mingus Plays Piano* (Impulse!) | same | 3–5 min |
| Jaki Byard & Roland Kirk | Richard Davis, Alan Dawson | 1968-09-17 | *The Jaki Byard Experience* (Prestige) | same | 4–7 min |
| Shirley Horn | Buck Hill, Charles Ables, Steve Williams | 1988-11-16 | *Close Enough for Love* (Verve) | same | 4–7 min |

### 84. It Don't Mean a Thing
| Performer | Personnel | Session | Original release | Likely Spotify album | Length |
|---|---|---|---|---|---|
| Duke Ellington and His Famous Orchestra (FIRST) | Ivie Anderson; Cootie Williams, Joe Nanton, Johnny Hodges, Barney Bigard, Harry Carney | 1932-02-02 | Brunswick 78 | *Ken Burns Jazz: Duke Ellington*, Ellington Brunswick/Columbia sets | 3:00–3:15 |
| The Mills Brothers | Herbert, Harry, Donald, John Mills | 1932-07-01 | Brunswick 78 | Mills Brothers early compilations (not later Decca remakes) | 2:40–3:10 |
| The Boswell Sisters | Bunny Berigan, Tommy and Jimmy Dorsey; Victor Young, director | 1932-11-22 | Brunswick 78 | Boswell Sisters collections | 2:40–3:10 |
| Stéphane Grappelli & His Hot Four | Django Reinhardt, Joseph Reinhardt, Pierre Ferret, Tony Rovira | 1935-10-21 | Ultraphone/Decca 78 | Django/Quintette du Hot Club 1935 sets | 2:30–3:10 |
| Dizzy Gillespie–Stan Getz Sextet | Oscar Peterson, Herb Ellis, Ray Brown, Max Roach | 1953-12-09 | *Diz and Getz* (Norgran) | *Diz and Getz* | 5–8 min |
| Thelonious Monk Trio | Oscar Pettiford, Kenny Clarke | 1955-07-21 | *Thelonious Monk Plays Duke Ellington* (Riverside) | same | 4–5 min |
| Annie Ross with Gerry Mulligan | Chet Baker, Henry Grimes, Dave Bailey | 1957-12-11 | *Annie Ross Sings a Song with Mulligan!* (World Pacific) | same | 2–4 min |
| Modern Jazz Quartet | Milt Jackson, John Lewis, Percy Heath, Connie Kay | 1959-12-21 (CJS prints "195912.21") | *Pyramid* (Atlantic) | same | 4–7 min |
| Duke Ellington & Louis Armstrong | Trummy Young, Barney Bigard, Mort Herbert, Danny Barcelona | 1961-04-03 | *The Great Reunion* / *Together for the First Time* (Roulette) | *The Great Summit* | 3–5 min |
| Joe Williams with Thad Jones/Mel Lewis | Thad Jones–Mel Lewis Orchestra | 1966-09-30 | *Presenting Joe Williams and Thad Jones/Mel Lewis* (Solid State) | same | 2:30–5 min |
| Clark Terry & Red Mitchell | — | 1986-01-28 | *To Duke and Basie* (Enja) | same | 3–7 min |

### 85. Just Friends
| Performer | Personnel | Session | Original release | Likely Spotify album | Length |
|---|---|---|---|---|---|
| Red McKenzie and His Orchestra (FIRST) | — | 1931-10-15 ([DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/2000041340)) | Columbia 2556-D | Red McKenzie / Mound City Blue Blowers compilations | 2:50–3:20 |
| Russ Columbo | Leonard Joy's orchestra | 1932-01-12 ([DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/800037169)) | Victor 78 (later Bluebird B-10859) | Russ Columbo compilations | 2:50–3:20 |
| Charlie Parker with Strings | Stan Freeman, Ray Brown, Buddy Rich; Jimmy Carroll | 1949-11-30 ([Wikipedia](https://en.wikipedia.org/wiki/Charlie_Parker_with_Strings)) | Mercury/Clef 11036 | *Charlie Parker with Strings: Complete Master Takes* | 3:20–3:35 |
| Chet Baker (vocal) | Russ Freeman, Carson Smith, Bob Neel | 1955-03-07 ([Wikipedia](https://en.wikipedia.org/wiki/Chet_Baker_Sings_and_Plays)) | *Chet Baker Sings and Plays* (Pacific Jazz) | same; also *The Best of Chet Baker Sings* | 2:40–2:50 |
| Cecil Taylor Quintet with John Coltrane | Kenny Dorham, Chuck Israels, Louis Hayes | 1958-10-13 ([Wikipedia](https://en.wikipedia.org/wiki/Coltrane_Time)) | *Stereo Drive* / *Hard Driving Jazz* (United Artists); reissued as *Coltrane Time* | *Coltrane Time* | 6:10–6:25 |
| Sonny Rollins & Coleman Hawkins | Paul Bley, Henry Grimes, Roy McCurdy | 1963-07 (15th or 18th; the track's day is not given) ([Wikipedia](https://en.wikipedia.org/wiki/Sonny_Meets_Hawk!)) | *Sonny Meets Hawk!* (RCA Victor) | same | 4:35–4:45 |
| Pat Martino | Trudy Pitts (organ), Danny Turner, Mitch Fine, Vance Anderson, Abdu Johnson | 1967-05-01, Van Gelder Studio | *El Hombre* (Prestige) | same | 4–7 min |
| Lee Konitz | Martial Solal, Dave Holland, Jack DeJohnette | 1974-09-30 ([Wikipedia](https://en.wikipedia.org/wiki/Satori_(Lee_Konitz_album))) | *Satori* (Milestone) | same | 6:55–7:10 |

### 86. They Can't Take That Away from Me
| Performer | Personnel | Session | Original release | Likely Spotify album | Length |
|---|---|---|---|---|---|
| Ozzie Nelson and His Orchestra (EARLIEST) | Ozzie Nelson, vocal | 1937-03-12 ([DAHR](https://adp.library.ucsb.edu/index.php/date/browse/1937-03-12)) | Bluebird B-6873 | Ozzie Nelson compilations | 2:40–3:15 |
| Fred Astaire with Johnny Green's orchestra | — | 1937-03-14 (CJS; [Wikipedia](https://en.wikipedia.org/wiki/They_Can't_Take_That_Away_from_Me)) | Brunswick 7855 | Astaire 1930s compilations (not the 1952 *Astaire Story* remake) | 2:50–3:20 |
| Billie Holiday & Her Orchestra | Teddy Wilson, Buster Bailey, Eddie Tompkins, John Kirby | 1937-04-01 | Vocalion 78 | *Lady Day: Complete Columbia* sets | 2:50–3:10 |
| Charlie Parker with strings | Bernie Leighton, Ray Brown, Buddy Rich; Joe Lippman | 1950-07-05 | Mercury/Clef | *Charlie Parker with Strings: Complete Master Takes* | 3:00–3:30 |
| Frank Sinatra | Nelson Riddle orchestra | 1953-11-05 | *Songs for Young Lovers* (Capitol) | same | 1:55–2:10 |
| Sarah Vaughan | John Malachi, Joe Benjamin, Roy Haynes | 1954-04-02 | *Swingin' Easy* (EmArcy) | same | 2:30–3:30 |
| Erroll Garner Trio | Eddie Calhoun, Denzil Best | 1955-09-19, Carmel | *Concert by the Sea* (Columbia) | same | 5–6 min |
| Ella Fitzgerald & Louis Armstrong | Oscar Peterson, Herb Ellis, Ray Brown, Buddy Rich | 1956-08-16 | *Ella and Louis* (Verve) | same | 4:30–4:45 |
| Joe Pass (solo guitar) | — | 1979-02-17 | Pablo (check album; JazzStandards.com lists *Blues for Fred*, 1988, which is a different session) | — | 3–5 min |

### 87. Star Eyes
| Performer | Personnel | Session | Original release | Likely Spotify album | Length |
|---|---|---|---|---|---|
| Jimmy Dorsey and His Orchestra (EARLIEST) | Bob Eberly, Kitty Kallen | 1943-10-07 | Decca 78 | *Jimmy Dorsey Hits Collection* type sets | 2:50–3:15 |
| Charlie Parker Quintet | Miles Davis, Walter Bishop Jr., Teddy Kotick, Max Roach | 1951-01-17 | Mercury/Clef | *Swedish Schnapps* / *The Genius of Charlie Parker* (Verve) | 3:30–3:40 |
| Art Pepper | Red Garland, Paul Chambers, Philly Joe Jones | 1957-01-19 | *Art Pepper Meets the Rhythm Section* (Contemporary) | same | 5:10–5:20 |
| Barry Harris Trio | Sam Jones, Louis Hayes | 1960-05-15, live | *At the Jazz Workshop* (Riverside) | same | 4–6 min |
| Anita O'Day | Joe Masters, Larry Woods, John Poole | 1958-04-27 | *Anita O'Day Sings the Winners* (Verve) | same | 2:30–3:30 |
| Milt Jackson Orchestra | Clark Terry, James Moody, Hank Jones; Ernie Wilkins | 1962-07-05 | *Big Bags* (Riverside) | same | 3–5 min |
| Dexter Gordon | Wynton Kelly, Sam Jones, Roy Brooks | 1970-08-27 | *The Jumpin' Blues* (Prestige) | same | 6–8 min |
| Cal Tjader Sextet | Roger Glenn, Mark Levine, Poncho Sanchez | 1979-07 | *La Onda Va Bien* (Concord Picante) | same | 4–7 min |
| Roy Hargrove / Christian McBride / Stephen Scott | — | 1995-04-14 | *Parker's Mood* (Verve) | same | 3–6 min |

### 88. A Foggy Day
| Performer | Personnel | Session | Original release | Likely Spotify album | Length |
|---|---|---|---|---|---|
| Fred Astaire with Ray Noble (EARLIEST) | — | 1937-10-17, LA ([MusicBrainz](https://musicbrainz.org/recording/612b5179-836f-4632-8ccb-362c2c1f6e4f)) | Brunswick 7982 | Astaire 1930s compilations | 2:50–3:20 |
| Bob Crosby Orchestra | Kay Weber; Yank Lawson, Eddie Miller, Bob Zurke, Bob Haggart, Ray Bauduc | 1937-11-05 | Decca 78 | Bob Crosby Decca compilations | 2:40–3:10 |
| Artie Shaw Orchestra | Roy Eldridge, Dodo Marmarosa, Barney Kessel | 1945-06-08 | Victor 78 | Shaw 1945 compilations | 2:50–3:30 |
| Ahmad Jamal Trio | Ray Crawford, Israel Crosby | 1955-03-23 | *Chamber Music of the New Jazz* (Parrot/Argo) | same | 2:30–4 min |
| Charles Mingus | Jackie McLean, J.R. Monterose, Mal Waldron, Willie Jones | 1956-01-30 | *Pithecanthropus Erectus* (Atlantic) | same | 7:40–7:55 |
| Ella Fitzgerald & Louis Armstrong | Oscar Peterson, Herb Ellis, Ray Brown, Buddy Rich | 1956-08-16 | *Ella and Louis* (Verve) | same | 4:30–4:40 |
| Red Garland Trio | Paul Chambers, Art Taylor | 1956-08-17 | *A Garland of Red* (Prestige) | same | 4–5 min |
| Billie Holiday | Harry Edison, Ben Webster, Jimmy Rowles, Barney Kessel | 1957-01-03 | Verve (*All or Nothing at All*) | same | 4–5 min |
| Lou Donaldson Quartet | Baby Face Willette, Grant Green, Dave Bailey | 1961-01-23 | *Here 'Tis* (Blue Note) | same | 6–8 min |
| Wynton Marsalis Quartet | Marcus Roberts, Bob Hurst, Jeff "Tain" Watts | 1986-09-24 | *Marsalis Standard Time Vol. 1* (Columbia) | same | 4–6 min |
| Biréli Lagrène Quartet | Maurice Vander, Chris Minh Doky, André Ceccarelli | 1997-06-09 | *Blue Eyes* (Dreyfus) | same | 3–6 min |

### 89. Alone Together
| Performer | Personnel | Session | Original release | Likely Spotify album | Length |
|---|---|---|---|---|---|
| Leo Reisman Orchestra (EARLIEST) | Frank Luther, vocal | 1932-09-06 | Victor 78 | Reisman compilations | 2:50–3:20 |
| Artie Shaw Orchestra | Buddy Rich, Georgie Auld, Tony Pastor | 1939-01-31 | Bluebird 78 | Shaw Bluebird compilations | 2:50–3:20 |
| Dizzy Gillespie with Johnny Richards Orchestra | strings, Carlos Vidal Bolado | 1950-11-01 | Discovery; *Dizzy Gillespie Story* (Savoy) | same | 2:40–3:20 |
| Miles Davis | Britt Woodman, Teddy Charles, Charles Mingus, Elvin Jones | 1955-07-09 | *Blue Moods* (Debut) | same | 7:00–7:20 |
| The Jazz Messengers | Kenny Dorham, Hank Mobley, Horace Silver, Doug Watkins, Art Blakey | 1955-11-23, live | *At the Café Bohemia Vol. 1* (Blue Note) | same | 5–7 min |
| Steve Lacy Quartet | Wynton Kelly, Buell Neidlinger, Dennis Charles | 1957-11-01 | *Soprano Sax* (Prestige) | same | 5–7 min |
| Chet Baker | Herbie Mann, Pepper Adams, Bill Evans, Kenny Burrell, Paul Chambers, Connie Kay | 1958-12-30 | *Chet* (Riverside) | same | 3–5 min |
| Stanley Turrentine & The Three Sounds | Gene Harris, Andrew Simpkins, Bill Dowdy | 1960-06-29 | *Blue Hour* (Blue Note) | same | 6–9 min |
| Ray Charles & Betty Carter | Marty Paich orchestra | 1960-08-24 | *Ray Charles and Betty Carter* (ABC) | same | 3–4 min |
| Lee Konitz Quartet | Karl Berger, Eddie Gómez, Elvin Jones | 1967-09-25 | *The Lee Konitz Duets* (Milestone) | same | 3–7 min |
| Jim Hall–Ron Carter Duo | — | 1972-08-04, live | *Alone Together* (Milestone) | same | 5–7 min |

### 90. Just You, Just Me
| Performer | Personnel | Session | Original release | Likely Spotify album | Length |
|---|---|---|---|---|---|
| Cliff Edwards (FIRST) | ukulele, vocal | 1929-06-14 | Columbia 78 | Cliff Edwards compilations | 2:40–3:20 |
| Artie Shaw Orchestra | Tony Pastor, Cliff Leeman | 1937-07-12 | Brunswick 78 | Shaw 1937 compilations | 2:40–3:10 |
| Lester Young Quartet | Johnny Guarnieri, Slam Stewart, Sid Catlett | 1943-12-28 | Keynote 78 | *The Complete Lester Young on Keynote* / *Verve Jazz Masters 30* | 3:00–3:15 |
| Lester Young with Oscar Peterson | Barney Kessel, Ray Brown, J.C. Heard | 1952-08-04 | Norgran (*The President Plays*) | *Lester Young with the Oscar Peterson Trio* | 2:30–4 min |
| Thelonious Monk Trio | Oscar Pettiford, Art Blakey | 1956-04-03 | *The Unique Thelonious Monk* (Riverside) | same | 7–8 min |
| Nat King Cole & His Trio | Willie Smith, John Collins, Charlie Harris, Lee Young | 1956-09-14 | *After Midnight* (Capitol) | same | 3:00–3:30 |
| Ella Fitzgerald | Marty Paich Dek-tette | 1958-11-22 | *Ella Swings Lightly* (Verve) | same | 2:00–3:00 |
| Al Cohn–Zoot Sims Quintet | Mose Allison, Bill Crow, Nick Stabulas | 1960-03-04 | *You 'n' Me* (Mercury) | same | 3–6 min |
| Bill Evans (overdubbed solo) | — | 1963-02-09 | *Conversations with Myself* (Verve) | same | 2:20–3:00 |
| Jaki Byard Trio | Richard Davis, Alan Dawson | 1966-01-11 | *Freedom Together!* (Prestige) | same | 3–6 min |
| Benny Green (solo) | — | 2001-01-22 | *Green's Blues* (Telarc) | same | 3–6 min |

## Spotify matching

Done 2026-11-10/11 with `tracks:search` (query files and raw output kept in the work folder). Session dates
are the ones from the "Pending Spotify match" tables; Spotify release dates were never used as `recorded`.

### 81. Pennies from Heaven
- Matched: Bing Crosby 1936-07-24 (DAHR, Decca 947), `4ulvVyXcYHeIO2JlMiksuu`, "Pennies from Heaven - 2024
  Remastered", *Exclusive (2024 Remastered)*, 3:08 (equals the single's length given by Wikipedia). The 4:18/4:25
  hits are the Medley with Langford and Armstrong; the 3:31 one is the *So Rare* radio take; both rejected.
  Moderate confidence: the album is a remaster compilation, but title, artist and length all fit.

### 83. Memories of You
- Matched: Benny Goodman Sextet 1939-11-22 (*The Definitive Benny Goodman*, 3:12); Zoot Sims Quartet 1950-09-16
  (*Zoot Sims Quartets*, 3:07); Art Tatum–Buddy DeFranco 1956-02-06 (*Tatum Group Masterpieces Vol. 7*, 7:06;
  longer than the guessed 4-6 min but on the right album, credited to Tatum only); Monk solo 1956-03-17
  (*The Unique Thelonious Monk*, 4:14); Ray Brown 1960-08-31 (*Jazz Cello*, 4:51); Jaki Byard & Roland Kirk
  1968-09-17 (*The Jaki Byard Experience*, 7:14); Shirley Horn 1988-11-16 (*Close Enough for Love*, 7:35).
- Left out: Ink Spots (two differing lengths; remakes), Mingus (day of the session unverified).

### 84. It Don't Mean a Thing
- Matched: Ellington/Anderson first recording (*Ken Burns Jazz: Duke Ellington*, 3:09); Mills Brothers
  (*The 1930's Recordings - Chronological Volume 2*, 2:25; moderate, three compilations agree on 2:18-2:29);
  Boswell Sisters (*Vol. 3 1932-33*, 3:19); Grappelli/Reinhardt (*Djangology 1934-1935*, 3:04); Gillespie–Getz
  (*Diz and Getz*, 6:40); Monk (*Plays Duke Ellington*, 4:37); MJQ (*Pyramid*, 5:02); Ellington–Armstrong
  (*The Great Summit - The Master Tapes*, 3:58); Joe Williams (*Presenting Joe Williams & Thad Jones / Mel
  Lewis Orchestra*, 3:04).
- Left out: Annie Ross/Mulligan (Spotify lengths 1:38 and 2:09 conflict, session day 11 or 17 December);
  Clark Terry & Red Mitchell (second search found no match).

### 85. Just Friends
- Matched: Red McKenzie (first recording; *Time On My Hands*, 2:56, named for the 2556-D coupling; moderate:
  later compilation); Russ Columbo with Leonard Joy (*Timeless Russ Columbo*, 3:14); Parker with Strings
  (*Complete Master Takes*, 3:30); Chet Baker (*Sings and Plays*, 2:43); Coltrane/Taylor (*Coltrane Time*, 6:17,
  Spotify credits Coltrane only); Rollins/Hawkins (*Sonny Meets Hawk!*, 4:40); Martino (*El Hombre*, 5:49);
  Konitz (*Satori*, 7:01).

### 86. They Can't Take That Away from Me
- Matched: Astaire 1937-03-14 (*The Essential Fred Astaire*, 3:06); Parker with Strings 1950-07-05 (*Complete
  Master Takes*, 3:16); Sinatra (*Songs for Young Lovers*, 1:56); Sarah Vaughan (*Swingin' Easy*, 2:44);
  Garner (*Concert by the Sea*, 4:14); Ella & Louis (*Ella and Louis*, 4:39).
- Left out: Ozzie Nelson earliest version (Spotify lengths 3:39, 3:44 and 2:38 on different albums, so the
  issued master could not be told apart); Billie Holiday 1937 (only 1950s Verve versions found); Joe Pass
  (no album identified).

### 87. Star Eyes
- Matched: Jimmy Dorsey first recording (*The Jimmy Dorsey Hits Collection 1935-57*, 3:07); Parker 1951-01-17
  (*Swedish Schnapps*, 3:34); Pepper (*Meets the Rhythm Section*, 5:15); Barry Harris (*At the Jazz Workshop*,
  4:45, date given as May 1960 because the album gives May 15 and 16); Milt Jackson (*Big Bags*, 3:22; the
  Spotify title says "Track 4"/"Take 5" for the same length); Dexter Gordon (*The Jumpin' Blues*, 6:49);
  Cal Tjader (*La Onda Va Bien*, 4:32); Hargrove/McBride/Scott (*Parker's Mood*, 5:41).
- Left out: Anita O'Day (Spotify only has the live *Mister Kelly's* version, not the 1958-04-27 *Sings the
  Winners* session).

### 88. A Foggy Day
- Matched: Astaire first recording (*The Essential Fred Astaire*, 2:52); Bob Crosby with Kay Weber (*Bob
  Crosby's Finest Hour Part 2*, 3:10); Jamal (*Chamber Music of the New Jazz*, 4:23); Mingus (*Pithecanthropus
  Erectus*, 7:50); Ella & Louis (4:32); Garland (*A Garland of Red*, 4:47); Donaldson (*Here 'Tis*, 6:38);
  Lagrène (*Blue Eyes*, 3:32).
- Left out: Artie Shaw 1945 (only "Rerecorded" versions); Marsalis (no hit in two searches); 


### 89. Alone Together
- Matched: Reisman/Luther first recording (*The Leo Reisman Hits Collection 1921-40*, 3:12); Miles Davis
  (*Blue Moods*, 7:16); Jazz Messengers (*At the Café Bohemia, Vol. 1*, 4:15); Steve Lacy (*Soprano Sax*, 6:45);
  Chet Baker (*Chet*, 6:52); Turrentine & Three Sounds (*The Complete Blue Hour Sessions*, 4:43); Jim Hall–Ron
  Carter (*Alone Together*, 5:51).
- Left out: Artie Shaw 1939 (only budget compilations without provenance); Gillespie/Richards 1950 (4:44 is
  too long for a 1950 single side).

### 90. Just You, Just Me
- Matched: Artie Shaw 1937 (*101 - The Essential Artie Shaw - The Early Years*, 3:00); Lester Young Keynote
  1943 (*Verve Jazz Masters 30*, 3:11); Monk 1956-04-03 (*The Complete Riverside Recordings*, 7:59; the
  original album track was not returned); Nat King Cole (*After Midnight*, 3:02); Ella (*Ella Swings Lightly*,
  2:22); Bill Evans (*Conversations with Myself*, 2:35); Jaki Byard (*Freedom Together!*, 5:16).
- Left out: Cliff Edwards first recording (only budget compilations, so unclear if the 1929 Columbia take);
  Lester Young/Peterson (7:41 on Spotify vs the expected short side); Al Cohn–Zoot Sims (hits are the 1957
  *Al & Zoot* session, not *You 'n' Me*); Benny Green and Joe Pass were not searched.

## Top-up pass (Nov 2026)

No first-recording or citation change in #81-90.

- **#86 They Can't Take That Away from Me (6 -> 8):** added Ella Fitzgerald (*Gershwin Song Book*, 3:11; CJS 1959-01-05, Wikipedia says only Jan/Mar/Jul 1959) and Duke Jordan Trio (*Trio and Quintet*, 4:34; 1955-10-10, track 4 of the October 10 session; personnel left out, sources conflict). Left out: Holiday 1957 (album-to-session unclear), Peggy Lee (compilation of unclear provenance), Peterson 1952 (no hit).
- **#89 Alone Together (7 -> 8):** added Pepper Adams Quintet (*Conjuration: Fat Tuesday's Session*, 8:19; live 1983-08-19, Wikipedia says August 19-20; original *Live at Fat Tuesdays*, Uptown 1984). Left out: Ray Charles/Betty Carter (only duet compilations), Konitz (hits are other albums), Barber (no hit), Joe Williams (Spotify 1:52 vs Wikipedia 2:30).
- **#90 Just You, Just Me (7 -> 10):** added Benny Green (*Green's Blues*, 3:07; CJS 2001-01-22), Louis Armstrong All Stars (*Satchmo at Pasadena*, 6:21; 1951-01-30), Eddie Heywood (*Complete Jazz Series 1944-1946*, track titled 11-14-44, 3:13; the other hit is dated 03-11-44). Left out: Eldridge/Hawkins (only a 1959 club recording on another album).

## Doubts pass (Nov 2026)

- **MusicBrainz audit, #88 A Foggy Day:** the Astaire/Ray Noble date 1937-10-17 (matrix LA 1465) is given by ClassicJazzStandards.com as well as MusicBrainz, so it is not sole-sourced; kept.
