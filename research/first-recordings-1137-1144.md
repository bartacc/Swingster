# Research notes: first recordings and recording dates (#1137–#1144, swing-dance extras)

Data file: [`src/data/songs-1137-1144.ts`](../src/data/songs-1137-1144.ts). Written December 2026.

**Status:** Spotify matching pending. Query lines are in `.matching/extras/1137-1144/queries.txt` (one per dated candidate below, keys `<rank>-<nn>` in table order, counting every row).

## Method

- Web research only; no Spotify calls. Sources read: Wikipedia song, album and artist articles (The Original American Decca Recordings, The Count Basie Story, Sing Along with Basie, This One's for Basie, For Basie, Happy Time, For Dancers Only (the 1983 Junior Mance album), Roll 'Em, Merry Olde Soul, Rhythm Is Our Business (the 1985 Jordan Sandke album), Our Love Is Here to Stay, American Jazz Orchestra), jazzdisco.org (Marty Paich discography; Contemporary Records 3500/7500 catalog), the MacEwan FITT collection, Heritage Sounds, a Jazz Tome blog post on For Basie, and search-result snippets of DAHR (adp.library.ucsb.edu only), Discogs, AllMusic, MusicBrainz, SecondHandSongs, Swing and Beyond and library catalogues.
- "released YYYY" rows have no session date and come from an album listing. Snippet-only and crowd-edited dates are flagged. A range such as "1958-05-26 to 1958-10-15" means the source gives only the album's session dates, not the track's.
- Sites that refused: DAHR matrix pages answered 403 to curl and were never read (all DAHR dates are from search snippets, which is the permitted fallback); Discogs (403) and MusicBrainz web pages (bot check; the MusicBrainz web service was used for track lists and lengths only); mail.45worlds.com (does not resolve in this session). jazzdisco.org has no Basie, Lunceford, Hawkins or Lester Young pages (all guessed addresses returned 404 and its contents page lists none), so the brief's pointer to it for those bands could not be followed. Nothing on fetched pages asked for any action.
- Coverage of modern swing-band versions is thin: only George Gee and the Jump Jivin' Wailers (Shorty George, 2007) turned up with a usable listing, and its session date is unknown. Searches for Lindy-hop band covers of Swing Out and the other titles found nothing sourced. Fewer candidates were kept rather than guessed ones.
- None of the eight tunes is already in the catalog: grep of `src/data` for ids and titles found only album or compilation names (Swing Out the Blues, Rhythm Is Our Business, For Dancers Only, Lunceford Special) inside other songs' notes, and Taxi War Dance inside the first-recording note of a different tune in songs-1009-1016.ts.
- Left out for lack of a date: Humphrey Lyttelton, Humph Dedicates (For Dancers Only; 1959, sources give a combined range January to August 1959 for two albums), Les Elgart (1956), Teddy Phillips (Decca 101996), Dave Pell's Prez Conference (Taxi War Dance is not on the track list found), Harry James and Frank Sinatra's Shorty George (1939 broadcast, MusicBrainz), Jay McShann (1987), the Tuxedo Big Band, Pasadena Roof Orchestra and Wolverines Big Band versions, Supersax's Out the Window (album released 1984, session not found, and whether it is Basie's tune was not checked), and Lunceford's White Heat of 9 May 1940 (FITT snippet only).
- Ambiguities: (1137) the proposed 1938 date is wrong: DAHR gives 8 April 1939; no earlier melody under another title was found. (1138) The original 1937 Decca issue number was not found; the matrix has take A only. Sy Oliver's 1950 matrix 76397 is dated 22 May 1950 in a snippet, and the same snippet lists matrix 76328 on 15 May 1950, probably an earlier attempt. (1139) A DAHR listing credits Jean Schwartz as composer of Joe Kennedy's side, conflicting with Cahn, Chaplin and Lunceford; Sy Oliver's 16 August 1957 date comes from a search summary of an NYPL and DAHR listing and was not seen on a matrix page. (1140) The composer is Eddie Durham (Heritage Sounds) or Lunceford with Durham as arranger (Discogs); the 14 December 1939 date is not from DAHR; MusicBrainz also lists 1939-12-14 as the single's first-release date, which looks like the session date copied, so MusicBrainz is not independent. (1141) A second Lunceford White Heat is dated 7 April 1939 by MacEwan FITT and MusicBrainz (the MusicBrainz relationship page is crowd-edited; FITT is the main source). (1142) Mosaic and Jazz Legends say 19 March 1939; MusicFactsDB says 19 May, probably a typo; two takes exist. Lighthouse All-Stars: jazzdisco gives 2, 9 and 16 October 1956 for the album without track dates. (1143) Credit is Basie and Andy Gibson (SecondHandSongs), Basie alone (Wikipedia) or Basie and Durham (jazzdisco Paich entry). The 1958 and 1960 Basie rows are album session ranges. (1144) Discogs says 10 October 1937 for the original; Wikipedia says 13 October, which is used.

