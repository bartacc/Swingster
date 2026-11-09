# Research notes: first recordings and recording dates (#701–#720, LIGHT tier)

Data file: [`src/data/songs-701-720.ts`](../src/data/songs-701-720.ts). Written November 2026.

**Status:** No Spotify call was made (the account is banned); every song has `recordings: []` with a
`// TODO pending Spotify match`. Candidates below are for the later matching.

## Method

- Credits: JazzStandards.com stub pages (local text dumps), checked against Wikipedia where an article exists.
- ClassicJazzStandards.com has no page for any tune in this batch (checked against the slug list).
- Dates: Wikipedia song/album articles, UCSB DAHR matrix pages, and search snippets from library catalogs,
  45worlds, SecondHandSongs, NEPM. No direct fetch of DAHR/jazzdisco succeeded, so most dates are secondary.
- `earliest-known` everywhere: no source literally calls any of these the first recording. Earlier
  recordings were looked for only in the sources named; no full discography was checked.
- Candidate tables: performers and albums from the JazzStandards.com "Listen and Compare" lists (album
  title only; the list gives no dates). Dates appear only where a source I read gave one; "rel." = original
  release year only, session date not found. Personnel left blank unless a source gave it. Lengths not known.

## Per-song findings

| # | Song | First recording | Certainty | Notes |
|---|---|---|---|---|
| 701 | A Sleepin’ Bee | House of Flowers original cast, 1955-01-09 | earliest-known | Cast album (Columbia, CBS 30th St); singer on this track unconfirmed. Wikipedia’s earliest dated jazz entry is Ernestine Anderson 1958. |
| 702 | I’ve Got a Feeling I’m Falling | Smith Ballew, 1929-04-03 | earliest-known | Wikipedia list; Lambert 04-05, Continental 04-17, Gene Austin 06-26, Waller 08-02. |
| 703 | Chinatown My Chinatown | American Quartet (Billy Murray), 1914 | earliest-known | Victor B-15555; day not found. Written 1906. |
| 704 | The Party’s Over | Bells Are Ringing cast, 1956-12-02 | earliest-known | Album session date. |
| 705 | Witchcraft | Frank Sinatra, 1957-05-20 | earliest-known | JazzStandards says 1951; Take Five revue claim disputed. |
| 706 | Reflections | Monk Trio (Prestige), 1952 | earliest-known | Oct 15 vs Dec 18, 1952 conflict; year only. |
| 707 | Send in the Clowns | Frank Sinatra, 1973 | earliest-known | Cast album and Bobby Short undated in Wikipedia; earlier version possible. |
| 708 | A Felicidade | João Gilberto, 1959 | earliest-known | Odeon 14.491; no session date. JS stub lists Salvet under music; Wikipedia says he wrote the French lyric, so placed under lyrics. |
| 709 | Strollin’ | Horace Silver Quintet, 1960-07-08 | earliest-known | Horace-Scope; "8th" from Radio Swiss Jazz/track list. |
| 710 | Robbin’s Nest | Illinois Jacquet, 1947-05-21 | earliest-known | NEPM + discography listing; DAHR shows a later Basie version (1947-12-12). |
| 711 | Squatty Roo | Johnny Hodges, 1941-07-03 | earliest-known | DAHR PBS-061346; Bluebird B-11447 issued Feb 1942. Personnel sources conflict, so none stated. |
| 712 | Jumpin’ with Symphony Sid | none | null | Sources conflict: SecondHandSongs "October 1946 / January 1947", another site Dec 1947. No agreed date. |
| 713 | Desafinado | none | null | Gilberto 78 listed as 1958 or 1959 (release only); no session date found. |
| 714 | The Mooche | Ellington/OKeh, 1928-10-01 | earliest-known | DAHR W401175; Victor remake 1928-10-30. JS year 1929. |
| 715 | Loveless Love | Ernest Hare, 1921-01-04 | earliest-known | Edison 7717; Noble Sissle Jan 1921 (Pathé 20493) undated, may be earlier. |
| 716 | Candy | Mercer/Pied Pipers/Stafford, 1944-12-06 | earliest-known | 45worlds master listing; partly confirmed. |
| 717 | What Are You Doing the Rest of Your Life | Michael Dees (film), 1969 | earliest-known | Released 1969-12-21; session date not found. A 1938 Ted Weems title is not shown to be the same song. |
| 718 | Isfahan | Ellington orchestra, 1963 | earliest-known | Studio Sessions New York 1963 (issued 1988); July 18, 1963 from one sheet-music listing. Famous version Dec 1966. |
| 719 | Somewhere | West Side Story cast, 1957-09-29 | earliest-known | Wikipedia mirror/track database. |
| 720 | Estate | none | null | Written 1960 (Martino/Brighetti); no dated first recording found. |


