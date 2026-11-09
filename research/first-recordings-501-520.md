# Research notes: first recordings and recording dates (#501–#520)

LIGHT tier. Data file: [`src/data/songs-501-520.ts`](../src/data/songs-501-520.ts). Written November 2026.

**Status:** no Spotify track has been matched (the account is banned and Spotify was not called). Every song has `recordings: []` marked `// TODO pending Spotify match`; the candidates are in the last section.

## Method

- JazzStandards.com stub pages (local page text) for credits and the "Listen and Compare" samples. None of these 20 tunes has a ClassicJazzStandards.com page.
- Wikipedia song articles for facts and recording dates; UCSB DAHR (via search-result snippets, pages not opened) for 78-rpm session dates.
- Dates are session dates, never release dates. `documented` only where Wikipedia explicitly says a recording was the first (#512, #513, #514); all others `earliest-known`, or `null`.
- "Date not found" in tables means only an album/sample is known from the JazzStandards.com list. Key personnel and albums are filled only where a source I read gave them.

## Per-song findings

### 501. Birth of the Blues — `earliest-known`
- Leo Reisman, Columbia W142386 (701-D), take dated 1926-07-12 per DAHR snippet. Paul Whiteman, Victor BVE-36036, 1926-08-11, both takes marked destroyed. Wikipedia lists Whiteman, Harry Richman and The Revelers for 1926 without dates. Partly confirmed.
### 502. Main Stem — `earliest-known`
- Ellington, Victor PBS-072438, 1942-06-26 Hollywood; issued 1944 (Victor 20-1556). One FITT listing gives a different matrix number; the date agrees.
### 503. Day In, Day Out — `earliest-known`
- Bob Crosby/Helen Ward, Decca 66000, 1939-07-24 (DAHR). Wikipedia names Helen Forrest with Artie Shaw (Bluebird, 1939) as earliest but with no date; unresolved.
### 504. Nuages — `earliest-known`, year only
- Django Reinhardt 1940; sources conflict between 1 October and December 1940 sessions (one low-quality mirror says 1940-10-01), so only the year is used.
### 505. Motherless Child — `earliest-known`
- Paul Robeson, Victor BVE-34077, 1926-01-07 Camden (DAHR). Wikipedia cites Discogs 1926-05-28 for the same artist; DAHR session date preferred. Jazz-era Burleigh credit per JazzStandards.com.
### 506. Emily — `earliest-known` (changed in sweep: was null)
- Sinatra, Jack Jones and Andy Williams all recorded it in 1964 (Wikipedia, year only); no source orders them, so no single first recording is named. Tony Bennett's Mandel-arranged version is 1965-12-28.
- **Sweep:** Sinatra 1964-10-03 (Wikipedia album article for Softly, as I Leave You: “Tracks 1, 3 and 7 recorded on October 3, 1964”, track 1 = Emily). Williams/Jones singles released Nov 1964, no session dates (Wikipedia Dear Heart).
### 507. Everybody Loves My Baby — `earliest-known`
- Clarence Williams' Blue Five with Armstrong, 1924-11-06, Okeh 8181 (Wikipedia).
### 508. People — `earliest-known`
- Streisand single 1963-12-20 (Wikipedia). Cast recording undated.
### 509. All Through the Night — `earliest-known` (changed in sweep: was null)
- Wikipedia gives only "1935" for Whiteman/Bob Lawrence and Harry Rosenthal/Helen Ward; no dates, no order, and the show opened in 1934, so none is named.
- **Sweep:** Whiteman/Bob Lawrence, Victor BS-84773, 1934-10-26, issued Victor 24770 (DAHR snippet; 45worlds snippet same date). Dorsey Bros 1934-11-27 (discography table snippet). Sondheim Guide lists 1934 Kemp/Dorsey/Whiteman 78s without session dates.
### 510. Move — `earliest-known`
- Miles Davis Nonet, Capitol, 1949-01-21. Possible earlier Royal Roost performance (1948-09-18 per a search snippet) and an unsourced 1948-11-29 on SecondHandSongs; unverified.
### 511. Joy Spring — `earliest-known`
- Clifford Brown–Max Roach, 1954-08-06 Los Angeles (Wikipedia).
### 512. Waltz for Debby — `documented`, year only
- Wikipedia says Evans first recorded it on New Jazz Conceptions (1956); no session date given.
### 513. At the Jazz Band Ball — `documented`
- ODJB, 1917-09-03 New York, as "At the Jass Band Ball" (Wikipedia).
### 514. Frankie and Johnny — `documented`, year only
- Gene Greene, London, 1912 (Wikipedia). A blog says December 1912 (Pathé); unverified.
### 515. I'm Gonna Sit Right Down... — `earliest-known`
- Fats Waller and His Rhythm, 1935-05-08 (Wikipedia).
### 516. Carioca — `earliest-known`, year only
- Max Steiner/RKO Orchestra soundtrack record, 1933 (Wikipedia). A Victor side by the Edgewater Beach Hotel Orchestra (BS-77169) may be dated 12/2/1933 per a DAHR snippet; ambiguous format, should be checked.
### 517. When Sunny Gets Blue — `earliest-known`
- Johnny Mathis, 1956-09-21 (Wikipedia).
### 518. There's No You — `earliest-known`
- Sinatra 1944-11-14 (Wikipedia). A V-Disc dated 1944-10-11 was mentioned in a search result; unverified.
### 519. The Peanut Vendor — `earliest-known`, year only
- Rita Montaner, Columbia, 1928 (could be 1927 per Wikipedia).
### 520. Swinging the Blues — `earliest-known`
- Count Basie, Decca 63289-A, 1938-02-16 (DAHR).

## Pending Spotify match

Columns: Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style. "(1st)" marks the first recording as stored in the data file.

### 501 Birth of the Blues
| Performer | Personnel | Session | Source | Release | Likely album | Length | Style |
|---|---|---|---|---|---|---|---|
| Leo Reisman Orchestra (1st, partly confirmed) | | 1926-07-12 | DAHR snippet | Columbia 701-D | | ~3:00 | Dance band |
| Paul Whiteman Orchestra | | 1926-08-11 (partly; takes destroyed) | DAHR snippet | Victor | | ~3:00 | Dance band |
| Kid Ory | | date not found | JS sample | | Kid Ory Plays the Blues | | New Orleans revival |

### 502 Main Stem
| Duke Ellington Famous Orchestra (1st) | Ellington, Ray Nance, Rex Stewart, Joe Nanton, Lawrence Brown | 1942-06-26 | DAHR/FITT | Victor 20-1556 (1944) | | ~3:00 | Swing |
| Johnny Hodges | | date not found | JS sample | | Everybody Knows | | Swing |
| Oscar Peterson | | date not found | JS sample | | Oscar Peterson Plays Duke Ellington | | Piano trio |
| Jimmy Smith | | date not found | JS sample | | Fourmost | | Soul jazz/organ |
| Oliver Nelson | | date not found | JS sample | | Main Stem | | Big band |

### 503 Day In, Day Out
| Bob Crosby/Helen Ward (1st, earliest confirmed) | | 1939-07-24 | DAHR | Decca 2703 | | ~3:00 | Swing vocal |
| Artie Shaw/Helen Forrest | | 1939, day not found | Wikipedia | Bluebird | | ~3:00 | Swing vocal |
| Horace Silver Trio | | 1953 (year only) | Wikipedia | | | | Hard bop |
| Ella Fitzgerald | | album year 1964; session not found | Wikipedia | | Ella Fitzgerald Sings the Johnny Mercer Songbook | | Vocal jazz |
| Diana Krall | | album 2006 | Wikipedia | | From This Moment On | | Contemporary |

### 504 Nuages
| Django Reinhardt (1st) | Quintette du Hot Club de France | 1940 (year only) | Wikipedia | Swing (French) 78 | | ~3:00 | Gypsy swing |
| Django Reinhardt/Grappelli | | 1946 (year only) | Wikipedia | | | | Gypsy swing |
| Paul Desmond/Ed Bickert | | 1974 (album Pure Desmond) | Wikipedia | | Pure Desmond | | Cool |
| Benny Carter | | 1994 (album) | Wikipedia | | Elegy in Blue | | Mainstream |
| Manhattan Transfer | | 1997 (album) | Wikipedia | | Swing | | Vocal jazz |

### 505 Sometimes I Feel Like a Motherless Child
| Paul Robeson (1st) | arr. Lawrence Brown | 1926-01-07 | DAHR | Victor 20013 | | ~3:00 | Spiritual |
| Louis Armstrong | | date not found | JS sample | | Louis and the Good Book | | Vocal/gospel |
| Grant Green | | date not found | JS sample | | Feelin' the Spirit | | Soul jazz |
| Ramsey Lewis Trio | | date not found | JS sample | | | | Soul jazz |
| Charlie Haden | | date not found | JS sample | | Steal Away | | Contemporary |

### 506 Emily
| Frank Sinatra | | 1964 (year only) | Wikipedia | | Softly, as I Leave You | | Vocal |
| Jack Jones | | 1964 (year only) | Wikipedia | | Dear Heart and Other Great Songs of Love | | Vocal |
| Andy Williams | | 1964 (year only) | Wikipedia | | | | Vocal |
| Tony Bennett | Johnny Mandel arr. | 1965-12-28 | blog (Tony Bennett discography) | 1966 | The Movie Song Album | | Vocal |
| Bill Evans | | 1967 (album) | Wikipedia | | Further Conversations with Myself | | Piano |
| Paul Desmond / George Shearing | | date not found | JS sample | | Summertime / Tranquillity | | Cool |

### 507 Everybody Loves My Baby
| Clarence Williams' Blue Five (1st) | Louis Armstrong | 1924-11-06 | Wikipedia | Okeh 8181 | | ~3:00 | Early jazz |
| Boswell Sisters | | 1932-02-24 | Wikipedia | Brunswick | | | Vocal |
| Fats Waller | | 1940 (year only) | Wikipedia | RCA Victor | | | Swing |
| Firehouse Five Plus Two | | 1949-10-08 | Wikipedia | Good Time Jazz | | | Dixieland revival |
| Thad Jones/Mel Lewis, Joe Williams | | date not found | JS sample | | One More for My Baby | | Big band |

### 508 People
| Barbra Streisand (1st) | | 1963-12-20 | Wikipedia | Columbia single | | ~3:30 | Pop/Broadway |
| Ella Fitzgerald | | date not found | JS sample | | Hello, Dolly! | | Vocal jazz |
| Duke Ellington | | date not found | JS sample | | Reprise Studio Recordings | | Big band |
| Kenny Burrell | | date not found | JS sample | | Soulero | | Soul jazz |
| Wes Montgomery | | date not found | JS sample | | Movin' Wes | | Hard bop |

### 509 All Through the Night
| Paul Whiteman (Bob Lawrence) | | 1935 (year only) | Wikipedia | | | | Dance band |
| Harry Rosenthal (Helen Ward) | | 1935 (year only) | Wikipedia | | | | Dance band |
| Ella Fitzgerald | | 1956 | Wikipedia | | Cole Porter Songbook | | Vocal jazz |
| Julie London | | album 1965 | Wikipedia | | All Through the Night | | Vocal |
| Paul Desmond | | date not found | JS sample | | Easy Living | | Cool |

### 510 Move
| Miles Davis Nonet (1st, studio) | Davis, Winding, Collins, Barber, Konitz, Mulligan, Haig, Shulman, Roach; arr. John Lewis | 1949-01-21 | search snippet (Wikipedia: Birth of the Cool) | Capitol | Birth of the Cool | ~2:30 | Cool |
| Hampton Hawes Quartet | | date not found | JS sample | | Piano: East/West | | West Coast |
| Dinah Washington | | date not found | JS sample | | Jam Session | | Vocal |
| Count Basie | | date not found | JS sample | | Hall of Fame | | Big band |

### 511 Joy Spring
| Clifford Brown–Max Roach (1st) | Brown, Land, Powell, Morrow, Roach | 1954-08-06 | Wikipedia | EmArcy/Mercury | Clifford Brown and Max Roach | ~7:00 | Hard bop |
| Jack Montrose band | incl. Zoot Sims, Shelly Manne | 1954-08-12 | Wikipedia | | | | West Coast |
| Oscar Peterson Trio | | 1957 (year only) | Wikipedia | | At the Opera House | | Piano trio |
| Gary Burton | | 1961 (album) | Wikipedia | | New Vibe Man in Town | | Cool |
| Stan Getz Quartet | | 1981 (album) | Wikipedia | | The Dolphin | | Mainstream |
| Manhattan Transfer ("Sing Joy Spring") | | 1985 (album) | Wikipedia | | Vocalese | | Vocalese |

### 512 Waltz for Debby
| Bill Evans solo (1st) | | 1956 (year only) | Wikipedia | | New Jazz Conceptions | ~2:00 | Piano |
| Bill Evans Trio | Scott LaFaro, Paul Motian | 1961-06-25 | Wikipedia | 1962 | Waltz for Debby | ~7:00 | Piano trio |
| Monica Zetterlund ("Monicas vals") | | release Nov 1963 | Wikipedia | | | | Vocal |
| Tony Bennett | | release Nov 1964 | Wikipedia | | Who Can I Turn To | | Vocal |
| Cannonball Adderley | | date not found | JS sample | | Know What I Mean? | | Hard bop |

### 513 At the Jazz Band Ball
| Original Dixieland Jazz Band (1st) | | 1917-09-03 | Wikipedia | Aeolian Vocalion A1205 | | ~2:40 | Early jazz |
| ODJB | | 1918-03-19 | Wikipedia | Victor 18457 | | | Early jazz |
| Bix Beiderbecke and His Gang | | 1927 (year only) | Wikipedia | | | | Chicago jazz |
| Muggsy Spanier's Ragtime Band | | 1940 (year only) | Wikipedia | | | | Dixieland |
| Bing Crosby/Louis Armstrong | | 1960 (year only) | Wikipedia | | Bing & Satchmo | | Vocal |

### 514 Frankie and Johnny
| Gene Greene (1st) | | 1912 | Wikipedia | | | | Vaudeville |
| Gene Greene (Victor) | | 1917-03-09 | DAHR | Victor | | | |
| Bunny Berigan | | date not found | JS sample | | Big Band Bash | | Swing |
| Louis Armstrong | | date not found | JS sample | | Pops | | Early/swing |
| Anita O'Day | | date not found | JS sample | | An Evening with Anita O'Day | | Vocal |

### 515 I'm Gonna Sit Right Down and Write Myself a Letter
| Fats Waller and His Rhythm (1st) | | 1935-05-08 | Wikipedia | Victor, 1935-05-29 | | ~3:00 | Swing |
| Billy Williams | | 1957-04-03 | Wikipedia | Coral | | | Pop |
| Frank Sinatra | | 1954 (album) | Wikipedia | | Swing Easy | | Vocal |
| Sarah Vaughan | | date not found | JS sample | | Complete Sarah Vaughan on Mercury Vol. 3 | | Vocal jazz |
| Madeleine Peyroux | | 1996 (album) | Wikipedia | | Dreamland | | Contemporary |

### 516 Carioca
| Max Steiner/RKO Orchestra (1st, soundtrack) | | 1933 (year only) | Wikipedia | | | | Film |
| Edgewater Beach Hotel Orchestra | | 1933-12-02 (ambiguous format) | DAHR snippet | Victor BS-77169 | | | Dance band |
| Artie Shaw | | 1939 (year only) | Wikipedia | | Highlights from Self Portrait | | Swing |
| Chico O'Farrill | | 1951 | Wikipedia | | | | Latin jazz |
| Oscar Peterson | | 1954 | Wikipedia | | Oscar Peterson Plays Vincent Youmans | | Piano |
| Dizzy Gillespie | | date not found | JS sample | | At Newport | | Bebop |

### 517 When Sunny Gets Blue
| Johnny Mathis (Ray Conniff) (1st) | | 1956-09-21 | Wikipedia | 1956-11-05 | | ~3:30 | Vocal pop |
| Nat King Cole | | 1956-12-28 | Wikipedia | | Love Is the Thing | | Vocal jazz |
| Jeanne Lee/Ran Blake | | 1962 | Wikipedia | | The Newest Sound Around | | Vocal jazz |
| George Shearing | | 1962/63 (disputed) | Wikipedia | | Jazz Moments | | Cool |
| Blossom Dearie | | 1964 | Wikipedia | | May I Come In? | | Vocal jazz |
| McCoy Tyner | | 1964 | Wikipedia | | Today and Tomorrow | | Post-bop |
| Dexter Gordon Quartet | | 1975 | Wikipedia | | Something Different | | Hard bop |

### 518 There's No You
| Frank Sinatra / Axel Stordahl (1st) | | 1944-11-14 | Wikipedia | Columbia | | ~3:00 | Vocal |
| Jo Stafford | | 1944-12-13 | Wikipedia | Capitol | | | Vocal |
| Miles Davis | | 1955 (album) | Wikipedia | | Blue Moods | | Cool |
| Coleman Hawkins | | 1957 (album) | Wikipedia | | The Genius of Coleman Hawkins | | Swing/mainstream |
| Betty Carter | | date not found | JS sample | | The Modern Sound of Betty Carter | | Vocal jazz |

### 519 The Peanut Vendor
| Rita Montaner (1st) | | 1928 (maybe 1927) | Wikipedia | Columbia | | ~3:00 | Cuban |
| Don Azpiazú, Havana Casino Orchestra (Antonio Machín) | | 1930-05-13 | DAHR / Wikipedia | Victor BVE-62152 | | | Cuban/rumba |
| Louis Armstrong | Sebastian New Cotton Club Orchestra | 1930-12-23 | DAHR | OKeh | | | Swing |
| Stan Kenton | | 1948 (year only) | Wikipedia | Capitol | Kenton in Hi-Fi (later remake) | | Big band |
| Herbie Mann / Barney Kessel | | date not found | JS sample | | | | Latin jazz |

### 520 Swinging the Blues
| Count Basie Orchestra (1st) | Basie, Eddie Durham, Lester Young | 1938-02-16 | DAHR snippet | Decca 1880 (June 1938) | | ~2:47 | Swing |
| Leonard Feather | | date not found | JS sample | | Continental Sessions Vol. 3 | | Swing |
| Count Basie, His Instrumentalists and Rhythm | | date not found | DAHR (Victor D7VB-0886) | | | | Swing |

## Doubts worth a second look
- #501 Reisman vs Whiteman order; #516 Carioca earliest record; #518 Sinatra V-Disc; #510 Move live vs studio; #503 Shaw/Forrest date.
