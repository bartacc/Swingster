# Research notes: first recordings and recording dates (#1233–#1240, swing-dance extras)

Data file: [`src/data/songs-1233-1240.ts`](../src/data/songs-1233-1240.ts). Written December 2026.

**Status:** Spotify matching pending. Query lines are in `.matching/extras/1233-1240/queries.txt` (one per dated candidate below, keys `<rank>-<nn>` in table order, counting every row). #1237 is not in the data file (see Method).

## Method

- Web research only; no Spotify calls and no `tracks:*` scripts. Sources read: Wikipedia song, album and artist articles (Sixty Minute Man, Rocket 88, Jimmy Liggins, Five Foot Two Eyes of Blue, Yes Sir That's My Baby (song), Yessir That's My Baby (album), Doctor Jazz, Don't Go to Strangers), originals.be (Cadillac Boogie), songswithearlierhistories.com, the jazzdisco.org Firehouse Five Plus Two discography, castalbums.org. Search-result snippets were used for DAHR, SecondHandSongs, 45worlds, MusicBrainz and a few blog or catalogue pages.
- "released YYYY" rows have no session date and come from an album or label listing. Snippet-only and crowd-edited dates are flagged. A month-only date means the source gives no day.
- Sites that refused or failed: DAHR matrix and object pages (HTTP 405; every DAHR date below is from a search snippet, the permitted fallback), SecondHandSongs (403, snippets only), Wikipedia has no article for "Black Bottom" or "Hindustan" under the names tried (404). Nothing on fetched pages asked for any action. MusicBrainz is crowd-edited; where it is the sole source for a row's identity or date, the row says so.
- Lengths are given only where a source states them (Wikipedia track listings, a BnF catalogue entry, a library catalogue); otherwise blank.
- Left out for lack of a verified date or identification: see each tune's "Left out" line.
- **#1237 Running Wild is already in the catalog** as #482 "Runnin’ Wild" (`src/data/songs-481-500.ts`, from JazzStandards.com; first recording Original Memphis Five, 1922). It was left out of the new file; the file keeps its name and its header names the missing number. The other seven tunes were not found in `src/data` under their titles or common alternates (checked: Sixty Minute Man, Rocket 88, Yes Sir That's My Baby, Five Foot Two, Has Anybody Seen My Girl, Black Bottom, Doctor Jazz, Dr. Jazz, Hindustan; the only hits were an unrelated Dr. Jazz album title in the notes of #921–#940 and Johnny Dodds's "Black Bottom Stompers" band name in #861–#880).
- Ambiguities: (1234) the proposed first, Jackie Brenston, is not the earliest record of the tune: Jimmy Liggins's "Cadillac Boogie" (Specialty 521) is called its model by originals.be and songswithearlierhistories.com and a "direct forerunner" by Wikipedia, but no source compares the melodies and no session date was found (1947 per originals.be, 1948 per Wikipedia's discography); Brenston's session is 3 or 5 March 1951; Haley's session is June (Holiday Records article) or July 1951 (Wikipedia). (1235) Gene Austin's 24 April 1925 DAHR session is the earliest found, not documented as the first. (1236) the earliest found is Art Gillham with Lanin's Red Heads, 19 October 1925 (Wikipedia and DAHR snippet), not Gene Austin or the California Ramblers; Austin's DAHR date is 11 December 1925 on the release listing and 30 November 1925 on his artist page; a 1914 song of the same title credited to Percy Wenrich and Jack Mahoney is mentioned by Wikipedia and was not checked. (1238) Joe Candullo's Plaza record is dated only "approximately" 22 June 1926 in DAHR and is a week before Hamp's, so the proposed Johnny Hamp is probably not first but may be if the Candullo date is wrong; the proposed Art Hickman could not be tied to the tune. (1239) the proposed first, King Oliver, is not first: Morton's 16 December 1926 session predates both of Oliver's 1927 sessions; Oliver's April 1927 record is listed as "Not issued" under Vocalion 1113, and the July 1927 session is a remake. (1240) the 1918 dating of Smith's Victor record rests on a DAHR snippet and SecondHandSongs.

## Per-song findings

### 1233. Sixty Minute Man: `documented`
- Composers: Billy Ward and Rose Marks.
- First recording: **The Dominoes**, 1950-12-30 (Wikipedia and others); Federal 12022, 2:31.
- Dated candidates: 7

