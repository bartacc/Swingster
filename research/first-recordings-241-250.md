# Research notes: first recordings and recording dates (#241–#250)

How Swingster decided, for each tune in this batch, which recording was the **first** and which dates
go in [`src/data/songs-241-250.ts`](../src/data/songs-241-250.ts). Written in November 2026.

**Status:** Spotify was not used (the account's API access is banned). Every song is fully written, but its
`recordings` list is empty and marked `// TODO pending Spotify match`. The candidate versions are in
[Pending Spotify match](#pending-spotify-match).

## Method

| Source | Used for | Notes |
|---|---|---|
| JazzStandards.com page text (local dumps) | Song history, facts, "Jazz History Notes" recordings | Rarely gives session dates. |
| ClassicJazzStandards.com (CJS) | Dated lists | Only **Begin the Beguine** has a page; the other nine slugs returned 404 and are not in the CJS index. |
| Wikipedia song / album articles | First recordings, album session dates | Mostly years only. |
| UCSB DAHR (via search snippets) | 78-rpm matrix dates | Used for Fields, Selvin, Krueger, Moten, Astaire, Shaw. |
| jazzdisco.org (via search snippets) | Verve session dates | |

- `documented`: a source explicitly says it was the first recording. `earliest-known`: earliest dated one found.
- Dates are **session** dates, never reissue or Spotify release dates. Where only a year is known, only the year is given.

## Per-song findings

### 241. We'll Be Together Again — `earliest-known`
- **Earliest:** the Pied Pipers, **1945** (Capitol 207; a web page puts the session around March 1945, not verified). JazzStandards.com: Fischer and Laine recorded it in 1945 but the Pipers' version was *released* first. Wikipedia instead says Carl Fischer's wife Terry Fischer was first to release it, then the Pipers. Neither gives a date for Terry Fischer. Release order is not recording order, so `earliest-known`.
- Frankie Laine's own 1945 version: undated.

### 242. Old Devil Moon — `earliest-known`
- **Earliest:** Charlie Spivak and His Orchestra with Margaret Manning. Wikipedia: 1946 (cited to a YouTube upload and 45cat); "Songs with Earlier Histories": 1947. **Year disagreement unresolved**; no DAHR entry found. `1947` used (the show opened January 10, 1947). Worth a second look.
- Margaret Whiting (No. 11) and Gene Krupa/Carolyn Grey (No. 21) charted in 1947; no session dates found.

### 243. You're Driving Me Crazy — `earliest-known`
- **Earliest:** Guy Lombardo and His Royal Canadians (Carmen Lombardo, vocal), **1930** (Columbia W150944). JazzStandards.com: Lombardo "introduced" it. Wikipedia: Lee Morse, Rudy Vallée (Victor BVE-64351) and Lombardo all recorded it in 1930; no dates. No source says who was first.
- Dated: Louis Armstrong **1930-12-23**, Los Angeles (a blog, not checked against DAHR); Django Reinhardt **1937-04-21** (Wikipedia).

### 244. That Old Feeling — `earliest-known`
- **Earliest dated:** Shep Fields and His Rippling Rhythm Orchestra (Bobby Goday), **1937-07-02**, Victor BS-011071, issued Bluebird B-7066 (DAHR, release 1937-07-21). The film (Vogues of 1938, Virginia Verrill) is undated and a soundtrack.
- Adelaide Hall with Fats Waller **1938-08-28** (HMV OEA6391, per Wikipedia).

### 245. I Cried for You — `earliest-known`
- **Earliest dated:** Benny Krueger and His Orchestra, **1923-05-29**, New York, Brunswick matrix 10772 / Brunswick 2453 (DAHR). Wikipedia's table marks an undated 1923 Abe Lyman record as "first recording" and JazzStandards.com says Lyman introduced the song, but Lyman's Brunswick sessions began that summer. Also DAHR: the Collegians (Victor) 1923-06-05 (composer credit shown as Lyman).
- Bing Crosby **1938-12-12** (Wikipedia).

### 246. My Heart Stood Still — `earliest-known`
- **Earliest dated:** Ben Selvin as the Broadway Nitelites (Franklyn Baur), **1927-11-07**, Columbia W144960, issued 1187-D (DAHR). Wikipedia also lists 1927 records by Jessie Matthews (disputed: found only a Brunswick claim, no HMV) and the Hamilton Sisters and Fordyce (HMV, London) with no dates; one of these could be earlier (the London revue opened May 19, 1927).
- Artie Shaw **1939-01-17**, Victor BS-031492 / Bluebird B-10125 (DAHR).

### 247. Begin the Beguine — `earliest-known`
- **Earliest:** Xavier Cugat and His Waldorf Astoria Orchestra (Don Reid), **1935-09-05** (CJS: "does not explicitly identify the first recording"). Jubilee opened October 12, 1935.
- CJS dates: Artie Shaw 1938-07-24; Mildred Bailey 1939-01-18; Art Tatum 1940-04-11; Eddie Heywood 1944-12-06; Stan Kenton 1945-11-27; Sinatra 1946-02-24; Charlie Parker 1952-01-23; Ella 1956-02-08.

### 248. All Blues — `earliest-known`
- **Earliest:** Miles Davis sextet, **1959-04-22** (Wikipedia; JazzStandards.com). The tune was written for that session; no source says "first recording" in so many words. Location not given by the sources I read.

### 249. Moten Swing — `earliest-known`
- **Earliest:** Bennie Moten's Kansas City Orchestra, **1932-12-13**, Camden NJ, Victor BS-74847 (DAHR; Wikipedia agrees). A 45worlds page gives a different matrix number (74846); date not in dispute.
- Authorship: Wikipedia notes Count Basie claimed it with Eddie Durham.

### 250. I'm Old Fashioned — `documented`
- **First:** Fred Astaire with John Scott Trotter, **1942-07-26**, Los Angeles, Decca L 3138 / 18490 (DAHR; Wikipedia says "first recording"; JazzStandards.com: "Astaire was the first to record").

## Pending Spotify match

"Partial" = date or personnel could not be fully confirmed. Style tags from the brief's list.

### 241. We'll Be Together Again
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **The Pied Pipers (earliest known)** | | 1945 (partial) | JazzStandards.com, Wikipedia | Capitol 207 | | ~3:00 | Vocal jazz / swing |
| Benny Carter | | 1954 (partial: Verve sessions June 23/25 or Sept 14/20, 1954; compilation dated 1955) | jazzdisco.org snippet | 3, 4, 5 | 3, 4, 5: The Verve Small Group Sessions | | Swing |
| Ben Webster with strings | Ralph Burns orchestra | 1954-12-15 (partial: a Webster/Burns Verve session is listed; link to this track not confirmed) | jazzdisco.org snippet | Music for Loving | Music for Loving | | Swing / ballad |
| Louis Armstrong with Russell Garcia | Russell Garcia orchestra, Paul Smith (p), Alvin Stoller (d) | 1957-08-14 (partial) | blog (dippermouth), library catalog | Verve | Louis Under the Stars or I've Got the World on a String | | Vocal jazz |
| Frank Sinatra | Nelson Riddle | Oct 1955–Jan 1956 (album span; track date not found) | Wikipedia | Songs for Swingin' Lovers! | Songs for Swingin' Lovers! | ~3:25 (unverified) | Vocal jazz |
| Anita O'Day | | 1957 (release year; partial) | JazzStandards.com | Anita Sings the Most | Anita Sings the Most | | Vocal jazz / cool |
| Tony Bennett and Bill Evans | | 1975 (release year; session date not found) | Wikipedia | The Tony Bennett/Bill Evans Album | | | Vocal jazz |
| Dianne Reeves | | 2003 (release year) | Wikipedia | A Little Moonlight | A Little Moonlight | | Contemporary |

### 242. Old Devil Moon
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Charlie Spivak (earliest known)** | Margaret Manning (voc) | 1947 or 1946 (unresolved) | Wikipedia, Songs with Earlier Histories | Victor | | ~3:00 | Dance band |
| Margaret Whiting | | 1947 (chart year only) | JazzStandards.com | single | | | Vocal pop/jazz |
| Gene Krupa | Carolyn Grey (voc) | 1947 (chart year only) | JazzStandards.com | single | | | Swing |
| Miles Davis Quartet | Percy Heath (b), Art Blakey (d); pianist unconfirmed | 1954-03-15, Beltone Studios NYC | Wikipedia (Miles '54), jazzdisco snippet | Blue Haze (1956) | Blue Haze | ~3:25 | Hard bop / cool |
| J.J. Johnson | Wynton Kelly, Charles Mingus, Kenny Clarke, Sabu (cong) (partial) | 1954-09-24 or 1955-06-06 (partial; track not matched to a session) | Wikipedia (Eminent Jay Jay Johnson) | Eminent Jay Jay Johnson Vol. 2 | The Eminent Jay Jay Johnson Vol. 2 | | Latin / hard bop |
| Sonny Rollins | Wilbur Ware (b), Elvin Jones (d) | 1957-11-03, Village Vanguard | Wikipedia | A Night at the Village Vanguard | A Night at the Village Vanguard | | Hard bop |
| Frank Sinatra | | Oct 1955–Jan 1956 | Wikipedia | Songs for Swingin' Lovers! | Songs for Swingin' Lovers! | | Vocal jazz |
| Mose Allison / Milt Jackson-Hubert Laws | | not dated | JazzStandards.com sample list | Ramblin' With Mose / Goodbye (1974) | | | Soul jazz / fusion |
| Bud Shank (Cal Tech) | Claude Williamson (p) | 1956 (partial) | JazzStandards.com | | Mosaic Select: Bud Shank and Bob Cooper | | Cool / West Coast |
| Terell Stafford | | 1990s–2000s | JazzStandards.com | Centripetal Force | Centripetal Force | | Contemporary |

### 243. You're Driving Me Crazy
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Guy Lombardo (earliest known)** | Carmen Lombardo (voc) | 1930 (partial) | JazzStandards.com, Wikipedia | Columbia | | ~3:00 | Dance band |
| Louis Armstrong | Sebastian New Cotton Club Orchestra | 1930-12-23, Los Angeles (partial, blog) | dippermouth.blogspot.com | Okeh | Louis Armstrong Collection Vol. 7 | ~3:20 | Early jazz |
| Django Reinhardt / Quintette du Hot Club | Stéphane Grappelli | 1937-04-21 | Wikipedia | | Django Reinhardt Vol. 3 1936-1937 | | Swing / gypsy |
| The Keynoters (Jonah Jones, Budd Johnson, Charlie Shavers) | Johnny Guarnieri (p) | 1944 (partial) | JazzStandards.com | Keynote | | | Swing |
| Buddy Greco | | 1953 (chart year) | JazzStandards.com | | | | Vocal |
| Art Pepper | | not dated | JazzStandards.com sample list | The Return of Art Pepper | The Return of Art Pepper | | West Coast |
| Gene Ammons (Jug & Dodo) | | not dated | sample list | Jug & Dodo | Jug & Dodo | | Soul jazz |
| Betty Carter | | not dated | sample list | Finest Hour | | | Vocal jazz |

### 244. That Old Feeling
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Shep Fields (earliest dated)** | Bobby Goday (voc) | 1937-07-02 | DAHR | Bluebird B-7066 | | ~3:10 | Dance band |
| Teddy Wilson (solo piano) | | 1938 (partial) | JazzStandards.com | | His Piano and Orchestra 1938-1939 | | Swing |
| Adelaide Hall with Fats Waller | | 1938-08-28 | Wikipedia | HMV OEA6391 | | | Vocal / swing |
| Buck Clayton / Frankie Laine | | 1955 (partial) | JazzStandards.com | | Jazz Spectacular | | Swing |
| Chet Baker | Russ Freeman (p) | 1956 (partial) | JazzStandards.com | Chet Baker Sings | The Best of Chet Baker Sings | | Cool |
| Art Blakey & the Jazz Messengers (live) | | not dated | sample list | Three Blind Mice | Three Blind Mice Vol. 1 | | Hard bop |
| Paul Desmond | | not dated | sample list | | Easy Living | | Cool |
| Gary Urwin Jazz Orchestra | Bill Watrous, Pete Christlieb | 2000s | JazzStandards.com | Kindred Spirits | Kindred Spirits | | Contemporary |

### 245. I Cried for You
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Benny Krueger (earliest dated)** | | 1923-05-29 | DAHR | Brunswick 2453 | | ~3:00 | Early dance band |
| Abe Lyman | | 1923 (partial; "first recording" per Wikipedia) | Wikipedia | Brunswick | | | Early dance band |
| Billie Holiday / Teddy Wilson | Johnny Hodges, Harry Carney, Jonah Jones, John Kirby | 1930s (JazzStandards.com gives 1935 and 1936; partial) | JazzStandards.com | Brunswick | Billie Holiday - Greatest Hits | | Swing / vocal |
| Benny Goodman Quintet | Teddy Wilson, Lionel Hampton, John Kirby (JS) | 1937 (partial; JS describes a 1938 session; the album note says 1937) | JazzStandards.com | Victor | The Complete RCA Victor Small Group Recordings | | Swing |
| Bing Crosby | John Scott Trotter orchestra | 1938-12-12 | Wikipedia | Decca | | | Vocal |
| Sarah Vaughan | | 1947 (partial; JS says 1949) | Wikipedia, JS | | | | Bebop / vocal |
| Erroll Garner (solo) | | 1944-45 (album title) | JazzStandards.com sample list | | Solo, New York, 1944-45 | | Swing / bebop |
| Jimmy Rushing | Ray Bryant (p) | 1959 (album year) | Wikipedia | Rushing Lullabies | Rushing Lullabies | | Vocal / blues |
| John Pizzarelli | | 1993 | JazzStandards.com | Naturally | Naturally | | Contemporary |

### 246. My Heart Stood Still
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Ben Selvin / Broadway Nitelites (earliest dated)** | Franklyn Baur (voc) | 1927-11-07 | DAHR | Columbia 1187-D | | ~3:10 | Early dance band |
| Artie Shaw | | 1939-01-17 | DAHR | Bluebird B-10125 | King of the Clarinet 1938-39 | ~3:00 | Swing |
| Lennie Niehaus | Hampton Hawes, Monty Budwig, Shelly Manne, Stu Williamson | 1955 (partial) | JazzStandards.com | | Lennie Niehaus Vol. 4 | | West Coast |
| Kenny Dorham (Cafe Bohemia) | J.R. Monterose | 1956 (partial; date not checked) | JazzStandards.com | Blue Note | The Complete Round About Midnight at the Cafe Bohemia | | Hard bop |
| Dave Brubeck | | 1956 (release year) | Wikipedia | Jazz at the Black Hawk | | | Cool |
| Ella Fitzgerald | | 1956 (release year) | Wikipedia | Rodgers & Hart Songbook | | | Vocal jazz |
| Art Blakey | | 1956 (release year) | Wikipedia | Hard Bop | | | Hard bop |
| Bill Evans | | 1963-05 | Wikipedia | Time Remembered (released 1983) | Time Remembered | | Modal / piano |
| Shirley Horn | Johnny Mandel | 2001 (release year) | Wikipedia | You're My Thrill | You're My Thrill | | Vocal jazz |
| Brad Mehldau | | recorded twice | JazzStandards.com | | | | Contemporary |

### 247. Begin the Beguine
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Xavier Cugat (earliest dated)** | Don Reid (voc) | 1935-09-05 | CJS | Victor | | ~3:00 | Latin dance band |
| Artie Shaw | Full personnel on CJS | 1938-07-24 | CJS | Bluebird | Big Band Era / Begin the Beguine | 3:16 (verify) | Swing |
| Mildred Bailey | Charlie Shavers, Russell Procope, Buster Bailey, Billy Kyle, John Kirby | 1939-01-18 | CJS | | | | Vocal swing |
| Art Tatum (solo) | | 1940-04-11 | CJS | | | | Swing / stride |
| Eddie Heywood Sextet | Vic Dickenson, Dick Vance, Lem Davis | 1944-12-06 | CJS | Commodore | Begin the Beguine: 1939-1946 | | Swing |
| Stan Kenton | | 1945-11-27 | CJS | Capitol | | | Big band |
| Frank Sinatra | Axel Stordahl | 1946-02-24 | CJS | Columbia | Sinatra Sings Cole Porter | | Vocal |
| Charlie Parker Sextet | Walter Bishop Jr., Teddy Kotick, Roy Haynes, José Mangual, Luis Miranda | 1952-01-23 | CJS | Mercury/Clef | South of the Border | | Bebop / Latin |
| Ella Fitzgerald | Buddy Bregman | 1956-02-08 | CJS | Verve | Ella Fitzgerald Sings the Cole Porter Songbook | | Vocal jazz |
| Art Pepper Quartet | Carl Perkins, Ben Tucker, Chuck Flores | 1957-04-01 | CJS | Intro | Modern Art | | West Coast |
| Doc Severinsen / Tonight Show Band | | 1986-08-05 | CJS | | The Very Best of Doc Severinsen | | Big band / contemporary |
| Django Reinhardt & Grappelli | | 1949-01 (day unknown) | CJS | | Django in Rome 1949/1950 | | Gypsy swing |

### 248. All Blues
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Miles Davis (first)** | Adderley, Coltrane, Evans, Chambers, Cobb | 1959-04-22 | Wikipedia | Kind of Blue (Columbia) | Kind of Blue | ~11:35 (verify) | Modal |
| Miles Davis (live, Stockholm) | Coltrane, Wynton Kelly, Chambers, Cobb | 1960 (partial; date not checked) | JazzStandards.com | | In Stockholm, 1960 | | Modal |
| Miles Davis Quintet (live) | Coleman, Hancock, Carter, Williams | 1964 (JS; Wikipedia says My Funny Valentine; date not checked) | JazzStandards.com | My Funny Valentine | My Funny Valentine | | Post-bop |
| Miles Davis Quintet (live, Plugged Nickel) | Shorter, Hancock, Carter, Williams | 1965 (partial; date not checked) | JazzStandards.com | | | | Post-bop |
| Mary Lou Williams | | 1975 (release year) | Wikipedia | Live at the Cookery | | | Piano jazz |
| Freddie Hubbard & Oscar Peterson | | 1982 (release year) | Wikipedia | Face to Face | | | Post-bop |
| Chick Corea et al. (Underground Peace Music) | Metheny, DeJohnette, Vitous, Konitz, Braxton | not dated | JazzStandards.com sample list | | | | Free / fusion |
| Gary Bartz et al. (Miles from India) | | 2007 (release year) | Wikipedia | Miles from India | Miles from India | | World / contemporary |
| Ernestine Anderson (live) | | not dated | sample list | Blues, Dues and Love News | | | Vocal |

### 249. Moten Swing
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Bennie Moten (earliest dated)** | Count Basie (p), Hot Lips Page, Walter Page, Eddie Durham | 1932-12-13, Camden NJ | DAHR, Wikipedia | Victor 23384 | | ~3:00 | Kansas City / early swing |
| Benny Goodman (broadcast) | Harry James | 1938 (partial) | JazzStandards.com, Wikipedia | | Benny Goodman on the Air 1937-38 | | Swing |
| Count Basie (Southland, Boston, live) | Harry Edison, Eddie Durham | 1940 (partial) | JazzStandards.com | | America's #1 Band | | Swing |
| Charlie Barnet | | not dated | sample list | | The Everest Years | | Swing |
| Django Reinhardt (radio) | | 1945–46 (album title) | sample list | | Django on the Radio | | Swing |
| Kenny Burrell | Tommy Flanagan, Paul Chambers, Kenny Clarke, Candido | 1956-03-12 (partial: one search source; the album is the 1957 Blue Note "Kenny Burrell" BLP 1543, not Introducing...) | search snippet | Kenny Burrell (Blue Note) | Introducing Kenny Burrell (JS sample) / Kenny Burrell | | Hard bop |
| Count Basie (studio) | | not dated | JazzStandards.com | April in Paris (partial: album recorded Jul 1955 and Jan 1956; track not confirmed) | April in Paris | | Swing |
| Jimmy Witherspoon & Savoy Sultans (Paris 1980) | | 1980 | sample list title | Black & Blue | | | Blues / swing |

### 250. I'm Old Fashioned
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Fred Astaire (first)** | John Scott Trotter orchestra | 1942-07-26, Los Angeles | DAHR | Decca 18490 | | ~3:00 | Vocal / film |
| Charlie Mariano ("Boston All-Stars") | Joe Gordon | 1954 (partial) | JazzStandards.com | | Boston All-Stars | | Bop / hard bop |
| Dave Brubeck (solo) | | 1957 (JS recommendation says original recording 1957) | JazzStandards.com | Plays and Plays and Plays | Plays and Plays and Plays | | Cool |
| John Coltrane | | 1957 (Blue Train; exact date not checked) | Wikipedia, JazzStandards.com | Blue Train (Blue Note) | Blue Train | ~7:55 (verify) | Hard bop |
| Chet Baker | Kenny Drew | 1958 (partial) | Wikipedia, JS | Chet Baker Sings: It Could Happen to You | | | Cool / vocal |
| Kenny Drew (solo) | | 1957 (partial) | JazzStandards.com | | | | Hard bop |
| Margaret Whiting | Russ Garcia | 1960 | JazzStandards.com | Sings the Jerome Kern Songbook | Sings the Jerome Kern Songbook | | Vocal |
| Ella Fitzgerald | | 1963 (release year) | Wikipedia | Jerome Kern Songbook | The Jerome Kern Songbook | | Vocal jazz |
| Cassandra Wilson | Mulgrew Miller (p) | 1988 | JazzStandards.com | Blue Skies | Blue Skies | | Contemporary vocal |
| Ryan Kisor | Sam Yahel (org), Peter Bernstein, Brian Blades | 1998 (release) | JazzStandards.com | Battle Cry | Battle Cry | | Organ / contemporary |
