# Research notes: first recordings and recording dates (#421–#440, LIGHT tier)

Data file: [`src/data/songs-421-440.ts`](../src/data/songs-421-440.ts). Written November 2026.

**Status:** Spotify is not being queried (API access banned), so no track is matched; every song has `recordings: []`
marked `// TODO pending Spotify match`. Candidates are in the tables below.

## Method

- Sources: local text of each JazzStandards.com stub page (credits and audio-sample list); Wikipedia song articles
  (WebFetch); DAHR and discography listings via WebSearch snippets (direct DAHR fetches were not made).
- None of these 20 tunes has a ClassicJazzStandards.com page (checked against the slug list).
- `documented` only if a source explicitly says first recording. Only #433 qualifies; all others `earliest-known`;
  #421 and #431 have `null` (no dated recording could be pinned down).
- Dates are session dates; where sources gave only a year, the year is used. Personnel and album fields are filled only
  from sources read; blanks mean not found. Expected lengths are blank unless a tracklist showed them.
- JazzStandards.com's `year` is kept as the catalog year even where the first recording is earlier or later.

## Per-song findings

### 421. Shiny Stockings — `earliest-known` (changed in sweep: was null)
- **First recording:** none dated.
- No CJS page. JazzStandards.com says only “Earlier recordings may exist.” The Count Basie version is on the album April in Paris (Verve), whose sessions were 1955-07-26 and 1956-01-04/05 (Wikipedia album article via search; a library catalogue maps tracks to dates, but I could not tell which session produced Shiny Stockings). Because the session is unresolved, firstRecording is null.
- Foster’s own account (JazzStandards.com, Bob Bernotas interview 1991) says the band recorded it after the Philadelphia rehearsal.
- **Sweep:** now Count Basie and His Orchestra, 1956-01-04, earliest-known. master 2621-2, New York, January 4, 1956 (jazzdisco.org Verve discography), on the April in Paris sessions; it was issued as a single on Verve 89191. JazzStandards.com says earlier recordings may exist but names none. No source calls it the first recording.

### 422. Baubles, Bangles and Beads — `earliest-known`
- **First recording found:** Peggy Lee, **1953-09-16**. Earliest dated recording found: Wikipedia gives Peggy Lee’s session as September 16, 1953 (Lu Ann Simms and Georgia Gibbs also recorded it in 1953, dates not found). One site lists the original cast album as first, but no dated cast recording was found, so this is not marked documented.
- No CJS page. Wikipedia: Peggy Lee 1953-09-16. A search result claims the Kismet cast recording came first; no date found.

### 423. Cry Me a River — `earliest-known`
- **First recording found:** Julie London, **1955**. Julie London’s Liberty single (with Barney Kessel on guitar and Ray Leatherwood on bass) is the earliest recording found; the session date was not found. Ella Fitzgerald, for whom it was written, did not release hers until 1961.
- No CJS page. Wikipedia: London on Liberty 1955 (no session date); Ella’s studio version on Clap Hands, Here Comes Charlie! (1961).

### 424. Stablemates — `earliest-known`
- **First recording found:** Miles Davis Quintet (with John Coltrane), **1955**. Wikipedia and other sources name the Miles Davis Quintet as first to record it, on the album Miles (The New Miles Davis Quintet), issued 1956. One source gives the session as November 16, 1955; others say only 1955, so only the year is used.
- No CJS page. Session day (1955-11-16) from a single search source; Wikipedia gives only years.

### 425. Travelin’ Light — `earliest-known`
- **First recording found:** Paul Whiteman and His Orchestra (Billie Holiday, vocal), **1942-06-12**. Recorded in Los Angeles for Capitol, issued under the name “Lady Day” because Holiday was contracted to Columbia. Wikipedia lists this as the first recording; JazzStandards.com dates the song 1943 (the hit year).
- No CJS page. Session date 1942-06-12 from Wikipedia, confirmed by Billie Holiday discography site (billieholiday.be) in search results. JazzStandards.com lists the year as 1943 but the recording is 1942.

### 426. Blue in Green — `earliest-known`
- **First recording found:** Miles Davis (Kind of Blue), **1959-03-02**. Kind of Blue session of March 2, 1959 (Wikipedia). No earlier recording was found; Bill Evans’s trio version on Portrait in Jazz followed on December 28, 1959.
- No CJS page. Composer credit disputed; music array lists both Davis (LP credit) and Evans (Wikipedia: Evans’s own recording credits “Davis-Evans”). JazzStandards.com credits only Davis.