### 1234. Rocket 88: `earliest-known`
- Composer: Jackie Brenston (Ike Turner uncredited).
- First recording: **Jimmy Liggins and His Drops of Joy**, "Cadillac Boogie", 1947 (originals.be; 1948 per Wikipedia), Specialty 521 (see ambiguities). Under the title "Rocket 88": Jackie Brenston and His Delta Cats, 1951-03-03 or 05, Chess 1458, 2:48.
- Dated candidates: 5 (fewer than 8: only verifiable versions are listed)

### 1235. Yes Sir, That's My Baby: `earliest-known`
- Composers: Walter Donaldson (music) and Gus Kahn (lyrics).
- First recording: **Gene Austin** with Billy "Uke" Carpenter, 1925-04-24 (DAHR, search snippet), Victor 19656.
- Dated candidates: 7 (fewer than 8: only verifiable versions are listed)

### 1236. Five Foot Two, Eyes of Blue (Has Anybody Seen My Girl?): `earliest-known`
- Composers: Ray Henderson (music), Sam M. Lewis and Joe Young (lyrics).
- First recording: **Lanin's Red Heads** with Art Gillham, 1925-10-19 (Wikipedia; DAHR snippet, Columbia matrix W141156).
- Dated candidates: 8

### 1238. Black Bottom: `earliest-known`
- Composers: Ray Henderson (music), B. G. DeSylva and Lew Brown (lyrics).
- First recording: **Joe Candullo and His Everglades Orchestra**, about 1926-06-22 (DAHR snippet, "approximately"); month used.
- Dated candidates: 3 (fewer than 8: only verifiable versions are listed)

### 1239. Doctor Jazz: `documented`
- Composer: Joe "King" Oliver (Walter Melrose also credited).
- First recording: **Jelly Roll Morton and His Red Hot Peppers**, 1926-12-16 (DAHR snippet, Victor matrix BVE-37257, "Doctor Jazz stomp"). King Oliver's own versions: 1927-04-22 and 1927-07-15.
- Dated candidates: 4 (fewer than 8: only verifiable versions are listed)

### 1240. Hindustan: `earliest-known`
- Composers: Harold Weeks (music) and Oliver G. Wallace (lyrics); DAHR lists Weeks as composer and Wallace as lyricist.
- First recording: **Joseph C. Smith's Orchestra**, 1918-07-29 (DAHR snippet; SecondHandSongs snippet agrees), Victor 18507.
- Dated candidates: 7 (fewer than 8: only verifiable versions are listed)

## Pending Spotify match

Only values read in a source are filled; blank = not found. DAHR dates are from search snippets (pages refused fetching).

### 1233. Sixty Minute Man

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| The Dominoes (**first**) | Billy Ward's vocal group | 1950-12-30 | Wikipedia https://en.wikipedia.org/wiki/Sixty_Minute_Man; a blog and a discography listing (search snippets) give the same date | Federal 12022 (78), March to May 1951 (Wikipedia says May 1951; one listing says March) |  | 2:31 | Rhythm and blues vocal group |
| Hardrock Gunter and Roberta Lee |  | released 1951 | Wikipedia https://en.wikipedia.org/wiki/Sixty_Minute_Man (year only; label and date not found) | Single, 1951; label not found |  |  | Country and rockabilly duet |
| Jerry Lee Lewis |  | 1957 | Wikipedia https://en.wikipedia.org/wiki/Sixty_Minute_Man (year only; a Sun listing, search snippet, calls the 1957 take a cover) | Sun session; issue not found |  |  | Rock and roll |
| Dick Curless |  | released 1966 | Wikipedia https://en.wikipedia.org/wiki/Sixty_Minute_Man | The Soul of Dick Curless, 1966 | The Soul of Dick Curless |  | Country |
| Rufus Thomas |  | released 1970 | SecondHandSongs https://secondhandsongs.com/work/61984/versions (search snippet, crowd-edited, sole source; April 1970) | Single or album not read |  |  | Rhythm and blues |
| Clarence Carter |  | released 1973 | Wikipedia https://en.wikipedia.org/wiki/Sixty_Minute_Man (album Sixty Minutes With Clarence Carter, 1973); SecondHandSongs snippet says May 1973 | Sixty Minutes With Clarence Carter, 1973 | Sixty Minutes With Clarence Carter |  | Southern soul |
| The Persuasions |  | released 1977 | Wikipedia https://en.wikipedia.org/wiki/Sixty_Minute_Man; SecondHandSongs snippet also gives 1977 | Chirpin', 1977 | Chirpin' |  | A cappella soul |

