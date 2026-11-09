# Research notes: first recordings and recording dates (#681–#700, LIGHT tier)

These notes record how each tune in [`src/data/songs-681-700.ts`](../src/data/songs-681-700.ts) got its first recording and candidate versions. Written in November 2026.

**Status:** Spotify was not called (API access banned). Every song has `recordings: []` with a `// TODO pending Spotify match` comment; the tables below are the input for later matching.

## Method

- Credits: JazzStandards.com stub pages (local page text), checked against Wikipedia.
- Dates: Wikipedia song and album articles, UCSB DAHR matrix pages and discography pages seen through web-search snippets (DAHR direct fetches were not made), billieholiday.be, castalbums.org. None of these tunes has a ClassicJazzStandards.com page.
- `earliest-known` = earliest dated recording found; `documented` only where a source says it was the first.
- Dates are session dates, not release dates. Several cells below say “year only” where no session date was found. Items marked “via search” were read in a search-result summary, not on the page itself, so are partly confirmed.
- Performer, personnel, album and length cells are blank unless a source I read gave them. “Likely Spotify album” entries that merely repeat the JazzStandards.com “Listen and Compare” album name are marked “JS list”.
- Rank 700’s Wikipedia article was not found; #686 and #692 also lack Wikipedia pages at the URLs tried.

## Per-song findings

### 681. Strange Fruit — `earliest-known`
- **First recording:** Billie Holiday (Commodore), **1939-04-20**. Holiday’s Commodore session is the version usually cited as the first recording, but no source I read states it outright. Her label Columbia declined the song, so she recorded it for the small Commodore label, with Vocalion handling distribution. She recorded it again for Commodore in 1944.
- Earliest dated recording: Billie Holiday, Commodore, 1939-04-20 (Wikipedia; a web search summary of Wikipedia/Britannica-type pages gives the same date and names Frank Newton, trumpet, and Sonny White, piano). Café Society performances in early 1939 came first but are not recordings. Not checked: any earlier recording by another singer; Meeropol’s own performances.

### 682. Lazy River — `earliest-known`
- **First recording:** Hoagy Carmichael and His Orchestra (Victor), **1930-11-20**. The UCSB DAHR lists Victor matrix BVE-64365, “Lazy river”, by the Hoagy Carmichael Orchestra with a first recording date of 1930-11-20. The year field of 1931 is the publication year. A jazz.com page claims a Fats Waller recording came a day earlier; I could not confirm that, so it is not used. No source I read says outright that this was the first recording.
- Earliest: Hoagy Carmichael Orchestra, Victor BVE-64365, 1930-11-20 (DAHR, seen via search snippet; the DAHR page itself was not fetched). Armstrong’s OKeh session was 1931-11-03, Chicago. Not checked: Fats Waller claim (jazz.com), Mildred Bailey’s recording.

### 683. Once I Loved — `earliest-known`
- **First recording:** Agostinho dos Santos (as “O Amor em Paz”), **1960**. Wikipedia names Agostinho dos Santos’s 1960 recording as the first, giving the year only. The Portuguese original is “O Amor em Paz”. I could not find a session date. This predates JazzStandards.com’s year of 1963 because the English-lyric version came later.
- Earliest: Agostinho dos Santos, 1960, year only (Wikipedia). Later dated sessions from Wikipedia album articles. Not checked: the exact date of the dos Santos record.

### 684. Moon River — `earliest-known` (confirmed in sweep)
- **First recording:** Henry Mancini and His Orchestra (RCA Victor), **1960-12-08**. Wikipedia dates the instrumental album version by Mancini’s orchestra to 8 December 1960. Audrey Hepburn’s film vocal (also 1960-61) has no session date in the sources I read, so it may be earlier. No source states which was first.
- Earliest dated: Mancini orchestra, 1960-12-08 (Wikipedia). Hepburn’s soundtrack vocal undated in what I read (its album release was 1993). Jazz dates come from one database seen via a search summary, so they are unconfirmed. Not checked: Hepburn’s session; Andy Williams (first recorded 1962, per Wikipedia).
- **Sweep:** confirmed Mancini 1960-12-08 (Wikipedia: album version “recorded … on December 8, 1960”). Hepburn’s film vocal: no session date found in Wikipedia or search results (first issued 1993); Jerry Butler 1961. Wikipedia does not say which was recorded first, so the entry stays as is.