### 427. A Fine Romance — `earliest-known`
- **First recording found:** Fred Astaire, **1936-07-28**. Wikipedia lists Astaire’s Brunswick record (7716) as recorded July 28, 1936 in Los Angeles; the orchestra credit differs between sources. Earliest dated version found; no source calls it the first.
- No CJS page. Other dated versions: Bing and Dixie Lee Crosby 1936-08-19; Billie Holiday 1936-09-29 (Wikipedia).

### 428. I’ll Never Smile Again — `earliest-known`
- **First recording found:** Glenn Miller and His Orchestra (Ray Eberle, vocal), **1940-02-19**. Wikipedia lists this Bluebird session as the first recording (issued April 12, 1940). Tommy Dorsey’s version with Frank Sinatra followed on May 23, 1940 and was the hit. Percy Faith gave the first radio performance.
- No CJS page. Dates from Wikipedia only.

### 429. Blue Room — `earliest-known`
- **First recording found:** The Revelers, **1926-06-08**. Victor 20082; the earliest recording listed in Wikipedia and in the DAHR Lorenz Hart listing. No source calls it the first.
- No CJS page. Jazz versions: Miles Davis 1951, Thad Jones 1956, Jimmy Smith 1957, Hank Jones 1958 (years only, Wikipedia).

### 430. Dear Old Stockholm — `earliest-known`
- **First recording found:** Stan Getz (with Swedish musicians), **1951-03-23**. Earliest jazz recording found: Stan Getz’s 1951 Stockholm session (Wikipedia gives 1951; the March 23 date comes from a Roost discography article via search). The folk melody itself is much older, so this is only the first jazz version.
- No CJS page. Miles Davis Blue Note date 1952-05-09 (with J.J. Johnson, Jackie McLean, Gil Coggins, Oscar Pettiford, Kenny Clarke) from a search of plosin.com’s Miles Ahead sessions.

### 431. Why Do I Love You? — `earliest-known` (changed in sweep: was null)
- **First recording:** none dated.
- No CJS page; Wikipedia article not found under the names tried. DAHR matrix BVE-32571 “Why do I love you?” (Paul Whiteman, Victor) turned up in search but its neighbouring matrices are dated 1925, so it is a different song and is NOT used. No dated 1927–28 recording of Kern’s song was confirmed, so firstRecording is null.
- **Sweep:** now Nat Shilkret and the Victor Orchestra, 1927-12-13, earliest-known. Victor matrix BVE-41170-2, December 13, 1927 (DAHR), issued on Victor 21215 with “Can’t Help Lovin’ Dat Man”, two weeks before Show Boat opened. The Kenn Sisson Orchestra’s Brunswick E25775 followed on December 27, 1927 (DAHR). No source calls either the first recording.

### 432. Black and Blue — `earliest-known`
- **First recording found:** Louis Armstrong and His Orchestra, **1929-07-22**. OKeh matrix W402535, 7/22/1929 in New York (DAHR). Wikipedia calls Armstrong’s 1929 record the first recording but gives no day; DAHR gives the session date.
- No CJS page. Ethel Waters 1930 (Wikipedia; one source suggests April 1, 1930 — unverified); Frankie Laine 1946.

### 433. 52nd Street Theme — `documented`
- **First recording found:** Dizzy Gillespie Sextet, **1946-02-22**. Wikipedia’s list of Monk compositions states the tune was first recorded by Gillespie’s sextet on February 22, 1946, under this title (a discography lists Al Haig, Don Byas and Milt Jackson at that date). One site lists a live Parker–Gillespie Town Hall performance of June 22, 1945, issued in 2006, which is unconfirmed.
- No CJS page. Conflict: unconfirmed June 22, 1945 live performance (musicfactsdb) predates the 1946 studio date; Wikipedia’s “first recorded” statement is followed.

### 434. Out of This World — `earliest-known`
- **First recording found:** Jo Stafford with Paul Weston and His Orchestra, **1944-09**. Wikipedia lists Stafford’s September 1944 session (issued 1945, peak No. 9) first among recordings; Bing Crosby followed December 4, 1944. No source says first outright; the exact day was not found.
- No CJS page.

