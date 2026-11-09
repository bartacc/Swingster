# Research notes: first recordings and recording dates (#251–#260)

How Swingster decided which recording was the **first** for each tune in this batch, and where the
dates in [`src/data/songs-251-260.ts`](../src/data/songs-251-260.ts) come from. Written November 2026.

**Status:** Spotify is off limits (the account is banned), so **no track has been matched**. Every song's
`recordings` list is empty and marked `// TODO pending Spotify match`. Candidates are in
[Pending Spotify match](#pending-spotify-match).

## Method

| Source | Used for | Notes |
|---|---|---|
| JazzStandards.com page text (local dump) | History, facts, recommendations, "Listen and Compare" | Rarely has exact session dates. |
| ClassicJazzStandards.com (CJS) | Dated lists | Only *Dancing in the Dark* has a page in this batch. |
| Wikipedia song/album articles | First-recording and session dates | |
| UCSB DAHR (via search snippets; direct fetch 403) | 78rpm dates | |
| Other (Dippermouth blog, thejazztome.info, musicfactsdb) | A few cross-checks | Named where used. |

Labels: `documented` = a source explicitly says first; `earliest-known` = earliest dated recording found.
Dates are session dates, never release dates. Where only an album/release year is known, the table says so.

## Per-song findings

### 251. Lullaby of the Leaves — `earliest-known`
- **Earliest:** Carl Snyder Orchestra, **1932-06-14**, Victor BSHQ-73001 ([DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/2000249870)).
- A collector site lists Roy Fox and His Band, London, 1932-06-10 (Decca F-3029): earlier but not DAHR-verified.
- JazzStandards.com (quoting Hischak): introduced on radio by Freddie Berrens; records by Ben Selvin and Connee Boswell soon after; George Olsen's hit (10 weeks charted, 2 at #1). No dates found for these.
- Mary Lou Williams 1944 and Mulligan Quartet 1952 are the jazz landmarks; session dates not found.

### 252. Invitation — `earliest-known`
- **Earliest:** Les Brown (Jo Ann Greer), **1953**, Coral 61047 (Wikipedia list; year only). Then George Wallington 1953, Cal Tjader *Latin Kick* 1956.
- Melody from the 1950 film *A Life of Her Own*; reused in the 1952 film *Invitation*. Wikipedia says the earliest dated entries are 1953.
- Coltrane: 1958-07-11 at Van Gelder Studio per musicfactsdb (search snippet); released 1962 on *Standard Coltrane*.

### 253. Don't Explain — `earliest-known`
- **Earliest:** Billie Holiday, **1944-11-08**, New York, Decca session (strings, Toots Camarata). JazzStandards.com and Wikipedia agree. Second session 1945-08-14 (Bob Haggart orchestra), issued Decca 23565 in 1946.
- JazzStandards.com says some accounts of a 1939 Decca recording are wrong (she signed to Decca in August 1944). No source says "first" outright.

### 254. Giant Steps — `earliest-known`
- **Earliest:** Coltrane with Cedar Walton / Paul Chambers / Lex Humphries, **1959-03-26** (Wikipedia; shelved). JazzStandards.com says "April 1959": a disagreement, flagged in the note.
- **Released version:** 1959-05-05, Tommy Flanagan / Paul Chambers / Art Taylor, Atlantic Studios, New York (Wikipedia). Album released early 1960.

### 255. It's the Talk of the Town — `earliest-known`
- **Earliest:** Glen Gray and the Casa Loma Orchestra (Kenny Sargent), **1933** (session date not found; Brunswick release September 1933 per a 78rpm listing). Wikipedia mirror: "first recorded and popularized by" them; not stated in a source we fully read, so kept `earliest-known`.
- Fletcher Henderson (Columbia W265136, Hawkins), Connee Boswell and Annette Hanshaw also 1933; dates not found.
- Bing Crosby recorded it 1945-08-29 with Jimmy Dorsey (Wikipedia), not 1933 as JazzStandards.com's text might suggest.

### 256. Flying Home — `documented`
- **First:** Benny Goodman Sextet with Charlie Christian and Lionel Hampton, **1939-10**. JazzStandards.com: "The first recording ... was made in October 1939 by the Benny Goodman Sextet."
- **Date conflict:** discography listings and a DownBeat piece give 1939-10-02 (same session as *Rose Room* and *Star Dust*); Wikipedia says 1939-11-06. Month kept (October, per JazzStandards.com); verify on DAHR/Columbia before using a day.
- Hampton / Illinois Jacquet, Decca 18394, **1942-05-26** (discography entry, New York; allaboutjazz). Charlie Barnet 1940-05-08 (Wikipedia).
- JazzStandards.com says Ella Fitzgerald recorded it in 1945; Wikipedia doesn't list it; session date not found.

### 257. Dancing in the Dark — `earliest-known`
- **Earliest in CJS:** Fred Waring's Pennsylvanians, **1931-05-18**. CJS does not call it first.
- Then Ben Selvin 1931-06-01, Jacques Renard 1931-06-03, Bing Crosby 1931-08-19. Artie Shaw 1941-01-23, Charlie Parker with strings 1950-07-05, Cannonball Adderley 1958-03-09, etc. (all from CJS).
- JazzStandards.com says Arthur Schwartz himself recorded it in 1941 (no date).

### 258. I'm Confessin' That I Love You — `earliest-known`
- **Earliest found:** Rudy Vallée and His Connecticut Yankees, **1930-07** (search snippet from a discography gave 07-14; Guy Lombardo 07-22; page not read so only the month is kept). Chester Gaylord and Seger Ellis 1930, undated.
- Armstrong: **1930-08-19**, Los Angeles, OKeh 41448 ([Dippermouth](https://dippermouth.blogspot.com/2010/08/80-years-of-confessin-part-1-original.html)). That blog calls it Armstrong's first, not the song's. JazzStandards.com calls the band "Les Hite"; the discography/blog say Sebastian New Cotton Club Orchestra (same session, band label differs).
- Dating conflicts for Wild Bill Davison (JS text: 1945; "original recording 1944") and Lester Young Aladdin (text: 1947; listing: 1946).

### 259. Tiger Rag — `documented`
- **First:** Original Dixieland Jass Band, **1917-08-17**, Aeolian-Vocalion (Wikipedia, confirmed by several search results). JazzStandards.com: "first recorded and copyrighted it in 1917"; the hit remake was Victor, **1918-03-25**.
- Authorship disputed (Morton, De Droit, Lopez, Baquet, Jack Carey band); see Wikipedia.

### 260. Crazy Rhythm — `earliest-known`
- **Earliest:** Roger Wolfe Kahn and His Orchestra (Franklyn Baur), **1928-04-12**, Victor, New York (JazzStandards.com gives the day; Wikipedia says April 1928). Not stated as "first".
- Hawkins / Carter / Reinhardt: **1937-04-28**, Paris (Phil Schaap essay, search results), first release on Swing 1.

## Pending Spotify match

Columns: Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style. Blank = not found. **First** marks the first/earliest recording.

### 251. Lullaby of the Leaves
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| Carl Snyder Orchestra (**first**) | | 1932-06-14 | DAHR | Victor | | ~3:00 | Dance band |
| Al Bowlly | | 1932-33 (partial: date not confirmed) | JS sample only | | The One and Only Al Bowlly | ~3:00 | Dance band vocal |
| Mary Lou Williams | | 1944 (session date not found) | JS | | Classics 814 | ~3:00 | Swing small group |
| Benny Goodman Sextet | | 1951 (partial) | Wikipedia | | | ~3:00 | Swing |
| Gerry Mulligan Quartet | Chet Baker | 1952 (partial; JS lists "original recording 1953") | JS, Wikipedia | Pacific Jazz | The Original Quartet With Chet Baker | ~3:00 | Cool/West Coast |
| Anita O'Day | | 1952 (partial) | Wikipedia | | | ~3:00 | Vocal jazz |
| Lucky Thompson / Dave Pochonet; Bobby Jaspar | | session dates not found | JS samples | | Jazz In Paris albums | | Hard bop era |
| Billy Eckstine | Pete Rugolo Orch. | 1958 (album year) | Wikipedia | EmArcy | Imagination | | Vocal |
| Lennie Tristano | | date not found (album *Concert in Copenhagen*) | JS | | Concert in Copenhagen | | Cool/avant |
| The Ventures | | 1961 (release year) | JS | | | ~2:30 | Surf rock |

### 252. Invitation
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| Les Brown (Jo Ann Greer) (**first**) | | 1953 (year only) | Wikipedia | Coral 61047 | | ~3:00 | Big band vocal |
| Cal Tjader Sextet | | 1956 (release year) | JS, Wikipedia | Latin Kick | Latin Kick | | Latin jazz |
| John Coltrane | | 1958-07-11 (partial: single snippet) | musicfactsdb | Standard Coltrane (1962) | Standard Coltrane / The Stardust Session | ~10:00 | Hard bop |
| Art Blakey & Jazz Messengers | Lee Morgan, Wayne Shorter | 1961 (rel. 1970) | Wikipedia | Impulse! | !!!!! Impulse! Art Blakey! Jazz Messengers! | | Hard bop |
| Sarah Vaughan / Quincy Jones | | 1962 (album year) | Wikipedia | | You're Mine You | | Vocal |
| Lucky Thompson | | 1964 | JS | | Lucky Strikes | | Bossa/samba |
| Joe Henderson | | 1967 | JS | | Tetragon | | Post-bop |
| Andy Bey | Peter Washington, Victor Lewis | 1991 | JS | | Tuesdays in Chinatown | | Vocal |
| Patricia Barber | | 2000 | JS | Blue Note | Nightclub | | Contemporary vocal |

### 253. Don't Explain
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| Billie Holiday (**first**) | Toots Camarata strings | 1944-11-08 | JS, Wikipedia | Decca (1946) | | ~2:53 | Vocal jazz |
| Billie Holiday | Bob Haggart Orch. | 1945-08-14 | JS | Decca 23565 | | | Vocal jazz |
| Helen Merrill | Clifford Brown | 1954 (album year) | Wikipedia | EmArcy | Helen Merrill with Clifford Brown | | Vocal / hard bop |
| John Coltrane / Mal Waldron | Bill Hardman | 1957-04-19 | JS | Mal/2 | Mal/2 | | Hard bop |
| Abbey Lincoln | | 1957 | Wikipedia | | | | Vocal |
| Dexter Gordon | Sonny Clark | 1962 (album year) | JS, Wikipedia | Blue Note | A Swingin' Affair | | Hard bop |
| Nina Simone | | 1966 | Wikipedia | | | | Vocal |
| Red Mitchell / Kenny Barron / Ben Riley | | date not found | JS | | Talking | | Mainstream |

### 254. Giant Steps
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| John Coltrane (**first**, shelved) | Cedar Walton, Paul Chambers, Lex Humphries | 1959-03-26 (JS says April) | Wikipedia | later release | Giant Steps (Deluxe) alt. takes | ~4:00 | Hard bop |
| John Coltrane | Flanagan, Chambers, Taylor | 1959-05-05 | Wikipedia | Atlantic (1960) | Giant Steps | 4:46 | Hard bop |
| Woody Herman | | 1973 | JS | | Giant Steps | | Big band |
| Rahsaan Roland Kirk | | date not found | JS sample | | The Return of the 5,000 Lb. Man | | Soul jazz |
| Eddie Harris | | date not found | JS sample | | Eddie Harris Sings the Blues | | Soul jazz/fusion |
| Tommy Flanagan Trio | George Mraz, Al Foster | 1982 | JS | Enja | Giant Steps | | Mainstream |
| Meredith d'Ambrosio | Harold Danko, Kevin Eubanks | 1985 | JS | | It's Your Dance | | Vocal |
| Gonzalo Rubalcaba | Haden, DeJohnette | 1991 | JS | Blue Note | The Blessing | | Latin/contemporary |
| John Patitucci | Bill Stewart | 1998 | JS | Concord | Now | | Contemporary |
| David Murray Octet | | 2000 | JS | Justin Time | Octet Plays Trane | | Free/avant |

### 255. It's the Talk of the Town
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| Glen Gray & Casa Loma Orch. (**first**, partial) | Kenny Sargent | 1933 (session date not found) | JS, Wikipedia | Brunswick (Sept 1933) | | ~3:00 | Dance band |
| Fletcher Henderson | Coleman Hawkins | 1933 (day not found) | JS, DAHR title | Columbia W265136 | Blue Rhythm (Naxos) | ~3:00 | Swing |
| Roy Eldridge | | 1944 (JS) | JS | | Little Jazz Giant | | Swing |
| Dexter Gordon | | date not found | JS sample | Dial | On Dial | | Bebop |
| Dizzy Gillespie / Stan Getz | Oscar Peterson Trio, Max Roach | 1953 | JS | Verve | Diz and Getz | | Bebop/cool |
| Coleman Hawkins / Sir Charles Thompson | | 1954 | JS | Vanguard | For the Ears | | Mainstream |
| Erroll Garner | | date not found | JS sample | | Solitaire | | Piano |
| Milt Buckner | | 1975–77 | JS sample title | Black & Blue | Green Onions | | Organ |

### 256. Flying Home
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| Benny Goodman Sextet (**first**) | Charlie Christian, Lionel Hampton, Fletcher Henderson | 1939-10 (partial: Oct 2 vs Nov 6 disputed) | JS, Wikipedia, DownBeat | Columbia | Benny Goodman Sextet feat. Charlie Christian | ~2:45 | Swing |
| Charlie Barnet | | 1940-05-08 | Wikipedia | Bluebird B-10794 | | | Big band |
| Lionel Hampton | Illinois Jacquet, Milt Buckner arr. | 1942-05-26 | allaboutjazz / discography | Decca 18394 | | ~3:00 | Swing/jump |
| Teddy Wilson Sextet | Sid Catlett, Ed Hall, Slam Stewart | 1944 | JS | Associated Transcriptions | Complete Associated Transcriptions 1944 | | Swing |
| Ella Fitzgerald | | 1945 (per JS; day not found) | JS | Decca | | | Vocal/scat |
| Chris Connor | | 1956 (JS) / 1959 single (Wikipedia) | partial conflict | Atlantic | | | Vocal |
| Harry James | | 1965 | Wikipedia | MGM | New Versions of Down Beat Favorites | | Big band |
| Stanley Jordan | | date not found | JS sample | | Best of Stanley Jordan | | Contemporary |
| Gary Burton | | 2001 | JS | | | | Contemporary |

### 257. Dancing in the Dark
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| Fred Waring's Pennsylvanians (**first**) | Three Waring Girls | 1931-05-18 | CJS | | | ~3:00 | Dance band |
| Bing Crosby | Victor Young Orch. | 1931-08-19 | CJS | | | | Vocal |
| Artie Shaw | Billy Butterfield | 1941-01-23 | CJS | Bluebird | The Essential Artie Shaw | ~3:20 | Swing |
| Charlie Parker with Strings | Bernie Leighton, Ray Brown, Buddy Rich | 1950-07-05 | CJS | Mercury/Clef | Charlie Parker with Strings: The Master Takes | | Bebop |
| Fred Astaire | Charlie Shavers, Flip Phillips, Oscar Peterson | 1952-12 | CJS | Verve | Steppin' Out: Astaire Sings | | Vocal |
| Sarah Vaughan | Jimmy Jones, Richard Davis, Roy Haynes | 1957-08-08 | CJS | | Sarah Vaughan Sings Broadway | | Vocal |
| Cannonball Adderley | Hank Jones, Sam Jones, Art Blakey | 1958-03-09 | CJS | Blue Note | Somethin' Else | ~4:00 | Hard bop |
| Frank Sinatra | Billy May | 1958-12-22 | CJS | Capitol | Come Dance with Me! | | Vocal |
| Diana Krall | London Symphony, Claus Ogerman | 2001-06-04 | CJS | Verve | The Look of Love | | Contemporary vocal |

### 258. I'm Confessin' That I Love You
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| Rudy Vallée (**earliest found**, partial) | | 1930-07 | search snippet (discography) | | | ~3:00 | Dance band |
| Louis Armstrong & Sebastian New Cotton Club Orch. | Lionel Hampton (dr), per JS | 1930-08-19 | Dippermouth blog | OKeh 41448 | The Essential Louis Armstrong | ~3:15 | Early jazz |
| Benny Goodman Sextet | Charlie Christian | 1940 (JS; day not found) | JS | Columbia | Benny Goodman Sextet feat. Charlie Christian | | Swing |
| Wild Bill Davison / Edmond Hall | Condon group | 1944 or 1945 (JS conflicts) | JS | Commodore | The Commodore Master Takes | | Dixieland |
| Lester Young | | 1946/47 (JS conflicts) | JS | Aladdin | Complete Aladdin Recordings | | Swing/bop |
| Lester Young / Oscar Peterson Trio | | 1952 | JS | Verve | The Complete Lester Young Studio Sessions on Verve | | Mainstream |
| Les Paul & Mary Ford | | 1952 (chart year) | JS | Capitol | | ~2:45 | Pop/guitar |
| Ruby Braff / Ellis Larkins | | date not found | JS sample | | Grand Reunion | | Mainstream |

### 259. Tiger Rag
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| Original Dixieland Jass Band (**first**) | | 1917-08-17 | Wikipedia | Aeolian-Vocalion | | ~2:30 | Early jazz |
| Original Dixieland Jass Band (hit) | | 1918-03-25 | JS, Wikipedia | Victor 18472 | | ~2:30 | Early jazz |
| Bix Beiderbecke / Wolverines | | 1924-06-20 | Wikipedia | Gennett | | | Early jazz |
| Tommy Dorsey / Eddie Lang | Jimmy Williams (b) | 1928 (day not found) | JS | | Volume 1 (Jazz Oracle) | | Early jazz |
| Duke Ellington | | 1929-01-08 | Wikipedia | | | | Big band |
| Louis Armstrong | | 1930-05-04 | Wikipedia | OKeh | | | Early jazz |
| Mills Brothers | | 1931-10-03 | Wikipedia | | | | Vocal group |
| Art Tatum | | 1933-03-21 | Wikipedia | | Piano Starts Here (a later live album; check) | ~2:00 | Stride/swing |
| Ray Noble | | 1934 (chart year) | JS | | The Hot Sides | | Dance band |
| Django Reinhardt / Hot Club | | 1934–39 (date not found) | JS | | The Very Best of 1934-1939 | | Gypsy jazz |
| Jelly Roll Morton | | 1938 (LoC) | JS | | Complete Library of Congress Recordings | | Early jazz |
| Les Paul & Mary Ford | | 1952 | JS | Capitol | Best of the Capitol Masters | ~2:10 | Pop/guitar |

### 260. Crazy Rhythm
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| Roger Wolfe Kahn & His Orch. (**first**) | Franklyn Baur | 1928-04-12 | JS | Victor | | ~3:00 | Dance band |
| Hawkins / Carter / Reinhardt / Ekyan / Combelle | Grappelli, d'Hellemmes, Benford | 1937-04-28 | Phil Schaap essay | Swing 1 | Swing Sessions Vol. 1 | ~3:00 | Swing (Paris) |
| Dave Brubeck Quartet | Paul Desmond, Joe Dodge | 1953 (day not found) | JS | Fantasy | Jazz at the College of the Pacific | | Cool |
| Hawkins & Benny Carter | | 1961-11-13/15 | thejazztome.info | Impulse! | Further Definitions | | Mainstream |
| Harry James | | date not found | JS sample | | The Best of the War Years | | Big band |
| Erroll Garner | | date not found | JS sample | | Dancing on the Ceiling (Collection Vol. 2) | | Piano |
| Jay McShann / Ralph Sutton | | date not found | JS sample | | Last of the Whorehouse Piano Players | | Piano |
