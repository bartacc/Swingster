# Research notes: first recordings and recording dates (#261–#270)

Notes for [`src/data/songs-261-270.ts`](../src/data/songs-261-270.ts). Written November 2026.

**Status:** Spotify matching done on 2026-11-14 (65 recordings across the ten tunes); see
[Spotify matching](#spotify-matching) at the end. The candidate tables under "Pending Spotify match" are kept as
the research record.

## Method

- Page text from JazzStandards.com (song history, "Listen and Compare" lists).
- ClassicJazzStandards.com has **no page for any of these ten tunes** (not in its alphabetical index; guessed
  slugs returned 404), so dates come from Wikipedia song/album articles and UCSB DAHR (via search results).
- `documented` only when a source says outright it was the first recording; otherwise `earliest-known`.
- Dates are session dates, never reissue dates. Where only a year is known it is written as a year.

Extended research (November 2026): Wikipedia song and album articles (infobox "Recorded", track lists with times), jazzdisco.org
(Coltrane, Gene Ammons, Stan Getz, Charlie Parker, Jimmy Raney, Roland Kirk, Kansas City Five, and the Verve 1955, Mercury 1958,
Riverside 1962/1963 and Prestige 1965 label pages), the Mosaic Records Armstrong Decca discography page, the Capitol Nat King Cole
discography at patsyclinediscography.com, michaelminn.net (Sarah Vaughan), billieholiday.be, JazzStandards.com "Listen and
Compare" pages, and web-search snippets (flagged "snippet", including DAHR matrix pages, which were never fetched directly).
Wikipedia pages for several albums returned 404 when the title was guessed; the real titles were then found by search. No site answered 429 or 403;
brainz.musichoarders.xyz did not resolve and was dropped, and a harlem-fuss.com PDF held no useful text. Page text contained no instructions.
Findings are per tune under "Pending Spotify match" below; rows marked "snippet" need a real page check before the date goes into the catalog.

## Per-song findings

### 261. That's All — `earliest-known`
- **Earliest:** Nat King Cole, **1953** (Wikipedia calls it the first recording; JazzStandards.com: "introduced the song in 1953"). No session date found.
- Ben Webster, New York, **1953-05-21** (Wikipedia, King of the Tenors). JazzStandards.com says 1952; not supported.
- Bobby Darin album sessions Dec 19/22/24, 1958 (a fan blog; partly confirmed). Released March 1959.
- Extended round: Nat King Cole's Capitol session was January 1953 (day unclear: 01-14 or 01-20 from two readings of the same discography page). Ben Webster, Lester Young (Pres and Sweets, 1955-11-01), Eckstine 1958-01-02, Vaughan 1958-07-07 (Paris), Tormé, Griffin 1963 (JazzStandards.com says 1962: conflict) added. No earlier recording than Cole found.

### 262. Once in a While — `earliest-known`
- **Earliest:** Tommy Dorsey (Jack Leonard and quartet), **1937-07-21**, Victor BS-011363 ([DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/200028306)). Harriet Hilliard/Ozzie Nelson 1937-11-02.
- Art Blakey live at Birdland: 1954-02-21 is the commonly cited date but was not confirmed here (released 1954 only).
- Extended round: Gene Ammons recorded it 1949-02-28 and Don Byas 1945-10-03 (snippet); both later than Dorsey 1937-07-21. Blakey live date confirmed 1954-02-21. No earlier recording found.

### 263. Naima — `earliest-known`
- **Earliest:** Coltrane with Cedar Walton, Paul Chambers, Lex Humphries, **1959-03-26** (two alternates, unissued until reissues; [Wikipedia Giant Steps](https://en.wikipedia.org/wiki/Giant_Steps)).
- **Album take:** 1959-12-02, Kelly/Chambers/Cobb, released Feb 1960. JazzStandards.com's "May 1959, Flanagan/Taylor" conflicts with Wikipedia ("May 1959 sessions did not include Naima"); Wikipedia followed.
- Village Vanguard: 1961-11-01 and 1961-11-03 takes (Complete 1961 Village Vanguard Recordings, Wikipedia).
- Extended round: jazzdisco confirms 1959-03-26 (alternates) and 1959-12-02. It also lists a "Naima" take on 1959-05-05 with Tommy Flanagan and Art Taylor (matches JazzStandards.com), while Wikipedia's Giant Steps says the May sessions did not include it: unresolved conflict. Not earlier than March, so no change.

### 264. Them There Eyes — `earliest-known`
- **Earliest:** Gus Arnheim/Bing Crosby and the Rhythm Boys, **1930-11-20** (Wikipedia).
- Louis Armstrong, Chicago, **1931-04-29** (OKeh W404872, DAHR). Billie Holiday, **1939-07-05**, matrix W24879 (DAHR search snippet; label given as Columbia/Vocalion variously).
- Extended round: Kansas City Six session date conflicts (1938-03-27 vs 09-27/28), only 1938 kept. Django Reinhardt/Hot Club 1938-06-14 (snippet). Nothing earlier than Arnheim 1930-11-20.

### 265. Almost Like Being in Love — `earliest-known`
- **Earliest dated:** Sinatra, **1947** (candidate days 1947-01-09 or 1947-03-11, unresolved). Other 1947 versions: Mildred Bailey, Mary Martin/Guy Lombardo (Decca 74011), Victor cast recording (Marion Bell), Gordon Jenkins (Decca) - all undated here.
- Charlie Parker with Joe Lippman, **1952-03-25** (jazzdisco Parker discography). Sonny Rollins/MJQ **1953-10-07** (JazzStandards.com's "1951" text is wrong). Konitz Meets Mulligan: 1953, day not found.
- Extended round: Konitz track date conflict (Wikipedia 1953-01-30 vs NYPL listing), only 1953 kept. Erroll Garner Campus Concert dated 1962 or 1964 by different sources. No exact Sinatra 1947 day found; nothing earlier than 1947.

### 266. As Time Goes By — `earliest-known`
- **Earliest:** Rudy Vallée, **1931-07-25**, Victor (Wikipedia calls it the first recording). Frances Williams also recorded it in 1931 (JazzStandards.com) - undated, so label kept conservative.
- JazzStandards.com says the show opened Oct 13, 1931, Wikipedia says Oct 31; the data file avoids the date.
- Billie Holiday for Commodore, 1944 (JazzStandards.com); exact date not found.
- Extended round: no recording earlier than Vallée 1931-07-25 found (Jack Berger/Hotel Astor 1931-09-04 and Renard 1931-10-17 are later, DAHR snippets). Holiday session confirmed 1944-04-01.

### 267. Indian Summer — `earliest-known`
- **Earliest dated vocal version:** Dorsey/Jack Leonard, **1939-09-27** (DAHR, BS-042738). JazzStandards.com's "Dorsey with Sinatra, 1940" not confirmed.
- Glenn Miller/Ray Eberle 1939-11-05; Bechet **1940-02-05** (DAHR BS-046832); Coleman Hawkins 1945 (Esquire All-Stars); Getz 1949 (year only).
- **Earlier recording found (snippet):** DAHR shows Victor Herbert's Orchestra, matrix C-25768, first take 1921-11-18 (instrumental), and Victor Young Orchestra, Decca DLA 1647, 1938-12-13, both before Dorsey's lyric version (1939-09-27). The catalog's firstRecording may need updating if instrumentals count.
- **Resolved 2026-11-14:** firstRecording changed to Victor Herbert's Orchestra, issued takes of 1923-06-07 (the 1921 takes were not issued); see "First-recording checks" under Spotify matching.

### 268. Margie — `earliest-known`
- **Earliest:** Rega Dance Orchestra, **1920-10** (DAHR OKeh S-7615). ODJB **1920-12-01** (Victor B-24581; one source claims earlier unissued takes 1920-11-24).
- Rhythmakers/Eddie Condon group and Cab Calloway versions: 1932 and 1933, days not found.
- Extended round: no recording earlier than the Rega Dance Orchestra (1920-10) found. Calloway's date conflicts (1933 JazzStandards.com vs 1934-01-23 DAHR snippet).

### 269. Sugar (That Sugar Baby O' Mine) — `documented`
- **First:** Ethel Waters with Pinkard at piano, **1926-02-20**, Columbia W141707 ([DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/2000031471)); JazzStandards.com states it was the first recording.
- Condon's 1927-12-08 "Sugar" (OKeh W82030) may be a different tune (Wikipedia credits different writers); not used as a candidate.
- Extended round: Waters 1926-02-20 stands as first. Spanier/Wiley "Sugar" may be April 1944 (snippet of Commodore discography) rather than JazzStandards.com's 1940; Peggy Lee 1955 April/May conflict.

### 270. I Loves You Porgy — `earliest-known`
- **Earliest found:** Anne Brown/Todd Duncan, **1942-05-23**, Decca 70754 (DAHR). 1935 "selections" by Tibbett/Jepson may predate it; not checked.
- Holiday **1948-12-10**, Decca 74652 (DAHR); JazzStandards.com's "1944" is for a different track.
- Miles Davis/Gil Evans **1958-08-18** (Wikipedia). Nina Simone: late 1957 (Dec?), Beltone, New York.
- Extended round: Holiday 1948-12-10 confirmed by a second source; Miles Davis track date 1958-08-18 confirmed by Wikipedia per-track list; Simone only "late 1957". The 1935 opera-singer selections remain unchecked.

## Pending Spotify match

Key personnel/albums filled only where read in a source. "(partial)" = date partly confirmed. First recording marked **FIRST**.

### 261. That's All
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Nat King Cole **FIRST** | Nelson Riddle arr., orchestra | 1953-01 (day uncertain: one reading of the page gave 01-14, another 01-20; Capitol session, matrix 11046) | [Capitol discography page](https://patsyclinediscography.com/natkingcole/nat-king-cole-capitol-1953-1957.php); Wikipedia song article calls it first, 1953 | Capitol single 2610 (1953) | Nat King Cole compilations (e.g. Love Songs by Nat King Cole) | ~2:30 | vocal jazz |
| Ben Webster | | 1953-05-21 | [Wikipedia, King of the Tenors](https://en.wikipedia.org/wiki/King_of_the_Tenors) | King of the Tenors | King of the Tenors | ~4:00 | swing/ballad |
| Lester Young / Harry Edison | Harry Edison trumpet, Lester Young tenor sax, Oscar Peterson piano, Herb Ellis guitar, Ray Brown bass, Buddy Rich drums | 1955-11-01 | [jazzdisco Verve 1955](https://www.jazzdisco.org/verve-records/discography-1955/) and [thejazztome.info](https://thejazztome.info/lester-young-and-harry-edison-pres-and-sweets) agree; Radio Recorders, Los Angeles | Norgran MGN 1043, Pres and Sweets (1955/56) | Pres and Sweets; also Night Out With Verve | | swing |
| Peggy Lee | Nelson Riddle arr., Frank Sinatra cond. | 1957 (album recorded from 1957-04-02; end date given as 04-30 or 08-30 in different copies of the Wikipedia article; no per-track date) | [Wikipedia, The Man I Love (album)](https://en.wikipedia.org/wiki/The_Man_I_Love_(album)) | Capitol T-864 (1957) | The Man I Love | | vocal jazz |
| Billy Eckstine | Pete Candoli, Don Fagerquist trumpets, Bud Shank alto sax, Gerald Wiggins piano, Red Callender bass, Larry Bunker drums, Pete Rugolo arr. | 1958-01-02 | [jazzdisco Mercury 1958](https://www.jazzdisco.org/mercury-records/discography-1958/) (Los Angeles) | EmArcy MG-36129, Imagination (1958) | Imagination | | vocal jazz |
| Sarah Vaughan | Quincy Jones cond./arr., Zoot Sims sax, Michel Hausser vibes, Ronnell Bright piano, Richard Davis / Pierre Michelot bass, Kenny Clarke drums | 1958-07-07 (Paris) | [michaelminn.net Vaughan discography](https://michaelminn.net/discographies/vaughan/1950s/index.html); AllMusic snippet gives the same date for the album | Sarah Vaughan à Paris (album per Wikipedia song article) | Sarah Vaughan à Paris | | vocal jazz |
| Bobby Darin | Richard Wess arr., Hank Jones piano, Barry Galbraith guitar, Eddie Safranski bass, Don Lamond drums | 1958-1959 (album range; only "Mack the Knife" dated, 1958-12-19) | [Wikipedia, That's All (Bobby Darin album)](https://en.wikipedia.org/wiki/That%27s_All_(Bobby_Darin_album)) | Atco, March 1959 | That's All | 2:02 | vocal pop |
| Johnny Griffin | Buddy Montgomery piano/vibes, Monk Montgomery bass, Art Taylor drums | 1963 (jazzdisco: June 1963, Tsubo, Berkeley; Wikipedia: 1963, New York; JazzStandards.com says 1962: conflict, only the year 1963 is shared by two sources) | [jazzdisco Riverside 1963](https://www.jazzdisco.org/riverside-records/discography-1963/), [Wikipedia](https://en.wikipedia.org/wiki/Do_Nothing_%27til_You_Hear_from_Me_(album)) | Riverside RLP 462 (1963) | Do Nothing 'Til You Hear From Me | 6:24 | hard bop |
| Mel Tormé | Robert Mersey arr. | 1964-12-16 / 12-19 / 1965-03-09 (album sessions; no per-track date) | [Wikipedia, That's All (Mel Tormé album)](https://en.wikipedia.org/wiki/That%27s_All_(Mel_Torm%C3%A9_album)) | Columbia, 1965-07-19 | That's All | 3:50 | vocal jazz |
| Ray Brown Trio | | live, year not found | | | Soular Energy | | contemporary |

Dated candidates: 9 (all with a date or session range). Ray Brown Trio undated, not counted.

### 262. Once in a While
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Tommy Dorsey **FIRST** | Jack Leonard | 1937-07-21 | [DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/200028306) | Victor 25686 | The Best of Tommy Dorsey | ~3:10 | swing |
| Louis Armstrong | | 1937 (day not found; JazzStandards.com says 1937/1938) | [Wikipedia](https://en.wikipedia.org/wiki/Once_in_a_While_(1937_song)) | | The Ultimate Collection | | swing |
| Don Byas | Johnny Guarnieri piano (JazzStandards.com says celeste), Eddie Safranski bass, J.C. Heard drums | 1945-10-03 (snippet: Chronological Classics "Don Byas 1945, Vol. 2" listing and musicfactsdb via search; pages not read; not in jazzdisco Savoy 78 list) | search-result snippet | | Complete American Small-Group Recordings / Chronological Classics Don Byas 1945 Vol. 2 | | swing/bop |
| Art Blakey Quintet | Clifford Brown trumpet, Lou Donaldson alto sax, Horace Silver piano, Curley Russell bass, Art Blakey drums | 1954-02-21 (live, Birdland) | [Wikipedia, A Night at Birdland](https://en.wikipedia.org/wiki/A_Night_at_Birdland) | Blue Note 10" 1954 (some sources), 12" BLP 1521 August 1956 | A Night at Birdland Vol. 1 | 5:18 | hard bop |
| Jimmy Raney Quartet (Sonny Clark) | Sonny Clark piano, Jimmy Raney guitar, Red Mitchell bass, Bobby White drums | 1954-02-06 (Paris) | [jazzdisco Raney](https://www.jazzdisco.org/jimmy-raney/discography/) | Vogue LD 201 / EPV 1044 (1955) | Jimmy Raney Visits Paris Vol. 1 / Together | | bebop |
| Jimmy Smith | Lou Donaldson alto sax, Eddie McFadden guitar, Art Blakey drums (Donald Bailey on tracks 5-8) | 1958-04-07 (live, Small's Paradise; unissued until 1980; track is a CD bonus) | [Wikipedia, Cool Blues](https://en.wikipedia.org/wiki/Cool_Blues) | Blue Note LT-1054 (1980); this track on 1990 CD | Cool Blues | 6:46 | organ |
| Lem Winchester / Ramsey Lewis Trio | Lem Winchester vibes, Ramsey Lewis piano, Eldee Young bass, Redd Holt drums | 1958-10-08 (Chicago) | [Wikipedia](https://en.wikipedia.org/wiki/Lem_Winchester_and_the_Ramsey_Lewis_Trio) | Argo LP 642 (1958) | Perform a Tribute to Clifford Brown | 5:28 | soul jazz/hard bop |
| Ella Fitzgerald (medley) | Benny Carter arr. | 1968-05-28 to 06-03 (album sessions; track is part of an 11:08 medley) | [Wikipedia, 30 by Ella](https://en.wikipedia.org/wiki/30_by_Ella) | Capitol, 1968 | 30 by Ella | 11:08 (medley) | vocal jazz |
| Gene Ammons Quintet | Christine Chatman piano/vocal, Leo Blevins guitar, Lowell Pointer bass, Ike Day drums, Mary Graham vocal | 1949-02-28 (Chicago) | [jazzdisco Ammons](https://www.jazzdisco.org/gene-ammons/discography/) | Aristocrat 711; Chess 1525 | The Gene Ammons Story: The 78 Era (title unverified for this track) | | bebop/R&B |
| Rahsaan Roland Kirk | Jaki Byard piano, Richard Davis bass, Elvin Jones drums | 1965-01-13 (Van Gelder Studio) | [jazzdisco Kirk](https://www.jazzdisco.org/roland-kirk/discography/) | Limelight LM-82027 (1965) | Rip, Rig & Panic | | post-bop |

Dated candidates: 10. Not added: Sarah Vaughan 1947, Mose Allison 2010, Pete Rugolo 1956 (no date source read).

### 263. Naima
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| John Coltrane (alternate takes) **FIRST** | Cedar Walton piano, Paul Chambers bass, Lex Humphries drums | 1959-03-26 (Atlantic Studios, NYC) | [jazzdisco Coltrane](https://www.jazzdisco.org/john-coltrane/discography/), [Wikipedia Giant Steps](https://en.wikipedia.org/wiki/Giant_Steps) | alternates unissued until 1974 (Alternate Takes) / 1995 box | Giant Steps (Deluxe) | | hard bop |
| John Coltrane | Wynton Kelly piano, Paul Chambers bass, Jimmy Cobb drums | 1959-12-02 (Atlantic Studios, NYC) | [jazzdisco](https://www.jazzdisco.org/john-coltrane/discography/), Wikipedia Giant Steps | Atlantic LP 1311, Giant Steps (Feb 1960); single 45-5003 | Giant Steps | ~4:21 | modal/hard bop |
| John Coltrane (live) | Eric Dolphy bass clarinet, McCoy Tyner piano, Reggie Workman bass, Elvin Jones drums (Nov 3: Jimmy Garrison bass) | 1961-11-01 / 1961-11-03 (Village Vanguard) | [jazzdisco](https://www.jazzdisco.org/john-coltrane/discography/), [Wikipedia](https://en.wikipedia.org/wiki/The_Complete_1961_Village_Vanguard_Recordings) | Impulse! (1997 box) | Complete 1961 Village Vanguard Recordings | ~7:40 / 7:07 | modal |
| John Coltrane (live, Copenhagen) | Dolphy, Tyner, Workman, Elvin Jones | 1961-11-20 (Falkoner Centret) | [jazzdisco](https://www.jazzdisco.org/john-coltrane/discography/) (no release listed there); Wikipedia Naima article lists "The Complete Copenhagen Concert" (1961) as containing Naima | The Complete Copenhagen Concert | The Complete Copenhagen Concert | | modal |
| John Coltrane Quartet (live, Stockholm) | McCoy Tyner piano, Jimmy Garrison bass, Elvin Jones drums | 1963-10-22 (Konserthuset, Stockholm) | [jazzdisco](https://www.jazzdisco.org/john-coltrane/discography/) | Pablo Live 2308-222 | Live in Stockholm 1963 (title unverified) | | modal |
| John Coltrane (live) | Pharoah Sanders, Alice Coltrane piano, Jimmy Garrison bass, Rashied Ali drums, Emanuel Rahim percussion | 1966-05-28 (Village Vanguard) | [jazzdisco](https://www.jazzdisco.org/john-coltrane/discography/) | Impulse! A-9124, Live at the Village Vanguard Again! (1966) | Live at the Village Vanguard Again! | | free/post-bop |
| Archie Shepp | Alan Shorter flugelhorn, John Tchicai alto sax, Roswell Rudd trombone/arr., Reggie Workman bass, Charles Moffett drums | 1964-08-10 (Van Gelder Studio) | [Wikipedia, Four for Trane](https://en.wikipedia.org/wiki/Four_for_Trane) | Impulse!, January 1965 | Four for Trane | 7:09 | free/avant |
| John Handy Quintet | Bobby Hutcherson vibes, Pat Martino guitar, Albert Stinson bass, Doug Sides drums | 1967-06-28 (live, Village Gate, NYC) | [Wikipedia, New View](https://en.wikipedia.org/wiki/New_View_(John_Handy_album)) | Columbia CS 9497 (1967) | New View! | 9:31 | post-bop |
| Karrin Allyson | | 2001 | JazzStandards.com | | Ballads | | vocal |

Dated candidates: 9 (Coltrane counted as 6 rows; only 3 other artists. Not added: Tom Scott 1968, Hendricks/Murphy 1975, Hancock, Lonnie Liston Smith: no dates read.) Date conflict: jazzdisco lists a "Naima" take (3465, Flanagan/Taylor) on 1959-05-05, matching JazzStandards.com, and Wikipedia's Naima article says Giant Steps was recorded May 1959, but Wikipedia's Giant Steps article says the May sessions did not include Naima. Unresolved; the first-recording date (1959-03-26) is earlier either way, so no change. Allyson's year is from JazzStandards.com only and may be a release year.

### 264. Them There Eyes
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Gus Arnheim / Rhythm Boys **FIRST** | Bing Crosby | 1930-11-20 | [Wikipedia](https://en.wikipedia.org/wiki/Them_There_Eyes) | | In Hollywood (1928-1933) | ~3:00 | dance band |
| Louis Armstrong | Lindsay, Hall | 1931-04-29 | [DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/2000213947) | OKeh 41501 | Satchmo: A Musical Autobiography | ~3:00 | early jazz |
| Kansas City Six (Lester Young) | Buck Clayton, Eddie Durham, Freddie Green, Walter Page, Jo Jones (personnel from a search-result listing) | 1938 (CONFLICT: one blog says 1938-03-27, another listing 1938-09-27/28; only the year is shared) | [jazzdisco Kansas City Five](https://www.jazzdisco.org/kansas-city-five/discography) confirms release Commodore 511 (credited Kansas City Six) but gives no session date | Commodore 511 | The "Kansas City" Sessions | | swing |
| Quintette du Hot Club de France | Django Reinhardt, Stéphane Grappelli | 1938-06-14, Paris (snippet: MusicBrainz, crowd-edited, sole source; DAHR matrix 4211 page shows no date) | search-result snippet | Decca (matrix 4211) | Parisian Swing / Swing From Paris | ~3:02 | gypsy jazz |
| Billie Holiday | Tab Smith, Charlie Shavers | 1939-07-05 | [DAHR search snippet] | Vocalion | Quintessential Vol. 8 | ~3:00 | vocal jazz |
| Gene Ammons Quartet | Clarence Anderson piano, Earl May bass, Teddy Stewart drums | 1951-08-14 (jazzdisco lists Van Gelder, Hackensack; listed as NYC) | [jazzdisco Ammons](https://www.jazzdisco.org/gene-ammons/discography/) | Prestige PRLP 149 | The Gene Ammons Story: The 78 Era | | bebop/soul |
| Anita O'Day | Oscar Peterson piano, Herb Ellis guitar, Ray Brown bass, John Poole / Milt Holland drums | 1957-01 (Chicago) | [Wikipedia, Anita Sings the Most](https://en.wikipedia.org/wiki/Anita_Sings_the_Most) | Verve, April 1958 | Anita Sings the Most | 2:39 | vocal jazz |
| Carmen McRae | Eddie "Lockjaw" Davis tenor sax, Nat Adderley cornet, Norman Simmons piano/arr., Mundell Lowe guitar, Bob Cranshaw bass, Walter Perkins drums | 1961-06-29 / 1961-07-26 (album sessions; one discography entry gives the track as 06-29) | [Wikipedia](https://en.wikipedia.org/wiki/Carmen_McRae_Sings_Lover_Man_and_Other_Billie_Holiday_Classics) | Columbia CL 1730, 1962 | Carmen McRae Sings Lover Man and Other Billie Holiday Classics | 2:45 | vocal jazz |
| Diane Schuur | | 1990s (year not confirmed) | JazzStandards.com | | In Tribute | | contemporary |

Dated candidates: 8 (Django row is snippet-only). Not added, undated or unread: Claude Hopkins (1974, Vallauris, snippet), Chick Corea/Freddie Hubbard (Echoes of an Era, 1981-82, snippet), Oscar Peterson (The Quintessence compilation, no session date), Emile Ford 1960.

### 265. Almost Like Being in Love
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Frank Sinatra **FIRST (earliest-known)** | Axel Stordahl | 1947 (Jan 9 or Mar 11, partial; not resolved) | Classic Sinatra db / box-set listing; Wikipedia song article gives 1947 | Columbia 37382 | Columbia Years | ~3:00 | pop vocal |
| Charlie Parker with Joe Lippman orchestra | Oscar Peterson piano, Freddie Green guitar, Ray Brown bass, Don Lamond drums, Flip Phillips tenor, Bill Harris trombone, Joe Lippman arr. | 1952-03-25 (New York) | [jazzdisco Parker](https://www.jazzdisco.org/charlie-parker/discography/) | Mercury 11102 single; Clef MGC-609 Charlie Parker Big Band (1954) | Big Band | | bebop |
| Lester Young | Oscar Peterson piano, Barney Kessel guitar, Ray Brown bass, J.C. Heard drums | 1952-11-28 (New York) | [Wikipedia](https://en.wikipedia.org/wiki/Lester_Young_with_the_Oscar_Peterson_Trio) | Norgran MGN 5/6 (June 1954) | Lester Young with the Oscar Peterson Trio | 3:34 | swing |
| Sonny Rollins / MJQ | Sonny Rollins tenor sax, John Lewis piano, Milt Jackson vibes, Percy Heath bass, Kenny Clarke drums | 1953-10-07 (Apex Studios, NYC) | [Wikipedia](https://en.wikipedia.org/wiki/Sonny_Rollins_with_the_Modern_Jazz_Quartet) | Prestige 7-inch EP 1950s; LP 1956 | Sonny Rollins with the Modern Jazz Quartet | 3:26 | cool/hard bop |
| Lee Konitz / Gerry Mulligan | Lee Konitz alto sax, Carson Smith bass, Larry Bunker drums (Wikipedia lists Mulligan/Baker for tracks 1-6 only) | 1953 (Wikipedia: 01-30; NYPL listing: other 1953 dates; conflict, only 1953 shared) | [Wikipedia](https://en.wikipedia.org/wiki/Lee_Konitz_Plays_with_the_Gerry_Mulligan_Quartet) | Pacific Jazz 10", 1953 | Konitz Meets Mulligan | 2:50 | cool/West Coast |
| Red Garland | Paul Chambers bass, Art Taylor drums | 1957-03-22 (Van Gelder Studio) | [Wikipedia](https://en.wikipedia.org/wiki/Red_Garland%27s_Piano) | Prestige PRLP 7086 (June 1957) | Red Garland's Piano | 4:52 | hard bop |
| Frank Sinatra | Billy May cond./arr. | 1961-03-20 / 03-22 (Capitol Studio A; no per-track date) | [Wikipedia](https://en.wikipedia.org/wiki/Come_Swing_with_Me!) | Capitol, 1961-07-31 | Come Swing with Me! | 2:02 | vocal swing |
| Ella Fitzgerald | Marty Paich arr./cond. (the song article says Dizzy Gillespie and orchestra; the album article does not) | 1962-10-01 to 10-04 (Capitol Studios, Hollywood) | [Wikipedia](https://en.wikipedia.org/wiki/Ella_Sings_Broadway) | Verve V6-4059 (1963) | Ella Sings Broadway | 3:02 | vocal jazz |

Dated candidates: 8. Not added: Erroll Garner Campus Concert (live, Purdue: official site/AllMusic 1962-03-13, a liner note and a 1998 CD listing say 1964; sources conflict, no shared date).

### 266. As Time Goes By
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Rudy Vallée **FIRST (earliest-known)** | | 1931-07-25 | [Wikipedia](https://en.wikipedia.org/wiki/As_Time_Goes_By_(song)) | Victor | | ~3:00 | dance band |
| Jacques Renard | | 1931-10-17 (snippet: DAHR Brunswick E37251 via search result; page not fetched) | search-result snippet (DAHR); Wikipedia confirms only 1931 | Brunswick | | | sweet band |
| Dooley Wilson (Casablanca singer) | piano and rhythm | 1943-10-11, Los Angeles (snippet: DAHR Decca matrix L 3218, first take) | search-result snippet (DAHR) | Decca 25728 / 40006 | | | film/vocal |
| Billie Holiday | Eddie Heywood and his Orchestra; Doc Cheatham trumpet (piano credit varies by listing) | 1944-04-01 (WOR Studios, New York) | [billieholiday.be discography](https://billieholiday.be/album/0021_as_time_goes_by_1942-1950_(-).html) | Commodore 7520 (matrix A4753-1) | The Commodore Master Takes | 3:14 | vocal jazz |
| Lucky Thompson | Jack Melady harp (tracks 2 and 4), Tommy Flanagan piano, George Tucker bass, Walter Perkins drums | 1965-02-16 (jazzdisco: RLA Sound Studios NYC; Wikipedia: Van Gelder Studio NJ, studio disputed; date agrees) | [Wikipedia](https://en.wikipedia.org/wiki/Lucky_Thompson_Plays_Happy_Days_Are_Here_Again), [jazzdisco Prestige 1965](https://jazzdisco.org/prestige-records/discography-1965) (via search summary) | Prestige PR 7394 | Lucky Thompson Plays Happy Days Are Here Again | ~5:20 | mainstream |
| Sonny Stitt | (personnel uncertain across sources) | 1982-06-08 / 06-09 (snippet: All About Jazz review of The Last Stitt Sessions; not tied to this track specifically) | search-result snippet | Muse, 1984 (Vol. 2) | The Last Stitt Sessions Vol. 2 | | bebop |
| Chet Baker | Harold Danko piano, Jon Burr bass, Ben Riley drums | 1986-12-17 / 12-18 (Studio 44, Monster, Holland) | [Wikipedia](https://en.wikipedia.org/wiki/As_Time_Goes_By_(Chet_Baker_album)) | Timeless SJP 251/252 (1987) | As Time Goes By | 6:40 | cool |
| Jo Stafford | | year not found | | | Great Film Songs of the '40s | | vocal |

Dated candidates: 7 (fewer than 8: most jazz versions of this tune are undated in sources I could read; three counted rows are snippet-only). Also found: Larry Adler (harmonica) Decca 71728, 1944-02-02 and Tommy Dorsey Decca 76965, 1950-10-06 (both DAHR snippets, not added); Jimmy Durante (Way of Life, 1963/64/65, sources conflict); Duke Jordan (1985-07-29, track list not confirmed); Jack Berger/Hotel Astor 1931-09-04 (snippet). No dated recording earlier than Vallée's was found.

### 267. Indian Summer
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Victor Herbert's Orchestra **EARLIER (instrumental, composer conducting)** | Victor Herbert cond. | 1921-11-18 first take (snippet: DAHR Victor matrix C-25768; remade 1923-06-07, issued take is from 1923) | search-result snippet (DAHR) | Victor 55200 | | | concert/dance orchestra |
| Tommy Dorsey **FIRST lyric version (earliest-known)** | Jack Leonard | 1939-09-27 | DAHR matrix BS-042738 (first round; page URL not recorded) | Victor 20-2446 | The Best of Tommy Dorsey | ~3:10 | swing |
| Glenn Miller | Ray Eberle | 1939-11-05 | [Wikipedia](https://en.wikipedia.org/wiki/Indian_Summer_(Victor_Herbert_song)); DAHR snippet: Victor BS-043354 | Victor | Indian Summer | | swing |
| Tony Martin | Ray Sinatra orch. | 1939-12-19 (snippet: DAHR Decca matrix 66988) | search-result snippet (DAHR); Wikipedia gives 1940 (Decca 2936) | Decca 2936 | | | vocal pop |
| Sidney Bechet | New Orleans Feetwarmers | 1940-02-05 | [DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/200042249) | Bluebird B-10623 | The Legendary Sidney Bechet | ~3:00 | trad |
| Stan Getz (Bop Stars) | Al Haig piano, Gene Ramey bass, Stan Levey drums | 1949-06-21 (New York) | [jazzdisco Getz](https://www.jazzdisco.org/stan-getz/discography/) | Prestige 740 (1951); PRLP 108, PRLP 7002 | Stan Getz Quartets (PRLP 7002; title unverified) | | cool/bop |
| Bing Crosby | | 1951-02-07 | [Wikipedia](https://en.wikipedia.org/wiki/Indian_Summer_(Victor_Herbert_song)) | Decca | | | vocal pop |
| Frank Sinatra / Duke Ellington | Duke Ellington piano and orchestra, Billy May arr./cond. | 1967-12-11 (Western Recorders, Hollywood; this track on the 12-11 day) | [Wikipedia, Francis A. & Edward K.](https://en.wikipedia.org/wiki/Francis_A._%26_Edward_K.) | Reprise, 1968 | Francis A. & Edward K. | 4:14 | vocal/big band |
| Paul Desmond | Bob James piano, Gábor Szabó guitar, Ron Carter bass, Jack DeJohnette drums, Don Sebesky arr. | 1973-11-27 / 11-28 / 12-04 (Van Gelder Studio; no per-track date) | [Wikipedia, Skylark](https://en.wikipedia.org/wiki/Skylark_(Paul_Desmond_album)) | CTI 6039 (1974) | Skylark | 4:00 | cool/contemporary |
| Coleman Hawkins | Esquire All-Stars (per JazzStandards.com) | 1945 (JazzStandards.com only; not confirmed, no session date found) | JazzStandards.com | | Esquire's All-American Hot Jazz | | swing |
| Charlie Barnet | | year not found (no DAHR entry found) | | | | | swing |

Dated candidates: 9 (Herbert and Martin rows are snippet-only).

**Possible earlier first recording:** the data file says recordings of the instrumental before 1939 were not searched for. A DAHR snippet shows Victor Herbert's Orchestra, "Indian summer", Victor matrix C-25768, first take 1921-11-18; another shows Victor Young Orchestra, Decca DLA 1647, 1938-12-13 (not added as a row). Both predate Dorsey's lyric version (1939-09-27). Only snippets; DAHR pages not fetched. Whether the catalog counts the instrumental piece is a call for the catalog.

### 268. Margie
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Rega Dance Orchestra **FIRST (earliest-known)** | | 1920-10 | [DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/2000199900) (OKeh S-7615); Wikipedia agrees | OKeh 4211 | | ~3:00 | dance band |
| Original Dixieland Jazz Band | J. Russel Robinson | 1920-12-01 | [DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/700009797); Wikipedia agrees | Victor 18717-A | | ~3:00 | early jazz |
| Billy Banks and His Orchestra (The Rhythmakers) | Henry Allen trumpet, Pee Wee Russell clarinet/tenor, Joe Sullivan piano, Eddie Condon banjo, Jack Bland guitar, Al Morgan bass, Zutty Singleton drums, Billy Banks vocal (personnel from a search-result snippet of a Harlem Fuss-type discography) | 1932-04-18 (snippet; single source, not confirmed; JazzStandards.com says only 1932) | search-result snippet | Banner 32462, OKeh 2487, Perfect 15620 | The Rhythmakers 1932 | | Chicago jazz |
| Cab Calloway | Al Morgan bass (per JazzStandards.com) | CONFLICT: JazzStandards.com says 1933; a DAHR snippet shows Victor BS-81094 first take 1934-01-23 ("Cab Calloway and the Cotton Club Orchestra"). No shared date. | search-result snippet | Victor | Early Years 1930-34 | | swing |
| Jimmie Lunceford | Joe Thomas tenor/clarinet, Eddie Tompkins trumpet; Sy Oliver arr.; Trummy Young vocal (JazzStandards.com) | 1938-01-06 (snippet: DAHR Decca matrix 63133; JazzStandards.com agrees on 1938) | search-result snippet (DAHR) | Decca | | | swing |
| Louis Armstrong All Stars | Trummy Young trombone/vocal, Barney Bigard clarinet, Billy Kyle piano, Arvell Shaw bass, Kenny John drums | 1954-03-19 (New York; Decca matrix 86064, take -2) | [Mosaic, Complete Decca Studio Recordings discography](https://www.mosaicrecords.com/louis-armstrong-complete-decca-studio-recordings-mosaic-records/) | Decca DL 5532 (10" LP), DL 8330 (Satchmo On Stage) | Satchmo On Stage / Armstrong Decca compilations (title unverified) | | traditional |
| Gene Krupa (Mulligan arrangements) | Gerry Mulligan arr./cond. | 1958-10-20 to 10-22 (Fine Studio, New York; snippet: library catalog record) | search-result snippet (ECU library) | Verve MG V-8292 (1958/59; sources differ) | Gene Krupa Plays Gerry Mulligan Arrangements | | big band |
| Pete Candoli / Conte Candoli / Shelly Manne group | Jimmy Rowles piano, Howard Roberts guitar, Gary Peacock bass | 1962-03-21 | [Wikipedia, Margie (song)](https://en.wikipedia.org/wiki/Margie_(song)) | LP "There Is Nothing Like a Dame" | There Is Nothing Like a Dame (title as given by Wikipedia) | | West Coast jazz |

Dated candidates: 7 (fewer than 8: many versions found, but session dates only through snippets or none; Calloway conflict excluded; 3 of the 7 are snippet-only). Not added: Oscar Peterson (Victor D7VB-3302, no date), Don Redman (Victor BS-030360), Red Nichols (Brunswick E27625), Bob Wilber (Ode to Bechet, 1995), Tremble Kids All Stars (1991-02-25), Ted Lewis, Frank Crumit (1920s, dates not read).

### 269. Sugar (That Sugar Baby O' Mine)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Ethel Waters **FIRST** | Maceo Pinkard, piano | 1926-02-20 | [DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/2000031471) | Columbia 14146-D | | ~3:00 | early blues/jazz |
| Paul Whiteman Orchestra | | 1928 (year only; chart hit; no day found) | JazzStandards.com | | | | dance band |
| Adrian Rollini | | 1929 (year only) | JazzStandards.com | | | | early jazz |
| Billie Holiday with Teddy Wilson Orchestra | Teddy Wilson piano (Benny Carter alto sax per JazzStandards.com/other listings; not confirmed for this take) | 1939-01-30 (New York) | [billieholiday.be](https://billieholiday.be/song/0247_sugar_(that_sugar_baby_o'_mine).html) | Brunswick 8319 (matrix B24047-1) | Teddy Wilson: Moments Like This / Billie Holiday Columbia compilations | 2:47 | swing/vocal |
| Muggsy Spanier / Lee Wiley | Bud Freeman tenor sax, Gordon Powell drums (from a compilation listing; Jess Stacy per JazzStandards.com) | 1944-04 (snippet: Commodore label discography, Commodore 629; JazzStandards.com says 1940: CONFLICT, not resolved) | search-result snippet | Commodore 629 | Songbooks and Quiet Sensuality / Jess Stacy and Friends 1938-1944 | | Chicago jazz |
| Vic Damone | | 1953 (year only; chart revival, no. 13) | [Wikipedia](https://en.wikipedia.org/wiki/Sugar_(Maceo_Pinkard_song)) | | | | vocal pop |
| Peggy Lee | Harold Mooney orch., Dick Cathcart trumpet, Matty Matlock clarinet, Eddie Miller tenor sax, Nick Fatool drums (DAHR session note, via snippet) | 1955 (CONFLICT: DAHR and peggylee.com give May 1955, DAHR first take 05-06 for matrix L 8389; a Wikipedia mirror gives April 6/10; only the year is shared) | search-result snippet (DAHR) | Decca, Songs from Pete Kelly's Blues (1955) | Songs from Pete Kelly's Blues | | vocal jazz |
| Teddy Wilson | | year not found | | | Moments Like This | | swing |
| Benny Goodman Quartet | Teddy Wilson piano, Lionel Hampton vibes, Dave Tough drums (DAHR snippet, Victor BS-021628) | date not found (Wikipedia, The Complete RCA Victor Small Group Recordings: set spans 1935-07-11 to 1939-04-06, no per-track date) | | Victor | Complete RCA Victor Small Group Recordings | 3:48 | swing |
| Jo Stafford | | year not found | | | Great Ladies of Song | | vocal |

Dated candidates: 7 (fewer than 8: Whiteman, Rollini and Damone are year-only from JazzStandards.com/Wikipedia; Wiley and Peggy Lee rows have source conflicts; Goodman Quartet undated). Also found: Louis Armstrong, DAHR snippet Victor D6VB-2150 "Sugar" 1946-09-06 (personnel in the entry looks inconsistent with the Hot Six label; not used). Eddie Condon 1927-12-08 "Sugar" (JazzStandards.com says Pinkard tune; Wikipedia's page for the Pinkard song says the 1927 "Sugar" is a different song by Yellen/Ager/Crum/Nichols): not used. Kenny Davern 1994, Ralph Sutton 2000, Manhattan Transfer 2003 (JazzStandards.com years, albums unknown).

### 270. I Loves You Porgy
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Anne Brown / Todd Duncan **FIRST (earliest-known)** | Decca Symphony | 1942-05-23 | [DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/2000298867); Wikipedia confirms 1942 | Decca 70754 (Selections from Porgy and Bess, vol. 2) | Porgy and Bess selections | ~3:30 | opera/cast |
| Billie Holiday | Bobby Tucker trio | 1948-12-10 | [DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/2000302869); [billieholiday.be](https://billieholiday.be/album/0021_as_time_goes_by_1942-1950_(-).html) lists it (as "(I Love You) Porgy") on the same date | Decca 24638 | The Complete Decca Recordings | ~3:00 | vocal jazz |
| Nina Simone | Jimmy Bond bass, Tootie Heath drums | 1957 (late 1957, possibly December; exact date uncertain; Beltone, New York) | [Wikipedia, Little Girl Blue](https://en.wikipedia.org/wiki/Little_Girl_Blue_(Nina_Simone_album)) | Bethlehem, Feb 1959; single May 1959 | Little Girl Blue | 4:12 | vocal jazz |
| Ella Fitzgerald / Louis Armstrong | Russell Garcia arr./cond. | 1957-08-18 / 08-19 / 10-14 (album sessions, Los Angeles; no per-track date). Track is listed as "I Wants to Stay Here", which Wikipedia links to this song | [Wikipedia](https://en.wikipedia.org/wiki/Porgy_and_Bess_(Ella_Fitzgerald_and_Louis_Armstrong_album)) | Verve, April 1959 | Porgy and Bess | 4:38 | vocal jazz |
| Ella Fitzgerald (live, Rome) | Lou Levy piano, Max Bennett bass, Gus Johnson drums | 1958-04-25 (Teatro Sistina; consistent across Wikipedia, ECU catalog, Jazz Messengers; one Presto listing says 1988, treated as an error) | [Wikipedia](https://en.wikipedia.org/wiki/Ella_in_Rome:_The_Birthday_Concert) | Verve, 1988 | Ella in Rome: The Birthday Concert | | vocal jazz |
| Miles Davis | Gil Evans arr./cond., Cannonball Adderley alto sax, Paul Chambers bass, Philly Joe Jones drums | 1958-08-18 (take 1 second version also 08-18) | [Wikipedia](https://en.wikipedia.org/wiki/Porgy_and_Bess_(Miles_Davis_album)) | Columbia, 1959-03-09 | Porgy and Bess | 3:39 (album, listed as "I Wants to Stay Here (a.k.a. I Loves You, Porgy)"); 4:14 bonus take | cool/orchestral |
| Bill Evans | solo piano | 1963-01-10 (New York) | [Wikipedia, The Solo Sessions Vol. 2](https://en.wikipedia.org/wiki/The_Solo_Sessions,_Vol._2) | Riverside Complete set 1984; Milestone MCD 9195-2 (1992) | The Solo Sessions Vol. 2 | 5:50 | modern jazz |
| Keith Jarrett | solo piano | 1998 (Cavelight Studio, New Jersey; day not given) | [Wikipedia](https://en.wikipedia.org/wiki/The_Melody_at_Night,_with_You) | ECM 1675 (Oct 1999) | The Melody at Night, With You | 5:50 | contemporary |

Dated candidates: 8.

## Spotify matching

Done 2026-11-14: one throttled `tracks:search` run of 78 query lines (all ran; no DAILY CAP, RATE LIMITED or
QUOTA_EXCEEDED), no re-search. Each match was checked by album, credited artist and track length against the
documented session; Spotify release dates were not used as dates. `tracks:verify` flags two entries that need
KNOWN_OK (see the end of this section). Counts below match `src/data/songs-261-270.ts`.

### First-recording checks (2026-11-14)
- **#267 Indian Summer, changed** to Victor Herbert's Orchestra, Herbert conducting, Victor matrix C-25768, issued on
  Victor 55200 as "Indian summer" (instrumental). DAHR (search-result snippets; the pages answer 403 to fetches) gives
  the matrix session as 6/7/1923, New York, takes 5–10, with Herbert as composer. DAHR's date browse also lists the
  matrix on 11/18/1921, but the issued takes are the 1923 ones, so the unissued 1921 attempt does not count and the
  first recording is dated **1923-06-07** (`earliest-known`). Victor Young's Decca DLA 1647 (12/13/1938, issued on
  Decca 2319) is issued and dated but later. Earlier Victor "Indian summer" sides by Arthur Pryor's Band (B-9469) and
  Fred Van Eps (B-9898, credited to Neil Moret) are a different composition. Edison's American Concert Orchestra
  version (matrix 10356, 5/7/1925) is later. The 1923 record was not found on Spotify, and Dorsey's 1939 record stays
  in as the first recording of the lyric version. The song's year stays 1919.
- **#261 That's All:** the Capitol discography page (patsyclinediscography.com, read in full this time) puts "That's
  All" (matrix 11046) on the **1953-01-20** session with Nelson Riddle; the 01-14 session only shares its 78 coupling,
  so `firstRecording.recorded` is now 1953-01-20. Wikipedia's King of the Tenors gives Ben Webster's "That's All" as
  **1953-12-08**, Los Angeles (not 05-21, which is the album's other session); the data note was corrected.
- **#263 Naima:** the 1959-03-26 alternate is on Spotify (1975 Alternate Takes LP; Wikipedia's Alternate Takes article
  credits Walton/Chambers/Humphries for the track, which matches the March 26 session in jazzdisco and the Giant Steps
  article). One search snippet mentions an April 1, 1959 Walton session; not followed, since jazzdisco and two
  Wikipedia articles agree on March 26.
- **#270 I Loves You Porgy:** the 1935 Tibbett/Jepson Victor highlights (Album C-25) were checked: the side lists found
  (DAHR snippets, castalbums) contain "Bess, You Is My Woman Now" and other numbers but not this one, and Wikipedia's
  Selections article puts "I Loves You, Porgy" on the 1942 Decca vol. 2. First recording unchanged.
- Other tunes: no earlier recording found in the notes; unchanged.

### 261. That's All: 9
- Matched: Nat King Cole 1953-01-20 FIRST (Nat King Cole 1992 Capitol box, 3:00; that box is in the discography's issue
  list); Ben Webster 1953-12-08 (King of the Tenors, 3:50, LP take; the 2:55 single version was not used); Lester Young
  and Harry Edison 1955-11-01 (Pres & Sweets, 4:38); Peggy Lee 1957 (The Man I Love, 2:53); Billy Eckstine 1958-01-02
  (Billy Eckstine's Imagination, 4:40); Sarah Vaughan 1958-07-07 (Vaughan and Violins, 3:31; this is the Paris album
  with Quincy Jones the notes call "Sarah Vaughan à Paris"); Bobby Darin, released 1959-03, `dateIsRelease`
  (That's All, 2:01); Johnny Griffin 1963 (Do Nothing 'Til You Hear From Me, 6:23); Mel Tormé, released 1965-07-19,
  `dateIsRelease` (That's All, 3:49).
- Left out: Ray Brown Trio (undated). The "This Is Nat King Cole" track (same master) was not used in favour of the box.

### 262. Once in a While: 7
- Matched: Tommy Dorsey 1937-07-21 FIRST (The Seventeen Number Ones, 2:39; DAHR says male vocal quartet, Spotify
  credits the Four Esquires); Gene Ammons 1949-02-28 (Young Jug, Chess, 3:23; jazzdisco lists only this Ammons session
  of the tune); Jimmy Raney 1954-02-06 (Jimmy Raney Visits Paris 1, 4:33); Art Blakey 1954-02-21 (A Night at Birdland
  Vol. 1, 5:19); Jimmy Smith 1958-04-07 (Cool Blues, 6:46); Lem Winchester / Ramsey Lewis 1958-10-08 (Perform a Tribute
  to Clifford Brown, 5:30); Roland Kirk 1965-01-13 (Rip, Rig and Panic, 3:58).
- Left out: Don Byas 1945-10-03 (found as "Once In A While (10-03-45)" on a Complete Jazz Series CD, but the date rests
  on search snippets of musicfactsdb and a MusicBrainz mirror, and a blog says "mid-1945"); Ella Fitzgerald 30 by Ella
  medley (no hit); Louis Armstrong 1937 (no day; not queried).

### 263. Naima: 6
- Matched: Coltrane 1959-03-26 FIRST (Alternate Takes, 4:31); Coltrane 1959-12-02 (Giant Steps 2020 Remaster, 4:25);
  Coltrane Quartet 1964-06-24 (Blue World, take 1, 4:36; Wikipedia Blue World article, added from the search hits);
  Archie Shepp 1964-08-10 (Four for Trane, 7:09); Coltrane 1966-05-28 (Live at the Village Vanguard Again!, 15:11);
  John Handy 1967-06-28 (New View!, 9:35).
- Left out: 1961 Village Vanguard, 1961 Copenhagen and 1963 Stockholm (the searches returned only studio takes);
  Karrin Allyson (year only, possibly a release year). Giant Steps 60th Anniversary "Alternate, Take 3/Take 6" and the
  Heavyweight Champion take 2/4/5 tracks were not used: the take numbering could not be tied to a session for certain.

### 264. Them There Eyes: 7
- Matched: Gus Arnheim / Rhythm Boys 1930-11-20 FIRST (Rhythm King (1926-1930), 3:38; DAHR PBVE-61057); Louis Armstrong
  1931-04-29 (Volume 7 You're Driving Me Crazy (1930-1931), 3:04); Quintette du Hot Club de France 1938-06-14 (Parisian
  Swing, 3:01; date: MusicBrainz, crowd-edited, sole source, cited as musicbrainz.org/recording/de6ffbb9-… (the ID the
  notes' mirror showed); a Rosenberg Academy page gives the same day; nothing contradicts it); Billie Holiday 1939-07-05
  (Lady Day Complete Columbia Vol. 6, 2:48); Gene Ammons 1951-08-14 (The Gene Ammons Story: The 78 Era, 2:15); Anita O'Day
  1957-01 (Complete Anita O'Day Verve-Clef Sessions, 2:39, same as the album length); Carmen McRae 1961 (Carmen McRae
  Sings Lover Man, 2:45).
- Left out: Kansas City Six (date conflict, and Spotify has only budget compilations with two different takes, so the
  issued take could not be identified); Diane Schuur (undated).

### 265. Almost Like Being in Love: 8
- Matched: Frank Sinatra 1947 FIRST (The Columbia Years Complete Recordings Vol. 6, 2:41; a SecondHandSongs listing adds
  a third candidate day, 1947-06-02, so the year stays); Charlie Parker 1952-03-25 (Big Band, 2:38); Lester Young
  1952-11-28 (Lester Young With The Oscar Peterson Trio, 3:34); Lee Konitz / Mulligan 1953 (Konitz Meets Mulligan,
  2:58); Sonny Rollins / MJQ 1953-10-07 (Sonny Rollins With The Modern Jazz Quartet, 3:23); Red Garland 1957-03-22
  (Red Garland's Piano, 4:50); Frank Sinatra 1961-03 (Come Swing With Me!, 2:02); Ella Fitzgerald 1962-10 (Ella Sings
  Broadway, 3:03).
- Left out: none of the dated candidates; Erroll Garner was not queried (date conflict).

### 266. As Time Goes By: 5
- Matched: Rudy Vallée 1931-07-25 FIRST (Stein Song, 3:33, credited "Rudy Vallee and His Connecticut Yankees" as on
  DAHR BRC-70128; the 1:53 tracks are later remakes); Jacques Renard 1931-10-17 (Top 60 Classics budget compilation,
  3:06; DAHR E37251; accepted because title, artist and 78-era length fit and no better release was found); Billie
  Holiday 1944-04-01 (The Commodore Master Takes, 3:16); Lucky Thompson 1965-02-16 (Happy Days, 5:20); Chet Baker
  1986-12 (As Time Goes By, 6:50).
- Left out: Dooley Wilson 1943-10-11 Decca (Spotify has the film soundtrack performance, a different recording, and an
  unclear 2:58 compilation track); Sonny Stitt 1982 (date snippet not tied to the track); Jo Stafford (undated).

### 267. Indian Summer: 6
- Matched: Tommy Dorsey / Jack Leonard 1939-09-27 (The Seventeen Number Ones, 3:27; first lyric version); Glenn Miller
  1939-11-05 (Complete Bluebird RCA Victor Recordings Vol. 4, 3:17); Sidney Bechet 1940-02-05 (The Legendary Sidney
  Bechet, 3:07); Stan Getz 1949-06-21 (Stan Getz Quartets, 2:47); Sinatra / Ellington 1967-12-11 (Francis A. & Edward
  K., 4:12); Paul Desmond 1973 (Skylark, 3:57; the 5:28 alternate not used).
- Left out: Victor Herbert's Orchestra 1923 (new first recording) and Victor Young 1938: not on Spotify; Tony Martin
  1939-12-19 (Spotify tracks may be later remakes); Bing Crosby 1951 (only radio-show versions on Spotify); Coleman
  Hawkins, Charlie Barnet (undated, not queried).

### 268. Margie: 6
- Matched: Original Dixieland Jazz Band 1920-12-01 (Jazz Figures / ODJB (1917-1921), 3:10); Billy Banks and His
  Rhythmakers 1932 (Eddie Condon & Friends, 2:51; year from JazzStandards.com, the 1932-04-18 snippet date not used);
  Jimmie Lunceford 1938-01-06 (The Decca Singles Vol. 3, 3:06; DAHR matrix 63133); Louis Armstrong All Stars 1954-03-19
  (Satchmo On Stage, 2:19; Mosaic Decca discography); Gene Krupa / Mulligan 1958-10 (Plays Gerry Mulligan
  Arrangements, 3:12; AllMusic, MusicBrainz release as crowd-edited support); Pete and Conte Candoli 1962-03-21 (There Is
  Nothing Like a Dame, 3:21).
- Left out: Rega Dance Orchestra 1920-10 (first recording; not on Spotify); Cab Calloway (date conflict, not queried).

### 269. Sugar (That Sugar Baby O' Mine): 3 (fewer than 5)
- Matched: Ethel Waters 1926-02-20 FIRST ("Sugar (02-20-26)", Complete Jazz Series 1925-1926, 3:14); Billie Holiday /
  Teddy Wilson 1939-01-30 (Lady Day Complete Columbia Vol. 5, 2:45); Peggy Lee 1955-05-06 (Songs From Pete Kelly's
  Blues, 2:35; DAHR matrix L 8389 states 5/6/1955; the April date came only from a Wikipedia mirror, which is not
  citable).
- Left out: Lee Wiley / Muggsy Spanier (no hit, and a 1940/1944 conflict); Whiteman 1928, Rollini 1929, Damone 1953
  (year-only, not queried); Goodman Quartet, Teddy Wilson, Jo Stafford (undated). Gene Krupa's 1958 Mulligan LP also has
  a "Sugar" (dated October 1958 by AllMusic); not queried and not verified as this tune, so a candidate for later.

### 270. I Loves You Porgy: 8
- Matched: Anne Brown / Todd Duncan 1942-05-23 FIRST (Gershwin: Porgy and Bess, Original Cast Recordings (1935-1942),
  Naxos, 3:24); Billie Holiday 1948-12-10 (The Decca Singles Vol. 2, "Porgy", 2:57); Ella Fitzgerald / Louis Armstrong
  1957 (Sing George Gershwin's Porgy & Bess, "I Wants to Stay Here", 4:38); Nina Simone 1957 (Little Girl Blue, 4:09);
  Ella Fitzgerald 1958-04-25 (Ella in Rome, 4:56); Miles Davis 1958-08-18 (Porgy and Bess, album take, 3:39); Bill Evans
  1968-06-15 (At the Montreux Jazz Festival, 6:00; Wikipedia album article, added from the search hits); Keith Jarrett
  1998 (The Melody At Night, With You, 5:44).
- Left out: Bill Evans Solo Sessions Vol. 2 1963 (not found on Spotify).

### KNOWN_OK entries needed by `tracks:verify`
- `thats-all--mel-torme-1965`: dated by the original release (Columbia, 1965-07-19, `dateIsRelease`); Spotify's album
  date says 1964, which is Spotify metadata (sessions ran December 1964 to March 1965).
- `i-loves-you-porgy--ella-louis-1957`: the track is titled "I Wants to Stay Here", the number's opening words; Wikipedia's
  album article links that title to "I Loves You, Porgy".

## Doubts pass (Nov 2026)

- **#267 Indian Summer:** already applied. The first recording is Victor Herbert's Orchestra, Victor 55200, recorded 1923-06-07. The 1921-11-18 attempts on the same matrix were not issued, so they do not count; Victor Young's Decca (1938-12-13) and Dorsey (1939-09-27) are later. Confirmed.
