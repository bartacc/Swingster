# Research notes: first recordings and recording dates (#841–#860, LIGHT tier)

Written November 2026. Spotify was not used; every song's `recordings` list in
[`src/data/songs-841-860.ts`](../src/data/songs-841-860.ts) is empty (`// TODO pending Spotify match`).

## Method
- JazzStandards.com stub pages (local text dumps): credits, AKAs, audio-sample list. ClassicJazzStandards.com has no page for any tune in this batch.
- Wikipedia song/album articles, UCSB DAHR (via search results), jazzdisco.org and library catalog records (via search results). SecondHandSongs was seen only in search snippets (bot check).
- Dates are session dates, not release dates. `documented` only if a source says "first recorded by"; otherwise `earliest-known`; `null` if no dated recording was found. Early versions (cast albums, 78s) were not exhaustively checked.
- Several Wikipedia articles (Taboo, Sippin' at Bells, Stolen Moments, Red Top) returned 404 for my guessed URLs; those tunes rely on search snippets.

## Per-song findings
- **841 I Could Have Danced All Night — null.** Introduced by Julie Andrews (1956 Broadway cast). Wikipedia lists no dated early recording (its earliest is 1959–60); the 1956 cast album was not checked, so unknown.
- **842 Ev'rything I've Got — earliest-known.** Ella Fitzgerald, Rodgers & Hart Song Book, sessions 1956-08-21 to 31 (ECU catalog); track day not found. Wikipedia's earliest listed. No 1942 cast recording verified.
- **843 Nobody's Sweetheart Now — earliest-known.** Isham Jones, 1924-02-22 (Brunswick), Wikipedia lists as first.
- **844 I'll String Along with You — null.** Film Twenty Million Sweethearts (1934). No dated record found (DAHR searches for Powell, Mills Brothers, Kemp, Dorsey did not surface it).
- **845 My Monday Date — earliest-known.** Armstrong Hot Five "A Monday Date" 1928-06-27 (DAHR W400962); Hines solo 1928-12-09 (DAHR W402211; a QRS version 12-08).
- **846 Shine on Harvest Moon — earliest-known (year only).** Macdonough & Stevenson, Victor 16259, "1909" per Wikipedia (may be release year). Boswell Sisters 1931-08-27; Hawkins/Webster 1957-10-16.
- **847 Close Enough for Love — documented.** Peggy Lee, 1979-05-30/31; Wikipedia: "first recorded by Peggy Lee".
- **848 You Make Me Feel So Young — null.** Film Three Little Girls in Blue (1946); earliest dated recording found is Sinatra, January 1956 (Jan 9 or 12 per sources).
- **849 South — earliest-known.** Moten, Victor 24893, 1928-09-07 (DAHR). Wikipedia implies an earlier (1924) recording; not found.
- **850 Taboo — earliest-known.** Cuarteto Machín "Tabú", 1934-03-20 (SecondHandSongs snippet). Kenton Decca DLA 2751 date not found.
- **851 Sippin' at Bells — earliest-known.** Miles Davis All Stars, Savoy, 1947-08-14. (JazzStandards.com's Parker/Slim Gaillard sample is a different, undated item.)
- **852 It's Wonderful — null.** No dated recording found. Year 1938 (JS) vs 1937 (Wikipedia Stuff Smith).
- **853 Stolen Moments — earliest-known.** Oliver Nelson, 1961-02-23.
- **854 Walk on By — earliest-known.** Dionne Warwick, Nov–Dec 1963 (year only), released 1964-04-26. JS year 1961 conflicts with sources (written 1963).
- **855 Red Top — earliest-known.** Gene Ammons, Savoy, 1947-10-04 (library-record snippet, single source). Hampton Decca 1947-11-03 (DAHR L 4529). Kynard (not "Ken") said he wrote it 1946.
- **856 Fever — earliest-known.** Little Willie John, King, 1956-03-01.
- **857 Blame It on My Youth — earliest-known.** Freddy Martin, 1934-10-25 (SecondHandSongs snippet).
- **858 Ow! — earliest-known.** Gillespie Orchestra, Victor D7VB-1542, 1947-08-22.
- **859 Dexterity — earliest-known.** Parker Quintet, Dial, WOR Studios, 1947-10-28.
- **860 The Man That Got Away — earliest-known.** Judy Garland, 1953-09-04 (Warner Bros., Burbank).