Dated candidates: 7 (fewer than 8)

Left out: the York Brothers (1951), Bill Haley and His Comets (live), the Trammps (SecondHandSongs snippet says 1975; Wikipedia says 1972, so conflicting), Piano Red (1970), Jerry Lee Lewis's 1973 remake (SecondHandSongs snippet, 15 February 1973), James Booker (1976), Charles Tyler (1979), Rockapella (1992), Daddy Cool and Huey Lewis (undated or live). No modern swing version with a sourced date was found.

### 1234. Rocket 88

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Jimmy Liggins and His Drops of Joy (**first**; "Cadillac Boogie") |  | 1947 | originals.be http://www.originals.be/en/originals/807 (1947; Brenston said he modeled "Rocket 88" on it); Wikipedia https://en.wikipedia.org/wiki/Jimmy_Liggins lists it as 1948 and calls it a direct forerunner; no session date found | Specialty 521 (coupled with "Tear Drop Blues"), 1948 |  |  | Jump blues |
| Jackie Brenston and His Delta Cats | Ike Turner's Kings of Rhythm; Brenston vocal; Raymond Hill tenor sax; Willie Kizart guitar | 1951-03-03 or 1951-03-05 | Wikipedia https://en.wikipedia.org/wiki/Rocket_88 (gives both dates); Memphis Recording Service | Chess 1458 (coupled with "Come Back Where You Belong"), March 1951 |  | 2:48 | Rhythm and blues |
| Bill Haley and His Saddlemen |  | 1951 | Wikipedia https://en.wikipedia.org/wiki/Rocket_88 says July 1951; a Holiday Records article and a search snippet say June 1951 (release 14 June per one snippet); year only | Holiday (78, coupled with "Tear Stains on My Heart"), 1951; issue number not read |  |  | Rockabilly and western swing |
| James Cotton | Jimmy Cotton Blues Quartet: James Madison guitar, Otis Spann piano, S. P. Leary drums | 1965-12 | A Rhino 1992 compilation credit and MusicBrainz (crowd-edited; "Chicago, Dec. 1965"); one discography gives release 1965, others 1966 | Chicago/The Blues/Today! Vol. 2, Vanguard VRS-9217, 1966 | Chicago/The Blues/Today! Vol. 2 |  | Chicago blues |
| Buster Poindexter |  | released 1994 | Wikipedia https://en.wikipedia.org/wiki/Buster%27s_Happy_Hour (label listed as Rhino/Forward there, Atlantic on All About Jazz) | Buster's Happy Hour, 1994 | Buster's Happy Hour |  | Jump blues revival |

Dated candidates: 5 (fewer than 8)

Left out: Pete Johnson's "Rocket Boogie '88'" (1948, named by Wikipedia; not read or compared), Ike Turner's 2001 revival and the Downchild Blues Band (1981), Juke Jumpers (1980), Johnny Mars (1982), Deluxe Blues Band (1983) (named by originals.be with a year; albums not confirmed), Bob Hall and George Green (live, 1978), Mitch Woods and His Rocket 88s (a band name, not shown to be this tune), Little Richard's "Good Golly, Miss Molly" (borrows only the piano intro). No modern swing version with a sourced date was found.

