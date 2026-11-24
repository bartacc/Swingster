# Research notes: first recordings and recording dates (#251–#260)

How Swingster decided which recording was the **first** for each tune in this batch, and where the
dates in [`src/data/songs-251-260.ts`](../src/data/songs-251-260.ts) come from. Written November 2026.

**Status:** Spotify matching done on 2026-11-13 (36 recordings; QUOTA_EXCEEDED stopped the search after 47 of
90 query lines) and finished on 2026-11-14 with the remaining 45 lines (31 more recordings, 67 in all). See
[Spotify matching](#spotify-matching).

## Method

| Source | Used for | Notes |
|---|---|---|
| JazzStandards.com page text (local dump) | History, facts, recommendations, "Listen and Compare" | Rarely has exact session dates. |
| ClassicJazzStandards.com (CJS) | Dated lists | Only *Dancing in the Dark* has a page in this batch. |
| Wikipedia song/album articles | First-recording and session dates | |
| UCSB DAHR (via search snippets; direct fetch 403) | 78rpm dates | |
| Other (Dippermouth blog, thejazztome.info, musicfactsdb) | A few cross-checks | Named where used. |

Labels: `documented` = a source explicitly says first; `earliest-known` = earliest dated recording found.
Dates are session dates, never release dates. Where only an album/release year is known, the table says so.

Extended research (November 2026): second round for the Pending Spotify match tables, aiming at 8-12 dated versions per tune. Sources read: jazzdisco.org label discographies (Pacific Jazz 1952-54, Verve 1952/1955/1964, Mercury 1958, Dial 1943-51, Prestige 1933-40; Fantasy 1955-56 and 1973-74 only via search snippets), Wikipedia song and album articles (Standard Coltrane, Mal/2, Helen Merrill, That's Him!, A Swingin' Affair, Trav'lin' Light, Solo Monk, Further Definitions, Diz and Getz, Invitation, Giant Steps, Tiger Rag, Crazy Rhythm, Confessin', It's the Talk of the Town), musicfactsdb, Radio Swiss Jazz database, and web-search result summaries for album pages (Jazz Music Archives, AllMusic, library catalogues), flagged "via search" or "snippet" where the page itself was not read. UCSB DAHR answered 403 on direct fetches (and two of its alternate hostnames did not resolve), so DAHR dates here come from search snippets only. No other site answered 429 or 403. Rule used: a year alone counts as a dated row, and "released YYYY" is used only where the original issue is known; JazzStandards.com album years that could be reissue years were left as "date unconfirmed" unless another source showed the original date. Where sources disagree the row gives only what they share and names the conflict.

## Per-song findings

### 251. Lullaby of the Leaves — `earliest-known`
- **Earliest:** Carl Snyder Orchestra, **1932-06-14**, Victor BSHQ-73001 ([DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/2000249870)).
- A collector site lists Roy Fox and His Band, London, 1932-06-10 (Decca F-3029): earlier but not DAHR-verified.
- JazzStandards.com (quoting Hischak): introduced on radio by Freddie Berrens; records by Ben Selvin and Connee Boswell soon after; George Olsen's hit (10 weeks charted, 2 at #1). No dates found for these.
- Mary Lou Williams 1944 and Mulligan Quartet 1952 are the jazz landmarks; session dates not found.

### 252. Invitation — `earliest-known`
- **Earliest:** Les Brown (Jo Ann Greer), **1953**, Coral 61047 (Wikipedia list; year only). Then George Wallington 1953, Cal Tjader *Latin Kick* 1956.
- Melody from the 1950 film *A Life of Her Own*; reused in the 1952 film *Invitation*. Wikipedia says the earliest dated entries are 1953.
- Coltrane: 1958-07-11 at Van Gelder Studio per musicfactsdb (search snippet); released 1962 on *Standard Coltrane*.

### 253. Don't Explain — `earliest-known`
- **Earliest:** Billie Holiday, **1944-11-08**, New York, Decca session (strings, Toots Camarata). JazzStandards.com and Wikipedia agree. Second session 1945-08-14 (Bob Haggart orchestra), issued Decca 23565 in 1946.
- JazzStandards.com says some accounts of a 1939 Decca recording are wrong (she signed to Decca in August 1944). No source says "first" outright.

### 254. Giant Steps — `earliest-known`
- **Earliest:** Coltrane with Cedar Walton / Paul Chambers / Lex Humphries, **1959-03-26** (Wikipedia; shelved). JazzStandards.com says "April 1959": a disagreement, flagged in the note.
- **Released version:** 1959-05-05, Tommy Flanagan / Paul Chambers / Art Taylor, Atlantic Studios, New York (Wikipedia). Album released early 1960.

### 255. It's the Talk of the Town — `earliest-known`
- **Earliest:** Glen Gray and the Casa Loma Orchestra (Kenny Sargent), **1933** (session date not found; Brunswick release September 1933 per a 78rpm listing). Wikipedia mirror: "first recorded and popularized by" them; not stated in a source we fully read, so kept `earliest-known`.
- Fletcher Henderson (Columbia W265136, Hawkins), Connee Boswell and Annette Hanshaw also 1933; dates not found.
- Bing Crosby recorded it 1945-08-29 with Jimmy Dorsey (Wikipedia), not 1933 as JazzStandards.com's text might suggest.

### 256. Flying Home — `documented`
- **First:** Benny Goodman Sextet with Charlie Christian and Lionel Hampton, **1939-10**. JazzStandards.com: "The first recording ... was made in October 1939 by the Benny Goodman Sextet."
- **Date conflict:** discography listings and a DownBeat piece give 1939-10-02 (same session as *Rose Room* and *Star Dust*); Wikipedia says 1939-11-06. Month kept (October, per JazzStandards.com); verify on DAHR/Columbia before using a day.
- Hampton / Illinois Jacquet, Decca 18394, **1942-05-26** (discography entry, New York; allaboutjazz). Charlie Barnet 1940-05-08 (Wikipedia).
- JazzStandards.com says Ella Fitzgerald recorded it in 1945; Wikipedia doesn't list it; session date not found.

### 257. Dancing in the Dark — `earliest-known`
- **Earliest in CJS:** Fred Waring's Pennsylvanians, **1931-05-18**. CJS does not call it first.
- Then Ben Selvin 1931-06-01, Jacques Renard 1931-06-03, Bing Crosby 1931-08-19. Artie Shaw 1941-01-23, Charlie Parker with strings 1950-07-05, Cannonball Adderley 1958-03-09, etc. (all from CJS).
- JazzStandards.com says Arthur Schwartz himself recorded it in 1941 (no date).

### 258. I'm Confessin' That I Love You — `earliest-known`
- **Earliest (changed 2026-11-14):** Fats Waller's Buddies, "Lookin' for Another Sweetie", **1929-12-18**, Victor, New York (DAHR matrix BVE-57926 https://adp.library.ucsb.edu/index.php/matrix/refer/800028754, search snippet; MusicFactsDB https://musicfactsdb.com/Recording/Index/11522616 gives take 57926-1 and first release February 1930; 45worlds lists it as Victor V-38110). The Wikipedia *Confessin'* article (read 2026-11-14) says the song "was first produced, with different lyrics, as 'Lookin' For Another Sweetie'", credited to Chris Smith and Sterling Grant, and was "reborn" in 1930 as "Confessin'". Under the user's rule for earlier recordings issued under another title, this becomes the first recording. Caveats: the claim that it is the same melody rests on Wikipedia, and the composer credits differ. The song's `year` stays 1930 (the year of "Confessin'" as such). The Waller side was not searched on Spotify.
- **Earliest "Confessin'":** Rudy Vallée and His Connecticut Yankees, **1930-07** (search snippet from a discography gave 07-14; Guy Lombardo 07-22; page not read so only the month is kept). Chester Gaylord and Seger Ellis 1930, undated.
- Armstrong: **1930-08-19**, Los Angeles, OKeh 41448 ([Dippermouth](https://dippermouth.blogspot.com/2010/08/80-years-of-confessin-part-1-original.html)). That blog calls it Armstrong's first, not the song's. JazzStandards.com calls the band "Les Hite"; the discography/blog say Sebastian New Cotton Club Orchestra (same session, band label differs).
- Dating conflicts for Wild Bill Davison (JS text: 1945; "original recording 1944") and Lester Young Aladdin (text: 1947; listing: 1946).

### 259. Tiger Rag — `documented`
- **First:** Original Dixieland Jass Band, **1917-08-17**, Aeolian-Vocalion (Wikipedia, confirmed by several search results). JazzStandards.com: "first recorded and copyrighted it in 1917"; the hit remake was Victor, **1918-03-25**.
- Authorship disputed (Morton, De Droit, Lopez, Baquet, Jack Carey band); see Wikipedia.

### 260. Crazy Rhythm — `earliest-known`
- **Earliest:** Roger Wolfe Kahn and His Orchestra (Franklyn Baur), **1928-04-12**, Victor, New York (JazzStandards.com gives the day; Wikipedia says April 1928). Not stated as "first".
- Hawkins / Carter / Reinhardt: **1937-04-28**, Paris (Phil Schaap essay, search results), first release on Swing 1.

## Pending Spotify match

Columns: Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style. Blank = not found. **First** marks the first/earliest recording.

### 251. Lullaby of the Leaves
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| Carl Snyder Orchestra (**first**) | | 1932-06-14 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000249870 | Victor | | ~3:00 | Dance band |
| Al Bowlly | | 1932-33 (partial: date not confirmed) | JS sample only | | The One and Only Al Bowlly | ~3:00 | Dance band vocal |
| Mary Lou Williams | | 1944 (session date not found; date unconfirmed) | JS | | Classics 814 | ~3:00 | Swing small group |
| Benny Goodman Sextet | Benny Goodman cl, Terry Gibbs vib, Teddy Wilson p, Bob Carter b, Charlie Smith d | 1950-11-24 | Radio Swiss Jazz music database https://www.radioswissjazz.ch/en/music-database/title/101747912534aa77eb6773c5deb7d0dac7ffa (Wikipedia song article gives only "1951": conflict, so day from one source only) | Columbia/CBS (original issue not confirmed) | CBS Jazz Masterpieces, Vol. 1 (1986 compilation) | | Swing |
| Gerry Mulligan Quartet | Chet Baker tp, Gerry Mulligan bar sax, Bob Whitlock b, Chico Hamilton d | 1952-08-16 | jazzdisco.org Pacific Jazz 1952-1954 https://www.jazzdisco.org/pacific-jazz-records/discography-1952-1954 (Phil Turetsky's house, LA, matrix PJ-209-1); WBGO book excerpt https://www.wbgo.org/music/2023-06-05/book-excerpt-the-birth-of-gerry-mulligans-pianoless-quartet agrees. Conflict: one blog (blp1553) and the Wikipedia album article's range list Oct 15/16 1952 for other sessions | Pacific Jazz 601 single (fall 1952) | The Original Quartet With Chet Baker | | Cool/West Coast |
| Anita O'Day | Ralph Burns orch. | 1952-01-22 | jazzdisco.org Verve 1952 https://jazzdisco.org/verve-records/discography-1952 and Presto Classical listing (both New York, Jan 22 1952) | Clef MGC-130 (Anita O'Day Collates, 1953) | Anita O'Day Collates / The Complete Anita O'Day Verve-Clef Sessions | | Vocal jazz |
| Tal Farlow Quartet | Claude Williamson p, Tal Farlow g, Red Mitchell b, Stan Levey d | 1955-04-25 (Los Angeles) | jazzdisco.org Verve 1955 https://www.jazzdisco.org/verve-records/discography-1955/ (take 2318-2) | Norgran MGN-1033 / MGN-1047 | (album title not confirmed; Norgran MGN-1033/1047 issues) | | Guitar bop |
| Mat Mathews Quintet | Herbie Mann fl, Percy Heath b, Kenny Clarke d | 1954-01-25 (snippet; DAHR search result, page not readable) | DAHR Decca matrix 85766 https://adp.library.ucsb.edu/index.php/matrix/refer/2000313983 | Brunswick BL-54013 | | | Cool/bop |
| Illinois Jacquet | Roy Eldridge tp, Herb Ellis g, Jimmy Jones p, Ray Brown b, Jo Jones d | 1956-10-16 | musicfactsdb https://musicfactsdb.com/Recording/Index/15107319 (Radio Recorders) | Verve, Swing's the Thing (1957) | Swing's the Thing | 5:49 | Swing/mainstream |
| Billy Eckstine | Pete Rugolo Orch.; Pete Candoli, Don Fagerquist tp, Bud Shank as, Gerald Wiggins p, Red Callender b, Larry Bunker d | 1958-01-02 | jazzdisco.org Mercury 1958 https://jazzdisco.org/mercury-records/discography-1958 (matrix 16673); track on album per https://en.wikipedia.org/wiki/Imagination_(Billy_Eckstine_album). Another listing splits the album over 1957-12-22 and 1958-01-02, but puts only other tracks on Dec 22 | EmArcy MG-36129 (1958) | Billy Eckstine's Imagination | | Vocal |
| Ella Fitzgerald | Frank DeVol orch., Zoot Sims ts | 1964-03-03 | jazzdisco.org Verve 1964 https://www.jazzdisco.org/verve-records/discography-1964 (NYC, matrix 64VK285); Wikipedia album article gives sessions March 3-4 and April 7, 1964 | Verve V6-4064 (1964) | Hello, Dolly! | | Vocal |
| Lennie Tristano (solo piano, live) | | 1965-10-31 | Tivoli Gardens Concert Hall, Copenhagen; audaud.com review https://www.audaud.com/2007/09/lennie-tristano-solo-piano-the-copenhagen-concert-1965/ and jazzmusicarchives https://jazzmusicarchives.com/album/lennie-tristano/concert-in-copenhagen(live) (via search) | Jazz Records JR-12CD (1997) | Concert in Copenhagen | 3:07 (one listing 3:08) | Cool/avant |
| Lucky Thompson / Dave Pochonet; Bobby Jaspar | | session dates not found (date unconfirmed) | JS samples | | Jazz In Paris albums | | Hard bop era |
| The Ventures | | released 1961 (JS/Wikipedia year; original issue not confirmed, date unconfirmed) | JS, Wikipedia | | | ~2:30 | Surf rock |


### 252. Invitation
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| Les Brown (Jo Ann Greer) (**first**) | | 1953 (year only) | Wikipedia https://en.wikipedia.org/wiki/Invitation_(song) | Coral 61047 | | ~3:00 | Big band vocal |
| Cal Tjader Sextet | Brew Moore ts (not on every track), Cal Tjader vib, Manuel Duran, Carlos Duran, Luis Miranda, Bayardo Velarde (jazzdisco) | 1956 (conflict: jazzdisco Fantasy 1955-1956 https://jazzdisco.org/fantasy-records/discography-1955-1956 says November 1956, Jazz Music Archives says 24-26 May 1956; only the year agrees) | Wikipedia song article, jazzdisco | Fantasy LP 3250, Latin Kick (issued 1958 per jazzdisco; Wikipedia lists the album as 1956) | Latin Kick | | Latin jazz |
| John Coltrane | Wilbur Harden tp/flh, Red Garland p, Paul Chambers b, Jimmy Cobb d | 1958-07-11 | Wikipedia https://en.wikipedia.org/wiki/Standard_Coltrane (Van Gelder Studio, Hackensack) | Prestige PRLP 7243, Standard Coltrane (1962-10-02) | Standard Coltrane / The Stardust Session | 10:22 | Hard bop |
| Art Blakey & the Jazz Messengers | Lee Morgan tp, Curtis Fuller tb, Wayne Shorter ts, Bobby Timmons p, Jymie Merritt b, Art Blakey d | 1961-06-13 / 06-14 | thejazztome.info https://thejazztome.info/art-blakey-impulse-art-blakey-jazz-messengers; Wikipedia album article https://en.wikipedia.org/wiki/Art_Blakey_and_the_Jazz_Messengers_(1961_album) agrees; "Invitation" is listed as track A2 of the 1961 album (Wikipedia's song article says "released 1970", a conflict not resolved) | Impulse! (album released 1961-09-01 per search summary of Wikipedia) | Art Blakey!!!!! Jazz Messengers!!!!! | | Hard bop |
| Milt Jackson Sextet | Kenny Dorham, Virgil Jones tp, Jimmy Heath ts, Tommy Flanagan p, Ron Carter b, Connie Kay d | 1962-08-30 / 10-31 / 11-07 (no per-track date) | Wikipedia album infobox https://en.wikipedia.org/wiki/Invitation_(Milt_Jackson_album); AllMusic, Jazz Music Archives agree (a Wikipedia mirror gave June/July 1962, probably Big Bags dates; ignored) | Riverside RLP 446 (1962 per AllMusic; 1963 per Wikipedia) | Invitation (Riverside) | | Hard bop |
| Sarah Vaughan / Quincy Jones | | 1962 (sources disagree on January vs February; only the year is kept) | All About Jazz, Michael Minn discography https://michaelminn.net/discographies/vaughan/1960s/index.html, Mosaic listing (via search) | Roulette (March 1962 per 45worlds/Wikipedia) | You're Mine You | | Vocal |
| Lucky Thompson | | 1964 (album year, JS/Wikipedia; date unconfirmed) | JS | Prestige | Lucky Strikes | | Bossa/samba |
| Joe Henderson Quintet (live, Lighthouse) | | 1970-09-25 / 26 (Wikipedia: Invitation recorded 1970, Lighthouse Cafe, Hermosa Beach) | Wikipedia https://en.wikipedia.org/wiki/In_Pursuit_of_Blackness (via search; also https://en.wikipedia.org/wiki/If_You%27re_Not_Part_of_the_Solution,_You%27re_Part_of_the_Problem) | Milestone, At the Lighthouse (released 2004) | At the Lighthouse | | Post-bop |
| Joe Henderson | | 1967 (JS album year Tetragon; date unconfirmed, and not verified that Invitation is on it) | JS | Milestone | Tetragon | | Post-bop |
| Bill Evans / Eddie Gomez | Bill Evans p, Eddie Gomez b | 1974-11-07 to 11-10 (Fantasy Studios, Berkeley) | Wikipedia https://en.wikipedia.org/wiki/Intuition_(Bill_Evans_album) (via search; Holy Cross library record agrees) | Fantasy F-9475, Intuition (1975) | Intuition | 6:28 (one listing 6:39) | Piano duo |
| Andy Bey | Peter Washington, Victor Lewis | 1991 (JS; date unconfirmed) | JS | | Tuesdays in Chinatown | | Vocal |
| Patricia Barber | | 2000 (JS; date unconfirmed) | JS | Blue Note | Nightclub | | Contemporary vocal |

### 253. Don't Explain
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| Billie Holiday (**first**) | Toots Camarata orch. (strings) | 1944-11-08 | JS, Wikipedia https://en.wikipedia.org/wiki/Don%27t_Explain_(song) | Decca (1946 single, B-side What Is This Thing Called Love?) | | ~2:53 | Vocal jazz |
| Billie Holiday | Bob Haggart Orch. | 1945-08-14 | JS | Decca 23565 | | | Vocal jazz |
| Helen Merrill | Clifford Brown tp, Danny Bank, Jimmy Jones p, Barry Galbraith g, Milt Hinton b, Osie Johnson d, Quincy Jones arr. | 1954-12-22 / 12-24 (no per-track date), Fine Sound Studios, NYC | Wikipedia https://en.wikipedia.org/wiki/Helen_Merrill_(album) | EmArcy (1955) | Helen Merrill with Clifford Brown | 5:08 | Vocal / hard bop |
| John Coltrane (Mal Waldron All Stars) | Bill Hardman tp, Jackie McLean as, Mal Waldron p, Julian Euell b, Art Taylor d | 1957-04-19 | Wikipedia https://en.wikipedia.org/wiki/Mal/2 (Van Gelder Studio, Hackensack; album sessions April 19 and May 17, this track April 19) | Prestige, Mal/2 (Nov 1957) | Mal/2 | 6:58 | Hard bop |
| Abbey Lincoln | Kenny Dorham tp, Sonny Rollins ts, Wynton Kelly b (on this track), Max Roach d | 1957-10-28 | Wikipedia https://en.wikipedia.org/wiki/That%27s_Him! (Reeves Sound Studios, NYC) | Riverside RLP 12-251, That's Him! (1958) | That's Him! | 6:39 | Vocal / hard bop |
| Charlie Byrd Trio (Ginny Byrd, vocal) | | 1958 (year only; Edgewood Studio, Washington DC) | Jazz Music Archives https://jazzmusicarchives.com/album/charlie-byrd/jazz-at-the-showboat-aka-byrds-word (via search) | Offbeat, Jazz at the Showboat (reissued Riverside 1962 as Byrd's Word!) | Byrd's Word! / Jazz at the Showboat | | Guitar trio / vocal |
| Anita O'Day | Johnny Mandel, Russ Garcia arr.; Ben Webster, Mel Lewis among band | 1961-01-18 / 01-19 (no per-track date), Los Angeles | Wikipedia https://en.wikipedia.org/wiki/Trav%27lin%27_Light_(Anita_O%27Day_album) | Verve (1961) | Trav'lin' Light | 3:12 | Vocal jazz |
| Dexter Gordon | Sonny Clark p, Butch Warren b, Billy Higgins d | 1962-08-29 | Wikipedia https://en.wikipedia.org/wiki/A_Swingin%27_Affair (Van Gelder Studio) | Blue Note BLP 4133, A Swingin' Affair (Oct 1964) | A Swingin' Affair | 6:06 | Hard bop |
| Carmen McRae (live) | Norman Simmons p, Paul Breslin b, Frank Severino d (Wolfgang's listing) | 1965-11 (Village Gate, NYC; Wikipedia gives Nov 3-21, 1965; one listing says December) | Wikipedia https://en.wikipedia.org/wiki/Woman_Talk (via search) | Mainstream 56065/S6065, Woman Talk (1966) | Woman Talk: Live at the Village Gate | ~4:15 (listings vary, 2:45 on one) | Vocal jazz |
| Nina Simone | | released 1966 (Philips, Let It All Out, Feb 1966; session date for this track not found: album sessions March 1964 to Oct 1965) | Wikipedia https://en.wikipedia.org/wiki/Let_It_All_Out (via search) | Philips (1966) | Let It All Out | | Vocal |
| Red Mitchell / Kenny Barron / Ben Riley | | date not found (date unconfirmed) | JS | | Talking | | Mainstream |

### 254. Giant Steps
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| John Coltrane (**first**, shelved) | Cedar Walton, Paul Chambers, Lex Humphries | 1959-03-26 (JS says April) | Wikipedia https://en.wikipedia.org/wiki/Giant_Steps_(composition) | later release | Giant Steps (Deluxe) alt. takes | ~4:00 | Hard bop |
| John Coltrane | Flanagan, Chambers, Taylor | 1959-05-05 | Wikipedia https://en.wikipedia.org/wiki/Giant_Steps_(composition) | Atlantic (1960) | Giant Steps | 4:46 | Hard bop |
| Woody Herman and the Thundering Herd | | 1973-04 (sources: AllMusic Apr 9-12, Jazz Music Archives Apr 9/11/12, jazzdisco Apr 11-12; A&R Studios, NYC; only April 11-12 is common to all) | jazzdisco https://www.jazzdisco.org/fantasy-records/discography-1973-1974 ; AllMusic; https://jazzmusicarchives.com/album/woody-herman/giant-steps (via search) | Fantasy F-9432 (1973) | Giant Steps | | Big band |
| Rahsaan Roland Kirk | | 1975 (year only; Regent Sound Studios, NYC) | Wikipedia https://en.wikipedia.org/wiki/The_Return_of_the_5000_Lb._Man (via search; AllMusic says 1975-1976) | Warner Bros. BS 2918 (1976) | The Return of the 5000 Lb. Man | | Soul jazz |
| Archie Shepp / Max Roach (live, Willisau) | Archie Shepp ts, Max Roach d | 1979-08 (conflict: Aug 30 per Jazz Music Archives and a review, Aug 31 per Wikipedia) | Wikipedia https://en.wikipedia.org/wiki/The_Long_March_(album) ; https://www.jazzmusicarchives.com/album/max-roach/the-long-march-featuring-archie-shepp(live) (via search) | Hat Hut (1980) | The Long March | ~5:35 | Free/post-bop |
| Eddie Harris | | date not found (date unconfirmed) | JS sample | | Eddie Harris Sings the Blues | | Soul jazz/fusion |
| Tommy Flanagan Trio | Tommy Flanagan p, George Mraz b, Al Foster d | 1982-02-17 / 02-18 (Eurosound, NYC) | Wikipedia mirror / jazzmusicarchives https://www.jazzmusicarchives.com/album/tommy-flanagan/giant-steps-in-memory-of-john-coltrane (via search; two sources agree) | Enja 4022, Giant Steps (In Memory of John Coltrane) (1982) | Giant Steps | | Mainstream |
| Meredith d'Ambrosio | Harold Danko, Kevin Eubanks | 1985 (JS album year; date unconfirmed) | JS | | It's Your Dance | | Vocal |
| Gonzalo Rubalcaba | Charlie Haden b, Jack DeJohnette d | 1991-05 (May 12-16 per AllMusic, 12-15 per a Japanese issue; McClear Place, Toronto; only the month is kept) | AllMusic https://www.allmusic.com/album/mw0000676512 (via search) | Blue Note (1991) | The Blessing | | Latin/contemporary |
| John Patitucci | John Patitucci b, Bill Stewart d, Michael Brecker/Chris Potter ts on some tracks | 1998-01-14 / 01-17 (single source: Jazz Music Archives; Sound On Sound, NYC) | https://jazzmusicarchives.com/album/john-patitucci/now (via search) | Concord (1998) | Now | | Contemporary |
| David Murray Octet | | 1999-04-30 / 05-01 (Wikipedia, Point Culture agree; Sound On Sound Studios, NYC) | Wikipedia https://en.wikipedia.org/wiki/Octet_Plays_Trane (via search) | Justin Time JUST 131-2 (2000) | Octet Plays Trane | 13:57 | Free/avant |

### 255. It's the Talk of the Town
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| Glen Gray & Casa Loma Orch. (**first**, partial) | Kenny Sargent | 1933 (year only; session date not found) | JS, Wikipedia https://en.wikipedia.org/wiki/It%27s_the_Talk_of_the_Town | Brunswick (Sept 1933) | | ~3:00 | Dance band |
| Fletcher Henderson and His Orchestra | Red Allen, Russell Smith, Bobby Stark tp; Claude Jones, Dicky Wells tb; Hilton Jefferson, Russell Procope as; Coleman Hawkins ts; Fletcher Henderson p; Bernard Addison g; John Kirby b; Walter Johnson d | 1933-09-22 (NYC) | jazzdisco.org Prestige 1933-1940 https://www.jazzdisco.org/prestige-records/discography-1933-1940/ (matrix 265136-3); DAHR matrix W265136 (search snippet, take date 9/22/1933) agrees | Columbia 2825-D / CB-678 | Blue Rhythm (Naxos) or Fletcher Henderson compilations | ~3:00 | Swing |
| Bing Crosby with Jimmy Dorsey Orch. | | 1945-08-29 | Wikipedia https://en.wikipedia.org/wiki/It%27s_the_Talk_of_the_Town | Decca | | | Vocal pop |
| Roy Eldridge Orchestra | | 1946-09-24 (snippet: DAHR Decca matrix 73690; JS text said 1944, a conflict, so treat as unconfirmed) | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000301907 (search snippet) | Decca | Little Jazz Giant | 2:59 | Swing |
| Dexter Gordon Quartet | Jimmy Bunn p, Red Callender b, Chuck Thompson d | 1947-06-12 (C.P. MacGregor Studios, Los Angeles) | jazzdisco.org Dial 1943-1951 https://jazzdisco.org/dial-records/discography-1943-1951/ (matrix D1086) | Dial 1038 / LP 210 | The Dial Sessions / On Dial | | Bebop |
| Dizzy Gillespie / Stan Getz Sextet | Oscar Peterson p, Herb Ellis g, Ray Brown b, Max Roach d | 1953-12-09 (Radio Recorders, Hollywood; one album track dates from 1954-05-25 NY per library catalogs, not this one) | Wikipedia https://en.wikipedia.org/wiki/Diz_and_Getz (via search); musicfactsdb https://musicfactsdb.com/Recording/Index/11570015 | Norgran 10-inch (1953), then Diz and Getz (Verve 1955) | Diz and Getz | | Bebop/cool |
| Coleman Hawkins / Sir Charles Thompson | Sir Charles Thompson p, Emmett Berry tp, Benny Morton tb, Earl Warren as, Aaron Bell b, Steve Jordan g, Osie Johnson d | 1954 (year only; exact date not found) | jazzmusicarchives https://jazzmusicarchives.com/album/sir-charles-thompson/sir-charles-thompson-and-his-band-featuring-coleman-hawkins (via search) | Vanguard VRS 8009 | Sir Charles Thompson and His Band Featuring Coleman Hawkins (also on For the Ears) | | Mainstream |
| Erroll Garner | | 1955-03-14 (snippet: Microgroove says the Solitaire album comes from the 14 March 1955 session; track-level date not stated) | https://microgroove.jp/mercury/MG20662.shtml (via search) | Mercury MG-20063, Solitaire | Solitaire | | Piano |
| Lester Young / Harry Edison Sextet | Harry Edison tp, Oscar Peterson p, Herb Ellis g, Ray Brown b, Buddy Rich d | 1955-11-01 (Radio Recorders, Los Angeles) | jazzdisco.org Verve 1955 https://www.jazzdisco.org/verve-records/discography-1955/ (take 2538-2) | Verve (The Greatest Names in Jazz PR-2-3, 1962) | The Complete Lester Young Studio Sessions on Verve | 5:42 | Mainstream |
| Milt Buckner | | 1975-77 (title sample; date unconfirmed) | JS sample title | Black & Blue | Green Onions | | Organ |

Notes: the "1958?" Taft Jordan Quintet entry (Mercury MG-20429, The Moods of Taft Jordan) on jazzdisco Mercury 1958 has an uncertain date and was not added. Joe Williams' *A Man Ain't Supposed to Cry* (Wikipedia lists the song; recorded 1957-10) was not confirmed on the album.

### 256. Flying Home
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| Benny Goodman Sextet (**first**) | Charlie Christian, Lionel Hampton, Fletcher Henderson | 1939-10 (partial: Oct 2 vs Nov 6 disputed; a Masters of Jazz tracklist also shows an Oct 6 take, and 78rpm listings for the Rose Room side give Oct 2) | JS, Wikipedia, DownBeat | Columbia | Benny Goodman Sextet feat. Charlie Christian | ~2:45 | Swing |
| Charlie Barnet | | 1940-05-08 | Wikipedia | Bluebird B-10794 | | | Big band |
| Lionel Hampton | Illinois Jacquet, Milt Buckner arr. | 1942-05-26 | allaboutjazz / discography | Decca 18394 | | ~3:00 | Swing/jump |
| Art Tatum Trio | | 1944-05-01 (NYC) | jazzdisco.org Dial 1943-1951 https://jazzdisco.org/dial-records/discography-1943-1951/ (matrix T-3-B-3) | Comet T-3 / Dial 1046 | | | Swing piano |
| Teddy Wilson Sextet | Sid Catlett, Ed Hall, Slam Stewart | 1944 (year, JS; date unconfirmed) | JS | Associated Transcriptions | Complete Associated Transcriptions 1944 | | Swing |
| Ella Fitzgerald | Vic Schoen orch. | 1945-10-04 (New York) | DAHR Decca matrix 73066 https://adp.library.ucsb.edu/index.php/matrix/refer/2000301283 (search snippet) | Decca 23956 | The War Years (1941-1947) / Ella: The Legendary Decca Recordings | ~2:28 | Vocal/scat |
| Lionel Hampton Big Band | Eddie Chamblee ts, Buddy Rich d and others | 1955-08-02 (Los Angeles) | jazzdisco.org Verve 1955 https://www.jazzdisco.org/verve-records/discography-1955/ (take 2393-1/2393-2) | Clef MGC-670 / Clef 89165 | | | Big band |
| Chris Connor | | 1956 (JS) / 1959 single (Wikipedia): conflict, date unconfirmed | partial conflict | Atlantic | | | Vocal |
| Gene Krupa Quartet feat. Charlie Ventura | Charlie Ventura ts, John Bunch p, Nabil Totah b, Gene Krupa d | 1964-01-29 (NYC) | jazzdisco.org Verve 1964 https://www.jazzdisco.org/verve-records/discography-1964 (matrix 64VK253) | Verve V6-8584 (1964) | The Great New Gene Krupa Quartet Featuring Charlie Ventura | | Swing/bop |
| Harry James | | 1965 (Wikipedia year; date unconfirmed) | Wikipedia | MGM | New Versions of Down Beat Favorites | | Big band |
| Stanley Jordan | | date not found (date unconfirmed) | JS sample | | Best of Stanley Jordan | | Contemporary |
| Gary Burton | | 2001 (JS; date unconfirmed) | JS | | | | Contemporary |

### 257. Dancing in the Dark
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| Fred Waring's Pennsylvanians (**first**) | Three Waring Girls | 1931-05-18 | ClassicJazzStandards.com https://www.classicjazzstandards.com/songs/dancing-in-the-dark/ | | | ~3:00 | Dance band |
| Bing Crosby | Victor Young Orch. | 1931-08-19 | ClassicJazzStandards.com https://www.classicjazzstandards.com/songs/dancing-in-the-dark/ | | | | Vocal |
| Artie Shaw | Billy Butterfield | 1941-01-23 | ClassicJazzStandards.com https://www.classicjazzstandards.com/songs/dancing-in-the-dark/ | Bluebird | The Essential Artie Shaw | ~3:20 | Swing |
| Charlie Parker with Strings | Bernie Leighton, Ray Brown, Buddy Rich | 1950-07-05 | ClassicJazzStandards.com https://www.classicjazzstandards.com/songs/dancing-in-the-dark/ | Mercury/Clef | Charlie Parker with Strings: The Master Takes | | Bebop |
| Fred Astaire | Charlie Shavers, Flip Phillips, Oscar Peterson | 1952-12 | ClassicJazzStandards.com https://www.classicjazzstandards.com/songs/dancing-in-the-dark/ | Verve | Steppin' Out: Astaire Sings | | Vocal |
| Sarah Vaughan | Jimmy Jones, Richard Davis, Roy Haynes | 1957-08-08 | ClassicJazzStandards.com https://www.classicjazzstandards.com/songs/dancing-in-the-dark/ | | Sarah Vaughan Sings Broadway | | Vocal |
| Cannonball Adderley | Hank Jones, Sam Jones, Art Blakey | 1958-03-09 | ClassicJazzStandards.com https://www.classicjazzstandards.com/songs/dancing-in-the-dark/ | Blue Note | Somethin' Else | ~4:00 | Hard bop |
| Frank Sinatra | Billy May | 1958-12-22 | ClassicJazzStandards.com https://www.classicjazzstandards.com/songs/dancing-in-the-dark/ | Capitol | Come Dance with Me! | | Vocal |
| Diana Krall | London Symphony, Claus Ogerman | 2001-06-04 | ClassicJazzStandards.com https://www.classicjazzstandards.com/songs/dancing-in-the-dark/ | Verve | The Look of Love | | Contemporary vocal |

### 258. I'm Confessin' That I Love You
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| Rudy Vallée (**earliest found**, partial) | | 1930-07 | search snippet (discography) | | | ~3:00 | Dance band |
| Louis Armstrong & Sebastian New Cotton Club Orch. | Lionel Hampton (dr), per JS | 1930-08-19 | Dippermouth blog https://dippermouth.blogspot.com/2010/08/80-years-of-confessin-part-1-original.html (Wikipedia: "August 1930") | OKeh 41448 | The Essential Louis Armstrong | ~3:15 | Early jazz |
| Django Reinhardt / Quintette du Hot Club de France | Stephane Grappelli vn (one listing), Joseph Reinhardt, Roger Chaput g, Louis Vola b | 1934 (year only: a MusicBrainz-style listing says 1934-12-28 and the first QHCF session was 27/28 Dec 1934, but another catalogue lists September 1934, so only the year is kept) | Wikipedia https://en.wikipedia.org/wiki/Confessin%27 (year 1934); search results | Ultraphone/Decca (not confirmed) | Swing in Paris / Djangology compilations | | Gypsy jazz |
| Benny Goodman Sextet | Charlie Christian | 1940 (JS; day not found; possibly 1940-02-07 World Studios per a Definitive Records listing, not confirmed) | JS | Columbia | Benny Goodman Sextet feat. Charlie Christian | | Swing |
| Lester Young | | 1945-12 (snippet: Jazz Music Archives lists a Dec 1945 Los Angeles Aladdin session with this title; exact day 20 or 22 unclear; JS text gave 1946/47, a conflict) | https://jazzmusicarchives.com/album/lester-young/the-complete-aladdin-recordings(compilation) (via search) | Aladdin | The Complete Aladdin Recordings | | Swing/bop |
| Rex Stewart Quintet | Rex Stewart cnt, Hubert Rostaing as, Django Reinhardt g, Ladislas Czabanyck b, Ted Curry d | 1947-12-10 (Paris) | jazzdisco.org Dial 1943-1951 https://jazzdisco.org/dial-records/discography-1943-1951/ (matrix ST2221-3) | Blue Star (F) 73 / Dial LP 218 | | | Swing/Gypsy jazz |
| Wild Bill Davison / Edmond Hall | Condon group | 1944 or 1945 (JS conflicts; date unconfirmed) | JS | Commodore | The Commodore Master Takes | | Dixieland |
| Lester Young with the Oscar Peterson Trio | Oscar Peterson p, Barney Kessel g, Ray Brown b, J.C. Heard d | 1952-08-04 (NYC) | jazzdisco.org Verve 1952 https://jazzdisco.org/verve-records/discography-1952 (matrix 895-2) | Clef 89100 / Norgran MGN-1005 | The Complete Lester Young Studio Sessions on Verve | | Mainstream |
| Les Paul & Mary Ford | | 1952 (year only; chart year) | JS, Wikipedia | Capitol | | ~2:45 | Pop/guitar |
| Thelonious Monk (solo piano) | | 1964-10-31 / 1965-03-02 (album session range; no per-track date) | Wikipedia https://en.wikipedia.org/wiki/Solo_Monk | Columbia, Solo Monk (June 1965) | Solo Monk | 2:36 (CD bonus take 2:44) | Modern jazz piano |
| Ruby Braff / Ellis Larkins | | date not found (date unconfirmed) | JS sample | | Grand Reunion | | Mainstream |

Note: Wikipedia lists Fats Waller & His Babies, "Lookin' for Another Sweetie", 1929-12-18, as a related earlier recording; it is a different title and was not added as a candidate.

### 259. Tiger Rag
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| Original Dixieland Jass Band (**first**) | | 1917-08-17 | Wikipedia https://en.wikipedia.org/wiki/Tiger_Rag | Aeolian-Vocalion | | ~2:30 | Early jazz |
| Original Dixieland Jass Band (hit) | | 1918-03-25 | JS, Wikipedia https://en.wikipedia.org/wiki/Tiger_Rag | Victor 18472 | | ~2:30 | Early jazz |
| Bix Beiderbecke / Wolverines | | 1924-06-20 (Richmond, Indiana) | Wikipedia https://en.wikipedia.org/wiki/Tiger_Rag | Gennett | | | Early jazz |
| Tommy Dorsey / Eddie Lang | Jimmy Williams (b) | 1928 (day not found; date unconfirmed) | JS | | Volume 1 (Jazz Oracle) | | Early jazz |
| Duke Ellington | | 1929-01-08 (New York) | Wikipedia https://en.wikipedia.org/wiki/Tiger_Rag | | | | Big band |
| Louis Armstrong | | 1930-05-04 (New York) | Wikipedia https://en.wikipedia.org/wiki/Tiger_Rag | OKeh | | | Early jazz |
| Paul Whiteman ("The New Tiger Rag") | | 1930-07-25 (New York) | Wikipedia https://en.wikipedia.org/wiki/Tiger_Rag | | | | Dance band |
| Mills Brothers | | 1931-10-03 (New York) | Wikipedia https://en.wikipedia.org/wiki/Tiger_Rag | | | | Vocal group |
| Art Tatum | | 1933-03-21 (New York) | Wikipedia https://en.wikipedia.org/wiki/Tiger_Rag | | Piano Starts Here (a later live album; check) | ~2:00 | Stride/swing |
| Ray Noble | | 1934 (chart year; date unconfirmed) | JS | | The Hot Sides | | Dance band |
| Django Reinhardt / Hot Club | | 1934-39 (date not found; date unconfirmed) | JS | | The Very Best of 1934-1939 | | Gypsy jazz |
| Jelly Roll Morton | | 1938 (LoC, JS; date unconfirmed) | JS | | Complete Library of Congress Recordings | | Early jazz |
| Benny Goodman with Mel Powell | Mel Powell p | 1945-08-29 (New York) | Wikipedia https://en.wikipedia.org/wiki/Tiger_Rag | | | | Swing |
| Les Paul & Mary Ford | | 1952 (year; Wikipedia: c. 1951 session, 1952 hit) | JS, Wikipedia https://en.wikipedia.org/wiki/Tiger_Rag | Capitol | Best of the Capitol Masters | ~2:10 | Pop/guitar |
| Louis Armstrong (live, Stockholm) | | 1959-01-16 | Wikipedia https://en.wikipedia.org/wiki/Tiger_Rag | Louis Armstrong in Scandinavia Vol. 4 | Louis Armstrong in Scandinavia | | Early jazz/live |
| Nicholas Payton | | 2000-09 / 10 (New York) | Wikipedia https://en.wikipedia.org/wiki/Tiger_Rag | Dear Louis | Dear Louis | | Contemporary jazz |

### 260. Crazy Rhythm
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|---|
| Roger Wolfe Kahn & His Orch. (**first**) | Franklyn Baur | 1928-04-12 | JS; Wikipedia https://en.wikipedia.org/wiki/Crazy_Rhythm ("April 1928") | Victor | | ~3:00 | Dance band |
| Hawkins / Carter / Reinhardt / Ekyan / Combelle | Grappelli, d'Hellemmes, Benford | 1937-04-28 | Phil Schaap essay | Swing 1 | Swing Sessions Vol. 1 | ~3:00 | Swing (Paris) |
| Barney Kessel Quartet | Barney Kessel, Jim Wyble g, Morty Corb b, Shelly Manne d | 1952-07-23 (Los Angeles) | jazzdisco.org Verve 1952 https://jazzdisco.org/verve-records/discography-1952 (matrix 813-8; no release listed there) | not found | | | Guitar jazz |
| Dave Brubeck Quartet (live) | Paul Desmond as, Dave Brubeck p, Ron Crotty b, Joe Dodge d | 1953-12-14 (College of the Pacific, Stockton; search results say this track is on Volume 2, which was issued decades later; whether it was on the original 1954 Fantasy LP is not confirmed) | Wikipedia https://en.wikipedia.org/wiki/Jazz_at_the_College_of_the_Pacific (via search) | Fantasy (Vol. 1 1954); Crazy Rhythm on Vol. 2 | Jazz at the College of the Pacific, Vol. 2 | 6:15 | Cool |
| Stan Getz / Chet Baker Quintet | Chet Baker tp, Stan Getz ts, Russ Freeman p, Carson Smith b, Shelly Manne d | 1954-08-17 (Tiffany Club, Los Angeles, without audience) | jazzdisco.org Pacific Jazz 1952-1954 https://www.jazzdisco.org/pacific-jazz-records/discography-1952-1954 | Pacific Jazz (CD 1997) | Chet Baker and Stan Getz: West Coast Live | | Cool/West Coast |
| Herman's Norwegian Jazz Group (Ragnar Robertsen) | | 1954-10-27 | Wikipedia https://en.wikipedia.org/wiki/Crazy_Rhythm | Odeon GEON 2 (EP) | | | European swing |
| Bud Powell Trio | George Duvivier b, Art Taylor d | 1955-04-25 (Fine Sound, NYC) | jazzdisco.org Verve 1955 https://www.jazzdisco.org/verve-records/discography-1955/ (take 2336-1) | Norgran MGN-1077 | (Verve compilation; album title not confirmed) | | Bebop |
| Tony Bennett | Ralph Sharon arr./p; Chico Hamilton, percussion (one source) | 1957-06-27 (Columbia 30th Street Studio, NYC; Wikipedia mirror and bloggingtonybennett.com via search) | https://en.wikipedia.org/wiki/The_Beat_of_My_Heart | Columbia, The Beat of My Heart (1957) | The Beat of My Heart | | Vocal jazz |
| Hawkins & Benny Carter | Carter, Phil Woods as; Hawkins, Charlie Rouse ts; John Collins g; Dick Katz p; Jimmy Garrison b; Jo Jones d | 1961-11-13 / 11-15 (New York) | Wikipedia https://en.wikipedia.org/wiki/Further_Definitions ; thejazztome.info | Impulse! (1962) | Further Definitions | 3:23 | Mainstream |
| Harry James | | date not found (date unconfirmed) | JS sample | | The Best of the War Years | | Big band |
| Erroll Garner | | date not found (date unconfirmed) | JS sample | | Dancing on the Ceiling (Collection Vol. 2) | | Piano |
| Jay McShann / Ralph Sutton | | date not found (date unconfirmed) | JS sample | | Last of the Whorehouse Piano Players | | Piano |

## Spotify matching

Done in two runs. 2026-11-13: one `tracks:search` batch of 90 lines, ordered so that each tune's first
recording and best-dated versions came first; Spotify answered **QUOTA_EXCEEDED** on line 48. 2026-11-14:
one resume batch with the 45 lines not run (43 + 2 re-searches); all 45 ran, no rate limit. No other re-search
was made. Spotify release dates were never used as recording dates. Result: **67 recordings**.

### Matched

| Tune | Recording | Spotify album | Length | Run |
|---|---|---|---|---|
| 251 | Anita O'Day, 1952-01-22 | The Complete Anita O'Day Verve-Clef Sessions | 3:09 | 11-13 |
| 251 | Gerry Mulligan Quartet, 1952-08-16 | The Original Quartet With Chet Baker | 3:15 | 11-13 |
| 251 | Tal Farlow Quartet, 1955-04-25 (take 2318-2, the only issued take) | The Tal Farlow Album (= Norgran MGN-1047) | 3:48 | 11-14 |
| 251 | Illinois Jacquet, 1956-10-16 | Swing's the Thing (1957) | 5:46 (notes 5:49) | 11-14 |
| 251 | Billy Eckstine / Pete Rugolo, 1958-01-02 | Imagination (1958) | 2:45 | 11-13 |
| 251 | Ella Fitzgerald, 1964-03-03 | Hello Dolly! | 2:54 | 11-13 |
| 252 | Cal Tjader, 1956 | Latin Kick | 4:12 | 11-13 |
| 252 | John Coltrane, 1958-07-11 | Standard Coltrane (RVG Remaster) | 10:22 | 11-13 |
| 252 | Art Blakey & the Jazz Messengers, 1961-06 | !! Impulse!! Art Blakey!! Jazz Messengers!! | 7:28 | 11-13 |
| 252 | Milt Jackson Sextet, 1962 (album sessions Aug-Nov 1962) | Invitation (Riverside) | 3:53 | 11-14 |
| 252 | Sarah Vaughan (Quincy Jones), 1962 | You're Mine You (1997 Remaster) | 2:18 | 11-14 |
| 252 | Joe Henderson Quintet, live Lighthouse, 1970-09 | At The Lighthouse (2004) | 7:33 | 11-14 |
| 252 | Bill Evans / Eddie Gomez, 1974-11 | Intuition | 6:28 | 11-13 |
| 253 | Billie Holiday / Bob Haggart, 1945-08-14 | The Decca Singles Vol. 1: 1945-1949 | 3:24 | 11-13 |
| 253 | Helen Merrill, 1954-12 | Helen Merrill With Clifford Brown & Gil Evans | 5:11 | 11-13 |
| 253 | Mal Waldron (with Coltrane), 1957-04-19 | Mal/2 (1957) | 6:58 | 11-13 |
| 253 | Abbey Lincoln, 1957-10-28 | That's Him (Keepnews Collection) | 6:43 | 11-13 |
| 253 | Charlie Byrd Trio (Ginny Byrd), 1958 | Byrd's Word (Remastered) | 3:29 | 11-14 |
| 253 | Anita O'Day, 1961-01 | Trav'lin' Light | 3:11 | 11-14 |
| 253 | Dexter Gordon, 1962-08-29 | A Swingin' Affair | 6:06 | 11-14 |
| 253 | Carmen McRae, live Village Gate, 1965-11 | Women Talk [sic] | 4:19 | 11-14 |
| 253 | Nina Simone, released 1966 (`dateIsRelease`) | Let It All Out | 4:18 | 11-14 |
| 254 | John Coltrane, 1959-05-05 (master) | Giant Steps (2020 Remaster) | 4:47 | 11-13 |
| 254 | Woody Herman, 1973-04 | Giant Steps (1973) | 3:58 | 11-13 |
| 254 | Rahsaan Roland Kirk, 1975 | The Return Of The 5,000 Lb Man | 6:20 | 11-14 |
| 254 | Tommy Flanagan Trio, 1982-02 | Giant Steps (Enja reissue) | 6:14 | 11-13 |
| 254 | Gonzalo Rubalcaba, 1991-05 | ブレッシング (The Blessing, Japanese issue) | 5:26 | 11-14 |
| 254 | John Patitucci, 1998-01 | Now | 4:28 | 11-14 |
| 254 | David Murray Octet, 1999 (Apr 30 / May 1) | Octet Plays Trane | 14:02 (notes 13:57) | 11-14 |
| 255 | Fletcher Henderson, 1933-09-22 | Complete Jazz Series 1932-1934 (track title "09-22-33") | 3:33 | 11-13 |
| 255 | Roy Eldridge, 1946-09-24 | Complete Jazz Series 1945-1947 (track title "09-24-46") | 3:02 | 11-14 |
| 255 | Dexter Gordon Quartet, 1947-06-12 | The Chase | 3:27 | 11-13 |
| 255 | Dizzy Gillespie / Stan Getz, 1953-12-09 | Diz And Getz | 6:49 | 11-13 |
| 255 | Erroll Garner, 1955-03-14 (snippet) | Solitaire | 6:03 | 11-14 |
| 255 | Lester Young / Harry Edison, 1955-11-01 | Pres & Sweets | 5:39 | 11-13 |
| 256 | Benny Goodman Sextet, 1939-10 (**first**) | The Essential Charlie Christian | 3:12 | 11-13 |
| 256 | Lionel Hampton / Illinois Jacquet, 1942-05-26 | Hamp: The Legendary Decca Recordings | 3:09 | 11-13 |
| 256 | Ella Fitzgerald, 1945-10-04 (DAHR snippet) | Ella: The Legendary Decca Recordings | 2:29 | 11-13 |
| 257 | Fred Waring's Pennsylvanians, 1931-05-18 (**first**) | Fred Waring (1931) | 2:49 | 11-13 |
| 257 | Bing Crosby, 1931-08-19 | Bing: His Legendary Years 1931-1957 ("Single Version") | 2:31 | 11-14 |
| 257 | Artie Shaw, 1941-01-23 | The Essential Artie Shaw | 3:01 | 11-13 |
| 257 | Charlie Parker with Strings, 1950-07-05 | Complete Master Takes | 3:09 | 11-13 |
| 257 | Fred Astaire, 1952-12 | The Astaire Story | 4:46 | 11-14 |
| 257 | Sarah Vaughan, 1957-08-08 | Sarah Vaughan Sings Broadway: Great Songs From Hit Shows | 2:37 | 11-14 |
| 257 | Cannonball Adderley, 1958-03-09 | Somethin' Else (RVG Edition) | 4:07 | 11-13 |
| 257 | Frank Sinatra, 1958-12-22 | Come Dance With Me! (Remastered) | 2:26 | 11-13 |
| 257 | Diana Krall, 2001-06-04 | The Look Of Love | 5:48 | 11-14 |
| 258 | Louis Armstrong & Sebastian New Cotton Club Orch., 1930-08-19 | The Essential Louis Armstrong | 3:22 | 11-13 |
| 258 | Django Reinhardt / QHCF, 1934 | Quintet Of The Hot Club Of France - First Recordings! | 2:50 | 11-14 |
| 258 | Lester Young / Oscar Peterson Trio, 1952-08-04 | The President Plays With The Oscar Peterson Trio | 3:39 | 11-13 |
| 258 | Thelonious Monk, released 1965 (`dateIsRelease`) | Solo Monk (Expanded Edition) | 2:37 | 11-13 |
| 259 | ODJB, 1918-03-25 (Victor) | Tiger Rag (Century Edition) | 3:05 | 11-13 |
| 259 | Wolverines (Bix), 1924-06-20 | Bix Beiderbecke and the Wolverines 1924-1925 | 2:43 | 11-13 |
| 259 | Duke Ellington (Jungle Band), 1929-01-08, part 1 | Tiger Rag (Version of a Jazz Track Vol. 4) | 2:53 | 11-13 |
| 259 | Louis Armstrong, 1930-05-04 | Vol. 6 St. Louis Blues (Columbia chronological series) | 3:09 | 11-14 |
| 259 | Paul Whiteman, "New Tiger Rag", 1930-07-25 | 50 Greatest Hits (budget compilation) | 3:17 | 11-14 |
| 259 | Mills Brothers, 1931-10-03 | The Anthology: 1931-1968 | 1:55 | 11-14 |
| 259 | Art Tatum, 1933-03-21 | Piano Starts Here (the 1933 studio sides) | 2:18 | 11-14 |
| 259 | Nicholas Payton, 2000 (Sept-Oct) | Dear Louis | 6:03 | 11-14 |
| 260 | Roger Wolfe Kahn, 1928-04-12 (**first**) | Crazy Rhythm (Original Recordings 1928-1932) | 3:15 | 11-13 |
| 260 | Coleman Hawkins All-Star Jam Band, 1937-04-28 | Djangologie Vol. 4 / 1937 | 3:02 | 11-14 |
| 260 | Dave Brubeck Quartet, live, 1953-12-14 | Jazz At The College Of The Pacific, Vol. 2 (track title carries the date) | 6:30 | 11-14 |
| 260 | Stan Getz / Chet Baker, 1954-08-17 | West Coast Live | 8:44 | 11-13 |
| 260 | Herman's Norwegian Jazz Group, 1954-10-27 | Jazz in Norway Vol. 3: 1950-1960 | 2:24 | 11-14 |
| 260 | Bud Powell Trio, 1955-04-25 | Piano Interpretations (= Norgran MGN-1077) | 3:35 | 11-14 |
| 260 | Tony Bennett, 1957-06-27 | The Beat Of My Heart | 2:06 | 11-14 |
| 260 | Benny Carter / Coleman Hawkins, 1961-11 | Further Definitions | 3:24 | 11-13 |

Counts: 251: 6, 252: 7, 253: 9, 254: 7, 255: 6, 256: 3, 257: 9, 258: 4, 259: 8, 260: 8.

Sources checked on 2026-11-14:
- **Hampton 1942 "Flying Home":** the Wikipedia *Flying Home* article (now read) gives only "In 1942" for Hampton, no day, label or arranger. Citation replaced by DAHR Decca matrix 70773 (https://adp.library.ucsb.edu/index.php/matrix/refer/2000298886, search snippet: 5/26/1942, New York, Decca 18394) and All About Jazz (https://www.allaboutjazz.com/lionel-hampton-flying-home-lionel-hampton-by-david-rickert.php, May 26, 1942, Milt Buckner arrangement). The arranger credit was dropped from `personnel` because a Mosaic essay credits Hampton instead. The same article gives **November 6, 1939** for the Goodman Sextet, confirming the day conflict for #256.
- jazzdisco Verve 1955 (read): Bud Powell 2336-1 Crazy Rhythm on Norgran MGN-1077 *Piano Interpretations By Bud Powell*; Tal Farlow 2318-2 on MGN-1033 / MGN-1047 *The Tal Farlow Album*; Hampton 1955 Flying Home 2393-1 / 2393-2 on Clef MGC-670 / 89165.
- Wikipedia *The Beat of My Heart* (read): "Crazy Rhythm" recorded June 27, 1957, CBS 30th Street, Columbia CL 1079.
- Wikipedia *Jazz at the College of the Pacific* (read): concert 1953-12-14; "Crazy Rhythm" is not on the six-track original LP; seven more performances from the concert came out in 2002 as Vol. 2.
- Wikipedia *Tiger Rag* (read): Armstrong May 4, 1930; Whiteman July 25, 1930; Mills Brothers Oct 3, 1931; Tatum March 21, 1933; Goodman/Powell Aug 29, 1945; Armstrong Stockholm Jan 16, 1959; Payton Sept-Oct 2000.
- Wikipedia *Crazy Rhythm* (read): Herman's Norwegian Jazz Group Oct 27, 1954 ("re-released" on Odeon GEON 2, so that EP is not given as the original issue); the article does not date the 1937 Paris session, so the Phil Schaap essay (https://philschaapjazz.com/essays/coleman-hawkins-and-his-all-star-jam-band-april-28-1937) is cited for it.
- Wikipedia *Confessin'* (read): Django Reinhardt 1934; Les Paul & Mary Ford 1952; the "Lookin' for Another Sweetie" precursor (see 258 above).

### Searched but left out
- **251 Carl Snyder (first):** no hit (11-13). **Benny Goodman Sextet 1950:** hit on *Benny Goodman Sextet* (2:41), but the date rests on one source (Radio Swiss Jazz, 1950-11-24) while Wikipedia says 1951; no shared date, left out. **Mat Mathews 1954:** only *Meditation* (5:32), an album that cannot be tied to the Brunswick session. **Tristano 1965:** hits are *In Europe* with Lee Konitz (2:36) and a 2014 single (2:55), neither matching the Copenhagen solo concert (3:07).
- **252 Les Brown (first):** see 11-13 (no hit tied to the Coral side).
- **253 Billie Holiday 1944 (first):** cannot be told apart from the 1945 remake (11-13).
- **254 Coltrane 1959-03-26 (first):** not found (11-13). **Shepp / Roach 1979:** re-search found only Max Roach with Sam Rivers, a different recording.
- **255 Casa Loma (first):** see 11-13. **Bing Crosby / Jimmy Dorsey 1945:** no hit (query returned other artists). **Sir Charles Thompson / Hawkins 1954:** no hit (query too long).
- **256 Gene Krupa / Charlie Ventura 1964:** the search returned nothing. **Hampton 1955 (Clef):** hits are the 1942 Decca track and the 1965 Decca *Flying Home* LP; none is from the 1955 session.
- **258 Rudy Vallée:** see 11-13. **Rex Stewart / Django 1947:** no hit. **Lester Young Aladdin:** hit on *The Complete Aladdin Recordings* (2:31), but the date sources conflict (snippet: December 1945; JazzStandards.com: 1946/1947) with nothing shared; left out. **Les Paul & Mary Ford:** only budget compilations, and the only date is a chart year; left out.
- **259 Goodman / Mel Powell 1945:** hits are the 1930s RCA Victor Goodman Quartet, not the 1945 date. **Armstrong 1959 Stockholm:** only a Copenhagen January 1959 concert (8:05), a different concert.
- **260 Barney Kessel 1952:** hits on *Swing Guitars Archive '52-'55* and a compilation (3:00), but jazzdisco lists no issue for matrix 813-8, so the track cannot be tied to that session.

### First-recording decisions
- 251: Roy Fox (London, 1932-06-10) rests on one collector site; Carl Snyder kept.
- 255: Casa Loma (1933, Brunswick release September 1933) kept as `earliest-known` over Henderson's 1933-09-22.
- 256: the Oct 2 vs Nov 6, 1939 conflict remains (Wikipedia, now read, says Nov 6); month kept.
- 258: **changed** to Fats Waller's Buddies, "Lookin' for Another Sweetie", 1929-12-18 (see the 258 findings). Not on Spotify as far as known (not searched).

### Not run
None of the queued lines is left. Possible re-searches with shorter queries (not run; kept in the work folder as
`research-suggested.txt`): Gene Krupa "Flying Home" 1964, Bing Crosby "It's the Talk of the Town" 1945,
Sir Charles Thompson "It's the Talk of the Town" 1954, Rex Stewart "Confessin'" 1947. Fats Waller's Buddies
"Lookin' for Another Sweetie" could also be searched for the new first recording of #258.