## Pending Spotify match
Blank cells = not found in a source I read.

### 841. I Could Have Danced All Night — `earliest-known` (changed in sweep: was null)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Shelly Manne & His Friends | André Previn, Leroy Vinnegar | 1956-08-17 | NYPL catalog, Wikipedia | Contemporary C3527 (1956) | *My Fair Lady* | | West Coast / cool |
| Ella Fitzgerald | | | | | *Ella Sings Broadway* | | Vocal jazz |
| Frank Sinatra | | | | | *Concepts* (JS sample) | | Vocal |
| Peggy Lee | | | | *Latin ala Lee!* (1960) | same | | Latin / vocal (session date not found) |
| Alan Pasqua / Dave Carpenter / Peter Erskine | | | | | *Standards* | | Contemporary |
- **Sweep:** was null. The original Broadway cast album (Julie Andrews, Philippa Bevans and ensemble), Columbia OL 5090, recorded at Columbia 30th Street Studio. Wikipedia body text and library catalogue records (search results) give 1956-03-25; the Wikipedia infobox and one CD booklet say March 24 (CastAlbums flags the booklet date as wrong). Set to `earliest-known` 1956-03-25. Source: https://en.wikipedia.org/wiki/My_Fair_Lady_(Broadway_cast_recording)

### 842. Ev'rything I've Got
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Ella Fitzgerald (**first, earliest-known**) | Buddy Bregman Orch. | 1956-08 (21–31) | ECU catalog | Verve | *Sings the Rodgers & Hart Song Book* | | Vocal jazz |
| Woody Herman | | | | | *Songs for Hip Lovers* | | Swing / vocal (date not found) |
| Chico Hamilton Quintet | | | | | *With Strings Attached* | | Cool (date not found) |
| Lee Konitz | | | | | *You and Lee* | | Cool/modern (date not found) |
| Holly Cole | | | | | *Don't Smoke in Bed* | | Contemporary vocal (date not found) |

### 843. Nobody's Sweetheart Now
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Isham Jones Orch. (**first, earliest-known**) | | 1924-02-22 | Wikipedia | Brunswick | compilations | 2:30–3:30 | Dance band |
| Red Nichols & His Five Pennies | | 1928 (year only) | Wikipedia | | | | Early jazz |
| Paul Whiteman Orch. | | 1929-10-09 | Wikipedia | | *Jazz Sound Lexicon 1935 Vol. 3* (JS) | | Dance band |
| Louis Armstrong | | 1930 (release year per Wikipedia) | Wikipedia | | | | Early jazz |
| Benny Goodman Trio | | 1936 (year only) | Wikipedia | | *The Early Years* (JS sample, unconfirmed) | | Swing |

### 844. I'll String Along with You — `earliest-known` (changed in sweep: was null)
No dated candidates found; JS audio samples only, session dates not found:
Al Bowlly (*Diamond Master Series*), Louis Armstrong (*Louis and the Angels*), Clifford Brown (*Brown and Roach*), Sarah Vaughan (*Complete Sarah Vaughan on Mercury Vol. 3*), Dave Pell Octet (*Harry Warren Songbook*), Diana Krall (*When I Look in Your Eyes*), André Previn (*Hallelujah!*).
- **Sweep:** was null. DAHR (search-result snippets): Tom Coakley and His Palace Hotel Orchestra, Carl Ravazza vocal, Victor matrix PBS-79127, 1934-03-24, San Francisco, issued Victor 24600 (released 1934-04-18). Later: Dave Harman Orchestra (Victor BVE-82777, 1934-04-03), Douglas Newman / Nye Mayhew (ARC 15050, 1934-04-09, Vocalion 2692). No Dick Powell commercial record of it was found. Set to `earliest-known`. Sources: https://adp.library.ucsb.edu/index.php/matrix/refer/800043691 , https://adp.library.ucsb.edu/index.php/objects/refer/22377