## Per-song detail

### 701. A Sleepin’ Bee — `earliest-known`
- First recording: House of Flowers original cast, 1955-01-09. Cast album (Columbia, CBS 30th St); singer on this track unconfirmed. Wikipedia’s earliest dated jazz entry is Ernestine Anderson 1958.

### 702. I’ve Got a Feeling I’m Falling — `earliest-known`
- First recording: Smith Ballew, 1929-04-03. Wikipedia list; Lambert 04-05, Continental 04-17, Gene Austin 06-26, Waller 08-02.

### 703. Chinatown My Chinatown — `earliest-known`
- First recording: American Quartet (Billy Murray), 1914. Victor B-15555; day not found. Written 1906.

### 704. The Party’s Over — `earliest-known`
- First recording: Bells Are Ringing cast, 1956-12-02. Album session date.

### 705. Witchcraft — `earliest-known`
- First recording: Frank Sinatra, 1957-05-20. JazzStandards says 1951; Take Five revue claim disputed.

### 706. Reflections — `earliest-known`
- First recording: Monk Trio (Prestige), 1952. Oct 15 vs Dec 18, 1952 conflict; year only.

### 707. Send in the Clowns — `earliest-known` (changed in sweep: was Sinatra 1973)
- First recording: Frank Sinatra, 1973. Cast album and Bobby Short undated in Wikipedia; earlier version possible.
- **Sweep:** Checked Sondheim Guide (cast album recorded March 18, 1973, Columbia 30th Street, Lieberson; read) and search results (Ovrtur gives March 4, 1973; Sinatra’s album sessions June 4–Aug 20, 1973). Changed to the original Broadway cast (Glynis Johns), `1973-03` (day disputed). Source: https://sondheimguide.com/nightrecs.html

### 708. A Felicidade — `earliest-known`
- First recording: João Gilberto, 1959. Odeon 14.491; no session date. JS stub lists Salvet under music; Wikipedia says he wrote the French lyric, so placed under lyrics.

### 709. Strollin’ — `earliest-known`
- First recording: Horace Silver Quintet, 1960-07-08. Horace-Scope; "8th" from Radio Swiss Jazz/track list.

### 710. Robbin’s Nest — `earliest-known`
- First recording: Illinois Jacquet, 1947-05-21. NEPM + discography listing; DAHR shows a later Basie version (1947-12-12).

### 711. Squatty Roo — `earliest-known`
- First recording: Johnny Hodges, 1941-07-03. DAHR PBS-061346; Bluebird B-11447 issued Feb 1942. Personnel sources conflict, so none stated.

### 712. Jumpin’ with Symphony Sid — `earliest-known` (changed in sweep: was null)
- First recording: none. Sources conflict: SecondHandSongs "October 1946 / January 1947", another site Dec 1947. No agreed date.
- **Sweep:** Read the Discogs release notes via the Discogs API: Blue Note’s 1995 Complete Aladdin Recordings puts tracks 1-17 to 2-4 (incl. this tune) in Chicago, October 1946; the 1978 Aladdin Sessions LP put the same Chicago session on Feb. 18, 1947 (the 1995 notes give Feb. 18, 1947 to a Los Angeles session instead). SecondHandSongs (search snippet) says Oct 1946 / Jan 1947; one liner summary says Dec 1947. Set Lester Young Sextet, `1946-10`, following the newer notes, conflict explained. Sources: https://www.discogs.com/release/2595673 , https://www.discogs.com/release/4814900

### 713. Desafinado — `documented` (changed in sweep: was null)
- First recording: none. Gilberto 78 listed as 1958 or 1959 (release only); no session date found.
- **Sweep:** Time Out Lisboa (read) says the first recording (“primeiro registo”) was by João Gilberto on Nov 10, 1958; the same date is in other bossa nova histories seen in search. Set João Gilberto, `1958-11-10`, documented. Source: https://www.timeout.pt/lisboa/pt/musica/dez-versoes-de-desafinado

### 714. The Mooche — `earliest-known`
- First recording: Ellington/OKeh, 1928-10-01. DAHR W401175; Victor remake 1928-10-30. JS year 1929.