### 685. Meditation — `earliest-known`
- **First recording:** Maysa (as “Meditação”), **1959**. Wikipedia names Maysa’s 1959 album Maysa é Maysa... é Maysa, é Maysa! as the first recording, year only. Recorded under the Portuguese title “Meditação”. No session date found. This predates JazzStandards.com’s 1962 year, which is when the English-lyric version came out.
- Earliest: Maysa, 1959, year only (Wikipedia). Not checked: exact date of Maysa’s record; Wikipedia’s year for Dexter Gordon (1969).

### 686. I’m Crazy ’Bout My Baby — `earliest-known`
- **First recording:** Cab Calloway and His Orchestra, **1931-03-09**. Earliest session date I found among the 1931 DAHR entries (listed on the DAHR Alex Hill page, seen via search snippet). Fats Waller’s Columbia W151417 recording is dated March 12-13, 1931 only by a fan blog, and the DAHR date was not seen; Alex Hill’s own earliest session was not checked. No source calls any version the first.
- Wikipedia article not found at the URL tried. All dates from DAHR entries seen as search snippets. Earliest found: Cab Calloway 1931-03-09. Waller’s Columbia version (March 12-13, per blog) and Alex Hill’s own records not confirmed against DAHR.

### 687. Do You Know What It Means to Miss New Orleans — `earliest-known`
- **First recording:** Louis Armstrong and Billie Holiday (soundtrack for New Orleans), **1946-09**. Billie Holiday’s discography site (billieholiday.be) lists the film takes at Hal Roach Studios, Culver City, on 1946-09-11 and 1946-09-30, so only the month is given. Armstrong’s Dixieland Seven recorded it in October or December 1946 (sources disagree). Marilyn Maxwell sang it on radio on 1947-04-17 (a broadcast, not a recording session).
- Earliest: Armstrong/Holiday film takes, September 1946 (billieholiday.be, seen via search results). Armstrong with the Dixieland Seven: October 1946 per a blog, December 1946 on RCA Victor per SecondHandSongs listing; conflicting, so not used for precise date. Not checked: DAHR or Decca listings.

### 688. Lost in the Stars — `documented` (changed in sweep: was earliest-known)
- **First recording:** Lotte Lenya, **1943**. Wikipedia (as relayed by search) and SecondHandSongs describe Lenya’s 1943 recording as the first, which would predate the 1949 show; I did not read either page directly, so the label stays earliest-known. No session date found. It predates the 1949 year because JazzStandards.com dates the tune to the Broadway show. The Broadway cast album with Todd Duncan was recorded for Decca on 1949-11-07 (castalbums.org).
- Facts drawn from search results (Wikipedia musical page, castalbums.org) rather than full page reads. Earliest: Lotte Lenya 1943 (year only; claim not verified directly). Cast album 1949-11-07 per castalbums.org.
- **Sweep:** Read Wikipedia directly: Lenya “became the first to record the song … in 1943”. KWF discography: Bost BA8, recorded 1943, contents begin “Lost in the Stars”. Upgraded to documented, year only.

### 689. It’s Magic — `earliest-known` (changed in sweep: was null)
- **First recording: none dated.**
- No dated recording found. Wikipedia lists Doris Day (Columbia 38188) with a 1947 release year, which looks too early given the 1948 film and chart peak, and gives no session date, so firstRecording is null. Not checked: DAHR/Columbia session date for Day (probably early 1948).
- **Sweep:** 45worlds snippet: “Recorded New York, NY, November 12, 1947”, Columbia 38188, released 26 Apr 1948; Presto: Nov 1947, George Siravo Orch. DAHR: Martin D7VB-2117 1947-11-19; Haymes L 4712 1947-12-21.

### 690. How Come You Do Me Like You Do — `earliest-known`
- **First recording:** Marion Harris (Brunswick, with Phil Ohman), **1924-03-28**. UCSB DAHR lists Brunswick matrix 12757-12759 (issued on Brunswick 2610) dated 1924-03-28, credited to Gene Austin and Roy Bergere. Viola McCoy’s Plaza version is dated May 1924. Not checked: whether Gene Austin himself recorded it earlier.
- Earliest: Marion Harris, 1924-03-28 (DAHR, via search snippet). Fletcher Henderson with Armstrong: 1924-11-17 per a discography page (Banner 1445), personnel for this title not verified. Not checked: Gene Austin’s own session.