### 845. My Monday Date
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Louis Armstrong & His Hot Five (**first, earliest-known**, as "A Monday Date") | | 1928-06-27, Chicago | DAHR W400962 | OKeh 8609 | Armstrong Hot Five collections | 3:00 | Early jazz |
| Earl Hines (solo) | | 1928-12-09 (QRS version 12-08) | DAHR W402211 | OKeh 8832 | Hines compilations | | Early jazz piano |
| Bob Crosby | | | | | *22 Original Big Band Hits* | | Swing (date not found) |
| Claude Bolling | | | | | *Jazz in Paris* | | Piano (date not found) |

### 846. Shine on Harvest Moon — `earliest-known` (changed in sweep: date refined from 1909)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Harry Macdonough & Elise Stevenson (**first, earliest-known; year only**) | | 1909 | Wikipedia | Victor 16259 | | | Pre-jazz |
| Boswell Sisters | | 1931-08-27 | Wikipedia | | Boswell compilations | | Vocal group |
| Coleman Hawkins & Ben Webster | Oscar Peterson, Herb Ellis, Ray Brown, Alvin Stoller | 1957-10-16 | Wikipedia, album listings | Verve (1959) | *Coleman Hawkins Encounters Ben Webster* | ~5:00 | Mainstream |
| Dave Brubeck Quartet & Jimmy Rushing | | | | | *Brubeck and Rushing* | | Cool/vocal (date not found) |
| Betty Carter | | | | | *'Round Midnight* | | Vocal |
- **Sweep:** the old entry had only the year 1909 (Wikipedia). DAHR (search snippets) gives Victor matrix B-6666, Harry Macdonough and “Miss Walton” (believed to be Elise Stevenson): takes 1–3 on 1908-12-15 destroyed; take mastered for Victor 16259 on 1908-12-23 (take 4 vs 5 conflict on the page); a further take 1909-01-15. Ada Jones/Billy Murray Edison 10134 was a 1909 release (45worlds: April 1909), session not dated. Set recorded to 1908-12-23, still `earliest-known`. Sources: https://adp.library.ucsb.edu/index.php/matrix/refer/200007620 , https://adp.library.ucsb.edu/index.php/objects/refer/10175

### 847. Close Enough for Love
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Peggy Lee (**first, documented**) | | 1979-05-30/31 | Wikipedia | DRG | *Close Enough for Love* | | Vocal jazz |
| Shirley Horn | | | | *Close Enough for Love* (1989) | same | | Vocal jazz (session date not found) |
| Tony Bennett | | | | *The Art of Romance* (2004) | same | | Vocal (session date not found) |
| Marian McPartland | | | | | *Twilight World* | | Piano |
| Dianne Reeves | | | | | *That Day…* | | Contemporary vocal |

### 848. You Make Me Feel So Young — `earliest-known` (changed in sweep: was null)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Frank Sinatra (earliest dated found) | Nelson Riddle Orch. | 1956-01 (9 or 12; sources differ) | MusicBrainz, Radio Swiss Jazz | Capitol (Mar 1956) | *Songs for Swingin' Lovers!* | | Vocal swing |
| Ella Fitzgerald | | | | | *Get Happy!* | | Vocal jazz (date not found) |
| John Pizzarelli | | | | | *Dear Mr. Sinatra* | | Contemporary |
| David Hazeltine | | | | | *The Classic Trio* | | Piano trio |
- **Sweep:** was null. DAHR (search snippets): Dick Haymes, Decca L 4262, 1946-08-10, issued Decca 18914 (coupled with “On the Boardwalk”, also remade). An earlier Haymes/Celeste Holm duet, Decca L 4223 (1946-07-01, Gordon Jenkins Orchestra), has no issue shown; treated as unissued, so it does not count. No other 1946 version dated earlier. Set to `earliest-known` 1946-08-10. Sources: https://adp.library.ucsb.edu/index.php/matrix/refer/2000270685 , https://adp.library.ucsb.edu/index.php/objects/refer/318071

