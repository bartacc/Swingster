# Research notes: first recordings and recording dates (#441–#460, LIGHT tier)

Data file: [`src/data/songs-441-460.ts`](../src/data/songs-441-460.ts). Written November 2026.

**Status:** Spotify was not used (account banned). Every song has `recordings: []` marked
`// TODO pending Spotify match`; candidates are in the last section. None of these 20 tunes has a
ClassicJazzStandards.com page; JazzStandards.com has only stubs (credits plus audio samples).

## Method

Sources: local JazzStandards.com stub text (credits, "Listen and Compare" performers), Wikipedia song
articles (facts and dated recordings), plus searches for DAHR / Library of Congress / discography
listings. Dates are session dates, never reissue dates. `documented` only when a source says "first
recording" outright; otherwise `earliest-known`. Candidate rows from the JazzStandards.com sample lists
usually lack session dates ("session date not found") and personnel is left blank unless read.

## Per-song findings

- **441. Chloe** `documented`: Douglas Richardson, Columbia, Los Angeles, Sept 1927 (Wikipedia: "the first recording"). First instrumental: Victor All-Star Orchestra, Dec 1927. Eva Taylor 1928-06-02 (Okeh). Armstrong did not record it in 1927 (vocal 1952).
- **442. Dream** `earliest-known` (changed in sweep: was null): Pied Pipers (June Hutton) on Capitol, charted No. 1 in March 1945; Wikipedia gives no session date. Mercer wrote it as his radio theme in 1944.
  - **Sweep:** now The Pied Pipers (June Hutton, lead; Paul Weston Orchestra), 1945, earliest-known. Capitol 185 (matrix 512), the hit version; its session date was not found. 45worlds dates the record to February 1945, so the year shown is its release year, and it was on sale before Frank Sinatra’s Columbia session (March 6, 1945, per a MusicBrainz listing). The session could fall in late 1944, after June Hutton joined the group. No source calls it the first recording.
- **443. So in Love** `earliest-known`: Dinah Shore, Columbia 38399, Dec 1948 (Wikipedia). Tommy Dorsey/Denny Dennis, Dick Haymes and the cast album are dated only "1948". Crosby 1949-01-04.
- **444. Teach Me Tonight** `earliest-known`: Janet Brace, 1954 ("apparently the first", Wikipedia; charted 1954-10-23). No session date.
- **445. Night We Called It a Day** `earliest-known`: Sinatra, Bluebird 11463, 1942 (Wikipedia). JazzStandards.com year 1944 vs Wikipedia 1941 publication: WARN explained in note.
- **446. They Didn't Believe Me** `earliest-known`: Grossmith Jr. and De Rance, HMV 04129, 1915-06-08 (Wikipedia). Green/Macdonough "1915" undated.
- **447. The Breeze and I** `earliest-known`: Jimmy Dorsey/Bob Eberly, 1940-04-18, Decca 3150 (Wikipedia). Instrumental original 1928 ("Andalucía"), no earlier recording found.
- **448. Air Mail Special** `earliest-known`, year only: Benny Goodman Sextet with Charlie Christian, as "Good Enough to Keep"; a library discography record gives New York 1940-02-07 and Hollywood June 1940 (another gives 1940-06-11). Sources conflict, so only 1940. Doubtful: worth checking Columbia/Christian discographies.
- **449. You Are Too Beautiful** `earliest-known`: Dick Haymes 1945-08-03, Decca 23750 (Wikipedia). Jolson's 1933 film performance is not a recording.
- **450. How About You** `earliest-known`, year only: Judy Garland 1941 (Wikipedia lists first; film Babes on Broadway). Sinatra/T. Dorsey Dec 1941.
- **451. Back in Your Own Backyard** `earliest-known`: Ruth Etting 1928-01-03, Columbia 1288-D; Jolson 1928-03-08; Eva Taylor 1928-06-02 (all Wikipedia). JazzStandards.com says 1927.
- **452. Don't You Know I Care?** `earliest-known`: Ellington, Victor, 1944-12-01 (78rpm / library discography listings; matrix D4-VB-455; vocalist Hibbler vs Sherrill unclear). Not independently cross-checked on a second discography.
- **453. I'll Be Seeing You** `earliest-known`, year only: Dick Todd, Bluebird, 1940 (Wikipedia: earliest recording); Sinatra/T. Dorsey 1940.
- **454. Who's Sorry Now?** `earliest-known`: Original Memphis Five, Victor 19052, 1923-03-22 (DAHR, LOC). Isham Jones 1923-05-04 (Wikipedia). Marion Harris and others 1923, dates not found. Credits follow the standard Snyder / Kalmar / Ruby split (the stub lists Kalmar under music).
- **455. I Could Write a Book** `earliest-known` (changed in sweep: was null): no dated recording found (Wikipedia gives none). Show introduced by Gene Kelly/Leila Ernst in Pal Joey (1940).
  - **Sweep:** now Bob Chester and His Orchestra (Bill Darnell, vocal), 1941-01-06, earliest-known. Victor matrix BS-058757-1, New York, January 6, 1941 (DAHR), issued on Bluebird B-11017, two weeks after Pal Joey opened. Joe Reichman (Marion Shaw, vocal) followed on Victor on January 28, 1941 (DAHR). One site calls Artie Shaw’s 1945 record the first studio recording, but both of these are earlier. No source calls them the first.
