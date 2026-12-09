# Research notes: first recordings and recording dates (#1225–#1232, swing-dance extras)

Data file: [`src/data/songs-1225-1232.ts`](../src/data/songs-1225-1232.ts). Written December 2026.

**Status:** Spotify matching pending. Query lines are in `.matching/extras/1225-1232/queries.txt` (one per dated candidate below, keys `<rank>-<nn>` in table order, counting every row).

## Method

- Web research only; no Spotify calls and no `tracks:*` scripts. Sources read: Wikipedia song, album and artist articles (What'd I Say, I Got a Woman, Mess Around, Driftin' Blues, Rag Mop, Corrine, Corrina, Ray Charles in Person, Ray Charles at Newport, Jerry Lee's Greatest!, Bobby Darin Sings Ray Charles, The Animals on Tour, Dr. John's Gumbo, One O'Clock Jump, Chicken Skin Music, Count Basie Swings, Joe Williams Sings, Sweet and Sour Tears), the Freddie Green Basie discography, honkingduck.com (Buddy Johnson), Bear Family notes on the Three Blazers, KWBU and ipernity pages on the Southern Tones, originals.be (Calhoun), songswithearlierhistories.com (Rag Mop), and MusicBrainz's search API for later cover lists. Search-result snippets were used for DAHR, SecondHandSongs, 45worlds, Discogs and Rate Your Music.
- "released YYYY" rows have no session date and come from an album, label or cover-list listing. Snippet-only and crowd-edited dates are flagged. A month-only date means the source gives no day.
- Sites that refused or failed: DAHR matrix and object pages (HTTP 405; every DAHR date below is from a search snippet, the permitted fallback), SecondHandSongs (403, snippets only), 45worlds (host did not resolve for direct fetching; snippets only), Wikipedia has no article for "Hittin' on Me" or "Smack Dab in the Middle" (404). Nothing on fetched pages asked for any action. MusicBrainz is crowd-edited; where it is the sole source for a row's identity or date, the row says so.
- Lengths are Wikipedia track listings where noted, otherwise MusicBrainz lengths (crowd-edited), rounded.
- Left out for lack of a verified date or identification: see each tune's "Left out" line.
- None of the eight tunes is already in the catalog: a grep of `src/data` for each title (and variants) found only an unrelated hit (#192 "She's Funny That Way", also called "I Got a Woman Crazy for Me"). Ranks 1225–1232 were free (the last was 1224).
- Ambiguities: (1225) the session is 17 February 1953 (DAHR snippet) or April 1953 (honkingduck.com, a 78rpm listing that may use a placeholder first of the month). (1227) the first issued record of the melody is the Southern Tones' gospel "It Must Be Jesus" (Duke 205, April 1954), per Wikipedia and KWBU "based on"; the melodies were not compared and its session date was not found. (1228) Pinetop Smith's "Pine Top's Boogie Woogie" (1928) is echoed in the lyrics but not the same tune; not used as first. (1229) the session is 14 September 1945 (Wikipedia) or 11 September 1945 (Bear Family); only the month is used. The catalog spelling is Drifting Blues; the Philo label and Wikipedia say "Driftin' Blues". (1230) the proposed first, Johnnie Lee Wills, is not the earliest issued record: Wikipedia says "Rag Mop" was adapted from Red Allen's "Get the Mop" (Victor 20-1808, recorded 14 January 1946); no source compares the melodies. Allen's earlier Decca "Get the Mop" (5 May 1944) was first issued on LP. Wills's Bullet 696 is dated December 1949 (45worlds snippet) while Wikipedia says 1950; its session date was not found. Hampton's record is 29 December 1949 (recorded), not 1950. (1231) the proposed Basie record is January 1956, not 1955; the 1955 original is Calhoun's (month rests on a SecondHandSongs snippet; Mills Brothers 5 April 1955 is the same month). originals.be also lists a 1964 Ray Charles version, but it is not on Sweet and Sour Tears, so it was left out. (1232) DAHR gives the Bo Carter session as November 1928; Wikipedia's text says December.

## Per-song findings

### 1225. Hittin' on Me: `earliest-known`
- Composer: Buddy Johnson.
- First recording: **Buddy Johnson and His Orchestra** (Ella Johnson vocal), 1953-02-17 (DAHR, search snippet; April 1953 elsewhere).
- Dated candidates: 3 (fewer than 8: only verifiable versions are listed)

### 1226. What'd I Say: `documented`
- Composer: Ray Charles.
- First recording: **Ray Charles**, 1959-02-18 (Wikipedia). Live remake: In Person, 1959-05-28.
- Dated candidates: 5 (fewer than 8: only verifiable versions are listed)

### 1227. I Got a Woman: `earliest-known`
- Composers: Ray Charles and Renald Richard.
- First recording: **The Southern Tones**, "It Must Be Jesus", Duke 205, April 1954 (year only; see ambiguities). Ray Charles recorded it on 1954-11-18 (Wikipedia). Live remake: Newport, 1958-07-05 (6:24).
- Dated candidates: 7

### 1228. Mess Around: `documented`
- Composer: Ahmet Ertegun (as A. Nugetre).
- First recording: **Ray Charles**, 1953-05-17 (Wikipedia; DAHR Atlantic matrix 1069 listing).
- Dated candidates: 3 (fewer than 8: only verifiable versions are listed)

### 1229. Drifting Blues: `documented`
- Composers: Johnny Moore, Charles Brown, Eddie Williams.
- First recording: **Johnny Moore's Three Blazers** (Charles Brown vocal), 1945-09 (day uncertain: 11 or 14).
- Dated candidates: 3 (fewer than 8: only verifiable versions are listed)

### 1230. Rag Mop: `earliest-known`
- Composers: Johnnie Lee Wills and Deacon Anderson.
- First recording: **Red Allen and His Orchestra**, "Get the Mop (The Ignorant Stick)", 1946-01-14 (DAHR, search snippet); the first record titled "Rag Mop" is Wills's Bullet 696, December 1949.
- Dated candidates: 6

### 1231. Smack Dab in the Middle: `earliest-known`
- Composer: Charles Calhoun (alias of Jesse Stone).
- First recording: **Charlie Calhoun and His Orchestra and Chorus**, 1955 (April per SecondHandSongs snippet; year used).
- Dated candidates: 8

### 1232. Corrine, Corrina: `documented`
- Composer: Bo Carter (credits vary).
- First recording: **Bo Carter** with Charlie McCoy, 1928-11 (DAHR, search snippet).
- Dated candidates: 9

## Pending Spotify match

Only values read in a source are filled; blank = not found. Lengths are from the source where given. DAHR dates are from search snippets (pages refused fetching).

### 1225. Hittin' on Me

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Buddy Johnson and His Orchestra (**first**) | Ella Johnson vocal | 1953-02-17 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000539529 (search snippet; Mercury matrix 9482); honkingduck.com http://honkingduck.com/discography/artist/buddy_johnson_and_his_orchestra and a Mercury 78rpm listing give April 1953; Discogs and MusicBrainz date the single 1953-03 | Mercury 70116 (78 and 10-inch single, coupled with "Ecstasy"), March to April 1953 |  | about 3:08 | Jump blues |
| Etta Jones |  | released 1998 | MusicBrainz (crowd-edited; sole source for year and track; release date 1998-05-09) | My Buddy: Etta Jones Sings the Songs of Buddy Johnson, 1998 | My Buddy: Etta Jones Sings the Songs of Buddy Johnson | 5:29 | Vocal jazz and blues |
| Koko Taylor |  | released 2000 | MusicBrainz (crowd-edited; sole source; release date 2000-06-06) | Royal Blue, Alligator, 2000 | Royal Blue | 3:32 | Chicago blues |

Dated candidates: 3 (fewer than 8)

Left out: Ella Johnson "Say Ella" (1995), the Buddy and Ella Johnson Bear Family and compilation tracks and the ADC Band (1980; MusicBrainz lists them only as compilation or undated releases of the same record or a different version); no modern swing version with a sourced date was found.

### 1226. What'd I Say

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Ray Charles (**first**) | Raelettes | 1959-02-18 | Wikipedia https://en.wikipedia.org/wiki/What%27d_I_Say | Atlantic 2031 (Parts 1 and 2), June 1959; then the album What'd I Say, 1959 | What'd I Say | single 3:05 plus 1:59; album track 5:10 mono or 6:27 stereo | Rhythm and blues |
| Ray Charles | Live remake; Atlanta, Herndon Stadium | 1959-05-28 | Wikipedia https://en.wikipedia.org/wiki/Ray_Charles_in_Person (recorded 28 May 1959) | Ray Charles in Person, Atlantic, July 1960 | Ray Charles in Person |  | Rhythm and blues (live) |
| Jerry Lee Lewis |  | released 1961 | Wikipedia https://en.wikipedia.org/wiki/Jerry_Lee%27s_Greatest! (single February 1961; no session date read) | Sun single, February 1961; then Jerry Lee's Greatest!, December 1961 | Jerry Lee's Greatest! | 2:25 | Rock and roll |
| Bobby Darin |  | released 1962 | Wikipedia https://en.wikipedia.org/wiki/Bobby_Darin_Sings_Ray_Charles (March 1962; no recording date given; the song article says recorded 1961) | Bobby Darin Sings Ray Charles, Atco, 1962 | Bobby Darin Sings Ray Charles | 4:08 | Pop and rhythm and blues |
| Elvis Presley |  | 1963-08-30 | A Wikipedia mirror and MusicBrainz takes (search snippets; Radio Recorders, Hollywood); release 28 April 1964 per elvisrecords.com | RCA Victor 47-8360 (B-side of "Viva Las Vegas"), 1964 |  | 3:03 | Rock and roll |

Dated candidates: 5 (fewer than 8)

Left out: Cliff Richard, Eddie Cochran, Eric Clapton with John Mayall and Rare Earth (named in Wikipedia with no date), Ray Charles's 1964 and later live versions, and the MusicBrainz entries for Jimmy Smith, John Lee Hooker, Lightnin' Hopkins, Benny Goodman and Clifton Chenier (compilation years or none). No modern swing or jump-band cover with a sourced date was found.

### 1227. I Got a Woman

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| The Southern Tones (**first**; "It Must Be Jesus") | Bob King lead and writer | 1954 | 45worlds https://www.45worlds.com/78rpm/record/205us (search snippet; Duke 205, April 1954); KWBU https://www.kwbu.org/post/shout-black-gospel-music-moments-it-must-be-jesus ("I Got a Woman" is based on it); session date not found | Duke 205 (78, coupled with "The Dying Sinner"), April 1954 |  |  | Gospel quartet |
| Ray Charles | Renald Richard trumpet (uncredited) | 1954-11-18 | Wikipedia https://en.wikipedia.org/wiki/I_Got_a_Woman (WGST studio, Atlanta) | Atlantic 1050 (single), December 1954 |  | 2:51 | Rhythm and blues |
| Elvis Presley |  | 1956-01-10 | Wikipedia https://en.wikipedia.org/wiki/I_Got_a_Woman | Elvis Presley, RCA Victor, 1956 (Wikipedia's article gives 31 August 1956 for a release; check) |  |  | Rock and roll |
| Ray Charles | Live remake; Newport Jazz Festival | 1958-07-05 | Wikipedia https://en.wikipedia.org/wiki/Ray_Charles_at_Newport | Ray Charles at Newport, Atlantic, November 1958 | Ray Charles at Newport | 6:24 | Rhythm and blues (live) |
| The Beatles | BBC radio session | 1963-07-16 | Wikipedia https://en.wikipedia.org/wiki/I_Got_a_Woman (Pop Go the Beatles; broadcast session, not a retail record at the time) | Live at the BBC, 1994 |  |  | Rock and roll |
| Jimmy McGriff |  | released 1962 | Wikipedia https://en.wikipedia.org/wiki/I_Got_a_Woman (album I've Got a Woman, 1962; no session date) | I've Got a Woman, Sue, 1962 | I've Got a Woman |  | Soul jazz organ |
| Bobby Darin |  | released 1962 | Wikipedia https://en.wikipedia.org/wiki/Bobby_Darin_Sings_Ray_Charles (March 1962) | Bobby Darin Sings Ray Charles, Atco, 1962 | Bobby Darin Sings Ray Charles | 6:34 | Pop and rhythm and blues |

Dated candidates: 7 (fewer than 8)

Left out: Johnny Hallyday (1962), Freddie Scott (1963), Ricky Nelson (1963), Johnny Cash and June Carter (1967) and John Mayer Trio (2005): named in Wikipedia with a year but not checked against an album or a swing-dance use; the Beatles' second BBC session (31 March 1964); a Wikipedia claim that Johnny Cash cut it at Folsom was not confirmed.

### 1228. Mess Around

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Ray Charles (**first**) | Ray Charles piano and vocal | 1953-05-17 | Wikipedia https://en.wikipedia.org/wiki/Mess_Around; DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000495216 (search snippet; Atlantic matrix 1069) | Atlantic 999 (78, coupled with "Funny but I Still Love You"), 19 June 1953 | Ray Charles (1957) | about 2:40 | Rhythm and blues, boogie-woogie |
| The Animals |  | 1964-11-16 | Wikipedia https://en.wikipedia.org/wiki/The_Animals_on_Tour (track recorded 16 November 1964) | The Animals on Tour, MGM, February 1965 | The Animals on Tour | 2:18 | British blues rock |
| Dr. John |  | released 1972 | Wikipedia https://en.wikipedia.org/wiki/Dr._John%27s_Gumbo (release 20 April 1972; no session dates) | Dr. John's Gumbo, Atco, 1972 | Dr. John's Gumbo | 3:09 | New Orleans rhythm and blues |

Dated candidates: 3 (fewer than 8)

Left out: Pinetop Smith "Pine Top's Boogie Woogie" (1928) and Cow Cow Davenport "Cow Cow Blues" (1928): related, not the same tune; Professor Longhair (Rock 'n' Roll Gumbo, 1974 per Wikipedia, not confirmed), John Mayall (1972), Squeeze (live, deluxe Argybargy), Paul Gayten (not confirmed). No modern swing version with a sourced date was found.

### 1229. Drifting Blues

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Johnny Moore's Three Blazers (**first**) | Charles Brown piano and vocal; Johnny Moore guitar; Eddie Williams bass | 1945-09 | Wikipedia https://en.wikipedia.org/wiki/Driftin%27_Blues (14 September 1945, Los Angeles); Bear Family https://www.bear-family.com/moore-s-three-blazers-johnny/?c=128583 (11 September 1945); day conflict, so month only | Philo 112 (78, coupled with "Groovy"), late 1945 |  | 3:12 | Blues |
| Bobby Bland |  | released 1968 | Wikipedia https://en.wikipedia.org/wiki/Driftin%27_Blues (1968 recording, number 23 R&B); album not confirmed | Duke single, 1968 |  |  | Soul blues |
| Charles Brown | Remake; Earl Hooker slide guitar | released 1970 | MusicBrainz (crowd-edited; Legend!, 1970; Wikipedia's song article says 1969) | Legend!, Bluesway, 1970 | Legend! | 6:36 | Blues |

Dated candidates: 3 (fewer than 8)

Left out: Johnny Moore's Three Blazers' later Victor remake (DAHR matrix D9VB-2109, date not read), Charles Brown's other remakes (compilation tracks: Alone at the Piano 2003, Blues Masters 1993, others, with no session dates), Ray Charles (performed it live only), Elvis Costello and Kim Wilson with Brown (live), Bumble Bee Slim's "Walking and Drifting Blues" (1935; a different song).

### 1230. Rag Mop

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Red Allen and His Orchestra (**first**; "Get the Mop (The Ignorant Stick)") | J. C. Higginbotham trombone | 1946-01-14 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/300004452 (search snippet; Victor matrix D6VB-1563, New York); Wikipedia https://en.wikipedia.org/wiki/Rag_Mop says "Rag Mop" was adapted from it | Victor 20-1808 (78), released 28 January 1946 |  |  | Swing novelty |
| Johnnie Lee Wills and His Boys | Wills vocal | released 1949 | 45worlds https://www.45worlds.com/78rpm/record/696us (search snippet; Bullet 696, December 1949); Wikipedia says recorded 1950; one discography snippet says December 1949 at KVOO, Tulsa; session date not confirmed | Bullet 696 (78, coupled with "Near Me"), December 1949 |  |  | Western swing |
| The Ames Brothers |  | 1949-12-05 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000303786 (search snippet; Decca matrix 75569, New York) | Coral 60140 (78, coupled with "Sentimental Me"), 1950 |  |  | Vocal group pop |
| Lionel Hampton and His Orchestra |  | 1949-12-29 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000303853 (search snippet; Decca matrix 75636, New York) | Decca 24855 (78), 1950 |  |  | Big-band swing |
| Leon McAuliffe and His Western Swing Band |  | 1950-01-02 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000443865 (search snippet; Columbia matrix CO42637, Tulsa) | Columbia (78), 1950; issue number not read |  |  | Western swing |
| Pee Wee King and His Golden West Cowboys |  | 1950-01-16 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/300016982 (search snippet; Victor matrix E0VB-3312) | Victor 21-0167 (78), released 3 February 1950; also RCA Victor 48-0179 (45) |  |  | Country |

Dated candidates: 6 (fewer than 8)

Left out: Red Allen's earlier "Get the Mop" for Decca (matrix C 25191, 5 May 1944; first issued on LP), Joe Liggins and His Honeydrippers (Specialty SP-350, date not read), Big Tiny Little (Decca L 11961, date not read), Lou Monte (no year), Allan Sherman's "Rat Fink" parody (1963, different song). No modern swing version with a sourced date was found.

### 1231. Smack Dab in the Middle

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Charlie Calhoun and His Orchestra and Chorus (**first**) | Charles Calhoun is an alias of Jesse Stone | 1955 | originals.be https://www.originals.be/en/originals/5625 (MGM, 1955, as Chuck Calhoun); SecondHandSongs (search snippet, crowd-edited) says April 1955; year only | MGM single, 1955; issue number not found |  | 3:00 (MusicBrainz, crowd-edited) | Jump blues |
| Mills Brothers |  | 1955-04-05 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000315837 (search snippet; Decca matrix 87620) and 45worlds (search snippet) | Decca single, 1955 |  |  | Vocal group pop |
| The Jacks |  | released 1955 | MusicBrainz (crowd-edited; RPM single "Why Don't You Write Me" with "Smack Dab in the Middle") | RPM single, 1955 |  | 3:05 | Rhythm and blues vocal group |
| Count Basie and His Orchestra with Joe Williams | Joe Williams vocal | 1956-01-04 | Freddie Green discography https://m.freddiegreen.org/discog_cbo_date.html; Wikipedia https://en.wikipedia.org/wiki/One_O%27Clock_Jump_(album) (sessions 4 and 5 January 1956, Fine Sound, New York) | One O'Clock Jump, Verve MG V-8288, 1957; a Clef single in 1956 is mentioned in a search snippet | One O'Clock Jump | 3:36 | Big-band swing |
| Ry Cooder |  | released 1976 | Wikipedia https://en.wikipedia.org/wiki/Chicken_Skin_Music (Reprise, 1976; no session dates) | Chicken Skin Music, Reprise, 1976 | Chicken Skin Music | 3:18 | Roots rock |
| The Nighthawks |  | released 1984 | MusicBrainz (crowd-edited; sole source) | Hot Spot, 1984 | Hot Spot | 3:03 | Blues rock |
| George Gee Swing Orchestra |  | released 1999 | MusicBrainz (crowd-edited; sole source; release date 1999-11-01) | Swingin' Away, 1999 | Swingin' Away | 3:00 | Modern swing orchestra |
| Steve Lucky |  | released 1999 | MusicBrainz (crowd-edited; sole source; release date 1999-08-03) | Smack Dab in the Middle, 1999 | Smack Dab in the Middle | 4:22 | Modern swing |

Dated candidates: 8

Left out: the Du-Droppers and Ella Mae Morse (1955, per originals.be, no session or issue read); Ray Charles (originals.be lists 1964, but it is not on Sweet and Sour Tears; a Montreux 1997 live version exists on MusicBrainz with no session date), Zoot Money (1966 per originals.be, MusicBrainz compilation years only), George Jones and Johnny Paycheck (1980), Roomful of Blues (1997 per originals.be, unconfirmed), Basie's live versions (Newport 1957, Basel 1956 and others in the Freddie Green discography), Deep River Boys, the Cadets (1957 per MusicBrainz, not checked).

### 1232. Corrine, Corrina

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Bo Carter (**first**) | Charlie McCoy guitar | 1928-11 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000246006 (search snippet; Brunswick matrix NOR761, New Orleans, November 1928); Wikipedia https://en.wikipedia.org/wiki/Corrine,_Corrina (December 1928 in the text) | Brunswick 7080 (78, as Bo Chatman), 1929; also Supertone S2212 |  |  | Country blues |
| Roy Newman and His Boys |  | 1935-09 | Wikipedia https://en.wikipedia.org/wiki/Corrine,_Corrina (September 1935; day not given) | OKeh 03117 (78) |  |  | Western swing |
| Cliff Bruner's Texas Wanderers |  | 1937-02-05 | Wikipedia https://en.wikipedia.org/wiki/Corrine,_Corrina | Decca 5350 (78) |  |  | Western swing |
| Bob Wills and His Texas Playboys |  | 1940-04-15 | Wikipedia https://en.wikipedia.org/wiki/Corrine,_Corrina | OKeh 06530 (78), December 1941 |  |  | Western swing |
| Art Tatum and His Band | Joe Turner vocal; Joe Thomas trumpet; Oscar Moore guitar | 1941-06-13 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000297471 (search snippet; Decca matrix 69358, New York) | Decca 8563 (78) |  |  | Jump blues |
| Big Joe Turner | Atlantic house band | 1956-02-24 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000496031 (search snippet; Atlantic matrix 1884, New York; Ruppli) | Atlantic 1088 (78, coupled with "Boogie Woogie Country Girl"), March 1956 |  |  | Rhythm and blues |
| Ray Peterson |  | released 1960 | Wikipedia https://en.wikipedia.org/wiki/Corrine,_Corrina (Dunes, 1960; no session date) | Dunes single, 1960 |  |  | Pop |
| Bob Dylan |  | released 1963 | Wikipedia https://en.wikipedia.org/wiki/Corrine,_Corrina; the recording session is variously 26 October, 1 November or 14 November 1962 (search snippets), so only the release year is used | The Freewheelin' Bob Dylan, Columbia, 1963 | The Freewheelin' Bob Dylan | 2:44 | Folk |
| Boz Scaggs |  | released 2013 | Wikipedia https://en.wikipedia.org/wiki/Corrine,_Corrina (Memphis, 2013) | Memphis, 2013 | Memphis |  | Blues and R&B |

Dated candidates: 9

Left out: Blind Lemon Jefferson "Corrina Blues" (1926; a version of "C.C. Rider", not this song), the Mississippi Sheiks "Sweet Alberta" (1930), Georgia Tom and Tampa Red (Brunswick C5042, date not read), Johnnie Temple (Decca 68139, date not read), Red Nichols (Brunswick E35734, date not read), Cab Calloway (1931), Milton Brown (1934), Bill Haley (1959), Mississippi John Hurt (1966), Taj Mahal (1968), Joni Mitchell (1988) and Asleep at the Wheel (1993): named in Wikipedia with a year but no session date or album checked. The 1918 "Has Anybody Seen My Corrine?" records are a different song.

## Spotify matching (2026-12-09)

29 recordings added; `tracks:verify` reports 0 issues. KNOWN_OK entries were added for "It Must Be Jesus" (the source song), "Driftin' Blues" and "Corrina, Corrina" (variant spellings).

- First recordings found for 1225, 1226 (parts 1 and 2 joined, as on the 1959 album), 1227 (the Southern Tones' "It Must Be Jesus"), 1228 and 1232.
- 1229: the Three Blazers tracks on Spotify (2:53, 3:15) don't match the 3:12 original, so the first recording is skipped. Charles Brown's 1970 *Legend!* track had no hit; Bobby Bland's single version is added.
- 1230: Red Allen's "Get the Mop" had no hit. Johnnie Lee Wills is skipped because the date is disputed, and the Ames Brothers because the lengths vary. Hampton and Pee Wee King are added.
- 1231: Charlie Calhoun's first recording had no hit. The Mills Brothers, the Jacks (the 3:05 track), Basie and Williams, Cooder and Steve Lucky are added.
- The Beatles' "I Got a Woman" is a 1963 BBC radio recording, first issued in 1994; it is included as a later version, not as a first recording.
- Skipped: the Ray Charles live remakes; Jimmy McGriff (three different lengths); the Animals (length doesn't match the live album); Ray Peterson (lengths vary); and Roy Newman, Leon McAuliffe, The Nighthawks (other album) and George Gee (no clear hit).

## Follow-up research (2026-12-09)

Details are in `research/open-questions-1137-1243.md`.

- 1227 I Got a Woman: "It Must Be Jesus" is dated to its release month (April 1954; Billboard advertisement 24 April 1954). No side-by-side melody comparison was found, so it stays `earliest-known`.
- 1229 Drifting Blues: the session is 11 September 1945 (Bear Family and Blues.org; Wikipedia's 14 September is the outlier).
- 1230 Rag Mop and 1231 Smack Dab in the Middle: unchanged. Calhoun's MGM record was listed in Cash Box on 11 June 1955, but its session date is still unknown.
- 1225 Hittin' on Me: the 17 February 1953 day could not be traced to DAHR (it matches the start date of a Bear Family box set), so the first recording is now dated 1953-02. Details are in `research/open-questions-1137-1243-part2.md`.
