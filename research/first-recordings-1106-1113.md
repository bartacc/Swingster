# Research notes: first recordings and recording dates (#1106–#1113, swing-dance extras)

Data file: [`src/data/songs-1106-1113.ts`](../src/data/songs-1106-1113.ts). Written December 2026.

**Status:** Spotify matching pending. Query lines are in `.matching/extras/1106-1113/queries.txt` (one per dated candidate below, keys `<rank>-<nn>` in table order, counting every row).

## Method

- Web research only; no Spotify calls. Sources read: Wikipedia song, album and artist articles (Black Night (Charles Brown song), Muddy, Brass & the Blues, Bobby Bland, Damn Right I've Got the Blues, Lloyd Glenn, I Got Loaded (Peppermint Harris song), Three O'Clock Blues, Singin' the Blues, Riding with the King, Lawdy Miss Clawdy, Lloyd Price, Juke (instrumental), Little Walter discography, Five Long Years, Five Live Yardbirds, From the Cradle, Guess Who (B.B. King album), 5-10-15 Hours), Be Bop Wino's Lloyd Glenn post, Wayback Attack's Peppermint Harris page, the Elvis Presley Music New York sessions page, and search-result snippets of DAHR, SecondHandSongs and musicfactsdb.
- "released YYYY" rows have no session date and come from Wikipedia or a catalogue listing. Snippet-only and crowd-edited dates are flagged.
- Sites that refused: none refused; a few guessed Wikipedia URLs answered 404 (Black Night (song), Chica Boo, Riding with the King first title) and the correct titles were then found; SecondHandSongs and DAHR were used as search snippets only. No 429 responses. Nothing on fetched pages asked for any action.
- Coverage of modern swing-band, Roomful of Blues and revival versions is nil: searches for Lindy hop bands (Jonathan Stout, Eyal Vilner and others) found no sourced recordings of these eight tunes. Modern blues-dance versions found are the 1990s-2000 blues stars (Buddy Guy, Eric Clapton, B.B. King) only.
- None of the eight titles is already in the catalog (grep of `src/data/songs-*.ts`).
- Ambiguities: 1109 is B.B. King's 3 O'Clock Blues but Lowell Fulson's June 1946 record of the same song is the first recording; 1108 is Peppermint Harris's 1951 song, not Camille Bob's 1965 "I Got Loaded" (Los Lobos, Little Bob and the Lollipops); 1106 is not Deep Purple's Black Night; in 1107 the composer is not stated in the sources read; the Chica-Boo 1956 Aladdin album may hold remakes (unconfirmed).

## Per-song findings


### 1106. Black Night: `documented`
- Composers: music Jessie Mae Robinson (credited; author Steve Sullivan believes Brown wrote it); lyrics none credited (1950).
- Origin: Slow minor-key blues recorded by Charles Brown (vocal and piano) with his trio and Maxwell Davis on saxophone at Radio Recorders, Los Angeles, on 21 December 1950 and issued on Aladdin in January 1951. It spent 14 weeks at number one on the R&B chart, a record for that chart, and is a staple of blues and slow dancing.
- First recording: **Charles Brown**, 1950-12-21. Wikipedia dates the session to 21 December 1950 at Radio Recorders, Los Angeles; the single came out on Aladdin in January 1951 (B-side Once There Lived a Fool). No earlier version is known.
- Facts: Wikipedia: the song is credited to Jessie Mae Robinson, but the author Steve Sullivan says Charles Brown is believed to have written it. | Wikipedia: it was Brown's second number one on the Billboard R&B chart and stayed there 14 weeks, longer than any other single on that chart. | The Blues Foundation inducted it into its Hall of Fame in 2005 as a Classic of Blues Recording. | Brown remade it in 1971 for Blues 'n' Brown (issued 1972). | Muddy Waters cut it at Ter Mar in Chicago on 22-23 June 1966 for Muddy, Brass & the Blues (Chess LP 1507, Gene Barge tenor saxophone, Otis Spann piano, James Cotton harmonica); Buddy Guy's 7:42 version is on Damn Right, I've Got the Blues (1991). | Not Deep Purple's 1970 song of the same title.
- Sources: Wikipedia: Black Night (Charles Brown song) https://en.wikipedia.org/wiki/Black_Night_(Charles_Brown_song) ; Wikipedia: Muddy, Brass & the Blues https://en.wikipedia.org/wiki/Muddy,_Brass_%26_the_Blues ; Wikipedia: Damn Right, I've Got the Blues https://en.wikipedia.org/wiki/Damn_Right,_I%27ve_Got_the_Blues
- Dated candidates: 6

### 1107. Chica Boo: `documented`
- Composers: music not confirmed (not stated in the sources read); lyrics none (1951).
- Origin: Piano-led R&B instrumental by Lloyd Glenn with bongos by Earl Burton, recorded in Los Angeles in 1950-51 and issued on Swing Time 254 in March 1951 (backed with Jungle Town Jubilee). It reached number one on the R&B chart in June 1951 and is a lively dance favourite.
- First recording: **Lloyd Glenn**, 1951. A Be Bop Wino post on the Swing Time LP lists the piano, Billy Hadnott bass, Bob Harvey drums and Earl Burton bongos session as Los Angeles, 1950-51, and the single as Swing Time 254, March 1951 (45worlds also lists the 78). No exact session day was found; no earlier version is known.
- Facts: Wikipedia: Chica Boo reached number one on the R&B chart in June 1951, following Old Time Shuffle Blues (number 3 in 1950). | A Be Bop Wino post names Glenn piano, Billy Hadnott bass, Bob Harvey drums and Earl Burton bongos for the track, which appears on the Swing Time LP Lloyd Glenn Presents All Time Favorites. | King acquired the Swing Time masters and later reissued it as King 15042 (date unknown), per the same post. | Wikipedia lists a 1956 Aladdin album titled Chica-Boo and a 1994 Night Train International album with the same title; whether the 1956 tracks are remakes was not confirmed. | Wikipedia: Glenn was a Swing Time A&R man from 1949 and played on B.B. King's 1960 album My Kind of Blues.
- Sources: Wikipedia: Lloyd Glenn https://en.wikipedia.org/wiki/Lloyd_Glenn ; Be Bop Wino: Lloyd Glenn Presents All Time Favorites https://bebopwinorip.blogspot.com/2020/02/lloyd-glenn-presents-all-time-favorites.html
- Dated candidates: 1

### 1108. I Got Loaded: `documented`
- Composers: music Peppermint Harris (Harrison Nelson); lyrics none credited (1951).
- Origin: Aladdin R&B hit by the Houston singer Peppermint Harris, recorded in 1951 with Maxwell Davis arranging and released in September 1951; it reached number one on the R&B chart. It is not the 1965 Camille Bob song of the same title that Los Lobos and Little Bob and the Lollipops recorded.
- First recording: **Peppermint Harris**, 1951. Wikipedia dates the recording to 1951 and the Aladdin single to September 1951 (B-side It's You, Yes, It's You); no exact session day was found. No earlier version is known.
- Facts: Wikipedia: the single peaked at number one on the U.S. R&B chart and was Harris's second and final chart hit; length 2:28. | waybackattack's Harris biography credits Maxwell Davis with the musical backing at his Aladdin sessions, the first of which were in June 1951. | Wikipedia has a separate article for Camille Bob's unrelated 1965 song I Got Loaded (Los Lobos's 1984 cover is of that one); those versions are not candidates here.
- Sources: Wikipedia: I Got Loaded (Peppermint Harris song) https://en.wikipedia.org/wiki/I_Got_Loaded_(Peppermint_Harris_song) ; Wayback Attack: Peppermint Harris https://waybackattack.com/harrispeppermint.html
- Dated candidates: 1