- **456. For Heaven's Sake** `earliest-known` (changed in sweep: was null): one amateur site says Claude Thornhill (1946, "Anthropology" on the flip); unverified, so not used. Ray McKinley/Marcy Lutes appears in DAHR in 1947 (identity of song unconfirmed). Doubtful: worth a check.
  - **Sweep:** now Ray McKinley and His Orchestra (Marcy Lutes, vocal), 1947-12-31, earliest-known. Victor matrix D7VB-3109, December 31, 1947 (DAHR), issued on Victor 20-2913, whose DAHR entry credits Bretton, Edwards and Meyer. Adele Clark’s Decca matrix L 4800 is listed in DAHR with the same date, so the two are tied; neither source calls its recording the first.
- **457. Have Yourself a Merry Little Christmas** `earliest-known`: Garland film pre-recording 1943-12-04 (Judy Room note via Wikipedia, a soundtrack recording). Decca single 1944, session date not found.
- **458. Lady Bird** `earliest-known`, month only: Tadd Dameron Sextet with Fats Navarro, Blue Note, September 1948 (Musica Jazz booklet says 1948-09-13; another listing 09-26, different lineup). Doubtful: JazzStandards.com says 1947; a Navarro alternate take is on its sample list.
- **459. All Too Soon** `earliest-known`, year only: Ellington, 1940 (Wikipedia). Mildred Bailey 1941-06-13 earliest cover.
- **460. Fools Rush In** `earliest-known`: Tommy Dorsey/Sinatra 1940-03-29; Tony Martin and Glenn Miller/Eberle 1940-03-31 (Wikipedia). "Shangrila" 1936 instrumental, no recording found.

## Pending Spotify match

"First" marks the row used as `firstRecording`. Blank cells = not read in a source. Year-only rows: session date not found.

### 441. Chloe
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Douglas Richardson (first) | | 1927-09 | Wikipedia | Columbia | | ~3:00 | early vocal |
| Eva Taylor | | 1928-06-02 | Wikipedia | Okeh | Eva Taylor Vol. 3 (1928-1932) | ~3:00 | early jazz vocal |
| Art Tatum | | 1938 (Wikipedia; sample album says 1934–37, partial) | Wikipedia | | Classic Early Solos | ~3:00 | stride piano |
| Duke Ellington | | 1940 | Wikipedia | | | ~3:00 | swing |
| Louis Armstrong | | 1952 | Wikipedia | | All Time Greatest Hits | ~3:00 | vocal jazz |
| Milt Jackson Quartet | | session date not found | | | Soul Route | ~5:00 | hard bop |

### 442. Dream
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Pied Pipers (June Hutton), likely first | | 1944–45, date not found | Wikipedia | Capitol | | ~3:00 | vocal group |
| Ella Fitzgerald | | session date not found | | | Sings the Johnny Mercer Songbook (1964) | ~3:00 | vocal jazz |
| Dinah Washington | | 1961 (Mercury Vol. 7, month not found) | JS sample title | | Complete Dinah Washington on Mercury Vol. 7 | | vocal jazz |
| Etta James | | session date not found | | | The Second Time Around | | vocal jazz/soul |