### 1235. Yes Sir, That's My Baby

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Gene Austin (**first**) | Billy "Uke" Carpenter ukulele | 1925-04-24 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/800006724 (search snippet; Victor matrix B-32469, New York) | Victor 19656 (78) |  |  | Vocal dance-band pop |
| Ace Brigode and His 14 Virginians |  | 1925-06-02 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000030334 (search snippet; Columbia matrix W140569; earlier takes 30 April 1925; master 2 June) | Columbia 398-D (78) |  |  | Dance band |
| Coon-Sanders Original Nighthawk Orchestra | Carleton Coon vocal (Wikipedia) | 1925-07-28 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/800007468 (search snippet; Victor matrix BVE-33200, Camden) | Victor 19745 (78) |  |  | Dance band |
| Margaret Young |  | 1925-08-12 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000219946 (search snippet; Brunswick matrix E16117-E16119, New York) | Brunswick (issue number read only for an Australian release) |  |  | Vaudeville vocal |
| Etta Jones |  | 1960-06-21 | Wikipedia https://en.wikipedia.org/wiki/Don%27t_Go_to_Strangers (album recorded in one session, Van Gelder Studio) | Don't Go to Strangers, Prestige, 1960 | Don't Go to Strangers | 4:23 | Vocal jazz |
| Frank Sinatra |  | released 1966 | Wikipedia https://en.wikipedia.org/wiki/Yes_Sir,_That%27s_My_Baby_(song) (album Strangers in the Night; no session date read) | Strangers in the Night, Reprise, 1966 | Strangers in the Night |  | Pop vocal |
| Count Basie and Oscar Peterson | Basie and Peterson pianos | 1978-02-21 | Wikipedia https://en.wikipedia.org/wiki/Yessir,_That%27s_My_Baby_(album) and a library finding aid (21 or 22 February 1978, Hollywood) | Yessir, That's My Baby, Pablo, 1978 | Yessir, That's My Baby | 5:35 | Mainstream jazz |

Dated candidates: 7 (fewer than 8)

Left out: Blossom Seeley (Columbia W140608), Ben Bernie (Brunswick, 10 August 1925), Benny Krueger (31 August 1925), Gennett's Andy Razaf (28 April 1925), Plaza's Arthur Hall and Lou Gold (5 May 1925) and other 1925 sides (DAHR titles seen, dates not all read or the versions near-duplicates); Eddie Cantor (Decca 69144; date not read; Wikipedia says 1930), Ricky Nelson (1960), the Sensations (1956), the Four Aces (1957), Hale and the Hushabyes (1964), Bing Crosby (1956 radio). No modern swing version with a sourced date was found.

### 1236. Five Foot Two, Eyes of Blue (Has Anybody Seen My Girl?)

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Lanin's Red Heads (**first**) | Art Gillham vocal | 1925-10-19 | Wikipedia https://en.wikipedia.org/wiki/Five_Foot_Two,_Eyes_of_Blue; DAHR https://adpprod2.library.ucsb.edu/index.php/matrix/refer/2000030920 (search snippet; Columbia matrix W141156) | Columbia (78); issue number not read |  |  | Dance band |
| Art Landry and His Orchestra |  | 1925-11-17 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/800007893 (Victor matrix BVE-33617; date from a search snippet of the Victor 19850 listing) | Victor 19850 (78) |  |  | Dance band |
| Golden Gate Orchestra (the California Ramblers) | Arthur Hall and John Ryan vocal | 1925-11-24 | DAHR https://adpprod1.library.ucsb.edu/index.php/matrix/refer/2000157547 (search snippet; Edison matrix 10693) | Edison 51661 (disc) |  |  | Hot dance band |
| Frank Harris | Pseudonym; orchestra not named in the snippet | 1925-12-08 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000031130 (search snippet; Columbia matrix W141366) | Columbia (78); issue number not read |  |  | Vocal with dance band |
| Gene Austin | Billy "Uke" Carpenter and orchestra | 1925-12-11 | DAHR https://adpprod2.library.ucsb.edu/index.php/objects/refer/14836 (Victor 19899 release listing, search snippet; matrix BVE-34103, take 3); Austin's DAHR artist page says 30 November 1925; 45worlds says 11 December | Victor 19899 (78, coupled with "Sleepy Time Gal") |  |  | Vocal pop |
| Henry Busse and His Orchestra |  | 1937-01-29 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000358059 (search snippet; Decca matrix C 91115, Chicago) | Decca 1285 (78) |  |  | Swing-era dance band |
| Guy Lombardo and His Royal Canadians |  | 1949-03-16 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000303017 (search snippet; Decca matrix 74800, New York) | Decca (78); issue number not read |  |  | Sweet dance band |
| Firehouse Five Plus Two |  | released 1951 | jazzdisco.org https://www.jazzdisco.org/firehouse-five-plus-two/discography/ (lists Good Time Jazz 52, "Mississippi Rag / Five Foot Two", 1951; no session date; the listed title lacks "Eyes of Blue") | Good Time Jazz 52 (78), 1951 |  |  | Trad jazz revival |

Dated candidates: 8