### 715. Loveless Love — `earliest-known`
- First recording: Ernest Hare, 1921-01-04. Edison 7717; Noble Sissle Jan 1921 (Pathé 20493) undated, may be earlier.

### 716. Candy — `earliest-known`
- First recording: Mercer/Pied Pipers/Stafford, 1944-12-06. 45worlds master listing; partly confirmed.

### 717. What Are You Doing the Rest of Your Life — `earliest-known`
- First recording: Michael Dees (film), 1969. Released 1969-12-21; session date not found. A 1938 Ted Weems title is not shown to be the same song.

### 718. Isfahan — `earliest-known`
- First recording: Ellington orchestra, 1963. Studio Sessions New York 1963 (issued 1988); July 18, 1963 from one sheet-music listing. Famous version Dec 1966.

### 719. Somewhere — `earliest-known`
- First recording: West Side Story cast, 1957-09-29. Wikipedia mirror/track database.

### 720. Estate — `earliest-known` (changed in sweep: was null)
- First recording: none. Written 1960 (Martino/Brighetti); no dated first recording found.
- **Sweep:** Italian Wikipedia (read): Martino’s 45 Estate / Ed è subito sera (La Voce del Padrone) was issued in 1960; infobox date July 12, 1960 is a release date. No session date found. Set Bruno Martino, `1960`. Source: https://it.wikipedia.org/wiki/Estate_(Bruno_Martino)

## Pending Spotify match

Columns: Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style. `*` = first recording.

### 701. A Sleepin’ Bee
| Performer | Personnel | Date | Source | Release | Album | Len | Style |
|---|---|---|---|---|---|---|---|
| House of Flowers cast* | | 1955-01-09 | AllMusic/Sony listing | Columbia 1955 | House of Flowers (cast) | | Show |
| Ernestine Anderson | | | | rel. 1958 | Ernestine Anderson | | Vocal jazz |
| Nancy Wilson/Cannonball Adderley | Cannonball Adderley | | | rel. 1961 | Nancy Wilson/Cannonball Adderley | | Soul jazz |
| Mel Tormé | | | | rel. 1960 | Mel Tormé Swings Shubert Alley | | Vocal jazz |
| Johnny Hartman | | | | rel. 1963 | I Just Dropped By to Say Hello | | Vocal jazz |

### 702. I’ve Got a Feeling I’m Falling
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Smith Ballew* | | 1929-04-03 | Wikipedia | OKeh 41238 | (compilation) | | Dance band |
| Fats Waller | | 1929-08-02 | Wikipedia | Victor 22092 | | | Early jazz |
| Earl Hines Trio | | 1944-02-26 | Wikipedia | Signature | | | Swing |
| Benny Goodman Sextet | | | | | Benny Goodman Sextet | | Swing |
| Louis Armstrong All-Stars | | | | | Satch Plays Fats | | Dixieland |
| Dinah Washington | | | | | Complete Dinah Washington on Mercury Vol. 5 | | Vocal jazz |

### 703. Chinatown My Chinatown
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| American Quartet (Billy Murray)* | | 1914 (day not found) | Wikipedia | Victor | | | Pop |
| Red Nichols & His Five Pennies | Benny Goodman, clarinet | 1929-08-29 | Wikipedia | Brunswick | | | Early jazz |
| Fletcher Henderson | | 1930-10-03 | Wikipedia | Columbia | | | Big band |
| Jack Teagarden | | | | | Jazz Masters | | Dixieland |
| Slam Stewart/Slim Gaillard | Leo Watson | | | | Ice Cream on Toast 1937–’47 | | Swing/novelty |

### 704. The Party’s Over
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Bells Are Ringing cast (Judy Holliday)* | | 1956-12-02 | library catalog | Columbia | Bells Are Ringing | | Show |
| Nat King Cole | | | | rel. 1957 | Just One of Those Things | | Vocal jazz |
| Blossom Dearie | | | | rel. 1959 | Sings Comden and Green | | Vocal jazz |
| Julie London | | | | rel. 1960 | Around Midnight | | Vocal jazz |
| Anita O’Day/Cal Tjader | | | | rel. 1962 | Time for 2 | | Latin/vocal |
| Gene Ammons | | | | rel. 1961 | Late Hour Special | | Soul jazz |

