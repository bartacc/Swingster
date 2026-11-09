# Research notes: first recordings and recording dates (#941–#960, LIGHT tier)

Data file: [`src/data/songs-941-960.ts`](../src/data/songs-941-960.ts). Written November 2026.

**Status:** Spotify was not used (account banned). Every song has `recordings: []` marked
`// TODO pending Spotify match`; candidates are in the last section.

## Method

- JazzStandards.com stub pages (local text dumps): credits, year, "Listen and Compare" performers.
- ClassicJazzStandards.com has **no page** for any tune in this batch (checked against the slug list).
- Wikipedia song/album articles (fetched through the API): facts, several first-recording dates.
- UCSB DAHR dates came from search-result snippets only (direct fetches return 403); SecondHandSongs
  dates are likewise from search snippets (site not fetched).
- `documented` = a source explicitly says first recording; otherwise `earliest-known`.
- Earlier versions were looked for with web searches only; nothing deeper (no Dorsey/Lunceford ledgers).

## Per-song findings

### 941. Fine and Mellow: `documented`
Billie Holiday, 1939-04-20, Commodore (Wikipedia: "first recorded"). Wikipedia dates the Sound of Jazz TV performance to 1957 (day not stated).
### 942. Four Brothers: `earliest-known`
Woody Herman, 1947-12-27, Columbia (Wikipedia). Giuffre's own recordings: 1955 album (AllMusic: sessions 1954-02-19 to 1955-01-31), 1958 *The Four Brothers Sound* (sessions 1958-06-23 to 09-01).
### 943. Christmas Time Is Here: `earliest-known`, `1965`
Album sessions 1965-09-17 to 10-28 (Wikipedia); no per-track date found. Year on JazzStandards.com (1966) is later than the TV special (Dec 1965).
### 944. Time Out: `earliest-known`
Basie, Decca matrix 62513, 1937-08-09 (DAHR via search). Only one Wikipedia-like track listing seen credits Durham alone; JazzStandards.com credits Battle and Durham, kept.
### 945. What a Wonderful World: `documented`
Louis Armstrong, 1967-08-16 (Wikipedia). Thiele = "George Douglas" pseudonym; the data lists Thiele and Weiss.
### 946. So Rare: `earliest-known`
Carl Ravell, 1937-06-04 (Wikipedia calls it the earliest recording; unclear whether first released, so not `documented`).
### 947. You Made Me Love You: `earliest-known`
Al Jolson, 1913-06-04 (Wikipedia: "one of the earliest"). Grace La Rue 1913-08-22.
### 948. Opus One: `earliest-known`
Tommy Dorsey as "Opus No. 1", 1944-11-14, Victor D4VB-1033. Anita O'Day/Krupa 1945-08-21 (78rpm listing; MusicBrainz shows a conflicting 1945-08-02 entry). Year 1943 is JazzStandards.com's.
### 949. Easy Does It — `earliest-known` (changed in sweep: was Bob Chester 1940)
Bob Chester, 1940-01-02 (DAHR BS-044546). Dorsey Victor BS-044018 has a lower matrix number; **its date was not seen, so Dorsey may be earlier.** Basie Columbia/Okeh matrix WCO 26659: 1940-03-20 per one discography, "April 1940" per SecondHandSongs. Co-writer shown as Trummy Young (one Victor label says Jimmy Young).
- **Sweep:** the old entry was Bob Chester, 1940-01-02. DAHR (search snippets): Tommy Dorsey Orchestra, Victor BS-044018, 1939-10-25, Chicago Studio A, take 2 issued on Victor 26429 (release 1939-12-08, coupled with BS-044016 “Am I proud?”). Changed to Dorsey, `earliest-known`; added two DAHR facts. Source: https://adp.library.ucsb.edu/index.php/matrix/refer/200041010

