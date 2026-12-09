# Research notes: first recordings and recording dates (#1209–#1216, swing-dance extras)

Data file: [`src/data/songs-1209-1216.ts`](../src/data/songs-1209-1216.ts). Written December 2026.

**Status:** Spotify matching pending. Query lines are in `.matching/extras/1209-1216/queries.txt` (one per dated candidate below, keys `<rank>-<nn>` in table order, counting every row).

## Method

- Web research only; no Spotify calls and no `tracks:*` scripts. Sources read: Wikipedia song and artist articles (Bloodshot Eyes, All She Wants to Do Is Rock, Shake, Rattle and Roll, Flip, Flop and Fly, Honey Hush, Chicken Shack Boogie, Bad, Bad Whiskey, The Honeydripper, Joe Liggins), jazzdisco.org's Atlantic Records discography pages for 1953, 1954 and 1955, originals.be cover lists, Tim's Blackcat and Alabama Record Collectors pages on Amos Milburn, Vocal Group Harmony, and search-result snippets of DAHR (adp.library.ucsb.edu only), SecondHandSongs, 45worlds, MusicBrainz and a Milburn discography.
- "released YYYY" rows have no session date and come from an album, label or cover-list listing. Snippet-only and crowd-edited dates are flagged. A month-only date means the source gives no day.
- Sites that refused or failed: DAHR matrix pages (HTTP 405 to the fetch tool; every DAHR date below is from a search snippet, the permitted fallback); SecondHandSongs (403; snippets only); 45worlds (host did not resolve from this session; snippets only); Beatles Bible and elsewhere.co.nz (403). Nothing on fetched pages asked for any action. MusicBrainz is crowd-edited; it was not the sole source for any date used.
- Left out for lack of a verified date or identification: see each tune's "Left out" line. No modern swing or jump-band cover with a sourced date was found for any of the eight tunes, so none is listed.
- None of the eight tunes is already in the catalog: a grep of `src/data` for each title found no song entry (only unrelated hits: a Milburn note on rank 1094 that mentions the "Chicken Shack Boogie" LP, a McDuff album called The Honeydripper in rank 341–360, and Liggins's "Pink Champagne" in rank 1098–1105). Ranks 1209–1216 were free.
- Ambiguities: (1209) the proposed first recording (Harris, 1951) is not the first: Hank Penny's King 828 is dated December 1949 by a 45worlds snippet, and no session date was found for either man. (1211) Elvis's RCA session is dated 3 February 1956 by one search result only, so only the year is used. (1212) Bill Haley's cover is dated 1956 by one search result and 1961 by originals.be, and Johnnie Ray 1955 or 1956: left out. (1213) DAHR (snippet) and jazzdisco.org put Turner's session in New York on 12 May 1953; Wikipedia, originals.be and NPR say New Orleans (WDSU), and the discographies were followed. (1214) the session is 19 November 1947 and issue 1948 (Aladdin 3014); the proposed year 1947 is the session year. (1215) SecondHandSongs (crowd-edited, sole source) dates a Maxwell Davis instrumental, "Bristol Drive", to June 1950 with a first release of March 1951, after Milburn's October 1950 issue; Milburn is kept as first, flagged. (1216) the proposed 1945 Exclusive 207 is a re-recording; SecondHandSongs (crowd-edited) gives an October 1944 Bronze recording and Wikipedia's discography lists Bronze 125 (1944), unconfirmed by a 45worlds commenter. The Bronze record is used as first with `earliest-known`; if it is rejected the first is Exclusive 207 (20 April 1945, Wikipedia; DAHR gives only 1945–1948). Cab Calloway's date rests on a V-Disc discography PDF snippet.

## Per-song findings

### 1209. Bloodshot Eyes: `earliest-known`
- Composers: Hank Penny and Ruth Hall.
- First recording: **Hank Penny**, 1949 (session date not found; King 828 issued December 1949 per a 45worlds snippet).
- Dated candidates: 4

### 1210. All She Wants to Do Is Rock: `earliest-known`
- Composers: Wynonie Harris and Teddy McRae.
- First recording: **Wynonie Harris with Joe Morris and His Orchestra**, 1949-04-13.
- Dated candidates: 1 (fewer than 8: only verifiable versions are listed)

### 1211. Shake, Rattle and Roll: `earliest-known`
- Composers: Jesse Stone (credited as Charles E. Calhoun).
- First recording: **Big Joe Turner**, 1954-02-15.
- Dated candidates: 3 (fewer than 8: only verifiable versions are listed)

### 1212. Flip, Flop and Fly: `earliest-known`
- Composers: Jesse Stone (Charles E. Calhoun) and Lou Willie Turner.
- First recording: **Big Joe Turner with Jesse Stone's Orchestra**, 1955-01-28.
- Dated candidates: 4 (fewer than 8: only verifiable versions are listed)

### 1213. Honey Hush: `earliest-known`
- Composers: Lou Willie Turner (credit; Big Joe Turner wrote it per Wikipedia).
- First recording: **Big Joe Turner with Pluma Davis and His Orchestra**, 1953-05-12.
- Dated candidates: 4 (fewer than 8: only verifiable versions are listed)

### 1214. Chicken Shack Boogie: `earliest-known`
- Composers: Amos Milburn and Lola Anne Cullum.
- First recording: **Amos Milburn**, 1947-11-19.
- Dated candidates: 2 (fewer than 8: only verifiable versions are listed)

### 1215. Bad, Bad Whiskey: `earliest-known`
- Composers: Maxwell Davis (SecondHandSongs adds Amos Milburn and Jules Taub).
- First recording: **Amos Milburn and His Aladdin Chickenshackers**, 1950-09-21.
- Dated candidates: 3 (fewer than 8: only verifiable versions are listed)

### 1216. The Honeydripper: `earliest-known`
- Composers: Joe Liggins.
- First recording: **Joe Liggins and His Honeydrippers** (Bronze), 1944-10 (SecondHandSongs, crowd-edited).
- Dated candidates: 4 (fewer than 8: only verifiable versions are listed)

## Pending Spotify match

Only values read in a source are filled; blank = not found. Lengths are from the source where given. DAHR dates are from search snippets (pages refused fetching).

### 1209. Bloodshot Eyes

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Hank Penny (**first**) |  | released 1949 | 45worlds https://www.45worlds.com/78rpm/record/828us (search snippet; King 828, December 1949, flip "I Was Satisfied" per the snippet); Wikipedia https://en.wikipedia.org/wiki/Bloodshot_Eyes_(song) (1949; no session date) | King 828 (78), 1949 |  |  | Country novelty |
| Wynonie Harris |  | released 1951 | Wikipedia https://en.wikipedia.org/wiki/Bloodshot_Eyes_(song) (recorded 1951); 45worlds https://www.45worlds.com/78rpm/record/4461 (search snippet; July 1951 per Billboard 7 July 1951); no session date found | King 4461 (78, coupled with "Confessin' the Blues"), 1951 | Bloodshot Eyes: The Best of Wynonie Harris (compilation) |  | Jump blues |
| Hank Penny | Remake | 1954-09-14 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000274315 (search snippet; Decca matrix L 7892) | Decca, issue not found, 1954 |  |  | Country novelty remake |
| Bees Make Honey | London pub-rock band | released 1973 | Wikipedia https://en.wikipedia.org/wiki/Bloodshot_Eyes_(song) | Music Every Night, 1973 | Music Every Night |  | Pub rock |

Dated candidates: 4 (fewer than 8)

Left out: the Jamaican mento versions (Denzil Laing's Wrigglers, Montego Beach Hotel Calypsonians) and the Talbot Brothers of Bermuda (no years); Pat Benatar, Arthur Prysock, Isaac Green and the Skalars, Percy Dixon and Duke and the Jamaica 5 (MusicBrainz list, crowd-edited, no dates read); Richard Thompson (live "Don't Roll Those Bloodshot Eyes at Me" only).

### 1210. All She Wants to Do Is Rock

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Wynonie Harris with Joe Morris and His Orchestra (**first**) | Joe Morris trumpet; Matthew Gee trombone; Johnny Griffin and Fred Douglas tenor saxophones; Elmo Hope piano | 1949-04-13 | Wikipedia https://en.wikipedia.org/wiki/All_She_Wants_to_Do_Is_Rock (Linden, New Jersey; cites Collins and Ruppli) | King 4304 (78, coupled with "I Want My Fanny Brown"), August 1949 |  | 2:32 | Jump blues |

Dated candidates: 1 (fewer than 8)

Left out: the Brian Setzer Orchestra (named in a search result, no date or album read); no earlier record of the melody found; no period or modern cover with a verified date was found.

### 1211. Shake, Rattle and Roll

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Big Joe Turner (**first**) | Jesse Stone piano; Mickey Baker guitar; Sam Taylor tenor saxophone; Connie Kay drums | 1954-02-15 | jazzdisco.org https://www.jazzdisco.org/atlantic-records/discography-1954/ (New York, matrix 1209); Wikipedia https://en.wikipedia.org/wiki/Shake,_Rattle_and_Roll | Atlantic 1026 (78, coupled with "You Know I Love You"), April 1954 |  | 2:57 | Jump blues and early rock and roll |
| Bill Haley and His Comets |  | 1954-06-07 | Wikipedia https://en.wikipedia.org/wiki/Shake,_Rattle_and_Roll (New York) | Decca single (coupled with "A.B.C. Boogie"), August 1954 |  | 2:26 | Rock and roll |
| Elvis Presley |  | released 1956 | Wikipedia https://en.wikipedia.org/wiki/Shake,_Rattle_and_Roll (RCA Victor single, coupled with "Lawdy Miss Clawdy"); one search result gives the session as 3 February 1956, not confirmed | RCA Victor single, 1956 |  |  | Rock and roll |

Dated candidates: 3 (fewer than 8)

Left out: Elvis's January 1955 KDAV demo (unreleased until the 1990s; not a retail record); Elvis's 28 January 1956 Stage Show medley (broadcast); the Beatles in the 1969 Let It Be film (jam); John Lee Hooker "Shake, Holler and Run" (1954), Billy "The Kid" Emerson (1954), Buddy Holly (1956), Count Basie with Joe Williams (1959), Sam Cooke (1963), Arthur Conley, Canned Heat (1963 to 1967), Chuck Berry, Carl Perkins and NRBQ (1975 to 1978), Huey Lewis and Nappy Brown (1994), Van Morrison and Taj Mahal (2023): named only in an originals.be list with no session, album or date checks; Al Bernard's 1919 "You Got to Shake, Rattle and Roll" (a different song).

### 1212. Flip, Flop and Fly

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Big Joe Turner with Jesse Stone's Orchestra (**first**) | Al Sears tenor saxophone; Jesse Stone piano | 1955-01-28 | jazzdisco.org https://www.jazzdisco.org/atlantic-records/discography-1955/ (New York, matrix 1427); Wikipedia https://en.wikipedia.org/wiki/Flip,_Flop_and_Fly | Atlantic 1053 (78, coupled with "Ti-Ri-Lee"), February 1955 |  |  | Jump blues and early rock and roll |
| Big Joe Turner with Vann "Piano Man" Walls' Orchestra | Same melody as "Flip, Flop and Fly"; Wilbur De Paris trombone; Haywood Henry baritone saxophone | 1955-11-03 | jazzdisco.org https://www.jazzdisco.org/atlantic-records/discography-1955/ (matrix 1687, "The Chicken and the Hawk (as Up, Up and Away)"); originals.be https://www.originals.be/en/originals/1853 (same melody) | Atlantic 1080 (78, coupled with "Morning, Noon and Night"), 1955 |  |  | Jump blues |
| Downchild Blues Band |  | released 1973 | Wikipedia https://en.wikipedia.org/wiki/Flip,_Flop_and_Fly (number 35 on the RPM 100, 1973; on Straight Up, 1974) | Single, 1973 |  |  | Blues rock |
| The Blues Brothers |  | released 1978 | Wikipedia https://en.wikipedia.org/wiki/Flip,_Flop_and_Fly | Briefcase Full of Blues, 1978 | Briefcase Full of Blues |  | Blues revival |

Dated candidates: 4 (fewer than 8)

Left out: Sid King and the Five Strings "Sag, Drag and Fall" (1955), Johnnie Ray (1955 or 1956, sources disagree), Jerry Lee Lewis, Glen Glenn, Pat Boone and Charlie Gracie (1957), Bill Haley (1956 per one result, 1961 per originals.be), Elvis (1969 and 1974 live), Jools Holland (1984), Huey Lewis (1994) and Van Morrison (2023): named only in originals.be or mirror snippets with no session, album or reliable date; Elvis's 1956 Stage Show medley (broadcast).

### 1213. Honey Hush

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Big Joe Turner with Pluma Davis and His Orchestra (**first**) | Pluma Davis trombone; Lee Allen tenor saxophone; Fats Domino piano | 1953-05-12 | jazzdisco.org https://www.jazzdisco.org/atlantic-records/discography-1953/ (New York, matrix 1073); DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000495220 (search snippet, 5/12/1953); Wikipedia https://en.wikipedia.org/wiki/Honey_Hush says May 1953 in New Orleans, which conflicts | Atlantic 1001 (78, coupled with "Crawdad Hole"), August 1953 |  |  | Jump blues |
| Johnny Burnette's Rock and Roll Trio |  | released 1956 | Wikipedia https://en.wikipedia.org/wiki/Honey_Hush (early cover, 1956); originals.be https://www.originals.be/en/originals/2503 | Coral single, 1956 |  |  | Rockabilly |
| Elvis Costello and The Attractions |  | released 1981 | Wikipedia https://en.wikipedia.org/wiki/Honey_Hush | Almost Blue, 1981 | Almost Blue |  | Country covers album |
| Paul McCartney |  | 1999-03-03 | Beatles Bible https://beatlesbible.com/people/paul-mccartney/songs/honey-hush (search snippet; Abbey Road Studios); Wikipedia https://en.wikipedia.org/wiki/Honey_Hush | Run Devil Run, 1999 | Run Devil Run |  | Rock and roll revival |

Dated candidates: 4 (fewer than 8)

Left out: Turner's 1959 remake (SecondHandSongs snippet, November 1959; no issue read), Pat Boone (1957), Jerry Lee Lewis (1960), Clyde McPhatter (1962), Christian's Crusaders (1964), Foghat (1974), Roomful of Blues (1977), NRBQ and the Pirates (1978), Whirlwind (1982), Tommy Conwell (2001), Chuck Berry (1965, citation needed) and others named only in originals.be or Wikipedia lists with no album or session date.

### 1214. Chicken Shack Boogie

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Amos Milburn (**first**) | Milburn piano and vocal | 1947-11-19 | Wikipedia https://en.wikipedia.org/wiki/Chicken_Shack_Boogie (Universal studio, Los Angeles); Alabama Record Collectors https://alabamarecordcollectors.org/?p=2515; Tim's Blackcat https://tims.blackcat.nl/messages/amos_milburn.htm (November 1947) | Aladdin 3014 (78, B side to "It Took a Long, Long Time"), 1948 (September per Wikipedia, October per Tim's Blackcat) |  | 2:48 | Boogie-woogie blues |
| Amos Milburn | Remake "Chicken Shack"; Earl Palmer drums | 1956-09 | Tim's Blackcat https://tims.blackcat.nl/messages/amos_milburn.htm (September 1956 remake; single source for the month); Wikipedia https://en.wikipedia.org/wiki/Chicken_Shack_Boogie (1956 version, 1957 album) | Let's Have a Party, 1957 | Let's Have a Party | 2:30 | Rock and roll remake |

Dated candidates: 2 (fewer than 8)

Left out: Leroy Van Dyke, Pinetop Perkins and Rod Piazza and the Mighty Flyers (AllMusic search results list "Chicken Shack" titles credited to Milburn; years and versions not read); Bill Wyman (a lyrics site only; unconfirmed); no earlier record of the tune was found.

### 1215. Bad, Bad Whiskey

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Amos Milburn and His Aladdin Chickenshackers (**first**) | Milburn vocal and piano | 1950-09-21 | Discography listing (search snippet from a Milburn discography, matrix RR1579, Los Angeles); Wikipedia https://en.wikipedia.org/wiki/Bad,_Bad_Whiskey (October 1950 release) | Aladdin 3068 (78, coupled with "I'm Going to Tell My Mama"), October 1950 |  |  | Rhythm and blues |
| Maxwell Davis | "Bristol Drive", instrumental | 1950-06 | SecondHandSongs https://secondhandsongs.com/work/91168/all (search snippet; crowd-edited and the sole source; first release March 1951, so it was not issued before Milburn's) | Album not found, 1951 |  |  | Rhythm and blues instrumental |
| Colin James |  | released 2016 | Wikipedia https://en.wikipedia.org/wiki/Bad,_Bad_Whiskey (October 2016) | Blue Highways, 2016 | Blue Highways |  | Blues |

Dated candidates: 3 (fewer than 8)

Left out: Peppermint Harris "Bad, Bad Wiskey" (a compilation track found on MusicBrainz, crowd-edited; not identified as this song or dated), Jimmy Witherspoon (Jazz Me Blues; date not read); Bob Dylan's radio play (not a recording).

### 1216. The Honeydripper

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Joe Liggins and His Honeydrippers (**first**) | Liggins piano | 1944-10 | SecondHandSongs https://secondhandsongs.com/performance/90170 (search snippet; crowd-edited and the sole source for the date; Bronze label, Los Angeles); Wikipedia https://en.wikipedia.org/wiki/Joe_Liggins lists Bronze 125 (1944), unconfirmed per a 45worlds commenter | Bronze 125 (78, two parts), 1944 or 1945 |  |  | Jump blues |
| Joe Liggins and His Honeydrippers | Red Callender bass; Earl Carter drums; re-recording | 1945-04-20 | Wikipedia https://en.wikipedia.org/wiki/The_Honeydripper (DAHR https://adp.library.ucsb.edu/index.php/objects/refer/661278 gives only 1945 to 1948) | Exclusive 207 (78, Parts 1 and 2), April 1945 (45worlds July 1945) |  |  | Jump blues |
| Jimmie Lunceford and His Orchestra with the Delta Rhythm Boys |  | 1945-08-09 | DAHR (search snippet, 8/9/1945); Vocal Group Harmony https://www.vocalgroupharmony.com/HoneyDr.htm | Decca 23451 (78, coupled with "Baby, Are You Kiddin'?"), September 1945 |  |  | Big-band swing |
| Cab Calloway and His Orchestra |  | 1945-11-13 | A V-Disc discography PDF (https://www.dennismspragg.com/wp-content/uploads/2025/03/V-Discs.pdf; search snippet; sole source, issue Columbia 36894 not otherwise confirmed); Wikipedia https://en.wikipedia.org/wiki/The_Honeydripper (1946) | Columbia 36894 (78), 1945 or 1946 |  |  | Big-band swing |

Dated candidates: 4 (fewer than 8)

Left out: Roosevelt Sykes (1945; no label or date found; his 1936 "Honeydripper" is a different song), Liggins's Specialty remake (Specialty 338, no session found) and the 1962 Mercury LP, Louis Jordan "The Dripper" (1954), Rusty Bryant (1955), King Curtis (1959), the Clovers (1961), Oscar Peterson Trio (1963, Night Train), Buddy Guy (1972), Count Basie with Joe Turner (1973), Jo Jo Zep and the Falcons (1978), Dr. John (1981), the Jets (1982), Charles Brown (1996) and others named only in Wikipedia or originals.be lists without sessions or albums; "Shortnin' Bread" (the traditional song Liggins says he adapted).

## Spotify matching (2026-12-08)

13 recordings added; `tracks:verify` reports 0 issues.

- First recordings found for 1211 (Turner), 1214 (Milburn; the 2:50 track matches the 1947 side, not the 1956 remake) and 1215 (Milburn, session-dated track title).
- No recordings: 1210 All She Wants to Do Is Rock and 1212 Flip, Flop and Fly (the Turner originals had no hit; covers were not matched).
- 1209: Hank Penny's 1949 original can't be told apart from his 1954 remake on Spotify, so Penny is skipped; Wynonie Harris's track (title dated 02-27-51) is added.
- 1213: Turner's original had no hit; Burnette, Costello and McCartney added.
- 1216: the 1944 Bronze first recording was not identified; the 1945 Exclusive re-recording (Part 1) and Calloway's record are added. Lunceford had no hit.
- Skipped: Maxwell Davis's "Bristol Drive" (sole crowd-edited source), Bees Make Honey and Downchild (no hit), and Blues Brothers tribute or karaoke tracks.

## Follow-up research (2026-12-09)

Details are in `research/open-questions-1137-1243.md`.

- 1216 The Honeydripper: the 1944 Bronze issue is not supported by an independent source, so the first recording is now the Exclusive 207 session (1945-04-20). The Spotify track of Part 1 is marked as the first recording.
- 1209 Bloodshot Eyes: Hank Penny's King 828 is dated to its release month (December 1949); no session date was found.
- 1213 Honey Hush: the date (12 May 1953) stands; the place (New York per jazzdisco and DAHR, New Orleans per Wikipedia) is unresolved.
- 1215 Bad, Bad Whiskey: "Bristol Drive" appears to be Modern 20-805, an early-1951 number, so Milburn's October 1950 issue stays first.
- 1211, 1212, 1214: confirmed (Turner sessions on jazzdisco.org); no change. Details are in `research/open-questions-1137-1243-part2.md`.