### 443. So in Love (Am I)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Dinah Shore (first, earliest with month) | | 1948-12 | Wikipedia | Columbia 38399 | | ~3:00 | pop vocal |
| Ella Fitzgerald | | released 1956, session date not found | Wikipedia | Verve | Cole Porter Songbook | | vocal jazz |
| Frank Sinatra | | session date not found | | | Sinatra Sings Cole Porter | | vocal |
| Dinah Washington | | session date not found | | | Cole Porter Songbook Vol. 2 | | vocal jazz |
| Chick Corea Akoustic Band | | released 1989, session date not found | Wikipedia | GRP | Chick Corea Akoustic Band | | contemporary |

### 444. Teach Me Tonight
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Janet Brace (first) | | 1954, date not found | Wikipedia | | | ~3:00 | pop vocal |
| Jo Stafford | | 1954, date not found | Wikipedia | Columbia | The Columbia Hits Collection | ~3:00 | pop vocal |
| Dinah Washington | | 1954, date not found | Wikipedia | Mercury | Finest Hour | ~2:50 | R&B/jazz vocal |
| Erroll Garner | | live 1955, partial | JS sample (Concert by the Sea) | Columbia | Concert by the Sea | | piano |
| Sarah Vaughan | | session date not found | | | How Long Has This Been Going On? | | vocal jazz |

### 445. The Night We Called It a Day
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Frank Sinatra (first) | Axel Stordahl arr. | 1942 | Wikipedia | Bluebird 11463 | | ~3:00 | vocal |
| June Christy | | 1955 (Something Cool; partial, Wikipedia gives 1954–2001 range) | Wikipedia | Capitol | The Ballad Collection | | cool/West Coast vocal |
| Chet Baker | | 1957 (released 1995) | Wikipedia | | Embraceable You | | cool |
| Milt Jackson and John Coltrane | | 1959 | Wikipedia | Atlantic | Bags & Trane | | hard bop |
| Carmen McRae | | 1958 | Wikipedia | | | | vocal jazz |

### 446. They Didn't Believe Me
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Grossmith and De Rance (first, earliest dated) | | 1915-06-08 | Wikipedia | HMV 04129 | | ~3:00 | stage/pop |
| Tommy Dorsey Orchestra | | session date not found | | | Swing-Sation: Dorsey & Shaw | | swing |
| Dinah Washington | | session date not found | | | The Swingin' Miss "D" | | vocal jazz |
| Oscar Peterson Trio | | session date not found | | | Plus One | | piano trio |
| Ernestine Anderson | | session date not found | | | My Kinda Swing | | vocal jazz |

### 447. The Breeze and I
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Jimmy Dorsey (first) | Bob Eberly, vocal | 1940-04-18 | Wikipedia | Decca 3150 | | ~3:00 | swing |
| Xavier Cugat | Dinah Shore, vocal | 1940, date not found | Wikipedia | | | | Latin |
| Caterina Valente | | 1955, date not found | Wikipedia | Polydor | | | pop |
| Art Blakey and the Jazz Messengers | | live; Jazz Corner of the World album (session date not found) | JS sample | Blue Note | Meet You at the Jazz Corner of the World | | hard bop |

### 448. Air Mail Special
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Benny Goodman Sextet (first; as "Good Enough to Keep"), partly confirmed | Charlie Christian | 1940 (02-07 NY or June, Hollywood) | library discography record | Columbia | The Genius of the Electric Guitar | ~2:50 | swing |
| Lionel Hampton | | session date not found | | | | | swing |
| Ella Fitzgerald | | live 1957 (Newport, per Wikipedia) | Wikipedia | | Lullabies of Birdland? (JS sample album) | | vocal jazz/scat |
| Zoot Sims, Bucky Pizzarelli, Buddy Rich | | session date not found | | | Somebody Loves Me | | mainstream |
| Gene Harris | | session date not found | | | Big Band Soul | | soul jazz |