### 950. All My Life: `earliest-known`
Phil Regan, 1936-02-20 (SecondHandSongs via snippet; unverified). Willie Bryant/Taft Jordan 1936-04-09 (Victor BS-99973); Fats Waller listed "08.04.1936" (ambiguous day/month).
### 951. Straighten Up and Fly Right: `earliest-known`
King Cole Trio, 1943-11-30 (Wikipedia). JazzStandards.com says 1944. Andrews Sisters 1944 (chart year, no session date).
### 952. Maiden Voyage: `earliest-known`
Hancock, 1965-03-17 (Wikipedia). An earlier attempt on 1965-03-11 (derived from "six days earlier") was rejected and lost.
### 953. The Creole Love Call: `earliest-known`
Ellington, 1927-10-26, Victor 21137 (discography entries; New York vs Camden NJ disputed). JazzStandards.com's 1928 is the release/chart year. Composer credit on JazzStandards.com is Ellington alone; Wikipedia adds Miley and Jackson.
### 954. Singin' in the Rain: `earliest-known`
The Rounders, 1929-04-26 (SecondHandSongs via snippet; **unverified**). Cliff Edwards 1929-05-28 (Columbia 1869-D).
### 955. Idaho — `earliest-known` (changed in sweep: was Goodman 1942)
Benny Goodman, 1942-05-14. **Doubtful:** Yvonne King (Victor, 1941) and Alvino Rey (1941) mentioned without session dates, and could be earlier.
- **Sweep:** the old entry was Goodman, 1942-05-14. DAHR (search snippets): Alvino Rey Orchestra with Yvonne King, Victor BS-067885, 1941-09-19, issued Bluebird B-11331 (1941-10-24) with BS-067886; 45worlds gives the same session date. Changed to Rey/King, `earliest-known`. Source: https://adp.library.ucsb.edu/index.php/objects/refer/59936

### 956. Sweethearts on Parade: `earliest-known`
Guy Lombardo, 1928-11-10, Chicago. Dec 1928 / 1930 Armstrong versions follow.
### 957. Temptation: `earliest-known`
Bing Crosby, 1933-10-22 (Wikipedia).
### 958. Auld Lang Syne — `earliest-known` (changed in sweep: was null)
Traditional; no dated first recording found.
- **Sweep:** was null. DAHR (search snippets): Berliner matrix 899, Diamond Four, October 1897, New York, issued Berliner 899 (7-in.). Other early versions: Walter B. Rogers / Sousa’s Band Victor pre-matrix A-375, 1900-10-05; Leeds & Catlin cylinder by George J. Gaskin, 1899–1902; Edison Male Quartette cylinder 2202, “circa 1898” (tinfoil.com, read). originals.be’s claim of an 1890 Berliner recording is unsourced. Set to `1897-10`, `earliest-known`. Sources: https://adp.library.ucsb.edu/index.php/matrix/refer/2000148272 , https://tinfoil.com/cm-1212.htm

### 959. Heat Wave: `earliest-known`
Ethel Waters, 1933-10-10 (DAHR via snippet). Casa Loma/Mildred Bailey 1933 hit undated.
### 960. String of Pearls: `earliest-known`
Glenn Miller, 1941-11-08 (Wikipedia).

## Pending Spotify match

Only values read in a source are filled; blank = not found. Expected lengths left blank (not sourced).
Style notes are my classification. Fewer than 3 dated candidates for some tunes: not enough sourced dates.

### 941. Fine and Mellow
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Billie Holiday (**first**) | Frankie Newton (tp obligato) | 1939-04-20 | Wikipedia | Commodore (B-side of "Strange Fruit") | Billie Holiday Songbook / Commodore | | Vocal jazz / swing |
| Billie Holiday, The Sound of Jazz | Ben Webster, Lester Young, Vic Dickenson, Gerry Mulligan, Coleman Hawkins, Roy Eldridge, Mal Waldron | 1957 (TV broadcast; day not found) | Wikipedia | | The Sound of Jazz | | Mainstream |
| Alberta Hunter | | date not found | | | Alberta Hunter Vol. 4 (1927–c. 1946) | | Blues / vocal |
| Lou Rawls | | date not found | | | Best of Lou Rawls: Capitol Jazz & Blues Sessions | | Soul jazz / vocal |
| Gene Ammons | | date not found | | | Fine and Mellow | | Soul jazz |
| Nina Simone | | released 1959 (At Town Hall), session date not found | Wikipedia | | At Town Hall | | Vocal jazz |

