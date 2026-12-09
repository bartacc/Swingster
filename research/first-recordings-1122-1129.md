# Research notes: first recordings and recording dates (#1122–#1129, swing-dance extras)

Data file: [`src/data/songs-1122-1129.ts`](../src/data/songs-1122-1129.ts). Written December 2026.

**Status:** Spotify matching pending. Query lines are in `.matching/extras/1122-1129/queries.txt` (one per dated candidate below, keys `<rank>-<nn>` in table order, counting every row).

## Method

- Web research only; no Spotify calls. Sources read: Wikipedia song, album and artist articles (My Babe, Ain't That a Shame, Hands Off (song), Rock Around the Clock, Sonny Dae and His Knights, Drown in My Own Tears, Honky Tonk (instrumental), Everybody Dance the Honky Tonk, Send for Me (song), Two's Company, Love Is Strange, Beat & Soul, Wild Life (Wings album), I Never Loved a Man the Way I Love You, Mad Dogs & Englishmen, Dinah '63, Rock 'n' Roll (John Lennon album), Cheap Trick at Budokan, Nancy & Lee), a Lula Reed biography page, and search-result snippets of DAHR, MusicFactsDB, MusicBrainz, SecondHandSongs, Blues Hall of Fame, an Organissimo forum thread and a Priscilla Bowman fan history.
- "released YYYY" rows have no session date and come from Wikipedia (album or single year) or a catalogue listing. Snippet-only and crowd-edited dates are flagged.
- Sites that refused: SecondHandSongs (403 on direct fetch; used as search snippets only); DAHR matrix pages answered 405 to direct fetch (snippets only). A few guessed Wikipedia titles answered 404 (My Babe (Willie Dixon song), My Babe (Little Walter song), Send for Me (Nat King Cole song), Ain't That a Shame and 11 Others) and were not retried under other hosts. Nothing on fetched pages asked for any action.
- Coverage of modern swing-band versions is thin: none turned up with a sourced date. Searches for Brian Setzer, Big Bad Voodoo Daddy and Roomful of Blues versions found nothing sourced. Several tunes therefore have few candidates (1124: one; 1127 and 1125: three).
- None of the eight titles is already in the catalog (grep of `src/data` for ids and titles).
- Ambiguities: (1122) My Babe is adapted from the gospel song This Train; Sister Rosetta Tharpe recorded This Train on 1939-01-10 (DAHR, Decca matrix 64882, New York). It is treated as a different song, so Little Walter stays first; (1124) the session date 1955-09-04 rests on one fan history, so only 1955 is used; (1125) Sonny Dae and His Knights (20 March 1954, sources conflict between late 1953 and March 1954) precede Haley's 12 April 1954 session; (1126) Lula Reed's 1951 record was titled I'll Drown in My Tears and its 14 December 1951 date rests on one biography page; (1127) the Honky Tonk session of 16 June 1956 is placed in New York by Ruppli's discography but Clifford Scott recalled a Cincinnati jam; (1129) Bo Diddley's unissued May 1956 recording precedes Mickey and Sylvia's but was not issued until 2007, so it is not counted as the first recording.

## Per-song findings

### 1122. My Babe: `documented`
- Composers: music Willie Dixon; lyrics none credited separately (1955).
- Origin: Chicago blues written by Willie Dixon for Little Walter, recorded on 25 January 1955 and issued on Checker; Dixon's only R&B number one, adapted from the gospel song This Train.
- First recording: **Little Walter**, 1955-01-25. Wikipedia and the Blues Hall of Fame give 25 January 1955 (Lockwood and Caston guitars, Dixon bass, Below drums), issued February 1955 (length 2:44). An unissued 1954 attempt is mentioned by the Blues Foundation. This Train (Tharpe, 1939) is the model but a different song.
- Facts: see the data file.
- Sources: Wikipedia: My Babe https://en.wikipedia.org/wiki/My_Babe ; Blues Hall of Fame https://blues.org/?p=14063 ; DAHR: Decca matrix 64882 https://adp.library.ucsb.edu/index.php/matrix/refer/2000292995
- Dated candidates: 5

### 1123. Ain't That a Shame: `documented`
- Composers: music Fats Domino, Dave Bartholomew (1955).
- First recording: **Fats Domino**, 1955-03-15 (Master Recorders, Hollywood; Imperial, 14 April 1955; 2:24; Wikipedia).
- Dated candidates: 5

### 1124. Hands Off: `documented`
- Composers: music Jay McShann (Wikipedia; some listings add Priscilla Bowman) (1955).
- First recording: **Jay McShann and Priscilla Bowman**, 1955 (Vee-Jay; a fan history says 1955-09-04 in Chicago; single source, not used).
- Dated candidates: 1 (fewer than 8: no cover with a sourced date was found)

### 1125. Rock Around the Clock: `documented`
- Composers: music Max C. Freedman, James E. Myers (written late 1952).
- First recording: **Sonny Dae and His Knights**, 1954-03-20 (Philadelphia, Arcade 123; Wikipedia, dates in sources conflict). Bill Haley's session followed on 1954-04-12.
- Dated candidates: 3 (fewer than 8: many pop and rock covers exist but none with a session date from a source read)

### 1126. Drown in My Own Tears: `documented`
- Composers: music Henry Glover (1951).
- First recording: **Lula Reed with Sonny Thompson**, 1951-12-14 (King 4527, as I'll Drown in My Tears; one biography page; Wikipedia gives 1951).
- Dated candidates: 7

### 1127. Honky Tonk (Parts 1 and 2): `documented`
- Composers: music Billy Butler, Bill Doggett, Clifford Scott, Shep Shepherd (1956).
- First recording: **Bill Doggett**, 1956-06-16 (King; Part 1 3:05, Part 2 2:32).
- Dated candidates: 3 (fewer than 8: covers named in sources lack dates)

### 1128. Send for Me: `documented`
- Composers: music Ollie Jones (1957).
- First recording: **Nat King Cole**, 1957-05-14 (Capitol, Hollywood; Billy May arrangement; 2:38; issued 6 June 1957).
- Dated candidates: 8

### 1129. Love Is Strange: `documented`
- Composers: music Mickey Baker, Sylvia Robinson, Bo Diddley (credited as Ethel Smith); credit disputed.
- First recording: **Mickey and Sylvia**, 1956-10-17 (Groove, November 1956; 2:52). Bo Diddley's 1956-05-24 recording (Jody Williams guitar) was unissued until 2007.
- Dated candidates: 9

## Pending Spotify match

Only values read in a source are filled; blank = not found. "released YYYY" rows have no session date. Lengths are from the source where given.

### 1122. My Babe

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Little Walter and His Jukes (**first**) | Little Walter harmonica and vocal, Robert Lockwood Jr. guitar, Leonard Caston guitar, Willie Dixon bass, Fred Below drums | 1955-01-25 | Wikipedia https://en.wikipedia.org/wiki/My_Babe ; Blues Hall of Fame https://blues.org/?p=14063 | Checker (78), Feb 1955 | Little Walter: The Best of Little Walter / The Chess Box | 2:44 | Chicago blues |
| Ricky Nelson |  | 1958-07 | SecondHandSongs search snippet (versions list; not verified on a page read) | 1958-59 | Ricky Nelson late-1950s album (title not confirmed) |  | Rock and roll |
| Dale Hawkins |  | 1958-10-15 | SecondHandSongs search snippet (versions list; not verified on a page read) | 1958-59 | Dale Hawkins early album (title not confirmed) |  | Rockabilly |
| Bo Diddley |  | 1961-05-02 | MusicBrainz search snippet (crowd-edited, sole source) | Chess | Bo Diddley Chess compilation | 1:54 | Rock and roll blues |
| Ramsey Lewis Trio | Ramsey Lewis piano | 1964-06 | MusicFactsDB search snippet (live; released 2008 per the same snippet) | Released 2008 | The Ramsey Lewis Trio at the Bohemian Caverns |  | Soul jazz, live |

Dated candidates: 5 (fewer than 8: many covers exist but only four have a date from a snippet; none from a page read)

### 1123. Ain't That a Shame

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Fats Domino (**first**) |  | 1955-03-15 | Wikipedia https://en.wikipedia.org/wiki/Ain%27t_That_a_Shame (Master Recorders, Hollywood) | Imperial (78), 14 Apr 1955 | Fats Domino: Imperial compilations | 2:24 | New Orleans R&B |
| Pat Boone |  | 1955-05 | Wikipedia https://en.wikipedia.org/wiki/Ain%27t_That_a_Shame (Universal Recording, Chicago; Dot issue 26 May 1955) | Dot single, 1955; Pat Boone LP 1956 | Pat Boone | 2:23 | Pop cover |
| The Four Seasons |  | released 1963 | Wikipedia https://en.wikipedia.org/wiki/Ain%27t_That_a_Shame (album year; session date not found) | Ain't That a Shame and 11 Others, 1963 | Ain't That a Shame and 11 Others |  | Pop rock and roll |
| John Lennon |  | 1973-10 / 1974-10-21 to 10-25 | Wikipedia https://en.wikipedia.org/wiki/Rock_%27n%27_Roll_(John_Lennon_album) (album sessions; the track's own session not stated) | Rock 'n' Roll, 1975 | Rock 'n' Roll | 2:38 | Rock and roll |
| Cheap Trick |  | 1978-04-28 / 04-30 | Wikipedia https://en.wikipedia.org/wiki/Cheap_Trick_at_Budokan (live; recorded in Japan) | Cheap Trick at Budokan, 1978 | Cheap Trick at Budokan | 5:10 | Rock, live |

Dated candidates: 5 (fewer than 8: no swing or jazz version with a sourced date was found)

### 1124. Hands Off

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Jay McShann and Priscilla Bowman (**first**) | Priscilla Bowman vocal, Jay McShann piano and band | 1955 | Wikipedia https://en.wikipedia.org/wiki/Hands_Off_(song) (fan history https://www.uncamarvy.com/PriscillaBowman/priscillabowman.html says 1955-09-04, Chicago, single source) | Vee-Jay (78), Oct 1955 | Jay McShann and Priscilla Bowman: A Rockin' Good Way | 2:45 | Kansas City R&B |

Dated candidates: 1 (fewer than 8: no cover with a sourced date was found)

### 1125. Rock Around the Clock

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Sonny Dae and His Knights (**first**) |  | 1954-03-20 | Wikipedia https://en.wikipedia.org/wiki/Sonny_Dae_and_His_Knights (Philadelphia; other sources say late 1953 to March 1954) | Arcade 123 (78), 1954 | Sonny Dae and His Knights compilations |  | Early rock and roll |
| Bill Haley and His Comets |  | 1954-04-12 | Wikipedia https://en.wikipedia.org/wiki/Rock_Around_the_Clock (Pythian Temple, New York; Milt Gabler producer) | Decca (78), May 1954 | Bill Haley: Rock Around the Clock | 2:08 | Rock and roll |
| Bill Haley and His Comets |  | released 1968 | Wikipedia https://en.wikipedia.org/wiki/Rock_Around_the_Clock (Sonet re-recording; session date not found) | Sonet single, 1968 | Bill Haley: Sonet-era release |  | Rock and roll re-recording |

Dated candidates: 3 (fewer than 8: only the original-era versions and a Haley re-recording have dates from a source read)

### 1126. Drown in My Own Tears

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Lula Reed with Sonny Thompson (**first**, as I'll Drown in My Tears) | Sonny Thompson orchestra | 1951-12-14 | Lula Reed biography https://tims.blackcat.nl/messages/lula_reed.htm (one page; Wikipedia gives 1951) | King 4527 (78), 1951-52 | Lula Reed: complete recordings | | Slow R&B blues |
| Ray Charles | Ray Charles piano and vocal, Cecil Payne baritone saxophone | 1955-11-30 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000495915 (Atlantic matrix 1768; personnel from pfunkportal snippets) | Atlantic (78), early 1956 | Ray Charles (1957) / The Birth of Soul | 3:21 | R&B blues |
| Dinah Washington |  | released 1963 | Wikipedia https://en.wikipedia.org/wiki/Dinah_%2763 (album year; session date not found) | Dinah '63, Roulette, 1963 | Dinah '63 | 2:36 | Vocal blues |
| Aretha Franklin |  | 1967-01-10 / 02-26 | Wikipedia https://en.wikipedia.org/wiki/I_Never_Loved_a_Man_the_Way_I_Love_You (album session range; Muscle Shoals and New York; track date not given) | Atlantic LP, Mar 1967 | I Never Loved a Man the Way I Love You | 4:07 | Soul |
| Joe Cocker | Mad Dogs and Englishmen band | 1970-03-27 / 03-28 | Wikipedia https://en.wikipedia.org/wiki/Mad_Dogs_%26_Englishmen_(album) (Fillmore East; part of a blue medley) | A&M LP, 1970 | Mad Dogs & Englishmen | 12:46 (whole medley) | Blue-eyed soul, live |
| Etta James |  | released 1982 | Wikipedia https://en.wikipedia.org/wiki/Drown_in_My_Own_Tears (cover list, album year; session date not found) | Etta, Red-Hot & Live, 1982 | Etta, Red-Hot & Live |  | R&B, live |
| Chuck Brown and Eva Cassidy |  | released 2003 | Wikipedia https://en.wikipedia.org/wiki/Drown_in_My_Own_Tears (cover list, album year; session date not found) | The Other Side, 2003 | The Other Side |  | Soul blues duet |

Dated candidates: 7 (fewer than 8: further covers listed by Wikipedia are rock or live-medley versions and were left out)

### 1127. Honky Tonk (Parts 1 and 2)

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Bill Doggett Combo (**first**) | Bill Doggett organ, Clifford Scott tenor saxophone, Billy Butler guitar, Shep Shepherd drums | 1956-06-16 | Wikipedia https://en.wikipedia.org/wiki/Everybody_Dance_the_Honky_Tonk (album page; the date is from a Ruppli-based discography quoted in an Organissimo thread https://www.organissimo.org/forum/topic/93856-honky-tonk-parts-1-2-70-years-old-this-year/; place disputed) | King (45 and 78), 1956 | Everybody Dance the Honky Tonk | 3:05 and 2:32 | Organ combo R&B |
| James Brown and The J.B.'s | credited as The James Brown Soul Train | released 1972 | Wikipedia https://en.wikipedia.org/wiki/Honky_Tonk_(instrumental) (session date not found) | 1972 two-part single | James Brown: Honky Tonk singles |  | Funk instrumental |
| Bill Doggett |  | 1977-08 | Search snippet (album Bill's Honky Tonk, recorded August 1977; page not read) | Bill's Honky Tonk LP, 1977 | Bill's Honky Tonk |  | Organ R&B re-recording |

Dated candidates: 3 (fewer than 8: covers named in sources have no dates; flagged: the 1977 row is a snippet)

### 1128. Send for Me

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Nat King Cole (**first**) | Billy May arranger, McCoy's Boys vocal group, Plas Johnson tenor saxophone, Paul Smith piano | 1957-05-14 | Wikipedia https://en.wikipedia.org/wiki/Send_for_Me_(song) (Capitol, Hollywood; personnel from a credits-database snippet) | Capitol (45), 6 Jun 1957 | Nat King Cole: The Billy May Sessions / The Nat King Cole Story | 2:38 | R&B vocal with orchestra |
| Earl Grant |  | released 1958 | Wikipedia https://en.wikipedia.org/wiki/Send_for_Me_(song) (cover list, album year; DAHR Decca matrix L 10366 exists but its page refused fetching) | The Versatile Earl Grant, 1958 | The Versatile Earl Grant |  | Organ and vocal |
| Maynard Ferguson and Chris Connor | Maynard Ferguson trumpet | 1961-01-30 | Wikipedia https://en.wikipedia.org/wiki/Two%27s_Company_(Maynard_Ferguson_and_Chris_Connor_album) (Capitol Studios, New York) | Roulette LP, 1961 | Two's Company | 2:32 | Vocal jazz with big band |
| Brook Benton |  | released 1962 | Wikipedia https://en.wikipedia.org/wiki/Send_for_Me_(song) (cover list, album year) | Lie to Me, Mercury, 1962 | Lie to Me: Brook Benton Singing the Blues |  | Soul blues |
| Marvin Gaye |  | released 1965 | Wikipedia https://en.wikipedia.org/wiki/Send_for_Me_(song) (cover list, album year) | A Tribute to the Great Nat King Cole, 1965 | A Tribute to the Great Nat King Cole |  | Pop soul |
| Hank Crawford |  | released 1991 | Wikipedia https://en.wikipedia.org/wiki/Send_for_Me_(song) (cover list, album year) | Portrait, 1991 | Portrait |  | Soul jazz |
| Freddy Cole |  | released 1996 | Wikipedia https://en.wikipedia.org/wiki/Send_for_Me_(song) (cover list, album year) | It's Crazy, But I'm in Love, 1996 | It's Crazy, But I'm in Love |  | Jazz vocal |
| Monty Alexander |  | released 2009 | Wikipedia https://en.wikipedia.org/wiki/Send_for_Me_(song) (cover list, album year) | The Songs of Nat King Cole: Calypso Blues, 2009 | Calypso Blues |  | Jazz trio |

Dated candidates: 8

### 1129. Love Is Strange

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Mickey and Sylvia (**first**) | Mickey Baker guitar and vocal, Sylvia Vanderpool vocal | 1956-10-17 | Wikipedia https://en.wikipedia.org/wiki/Love_Is_Strange (Groove; producer Bob Rolontz) | Groove (45), Nov 1956 | Mickey and Sylvia: Love Is Strange compilations | 2:52 | R&B duet |
| Bo Diddley | Jody Williams guitar | 1956-05-24 | Wikipedia https://en.wikipedia.org/wiki/Love_Is_Strange (unissued until 2007) | I'm a Man: The Chess Masters 1955-1958, released 2007 | I'm a Man: The Chess Masters, 1955-1958 |  | Rock and roll blues |
| Maddox Brothers and Rose |  | released 1957 | Wikipedia https://en.wikipedia.org/wiki/Love_Is_Strange (cover list, single; session date not found) | 1957 single | Maddox Brothers and Rose compilations |  | Country boogie |
| Dale and Grace |  | released 1962 | Wikipedia https://en.wikipedia.org/wiki/Love_Is_Strange (cover list, album year) | Presenting Dale and Grace, 1962 | Presenting Dale and Grace |  | Pop duet |
| The Everly Brothers |  | 1965-06-07 / 06-09 | Wikipedia https://en.wikipedia.org/wiki/Beat_%26_Soul (album sessions) | Beat & Soul, Aug 1965 | Beat & Soul | 2:53 | Pop rock and roll |
| Peaches and Herb |  | released 1967 | Wikipedia https://en.wikipedia.org/wiki/Love_Is_Strange (cover list, single; session date not found) | 1967 single | Peaches and Herb compilations |  | Soul duet |
| Wings |  | 1971-07-24 | Wikipedia https://en.wikipedia.org/wiki/Wild_Life_(Wings_album) (backing track at EMI Studios, London; overdubs 2-15 October 1971) | Wild Life, Dec 1971 | Wild Life | 4:50 | Reggae-tinged rock |
| Kenny Rogers and Dolly Parton |  | released 1990 | Wikipedia https://en.wikipedia.org/wiki/Love_Is_Strange (cover list, album year) | Love Is Strange, 1990 | Love Is Strange |  | Country pop duet |
| Everything But The Girl |  | released 1992 | Wikipedia https://en.wikipedia.org/wiki/Love_Is_Strange (cover list, Covers EP; session date not found) | Covers EP, 1992 | Covers |  | Acoustic pop |

Dated candidates: 9

## Spotify matching (2026-12-08)

35 recordings matched; `tracks:verify` reports 0 issues.

Per tune: My Babe 4, Ain't That a Shame 5, Hands Off 1, Rock Around the Clock 2, Drown in My Own Tears 5, Honky Tonk 2, Send for Me 7, Love Is Strange 9.

Rock Around the Clock has no first recording on Spotify: Sonny Dae and His Knights (1954) gave no hit, so the catalog starts with Bill Haley's 12 April 1954 session.

Left out (fewer is better than wrong):
- My Babe: Bo Diddley 1961 (no hit).
- Drown in My Own Tears: Joe Cocker (only as part of a 12-minute medley); Etta James (only a different, later Montreux live recording found).
- Honky Tonk: Bill Doggett 1977 re-recording (only an undated 2021 release found).
- Send for Me: Freddy Cole (no hit).

Judgement calls:
- Send for Me, Nat King Cole: taken from Looking Back (1965 singles compilation), 2:29 against 2:38 in the notes. The Nat King Cole Story (1961) version was avoided because that album is a re-recording.
- My Babe, Ramsey Lewis Trio: Spotify dates the live album 1964-01-01, the notes June 1964; kept as 1964.
- Drown in My Own Tears, Chuck Brown and Eva Cassidy: The Other Side came out in 1992; the notes' 2003 is a reissue year. Dated 1992.
- Drown in My Own Tears, Aretha Franklin: sessions January–February 1967 are uncertain; dated by album release, 1967.
- Love Is Strange, Bo Diddley: recorded 24 May 1956 but unissued until 2007, so Mickey and Sylvia stay first.

## Follow-up research (2026-12-08)

- Drown in My Own Tears: King 4527 was released in April 1952; Wikipedia places Lula Reed's first King session in December 1951. The 14 December day is unconfirmed, so the date is now December 1951.
- Send for Me: Nat King Cole re-recorded the song on 3 April 1961 for The Nat King Cole Story (2:30, jazzdisco). The Looking Back track (2:29) matched that remake, so it was replaced with The Extraordinary (2:37, against 2:38 for the 1957 original). https://www.jazzdisco.org/nat-king-cole/catalog
