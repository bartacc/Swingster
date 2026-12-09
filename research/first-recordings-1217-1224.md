# Research notes: first recordings and recording dates (#1217–#1224, swing-dance extras)

Data file: [`src/data/songs-1217-1224.ts`](../src/data/songs-1217-1224.ts). Written December 2026.

**Status:** Spotify matching pending. Query lines are in `.matching/extras/1217-1224/queries.txt` (one per dated candidate below, keys `<rank>-<nn>` in table order, counting every row).

## Method

- Web research only; no Spotify calls and no `tracks:*` scripts. Sources read: Wikipedia song, album and artist articles (R. M. Blues, Roy Milton, Hey! Ba-Ba-Re-Bop, The Train Kept A-Rollin', Tiny Bradshaw, Well Oh Well, Big Jay McNeely, (Mama) He Treats Your Daughter Mean, Teardrops from My Eyes, Ruth Brown, Swing!, and the albums Ella Swings Lightly, Sweet and Sour Tears, Roll with the Punches, Get Your Wings, Just Won't Burn, You're Mine You), jazzdisco.org's Atlantic discography pages for 1950, 1952 and 1953 and its Savoy 1948 page, the Freddie Green Basie discography page, Tim's Blackcat (Tiny Bradshaw), Spontaneous Lunacy (Well Oh Well, The Deacon's Hop), Honking Duck (Roy Milton), a Pancocojams blog excerpt on the Baba Leba records, the Masterworks Broadway Swing! page, and MusicBrainz's search API for later cover lists. Search-result snippets were used for DAHR, SecondHandSongs, 45worlds, AllMusic and JazzMusicArchives.
- "released YYYY" rows have no session date and come from an album, label or cover-list listing. Snippet-only and crowd-edited dates are flagged. A month-only date means the source gives no day.
- Sites that refused or failed: DAHR matrix and object pages (HTTP 403 or 405; every DAHR date below is from a search snippet, the permitted fallback; the Burnette matrix NA 9426 page was found but its date not read); SecondHandSongs (403, snippets only); AllMusic and JazzMusicArchives (bot check); 45worlds (host did not resolve; snippets only). Nothing on fetched pages asked for any action. MusicBrainz is crowd-edited; where it is the sole source for a row's identity or date, the row says so.
- Lengths for later covers and for the 1945 to 1951 originals without a Wikipedia length are MusicBrainz lengths (crowd-edited), rounded.
- Left out for lack of a verified date or identification: see each tune's "Left out" line.
- None of the eight tunes is already in the catalog: a grep of `src/data` for each title (and variants) found no song entry. Ranks 1217–1224 were free (the last was 1216).
- Ambiguities: (1217) the session date, 22 December 1945, rests on Honking Duck alone; Wikipedia dates the song 1946. (1218) Wikipedia calls "Hey! Ba-Ba-Re-Bop" a partial rewriting of Helen Humes's "Be-Baba-Leba" (Philo 106, recorded August 1945, which entered the charts 14 December 1945), and Jim Wynn's "Ee-Bobaliba" (4 Star 1026, c. September to October 1945) is also earlier; a blog says the Baba Leba songs and Hampton's are different songs musically and lyrically. Hampton (DAHR snippet, 1 December 1945) is kept as first; if the melody is the same, Humes's August 1945 side is the first. (1219) the session is 6 October 1951 (Wikipedia) or July 1951 (Tim's Blackcat); only the year is used. (1220) Wikipedia and Spontaneous Lunacy say the song is built on "San Fernando Valley" (Crosby, Decca matrix L 3275, 29 December 1943 per a DAHR snippet); the melody was not compared. The 8 February 1950 session date is from Tim's Blackcat alone. (1221) the proposed 1949 is the issue year; jazzdisco.org gives 13 December 1948 for the session, a blog quoting Dawson 15 December and AllMusic's compilation 29 November and 1 December; jazzdisco also lists a 29 November 1948 title "Sunday Dinner (Deacon's Hop)" (Savoy 698, issued 1949 after Savoy 685) that could not be identified as the same tune. (1222) the proposed Basie record does not exist: the only 1937 version is a WOR broadcast from the Savoy Ballroom (30 June 1937), first issued on LP long afterwards, so the first recording is left unknown (`firstRecording: null`). (1223) a 1958 Ruth Brown remake is dated only by Wikipedia's singles table. (1224) Brown's session month is September 1950 with no day; Wynonie Harris's 18 October 1950 session is from MusicBrainz and SecondHandSongs, both crowd-edited, and neither could be checked against a discography.