Left out: Benny Krueger (Brunswick E16811 and E1756), Rube Bloom with Esther Walker, Esther Walker (Brunswick E17130 and E17153), Ernie Golden, Arthur Fields and Eddie Peabody (Plaza, 18 November 1925), Hugh and Shug (14 July 1937), Lenny Dee, the Westcoasters, Sammy Kaye, the Madcaps (Decca matrices, dates not read), Nick Lucas, Bing Crosby (1962 medley), Patty Pravo (1968). Searches for swing-era versions (Goodman, Condon and others) found none with a date.

### 1238. Black Bottom

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Joe Candullo and His Everglades Orchestra (**first**) |  | 1926-06 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000489742 (search snippet; Plaza matrix 6679, "approximately 6/22/1926", New York); month only | Plaza (78); issue number not read |  |  | Hot dance band |
| Johnny Hamp's Kentucky Serenaders |  | 1926-06-28 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/800009964 (search snippet; Victor matrix BVE-35724, take 5, New York) | Victor 20101 (78, coupled with "Lucky Day" by George Olsen), released 13 August 1926 per SecondHandSongs (search snippet) |  |  | Hot dance band |
| Frank Harris and Howard Lanin's Orchestra | Frank Harris is Irving Kaufman | 1926-06-29 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000032115 (search snippet; Columbia matrix W142354, New York) | Columbia 689-D (78) |  |  | Vocal with dance band |

Dated candidates: 3 (fewer than 8)

