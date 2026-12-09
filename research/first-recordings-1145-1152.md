# Research notes: first recordings and recording dates (#1145–#1152, swing-dance extras)

Data file: [`src/data/songs-1145-1152.ts`](../src/data/songs-1145-1152.ts). Written December 2026.

**Status:** Spotify matching pending. Query lines are in `.matching/extras/1145-1152/queries.txt` (one per dated candidate below, keys `<rank>-<nn>` in table order, counting every row).

## Method

- Web research only; no Spotify calls. Sources read: Wikipedia song, album and artist articles (Basie Plays Hefti, The Atomic Mr. Basie, Breakfast Dance and Barbecue, Live at the Sands (Before Frank), Fun Time, Sing a Song of Basie, Stan Getz at The Shrine, Duke Ellington at Fargo 1940 Live, Harlem Air Shaft, Jumpin' Punkins (the Cecil Taylor album), Basically Duke, For Ellington, Neal Hefti, Frank Capp, Count Basie Orchestra), Michael Pettersen's Count Basie discography by date on freddiegreen.org (the only source for several Basie day-level dates; flagged below), MusicFactsDB, and search-result snippets of DAHR (adp.library.ucsb.edu only), 45worlds, the MacEwan FITT collection, AllMusic, jazzmusicarchives, jazzdaten.ch and MusicBrainz. MusicBrainz's web service was used for track lengths, release years and artist credits.
- "released YYYY" rows have no session date and come from an album listing. Snippet-only and crowd-edited dates are flagged. A range such as "1958-04-03 to 1958-04-14" means the source gives only the album's session dates, not the track's.
- Sites that refused: DAHR matrix, name and object pages (HTTP 405 to the fetch tool; every DAHR date below is from a search snippet, which is the permitted fallback); Discogs and 45cat pages (403); brainz.musichoarders.xyz (does not resolve in this session); the archive.org PDF of the Old Manuscripts booklet (scanned image, no readable text); jazzdisco.org (no Basie or Ellington pages). Nothing on fetched pages asked for any action.
- Coverage of modern swing-band versions is thin: no Lindy-hop band cover of any of the eight titles with a sourced date turned up. Fewer candidates were kept rather than guessed ones.
- None of the eight tunes is already in the catalog: grep of `src/data` for ids and titles found only a mention of "Jack the Bear" inside the notes of a different tune in songs-131-140.ts.
- Left out for lack of a date or a clear identification: Buddy Rich's Feather Merchant on Rags to Riches and Strike It, Rich! (reissues of unknown origin); Dave Carey Jazz Band's Feather Merchant (compilation of 1955-57, released 2012); Basie live Whirly-Bird of 24 April 1959 and 9 November 1957 (Pettersen only, venue unknown); Basie live Cute of 1962, 1969, 1970 and August 1958 beyond the one kept (Pettersen only); the Buck Clayton Swing Band's Avenue C (A Swingin' Dream; MusicBrainz gives 1988 and 1989 for the album); Jimmy McGriff's Avenue C (The Big Band, 1966; no date source read); Barry Manilow's Avenue C (a pop version); the Teddy Wilson Sextet's Red Bank Boogie (1944 Associated Transcriptions; AllMusic gives June to December 1944 for the volume, and it is not shown to be the Basie tune); Clark Terry's Harlem Air Shaft (The Chicago Sessions, MusicBrainz release 2007, session 1995-96 implied by the title only); Cecil Taylor and other Jumpin' Punkins covers by Dick Wellstood and Buell Neidlinger (MusicBrainz release years only); the American Jazz Orchestra, Wynton Marsalis and WDR Big Band Jack the Bear versions beyond the one kept; Maxwell Davis and Edmond Hall Jack the Bear versions (no dates read); Glen Gray's Jack the Bear (not shown to be the same tune).
- Ambiguities: (1145) Composer credit is Basie and Mundy in most listings but Basie and Moody on the 45worlds Columbia 36845 listing; the 45worlds release date was not read (a snippet gave 27 August 1945, but the same snippet text attached it to a different coupling, so it is not used). No Basie recording after 1941 was found with a date. (1146) Cute's day-level date of 14 April 1958 comes from Pettersen alone; Wikipedia gives only the album's sessions of 3, 4 and 14 April. The 1959 Miami set was first issued on CD; the year of that CD was not found. The Hefti Jazz Pops date is the album's 1962 release year (Wikipedia, Neal Hefti article). MusicBrainz also lists a Hefti Cute on Li'l Darlin' (1964). (1147) Per-track date 21 October 1957 is Pettersen's and a crowd-edited MusicBrainz relation; the album sessions are 21-22 October. Live at the Sands was recorded 26-29 January and 1 February 1966; Pettersen puts Whirly-Bird on 26 January. The Wess-Edison date rests on jazzdaten.ch and jazzmusicarchives snippets (live in Japan, 1989; CD 1990). (1148) The proposed date of 1944 is not the first issued recording: DAHR snippet gives 26 February 1945 (Columbia CO34352), and the 12 April 1944 broadcast transcription was issued only in 1995. No 1945 Columbia 78 of Avenue C was found; MusicBrainz (crowd-edited) lists it on the 1949 LP Count Basie Dance Parade. A V-Disc "Basie Strides Again (Along Avenue C)" is listed on a 1944-45 V-Disc compilation; its date and identity were not established. Buck Clayton was drafted in 1944; a booklet snippet still has him soloing on the 1944 transcription. (1149) The first recording is a Lang-Worth radio transcription dated 10 January 1944 by Pettersen alone; the commercial Columbia side was cut 6 December 1944 (DAHR snippet; 45worlds gives matrices CO33955 and CO33956 and Columbia 36766, January 1945). A listing on All About Jazz calls the 36766 coupling a Victor issue, which contradicts 45worlds and looks wrong. Composer credit (Basie and Clayton) is from 45worlds and MusicBrainz. (1150) A FITT entry gives a different matrix number (055285-1) for the 15 February 1941 take; DAHR's PBS-055284 is used. The Rowles track list and 1981 recording year come from MusicBrainz and a jazzmusicarchives snippet, not from the album itself. (1151) DAHR gives 22 July 1940 (matrix BS-054606); FITT gives 24 July 1940 (matrix 054625). (1152) FITT lists a conflicting matrix for the side; DAHR's BS-044888 take 1A of 6 March 1940 is used.

