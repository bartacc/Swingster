# Research notes: first recordings and recording dates (#561–#580, LIGHT tier)

Notes for [`src/data/songs-561-580.ts`](../src/data/songs-561-580.ts). Written in November 2026.

**Status:** Spotify access is banned, so **no Spotify track has been matched**. Every song has
`recordings: []` marked `// TODO pending Spotify match`; candidates are in
[Pending Spotify match](#pending-spotify-match). Blank cells mean no source I read gave the value.

## Method

- JazzStandards.com stub pages (local page text): credits and "Listen and Compare" samples only.
- ClassicJazzStandards.com has no page for any of these 20 tunes (checked against the slug list).
- Wikipedia (song articles via fetch; some via search summaries), UCSB DAHR matrix pages (via search-result
  snippets), cast-album databases.
- `documented` only when a source says "first recording" (only #571). Otherwise `earliest-known`; `null` when
  nothing dated was found (#569, #580).
- Dates are session dates. Where sources disagree on the day, the day is dropped.
- Many Wikipedia articles do not exist for these tunes (#562 Seven Come Eleven page 404, #564, #567, #580 song).

## Per-song findings

- **561 Young and Foolish** — earliest-known: Plain and Fancy original cast (David Daniels, Gloria Marlowe), 1955-02-06 (castalbums.org, AllMusic). Jo Stafford and McGuire Sisters 1955 singles: no session dates. Bennett/Evans June 1975.
- **562 Seven Come Eleven** — earliest-known: Benny Goodman Sextet, 1939 (Columbia 35349). Day conflict: Nov 22 (Eastman PDF, 78 listing) vs Oct 2 (German library record). Credit: Goodman + Christian in some listings, Goodman alone in others.
- **563 Canadian Sunset** — earliest-known: Heywood and Winterhalter, 1956 (RCA 6537, released July 1956); session date not found.
- **564 I Must Have That Man** — earliest-known: Blackbirds Orchestra/Adelaide Hall, 1928-08-14 (DAHR Brunswick E28059). Earlier unissued Victor test 1928-06-21 per Wikipedia (Blackbirds of 1928), not counted. JS sample names Lillie Delk Christian with Armstrong's Hot Four; no date found.
- **565 Moanin'** — earliest-known: Art Blakey Jazz Messengers, 1958-10-30 (Wikipedia). Mingus "Moanin'" is a different tune.
- **566 Drop Me off in Harlem** — earliest-known: Ellington, 1933-02 (Wikipedia 16th, DAHR 17th).
- **567 Love You Madly** — earliest-known (weak): Ellington, 1950; Nov 20 vs Dec 18 sessions in discography listings; not verified as first. Strayhorn credit inconsistent.
- **568 You Rascal You** — earliest-known: Clarence Williams, 1930-06-18 (DAHR OKeh W404219). Armstrong OKeh 1931-04 (snippets mention both 20 and 28 April).
- **569 No Moon at All** — null. Wikipedia: written 1947 (JS 1948), Doris Day sang the early vocal; no dated recording found. Decca 83096 (Ames Brothers/Les Brown) undated.
- **570 All the Way** — earliest-known: Sinatra, 1957 (introduced in The Joker Is Wild); session date not found.
- **571 That's a Plenty** — documented: Prince's Band, 1914-07-07, Columbia A-5582 (Wikipedia says first recording).
- **572 Detour Ahead** — earliest-known (weak): Woody Herman, 1949 (one source calls it first; database date 1949-07-14 unchecked). Holiday/Tiny Grimes: 1951 (Wikipedia), 1951-04-29 or 1949 in other sources.
- **573 Dedicated to You** — earliest-known: Andy Kirk, 1936-12-09 (DAHR Decca 61466). Music/lyrics split follows the JS stub; not verified. Year of composition varies (1935/1936).
- **574 Lonesome Road** — earliest-known: Gene Austin, 1927-09 (Wikipedia 16th, DAHR date listing 15th). JS year 1928.
- **575 A-Tisket, A-Tasket** — earliest-known: Chick Webb/Ella Fitzgerald, 1938-05-02 (DAHR Decca 63693). Writer credits vary by source (Wikipedia: Fitzgerald and Al Feldman/Van Alexander).
- **576 Moment's Notice** — earliest-known: Coltrane, 1957-09-15 (Blue Train).
- **577 Walkin' My Baby Back Home** — earliest-known: Chevalier, 1931-02-22 (earliest dated session on Wikipedia).
- **578 Alexander's Ragtime Band** — earliest-known: Collins & Harlan, 1911-05-23 (Wikipedia).
- **579 Everything I Have Is Yours** — earliest-known: George Olsen, 1933-08-18 (Wikipedia).
- **580 Penthouse Serenade** — null. No dated early recording found; Nat King Cole 1952 album is the notable version (session date not found).

## Pending Spotify match

Table columns: Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style. "Partial" = date only partly confirmed.

### 561. Young and Foolish
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Plain and Fancy Original Cast (**first/earliest**) | David Daniels, Gloria Marlowe | 1955-02-06 | castalbums.org, AllMusic | | Plain and Fancy (Original Broadway Cast) | | Show |
| Jo Stafford | | 1955 (partial) | Wikipedia | single | | | Vocal pop |
| Bill Evans | | 1958 (partial, one blog) | blog | | Everybody Digs Bill Evans | | Post-bop piano |
| Oscar Peterson | | | | | Oscar Peterson's Finest Hour | | Piano jazz |
| Tony Bennett & Bill Evans | | 1975-06 | search snippet | | The Tony Bennett/Bill Evans Album | | Vocal jazz |
| Gloria Lynne | | | | | I'm Glad There Is You | | Vocal jazz |

### 562. Seven Come Eleven
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Benny Goodman Sextet (**earliest**) | Charlie Christian (+ others, conflicting listings) | 1939 (partial: Nov 22 or Oct 2) | Eastman PDF, 45worlds | Columbia 35349 | The Genius of the Electric Guitar / Charlie Christian compilations | ~2:30–3:00 | Swing |
| Herb Ellis & Joe Pass | | 1973-07-29 (album "Seven, Come Eleven", AllMusic; partial for this track) | AllMusic | Concord | Seven, Come Eleven | | Mainstream |
| Herb Ellis | | | | | Two for the Road | | Mainstream |
| Kenny Burrell | | | | | Verve Jazz Masters 45 | | Hard bop |
| Terry Gibbs | | | | | Terry Gibbs | | Swing/bop |

### 563. Canadian Sunset
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Eddie Heywood & Hugo Winterhalter (**earliest**) | | 1956 (partial) | Wikipedia | RCA Victor 6537, July 1956 | Heywood compilations | ~2:30–3:00 | Easy-listening jazz |
| Gene Ammons | | 1960 (album year, Wikipedia) | Wikipedia | Boss Tenor | Boss Tenor | | Soul jazz |
| Etta Jones | | 1961 (album year) | Wikipedia | Something Nice | Something Nice | | Vocal jazz |
| Wes Montgomery | | | | | Pretty Blue | | Guitar jazz |
| Earl Klugh | | 2008 (album year) | Wikipedia | The Spice of Life | same | | Contemporary |

### 564. I Must Have That Man
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Adelaide Hall / Blackbirds Orchestra (**earliest issued**) | Lew Leslie | 1928-08-14 | DAHR E28059 | Brunswick | Adelaide Hall compilations | 2:45–3:15 | Show/early jazz |
| Annette Hanshaw | | 1928 (partial) | DAHR W146792 (no date read) | Columbia | Volume 5 1928-29 | | Vocal |
| Eddie Lang / Joe Venuti | | | DAHR W401194 (no date read) | OKeh | | | Hot jazz |
| Teddy Wilson | | | | | Of Thee I Swing | | Swing |
| Abbey Lincoln | | | | | That's Him | | Vocal jazz |

### 565. Moanin'
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Art Blakey & the Jazz Messengers (**earliest**) | Lee Morgan, Benny Golson, Bobby Timmons, Jymie Merritt | 1958-10-30 | Wikipedia | Blue Note BLP 4003, Jan 1959 | Moanin' | 9:35 | Hard bop |
| Lambert, Hendricks & Ross | | | | | | | Vocalese |
| Wes Montgomery Trio | | | | | Portrait of Wes | | Guitar jazz |
| Quincy Jones Big Band | | 1960 (partial, album title) | JS sample | | Lausanne 1960 | | Big band |
| Karrin Allyson | | | | | In Blue | | Contemporary vocal |

### 566. Drop Me off in Harlem
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington Orchestra (**earliest**) | Whetsel, Jenkins, Williams, L. Brown, Bigard, Hodges, Carney… | 1933-02 (16th/17th) | Wikipedia, DAHR B13081 | Brunswick 6527 | Ellington early-1930s compilations | ~3:00 | Swing / big band |
| Mills Blue Rhythm Band (Adelaide Hall vocal) | Lucky Millinder | | DAHR BS-78827 (no date read) | Victor | | | Swing |
| Ella Fitzgerald | | 1958 per Wikipedia (partial) | Wikipedia | | Sings the Duke Ellington Songbook | | Vocal jazz |
| Ellington & Louis Armstrong | | 1961 (partial) | Wikipedia | The Great Summit | | | Mainstream |
| George Shearing Quintet | | 2001 (partial) | Wikipedia | Telarc | Back to Birdland | | Cool/mainstream |

### 567. Love You Madly
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington (**earliest, weak**) | Al Hibbler/Yvonne Lanauze listed for session | 1950 (partial: Nov 20 vs Dec 18) | discography search results | Columbia | Ellington 1950 compilations | | Big band |
| Count Basie Orchestra | | | | | Count Plays Duke | | Big band |
| Oscar Peterson | | | | | Love You Madly | | Piano trio |
| Kenny Burrell | | | | | Verve Jazz Masters 45 | | Guitar |

### 568. You Rascal You
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Clarence Williams (**earliest**) | | 1930-06-18 | DAHR W404219 | OKeh | Williams compilations | | Early jazz |
| Louis Armstrong & His Orchestra | | 1931-04 (20th or 28th; partial) | DAHR W404871 | OKeh 41504 | The Big Band Sides 1930–1932 | ~3:00 | Swing/early |
| Louis Armstrong | | 1941-11-16 | DAHR (Decca 4140) | Decca | | | Swing |
| Jack Teagarden | | | | | If You Got to Ask… | | Dixieland |
| Sidney Bechet | | | | | Marchand de poissons | | New Orleans |

### 569. No Moon at All — `earliest-known` (changed in sweep: was null)
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Ames Brothers w/ Les Brown (undated) | | | DAHR Decca 83096 | Decca | | | Vocal pop |
| Ella Fitzgerald | | | | | Rhythm Is My Business | | Vocal jazz |
| Anita O'Day | | | | | Anita | | Vocal jazz |
| Milt Jackson | | | | | In a New Setting | | Vibes |
| Brad Mehldau | | | | | Day Is Done | | Contemporary |
- **Sweep:** Mediathek catalogue of the Mosaic Complete Capitol King Cole set, disc 11 track 7 under “NYC, November 3, 1947”. Originals.be names Cole the original (Capitol). Day undated; Cavanaugh 1949.

### 570. All the Way
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Frank Sinatra (**earliest**) | Nelson Riddle | 1957 (partial) | Wikipedia | Capitol single | Capitol Sinatra compilations | ~2:55 | Vocal pop |
| Herbie Nichols | | 1957-11 | Wikipedia | | Love, Gloom, Cash, Love | | Modern piano |
| Lee Morgan | | session date not found; album released Nov 1958 | Wikipedia | Blue Note | Candy | | Hard bop |
| Billie Holiday | | 1959-03 | Wikipedia | | Last Recording | | Vocal jazz |
| King Curtis & Nat Adderley | | 1960 (album year) | Wikipedia | | Soul Meeting | | Soul jazz |

### 571. That's a Plenty
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Prince's Band (**first**) | | 1914-07-07 | Wikipedia | Columbia A-5582 | early-ragtime collections | ~2:30 | Ragtime |
| New Orleans Rhythm Kings | | 1923 (partial) | Wikipedia | | | | Early jazz |
| Sidney Bechet / Muggsy Spanier Big Four | Carmen Mastren, Wellman Braud | 1940 (Mar 28 or Apr 6) | search results | HRS | The Big Four | | Dixieland |
| Eddie Condon | | 1943-11-20 | DAHR Signature T-1902 | Signature | 1930–1944 | 3:03 | Dixieland |
| Bing Crosby & Connee Boswell | | 1952-09 | Wikipedia | Decca | | | Vocal/Dixie |
| Albert Nicholas / Big Chief Jazz Band | | 1955-08-29 | Wikipedia | Philips | | | Dixieland |

### 572. Detour Ahead
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Woody Herman & Mary Ann McCall (**earliest, weak**) | | 1949 (database says 1949-07-14, unchecked) | MusicFactsDB | | | | Big band |
| Billie Holiday / Tiny Grimes Sextet | Tiny Grimes | 1951 (Wikipedia; 1951-04-29 per another source) | Wikipedia | Aladdin | | | Vocal jazz |
| Patti Page | | 1957 (partial) | Wikipedia | | | | Vocal pop |
| Ella Fitzgerald | | 1959 (partial) | Wikipedia | | | | Vocal jazz |
| Bill Evans Trio | | 1961-06-25 (from the repo notes for #91–#100, Village Vanguard) | repo notes | Riverside | Waltz for Debby | | Post-bop trio |
| Dianne Reeves | | 1995 (partial) | Wikipedia | | | | Contemporary vocal |

### 573. Dedicated to You
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Andy Kirk, Pha Terrell (**earliest**) | | 1936-12-09 | DAHR Decca 61466 | Decca (1146 per third party) | Kirk compilations | ~3:00 | Swing |
| John Coltrane & Johnny Hartman | | | | | John Coltrane and Johnny Hartman | | Vocal/ballads |
| Al Hibbler | | | | | After the Lights Go Down Low | | Vocal |
| Freddie Hubbard | | | | | Priceless Jazz 30 | | Hard bop |
| Buck Clayton | | | | | Goin' to Kansas City | | Swing |

### 574. Lonesome Road
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Gene Austin / Shilkret (**earliest**) | Victor Orchestra | 1927-09 (15/16) | Wikipedia, DAHR BVE-39188 | Victor | Austin compilations | ~3:00 | Pop/early |
| Louis Armstrong | | 1931 (partial) | Wikipedia | | | | Early/swing |
| Lonnie Johnson | | 1940–42 (album title only) | JS sample | | Vol. 2 1940–1942 | | Blues |
| Frank Sinatra | | | | | A Swingin' Affair! | | Vocal swing |
| Sonny Stitt | | | | | How High the Moon | | Bop |
| Jimmy McGriff | | | | | 100% Pure Funk | | Soul jazz |

### 575. A-Tisket, A-Tasket
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Chick Webb & Ella Fitzgerald (**earliest**) | Webb orchestra | 1938-05-02 | DAHR Decca 63693 | Decca 1840, June 1938 | Ella/Chick Webb compilations | ~2:50 | Swing |
| Red Norvo | | | | | Red Sky at Night | | Swing |
| Platters | | 1959 (partial) | Wikipedia | | | | Vocal group |
| Shirley Scott | | | | | Roll 'Em | | Organ |
| Manhattan Transfer | | | | | Swing | | Vocal group |

### 576. Moment's Notice
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| John Coltrane (**earliest**) | Lee Morgan, Curtis Fuller, Kenny Drew, Paul Chambers, Philly Joe Jones | 1957-09-15 | Blue Train (Wikipedia) | Blue Note BLP 1577, Jan 1958 | Blue Train | 9:10 | Hard bop |
| McCoy Tyner | | 1977 (album year) | Wikipedia | | Supertrios | | Post-bop |
| Dexter Gordon | | 1978 (album year) | Wikipedia | | Manhattan Symphonie | | Hard bop |
| George Coleman | | 1979 (album year) | Wikipedia | | Playing Changes | | Hard bop |
| Keith Jarrett | | 1998-11 (live) | Wikipedia | ECM 2018 | After the Fall | | Standards trio |

### 577. Walkin' My Baby Back Home
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Maurice Chevalier (**earliest dated**) | | 1931-02-22 | Wikipedia | Victor | | | Pop |
| Jo Stafford | | 1945-11-09 | Wikipedia | Capitol | Best of Jo Stafford | | Vocal pop |
| Nat King Cole | | 1951-09-04 | Wikipedia | Capitol | | ~2:11 | Vocal jazz |
| Johnnie Ray | | 1952-02 | Wikipedia | Columbia | | | Pop |
| Earl Hines | | | | | Paris One Night Stand | | Swing piano |

### 578. Alexander's Ragtime Band
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Collins & Harlan (**earliest**) | | 1911-05-23 | Wikipedia | Victor | | ~3:00 | Early pop |
| Bessie Smith | | 1927-03-02 | Wikipedia | Columbia | | | Classic blues |
| Benny Goodman Orchestra | | 1936-10-07 | Wikipedia | | | | Swing |
| Bing Crosby & Connee Boswell | | 1938-01-26 | Wikipedia | | | | Vocal swing |
| Ella Fitzgerald | | 1958-03-19 | Wikipedia | Verve | Ella Fitzgerald Sings the Irving Berlin Song Book | | Vocal jazz |
| Ray Charles | | 1959-06-23 | Wikipedia | Atlantic | | | R&B/jazz |
| King Curtis | | 1962-02-15 | Wikipedia | | | | Soul jazz |

### 579. Everything I Have Is Yours
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| George Olsen Orchestra (**earliest**) | | 1933-08-18 | Wikipedia | Columbia | | | Dance band |
| Billy Eckstine | | 1947-05-20 | Wikipedia | MGM | Everything I Have Is Yours | | Vocal |
| Billie Holiday | Jimmy Rowles, Barney Kessel | 1955-08-25 | Wikipedia | Clef | Velvet Mood | | Vocal jazz |
| Sarah Vaughan | | | | | | | Vocal jazz |
| Flip Phillips | | | | | Swing Is the Thing! | | Swing |

### 580. Penthouse Serenade — `earliest-known` (changed in sweep: was null)
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Nat King Cole | Collins, Harris, Costanzo, Shawker/Young | 1951–52 (partial) | Wikipedia album article | Capitol, Sept 1952 | Penthouse Serenade | 3:06 | Vocal-free quartet |
| Tony Bennett | | 1958-11-06 (one blog; others 1959; partial) | blog | | Hometown, My Town | | Vocal jazz |
| Erroll Garner | | | | | Long Ago and Far Away | | Piano |
| Sarah Vaughan | | | | | Anthology | | Vocal jazz |
| Lee Konitz | | | | | Dovetail | | Cool |
- **Sweep:** DAHR snippets: Gerun Brunswick E37451, 1931-12-08 (Brunswick 6236); Selvin OKeh W351153 1932-01-12; Arden-Ohman BRC-71228 1932-01-14; Selvin Columbia W152069 1932-01-15; Froos 1932-01-26; Etting 1932-03-07.