### 435. So What — `earliest-known`
- **First recording found:** Miles Davis (Kind of Blue), **1959-03-02**. Kind of Blue session of March 2, 1959 (Wikipedia). No earlier recording was found.
- No CJS page.

### 436. Jumpin’ At the Woodside — `earliest-known`
- **First recording found:** Count Basie and His Orchestra (live from the Famous Door), **1938-07-23**. Earliest dated recording found: a July 23, 1938 broadcast from the Famous Door in New York, issued later on Count Basie Live 1938 at the Famous Door (date from the JazzStandards.com sample title). Wikipedia dates the studio version to August 22, 1938 (Decca).
- No CJS page. Studio Decca 1938-08-22 per Wikipedia. Others: Django Reinhardt 1940, Lambert Hendricks & Ross 1957 (with Jon Hendricks lyric).

### 437. Rockin’ Chair — `earliest-known`
- **First recording found:** Hoagy Carmichael, **1929-02-19**. Carmichael cut it as an unissued test for Victor on February 19, 1929 (Wikipedia). The first issued version was Louis Armstrong’s of December 13, 1929 (Okeh, with Carmichael singing).
- No CJS page. Carmichael with Bix Beiderbecke: 1930-05-21.

### 438. Frenesi — `earliest-known`
- **First recording found:** Lupita Palomera, **1939**. Wikipedia lists two 1939 recordings, Lupita Palomera (Victor 76161) and Ramón Armengod (Decca 21035), year only; their order is not known.
- No CJS page. Lyrics credits follow JazzStandards.com.

### 439. Something to Live For — `earliest-known`
- **First recording found:** Duke Ellington and His Famous Orchestra, **1939-03-21**. Wikipedia: recorded March 21, 1939 and issued May 4, 1939 on Brunswick, backed with “Portrait of the Lion.” Earliest dated recording found; no source calls it the first.
- No CJS page. Credits: JazzStandards.com lists Ellington and Strayhorn for words and music.

### 440. Be-Bop — `earliest-known`
- **First recording found:** Dizzy Gillespie All Stars, **1945-01-09**. Discography listings date the first recording of “Be-Bop” (also issued as “Dizzy’s Fingers”) to January 9, 1945 in New York; sources disagree on the group name (sextet vs. all-stars). JazzStandards.com files the tune under 1944. A Wikipedia article was not found.
- No CJS page. Personnel on 1945-01-09 per a discography listing: Dizzy Gillespie (tp), Trummy Young (tb), Don Byas (ts), Clyde Hart (p), Oscar Pettiford (b), Shelly Manne (d); one source calls it a sextet. Confidence moderate.

## Pending Spotify match

### 421. Shiny Stockings

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Count Basie and His Orchestra | Thad Jones (tp) solo | 1955-07-26 or 1956-01-04 (not resolved) | April in Paris album sessions, Wikipedia (search snippet) | April in Paris (Verve MGV 8012), 1957 | April in Paris | 5:14 (per a tracklist) | Big band swing; likely the first recording (unconfirmed) |
| Ella Fitzgerald with Count Basie |  | 1963-07 | JazzStandards.com page text | Ella and Basie! On the Sunny Side of the Street, 1963 | Ella and Basie |  | Vocal jazz / big band |
| Jon Hendricks (Hendricks lyric) |  | 1963-01 | JazzStandards.com page text | Recorded in Person at the Trident |  |  | Vocal jazz |
| Dexter Gordon |  | session date not found |  | Gettin’ Around (Blue Note) | Gettin’ Around |  | Hard bop |
| Booker Ervin |  | session date not found |  | Structurally Sound | Structurally Sound |  | Hard bop / soul |
| Sarah Vaughan |  | 1964 (year only, JazzStandards.com) | JazzStandards.com | Viva Vaughan | Viva Vaughan |  | Vocal jazz |

### 422. Baubles, Bangles and Beads

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Peggy Lee |  | 1953-09-16 | Wikipedia | Capitol single, 1953 |  |  | Vocal pop; first dated recording |
| Gerry Mulligan Quartet |  | 1956 (year only; live at Storyville) | Wikipedia (year); JazzStandards.com sample title | At Storyville | At Storyville |  | Cool / West Coast |
| Wes Montgomery |  | 1957 (year only) | Wikipedia | Fingerpickin’ | Fingerpickin’ |  | Hard bop guitar |
| Frank Sinatra |  | 1958-59 (album year; session date not found) | Wikipedia (album listed 1959) | Come Dance with Me! | Come Dance with Me! |  | Vocal jazz |
| Sarah Vaughan |  | 1962 (year only) | Wikipedia | You’re Mine You | You’re Mine You |  | Vocal jazz |
| Eliane Elias |  | session date not found |  | Dreamer | Dreamer |  | Contemporary |