### 691. Doxy — `earliest-known`
- **First recording:** Miles Davis with Sonny Rollins (Prestige), **1954-06-29**. Wikipedia’s Bags’ Groove article lists “Doxy” among the tracks recorded on 29 June 1954 (Davis, Rollins, Horace Silver, Percy Heath, Kenny Clarke), first issued on the 10-inch LP Miles Davis with Sonny Rollins. No source states that it was the tune’s first recording; I did not look for an earlier Rollins date.
- Earliest: Miles Davis/Rollins, 1954-06-29 (Wikipedia: Bags’ Groove). Saxophone Colossus (1956) does not contain Doxy. Rollins’s own versions are not dated in what I read.

### 692. Stuffy — `earliest-known`
- **First recording:** Coleman Hawkins and His Orchestra (Capitol), **1945-02**. A library catalog record gives Hollywood, 23 February 1945; a reissue summary says the Capitol sessions were in February and March 1945, so only the month is used. Issued on Capitol 15254. Not checked: any earlier version; no Wikipedia page was found.
- Earliest: Coleman Hawkins, Hollywood, 1945-02-23 per a German library record, February/March per a reissue summary. Facts are thin; no CJS or Wikipedia page was found. Not checked: personnel for this specific title.

### 693. Serenade in Blue — `earliest-known`
- **First recording:** Glenn Miller and His Orchestra (Ray Eberle and the Modernaires), **1942-05-20**. Wikipedia gives Chicago, 20 May 1942, RCA Victor 27935-A; DAHR lists the matching Victor matrix PBS-072284 (date not seen). The film premiered in 1942; no source calls this the first recording.
- Earliest: Glenn Miller, 1942-05-20 (Wikipedia). Other dated: Eckstine 1947-04-21 (Wikipedia list), Erroll Garner 1950-05-12 (search result). Mingus Bohemia date conflicts between 1955 and 1956 in sources; not used as exact.

### 694. Dindi — `earliest-known` (changed in review: "first to record it in Portuguese" is not an explicit first-recording claim)
- **First recording:** Sylvia Telles (Portuguese version), **1959**. Wikipedia says Telles was the first singer to record the song in Portuguese; only the year (1959) is given. English-lyric versions by Jobim and Astrud Gilberto followed in 1965, the year JazzStandards.com gives, so the 1959 date predates it. No session date found.
- Wikipedia: Telles “was the first singer to record this song in Portuguese”, 1959 (year only), so labelled documented for the Portuguese-language first. Not checked: session date; whether an instrumental preceded it.

### 695. Day by Day — `earliest-known`
- **First recording:** Frank Sinatra (Columbia, Axel Stordahl), **1945-08-22**. A Wikipedia-derived page and a Columbia box-set listing give 22 August 1945, released January 1946. The Wikipedia text itself says only “1946” for Sinatra. A live radio performance on 1945-12-12 also exists. Not checked: other 1945 studio versions.
- Earliest: Sinatra 1945-08-22 (search summary of a Wikipedia-derived page and a Columbia box-set listing; not read directly). Wikipedia itself shows 1946 and says it is a stub; Johnny Long 1946 radio transcription.

### 696. Tuxedo Junction — `earliest-known`
- **First recording:** Erskine Hawkins and His Orchestra (Bluebird), **1939-07-18**. UCSB DAHR lists Victor matrix BS-038421 dated 1939-07-18, New York, issued as Bluebird B-10409 (released 1939-09-11). Wikipedia says RCA released it in 1939. No source calls it the first recording, and JazzStandards.com lists the year as 1940.
- Earliest: Erskine Hawkins, 1939-07-18 (DAHR). Glenn Miller 1940-02-05 (Wikipedia). Tommy Dorsey “1940 Air Check” and Bob Crosby Camel Caravan broadcasts are undated here.

### 697. Please Be Kind — `earliest-known`
- **First recording:** Mildred Bailey (Brunswick), **1938-02-10**. Wikipedia lists Mildred Bailey’s Brunswick 8088, recorded 1938-02-10, as the earliest dated recording; it does not call it the first. Maxine Sullivan followed on 1938-03-01.
- All dates from the Wikipedia article. Not checked: other 1938 band versions (Red Norvo, Bob Crosby) for earlier sessions.

### 698. The Look of Love — `earliest-known`
- **First recording:** Dusty Springfield (Casino Royale soundtrack), **1967-01**. Wikipedia’s song article gives a 29 January 1967 recording at Philips Studios, London, and the album article says January 1967, so only the month is used. A search result claims Stan Getz recorded an instrumental in December 1966; I could not verify this.
- Earliest: Dusty Springfield, January 1967 (Wikipedia, via search summary). Getz December 1966 claim unverified. Not checked: Sergio Mendes & Brasil ’66 (1967), Grover Washington, Diana Krall (2001 album per JS list) dates.