### 849. South — `earliest-known` (changed in sweep: was Victor 1928)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Bennie Moten's Kansas City Orch. (**earliest found**) | Moten, Thamon Hayes, Harlan Leonard, Leroy Berry (DAHR; partial) | 1928-09-07 | DAHR BVE-42935 | Victor 24893 | Moten compilations | 3:00 | Kansas City jazz |
| Buddy Rich | | | | | *Legendary 1946-48* | | Swing (date not found) |
| Eddie Condon | | | | | *Dr. Jazz, Vol. 1* | | Dixieland (date not found) |
| Dutch Swing College Band | | | | | *1955* | | Trad (year in title) |
- **Sweep:** the old entry was the 1928-09-07 Victor remake. DAHR (search snippets) lists OKeh matrix 8769 “South”, Bennie Moten’s Kansas City Orchestra, 1924-11-29, St. Louis, take B issued on OKeh 8194 (with 8770 “Vine Street Blues”). Syncopated Times also places the first version in 1924. Changed to 1924-11-29, `earliest-known`. Sources: https://adp.library.ucsb.edu/index.php/matrix/detail/2000200908/8769-South , https://adp.library.ucsb.edu/index.php/objects/refer/251581

### 850. Taboo
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Cuarteto Machín, "Tabú" (**earliest found**; partly confirmed) | | 1934-03-20 | SecondHandSongs snippet | | Machín compilations | | Cuban |
| Stan Kenton Orch. | | | DAHR matrix DLA 2751 (Decca) | | *Concepts of Artistry in Rhythm* (JS sample, may be a different version) | | Big band |
| Yusef Lateef | | | | | *Other Sounds* | | Hard bop/world |
| Dizzy Gillespie | | | | | *Talkin' Verve* | | Latin jazz |
| Chet Baker | | | | | *The Very Best* | | Cool |

### 851. Sippin' at Bells
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Miles Davis All Stars (**first, earliest-known**) | Charlie Parker (ts), John Lewis, Nelson Boyd, Max Roach | 1947-08-14 | Wikipedia/search | Savoy | Parker/Davis Savoy compilations | ~3:00 | Bebop |
| Sonny Clark | | | | | *Cool Struttin'* | | Hard bop (date not found) |
| George Russell Sextet | | | | | *At the Five Spot* | | Post-bop (date not found) |
| Chet Baker | | | | | *Chet in Chicago* | | Cool (date not found) |
| Joe Lovano | | | | | *52nd Street Themes* | | Contemporary |

### 852. It's Wonderful — `earliest-known` (changed in sweep: was null)
No dated candidates found. JS samples: Red Norvo (*Rock It for Me*), Ella Fitzgerald (*One Side of Me*); Benny Goodman's December 1937 recording was mentioned only in a search snippet (unconfirmed).
- **Sweep:** was null. The University of Colorado AMRC Tommy Dorsey 1938 PDF (read in full) lists the Victor session of 1938-02-03, RCA Studio #3, New York: BS 019621-1 “It’s Wonderful” (Parish–Stuff Smith), vocal Jack Leonard, issued Victor 25795-B; it also notes a 1938-01-07 broadcast performance (not a record). DAHR snippets confirm the matrix and date. Maxine Sullivan’s ARC 22368 (Vocalion 3993) is 1938-02-04; Armstrong 1938-05-18. Set to `earliest-known`. Sources: https://www.colorado.edu/amrc/dorsey1938 , https://adp.library.ucsb.edu/index.php/matrix/refer/200031167

### 853. Stolen Moments
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Oliver Nelson Sextet (**first, earliest-known**) | Hubbard, Dolphy, Nelson, George Barrow, Bill Evans, Paul Chambers | 1961-02-23 | Wikipedia | Impulse! | *The Blues and the Abstract Truth* | ~8:45 | Post-bop |
| Booker Ervin | Charles Tolliver, John Hicks, Red Mitchell, Lenny McBrowne | 1966-12 (14–16; one discography) | search | Pacific Jazz | *Structurally Sound* | | Hard bop (partial) |
| Milt Jackson | | | | | *At the Kosei Nenkin* | | Mainstream (date not found) |
| Lee Ritenour | | | | | *Stolen Moments* | | Fusion/contemporary |
| Grover Washington Jr. | | | | | *Then and Now* | | Contemporary |

### 854. Walk on By
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Dionne Warwick (**first, earliest-known**) | | 1963-11/12 | Wikipedia | Scepter, 1964-04-26 | *Make Way for Dionne Warwick* / hits | ~2:55 | Pop/soul |
| Stan Getz | | | | | *What the World Needs Now* | | Bossa/cool (date not found) |
| Sonny Stitt | | | | | *Brothers 4* | | Soul jazz (date not found) |
| George Benson | | | | | *Giblet Gravy* | | Soul jazz (date not found) |
| Stanley Turrentine | | | | | *Rough 'n' Tumble* | | Soul jazz (date not found) |