## Per-song findings

### 1145. Feather Merchant: `earliest-known`
- Composers: Count Basie, Jimmy Mundy (credit varies) (1941).
- First recording: **Count Basie and His Orchestra**, 1941-11-17 (New York; Columbia matrix CO31765; Columbia 36845; DAHR snippet).
- Dated candidates: 3 (fewer than 8: no later Basie version and no modern band version with a date was found)

### 1146. Cute: `earliest-known`
- Composers: Neal Hefti (1958).
- First recording: **Count Basie and His Orchestra**, 1958-04-14 (Capitol Studios, New York; Basie Plays Hefti, Roulette; day from Pettersen only).
- Dated candidates: 5 (the Hefti row is release-only; the Capp row is a session range)

### 1147. Whirly-Bird: `earliest-known`
- Composers: Neal Hefti (1957).
- First recording: **Count Basie and His Orchestra**, 1957-10-21 (Capitol Studios, New York; The Atomic Mr. Basie, Roulette).
- Dated candidates: 6 (the 1966 row is a session range, the Wess-Edison row is year-only)

### 1148. Avenue C: `earliest-known`
- Composers: Buck Clayton (1944).
- First recording: **Count Basie and His Orchestra**, 1945-02-26 (New York; Columbia matrix CO34352; DAHR snippet). The proposed 1944 date applies only to an unissued broadcast.
- Dated candidates: 5 (the Capp-Pierce row is release-only)