### 699. Moose the Mooche — `earliest-known`
- **First recording:** Charlie Parker’s Septet (Dial), **1946-03-28**. Wikipedia gives 28 March 1946, Los Angeles, for Dial Records. Not checked: whether any source calls it explicitly the first, or an earlier broadcast.
- Earliest: Parker, Dial, 1946-03-28 (Wikipedia). No other recording dates found; JS list covers later albums without dates.

### 700. Allen’s Alley — `earliest-known`
- **First recording:** Coleman Hawkins’s 52nd Street All Stars (RCA Victor), **1946-02**. A discography listing gives 27 February 1946 and a JazzWax piece also says February 1946, so only the month is used. The session, arranged by Leonard Feather, was credited “Allen’s Alley”, though Best titled it “Wee”. The 1946 date predates JazzStandards.com’s 1949 year (probably the year of another recording or publication). Not checked: any earlier Best recording.
- Earliest: Hawkins, February 1946 (All About Jazz/JazzWax via search, plus a discography listing with 02-27). A Charlie Parker version, issued in 1971, is undated here. JazzStandards.com dates the tune 1949.

## Pending Spotify match

### 681. Strange Fruit

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Billie Holiday |  | 1939-04-20 | Wikipedia: Strange Fruit | Commodore (Vocalion distribution) |  |  | Vocal jazz; FIRST (earliest-known) |
| Billie Holiday |  | 1944 (day not found) | Wikipedia: Strange Fruit | Commodore |  |  | Vocal jazz |
| Nina Simone |  | 1965 (year only; album Pastel Blues) | Wikipedia: Strange Fruit | Pastel Blues | Pastel Blues |  | Vocal jazz / soul-jazz; date partly confirmed |
| Cassandra Wilson, Jimmy Scott, Gene Ammons, Archie Shepp, Dee Dee Bridgewater |  | not found | JazzStandards.com “Listen and Compare” list (albums only) |  | New Moon Daughter; Milestone Profiles; Fine And Mellow; Something to Live For; In Montreux |  | Contemporary / soul / free; session dates not looked up |

### 682. Lazy River

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Hoagy Carmichael and His Orchestra | Tommy and Jimmy Dorsey, Joe Venuti, Red Norvo (per a blog; unverified) | 1930-11-20 | UCSB DAHR matrix BVE-64365 (search snippet) | Victor | Hoagy Sings and Plays Carmichael 1927-1939 (seen on a MusicBrainz-based listing) |  | Early jazz / pop; FIRST (earliest-known) |
| Louis Armstrong and His Orchestra |  | 1931-11-03 | UCSB DAHR OKeh matrix W405058 (search snippet) | OKeh |  |  | Early jazz / swing |
| Bobby Darin |  | 1961 (year only) | Wikipedia: (Up A) Lazy River |  |  |  | Pop / vocal; No. 14 US |
| Sidney Bechet, Lizzie Miles, Pete Fountain, Glenn Miller, Kenny Ball, Harry Connick Jr. |  | not found | JazzStandards.com list (albums only) |  | Portrait Of Sidney Bechet In Paris; Moans and Blues; Best Of Pete Fountain; Eleven |  | Traditional / swing / contemporary |

### 683. Once I Loved

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Agostinho dos Santos |  | 1960 (year only) | Wikipedia: Once I Loved |  |  |  | Bossa nova; FIRST (earliest-known),  |
| Cannonball Adderley with Bossa Rio Sextet | Sérgio Mendes (p), Durval Ferreira (g), Octavio Bailly Jr. (b), Dom Um Romão (d), Pedro Paulo (tpt), Paulo Moura (as) | 1962-12-10 | Wikipedia: Cannonball’s Bossa Nova | Riverside RLP 455 (July 1963) | Cannonball’s Bossa Nova |  | Bossa nova / hard bop |
| Antonio Carlos Jobim |  | 1963 (year only) | Wikipedia: Once I Loved | The Composer of Desafinado Plays | Bossa Nova For Lovers (per JazzStandards.com) |  | Bossa nova |
| Frank Sinatra with Antonio Carlos Jobim | Claus Ogerman, arr. | 1967-01-30 or 1967-02-01 (track not assigned) | Wikipedia: Francis Albert Sinatra & Antonio Carlos Jobim | Reprise | Francis Albert Sinatra & Antonio Carlos Jobim | 2:37 | Vocal / bossa nova; date partly confirmed |
| Elvin Jones |  | recorded 1969 (year only) | Wikipedia: Once I Loved | The Prime Element (released 1976) |  |  | Post-bop |
| Astrud Gilberto, Shirley Horn, Dianne Reeves, Pat Martino |  | not found | JazzStandards.com list (albums only) |  | The Astrud Gilberto Album; Close Enough For Love; When You Know; El Hombre |  | Latin / vocal / contemporary |

