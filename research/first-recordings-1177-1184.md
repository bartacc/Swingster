# Research notes: first recordings and recording dates (#1177–#1184, swing-dance extras)

Data file: [`src/data/songs-1177-1184.ts`](../src/data/songs-1177-1184.ts). Written December 2026.

**Status:** Spotify matching pending. Query lines are in `.matching/extras/1177-1184/queries.txt` (one per dated candidate below, keys `<rank>-<nn>` in table order, counting every row).

## Method

- Web research only; no Spotify calls and no `tracks:*` scripts. Sources read: Wikipedia song and artist articles (Jumpin' Jive, Have You Ever Met That Funny Reefer Man, Hold Tight, Boogie Woogie Bugle Boy, The Divine Miss M, French Wikipedia Joseph Joseph), the Jazzdisco Cab Calloway discography, Penn's Freedman Jewish Sound Archive, BnF, and search-result snippets of DAHR (adp.library.ucsb.edu only), 45worlds, SecondHandSongs, MusicBrainz, MusicFactsDB and Discogs.
- "released YYYY" rows have no session date and come from an album or label listing. Snippet-only and crowd-edited dates are flagged. A range or a month-only date means the source gives no day.
- Sites that refused or failed: DAHR matrix, object and date pages (HTTP 405 to the fetch tool; every DAHR date below is from a search snippet, the permitted fallback); SecondHandSongs work pages (403); mail.45worlds.com and victor.library.ucsb.edu (did not resolve in this session), so every 45worlds fact is a search snippet. Nothing on fetched pages asked for any action.
- Left out for lack of a verified date or identification (title-matches not shown to be the same tune, broadcasts, transcriptions, V-Discs, reissues): see each tune's "Left out" line.
- None of the eight tunes is already in the catalog: grep of `src/data` for each title and id found nothing.
- Ambiguities: (1178) the proposed first recording (Calloway, 17 July 1939) is not the first: Lionel Hampton's Victor session of 13 June 1939 is earlier, with Butch Stone and Van Alexander (21 June) and Jimmy Dorsey (14 July) also ahead of Calloway; all rest on DAHR snippets and a 45worlds snippet. (1181) Don Redman did not record "Reefer Man" as far as found; Calloway (9 June 1932) is eight days ahead of Harlan Lattimore (17 June 1932). (1182) Sidney Bechet (16 November 1938) preceded the Andrews Sisters (21 November 1938); Bechet's label and catalog number are unconfirmed (Wikipedia says Vocalion; a DAHR search result also points to OKeh 4537). (1183) The earlier melody is Nellie Casman's Columbia 8003-F of October 1923 (title "Yosef" in DAHR, "Yosl" in Penn); identification with the song rests on titles and credits. (1184) DAHR leaves the composer blank for the Andrews Sisters' matrix. (1179) Composers Calloway and Buck Ram come from SecondHandSongs and MusicBrainz only.

## Per-song findings

### 1177. Well, Git It!: `earliest-known`
- Composers: Sy Oliver (1942).
- First recording: **Tommy Dorsey and His Orchestra**, 1942-03-09 (Hollywood; Victor matrix PBS-072172, Victor 27887; DAHR snippet). No earlier recording found.
- Dated candidates: 1 (fewer than 8: no later studio or dance-band version with a verifiable date was found; the other listings are reissues or undated)

### 1178. The Jumpin' Jive (Jim Jam Jump): `earliest-known`
- Composers: Cab Calloway, Frank Froeba and Jack Palmer (1939).
- First recording: **Lionel Hampton and His Orchestra**, 1939-06-13 (New York, Studio 2; Victor matrix BS-037631, Victor 26304; DAHR and 45worlds snippets, BnF). Calloway's 17 July 1939 Vocalion session is the famous version, not the first.
- Dated candidates: 6 (the Andrews Sisters and Joe Jackson rows are release dates; the Dorsey issue number was not found)

### 1179. Are You Hep to the Jive?: `earliest-known`
- Composers: Cab Calloway and Buck Ram (SecondHandSongs, MusicBrainz) (1940).
- First recording: **Cab Calloway and His Orchestra**, 1940-08-28 (New York; matrix 28515-1, OKeh 5804; Jazzdisco). No earlier recording found.
- Dated candidates: 1 (fewer than 8: the only cover found, Big Time Operator, has no date; the 1994 Legacy compilation is a reissue)

### 1180. Pickin' the Cabbage: `earliest-known`
- Composers: Dizzy Gillespie (Discogs, Presto) (1940).
- First recording: **Cab Calloway and His Orchestra**, 1940-03-08 (Chicago; matrix WM-2983-A, Vocalion 5467; Jazzdisco, MusicFactsDB).
- Dated candidates: 1 (fewer than 8: no Gillespie remake and no dated later cover was found)

### 1181. Reefer Man: `earliest-known`
- Composers: J. Russel Robinson (music) and Andy Razaf (words) (1932).
- First recording: **Cab Calloway and His Orchestra**, 1932-06-09 (New York; ARC matrix 11923; DAHR snippet, MusicBrainz; issued on UK Brunswick 1387 and US Brunswick 6340 per Discogs listings). Harlan Lattimore's Columbia side is 1932-06-17. No Don Redman "Reefer Man" found.
- Dated candidates: 2 (fewer than 8: later covers by Murphy's Law and Big Bad Voodoo Daddy are named on Wikipedia without dates)

### 1182. Hold Tight (Want Some Sea Food Mama): `earliest-known`
- Composers: unsettled; Leonard Ware, Jerry Brandow, Willie Spottswood, Leonard Kent and Edward Robinson per SecondHandSongs; Ware and Bechet per Wikipedia (1938).
- First recording: **Sidney Bechet and His Orchestra**, 1938-11-16 (DAHR master matrix M925, MusicBrainz; label Vocalion per Wikipedia). Andrews Sisters 1938-11-21.
- Dated candidates: 3 (fewer than 8: Goodman and Ambrose versions of 1939, and covers by Mel Torme and Chubby Checker, are named by SecondHandSongs or MusicBrainz without confirmable dates)

### 1183. Joseph! Joseph!: `earliest-known`
- Composers: Samuel Steinberg and Nellie Casman (Yiddish "Yosl, Yosl", 1923); English words Sammy Cahn and Saul Chaplin (1938).
- First recording: **Nellie Casman**, 1923-10 (New York; Columbia matrix 89459 "Yosef", Columbia 8003-F; DAHR snippet, Penn Freedman archive). The English version's first record is **The Andrews Sisters**, 1938-02-21 (Decca matrix 63300, Decca 1691).
- Dated candidates: 4 (the Tsfasman row rests on MusicBrainz alone; the 1923 identification is by title and credit)

### 1184. Boogie Woogie Bugle Boy: `documented`
- Composers: Don Raye and Hughie Prince (1940); DAHR leaves the composer blank.
- First recording: **The Andrews Sisters**, 1941-01-02 (Hollywood; Decca matrix DLA 2326, Decca 3598; DAHR snippet, Wikipedia). Mitchell Ayres 1941-01-20, Woody Herman 1941-01-22.
- Dated candidates: 6 (the Andrews Sisters in Hi-Fi, Midler and Puppini rows are release years; the 1956 label and remake status were not confirmed)

## Pending Spotify match

Only values read in a source are filled; blank = not found. Lengths are from the source where given. DAHR dates are from search snippets (pages refused fetching).

### 1177. Well, Git It!

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Tommy Dorsey and His Orchestra (**first**) | Dorsey trombone; Ziggy Elman and Chuck Peterson trumpets; Don Lodice tenor; Milt Raskin piano; Heinie Beau clarinet (DAHR label listing); Sy Oliver arranger | 1942-03-09 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200054357 (search snippet; Victor matrix PBS-072172, Hollywood) | Victor 27887 (78, coupled with "Somewhere a Voice Is Calling"), 1942; Discogs gives 22 May 1942 release | | | Big-band swing |

Dated candidates: 1 (fewer than 8)

Left out: V-Disc 86 and Victor 20-2508 (1947) and the HMV 1948 UK issue (reissues of the 1942 side); the 1943 film performance in Du Barry Was a Lady (soundtrack, not a retail record); the c. 1944 Hollywood version and "14 known Dorsey versions" (a forum citing Bruyninckx, undated); the 1989 Jass CD, the 1990 Yes, Indeed! compilation and the 1993 Hep album (compilations or airchecks); Wild Bill Davis and Enoch Light (named in one summary, no date or source found).

### 1178. The Jumpin' Jive (Jim Jam Jump)

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Lionel Hampton and His Orchestra (**first**) | Hampton vocal and leader; BnF lists Rex Stewart and Lawrence Brown among the performers of the 13 June 1939 session (one source, unconfirmed) | 1939-06-13 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200037840 (search snippet; Victor matrix BS-037631, Studio 2, New York); 45worlds https://mail.45worlds.com/78rpm/record/26304us (search snippet; release 10 July 1939) | Victor 26304 (78, coupled with "Memories of You"), 1939 | | | Big-band swing |
| Van Alexander and His Orchestra | Butch Stone vocal refrain | 1939-06-21 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200037917 and https://adp.library.ucsb.edu/index.php/objects/refer/58972 (search snippets; Victor matrix BS-037738) | Bluebird B-10330 (78), released 3 July 1939 | | | Big-band swing |
| Jimmy Dorsey and His Orchestra | Helen O'Connell vocal | 1939-07-14 | DAHR (search snippet; Decca matrix 65967) | Decca (78), 1939; catalog number not found | | | Big-band swing |
| Cab Calloway and His Orchestra | Calloway vocal and leader | 1939-07-17 | Jazzdisco https://www.jazzdisco.org/cab-calloway/discography/ (New York, matrix WM-1057-A); DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000668560 (search snippet); Wikipedia | Vocalion 5005 (78), 1939 | | | Big-band swing (jive) |
| The Andrews Sisters | Vocal trio | released 1939-10 | SecondHandSongs https://secondhandsongs.com/performance/208053/all (search snippet; release month only; session date not found) | Decca (78), October 1939; catalog number not found | | | Vocal swing |
| Joe Jackson | Joe Jackson's Jumpin' Jive band | released 1981 | Wikipedia https://en.wikipedia.org/wiki/Jumpin'_Jive (single June 1981, A&M) | Joe Jackson's Jumpin' Jive, A&M, 1981 | | | Swing revival |

Dated candidates: 6 (the Andrews Sisters and Joe Jackson rows are release dates)

Left out: Benny Goodman, Glenn Miller and Big Bad Voodoo Daddy (named by Wikipedia with no dates); Les Brown's "Jumping Jive" (Victor matrix MS-041565, a different arrangement or title, date not found); the Wikipedia-sourced claim of a Calloway "original" of 17 July 1939 (it is the best known, not the earliest).

### 1179. Are You Hep to the Jive?

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Cab Calloway and His Orchestra (**first**) | Calloway vocal; Chu Berry and Walter Thomas tenor; Dizzy Gillespie and Mario Bauza trumpets (MusicBrainz session listing) | 1940-08-28 | Jazzdisco https://www.jazzdisco.org/cab-calloway/discography/ (New York, matrix 28515-1); SecondHandSongs https://secondhandsongs.com/submission/101740 and MusicBrainz agree on the date | OKeh 5804 (78, coupled with "Sunset"), October 1940 | | | Big-band swing (jive) |

Dated candidates: 1 (fewer than 8)

Left out: Big Time Operator (High Altitude Swing; no year found); the 1994 Legacy compilation Are You Hep to the Jive? (a reissue of 1939–1947 sides); a streaming track whose fingerprint matches "Are You All Reet?" instead.

### 1180. Pickin' the Cabbage

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Cab Calloway and His Orchestra (**first**) | Calloway leader; Dizzy Gillespie trumpet (the composer) | 1940-03-08 | Jazzdisco https://www.jazzdisco.org/cab-calloway/discography/ (Chicago, matrix WM-2983-A); MusicFactsDB https://musicfactsdb.com/Recording/Index/5601583 | Vocalion 5467 (78, coupled with "Paradiddle"), 1940; Conqueror 9467 per Discogs | | | Big-band swing |

Dated candidates: 1 (fewer than 8)

Left out: Dave Douglas (AllMusic "also performed by"; album and date not found); the JSP, Classics and Dizzy Gillespie Story compilations (reissues).

### 1181. Reefer Man

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Cab Calloway and His Orchestra (**first**) | Calloway vocal and leader | 1932-06-09 | DAHR https://adp.library.ucsb.edu/index.php/mastertalent/detail/112476/Cab_Calloway_Orchestra?Matrix_page=100000 (search snippet; ARC matrix 11923); MusicBrainz https://musicbrainz.org/release/0f0affd0-c188-4ab2-bd65-6faedd76ff8d | UK Brunswick 1387 (78, coupled with "Angeline"; matrix B.11923); US Brunswick 6340 (coupled with "You Gotta Ho-De-Ho"), 1932 | The Chronological Classics: Cab Calloway 1932 | about 3:00 (MusicBrainz) | Big-band jazz |
| Harlan Lattimore and His Connie's Inn Orchestra | Claude Jones vocal | 1932-06-17 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000041716 (search snippet; Columbia matrix W152220, New York) | Columbia 2678-D (78), 1932 | | | Big-band jazz |

Dated candidates: 2 (fewer than 8)

Left out: Don Redman (no "Reefer Man" found; his reefer record is "Chant of the Weed", 24 September 1931, a different tune); Stuff Smith and the Onyx Club Boys (one source says 1936; no DAHR entry for it found); Murphy's Law and Big Bad Voodoo Daddy (Wikipedia names them with no dates); Calloway compilations (Best of the Big Bands 1989, Reefer Blues vol. 3 2010, This Is Cab Calloway 2012: reissues); Lattimore Riffipedia dates (compilation listing).

### 1182. Hold Tight (Want Some Sea Food Mama)

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Sidney Bechet and His Orchestra (**first**) | Bechet soprano saxophone; vocal group the Two Fishmongers | 1938-11-16 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000668437 (search snippet; master matrix M925); MusicBrainz https://musicbrainz.org/work/14ba9a44-c02d-4e21-b12e-a1fa2c2a4569 (crowd-edited; same date); Wikipedia | Vocalion 1938 per Wikipedia; catalog number not confirmed (a DAHR search result points to OKeh 4537) | | | Hot jazz / swing |
| The Andrews Sisters | Vocal trio; Wikipedia says Jimmy Dorsey's band accompanied | 1938-11-21 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000292870 (search snippet; Decca matrix 64757) | Decca 2214 (78; the DAHR page appeared in results, coupling not confirmed), 1938 | | | Vocal swing |
| Fats Waller and His Rhythm | Waller piano and vocal | 1939-01-19 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200035476 (search snippet; Victor matrix BS-031534) | Bluebird B-10116 (78), 1939 | | | Small-band swing |

Dated candidates: 3 (fewer than 8)

Left out: Benny Goodman (January 1939, MusicBrainz only), Ambrose with Evelyn Dall (1939, SecondHandSongs, no date), Mel Torme (1956) and Chubby Checker (1960) (listed on SecondHandSongs with no album or session date), the unissued Tommy Dorsey "Hold tight, hold tight" (9 February 1939, Skeets Herfurt; not issued), later Squirrel Nut Zippers, Brian Setzer and Lavay Smith versions (no source found that they recorded it).

### 1183. Joseph! Joseph!

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Nellie Casman (**first**, earlier melody "Yosl") | Casman soprano vocal | 1923-10 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000114974 (search snippet; Columbia matrix 89459 "Yosef", month only); Penn Freedman archive https://digital.library.upenn.edu/webbin/freedman/lookupalbum?catlg=013e (title "Yosl") | Columbia 8003-F (78, coupled with "Yoineh"), 1923 | | | Yiddish theatre song |
| The Andrews Sisters | Vocal trio; Vic Schoen orchestra; Bobby Hackett trumpet solo (Penn archive) | 1938-02-21 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000291413 (search snippet; Decca matrix 63300, New York) | Decca 1691 (78), 1938; Decca 23605 is a later reissue | | | Vocal swing |
| Jimmy Dorsey and His Orchestra | Dorsey leader | 1938-03-16 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000291544 (search snippet; Decca matrix 63431) | Decca (78), 1938; Decca 1723 appeared in the same search, coupling not confirmed | | | Big-band swing |
| Alexander Tsfasman and His Orchestra | Russian-language version "Dzhozef" | 1939-05-30 | MusicBrainz only (crowd-edited; https://musicbrainz.org/work/500c6dc7-7481-4127-9dde-ef0448901f94) | Label not found | | | Soviet swing |

Dated candidates: 4 (the Tsfasman row rests on MusicBrainz alone; the Casman row is a month and its identification with the melody is by title and credit)

Left out: the Six Swingers (January 1939) and Sonora Swing Swingers (March 1939) (SecondHandSongs listings with no source details), Nino Ferrer (1977, MusicBrainz), Ruby Braff and Dick Hyman (1994, MusicBrainz, album not found), the Avalon Jazz Band and Hot Club du Nax (no year), a Casman "Yosl" on Emerson 13238 (Penn record, no date), the unconfirmed claim of a 1923 Johnny and Jones record.

### 1184. Boogie Woogie Bugle Boy

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| The Andrews Sisters (**first**) | Vocal trio; Vic Schoen orchestra | 1941-01-02 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000268749 (search snippet; Decca matrix DLA 2326, take B, Los Angeles); Wikipedia | Decca 3598 (78, coupled with "Bounce Me Brother, with a Solid Four"), 1941 | | | Vocal swing |
| Mitchell Ayres and His Fashions in Music | Tommy Taylor vocal | 1941-01-20 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200048092 (search snippet; Victor matrix BS-058892) | Victor or Bluebird (78), 1941; catalog number not found | | | Big-band swing |
| Woody Herman and His Orchestra | Herman leader | 1941-01-22 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000296723 (search snippet; Decca matrix 68610, New York); 45worlds snippet agrees | Decca 3617 (78), 1941 | | | Big-band swing |
| The Andrews Sisters | Vocal trio (a remake) | released 1956 | A search snippet lists The Andrews Sisters in Hi-Fi as first released 1956 with the song as track 13; Wikipedia says a Capitol remake of 1956 exists; the label and the link between the two were not confirmed | The Andrews Sisters in Hi-Fi, 1956 | | | Vocal swing |
| Bette Midler | Barry Manilow producer and arranger | released 1972-11-07 | Wikipedia https://en.wikipedia.org/wiki/The_Divine_Miss_M (album release 7 November 1972; the song was a single in May 1973) | The Divine Miss M, Atlantic, 1972 | | | Pop revival of swing |
| The Puppini Sisters | Vocal trio | released 2006 | Wikipedia https://en.wikipedia.org/wiki/Boogie_Woogie_Bugle_Boy (list of covers; year only) | Betcha Bottom Dollar, 2006 | | | Modern vocal swing |

Dated candidates: 6 (the Hi-Fi, Midler and Puppini rows are release years; the Hi-Fi row's label and remake status are unconfirmed)

Left out: the Andrews Sisters V-Disc of 1944 (not a retail record) and the Dot 1962 remake (no source confirming an album); Glenn Miller, Big Bad Voodoo Daddy and Manhattan Transfer (no source found); En Vogue (reworded as "Boogie Woogie Hip-hop Boy", 1990), Marie Osmond (1991), 2 In A Tank (1995), Jerry Lawson (2007), the VE Day 70 performance (2015) and Christina Aguilera (2006 album, not checked); the Will Bradley link, which refers to a different Raye song.

## Spotify matching (2026-12-08)

17 recordings matched; `tracks:verify` reports 0 issues.

Per tune: Well, Git It! 1, The Jumpin' Jive 5, Are You Hep to the Jive? 1, Pickin' the Cabbage 1, Reefer Man 2, Hold Tight 3, Joseph! Joseph! 1, Boogie Woogie Bugle Boy 3.

Joseph! Joseph! has no first recording on Spotify (Nellie Casman's 1923 "Yosl"); it starts with the Andrews Sisters' 1938 Decca side. Every other tune has its first recording.

Left out: Van Alexander with Butch Stone, Jimmy Dorsey's Joseph! Joseph!, Tsfasman, Mitchell Ayres and Woody Herman's Bugle Boy (no hits); the Andrews Sisters' 1956 Bugle Boy remake (could not be told apart; the Capitol Collectors Series and Rarities tracks were avoided for the 1941 entry).
