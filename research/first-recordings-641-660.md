# Research notes: first recordings and recording dates (#641–#660, LIGHT tier)

Data file: [`src/data/songs-641-660.ts`](../src/data/songs-641-660.ts). Written November 2026.

**Status:** Spotify matching was done on 2026-11-18 (all 124 query lines run, none left); see [Spotify matching](#spotify-matching) at the end. The candidate tables under [Pending Spotify match](#pending-spotify-match) are kept as the research record.

## Method

Sources: the JazzStandards.com stub pages (credits and "Listen and Compare" samples, which carry no
dates); Wikipedia song and album articles; UCSB DAHR and Miles Ahead session pages for a few
tunes (via search results). ClassicJazzStandards.com has no page for any tune in this batch.
`documented` is used only when a source literally says "first"; none of these qualified in a form
I could check against the source text, so everything is `earliest-known` or `null`.
Dates are session dates; a bare year means the session date was not found. Where a table row says
"released YYYY" the date is a release year, not a session. Personnel and albums are left blank unless a
source I read gave them.

Extended research (November 2026): sources read in full were Wikipedia song and album articles (recording dates, personnel, track lengths), JazzStandards.com Listen and Compare lists (names only), jazzdisco.org (Riverside 1964, Atlantic 1950), chiaroscurojazz.org, freshsoundrecords.com, Radio Swiss Jazz, MacEwan Fitt Collection, chrisbarber.net track dates, musicfactsdb.com, and the dippermouth blog (Armstrong tune histories). UCSB DAHR answered 403 to every direct fetch, so DAHR dates (marked "snippet") come only from search-result snippets; jazzmusicarchives.com and secondhandsongs.com also returned 403/blocked. No page contained instructions aimed at the agent. Rows marked "(snippet)" were not confirmed on the page itself. Wikipedia answered normally (a few 404s were guessed titles, not evidence about a version).

## Per-song findings

### 641. On the Trail — ``earliest-known``
Whiteman, Victor, April 26–28, 1932 (Grand Canyon Suite; which day not stated). Concert premiere Nov 22, 1931 is not a recording. Shilkret 1932 transcription also exists.

### 642. Baia — ``earliest-known``
Carmen Miranda, Odeon, 1938, as "Na Baixa do Sapateiro" (B-side of "Salada Mista"). Day unknown. Barroso himself 1939. Disney English version is a later adaptation.

### 643. Lazy Afternoon — `earliest-known` (changed in sweep: was null)
from *The Golden Apple* (1954); no source read gives a dated first recording.
- **Sweep:** Wikipedia: Helen (Kaye Ballard) sings it; RCA Victor cast album 1954. castalbums snippet: LOC 1014, 1954, no session date. Set 1954 year-only.

### 644. Shoe Shine Boy — ``earliest-known``
**Extended research (Nov 2026): EARLIER RECORDINGS FOUND.** Louis Armstrong and His Orchestra, Decca 572, New York, 1935-12 (Dec 18 or 19; dippermouth blog gives both, Mosaic 18, DAHR 19) predates the Jones-Smith session; Duke Ellington/Ivie Anderson, Brunswick 7710, 1936-07 (16 or 17) also predates it. Catalog `firstRecording` should change to Armstrong (1935-12, earliest-known). The song comes from the revue *Connie's Hot Chocolates of 1936*; no cast recording found.
Jones-Smith Incorporated, Chicago. DAHR/Lester Young Story say Oct 9, 1936; JazzTimes/NPR say Nov 9, 1936. Year only used. Drummer given as Jo Jones (DAHR says "Philly Joe Jones", apparently an error).

### 645. Under a Blanket of Blue — ``earliest-known``
Casa Loma Orchestra/Kenny Sargent, Brunswick 6584, 1933; day unknown.

### 646. The Second Time Around — ``earliest-known``
Bing Crosby, 1960-08-25 (Wikipedia via search snippet). Sinatra Dec 1960 (single article; date unverified).

### 647. Trinkle Tinkle — ``earliest-known``
Monk Trio, 1952-12-18, Prestige (Gary Mapp, Max Roach). Sources vary slightly on bass credits for other tracks.

### 648. West End Blues — `documented` (changed in sweep: was earliest-known)
King Oliver's Dixie Syncopators, 1928-06-11, Brunswick. Armstrong Hot Five 1928-06-28.
- **Sweep:** Wikipedia: “King Oliver and his Dixie Syncopators made the first recording for Brunswick Records on June 11, 1928.” Upgraded to documented.

### 649. Danny Boy — `documented` (changed in sweep: was null)
Wikipedia names Schumann-Heink first but dates her 1915 in one place and 1917 in another; no session date.
- **Sweep:** Wikipedia: she “produced the first recording … in 1915”. DAHR snippet: C-16502 take 1 1915-09-15 Destroy; take 3 master 1917-09-26 Camden, Victor 88592/6276. Used the issued take date; documented.

### 650. Ain't She Sweet — ``earliest-known``
**Extended research (Nov 2026): possible earlier first recording.** A 1977 radio-history blog says Lou Gold and His Orchestra recorded it first, on 1927-01-17, ahead of Ben Bernie (1927-01-28, also confirmed by DAHR via snippet) and Gene Austin (March 1927). Single-source for Lou Gold; the catalog may move `firstRecording` once confirmed.
Gene Austin, March 1927, Victor 20568.

### 651. Deep River — `earliest-known` (changed in sweep: was null)
a Marian Anderson Victor release (Nov 1923) is reported, but that is a release date, not a session.
- **Sweep:** DAHR snippet: Seagle Columbia 47205, 1916-12-02, Columbia A2165 [1917], arr. Burleigh. St. Olaf blog: Burleigh & Seagle recorded it in Dec 1916. Edison (Gayler/Leveroni) 1920-05-21; Anderson Nov 1923; Robeson 1927-05-10.

### 652. Tune Up — ``earliest-known``
Miles Davis, 1953-05-19, WOR Studios (Prestige). Authorship: Eddie "Cleanhead" Vinson is generally believed to be the composer.

### 653. 'Tain't Nobody's Business — ``earliest-known``
(Extended research: Alberta Hunter's "1923-02" is a release date, not a session; see the table note.)
Anna Meyers with the Original Memphis Five, 1922-10-19.

### 654. Jordu — ``earliest-known``
Duke Jordan Trio as "Minor Escamp", 1954-01-28. JazzStandards.com's 1953 is the composition year.

### 655. Peg O' My Heart — ``earliest-known`, unresolved`
Harrison, Victor, 1913-07-24 (DAHR) vs a Trinity Choir Victor side reported as July 17, 1913. Year-month used.

### 656. Take Five — ``earliest-known``
Brubeck Quartet, 1959-07-01 (June 25 attempt abandoned).

### 657. Nobody Else but Me — ``earliest-known``
Jan Clayton, 1946 *Show Boat* revival cast; day unknown.

### 658. Ja-Da — ``earliest-known``
**Extended research (Nov 2026):** DAHR snippets date Arthur Fields (Edison) to Nov 1-4, 1918, Fields (Victor) to 1918-11-15, and the New Orleans Jazz Band (OKeh 478) to ca. Nov 1918; order still unresolved.
Original New Orleans Jazz Band and Arthur Fields, both 1918, order unknown.

### 659. No More — ``earliest-known``
Billie Holiday, 1944-10-04, Decca, with Toots Camarata's orchestra.

### 660. You Turned the Tables on Me — ``earliest-known``
Goodman/Helen Ward, 1936-08-13, Victor 25391.

Counts: documented 0, earliest-known 17, null 3 (643, 649, 651).

## Pending Spotify match

Columns: Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style. "(first)" marks the earliest known. Undated JazzStandards.com samples are listed with the album named there; their dates are not found.

### 641 On the Trail
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Paul Whiteman (**first**) | | 1932-04 (26–28) | Wikipedia, Grand Canyon Suite https://en.wikipedia.org/wiki/Grand_Canyon_Suite | Victor 36052–55 | | | Symphonic jazz |
| Wynton Kelly Trio | Wynton Kelly piano, Paul Chambers bass, Jimmy Cobb drums, Kenny Burrell guitar, Candido Camero conga | 1964-03 (10, 11 and 19; no per-track date) | Wikipedia, It's All Right! https://en.wikipedia.org/wiki/It%27s_All_Right!_(Wynton_Kelly_album) | Verve V-8588, 1964 | It's All Right! | 4:31 | Hard bop |
| Jimmy Heath Quintet | Jimmy Heath tenor sax, Kenny Burrell guitar, Wynton Kelly piano, Paul Chambers bass, Albert Heath drums | 1964 (spring; no exact day) | jazzdisco.org Riverside 1964 https://www.jazzdisco.org/riverside-records/discography-1964 ; Wikipedia https://en.wikipedia.org/wiki/On_the_Trail | Riverside RM 486 | On the Trail | 5:04 | Hard bop |
| Shirley Scott Trio | Shirley Scott organ, George Duvivier bass, Mickey Roker drums | 1967-01-12 | Wikipedia, Girl Talk (track 8) https://en.wikipedia.org/wiki/Girl_Talk_(Shirley_Scott_album) ; jazzdisco.org Impulse 1967-68 (snippet) | Impulse! A-9141, 1967 | Girl Talk (also on Talkin' Verve: Shirley Scott) | 3:42 | Soul jazz |
| Oscar Peterson Trio | Oscar Peterson piano, Niels-Henning Ørsted Pedersen bass, Louis Hayes drums | 1971-10 (no day) | Wikipedia, Great Connection https://en.wikipedia.org/wiki/Great_Connection | MPS | Great Connection | 5:51 | Mainstream |
| Oscar Peterson Trio (live, Tallinn) | Oscar Peterson piano, Niels-Henning Ørsted Pedersen bass, Jake Hanna drums | 1974-11-17 | Wikipedia, Oscar Peterson in Russia https://en.wikipedia.org/wiki/Oscar_Peterson_in_Russia | Pablo | Oscar Peterson in Russia | 5:01 | Mainstream |
| Clark Terry Quintet (live, Birdland) | Clark Terry trumpet/flugelhorn, Jesse Davis alto sax, Don Friedman piano, Marcus McLaurine bass, Sylvia Cuenca drums | 1993-06 (AllMusic snippet: June 25 and 26; day for this track not known) | classical-music.com https://www.classical-music.com/reviews/jazz/hymn | Candid, 2001 | The Hymn | | Mainstream |
| Anita O'Day | | not found (album released 1979) | | GNP Crescendo, 1979 | Mello'day | 4:30 | Vocal |

Dated candidates: 7 (fewer than 8: further versions found, e.g. Jay McShann and Terell Stafford on JS, have no dated source I could read).

### 642 Baia
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Carmen Miranda (**first**) | | 1938 (as Na Baixa do Sapateiro) | Wikipedia/search | Odeon | | | Brazilian |
| Ary Barroso | Laurindo Almeida, Garoto (guitars) | 1939 | search result | | | | Brazilian |
| Claude Thornhill Orchestra | | 1948 (year only; "recorded NYC 1948") | gerrymulligan.com https://gerrymulligan.com/?p=713 (snippet) | Hep (transcriptions, issued later) | The 1948 Transcription Performances | 2:05 | Cool |
| Stan Getz and Charlie Byrd | Stan Getz tenor sax, Charlie Byrd guitar (Wikipedia's personnel list for the album is muddled on the Byrd brothers) | 1962-02-13 | Wikipedia, Jazz Samba https://en.wikipedia.org/wiki/Jazz_Samba | Verve, 1962-04-20 | Jazz Samba (as "Bahia") | 6:38 | Bossa nova |
| Ahmad Jamal | | not found | | | Encore | | Mainstream |
| Also on JS, undated: Laurindo Almeida, Herbie Mann, Ted Heath, Idris Muhammad, Stan Kenton | | not found | | | | | |

Dated candidates: 4 (fewer than 8: searches for Jamal, Mann, Muhammad, Kenton and Heath versions found no readable session dates; only the Getz date is from a page I read in full).

### 643 Lazy Afternoon
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Kaye Ballard, original cast (**first**) | | 1954 (year only) | Wikipedia (sweep) | RCA Victor LOC-1014 | The Golden Apple (cast album) | | Show |
| Grant Green | Grant Green guitar, Bobby Hutcherson vibes, Larry Young organ, Elvin Jones drums | 1964-11-16 | Wikipedia, Street of Dreams https://en.wikipedia.org/wiki/Street_of_Dreams_(Grant_Green_album) | Blue Note BST 84253, Aug 1967 | Street of Dreams | 7:44 | Hard bop/soul jazz |
| Barbra Streisand | Rupert Holmes producer/arranger | 1975-04 (no day) | Wikipedia, Lazy Afternoon https://en.wikipedia.org/wiki/Lazy_Afternoon_(Barbra_Streisand_album) | Columbia, 1975 | Lazy Afternoon | 3:47 | Vocal/pop |
| Shirley Horn Trio | Shirley Horn vocals/piano, Buster Williams bass, Billy Hart drums | 1978-07-09 | Wikipedia, A Lazy Afternoon https://en.wikipedia.org/wiki/A_Lazy_Afternoon_(Shirley_Horn_album) | SteepleChase SCS 1111, 1979 | A Lazy Afternoon | 4:52 | Vocal jazz |
| Ernestine Anderson | | not found (1960 per Moross tribute page, which may be a release year) | https://jeromemoross.com/lazy-afternoon/ | | Black Moonlight | | Vocal |
| Hank Jones | | not found (album released 1989) | | ArsNova, 1989 | Lazy Afternoon | | Mainstream |
| Others (undated; JS list): Mark Isham, Danilo Perez, Jimmy Bruno, Brian Bromberg, Meredith D'Ambrosio, Jim Ferguson | | not found | | | | | |

Dated candidates: 4 (fewer than 8: apart from the cast album, only three jazz/vocal versions with session dates on pages I could read; Hank Jones, Henderson and Coltrane-attributed versions had no readable dates; jazzmusicarchives returned 403).

### 644 Shoe Shine Boy
**EARLIER FIRST RECORDING FOUND:** Louis Armstrong and His Orchestra, Decca 572, New York, 1935-12 (Dec 18 or 19; sources disagree) predates the Jones-Smith session (1936-10/11). Duke Ellington/Ivie Anderson (1936-07-16 or 17) is also earlier than Jones-Smith. The song comes from the revue *Connie's Hot Chocolates of 1936*, which opened 1935-10-29 (comment on the dippermouth blog; unverified); no cast recording was found. Catalog `firstRecording` should change from Jones-Smith to Armstrong (1935-12, earliest-known). DAHR returned 403 so the matrix page itself was not read; the date comes from the dippermouth blog (which itself shows both 18 and 19) and Mosaic via search (18).

| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Louis Armstrong and His Orchestra (**first**) | Louis Armstrong trumpet/vocal, Luis Russell piano, Pops Foster bass, Paul Barbarin drums, Lee Blair guitar (full band per blog) | 1935-12 (18 or 19; sources disagree) | dippermouth blog https://dippermouth.blogspot.com/2009/09/shoe-shine-boy.html ; Mosaic Armstrong Decca set (snippet) | Decca 572 | The Complete Louis Armstrong Decca Sessions 1935-1946 / compilations | | Swing/vocal |
| Duke Ellington and His Orchestra | Duke Ellington piano, Ivie Anderson vocal (full band listed in source) | 1936-07 (16 or 17; MacEwan and Brunswick records say 17, a Vocalion UK reissue listing says 16) | MacEwan Fitt Collection https://fittcollection.macewan.ca/node/20930 | Brunswick 7710 | The Brunswick/Columbia Ellington sets | | Swing/vocal |
| Jones-Smith Incorporated | Tatti Smith, Lester Young, Basie, Walter Page, Jo Jones | 1936 (Oct 9 per DAHR; Nov 9 per Mosaic, jpcavanaugh.com, dippermouth) | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000661912 ; sources conflict | Vocalion 3441 | Lester Young with Count Basie: Columbia/Okeh/Vocalion Sessions | | Swing |
| Jo Jones (The Jo Jones Special) | Jo Jones drums, Count Basie piano (guest, tracks 1 and 7), Emmett Berry trumpet, Lucky Thompson tenor sax, Freddie Green guitar, Walter Page bass | 1955-08-11 | freshsoundrecords.com https://www.freshsoundrecords.com/jo-jones-albums/4972-the-jo-jones-special.html (liner-note data); jazzmusicarchives snippet | Vanguard VRS-8503 | The Jo Jones Special (two takes: 5:53 and 5:18) | 5:53 | Mainstream swing |
| Count Basie and the Kansas City 7 | Count Basie piano/organ, Thad Jones trumpet, Frank Foster tenor sax, Eric Dixon tenor sax/flute, Freddie Green guitar, Eddie Jones bass, Sonny Payne drums | 1962-03-22 (tracks 2, 6, 8 were March 21; the rest March 22) | Wikipedia https://en.wikipedia.org/wiki/Count_Basie_and_the_Kansas_City_7 | Impulse! | Count Basie and the Kansas City 7 | 4:07 | Small-group swing |
| Ruby Braff and Ralph Sutton | Ruby Braff cornet, Ralph Sutton piano, Jack Lesberg bass, Gus Johnson drums | 1979-10 (29 or 30) | Chiaroscuro https://chiaroscurojazz.org/catalog/rr/ | Chaz Jazz LPs, then Chiaroscuro CRD 211 | R&R | | Mainstream |
| Louis Armstrong All Stars (live, New Orleans) | Louis Armstrong, Earl Hines piano, Jack Teagarden trombone, Barney Bigard clarinet, Arvell Shaw bass, Sid Catlett drums | 1949-02-27 | dippermouth blog (above) | broadcast/concert; release not found | | | Dixieland (availability on Spotify doubtful) |
| Count Basie | | not found | | | Jazz Memories | | Swing |
| Ivie Anderson / Ellington | see Ellington row above | | | | Raisin' the Rent | | Swing |
| Ruby Braff (solo album) | | not found (Storyville Presents Ruby Braff, 1955) | | | | | Mainstream |

Dated candidates: 7 (fewer than 8: DAHR returned 403; Fletcher Henderson/Roy Eldridge and Wingy Manone 1936 versions found but dates not read; Lester Young, Goodman Trio versions not located).

### 645 Under a Blanket of Blue
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Casa Loma Orch. (**first**) | Kenny Sargent, vocal | 1933 | Wikipedia https://en.wikipedia.org/wiki/Under_a_Blanket_of_Blue | Brunswick 6584 | | | Dance band |
| Coleman Hawkins (earlier, Mercury 1098) | | 1944 (year only, per Wikipedia list; unconfirmed) | Wikipedia (above) | Mercury 1098 | | | Swing |
| Art Tatum, Benny Carter, Louie Bellson | Art Tatum piano, Benny Carter alto sax, Louie Bellson drums | 1954-06-25 (Los Angeles) | jazzmusicarchives.com and szatrawski.blogspot.com (snippets; sources agree) | Pablo, 1975 | The Tatum Group Masterpieces Vol. 1 | ~6:13 | Swing |
| Ben Webster | Ben Webster tenor sax, Teddy Wilson piano, unidentified orchestra | 1955-02-03 (Fine Sound, NYC) | Wikipedia, Music for Loving https://en.wikipedia.org/wiki/Music_for_Loving | Verve (issued 1995, previously unissued) | Music for Loving | 3:17 | Swing/ballad |
| Ella Fitzgerald and Louis Armstrong | Ella Fitzgerald vocal, Louis Armstrong trumpet/vocal, Oscar Peterson piano, Herb Ellis guitar, Ray Brown bass, Buddy Rich drums | 1956-08-16 | Wikipedia, Ella and Louis https://en.wikipedia.org/wiki/Ella_and_Louis | Verve MGV 4003, Oct 1956 | Ella and Louis | 4:18 | Vocal |
| Coleman Hawkins | Coleman Hawkins tenor sax, Ronnell Bright piano, Kenny Burrell guitar, Ron Carter bass, Andrew Cyrille drums | 1961-02-28 | Wikipedia, The Hawk Relaxes https://en.wikipedia.org/wiki/The_Hawk_Relaxes | Moodsville MV 15 | The Hawk Relaxes | 4:39 | Swing |
| Anita O'Day and Cal Tjader | Anita O'Day vocal, Cal Tjader vibes, Bob Corwin and Lonnie Hewitt piano, Freddy Schreiber bass, Wilfredo Vicente congas, Johnny Rae drums | 1962-02 (26–28) | Wikipedia, Time for 2 https://en.wikipedia.org/wiki/Time_for_2 | Verve V6-8472 | Time for 2 | 2:22 | Latin/vocal |
| Gene Ammons | Gene Ammons tenor sax, Patti Bown piano, George Duvivier bass, Ed Shaughnessy drums | 1962-04-14 | Wikipedia, The Soulful Moods of Gene Ammons https://en.wikipedia.org/wiki/The_Soulful_Moods_of_Gene_Ammons | Moodsville MV 28 | The Soulful Moods of Gene Ammons | 5:12 | Soul jazz |
| Also on the Wikipedia list, undated here: Woody Herman 1947, Stan Kenton 1953 (conflicting location/date in sources), Benny Goodman 1954 (Columbia CL 552; session date not found), Stacey Kent 2001 | | not found | | | | | |

Dated candidates: 7 (plus the unconfirmed Hawkins 1944 year; Casa Loma is year-only and Tatum is from snippets) (fewer than 8: Kenton, Goodman and Herman session dates not found).

### 646 The Second Time Around
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Bing Crosby (**first**) | Henry Mancini orch. | 1960-08-25 | Wikipedia https://en.wikipedia.org/wiki/The_Second_Time_Around_(1960_song) (page read) | MGM single, Sept 1960 | | | Vocal/film |
| Frank Sinatra | | 1960-12-21 (also remade 1961-11-05, 1963-04-29) | Wikipedia (same page) | Reprise single; later Sinatra's Sinatra (1963) | | | Vocal |
| Ahmad Jamal Trio (live, Blackhawk) | Ahmad Jamal piano, Israel Crosby bass, Vernel Fournier drums | 1962-01-31 / 02-01 | Wikipedia https://en.wikipedia.org/wiki/Ahmad_Jamal_at_the_Blackhawk | Argo LPS-703 | Ahmad Jamal at the Blackhawk | 4:07 | Mainstream/trio |
| Shirley Horn | Shirley Horn vocal, Jimmy Jones arr./piano, Hank Jones piano, Kenny Burrell guitar, Milt Hinton bass, Osie Johnson drums, Al Cohn tenor sax, Gerry Mulligan baritone sax (album-wide) | 1962-09 (13 and 15; no per-track date) | Wikipedia https://en.wikipedia.org/wiki/Loads_of_Love | Mercury | Loads of Love | 3:15 | Vocal jazz |
| Sarah Vaughan | Quincy Jones arr./cond. | 1962 (year only; Chicago) | Wikipedia https://en.wikipedia.org/wiki/You%27re_Mine_You | Roulette | You're Mine You | 3:40 | Vocal |
| Duke Ellington Orchestra | Ellington piano, Cootie Williams, Cat Anderson trumpets, Johnny Hodges alto sax, Paul Gonsalves tenor sax, Harry Carney baritone sax, Major Holley bass, Sam Woodyard drums (album-wide) | 1964-04-15 | Wikipedia https://en.wikipedia.org/wiki/Ellington_%2765 | Reprise, Sept 1964 | Ellington '65 | 3:43 | Big band |
| Tony Bennett | | 1965-12-27 (single blog) | Tony Bennett discography blog | | The Movie Song Album | | Vocal |
| Bill Evans (with Harold Land, Kenny Burrell, Ray Brown, Philly Joe Jones) | trio-only track; Wikipedia does not name which three | 1976-05 (27–30) | Wikipedia https://en.wikipedia.org/wiki/Quintessence_(Bill_Evans_album) | Fantasy F-9529 | Quintessence | 3:41 | Modern |
| Not dated: Count Basie (Billy Byers arr., on Frankly Basie), Chico Hamilton (Passin' Thru, sessions Sep 1964–Apr 1966), Gloria Lynne, John Bunch, Richie Cole | | not found | | | | | |

Dated candidates: 8 (counting Vaughan year-only and Bennett single-source; further jazz versions had no readable session dates). Sinatra's earlier note "1960-12 (unverified)" is now 1960-12-21 per Wikipedia.

### 647 Trinkle Tinkle
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Thelonious Monk Trio (**first**) | Thelonious Monk piano, Gary Mapp bass, Max Roach drums | 1952-12-18 | Wikipedia/discography (search); musicfactsdb (snippet) | Prestige 10", 1953 | Thelonious / Monk Trio | ~2:50 | Bebop |
| Thelonious Monk with John Coltrane | Thelonious Monk piano, John Coltrane tenor sax, Wilbur Ware bass, Shadow Wilson drums | 1957-07 (Reeves Studio, NYC; no day) | Wikipedia https://en.wikipedia.org/wiki/Thelonious_Monk_with_John_Coltrane (page's own per-track notes, which it says are partly inconsistent) | Jazzland, c. Oct 1961 | Thelonious Monk with John Coltrane | 6:37 | Hard bop |
| Alexander von Schlippenbach, Monk's Casino | Alexander von Schlippenbach piano, Axel Dörner trumpet, Rudi Mahall bass clarinet, Jan Roder bass, Uli Jennessen drums | 2003-06 (19, 20) or 2004-02 (24, 25); two sessions, no per-track date | Intakt / Wikipedia mirror (snippet) | Intakt CD 100, 2005 | Monk's Casino | 4:10 | Free jazz/Monk tribute |
| Others on JS (undated here): Kenny Barron, Sonny Fortune, James Emery Septet, Joshua Redman | | not found | | | | | |

Checked and ruled out: Chick Corea Trio Music (no Trinkle Tinkle), Coltrane/Monk Carnegie Hall 1957-11-29 (not on it), Monk's Music 1957 (not on it).

Dated candidates: 3 (fewer than 8: a rarely recorded Monk tune; searches for Barron, Fortune, Emery and Redman versions returned nothing).

### 648 West End Blues
Main source for the extra rows: dippermouth blog "80 Years of West End Blues" https://dippermouth.blogspot.com/2008/06/west-end-blues-1960.html (a Dan Morgenstern-style version-by-version list; page read).

| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| King Oliver Dixie Syncopators (**first**) | King Oliver cornet, Jimmy Archey trombone, Ernest Elliott and Arville Harris reeds, Clarence Williams piano, Leroy Harris banjo, Cyrus St. Clair tuba | 1928-06-11 | Wikipedia https://en.wikipedia.org/wiki/West_End_Blues ; dippermouth blog | Brunswick | | | Early jazz |
| Louis Armstrong Hot Five | Louis Armstrong trumpet/vocal, Fred Robinson trombone, Jimmy Strong clarinet, Earl Hines piano, Mancy Carr banjo, Zutty Singleton drums | 1928-06-28 (Chicago) | Wikipedia; dippermouth blog | Okeh 8597 | Louis Armstrong Hot Five and Hot Seven sessions (compilations) | ~3:20 | Early jazz |
| Ethel Waters | Ethel Waters vocal, Clarence Williams piano | 1928-08-21 | dippermouth blog | | | | Vocal blues |
| King Oliver and His Orchestra | Louis Metcalfe trumpet, King Oliver cornet, Luis Russell piano, J.C. Higginbotham trombone, Charlie Holmes alto sax, Paul Barbarin drums | 1929-01-16 | Wikipedia; dippermouth blog | Victor | | | Early jazz |
| Louis Armstrong and His Orchestra (Decca remake) | Louis Armstrong trumpet/vocal, J.C. Higginbotham trombone, Luis Russell piano, Lee Blair guitar, Sid Catlett drums | 1939-04-05 | dippermouth blog | Decca | Armstrong Decca compilations | | Swing/big band |
| Jelly Roll Morton's New Orleans Jazzmen | Jelly Roll Morton piano, Sidney De Paris trumpet, Fred Robinson trombone, Albert Nicholas clarinet, Lawrence Lucie guitar, Zutty Singleton drums | 1939-09 (14 per dippermouth blog; 28 per DAHR matrix BS-041362 via search snippet: conflict) | dippermouth blog; DAHR (snippet) | Bluebird B-10442 | Jelly Roll Blues / Morton Victor compilations | | Early jazz |
| Charlie Barnet and His Orchestra | Peanuts Holland trumpet, Porky Cohen trombone, Dodo Marmarosa piano, Charlie Barnet alto sax | 1944-10-17 | dippermouth blog | | | | Big band |
| Louis Armstrong and His All-Stars (live, Milan) | Louis Armstrong trumpet, Trummy Young trombone, Edmond Hall clarinet, Billy Kyle piano, Arvell Shaw bass, Barrett Deems drums | 1955-12-20 | musicfactsdb https://musicfactsdb.com/Recording/Index/17499059 ; dippermouth blog | Columbia (first released 1967) | Greatest Hits; The Complete Satchmo Plays King Oliver (2016) | 4:17 | Dixieland |
| Louis Armstrong and His All-Stars (live, Chicago) | (not named in source) | 1956-06-01 | dippermouth blog | | The Great Chicago Concert (1997) | | Dixieland |
| Doc Severinsen Big Band | | 1999-02 (4–5, Capitol Studios; single database entry) | musicfactsdb https://musicfactsdb.com/Recording/Index/5824683 (snippet) | 1999-08-17 | Swingin' the Blues | | Big band |
| Not dated: Kenny Ball (checked, no track found) | | not found | | | | | |

Dated candidates: 10.

### 649 Danny Boy
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Ernestine Schumann-Heink (**first**) | | 1917-09-26 (issued take; take 1 of 1915-09-15 destroyed) | Wikipedia https://en.wikipedia.org/wiki/Danny_Boy ; DAHR (snippet) | Victor 88592 | | | Classical |
| Glenn Miller Orchestra (as "Londonderry Air") | | 1940-02-05 | DAHR matrix BS-046787 (search snippet) | Bluebird B-10612 | | | Swing |
| Bing Crosby | John Scott Trotter orch. | 1941-07-05 (Los Angeles) | DAHR matrix DLA 2504 (search snippet) | Decca 18570 | Merry Christmas (Wikipedia) | | Vocal |
| Al Hibbler | Billy Kyle's Orchestra | 1950-04-19 (New York; secondhandsongs says June 1950) | jazzdisco.org Atlantic 1950 https://jazzdisco.org/atlantic-records/discography-1950 ; DAHR (snippets agree) | Atlantic 911 | | | Vocal/R&B |
| Ben Webster All Stars | Ben Webster tenor sax, Oscar Peterson piano, Barney Kessel guitar, Ray Brown bass, J.C. Heard drums (musicfactsdb adds Herb Ellis and Alvin Stoller; sources vary) | 1953-05-21 (New York) | musicfactsdb https://musicfactsdb.com/Recording/Index/774264 (snippet; several sources agree) | Norgran MGN 1001, 1954 | King of the Tenors | | Swing/ballad |
| Maynard Ferguson | | 1963-03-27 / 28 (Fine Recording, NYC) | Wikipedia, The New Sounds of Maynard Ferguson (snippet) | Cameo, April 1963 | The New Sounds of Maynard Ferguson | | Big band |
| Judy Garland | | 1940 (soundtrack) | Wikipedia | Little Nellie Kelly; later Capitol 1955 | | | Vocal |
| Diana Krall with The Chieftains | | 1999 (release year; session date not found) | Wikipedia | | Tears of Stone | | Contemporary |
| Not dated: Count Basie (one single-source Columbia 39075 entry, date unreliable), Harry Connick Jr., Bill Watrous/Pete Christlieb | | not found | | | | | |

Dated candidates: 6 (fewer than 8: Basie, Connick and Watrous/Christlieb versions had no usable session date; DAHR pages returned 403, so DAHR dates are from search snippets).

### 650 Ain't She Sweet
**POSSIBLE EARLIER FIRST RECORDING:** a 1977 radio-history blog (davesmusicdatabase.blogspot.com, page read) says Lou Gold and His Orchestra "recorded the song first" on 1927-01-17, and Ben Bernie's Roosevelt Orchestra followed on 1927-01-28 (DAHR matrix E21355-E21357 gives 1/28/1927 via search snippet; DAHR returned 403 on direct fetch). Both predate Gene Austin's March 1927 Victor. The Lou Gold date is single-source and I did not find a DAHR page for it; the catalog could move `firstRecording` to Lou Gold (1927-01-17, earliest-known) or keep Austin until confirmed.

| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Lou Gold and His Orchestra (**first?**) | | 1927-01-17 (single blog source) | https://davesmusicdatabase.blogspot.com/1977/05/50-years-ago-ben-bernie-hit-1-with-aint.html | | | | Dance band |
| Ben Bernie and His Hotel Roosevelt Orchestra | | 1927-01-28 | same blog; DAHR matrix E21355-E21357 (snippet) | Brunswick 3444 | | | Dance band |
| Jack Pettis (and His Band) | | 1927-02-11, New York (unverified: one jazz web page, via snippet) | 20sjazz.com (snippet) | | | | Early jazz |
| Gene Austin | | 1927-03 | Wikipedia https://en.wikipedia.org/wiki/Ain%27t_She_Sweet | Victor 20568 | | | Vocal/dance |
| Sy Oliver Orchestra | Billy Kyle piano, Everett Barksdale guitar, George Duvivier bass, Jimmy Crawford drums, Sy Oliver arr./vocal | 1950-05-15 | DAHR matrix 76327 (snippet) | Decca 76327 | Yes Indeed / Sy Oliver compilations | | Swing |
| Benny Carter | Benny Carter alto sax, André Previn piano, Barney Kessel guitar, Leroy Vinnegar bass, Shelly Manne drums (Radio Swiss Jazz list; Wikipedia's per-track personnel is incomplete) | 1958-04-21 (Los Angeles) | Radio Swiss Jazz https://radioswissjazz.ch/en/music-database/title/102813a30fa8b1c5b27678bcd57fe1fcbf4ca (page read); Wikipedia lists 1957–58 sessions only | Contemporary, 1958 | Jazz Giant | 3:40 | Swing/mainstream |
| The Beatles (with Tony Sheridan sessions, Hamburg) | John Lennon, Paul McCartney, George Harrison, Pete Best | 1961-06 (22 or 24) | Wikipedia (above) | 1964 | | | Pop (not jazz) |
| Jimmy Smith | Jimmy Smith organ, Quentin Warren guitar, Donald Bailey drums | 1962-01-23 | blp1553 Blue Note blog https://blp1553.blogspot.com/2021/03/blp-4100.html (page read; track list gives Ain't She Sweet take 2 on side one) | Blue Note BLP 4100 | Jimmy Smith Plays Fats Waller | | Soul jazz |
| Not dated: Fletcher Henderson (as Dixie Stompers, Columbia 143333), Mel Powell/Ruby Braff (Vanguard, probably 1954 trio sessions), Harry James, Ralph Sutton Trio, Chico Hamilton | | not found | | | | | |

Dated candidates: 8 (Lou Gold single-source, Pettis unverified; several by snippet).

### 651 Deep River
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Oscar Seagle (**first**) | H. T. Burleigh arr. | 1916-12-02 | DAHR Columbia matrix 47205 (snippet); St. Olaf blog | Columbia A2165 | | | Concert spiritual |
| Marian Anderson | | 1923-11 (Wikipedia gives November 1923 as recording date; day unknown) | Wikipedia https://en.wikipedia.org/wiki/Deep_River_(song) | Victor 19227 | | | Spiritual |
| Paul Robeson | | 1927-05-10 | Wikipedia (same page) | Montgomery Ward 6054 | | | Spiritual |
| Tommy Dorsey and His Orchestra | | 1941-02-17 | Wikipedia (same page) | Victor 36396-B | | | Swing |
| Deep River Boys with Pete Brown's Orchestra | Harry Douglas, featured | 1956-08-23 (Oslo) | Wikipedia (same page) | HMV AL 6039 | | | Vocal group |
| Charles Lloyd | Charles Lloyd tenor sax, Geri Allen piano, John Abercrombie guitar, Marc Johnson or Larry Grenadier bass, Billy Hart drums | 2002-02 (no day) | Wikipedia, Lift Every Voice https://en.wikipedia.org/wiki/Lift_Every_Voice_(Charles_Lloyd_album) | ECM 1832/33, 2002-10-21 | Lift Every Voice | 6:27 | Post-bop |
| Not dated: Artie Shaw, Bix Beiderbecke (no Deep River in jazzdisco's Bix list excerpt), Jimmy Witherspoon, Horace Parlan, Terence Blanchard | | not found | | | | | |

Dated candidates: 6 (fewer than 8: Shaw, Beiderbecke, Witherspoon, Parlan, Blanchard searches gave no readable dates; Wikipedia's Anderson date is a month only).

### 652 Tune Up
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Miles Davis (**first**) | one Wikipedia version names John Lewis (piano); sources differ | 1953-05-19 | Wikipedia https://en.wikipedia.org/wiki/Tune_Up ; Miles Ahead | Prestige; 1956 | Blue Haze | | Bebop/cool |
| Miles Davis Quintet | Miles Davis trumpet, John Coltrane tenor sax, Red Garland piano, Paul Chambers bass, Philly Joe Jones drums | 1956-10-26 (Van Gelder Studio) | Wikipedia, Cookin' https://en.wikipedia.org/wiki/Cookin%27_with_the_Miles_Davis_Quintet | Prestige LP 7094, July 1957 | Cookin' with the Miles Davis Quintet ("Tune Up / When Lights Are Low") | 13:09 | Hard bop |
| Sonny Rollins | Sonny Rollins tenor sax, Wynton Kelly piano, Doug Watkins bass, Philly Joe Jones drums | 1957-09-22 (Van Gelder Studio) | Wikipedia, Newk's Time https://en.wikipedia.org/wiki/Newk%27s_Time | Blue Note, 1959 | Newk's Time | 5:44 | Hard bop |
| Jackie McLean | Jackie McLean alto sax, Webster Young cornet, Ray Draper tuba, Gil Coggins piano, George Tucker bass (drummer unconfirmed) | 1957-12-27 (New York) | Wikipedia mirror (snippet) | Jubilee JLP 1093 | Fat Jazz | 5:31 | Hard bop |
| Max Roach Plus Four (live, Newport) | Max Roach drums, Booker Little trumpet, George Coleman tenor sax, Ray Draper tuba, Art Davis bass | 1958-07-06 | Wikipedia, Max Roach + 4 at Newport (snippet) | Mercury | Max Roach + 4 at Newport | 5:21 | Hard bop |
| Sonny Stitt Quartet | Sonny Stitt alto/tenor sax, Amos Trice piano, George Morrow bass, Lenny McBrowne drums | 1959-02-09 (New York) | Wikipedia, The Hard Swing (snippet) | Verve MG V-8306 | The Hard Swing | 4:07 | Hard bop |
| Wes Montgomery | Wes Montgomery guitar, James Clay tenor sax/flute, Victor Feldman piano, Sam Jones bass, Louis Hayes drums | 1960-10-12 (Los Angeles) | Wikipedia, Movin' Along (snippet) | Riverside, April 1961 | Movin' Along | 4:27 | Hard bop |
| Grant Green | Grant Green guitar, Sonny Clark piano, Sam Jones bass, Louis Hayes drums | 1962-01-31 (Van Gelder Studio) | blp1553.blogspot.com GXF 3065 session log (snippet) | Blue Note GXF 3065 (Japan 1980) | Oleo; The Complete Quartets with Sonny Clark | 7:19 | Hard bop |
| Not dated: Hank Mobley (Poppin', 1957-10-20, track unconfirmed), J.J. Johnson (J.J. in Person!), Lou Levy, Stan Levey, Don Patterson, Stan Getz | | not found | | | | | |

Dated candidates: 9.

### 653 'Tain't Nobody's Business If I Do
Correction to the earlier rows: Wikipedia's citations date the Alberta Hunter (Feb 1923) and Bessie Smith (Apr 26, 1923) records as releases. For Bessie Smith, DAHR (via search snippet) gives matrix 80862 issued take as 1923-04-26 New York, with earlier rejected takes on 1923-02-15, so 1923-04-26 stands as the issued-take session; the Hunter date is a release date only. Sara Martin's OKeh 8043 "December 1, 1922" is also a citation date, session day unconfirmed.

| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Anna Meyers / Original Memphis Five (**first**) | | 1922-10-19 | Wikipedia https://en.wikipedia.org/wiki/%27Tain%27t_Nobody%27s_Bizness_If_I_Do | Pathé Actuelle | | | Early jazz |
| Sara Martin | Fats Waller piano | 1922 (day unconfirmed) | Wikipedia | OKeh 8043 | | | Blues |
| Alberta Hunter | | 1923-02 is a release date; session date not found | Wikipedia | Paramount | | | Blues |
| Bessie Smith | Clarence Williams piano | 1923-04-26 (issued take; rejected takes 1923-02-15) | DAHR matrix 80862 (snippet); Complete Recordings Vol. 1 metadata | Columbia A3898 | The Complete Recordings, Vol. 1 | | Blues |
| Fats Waller and His Rhythm | | 1940-11-06 (Victor Studio #2, NYC) | musicfactsdb https://musicfactsdb.com/Recording/Index/5741247 (snippet) | Victor | | | Swing |
| Jimmy Witherspoon | Piano, guitar, bass, drums, three-piece horn section (no names) | 1947-11-15 (Los Angeles) | Wikipedia | Supreme, Sept 1948 | | | R&B |
| Billie Holiday | Buster Harding and His Orchestra | 1949-08-17 | DAHR matrix 75147 (snippet); billieholiday.be | Decca 24726 | The Complete Decca Recordings | | Vocal jazz |
| Chris Barber's Jazz Band | | 1959-02-03 | chrisbarber.net track-dates page https://chrisbarber.net/Edjackson/barber/track_dates.htm (page read; no personnel) | | Back in the Old Days | | Trad |
| Billie Holiday (live, Phoenix Theatre) | | 1959-05-25 (New York) | billieholiday.be https://billieholiday.be/session/0182_1959-may-25.html (snippet) | | | | Vocal jazz |
| Jimmy Rushing | | 1963-01-22 (New York) | radioswissjazz.ch (snippet) | | Five Feet of Soul | | Blues/swing vocal |
| Not dated: Ralph Sutton, Sammy Price | | not found | | | | | |

Dated candidates: 9 (Hunter excluded; Sara Martin year only).

### 654 Jordu
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Duke Jordan Trio (**first**, as Minor Escamp) | Duke Jordan piano, Gene Ramey bass, Lee Abrams drums | 1954-01-28 (NYC) | Wikipedia https://en.wikipedia.org/wiki/Jordu | Swing (Vogue) M.33.323 | | | Bebop |
| Clifford Brown–Max Roach | | 1954-08-03 (Capitol Studios, Los Angeles) | Wikipedia (same page) | EmArcy MG 36036 | Clifford Brown & Max Roach | | Hard bop |
| Hampton Hawes Trio | Hampton Hawes piano, Jim Hall guitar, Red Mitchell bass, Bruz Freeman drums (one source gives "Eldridge Freeman") | 1956-11-12 (Los Angeles; later tracks of the session were Nov 13) | Wikipedia, All Night Session! Vol. 1 (search snippet); jazzmusicarchives | Contemporary C3545, 1958 | All Night Session! Vol. 1 | | West Coast/bop |
| Barney Kessel, Ray Brown, Shelly Manne (The Poll Winners) | Barney Kessel guitar, Ray Brown bass, Shelly Manne drums | 1957-03 (18–19, Contemporary studio, LA; no per-track date) | Wikipedia https://en.wikipedia.org/wiki/The_Poll_Winners | Contemporary C3535 | The Poll Winners | 3:27 | Cool/mainstream |
| Dizzy Gillespie Orchestra | (source personnel garbled; not listed) | 1957-04-07 (WOR Studios, NYC) | discography notes via Wikipedia/jazzmusicarchives search snippet (Birks' Works) | Verve MGV 8222 | Birks' Works | | Big band/bebop |
| Stan Getz (with Jodie Christian, Victor Sproles, Marshall Thompson; Chet Baker not on this track) | Stan Getz tenor sax, Jodie Christian piano, Victor Sproles bass, Marshall Thompson drums | 1958-02-16 (Chicago) | Wikipedia https://en.wikipedia.org/wiki/Stan_Meets_Chet | Verve MGV 8263 | Stan Meets Chet | 8:31 | Cool |
| Lem Winchester and the Ramsey Lewis Trio | Ramsey Lewis piano, Eldee Young bass, Redd Holt drums, Lem Winchester vibes | 1958-10-08 | Wikipedia, Lem Winchester and the Ramsey Lewis Trio (snippet) | Argo LP 642 | Lem Winchester and the Ramsey Lewis Trio | | Hard bop |
| Not dated: Roy Haynes (1954, as "Minor Encamp"), Julius Watkins, Bud Powell, Jimmy Rowles, Tito Puente, George Shearing, Charlie Byrd | | not found | | | | | |

Dated candidates: 7 (fewer than 8: Haynes, Watkins, Powell, Rowles, Puente, Shearing, Byrd had no readable session dates).

### 655 Peg O' My Heart
Wikipedia song article (https://en.wikipedia.org/wiki/Peg_o%27_My_Heart_(song), page read) dates Harrison's Victor 17412 (matrix 13628-2) 1913-07-24 and Henry Burr's Columbia A-1404 1913-08-01; it does not mention the "Trinity Choir July 17" side, so that remains an unconfirmed report from earlier research.

| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Charles W. Harrison (**first**, Trinity Choir side of 1913-07-17 unconfirmed) | | 1913-07-24 | Wikipedia (song article); DAHR | Victor 17412 | | | Pop |
| Henry Burr | | 1913-08-01 | Wikipedia (song article) | Columbia A-1404 | | | Pop |
| Glenn Miller Orchestra | personnel conflicting between DAHR/Ruppli and a 78rpm listing | 1937-03-22 (New York) | DAHR matrix 62058 (search snippet) | Decca 1342, July 1937 | Community Swing 1937-38 (compilation) | 2:33 | Swing |
| Bunny Berigan and His Orchestra | | 1939-11-28 (New York) | Wikipedia (song article) | Victor 27258 | | | Swing |
| Lester Young (Young/Cole duo, no drums) | Lester Young tenor sax, Nat King Cole piano ("Aye Guy") | 1946 (March–April, Radio Recorders, Hollywood; other listings give 1946-03-04 and Dec 1945: dates conflict) | Wikipedia https://en.wikipedia.org/wiki/The_Lester_Young_Buddy_Rich_Trio ; song article says April 1946 | Clef MGC 135 (1953) / Norgran 1955 | The Lester Young Buddy Rich Trio / The Lester Young Trio | | Swing |
| Earl Hines (solo piano) | Earl Hines piano | 1977-11-07 (New Orleans) | Chiaroscuro https://chiaroscurojazz.org/catalog/in-new-orleans/ (snippet) | Chiaroscuro CD 200 | Earl Hines in New Orleans | | Swing/stride |
| Not dated: Erroll Garner, Charlie Barnet, Miff Mole, Al Jolson, The Harmonicats (released March 1947 on Vitacoustic 1; session date not found) | | not found | | | | | |

Dated candidates: 6 (fewer than 8: Garner, Barnet, Mole, Jolson, Harmonicats had no readable session dates; Young's date is a month range).

### 656 Take Five
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Dave Brubeck Quartet (**first**) | Paul Desmond alto sax, Dave Brubeck piano, Eugene Wright bass, Joe Morello drums | 1959-07-01 (June 25 attempt abandoned) | Wikipedia https://en.wikipedia.org/wiki/Take_Five | Columbia single Sept 1959 | Time Out | ~5:24 | Cool/West Coast |
| Carmen McRae with the Dave Brubeck Quartet (live, Basin Street East) | Carmen McRae vocal, Dave Brubeck piano, Gene Wright bass, Joe Morello drums, Paul Desmond alto sax | 1961-09-06 | Wikipedia, Take Five Live https://en.wikipedia.org/wiki/Take_Five_Live (a Swiss radio database gives 1961-12-15 for the compilation track; conflict) | Columbia, 1962 | Take Five Live | | Vocal |
| Dave Brubeck Quartet (live, Carnegie Hall) | Brubeck, Desmond, Wright, Morello | 1963-02 (21 or 22; sources differ) | Wikipedia, At Carnegie Hall (search snippet) | Columbia C2S 826 | At Carnegie Hall | 7:15 | Cool/West Coast |
| George Benson (live, Carnegie Hall) | George Benson guitar, Hubert Laws flute, Ronnie Foster keyboards, Wayne Dockery bass, Marvin Chappell drums, Bernard Fennell cello (strings overdubbed) | 1975-01-11 | Wikipedia, In Concert-Carnegie Hall https://en.wikipedia.org/wiki/In_Concert-Carnegie_Hall (a bootleg listing says April 1975; conflict) | CTI, 1976 | In Concert-Carnegie Hall | 5:37 | Soul jazz/fusion |
| Al Jarreau | | 1975-10-17 (NDR TV, Hamburg; broadcast, probably not on Spotify) | Wikipedia | | | | Vocal/scat |
| Paul Desmond (Take Ten, a related tune, not a direct cover) | | 1963 | Wikipedia | | Take Ten | | Cool |
| Grover Washington Jr. (as Take Another Five) | | 1992 (recording date not found) | Wikipedia, Next Exit | Columbia | Next Exit | 5:00 | Contemporary |
| Sachal Studios Orchestra | | 2011 release (recording date not found; Lahore) | allaboutjazz and others | | Sachal Jazz | | World/jazz |
| Not dated: Marian McPartland (no recording found), Moe Koffman (Devil's Brew, 1996) | | not found | | | | | |

Dated candidates: 5 (fewer than 8: only the Brubeck, McRae, Carnegie Hall, Benson and Jarreau sessions had dates on pages I could read; Wikipedia gives no dates for the other covers).

### 657 Nobody Else but Me
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Jan Clayton (**first**) | | 1946 (year only) | Wikipedia https://en.wikipedia.org/wiki/Nobody_Else_but_Me | Show Boat revival cast album | | | Show |
| Kenny Dorham | Kenny Dorham trumpet, Jimmy Heath tenor sax, Kenny Drew piano, Jimmy Garrison bass, Art Taylor drums | 1960-12-09 (New York) | Wikipedia, Showboat (search snippet; Squidco's Jan 1960 date looks mistaken) | Time 52024, Jan 1961 | Showboat | 5:41 | Hard bop |
| Stan Getz | Stan Getz tenor sax, Gary Burton vibraphone, Gene Cherico bass, Joe Hunt drums | 1964-03-04 (Van Gelder Studio) | Wikipedia, Nobody Else but Me (album) (search snippet); ECU library catalog | Verve, 1994-09-27 (shelved 30 years) | Nobody Else but Me | | Cool/post-bop |
| Bill Evans (Quintessence sessions) | Wikipedia does not name the trio on the track | 1976-05 (27–30, Fantasy Studios, Berkeley) | Wikipedia, Quintessence https://en.wikipedia.org/wiki/Quintessence_(Bill_Evans_album) (bonus track on CD) | Fantasy | Quintessence (CD bonus) | | Modern |
| Bill Evans Trio | Bill Evans piano, Eddie Gómez bass, Eliot Zigmund drums | 1977-05 (11–13, Fantasy Studios) | Wikipedia, I Will Say Goodbye https://en.wikipedia.org/wiki/I_Will_Say_Goodbye | Fantasy F 9593, 1980 (CD bonus track) | I Will Say Goodbye | 5:06 | Modern |
| Bill Evans (solo) | Bill Evans piano (acoustic and Fender Rhodes on the album) | 1978-01 / 02 (26 Jan to 16 Feb) | Wikipedia, New Conversations https://en.wikipedia.org/wiki/New_Conversations | Warner Bros. | New Conversations | 4:38 | Modern/solo |
| Brad Mehldau Trio | Brad Mehldau piano, Larry Grenadier bass, Jorge Rossy drums | 1996-09 (4–5, Mad Hatter, Los Angeles) | Wikipedia, The Art of the Trio Volume One https://en.wikipedia.org/wiki/The_Art_of_the_Trio_Volume_One | Warner Bros., 1997-01-28 | The Art of the Trio Volume One | 7:36 | Contemporary |
| Sarah Vaughan | Benny Carter arr. | 1962 or 1963 (sources conflict: AAJ says Aug 1962; a mirror says May–July 1963) | allaboutjazz (snippet) | Roulette | The Explosive Side of Sarah Vaughan | | Vocal |
| Not dated: Barbara Lea (1957), Ruth Price (1961), Tony Bennett (1964), Joe Pass (1967), Mel Tormé (1995) | | not found | | | | | |

Dated candidates: 7 (fewer than 8: Lea, Price, Bennett, Pass, Tormé and Vaughan have no readable session date; Evans counted three times for three distinct sessions).

### 658 Ja-Da
Dates found for the two 1918 candidates (DAHR via search snippets; DAHR itself returned 403): Arthur Fields on Edison (cat. 6438) between 1918-11-01 and 11-04, Arthur Fields on Victor B-22422 (take 2, Victor 18522) 1918-11-15, and the New Orleans Jazz Band (the Original New Orleans Jazz Band; OKeh 478) ca. Nov 1918. The "first" is therefore probably Fields (Edison) or the New Orleans Jazz Band, unresolved; no change to the catalog's earliest-known year (1918).

| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Arthur Fields (Edison) (**first?**) | | 1918-11 (between Nov 1 and Nov 4; snippet) | DAHR (snippet) | Edison 6438 | | | Vocal/novelty |
| Original New Orleans Jazz Band (as New Orleans Jazz Band) (**first?**) | | 1918-11 (ca.) | DAHR OKeh 478 (snippet); 20sjazz | OKeh 478 / 1155-B | | | Early jazz |
| Arthur Fields (Victor) | Josef Pasternack, conductor | 1918-11-15 (Camden NJ) | DAHR matrix B-22422 (snippet) | Victor 18522 | | | Vocal |
| Tommy Ladnier's Orchestra (Tommy Ladnier–Sidney Bechet) | Tommy Ladnier trumpet, Sidney Bechet clarinet/soprano sax, Mezz Mezzrow, Cliff Jackson piano, Teddy Bunn guitar, Elmer James bass, Manzie Johnson drums (search summary of DAHR/earlyjas) | 1938-11-28 (New York) | DAHR matrix BS-030318 (snippet); several sources agree | Bluebird B-10086 | The Complete Sidney Bechet / Ladnier compilations | | Trad/swing |
| Bunk Johnson | Don Ewell piano (first documented Ewell session with Bunk is 1946; 1945 date unconfirmed) | 1945 (unconfirmed) | Wikipedia | | | | Trad |
| Marian McPartland Trio | Marian McPartland piano, Bill Crow bass, Joe Morello drums | 1954 (Sept–Dec per a Wikipedia mirror; no per-track date) | Wikipedia mirror, Marian McPartland at the Hickory House (snippet) | Capitol T574, April 1955 | At the Hickory House | | Mainstream |
| Ray Brown Trio | Ray Brown bass, Gene Harris piano, Jeff Hamilton drums | 1991-08-04 (Coast Recorders, San Francisco) | Berklee library catalog; radioswissjazz (snippet; agree) | Concord Jazz, 1992 | 3 Dimensional | | Mainstream |
| Not dated: Bob Crosby (1940, exact date uncertain), Eddie Condon, Oscar Peterson, Erroll Garner, Pete Fountain, Al Hirt, Bud Freeman | | not found | | | | | |

Dated candidates: 6 (fewer than 8: Crosby, Condon, Peterson, Garner, Fountain, Hirt, Freeman versions had no readable session dates; the 1918 dates are snippet-level).

### 659 No More
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Billie Holiday (**first**) | Camarata orch.; Russ Case, Dave Bowman, Carl Kress, Haig Stephens, Johnny Blowers et al. | 1944-10-04 | Wikipedia https://en.wikipedia.org/wiki/No_More_(1944_song) | Decca | The Complete Decca Recordings | | Vocal jazz |
| Dinah Washington (Dinah Jams) | Dinah Washington vocal, Clifford Brown, Maynard Ferguson, Clark Terry trumpets, Herb Geller alto sax, Harold Land tenor sax, Richie Powell and Junior Mance piano, George Morrow and Keter Betts bass, Max Roach drums (album-wide) | 1954-08-15 (Los Angeles; some sources say Aug 14) | Wikipedia, Dinah Jams https://en.wikipedia.org/wiki/Dinah_Jams | EmArcy, Feb 1955 | Dinah Jams | 3:17 | Vocal/jam session |
| Abbey Lincoln | Benny Carter arr. (per one source) | 1956 (album sessions Nov 5–6, plus six extra tracks from July 1956 on the 1993 reissue; per-track date not found) | Wikipedia, Abbey Lincoln's Affair (search snippet) | Liberty LRP 3025, 1957 | Abbey Lincoln's Affair... A Story of a Girl in Love | | Vocal |
| June Christy | Pete Rugolo arr./cond., Don Fagerquist trumpet, Frank Rosolino trombone, Bud Shank alto sax/flute, Bob Cooper tenor sax, Larry Bunker vibes, Howard Roberts guitar, Benny Aronov piano, Red Mitchell bass, Shelly Manne drums (album-wide) | 1957-01 (3, 15 and 21; no per-track date) | Wikipedia, Fair and Warmer! https://en.wikipedia.org/wiki/Fair_and_Warmer! | Capitol | Fair and Warmer! | 3:00 | Cool/vocal |
| Kenny Burrell | Kenny Burrell guitar, Tommy Flanagan piano, Major Holley bass, Eddie Locke drums, Ray Barretto congas (Coleman Hawkins is not on this track) | 1962-09-14 (Van Gelder Studio) | Wikipedia, Bluesy Burrell https://en.wikipedia.org/wiki/Bluesy_Burrell | Moodsville MV 29, Jan 1963 | Bluesy Burrell | 1:50 | Hard bop/blues |
| Irene Kral | Irene Kral vocal, Junior Mance piano, Bob Cranshaw bass, Mickey Roker drums | 1963-06 (17–18, World Pacific Studios, Los Angeles) | AllMusic via search snippet (Better Than Anything) | Ava | Better Than Anything | | Vocal jazz |
| Not dated: Carmen McRae (Alive!, 1965), Jeri Southern (1957), Lorez Alexandria (1964), Abbey Lincoln (Abbey Sings Billie, 1989) | | not found | | | | | |

Dated candidates: 6 (fewer than 8: McRae, Southern, Alexandria and the later Lincoln session found no readable dates; Lincoln's 1956 sessions are two dates for different tracks).

### 660 You Turned the Tables on Me
| Performer | Personnel | Session | Source | Release | Album | Length | Style |
|---|---|---|---|---|---|---|---|
| Benny Goodman Orch. (**first**) | Helen Ward, vocal | 1936-08-13 | Wikipedia https://en.wikipedia.org/wiki/You_Turned_the_Tables_on_Me (page read) | Victor 25391 | | 2:46 | Swing |
| Teddy Wilson and His Orchestra | Teddy Wilson piano, Helen Ward and Red Harper vocals (per discography listing) | 1936-08-24 | discography listing via search (snippet; two track listings agree) | Brunswick | Classic Brunswick & Columbia Teddy Wilson Sessions 1934-1942 | | Swing |
| Bobby Hackett (instrumental) | | 1955-05-11 | recording database via search snippet | | | 2:28 | Mainstream |
| Benny Goodman and His Orchestra (for The Benny Goodman Story; Wikipedia says with Martha Tilton) | | 1955-08 (Universal-International studios, Hollywood) | DAHR Decca matrix 89023 (snippet) | Decca | The Benny Goodman Story Vol. 1 | 2:56 | Swing |
| Sarah Vaughan with the Count Basie Orchestra | Thad Jones arr.; Sonny Cohn, Joe Newman, Snooky Young trumpets, Al Grey trombone, Marshal Royal, Frank Wess, Frank Foster, Billy Mitchell, Charlie Fowlkes reeds, Freddie Green guitar, Eddie Jones bass, Sonny Payne drums, Kirk Stuart piano (album-wide; Basie himself does not play) | 1960-07-19 or 1961-01 (10–13), Capitol Studios NYC; Wikipedia gives only the two album sessions, not per-track. One discography says 1960-10-08 (unconfirmed) | Wikipedia, Count Basie/Sarah Vaughan https://en.wikipedia.org/wiki/Count_Basie/Sarah_Vaughan | Roulette, 1961 | Count Basie/Sarah Vaughan | 3:24 | Vocal/big band |
| Not dated: Louis Armstrong (1957 per one site; on Verve albums, per-track date not found), Billie Holiday (no recording found), Stan Kenton (live, undated), Tony Coe and Warren Vaché | | not found | | | | | |

Dated candidates: 4 firm plus the Vaughan/Basie range (fewer than 8: Armstrong, Holiday, Kenton, Coe/Vaché versions had no readable session date; Wikipedia's article lists only three recordings).


## Spotify matching

Matched on 2026-11-18 with one `tracks:search` query per dated candidate (124 lines, one call, no rate limit hit; one network timeout was retried by the script). Each track was matched by credited artist, album and length. No spotifyId was typed by hand.

### First-recording decisions
- #644 Shoe Shine Boy: changed to Louis Armstrong and His Orchestra, Decca matrix 60250-A, issued on Decca 672, 1935-12 (earliest-known). DAHR (https://adp.library.ucsb.edu/index.php/matrix/refer/2000288363 and its date page 1935-12-19) gives December 19, 1935; Mosaic and the dippermouth text say December 18, so only the month is stored. The earlier note “Decca 572” is a typo: the DAHR matrix page, the Mosaic discography and a library record all give Decca 672 (the dippermouth blog printed 572). The record was issued at the time. It predates Ellington/Anderson (Brunswick 7710, July 1936) and Jones-Smith (1936). The tune’s `year` was changed from 1936 to 1935. On Spotify (The Decca Singles 1935-1946, 3:16).
- #653 'Tain't Nobody's Business: kept Anna Meyers with the Original Memphis Five, 1922-10-19 (Pathé Actuelle; Wikipedia). Both Alberta Hunter (Wikipedia’s February 1923 is a release date; her session date is not known) and Bessie Smith are later than 1922-10-19 (Sara Martin’s OKeh 8043 is also dated December 1922). Bessie Smith’s issued take of matrix 80862 is dated 1923-04-26 on DAHR’s Columbia A3898 record page, while DAHR’s artist page lists 1923-02-15, and the ny1920.com page says all four takes of February 15 were rejected; 1923-04-26 is therefore stored as her session date and she is an ordinary recording, not the first. The Meyers side is not on Spotify (no hit).
- #655 Peg O' My Heart: kept Charles W. Harrison, Victor 17412 (matrix B-13628), 1913-07-24. The “Trinity Choir, July 17” side is not confirmed: DAHR’s July 17, 1913 list shows Trinity Choir matrices B-13599 to B-13601 (Calvary, The precious name, Happy day), none of them “Peg o' My Heart”. Not on Spotify (no hit).
- Other first recordings unchanged. On Spotify: #641 Whiteman (7:29, compilation), #642 Miranda (2:55, moderate), #643 Ballard cast album, #644 Armstrong, #645 not found, #646 not found, #647 Monk Trio 1952, #648 King Oliver, #650 not found (Austin is the catalogue’s first; Lou Gold not on Spotify), #652 Miles Davis 1953, #656 Brubeck, #657 Clayton, #659 Holiday, #660 Goodman. #649 Schumann-Heink, #651 Seagle, #654 Duke Jordan (“Minor Escamp”), #658 (Fields/ONOJB order unresolved; ONOJB is on Spotify as an ordinary version) not matched.

### Per tune (matched / left out)
- 641 (7): Whiteman 1932 (King of Jazz Vol. 13, 7:29), Kelly (It’s All Right!, 4:29), Heath (On the Trail, 5:07), Scott (Girl Talk, 3:44), Peterson 1971 (Great Connection remaster, 5:48), Peterson in Russia (5:10), Terry (The Hymn, 7:27). Left out: Anita O’Day (no session date).
- 642 (3): Miranda (Recordings 1935-1941 compilation, 2:55, moderate), Thornhill 1948 (2:05), Getz/Byrd (Jazz Samba, “Bahia”, 6:38). Left out: Barroso 1939 (no source URL), Jamal (undated).
- 643 (4): Ballard cast album (3:37, 1954 release year used with dateIsRelease), Green (7:44), Streisand (3:49), Horn (4:54). Left out: Ernestine Anderson, Hank Jones (undated).
- 644 (5): Armstrong (3:16), Ellington/Anderson (Raisin’ the Rent, 3:13), Jones-Smith 78 version (Columbia/Okeh/Vocalion set, 2:59), Basie KC7 (4:04), Braff/Sutton (R&r, 3:39). Left out: Jo Jones 1955 (the only hit, The Essential, runs 5:55 against the album’s 5:53 and 5:18, so unverified), Armstrong live 1949 (no hit).
- 645 (6): Tatum/Carter/Bellson (6:13), Webster (Music for Loving, 3:17 take), Fitzgerald/Armstrong (4:18), Hawkins 1961 (4:36), O’Day/Tjader (2:25), Ammons (5:17). Left out: Casa Loma 1933 (six compilations of 2:56 to 3:15 cannot be told apart), Hawkins 1944 (unconfirmed).
- 646 (4): Jamal live (4:13; Spotify’s title says 1961, the Wikipedia album article says 1962), Horn (3:14), Vaughan (3:43), Ellington 1964 (Reprise Studio Recordings, 3:43, moderate). Left out: Crosby (two different 3:11 and 2:51 tracks on rarities albums, unclear), Sinatra (1960, 1961 and 1963 versions cannot be told apart), Bennett (date from an uncited blog), Evans 1976 (no hit).
- 647 (2): Monk Trio (RVG remaster, 2:47), Monk/Coltrane (6:39). Left out: Schlippenbach (two sessions, 2003 and 2004, no per-track date).
- 648 (5): King Oliver 1928 (Dixie Syncopators chronology, 3:04, moderate), Armstrong Hot Five (Complete Vol. 3, 3:18), Morton 1939 (New Orleans Jazzmen, 3:05), Armstrong live Chicago 1956 (4:17), Severinsen (6:53; date from one database entry). Left out: Waters (provenance of the compilations unclear), King Oliver 1929 (two takes of 3:36 and 3:32), Armstrong 1939 (only 1928 tracks), Barnet (1934 and 1944 versions cannot be told apart), Milan 1955 (no hit).
- 649 (4): Crosby 1941 (single version on When Irish Eyes Are Smiling, 3:14, moderate), Hibbler (3:10), Webster (3:37), Ferguson (3:52). Left out: Schumann-Heink (credited with another accompanist, unclear), Glenn Miller (only “Members of the Glenn Miller Orchestra” tracks), Krall (the Spotify track credits the Chieftains and a gospel choir, not Krall), Garland (year only).
- 650 (4): Austin (2:34), Sy Oliver (title shows 05-15-50, 3:13), Carter (3:38), Smith (3:33). Left out: Lou Gold and Pettis (no hit), Bernie (several 2:34 to 2:40 tracks, plus a 1928 remake), Beatles (not jazz).
- 651 (1): Lloyd (6:25). Left out: Seagle (no hit), Anderson, Robeson, Dorsey and Deep River Boys (the compilations cannot be tied to the cited sessions).
- 652 (7): Davis 1953 (Blue Haze, 3:53), Davis Quintet (Cookin’, 13:02), Rollins (5:44), McLean (5:33), Roach (5:21), Stitt (4:05), Montgomery (4:28). Left out: Grant Green (the session date has no citable source URL).
- 653 (2): Bessie Smith (3:26, the issued take; moderate because the albums are budget compilations), Holiday 1949 (Decca Singles Vol. 2, 3:20). Left out: Meyers (no hit), Martin (budget “Original Mix” track), Waller (only “Fats Jazz Band”), Witherspoon (hits are 1960s Wilbur de Paris tracks), Barber (the 3:19 tracks are from the 1962 At the Jazz Band Ball, while the 1959 date belongs to Back in the Old Days), Rushing (compilation).
- 654 (6): Brown/Roach (expanded edition, 7:50), Hawes (7:06), Poll Winners (3:27), Gillespie (Birks Works, 4:13; April 7 and 8, 1957), Getz (8:27), Winchester/Lewis (3:27). Left out: Duke Jordan 1954 (Minor Escamp; only later Jordan versions found).
- 655 (4): Miller (2:33), Berigan (title shows 11-28-39, 2:56), Young/Cole/Rich (4:07), Hines (7:23). Left out: Harrison, Burr (compilations of 3:31 to 3:34 with no clear session).
- 656 (2): Brubeck (Time Out, 5:24), Benson (5:37). Left out: McRae (only 2:14 to 2:17 single versions, not the live set), Carnegie Hall 1963 (no matching track).
- 657 (6): Clayton (3:57), Dorham (5:41), Getz (4:11), Evans 1977 (5:04), Evans 1978 (4:35), Mehldau (7:36). Left out: Evans 1976 Quintessence (the only hit is a 7:29 quintet credit, not the trio bonus track), Vaughan (undated).
- 658 (4): ONOJB (3:02, moderate), Ladnier/Bechet (2:53), McPartland (3:06), Ray Brown (4:27). Left out: Fields Edison and Victor (compilations of 2:43 and 2:48 cannot be assigned), Bunk Johnson (unconfirmed).
- 659 (6): Holiday (Decca Singles Vol. 1, 2:48), Washington (Dinah Jams live, 3:22 against 3:17 in the notes, moderate), Lincoln (3:16), Christy (3:02), Burrell (1:51), Kral (3:12). Left out: none besides undated candidates.
- 660 (2): Goodman/Ward (The Birth of Swing, 2:51, moderate), Wilson (title shows 08-24-36, 2:55). Left out: Hackett (no citable source URL), Goodman 1955 (Martha Tilton track, no source URL for the date), Vaughan/Basie (the date is either 1960 or 1961).

Verify exceptions needed: `baia--miranda-1938` (Portuguese title “Na Baixa do Sapateiro”), `baia--getz-byrd-1962` (Spotify title “Bahia”), `aint-she-sweet--carter-1958` (Spotify’s album date 1957-06-11 is the first Jazz Giant session; the album came out in 1958), `taint-nobodys-business-if-i-do--bessie-smith-1923` (spelled “T'ain't”), and the four Ja-Da recordings (`ja-da--onoj-1918`, `ja-da--ladnier-bechet-1938`, `ja-da--mcpartland-1954`, `ja-da--brown-trio-1991`: the two-letter words of “Ja-Da” are not compared by verify).

## Doubts pass (Nov 2026)

#652 Tune Up keeps Miles Davis Quintet's medley track "Tune Up / When Lights Are Low" (6rJ1SneeD09ovx3sBVlTxB, 13:02); #349 gave it up. The note says it is used for this tune only. Tune Up has six other recordings, so no further query is needed.
