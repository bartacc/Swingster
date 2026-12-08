# Research notes: first recordings and recording dates (#1161–#1168, swing-dance extras)

Data file: [`src/data/songs-1161-1168.ts`](../src/data/songs-1161-1168.ts). Written December 2026.

**Status:** Spotify matching pending. Query lines are in `.matching/extras/1161-1168/queries.txt` (one per dated candidate below, keys `<rank>-<nn>` in table order, counting every row).

## Method

- Web research only; no Spotify calls. Sources read: Wikipedia song, album and artist articles (Hamp's Boogie Woogie, Pennsylvania 6-5000, Little Brown Jug, Steve Porter, The Glenn Miller Story soundtrack), and search-result snippets of DAHR (adp.library.ucsb.edu only), 45worlds, SecondHandSongs, artieshaw.com, AllMusic, MusicFactsDB, Syncopated Times, MusicWeb International and Discogs-style catalog listings. MusicBrainz (queried through its web service) was used to find which later versions exist and for lengths; its dates are crowd-edited.
- "released YYYY" rows have no session date and come from an album listing. Snippet-only and crowd-edited dates are flagged. A range such as "1991-06-11 to 1991-06-13" means the source gives only the album's session dates, not the track's.
- Sites that refused: DAHR matrix, object and date pages (HTTP 405 to the fetch tool; every DAHR date below is from a search snippet, which is the permitted fallback); SecondHandSongs (403; its Steve Porter entry came through a search summary); 45worlds (snippets only). Nothing on fetched pages asked for any action.
- Left out for lack of a verified date or identification (title-matches that were not shown to be the same tune, broadcasts, compilations of the original): see each tune's "Left out" line.
- None of the eight tunes is already in the catalog: grep of `src/data` for each title found no ids or titles matching them.
- Ambiguities: (1161) the composer credit (Buckner and Hampton in Wikipedia, none identified in DAHR); the 1959 Hamp's Big Band session date was not found and its catalog number is given two ways (AFLP 1913, AFSD 5913); whether the Golden Men of Jazz track is on every edition. (1162) One Shaw session listing gives 24 July 1938 and Bluebird B-7759 for Traffic Jam; that is Back Bay Shuffle's session and was rejected; the radio broadcast of 30 May 1939 is not a retail record. (1163) Release date 24 August 1938 is from a 45worlds snippet only. (1164) The proposed 1938 is wrong, DAHR gives 18 July 1939; SecondHandSongs says September 1939 (probably release). (1165) DAHR 29 July 1942 against a 45worlds 7 July 1942; no US Decca issue number found. (1166) A Boswell Sisters record of 1931 has the same title (DAHR: 23 April 1931, credit Brymn, Hill, Williams) and a Tiny Bradshaw Decca side too; nobody checked whether it is the same melody as the Millinder and Tharpe record, so the 1941 side is kept as the first recording but could be wrong if the songs are one. Credits for the 1941 side vary (Doggett and Millinder, or Williams, Hill and Brymn). (1167) MusicBrainz gives 3 August 1940 for the Andrews Sisters' side, DAHR 28 August 1940; DAHR was kept. (1168) The first recording is a year-only, label-unknown date (Steve Porter, 1900) resting on SecondHandSongs (crowd-edited) and a Wikipedia sentence citing Whitburn; it could not be checked in DAHR.

## Per-song findings

### 1161. Hamp's Boogie Woogie: `earliest-known`
- Composers: Milt Buckner and Lionel Hampton per Wikipedia (1944); DAHR names none.
- First recording: **Lionel Hampton and His Orchestra**, 1944-03-02 (New York; Decca matrix 71828, Decca 18613; DAHR snippet). No earlier recording of the melody found.
- Dated candidates: 3 (the 1959 row is a release year only; the 1991 row is a session range)

### 1162. Traffic Jam: `earliest-known`
- Composers: Artie Shaw and Teddy McRae (1939).
- First recording: **Artie Shaw and His Orchestra**, 1939-06-12 (Hollywood; Victor matrix PBS-036268, Bluebird B-10385; DAHR snippet). The proposed year 1939 is right; the 1938 date seen in one listing belongs to Back Bay Shuffle.
- Dated candidates: 3 (the 2018 session is a two-day range; the Elliott row rests on MusicBrainz alone)

### 1163. Back Bay Shuffle: `earliest-known`
- Composers: Artie Shaw and Teddy McRae (1938).
- First recording: **Artie Shaw and His Orchestra**, 1938-07-24 (New York; Victor matrix BS-024082, Bluebird B-7759; DAHR snippet).
- Dated candidates: 3 (the Gibbs session is month-only and its issue year is disputed; the Boston Pops session day is disputed)

### 1164. Gin Mill Special: `earliest-known`
- Composers: Sam Lowe and Erskine Hawkins (1939).
- First recording: **Erskine Hawkins and His Orchestra**, 1939-07-18 (New York; Victor matrix BS-038419, Bluebird B-10409; DAHR snippet). The proposed 1938 is not supported.
- Dated candidates: 1 (fewer than 8: no later recording was found by search; the other listings are reissues of the Bluebird side)

### 1165. Little John Special: `earliest-known`
- Composers: unsettled (Millinder in one listing, none in DAHR) (1942).
- First recording: **Lucky Millinder and His Orchestra**, 1942-07-29 (New York; Decca matrix 71246; DAHR snippet; first issue found English Brunswick 03406).
- Dated candidates: 1 (fewer than 8: no later version found)

### 1166. Shout, Sister, Shout: `earliest-known`
- Composers: Bill Doggett and Lucky Millinder in most listings (1941); other credits exist.
- First recording: **Lucky Millinder and His Orchestra with Sister Rosetta Tharpe**, 1941-09-05 (New York; Decca matrix 69707, Decca 18386; DAHR snippet). The title-sharing Boswell Sisters record of 23 April 1931 was not shown to be the same melody; see ambiguities.
- Dated candidates: 1 (fewer than 8: no later version found that is surely this song)

### 1167. Pennsylvania 6-5000: `documented`
- Composers: Jerry Gray, with words by Carl Sigman (1940).
- First recording: **Glenn Miller and His Orchestra**, 1940-04-28 (New York; Victor matrix BS-048963, Bluebird B-10754; DAHR snippet and Wikipedia).
- Dated candidates: 6 (the 1959 row gives two session dates for the album; the 1972 row rests on MusicBrainz alone; the 2000 row is a release date)

### 1168. Little Brown Jug: `earliest-known`
- Composers: Joseph Winner (1869).
- First recording: **Steve Porter**, 1900 (year only; label, number and format not found; SecondHandSongs snippet and Wikipedia citing Whitburn). The proposed Glenn Miller record of 1939 is much later. No earlier issued recording under another title was found; an Edison Amberol medley of December 1909 that includes the tune is later.
- Dated candidates: 3

## Pending Spotify match

Only values read in a source are filled; blank = not found. Lengths are from the source where given (MusicBrainz lengths are rounded). DAHR dates are from search snippets (pages refused fetching).

### 1161. Hamp's Boogie Woogie

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Lionel Hampton and His Orchestra (**first**) | Lionel Hampton vibraphone; Earl Bostic alto (Wikipedia); Milt Buckner piano (Copacetic discography snippet) | 1944-03-02 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000300045 (search snippet; Decca matrix 71828, New York) | Decca 18613 (78, coupled with Chop Chop), 1944 | Hamp: The Legendary Decca Recordings / Chronological Classics 1942-1944 | about 3:15 (MusicBrainz) | Big-band swing |
| Lionel Hampton and His Orchestra | Big band with Donald Byrd and Cat Anderson (reissue liner-note personnel; track assignment unconfirmed) | released 1959 | 45worlds https://mail.45worlds.com/vinyl/album/afsd5913 (search snippet); jazzmusicarchives.com https://jazzmusicarchives.com/album/lionel-hampton/hamps-big-band; no session date found | Hamp's Big Band, Audio Fidelity, 1959 (catalog AFLP 1913 or AFSD 5913, sources differ) | Hamp's Big Band | 5:29 (MusicBrainz and one LP listing; a reissue listing gives 4:12) | Big-band swing remake |
| Lionel Hampton and the Golden Men of Jazz | Hampton vibraphone; Hank Jones piano; Milt Hinton bass; Grady Tate drums; Clark Terry, Harry Edison, Al Grey, Buddy Tate, James Moody | 1991-06-11 to 1991-06-13 | MusicWeb International https://www.musicweb-international.com/jazz/2005/Hampton_CD83308.htm and AllMusic (live at the Blue Note, New York; session range, not the track's day); the track is the closer per MusicWeb and AllAboutJazz but absent from some six-track listings | Live at the Blue Note, Telarc CD-83308, 1991 | Live at the Blue Note | about 3:41 (MusicBrainz) | All-star swing (live) |

Dated candidates: 3 (the 1959 row is a release year only; the 1991 row is a session range)

Left out: Milt Buckner Trio, Play Chords (MusicBrainz 1966) and Winifred Atwell (MusicBrainz 1961), title matches only, MusicBrainz as sole source, melody not checked; Lionel Hampton and the Just Jazz All Stars (MusicBrainz 1955, session date not found); the Zwingenberger Boogie Woogie Album of 1982 (the track was not on the track lists found); the 1944-45 Broadcasts, Carnegie Hall of 15 April 1945 and Basel 1953 recordings (broadcasts or concerts, issued decades later); Hampton's Septet track on a 1998 compilation (compilation).

### 1162. Traffic Jam

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Artie Shaw and His Orchestra (**first**) | Artie Shaw clarinet; Buddy Rich drums; Teddy McRae composer | 1939-06-12 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200037129 (search snippet; Victor matrix PBS-036268 take 4, Hollywood); artieshaw.com https://www.artieshaw.com/songs/traffic-jam/ | Bluebird B-10385 (78), released 21 August 1939 per the Victor history card (DAHR snippet) | Begin the Beguine / The Centennial Collection / Chronological Classics Artie Shaw 1939 | about 2:17 (MusicBrainz) | Big-band swing |
| The Glenn Crytzer Orchestra | Glenn Crytzer leader | 2018-01-03 to 2018-01-04 | Syncopated Times https://syncopatedtimes.com/the-glenn-crytzer-orchestra-aint-it-grand and a reviewer's account (AllMusic's year typo for the second day ignored) | Ain't It Grand?, Blue Rhythm Records, 2018 (the band's site and MusicBrainz say 2017) | Ain't It Grand? | about 2:21 (MusicBrainz) | Modern swing band |
| The Bill Elliott Swing Orchestra | Bill Elliott leader | released 2000 | MusicBrainz only (crowd-edited; no session date; recording id aec38b7d) | Live at the Hollywood Palladium, 2000 | Live at the Hollywood Palladium | about 2:21 (MusicBrainz) | Modern swing band (live) |

Dated candidates: 3 (the 2018 session is a two-day range; the Elliott row rests on MusicBrainz alone)

Left out: Shaw's radio broadcast of 30 May 1939 and Ella Fitzgerald's 1940 broadcasts (not retail); the 1950s Shaw "Hi-Fi" compilation entry (MusicBrainz 1995; no evidence of a remake); Johnny and the Hurricanes, James Taylor and others with the same title (different songs).

### 1163. Back Bay Shuffle

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Artie Shaw and His Orchestra (**first**) | Artie Shaw clarinet; Teddy McRae composer | 1938-07-24 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200032759 (search snippet; Victor matrix BS-024082 take 1, Studio 2, New York); Florida Atlantic University https://rsa.fau.edu/album/5967 | Bluebird B-7759 (78, flip side Any Old Time), released 24 August 1938 per a 45worlds snippet | Begin the Beguine / The Centennial Collection | (not read) | Big-band swing |
| Terry Gibbs Dream Band | Terry Gibbs vibraphone; Conte Candoli and John Audino trumpet; Med Flory tenor; Lou Levy piano; Mel Lewis drums | 1959-11 | jazzmusicarchives.com and MusicBrainz (live at the Sundown, Hollywood, November 1959; the day was not found) | Volume 2: The Sundown Sessions, Contemporary, 1987 (CD catalog CCD-7652-2 per one listing; AllMusic and one catalog give 1959, so the release year is disputed) | Dream Band, Vol. 2: The Sundown Sessions | about 3:07 (MusicBrainz) | Big-band swing remake (live) |
| John Williams and The Boston Pops Orchestra | Billy May arranger (MusicFactsDB) | 1994-06-10 to 1994-06-14 | MusicFactsDB https://musicfactsdb.com/Recording/Index/1885930 (sessions of 10-11 June and 14 June 1994; venue not found); AllMusic gives the album's release as 1 November 1994 | It Don't Mean a Thing If It Ain't Got That Swing, Philips, 1994 | It Don't Mean a Thing If It Ain't Got That Swing | 4:14 | Orchestral swing |

Dated candidates: 3 (the Gibbs session is month-only and its issue year is disputed; the Boston Pops session day is disputed)

Left out: the New Swingle Singers of 1979, Al Cohn with the Al Porcino Big Band (live, album year only) and other MusicBrainz entries with no date source; Ella Fitzgerald's Savoy broadcast of 1939-40 (not retail); the 1956 Shaw "Back Bay Shuffle" LP (reissue); the Shaw Gramercy Five compilation entry (no evidence it is a recording of this tune).

### 1164. Gin Mill Special

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Erskine Hawkins and His Orchestra (**first**) | Erskine Hawkins trumpet | 1939-07-18 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200038282 (search snippet; Victor matrix BS-038419, Studio 3, New York) | Bluebird B-10409 (78, flip side Tuxedo Junction), 1939 (SecondHandSongs says September 1939) | The Original Tuxedo Junction / Born to Swing | about 3:12 (MusicBrainz) | Big-band swing |

Dated candidates: 1 (fewer than 8: no later recording was found by search; the other listings are reissues of the Bluebird side)

### 1165. Little John Special

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Lucky Millinder and His Orchestra (**first**) | Dizzy Gillespie trumpet; Bill Doggett piano; Trevor Bacon guitar; Panama Francis drums (Ruppli, via DAHR snippet) | 1942-07-29 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000299359 (search snippet; Decca matrix 71246, New York); a 45worlds snippet says 1942-07-07 | Brunswick (UK) 03406 (78, coupled with Mason Flyer), 1942; no US Decca number found | Chronological Classics Lucky Millinder 1941-1942 / Dizzy Gillespie 1941-1942 | about 3:06 (MusicBrainz) | Big-band swing |

Dated candidates: 1 (fewer than 8: no later version found)

### 1166. Shout, Sister, Shout

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Lucky Millinder and His Orchestra with Sister Rosetta Tharpe (**first**) | Sister Rosetta Tharpe vocal | 1941-09-05 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000297820 (search snippet; Decca matrix 69707 take A, New York) | Decca 18386 (78), 1941 (release date not found) | Chronological Classics Lucky Millinder 1941-1942 / The Original Soul Sister | about 2:43 (MusicBrainz; an LP listing gives 2:40) | Big-band swing, gospel-tinged |

Dated candidates: 1 (fewer than 8: no later version of this song found; the Boswell Sisters' record (DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000233804, Brunswick matrix E36655, 1931-04-23, Brunswick 6109 per a blog) and Tiny Bradshaw's Decca matrix 38693 share the title but were not shown to be the same melody; later "Shout, Sister, Shout" versions on tribute and compilation albums could not be tied to this song)

### 1167. Pennsylvania 6-5000

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Glenn Miller and His Orchestra (**first**) | Glenn Miller trombone; Jerry Gray composer | 1940-04-28 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200043670 (search snippet; Victor matrix BS-048963 take 1, Studio 2, New York); Wikipedia https://en.wikipedia.org/wiki/Pennsylvania_6-5000_(song) | Bluebird B-10754 (78, flip side Rug Cutter's Swing), released 14 June 1940 (DAHR snippet) | The Popular Recordings 1938-1942 / Pure Gold | about 3:17 (MusicBrainz) | Big-band swing |
| The Andrews Sisters | Vic Schoen orchestra (45worlds) | 1940-08-28 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000296132 (search snippet; Decca matrix 68019, New York); MusicBrainz says 1940-08-03 | Decca 3375 (78, coupled with Beat Me Daddy, Eight to the Bar), September 1940 per a 45worlds snippet | Andrews Sisters compilations |  | Vocal swing |
| Universal-International Orchestra | Joseph Gershenson conductor | 1953-12-01 | Wikipedia https://en.wikipedia.org/wiki/The_Glenn_Miller_Story_(soundtrack) (all selections recorded 1 December 1953; no per-track date) | The Glenn Miller Story soundtrack, Decca DL 5519, 1954 | The Glenn Miller Story (soundtrack) | about 3:13 (MusicBrainz, a 2014 compilation track) | Big-band swing remake (film orchestra) |
| Ray McKinley and the New Glenn Miller Orchestra | Ray McKinley leader | 1959-03-18 and 1959-04-13 | 45worlds https://mail.45worlds.com/vinyl/album/lpm1948 (search snippet; RCA Victor Studio, New York; the album's two session dates, not the track's) | On Tour with the New Glenn Miller Orchestra, RCA Victor LPM-1948 and LPS-1948, 1959 | On Tour with the New Glenn Miller Orchestra | about 3:06 (MusicBrainz) | Hi-fi big-band remake |
| The Glenn Miller Orchestra directed by Buddy DeFranco | Buddy DeFranco clarinet and leader | released 1972 | MusicBrainz only (crowd-edited; no session date; recording id 60e970d5) | The Best of the Glenn Miller Orchestra Newly Recorded in Stereo, 1972 | The Best of the Glenn Miller Orchestra Newly Recorded in Stereo |  | Big band under a later leader |
| The Brian Setzer Orchestra | Brian Setzer guitar | released 2000-08-01 | AllMusic and Wikipedia https://en.wikipedia.org/wiki/Vavoom! (no session date found) | Vavoom!, Interscope, 2000 (opening track; adds new lyrics and a beat) | Vavoom! | about 3:04 (MusicBrainz) | Swing revival |

Dated candidates: 6 (the 1959 row gives two session dates for the album; the 1972 row rests on MusicBrainz alone; the 2000 row is a release date)

Left out: Jimmy Mundy and His Orchestra of 1959 (Wikipedia gives only the year; no album or source found), Raquel Rastenni 1941, Judy Garland and Martha Raye (no source found), Tex Beneke and Jerry Gray LPs (no date), Buddy Hackett's Decca novelty (matrix 86734, not swing).

### 1168. Little Brown Jug

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Steve Porter (**first**) | Steve Porter vocal | 1900 | SecondHandSongs https://secondhandsongs.com/performance/432278/all (search snippet; July 1900, crowd-edited; page refused fetching); Wikipedia https://en.wikipedia.org/wiki/Steve_Porter_(singer) ("The Little Brown Jug" (1900) sold well, citing Whitburn, Pop Memories 1890-1954) | Label and number not found (year only; may be a cylinder) | None expected |  | Vaudeville comic song |
| Glenn Miller and His Orchestra | Glenn Miller trombone; Bill Finegan arranger | 1939-04-10 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200036909 (search snippet; Victor matrix BS-035732 take 1, Studio 2, New York) | Bluebird B-10286 (78, flip side Pavanne), 29 May 1939 per a 45worlds snippet | The Popular Recordings 1938-1942 / Pure Gold | about 3:00 (MusicBrainz) | Big-band swing |
| Universal-International Orchestra | Joseph Gershenson conductor | 1953-12-01 | Wikipedia https://en.wikipedia.org/wiki/The_Glenn_Miller_Story_(soundtrack) (all selections recorded 1 December 1953; no per-track date) | The Glenn Miller Story soundtrack, Decca DL 5519, 1954 | The Glenn Miller Story (soundtrack) |  | Big-band swing remake (film orchestra) |

Dated candidates: 3

Notes on the earliest recording. Dated and issued items found for the melody, in order: Steve Porter 1900 (above); Eugene Jaudas's violin solo "Medley of Country Dances" with Little Brown Jug in it, Edison Amberol 322, December 1909 (45worlds snippet; an Edison matrix 6291 of July 1918 with the same title is a different entry in DAHR); a Columbia matrix 65173 by Joseph H. Scotland, about 1916 (DAHR via a Regal (UK) G 7354 entry, approximate); Edison Blue Amberol 4973 and Diamond Disc 51422 by the Blue Ridge Duo (Gene Austin and George Reneau), 1925. Wikipedia's undated brown-wax home recording by a mixed chorus (UCSB, 1890-1928) cannot be placed. Whether Porter's 1900 record exists as a retail record, and under what label, still needs DAHR or a cylinder discography; a direct search in DAHR for title "Little brown jug" with a 1900-1910 filter would settle it.

Left out: the Blue Ridge Duo (1925; exact session date not found), Vernon Dalhart (Columbia 146422) and other country and old-time recordings (not swing), the 1946 Serry and Mottola accordion record, and compilations of Miller's own recordings.

## Spotify matching (2026-12-08)

19 recordings matched; `tracks:verify` reports 0 issues.

Per tune: Hamp's Boogie Woogie 3, Traffic Jam 3, Back Bay Shuffle 3, Gin Mill Special 1, Little John Special 1, Shout, Sister, Shout 1, Pennsylvania 6-5000 5, Little Brown Jug 2.

Little Brown Jug has no first recording on Spotify (Steve Porter, 1900); the catalog starts with Glenn Miller's 1939 record. Every other tune has its first recording.

Left out: Buddy DeFranco's Glenn Miller Orchestra (1972, no hit). Pennsylvania 6-5000's "In the Digital Mood" track (1983 remake, not the 1940 record) was avoided.

Judgement calls: album sessions spanning several days are dated to the month or year (Hampton 1991, Crytzer 2018, Gibbs 1959, Boston Pops 1994, McKinley 1959).