### 1109. 3 O'Clock Blues: `documented`
- Composers: music Lowell Fulson; lyrics none credited (1946).
- Origin: Slow twelve-bar blues written by Lowell Fulson and first recorded by him in Oakland in June 1946 (released 1948 on Down Town and Down Beat). B.B. King's remake, recorded around September 1951 in a Memphis YMCA room and issued on RPM in December 1951, spent five weeks at number one on the R&B chart and made him a national name; that is the version dancers know.
- First recording: **Lowell Fulson**, 1946-06. Wikipedia's Three O'Clock Blues article dates Fulson's recording to June 1946 in Oakland, at his first session for producer Bob Geddins, released in 1948 (reached number 6 on the R&B chart). B.B. King's famous version came five years later. A 1938 Monkey Joe record of the same title is a different song.
- Facts: Wikipedia: Fulson recorded it in June 1946 in Oakland and it was released in 1948, reaching number 6 on the R&B chart as his first hit. | Wikipedia: King recorded it about September 1951 in an improvised studio in a Memphis YMCA with Ike Turner on piano and Evelyn Young on saxophone; RPM released it in December 1951 and it hit number one for five weeks. | It appeared on King's first LP Singin' the Blues (Crown, 1957). | The 1951 record entered the Grammy Hall of Fame in 2014. | B.B. King and Eric Clapton recorded it again for Riding with the King (released June 2000; 8:36 on the album, credited to Fulson).
- Sources: Wikipedia: 3 O'Clock Blues https://en.wikipedia.org/wiki/Three_O%27Clock_Blues ; Wikipedia: Singin' the Blues https://en.wikipedia.org/wiki/Singin%27_the_Blues ; Wikipedia: Riding with the King (album) https://en.wikipedia.org/wiki/Riding_with_the_King_(B.B._King_and_Eric_Clapton_album)
- Dated candidates: 3