### 423. Cry Me a River

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Julie London | Barney Kessel (g), Ray Leatherwood (b) | 1955 (session date not found) | Wikipedia | Liberty single, 1955; album Julie Is Her Name (1955) | The Very Best of Julie London |  | Vocal jazz; first recording found |
| Ella Fitzgerald |  | 1961 (year only) | Wikipedia | Clap Hands, Here Comes Charlie!, 1961 | Clap Hands, Here Comes Charlie! |  | Vocal jazz |
| Dinah Washington |  | session date not found |  |  | Verve Remixed 4 (as on JazzStandards.com) |  | Vocal jazz / R&B |
| Sonny Stitt |  | session date not found |  |  | Legends of Acid Jazz |  | Soul jazz |
| Diana Krall |  | session date not found |  | The Look of Love | The Look of Love |  | Contemporary vocal |
| Joe Cocker (Mad Dogs & Englishmen) |  | 1970-03-27/28 | Wikipedia | Mad Dogs & Englishmen, 1970 |  |  | Rock (not jazz; fallback only) |

### 424. Stablemates

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Miles Davis Quintet | John Coltrane (ts), Red Garland (p), Paul Chambers (b), Philly Joe Jones (d) — personnel not verified in a source I read | 1955 (possibly 1955-11-16) | Wikipedia; one search result for the day | Miles: The New Miles Davis Quintet (Prestige), 1956 | Miles: The New Miles Davis Quintet |  | Hard bop; first recording |
| Paul Chambers (with Coltrane) |  | 1956 (year only) | Wikipedia | Chambers’ Music |  |  | Hard bop |
| Dizzy Gillespie |  | 1957 (year only) | Wikipedia | Dizzy in Greece | Dizzy in Greece |  | Big band / hard bop |
| Benny Golson | Lee Morgan | 1958 (year only) | Wikipedia | Benny Golson and the Philadelphians | Benny Golson and the Philadelphians |  | Hard bop; composer’s own |
| Blue Mitchell |  | session date not found |  | Stablemates | Stablemates |  | Hard bop |

### 425. Travelin’ Light

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Paul Whiteman and His Orchestra with Billie Holiday | Trummy Young (tb); Jimmy Mundy arr. | 1942-06-12 | Wikipedia; billieholiday.be discography (search) | Capitol 143, 1942 |  | ~3:00 | Swing vocal; first recording |
| Ella Fitzgerald |  | session date not found |  | Jukebox Ella (Verve singles) |  |  | Vocal jazz |
| Charlie Spivak and His Orchestra |  | 1943-46 compilation; date not found |  |  |  |  | Big band |
| Page Cavanaugh Trio |  | session date not found |  | Live |  |  | Piano trio vocal |
| Gil Evans |  | session date not found |  |  |  |  | Big band / cool |
| Diane Schuur and the Count Basie Orchestra |  | 1987 (not verified) |  | Diane Schuur and the Count Basie Orchestra |  |  | Contemporary vocal |

### 426. Blue in Green

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Miles Davis | Bill Evans (p), John Coltrane (ts), Paul Chambers (b), Jimmy Cobb (d) — Wikipedia says Cannonball Adderley is absent | 1959-03-02 | Wikipedia | Kind of Blue (Columbia), 1959-08-17 | Kind of Blue | 5:37 (not verified) | Modal; first recording |
| Bill Evans Trio |  | 1959-12-28 | Wikipedia | Portrait in Jazz, 1960 | Portrait in Jazz |  | Modal / piano trio |
| John McLaughlin |  | 1970 (Wikipedia year; JazzStandards.com sample is from My Goal’s Beyond) | Wikipedia | My Goal’s Beyond | My Goal’s Beyond |  | Fusion / acoustic |
| Cassandra Wilson |  | 1986 (Wikipedia year) | Wikipedia |  |  |  | Vocal jazz |
| Gonzalo Rubalcaba |  | 1991 (year only) | Wikipedia | The Blessing | The Blessing |  | Latin / contemporary |
| Marian McPartland |  | 2008 (year only) | Wikipedia | Twilight World | Twilight World |  | Contemporary piano |