### 942. Four Brothers
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Woody Herman Orchestra (**first found**) | Zoot Sims, Serge Chaloff, Herbie Steward, Stan Getz | 1947-12-27 | Wikipedia | Columbia | The Era of Woody Herman | | Big band / bebop-era swing |
| Jimmy Giuffre (1955 album) | | 1954-02-19 to 1955-01-31 (album span) | AllMusic via search | Capitol, 1955 | Four Brothers | | Cool / West Coast |
| Jimmy Giuffre, The Four Brothers Sound | overdubbed tenors | 1958-06-23 to 1958-09-01 (album span) | AllMusic via search | Atlantic, 1959 | The Four Brothers Sound | | Cool |
| Serge Chaloff | | date not found | | | Boston, 1950 | | Bebop |
| Anita O'Day; Jon Hendricks; Harry Allen | | date not found | | | Anita O'Day Sings the Winners; Sing a Song of Basie; Tenors Anyone? | | Vocal / contemporary |

### 943. Christmas Time Is Here
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Vince Guaraldi Trio (**first found**; instrumental and children's-choir vocal) | Fred Marshall, Jerry Granelli (album credits) | 1965-09-17 to 1965-10-28 (sessions); track date not found | Wikipedia | Fantasy, Dec 1965 | A Charlie Brown Christmas | | Cool / mainstream |
| Dianne Reeves; Kermit Ruffins; Sarah McLachlan & Diana Krall | | dates not found | | | Christmas Time Is Here; Wintersong | | Vocal jazz / contemporary |

### 944. Time Out
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Count Basie Orchestra (**first found**) | | 1937-08-09, New York | DAHR via search | Decca | Complete Original American Decca Recordings / Swingsation | ~3:01 (Wikipedia track list) | Swing |
| New Jazz Trio; Stefano Benini Quartet | | dates not found | | | First Live; Groovin' Flute | | Contemporary |

### 945. What a Wonderful World
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Louis Armstrong (**first**) | Artie Butler arr. | 1967-08-16 | Wikipedia | ABC single | What a Wonderful World | | Traditional / pop-jazz |
| Tony Bennett & k.d. lang; Stacey Kent; Toots Thielemans; Mark Sherman | | dates not found | | | A Wonderful World; Breakfast on the Morning Tram; Toots Thielemans & Kenny Werner; Spiral Staircase | | Vocal / contemporary |

### 946. So Rare
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Carl Ravell Orchestra (**first found**) | | 1937-06-04 | Wikipedia | | (unlikely on Spotify) | | Dance band |
| Guy Lombardo; Gus Arnheim | | 1937 releases | Wikipedia | | Dance With the Sweet Bands (Arnheim/Jimmy Farrell) | | Sweet band |
| Jimmy Dorsey (Fraternity hit) | Artie Malvin Singers | 1956-11-11 | Wikipedia | Fraternity, 1957 | Big Bands of the Swingin' Years | | R&B-flavored big band |
| Ella Fitzgerald; George Shearing; Mose Allison; Sidney Bechet | | dates not found | | | Like Someone in Love; Like Fine Wine; Swingin' Machine; High Society | | Vocal / trad / piano |

### 947. You Made Me Love You
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Al Jolson (**earliest found**) | | 1913-06-04 | Wikipedia | Columbia A-1374 | Jolson compilations | | Early popular |
| Judy Garland | | 1937-09-24 | Wikipedia | Decca 1463 | Garland compilations | | Pop / vocal |
| Harry James Orchestra | | 1941 (hit late 1941); session date not found | Wikipedia | | Best of the Big Bands | | Swing |
| Earl Hines; Pee Wee Russell; Julie London | | dates not found | | | The Earl of Hines; Pee Wee Russell with Alex Welsh; Very Best of Julie London | | Mainstream / vocal |

### 948. Opus One
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Tommy Dorsey Orchestra (**first found**, "Opus No. 1") | | 1944-11-14 | Victor ledger via search | Victor 20-1608 | Best of Tommy Dorsey | | Swing |
| Gene Krupa Orchestra, Anita O'Day | | 1945-08-21 (one source says 08-02) | 78rpm listing; MusicBrainz | Columbia 37224 (1947) | Let Me Off Uptown | | Swing vocal |
| Ted Heath; Erroll Garner; Anita O'Day (later) | | dates not found | | | Listen to My Music; Best of Erroll; Day & Night Vol. 2 | | British big band / piano / vocal |

### 949. Easy Does It
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Bob Chester Orchestra (**earliest dated**) | | 1940-01-02 | DAHR BS-044546 via search | Bluebird | | | Swing |
| Smoothies | | 1940-01-03, New York | DAHR BS-046063 via search | Bluebird B-10640 | | | Vocal group |
| Count Basie | | 1940-03-20 (one source; another says April 1940) | discography via search | Columbia/Okeh | Count Basie and Friends / Basie compilations | | Swing (partly confirmed) |
| Ray Brown Trio; Sonny Stitt with Oscar Peterson Trio; Peggy Lee | | dates not found | | | Soular Energy; Sonny Stitt Sits In with the Oscar Peterson Trio; Close Enough for Love | | Bop / piano trio / vocal |

### 950. All My Life
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Phil Regan (**first found**) | | 1936-02-20 (unverified) | SecondHandSongs via search | | | | Film song |
| Willie Bryant Orch., Taft Jordan | | 1936-04-09 | Victor BS-99973 via search | Victor | | | Swing |
| Fats Waller | | 1936 (day/month "08.04.1936" ambiguous) | search snippet | | | | Swing (partly confirmed) |
| Carmen McRae | | date not found | | | Carmen McRae for Lovers | | Vocal jazz |

### 951. Straighten Up and Fly Right
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| King Cole Trio (**first found**) | | 1943-11-30, Hollywood | Wikipedia | Capitol | Unforgettable Jazz / Cole compilations | | Swing trio |
| Andrews Sisters | | 1944 (chart year) | Wikipedia | | | | Vocal group |
| Carmen McRae | | 1972 album *Velvet Soul* (release year) | Wikipedia | | Velvet Soul | | Vocal jazz (session date not found) |
| Buddy Tate | | 1984 album *Just Jazz* (release year) | Wikipedia | | | | Swing (session date not found) |
| Yusef Lateef; Oscar Peterson Trio | | dates not found | | | The Golden Flute; With Respect to Nat | | Hard bop / piano trio |

### 952. Maiden Voyage
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Herbie Hancock (**first found**) | George Coleman, Freddie Hubbard, Ron Carter, Tony Williams | 1965-03-17 | Wikipedia | Blue Note BLP 4195 | Maiden Voyage (Rudy Van Gelder Edition) | | Modal / post-bop |
| Bobby Hutcherson | Herbie Hancock (p) | 1966-02 | Wikipedia | Blue Note | Happenings | | Post-bop |
| Herbie Hancock, Dedication | | released 1974 | Wikipedia | | Dedication | | Solo piano (session date not found) |
| Ramsey Lewis Trio | | released 1968 | Wikipedia | | Maiden Voyage | | Soul jazz (session date not found) |
| Grant Green, Maynard Ferguson, Robert Glasper | | dates not found | | | Alive!; Verve Jazz Masters 52; Mood | | Hard bop / big band / contemporary |

### 953. The Creole Love Call
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington Orch., Adelaide Hall (**first found**) | Bubber Miley, Rudy Jackson, Louis Metcalf, Tricky Sam Nanton, Harry Carney | 1927-10-26 | Discography entries via search | Victor 21137 | Ellington 1920s compilations | | Early jazz / jungle style |
| Rahsaan Roland Kirk | | date not found | | | The Inflated Tear | | Post-bop |
| Herbie Mann | | date not found | | | Today! | | Jazz fusion/Latin-ish (session date not found) |
| Barbara Hendricks / Monty Alexander Trio | | date not found | | | Gershwin & Ellington | | Vocal / contemporary |

### 954. Singin' in the Rain
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| The Rounders (**first found, unverified**) | | 1929-04-26 | SecondHandSongs via search | | | | Vocal/dance band |
| Cliff Edwards | | 1929-05-28, Los Angeles | search snippet / 45worlds | Columbia 1869-D | | | Vocal |
| Annette Hanshaw | | 1929 (collection volume title); exact date not confirmed | JS sample title | | Volume 6 1929 | | Vocal |
| Wild Bill Davison | | live 1955 Miami Beach (per album title) | JS sample | | Live 1955 Miami Beach | | Dixieland |
| Count Basie with Joe Williams; Lou Rawls | | dates not found | | | The Definitive Joe Williams; Seasons 4 U | | Swing / soul vocal |

### 955. Idaho
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Benny Goodman (Dick Haymes, vocal) (**earliest dated**) | | 1942-05-14, New York | 78rpm listing | | The Best Of | | Swing |
| Guy Lombardo | | 1942-06-02 | DAHR 70806 via search | Decca | | | Sweet band |
| Art Tatum; Oscar Peterson (JATP Lausanne 1953); Erroll Garner; Al Cohn; Harry Edison/Buddy Tate | | dates not found | | | Tatum Group Masterpieces Vol. 1; JATP Lausanne 1953; Too Marvelous for Words; We Three Tenor Sax Legends; Swing Summit | | Swing / bop |

### 956. Sweethearts on Parade
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Guy Lombardo (**earliest dated**) | Carmen Lombardo | 1928-11-10, Chicago | Canadian Songwriters HoF via search | Columbia 1628-D | | | Sweet dance band |
| Lillie Delk Christian | Louis Armstrong, Mancy Cara | 1928-12-12, Chicago | DAHR W402208 (Syncopated Times says 12-11) | OKeh 8650 | Armstrong rare recordings | | Early jazz vocal |
| Louis Armstrong | Les Hite band | 1930-12-23, Los Angeles | DAHR W404417 via search | OKeh / Columbia 2688-D | The Big Band Recordings 1930–32 | | Early jazz |
| Pete Fountain; George Girard; Ralph Sutton | | dates not found | | | Pete Fountain's New Orleans; Sounds of New Orleans Vol. 1; Sunday Session | | Dixieland / trad |

### 957. Temptation
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Bing Crosby, Lennie Hayton Orch. (**earliest dated**) | | 1933-10-22 | Wikipedia | | Crosby compilations | | Pop / dance band |
| Ferde Grofé Orch., Al Dary | | 1933-11-21 | Wikipedia | | | | Dance band |
| Artie Shaw Orch. | | 1940-09-07 | Wikipedia | | The Essential Artie Shaw | | Swing |
| Billy Eckstine | | 1947-12-30 | Wikipedia | | Everything I Have Is Yours | | Vocal jazz |
| Charlie Parker; Freddie Hubbard / Kirk Lightsey | | dates not found | | | Night and Day; Temptation | | Bebop / contemporary |

### 958. Auld Lang Syne
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington | | date not found | | Reprise | The Reprise Studio Recordings | | Big band |
| Lou Rawls; Kenny G; Al Grey; Ted Heath; Jo Stafford | | dates not found | | | Lou Rawls Christmas; Faith; Christmas Stockin' Stuffer; Listen to My Music Vol. III '47–'48; Songs of Scotland | | Vocal / smooth / big band |

### 959. Heat Wave
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Ethel Waters, Ben Selvin Orch. (**earliest dated**) | | 1933-10-10 | DAHR W152521 via search | Columbia 2826-D | The Incomparable Ethel Waters | | Vocal / show |
| Casa Loma Orch., Mildred Bailey | | 1933 (day not found) | Wikipedia | | | | Dance band |
| Ella Fitzgerald | | released 1958 (Irving Berlin Songbook); session not found | Wikipedia | Verve | Ella Fitzgerald Sings the Irving Berlin Songbook | | Vocal jazz |
| Shirley Scott; Ernestine Anderson; Bill Cunliffe | | dates not found | | | Talkin' Verve; Ernestine Anderson; Imaginacion | | Soul jazz / vocal / contemporary |

### 960. String of Pearls
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Glenn Miller Orch. (**earliest dated**) | Bobby Hackett (cornet), Tex Beneke | 1941-11-08 | Wikipedia | Bluebird B-11382 | Glenn Miller compilations | | Swing |
| Connee Boswell | | 1942 | Wikipedia | Decca | | | Vocal |
| Benny Goodman | | V-Disc issued April 1945 (session not found) | Wikipedia | V-Disc 409A | The Best Of | | Swing |
| Stan Kenton (live); Jerry Gray (live); Dick Hyman | | dates not found | | | At the Las Vegas Tropicana; Live from the Hollywood Palladium; Stompin' at the Savoy | | Big band / organ |