### 1110. Lawdy Miss Clawdy: `documented`
- Composers: music Lloyd Price; lyrics none credited (1952).
- Origin: New Orleans R&B hit written and recorded by Lloyd Price at J&M Studios, New Orleans, on 13 March 1952 with Dave Bartholomew producing and Fats Domino on piano. Specialty issued it in April 1952; it was number one on the R&B chart for seven weeks and R&B record of the year. Elvis Presley covered it in 1956.
- First recording: **Lloyd Price**, 1952-03-13. Wikipedia dates the session to 13 March 1952 at J&M Studios, New Orleans (Dave Bartholomew producing, Fats Domino piano, Earl Palmer drums); released April 1952 on Specialty. It was Price's first record.
- Facts: Wikipedia: Fats Domino sat in on the session and plays the opening piano triplets; the melody derives from Domino's 1950 hit The Fat Man. | It reached number one on the R&B chart (seven weeks, 26 weeks on the chart) and was R&B record of the year in Billboard and Cash Box. | Elvis Presley recorded it on 3 February 1956 at RCA's New York studio (matrix G2WB 1293), issued on RCA 20-6642/47-6642 as the B-side of Shake, Rattle and Roll. | Wikipedia: Larry Williams, once Price's valet, reworked the song in 1958 into Dizzy Miss Lizzy. | The 1995 Rock and Roll Hall of Fame list '500 Songs That Shaped Rock and Roll' includes it.
- Sources: Wikipedia: Lawdy Miss Clawdy https://en.wikipedia.org/wiki/Lawdy_Miss_Clawdy ; Elvis Presley Music: The New York Sessions 1956 https://www.elvispresleymusic.com.au/elvis-presley-new-york-sessions.html
- Dated candidates: 3

