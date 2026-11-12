# Research notes: first recordings and recording dates (#201–#210)

These notes record how Swingster decides, for each tune in this batch, which recording was the
**first**, and how the recording dates in [`src/data/songs-201-210.ts`](../src/data/songs-201-210.ts)
were chosen. Written in November 2026.

**Status:** Spotify matching was done on 2026-11-12 (one search batch of 54 queries, no rate limit hit);
see [Spotify matching](#spotify-matching) at the end. The researched candidates remain listed under
[Pending Spotify match](#pending-spotify-match) below.

## Method

| Source | Used for | Notes |
|---|---|---|
| JazzStandards.com song pages (local text dumps of `compositions-2/…`) | Song history, origin, recommendations, "Listen and Compare" | Recommendation years are sometimes off (see below). |
| [ClassicJazzStandards.com](https://www.classicjazzstandards.com/songs/songs-alphabetical-order/) (CJS) | Dated recording lists | Only *Blues in the Night* has a page among these ten. |
| Wikipedia song articles (raw wikitext) | Recorded-version lists with session dates (Love Walked In, Makin' Whoopee, Love Me or Leave Me, Blues in the Night); album dates | No article for *Rosetta*; *Baby Won't…*, *Where or When*, *In the Still…* have only thin lists. |
| [UCSB DAHR](https://adp.library.ucsb.edu/) | 78-rpm matrix dates | Read through search-result snippets only. |
| Web search (jazzdisco, AllMusic, MusicBrainz, musicfactsdb) | Single cross-checks | Weaker; candidates resting only on these are marked "partial". |
| SecondHandSongs | Not used | Behind a bot check. |

`documented` = a source explicitly says it was the first recording; `earliest-known` = earliest dated
recording found. Session dates only, never release dates.

**Totals:** 2 `documented` (Royal Garden Blues, Blues in the Night), 8 `earliest-known`, 0 `null`.

## Per-song findings

### 201. Love Walked In — `earliest-known`
- Wikipedia's list: Gene Kardos (Pat Henry) 1938-01-13; Leo Reisman/Felix Knight 1938-02-11; Jimmy Dorsey
  1938-03-16; Sammy Kaye 1938-03-20; Kenny Baker/Harry Sosnik 1938-04-22; Louis Armstrong 1938-05-18
  (DAHR matrix 63812, Decca 1842). Wikipedia: tune composed 1930, lyric 1937.
- A search summary of SecondHandSongs claimed Jan Garber (Russ Brown) on 1938-01-11; not verifiable
  (bot check). Worth a second look.
- JS gives no first recording. Brubeck octet (1950) and the College of the Pacific quartet (1952) have no
  confirmed day.

### 202. Makin' Whoopee — `earliest-known`
- George Olsen (Fran Frey) 1928-12-11 (DAHR BVE-49250, Victor 21816); Eddie Cantor 1928-12-18 (DAHR
  BVE-49001, Victor 21831; JS's chart note says 1929, which is the chart year); Paul Whiteman/Bing Crosby
  1928-12-22 (Wikipedia). Not stated by any source to be first.
- Tatum/Hampton/Rich 1955-08-01 (Wikipedia). Tatum solo 1953-12-28 (search snippet, partial). Mulligan/
  Baker 1953-02-24 (one discography via search, partial; JS says 1953).

### 203. Rosetta — `earliest-known`
- JS: Hines "first recorded 'Rosetta' with his orchestra on February 13, 1933", again September 24,
  1934. DAHR Decca C 9465 (Chicago) says 1934-09-12. A discography snippet places the 1933 session in
  New York. JS does not say it was the first recording by anyone.
- Teddy Wilson 1934-05-22 (jazzdisco snippet, partial). Frankie Newton 1939-01-13; Hines 1939-10-21
  (DAHR). JS says Red Allen first recorded it in 1937 (DAHR ARC matrix 17395 exists, date not read) and
  Bob Wills in 1938.
- Red Allen's *Sound of Jazz* TV performance: 1957 (broadcast) per most sources, "1958" in JS.

### 204. Royal Garden Blues — `documented`
- JS: "first recorded in 1920 by the George Morrison Jazz Orchestra" (Denver). KUVO page: 1920-04-02,
  three unissued takes (not confirmed elsewhere), so only 1920 is given.
- Mary Stafford (Columbia 79628) 1921-01-05 and Mamie Smith (OKeh S-7724) January 1921 (DAHR snippets);
  ODJB 1921-05-25 (DAHR B-25413, Wikipedia). Bix OKeh 81519 1927-10-05 (DAHR, jazzdisco). Goodman
  sextet 1940-11-07 (DAHR snippet). Edmond Hall 1943-11-29 (Blue Note 29). Ellington 1946-09-03
  (D6VB-2131).

### 205. Baby Won't You Please Come Home — `earliest-known`
- Eva Taylor/Clarence Williams 1922-11-25 (DAHR OKeh S-71057, via snippet); Wikipedia and JS both date
  Taylor 1922. Bessie Smith 1923 (no exact date found).
- JS says Wild Bill Davison "Original recording 1944"; a discography gives 1943-11-30 (used).
- Williams's Blue Five: Wikipedia says 1927, JS chart note 1928 (left out).

### 206. Love Me or Leave Me — `earliest-known`
- Ruth Etting 1928-12-17, Columbia 1680-D: Wikipedia calls it "the original version". Kept
  earliest-known because the page doesn't say nobody recorded it earlier.
- Fats Waller: JS says 1928 piano solo and "Original recording 1929"; Wikipedia gives 1929-08-02 (used).
- Nina Simone: late 1957 (possibly December, Wikipedia's Little Girl Blue article via search); release
  dated 1958 by JS, February 1959 by another source.

### 207. Blues in the Night — `documented`
- Wikipedia: Artie Shaw "recorded the first version on September 2, 1941" (Victor 27609); CJS agrees
  (1941.09.02, Hot Lips Page vocal). Herman and Calloway 1941-09-10, Lunceford 1941-12-22, Goodman sextet/
  Peggy Lee 1941-12-24 (CJS). CJS also lists a second Shaw recording on 1942-01-21 with strings.

### 208. Where or When — `earliest-known`
- Henry King 1937-06-14 (DAHR Decca 62252). Hal Kemp's hit (Victor) not dated; he may be earlier.
  Worth a second look.

### 209. In the Still of the Night — `earliest-known`
- Tommy Dorsey/Jack Leonard 1937-09-08 (DAHR BS-013354). Leo Reisman (BRC-72539) date not read.
- Parker/Gil Evans: sources split between 1953-05-22 and 1953-05-25; month given only.
- Ella 1956-02-09 (MusicBrainz via search; partial). JS's Buddy DeFranco 1956 has no session date.

### 210. I'll Never Be the Same — `earliest-known`
- Began as "Little Buttercup": Joe Venuti's Blue Four, OKeh 41506, 1931-06-10 per Wikipedia's Venuti
  discography, but a chronology lists a November 1930 Blue Four session. Year only given.
- First vocal version: Mildred Bailey with Whiteman, 1932-08-10 (DAHR BSHQ-73190, titled "I'll never
  be the same again"). A snippet calls Ruth Etting's 1932 record the first vocal version; not resolved.
- Billie Holiday/Teddy Wilson/Lester Young 1937-06-01 (DAHR B21219). Artie Shaw 1945-01-09 (D5VB-0028).

## Pending Spotify match

"(partial)" = date only partly confirmed. Lengths are rough guesses. Personnel and album only where a
source I read names them.

### 201. Love Walked In
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Gene Kardos Orch., Pat Henry (voc) (**earliest known**) | | 1938-01-13 | Wikipedia | Melotone 8-03-05 | | 2:50–3:10 | Dance band |
| Jimmy Dorsey Orch. | | 1938-03-16 | Wikipedia | Decca 1724B | | 2:50–3:10 | Swing |
| Sammy Kaye Orch. | | 1938-03-20 | Wikipedia | Vocalion 4017 | | 2:50–3:10 | Sweet band |
| Louis Armstrong and His Orch. | | 1938-05-18 | DAHR 63812, Wikipedia | Decca 1842 | *Louis Armstrong 1938, Vol. 4* (JS) | 2:50–3:10 | Swing / trad |
| Artie Shaw Orch. | | 1945-06-06 | Wikipedia | RCA Victor 20-1745 | | 3:00–3:20 | Swing |
| Dave Brubeck Octet (partial) | | 1950 (day not found) | JS | Fantasy | *The Dave Brubeck Octet* (JS) | 2:38 | Cool / West Coast |
| Dave Brubeck Quartet, Paul Desmond (partial) | | 1952 (live, day not found) | JS | | *Jazz at the College of the Pacific, Vol. 2* (JS) | 5:00–8:00 | Cool / West Coast |
| Ella Fitzgerald (partial) | | 1959 (window 1959-01-05 to 07-17, Capitol, Hollywood) | MusicBrainz via search | Verve | *Ella Fitzgerald Sings the George and Ira Gershwin Song Book* | 2:45–3:15 | Vocal jazz |
| Dinah Washington (partial) | | 1960 (day not found) | Wikipedia mirror via search | Mercury | *Complete Dinah Washington on Mercury Vol. 6* (JS) | 2:40–3:00 | Vocal jazz / R&B |
| Kai Winding | Ephie Resnick, Tony Studd, Paul Faulise (tb); Ross Tompkins, Bob Cranshaw, Al Beldini (jazzdisco, partial) | 1960-11/12 (sessions Nov 17, 21, 23, Dec 13; track's day not found) | Wikipedia/jazzdisco via search | Impulse! | *The Incredible Kai Winding Trombones* | 3:00–5:00 | Hard bop |

### 202. Makin' Whoopee
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| George Olsen and His Music, Fran Frey (voc) (**earliest known**) | | 1928-12-11 | DAHR BVE-49250 | Victor 21816 | | 3:00–3:20 | Dance band |
| Eddie Cantor | | 1928-12-18 | DAHR BVE-49001 | Victor 21831 | | 3:00–3:20 | Show tune |
| Paul Whiteman Orch., Bing Crosby (voc) | | 1928-12-22 | Wikipedia | | | 3:00–3:20 | Dance band |
| Gerry Mulligan Quartet, Chet Baker (partial) | Carson Smith (b), Larry Bunker (d) | 1953-02-24 | one discography via search | Pacific Jazz | *The Original Quartet with Chet Baker* (JS) | 3:00–3:30 | Cool / West Coast |
| Art Tatum, Lionel Hampton, Buddy Rich | | 1955-08-01 | Wikipedia | Clef / Verve MGV-8093 | *The Tatum Group Masterpieces, Vol. 3* (JS) | 5:00–7:00 | Swing / piano |
| Art Tatum, Buddy DeFranco (partial) | | 1956 (day not found) | Wikipedia via search | Verve | *The Tatum Group Masterpieces, Vol. 7* (JS) | 3:00–6:00 | Swing / piano |
| Art Tatum with Benny Carter (partial) | | 1954/55 (day not found) | JS | Clef | *The Tatum Group Masterpieces, Vol. 1* (JS) | 3:00–6:00 | Swing / piano |
| Ella Fitzgerald & Louis Armstrong | | released 1957, session date not found | JS | Verve | *Ella and Louis Again* (JS) | 3:00–6:00 | Vocal jazz |
| Ray Charles | | released 1964, session date not found | Wikipedia | ABC-Paramount single | | 2:30–3:30 | Soul |
| Harry Nilsson | | 1973 (album year only) | Wikipedia | *A Little Touch of Schmilsson in the Night* | same | 3:00–3:30 | Pop standards |
| Branford Marsalis | | released 1988 (JS lists Trio Jeepy; session not found) | JS | Columbia | *Trio Jeepy* | 3:00–6:00 | Post-bop |
| Stacey Kent | | released 2003, session date not found | JS | | *The Boy Next Door* | 3:00–4:00 | Contemporary vocal |

### 203. Rosetta
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Earl Hines and His Orch. (**earliest known**) | | 1933-02-13 | JS | Brunswick | *The Early Years 1923–1942* (JS) | 2:50–3:20 | Swing |
| Teddy Wilson (partial) | | 1934-05-22 | jazzdisco via search | Brunswick | *Best of Teddy Wilson and His Orchestra* (JS) | 2:50–3:20 | Swing piano |
| Earl Hines and His Orch. | | 1934-09 (12th per DAHR, 24th per JS) | DAHR C 9465 | Decca | | 2:50–3:20 | Swing |
| Henry "Red" Allen (partial) | | 1937 (day not found) | JS | ARC | *His Best Recordings 1929–1941* (JS) | 2:50–3:20 | Swing |
| Frankie Newton Orch. | | 1939-01-13 | DAHR | Bluebird B-10176 | | 2:50–3:20 | Swing |
| Earl Hines Orch., piano solo | | 1939-10-21 | DAHR BS-040480 | Bluebird B-10555 | | 3:00 | Swing |
| Nat "King" Cole, JATP (partial) | | 1944 (live, day not found) | JS | | | 3:00–6:00 | Swing piano |
| Henry "Red" Allen All-Stars | Coleman Hawkins, Pee Wee Russell, Rex Stewart (JS) | 1957 (TV broadcast; JS says 1958) | JS | | *The Sound of Jazz* (JS) | 5:00–8:00 | Mainstream |

### 204. Royal Garden Blues
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| George Morrison Jazz Orch. (**first**, unissued) | | 1920 (April 2 per KUVO) | JS | unissued | not on Spotify likely | | Early jazz |
| Mary Stafford and Her Jazz Band | | 1921-01-05 (partial) | DAHR snippet | Columbia A3365 | | 3:00 | Early jazz |
| Mamie Smith's Jazz Hounds | | 1921-01 | DAHR snippet | OKeh S-7724 | *Mamie Smith Vol. 1* (JS) | 3:00 | Blues / early jazz |
| Original Dixieland Jazz Band | | 1921-05-25 | DAHR B-25413, Wikipedia | Victor 18798 | | 3:00 | Dixieland |
| Bix Beiderbecke and His Gang | | 1927-10-05 | DAHR W81519, jazzdisco | OKeh | *At the Jazz Band Ball* (JS) | 3:00 | Hot jazz |
| Benny Goodman Sextet | | 1940-11-07 (partial) | DAHR snippet | Columbia | *Genius of the Electric Guitar* (JS) | 3:00–3:30 | Swing |
| Edmond Hall's Blue Note Jazzmen | Sidney De Paris, Vic Dickenson, James P. Johnson, Israel Crosby, Sid Catlett | 1943-11-29 | search (45worlds, blog) | Blue Note 29 | *Blue Note Jazzmen* (JS) | 3:00–3:30 | Mainstream |
| Duke Ellington Orch. | | 1946-09-03 | DAHR / MacEwan | Victor | | 3:00 | Big band |
| Branford Marsalis | | released 1986, session date not found | JS | Columbia | *Royal Garden Blues* | 3:00–6:00 | Post-bop |

### 205. Baby Won't You Please Come Home
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Eva Taylor, Clarence Williams (**earliest known**) | | 1922-11-25 | DAHR S-71057 | OKeh 4740 | | 3:00 | Classic blues |
| Bessie Smith | Clarence Williams (p) | 1923 (day not found) | Wikipedia, JS | Columbia | | 3:00 | Classic blues |
| Chicago Rhythm Kings (partial) | Spanier, Condon, Teschemacher (JS) | 1928 (day not found) | JS, DAHR C1804 | Brunswick | *Muggshot* (JS) | 3:00 | Chicago jazz |
| Wild Bill Davison | Brunies, Edmond Hall, Condon, Schroeder, Casey, Wettling | 1943-11-30 | discography via search | Commodore | *Commodore Master Takes* (JS) | 3:00–3:30 | Dixieland |
| Louis Armstrong All Stars | | not found | JS | | *Oh Didn't He Ramble* (JS) | 3:00–5:00 | Trad |
| Miles Davis (partial) | Victor Feldman, Frank Butler | 1963-04-16/17 | MusicBrainz via search | Columbia | *Seven Steps to Heaven* | 5:00–7:00 | Modal / post-bop |
| Frank Sinatra (partial) | | 1957 (not confirmed) | JS | Capitol | *Where Are You?* | 3:00 | Vocal jazz |

### 206. Love Me or Leave Me
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Ruth Etting (**earliest known**) | | 1928-12-17 | Wikipedia | Columbia 1680-D | | 3:00 | Show tune |
| Fats Waller (piano solo) | | 1929-08-02 | Wikipedia | Victor 22092 | *Piano Masterworks, Vol. 1* (JS) | 3:00 | Stride |
| Benny Goodman Orch. | | 1933-12-18 | Wikipedia | Columbia 2871-D | | 3:00 | Swing |
| Benny Goodman Orch. | | 1936-08-21 | Wikipedia | Victor 25406 | | 3:00 | Swing |
| Basie's Bad Boys (partial) | Lester Young, Buck Clayton | 1939 (day not found) | JS | | *The Essential Count Basie, Vol. I* (JS) | 3:00 | Swing |
| Billie Holiday | | 1941-08-07 | Wikipedia | OKeh 6369 | | 3:00 | Vocal jazz |
| Eddie Heywood | | 1944-02-26 | Wikipedia | Commodore | | 3:00 | Swing |
| Erroll Garner | | 1952-02-29 | Wikipedia | Columbia 39749 | | 3:00 | Piano |
| Cal Tjader | | 1953-10-21 | Wikipedia | Savoy 1117 | | 3:00 | Latin jazz |
| Lester Young, Teddy Wilson | | 1956-01-13 | Wikipedia | Verve (1959) | *Pres and Teddy* (JS) | 3:30–5:00 | Mainstream |
| Anita O'Day, Oscar Peterson | | 1957-01-31 | Wikipedia | Verve | *Anita Sings the Most* | 3:00 | Vocal jazz |
| Nina Simone | | 1957-12 (partial) | Wikipedia via search | Bethlehem | *Little Girl Blue* | 2:50–3:00 | Vocal jazz |
| Jane Monheit | | released 2004 | Wikipedia, JS | | *Taking a Chance on Love* | 3:00–4:00 | Contemporary vocal |

### 207. Blues in the Night
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Artie Shaw Orch., Hot Lips Page (**first**) | | 1941-09-02 | Wikipedia, CJS | Victor 27609 | *Pagin' Mr. Page* / *The Essential Artie Shaw* (JS) | 3:00–3:20 | Swing |
| Woody Herman Orch. | Herman, Cappy Lewis, Ray Linn, Herbie Haymer (CJS) | 1941-09-10 | CJS | Decca 4030 | *Woody Herman's Finest Hour* (JS) | 3:00 | Swing |
| Cab Calloway Orch. | Dizzy Gillespie, Jonah Jones, Chu Berry, Cozy Cole (CJS) | 1941-09-10 | CJS | OKeh 6422 | | 3:00 | Swing |
| Jimmie Lunceford Orch. | Willie Smith, Trummy Young, Snooky Young (CJS) | 1941-12-22 | CJS | Decca 4125 | *22 Original Big Band Recordings* (JS) | 3:00 | Big band |
| Benny Goodman Sextet, Peggy Lee | Cutty Cutshall, Lou McGarity, Mel Powell (CJS) | 1941-12-24 | CJS | | *Sing, Sing, Sing* (JS) | 3:00 | Swing |
| Jo Stafford, Johnny Mercer | Paul Weston Orch. | 1943-10-15 | CJS | | | 3:00 | Vocal group |
| Julie London | Russell Garcia Orch. | 1957 (CJS "1957.??.??") | CJS | Liberty | *The Very Best of Julie London* (JS) | 3:00 | Vocal jazz |
| Frank Sinatra | Nelson Riddle Orch. | 1958-06-24 | CJS | Capitol | *Only the Lonely* | 3:30–4:00 | Vocal jazz |
| Mel Tormé | Marty Paich Orch. | 1958-06-26 | CJS | | | 3:00 | Vocal jazz |
| Ella Fitzgerald | Marty Paich, Bud Shank, Bill Holman, Lou Levy, Mel Lewis | 1958-11-22 | CJS | Verve | *Ella Swings Lightly* (JS) | 3:00–4:00 | Vocal jazz |
| Sonny Clark Trio | Paul Chambers, Wes Landers | 1958-12-07 | CJS | Time | | 5:00 | Hard bop |
| Jimmy Smith | Lalo Schifrin Orch. | 1964-04-29 | CJS | Verve | *Finest Hour* (JS) | 3:00–6:00 | Soul jazz / organ |
| Ann Hampton Callaway | Ted Rosenthal, David Gilmore, Christian McBride, Lewis Nash | 2006 (CJS) | CJS | | *Blues in the Night* | 4:00–5:00 | Contemporary vocal |

### 208. Where or When
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Henry King Orch. (**earliest known**) | | 1937-06-14 | DAHR Decca 62252 | Decca | | 3:00 | Dance band |
| Hal Kemp Orch., Skinnay Ennis (partial) | | 1937 (day not found) | Wikipedia, JS | Victor | | 3:00 | Dance band |
| Benny Goodman Sextet, Peggy Lee (partial) | Mel Powell (celeste, JS) | 1941 (day not found) | JS | | *Small Groups 1941–1945* (JS) | 3:00 | Swing |
| Johnny Smith Quintet with Stan Getz (partial) | Sanford Gold, Don Lamond, Eddie Safranski | 1952-03-11 | musicfactsdb via search, DAHR Roost 1106 | Roost | *Moonlight in Vermont* (JS) | 3:00 | Cool |
| Clifford Brown with Strings | | 1955-01-18/20 | AllMusic via search, JS | EmArcy | *Clifford Brown with Strings* | 3:00 | Hard bop |
| Ella Fitzgerald | | 1956-08 (sessions Aug 21–31) | AllMusic via search | Verve | *Sings the Rodgers and Hart Song Book* | 3:00–4:00 | Vocal jazz |
| Frank Sinatra | | 1958 (sessions May–Sep) | AllMusic via search | Capitol | *Only the Lonely* | 3:30–4:00 | Vocal jazz |
| Dion and the Belmonts | | 1960 | Wikipedia | Laurie | | 2:30 | Doo-wop |
| Harry Connick Jr. | | released 1989, session date not found | JS, Wikipedia | Columbia | *When Harry Met Sally…* | 3:00 | Contemporary vocal |

### 209. In the Still of the Night
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Tommy Dorsey Orch., Jack Leonard (**earliest known**) | | 1937-09-08 | DAHR BS-013354 | Victor 25663 | | 3:00 | Swing |
| Leo Reisman Orch., Lee Sullivan (partial) | | 1937 (day not found) | Wikipedia, DAHR BRC-72539 | Victor | | 3:00 | Dance band |
| Della Reese (partial) | | 1953 (day not found) | JS | | | 3:00 | R&B / vocal |
| Charlie Parker, Gil Evans, Dave Lambert Singers | Tony Aless, Charles Mingus, Max Roach, Annie Ross | 1953-05 (22nd or 25th) | search (musicfactsdb, microgroove) | Mercury/Clef 11100 | *Bird: The Complete Charlie Parker on Verve* (JS) | 3:00–3:30 | Bebop |
| Ella Fitzgerald (partial) | | 1956-02-09 | MusicBrainz via search | Verve | *Cole Porter Song Book* | 3:30 | Vocal jazz |
| Buddy DeFranco (partial) | | 1956 (day not found) | JS | Verve | not reissued on CD (JS) | 3:00 | Clarinet bop |
| Dion and the Belmonts | | 1960 | JS | Laurie | | 2:30 | Doo-wop |
| Jane Monheit | | released 2004 | JS | | *Taking a Chance on Love* | 3:30–4:30 | Contemporary vocal |

### 210. I'll Never Be the Same
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Joe Venuti's Blue Four, "Little Buttercup" (**earliest known**, partial) | Eddie Lang, Frank Signorelli, Jimmy Dorsey | 1931 (June 10 per Wikipedia) | JS, Wikipedia | OKeh 41506 | *The New York Sessions 1926–1935* (JS) | 3:00 | Hot jazz |
| Paul Whiteman Orch., Mildred Bailey | | 1932-08-10 | DAHR BSHQ-73190 | Victor 24088 | | 3:00 | Dance band |
| Guy Lombardo | | 1932 (day not found) | JS | | | 3:00 | Sweet band |
| Adelaide Hall, Art Tatum (partial) | | 1932 | Wikipedia | | | 3:00 | Vocal / piano |
| Billie Holiday, Teddy Wilson Orch. | Lester Young | 1937-06-01 | DAHR B21219 | Brunswick | *Complete Billie Holiday–Lester Young 1937–46* (JS) | 3:00 | Swing / vocal |
| Artie Shaw Orch. | Roy Eldridge, Barney Kessel, Dodo Marmarosa | 1945-01-09 | DAHR D5VB-0028 | Victor | *1944–45* (JS) | 3:00 | Big band |
| Frank Sinatra | | 1955-03-04 | search | Capitol | *In the Wee Small Hours* | 3:20 | Vocal jazz |
| Coleman Hawkins | | 1957-10-16 | search (Radio Swiss Jazz, elusivedisc) | Capitol | *The Genius of Coleman Hawkins* | 4:00–5:00 | Mainstream |
| Diana Krall (partial) | | JS says 2004; session date not found | JS | | JS lists an album titled *Temptation* | 4:00 | Contemporary vocal |

## Discrepancies worth a second look

| Item | Used | Note |
|---|---|---|
| Love Walked In earliest | Kardos 1938-01-13 | Garber 1938-01-11 claimed by an unreadable SecondHandSongs listing. |
| Where or When earliest | Henry King 1937-06-14 | Hal Kemp's date not found. |
| Makin' Whoopee earliest | Olsen 1928-12-11 | Only from a DAHR snippet. |
| Rosetta 1934 remake | September | DAHR 12th vs JS 24th. |
| Wild Bill Davison "Baby…" | 1943-11-30 | JS says 1944. |
| Venuti "Little Buttercup" | 1931 | June 10 vs a November 1930 Blue Four session. |

## Spotify matching

One `tracks:search` batch (54 lines, saved as `search.txt` in the work folder). A second batch for lines that
found nothing (Kardos, Olsen, Hines 1933, Garner, King) was not run. Rule applied: a candidate is kept only
if its session date has a source URL (Wikipedia, CJS or a DAHR matrix page seen while researching); notes that
cite only unnamed discographies or search snippets were left out. Lengths are Spotify's.

- **201 Love Walked In (4):** Jimmy Dorsey (*Jimmy Dorsey Hits Collection 1935-57*, 2:50); Sammy Kaye with Tommy
  Ryan (*Sammy Kaye Collection 1937-53*, 3:05); Armstrong (*Jeepers Creepers 1938-1939*, 2:29, Decca 1842); Artie
  Shaw (*Bluebird Recordings in Chronological Order Vol. 12, 1945*, 2:51). Left out: Kardos (not on Spotify per
  search), Brubeck, Ella, Dinah Washington, Kai Winding (no exact date).
- **202 Makin' Whoopee (2):** Whiteman/Crosby (Naxos *Paul Whiteman and His Dance Band*, 3:12); Tatum-Hampton-Rich
  trio (7:05). Left out: Olsen (nothing found); Cantor (several compilations, 2:58-3:08, cannot tell the 1928
  Victor from the 1944 remake); the rest have no exact date.
- **203 Rosetta (0):** Hines and Newton tracks exist (e.g. Newton on *Frankie Newton 1937-39*, 3:03; Hines on
  *Hines Rhythm*, 3:07), but I could not tie any Hines track to the 1933, 1934 or 1939 session, and the Newton date
  came from a DAHR snippet without a URL.
- **204 Royal Garden Blues (1):** ODJB (*The First Jazz Recordings 1917-1921*, 3:07). Left out for lack of a date URL:
  Mamie Smith (3:06), Bix 1927 (3:05), Edmond Hall (4:09). Ellington: only 1958 versions found.
- **205 Baby Won't You Please Come Home (1):** Eva Taylor/Clarence Williams (3:02 on *Original Recordings 1918-1926*,
  2:58), the first recording. Left out: Davison (*Commodore Master Takes*, 2:55; date from a discography without URL
  and JS says 1944), Miles Davis (8:25; partial date).
- **206 Love Me or Leave Me (6):** Etting (3:21, first recording), Waller (2:43, *Complete Recorded Works Vol. 2*),
  Goodman 1933 (2:45, *1931-1935*), Holiday 1941 (3:19), Young/Wilson (6:50), O'Day (2:36). Left out: Goodman 1936
  (cannot tell master from alternate take), Heywood (2:58-3:07, unclear which is the 1944 record), Tjader (the
  hit is a Fantasy album, notes say Savoy), Garner (nothing found).
- **207 Blues in the Night (11):** all from CJS-dated sessions: Shaw (*Self Portrait*, 3:15, first recording), Herman
  (3:13), Calloway (3:10), Lunceford (Parts I, II, 5:32), Goodman Sextet/Peggy Lee (Naxos, 3:18), Stafford/Mercer
  (*Capitol Collectors Series*, 3:15), Ella (3:42), Sinatra (4:44), Tormé (*Tormé* 1958, 8:04), Sonny Clark
  (5:54), Jimmy Smith (*The Cat*, 4:46). Julie London and Ann Hampton Callaway not searched (no exact date).
- **208 Where or When (0):** Henry King not found; Johnny Smith's Spotify track is credited without Getz; Clifford
  Brown and Ella tracks found (3:27; 2:49) but their session dates have no URL.
- **209 In the Still of the Night (1):** Tommy Dorsey/Jack Leonard (3:20, first recording). Left out for lack of a
  date URL: Parker/Evans (master take 3:22), Ella (2:40).
- **210 I'll Never Be the Same (2):** Venuti's Blue Four as "Little Buttercup" (*Stringing the Blues*, 3:12; year
  only; first recording); Whiteman/Mildred Bailey (3:18). Left out for lack of a date URL: Holiday 1937 (3:01),
  Shaw 1945 (found, 3:17), Sinatra 1955 (3:05), Hawkins 1957 (3:29).

### Second pass (2026-11-12): dates looked up on the web

Tracks are the ones already found in the first search batch. A second small search (Ella and Kai Winding on
Love Walked In) was refused by the tool permission check, so those two were **not searched**.

| Tune | Recording | Date | Page that states it | Spotify track |
|---|---|---|---|---|
| 203 | Frankie Newton Orch., Bluebird B-10176 | 1939-01-13 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200035437 | *Frankie Newton 1937-39*, 3:03 |
| 204 | Mamie Smith's Jazz Hounds, OKeh 4254 | 1921-01 (day not given) | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000200016 | *Mamie Smith & Her Jazz Hounds*, 3:06 |
| 204 | Bix and His Gang, OKeh 8544 | 1927-10-05 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000208179; personnel https://jazzomat.hfm-weimar.de/dbformat/synopsis/solo29.html | *Golden Age of Bix Beiderbecke - 1927*, 3:05 |
| 204 | Edmond Hall's Blue Note Jazzmen | 1943-11-29 | https://bluenotehistory.blogspot.com/2022/11/1943-november-29.html | *Blue Note Hot Jazz Collection Vol. Two*, 4:09 |
| 205 | Wild Bill Davison, Commodore | 1943-11-30 | https://search.notebeast.com/recording/ff6fc81f-e520-432d-938d-2f3d7a29e021 (JS says 1944; weaker source) | *Commodore Master Takes*, 2:55 |
| 205 | Miles Davis | 1963-04 ("April 16 or 17") | https://en.wikipedia.org/wiki/Seven_Steps_to_Heaven | *Seven Steps to Heaven (Expanded)*, 8:25 |
| 208 | Clifford Brown with Strings | 1955-01 (Jan 18-20) | https://en.wikipedia.org/wiki/Clifford_Brown_with_Strings | 3:27 |
| 208 | Ella, Rodgers and Hart Song Book | 1956-08 (Aug 21-31) | https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_the_Rodgers_%26_Hart_Song_Book | 2:49 |
| 209 | Parker/Evans, Mercury 11100 | 1953-05 (25th per Microgroove, 22nd per MusicFactsDB) | https://microgroove.jp/mercury/11100.shtml ; https://musicfactsdb.com/Recording/Index/546452 | *Bird: Complete on Verve*, master take 3:22 |
| 209 | Ella, Cole Porter Song Book | 1956 (Feb 7-9 and Mar 27; track day not stated) | https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_the_Cole_Porter_Song_Book | 2:40 |
| 210 | Billie Holiday/Teddy Wilson/Lester Young, Brunswick 7926 | 1937-06-01 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000472237 | *Lady Day: Complete on Columbia*, 3:01 |
| 210 | Frank Sinatra | 1955-03-04 | https://en.wikipedia.org/wiki/In_the_Wee_Small_Hours (session table; its prose gives other dates) | 3:05 |

Still left out: Hines 1933/1934/1939 and Teddy Wilson 1934 on Rosetta (cannot tie a Spotify track to a
session; Wilson's Brunswick Rosetta is dated 1935-10-07 by jazzdisco, not 1934-05-22); Red Allen 1937 (DAHR ARC
17395 shows no date); Shaw 1945 on 210 (DAHR lists D5VB-0028 under the Orchestra, 1945-01-09, but the track found is
the Gramercy Five); Hawkins (Wikipedia dates his Spotify-found album track to *The Hawk Relaxes*, 1961, not 1957);
Johnny Smith/Getz, Henry King, Kardos, Olsen, Garner (no usable track); Brubeck 1950 and Dinah Washington (no
page found); Ella 1959 (Wikipedia: Jan, Mar and Jul 1959; Disc 3 track 5) and Kai Winding (Wikipedia: Love Walked
In recorded 1960-11-21, track 4, 2:56) on Love Walked In are datable but **not searched**.
