# Research notes: first recordings and recording dates (#1153–#1160, swing-dance extras)

Data file: [`src/data/songs-1153-1160.ts`](../src/data/songs-1153-1160.ts). Written December 2026.

**Status:** Spotify matching pending. Query lines are in `.matching/extras/1153-1160/queries.txt` (one per dated candidate below, keys `<rank>-<nn>` in table order, counting every row).

## Method

- Web research only; no Spotify calls. Sources read: Wikipedia song, album and artist articles (Solo Flight, Solo Flight: The Genius of Charlie Christian, Ellington '55, Piano in the Background, Featuring Paul Gonsalves, The Great Paris Concert, Memories of Duke, Night Train (Oscar Peterson album), J. C. Johnson, Charlie Dixon, The Famous 1938 Carnegie Hall Jazz Concert), and search-result snippets of DAHR (adp.library.ucsb.edu only), 45worlds, the Dooji Collection page on ellingtonweb.ca, the Ellington Live blog, Michael Pettersen's Count Basie discography on freddiegreen.org, Discogs, SecondHandSongs, MusicFactsDB, AllMusic and All About Jazz. MusicBrainz's web service was used for track lengths, release years and artist credits.
- "released YYYY" rows have no session date and come from an album listing; none of this batch needed one. Snippet-only and crowd-edited dates are flagged. A range such as "1961-06-22 to 1961-06-23" means the source gives only the album's session dates, not the track's.
- Sites that refused: DAHR matrix, name, object and date pages (HTTP 405 to the fetch tool; every DAHR date below is from a search snippet, which is the permitted fallback); 45worlds and 45cat pages (403 or not resolvable; their data is from search snippets); SecondHandSongs (403; its Goofus Five date came through a search summary). Nothing on fetched pages asked for any action. A few DAHR paths (Goodman's Down South Camp Meeting matrix PBS-97713, Victor 25387 and Decca matrix 89017) were returned by search only under mirror hostnames; the links keep the same path on adp.library.ucsb.edu and were not opened.
- Coverage of modern swing-band versions is nil: no Lindy-hop band cover of any of the eight titles with a sourced session date turned up (searches found only dance compilations and published charts). Fewer candidates were kept rather than guessed ones.
- None of the eight tunes is already in the catalog: grep of `src/data` found no ids or titles matching them. The title Clap Hands, Here Comes Charlie! appears in other tunes' notes only as Ella Fitzgerald's 1961 Verve album name (same 1925 song; no catalog entry of its own), and Solo Flight appears only in a source link inside songs-441-460.ts.
- Left out for lack of a date or a clear identification: Goodman's Wrappin' It Up of 1951-04 (single aggregator entry, notebeast, no session details) and the Thesaurus transcription of about April 1935 (DAHR snippet; transcriptions were not retail records); Svend Asmussen Quartet's Wrapping It Up (MusicBrainz release year 1997; not shown to be the same tune); the BBC Big Band's Down South Camp Meeting and Wrappin' It Up the Lindy (Madacy compilation, 1991, no session date); Jess Stacy and the Famous Sidemen's Down South Camp Meeting (MusicBrainz 1956; the Atlantic track list was not read); the California Ramblers' Down South Camp Meeting (a 1937 Master Records issue per one snippet, not verified); Goodman's Down South Camp Meetin' listed by MusicBrainz as 1952 (no source read); Jimmy Mundy and the Jubilee All Stars' Solo Flight (MusicBrainz release year 2012 only); Goodman's Solo Flight live broadcasts of 3 March 1941 (NBC) and June 1941 (Mutual) and the alternate takes issued 1995 to 2008; the Eddie Daniels and Gary Burton album Benny Rides Again (1992), which is a tribute album and was not shown to include the tune; Buddy Rich, Lambert Hendricks and Ross, Ben Vereen, Anita Ellis, Jimmy Dorsey and other Clap Hands versions (no session dates read); Jimmy Hamilton, UMO Jazz Orchestra and other Happy-Go-Lucky Local versions (MusicBrainz years only).
- Ambiguities: (1153) The day of the Musicraft session is 25 November 1946 in most sources, but one 78 listing says 23 November and a Musicraft session log 23 October. The Musicraft 461 release month (February 1947) is from a 45worlds search snippet and was not read on the page. The riff comes from Hodges' That's the Blues, Old Man (Chicago, 2 November 1940, Lord discography snippet), an earlier issued record that shares the riff but is not the same melody, so Ellington's Musicraft side is kept as the first recording. The composer credit also varies (Ellington alone, or with Strayhorn on MusicBrainz). (1154) The first recording is the Goofus Five's OKeh 73742-B, dated only "October 1925" by DAHR (snippets) and 28 October 1925 by Discogs and SecondHandSongs; one search snippet put a DAHR date page for 31 October 1925, but no source tied the Goofus Five to it. A California Ramblers Edison disc (51661) recorded in 1925 could not be dated, so an earlier recording is not ruled out. Chick Webb's Decca record is dated 24 March 1937 by DAHR; the title there is spelled Clap hands! Here comes Charley. Red Norvo's day (22 September 1937) rests on MusicBrainz alone. (1155) The composer credit is unsettled (see the data file). (1156) DAHR gives 1 November 1937 for the Decca master titled Harlem conga; MusicBrainz and MusicFactsDB also show 10 November 1937. (1157) The session date of 13 November 1940 rests on one blog transcription of a Mosaic discography; DAHR returned no page for the title. Whether the 1958 Chess LP track is a remake with Shelly Manne is not confirmed. (1158) DAHR's Decca 157 listing had A1 38598-A recorded 11 September and B1 38604-B recorded 12 September 1934; the Wrappin' It Up date used is 12 September. All About Jazz's 14 May 1934 looks wrong. Whether Wrappin' It Up (The Lindy Glide) on MusicBrainz is the same side is not confirmed. The Victor 25880 issue number for Goodman's side comes from a DAHR object snippet and was not cross-checked. (1159) The Goodman Decca matrix 89017 is dated August 1955 only; its link to the Benny Goodman Story soundtrack is unconfirmed. (1160) The catalog's other Christian note cites a 13 March 1941 session; Solo Flight was recorded on 4 March 1941. The release date is 10 December 1943 (Wikipedia infobox) or early 1944 (Wikipedia text).

## Per-song findings

### 1153. Happy-Go-Lucky Local: `earliest-known`
- Composers: Duke Ellington (1946).
- First recording: **Duke Ellington and His Famous Orchestra**, 1946-11-25 (New York; Musicraft matrix 5816, Musicraft 461; the riff was recorded earlier as Hodges' That's the Blues, Old Man, a different piece).
- Dated candidates: 6 (the 1963 row is month-only; no modern swing-band version with a date was found)

### 1154. Clap Hands! Here Comes Charley!: `earliest-known`
- Composers: Joseph Meyer, Billy Rose, Ballard MacDonald (1925).
- First recording: **The Goofus Five**, 1925-10-28 (New York; OKeh matrix 73742-B, OKeh 40500; DAHR gives only October 1925). The proposed Chick Webb record of 1937 is the swing version, not the first.
- Dated candidates: 9 (the 1961 row is a session range; the Georgians, Shilkret and Dixie Stompers rows lack an issue number; the Norvo day rests on MusicBrainz alone)

### 1155. Spinnin' the Webb: `earliest-known`
- Composers: J. C. Johnson (credit unsettled) (1938).
- First recording: **Chick Webb and His Orchestra**, 1938-05-03 (New York; Decca matrix 63707, Decca 2021; DAHR snippet).
- Dated candidates: 1 (fewer than 8: no later version with a date was found; every other listing is a reissue of the Decca side)

### 1156. Harlem Congo: `earliest-known`
- Composers: Harry White (1937).
- First recording: **Chick Webb and His Orchestra**, 1937-11-01 (New York; Decca matrix 62740, Decca 1681; DAHR snippet).
- Dated candidates: 1 (fewer than 8: no cover with a dated session turned up)

### 1157. Benny Rides Again: `earliest-known`
- Composers: Eddie Sauter (1940).
- First recording: **Benny Goodman and His Orchestra**, 1940-11-13 (New York; Columbia 55001; one discography listing).
- Dated candidates: 2 (fewer than 8: the 1940 day rests on one listing; the 1958 row is year-only and the track-to-session link was not confirmed)

### 1158. Wrappin' It Up: `earliest-known`
- Composers: Fletcher Henderson (1934).
- First recording: **Fletcher Henderson and His Orchestra**, 1934-09-12 (New York; Decca matrix 38604, Decca 157; DAHR snippet). Goodman's Victor record is 1938-05-28.
- Dated candidates: 2 (fewer than 8: no later version with a dated session turned up)

### 1159. Down South Camp Meeting: `earliest-known`
- Composers: Fletcher Henderson, Irving Mills (1934).
- First recording: **Fletcher Henderson and His Orchestra**, 1934-09-12 (New York; Decca matrix 38603, Decca 213; DAHR snippet). Goodman's Victor record is 1936-08-13.
- Dated candidates: 3 (fewer than 8: the 1955 row is month-only and its release was not read; no modern band version with a date was found)

### 1160. Solo Flight: `earliest-known`
- Composers: Charlie Christian, Benny Goodman, Jimmy Mundy (1941).
- First recording: **Benny Goodman and His Orchestra featuring Charlie Christian**, 1941-03-04 (New York; Columbia matrix CO29865, Columbia 36684; DAHR snippet). A radio broadcast of 3 March 1941 does not count.
- Dated candidates: 1 (fewer than 8: the other dated versions found are radio broadcasts or alternate takes issued decades later)

## Pending Spotify match

Only values read in a source are filled; blank = not found. Lengths are from the source where given (MusicBrainz lengths are rounded). DAHR dates are from search snippets (pages refused fetching).

### 1153. Happy-Go-Lucky Local

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington and His Famous Orchestra (**first**) | Duke Ellington piano | 1946-11-25 | 45worlds https://www.45worlds.com/78rpm/record/461 (search snippet; matrix 5816, New York); Dooji Collection http://ellingtonweb.ca/Hostedpages/DoojiCollection/nextDoojiCollection-1946-47.html (Part 1, matrix 5816-2, WOR Longacre Theater); Frémeaux booklet (matrices 5814 and 5816) | Musicraft 461 (78, Parts 1 and 2), February 1947 per a 45worlds snippet (not read on the page); Parlophone R.3125 (UK), 1948 | Duke Ellington 1946 (Classics) / Deep South Suite compilations | about 3:00 (Part 1) and 2:46 (Part 2) (MusicBrainz, rounded) | Big-band swing |
| Duke Ellington and His Orchestra | Duke Ellington piano | 1954-01-17 | Wikipedia https://en.wikipedia.org/wiki/Ellington_%2755 (Universal Studios, Chicago; track 7) | Ellington '55, Capitol, 1955 | Ellington '55 | 5:33 | Big-band swing remake |
| Duke Ellington and His Orchestra | Duke Ellington piano | 1960-06-30 | Wikipedia https://en.wikipedia.org/wiki/Piano_in_the_Background (Radio Recorders, Los Angeles; track 1) | Piano in the Background, Columbia, 1960 | Piano in the Background | 3:02 | Big-band swing remake |
| Duke Ellington and His Orchestra featuring Paul Gonsalves | Duke Ellington piano; Paul Gonsalves tenor | 1962-05-01 | Wikipedia https://en.wikipedia.org/wiki/Featuring_Paul_Gonsalves (A and R Studio, New York) | Featuring Paul Gonsalves, Fantasy, 1985 (unissued until then) | Featuring Paul Gonsalves | 5:03 | Big-band swing |
| Duke Ellington and His Orchestra | Duke Ellington piano | 1963-02 | Wikipedia https://en.wikipedia.org/wiki/The_Great_Paris_Concert (album covers Paris concerts of 1-23 February 1963; day of this track not given) | The Great Paris Concert, Atlantic, 1973 | The Great Paris Concert | 3:25 | Big-band swing (live) |
| Clark Terry | Clark Terry trumpet | 1980-03-11 | Wikipedia https://en.wikipedia.org/wiki/Memories_of_Duke (Group IV Recording Studios, Hollywood) | Memories of Duke, Pablo Today 2312-118, 1980 | Memories of Duke | 4:28 | Small-group swing |

Dated candidates: 6 (the 1963 row is month-only; no modern swing-band version with a date was found)

### 1154. Clap Hands! Here Comes Charley!

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| The Goofus Five (**first**) |  | 1925-10-28 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000205906 (search snippet; OKeh matrix 73742 take B, October 1925, no day); Discogs and SecondHandSongs (crowd-edited) give 28 October 1925 https://secondhandsongs.com/performance/1268364 | OKeh 40500 (78), 1925 (DAHR object lists [1925]; exact release date not found) | The Goofus Five 1924-1925 compilations | about 3:10 (MusicBrainz, 2000 compilation) | 1920s dance band |
| Georgians | Johnny Morris vocal | 1925-11-18 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000031046 (search snippet; Columbia matrix W141282; first take date) | Columbia (issue number not confirmed) |  |  | 1920s dance band |
| Jack Shilkret Orchestra | Billy Murray vocal (his DAHR page lists the matrix; DAHR's matrix page names Shilkret) | 1925-11-19 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/800008159 (search snippet; Victor BVE-33885) | Victor (issue number not confirmed) | Billy Murray compilations |  | 1920s dance band |
| Dixie Stompers | A Fletcher Henderson band under a pseudonym | 1925-11-23 | DAHR https://adp.library.ucsb.edu/index.php/matrix/detail/2000031066 (search snippet; Columbia matrix 141302) | Columbia (issue number not confirmed; a Discogs listing pairs it with Spanish Shawl) | Fletcher Henderson 1925-1926 compilations | about 3:05 (MusicBrainz, 1991 compilation) | Early big band |
| Chick Webb and His Orchestra | Chick Webb drums; vocal trio | 1937-03-24 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000290181 (search snippet; Decca matrix 62068, New York); 45worlds dates the original single to April 1937 | Decca 1220 (78, coupled with You Showed Me the Way), April 1937; Decca Album A-138 reissue 1940 | Chick Webb compilations (Chronological Classics 1937-1938) | about 2:31 (MusicBrainz) | Big-band swing |
| Red Norvo and His Orchestra | Red Norvo vibraphone | 1937-09-22 | MusicBrainz relation (crowd-edited, sole source for the day); SecondHandSongs gives 1937 and Brunswick; no DAHR page read | Brunswick, 1937 (issue number not found) | Red Norvo compilations | about 2:36 (MusicBrainz) | Swing small band |
| Count Basie and His Orchestra | Count Basie piano; Lester Young tenor | 1939-08-04 | freddiegreen.org Pettersen discography https://freddiegreen.org/discog_date.html (search snippet; single source for the day) | Vocalion 5085 (78), September 1939 per a 45worlds snippet | The Essential Count Basie / Lester Leaps In | about 2:28 (MusicBrainz) | Big-band swing |
| Charlie Barnet and His Orchestra | Charlie Barnet saxophone | 1939-12-11 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200040991 (search snippet; Victor matrix BS-043994 take 2, New York) | Bluebird B-10602 (78), released 16 February 1940 (DAHR snippet) | Charlie Barnet compilations | about 2:43 (MusicBrainz) | Big-band swing |
| Ella Fitzgerald | Ella Fitzgerald vocal | 1961-06-22 to 1961-06-23 | Wikipedia article on the album (22-23 June 1961, Los Angeles), as used in the catalog's earlier notes | Clap Hands, Here Comes Charlie!, Verve, 1961 | Clap Hands, Here Comes Charlie! | about 2:46 (MusicBrainz) | Vocal jazz |

Dated candidates: 9 (the 1961 row is a session range; the Georgians, Shilkret and Dixie Stompers rows lack an issue number; the Norvo day rests on MusicBrainz alone)

### 1155. Spinnin' the Webb

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Chick Webb and His Orchestra (**first**) | Chick Webb drums | 1938-05-03 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000291820 (search snippet; Decca matrix 63707, New York) | Decca 2021 (78, flip side Wacky Dust), 1938 | Spinnin' the Webb: The Original Decca Recordings / Chronological Classics 1935-1938 | about 3:04 (MusicBrainz) | Big-band swing |

Dated candidates: 1 (fewer than 8: no later version with a date was found; every other listing is a reissue of the Decca side)

### 1156. Harlem Congo

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Chick Webb and His Orchestra (**first**) | Chick Webb drums; Taft Jordan trumpet (DAHR session note) | 1937-11-01 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000290853 (search snippet; Decca matrix 62740, titled Harlem conga, New York); MusicBrainz and MusicFactsDB (crowd-edited) also list 10 November 1937 | Decca 1681 (78, coupled with I Got a Guy), 1938 per MusicFactsDB (release date not read) | Chronological Classics 1937-1938 / Spinnin' the Webb: The Original Decca Recordings | about 3:16 (MusicBrainz) | Big-band swing |

Dated candidates: 1 (fewer than 8: no cover with a dated session turned up)

### 1157. Benny Rides Again

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Benny Goodman and His Orchestra (**first**) | Benny Goodman clarinet; Eddie Sauter arranger | 1940-11-13 | Ellington Live blog https://ellingtonlive.blogspot.com/2014/11 (transcription of a Mosaic discography; search snippet; single source; New York, matrix XCO 29065) | Columbia 55001 (12-inch 78, flip side The Man I Love), 1941 per 45worlds snippet | Benny Goodman Plays Eddie Sauter / Columbia compilations | about 4:40 (listing; MusicBrainz about 4:38 to 4:45) | Big-band swing |
| Benny Goodman and His Orchestra | Benny Goodman clarinet; Shelly Manne drums (per a MusicWeb note, unconfirmed for this track) | 1958 | AllMusic and All About Jazz (album sessions July to November 1958; sources disagree on the dates and which track belongs to which date) | Benny Rides Again!, Chess LP 1440, 1958 (45worlds says 1960) | Benny Rides Again | about 4:33 (MusicBrainz) | Big-band swing remake |

Dated candidates: 2 (fewer than 8: the 1940 day rests on one listing; the 1958 row is year-only and the track-to-session link was not confirmed)

### 1158. Wrappin' It Up

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Fletcher Henderson and His Orchestra (**first**) | Fletcher Henderson leader and arranger | 1934-09-12 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000286717 (search snippet; Decca matrix 38604, takes 2 and 3, New York); All About Jazz gives 14 May 1934, which looks wrong | Decca 157 (78), 1934 (release date not read) | Fletcher Henderson 1934 compilations (Swing's the Thing) | about 2:42 (MusicBrainz) | Early big band |
| Benny Goodman and His Orchestra | Benny Goodman clarinet | 1938-05-28 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200032473 (search snippet; Victor matrix BS-023510) | Victor 25880 (78), released 29 June 1938 (DAHR snippet) | The Complete Benny Goodman Vol. 6 1938 | about 3:05 (MusicBrainz) | Big-band swing |

Dated candidates: 2 (fewer than 8: no later version with a dated session turned up)

### 1159. Down South Camp Meeting

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Fletcher Henderson and His Orchestra (**first**) | Fletcher Henderson leader and arranger | 1934-09-12 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000286716 (search snippet; Decca matrix 38603, takes 1 and 2, New York) | Decca 213 (78, coupled with Tidal Wave), 1934 (release date not read) | Fletcher Henderson 1934 compilations (Swing's the Thing) | about 2:57 (MusicBrainz) | Early big band |
| Benny Goodman and His Orchestra | Benny Goodman clarinet | 1936-08-13 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200022429 (search snippet; Victor matrix PBS-97713 take 1, Hollywood); a 45worlds snippet notes the 19 August release conflicts with the 13 August date | Victor 25387 (78), released 19 August 1936 (DAHR snippet) | The Complete Benny Goodman Vol. 3 1936 | about 3:16 (MusicBrainz) | Big-band swing |
| Benny Goodman and His Orchestra | Benny Goodman clarinet | 1955-08 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000317234 (search snippet; Decca matrix 89017, month only; Goodman Story soundtrack link unconfirmed) | Release not read | The Benny Goodman Story (Decca) |  | Big-band swing remake |

Dated candidates: 3 (fewer than 8: the 1955 row is month-only and its release was not read; no modern band version with a date was found)

### 1160. Solo Flight

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Benny Goodman and His Orchestra featuring Charlie Christian (**first**) | Benny Goodman clarinet; Charlie Christian guitar; Jimmy Mundy arranger | 1941-03-04 | DAHR https://adp.library.ucsb.edu/index.php/objects/refer/669814 (search snippet; Columbia matrix CO29865, test pressing 3/4/1941); Wikipedia https://en.wikipedia.org/wiki/Solo_Flight_(composition) | Columbia 36684 (78, flip side The World Is Waiting for the Sunrise), released 10 December 1943 per Wikipedia's infobox (its text says early 1944) | Solo Flight: The Genius of Charlie Christian / The Genius of the Electric Guitar | about 2:40 (Wikipedia; MusicBrainz about 2:46 to 2:51) | Big-band swing |

Dated candidates: 1 (fewer than 8: the other dated versions found are radio broadcasts or alternate takes issued decades later)

## Spotify matching (2026-12-08)

16 recordings matched; `tracks:verify` reports 0 issues.

Per tune: Happy-Go-Lucky Local 4, Clap Hands! Here Comes Charley! 5, Spinnin' the Webb 1, Harlem Congo 1, Benny Rides Again 1, Wrappin' It Up 2, Down South Camp Meeting 1, Solo Flight 1.

No first recording on Spotify:
- Happy-Go-Lucky Local: the 1946 Musicraft two-part record could not be told apart from the 1954 Ellington '55 version (compilation tracks of 5:30–5:36 fit both).
- Clap Hands! Here Comes Charley!: no Goofus Five track found.
- Down South Camp Meeting: the Henderson hits are a 1938 live date and 1935 radio transcriptions (3:10–3:34 against about 2:57), not the 1934 Decca side.

Left out: Ellington '55 (see above); Jack Shilkret, Red Norvo 1937 (only a Hale Byers track came up), Ella Fitzgerald 1961 (only her 1940 orchestra tracks came up); Benny Rides Again 1958 (could not confirm the version); Down South Camp Meeting 1955 (no specific track).