### 1111. Juke: `documented`
- Composers: music Little Walter (Walter Jacobs); lyrics none (1952).
- Origin: Harmonica instrumental by Walter Jacobs (Little Walter), recorded in Chicago on 12 May 1952 with Muddy Waters's band and released on Checker 758 in summer 1952. It was number one on the R&B chart for eight weeks, the only harmonica instrumental to do so, and launched his solo career.
- First recording: **Little Walter**, 1952-05-12. Wikipedia dates the session to 12 May 1952 at Universal Recording, Chicago, with Muddy Waters's band; the session log titled it Your Pat Will Play; Checker 758, summer 1952. Wikipedia notes similar riffs on Snooky Pryor's 1948 Snooky and Moody's Boogie and Louis Armstrong's 1941 Leap Frog.
- Facts: Wikipedia: it ran 2:44, was recorded at the start of the session, and was number one for eight weeks on the R&B chart (20 weeks on it in total). | It was Chess's biggest hit up to then; Little Walter left Muddy Waters to front his own band, first called the Jukes. | The Blues Foundation Hall of Fame inducted it in 1986 and the Grammy Hall of Fame in 2008. | A very different second take stayed unissued for over forty years. | Wikipedia names Big Walter Horton, James Cotton, Billy Branch, Paul Butterfield and Carey Bell among those who recorded it; a SecondHandSongs snippet lists Horton in 1970 and Cotton live in 1988.
- Sources: Wikipedia: Juke (instrumental) https://en.wikipedia.org/wiki/Juke_(instrumental) ; Wikipedia: Little Walter discography https://en.wikipedia.org/wiki/Little_Walter_discography
- Dated candidates: 4

### 1112. Five Long Years: `documented`
- Composers: music Eddie Boyd; lyrics none credited (1952).
- Origin: Twelve-bar slow blues in 12/8 written and recorded by the Chicago pianist Eddie Boyd with Ernest Cotton on tenor saxophone, L. C. McKinley on guitar, Alfred Elkins on bass and Percy Walker on drums, recorded in May-June 1952 and issued on J.O.B. in July 1952. It topped the R&B chart and became a postwar blues standard.
- First recording: **Eddie Boyd**, 1952-05. Wikipedia gives May-June 1952 at Modern Recording, Chicago; a search snippet says May 1952. Boyd reportedly paid for the session himself and sold the master to J.O.B. Records (7-inch single July 1952, B-side Blue Coat Man). No earlier version is known.
- Facts: Wikipedia: Boyd's record topped the Billboard R&B chart (seven weeks per a search snippet) and the song entered the Blues Hall of Fame in 2011; length 2:41. | Junior Parker's version reached number 13 on the R&B chart in 1959. | The Yardbirds with Eric Clapton recorded it at the Marquee Club, London, on 20 March 1964 for Five Live Yardbirds (released 4 December 1964). | B.B. King's version, a 1965 recording first issued on The Jungle, is also on Guess Who (1972, 5:19); Buddy Guy's 8:23 version is on Damn Right, I've Got the Blues (1991). | Clapton recorded it again for From the Cradle (1994, Olympic Studios, 4:47).
- Sources: Wikipedia: Five Long Years https://en.wikipedia.org/wiki/Five_Long_Years ; Wikipedia: Five Live Yardbirds https://en.wikipedia.org/wiki/Five_Live_Yardbirds ; Wikipedia: From the Cradle https://en.wikipedia.org/wiki/From_the_Cradle ; Wikipedia: Guess Who (B.B. King album) https://en.wikipedia.org/wiki/Guess_Who_(B.B._King_album)
- Dated candidates: 6

### 1113. 5-10-15 Hours: `documented`
- Composers: music Rudy Toombs; lyrics none credited (1952).
- Origin: R&B blues written by Rudy Toombs and recorded by Ruth Brown for Atlantic in New York on 13 February 1952 (matrix 804), released March 1952. It was number one on both the best-seller and jukebox R&B charts and is a signature record for dancers.
- First recording: **Ruth Brown**, 1952-02-13. Wikipedia dates the session to 13 February 1952 at Atlantic Studios, New York (Ahmet Ertegun and Herb Abramson producing; Vann Walls piano, Willis Jackson tenor saxophone, Connie Kay drums); a DAHR snippet lists it as Atlantic matrix 804. Released March 1952 (B-side Be Anything (But Be Mine)).
- Facts: Wikipedia: Toombs first called it 5-10-15 Minutes; Herb Abramson suggested Hours because Billy Ward and the Dominoes' Sixty-Minute Man had made minutes sound modest. | It was number one on Billboard's best-seller and jukebox R&B charts in 1952 (a search snippet says it reached number one on 3 May and stayed seven weeks). | Cash Box praised its dramatic arrangement, with a muted trumpet in the backing. | The record runs 2:59; the trumpet, baritone/other saxophone, guitar and bass players are not identified. | A database listing names Ry Cooder and David Lindley (vocal: Rosanne Lindley) among covers, undated; no sourced date for any cover was found.
- Sources: Wikipedia: 5-10-15 Hours https://en.wikipedia.org/wiki/5-10-15_Hours ; DAHR: Atlantic matrix 804 (search snippet) https://adp.library.ucsb.edu/index.php/matrix/refer/2000494951
- Dated candidates: 1