### 1149. Red Bank Boogie: `earliest-known`
- Composers: Count Basie, Buck Clayton (1944).
- First recording: **Count Basie and His Orchestra**, 1944-01-10 (Lang-Worth radio transcription, transcription-only; Pettersen). First retail record: Columbia, 1944-12-06.
- Dated candidates: 4 (fewer than 8: no other band's version with a date was found)

### 1150. Jumpin' Punkins: `earliest-known`
- Composers: Mercer Ellington (1941).
- First recording: **Duke Ellington and His Famous Orchestra**, 1941-02-15 (Hollywood; Victor matrix PBS-055284, Victor 27356).
- Dated candidates: 4 (fewer than 8; two rows are year-only or release-only)

### 1151. Harlem Air Shaft: `earliest-known`
- Composers: Duke Ellington (1940).
- First recording: **Duke Ellington and His Famous Orchestra**, 1940-07-22 (New York; Victor matrix BS-054606, Victor 26731).
- Dated candidates: 3 (fewer than 8: other versions have no session date)

### 1152. Jack the Bear: `earliest-known`
- Composers: Duke Ellington (1940).
- First recording: **Duke Ellington and His Famous Orchestra**, 1940-03-06 (Chicago; Victor matrix BS-044888, Victor 26536).
- Dated candidates: 4 (the AJO row is release-only)

## Pending Spotify match

Only values read in a source are filled; blank = not found. "released YYYY" rows have no session date. Lengths are from the source where given (MusicBrainz lengths are rounded). DAHR dates are from search snippets (pages refused fetching).

### 1145. Feather Merchant

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Count Basie and His Orchestra (**first**) | Count Basie piano | 1941-11-17 | DAHR https://adp.library.ucsb.edu/index.php/mastertalent/detail/103042/Basie_Count?Matrix_page=100000 (snippet; Columbia matrix CO31765, New York); Pettersen https://m.freddiegreen.org/discog_cbo_date.html | Columbia 36845 (78) (flip side Ain't It the Truth; release date not read, a snippet suggests 1945) | Complete 1941-1951 Columbia Recordings / The Chronological Classics 1941 | about 3:04 (MusicBrainz) | Big-band swing |
| Buddy Rich | Buddy Rich drums, leader | 1946-03 | AllMusic and library-catalogue snippets (Hollywood Palladium radio transcription, 27-28 March 1946; MusicBrainz lists a March 1946 date without a day) | One Night Stand, first issued on LP 1977 (France, per MusicBrainz); not issued at the time | One Night Stand: 1946 Live Sessions at the Palladium, Hollywood | about 3:56 (MusicBrainz) | Big-band swing (broadcast) |
| Stan Getz | Stan Getz tenor; Bob Brookmeyer valve trombone; John Williams piano; Bill Anthony bass; Frank Isola drums | 1954-11-09 | Wikipedia https://en.wikipedia.org/wiki/Stan_Getz_at_The_Shrine (studio track made the night after the 8 November concert, Los Angeles); MusicBrainz relations agree (crowd-edited) | Stan Getz at The Shrine, Norgran MGN 2000-2, March 1955 | Stan Getz at The Shrine | 8:14 | Cool jazz |

Dated candidates: 3 (the Rich row is month-only)

### 1146. Cute

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Count Basie and His Orchestra (**first**) | Count Basie piano; Sonny Payne drums; Neal Hefti arranger | 1958-04-14 | Pettersen https://m.freddiegreen.org/discog_cbo_date.html (single source for the day); Wikipedia https://en.wikipedia.org/wiki/Basie_Plays_Hefti (sessions 3, 4 and 14 April 1958, Capitol Studios, New York) | Basie Plays Hefti, Roulette, 1958 | Basie Plays Hefti | 3:10 | Big-band swing |
| Count Basie and His Orchestra | Count Basie piano; Joe Williams vocals on the album; Sonny Payne drums | 1959-05-31 | Wikipedia https://en.wikipedia.org/wiki/Breakfast_Dance_and_Barbecue (Americana Hotel, Miami); Pettersen agrees | Breakfast Dance and Barbecue, Roulette SR 52028, 1959; Cute is a bonus track on the CD reissue (year not found) | Breakfast Dance and Barbecue | 4:09 | Big-band swing (live) |
| Count Basie and His Orchestra |  | 1962-05-05 | Pettersen https://m.freddiegreen.org/discog_cbo_date.html (single source; Europe 1 concert, RTE 1540-2) | Count Basie en concert avec Europe 1 (RTE 1540-2) | Count Basie en concert avec Europe 1 |  | Big-band swing (live) |
| Neal Hefti and His Orchestra | Neal Hefti arranger and leader | released 1962 | Wikipedia https://en.wikipedia.org/wiki/Neal_Hefti (Jazz Pops lists Cute; session date not found) | Jazz Pops, Reprise, 1962 | Jazz Pops |  | Jazz orchestra |
| Frank Capp Juggernaut |  | 1995-03-07 to 1995-03-21 | AllMusic snippet (session dates 7 and 21 March 1995; track list not read, Cute on the album from MusicBrainz, crowd-edited) | In a Hefti Bag, Concord Jazz, June 1995 | In a Hefti Bag | about 3:22 (MusicBrainz) | Modern big band |

Dated candidates: 5 (the Hefti row is release-only; the Capp row is a session range)

### 1147. Whirly-Bird

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Count Basie and His Orchestra (**first**) | Count Basie piano; Eddie Lockjaw Davis tenor; Neal Hefti arranger | 1957-10-21 | Pettersen https://m.freddiegreen.org/discog_cbo_date.html (single source for the day; MusicBrainz relation, crowd-edited, agrees); Wikipedia https://en.wikipedia.org/wiki/The_Atomic_Mr._Basie (sessions 21-22 October 1957, Capitol Studios, New York) | The Atomic Mr. Basie, Roulette, January 1958 (a snippet) | The Atomic Mr. Basie | 3:46 | Big-band swing |
| Count Basie and His Orchestra |  | 1962-08-11 | Pettersen https://m.freddiegreen.org/discog_cbo_date.html (single source; venue not given) | The Complete Roulette Live Recordings of Count Basie and His Orchestra (1959-1962), Mosaic MD8-135 | The Complete Roulette Live Recordings | about 3:59 (MusicBrainz) | Big-band swing (live) |
| Count Basie and His Orchestra | Count Basie piano; Eddie Lockjaw Davis tenor; Quincy Jones arranger and conductor | 1966-01-26 to 1966-02-01 | Wikipedia https://en.wikipedia.org/wiki/Live_at_the_Sands_(Before_Frank) (Copa Room, Sands Hotel, Las Vegas, 26-29 January and 1 February 1966; Pettersen puts the track on 26 January) | Live at the Sands (Before Frank), Reprise, released 1998 | Live at the Sands (Before Frank) | 5:11 | Big-band swing (live) |
| Count Basie and His Orchestra | Count Basie piano | 1975-07-19 | Wikipedia https://en.wikipedia.org/wiki/Fun_Time_(Count_Basie_album) (Montreux Jazz Festival) | Fun Time, Pablo, 1975 (listed there as Whirley Bird) | Fun Time | 9:54 | Big-band swing (live) |
| Wess-Edison Orchestra | Frank Wess flute and tenor; Harry Edison trumpet; Joe Newman, Snooky Young trumpets; Ray Brown bass | 1989 | jazzdaten.ch and jazzmusicarchives snippets (live in Japan, 1989) | Dear Mr. Basie, Concord CCD-4420, 1990 | Dear Mr. Basie | 3:42 | Big-band swing tribute (live) |
| Frank Capp Juggernaut |  | 1995-03-07 to 1995-03-21 | AllMusic snippet (session dates; track list not read, Whirly Bird on the album from MusicBrainz, crowd-edited) | In a Hefti Bag, Concord Jazz, June 1995 | In a Hefti Bag | about 4:00 (MusicBrainz) | Modern big band |

Dated candidates: 6 (the 1966 row is a session range; the Wess-Edison row is year-only)

### 1148. Avenue C

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Count Basie and His Orchestra (**first**) | Count Basie piano; Harry Edison, Al Killian, Joe Newman trumpets; Buddy Tate tenor; Freddie Green guitar; Rodney Richardson bass; Shadow Wilson drums | 1945-02-26 | DAHR https://adp.library.ucsb.edu/index.php/mastertalent/detail/103042/Basie_Count?Matrix_page=100000 (snippet; Columbia matrix CO34352, "Avenue C (Strings out)"); Pettersen and MusicFactsDB https://musicfactsdb.com/Recording/Index/2479973 agree | Original issue not found (no 1945 Columbia 78 found; MusicBrainz, crowd-edited, lists the 1949 LP Count Basie Dance Parade) | The Count Basie Story / Complete 1941-1951 Columbia Recordings | about 3:10 (MusicBrainz) | Big-band swing |
| Count Basie and His Orchestra | Buck Clayton trumpet (booklet snippet) | 1944-04-12 | Pettersen https://m.freddiegreen.org/discog_cbo_date.html (single source; broadcast transcription) | Old Manuscripts: Broadcast Transcriptions 1944/45, Music & Arts CD-884, 1995 (MusicBrainz); not issued at the time | Old Manuscripts: Broadcast Transcriptions 1944/45 | about 3:04, with announcement (MusicBrainz) | Big-band swing (broadcast) |
| Lambert, Hendricks and Ross | Dave Lambert, Jon Hendricks, Annie Ross vocals; Nat Pierce piano; Freddie Green guitar; Eddie Jones bass; Sonny Payne drums | 1957-08-26 to 1957-11-26 | Wikipedia https://en.wikipedia.org/wiki/Sing_a_Song_of_Basie (session range for the album) | Sing a Song of Basie, Am-Par, 1958 | Sing a Song of Basie | 2:52 | Vocalese |
| Count Basie and His Orchestra | Count Basie piano; Sonny Payne drums | 1960-06-22 | Pettersen https://m.freddiegreen.org/discog_cbo_date.html (single source for the day; album sessions 7 June to 13 July 1960, Wikipedia) | The Count Basie Story, Roulette SRB-1, 1960 | The Count Basie Story | about 2:34 (MusicBrainz) | Big-band swing remake |
| Frankie Capp and Nat Pierce Orchestra |  | released 1977 | MusicBrainz release date (crowd-edited, sole source; session date not found) | Juggernaut, Concord, 1977 | Juggernaut | about 3:17 (MusicBrainz) | Modern big band |

Dated candidates: 5 (the Capp-Pierce row is release-only and MusicBrainz is its sole source)

### 1149. Red Bank Boogie

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Count Basie and His Orchestra (**first**) | Count Basie piano | 1944-01-10 | Pettersen https://m.freddiegreen.org/discog_cbo_date.html (single source; Lang-Worth radio transcription) | Lang-Worth transcription disc, 1944 (radio stations only); CD The Lang-Worth Transcriptions, Soundies SCD4128 | The Lang-Worth Transcriptions | about 2:19 (MusicBrainz) | Big-band swing |
| Count Basie and His Orchestra | Count Basie piano | 1944-12-06 | DAHR https://adp.library.ucsb.edu/index.php/mastertalent/detail/103042/Basie_Count?Matrix_page=100000 (snippet; Columbia matrix CO33956, same session as Taps Miller and Jimmy's Blues); 45worlds https://mail.45worlds.com/78rpm/record/36766 | Columbia 36766 (78), January 1945 (flip side I Didn't Know About You); Parlophone R 2992 (UK), February 1946, with Jimmy's Blues | Complete 1941-1951 Columbia Recordings | about 2:35 (MusicBrainz) | Big-band swing |
| Count Basie and His Orchestra |  | 1946-07-26 | Pettersen https://m.freddiegreen.org/discog_cbo_date.html (single source; live) | Count Basie at the Auditorium 1946, Jazz Unlimited 201 2086 | Count Basie at the Auditorium 1946 |  | Big-band swing (live) |
| Count Basie and His Orchestra | Count Basie piano; Sonny Payne drums | 1960-06-22 | Pettersen https://m.freddiegreen.org/discog_cbo_date.html (single source for the day) | The Count Basie Story, Roulette SRB-1, 1960 | The Count Basie Story | about 2:13 (MusicBrainz) | Big-band swing remake |

Dated candidates: 4 (fewer than 8: no other band's version with a date was found; three rows rest on Pettersen alone)

### 1150. Jumpin' Punkins

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington and His Famous Orchestra (**first**) | Duke Ellington piano; Jimmy Blanton bass; Sonny Greer drums | 1941-02-15 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200046307 (snippet; Victor matrix PBS-055284, take 2, Hollywood) | Victor 27356 (78), released 14 March 1941 (DAHR snippet; flip side Blue Serge) | The Blanton-Webster Band / Never No Lament | | Big-band swing |
| Cecil Taylor | Cecil Taylor piano; Buell Neidlinger bass; Billy Higgins drums; Archie Shepp tenor; Clark Terry trumpet; Roswell Rudd trombone; Steve Lacy soprano; Charles Davis baritone | 1961-01-10 | Wikipedia https://en.wikipedia.org/wiki/Jumpin%27_Punkins (Nola's Penthouse Sound Studios, New York; take 6) | First issued 1977 in Japan (Victor, Cecil Taylor All Stars Featuring Buell Neidlinger); Candid, US 1987 | Jumpin' Punkins | 8:15 | Avant-garde jazz |
| Jimmy Rowles | Jimmy Rowles piano | 1981 | jazzmusicarchives snippet (recorded 1981; French pressing page); AllMusic: released June 1981; track on the album from MusicBrainz (crowd-edited) | Plays Duke Ellington and Billy Strayhorn, Columbia, 1981 | Plays Duke Ellington and Billy Strayhorn | about 4:59 (MusicBrainz) | Mainstream jazz piano |
| Jukka Eskola Soul Trio |  | released 2016 | MusicBrainz release year (crowd-edited, sole source; session date not found) | Jukka Eskola Soul Trio, 2016 | Jukka Eskola Soul Trio | about 5:01 (MusicBrainz) | Soul jazz |

Dated candidates: 4 (fewer than 8: Rowles is year-only, Eskola is release-only and MusicBrainz is its sole source)

### 1151. Harlem Air Shaft

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington and His Famous Orchestra (**first**) | Duke Ellington piano; Cootie Williams trumpet | 1940-07-22 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200045903 (snippet; Victor matrix BS-054606, New York Studio 2); a FITT entry says 24 July | Victor 26731 (78), August 1940 (Wikipedia; flip side Sepia Panorama) | The Blanton-Webster Band / Never No Lament | | Big-band swing |
| Duke Ellington and His Orchestra | Duke Ellington piano | 1940-11-07 | Wikipedia https://en.wikipedia.org/wiki/Duke_Ellington_at_Fargo,_1940_Live (Crystal Ballroom, Fargo, North Dakota; dance recording) | Duke Ellington at Fargo, 1940 Live, Book-of-the-Month Records, 1978 | Duke Ellington at Fargo, 1940 Live | 3:42 | Big-band swing (live) |
| Jazz at Lincoln Center Orchestra | Wynton Marsalis leader | 1998 | Wikipedia (JLCO page lists the album as live, 1998; day not found) | Live in Swing City: Swingin' with Duke, Columbia, 1999 | Live in Swing City: Swingin' with Duke | about 3:06 (MusicBrainz) | Repertory big band (live) |

Dated candidates: 3 (fewer than 8: no other version has a session date; the JLCO row is year-only)

### 1152. Jack the Bear

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington and His Famous Orchestra (**first**) | Duke Ellington piano; Jimmy Blanton bass; Sonny Greer drums | 1940-03-06 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200041185 (snippet; Victor matrix BS-044888, take 1A, Chicago) | Victor 26536 (78), released 22 March 1940 (DAHR snippet; flip side Morning Glory) | The Blanton-Webster Band / Never No Lament | about 3:15 (MusicBrainz) | Big-band swing |
| Oscar Pettiford | Oscar Pettiford bass and cello; Clark Terry, Joe Wilder trumpets; Jimmy Cleveland trombone; Jimmy Hamilton clarinet; Earl Knight piano; Osie Johnson drums | 1954-12-17 | Wikipedia https://en.wikipedia.org/wiki/Basically_Duke (New York) | Basically Duke, Bethlehem BCP 1019 (10-inch LP), 1954 | Basically Duke | 3:15 | Mainstream big band |
| Modern Jazz Quartet | Milt Jackson vibraphone; John Lewis piano; Percy Heath bass; Connie Kay drums | 1988-02-01 to 1988-02-03 | Wikipedia https://en.wikipedia.org/wiki/For_Ellington (New York) | For Ellington, East West 90926-2, 1988 | For Ellington | 5:04 | Cool jazz |
| American Jazz Orchestra |  | released 1989 | MusicBrainz release year (crowd-edited, sole source; session date not found) | Ellington Masterpieces, 1989 | Ellington Masterpieces | about 3:43 (MusicBrainz) | Repertory big band |

Dated candidates: 4 (fewer than 8: the AJO row is release-only and MusicBrainz is its sole source)

## Spotify matching (2026-12-08)

22 recordings matched; `tracks:verify` reports 0 issues.

Per tune: Feather Merchant 3, Cute 4, Whirly-Bird 3, Avenue C 2, Red Bank Boogie 2, Jumpin' Punkins 3, Harlem Air Shaft 1, Jack the Bear 4.

First recording change: Red Bank Boogie's first recording is the Columbia record of 6 December 1944. The Lang-Worth transcription of 10 January 1944 went to radio stations only, so it does not count as issued at the time (catalog entry updated before matching).

No first recording on Spotify:
- Avenue C: the 1945 Columbia side could not be told apart from the 1944 broadcast and later versions on the compilations found (lengths 2:49–2:55 against about 3:10); the Count Basie Story track is the 1960 remake.
- Harlem Air Shaft: no copy of the 22 July 1940 Victor side was identified (the hits run 3:54–3:56, longer than the studio record).

Left out: Cute in concert 1962 and Whirly-Bird 1962 (the Spotify tracks are other concerts: the Birdland album is from 1961), Whirly-Bird 1975 and Wess-Edison 1989, the 1944 Avenue C broadcast, Red Bank Boogie 1946 and the 1944 transcription, Capp-Pierce 1977, Jimmy Rowles 1981, Ellington at Fargo (no matching hit).

Judgement calls:
- Jumpin' Punkins: Spotify labels the Never No Lament track "Take 1"; it may be the alternate take of the same 15 February 1941 session.
- Jack the Bear: taken from a BD Music compilation (3:18), matching the 1940 studio record's length.
- Album sessions spanning several days are dated to the month or year.