### 427. A Fine Romance

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Fred Astaire | Johnny Green’s orchestra per MusicBrainz (credit varies) | 1936-07-28 | Wikipedia | Brunswick 7716 |  | ~3:00 | Swing; earliest found |
| Bing Crosby and Dixie Lee Crosby with Victor Young |  | 1936-08-19 | Wikipedia |  |  |  | Pop |
| Billie Holiday and Her Orchestra | Bunny Berigan (tp) | 1936-09-29 | Wikipedia; bunnyberiganmrtrumpet.com (search) | Vocalion 3333 |  |  | Swing vocal |
| Marian McPartland |  | 1952 (year only) | Wikipedia |  |  |  | Bebop / mainstream piano |
| Count Basie and Joe Williams |  | 1956 (year only) | Wikipedia |  |  |  | Big band blues vocal |
| Louis Armstrong and Ella Fitzgerald |  | 1957 (year only) | Wikipedia | Ella and Louis Again | Ella and Louis Again |  | Vocal jazz |
| Frank Sinatra |  | 1961 (year only) | Wikipedia |  |  |  | Vocal jazz |

### 428. I’ll Never Smile Again

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Glenn Miller and His Orchestra | Ray Eberle (v) | 1940-02-19 | Wikipedia | Bluebird, 1940-04-12 |  | ~3:00 | Swing; first recording |
| Tommy Dorsey and His Orchestra | Frank Sinatra (v), the Pied Pipers | 1940-05-23 | Wikipedia | Victor, 1940 | The Song Is You | ~3:10 | Swing vocal |
| The Ink Spots |  | 1940-08 | Wikipedia (month only) |  |  |  | Vocal group |
| Billie Holiday |  | 1959 (year only) | Wikipedia | Songs for Distingué Lovers / Verve | The Complete Verve Studio Master Takes |  | Vocal jazz |
| Bill Evans |  | 1963 (year only) | Wikipedia |  |  |  | Piano trio |
| George Shearing Quintet |  | session date not found |  | As Requested | As Requested |  | Cool / mainstream |

### 429. Blue Room

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| The Revelers |  | 1926-06-08 | Wikipedia; DAHR | Victor 20082 |  | ~3:00 | Vocal quartet; first recording |
| Dorsey Brothers Orchestra |  | 1933-10-17 | Wikipedia | Brunswick 6722 |  |  | Dance band / early swing |
| Isham Jones and His Orchestra |  | 1934-07-16 | Wikipedia | Victor 24701 |  |  | Dance band |
| Benny Goodman Orchestra (Carnegie Hall) |  | 1938-01-16 | Wikipedia |  |  |  | Swing (live) |
| Bud Freeman Trio |  | session date not found |  | The Commodore Story |  |  | Chicago / swing |
| Miles Davis |  | 1951 (year only) | Wikipedia |  |  |  | Bebop |

### 430. Dear Old Stockholm

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Stan Getz | Bengt Hallberg (p) and Swedish musicians (per search; not fully verified) | 1951-03-23 (year confirmed by Wikipedia) | Wikipedia; Roost discography article (search) | Roost / Swedish Metronome | Stan Getz with European Friends / The Song Is You |  | Cool; first jazz recording found |
| Miles Davis Sextet | J.J. Johnson (tb), Jackie McLean (as), Gil Coggins (p), Oscar Pettiford (b), Kenny Clarke (d) | 1952-05-09 | plosin.com Miles Ahead session page (search) | Blue Note 10-in. | Miles Davis Vol. 1 |  | Bebop / early hard bop |
| Miles Davis Quintet |  | 1956 (year only) | Wikipedia | ’Round About Midnight | ’Round About Midnight |  | Hard bop |
| John Coltrane |  | 1963 (year only) | Wikipedia |  |  |  | Post-bop |
| Quincy Jones and His Orchestra |  | session date not found |  | Jazz ’Round Midnight |  |  | Big band |
| Philly Joe Jones Quintet |  | session date not found |  | Philly Joe Jones |  |  | Hard bop |