## Pending Spotify match

Only values read in a source are filled; blank = not found. "released YYYY" rows have no session date. Lengths are from the source where given.

### 1106. Black Night

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Charles Brown (**first**) | Charles Brown piano and vocal, Maxwell Davis tenor saxophone | 1950-12-21 | Wikipedia https://en.wikipedia.org/wiki/Black_Night_(Charles_Brown_song) | Aladdin (78), Jan 1951 | Charles Brown: Black Night / Aladdin sides 1945-1957 compilations | 3:07 | Slow West Coast blues |
| Muddy Waters | Muddy Waters vocal guitar, James Cotton harmonica, Otis Spann piano, Gene Barge tenor saxophone, Calvin Jones bass, Willie Smith drums | 1966-06-22 / 06-23 | Wikipedia https://en.wikipedia.org/wiki/Muddy,_Brass_%26_the_Blues | Chess LP 1507, 26 Oct 1966 | Muddy, Brass & the Blues | 3:22 | Chicago blues with horns |
| Bobby "Blue" Bland |  | released 1965 | Wikipedia https://en.wikipedia.org/wiki/Bobby_Bland (singles table: B-side of Blind Man, 1965; session date not found) | single, 1965 | Bobby Bland: 1960s singles compilations |  | Blues-soul ballad |
| Charles Brown (1971 remake) | Charles Brown piano and vocal | 1971 | Blind Dog Radio / AllMusic, as cited in the 1096 research note: https://blinddogradio.blogspot.com/2015/07/blues-n-brown-by-charles-brown.html | Blues 'n' Brown, 1972 | Blues 'n' Brown |  | Slow West Coast blues |
| Dr. John |  | released 1989 | Search-result snippet (Dr. John 1989, album In a Sentimental Mood); album page not read, so date unconfirmed | 1989 | In a Sentimental Mood |  | New Orleans piano blues, vocal |
| Buddy Guy |  | released 1991 | Wikipedia https://en.wikipedia.org/wiki/Damn_Right,_I%27ve_Got_the_Blues (released 1 July 1991; recording dates not given) | 1 Jul 1991 | Damn Right, I've Got the Blues | 7:42 | Electric Chicago blues |

Dated candidates: 6 (fewer than 8: few later versions with a sourced date were found; Willie Nelson and Dr. John also performed it live on A&E in 2000, not an issued recording; Johnny Winter and other covers appear on setlist.fm only)

### 1107. Chica Boo

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Lloyd Glenn (**first**) | Lloyd Glenn piano, Billy Hadnott bass, Bob Harvey drums, Earl Burton bongos | 1950-1951 (Los Angeles; year of session not pinned down) | Be Bop Wino https://bebopwinorip.blogspot.com/2020/02/lloyd-glenn-presents-all-time-favorites.html | Swing Time 254 (78), Mar 1951 | Lloyd Glenn: The Chronological 1951-1952 / Swing Time compilations |  | R&B piano instrumental |

Dated candidates: 1 (fewer than 8: only the original with a source; no covers found in the sources read)

### 1108. I Got Loaded

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Peppermint Harris (**first**) | Maxwell Davis arranging; band not itemised | 1951 | Wikipedia https://en.wikipedia.org/wiki/I_Got_Loaded_(Peppermint_Harris_song) (year only; released Sept 1951) | Aladdin (78), Sep 1951 | Peppermint Harris: I Got Loaded / Aladdin R&B compilations | 2:28 | Houston R&B blues |