### 449. You Are Too Beautiful
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Dick Haymes (first, earliest dated) | | 1945-08-03 | Wikipedia | Decca 23750 | | ~3:00 | pop vocal |
| Frank Sinatra | | 1945, date not found | Wikipedia | | | | vocal |
| Cannonball Adderley | | 1955, date not found | Wikipedia | | And Strings / Jump for Joy | | cool/hard bop |
| Thelonious Monk | | 1956, date not found | Wikipedia | Riverside | The Unique Thelonious Monk | ~3:00 | modern piano |
| Sonny Rollins | | session date not found | | | Finest Hour | | hard bop |
| John Coltrane and Johnny Hartman | | 1963, session date not found | Wikipedia | Impulse! | John Coltrane and Johnny Hartman | ~5:30 | ballad/modal era |
| Sarah Vaughan | | 1982 | Wikipedia | | Crazy and Mixed Up | | vocal jazz |

### 450. How About You
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Judy Garland (first listed) | | 1941, date not found | Wikipedia | | | ~2:30 | film |
| Frank Sinatra and Tommy Dorsey | | 1941-12 | Wikipedia | | The Song Is You | ~3:00 | swing vocal |
| Frank Sinatra | | 1956 | Wikipedia | Capitol | Songs for Swingin' Lovers! | ~2:40 | vocal swing |
| Stan Getz | | session date not found | | | The Steamer | | cool/bop |
| Oscar Peterson Trio | | session date not found | | | A Jazz Odyssey | | piano trio |
| Keith Jarrett | | session date not found | | | Standards in Norway | | contemporary |

### 451. Back in Your Own Backyard
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Ruth Etting (first, earliest dated) | | 1928-01-03 | Wikipedia | Columbia 1288-D | | ~3:00 | vocal |
| Al Jolson | Bill Wirges' Orchestra | 1928-03-08 | Wikipedia | Brunswick 3867 | | ~3:00 | vocal |
| Fletcher Henderson | | 1937-03-22 | Wikipedia | Vocalion | 1924-1936? (JS sample; date mismatch, check) | | swing |
| Billie Holiday | | 1938-01-12 | Wikipedia | Vocalion | | ~3:00 | swing vocal |
| Bunny Berigan | | session date not found | | | The Very Best Of | | swing |

### 452. Don't You Know I Care?
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington (first) | vocal Al Hibbler? | 1944-12-01 | 78rpm / library listings | Victor | | ~3:00 | swing |
| Johnny Hartman | | session date not found | | | I Just Dropped By to Say Hello | | vocal jazz |
| Joe Williams | | session date not found | | | Every Day: Best of the Verve Years | | vocal jazz |
| Clifford Jordan | | session date not found | | | Mosaic | | hard bop |

### 453. I'll Be Seeing You
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Dick Todd (first) | | 1940, date not found | Wikipedia | Bluebird | | ~3:00 | pop vocal |
| Frank Sinatra and Tommy Dorsey | | 1940, date not found | Wikipedia | | | | swing vocal |
| Bing Crosby | | 1944 | Wikipedia | Decca | Millennium Collection | | pop |
| Billie Holiday | | 1944 (Commodore) | Wikipedia | Commodore | Complete Commodore Recordings | ~3:00 | vocal jazz |
| Tony Bennett | | session date not found | | | Sings the American Songbook Vol. 1 | | vocal |
| Regina Carter | | session date not found | | | I'll Be Seeing You: A Sentimental Journey | | contemporary |

### 454. Who's Sorry Now?
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Original Memphis Five (first) | | 1923-03-22 | DAHR, LOC | Victor 19052 | | ~3:00 | early jazz |
| Isham Jones | | 1923-05-04 | Wikipedia | Brunswick? (not read) | | | dance band |
| Harry James | | 1944–47 per sample album, partial | JS sample | | Feet Draggin' Blues | | swing |
| Earl Hines | | live at the Crescendo, session date not found | | | Live at the Crescendo Vol. 2 | | mainstream |
| Andre Previn | | session date not found | | | Hallelujah! | | piano |