### 684. Moon River

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Henry Mancini and His Orchestra |  | 1960-12-08 | Wikipedia: Moon River | RCA Victor single 1961 |  |  | Film / easy listening; FIRST dated (earliest-known) |
| Art Blakey and the Jazz Messengers |  | 1961-11-28 (unconfirmed: single database) | Search summary of a database listing | Blue Note, Buhaina’s Delight | Buhaina’s Delight (Rudy Van Gelder Edition; alternate take also on JS list) |  | Hard bop |
| Sonny Red with Grant Green and Barry Harris |  | 1961-12-14 (unconfirmed) | same | Jazzland, The Mode |  |  | Hard bop |
| Grant Green |  | 1961-12-23 (unconfirmed: that session date not tied to this track) | same | Blue Note | The Complete Quartets With Sonny Clark (JS list) |  | Hard bop / soul jazz |
| Vince Guaraldi Trio |  | 1962-02 (partly confirmed) | same | Fantasy, Jazz Impressions of Black Orpheus | Cast Your Fate To The Wind: Jazz Impressions Of Black Orpheus |  | Cool / West Coast |
| Jane Monheit, Earl Klugh, Mark Sherman, David Hazeltine |  | not found | JazzStandards.com list (albums only) |  | Surrender; Naked Guitar; Live At the Birds Eye; Manhattan Autumn |  | Contemporary |

### 685. Meditation

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Maysa |  | 1959 (year only) | Wikipedia: Meditation | Maysa é Maysa... é Maysa, é Maysa! |  |  | Brazilian vocal; FIRST (earliest-known) |
| João Gilberto |  | 1960 (year only) | Wikipedia: Meditation | O Amor, o Sorriso e a Flor |  |  | Bossa nova |
| Cal Tjader |  | 1962 (year only) | Wikipedia: Meditation | Cal Tjader Plays the Contemporary Music of Mexico and Brazil |  |  | Latin jazz |
| Frank Sinatra with Antonio Carlos Jobim |  | 1967-01-30 or 1967-02-01 (track not assigned) | Wikipedia: Francis Albert Sinatra & Antonio Carlos Jobim | Reprise | Francis Albert Sinatra & Antonio Carlos Jobim | 2:51 | Vocal / bossa nova |
| Dexter Gordon |  | 1969 (year only) | Wikipedia: Meditation | More Power! |  |  | Hard bop / post-bop |
| Astrud Gilberto, Lena Horne, Oscar Peterson |  | not found | JazzStandards.com list (albums only) |  | The Astrud Gilberto Album; Lena Goes Latin; Soul Español |  | Bossa nova / vocal |

### 686. I’m Crazy ’Bout My Baby

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Cab Calloway Orchestra |  | 1931-03-09 | UCSB DAHR (Plaza/ARC matrix 10484) | ARC labels |  |  | Swing / hot dance; FIRST dated found (earliest-known) |
| Fats Waller and His Hot Piano |  | 1931-03-12 or 13 (blog only; unconfirmed) | Old Time Blues blog | Columbia 14593-D | Fats Waller: Very Best of Fats Waller (JS list, “and His Rhythm” version) |  | Stride / swing |
| Walter Ashby and Snooks Friedman’s Memphis Stompers |  | 1931-03-25 | UCSB DAHR (Victor BRC-68823) | Victor |  |  | Early jazz |
| Casa Loma Orchestra |  | 1931-04-01 | UCSB DAHR | Brunswick |  |  | Dance band |
| Fats Waller and His Rhythm |  | 1936-08-01 | UCSB DAHR | Victor | Very Best of Fats Waller |  | Swing |
| Louis Armstrong All-Stars, Milt Hinton, Ruby Braff and Ralph Sutton |  | not found | JazzStandards.com list (albums only) |  | Love Songs; Live at Sunnie’s Rendezvous Vol. 4; R & R |  | Mainstream / traditional |