Dated candidates: 1 (fewer than 8: only the original with a source; no covers of Harris's song could be confirmed)

### 1109. 3 O'Clock Blues

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Lowell Fulson (**first**) | Lowell Fulson guitar and vocal | 1946-06 | Wikipedia https://en.wikipedia.org/wiki/Three_O%27Clock_Blues (Oakland) | Down Town / Down Beat (78), 1948 | Lowell Fulson: Complete Swing Time-era or Down Town sides compilations | 3:05 | Slow West Coast blues |
| B.B. King | B.B. King guitar and vocal, Ike Turner piano, Evelyn Young saxophone | c. 1951-09 (Memphis; day not given) | Wikipedia https://en.wikipedia.org/wiki/Three_O%27Clock_Blues | RPM (78), Dec 1951 | B.B. King: Singin' the Blues / The RPM Hits 1951-1957 | 3:01 | Slow Memphis blues |
| B.B. King and Eric Clapton | B.B. King and Eric Clapton guitars and vocals | released 2000 (session date not given; London and Los Angeles) | Wikipedia https://en.wikipedia.org/wiki/Riding_with_the_King_(B.B._King_and_Eric_Clapton_album) (released June 2000) | Reprise, 12 Jun 2000 | Riding with the King | 8:36 | Blues duet |

Dated candidates: 3 (fewer than 8: only three dated versions were found; Hop Wilson's Folkways field recording and others turned up without readable dates)

### 1110. Lawdy Miss Clawdy

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Lloyd Price (**first**) | Lloyd Price vocal, Fats Domino piano, Earl Palmer drums, Dave Bartholomew producing | 1952-03-13 | Wikipedia https://en.wikipedia.org/wiki/Lawdy_Miss_Clawdy | Specialty (78), Apr 1952 | Lloyd Price: Lawdy! (Fantasy) / Specialty compilations |  | New Orleans R&B shuffle |
| Elvis Presley | Elvis Presley vocal | 1956-02-03 | Elvis Presley Music (New York Sessions 1956) https://www.elvispresleymusic.com.au/elvis-presley-new-york-sessions.html | RCA 20-6642 / 47-6642, 1956 | Elvis Presley (1956 album) / The Complete Elvis Presley Masters |  | Rockabilly-R&B |
| Larry Williams |  | 1957-09-11 | musicfactsdb search snippet (database entry; first release said to be 1959; unconfirmed) | 1959 (first release per the snippet) | Larry Williams: Specialty compilations |  | Rock and roll R&B |

Dated candidates: 3 (fewer than 8: only three dated versions: Little Richard, Fats Domino, the Dave Clark Five and others are named in lists but no dates were found)

### 1111. Juke

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Little Walter (**first**) | Little Walter harmonica, with Muddy Waters's band (individual players not itemised in the source read) | 1952-05-12 | Wikipedia https://en.wikipedia.org/wiki/Juke_(instrumental) | Checker 758 (78), 1952 | Little Walter: The Best of Little Walter / The Complete Chess Masters | 2:44 | Chicago blues harmonica instrumental |
| Charlie Musselwhite Blues Band |  | 1968-10 (SecondHandSongs snippet, crowd-edited, sole source) | secondhandsongs.com work 90094 via search snippet | 1968 | Stand Back! Here Comes Charley Musselwhite's South Side Band |  | Chicago blues harmonica |
| Big Walter Horton |  | 1970 (SecondHandSongs snippet, year only) | secondhandsongs.com work 90094 via search snippet | 1970 | Big Walter Horton: King of the Harmonica Players / Fine Cuts |  | Chicago blues harmonica |
| James Cotton |  | 1988 (SecondHandSongs snippet, live) | secondhandsongs.com work 90094 via search snippet |  | James Cotton: live recordings 1988 |  | Chicago blues harmonica (live) |

Dated candidates: 4 (fewer than 8: only the original and three snippet-dated covers; Paul Butterfield, Billy Branch, Carey Bell and others are named but no dates were found)

### 1112. Five Long Years

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Eddie Boyd (**first**) | Eddie Boyd piano and vocal, Ernest Cotton tenor saxophone, L. C. McKinley guitar, Alfred Elkins bass, Percy Walker drums | 1952-05 / 06 (Chicago) | Wikipedia https://en.wikipedia.org/wiki/Five_Long_Years | J.O.B. (78), Jul 1952 | Eddie Boyd: Five Long Years / J.O.B. compilations | 2:41 | Chicago blues |
| Junior Parker |  | released 1959 | Wikipedia https://en.wikipedia.org/wiki/Five_Long_Years (R&B number 13, 1959; session date not found) | single, 1959 | Junior Parker: 1950s-60s singles compilations |  | Memphis R&B blues |
| The Yardbirds | Eric Clapton lead guitar, Keith Relf vocal and harmonica, Chris Dreja guitar, Paul Samwell-Smith bass, Jim McCarty drums | 1964-03-20 | Wikipedia https://en.wikipedia.org/wiki/Five_Live_Yardbirds (live, Marquee Club) | Columbia (UK LP), 4 Dec 1964 | Five Live Yardbirds |  | British blues-rock (live) |
| B.B. King |  | 1965 | Wikipedia https://en.wikipedia.org/wiki/Guess_Who_(B.B._King_album) (a 1965 recording first issued on The Jungle) | The Jungle (first issue); Guess Who, ABC, 1972 | Guess Who / The Jungle | 5:19 | Electric blues |
| Buddy Guy |  | released 1991 | Wikipedia https://en.wikipedia.org/wiki/Damn_Right,_I%27ve_Got_the_Blues (released 1 July 1991) | 1 Jul 1991 | Damn Right, I've Got the Blues | 8:23 | Electric blues |
| Eric Clapton | Eric Clapton guitar and vocal | 1994 (Olympic Studios, Barnes) | Wikipedia https://en.wikipedia.org/wiki/From_the_Cradle (year only) | 12 Sep 1994 | From the Cradle | 4:47 | Electric blues |

Dated candidates: 6 (fewer than 8: only six dated versions: the Wikipedia article gives no dates for Buddy Guy and Junior Wells's other recordings or Ike and Tina Turner's, and no revival-band versions were found)

### 1113. 5-10-15 Hours

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Ruth Brown (**first**) | Ruth Brown vocal, Vann Walls piano, Willis Jackson tenor saxophone, Connie Kay drums | 1952-02-13 | Wikipedia https://en.wikipedia.org/wiki/5-10-15_Hours; DAHR Atlantic matrix 804 (search snippet) https://adp.library.ucsb.edu/index.php/matrix/refer/2000494951 | Atlantic (78), Mar 1952 | Ruth Brown: Miss Rhythm / Atlantic R&B 1947-1952 | 2:59 | R&B blues |

Dated candidates: 1 (fewer than 8: only the original has a sourced date; no dated covers were found)

## Spotify matching (2026-12-08)

20 recordings matched from 25 search queries (the first run on 7 December stopped at the Spotify daily cap and was rerun in full). Picks per tune are the row numbers of the pending tables above; rows not listed were left out.

- 1106 Black Night: 01 (first), 02, 03, 05, 06. Out: 04 (the 1971 remake can't be told from the original on compilations).
- 1107 Chica Boo: 01 (first), dated to its March 1951 release because the session year is unsettled.
- 1108 I Got Loaded: 01 (first).
- 1109 3 O'Clock Blues: 01 (first, Lowell Fulson's "Three O'Clock Blues"), 02, 03.
- 1110 Lawdy Miss Clawdy: 01 (first), 02, 03.
- 1111 Juke: 01 (first). Out: 02 Charlie Musselwhite and 04 James Cotton (hits are on later compilations and live albums that can't be tied to the dated versions); 03 (no hit).
- 1112 Five Long Years: 01 (first), 03, 04, 05, 06. Out: 02 Junior Parker (tracks of 2:23, 2:26 and 3:03; can't tell which is 1959). 01: Spotify dates the single 22 April 1952, before the notes' May/June session, so only the year is kept. 04 is the 5:19 version from Guess Who, not the 3:28 one on The Jungle.
- 1113 5-10-15 Hours: 01 (first). All hits run 3:11–3:15 against the notes' 2:59; no other version of the song by Ruth Brown is known, so the match was kept.
