# Research notes: first recordings and recording dates (#421–#440, LIGHT tier)

Data file: [`src/data/songs-421-440.ts`](../src/data/songs-421-440.ts). Written November 2026.

**Status:** Spotify matching done on 2026-11-15 (see "Spotify matching" at the end); the tables below are the
pre-matching candidates.

## Method

- Sources: local text of each JazzStandards.com stub page (credits and audio-sample list); Wikipedia song articles
  (WebFetch); DAHR and discography listings via WebSearch snippets (direct DAHR fetches were not made).
- None of these 20 tunes has a ClassicJazzStandards.com page (checked against the slug list).
- `documented` only if a source explicitly says first recording. Only #433 qualifies; all others `earliest-known`;
  #421 and #431 have `null` (no dated recording could be pinned down).
- Dates are session dates; where sources gave only a year, the year is used. Personnel and album fields are filled only
  from sources read; blanks mean not found. Expected lengths are blank unless a tracklist showed them.
- JazzStandards.com's `year` is kept as the catalog year even where the first recording is earlier or later.

Extended research (November 2026): candidates were extended to 6-12 dated versions per tune. Main sources: jazzdisco.org discographies (Miles Davis, Bill Evans, Charlie Parker, Dizzy Gillespie, Stan Getz, Red Garland, Verve 1947-48/1958/1960/1962, and snippets of the Booker Ervin, Savoy and Three Sounds pages), Wikipedia song and album articles (read directly for 7 song articles and via search snippets for most albums), DAHR matrix listings and billieholiday.be, musicfactsdb, MusicBrainz, AllMusic and Radio Swiss Jazz entries seen only as search snippets (marked "snippet" in the rows), and Fresh Sound/Presto/ECU catalogue records. No Spotify calls were made. Refusals: DAHR matrix pages (adp.library.ucsb.edu) returned 403 Forbidden when fetched directly, billieholiday.be refused the connection, and guessed jazzdisco.org addresses for Count Basie and Lester Young returned 404 (not retried); Wikipedia did not answer 429. Where sources disagreed on a session date, the rows give only what they agree on and say so. Several albums whose title is the tune's title (Giuffre, O'Day, Scott/Burrell, Horn, Benton, Adams/Byrd, Edwards, Farmer, Hicks) are included on the assumption the title track is the song; check at matching time.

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
- No CJS page. Session day 1955-11-16 is now confirmed by jazzdisco.org (Miles Davis discography: Van Gelder Studio, Hackensack; Davis, Coltrane, Garland, Chambers, Philly Joe Jones). Extended research (November 2026): the catalog's `recorded` can be updated from '1955' to '1955-11-16'.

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
- **Extended research (November 2026), possible earlier recording:** jazzdisco.org's Dizzy Gillespie discography lists “52nd Street Theme” as track 7 of the Town Hall concert of **1945-06-22** (Gillespie, Parker, Byas, Haig, Curly Russell, Sid Catlett; issued 2006 on Uptown UPCD 27.51), earlier than the studio date. The same page puts the 1946-02-22 session on RCA Victor (matrix D6VB1682, takes 1 and 2; Victor 40-0130), not Musicraft, with Gillespie, Byas, Jackson, Haig, DeArango, Ray Brown and J.C. Heard. If a live concert counts, the earliest dated recording is the 1945 one; the catalog entry should be reviewed.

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
- **Extended research (November 2026):** jazzdisco.org's Dizzy Gillespie discography confirms 1945-01-09 in New York (matrix W-1226, listed as “Be-Bop (as Dizzy’s Fingers)”, Dizzy Gillespie Sextet) but names Irv Kluger, not Shelly Manne, on drums. The group is a sextet.

## Pending Spotify match

### 421. Shiny Stockings

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Count Basie and His Orchestra | Thad Jones (tp) solo | 1956-01-04 (master 2621-2, New York; resolved by the earlier sweep) | jazzdisco.org Verve 1956 https://www.jazzdisco.org/verve-records/discography-1956/ | April in Paris (Verve MGV 8012), 1957 | April in Paris | 5:14 (per a tracklist) | Big band swing; likely the first recording (unconfirmed) |
| Ella Fitzgerald with Count Basie | Quincy Jones (arr.) | 1963-07 (sources give 07-15/16 or 07-16/17; musicfactsdb: 1963-07-16; a Swiss database says 16.6.1963, conflict) | JazzStandards.com; Wikipedia https://en.wikipedia.org/wiki/Ella_and_Basie! (snippet); musicfactsdb https://musicfactsdb.com/Recording/Index/689255 | Ella and Basie! On the Sunny Side of the Street, 1963 | Ella and Basie |  | Vocal jazz / big band |
| Jon Hendricks (Hendricks lyric) |  | 1963-01 (day not found) | JazzStandards.com page text (Foster interview) | Recorded in Person at the Trident |  |  | Vocal jazz |
| Dexter Gordon | Dexter Gordon (ts), Bobby Hutcherson (vib), Barry Harris (p), Bob Cranshaw (b), Billy Higgins (d) | 1965-05-29 (Van Gelder Studio; the album was cut 05-28/29, track in the 05-29 group per a Blue Note discography listing) | Wikipedia https://www.wikipedia.com/wiki/Gettin%27_Around (snippet) | Gettin’ Around (Blue Note), 1966 | Gettin’ Around |  | Hard bop |
| Booker Ervin | Charles Tolliver (tp), Booker Ervin (ts), John Hicks (p), Red Mitchell (b), Lenny McBrowne (d) | 1966-12-14 (Pacific Jazz Studios, Los Angeles) | jazzdisco.org Booker Ervin https://jazzdisco.org/booker-ervin/catalog (snippet) | Structurally Sound (Pacific Jazz), 1967 | Structurally Sound |  | Hard bop / soul |
| Sarah Vaughan | Frank Foster (arr., cond.) | 1964-08-13/18 (album sessions at A&R, New York; track date not given) | AllMusic https://www.allmusic.com/album/r149464 (snippet); JazzStandards.com | Viva Vaughan | Viva Vaughan |  | Vocal jazz |
| Count Basie and His Orchestra (live, Palais de Chaillot, Paris) |  | 1960-03-29 | Jazz Music Archives https://www.jazzmusicarchives.com/album/count-basie/1960-03-29-live-at-palais-de-chaillot(live) (snippet) | Live at Palais de Chaillot (1999 issue) |  |  | Big band, live |
| Milt Jackson with Count Basie | Milt Jackson (vib) | 1978-01 (Group IV Studios, Hollywood) | search snippet (no page named) | Pablo, 1978 |  |  | Big band / vibes |