### 705. Witchcraft
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Frank Sinatra* | Nelson Riddle arr. | 1957-05-20 | Wikipedia | Capitol, Dec 1957 | | | Vocal pop/jazz |
| Bill Evans | | | | rel. 1959 | Portrait in Jazz | | Modern/trio |
| Chris Connor | | | | rel. 1959 | Witchcraft | | Vocal jazz |
| Ella Fitzgerald | | | | rel. 1961 | Ella Returns to Berlin | | Vocal jazz |
| Donald Byrd | | | | | Byrd in Hand | | Hard bop |
| Shorty Rogers | | | | | Jazz Waltz | | West Coast |

### 706. Reflections
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Thelonious Monk Trio* | | 1952 (10-15 or 12-18) | Wikipedia/search | Prestige | Thelonious / Thelonious Monk Trio | | Bebop |
| Sonny Rollins | | | | | Volume Two (RVG) | | Hard bop |
| Stan Getz | | | | | Reflections | | Cool/Latin |
| Wynton Marsalis | | | | | Standard Time Vol. 4 | | Contemporary |

### 707. Send in the Clowns
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Frank Sinatra* | Gordon Jenkins arr. | 1973 | Wikipedia | Reprise | Ol’ Blue Eyes Is Back | | Vocal |
| Sarah Vaughan | | | | | (Ken Burns Jazz) | | Vocal jazz |
| Carmen McRae | | | | | Black Magic | | Vocal jazz |
| Zoot Sims/Bucky Pizzarelli | Buddy Rich | | | | Somebody Loves Me | | Swing |
| Stan Kenton | | | | | Kenton ’76 | | Big band |

### 708. A Felicidade
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| João Gilberto* | | 1959 (day not found) | Wikipedia | Odeon 14.491 | | | Bossa nova |
| Billy Eckstine | | | | rel. 1963 | Now Singing in 12 Great Movies | | Vocal |
| Charlie Byrd | | | | rel. 1964 | Byrd Song | | Bossa/jazz |
| Ramsey Lewis Trio | | | | rel. 1965 | The In Crowd | | Soul jazz |
| Joe Henderson | | | | rel. 1995 | Double Rainbow | | Contemporary |

### 709. Strollin’
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Horace Silver Quintet* | Blue Mitchell, Junior Cook, Gene Taylor, Roy Brooks | 1960-07-08 | Radio Swiss Jazz; Wikipedia | Blue Note, Nov 1960 | Horace-Scope | | Hard bop |
| George Shearing | | | | | September in the Rain | | Cool |
| Charlie Barnet | | | | | (unlisted) | | Swing |
| Chet Baker–Stan Getz | | | recorded June 1985 (Chet Baker album, Münster) | Enja 1986 | Strollin’ (Chet Baker) | 9:10 | Cool |

### 710. Robbin’s Nest
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Illinois Jacquet* | Sir Charles Thompson, Joe Newman, Leo Parker, Al Lucas, Shadow Wilson | 1947-05-21 | NEPM; AAJ | Apollo 769 | The Fabulous Apollo Sessions | | Swing/bop |
| Count Basie Orchestra | | 1947-12-12 | DAHR | Victor | | | Big band |
| Ella Fitzgerald/Day Dreamers | | | DAHR Decca 74393 (date not read) | | | | Vocal |
| Claude Thornhill | | | | | Great Dance Favorites | | Dance band |
| Buck Clayton All Stars | | | | | Basel 1961 | | Mainstream |

### 711. Squatty Roo
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Johnny Hodges Orchestra* | | 1941-07-03 | DAHR | Bluebird B-11447 (1942) | Jazz Masters 35 | 2:24 | Swing |
| Ahmad Jamal Trio | | | | | Ahmad’s Blues | | Piano trio |
| Ray Brown/Milt Jackson/Oscar Peterson | | | | | What’s Up? | | Mainstream |
| Ella Fitzgerald | | | | | Ellington Song Book | | Vocal jazz |
| Clare Fischer | | | | | On a Turquoise Cloud | | Contemporary |

### 712. Jumpin’ with Symphony Sid
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Lester Young (Aladdin) | | 1946 or 1947 unresolved | SecondHandSongs / other | Aladdin | Complete Aladdin Recordings | | Swing/bop |
| Charlie Parker | | | | | New York Anthology 1950–54 | | Bebop |
| Django Reinhardt | | | | | Django on the Radio | | Radio broadcast |
| George Shearing | | | | | September in the Rain | | Cool |
| Poncho Sanchez | | | | | A Night at Kimball’s East | | Latin |

