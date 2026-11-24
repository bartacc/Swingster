# Research notes: first recordings and recording dates (#201–#210)

These notes record how Swingster decides, for each tune in this batch, which recording was the
**first**, and how the recording dates in [`src/data/songs-201-210.ts`](../src/data/songs-201-210.ts)
were chosen. Written in November 2026.

**Status:** Spotify matching was done on 2026-11-12 (one search batch of 54 queries, no rate limit hit);
see [Spotify matching](#spotify-matching) at the end. The researched candidates remain listed under
[Pending Spotify match](#pending-spotify-match) below. The candidate lists were extended in November 2026 (see the Method paragraph "Extended research"); The new and updated candidates were matched on 2026-11-13 (see "Re-match, 2026-11-13" at the end).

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

Extended research (November 2026): the candidate tables under "Pending Spotify match" were extended to 9-15 dated rows per tune and the year-only or release-only rows were re-checked. Sources: Wikipedia song and album articles; jazzdisco.org (Verve 1953, 1954, 1955, 1956, 1957, 1959; Mercury 1960; Pacific Jazz 1952-54; Fantasy 1941-50 and 1953-54; Teddy Wilson catalog); the Syncopated Times discographies (Hines, Chicago Rhythm Kings, Morrison, Venuti); a Mosaic Joe Pass box listing (asahi-net.or.jp); MusicFactsDB pages; KUVO; originals.be; and DAHR matrix dates seen only in search-result snippets (DAHR refuses direct fetches; marked "snippet"). SecondHandSongs and MusicBrainz were used only through search snippets. No site answered 429 or 403 during this round, and no fetched page contained instructions aimed at me. Findings: Royal Garden Blues has a DAHR-snippet recording earlier than the catalog's first (Al B. White, 1920-01-09); two corrections to round-one data (Brubeck College of the Pacific is 1953-12-14, not 1952; Hawkins's "I'll Never Be the Same" is 1961, not 1957).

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
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Gene Kardos Orch., Pat Henry (voc) (**earliest known**; kept) | | 1938-01-13 | Wikipedia https://en.wikipedia.org/wiki/Love_Walked_In | Melotone 8-03-05 | | 2:50–3:10 | Dance band |
| Jimmy Dorsey Orch., Bob Eberly (voc) (kept) | | 1938-03-16 | Wikipedia | Decca 1724B | *Jimmy Dorsey Hits Collection 1935-57* (Spotify, earlier matching, 2:50) | 2:50 | Swing |
| Sammy Kaye Orch., Tommy Ryan (voc) (kept) | | 1938-03-20 | Wikipedia | Vocalion 4017 | *Sammy Kaye Collection 1937-53* (Spotify, earlier matching, 3:05) | 3:05 | Sweet band |
| Louis Armstrong and His Orch. (kept) | | 1938-05-18 | DAHR 63812 https://adp.library.ucsb.edu/index.php/matrix/refer/2000291925, Wikipedia | Decca 1842 | *Jeepers Creepers 1938-1939* (Spotify, earlier matching, 2:29) | 2:29 | Swing / trad |
| Artie Shaw Orch. (kept) | | 1945-06-06 | Wikipedia | RCA Victor 20-1745 | *Bluebird Recordings in Chronological Order Vol. 12, 1945* (Spotify, earlier matching, 2:51) | 2:51 | Swing |
| Dave Brubeck Octet (updated; JS's "1950" is the session year, not a reissue) | Dick Collins t, Bob Collins tb, Bill Smith cl/bs, Paul Desmond as, David Van Kriedt ts, Dave Brubeck p, Jack Weeks b, Cal Tjader d | 1950 (July per jazzdisco https://www.jazzdisco.org/fantasy-records/discography-1941-1950/, San Francisco, matrix 7013; a search snippet of a Fantasy listing said June, so only the year is agreed) | jazzdisco | Fantasy 509 (single, with "The Way You Look Tonight"); LP 3-3 *Distinctive Rhythm Instrumentals* (1951); Fantasy LP 3-239 *Dave Brubeck Octet* (1956) | *The Dave Brubeck Octet* (JS) | 2:38 | Cool / West Coast |
| Dave Brubeck Quartet, live at College of the Pacific (corrected: 1953, not 1952) | Paul Desmond as, Dave Brubeck p, Ron Crotty b, Joe Dodge d | 1953-12-14 (Stockton, CA) | jazzdisco Fantasy 1953-54 https://jazzdisco.org/fantasy-records/discography-1953-1954 : lists the track with no issue. JS says it is on *Vol. 2*, which a search result could not confirm | not shown | *Jazz at the College of the Pacific, Vol. 2* (JS; track presence unconfirmed) | 5:00–8:00 | Cool / West Coast |
| Dinah Washington, Nat Goodman orch. | Joe Zawinul p, Belford Hendricks arr | 1960-02-16 (New York, matrix 19774) | jazzdisco Mercury 1960 https://jazzdisco.org/mercury-records/discography-1960 | Mercury MG-20588 *The Two of Us* (with Brook Benton, 1960); MG-203-C | *The Two of Us*; *Complete Dinah Washington on Mercury Vol. 6* (JS) | 2:10 (per Microgroove) | Vocal jazz / R&B |
| Ella Fitzgerald, Nelson Riddle orch. | Nelson Riddle arr/cond | 1959-03-26 (Los Angeles, matrix 22771-3) | jazzdisco Verve 1959 https://jazzdisco.org/verve-records/discography-1959 (Wikipedia: Gershwin Song Book sessions Jan, Mar, Jul 1959) | Verve MGV-4027 / MGV-4029 (*Gershwin Song Book*) | *Ella Fitzgerald Sings the George and Ira Gershwin Song Book* | 2:45–3:15 | Vocal jazz |
| Oscar Peterson Trio | Oscar Peterson p, Ray Brown b, Ed Thigpen d | 1959-07-14 to 08-09 (Chicago) | jazzdisco Verve 1959 https://jazzdisco.org/verve-records/discography-1959 | Verve MGV-2054 | not checked | | Piano trio |
| Kai Winding trombones | Kai Winding tb, Tony Studd bass tb, Ross Tompkins p, Bob Cranshaw b, Al Beldini d (second trombone: Johnny Messner per Wikipedia, Ephie Resnick per earlier jazzdisco snippet: left out) | 1960-11-21 | Wikipedia https://en.wikipedia.org/wiki/The_Incredible_Kai_Winding_Trombones (track 4) | Impulse!, 1960 | *The Incredible Kai Winding Trombones* | 2:56 | Hard bop / trombones |

Findings: first recording unchanged (Kardos 1938-01-13; the SecondHandSongs claim of Garber 1938-01-11 remains unverified). Dated candidates: 11. Corrections: the Brubeck Quartet's College of the Pacific date is 1953-12-14 (jazzdisco), not 1952. Brubeck Octet: June vs July 1950 (snippet vs jazzdisco).

### 202. Makin' Whoopee
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| George Olsen and His Music, Fran Frey (voc) (**earliest known**; kept) | | 1928-12-11 | DAHR BVE-49250 https://adp.library.ucsb.edu/index.php/matrix/refer/800023031 (snippet) | Victor 21816 | | 3:00–3:20 | Dance band |
| Eddie Cantor (kept) | | 1928-12-18 | DAHR BVE-49001 https://adp.library.ucsb.edu/index.php/matrix/refer/800022787 (snippet) | Victor 21831 | | 3:00–3:20 | Show tune |
| Paul Whiteman Orch., Bing Crosby (voc) (kept) | | 1928-12-22 | Wikipedia https://en.wikipedia.org/wiki/Makin%27_Whoopee | | Naxos *Paul Whiteman and His Dance Band* (earlier matching, 3:12) | 3:12 | Dance band |
| Gerry Mulligan Quartet | Chet Baker t, Gerry Mulligan bs, Carson Smith b, Larry Bunker d | 1953-02-24 (Gold Star Studios, Los Angeles) | jazzdisco Pacific Jazz 1952–1954 https://www.jazzdisco.org/pacific-jazz-records/discography-1952-1954 | Pacific Jazz 604 (45); PJ LP-2 | *The Original Quartet with Chet Baker* (JS) / *Gerry Mulligan Quartet, Vol. 1* | 3:00–3:30 | Cool / West Coast |
| Art Tatum - Benny Carter - Louis Bellson Trio | Benny Carter as, Art Tatum p, Louis Bellson d | 1954-06-25 (Los Angeles) | jazzdisco Verve 1954 https://jazzdisco.org/verve-records/discography-1954 | Verve MGV-8227 (1957 LP *Makin' Whoopee*); Pablo 2310-733 (1975) | *The Tatum Group Masterpieces* series (JS: Vol. 1; jazzdisco/Pablo: Vol. 2: numbering conflict) | 3:00–6:00 | Swing / piano |
| Art Tatum, Lionel Hampton, Buddy Rich (kept) | | 1955-08-01 | Wikipedia (earlier notes) | Clef / Verve MGV-8093 | *The Tatum Group Masterpieces, Vol. 3* (JS) | 5:00–7:00 | Swing / piano |
| Art Tatum - Buddy DeFranco Quartet | Buddy DeFranco cl, Art Tatum p, Red Callender b, Bill Douglass d | 1956-02-06 (Los Angeles) | jazzdisco Verve 1956 https://jazzdisco.org/verve-records/discography-1956 | Clef 89170 (single, 1956) | *The Tatum Group Masterpieces, Vol. 7* (JS) | 3:00–6:00 | Swing / clarinet-piano |
| Louis Armstrong with Ella Fitzgerald, Oscar Peterson | Louis Armstrong voc (solo vocal on this track), Oscar Peterson p, Herb Ellis g, Ray Brown b, Louie Bellson d | 1957-07-23 / 07-31 / 08-13 (Hollywood; track's day not stated) | Wikipedia https://en.wikipedia.org/wiki/Ella_and_Louis_Again (the 1956 session belonged to the first *Ella and Louis* album, not this one) | Verve, Oct 1957 (LP, side 1 track 2) | *Ella and Louis Again* | 3:56 | Vocal jazz |
| Ray Charles, live at the Shrine Auditorium | | 1964-09-20 (Los Angeles) | Wikipedia https://en.wikipedia.org/wiki/Live_in_Concert_(Ray_Charles_album) (one search result lists a single, ABC 10609, Nov 1964) | ABC-Paramount, Jan 1965 | *Live in Concert* | 6:17 (6:10 on the 2011 reissue) | Soul / pop |
| Harry Nilsson, Gordon Jenkins (arr.) | | 1973-03-15 / 03-22 (Wembley and New York) | Wikipedia https://en.wikipedia.org/wiki/A_Little_Touch_of_Schmilsson_in_the_Night | RCA Victor, June 1973 | *A Little Touch of Schmilsson in the Night* | 4:25 | Pop standards |
| Branford Marsalis Trio | Branford Marsalis s, Milt Hinton b, Jeff "Tain" Watts d | 1988-01-03 / 01-04 (Astoria Studios, NYC) | Wikipedia https://en.wikipedia.org/wiki/Trio_Jeepy | Columbia, June 1989 | *Trio Jeepy* | track 4 is 0:47; "Makin' Whoopee (Reprise)" 9:06 | Post-bop |
| Stacey Kent | Jim Tomlinson s, Colin Oxley g, David Newton p, Dave Chamberlain b, Matt Home d | 2003-02-18 / 02-22 (Ardingly, England) | Wikipedia https://en.wikipedia.org/wiki/The_Boy_Next_Door_(Stacey_Kent_album) | Candid, Aug 2003 | *The Boy Next Door* | 3:03 | Contemporary vocal |

Findings: no dated recording earlier than George Olsen's 1928-12-11 was found; first-recording entry unchanged. Dated candidates: 13. The Wikipedia song article lists Ray Charles and Nilsson without recording dates (dates taken from their album articles). Two other sources of mine disagree on the Tatum Group Masterpieces volume numbers (not on dates). Older notes said Tatum solo 1953-12-28 (partial snippet): not used, no page read.

### 203. Rosetta
Header (this section, extended research, Nov 2026): columns as in the brief. "Session date" shows `released YYYY` only where no session date was found. Rows kept from round one are marked "(kept)".

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Earl Hines and His Orch. (**first**; kept) | | 1933-02-13 | JS https://www.jazzstandards.com/compositions-2/rosetta.htm ; Syncopated Times discography https://syncopatedtimes.com/earl-hines-and-his-orchestra (both 2-13-1933, New York; Columbia 6541 / Brunswick) | Brunswick / Columbia 6541 | *The Early Years 1923–1942* (JS) | 2:50–3:20 | Swing |
| Teddy Wilson, piano solo | Teddy Wilson p | 1934-05-22 | jazzdisco Wilson catalog https://jazzdisco.org/teddy-wilson/catalog (matrix 152754-1) | first issue not shown there; on *The Piano Album* (Meritt 4) | not known | | Swing piano |
| Earl Hines and His Orch. (kept) | | 1934-09 (12th per DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000280816 and Syncopated Times, Decca 337 A, NYC; 24th per JS: conflict) | DAHR C 9465; Syncopated Times; JS | Decca 337 | | 2:50–3:20 | Swing |
| Teddy Wilson, piano solo | Teddy Wilson p | 1935-10-07 | jazzdisco https://jazzdisco.org/teddy-wilson/catalog (matrix B18132-1) | Brunswick 7563 (with "Liza") | *Teddy Wilson: Classic Brunswick & Columbia Sessions* (title only seen in a search result; track list not read) | | Swing piano |
| Bob Wills and His Texas Playboys (snippet) | | 1937-06-07 (Dallas) | search-result snippets: a track listing and a 45worlds forum post (Vocalion 03659); not confirmed in DAHR. Note: the first-round claim "Wills 1938" (from JS) was not found | Vocalion 03659 | not known | | Western swing |
| Henry "Red" Allen (kept, partial) | | 1937 (day not found; DAHR ARC matrix 17395 https://adp.library.ucsb.edu/index.php/matrix/refer/2000642272 shows no date in its snippet) | JS | ARC | *His Best Recordings 1929–1941* (JS) | 2:50–3:20 | Swing |
| Frankie Newton Orch. (kept) | | 1939-01-13 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200035437 | Bluebird B-10176 | *Frankie Newton 1937-39* (Spotify, 3:03, from earlier matching) | 3:03 | Swing |
| Earl Hines, piano solo (kept) | | 1939-10-21 | DAHR BS-040480 https://adp.library.ucsb.edu/index.php/matrix/refer/200038923 | Bluebird B-10555 | | 3:00 | Swing |
| Teddy Wilson Trio | Teddy Wilson p, Al Hall b, J.C. Heard d | 1941-04-07 (Chicago) | jazzdisco https://jazzdisco.org/teddy-wilson/catalog (CCO3654) | Columbia 36632; LP *Mr. Wilson* Columbia CL 748 (1955) | not known | | Swing piano |
| V-Disc All Stars | Charlie Shavers t, Trummy Young tb, Ernie Caceres cl, Don Byas ts, Bill Clifton p, Herb Ellis g, Bob Haggart b, Specs Powell d | 1944-12-06 (NBC Studio 8H) | MusicFactsDB https://musicfactsdb.com/Recording/Index/30797537 (single source) | V-Disc, March 1945 | *Classic Don Byas Sessions 1944–1946* (2023, same page) | 4:44 | Swing / jam |
| Nat "King" Cole, JATP (kept) | Cole p, Illinois Jacquet ts, Jack McVea ts, Les Paul g, Johnny Miller b (some sources: Red Callender), Lee Young d | 1944-07-02 (Philharmonic Auditorium, Los Angeles) | library catalogue and Patsy Cline discography page seen in search results (snippet) https://patsyclinediscography.com/natkingcole/nat-king-cole-live-recordings.php ; bass player disagrees between sources | Mercury MG-35006 (1950) | *The Complete Jazz at the Philharmonic on Verve 1944-1949* | 6:32–6:40 | Swing piano / JATP |
| Henry "Red" Allen All-Stars, *The Sound of Jazz* | Red Allen, Rex Stewart t, Pee Wee Russell cl, Coleman Hawkins ts, Vic Dickenson tb, Nat Pierce p, Danny Barker g, Milt Hinton b (this list is the TV broadcast's; the LP track's own personnel not stated) | 1957-12-04 (LP rehearsal recording; TV broadcast 1957-12-08; JS says 1958) | Wikipedia https://en.wikipedia.org/wiki/The_Sound_of_Jazz | Columbia (LP, 1958) | *The Sound of Jazz* | 4:56 | Mainstream |
| Joe Pass, John Pisano | Joe Pass g, John Pisano g, Jim Hughart b, Colin Bailey d | 1964-09-02 | Mosaic box track list at https://www.asahi-net.or.jp/~ux5t-oois/w.jacket/18-1.html | Pacific Jazz ST-85 *For Django* | *For Django* | ~4:04 (Hughart's Capri listing, unconfirmed) | Guitar jazz |
| Teddy Wilson Trio | Teddy Wilson p, Al Lucas b, Jo Jones d (inferred from a same-session note) | 1956-09 | jazzdisco https://jazzdisco.org/teddy-wilson/catalog | Verve MGV-8299 *These Tunes Remind Me of You* (1959) | *These Tunes Remind Me of You* | | Swing piano |
| Teddy Wilson Trio | Teddy Wilson p, Major Holley b, Bert Dahlander d | 1959-12-03 (NYC) | jazzdisco https://jazzdisco.org/teddy-wilson/catalog | Columbia CL 1442 *And Then They Wrote...* | *And Then They Wrote...* | | Swing piano |

Findings: no recording earlier than Hines's 1933-02-13 was found (JS and the Syncopated Times list agree on that date; first-recording entry unchanged). Dated candidates: 15. Date conflict: Hines remake, 12 September 1934 (DAHR, Syncopated Times) vs 24 September (JS); the JS "Bob Wills 1938" was not matched (a 1937-06-07 Vocalion 03659 appears in snippets). Teddy Wilson's 1934-05-22 date was previously flagged "partial"; the jazzdisco page itself was now read.

### 204. Royal Garden Blues
DAHR dates are from search-result snippets (DAHR refuses direct fetches), flagged "(snippet)".

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Al B. White, tenor voc with orchestra (**EARLIER dated recording found; see findings**) | | 1920-01-09 (New York) | DAHR Columbia matrix 78919 take 3 https://adp.library.ucsb.edu/index.php/matrix/refer/2000026694 (snippet; a DAHR date-browse page for 1920-01-09 also appeared in results); single source | no issue shown in DAHR | not on Spotify likely | | Vocal / dance band |
| Morrison's Jazz Orch. (JS's "first recording"; kept) | George Morrison's band (Denver); three takes, not issued | 1920-04-02 (New York, Columbia) | DAHR Columbia matrix 79097 https://adp.library.ucsb.edu/index.php/matrix/refer/2000026872 (snippet), Syncopated Times https://syncopatedtimes.com/morrisons-jazz-orchestra/ , KUVO https://www.kuvo.org/?p=21265 (JS says 1920 only). A separate Victor trial of 1920-04-13 by George Morrison's Dance Orch. is in DAHR | unissued | not on Spotify likely | | Early jazz |
| Mary Stafford and Her Jazz Band (kept) | | 1921-01-05 (New York) | DAHR Columbia matrix 79628 https://adp.library.ucsb.edu/index.php/matrix/refer/2000027403 (snippet) | Columbia A3365 | | 3:00 | Early jazz |
| Mamie Smith's Jazz Hounds (kept) | | 1921-01 (day not given) | DAHR OKeh S-7724 https://adp.library.ucsb.edu/index.php/matrix/refer/2000200016 | OKeh 4254 | *Mamie Smith & Her Jazz Hounds* (Spotify, earlier matching, 3:06) | 3:06 | Blues / early jazz |
| Original Dixieland Jazz Band (kept) | | 1921-05-25 | DAHR B-25413 https://adp.library.ucsb.edu/index.php/matrix/refer/700010665, Wikipedia | Victor 18798 | *The First Jazz Recordings 1917-1921* (Spotify, earlier matching, 3:07) | 3:07 | Dixieland |
| Bix Beiderbecke and His Gang (kept) | Bix Beiderbecke c, Bill Rank tb, Don Murray cl, Adrian Rollini bsx, Frank Signorelli p, Chauncey Morehouse d | 1927-10-05 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000208179 ; personnel https://jazzomat.hfm-weimar.de/dbformat/synopsis/solo29.html | OKeh 8544 | *Golden Age of Bix Beiderbecke - 1927* (Spotify, 3:05) | 3:05 | Hot jazz |
| Benny Goodman Sextet (kept; now two sources) | Cootie Williams t, Benny Goodman cl, Georgie Auld ts, Count Basie p, Charlie Christian g, Artie Bernstein b, Harry Jaeger d (the same-session lineup per a Christian discography; another listing omits Williams and Auld: agreed: Goodman, Christian, Bernstein, Jaeger) | 1940-11-07 (New York) | DAHR Columbia CO29028-1 (snippet); Wikipedia *Solo Flight* article via search (2:59) | Columbia | *Genius of the Electric Guitar* (JS) / *Solo Flight* | 2:59 | Swing |
| Edmond Hall's Blue Note Jazzmen (kept) | Sidney De Paris t, Vic Dickenson tb, Edmond Hall cl, James P. Johnson p, Jimmy Shirley g, Israel Crosby b, Sidney Catlett d | 1943-11-29 | https://bluenotehistory.blogspot.com/2022/11/1943-november-29.html | Blue Note 29 | *Blue Note Hot Jazz Collection Vol. Two* (Spotify, 4:09) | 4:09 | Mainstream |
| Duke Ellington Orch. (kept) | | 1946-09-03 | DAHR Victor D6VB-2131 https://adp.library.ucsb.edu/index.php/matrix/refer/300007237 | Victor | | 3:00 | Big band |
| Lawson-Haggart Jazz Band | | 1953-06-04 (New York) | DAHR Decca matrix 84652 https://adp.library.ucsb.edu/index.php/matrix/refer/2000312869 (snippet) | Decca 9-91195 | not known | | Dixieland |
| George Lewis Band at Newport | George Lewis cl, Jack Willie t, Bob Thomas tb, Joe Robichaux p, Alcide "Slow Drag" Pavageau b, Joe Watkins d | 1957-07-04 (Newport Jazz Festival) | jazzdisco Verve 1957 https://jazzdisco.org/verve-records/discography-1957 | Verve MGV-8232 *George Lewis & Turk Murphy at Newport* | *George Lewis & Turk Murphy at Newport* (not checked on Spotify) | | New Orleans revival |
| Herb Ellis Quintet | Roy Eldridge t, Stan Getz ts, Herb Ellis g, Ray Brown b, Stan Levey d | 1957-10-11 (Los Angeles) | jazzdisco Verve 1957 https://jazzdisco.org/verve-records/discography-1957 (matrix 21616-4) | Verve MGV-8252 *Nothing but the Blues* (1958) | *Nothing but the Blues* | | Mainstream / blues |
| Branford Marsalis (kept) | Branford Marsalis ss, Larry Willis p, Ron Carter b, Al Foster d | released 1986 (session date not found) | Wikipedia https://en.wikipedia.org/wiki/Royal_Garden_Blues_(album) (original 1986 Columbia issue; no recording dates given) | Columbia, 1986 | *Royal Garden Blues* | 7:04 | Post-bop |

Findings: **possible earlier first recording.** DAHR (snippet) dates Columbia matrix 78919, Al B. White with orchestra, to 1920-01-09, before Morrison's 1920-04-02 session that the catalog uses (and JS calls first). Both are 1920; the catalog's `recorded: '1920'` still holds, but the first performer may change if the White record is confirmed (the DAHR page itself was not readable and no other source was found). Morrison's 1920-04-02 date is now backed by DAHR and Syncopated Times as well as KUVO, and the session was in New York. Dated candidates: 14.

### 205. Baby Won't You Please Come Home
DAHR dates below are from search-result snippets (DAHR refuses direct fetches), flagged "(snippet)".

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Eva Taylor, Clarence Williams (**earliest known**; kept) | | 1922-11-25 | DAHR S-71057 https://adp.library.ucsb.edu/index.php/matrix/refer/2000203199 (snippet) | OKeh 4740 | *Original Recordings 1918-1926* (Spotify, earlier matching, 3:02) | 3:00 | Classic blues |
| Bessie Smith (kept) | Clarence Williams p | 1923-04-11 (New York) | DAHR Columbia matrix 80952 https://adp.library.ucsb.edu/index.php/matrix/refer/2000028719 (snippet) | Columbia A3888 | *The Complete Recordings, Vol. 1* / *The Essential Bessie Smith* (titles from search results) | 3:00 | Classic blues |
| Chicago Rhythm Kings (kept) | Eddie Condon voc; JS also names Muggsy Spanier and Frank Teschemacher (not confirmed in DAHR personnel) | 1928 (27 March per DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000236237 snippet; 28 April per Syncopated Times https://syncopatedtimes.com/chicago-rhythm-kings/: conflict) | DAHR C1804-C1805; Syncopated Times | Brunswick 80064 | *Muggshot* (JS) | 3:00 | Chicago jazz |
| McKinney's Cotton Pickers, George Thomas (voc) | | 1930-07-28 (Camden, NJ) | DAHR Victor BVE-64003 https://adp.library.ucsb.edu/index.php/matrix/refer/800033266 (snippet) | Victor 22511 (Oct 1930) | not known | 3:00 | Swing / jazz band |
| Mills Brothers | | 1931-11-19 | DAHR Brunswick E37392 (snippet via search; Brunswick 6225, issued 1932; Wikipedia gives 1932) | Brunswick 6225 | not known | 3:00 | Vocal group |
| Jimmie Lunceford Orch., Joe Thomas (voc) | | 1939-01-31 (New York) | DAHR Columbia matrix 24051 https://adp.library.ucsb.edu/index.php/matrix/refer/2000642295 (snippet) | Vocalion 4667 / Columbia 38340 (per search results) | not known | 3:00 | Big band |
| Louis Armstrong and His Orch. | | 1939-06-15 | DAHR (snippet) Decca 65824; Wikipedia song article gives 1939 | Decca 65824 | not known | 3:00 | Swing |
| Charlie Barnet Orch. | | 1944-02-23 | DAHR Decca matrix 71796 https://adp.library.ucsb.edu/index.php/matrix/refer/2000300013 (snippet) | Decca | not known | 3:00 | Big band |
| Wild Bill Davison (kept) | Brunies, Edmond Hall, Condon, Schroeder, Casey, Wettling | 1943-11-30 | https://search.notebeast.com/recording/ff6fc81f-e520-432d-938d-2f3d7a29e021 (JS says 1944; weaker source) | Commodore | *Commodore Master Takes* (Spotify, earlier matching, 2:55) | 2:55 | Dixieland |
| Bing Crosby with Eddie Heywood | | 1945-08-09 | Wikipedia https://en.wikipedia.org/wiki/Baby_Won%27t_You_Please_Come_Home ("Recorded August 9, 1945") | Decca | not known | 3:00 | Vocal / swing |
| Louis Armstrong All Stars (kept, undated) | | not found (a DAHR snippet shows Decca matrix 76352, no date) | JS | Decca | *Oh Didn't He Ramble* (JS) | 3:00–5:00 | Trad |
| Frank Sinatra, Gordon Jenkins (kept) | | 1957-04-10 to 05-01 (Capitol Studio A, Hollywood) | Wikipedia https://en.wikipedia.org/wiki/Where_Are_You%3F_(Frank_Sinatra_album) | Capitol, Sep 1957 (track 12) | *Where Are You?* | 3:00 | Vocal jazz |
| Ella Fitzgerald, live | Ella Fitzgerald voc, Lou Levy p, Herb Ellis g, Wilfred Middlebrooks b, Gus Johnson d | 1961-05-11 to 05-21 (Hollywood) | Wikipedia https://en.wikipedia.org/wiki/Ella_in_Hollywood | Verve, 1961 (side 2 track 5) | *Ella in Hollywood* | 3:41 | Vocal jazz |
| Miles Davis (kept) | Victor Feldman p, Frank Butler d | 1963-04 (16th or 17th) | Wikipedia https://en.wikipedia.org/wiki/Seven_Steps_to_Heaven | Columbia | *Seven Steps to Heaven (Expanded)* (Spotify, earlier matching, 8:25) | 8:25 | Modal / post-bop |
| Lionel Hampton Orch. (not counted: year conflict) | | unconfirmed: a DAHR snippet (Victor PBS-09682, Victor 25674) gives 1937-09-05 (Hollywood); Wikipedia lists 1938 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200027624 snippet | Victor 25674 | not known | | Swing |

Findings: no recording earlier than Eva Taylor's 1922-11-25 found. Dated candidates: 14 (Davison on a weaker source, Chicago Rhythm Kings with a conflict on day and month but agreed year). Conflicts: Chicago Rhythm Kings (March 27 vs April 28, 1928); Davison (JS 1944 vs 1943-11-30); Hampton (1937 vs 1938).

### 206. Love Me or Leave Me
Date sources named "Wikipedia" are the song article https://en.wikipedia.org/wiki/Love_Me_or_Leave_Me_(Donaldson_and_Kahn_song) (its list gives the dates and catalog numbers).

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Ruth Etting (**earliest known**; kept) | | 1928-12-17 | Wikipedia | Columbia 1680-D | (Spotify earlier matching, 3:21) | 3:21 | Show tune |
| Fats Waller, piano solo (kept) | | 1929-08-02 | Wikipedia | Victor 22092 | *Complete Recorded Works Vol. 2* (Spotify, 2:43) | 2:43 | Stride |
| Benny Goodman Orch. (kept) | | 1933-12-18 | Wikipedia | Columbia 2871-D | *1931-1935* (Spotify, 2:45) | 2:45 | Swing |
| Benny Goodman Orch. (kept) | | 1936-08-21 | Wikipedia | Victor 25406 | | 3:00 | Swing |
| Basie's Bad Boys | Buck Clayton, Shad Collins t, Lester Young cl/ts, Count Basie p/org, Freddie Green g, Walter Page b, Jo Jones d, Jimmy Rushing voc (Dan Minor tb on some tracks) | 1939-02-13 (Chicago; matrix 24513-1) | Mosaic discography via search (https://www.mosaicrecords.com/?p=8739 and Wikipedia's compilation article); snippet | Vocalion / Columbia | *The Essential Count Basie, Vol. I* (JS) | 3:00 | Swing |
| Billie Holiday with Teddy Wilson Orch. (kept) | | 1941-08-07 | Wikipedia | OKeh 6369 | (Spotify, 3:19) | 3:19 | Vocal jazz |
| Eddie Heywood (kept) | | 1944-02-26 | Wikipedia | Commodore | | 3:00 | Swing |
| Erroll Garner (kept) | | 1952-02-29 | Wikipedia | Columbia 39749 | | 3:00 | Piano |
| Cal Tjader (kept) | | 1953-10-21 | Wikipedia | Savoy 1117 | | 3:00 | Latin jazz |
| Lester Young, Teddy Wilson (kept) | | 1956-01-13 | Wikipedia | Verve (1959) | *Pres and Teddy* (Spotify, 6:50) | 6:50 | Mainstream |
| Anita O'Day, Oscar Peterson (kept) | | 1957-01-31 | Wikipedia | Verve | *Anita Sings the Most* (Spotify, 2:36) | 2:36 | Vocal jazz |
| Nina Simone (kept) | Nina Simone p/voc, Jimmy Bond b, Albert "Tootie" Heath d | 1957-12 (one-day session, Beltone Studios, New York) | ninasimone.com https://www.ninasimone.com/studio-albums/ and MusicBrainz via search; a Glide article says 1958 (conflict); release June 1958 or 1959 per different sources | Bethlehem, 1958 | *Little Girl Blue* | 2:50–3:00 | Vocal jazz |
| Jane Monheit | Geoffrey Keezer p | 2004-03-13 to 05-10 | Wikipedia https://en.wikipedia.org/wiki/Taking_a_Chance_on_Love_(album) | Sony Classical, Sep 2004 | *Taking a Chance on Love* | 3:34 | Contemporary vocal |

Findings: first recording unchanged. Dated candidates: 13. Updated: Basie's Bad Boys now 1939-02-13 (Mosaic snippet), Monheit now a session range rather than "released 2004". Nina Simone remains month-only.

### 207. Blues in the Night
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Artie Shaw Orch., Hot Lips Page (**first**) | | 1941-09-02 | Wikipedia, CJS | Victor 27609 | *Pagin' Mr. Page* / *The Essential Artie Shaw* (JS) | 3:00–3:20 | Swing |
| Woody Herman Orch. | Herman, Cappy Lewis, Ray Linn, Herbie Haymer (CJS) | 1941-09-10 | CJS | Decca 4030 | *Woody Herman's Finest Hour* (JS) | 3:00 | Swing |
| Cab Calloway Orch. | Dizzy Gillespie, Jonah Jones, Chu Berry, Cozy Cole (CJS) | 1941-09-10 | CJS | OKeh 6422 | | 3:00 | Swing |
| Jimmie Lunceford Orch. | Willie Smith, Trummy Young, Snooky Young (CJS) | 1941-12-22 | CJS | Decca 4125 | *22 Original Big Band Recordings* (JS) | 3:00 | Big band |
| Benny Goodman Sextet, Peggy Lee | Cutty Cutshall, Lou McGarity, Mel Powell (CJS) | 1941-12-24 | CJS | | *Sing, Sing, Sing* (JS) | 3:00 | Swing |
| Jo Stafford, Johnny Mercer | Paul Weston Orch. | 1943-10-15 | CJS | | | 3:00 | Vocal group |
| Julie London | Russell Garcia Orch. | 1956–1957 (Radio Recorders, Hollywood; CJS says 1957, day unknown) | CJS; Wikipedia https://en.wikipedia.org/wiki/About_the_Blues (range only) | Liberty, *About the Blues* (1957, original issue; track 11) | *About the Blues* (JS lists *The Very Best of Julie London*) | 3:39 | Vocal jazz |
| Frank Sinatra | Nelson Riddle Orch. | 1958-06-24 | CJS | Capitol | *Only the Lonely* | 3:30–4:00 | Vocal jazz |
| Mel Tormé | Marty Paich Orch. | 1958-06-26 | CJS | | | 3:00 | Vocal jazz |
| Ella Fitzgerald | Marty Paich, Bud Shank, Bill Holman, Lou Levy, Mel Lewis | 1958-11-22 | CJS | Verve | *Ella Swings Lightly* (JS) | 3:00–4:00 | Vocal jazz |
| Sonny Clark Trio | Paul Chambers, Wes Landers | 1958-12-07 | CJS | Time | | 5:00 | Hard bop |
| Jimmy Smith | Lalo Schifrin Orch. | 1964-04-29 | CJS | Verve | *Finest Hour* (JS) | 3:00–6:00 | Soul jazz / organ |
| Ann Hampton Callaway | Ted Rosenthal p, Christian McBride b, Lewis Nash d, David Gilmore g (CJS) | 2006 (CJS; MusicFactsDB via search snippet: rhythm-section sessions 2006-02-13 to 02-15) | CJS; MusicFactsDB (snippet) | Telarc, 2006 (remastered Concord reissue 2018) | *Blues in the Night* | 4:00–5:00 | Contemporary vocal |

Findings (extended research): Dated candidates: 12, all with CJS dates; two rows refined (Julie London now a Wikipedia 1956–57 range with the original Liberty LP; Callaway's 2006 with a snippet range). First recording unchanged (Shaw 1941-09-02, Wikipedia and CJS agree). No conflicts found.

### 208. Where or When
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Henry King Orch. (**earliest dated**; kept) | | 1937-06-14 (New York) | DAHR Decca 62252 https://adp.library.ucsb.edu/index.php/matrix/refer/2000290365 | Decca 1319 (per a search snippet) | | 3:00 | Dance band |
| Hal Kemp Orch., Skinnay Ennis (kept, partial) | | 1937 (day not found; DAHR searches show Kemp Victor sessions in June-July 1937, none for this title) | Wikipedia https://en.wikipedia.org/wiki/Where_or_When ("shortly after its debut in 1937"), JS | Victor | | 3:00 | Dance band |
| Ruby Newman Orch., Ray Heatherton (voc) (new, undated) | | 1937 (day not found) | originals.be https://www.originals.be/en/originals/6904 calls it the "first recording (Victor)"; no date given there, so not counted | Victor | | | Dance band |
| Benny Goodman Sextet, Peggy Lee (kept) | Mel Powell p/celeste (a search result also names Lou McGarity) | 1941 (day not found) | Wikipedia (Where or When) and JS: year only. Peggy Lee joined Goodman in Aug 1941 (search result) | Columbia (not confirmed) | *Small Groups 1941–1945* (JS) | 3:00 | Swing vocal |
| Johnny Smith Quintet with Stan Getz | Johnny Smith g, Stan Getz ts, Sanford Gold p, Eddie Safranski b, Don Lamond d | 1952-03-11 (New York) | MusicFactsDB https://musicfactsdb.com/Recording/Index/2569142 ; DAHR Roost matrix 1106 https://adp.library.ucsb.edu/index.php/matrix/refer/2000727756 lists these musicians (its issue date is about 1953); 45worlds says the companion sides were recorded 1952-03-11 | Roost 78/45 (Vogue UK V 2204, 1954) | *Moonlight in Vermont* (JS) | 3:00 | Cool |
| Clifford Brown with Strings (kept) | | 1955-01-18 / 01-20 (New York) | Wikipedia https://en.wikipedia.org/wiki/Clifford_Brown_with_Strings | EmArcy | *Clifford Brown with Strings* | 3:27 (Spotify, earlier matching) | Hard bop |
| Lawrence Brown Quintet | Lawrence Brown tb, Sam "The Man" Taylor ts, LeRoy Lovett p/voc, Lloyd Trotman b, Louis Bellson d | 1955-01-26 (Fine Sound, NYC) | jazzdisco Verve 1955 https://jazzdisco.org/verve-records/discography-1955 | Clef MGC-682 *Slide Trombone* (1955); Verve MGV-8067 (1957) | *Slide Trombone* (Verve 1999 reissue 314 559 930-2, listed there) | | Mainstream / swing |
| Lionel Hampton Septet | Willie Ruff fh, Lionel Hampton vib, Dwight Mitchell p, Billy Mackel g, Peter Badie b, Rufus Jones d, Isarova Hernandez cga | 1955-08-03 (Los Angeles) | jazzdisco Verve 1955 https://jazzdisco.org/verve-records/discography-1955 | Verve MGV-8215 *The Genius of Lionel Hampton* (1957) | *The Genius of Lionel Hampton* | | Swing / vibes |
| Ella Fitzgerald (kept) | | 1956-08-21 to 08-31 | Wikipedia https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_the_Rodgers_%26_Hart_Song_Book | Verve | *Ella Fitzgerald Sings the Rodgers and Hart Song Book* | 2:49 (Spotify, earlier matching) | Vocal jazz |
| Frank Sinatra, Nelson Riddle (kept) | | 1958-05-29 / 06-24 / 06-26 (album sessions; the track's own day not stated) | Wikipedia https://en.wikipedia.org/wiki/Only_the_Lonely_(album): "Where or When" is only a 1987 CD bonus track (2:25), not on the 1958 LP | Capitol (CD bonus track 1987) | *Only the Lonely* (CD edition) | 2:25 | Vocal jazz |
| Dion and the Belmonts (kept) | | 1959 or 1960 (conflict) | Wikipedia (Where or When): infobox says recorded 1959, released December 1959; text says 1960; JS says 1960 | Laurie | | 2:30 | Doo-wop |
| Harry Connick Jr. | Harry Connick Jr. voc/p, Marc Shaiman p, Jay Berliner g, Frank Wess ts, Ben Wolfe b, Jeff "Tain" Watts d | 1989-06-06 / 06-12 / 06-19 (RCA Studios, New York; track's day not stated) | Wikipedia https://en.wikipedia.org/wiki/When_Harry_Met_Sally..._(soundtrack) | Columbia, July 1989 | *When Harry Met Sally...* (track 11, about 3:50 per soundtrack listings seen in search) | 3:50 | Contemporary vocal |

Findings: the dated earliest is still Henry King 1937-06-14, but the Ruby Newman Victor record (originals.be, undated) and Hal Kemp may be earlier; no date for either was found (DAHR pages not reachable by direct fetch; searches found none). Dated candidates: 11 (several as year or session range only). Conflict: Dion and the Belmonts 1959 vs 1960.

### 209. In the Still of the Night
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Tommy Dorsey Orch., Jack Leonard (voc) (**earliest dated**; kept) | | 1937-09-08 | DAHR BS-013354 https://adp.library.ucsb.edu/index.php/matrix/refer/200029019 | Victor 25663 | (Spotify track found earlier, 3:20) | 3:20 | Swing |
| Leo Reisman Orch., Lee Sullivan (voc) (kept, undated) | | 1937 (day not found; the DAHR page for BRC-72539 https://adp.library.ucsb.edu/index.php/matrix/refer/800038302 showed no date and no vocalist in the snippet; charted 1937-12-25 per Wikipedia) | Wikipedia https://en.wikipedia.org/wiki/In_the_Still_of_the_Night_(Cole_Porter_song) | Victor | | 3:00 | Dance band |
| Oscar Peterson Trio (snippet) | Oscar Peterson p, Ray Brown b, Barney Kessel g | 1952 (Los Angeles; day not found) | search-result snippet of MusicFactsDB (a Mosaic Clef/Mercury 1951-53 trio set, 3:01); page not read | Clef | not known | 3:01 | Piano trio |
| Charlie Parker Quartet with Gil Evans orch. and the Dave Lambert Singers (kept) | Parker as, Tony Aless p, Charles Mingus b, Max Roach d, Annie Ross and Dave Lambert (voc), Junior Collins fh, Al Block fl, Tommy Mace ob, Manny Thaler bsn, Hal McKusick cl, Gil Evans arr/cond | 1953-05 (25th per jazzdisco https://www.jazzdisco.org/verve-records/discography-1953 and Microgroove https://microgroove.jp/mercury/11100.shtml; 22nd per MusicFactsDB https://musicfactsdb.com/Recording/Index/546452: conflict) | jazzdisco (New York, Fulton Recording; takes 1238-1 to -7) | Mercury 11100 / Clef MGC-646 | *The Complete Charlie Parker on Verve* / *The Magnificent Charlie Parker* | 3:22 (master) | Bebop |
| Della Reese (kept) | | released 1955 (single Jubilee 5198, Jul 1955, per a 45worlds search snippet; JS says 1953: conflict; her first 1953 sessions were reportedly unissued) | search results (45worlds, Wikipedia-derived pages); session date not found | Jubilee 5198 | not known | 3:00 | R&B / vocal |
| Ella Fitzgerald (kept) | Paul Smith p, Barney Kessel g, Joe Mondragon b, Alvin Stoller d | 1956-02 (8th per jazzdisco https://jazzdisco.org/verve-records/discography-1956, take 20077-3, Los Angeles; the 9th per a MusicBrainz snippet: conflict; album sessions Feb 7-9 and Mar 27, Wikipedia) | jazzdisco; Wikipedia https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_the_Cole_Porter_Song_Book | Verve (2-LP *Cole Porter Song Book*, 1956) | *Ella Fitzgerald Sings the Cole Porter Song Book* | 2:40 (Spotify, earlier matching) | Vocal jazz |
| Buddy DeFranco with Russell Garcia orch. (kept) | Don Fagerquist t, Buddy DeFranco cl, Sonny Clark p, Howard Roberts g, Russell Garcia dir | 1956-08-27 (Los Angeles) | jazzdisco Verve 1956 https://jazzdisco.org/verve-records/discography-1956 (take 2965-3) | Verve MGV-2033 *Broadway Showcase* (1957; Norgran MGN-1104 not released) | not reissued on CD (JS) | 3:00 | Clarinet bop |
| Oscar Peterson Trio | Oscar Peterson p, Ray Brown b, Ed Thigpen d | 1959-07-21 to 08-01 | MusicFactsDB https://musicfactsdb.com/Recording/Index/4091661 (single source) | Verve, *Oscar Peterson Plays the Cole Porter Song Book* (1959) | *Oscar Peterson Plays the Cole Porter Song Book* | 2:53 | Piano trio |
| Dion and the Belmonts (kept) | | released 1960 (JS) | JS https://www.jazzstandards.com/compositions-2/inthestillofthenight.htm; chart year per Wikipedia | Laurie | | 2:30 | Doo-wop |
| Frank Sinatra, Johnny Mandel orch. | Johnny Mandel arr/cond | 1960-12-19 / 12-20 / 12-21 (Los Angeles) | Wikipedia https://en.wikipedia.org/wiki/Ring-a-Ding-Ding! | Reprise, May 1961 | *Ring-a-Ding-Ding!* | 3:25 | Vocal jazz |
| Jane Monheit (kept) | Geoffrey Keezer p | 2004-03-13 to 05-10 | Wikipedia https://en.wikipedia.org/wiki/Taking_a_Chance_on_Love_(album) | Sony Classical, Sep 2004 | *Taking a Chance on Love* | 5:06 | Contemporary vocal |

Findings: no earlier dated recording than Dorsey's 1937-09-08. Dated candidates: 10 (including two year-only or release-only rows). Conflicts: Parker 22nd/25th May 1953; Ella 8th/9th Feb 1956 (the page I read for the 9th is only a search snippet); Della Reese JS 1953 vs a 1955 release. Reisman's session date still unread.

### 210. I'll Never Be the Same
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Joe Venuti's Blue Four, as "Little Buttercup" (**earliest known**; kept; date now firmer) | Joe Venuti vn, Eddie Lang g, Frank Signorelli p, Jimmy Dorsey (per earlier notes) | 1931-06-10 (New York) | DAHR OKeh W404942 https://adp.library.ucsb.edu/index.php/matrix/refer/2000214036 (snippet); Wikipedia Venuti discography https://www.wikipedia.org/wiki/Joe_Venuti_discography ; Syncopated Times https://syncopatedtimes.com/joe-venutis-blue-four-five-six/ (all via search results). A 1930-11-20 Venuti-Lang OKeh date is a separate session | OKeh 41506 (with "Pardon Me Pretty Baby") | *The New York Sessions 1926–1935* (JS); *Stringing the Blues* (Spotify, earlier matching, 3:12) | 3:12 | Hot jazz |
| Guy Lombardo and His Royal Canadians, Carmen Lombardo (voc) (kept) | | 1932-07 (snippet of a SecondHandSongs listing; DAHR entry not found) | SecondHandSongs via search result (site is behind a bot check; not read) | not found | | 3:00 | Sweet band |
| Adelaide Hall with Art Tatum (kept) | Art Tatum p | 1932-08 (5th per several discography entries seen in search results; 10th per a Tatum discography: conflict) | search results (Tatum discography, pointculture listing, Wikipedia gives 1932) | Brunswick | *Art Tatum 1932–1934 Piano Solos, Rare Adelaide Hall* (title seen in a search result; track list not read) | 3:00 | Vocal / piano |
| Paul Whiteman Orch., Mildred Bailey (kept) | | 1932-08-10 | DAHR BSHQ-73190 https://adp.library.ucsb.edu/index.php/matrix/refer/800038852 | Victor 24088 | (Spotify earlier matching, 3:18) | 3:18 | Dance band |
| Billie Holiday, Teddy Wilson Orch. (kept) | Buck Clayton t, Lester Young ts, Teddy Wilson p, Freddie Green g, Walter Page b, Jo Jones d | 1937-06-01 | DAHR B21219 / matrix https://adp.library.ucsb.edu/index.php/matrix/refer/2000472237 | Brunswick 7926 | *Lady Day: Complete on Columbia* (Spotify, 3:01) | 3:01 | Swing / vocal |
| Artie Shaw Orch. (kept; the Spotify track found earlier is the Gramercy Five) | Roy Eldridge, Barney Kessel, Dodo Marmarosa | 1945-01-09 | DAHR D5VB-0028 | Victor | *1944–45* (JS) | 3:17 | Swing small group |
| Frank Sinatra (kept) | | 1955 (Wikipedia session table: 1955-03-04; its prose gives other dates: conflict, so only the year) | https://en.wikipedia.org/wiki/In_the_Wee_Small_Hours | Capitol | *In the Wee Small Hours* | 3:05 | Vocal jazz |
| Louis Armstrong with Oscar Peterson | Louis Armstrong t/voc, Oscar Peterson p, Herb Ellis g, Ray Brown b, Louie Bellson d | 1957-07-31 or 1957-10-14 (album sessions; track's day not stated; Hollywood, Capitol) | Wikipedia https://en.wikipedia.org/wiki/Louis_Armstrong_Meets_Oscar_Peterson | Verve, late 1959 (track 3) | *Louis Armstrong Meets Oscar Peterson* | 3:29 | Vocal jazz / trad |
| Coleman Hawkins (kept row corrected) | Coleman Hawkins ts, Ronnell Bright p, Kenny Burrell g, Ron Carter b, Andrew Cyrille d | 1961-02-28 (Van Gelder Studio) | Wikipedia https://en.wikipedia.org/wiki/The_Hawk_Relaxes (track 1, 6:11). The earlier "1957-10-16, Capitol, *The Genius of Coleman Hawkins*" came from search results only and is unconfirmed | Moodsville MV 15 (1961) | *The Hawk Relaxes* | 6:11 | Mainstream |
| Diana Krall (kept, undated) | | not found: JS says 2004; no source found naming the album (JS: *Temptation*; a search found no Krall track of this title) | JS | | unknown | 4:00 | Contemporary vocal |

Findings: first recording unchanged (Venuti's "Little Buttercup" now 1931-06-10 by three sources; the 1930-11 date seen earlier belongs to a different session). Possible side note: Adelaide Hall's 1932 record, dated 5 August in several entries, would precede Mildred Bailey's 1932-08-10 as the first vocal version; the Tatum discography says 10 August; unresolved. Ruth Etting's 1932 record was not found. Dated candidates: 9 (Krall not counted). Conflicts: Hall/Tatum 5 vs 10 August; Sinatra 1955 session day; Hawkins 1957 vs 1961.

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

### Re-match, 2026-11-13

One more `tracks:search` batch of 53 lines (all run; no DAILY CAP or RATE LIMITED), for dated candidates from the
extended research that were not yet in the data file. The earlier `search.txt` was reused for lines already
searched on 12 Nov (no repeat searches). `tracks:verify -- 201-210`: 0 recordings need attention. Every new
recording cites a page that states its date; where the notes cited a song page or an unnamed discography, the
page was read again (jazzdisco Verve 1954/1955/1956/1957/1959, Mercury 1960, Pacific Jazz 1952-54, Fantasy
1941-50, Teddy Wilson catalog; Wikipedia album articles; the Nat Cole live discography; the Mosaic Pass list).

Existing recordings re-checked: all kept. Source fixes: Tatum/Hampton/Rich (202) now cites jazzdisco Verve 1955
(August 1, 1955) instead of the song article, which does not mention it; Ella's "In the Still of the Night" (209)
is now `1956-02` from jazzdisco Verve 1956 (February 8; a MusicBrainz snippet says the 9th), with personnel.

Recordings per tune (before → after): 201 4 → 9; 202 2 → 10; 203 1 → 5; 204 4 → 9; 205 3 → 11; 206 6 → 9;
207 11 → 11 (not re-searched); 208 2 → 5; 209 3 → 7; 210 4 → 6. Total 40 → 82.

- **201 Love Walked In (+5):** Brubeck Octet (*Dave Brubeck Octet*, Fantasy, 2:36; `1950`, jazzdisco says July,
  a snippet June); Ella 1959-03-26 (*Gershwin Song Book*, 3:54); Oscar Peterson Trio (*Plays the George Gershwin
  Song Book*, 2:48; `1959`, July 14-Aug 9 range); Dinah Washington 1960-02-16 (*The Two of Us*, 2:11); Kai Winding
  1960-11-21 (*The Incredible Kai Winding Trombones*, 2:53). Not searched: Kardos (not found on 12 Nov), Brubeck
  College of the Pacific (track presence on Vol. 2 unconfirmed).
- **202 Makin' Whoopee (+8):** Mulligan/Baker 1953-02-24 (*The Original Quartet With Chet Baker*, 3:28); Tatum-
  Carter-Bellson 1954-06-25 (*Tatum Group Masterpieces Vol. 1*, Pablo, 6:12, same length as the Verve LP track
  on a reissue); Tatum-DeFranco 1956-02-06 (*Vol. 7*, 3:34); Armstrong 1957-07-31 (jazzdisco; *Ella and Louis
  Again*, 3:56, Armstrong solo vocal); Ray Charles 1964-09-20 (*Live In Concert*, 2026 remaster, 6:10 = the 2011
  reissue length); Nilsson 1973-03 (4:30); Branford Marsalis 1988-01 (*Trio Jeepy*, "Reprise" 9:05; the 0:47
  track is only a fragment); Stacey Kent 2003-02 (*The Boy Next Door* remastered, 3:08). Left out: Olsen and
  Cantor (see 12 Nov).
- **203 Rosetta (+4):** Teddy Wilson solo 1935-10-07 ("Rosetta (10-07-35)", *Complete Jazz Series 1934-1935*,
  2:56); Nat Cole at the first JATP, 1944-07-02 (Verve JATP box, 6:40; personnel left out, the bass player
  differs between sources); Red Allen All-Stars, *The Sound of Jazz* 1957-12-04 (4:56); Joe Pass 1964-09-02
  (*For Django*, 3:05). Left out: Wilson 1934 (no issue at the time shown; two unlabelled solo tracks), Wilson
  Trio 1941 (two takes on different issues; the one Spotify track can't be tied to a take), Wilson 1956 and 1959
  and V-Disc All Stars (not found), Hines 1933/1934/1939 (as before). A Spotify track "Rosetta (04-29-35)" by Red
  Allen exists, but no researched page dates a 1935 Allen session, so it was not used.
- **204 Royal Garden Blues (+5):** Mary Stafford 1921-01-05 (3:02); Goodman Sextet 1940-11-07 (*The Genius of
  the Electric Guitar*, 3:00; date and personnel from Wikipedia's *Solo Flight* article); George Lewis at Newport
  1957-07-04 (Verve *Live At Newport Festival*, 4:28); Herb Ellis 1957-10-11 (*Nothing but the Blues*, 4:49);
  Branford Marsalis (*Royal Garden Blues*, 7:05; `1986`, `dateIsRelease`, no session date published). Left out:
  Lawson-Haggart (only on a budget "Limitless Jazz" compilation, 2:35, provenance unclear), Ellington 1946 (only
  1958 versions found on 12 Nov).
- **205 Baby Won't You Please Come Home (+8):** Bessie Smith 1923-04-11 (*The Complete Recordings, Vol. 1*,
  2:55); McKinney's Cotton Pickers 1930-07-28 (*1927-1940, Vol. 1*, 3:10); Mills Brothers 1931-11-19 (DAHR
  Brunswick 6225 object page; Naxos *Early Classics*, 2:27); Lunceford 1939-01-31 (*Quintessence 1934-1941*,
  2:56); Armstrong 1939-06-15 (DAHR Decca 2729 page; Naxos *Jeepers Creepers*, 3:14); Barnet 1944-02-23
  (*Skyliner*, 3:09); Sinatra 1957 (*Where Are You?*, 3:00); Ella live 1961-05 (*Ella In Hollywood*, 3:43). Not
  found: Bing Crosby/Heywood 1945.
- **206 Love Me or Leave Me (+3):** Basie's Bad Boys 1939-02-13 (*The Essential Count Basie, Vol. I*, 2:29;
  date from a Mosaic snippet and a MusicBrainz mirror listing: crowd-edited, flagged in the note); Nina Simone
  `1957` (*Little Girl Blue*, 3:21; Wikipedia: late 1957, possibly December); Jane Monheit `2004` (3:33).
- **207 Blues in the Night:** unchanged (11); Julie London and Callaway not searched (range/year only).
- **208 Where or When (+3):** Johnny Smith Quintet with Getz 1952-03-11 (*Moonlight In Vermont*, 2:26; leader
  credit only on Spotify, date from MusicFactsDB, a single source, plus DAHR Roost 1106 for the line-up);
  Lawrence Brown 1955-01-26 (*Slide Trombone*, 3:18); Harry Connick Jr. 1989-06 (soundtrack, 3:50). Left out:
  Hampton 1955 (only a "Hamp's Gumbo" track, not the Verve album); Sinatra (the 2:25 track is on *Concepts*;
  the notes say it is a 1987 CD bonus with no session day, so it can't be dated); Goodman/Peggy Lee 1941
  (Spotify credits Peggy Lee alone; year only); Hal Kemp (Spotify has a 1939 remake with Bob Allen and undated
  compilations; can't tell the 1937 Skinnay Ennis record).
- **209 In the Still of the Night (+4):** Leo Reisman/Lee Sullivan `1937` (*Hits Collection 1921-40*, 3:05;
  year only, the record charted in late 1937); Oscar Peterson Trio `1959` (*Plays the Cole Porter Songbook*, 2:49;
  jazzdisco range July 14-Aug 9); Sinatra 1960-12 (*Ring-A-Ding-Ding!*, 3:24); Monheit `2004` (5:05). Not found:
  DeFranco 1956. Not searched: Della Reese and Dion (release-only, conflicting years).
- **210 I'll Never Be the Same (+2):** Armstrong/Peterson `1957` (3:30); Hawkins 1961-02-28 (*The Hawk Relaxes*,
  6:08). Not found: Adelaide Hall/Tatum 1932 (only later Tatum trio tracks). Shaw 1945 still left out.

**First-recording check, 204 Royal Garden Blues.** The Al B. White record (Columbia matrix 78919, 1920-01-09)
rests on one DAHR search snippet; a new search found the DAHR matrix page title again but nothing showing that
it was issued, and no second source. It fails the "issued at the time" test, so the first recording stays
Morrison's Jazz Orchestra (`documented`, per JazzStandards.com). Its date is now `1920-04-02` instead of `1920`,
since DAHR matrix 79097 (snippet), the Syncopated Times discography and KUVO agree; those sources were added.
Side note: DAHR also lists a Brunswick matrix 4859 by Benny Krueger's Orchestra (Brunswick 2077), undated in the
snippet; it may be one of the first issued versions and is worth a look.

## Top-up pass (Nov 2026)

### Phase 1 (first recordings and citations)
- **#204 Royal Garden Blues: first recording changed** from George Morrison 1920-04-02 (three takes, never issued; DAHR matrix 79097) to Mary Stafford and Her Jazz Band, Columbia A3365, 1921-01-05 (DAHR 79628), `earliest-known`; `isFirstRecording` moved to the Mary Stafford recording. Mamie Smith (OKeh 4254) was recorded the same month (no day).
- **Citations:** the song's Wikipedia page was replaced by the album's article for these recordings (the date is the album's session date): `love-me-or-leave-me--lester-young-teddy-wilson-1956` -> Pres and Teddy; `love-me-or-leave-me--anita-oday-1957` -> Anita Sings the Most.

### Phase 2
- No new recordings in this range (no thin tunes); only the #204 first-recording change above.