Dated candidates: 8 (Frank Foster's own 1978 album and Basie in London, 1956, not added: dates too broad or not confirmed)

### 422. Baubles, Bangles and Beads

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Peggy Lee |  | 1953-09-16 | Wikipedia | Capitol single, 1953 |  |  | Vocal pop; first dated recording |
| Gerry Mulligan Quartet | Gerry Mulligan (bs), Bob Brookmeyer (vtb), Bill Crow (b), Dave Bailey (d) | 1956-12-06 (live, Storyville, Boston; track not confirmed in the snippet's list) | Wikipedia https://en.wikipedia.org/wiki/Recorded_in_Boston_at_Storyville (snippet); JazzStandards.com sample title | At Storyville | At Storyville |  | Cool / West Coast |
| Wes Montgomery | not confirmed | 1957-12-30 (Fingerpickin' main session) or 1958-04 (a discography puts the track at 1958-04-18/22 in a Los Angeles session; conflict, not resolved) | Wikipedia https://en.wikipedia.org/wiki/Fingerpickin%27 (snippet) | Fingerpickin’ | Fingerpickin’ |  | Hard bop guitar |
| Frank Sinatra | Billy May (arr., cond.) | 1958-12-09/22/23 (album sessions, Capitol Studio A, Hollywood; track date not found) | Wikipedia mirror of Come Dance with Me! (snippet) | Come Dance with Me! | Come Dance with Me! |  | Vocal jazz |
| Sarah Vaughan | Quincy Jones (arr., cond.) | 1962-01 or 1962-02 (sources conflict; only 1962 agreed) | Wikipedia https://en.wikipedia.org/wiki/You%27re_Mine_You; Michael Minn discography (snippet) | You’re Mine You | You’re Mine You |  | Vocal jazz |
| Eliane Elias |  | session date not found |  | Dreamer | Dreamer |  | Contemporary |
| Pepper Adams Quintet | Pepper Adams (bs), Carl Perkins (p), Leroy Vinnegar (b), Mel Lewis (d) | 1957-07-10 | allaboutjazz.com via search snippet https://news.allaboutjazz.com/pepper-adams-in-hollywood.php | The Pepper Adams Quintet (Mode), 1957 | The Pepper Adams Quintet |  | West Coast hard bop |
| The Mastersounds | Buddy Montgomery (p), Wes Montgomery (g), Monk Montgomery (b) and others (conflicting lineups in snippets) | 1958-04-22 (one source says 04-18) | Wikipedia https://www.wikipedia.com/wiki/Kismet_(The_Mastersounds_album) (snippet) | Kismet (World Pacific), 1958 | Kismet |  | Jazz interpretation of Kismet |
| Ray Brown with the All-Star Big Band (Cannonball Adderley guest) | Ray Brown (cello), Cannonball Adderley (as), Ernie Wilkins (arr., cond.), Hank Jones (p) and others | 1962-01-22 | jazzdisco.org Verve 1962 https://www.jazzdisco.org/verve-records/discography-1962/ (inferred from a "same as above" marker) | Ray Brown with the All-Star Big Band (Verve), 1962 | Ray Brown with the All-Star Big Band |  | Big band |
| Oscar Peterson Trio | Oscar Peterson (p), Ray Brown (b), Ed Thigpen (d) | 1962-09-27 (Chicago) | jazzdisco.org Verve 1962 https://www.jazzdisco.org/verve-records/discography-1962/ (inferred from a "same as above" marker) | Affinity (Verve), 1963 | Affinity |  | Piano trio |
| Count Basie and His Orchestra | Roy Eldridge (tp), Eddie "Lockjaw" Davis (ts), Chico O'Farrill (arr.) | 1966-09 | search snippet (title/date only) | album not identified |  |  | Big band |
| Benny Carter and Oscar Peterson | Benny Carter (as), Oscar Peterson (p) | 1986-11 | search snippet (Wikipedia-derived) | Benny Carter Meets Oscar Peterson (Pablo), 1986 | Benny Carter Meets Oscar Peterson |  | Mainstream duo |

Dated candidates: 10 (Eliane Elias, Mulligan 1962-02-24 unissued, Dukes of Dixieland, Dick Jacobs, Kirby Stone Four 1958, Herbie Mann/Buddy Collette 1957 left undated or year-only)

### 423. Cry Me a River

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Julie London | Barney Kessel (g), Ray Leatherwood (b) | 1955 (sources conflict: Wikipedia mirror says 08-08/09 at Western Recorders, Hollywood; Fresh Sound liner notes say July; only 1955 agreed) | Wikipedia https://en.wikipedia.org/wiki/Julie_Is_Her_Name (snippet); Fresh Sound (snippet) | Liberty single, 1955; album Julie Is Her Name (1955) | The Very Best of Julie London |  | Vocal jazz; first recording found |
| Ella Fitzgerald | Lou Levy (p), Herb Ellis (g), Joe Mondragon (b), Gus Johnson (d) | 1961-06-22/23 (Los Angeles) | Wikipedia https://en.wikipedia.org/wiki/Clap_Hands,_Here_Comes_Charlie! (snippet); MusicBrainz (snippet) | Clap Hands, Here Comes Charlie!, 1961 | Clap Hands, Here Comes Charlie! |  | Vocal jazz |
| Dinah Washington | Belford Hendricks (arr.) | 1959-04-07 (Fine Recording Studios, New York) | Presto listing of The Complete Dinah Washington on Mercury Vol. 6 https://www.prestomusic.com/jazz/products/8534352--the-complete-dinah-washington-on-mercury-vol-6-1958-1960 (snippet) | Mercury single / Jazz for Broken Hearts, 1959 | Verve Remixed 4 (as on JazzStandards.com); What a Diff'rence a Day Makes! |  | Vocal jazz / R&B |
| Sonny Stitt |  | session date not found |  |  | Legends of Acid Jazz |  | Soul jazz |
| Diana Krall | Diana Krall (v, p), Russell Malone (g), Christian McBride (b), Claus Ogerman (arr.) | 2001-01-22 (one database; studio location conflicts: New York vs Capitol Studios) | Radio Swiss Jazz database https://radioswissjazz.ch/en/music-database/title/7444aefd619900cf71abd73c18b0452ec925 (snippet) | The Look of Love (Verve), 2001 | The Look of Love |  | Contemporary vocal |
| Joe Cocker (Mad Dogs & Englishmen) |  | 1970-03-27/28 (Fillmore East, New York) | Wikipedia https://en.wikipedia.org/wiki/Cry_Me_a_River_(Arthur_Hamilton_song) | Mad Dogs & Englishmen, 1970 |  |  | Rock (not jazz; fallback only) |
| Dexter Gordon | Dexter Gordon (ts), Carl Perkins (p), Leroy Vinnegar (b), Chuck Thompson (d) (per library record snippet) | 1955-11-11/12 | Wikipedia https://en.wikipedia.org/wiki/Dexter_Blows_Hot_and_Cool (snippet) | Dexter Blows Hot and Cool (Dootone), 1955 | Dexter Blows Hot and Cool |  | Hard bop / West Coast |

Dated candidates: 6 (fewer than 8: about 12 versions tried, including Ray Charles 1963 (track not confirmed on the album), Sonny Stitt (live album, no date found), Barbra Streisand, Sarah Vaughan, Tommy Flanagan and Wikipedia's pop covers; no jazz-label discography listed further dated versions). Julie London counts as 1955 (sources conflict on July/August).

### 424. Stablemates

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Miles Davis Quintet | Miles Davis (tp), John Coltrane (ts), Red Garland (p), Paul Chambers (b), Philly Joe Jones (d) | 1955-11-16 | jazzdisco.org Miles Davis https://www.jazzdisco.org/miles-davis/discography/ (Van Gelder Studio, Hackensack; confirmed) | Miles: The New Miles Davis Quintet (Prestige), 1956 | Miles: The New Miles Davis Quintet |  | Hard bop; first recording |
| Paul Chambers (with Coltrane) | John Coltrane (ts), Kenny Drew (p), Philly Joe Jones (d) | 1956-03 (Wikipedia: March 1 or 2; Fresh Sound liner data: March 2; Western Recorders, Los Angeles) | Wikipedia https://en.wikipedia.org/wiki/Chambers%27_Music; Fresh Sound (snippet) | Chambers’ Music (Jazz West), 1956 | Chambers' Music: A Jazz Delegation from the East |  | Hard bop |
| Dizzy Gillespie |  | 1956-05-18/19, 1956-06-06 or 1957-04-07/08 (album sessions; track-by-track date unresolved, so not counted) | Wikipedia; thejazztome.info https://thejazztome.info/dizzy-gillespie-dizzy-in-greece/ (snippet) | Dizzy in Greece (Verve), 1957 | Dizzy in Greece |  | Big band / hard bop |
| Benny Golson | Lee Morgan (tp), Ray Bryant (p), Percy Heath (b), Philly Joe Jones (d) | 1958-11-17 (Nola's Penthouse, NYC) | Wikipedia https://en.wikipedia.org/wiki/Benny_Golson_and_the_Philadelphians; MusicBrainz https://musicbrainz.org/release/35532791-82b6-4874-a2d5-cddda46b518f (snippet) | Benny Golson and the Philadelphians (United Artists), 1958 | Benny Golson and the Philadelphians |  | Hard bop; composer’s own |
| Blue Mitchell | Blue Mitchell (tp), Dick Spencer (as), Victor Feldman (p), John Heard (b), Dick Berk (d) | 1977-04-28/29 (one source says 28-30) | Wikipedia https://en.wikipedia.org/wiki/Stablemates_(album) (snippet) | Stablemates (Discomate; Candid CD 2006) | Stablemates |  | Hard bop |
| Miles Davis Quintet (live, Cafe Bohemia radio broadcast) | Miles Davis (tp), John Coltrane (ts), Red Garland (p), Paul Chambers (b), Philly Joe Jones (d) | 1956-09-29 | jazzdisco.org Miles Davis https://www.jazzdisco.org/miles-davis/discography/ | The Unissued Cafe Bohemia Broadcasts (Domino, 2013) | The Unissued Cafe Bohemia Broadcasts |  | Hard bop, live |
| Mal Waldron Quintet | Mal Waldron (p), Idrees Sulieman (tp), Gigi Gryce (as), Julian Euell (b), Arthur Edgehill (d) | 1956-11-09 | Wikipedia https://en.wikipedia.org/wiki/Mal-1 (search; some sources say only November 1956) | Mal-1 (Prestige), 1957 | Mal-1 |  | Hard bop |
| Benny Golson (Paris session) | Roger Guerin (tp), Bobby Timmons (p) and others (MusicBrainz) | 1958-12-12 | MusicBrainz https://musicbrainz.org/release/35532791-82b6-4874-a2d5-cddda46b518f (snippet) | Benny Golson and the Philadelphians (bonus/second version) | Benny Golson and the Philadelphians |  | Hard bop |
| Jackie McLean | Jackie McLean (as), Walter Bishop Jr. (p), Jimmy Garrison (b), Art Taylor (d) | 1959-10-20 | Wikipedia https://en.wikipedia.org/wiki/Swing,_Swang,_Swingin%27 (snippet) | Swing, Swang, Swingin' (Blue Note), 1960 | Swing, Swang, Swingin' | 5:47 | Hard bop |

Dated candidates: 8 (Miles 1955, Chambers 1956-03, Miles 1956-09, Waldron, Golson x2, McLean, Mitchell; Dizzy in Greece not counted)

### 425. Travelin’ Light

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Paul Whiteman and His Orchestra with Billie Holiday | Trummy Young (tb); Jimmy Mundy arr. | 1942-06-12 | Wikipedia https://en.wikipedia.org/wiki/Trav%27lin%27_Light_(song); billieholiday.be https://billieholiday.be/session/0057_1942-jun-12.html (search) | Capitol 143, 1942 |  | ~3:00 | Swing vocal; first recording |
| Ella Fitzgerald (Johnny Mercer Song Book) | Nelson Riddle (arr., cond.), Paul Smith (p) | 1964-10-19/21 (Radio Recorders, Los Angeles; album sessions, track date not given) | Wikipedia https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_the_Johnny_Mercer_Song_Book (snippet) | Ella Fitzgerald Sings the Johnny Mercer Song Book (Verve), 1964 | Ella Fitzgerald Sings the Johnny Mercer Song Book |  | Vocal jazz |
| Charlie Spivak and His Orchestra |  | 1943-46 compilation; date not found |  |  |  |  | Big band |
| Page Cavanaugh Trio |  | session date not found |  | Live |  |  | Piano trio vocal |
| Gil Evans |  | session date not found |  |  |  |  | Big band / cool |
| Diane Schuur and the Count Basie Orchestra |  | 1987 (not verified) |  | Diane Schuur and the Count Basie Orchestra |  |  | Contemporary vocal |
| Jimmy Giuffre 3 | Jimmy Giuffre (cl, ts), Bob Brookmeyer (vtb), Jim Hall (g) (not read; presumed from album) | 1957-12-02 (New York) | Wikipedia https://www.wikipedia.com/wiki/Trav%27lin%27_Light_(Jimmy_Giuffre_3_album) (snippet; title track presumed to be this song) | Trav'lin' Light (Verve), 1958 | Trav'lin' Light |  | Cool / chamber jazz |
| Anita O'Day | Johnny Mandel, Russ Garcia (arr.) | 1961-01-18/19 (Los Angeles) | Wikipedia https://en.wikipedia.org/wiki/Trav%27lin%27_Light_(Anita_O%27Day_album) (snippet; title track presumed) | Trav'lin' Light (Verve), 1961 | Trav'lin' Light |  | Vocal jazz |
| Shirley Scott and Kenny Burrell | Shirley Scott (org), Kenny Burrell (g) | 1964-02-17 (Van Gelder Studio, Englewood Cliffs) | Wikipedia https://en.wikipedia.org/wiki/Travelin%27_Light_(Shirley_Scott_%26_Kenny_Burrell_album) (snippet; title track presumed) | Travelin' Light (Prestige), 1965 | Travelin' Light |  | Soul jazz |
| Shirley Horn | Shirley Horn (v, p) | 1965-02-09 and 1965-10-19 (provisional; Bell Sound, New York) | Wikipedia https://en.wikipedia.org/wiki/Travelin%27_Light_(Shirley_Horn_album) (snippet; single source) | Travelin' Light (Mercury), 1965 | Travelin' Light |  | Vocal jazz |
| Zoot Sims | Zoot Sims (ts) | 1978-04-10 (New York) | Radio Swiss Jazz database (snippet; page https://www.radioswissjazz.ch/en/music-database/title/77949bb3b0cd8f9950c863beae30842a0e09) | album not identified |  |  | Mainstream tenor |

Dated candidates: 9 (the Giuffre, O'Day, Scott/Burrell and Horn albums are named Travelin' Light, so the track is presumed the title song; verify when matching. billieholiday.be fetch refused the connection)

### 426. Blue in Green

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Miles Davis | Bill Evans (p), John Coltrane (ts), Paul Chambers (b), Jimmy Cobb (d) — Wikipedia says Cannonball Adderley is absent | 1959-03-02 | Wikipedia; jazzdisco.org Miles Davis https://www.jazzdisco.org/miles-davis/discography/ | Kind of Blue (Columbia), 1959-08-17 | Kind of Blue | 5:37 (not verified) | Modal; first recording |
| Bill Evans Trio | Bill Evans (p), Scott LaFaro (b), Paul Motian (d) | 1959-12-28 | jazzdisco.org Bill Evans https://www.jazzdisco.org/bill-evans/discography/ (Reeves Sound Studios, NYC); Wikipedia | Portrait in Jazz (Riverside), 1960 | Portrait in Jazz |  | Modal / piano trio |
| John McLaughlin |  | 1970 (Wikipedia year; JazzStandards.com sample is from My Goal’s Beyond) | Wikipedia | My Goal’s Beyond | My Goal’s Beyond |  | Fusion / acoustic |
| Cassandra Wilson |  | 1986 (Wikipedia year) | Wikipedia |  |  |  | Vocal jazz |
| Gonzalo Rubalcaba |  | 1991 (year only) | Wikipedia | The Blessing | The Blessing |  | Latin / contemporary |
| Marian McPartland |  | 2008 (year only) | Wikipedia | Twilight World | Twilight World |  | Contemporary piano |
| Bill Evans (live, Village Vanguard) | Bill Evans (p), Eddie Gomez (b), Philly Joe Jones (d) | 1967-05-19 | jazzdisco.org Bill Evans https://www.jazzdisco.org/bill-evans/discography/ | The Secret Sessions (Milestone, 1996) | The Secret Sessions: Live at the Village Vanguard 1966-1975 |  | Piano trio, live |
| Bill Evans (live, Camp Fortune, Ottawa) | Bill Evans (p), Eddie Gomez (b), Marty Morell (d) | 1974-08 | jazzdisco.org Bill Evans https://www.jazzdisco.org/bill-evans/discography/ | Blue in Green: The Concert in Canada (Milestone, 1991) | Blue in Green: The Concert in Canada |  | Piano trio, live |
| Bill Evans and Toots Thielemans | Bill Evans (p), Toots Thielemans (harmonica), Marc Johnson (b), Eliot Zigmund (d) | 1978-10-30 / 11-02 | Wikipedia https://en.wikipedia.org/wiki/Affinity_(Bill_Evans_album) (track mislabelled "Blue and Green") | Affinity (Warner Bros., 1979) | Affinity | ~4:09 | Mainstream / harmonica |
| Bill Evans Trio (live, Balboa Jazz Club, Madrid) | Bill Evans (p), Marc Johnson (b), Joe LaBarbera (d) | 1979-12-12 | jazzdisco.org Bill Evans https://www.jazzdisco.org/bill-evans/discography/ | Live at Balboa Jazz Club Vol. 3 (Ivory) | Live at Balboa Jazz Club (verify) |  | Piano trio, live |
| Tierney Sutton | Tierney Sutton (v), Christian Jacob (p), Trey Henry (b) | 2000-11-14/16 | AllMusic https://www.allmusic.com/album/blue-in-green-mw0000011721 (snippet); ECU library catalogue (snippet) | Blue in Green (Telarc), 2001 | Blue in Green | | Vocal jazz (Meredith d'Ambrosio lyric) |
| Jack DeJohnette, Ravi Coltrane, Matthew Garrison | Jack DeJohnette (d, p), Ravi Coltrane (saxes), Matthew Garrison (b, electronics) | 2015-10 | ECM listing https://ecmrecords.com/product/in-movement-jack-dejohnette-ravi-coltrane-matthew-garrison/ (snippet) | In Movement (ECM), 2016 | In Movement | ~5:57 | Contemporary post-bop |

Dated candidates: 12 (8 with a day or month: Miles, Evans 1959/1967/1974/1978/1979, Sutton, DeJohnette; plus 4 year-only: McLaughlin, Cassandra Wilson, Rubalcaba, McPartland). McLaughlin My Goal's Beyond: Wikipedia infobox says March 1971, other sources say 1970 (conflict, left undated). Wikipedia's list of covers (Ambrosetti 1965, Kevin Eubanks 1982, Art Farmer 1983, Hersch 1986, Rubalcaba 1991, Terrasson 2015) gives years only.

### 427. A Fine Romance

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Fred Astaire | Johnny Green’s orchestra per MusicBrainz (credit varies) | 1936-07-28 | Wikipedia https://en.wikipedia.org/wiki/A_Fine_Romance_(song) | Brunswick 7716 |  | ~3:00 | Swing; earliest found |
| Bing Crosby and Dixie Lee Crosby with Victor Young |  | 1936-08-19 | Wikipedia https://en.wikipedia.org/wiki/A_Fine_Romance_(song) |  |  |  | Pop |
| Billie Holiday and Her Orchestra | Bunny Berigan (tp) | 1936-09-29 | Wikipedia https://en.wikipedia.org/wiki/A_Fine_Romance_(song); bunnyberiganmrtrumpet.com https://bunnyberiganmrtrumpet.com/2019/04/19/a-fine-romance-1936-billie-holiday-with-bunny-berigan/ (search) | Vocalion 3333 |  |  | Swing vocal |
| Marian McPartland |  | 1952 (year only; Savoy trio sessions were 1952-12-12 and 12-22 per jazzdisco.org snippet, tune not tied to either) | Wikipedia; jazzdisco.org Savoy 1952 https://www.jazzdisco.org/savoy-records/discography-1952/ (snippet) |  |  |  | Bebop / mainstream piano |
| Count Basie and Joe Williams | Joe Williams (v), Count Basie orchestra | 1956-04-28 (Capitol Studios, Hollywood; Wikipedia-derived track listing; Swiss database says 1957: conflict) | Wikipedia https://en.wikipedia.org/wiki/The_Greatest!!_Count_Basie_Plays,_Joe_Williams_Sings_Standards (snippet) | The Greatest!! Count Basie Plays, Joe Williams Sings Standards (Verve) | The Greatest!! Count Basie Plays, Joe Williams Sings Standards |  |  |  | Big band blues vocal |
| Louis Armstrong and Ella Fitzgerald | Oscar Peterson (p), Herb Ellis (g), Ray Brown (b), Louis Bellson (d) | 1957-07-23 to 08-13 (four sessions: 07-23, 07-31, 08-01, 08-13; track date not given) | uDiscover Music https://www.udiscovermusic.com/louis-armstrong/ella-and-louis-again/ (snippet) | Ella and Louis Again | Ella and Louis Again |  | Vocal jazz |
| Frank Sinatra | Johnny Mandel (arr.) | 1960-12-20 or 21 (Ring-a-Ding-Ding!; fan wiki gives both dates; released 1961) | sinatra.fandom.com https://sinatra.fandom.com/wiki/A_Fine_Romance (snippet) | Ring-a-Ding-Ding! (Reprise), 1961 | Ring-a-Ding-Ding! |  | Vocal jazz |
| Dave Brubeck Quartet | Dave Brubeck (p), Paul Desmond (as), Bob Bates (b), Joe Dodge (d) | 1954-10-12 (musicfactsdb; Brubeck Time sessions were 1954-10-12/14 and 11-10) | musicfactsdb https://musicfactsdb.com/Recording/Index/644565 (snippet) | Brubeck Time (Columbia), 1955 | Brubeck Time |  | Cool / West Coast |
| Oscar Peterson Trio | Oscar Peterson (p) and trio | 1959-07/08 (Chicago; album sessions, track date not given) | search snippet (Oscar Peterson Plays the Jerome Kern Songbook, Verve 1960) | Oscar Peterson Plays the Jerome Kern Songbook (Verve), 1960 | Oscar Peterson Plays the Jerome Kern Song Book |  | Piano trio |
| Ella Fitzgerald (Jerome Kern Song Book) | Nelson Riddle (arr., cond.) | 1963-01-05 (Radio Recorders, Los Angeles) | jazzdisco.org Verve 1963 https://www.jazzdisco.org/verve-records/discography-1963 (snippet) | Ella Fitzgerald Sings the Jerome Kern Song Book (Verve), 1963 | Ella Fitzgerald Sings the Jerome Kern Song Book |  | Vocal jazz |
| Erroll Garner | Erroll Garner (p), Eddie Calhoun (b) | 1964-08 | search snippet (Jazz Journal https://jazzjournal.co.uk/2020/09/03/erroll-garner-plays-gershwin-kern/; tune not confirmed on the Mack Avenue release) | Plays Gershwin and Kern (Mack Avenue, 2020) | Plays Gershwin and Kern |  | Piano trio |

Dated candidates: 11 (McPartland left year-only; Erroll Garner track not confirmed)

### 428. I’ll Never Smile Again

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Glenn Miller and His Orchestra | Ray Eberle (v) | 1940-02-19 | Wikipedia https://en.wikipedia.org/wiki/I%27ll_Never_Smile_Again; DAHR Victor matrix BS-047069 https://adp.library.ucsb.edu/index.php/matrix/refer/200042352 (search listing) | Bluebird, 1940-04-12 |  | ~3:00 | Swing; first recording |
| Tommy Dorsey and His Orchestra | Frank Sinatra (v), the Pied Pipers | 1940-05-23 | Wikipedia https://en.wikipedia.org/wiki/I%27ll_Never_Smile_Again; DAHR date listing https://adp.library.ucsb.edu/index.php/date/browse/1940-05-23 (search) | Victor 26628, 1940 | The Song Is You | ~3:10 | Swing vocal |
| The Ink Spots |  | 1940-08 | Wikipedia https://en.wikipedia.org/wiki/I%27ll_Never_Smile_Again (month only) |  |  |  | Vocal group |
| Billie Holiday | Ray Ellis (arr., cond.) | 1959-03-03 (Metropolitan Studio, New York) | billieholiday.be https://billieholiday.be/session/0178_1959-mar-03.html (search snippet) | Last Recording (MGM EP, 1959; not Verve) | Last Recording |  | Vocal jazz |
| Bill Evans (Interplay) | Freddie Hubbard (tp), Bill Evans (p), Jim Hall (g), Percy Heath (b), Philly Joe Jones (d) | 1962-07-16/17 (Nola Penthouse Sound Studios, NYC; Wikipedia gives 1963 = release year) | jazzdisco.org Bill Evans https://www.jazzdisco.org/bill-evans/discography/ | Interplay (Riverside), 1963 | Interplay |  | Post-bop quintet |
| George Shearing Quintet |  | session date not found |  | As Requested | As Requested |  | Cool / mainstream |
| Quintette du Hot Club de France |  | 1947-07-18 | musicfactsdb https://musicfactsdb.com/Recording/Index/3313971 (snippet) |  |  |  | Gypsy jazz |
| Dave Brubeck Quartet (live, College of the Pacific) | Dave Brubeck (p), Paul Desmond (as), Ron Crotty (b), Joe Dodge (d) (not read; presumed) | 1953-12 (Stockton, CA; Wikipedia gives the album as 1954 = release year) | search snippet (recording month) ; Wikipedia song article | Jazz at the College of the Pacific (Fantasy), 1954 | Jazz at the College of the Pacific |  | Cool / West Coast, live |
| Frank Sinatra | Gordon Jenkins (arr.), Nelson Riddle (cond.) | 1959-03-24/26 or 1959-05-14 (album sessions; probably 05-14, inferred, not confirmed) | Wikipedia https://en.wikipedia.org/wiki/No_One_Cares (snippet) | No One Cares (Capitol), 1959 | No One Cares |  | Vocal / saloon ballads |

Dated candidates: 8 (George Shearing left undated; a DAHR matrix page for a Fats Waller version returned 403 Forbidden)

### 429. Blue Room

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| The Revelers |  | 1926-06-08 | Wikipedia https://en.wikipedia.org/wiki/Blue_Room_(1926_song); DAHR Lorenz Hart listing | Victor 20082 |  | ~3:00 | Vocal quartet; first recording |
| Dorsey Brothers Orchestra |  | 1933-10-17 | Wikipedia https://en.wikipedia.org/wiki/Blue_Room_(1926_song) | Brunswick 6722 |  |  | Dance band / early swing |
| Isham Jones and His Orchestra |  | 1934-07-16 | Wikipedia https://en.wikipedia.org/wiki/Blue_Room_(1926_song) | Victor 24701 |  |  | Dance band |
| Benny Goodman Orchestra (Carnegie Hall) |  | 1938-01-16 | Wikipedia https://en.wikipedia.org/wiki/Blue_Room_(1926_song) |  |  |  | Swing (live) |
| Bud Freeman Trio |  | session date not found |  | The Commodore Story |  |  | Chicago / swing |
| Miles Davis Sextet | Miles Davis (tp), Bennie Green (tb), Sonny Rollins (ts), John Lewis (p), Percy Heath (b), Roy Haynes (d) | 1951-01-17 (Apex Studios, NYC; takes 1 and 2) | jazzdisco.org Miles Davis https://www.jazzdisco.org/miles-davis/discography/ | Take 1: Blue Period (Prestige); take 2: Miles Davis and Horns (Prestige), 1956 | Miles Davis and Horns / Dig |  | Bebop |
| Hank Jones (solo piano) | Hank Jones (p) | 1947 (probably September-October, NYC) | jazzdisco.org Verve 1947-1948 https://www.jazzdisco.org/verve-records/discography-1947-1948/ | Mercury 1132 single; Hank Jones' Piano (Mercury MG-25022) | Hank Jones Piano / Urbanity |  | Bebop / mainstream piano |
| Thad Jones | Thad Jones (tp) and others (not read) | 1956-03-13 | search snippet of a Blue Note discography page (album inferred as Detroit-New York Junction; not stated) | Blue Note, 1956 | Detroit-New York Junction (unconfirmed) |  | Hard bop (snippet) |
| Ella Fitzgerald (Rodgers and Hart Song Book) | Ella Fitzgerald (v), Buddy Bregman (arr., cond.) | 1956-08-31 (Capitol Studios, Hollywood; album sessions 1956-08-21/31) | search snippet (single discography entry; Wikipedia album page https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_the_Rodgers_%26_Hart_Song_Book gives the range) | Ella Fitzgerald Sings the Rodgers and Hart Song Book (Verve), 1956 | Ella Fitzgerald Sings the Rodgers and Hart Song Book |  | Vocal jazz (snippet) |
| Red Garland Trio with Eddie "Lockjaw" Davis | Red Garland (p), Sam Jones (b), Art Taylor (d) | 1959-12-11 (Van Gelder Studio, Englewood Cliffs) | jazzdisco.org Red Garland https://www.jazzdisco.org/red-garland/catalog/ | The Red Garland Trio + Eddie "Lockjaw" Davis (Moodsville), 1960 | Moodsville Volume 1 |  | Piano trio |

Dated candidates: 9 (a DAHR fetch returned 403 Forbidden; Bud Freeman left undated)

### 430. Dear Old Stockholm

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Stan Getz | Stan Getz (ts), Bengt Hallberg (p), Gunnar Johnson (b), Jack Noren (d) (a Jazz Journal search snippet names Yngve Akerberg on bass: bassist conflict) | 1951-03-23 (Stockholm; issued as "Ack Varmeland Du Skona" / Dear Old Stockholm) | jazzdisco.org Stan Getz https://www.jazzdisco.org/stan-getz/discography/ | Roost / Swedish Metronome | Stan Getz with European Friends / The Song Is You |  | Cool; first jazz recording found |
| Miles Davis Sextet | Miles Davis (tp), J.J. Johnson (tb), Jackie McLean (as), Gil Coggins (p), Oscar Pettiford (b), Kenny Clarke (d) | 1952-05-09 (WOR Studios, NYC) | jazzdisco.org Miles Davis https://www.jazzdisco.org/miles-davis/discography/ (confirms plosin.com) | Blue Note 10-in. | Miles Davis Vol. 1 |  | Bebop / early hard bop |
| Miles Davis Quintet | Miles Davis (tp), John Coltrane (ts), Red Garland (p), Paul Chambers (b), Philly Joe Jones (d) | 1956-06-05 (Columbia 30th Street Studio) | jazzdisco.org Miles Davis https://www.jazzdisco.org/miles-davis/discography/; jazzdisco.org Red Garland https://www.jazzdisco.org/red-garland/catalog/ | ’Round About Midnight (Columbia), 1957 | ’Round About Midnight | ~7:50 (per a catalogue snippet) | Hard bop |
| John Coltrane | John Coltrane (ts), McCoy Tyner (p), Jimmy Garrison (b), Roy Haynes (d) | 1963-04-29 (Van Gelder Studio, Englewood Cliffs) | jazzdisco.org search snippet; Wikipedia Impressions article https://en.wikipedia.org/wiki/Impressions_(John_Coltrane_album) (snippet) | Impressions (Impulse!, CD bonus track 2000); Dear Old Stockholm (Impulse! 1993) | Impressions / Dear Old Stockholm | ~10:33 | Post-bop |
| Quincy Jones and His Orchestra |  | session date not found |  | Jazz ’Round Midnight |  |  | Big band |
| Philly Joe Jones Quintet |  | session date not found |  | Philly Joe Jones |  |  | Hard bop |
| Paul Chambers Quartet | Paul Chambers (b), Kenny Burrell (g), Hank Jones (p), Art Taylor (d) | 1957-07-14 (Van Gelder Studio, Hackensack) | search snippet (Wikipedia Bass on Top, https://www.wikipedia.com/wiki/Bass_on_Top) | Bass on Top (Blue Note BLP 1569), 1957 | Bass on Top | 6:44 | Hard bop |
| Red Garland Trio (live, Keystone Korner) | Red Garland (p), Leroy Vinnegar (b), Philly Joe Jones (d) | 1977-05 | jazzdisco.org Red Garland https://www.jazzdisco.org/red-garland/catalog/ | Groovin' Red (Key'stone, Japan) |  |  | Piano trio, live |
| Red Garland Trio (live, Keystone Korner) | Red Garland (p), Leroy Vinnegar (b), Philly Joe Jones (d) | 1977-12-06/10 | jazzdisco.org Red Garland https://www.jazzdisco.org/red-garland/catalog/ | Swingin' On The Korner: Live At Keystone Korner (Elemental, 2014) | Swingin' on the Korner |  | Piano trio, live |
| Jutta Hipp (not confirmed on album) | Jutta Hipp (p), Peter Ind (b), Ed Thigpen (d) | 1956-04-05 (album session; whether this track is on it not confirmed) | Wikipedia song article lists Hipp; At the Hickory House Wikipedia (snippet) | At the Hickory House (Blue Note) | At the Hickory House |  | Piano trio, live (not counted) |

Dated candidates: 7 (fewer than 8: about 14 versions tried, including Hipp, Quincy Jones, Philly Joe Jones, Bill Evans Stockholm 1964, JATP 1957-10-20 Chicago and Getz Birdland 1955-01-23; the rest are on unissued or obscure releases in jazzdisco.org).

### 431. Why Do I Love You?

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Charlie Parker's Jazzers (with Latin percussion) | Charlie Parker (as), Walter Bishop Jr. (p), Teddy Kotick (b), Roy Haynes (d), Luis Miranda (conga), Jose Mangual (bongo) | 1951-03-12 (NYC) | jazzdisco.org Charlie Parker https://www.jazzdisco.org/charlie-parker/discography/ | Fiesta / The Magnificent Charlie Parker (Clef/Verve) | Charlie Parker: The Verve Years 1950-51 / Complete Jerome Kern Songbooks |  | Bebop with Latin rhythm |
| Blue Mitchell | Blue Mitchell (tp), Junior Cook (ts), Cedar Walton (p), Gene Taylor (b), Roy Brooks (d) | 1962-08-28/30 (Plaza Sound Studios, NYC) | Wikipedia https://en.wikipedia.org/wiki/The_Cup_Bearers (snippet) | The Cup Bearers (Riverside), 1963 | The Cup Bearers | ~5:28 | Hard bop |
| Margaret Whiting | Margaret Whiting (v), Russell Garcia (arr., cond.) | 1960-02-09 (Los Angeles) | jazzdisco.org Verve 1960 https://www.jazzdisco.org/verve-records/discography-1960/ | Margaret Whiting Sings the Jerome Kern Song Book Vol. 1 (Verve MGV-4039), 1960 | Margaret Whiting Sings the Jerome Kern Songbook |  | Vocal pop/jazz |
| Judi Silvano |  | session date not found |  | Let Yourself Go |  |  | Contemporary vocal |
| Nat Shilkret and the Victor Orchestra |  | 1927-12-13 | DAHR Victor matrix BVE-41170 https://adp.library.ucsb.edu/index.php/matrix/refer/800015401 (read in earlier sweep) | Victor 21215 |  |  | Dance band; earliest found |
| Kenn Sisson Orchestra |  | 1927-12-27 | DAHR Brunswick matrix E25775 https://adp.library.ucsb.edu/index.php/matrix/refer/2000225423 (earlier sweep) | Brunswick |  |  | Dance band |
| Miles Davis Nonet (Royal Roost radio broadcast) | Miles Davis (tp), Mike Zwerin (tb), Junior Collins (fhn), John Barber (tuba), Lee Konitz (as), Gerry Mulligan (bs), John Lewis (p), Al McKibbon (b), Max Roach (d), Kenny Pancho Hagood (v), Gil Evans (arr.) | 1948-09-04 | jazzdisco.org Miles Davis https://www.jazzdisco.org/miles-davis/discography/ | The Real Birth of the Cool / Rare Broadcast Performances | The Real Birth of the Cool (verify) |  | Cool jazz nonet, live |
| Dave Brubeck Quartet | Dave Brubeck (p), Paul Desmond (as), Bob Bates (b), Joe Dodge (d) | 1954-10-12/14 (album sessions; musicfactsdb snippet says 10-14) | Wikipedia https://en.wikipedia.org/wiki/Brubeck_Time (search); musicfactsdb https://musicfactsdb.com/Recording/Index/644562 | Brubeck Time (Columbia), 1955 | Brubeck Time |  | Cool / West Coast |
| Erroll Garner | Erroll Garner (p), Eddie Calhoun (b) | 1964-08 (Chicago; Jazz Journal: Aug 5-6, 1964) | Jazz Journal https://jazzjournal.co.uk/2020/09/03/erroll-garner-plays-gershwin-kern/ (snippet; track-level date not given) | Plays Gershwin and Kern (Mack Avenue, 2020 bonus track) | Plays Gershwin and Kern |  | Piano trio |

Dated candidates: 8 (Judi Silvano left undated; DAHR matrices for Shilkret and Sisson were read in the earlier sweep; this session's DAHR fetch returned 403)

### 432. Black and Blue

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Louis Armstrong and His Orchestra |  | 1929-07-22 | DAHR (OKeh W402535); search | OKeh 8714 (flip of “Ain’t Misbehavin’”) | The Essential Louis Armstrong | ~3:20 | Early jazz; first recording found |
| Ethel Waters |  | 1930-04-01 (New York) | DAHR Columbia matrix W150160 https://adp.library.ucsb.edu/index.php/matrix/refer/2000039706 (search snippet); 45worlds https://mail.45worlds.com/78rpm/record/2184d | Columbia 2184-D (with "Porgy"), 1930 |  |  | Vocal blues |
| Frankie Laine |  | 1946 (year only) | Wikipedia |  |  |  | Vocal pop |
| Louis Armstrong (Satch Plays Fats) | Louis Armstrong (tp, v), Trummy Young (tb), Billy Kyle (p), Arvell Shaw (b), Barrett Deems (d) | 1955-04-26 (provisional, single user-maintained database; album sessions 1955-04-26 and 05-03) | brainz.musichoarders.xyz https://brainz.musichoarders.xyz/release/b5b60e71-8bf1-41e8-a620-4bd8db30cf44 (snippet); Pure Pleasure reissue listing | Satch Plays Fats (Columbia), 1955 | Satch Plays Fats |  | Dixieland / New Orleans revival |
| Dinah Washington | (not read) | 1957-10-01/02/04 or 1957-11-20 (album sessions; track-level date not resolved; New York) | search snippet (Wikipedia https://en.wikipedia.org/wiki/Dinah_Washington_Sings_Fats_Waller; Ruppli/Novitsky via microgroove.jp) | Dinah Washington Sings Fats Waller (EmArcy), 1957 | The Fats Waller Songbook |  | Vocal R&B / jazz |
| Carmen McRae | Red Holloway (sax), Jack McDuff (org), Phil Upchurch (g), John Clayton (b), Paul Humphrey (d) | 1987-12 (live, Birdland West, Long Beach) | Wikipedia https://en.wikipedia.org/wiki/Fine_and_Mellow:_Live_at_Birdland_West (snippet) | Fine and Mellow: Live at Birdland West (Concord), 1988 | Fine and Mellow: Live at Birdland West | 7:37 | Vocal jazz, live |
| Reuben Reeves and the River Boys |  | 1929-08-13 (Chicago) | DAHR Brunswick matrix C4029 https://adpprod1.library.ucsb.edu/index.php/matrix/refer/2000238636 (search listing) | Brunswick, 1929 |  |  | Early jazz |
| Edith Wilson |  | 1929-12 (New York; day not shown) | DAHR Brunswick matrix E31558 https://adp.library.ucsb.edu/index.php/matrix/refer/2000230853 (search listing) | Brunswick, 1929-30 |  |  | Vocal blues (introduced the song in Hot Chocolates) |
| Louis Armstrong (live, Symphony Hall, Boston) | Louis Armstrong (tp, v) and his All Stars (not read) | 1947-11-30 | notebeast.com https://search.notebeast.com/recording/cf89bed2-b4e6-40b2-a607-69a409c73dce (search listing) | Satchmo at Symphony Hall (Decca) | Satchmo at Symphony Hall |  | Dixieland, live |

Dated candidates: 8 (Frankie Laine 1946 is year only; Armstrong 1955 day is provisional)

### 433. 52nd Street Theme

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Dizzy Gillespie Sextet | Dizzy Gillespie (tp), Don Byas (ts), Milt Jackson (vib), Al Haig (p), Bill DeArango (g), Ray Brown (b), J.C. Heard (d) | 1946-02-22 (NYC; RCA matrix D6VB1682, takes 1 and 2) | Wikipedia; jazzdisco.org Dizzy Gillespie https://www.jazzdisco.org/dizzy-gillespie/discography/ | RCA Victor 40-0130 (not Musicraft) | Dizzy Gillespie: The Bluebird Sessions (RCA Bluebird 07863-66528-2) |  | ~3:00 | Bebop; first recording |
| Charlie Parker Quintet (Onyx Club) | Charlie Parker (as), Miles Davis (tp), Duke Jordan (p), Tommy Potter (b), Max Roach (d), Kenny Hagood (v) | 1948-07-06 (Onyx Club, NYC; several takes) | jazzdisco.org Charlie Parker https://www.jazzdisco.org/charlie-parker/discography/ | Debut / Prestige (Bird on 52nd Street) | Bird on 52nd Street (verify) |  | Bebop live |
| Oscar Peterson Trio | Oscar Peterson (p), Herb Ellis (g), Ray Brown (b) | 1956 (live, Stratford Shakespearean Festival; day not found) | search snippet (MusicBrainz listing, https://mb.videolan.org/release/79fdc166-aab6-4d73-919b-3eb65e7b6b3f); this replaces the earlier "At Newport" guess | At the Stratford Shakespearean Festival (Verve), 1956 | Oscar Peterson at the Stratford Shakespearean Festival |  | Piano trio, live |
| Donald Byrd Quintet | Donald Byrd (tp) and quintet (not read) | 1958-10-22 (live, Olympia, Paris) | MusicBrainz https://musicbrainz.org/release/f2d75967-2c55-471c-ac14-be2bb5abdb0f (snippet) | Jazz in Paris: Parisian Thoroughfare (Brunswick LP 87 904) | Jazz in Paris: Parisian Thoroughfare | 6:42 | Hard bop, live |
| Paul Bley |  | session date not found |  | Paul Bley |  |  | Free / modern |
| Joe Lovano Nonet | Joe Lovano (ts), Tim Hagans (tp), Willie "Face" Smith (arr.) and others | 1999-11-03/04 (Avatar Studio A, New York) | Library catalogue record via search snippet (NYPL https://www.nypl.org/research/research-catalog/bib/b15384261) | 52nd Street Themes (Blue Note), 2000 | 52nd Street Themes |  | Contemporary |
| Dizzy Gillespie and Charlie Parker (live, Town Hall) | Dizzy Gillespie (tp), Charlie Parker (as), Don Byas (ts), Al Haig (p), Curly Russell (b), Sid Catlett (d) | 1945-06-22 | jazzdisco.org Dizzy Gillespie https://www.jazzdisco.org/dizzy-gillespie/discography/ (track 7 of the Uptown issue) | Dizzy Gillespie, Charlie Parker: Town Hall, New York City, June 22, 1945 (Uptown UPCD 27.51), 2006 | Town Hall, New York City, June 22, 1945 | ~2:14 (per a database) | Bebop, live; EARLIER than 1946-02-22 |
| Barry Ulanov's All Star Modern Jazz Musicians (WOR radio) | Dizzy Gillespie (tp), Charlie Parker (as), John LaPorta (cl), Lennie Tristano (p), Billy Bauer (g), Ray Brown (b), Max Roach (d) | 1947-09-20 | jazzdisco.org Dizzy Gillespie https://www.jazzdisco.org/dizzy-gillespie/discography/ | Lullaby in Rhythm Featuring Charlie Parker (Spotlite) |  |  | Bebop, broadcast |
| Charlie Parker Quintet (Royal Roost) | Charlie Parker (as), Miles Davis (tp), Duke Jordan (p), Tommy Potter (b), Max Roach (d) (jazzdisco lists the quintet; personnel for this date not read in detail) | 1948-09-04 | jazzdisco.org Charlie Parker https://www.jazzdisco.org/charlie-parker/discography/ | Savoy (The Complete Royal Roost) |  |  | Bebop, live |
| Charlie Parker Quintet (Royal Roost) | Charlie Parker (as), Kenny Dorham (tp), Al Haig (p), Tommy Potter (b), Max Roach (d) | 1948-12-25 | jazzdisco.org Charlie Parker https://www.jazzdisco.org/charlie-parker/discography/ | Savoy ZDS 4412 |  |  | Bebop, live |
| Bud Powell | Bud Powell (p), Fats Navarro (tp), Roy Haynes (d) (per database) | 1949-08-08 (WOR Studios, New York) | musicfactsdb https://musicfactsdb.com/Recording/Index/9112154 (snippet) | first released 1955 | The Amazing Bud Powell (verify) |  | Bebop |
| Thelonious Monk (London) | Thelonious Monk (p) | 1971-11-15 | Wikipedia https://en.wikipedia.org/wiki/List_of_compositions_by_Thelonious_Monk (cited via search snippet) | The London Collection: Volume One (Black Lion) | The London Collection Vol. 1 |  | Post-bop solo/trio |

Dated candidates: 11 (Paul Bley left undated; Eric Dolphy Uppsala 1961-09-04 appeared in a search result but was not added)

### 434. Out of This World

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Jo Stafford with Paul Weston |  | 1944-09 (day not found) | Wikipedia https://en.wikipedia.org/wiki/Out_of_This_World_(Johnny_Mercer_song) | Capitol, 1945 |  |  | Vocal pop; earliest found |
| Bing Crosby with John Scott Trotter |  | 1944-12-04 | Wikipedia https://en.wikipedia.org/wiki/Out_of_This_World_(Johnny_Mercer_song) | Decca |  |  | Vocal pop |
| Gerry Mulligan Concert Jazz Band | Bob Brookmeyer (vtb), Zoot Sims (ts), Mel Lewis (d) and others; Bill Holman arr. (per snippets) | 1960-07 (musicfactsdb; album sessions 1960-05-21 and 07-25/27 at Plaza Sound, New York; track date unresolved) | search snippets (musicfactsdb https://musicfactsdb.com/Recording/Index/6244928); Wikipedia | The Concert Jazz Band | The Concert Jazz Band |  | Cool big band |
| Cal Tjader (Clare Fischer arr.) |  | 1960-06-01/02 | Wikipedia https://en.wikipedia.org/wiki/Cal_Tjader_Plays_Harold_Arlen (snippet) | Cal Tjader Plays Harold Arlen (Fantasy), 1962 | Cal Tjader Plays Harold Arlen | 2:50 | Latin jazz |
| John Coltrane Quartet | John Coltrane (ts), McCoy Tyner (p), Jimmy Garrison (b), Elvin Jones (d) | 1962-06-19 (Van Gelder Studio; one edition's data; album sessions 1962-04-11 and 06-19/20/29; track mapping conflicts between sources) | Wikipedia https://www.wikipedia.org/wiki/Coltrane_(1962_album) (snippet) | Coltrane (Impulse!), 1962 | Coltrane |  | Modal / post-bop |
| The Three Sounds | Gene Harris (p), Andrew Simpkins (b), Bill Dowdy (d) | 1962-02-04 and/or 1962-03-07/08 (Van Gelder Studio; album sessions; track-level mapping in Jazz Music Archives not read) | jazzdisco.org The Three Sounds https://www.jazzdisco.org/the-three-sounds/catalog/ (snippet); Wikipedia https://en.wikipedia.org/wiki/Out_of_This_World_(The_Three_Sounds_album) | Out of This World (Blue Note), 1966 | Out of This World |  | Soul jazz / piano trio |
| Sarah Vaughan |  | session date not found |  | Mercury | The Complete Sarah Vaughan on Mercury Vol. 3 |  | Vocal jazz |
| Ella Fitzgerald (Harold Arlen Song Book) | Billy May (arr., cond.) | 1960-08 to 1961 (album sessions in Hollywood, from 1960-08-01; track date not found) | Wikipedia https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_the_Harold_Arlen_Song_Book (snippet) | Ella Fitzgerald Sings the Harold Arlen Song Book (Verve), 1961 | Ella Fitzgerald Sings the Harold Arlen Song Book |  | Vocal jazz |
| Walter Benton | Walter Benton (ts) and others (not read) | 1960-09-19/21 (Plaza Sound Studios, New York) | Wikipedia (Out of This World, Walter Benton album) via search snippet; title track presumed to be this song | Out of This World (Jazzland), 1960 | Out of This World |  | Hard bop |
| Pepper Adams and Donald Byrd Quintet | Pepper Adams (bs), Donald Byrd (tp), Herbie Hancock (p) | 1961-03-02 | Wikipedia (Out of This World, Pepper Adams/Donald Byrd Quintet album) via search snippet; title track presumed to be this song | Out of This World (Warwick), 1961 | Out of This World |  | Hard bop |
| Teddy Edwards Quartet | Teddy Edwards (ts) | 1980-12-05 (Denmark) | Wikipedia (Out of This World, Teddy Edwards album) via search snippet; title track presumed to be this song | Out of This World (SteepleChase) | Out of This World |  | Mainstream tenor |

Dated candidates: 9 (the Benton, Adams/Byrd and Edwards albums share the song's title; check that the track is Arlen's song when matching. Sarah Vaughan left undated.)

### 435. So What

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Miles Davis | Bill Evans (p), John Coltrane (ts), Cannonball Adderley (as), Paul Chambers (b), Jimmy Cobb (d) — not verified in a source I read | 1959-03-02 | Wikipedia; jazzdisco.org Miles Davis https://www.jazzdisco.org/miles-davis/discography/ (Columbia 30th Street Studio) | Kind of Blue, 1959-08-17 | Kind of Blue | 9:22 (not verified) | Modal; first recording |
| Miles Davis Quintet (Four & More) | Miles Davis (tp), George Coleman (ts), Herbie Hancock (p), Ron Carter (b), Tony Williams (d) | 1964-02-12 (Philharmonic Hall, Lincoln Center, set one) | jazzdisco.org Miles Davis https://www.jazzdisco.org/miles-davis/discography/ | Four & More (Columbia), 1966 | Four & More |  | Post-bop (fast tempo), live |
| Miles Davis with Gil Evans (Carnegie Hall) | Miles Davis (tp), Hank Mobley (ts), Wynton Kelly (p), Paul Chambers (b), Jimmy Cobb (d), Gil Evans orchestra | 1961-05-19 | jazzdisco.org Miles Davis https://www.jazzdisco.org/miles-davis/discography/ | Miles Davis at Carnegie Hall (Columbia), 1962 | Miles Davis at Carnegie Hall |  | Orchestral jazz, live |
| Barney Kessel |  | session date not found |  | The Poll Winners: Exploring the Scene |  |  | Mainstream guitar |
| Donald Harrison Jr. |  | session date not found |  | For Art’s Sake | For Art’s Sake |  | Contemporary |
| Miles Davis Sextet (Robert Herridge Theater, CBS TV) | Miles Davis (tp), John Coltrane (ts), Wynton Kelly (p), Paul Chambers (b), Jimmy Cobb (d), plus trombones | 1959-04-02 | jazzdisco.org Miles Davis https://www.jazzdisco.org/miles-davis/discography/ | The Sound of Miles Davis (TV broadcast) |  |  | Modal, TV |
| Miles Davis Quintet (Stockholm, first concert) | Miles Davis (tp), John Coltrane (ts), Wynton Kelly (p), Paul Chambers (b), Jimmy Cobb (d) | 1960-03-22 | jazzdisco.org Miles Davis https://www.jazzdisco.org/miles-davis/discography/ | Legacy 88985448392 (Bootleg Series; title not verified) |  |  | Modal, live |
| Miles Davis Quintet (Blackhawk, set 1) | Miles Davis (tp), Hank Mobley (ts), Wynton Kelly (p), Paul Chambers (b), Jimmy Cobb (d) | 1961-04-22 | jazzdisco.org Miles Davis https://www.jazzdisco.org/miles-davis/discography/ | Saturday Night at the Blackhawk, Vol. II (Columbia CL 1670) | Saturday Night at the Blackhawk |  | Hard bop / modal, live |
| Miles Davis Quintet (Monterey Jazz Festival) | Miles Davis (tp), George Coleman (ts), Herbie Hancock (p), Ron Carter (b), Tony Williams (d) | 1963-09-20 | jazzdisco.org Miles Davis https://www.jazzdisco.org/miles-davis/discography/ | Japanese bootleg-type issues only (So What! sw-042) |  |  | Post-bop, live |
| Miles Davis Quintet (Tokyo) | Miles Davis (tp), Sam Rivers (ts), Herbie Hancock (p), Ron Carter (b), Tony Williams (d) | 1964-07-14 (Koseinenkin Kaikan; an earlier concert on 07-12) | jazzdisco.org Miles Davis https://www.jazzdisco.org/miles-davis/discography/ | Miles in Tokyo (CBS/Sony), 1969 | Miles in Tokyo |  | Post-bop, live |
| Miles Davis Quintet (Berlin) | Miles Davis (tp), Wayne Shorter (ts), Herbie Hancock (p), Ron Carter (b), Tony Williams (d) | 1964-09-25 | jazzdisco.org Miles Davis https://www.jazzdisco.org/miles-davis/discography/ | Miles in Berlin (Columbia), 1965 | Miles in Berlin |  | Post-bop, live |
| Miles Davis Quintet (Plugged Nickel, 2nd set) | Miles Davis (tp), Wayne Shorter (ts), Herbie Hancock (p), Ron Carter (b), Tony Williams (d) | 1965-12-23 | jazzdisco.org Miles Davis https://www.jazzdisco.org/miles-davis/discography/ | Cookin' at the Plugged Nickel (CBS/Sony 1980s); Mosaic complete | Cookin' at the Plugged Nickel / The Complete Live at the Plugged Nickel |  | Post-bop, live |

Dated candidates: 10 (all Miles Davis; sessions per jazzdisco.org). Barney Kessel and Donald Harrison rows left undated (not searched further, enough dated rows).

### 436. Jumpin’ At the Woodside

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Count Basie and His Orchestra (Famous Door broadcast) |  | 1938-07-23 | JazzStandards.com sample title | Count Basie Live 1938 at the Famous Door |  |  | Swing (live); earliest found |
| Count Basie and His Orchestra (studio) |  | 1938-08-22 | Wikipedia https://en.wikipedia.org/wiki/Jumpin%27_at_the_Woodside | Decca (issued 1938-12-17) |  | ~3:00 | Swing |
| Oscar Peterson | Oscar Peterson (p) and quartet (Herb Ellis, g and others; not read) | 1955-12-27 (Los Angeles; album session) | AllMusic https://www.allmusic.com/album/r145496 (snippet); jazzdisco.org Oscar Peterson session index (snippet) | Oscar Peterson Plays Count Basie (Clef), 1956 | Oscar Peterson Plays Count Basie | 5:42 | Oscar Peterson Plays Count Basie |  | Piano trio |
| Lambert, Hendricks & Ross |  | 1957-08-26 to 11-26 (Sing a Song of Basie album sessions: 08-26, 09-16, 09-27, 10-11, 11-26; track date not given; whether the track is Woodside under another title unconfirmed) | Wikipedia https://en.wikipedia.org/wiki/Sing_a_Song_of_Basie (snippet) |  |  |  | Vocalese |
| Buddy Rich | Flip Phillips (ts) and others | 1957-05 or 06 (live, Dream Bar, Johnina Hotel, Miami Beach; Wikipedia gives 1958 as release year) | Wikipedia https://en.wikipedia.org/wiki/Buddy_Rich_in_Miami (snippet) | Buddy Rich in Miami (Verve MGV 8285), 1958 |  |  | Big band drummer-led |
| Pérez Prado |  | 1955 (year only) | Wikipedia |  |  |  | Mambo |
| Alix Combelle and his Swing Band (with Django Reinhardt) | Alix Combelle (ts), Django Reinhardt (g) and others (not read) | 1940-02 (one database says 02-15, another 02-20; only month agreed) | brainz.musichoarders.xyz https://brainz.musichoarders.xyz/recording/02a224a2-e4ef-4dc1-8cb4-cc3ce2a48b35 (snippet) | Swing (Paris), 1940 | Django Reinhardt and his American Friends / Swing in Paris |  | Swing, European |
| Lionel Hampton and Stan Getz | Lionel Hampton (vib), Stan Getz (ts), Lou Levy (p), Leroy Vinnegar (b), Shelly Manne (d) | 1955-08-01 (Radio Recorders, Hollywood) | Wikipedia https://en.wikipedia.org/wiki/Hamp_and_Getz (snippet) | Hamp and Getz (Norgran), 1955 | Hamp and Getz | ~8:24 | Swing / cool |
| Count Basie and Oscar Peterson | Count Basie (p), Oscar Peterson (p), Freddie Green (g), Ray Brown (b), Louie Bellson (d) | 1974-12-02 (Group IV Studios, Hollywood) | Wikipedia https://en.wikipedia.org/wiki/Satch_and_Josh (snippet) | Satch and Josh (Pablo), 1974 | Satch and Josh | ~2:53 | Piano duo / swing |

Dated candidates: 9 (Pérez Prado left undated; Buck Clayton's Jumpin' at the Woodside album not added: tune not confirmed)

### 437. Rockin’ Chair

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Hoagy Carmichael |  | 1929-02-19 | Wikipedia https://en.wikipedia.org/wiki/Rockin%27_Chair_(1929_song) | Victor test, unissued; later issued on Historical HLA-37 |  |  | Early pop; first recording (unissued) |
| Louis Armstrong with Hoagy Carmichael |  | 1929-12-13 | Wikipedia https://en.wikipedia.org/wiki/Rockin%27_Chair_(1929_song) | Okeh 8756, 1930 |  | ~3:00 | Early jazz |
| Mildred Bailey |  | 1932-08-18 | Wikipedia https://en.wikipedia.org/wiki/Rockin%27_Chair_(1929_song) | Bluebird 6945 |  |  | Vocal swing |
| Roy Eldridge with Gene Krupa and Anita O’Day |  | 1941 (day not found; Krupa's Okeh sessions of March 1941 were not tied to this tune) | search snippets (gkrp.net https://www.gkrp.net/?p=209; NPR) | Okeh, 1941 | Uptown (Columbia) |  | Swing |
| Bill Charlap Trio | Bill Charlap (p), Peter Washington (b), Kenny Washington (d) | 2001-09-06/08 (Hit Factory, New York; album sessions, track not confirmed) | search snippet (Radio Swiss Jazz; album listing) | Stardust: The Music of Hoagy Carmichael (Blue Note), 2002 | Stardust: The Music of Hoagy Carmichael |  | Contemporary piano trio |
| Ray Bryant | Ray Bryant (p) | 1958-12-19 (Van Gelder Studio, Hackensack) | Wikipedia https://en.wikipedia.org/wiki/Alone_with_the_Blues_(Ray_Bryant_album) (snippet) | Alone with the Blues (New Jazz), 1959 | Alone with the Blues | 5:16 | Solo piano blues |
| Hoagy Carmichael and His Orchestra (with Bix Beiderbecke) |  | 1930-05-21 | Wikipedia https://en.wikipedia.org/wiki/Rockin%27_Chair_(1929_song) | Victor V-38139 |  |  | Early jazz / hot dance |
| Anita Boyer with the King Cole Trio |  | 1941-02-25 | Wikipedia https://en.wikipedia.org/wiki/Rockin%27_Chair_(1929_song) |  |  |  | Vocal with jazz trio |
| Jo Stafford |  | 1944-11-29 (issued 2007) | Wikipedia https://en.wikipedia.org/wiki/Rockin%27_Chair_(1929_song) |  |  |  | Vocal pop |
| Frankie Laine |  | 1949-06-07 | Wikipedia https://en.wikipedia.org/wiki/Rockin%27_Chair_(1929_song) | Mercury 1180 |  |  | Vocal pop |

Dated candidates: 10 (Roy Eldridge/Krupa 1941 day not found, Charlap track unconfirmed; Wikipedia's other jazz-adjacent covers, e.g. Harry James 1964, give years only)

### 438. Frenesi

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Lupita Palomera | Alberto Domínguez’s band | 1939 (year only) | Wikipedia | Victor 76161 |  |  | Latin; one of two earliest |
| Ramón Armengod |  | 1939 (year only) | Wikipedia | Decca 21035 |  |  | Latin vocal |
| Artie Shaw and His Orchestra |  | 1940-03-03 | Wikipedia https://en.wikipedia.org/wiki/Frenesi; DAHR Victor matrix PBS-042546 https://adp.library.ucsb.edu/index.php/matrix/refer/200040067 (search listing) | Victor 26542, 1940-03-29 | The Essential Artie Shaw | ~3:20 | Swing |
| Glenn Miller and His Orchestra |  | 1941-02 | Wikipedia https://en.wikipedia.org/wiki/Frenesi (month only); DAHR Victor matrix BS-058174 | Bluebird B-10994 |  |  | Swing |
| Lester Young | John Lewis (p), Gene Ramey (b), Jo Jones (d) (per a reissue tracklist) | session date unresolved (sources give New York 1950-06, 1951-01-16 and 1956-01-13; no agreement) | search snippets (Verve Complete Studio Sessions listings) | Lester Swings (Norgran/Verve) | Lester Swings |  | Mainstream (not counted) |
| Gerry Mulligan Quartet (with Chet Baker) | Gerry Mulligan (bs), Chet Baker (tp), Bob Whitlock (b), Chico Hamilton (d) | 1952-10-15/16 (Gold Star Studios, Los Angeles) | musicfactsdb https://musicfactsdb.com/Recording/Index/13347783 (snippet); Wikipedia Gerry Mulligan Quartet Volume 1 (snippet) | Gerry Mulligan Quartet Volume 1 (Pacific Jazz), 1952 | The Original Quartet with Chet Baker |  | Cool / West Coast |
| Anita O’Day | Russell Garcia (arr., cond.), Bud Shank (as), Marty Paich (p), Mel Lewis (d) and others | 1958-04-02 (Los Angeles) | jazzdisco.org Verve 1958 https://www.jazzdisco.org/verve-records/discography-1958/ | Anita O'Day Sings the Winners (Verve MGV-8283), 1958 | Anita O'Day Sings the Winners |  | Vocal jazz |
| Woody Herman and His Orchestra |  | 1940-09-27 (New York) | DAHR Decca matrix 68157 (via search snippet; NYPL catalogue record agrees) https://adp.library.ucsb.edu/index.php/objects/refer/312377 | Decca 3427, 1940 |  |  | Swing |
| Ray Charles (live, Herndon Stadium, Atlanta) | Ray Charles (p, v) and band | 1959-05-29 | raycharles.cydstumpel.nl https://raycharles.cydstumpel.nl/?p=764 (snippet) | Ray Charles in Person (Atlantic), 1960 | Ray Charles in Person |  | R&B / soul jazz, live |

Dated candidates: 8 (Lester Young left undated: sources conflict; Palomera and Armengod are year-only)

### 439. Something to Live For

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington and His Famous Orchestra |  | 1939-03-21 | Wikipedia https://en.wikipedia.org/wiki/Something_to_Live_For_(song) | Brunswick, 1939-05-04 |  | 2:51 | Swing; first recording |
| Ella Fitzgerald with Duke Ellington (live, Juan-les-Pins) | Ella Fitzgerald (v), Duke Ellington and his orchestra | 1966-07-26/29 (album concerts; track date not found; track listed at musicfactsdb https://musicfactsdb.com/Recording/Index/731195) | Wikipedia https://en.wikipedia.org/wiki/Ella_and_Duke_at_the_Cote_D%27Azur (snippet) | The Ella Fitzgerald & Duke Ellington Côte d’Azur Concerts |  |  | Vocal jazz |
| Carmen McRae | Billy Strayhorn (p), Wendell Marshall (b) (per snippet) | 1955-06-14 | Wikipedia song article via search snippet (single date, other McRae dates not given) https://en.wikipedia.org/wiki/Something_to_Live_For_(song) | Decca; later on Finest Hour | Finest Hour |  | Vocal jazz |
| Steve Lacy | Steve Lacy (ss), Don Cherry (tp) (one review says he sits out the track), Carl Brown (b), Billy Higgins (d) | 1961-11 (Van Gelder Studio; sources conflict: 11-01 vs jazzdisco.org 11-14) | Wikipedia https://en.wikipedia.org/wiki/Evidence_(Steve_Lacy_album); jazzdisco.org https://www.jazzdisco.org/steve-lacy/discography/ (snippets) | Evidence (New Jazz), 1962 | Evidence |  | Free / modern |
| André Previn | André Previn (p) | session date not found (A Touch of Elegance was March 1961; this track not confirmed there) |  | Hallelujah! |  |  | Contemporary piano |
| Roberta Gambarini and Hank Jones | Roberta Gambarini (v), Hank Jones (p) and others | 2005-09-27 (album; per-track date not given) | Wikipedia https://en.wikipedia.org/wiki/You_Are_There_(Roberta_Gambarini_%26_Hank_Jones_album) (snippet) | You Are There (EmArcy), 2007 | You Are There |  | Contemporary vocal |
| Ella Fitzgerald (Duke Ellington Song Book) | Duke Ellington and his orchestra | 1956-09-04 to 1957-10-17 (album sessions; the track's own date not found) | Wikipedia https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_the_Duke_Ellington_Song_Book (snippet); track inclusion not confirmed | Ella Fitzgerald Sings the Duke Ellington Song Book (Verve), 1957 | Ella Fitzgerald Sings the Duke Ellington Song Book |  | Vocal jazz |
| Art Farmer | Art Farmer (flh) and others | 1987-01-14/15 (New York) | Wikipedia https://wikipedia.com/wiki/Something_to_Live_For:_The_Music_of_Billy_Strayhorn (snippet; title track presumed to be this song) | Something to Live For: The Music of Billy Strayhorn (Contemporary), 1987 | Something to Live For: The Music of Billy Strayhorn |  | Hard bop / mainstream |
| John Hicks | John Hicks (p) | 1997-06-17 (Pittsburgh) | Radio Swiss Jazz database via search snippet (title track presumed) | Something to Live For: A Billy Strayhorn Songbook (HighNote), 1998 | Something to Live For: A Billy Strayhorn Songbook |  | Piano |

Dated candidates: 8 (Tony Bennett 1970-12-03 or 1971-08-11 conflict, Previn undated; Ella songbook track date unresolved; Farmer and Hicks albums are Strayhorn tributes, so check the track exists)

### 440. Be-Bop

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Dizzy Gillespie Sextet | Dizzy Gillespie (tp), Trummy Young (tb), Don Byas (ts), Clyde Hart (p), Oscar Pettiford (b), Irv Kluger (d) (jazzdisco.org; the earlier note named Shelly Manne, which jazzdisco does not support) | 1945-01-09 (NYC; matrix W-1226, issued as Dizzy's Fingers) | jazzdisco.org Dizzy Gillespie https://www.jazzdisco.org/dizzy-gillespie/discography/ | Manor 5000 / Regal 132 (as Dizzy's Fingers) | Dizzy Gillespie 1945 compilations | ~3:00 | Bebop; first recording found |
| Bud Powell |  | session date not found |  | The Complete Bud Powell on Verve |  |  | Bebop piano |
| Milt Jackson and John Coltrane | Milt Jackson (vib), John Coltrane (ts), Hank Jones (p), Paul Chambers (b), Connie Kay (d) | 1959-01-15 (Atlantic Studios, New York) | Wikipedia https://en.wikipedia.org/wiki/Bags_%26_Trane (snippet) | Bags & Trane (Atlantic), 1961 | Bags & Trane |  | Hard bop |
| Sonny Clark Trio | Sonny Clark (p), George Duvivier (b), Max Roach (d) | 1960-01-05/06 (New York; Fresh Sound gives 1960-03-23: conflict, only 1960 agreed) | Analog Planet https://www.analogplanet.com/content/sonny-clark-trio-1960-time-sessions-george-duvivier-and-max-roach (snippet); Fresh Sound (snippet) | Sonny Clark Trio (Time), 1960 | Sonny Clark Trio / The 1960 Time Sessions |  | Hard bop piano trio |
| Greg Abate with Alan Barnes |  | session date not found |  | Birds of a Feather |  |  | Contemporary bebop |
| Dizzy Gillespie and Charlie Parker (live, Town Hall, track listed as "Bebop") | Dizzy Gillespie (tp), Charlie Parker (as), Don Byas (ts), Al Haig (p), Curly Russell (b), Max Roach (d) | 1945-06-22 | jazzdisco.org Dizzy Gillespie https://www.jazzdisco.org/dizzy-gillespie/discography/ | Uptown UPCD 27.51 (2006) | Town Hall, New York City, June 22, 1945 |  | Bebop, live |
| Charlie Parker Quintet (Royal Roost, "Bebop aka Be-Bop") | Charlie Parker (as), Kenny Dorham (tp), Al Haig (p), Tommy Potter (b), Joe Harris (d) | 1949-01-01 | jazzdisco.org Charlie Parker https://www.jazzdisco.org/charlie-parker/discography/ | Savoy ZDS 4412 / ESP-Disk' | The Complete Royal Roost Performances (verify) |  | Bebop, live |
| Charlie Parker Quintet (Royal Roost) | Charlie Parker (as), Kenny Dorham (tp), Al Haig (p), Tommy Potter (b), Max Roach (d) | 1949-02-12 | jazzdisco.org Charlie Parker https://www.jazzdisco.org/charlie-parker/discography/ | Savoy SJL 1108 / ZDS 4413 | The Complete Royal Roost Performances (verify) |  | Bebop, live |
| Dizzy Gillespie (For Musicians Only) | Dizzy Gillespie (tp), Sonny Stitt (as), Stan Getz (ts), John Lewis (p), Herb Ellis (g), Ray Brown (b), Stan Levey (d) | 1956-10-16 (Radio Recorders, Los Angeles) | jazzdisco.org Dizzy Gillespie https://www.jazzdisco.org/dizzy-gillespie/discography/ | For Musicians Only (Verve MGV-8198), 1958 | For Musicians Only |  | Bebop, jam session |
| Dizzy Gillespie Quintet | Dizzy Gillespie (tp), James Moody (ts, as, fl), Kenny Barron (p), Chris White (b), Rudy Collins (d) | 1963-04-25 (A&R Studios, NYC) | jazzdisco.org Dizzy Gillespie https://www.jazzdisco.org/dizzy-gillespie/discography/ | Something Old, Something New (Philips), 1963 | Something Old, Something New |  | Bebop / hard bop |

Dated candidates: 8 (Bud Powell and Greg Abate left undated; Sonny Clark is year-level; Gillespie's jazzdisco.org page was read to 200000 characters)

## Spotify matching

Done on 2026-11-15: 162 `tracks:search` queries in one run plus a second run of 6 re-searches for candidates the first
run missed. Nothing was stopped by a cap or rate limit, so no query lines are left over. Every matched track was
checked by album, credited artists and track length; Spotify release dates were never used as `recorded`. 121
recordings in total.

- **First-recording decisions.** #424: the session day 1955-11-16 is now in `firstRecording` (jazzdisco.org Miles Davis
  discography, already confirmed in the notes). #433: kept the 1946-02-22 RCA Victor studio session (the "Musicraft" label
  was not in the data; the note now says RCA Victor, matrix D6VB1682, Victor 40-0130). The 1945-06-22 Town Hall concert is
  earlier, but it was not issued at the time (first issued 2006 on Uptown UPCD 27.51), so under the "issued at the time"
  rule it does not replace the first recording; it is added as a normal recording and the first-recording note explains it.
  #436's existing first recording (Famous Door broadcast, 1938-07-23) is unchanged and not on Spotify; the 1938-08-22
  Decca studio version is matched instead. No other tune had an earlier-recording challenge.
- **Not matched / left out, by tune.** Matched entries show album and length.
- **#421 (6):** Basie, April in Paris 5:14 (first, jazzdisco 1956-01-04); Dexter Gordon, Gettin' Around 6:18; Booker Ervin,
  Structurally Sound 4:50; Sarah Vaughan, Viva Vaughan 3:27 (August 1964, AllMusic album page); Ella and Basie 3:32
  (year only, June/July conflict); Jon Hendricks, "Shiny Silk Stockings" live at the Trident (compilation, 4:07, January
  1963 from the JazzStandards page). Left out: Basie at Palais de Chaillot 1960 and Milt Jackson 1978 (no Spotify hit or no
  citable page).
- **#422 (9):** Peggy Lee, Songs in an Intimate Style 3:22 (album is an assumption; other compilations run 3:14-3:16);
  Mulligan Quartet live at Storyville 1956-12-06 (Wikipedia, 3:36 on the Expanded Edition); Mastersounds, Kismet; Sinatra,
  Come Dance with Me! 2:46; Ray Brown big band; Sarah Vaughan; Oscar Peterson, Affinity 4:15; Pepper Adams 8:29; Carter and
  Peterson 8:15. Left out: Wes Montgomery (session dates conflict), Eliane Elias (no date).
- **#423 (5):** Julie London (1955, first), Ella 4:16, Dexter Gordon 3:42, Dinah Washington (Complete Mercury Vol. 6, 2:52,
  while a 1959 album version runs 2:30, so the take is not certain), Diana Krall 5:03. Left out: Joe Cocker (rock), Sonny Stitt
  (no date).
- **#424 (5):** Miles 5:19 (first), Chambers 5:54, Waldron 4:51, Golson 5:47, McLean 5:44. Left out: Cafe Bohemia
  broadcast and Blue Mitchell (no Spotify hit), the Golson "Second Version" (8:07, only a crowd-edited MusicBrainz date).
- **#425 (4):** Whiteman/Holiday (only on the 1962 compilation Lady Love, 3:17, first); Giuffre 4:25; O'Day 3:35; Shirley Horn
  2:47 (year only). Left out: Shirley Scott/Burrell, Ella 1964, Zoot Sims (no Spotify hit), Spivak/Cavanaugh/Evans/Schuur (no date).
- **#426 (8):** Miles 5:35 (first), Evans Portrait in Jazz take 3 5:23, Evans "Concert in Canada" (album "Blue In Green"
  1991, 3:54, not checked against a tracklist), Evans/Thielemans (track "Blue and Green" 4:13), Sutton 4:48, DeJohnette 5:57,
  Rubalcaba 1991 6:50, McPartland 5:16. Left out: Evans 1967 and 1979 live (no hit), Cassandra Wilson 1986 (unsure album).
- **#427 (7):** Brubeck 3:48, Basie/Williams 2:29, Ella and Louis Again 3:54, Sinatra 2:11, Ella Kern songbook 3:36, Garner
  2:35, Bing and Dixie Lee Crosby (single version on a compilation, 3:07). Left out: Astaire 1936 and Holiday 1936 (could not
  tell which Spotify track is the 1936 take), Peterson 1959 (no citable page), McPartland (no album).
- **#428 (5):** Miller 2:34 (first), Dorsey/Sinatra 3:11, Holiday 3:26, Evans Interplay 6:33, Sinatra No One Cares 3:46. Left
  out: Ink Spots (month only, album unclear), Hot Club (no hit), Brubeck College of the Pacific (album not confirmed).
- **#429 (7):** Revelers (label compilation, 3:24, first), Dorsey Brothers 3:05, Goodman Carnegie 2:44, Miles take 2 3:00,
  Thad Jones 6:49, Ella 2:31, Garland/Lockjaw 5:45. Left out: Isham Jones (unclear which recording), Hank Jones 1947 (could be
  the 1955 Urbanity version).
- **#430 (6):** Getz 2:47 (first), Miles 1952 4:10, Miles 1956 about 7 min, Chambers 6:41, Coltrane 10:35, Garland live 6:23. Left
  out: Garland Groovin' Red (no hit).
- **#431 (7):** Shilkret 3:04 (first), Miles nonet 3:41, Parker 3:05, Brubeck 5:40, Whiting 2:32, Mitchell 5:25, Garner 2:55.
  Left out: Sisson (no hit).
- **#432 (5):** Armstrong (Ken Burns compilation, 3:08, first), Reeves 3:40, Edith Wilson 3:05, Ethel Waters 3:01
  (compilation), Dinah 2:56. Left out: Armstrong 1955 (only a "Shorter Version", provisional date), Carmen McRae (no hit).
- **#433 (6):** Gillespie sextet take 1 (3:14, first), Town Hall 1945 2:14, Bud Powell 2:49, Peterson Stratford 4:13, Byrd
  Paris 6:42, Lovano 4:32. Left out: Parker Royal Roost/Onyx (several nights, track not tied to a date), Ulanov (no hit).
- **#434 (8):** Stafford 3:11 (first), Crosby 3:00, Tjader 2:52, Benton 5:45, Adams/Byrd 9:37, Three Sounds 6:33,
  Coltrane 14:02, Edwards 11:09. Left out: Mulligan (dates conflict).
- **#435 (5):** Miles Kind of Blue 9:07 (first), Hague 1960-04-09, Antibes 1963-07-26, Four & More 1964-02-12, Plugged Nickel
  1965-12-23 (all jazzdisco.org, read for this). Left out: Blackhawk, Carnegie Hall, Berlin, Tokyo, Stockholm, Monterey,
  Herridge TV (not found on Spotify even after a second search).
- **#436 (6):** Basie Decca 3:10, Combelle/Reinhardt 2:54 (MusicBrainz, sole source), Hamp and Getz 8:24, Peterson 5:38, Rich
  10:11, Satch and Josh 2:51. Left out: the Famous Door broadcast (first recording, not on Spotify).
- **#437 (5):** Armstrong 3:04, Carmichael/Bix 3:26, Eldridge/Krupa/O'Day (1941, year only), Stafford (issued 2007), Ray Bryant
  5:22. Left out: Carmichael's unissued 1929 test, Bailey (unsure which recording), Laine (Spotify has a 1957 remake), Charlap
  and Charlap 2001 (no citable page for the date).
- **#438 (6):** Palomera 2:49 (year only, first), Shaw 3:02, Miller 3:26, Mulligan/Baker 3:10, O'Day 3:05, Ray Charles
  5:01 (month only: title says May 28, notes say May 29). Left out: Herman (unsure), Armengod (no hit).
- **#439 (6):** Ellington 2:42 (first; notes expected 2:51), McRae By Special Request 3:11, Lacy 5:48, Ella/Duke live July 1966,
  Farmer 6:05, Gambarini 5:14. Left out: John Hicks (no citable page for the date), Previn (no date).
- **#440 (5):** Gillespie sextet "Be Bop (Dizzy's Fingers)" 3:05 on a 2023 compilation (first), Town Hall 1945 7:09, Milt
  Jackson/Coltrane 8:00, For Musicians Only 12:46, Something Old Something New 6:22. Left out: Parker Royal Roost (not tied
  to a date), Sonny Clark (Spotify's track is the 1957 Blue Note album, not the 1960 Time session).

`tracks:verify` result: 119 ok, 2 CHECK (both justified, KNOWN_OK entries listed in the report).