### 713. Desafinado
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| João Gilberto | | not found | | Odeon 78, 1958 or 1959 | Chega de Saudade | | Bossa nova |
| Stan Getz/Charlie Byrd | | | | rel. 1962 | Jazz Samba | | Bossa/cool |
| Ella Fitzgerald | | | | 1962 single | Jukebox Ella Vol. 1 | | Vocal jazz |
| Julie London | | | | | Very Best of Julie London | | Vocal |
| Stan Getz | | | | | Getz/Gilberto | | Bossa nova |

### 714. The Mooche
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington Orchestra* | Bubber Miley, Lonnie Johnson, Barney Bigard, Baby Cox | 1928-10-01 | DAHR W401175; Wikipedia | OKeh 8623 | (Ellington early compilations) | ~3:20 | Early jazz |
| Ellington (Victor remake) | | 1928-10-30 | Wikipedia | Victor | | | Early jazz |
| Ellington & Louis Armstrong | | | | | The Great Summit | | Mainstream |
| Toots Thielemans | | | | | Live in the Netherlands | | Mainstream |
| Pierre Dørge New Jungle Orchestra | | | | | Live at Birdland | | Contemporary |

### 715. Loveless Love
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Ernest Hare* | | 1921-01-04 | DAHR/UCSB | Edison 7717 | | | Pop |
| Noble Sissle Sizzling Syncopators | | Jan 1921 (day unconfirmed) | search snippet | Pathé 20493 | | | Early jazz |
| Casa Loma Orchestra | | | | | Essence of Swing | | Swing |
| Louis Armstrong | | | | | Swinging with the Mills Brothers | | Mainstream |
| Harry James | | | | | Bandstand Memories | | Swing |

### 716. Candy
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Johnny Mercer/Pied Pipers/Jo Stafford* | | 1944-12-06 (partly confirmed) | 45worlds | Capitol 183 (Feb 1945) | Capitol Collectors Series | | Pop/swing |
| Nat King Cole | | | | | After Midnight | | Vocal jazz |
| Dinah Shore | | | | RCA Victor 20-1632 (1945) | | | Pop |
| Candy Dulfer | | | | | Candy Store | | Contemporary |

### 717. What Are You Doing the Rest of Your Life
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Michael Dees (film)* | | 1969 | Wikipedia | rel. 1969-12-21 | The Happy Ending soundtrack | 3:34 | Film |
| Sarah Vaughan/Michel Legrand | | 1972 | Wikipedia | | Sarah Vaughan with Michel Legrand | | Vocal jazz |
| Bill Evans | | | | | From Left to Right | | Modern |
| Mel Tormé | | | | | Live at the Maisonette | | Vocal jazz |
| Woody Herman | | | | | Thundering Herd | | Big band |

### 718. Isfahan
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington Orchestra | Johnny Hodges | 1966-12 (Dec 19–21 per one listing) | Wikipedia | RCA/Bluebird 1967 | The Far East Suite | 4:02 | Big band |
| Ellington (1963 studio)* | | 1963 (07-18 per one listing) | Wikipedia | issued 1988 | Studio Sessions New York 1963 | | Big band |
| Joe Henderson | | | | rel. 1992 | Lush Life | | Contemporary |
| Joe Pass | | | | rel. 1985 | (medley) | | Guitar |
| Art Farmer | | | | rel. 1987 | | | Mainstream |

### 719. Somewhere
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| West Side Story cast (Reri Grist)* | | 1957-09-29 | Wikipedia mirror | Columbia, Oct 1957 | West Side Story (OBC) | | Show |
| Dave Brubeck Quartet | | | | | West Side Story and Wonderful Town | | Cool |
| Cannonball/Nat Adderley | | | | | Nat Adderley and Cannonball Adderley | | Hard bop |
| Oscar Peterson Trio | | | | | For Lovers | | Mainstream |
| Stan Kenton | | | | | West Side Story | | Big band |

### 720. Estate
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Bruno Martino | | 1960? | not confirmed | | | | Italian pop |
| Chris Botti | | | | | Italia | | Contemporary |
| Eliane Elias | | | | | Bossa Nova Stories | | Bossa |
| Lynne Arriale Trio | | | | | Live at Montreux | | Piano trio |
| Toots Thielemans | | | | | Only Trust Your Heart | | Mainstream |