### 855. Red Top
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Gene Ammons (**earliest found; single source**) | | 1947-10-04, Detroit | TUM library record | Savoy | Ammons Savoy collections | | Bebop/R&B |
| Lionel Hampton Orch. | Ben Kynard (as), Morris Lane (ts) per DAHR | 1947-11-03, Los Angeles | DAHR L 4529 | Decca 24281 | Hampton compilations | ~3:00 | Swing/jump |
| Woody Herman | | | | | *At Carnegie Hall, 1946* | | Big band (date of concert only by album title) |
| King Pleasure | | | | | *King Pleasure Sings* | | Vocalese |
| Jimmy Smith | | | | | *Prayer Meetin'* | | Soul jazz organ (date not found) |

### 856. Fever
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Little Willie John (**first, earliest-known**) | | 1956-03-01 | Wikipedia | King, Apr 1956 | *Fever* | ~2:40 | R&B |
| Peggy Lee | Jack Marshall (cond.) | 1958-05-19 | Wikipedia, udiscover | Capitol, Jun 1958 | *Things Are Swingin'* (single not on original LP) / compilations | ~3:20 | Vocal jazz |
| Sarah Vaughan | | | | | *Fever* | | Vocal (date not found) |
| Jimmy Smith & Kenny Burrell | | | | | *Cool Talkin' Verve* | | Organ (date not found) |

### 857. Blame It on My Youth
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Freddy Martin Orch., Terry Shand (**earliest found**; partly confirmed) | | 1934-10-25 | SecondHandSongs snippet | | | | Dance band |
| Dorsey Brothers, Bob Crosby | | 1934-11-15 or 1934-12 (disagree) | search snippets | Decca 320 | | | Dance band (partial) |
| Jan Garber, Lee Bennett | | 1934-11-12 / 11-28 (disagree) | search snippets | Victor | | | Dance band (partial) |
| Nat King Cole | | | | | *After Midnight* | | Vocal jazz (date not found) |
| Frank Sinatra | | | | | *Close to You and More* | | Vocal |
| Keith Jarrett | | | | | *The Cure* | | Contemporary |

### 858. Ow!
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Dizzy Gillespie Orch. (**first, earliest-known**) | | 1947-08-22, New York | DAHR D7VB-1542 | Victor 20-2480 | Gillespie big-band Victor collections | ~3:00 | Big-band bebop |
| Sonny Clark | | 1955 (title "Oakland, 1955"; exact date not found) | album title | | *Oakland, 1955* | | Bebop/hard bop |
| Coleman Hawkins | | | | | *Supreme* | | Mainstream (date not found) |
| Clark Terry | | | | | *OW (Live)* | | Mainstream |
| Bob Cooper–Conte Candoli Quintet | | | | | same | | West Coast |

### 859. Dexterity
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Charlie Parker Quintet (**first, earliest-known**) | Miles Davis, Duke Jordan, Tommy Potter, Max Roach | 1947-10-28, WOR Studios, NY | Wikipedia, jazzdisco.org | Dial | Parker Dial collections | ~3:00 | Bebop |
| Charlie Parker (live, Waukegan) | | 1947-12 (month only) | themusicofmiles.com (partial) | | | | Bebop live |
| Roy Hargrove | | | | | *Parker's Mood* | | Contemporary (date not found) |
| Kenny Barron | | | | | *What If?* | | Contemporary |

### 860. The Man That Got Away
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Judy Garland (**first, earliest-known**) | Ray Heindorf, Skip Martin (arr.) | 1953-09-04 | Wikipedia | Columbia, Jun 1954 | *A Star Is Born* | ~4:00 | Film / torch |
| Cal Tjader (Clare Fischer arr.) | strings, harp | 1960-06 | Wikipedia | *Cal Tjader Plays Harold Arlen* (1962) | same | | Cool / Latin vibes |
| Ella Fitzgerald | | | | *Harold Arlen Song Book* (1961) | same | | Vocal jazz (session date not found) |
| Oscar Peterson | | | | | *Plays the Harold Arlen Song Book* | | Piano trio |
| Coleman Hawkins | | | | | *On Broadway* | | Mainstream |