Left out: the Astorites (Fred Rich's Hotel Astor Orchestra, Columbia 142598) and Harold Stern's Hotel Belleclaire Orchestra (Edison 11162): dates not read; May Singhi Breen and Peter De Rose (Plaza 6833; date not read); Perry Bradford's "Original Black Bottom Dance" (1919 song, OKeh 74428, a different tune); Jelly Roll Morton's "Black Bottom Stomp" (1926, different tune); the 1954 A Star Is Born soundtrack and the 1977 Australian cast album of The 20's and All That Jazz (listed on castalbums.org, not read). No Art Hickman recording was found. No revival-band version with a sourced date was found.

### 1239. Doctor Jazz

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Jelly Roll Morton and His Red Hot Peppers (**first**; "Doctor Jazz stomp") | Webster Hotel, Chicago | 1926-12-16 | DAHR https://adpprod2.library.ucsb.edu/index.php/matrix/refer/800011510 (search snippet; Victor matrix BVE-37257, take 3) | Victor 20415 per a secondary discography (not confirmed on DAHR); later Bluebird B-10255 (reissue, 1939) |  | 3:24 (BnF catalogue) | New Orleans jazz |
| King Oliver and His Dixie Syncopators | Chicago | 1927-04-22 | DAHR https://adpprod1.library.ucsb.edu/index.php/matrix/refer/2000235465 (search snippet; Brunswick matrix C800-C802); Syncopated Times discography gives the same date | A Vocalion 1113 listing for this title is marked "Not issued" on DAHR; issue unconfirmed |  |  | New Orleans jazz |
| King Oliver and His Dixie Syncopators | Remake | 1927-07-15 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000224455 (search snippet; Brunswick matrix E6212-E6214; "Remake" noted; location unclear, New York per one note) | Brunswick; issue number not read |  |  | New Orleans jazz |
| Louis Armstrong | Peanuts Hucko clarinet, Trummy Young trombone, Billy Kyle piano | 1959-09 to 1959-10 | A listing and notes on Satchmo Plays King Oliver (search snippets): Radio Recorders, Hollywood, end of September to early October 1959 | Satchmo Plays King Oliver, Audio Fidelity AFSD 5930, 1960 (as "Dr. Jazz") | Satchmo Plays King Oliver | 2:38 | Dixieland |

Dated candidates: 4 (fewer than 8)

Left out: Chris Barber, Harry Connick Jr., the Dutch Swing College Band and the Bonzo Doo Dah Dog Band (1969, Tadpoles) are named in Wikipedia with no date or album read for the first three; Morton's 1939 Library of Congress remarks (no remake found); other Morton sessions. The "Dr. Jazz" LP series (broadcast material, decades later) is a different thing.

### 1240. Hindustan

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Joseph C. Smith's Orchestra (**first**) |  | 1918-07-29 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/700007204 (search snippet; Victor matrix B-22080, New York, take 2); SecondHandSongs (search snippet) agrees | Victor 18507 (78, coupled with "'N' Everything") |  |  | Dance orchestra |
| Jockers Brothers | Violin and piano duet (per DAHR snippet) | 1918-08-20 | DAHR https://adpprod1.library.ucsb.edu/index.php/matrix/refer/2000025791 (search snippet; Columbia matrix 78010) | Columbia; issue number not read |  |  | Violin and piano |
| Henry Burr and Albert Campbell |  | 1918-08-21 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000025796 (search snippet; Columbia matrix 78015, New York, take 2) | Columbia A2661 (78) |  |  | Vocal duet |
| All Star Trio |  | 1918-09 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000153465 (search snippet; Edison matrix 6353; dated between 6 and 18 September 1918; month used) | Edison 50477 (disc) |  |  | Instrumental trio |
| Green Brothers' Xylophone Orchestra |  | 1918-12 | DAHR https://adpprod1.library.ucsb.edu/index.php/matrix/refer/2000198873 (search snippet; OKeh matrix 506, "approximately Dec. 1918") | OKeh 1155 (vertical-cut disc) |  |  | Novelty xylophone |
| Alvino Rey and His Orchestra |  | 1941-04-14 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200049840 (Victor matrix BS-063352; date from a search-result summary, page text not read) | Bluebird; issue number not read |  |  | Swing band |
| Artie Shaw and His Orchestra | Fredda Gibson vocal | 1942-01-20 | DAHR https://adp.library.ucsb.edu/index.php/objects/refer/25824 (Victor 27798 release listing, search snippet; matrix BS-071704) | Victor 27798 (78, coupled with "Somebody Nobody Loves"), released 20 February 1942 |  |  | Swing band |

Dated candidates: 7 (fewer than 8)

Left out: Jack Delaney and His New Orleans Jazz Babies (1954), Billy Maxted and His Manhattan Jazz Band (1955), the Chris Barber Jazz Band (1974, said to be released more than ten years after recording) and the Preservation Hall Jazz Band (1983) (SecondHandSongs snippet only; no album or session read); the Three Suns (Victor D7VB-0664, date not read); Corelli Windeatt and the London Dance Orchestra (Columbia 76666, date not read). Searches for ODJB and Whiteman versions found none.

## Spotify matching (2026-12-09)

18 recordings added; `tracks:verify` reports 0 issues. KNOWN_OK entries were added for "Cadillac Boogie" (the source tune) and the Firehouse Five's "Five Foot Two" (short title).

- First recordings found for 1233 (the Dominoes; a 1975 reissue track is used because another track carries a 1950-01-01 date, earlier than the session), 1234 ("Cadillac Boogie"), 1236 (Lanin's Red Heads) and 1239 (Morton).
- 1235: the Gene Austin tracks run 2:28 and 2:51, so the version can't be identified and the first recording is skipped. Margaret Young's track says "Recorded June 1925", against 1925-08-12 in the notes, so it is skipped.
- 1238: Candullo's tracks run 2:44 and 2:49, which may be different takes, so the first recording is skipped. Hamp is added.
- 1239: the King Oliver track is dated to the issued July 1927 remake.
- 1240: Joseph C. Smith's first recording had no hit. The All Star Trio track carries a Spotify date (1918-02-05) earlier than its session, so it was dropped. Alvino Rey's lengths vary, so it is skipped. Artie Shaw is added.
- Skipped: Bill Haley's "Rocket 88" (credited to the Comets on compilations, so the version is unclear); James Cotton (compilation tracks of varying length); Rufus Thomas (Part 2 only); Dick Curless (a medley); Gene Austin's "Five Foot Two" (lengths vary); and Lombardo, Busse, Frank Harris, Clarence Carter, Buster Poindexter and Louis Armstrong (no clear hit).

## Follow-up research (2026-12-09)

Details are in `research/open-questions-1137-1243-part2.md`.

- 1234 Cadillac Boogie: 1947 is the session year (San Diego Reader, Ace Records, originals.be). Specialty 521 was released in January 1948 (Spontaneous Lunacy listing). No session day was found.
- 1235 Yes Sir, That's My Baby: Gene Austin (24 April 1925) remains the earliest found and is "most often cited as the original" (Pop Archives); not documented as first.