### 687. Do You Know What It Means to Miss New Orleans

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Louis Armstrong and Billie Holiday (New Orleans soundtrack) |  | 1946-09 (takes 09-11 and 09-30) | billieholiday.be discography | film soundtrack (issued later) | New Orleans soundtrack compilations |  | Traditional / vocal; FIRST dated found (earliest-known) |
| Louis Armstrong and the Dixieland Seven |  | 1946-10 or 1946-12 (sources disagree) | dippermouth blog; SecondHandSongs listing (via search) | RCA Victor | 16 Most Requested Songs (JS list; may be a later remake) |  | Traditional |
| Fats Domino |  | 1958 (year only) | Wikipedia |  |  |  | R&B |
| Billie Holiday, Pete Fountain, Harry Connick Jr., Kermit Ruffins, Little Brother Montgomery, Stefano Bollani |  | not found | JazzStandards.com list (albums only) |  | The Essentials; Best Of Pete Fountain; 20; Live At Vaughan’s; At Home; Piano Solo |  | Mixed |

### 688. Lost in the Stars

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Lotte Lenya |  | 1943 (year only) | Wikipedia / SecondHandSongs (via search) |  |  |  | Art song; FIRST per those listings (earliest-known) |
| Todd Duncan and original Broadway cast |  | 1949-11-07 | castalbums.org (via search) | Decca |  |  | Musical theatre |
| Sarah Vaughan |  | not found | JazzStandards.com list (album only) |  | Sarah Vaughan Sings Broadway: Great Songs From Hit Shows |  | Vocal jazz |
| Kenny Burrell, Anita O’Day, Tony Bennett, Gerry Mulligan, John Bunch, Jane Ira Bloom |  | not found | JazzStandards.com list (albums only) |  | Ballad Essentials; Mello’day; The Complete Improv Recordings; A Jazz Romance; John Bunch Plays Kurt Weill; Art & Aviation |  | Various |

### 689. It’s Magic

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Doris Day with Sy Oliver’s orchestra (not verified) |  | session date not found | Wikipedia lists release only (Columbia 38188) | Columbia single, charted 1948 |  |  | Pop; presumed first |
| Sarah Vaughan |  | session date not found | Wikipedia lists Musicraft 557 only | Musicraft 557 | The Complete Sarah Vaughan On Mercury Vol.1 is a later remake (JS list) |  | Vocal jazz |
| Dinah Washington |  | 1959 (year only) | Wikipedia | What a Diff’rence a Day Makes! | The Complete Dinah Washington On Mercury Vol.6 |  | Vocal jazz / R&B |
| Abbey Lincoln, Keely Smith, Diane Schuur |  | not found | JazzStandards.com list (albums only) |  | It’s Magic; Great Ladies Of Song / Spotlight On Keely Smith; Some Other Time |  | Vocal jazz |

### 690. How Come You Do Me Like You Do

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Marion Harris with Phil Ohman |  | 1924-03-28 | UCSB DAHR matrix 12757-12759 | Brunswick 2610 |  |  | Popular / early jazz; FIRST dated found (earliest-known) |
| Viola McCoy | Fletcher Henderson, p (per a listing) | 1924-05 (day not found) | UCSB DAHR Plaza matrix 5509 (via search) | Plaza / Banner |  |  | Classic blues |
| Fletcher Henderson and His Orchestra (Louis Armstrong in band in this period) |  | 1924-11-17 (partly confirmed) | Syncopated Times discography (via search) | Banner 1445 | Fletcher Henderson and Louis Armstrong 1924-1925 (JS list) | 1:44 | Early big band |
| Lisa Kirk |  | 1952-07-16 | Wikipedia | RCA Victor 20-4869 |  |  | Vocal |
| Kid Ory, Eddie Condon, Hot Lips Page, Miff Mole, Trixie Smith |  | not found | JazzStandards.com list (albums only) |  | Sounds Of New Orleans Vol. 2; Dr. Jazz Vol. 16 and 6; Masters of Classic Jazz: Dixieland; Trixie Smith Vol. 2 |  | Traditional / classic blues |

### 691. Doxy

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Miles Davis with Sonny Rollins | Miles Davis (tpt), Sonny Rollins (ts), Horace Silver (p), Percy Heath (b), Kenny Clarke (d) | 1954-06-29 | Wikipedia: Bags’ Groove | Prestige PRLP 187, Miles Davis with Sonny Rollins (10-inch) | Chronicles - The Complete Prestige Recordings 1951-1956 (JS list) | 4:55 | Hard bop; FIRST dated found (earliest-known) |
| Sonny Rollins |  | not found | JazzStandards.com list (album only) |  | The Complete RCA Victor Recordings |  | Hard bop |
| Oliver Nelson, Terry Gibbs, Ray Brown, Branford Marsalis |  | not found | JazzStandards.com list (albums only) |  | Taking Care Of Business; 52nd And Broadway; Autumn Leaves; Trio Jeepy |  | Soul jazz / bebop revival / contemporary |