### 431. Why Do I Love You?

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Charlie Parker Sextet |  | session date not found |  | The Complete Jerome Kern Songbooks |  |  | Bebop |
| Blue Mitchell |  | session date not found |  | The Cup Bearers | The Cup Bearers |  | Hard bop |
| Margaret Whiting |  | session date not found |  | Sings the Jerome Kern Song Book |  |  | Vocal pop/jazz |
| Judi Silvano |  | session date not found |  | Let Yourself Go |  |  | Contemporary vocal |

### 432. Black and Blue

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Louis Armstrong and His Orchestra |  | 1929-07-22 | DAHR (OKeh W402535); search | OKeh 8714 (flip of “Ain’t Misbehavin’”) | The Essential Louis Armstrong | ~3:20 | Early jazz; first recording found |
| Ethel Waters |  | 1930 (year only) | Wikipedia |  |  |  | Vocal blues |
| Frankie Laine |  | 1946 (year only) | Wikipedia |  |  |  | Vocal pop |
| Louis Armstrong (later version) |  | 1955 (per a jazz.com title; not verified) |  |  | Louis Armstrong’s Greatest Hits |  | Dixieland |
| Dinah Washington |  | session date not found |  | The Fats Waller Songbook | The Fats Waller Songbook |  | Vocal R&B / jazz |
| Carmen McRae |  | session date not found |  | Fine and Mellow | Fine and Mellow |  | Vocal jazz |

### 433. 52nd Street Theme

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Dizzy Gillespie Sextet | Al Haig (p), Don Byas (ts), Milt Jackson (vib) (per a discography listing) | 1946-02-22 | Wikipedia; discography listing (search) | Musicraft |  | ~3:00 | Bebop; first recording |
| Charlie Parker (Bird on 52nd Street) |  | session date not found (possibly 1945 live) |  | Bird on 52nd Street | Bird on 52nd Street |  | Bebop live |
| Oscar Peterson |  | session date not found |  | At Newport | At Newport |  | Piano trio |
| Donald Byrd Quintet |  | session date not found |  | Jazz in Paris |  |  | Hard bop |
| Paul Bley |  | session date not found |  | Paul Bley |  |  | Free / modern |
| Joe Lovano |  | session date not found |  | 52nd Street Themes | 52nd Street Themes |  | Contemporary |

### 434. Out of This World

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Jo Stafford with Paul Weston |  | 1944-09 (day not found) | Wikipedia | Capitol, 1945 |  |  | Vocal pop; earliest found |
| Bing Crosby with John Scott Trotter |  | 1944-12-04 | Wikipedia | Decca |  |  | Vocal pop |
| Gerry Mulligan Concert Jazz Band |  | 1960 (year only) | Wikipedia | The Concert Jazz Band | The Concert Jazz Band |  | Cool big band |
| Cal Tjader (Clare Fischer arr.) |  | 1960 (released 1962) | Wikipedia |  |  |  | Latin jazz |
| John Coltrane Quartet |  | 1962 (year only) | Wikipedia | Coltrane (Impulse!) | Coltrane |  | Modal / post-bop |
| The Three Sounds |  | 1962 (year only) | Wikipedia | Out of This World | Out of This World |  | Soul jazz / piano trio |
| Sarah Vaughan |  | session date not found |  | Mercury | The Complete Sarah Vaughan on Mercury Vol. 3 |  | Vocal jazz |

### 435. So What

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Miles Davis | Bill Evans (p), John Coltrane (ts), Cannonball Adderley (as), Paul Chambers (b), Jimmy Cobb (d) — not verified in a source I read | 1959-03-02 | Wikipedia | Kind of Blue, 1959-08-17 | Kind of Blue | 9:22 (not verified) | Modal; first recording |
| Miles Davis Quintet (Four & More) |  | 1964 (mid-1960s per Wikipedia; date not found) | Wikipedia | Four & More |  |  | Post-bop (fast tempo) |
| Miles Davis with Gil Evans (Carnegie Hall) |  | 1961 (not verified) |  | Miles Davis at Carnegie Hall |  |  | Orchestral jazz |
| Barney Kessel |  | session date not found |  | The Poll Winners: Exploring the Scene |  |  | Mainstream guitar |
| Donald Harrison Jr. |  | session date not found |  | For Art’s Sake | For Art’s Sake |  | Contemporary |

