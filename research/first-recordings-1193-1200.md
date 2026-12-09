# Research notes: first recordings and recording dates (#1193–#1200, swing-dance extras)

Data file: [`src/data/songs-1193-1200.ts`](../src/data/songs-1193-1200.ts). Written December 2026.

**Status:** Spotify matching pending. Query lines are in `.matching/extras/1193-1200/queries.txt` (one per dated candidate below, keys `<rank>-<nn>` in table order, counting every row).

## Method

- Web research only; no Spotify calls and no `tracks:*` scripts. Sources read: Wikipedia song, album and artist articles (Hurry On Down, Nellie Lutcher, Caldonia, B.B. King in London, Choo Choo Ch'Boogie, Rock 'n' Roll Stage Show, Asleep at the Wheel, Swing by the Manhattan Transfer, Saturday Night Fish Fry, Five Guys Named Moe, Ain't Nobody Here but Us Chickens, Jack, You're Dead, Beans and Corn Bread, Joe Jackson's Jumpin' Jive, Ruth Brown '65), songswithearlierhistories.com, and search-result snippets of DAHR (adp.library.ucsb.edu only), SecondHandSongs, Discogs, 45worlds, Rate Your Music, NYPL and Muziekweb.
- "released YYYY" rows have no session date and come from an album or label listing. Snippet-only and crowd-edited dates are flagged. A month-only date means the source gives no day.
- Sites that refused or failed: DAHR matrix, object and name pages (HTTP 405 to the fetch tool; every DAHR date below is from a search snippet, the permitted fallback); SecondHandSongs (403; snippets only); castalbums.org (403). Nothing on fetched pages asked for any action. MusicBrainz was not used.
- Left out for lack of a verified date or identification: see each tune's "Left out" line.
- None of the eight tunes is already in the catalog: a grep of `src/data` for each title and id found no song entry; "Five Guys Named Moe original London cast" appears only as a performer name in other files, not as a song, and none of these ranks exist.
- Ambiguities: (1197) the proposed first recording (Jordan, 1943) is not the first: the Irv Carroll Orchestra with Al Jennings recorded the song for Victor on 21 October 1941 (matrix BS-071197, Bluebird B-11390, released 12 December 1941; DAHR snippet), and Jordan's DAHR session is 21 July 1942 (matrix 71132) while Wikipedia says January 1942; 1943 is the Decca 8653 release year. (1196) Eddie Williams and His Brown Buddies reportedly cut it first as an acetate (Wikipedia, songswithearlierhistories.com), but no date or label was found and Jordan's record was issued first (8 October 1949; a discography snippet puts Williams's issue in November 1949). (1199) DAHR lists an earlier matrix 73937, "Beans and cornbread", dated 4 June 1947, found only on the Bear Family box and not on an original issue as far as found; the issued record is of 12 April 1949 (matrix 74835). (1193) SecondHandSongs (crowd-edited) says "Hurry On Down" was adapted from "Come On Around to My House Mama" (Blind Sammie, Columbia 14484-D, 30 October 1929, DAHR snippet); the tunes were not compared, so Lutcher's 10 April 1947 record is kept as the first. (1194) Jordan's 19 January 1945 session precedes Herman (26 February 1945) and Hawkins (28 March 1945); no earlier melody under another title was found. (1195, 1198, 1200) Jordan's records are the first found; the Decca issue numbers for 1195 and 1198 were not confirmed. (1198) the Phil Harris Victor side is undated in what was read.

## Per-song findings

### 1193. Hurry On Down: `earliest-known`
- Composers: Nellie Lutcher.
- First recording: **Nellie Lutcher and Her Rhythm**, 1947-04-10.
- Dated candidates: 2 (fewer than 8: only verifiable versions are listed)

### 1194. Caldonia (Caldonia Boogie): `earliest-known`
- Composers: Fleecie Moore.
- First recording: **Louis Jordan and His Tympany Five**, 1945-01-19.
- Dated candidates: 8

### 1195. Choo Choo Ch'Boogie: `earliest-known`
- Composers: Vaughn Horton and Denver Darling and Milt Gabler.
- First recording: **Louis Jordan and His Tympany Five**, 1946-01-23.
- Dated candidates: 7 (fewer than 8: only verifiable versions are listed)

### 1196. Saturday Night Fish Fry: `earliest-known`
- Composers: Louis Jordan and Ellis Walsh.
- First recording: **Louis Jordan and His Tympany Five**, 1949-08-09.
- Dated candidates: 4 (fewer than 8: only verifiable versions are listed)

### 1197. Five Guys Named Moe: `earliest-known`
- Composers: Larry Wynn and Jerome Bresler.
- First recording: **Irv Carroll Orchestra**, 1941-10-21.
- Dated candidates: 4 (fewer than 8: only verifiable versions are listed)

### 1198. Ain't Nobody Here but Us Chickens: `earliest-known`
- Composers: Alex Kramer and Joan Whitney.
- First recording: **Louis Jordan and His Tympany Five**, 1946-06-26.
- Dated candidates: 2 (fewer than 8: only verifiable versions are listed)

### 1199. Beans and Cornbread: `earliest-known`
- Composers: Fleecie Moore and Fred B. Clark.
- First recording: **Louis Jordan and His Tympany Five**, 1949-04-12.
- Dated candidates: 1 (fewer than 8: only verifiable versions are listed)

### 1200. Jack, You're Dead: `earliest-known`
- Composers: Walter Bishop and Dick Miles.
- First recording: **Louis Jordan and His Tympany Five**, 1946-10-10.
- Dated candidates: 3 (fewer than 8: only verifiable versions are listed)

## Pending Spotify match

Only values read in a source are filled; blank = not found. Lengths are from the source where given. DAHR dates are from search snippets (pages refused fetching).

### 1193. Hurry On Down

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Nellie Lutcher and Her Rhythm (**first**) | Lutcher piano and vocal | 1947-04-10 | Wikipedia https://en.wikipedia.org/wiki/Hurry_On_Down_(song) | Capitol Americana 40002 (78), 1947 |  | 2:24 | Rhythm and blues piano vocal |
| Ruth Brown | Vocal with band; producer Bob Shad | 1964-12 | Wikipedia https://en.wikipedia.org/wiki/Ruth_Brown_%2765 (recorded December 1964; track 7) | Ruth Brown '65, Mainstream 56034 and S6034, 1966 (Wikipedia calls it a live album) | Ruth Brown '65 | 2:39 | Rhythm and blues vocal |

Dated candidates: 2 (fewer than 8)

Left out: Bette Midler (1977), Mel Torme (1969), Joe Williams, Dee Dee Sharp, Benny Waters, LaVergne Smith (1955), Claudine Longet (1968), Beachfront Property (1990), Janet Klein and Her Parlor Boys (2002), Jenny Boneja and the Ballroomshakers (2012), Alex Pangman (2017) and the L.A. Jazz Choir (all named in SecondHandSongs search snippets or compilations without a verified album or date); the 2003 ASV Living Era compilation Hurry on Down (a compilation).

### 1194. Caldonia (Caldonia Boogie)

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Louis Jordan and His Tympany Five (**first**) | Jordan alto saxophone and vocal; Milt Gabler producer | 1945-01-19 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000300928 (search snippet; Decca matrix 72711, New York) | Decca 8670 (78, coupled with "Somebody Done Changed the Lock on the Door"), 1945 |  |  | Jump blues |
| Woody Herman and His Orchestra | Neal Hefti arrangement | 1945-02-26 | Discography search snippet (Columbia matrix CO 34357-1, New York); the date was not cross-checked on a second site | Columbia 36789 (78, coupled with "Happiness Is a Thing Called Joe"), 1945 |  |  | Big-band swing |
| Erskine Hawkins and His Orchestra | Ace Harris piano and vocal | 1945-03-28 | DAHR https://adp.library.ucsb.edu/index.php/objects/refer/16089 (search snippet; matrix D5VB-0168) | Victor 20-1659 (78, coupled with "I Hope to Die If I Told a Lie"), released 1945-04-09 per DAHR snippet |  |  | Big-band swing |
| Sugar Chile Robinson | Child piano and vocal | released 1949 | 45worlds search snippet (Capitol single listing; Capitol sessions began July 1949; session day for this title not found) | Capitol 57-70056 (78, as "Caldonia (What Makes Your Big Head So Hard)"), released 1949 |  |  | Boogie-woogie vocal |
| James Brown | Sammy Lowe arrangement | released 1964 | Wikipedia https://en.wikipedia.org/wiki/Caldonia (single, number 95 on the Hot 100); session date not found | Smash single, 1964 |  |  | Rhythm and blues |
| B.B. King | King guitar and vocal | 1971-06-09 / 1971-06-16 | Wikipedia https://en.wikipedia.org/wiki/B.B._King_in_London (Olympic and Command Studios, London; track 1) | B.B. King in London, ABC and Probe, released 1971-10-11 (US) and 1971-11-19 (UK) | B.B. King in London | 4:01 | Blues |
| Van Morrison and the Caledonia Soul Express | Morrison vocal | released 1974 | Wikipedia https://en.wikipedia.org/wiki/Caldonia (single backed with "What's Up Crazy Pup"; Wikipedia only, release month not found) | Single, 1974; label not confirmed |  |  | Rhythm and blues |
| Five Guys Named Moe original London cast | Cast recording | 1991-02 / 1991-03 | NYPL catalogue (search snippet; recorded February to March 1991, London); the track is on the Muziekweb CD listing as track 17 and spelled "Cal'donia" on the Discogs LP listing, not read in full | Five Guys Named Moe, First Night Records, 1991 | Five Guys Named Moe (Original London Cast Recording) |  | Stage cast jump blues |

Dated candidates: 8

Left out: Muddy Waters with the Band at The Last Waltz (25 November 1976; named only on Wikipedia and the track was not confirmed); B.B. King live at Ole Miss (Now Appearing at Ole Miss, 1979; not checked); the Hawkins and Herman radio broadcasts (broadcasts); modern swing-band versions (none was verified); the earlier melody under another title (none found).

### 1195. Choo Choo Ch'Boogie

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Louis Jordan and His Tympany Five (**first**) | Jordan alto saxophone and vocal | 1946-01-23 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000301522 (search snippet; Decca matrix 73305, take A) | Decca (78), 1946; issue number not confirmed |  |  | Jump blues |
| Bill Haley and His Comets | Milt Gabler producer | 1956-03 | Wikipedia https://en.wikipedia.org/wiki/Rock_%27n%27_Roll_Stage_Show (recorded March 1956, New York; track 9) | Rock 'n' Roll Stage Show, Decca, released 1956-08-13 | Rock 'n' Roll Stage Show |  | Rock and roll |
| Asleep at the Wheel | Producer Norro Wilson | 1974-07 | Wikipedia https://en.wikipedia.org/wiki/Asleep_at_the_Wheel_(album) (Columbia Studio B, Nashville; track 1) | Asleep at the Wheel, Epic, September 1974 | Asleep at the Wheel | 3:17 | Western swing |
| The Manhattan Transfer | Live at the Ryman Auditorium, Nashville; concert date not stated | released 1997 | Wikipedia https://en.wikipedia.org/wiki/Swing_(The_Manhattan_Transfer_album) (released June 1997; track 13; live) | Swing, Atlantic, June 1997 | Swing | 3:00 | Vocal swing (live) |
| Indigo Swing | Swing revival band | released 1998 | SecondHandSongs https://secondhandsongs.com/performance/452049 (search snippet; crowd-edited and the sole source) | Indigo Swing, 1998 | Indigo Swing |  | Swing revival |
| Swing Cats | Swing revival band | released 1999 | SecondHandSongs https://secondhandsongs.com/performance/220919/versions (search snippet; crowd-edited and the sole source) | Swing Cat Stomp, 1999 | Swing Cat Stomp |  | Swing revival |
| Veronica Martell | Vocal | released 1999 | SecondHandSongs https://secondhandsongs.com/performance/444877 (search snippet; crowd-edited and the sole source) | Big City Swing, 1999 | Big City Swing |  | Swing revival |

Dated candidates: 7 (fewer than 8)

Left out: Louis Jordan with Chris Barber (a SecondHandSongs title with no date read); the Rhythm Rockets (SecondHandSongs, no date); the 1946 Decca issue number (23610 was not confirmed).

### 1196. Saturday Night Fish Fry

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Louis Jordan and His Tympany Five (**first**) | Jordan alto saxophone and vocal | 1949-08-09 | DAHR https://adp.library.ucsb.edu/index.php/matrix/detail/2000303341/75124-_Saturday_night_fish_fry_part_2 (search snippet; matrices 75123 and 75124); Wikipedia | Decca (78, two parts), released 1949-10-08 per Wikipedia; issue number not confirmed |  | 3:12 and 2:48 (5:21 joined) | Jump blues |
| Gay Crosse and His Good Humor Six | Ellis Walsh credited as writer | 1949-08-16 | DAHR https://adp.library.ucsb.edu/index.php/mastertalent/detail/355537/Crosse_Gay (search snippet; Victor matrix D9VB-1181) | Victor 78, 1949; issue number not confirmed |  |  | Jump blues |
| Louis Jordan | Remake | released 1973 | Wikipedia https://en.wikipedia.org/wiki/Saturday_Night_Fish_Fry (re-recorded in 1973; the year is of the album, no session date) | I Believe in Music, 1973 | I Believe in Music |  | Jump blues remake |
| Five Guys Named Moe original London cast | Cast recording | 1991-02 / 1991-03 | NYPL catalogue (search snippet; recorded February to March 1991, London); track 12 on the Muziekweb CD listing | Five Guys Named Moe, First Night Records, 1991 | Five Guys Named Moe (Original London Cast Recording) |  | Stage cast jump blues |

Dated candidates: 4 (fewer than 8)

Left out: Eddie Williams and His Brown Buddies (recorded earlier in 1949 as an acetate; no date or issue found); the DAHR listing of Victor 22-0049 as Crosse's issue (not confirmed).

### 1197. Five Guys Named Moe

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Irv Carroll Orchestra (**first**) | Al Jennings vocal; Carroll on piano and Solovox | 1941-10-21 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200053574 (search snippet; Victor matrix BS-071197, New York) | Bluebird B-11390 (78), released 1941-12-12 per DAHR snippet |  |  | Dance-band novelty |
| Louis Jordan and His Tympany Five | Jordan alto saxophone and vocal; Dallas Bartley bass; Walter Martin drums | 1942-07-21 | DAHR https://adp.library.ucsb.edu/index.php/talent/refer/157856 (search snippet; Decca matrix 71132); Wikipedia gives January 1942 and Decca 8653 | Decca 8653 (78), 1943 |  |  | Jump blues |
| Joe Jackson | Jackson vocal and piano with a jump band | 1981-05 | Wikipedia https://en.wikipedia.org/wiki/Joe_Jackson%27s_Jumpin%27_Jive (Basing Street Studios, London; track 6) | Joe Jackson's Jumpin' Jive, A&M, released 1981-06-19 | Joe Jackson's Jumpin' Jive | 2:30 | Jump blues revival |
| Five Guys Named Moe original London cast | Cast recording | 1991-02 / 1991-03 | NYPL catalogue (search snippet; recorded February to March 1991, CTS and EZEE Studios, London); first track on every listing | Five Guys Named Moe, First Night Records, 1991 | Five Guys Named Moe (Original London Cast Recording) |  | Stage cast jump blues |

Dated candidates: 4 (fewer than 8)

Left out: Later Jordan broadcasts (not retail records); modern swing-band versions (none was verified).

### 1198. Ain't Nobody Here but Us Chickens

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Louis Jordan and His Tympany Five (**first**) | Jordan alto saxophone and vocal | 1946-06-26 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000301861 (search snippet; Decca matrix 73644, take 1A); Wikipedia | Decca (78), 1946; issue number not confirmed |  | 3:02 | Jump blues |
| Five Guys Named Moe original London cast | Cast recording | 1991-02 / 1991-03 | NYPL catalogue (search snippet; recorded February to March 1991, London); the Discogs LP listing has "There Ain't Nobody Here But Us Chickens" as track B9, not read in full | Five Guys Named Moe, First Night Records, 1991 | Five Guys Named Moe (Original London Cast Recording) |  | Stage cast jump blues |

Dated candidates: 2 (fewer than 8)

Left out: Phil Harris (Victor D7VB-0473, date not read), Pat Boone, James Brown, B.B. King, Leon McAuliffe, the Jaye Brothers, Lisa Stansfield, Wee Willie Harris and Asleep at the Wheel (named in snippets with no verified date or album).

### 1199. Beans and Cornbread

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Louis Jordan and His Tympany Five (**first**) | Jordan alto saxophone and vocal | 1949-04-12 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000303052 (search snippet; Decca matrix 74835); Discogs (recording date and 2:44) | Decca 24673 (78, coupled with "Chicky-Mo Craney Crow"), July 1949 per Rate Your Music |  | 2:44 | Jump blues |

Dated candidates: 1 (fewer than 8)

Left out: Matrix 73937 of 4 June 1947 (unissued at the time; Bear Family box only); the Five Guys Named Moe cast album (the song was not found on its track list); covers (none verified).

### 1200. Jack, You're Dead

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Louis Jordan and His Tympany Five (**first**) | Jordan alto saxophone and vocal; Carl Hogan guitar; Jesse Simpkins bass; Chris Columbus drums (DAHR) | 1946-10-10 | DAHR https://adp.library.ucsb.edu/index.php/mastertalent/detail/109210/Jordan_Louis?Matrix_page=100000 (search snippet; Decca matrix 73718); Wikipedia | Decca 23901 (78, B side), 1947 per Wikipedia |  | 2:43 | Jump blues |
| Aristokats | Male vocal duet with instrumental quartet | 1948-02-17 | DAHR https://adp.library.ucsb.edu/index.php/mastertalent/detail/359035/Aristokats (search snippet; Victor matrix D7VB-0467) | Victor 78, 1948; whether and when it was issued was not confirmed |  |  | Vocal group jive |
| Joe Jackson | Jackson vocal and piano with a jump band | 1981-05 | Wikipedia https://en.wikipedia.org/wiki/Joe_Jackson%27s_Jumpin%27_Jive (Basing Street Studios, London; track 2) | Joe Jackson's Jumpin' Jive, A&M, released 1981-06-19 | Joe Jackson's Jumpin' Jive | 2:46 | Jump blues revival |

Dated candidates: 3 (fewer than 8)

Left out: The Five Guys Named Moe cast album (the song was not found on its track list); modern swing-band versions (none was verified).

## Spotify matching (2026-12-08)

22 recordings matched; `tracks:verify` reports 0 issues.

Per tune: Hurry On Down 0, Caldonia 6, Choo Choo Ch'Boogie 6, Saturday Night Fish Fry 2, Five Guys Named Moe 3, Ain't Nobody Here but Us Chickens 2, Beans and Cornbread 1, Jack, You're Dead 2.

- Hurry On Down has no recordings: no Nellie Lutcher track came up, and Ruth Brown's only hit is a 1972 album, not the 1964 session. The app hides it until a recording is added.
- Five Guys Named Moe has no first recording on Spotify (Irv Carroll, 1941); it starts with Louis Jordan's 1942 side.

Left out: Van Morrison 1974, Manhattan Transfer 1997, Gay Crosse 1949, Jordan's 1973 remake, the Aristokats 1948 (no matching hits); the 1991 cast recording of Caldonia (only a Louis Jordan track on a same-named album came up).

The 1991 London cast rows are dated to the year (sessions February–March 1991). Indigo Swing, Swing Cats and Veronica Martell release years rest on SecondHandSongs only.