## Per-song findings

### 1137. Swing Out: `earliest-known`
- Composers: Erskine Hawkins, Avery Parrish (1939).
- First recording: **Erskine Hawkins and His Orchestra**, 1939-04-08 (New York; Bluebird B-10224; DAHR snippet). The proposed 1938 date is not supported.
- Dated candidates: 1 (no cover with a sourced date; the other records titled Swing Out found in MusicBrainz are not shown to be the same tune)

### 1138. For Dancers Only: `earliest-known`
- Composers: Sy Oliver, Don Raye, Vic Schoen (1937).
- First recording: **Jimmie Lunceford and His Orchestra**, 1937-01-26 (New York; Decca matrix 62263).
- Dated candidates: 8

### 1139. Rhythm Is Our Business: `earliest-known`
- Composers: Sammy Cahn, Saul Chaplin, Jimmie Lunceford (1934).
- First recording: **Jimmie Lunceford and His Orchestra**, 1934-12-18 (New York; Decca matrix 39172, Decca 369).
- Dated candidates: 8

### 1140. Lunceford Special: `earliest-known`
- Composers: Eddie Durham (credit disputed).
- First recording: **Jimmie Lunceford and His Orchestra**, 1939-12-14 (New York; Heritage Sounds, Discogs).
- Dated candidates: 2 (one is release-only; fewer than 8: no other version with a date was found)