### 436. Jumpin’ At the Woodside

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Count Basie and His Orchestra (Famous Door broadcast) |  | 1938-07-23 | JazzStandards.com sample title | Count Basie Live 1938 at the Famous Door |  |  | Swing (live); earliest found |
| Count Basie and His Orchestra (studio) |  | 1938-08-22 | Wikipedia | Decca |  | ~3:00 | Swing |
| Oscar Peterson |  | 1955 (year only) | Wikipedia | Oscar Peterson Plays Count Basie | Oscar Peterson Plays Count Basie |  | Piano trio |
| Lambert, Hendricks & Ross |  | 1957 (year only) | Wikipedia |  |  |  | Vocalese |
| Buddy Rich |  | 1958 (year only) | Wikipedia | Buddy Rich in Miami |  |  | Big band drummer-led |
| Pérez Prado |  | 1955 (year only) | Wikipedia |  |  |  | Mambo |

### 437. Rockin’ Chair

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Hoagy Carmichael |  | 1929-02-19 | Wikipedia | Victor test, unissued |  |  | Early pop; first recording (unissued) |
| Louis Armstrong with Hoagy Carmichael |  | 1929-12-13 | Wikipedia | Okeh, 1930 |  | ~3:00 | Early jazz |
| Mildred Bailey |  | 1932-08-18 | Wikipedia | Bluebird |  |  | Vocal swing |
| Roy Eldridge with Gene Krupa and Anita O’Day |  | 1941 (not verified) |  | Uptown | Uptown |  | Swing |
| Bill Charlap |  | session date not found |  | Stardust: The Music of Hoagy Carmichael |  |  | Contemporary piano |
| Ray Bryant |  | session date not found |  | Alone with the Blues |  |  | Piano blues |

### 438. Frenesi

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Lupita Palomera | Alberto Domínguez’s band | 1939 (year only) | Wikipedia | Victor 76161 |  |  | Latin; one of two earliest |
| Ramón Armengod |  | 1939 (year only) | Wikipedia | Decca 21035 |  |  | Latin vocal |
| Artie Shaw and His Orchestra |  | 1940-03-03 | Wikipedia | Victor/Bluebird, 1940-03-29 | The Essential Artie Shaw | ~3:20 | Swing |
| Glenn Miller and His Orchestra |  | 1941-02 | Wikipedia (month only) | Bluebird B-10994 |  |  | Swing |
| Lester Young |  | session date not found |  | Lester Swings | Lester Swings |  | Mainstream |
| Gerry Mulligan Quartet (with Chet Baker) |  | session date not found |  | The Original Quartet with Chet Baker |  |  | Cool / West Coast |
| Anita O’Day |  | session date not found |  | Sings the Winners |  |  | Vocal jazz |

### 439. Something to Live For

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington and His Famous Orchestra |  | 1939-03-21 | Wikipedia | Brunswick, 1939-05-04 |  | 2:51 | Swing; first recording |
| Ella Fitzgerald |  | session date not found (Côte d’Azur concerts live) |  | The Ella Fitzgerald & Duke Ellington Côte d’Azur Concerts |  |  | Vocal jazz |
| Carmen McRae |  | session date not found |  | Finest Hour |  |  | Vocal jazz |
| Steve Lacy |  | session date not found |  | Evidence | Evidence |  | Free / modern |
| André Previn |  | session date not found |  | Hallelujah! |  |  | Contemporary piano |
| Roberta Gambarini |  | session date not found |  | You Are There |  |  | Contemporary vocal |

### 440. Be-Bop

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Dizzy Gillespie All Stars | Trummy Young (tb), Don Byas (ts), Clyde Hart (p), Oscar Pettiford (b), Shelly Manne (d) | 1945-01-09 | discography listing (search) | Continental / Manor 78 | Dizzy Gillespie 1945 compilations | ~3:00 | Bebop; first recording found |
| Bud Powell |  | session date not found |  | The Complete Bud Powell on Verve |  |  | Bebop piano |
| Milt Jackson and John Coltrane |  | 1959 (not verified) |  | Bags & Trane | Bags & Trane |  | Hard bop |
| Sonny Clark Trio |  | session date not found |  | Sonny Clark Trio |  |  | Hard bop piano |
| Greg Abate with Alan Barnes |  | session date not found |  | Birds of a Feather |  |  | Contemporary bebop |