## Per-song findings

### 1217. R.M. Blues: `earliest-known`
- Composer: Roy Milton.
- First recording: **Roy Milton and His Solid Senders**, 1945-12-22 (Honking Duck, sole source for the day).
- Dated candidates: 5

### 1218. Hey! Ba-Ba-Re-Bop: `earliest-known`
- Composers: Lionel Hampton and Curley Hamner.
- First recording: **Lionel Hampton and His Orchestra**, 1945-12-01 (DAHR, search snippet). Earlier possibly related records: Helen Humes "Be-Baba-Leba" (Philo 106, August 1945) and Jim Wynn "Ee-Bobaliba" (4 Star 1026, 1945); see ambiguities.
- Dated candidates: 4 (fewer than 8: only verifiable versions are listed)

### 1219. The Train Kept A-Rollin': `earliest-known`
- Composers: Tiny Bradshaw, Lois Mann (Syd Nathan) and Howard Kay.
- First recording: **Tiny Bradshaw and His Orchestra**, 1951 (October 6 per Wikipedia, July per Tim's Blackcat).
- Dated candidates: 4 (fewer than 8: only verifiable versions are listed)

### 1220. Well Oh Well: `earliest-known`
- Composers: Tiny Bradshaw, Lois Mann and Henry Bernard (credits conflict).
- First recording: **Tiny Bradshaw and His Orchestra**, 1950-02-08 (Tim's Blackcat).
- Dated candidates: 4 (fewer than 8: only verifiable versions are listed)

### 1221. Deacon's Hop: `earliest-known`
- Composer: Big Jay McNeely.
- First recording: **Big Jay McNeely and His Blue Jays**, 1948-12-13 (jazzdisco.org).
- Dated candidates: 4 (fewer than 8: only verifiable versions are listed)

### 1222. Shout and Feel It: unknown (`firstRecording: null`)
- Composer: Count Basie.
- First recording: none issued at the time was found. The earliest dated performance on record is the WOR broadcast from the Savoy Ballroom, 1937-06-30 (not a retail record).
- Dated candidates: 2 (fewer than 8: only verifiable versions are listed)

### 1223. Mama, He Treats Your Daughter Mean: `earliest-known`
- Composers: Herb Lance, Johnny Wallace (later credits add Charles Singleton).
- First recording: **Ruth Brown**, 1952-12-19.
- Dated candidates: 5

### 1224. Teardrops from My Eyes: `earliest-known`
- Composer: Rudy Toombs.
- First recording: **Ruth Brown**, 1950-09 (session day not found).
- Dated candidates: 7

## Pending Spotify match

Only values read in a source are filled; blank = not found. Lengths are from the source where given. DAHR dates are from search snippets (pages refused fetching).

### 1217. R.M. Blues

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Roy Milton and His Solid Senders (**first**) | Milton drums and vocal | 1945-12-22 | Honking Duck https://honkingduck.com/discography/artist/roy_milton_solid_senders (sole source for the day; Specialty 504A, flip "Rhythm Cocktail"); Wikipedia https://en.wikipedia.org/wiki/R._M._Blues (1946, Juke Box and Specialty) | Juke Box, then Specialty 504 (78), 1945 to 1946 |  | about 3:00 | Jump blues |
| Fenton Robinson |  | released 1989 | MusicBrainz (crowd-edited; sole source for the year and track) https://musicbrainz.org/ws/2/recording?query=recording:%22R.M.%20Blues%22; AllMusic search lists Robinson among the versions | Special Road, 1989 | Special Road | 4:47 | Blues |
| Bobby Radcliff |  | released 1991 | MusicBrainz (crowd-edited; sole source) | Universal Blues, 1991 | Universal Blues | 3:35 | Blues |
| Floyd McDaniel and the Blues Swingers |  | released 1994 | MusicBrainz (crowd-edited; AllMusic search lists McDaniel but gives no year) | Let Your Hair Down!, 1994 | Let Your Hair Down! | 3:17 | Jump blues |
| Jimmie Vaughan |  | released 2010 | MusicBrainz (crowd-edited; release date 2010-06-01; AllMusic search lists Vaughan) | Plays Blues, Ballads and Favorites, 2010 | Plays Blues, Ballads and Favorites | 3:55 | Blues |

Dated candidates: 5 (fewer than 8)

Left out: Jimmy McCracklin (compilation releases only, recording date unknown), Johnny Otis (a Monterey live set released 1993 but recorded earlier), Lefty Dizz, Mickey Champion with Roy Milton (1950s Miltone material), Roy Milton's "New R.M. Blues" and "Answer to R.M. Blues" (different recordings, undated), Billy Price and Nico and the Rhythm Dudes (no year read). No earlier record of the melody was found.

### 1218. Hey! Ba-Ba-Re-Bop

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Lionel Hampton and His Orchestra (**first**) | Hampton vocal; Herbie Fields alto saxophone | 1945-12-01 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000270432 (search snippet; Decca matrix L 4009, Los Angeles); Wikipedia https://en.wikipedia.org/wiki/Hey!_Ba-Ba-Re-Bop ("late 1945") | Decca 18754 (78, coupled with "Slide, Hamp, Slide"), January 1946 |  | 2:57 | Jump blues |
| Tex Beneke with the Glenn Miller Orchestra |  | released 1946 | Wikipedia https://en.wikipedia.org/wiki/Hey!_Ba-Ba-Re-Bop (number 4 pop chart, 1946); no session date or label read | Single, 1946 |  |  | Big-band swing |
| The New York Allstars |  | released 1999 | MusicBrainz (crowd-edited; sole source) | The New York Allstars Play Lionel Hampton Volume One: Hey Ba-Ba-Re-Bop!!, 1999 | The New York Allstars Play Lionel Hampton Volume One: Hey Ba-Ba-Re-Bop!! | 5:25 | Mainstream jazz |
| Terry Gibbs |  | released 2002 | MusicBrainz (crowd-edited; sole source) | From Me to You: A Tribute to Lionel Hampton, 2002 | From Me to You: A Tribute to Lionel Hampton | 3:57 | Vibraphone tribute |

Dated candidates: 4 (fewer than 8)

Left out: Helen Humes "Be-Baba-Leba" (Philo 106, August 1945) and Jim Wynn "Ee-Bobaliba" (4 Star 1026, 1945): a related earlier song, possibly the same melody, not listed as a candidate because one source says it is a different song; Wynonie Harris "Hey-Ba-Ra-Re-Bop" (Hamp-Tone, no date); Hampton's later live and compilation versions (Olympia 1961 to 1966, Newport All Stars 1976, Giants of Jazz 2003; MusicBrainz release dates only, no session dates); Louis Prima, Leon McAuliffe (1946 per an album title), the Squadronaires, the Blue Diamonds (1963), Ted Herold (1960), Lola Dee, Swing Cats (2000), Billy Bros Jumpin' Orchestra, King Pleasure and the Biscuit Boys, B# Big Band and Matt Wilson (2012): found only as MusicBrainz entries with compilation dates, not checked against a session.

### 1219. The Train Kept A-Rollin'

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Tiny Bradshaw and His Orchestra (**first**) |  | 1951 | Wikipedia https://en.wikipedia.org/wiki/The_Train_Kept_A-Rollin%27 (6 October 1951, Cincinnati); Tim's Blackcat https://tims.blackcat.nl/messages/tiny_bradshaw.htm (July 1951); conflict, so year only | King 4497 (78 and 45, coupled with "Knockin' Blues"), December 1951 |  | 2:45 | Jump blues |
| Johnny Burnette's Rock and Roll Trio | Paul Burlison guitar | 1956-07-02 | Wikipedia https://en.wikipedia.org/wiki/The_Train_Kept_A-Rollin%27 (Bradley's Barn, Nashville); DAHR matrix NA 9426 page found by search https://adp.library.ucsb.edu/index.php/matrix/refer/2000347512 (date not read) | Coral single (coupled with "Honey Hush"), September 1956 |  | 2:17 | Rockabilly |
| The Yardbirds | Jeff Beck guitar | 1965-09 | Wikipedia https://en.wikipedia.org/wiki/The_Train_Kept_A-Rollin%27 (Memphis and New York, September 1965) | Having a Rave Up, Epic, 15 November 1965 | Having a Rave Up | 3:28 | British blues rock |
| Aerosmith |  | 1973-12 | Wikipedia https://en.wikipedia.org/wiki/The_Train_Kept_A-Rollin%27 (Record Plant, New York, 17 December 1973 to 14 January 1974; month of the first day used) | Get Your Wings, Columbia, 15 March 1974 | Get Your Wings | 5:33 | Hard rock |

Dated candidates: 4 (fewer than 8)

Left out: the Yardbirds' "Stroll On" (October 1966, new lyrics), Screaming Lord Sutch and the Savages (1965, little in common per Wikipedia), Scotty McKay Quintet (1968), Motörhead (no year read), Led Zeppelin (live only), Jimmy Page's 1988 Outrider sessions version; no modern swing or jump-band version with a sourced date was found. No earlier record of the melody was found; Wikipedia says only that the lyrics borrow from "Cow-Cow Boogie" (1942).

### 1220. Well Oh Well

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Tiny Bradshaw and His Orchestra (**first**) | Bradshaw vocal | 1950-02-08 | Tim's Blackcat https://tims.blackcat.nl/messages/tiny_bradshaw.htm (sole source for the day); Spontaneous Lunacy https://www.spontaneouslunacy.net/tiny-bradshaw-well-oh-well-king-4357/ (King 4357, April 1950) | King 4357 (78, coupled with "I Hate You"), 1950 |  | about 2:40 | Jump blues |
| Moon Mullican |  | released 1950 | Wikipedia https://en.wikipedia.org/wiki/Well_Oh_Well ("covered the song, also on the King label, in 1950"); no session date | King single, 1950 |  | 2:19 to 3:04 (MusicBrainz lists several lengths) | Western swing |
| Ray Condo and His Ricochets |  | released 1995 | MusicBrainz (crowd-edited; sole source for year and track) and a SecondHandSongs search snippet listing the group among covers | Swing Brother Swing, 1995 | Swing Brother Swing | 2:28 | Rockabilly and jump |
| Roomful of Blues |  | released 2025 | SecondHandSongs https://secondhandsongs.com/performance/2015771 (search snippet; crowd-edited); MusicBrainz agrees | Steppin' Out!, 2025 | Steppin' Out! | 2:45 | Jump blues band |

Dated candidates: 4 (fewer than 8)

Left out: other "Well Oh Well" titles on MusicBrainz that are different songs (Lowell Fulson, Tom Principato, Syl Johnson, Joe Turner 1967 "Well Oh Well" and others, not checked as this tune), the Blasters, Asleep at the Wheel and the Lazy Jumpers (no confirmation they cover Bradshaw's song). The Crosby "San Fernando Valley" recording (Decca matrix L 3275, 29 December 1943, DAHR snippet) is the related earlier record; its melody was not compared with Bradshaw's.

### 1221. Deacon's Hop

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Big Jay McNeely and His Blue Jays (**first**) | McNeely tenor saxophone; Britt Woodman trombone; Devonia Williams piano | 1948-12-13 | jazzdisco.org https://www.jazzdisco.org/savoy-records/discography-1948/ (Los Angeles, matrix SLA502-1); a blog quoting Jim Dawson gives 15 December; AllMusic's compilation gives 29 November and 1 December | Savoy 685 (78, coupled with "Artie's Jump"), January 1949 |  | about 2:50 | Honking tenor instrumental |
| Big Jay McNeely | Live remake | 1957 | Deaddisc https://deaddisc.com/ot/Live_At_Birdland_1957.htm (title and search snippet; recording date not read; album first issued 1992) | Live at Birdland 1957, 1992 | Live at Birdland 1957 |  | Honking tenor instrumental |
| Big Jay McNeely | Live remake | 1962 | Wikipedia https://en.wikipedia.org/wiki/Big_Jay_McNeely (recorded live at a Manhattan Beach, California club in 1962); JazzMusicArchives snippet (Warner Bros. 1523, track B3, 1963) | Recorded Live at Cisco's, Warner Bros. 1523, 1963 | Recorded Live at Cisco's |  | Honking tenor instrumental |
| Big Jay McNeely and the Bad Boys | Remake; Gregor Hilden guitar | released 1999 | JazzMusicArchives https://www.jazzmusicarchives.com/album/big-jay-mcneely/big-jay-mcneely-and-the-bad-boys-deacons-hop-since-1949 (search snippet; track 2 "Deacon's Hop") | Deacon's Hop Since 1949, 1999 | Deacon's Hop Since 1949 |  | Rhythm and blues |

Dated candidates: 4 (fewer than 8)

Left out: Savoy 698 "Sunday Dinner" (29 November 1948; jazzdisco lists "(Deacon's Hop)" after the title, unconfirmed as the same tune and issued after Savoy 685); McNeely's 1955 remake "Big Jay's Hop" (one Blues Blast mention); Ronnie Magri and His New Orleans Jazz Band (2002 per MusicBrainz), Joe Smith and the Spicy Pickles (2016) and the other MusicBrainz entries, which are compilation reissues with no session dates.

### 1222. Shout and Feel It

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Count Basie and His Orchestra | Broadcast, not a retail record; not a first recording | 1937-06-30 | Freddie Green discography https://m.freddiegreen.org/discog_cbo_date.html (6/30/37, Everest FS 318); NYPL catalogue and DAHR search snippets (WOR Mutual broadcast from the Savoy Ballroom) | Count Basie at the Savoy Ballroom, Everest FS 318 (LP, first issued as Alamac 2412 per Grove), decades later | Count Basie at the Savoy Ballroom 1937 | 2:20 to 2:25 | Swing |
| Casey MacGill and the Swing! cast | "Kitchen Mechanics' Night Out / Shout and Feel It" medley | released 2000 | Wikipedia https://en.wikipedia.org/wiki/Swing! (Sony Classical, 18 January 2000); MusicBrainz (crowd-edited) for the track | Swing! original Broadway cast recording, 2000 | Swing! | 4:49 | Broadway swing revue |

Dated candidates: 2 (fewer than 8)

Left out: the Basie band's other issues of the same broadcast (Super Chief 1972, Swing Kids soundtrack 1993, The Golden Years Volume 1 and others, all reissues of broadcast or transcription sources); the Savory Collection 1935 to 1940 (2018) track (date not read); Swing City Giants 1999 and Tom Cunningham Orchestra (MusicBrainz only). The Everest LP and Alamac issue are not retail records of the time, so no first recording is given.

### 1223. Mama, He Treats Your Daughter Mean

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Ruth Brown (**first**) | Taft Jordan trumpet; Mickey Baker guitar; Connie Kay drums | 1952-12-19 | jazzdisco.org https://www.jazzdisco.org/atlantic-records/discography-1952/ (New York, matrix 960); Wikipedia https://en.wikipedia.org/wiki/(Mama)_He_Treats_Your_Daughter_Mean (14 January 1953 release) | Atlantic 986 (78, coupled with "R.B. Blues"), January 1953 |  | 2:50 | Rhythm and blues |
| Ruth Brown | Remake | released 1958 | Wikipedia https://en.wikipedia.org/wiki/Ruth_Brown (singles table, "re-makes"; the only source, label not read; "I'll Step Aside" on the flip) | Single, 1958 |  |  | Rhythm and blues |
| Ruth Brown | Remake | released 1962 | Wikipedia https://en.wikipedia.org/wiki/(Mama)_He_Treats_Your_Daughter_Mean (re-recorded 1962, number 99 pop); singles table, flip "Hold My Hand" | Single, 1962 |  |  | Rhythm and blues |
| Sarah Vaughan |  | released 1962 | Wikipedia https://en.wikipedia.org/wiki/You%27re_Mine_You (Roulette, March 1962; recorded 1962) | You're Mine You, Roulette, 1962 | You're Mine You | 2:39 | Vocal jazz |
| Susan Tedeschi |  | released 1998 | Wikipedia https://en.wikipedia.org/wiki/Just_Won%27t_Burn (10 February 1998; recorded 1997) | Just Won't Burn, 1998 | Just Won't Burn | 4:43 | Blues rock |

Dated candidates: 5 (fewer than 8)

Left out: Anita Wood (1960), Delaney and Bonnie (1970) and Koko Taylor (1975), named in Wikipedia with no album or session; Big Maybelle, Marva Wright, Annie Ross, the Swingin' Swamis (2007) and the Jive Aces (2017) (MusicBrainz entries only, no verified date); Ruth Brown's 1984 and 1988 albums (not identified as new recordings). "One Dime Blues" is a different song.

### 1224. Teardrops from My Eyes

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Ruth Brown (**first**) | Budd Johnson tenor saxophone | 1950-09 | jazzdisco.org https://www.jazzdisco.org/atlantic-records/discography-1950/ (New York, matrix 514, September 1950); Wikipedia https://en.wikipedia.org/wiki/Teardrops_from_My_Eyes | Atlantic 919 (78 and 45, coupled with "Am I Making the Same Mistake Again"), October 1950 |  |  | Rhythm and blues |
| Wynonie Harris with Lucky Millinder and His Orchestra |  | 1950-10-18 | MusicBrainz and SecondHandSongs https://secondhandsongs.com/performance/556108 (search snippet); both crowd-edited, not checked against a discography | King 4419 (78), October 1950 (Spontaneous Lunacy master index) |  |  | Jump blues |
| Ella Fitzgerald | With the Marty Paich Dek-tette | 1958-11-22 | Wikipedia https://en.wikipedia.org/wiki/Ella_Swings_Lightly (recorded 22 and 23 November 1958; the day of this track not given) | Ella Swings Lightly, Verve, 1958 | Ella Swings Lightly | 3:45 | Vocal jazz |
| Louis Prima and Keely Smith |  | released 1960 | MusicBrainz (crowd-edited; sole source) | Louis Prima Digs Keely Smith, 1960 | Louis Prima Digs Keely Smith | 2:55 | Swing |
| Ray Charles |  | released 1964 | Wikipedia https://en.wikipedia.org/wiki/Sweet_%26_Sour_Tears (March 1964) | Sweet and Sour Tears, 1964 | Sweet and Sour Tears | 3:29 | Soul and R&B |
| B.B. King |  | released 1983 | MusicBrainz (crowd-edited; sole source for the year) | Blues 'n' Jazz, 1983 | Blues 'n' Jazz | 5:07 | Blues |
| Van Morrison |  | released 2017 | Wikipedia https://en.wikipedia.org/wiki/Roll_with_the_Punches_(Van_Morrison_album) (22 September 2017) | Roll with the Punches, 2017 | Roll with the Punches | 3:54 | Blues and R&B |

Dated candidates: 7 (fewer than 8)

Left out: Louis Jordan (1950 to 1951 per a Chronological Classics title; no session date), Bill Haley and the Saddlemen (recorded 1951 for Atlantic, released 2006; no session date read), Rex Allen, June Hutton, Gene Autry with Jo Stafford, Lucky Millinder, Hawkshaw Hawkins, Ella Mae Morse (1954 to 1955), Jerry Butler (1960), Jimmy Witherspoon (1964), Brother Jack McDuff (Tobacco Road, 1967), Jools Holland with George Benson (2002), the New York Ska-Jazz Ensemble and others: named in Wikipedia or MusicBrainz lists with no session date or only compilation years.

## Spotify matching (2026-12-09)

17 recordings added; `tracks:verify` reports 0 issues.

- First recordings found for 1217, 1219, 1220, 1221 and 1224. For 1221 the date is given as 1948-12 because the sources disagree on the day (the Spotify title says 12-01-48).
- 1218: Hampton's Decca tracks on Spotify run 3:18 to 3:20 against 2:57 in the notes, so the first recording was not added. Beneke and Gibbs were added.
- 1222 Shout and Feel It: no recordings. There is no first recording; the Basie broadcast could not be identified on Spotify, and the Swing! cast track is a medley.
- 1223: Ruth Brown's 1953 original can't be told apart from her 1958 and 1962 remakes, so it is skipped. Vaughan and Tedeschi were added.
- Skipped: Moon Mullican (several lengths, version unclear); Wynonie Harris's Teardrops (only a DJ-show track); and Fenton Robinson, Radcliff, Vaughan (Jimmie), New York Allstars, Ray Condo, the later McNeely live albums, Prima and Smith, and Ray Charles (no hit).