### 692. Stuffy

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Coleman Hawkins and His Orchestra | Howard McGhee and Sir Charles Thompson were on the 1945 Capitol sessions (not tied to this title) | 1945-02-23 (single catalog; month confirmed) | Library catalog record (via search) | Capitol 15254 |  |  | Swing / bebop transition; FIRST dated found (earliest-known) |
| Gene Ammons |  | not found | JazzStandards.com list (album only) |  | Young Jug |  | Hard bop / soul jazz |
| Jimmy Smith |  | not found | JazzStandards.com list (album only) |  | Straight Life |  | Soul jazz / organ |
| Plas Johnson |  | not found | JazzStandards.com list (album only) |  | Keep That Groove Going! |  | Contemporary |

### 693. Serenade in Blue

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Glenn Miller and His Orchestra | Ray Eberle, vocal; the Modernaires | 1942-05-20 | Wikipedia: Serenade in Blue | RCA Victor 27935 | Glenn Miller & Friends |  | Swing; FIRST dated found (earliest-known) |
| Billy Eckstine and His Orchestra |  | 1947-04-21 | Wikipedia: Serenade in Blue |  |  |  | Bebop big band |
| Erroll Garner |  | 1950-05-12 (single snippet; partly confirmed) | Search result |  |  |  | Piano jazz |
| Oscar Peterson Trio |  | 1954 (year only) | Wikipedia |  | Pastel Moods |  | Piano trio |
| Stan Getz |  | 1955 (year only) | Wikipedia |  | West Coast Jazz |  | Cool / West Coast |
| Charles Mingus | Eddie Bert, George Barrow, Mal Waldron, Willie Jones, Max Roach (per a listing) | 1955 or 1956 (sources conflict) | Wikipedia list; album listing | Mingus at the Bohemia | Mingus At The Bohemia |  | Hard bop |
| Dexter Gordon |  | 1962 (year only) | Wikipedia |  | Music For Lovers (JS list) |  | Hard bop |
| Scott Hamilton, Spike Robinson, Plas Johnson |  | not found | JazzStandards.com list (albums only) |  | Nocturnes And Serenades; Spike Robinson Plays Harry Warren; Keep That Groove Going! |  | Mainstream / contemporary |

### 694. Dindi

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Sylvia Telles |  | 1959 (year only) | Wikipedia: Dindi |  |  |  | Bossa nova; FIRST (documented, Portuguese) |
| Astrud Gilberto |  | 1965 (year only) | Wikipedia: Dindi | The Astrud Gilberto Album | The Astrud Gilberto Album / Gold |  | Bossa nova |
| Frank Sinatra with Antonio Carlos Jobim | Claus Ogerman, arr. | 1967-01-30 or 1967-02-01 (track not assigned) | Wikipedia: Francis Albert Sinatra & Antonio Carlos Jobim | Reprise | Francis Albert Sinatra & Antonio Carlos Jobim | 3:25 | Vocal / bossa nova |
| Wayne Shorter |  | 1969 (year only) | Wikipedia: Dindi | Super Nova |  |  | Fusion / post-bop |
| Flora Purim |  | 1973 (year only) | Wikipedia: Dindi | Butterfly Dreams | Butterfly Dreams [Keepnews Collection] |  | Latin / fusion |
| Sarah Vaughan |  | 1979 (year only) | Wikipedia: Dindi | Copacabana |  |  | Vocal jazz |
| Shirley Horn |  | 1987 (year only) | Wikipedia: Dindi | Softly |  |  | Vocal jazz |

### 695. Day by Day

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Frank Sinatra with Axel Stordahl |  | 1945-08-22 (partly confirmed) | Wikipedia-derived page / box-set listing (via search) | Columbia |  |  | Vocal pop; FIRST dated found (earliest-known) |
| Doris Day with Les Brown |  | 1946 (year only) | Wikipedia | Columbia |  |  | Swing vocal |
| Jo Stafford |  | 1953 (year only) | Wikipedia |  |  |  | Vocal pop |
| Sarah Vaughan |  | 1959 (year only) | Wikipedia |  | The Complete Sarah Vaughan On Mercury Vol.3 (JS list) |  | Vocal jazz |
| Shirley Horn |  | 1960 (year only) | Wikipedia |  |  |  | Vocal jazz |
| Eliane Elias |  | 2008 (year only) | Wikipedia |  | Bossa Nova Stories |  | Contemporary / Brazilian |