### 1141. White Heat: `earliest-known`
- Composers: Will Hudson (1934).
- First recording: **Jimmie Lunceford and His Orchestra**, 1934-01-26 (New York; Victor matrix BS-81324, Victor 24586).
- Dated candidates: 2 (fewer than 8: only Lunceford's own two versions are dated)

### 1142. Taxi War Dance: `earliest-known`
- Composers: Count Basie, Lester Young (1939).
- First recording: **Count Basie and His Orchestra**, 1939-03-19 (New York; Vocalion 4748).
- Dated candidates: 3 (fewer than 8: two later versions have only a session range)

### 1143. Shorty George: `earliest-known`
- Composers: Count Basie, Andy Gibson (credit varies).
- First recording: **Count Basie and His Orchestra**, 1938-11-16 (New York; Decca matrix 64747, Decca 2325).
- Dated candidates: 6

### 1144. Out the Window: `earliest-known`
- Composers: Count Basie, Eddie Durham (1937).
- First recording: **Count Basie and His Orchestra**, 1937-10-13 (New York; Decca matrix 62683, Decca 1581).
- Dated candidates: 3 (fewer than 8: no other dated cover found)

## Pending Spotify match

Only values read in a source are filled; blank = not found. "released YYYY" rows have no session date. Lengths are from the source where given (MusicBrainz lengths are rounded). DAHR dates are from search snippets (pages refused fetching).

### 1137. Swing Out

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Erskine Hawkins and His Orchestra (**first**) | Erskine Hawkins trumpet; Avery Parrish arranger | 1939-04-08 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200036900 (snippet; matrix BS-035721, New York) | Bluebird B-10224 (78), 1939 (flip side Raid the Joint; Discogs https://www.discogs.com/Erskine-Hawkins-And-His-Orchestra-Swing-Out-Raid-The-Joint/release/5392779 gives 3 May 1939) | The Original Tuxedo Junction / Erskine Hawkins compilations | about 3:20 (MusicBrainz) | Big-band swing |

Dated candidates: 1 (no cover with a sourced date found)

### 1138. For Dancers Only

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Jimmie Lunceford and His Orchestra (**first**) |  | 1937-01-26 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000290376 (snippet; Decca matrix 62263, take A, New York) | Decca (78), 1937; later Decca 25334 | For Dancers Only (Decca) / Lunceford compilations | about 2:40 | Big-band swing |
| Bob Crosby and His Orchestra |  | 1939-10-23 | DAHR https://adp.library.ucsb.edu/index.php/objects/detail/312088/Decca_3138 (snippet; Decca matrix 66793) | Decca 3138 (78), 1940 | Bob Crosby compilations |  | Swing band |
| Sy Oliver and His Orchestra | Sy Oliver trumpet, arranger; George Duvivier bass; Jimmy Crawford drums | 1950-05-22 | DAHR https://adpprod2.library.ucsb.edu/index.php/matrix/refer/2000304614 (snippet; Decca matrix 76397; matrix 76328 listed 1950-05-15) | Decca (78), 1950 | Sy Oliver compilations / The Original Arrangements of Jimmie Lunceford in Hi-Fi |  | Big-band swing |
| Billy May and His Orchestra |  | 1957-06-15 to 1957-06-18 | Discogs credit "Recorded in the Capitol Tower, Hollywood, June 15-18, 1957", seen only in a search snippet; track list from MusicBrainz https://musicbrainz.org/release/6d9f2dca-a82b-46b3-bc7c-012af42c59a1 (crowd-edited) | Jimmie Lunceford in Hi-Fi, Capitol, 1957 | Jimmie Lunceford in Hi-Fi | about 2:44 | Big-band swing revival |
| Victor Feldman | Victor Feldman vibraphone and piano; Hank Jones piano; Sam Jones bass; Louis Hayes drums | 1961-01-06 to 1961-01-11 | Wikipedia https://en.wikipedia.org/wiki/Merry_Olde_Soul (track 4 on 1960-12-16, the others on 1961-01-06 and 01-11; track 1 is this tune) | Merry Olde Soul, Riverside, 1961 | Merry Olde Soul | 4:43 | Hard bop |
| Junior Mance Trio | Junior Mance piano; Ron Carter bass; Mickey Roker drums | 1962-06-20 | Wikipedia https://en.wikipedia.org/wiki/Happy_Time_(Junior_Mance_album) (Plaza Sound Studios, New York) | Happy Time, Jazzland JLP 77, 1962 | Happy Time | 5:50 | Soul jazz piano trio |
| Shirley Scott | Shirley Scott organ; Oliver Nelson arranger and conductor; Thad Jones, Clark Terry trumpets; Grady Tate drums | 1966-04-19 | Wikipedia https://en.wikipedia.org/wiki/Roll_%27Em:_Shirley_Scott_Plays_the_Big_Bands (tracks 1-6 on 19 April; Van Gelder Studio) | Roll 'Em, Impulse! A-9119, 1966 | Roll 'Em: Shirley Scott Plays the Big Bands | 3:43 | Soul jazz organ with big band |
| Junior Mance | Junior Mance piano; Martin Rivera bass | 1983-07-03 | Wikipedia https://en.wikipedia.org/wiki/For_Dancers_Only (McClear Place Studios, Toronto) | For Dancers Only, Sackville 3031, 1983 | For Dancers Only | 4:55 | Mainstream jazz piano duo |

Dated candidates: 8

### 1139. Rhythm Is Our Business

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Jimmie Lunceford and His Orchestra (**first**) | Sy Oliver vocal | 1934-12-18 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000287285 (snippet; Decca matrix 39172, take 2, New York) | Decca 369 (78) (flip side Star Dust) | Rhythm Is Our Business / Lunceford compilations | about 3:14 (MusicBrainz) | Big-band swing |
| Tom Coakley Orchestra | Dudley Nix vocal | 1935-05-28 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200019546 (snippet; Victor matrix BS-88976, Camden; a second date 1935-06-19 is also listed) | Victor 25062 (78), 1935 | Tom Coakley compilations |  | West Coast hotel dance band |
| Joe Kennedy Rhythm Orchestra | Joe Kennedy vocal | 1935-08-14 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200021515 (snippet; Victor matrix BS-94513, San Antonio) | Bluebird B-6233 (78), 1936 | Texas swing compilations |  | Dance band |
| Billy May and His Orchestra |  | 1957-06-15 to 1957-06-18 | Discogs credit via search snippet, as above; track list MusicBrainz (crowd-edited) | Jimmie Lunceford in Hi-Fi, Capitol, 1957 | Jimmie Lunceford in Hi-Fi | about 3:19 | Big-band swing revival |
| Sy Oliver and His Orchestra |  | 1957-08-16 | Search summary of NYPL and DAHR listings (snippet only; Decca matrix 103103 page showed no date) | Decca LP, 1958 | The Original Arrangements of Jimmie Lunceford in Hi-Fi |  | Big-band swing revival |
| Jordan Sandke | Jordan Sandke trumpet; Tad Shull tenor; Jaki Byard piano; Milt Hinton bass; Charlie Braugham drums | 1985-06-10 to 1985-06-12 | Wikipedia https://en.wikipedia.org/wiki/Rhythm_Is_Our_Business (ERAS Recording, New York) | Rhythm Is Our Business, Stash, 1985 | Rhythm Is Our Business | 4:15 | Mainstream jazz quintet |
| John Pizzarelli | John Pizzarelli vocal and guitar; Don Sebesky arranger and trombone; New York All Star Band | 1997-02 | Wikipedia https://en.wikipedia.org/wiki/Our_Love_Is_Here_to_Stay_(album) (month only; track 10 per a search summary) | Our Love Is Here to Stay, RCA, 1997 | Our Love Is Here to Stay |  | Swing vocal with big band |
| Duke Heitger and His Swing Band | Duke Heitger trumpet | 1998-10-17 to 1999-01-12 | AllMusic https://www.allmusic.com/album/rhythm-is-our-business-mw0000066885 (snippet; the album's session range) | Rhythm Is Our Business, Fantasy, 2000 | Rhythm Is Our Business | 4:05 (MusicBrainz) | Modern swing and hot jazz |

Dated candidates: 8 (the Sy Oliver row rests on a search summary; the Heitger row is a session range)

### 1140. Lunceford Special

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Jimmie Lunceford and His Orchestra (**first**) |  | 1939-12-14 | Heritage Sounds https://www.heritagesounds.com/jimmie-lunceford/lunceford-special ; Discogs https://www.discogs.com/release/4953633-Jimmie-Lunceford-And-His-Orchestra-Lunceford-Special-White-Heat (snippet; New York); DAHR dates other sides to the same day | Vocalion 5326 (78), coupled with Wham, per a Smithsonian record (unconfirmed) | Lunceford Special | about 2:48 (MusicBrainz) | Big-band swing |
| American Jazz Orchestra | John Lewis conductor; Jimmy Knepper, Benny Powell trombones | released 1991 | Wikipedia https://en.wikipedia.org/wiki/American_Jazz_Orchestra (session date not given; library records show 1991 phonogram, 1992 copyright) | The Music of Jimmie Lunceford, MusicMasters, 1991 | The Music of Jimmie Lunceford | about 4:25 (MusicBrainz) | Repertory big band |

Dated candidates: 2 (one is release-only)

### 1141. White Heat

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Jimmie Lunceford and His Orchestra (**first**) | Will Hudson composer | 1934-01-26 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200015829 (snippet; Victor matrix BS-81324, take 1, New York) | Victor 24586 (78), 1934; Bluebird B-5713 | Rhythm Is Our Business: 1934-1935 / Lunceford compilations | about 2:31 (MusicBrainz) | Big-band swing |
| Jimmie Lunceford and His Orchestra |  | 1939-04-07 | MacEwan FITT collection (snippet, matrix 24353-A, New York; page not read); MusicBrainz relationships https://musicbrainz.org/artist/7e53bb06-0c45-4942-8a53-15f167d9a079/relationships (crowd-edited) | Vocalion, 1939 (as You Can Fool Some of the People / White Heat) | 1939 / Lunceford Special |  | Big-band swing |

Dated candidates: 2 (fewer than 8: only Lunceford's own versions are dated)

### 1142. Taxi War Dance

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Count Basie and His Orchestra (**first**) | Count Basie piano; Lester Young tenor; Dicky Wells trombone; Buddy Tate tenor | 1939-03-19 | Swing and Beyond https://swingandbeyond.com/2021/11/15/taxi-war-dance1939-count-basie-with-lester-young-dicky-wells-and-buddy-tate/ (New York; Mosaic set and Jazz Legends agree; MusicFactsDB says 19 May) | Vocalion 4748 (78), April 1939 (flip side If I Could Be With You) | Classic Columbia, Okeh and Vocalion Lester Young with Count Basie | about 2:50 (MusicBrainz) | Big-band swing |
| Howard Rumsey's Lighthouse All-Stars | Conte Candoli trumpet; Frank Rosolino trombone; Bob Cooper tenor; Sonny Clark piano; Howard Rumsey bass; Stan Levey drums | 1956-10-02 to 1956-10-16 | jazzdisco.org https://www.jazzdisco.org/contemporary-records/catalog-3500-7500-series/ (sessions of 2, 9 and 16 October 1956, Los Angeles; no per-track date) | Music for Lighthousekeeping, Contemporary C3528, 1957 | Music for Lighthousekeeping | 5:46 | West Coast jazz |
| Bill Perkins | Bill Perkins tenor; Jan Lundgren piano; Dave Carpenter bass; Paul Kreibich drums | 1995-06-26 to 1995-06-27 | AllMusic https://www.allmusic.com/album/perk-plays-prez-mw0000434915 (snippet; Sage and Sound, Hollywood) | Perk Plays Prez, Fresh Sound, 1996 | Perk Plays Prez | 4:58 | Cool jazz tribute |

Dated candidates: 3 (fewer than 8: the two later rows are album session ranges)

### 1143. Shorty George

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Count Basie and His Orchestra (**first**) | Count Basie piano | 1938-11-16 | Wikipedia https://en.wikipedia.org/wiki/The_Original_American_Decca_Recordings (New York); DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000292860 (snippet; matrix 64747) | Decca 2325 (78), 1938 (coupled with Thursday) | The Original American Decca Recordings | 2:44 | Big-band swing |
| Marty Paich Octet | Conte Candoli trumpet; Jimmy Giuffre, Harry Klee tenors; Bob Enevoldsen valve trombone; Jack Dulong baritone; Marty Paich piano; Joe Mondragon bass; Frank Capp drums | 1955-11-10 | jazzdisco.org https://www.jazzdisco.org/marty-paich/discography (Capitol Melrose Studios, Los Angeles) | Tenors West, Gene Norman Presents GNP 21 | Tenors West | 3:15 | West Coast jazz |
| Buddy Rich and His Orchestra | Buddy Rich drums; Sweets Edison trumpet; Jimmy Rowles piano; Marty Paich arranger | 1956-08-24 to 1956-08-25 | Wikipedia https://en.wikipedia.org/wiki/This_One%27s_for_Basie | This One's for Basie, Norgran, January 1957 | This One's for Basie | 5:14 | Mainstream big-band jazz |
| Count Basie with Lambert, Hendricks and Ross and Joe Williams | Count Basie piano; Thad Jones, Joe Newman trumpets; Frank Foster tenor; Freddie Green guitar; Sonny Payne drums | 1958-05-26 to 1958-10-15 | Wikipedia https://en.wikipedia.org/wiki/Sing_Along_with_Basie (session dates 26-27 May, 2-3 September, 15 October 1958; Capitol Studios, New York) | Sing Along with Basie, Roulette SR 52018, 1958 | Sing Along with Basie | 3:06 | Vocalese with big band |
| Count Basie and His Orchestra | Count Basie piano; Sonny Payne drums | 1960-06-07 to 1960-07-13 | Wikipedia https://en.wikipedia.org/wiki/The_Count_Basie_Story (album session dates; no per-track date) | The Count Basie Story, 1961 | The Count Basie Story | 2:56 | Big-band swing remake |
| George Gee and the Jump Jivin' Wailers | George Gee leader | released 2007 | AllMusic https://www.allmusic.com/album/if-dreams-come-true-mw0000780543 (snippet; session date not found; release July 2007) | If Dreams Come True, GJazz GJ3568, 2007 | If Dreams Come True | 2:50 | Modern swing and jump |

Dated candidates: 6 (the 1958 and 1960 rows are session ranges, the 2007 row is release-only)

### 1144. Out the Window

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Count Basie and His Orchestra (**first**) | Count Basie piano | 1937-10-13 | Wikipedia https://en.wikipedia.org/wiki/The_Original_American_Decca_Recordings (New York); DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000290796 (snippet; matrix 62683) | Decca 1581 (78), 1937 | The Original American Decca Recordings | 3:08 | Big-band swing |
| Paul Quinichette | Paul Quinichette tenor; Shad Collins trumpet; Nat Pierce piano; Freddie Green guitar; Walter Page bass; Jo Jones drums | 1957-10-18 | Wikipedia https://en.wikipedia.org/wiki/For_Basie (Van Gelder Studio, Hackensack) | For Basie, Prestige PRLP 7127, 1957 | For Basie | 7:33 | Mainstream jazz small group |
| Count Basie and His Orchestra | Count Basie piano; Sonny Payne drums | 1960-06-07 to 1960-07-13 | Wikipedia https://en.wikipedia.org/wiki/The_Count_Basie_Story (album session dates; no per-track date) | The Count Basie Story, 1961 | The Count Basie Story | 2:52 | Big-band swing remake |

Dated candidates: 3 (fewer than 8: no other dated cover found)

## Spotify matching (2026-12-08)

29 recordings matched; `tracks:verify` reports 0 issues. Every tune has its first recording.

Per tune: Swing Out 1, For Dancers Only 8, Rhythm Is Our Business 6, Lunceford Special 1, White Heat 2, Taxi War Dance 3, Shorty George 6, Out the Window 3.

Left out: Rhythm Is Our Business by Joe Kennedy, Sy Oliver 1957 and Jordan Sandke; Lunceford Special by the American Jazz Orchestra (no hits).

Judgement calls:
- Album sessions spanning several days or months are dated to the month or year only (Billy May 1957, Feldman 1961, Rumsey 1956, Perkins 1995, Buddy Rich 1956, Basie 1958 and 1960, Duke Heitger 1998).
- Out the Window, Basie 1937: Spotify's 2:49 is shorter than the 3:08 in the notes; every Spotify copy runs about 2:48, so the notes' length is probably wrong.
- For Dancers Only, Billy May: the original album track is 2:35 on Spotify, against about 2:44 in the notes.