### 455. I Could Write a Book
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| (no first recording found) | | | | | | | |
| Dinah Washington | | 1955 album | Wikipedia | EmArcy | For Those in Love | | vocal jazz |
| Miles Davis Quintet | | session date not found (Relaxin') | | Prestige | Relaxin' with the Miles Davis Quintet | ~4:20 | hard bop |
| Ella Fitzgerald | | session date not found | | Verve | Rodgers and Hart Songbook | | vocal jazz |
| Betty Carter | | session date not found | | | Finest Hour | | vocal jazz |
| Harry Connick Jr. | | 1989 film soundtrack | Wikipedia | Columbia | When Harry Met Sally... | | contemporary vocal |

### 456. For Heaven's Sake
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Claude Thornhill? (unverified, single site, 1946) | | | | | | | |
| Horace Silver Quintet | | session date not found | | Blue Note | Six Pieces of Silver | | hard bop |
| Bill Evans | | session date not found | | | Finest Hour | | piano |
| Billie Holiday | | 1958 album (Lady in Satin), partial | search listing | Columbia | Lady in Satin | | vocal |
| Blue Mitchell | | 1961 | search listing | | | | hard bop |
| McCoy Tyner | | 1963 | search listing | | | | modern |

### 457. Have Yourself a Merry Little Christmas
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Judy Garland (first: film pre-recording) | | 1943-12-04 | Wikipedia via Judy Room | MGM / Decca 1944 | | ~2:50 | film vocal |
| Frank Sinatra | | 1948 original lyrics; 1957 revised | Wikipedia | Capitol | A Jolly Christmas | ~3:15 | vocal |
| Ella Fitzgerald | | 1960 | Wikipedia | Verve | Ella Wishes You a Swinging Christmas | | vocal jazz |
| Kenny Burrell | | session date not found | | Verve | Have Yourself a Soulful Little Christmas | | soul jazz |
| Diana Krall | | session date not found | | | Christmas Songs | | contemporary |

### 458. Lady Bird
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Tadd Dameron Sextet (first, month only) | Fats Navarro, Allen Eager, Wardell Gray, Curly Russell, Kenny Clarke | 1948-09 (13th per Musica Jazz) | Musica Jazz booklet | Blue Note | The Fabulous Fats Navarro | ~3:00 | bebop |
| Art Blakey Jazz Messengers | | live, Cafe Bohemia 1955, partial | JS sample | Blue Note | At the Cafe Bohemia Vol. 1 | | hard bop |
| Stan Getz | | session date not found | | | European Friends / The Song Is You | | cool |
| Ted Heath Band | | session date not found | | | The Very Best Of | | big band |

### 459. All Too Soon
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington (first) | Blanton-Webster band | 1940 | Wikipedia | | Never No Lament (reissue) | ~3:00 | swing |
| Mildred Bailey | | 1941-06-13 | Wikipedia | Decca 3888B | | ~3:00 | vocal |
| Sarah Vaughan | | 1944–46 | Wikipedia | | Duke Ellington Songbook Vol. 1 (1979 release) | | bebop-era vocal |
| Ben Webster | | session date not found | | | Music for Loving | | ballad tenor |
| Milt Jackson | | session date not found | | | The Ellington Album | | mainstream |

### 460. Fools Rush In
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Tommy Dorsey with Sinatra (first, earliest dated) | | 1940-03-29 | Wikipedia | | | ~3:00 | swing |
| Glenn Miller with Ray Eberle | | 1940-03-31 | Wikipedia | Bluebird B-10728 | | ~3:00 | swing |
| Billy Eckstine | | 1947, date not found | Wikipedia | MGM | | | vocal |
| Stan Getz | Jimmy Raney | 1952, date not found | Wikipedia | Roost | Complete Roost Recordings | | cool |
| Count Basie | Thad Jones arr. | 1959 (month not found) | Wikipedia | Roulette | Dance Along with Basie | | big band |
| Etta Jones | | session date not found | | | Something Nice | | vocal jazz |
| Johnny Hartman | | 1966 | Wikipedia | | Unforgettable | | vocal jazz |
| Ricky Nelson | | 1963 | Wikipedia | Decca | | | pop |