### 696. Tuxedo Junction

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Erskine Hawkins and His Orchestra |  | 1939-07-18 | UCSB DAHR matrix BS-038421 | Bluebird B-10409 (rel. 1939-09-11) |  |  | Swing / big band; FIRST dated found (earliest-known) |
| Glenn Miller and His Orchestra |  | 1940-02-05 | Wikipedia: Tuxedo Junction | RCA Victor / Bluebird | The Essential Glenn Miller |  | Swing; No. 1 hit |
| Tommy Dorsey |  | 1940 aircheck (day not found) | JazzStandards.com list title |  | 1936 / 41 Broadcasts |  | Swing |
| Ella Fitzgerald |  | not found | JazzStandards.com list (album only) |  | Things Ain’t What They Used To Be |  | Vocal jazz |
| Jimmy Smith |  | not found | JazzStandards.com list (album only) |  | The Boss |  | Soul jazz / organ |

### 697. Please Be Kind

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Mildred Bailey |  | 1938-02-10 | Wikipedia: Please Be Kind | Brunswick 8088 | Rockin’ Chair (JS list) |  | Swing vocal; FIRST dated found (earliest-known) |
| Maxine Sullivan |  | 1938-03-01 | Wikipedia | Victor 25802 |  |  | Swing vocal |
| Benny Goodman and His Orchestra (Martha Tilton) |  | 1938-03-09 | Wikipedia | Victor 25814 |  |  | Swing |
| Django Reinhardt and the Quintet of the Hot Club of France (with Stéphane Grappelli) |  | 1938-09-01 | Wikipedia | Decca (London) | Verve Jazz Masters: Django Reinhardt |  | Gypsy jazz |
| Ella Fitzgerald |  | 1954 (year only) | Wikipedia |  | Songs In A Mellow Mood |  | Vocal jazz |
| Jimmy Scott |  | 1956-10-03 | Wikipedia | Savoy 1507 |  |  | Vocal jazz |
| Billy May, Carmen McRae, Don Thompson and Ed Bickert |  | not found | JazzStandards.com list (albums only) |  | All Of Me; I’ll Be Seeing You; At the Garden Party |  | Various |

### 698. The Look of Love

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Dusty Springfield | Burt Bacharach, arr./cond. | 1967-01 (29th per song article) | Wikipedia: The Look of Love (1967 song) | Colgems single (April 1967) | Casino Royale soundtrack |  | Pop; FIRST dated found (earliest-known) |
| Stan Getz (unconfirmed) |  | 1966-12 (unverified) | Search result only |  | Getz For Lovers (JS list) |  | Cool / bossa |
| Stanley Turrentine |  | not found | JazzStandards.com list (album only) |  | Return Of The Prodigal Son |  | Soul jazz |
| Grover Washington Jr. |  | not found | JazzStandards.com list (album only) |  | Jazz Moods: Cool |  | Fusion / smooth |
| Diana Krall |  | not found | JazzStandards.com list (album only) |  | The Look Of Love |  | Contemporary vocal |
| Chris Botti |  | not found | JazzStandards.com list (album only) |  | A Thousand Kisses Deep |  | Contemporary |

### 699. Moose the Mooche

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Charlie Parker Septet |  | 1946-03-28 | Wikipedia: Moose the Mooche | Dial | Charlie Parker on Dial: The Complete Sessions (Take 2 master) |  | Bebop; FIRST dated found (earliest-known) |
| Dodo Marmarosa, Howard McGhee and Benny Bailey, Horace Parlan, Art Blakey, George Shearing, Branford Marsalis and the Dirty Dozen |  | not found | JazzStandards.com list (albums only) |  | Pittsburgh, 1958; Home Run; Drums Around The Corner; Like Fine Wine; Jazz Moods - Hot |  | Bebop / hard bop / contemporary |

### 700. Allen’s Alley

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Coleman Hawkins’s 52nd Street All Stars | Allen Eager, Pete Brown (per JazzWax) | 1946-02 (27th in one listing) | All About Jazz / JazzWax; discography listing | RCA Victor |  |  | Bebop / swing; FIRST dated found (earliest-known) |
| Charlie Parker |  | not found (issued 1971) | Search result |  |  |  | Bebop |
| Terry Gibbs |  | not found | JazzStandards.com list (album only) |  | A Jazz Band Ball, Second Set |  | Bebop revival |
| Coleman Hawkins (later) |  | not found | JazzStandards.com list (album only) |  | Body and Soul |  | Mainstream |

