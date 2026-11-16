# Research notes: first recordings and recording dates (#481–#500)

Data file: [`src/data/songs-481-500.ts`](../src/data/songs-481-500.ts). LIGHT tier. Written November 2026.

**Status:** Spotify matching done on 2026-11-16 (see "Spotify matching" at the end). The candidates are in the tables below.

## Method

- JazzStandards.com stub pages (local text dumps): credits, years and the “Listen and Compare” sample list. Albums in the
  tables marked from that list are the albums those samples came from.
- Wikipedia song/album articles (main source for facts and dates), UCSB DAHR via search results, and
  ClassicJazzStandards.com for #487 only (the only tune of this batch with a CJS page).
- Dates are session dates; “date not found” means only a release year or nothing was found. Personnel and
  albums are filled only from sources read; blank otherwise. Expected length is taken from the source's track list where one was read; blank otherwise.
- `documented` only when a source explicitly says first recording; “introduced by” is `earliest-known`.

Extended research (November 2026): session dates, personnel and track lengths were added from Wikipedia album and song articles (one fetch per page), jazzdisco.org (Thelonious Monk, Charlie Parker, Dizzy Gillespie and Billie Holiday artist discographies; Blue Note 1945–1950 label discography), ClassicJazzStandards.com (#487) and the discography site bloggingtonybennett.com. Where a page could not be opened, a date that appeared in a web-search snippet together with its source is used and marked “(snippet)”; these are mostly UCSB DAHR matrix pages, AllMusic, Wikipedia mirrors and library catalogues. UCSB DAHR answered 403 (Forbidden) to direct fetches and was not retried, so all DAHR dates in this round are snippets. Several guessed Wikipedia titles returned 404 (Latin Kick, Stan Getz with Cal Tjader, Ella Fitzgerald Rodgers and Hart album, What a Diff'rence a Day Makes, Abbey Lincoln's Affair, Gleaners); these say nothing about the versions, and the search-result page addresses were used instead. No site answered 429. Aggregator sites with unsourced dates (crowd-sourced track databases, SecondHandSongs summaries) are not counted as dated; where they were the only source the row says so. jazzdisco.org pages were read through a summarising fetch tool and truncated at about 100,000 characters per call, so some sessions (especially later years) may be missing. No page contained instructions aimed at the researcher.

## Per-song findings and Pending Spotify match


### 481. My Man’s Gone Now — `earliest-known` (changed in sweep: was null)
- No source found dating a first recording (opera premiere 1935 is not a recording).
- **Sweep:** now Helen Jepson (Nathaniel Shilkret, conductor), 1935-10-31, earliest-known. Victor matrix CS-95683-2, October 31, 1935 (DAHR), issued on Victor 11881 in the album Highlights from Porgy and Bess. Ruby Elzy, who sang it on stage, did not record it then; Anne Brown’s Decca version dates from 1940. No source calls Jepson’s the first recording.
- **Extended:** Anne Brown’s Decca date is now seen as 1940-05-15 (DAHR snippet). Ella Fitzgerald’s version with Louis Armstrong dates from 1957, not 1958 as the old row said. No earlier recording found; first-recording entry unchanged.

#### Pending Spotify match

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Helen Jepson (earliest-known) | Nathaniel Shilkret conductor | 1935-10-31 | DAHR matrix CS-95683 (cited in the data file; page not reopened, DAHR gives 403): https://adp.library.ucsb.edu/index.php/matrix/refer/200022072 | Victor 11881 | Highlights from Porgy and Bess |   | Opera/popular |
| Anne Brown | Decca Symphony Orchestra, Eva Jessye Choir | 1940-05-15 (snippet) | DAHR Decca matrix 67738 (search snippet): https://adp.library.ucsb.edu/index.php/matrix/refer/2000295851 | Decca 29067 |   |   | Opera/vocal |
| Ella Fitzgerald and Louis Armstrong | Ella Fitzgerald vocal, Louis Armstrong vocal and trumpet, Russell Garcia arranger/conductor | 1957-08-18 / 08-19 / 10-14 (album sessions, Los Angeles; track not tied to one day) | Wikipedia: https://en.wikipedia.org/wiki/Porgy_and_Bess_(Ella_Fitzgerald_and_Louis_Armstrong_album) | Verve, Porgy and Bess | Porgy And Bess | 4:02 | Vocal jazz |
| Miles Davis (Gil Evans orchestra) | Miles Davis trumpet, Gil Evans arranger/conductor, Paul Chambers bass (full roster in source; no track-level lineup) | 1958-07-22 | Wikipedia: https://en.wikipedia.org/wiki/Porgy_and_Bess_(Miles_Davis_album) | Columbia, Porgy and Bess (1959) | Porgy and Bess | 6:14 | Orchestral jazz |
| Bill Evans Trio (live) | Bill Evans piano, Scott LaFaro bass, Paul Motian drums | 1961-06-25 | Wikipedia: https://en.wikipedia.org/wiki/Sunday_at_the_Village_Vanguard | Riverside, Sunday at the Village Vanguard | Sunday At The Village Vanguard | 6:21 | Piano trio |
| Nina Simone | Nina Simone vocal and piano, Eric Gale and Rudy Stevenson guitar, Ernie Hayes organ, Bob Bushnell bass, Bernard Purdie drums | 1966-12-19 / 1967-01-05 (album range; recorded impromptu in one take, day not given) | Wikipedia: https://en.wikipedia.org/wiki/Nina_Simone_Sings_the_Blues | RCA Victor, Nina Simone Sings the Blues (1967) | The Very Best Of Nina Simone 1967-1972 - Sugar In My Bowl (or Nina Simone Sings The Blues) | 4:16 | Soul/blues |
| Miles Davis (live) | Miles Davis trumpet, Bill Evans saxophones, Mike Stern guitar, Marcus Miller bass, Al Foster drums, Mino Cinelu percussion | 1981-06-27 / 07-05 / 10-04 (album dates; Avery Fisher Hall show added the tune; Wikipedia text says July 2, infobox July 5) | Wikipedia: https://en.wikipedia.org/wiki/We_Want_Miles | Columbia, We Want Miles | We Want Miles | 20:12 | Jazz-rock live |
| Mulgrew Miller | Mulgrew Miller piano (the trio is Charnett Moffett bass, Terri Lyne Carrington drums; this track is unaccompanied piano per jazzdisco) | 1986-04-23 / 04-24 (snippet) | Wikipedia, via search result: https://en.wikipedia.org/wiki/Work! | Landmark LLP-1511, Work! | Work! | 5:58 | Post-bop solo piano |
| Sarah Vaughan |   | live, date not found | — |   | This is Jazz #20 |   | Vocal jazz |
| Dave Grusin |   | date not found | — |   | The Very Best Of Dave Grusin |   | Contemporary |
| Buddy Rich |   | live, date not found | — |   | Swingin' New Big Band |   | Big band |

(Search could not find a source for a Sarah Vaughan recording of this song; an aggregator lists 1957, unconfirmed.)

### 482. Runnin’ Wild — `earliest-known`
- Original Memphis Five, 1922 (DAHR approx. Nov–Dec; Wikipedia Dec). Patricola/Virginians 1922-12-27 is close.

#### Pending Spotify match

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Original Memphis Five (FIRST, earliest-known) |   | 1922 (month not agreed; Wikipedia says December) | DAHR matrix 5025; Wikipedia: https://en.wikipedia.org/wiki/Runnin%27_Wild_(1922_song) | Regal 9407 |   |   | Early jazz |
| Isabella Patricola with The Virginians |   | 1922-12-27 | Wikipedia: https://en.wikipedia.org/wiki/Runnin%27_Wild_(1922_song) | Victor 19027B |   |   | Vocal/dance band |
| Nora Bayes |   | 1923-01-11 | Wikipedia: https://en.wikipedia.org/wiki/Runnin%27_Wild_(1922_song) | Columbia A3826 |   |   | Vocal |
| Duke Ellington |   | 1930-10-17 | Wikipedia: https://en.wikipedia.org/wiki/Runnin%27_Wild_(1922_song) | Brunswick E34927 |   |   | Swing |
| Jimmie Lunceford |   | 1935-05-29 | Wikipedia: https://en.wikipedia.org/wiki/Runnin%27_Wild_(1922_song) | Decca 503B | Stomp It Off |   | Swing |
| Benny Goodman Quartet |   | 1937-02-05 | Wikipedia: https://en.wikipedia.org/wiki/Runnin%27_Wild_(1922_song) | Victor 25529A | The Essential Benny Goodman |   | Swing/small group |
| Ted Weems and His Orchestra |   | 1939-10-04 | Wikipedia: https://en.wikipedia.org/wiki/Runnin%27_Wild_(1922_song) | Decca 3135A |   |   | Dance band/swing |
| Teddy Wilson Quintet |   | 1945-01-15 | Wikipedia: https://en.wikipedia.org/wiki/Runnin%27_Wild_(1922_song) | Musicraft 319 |   |   | Swing |
| Ella Fitzgerald | Ella Fitzgerald vocal, Bill Doggett organ and arranger, Taft Jordan, Ernie Royal, Joe Wilder trumpets, Melba Liston, Kai Winding, Britt Woodman trombones, Phil Woods alto, Hank Jones piano, Mundell Lowe guitar, George Duvivier bass, Gus Johnson drums (full roster in source) | 1962-01-30 / 01-31 | Wikipedia: https://en.wikipedia.org/wiki/Rhythm_Is_My_Business | Verve, Rhythm Is My Business | Rhythm Is My Business | 2:40 | Swing vocal |
| Slam Stewart |   | 1975 (Paris; day not found) | album title only |   | Fish Scales (Paris 1975) |   | Post-bop |
| Abbey Lincoln |   | release only | — |   | It's Me |   | Vocal jazz |

### 483. Anthropology — `documented`
- Parker, 1945-11-26, as “Thriving from a Riff” (Wikipedia).
- **Extended:** Wikipedia lists Milt Jackson in that lineup, while jazzdisco.org (Charlie Parker discography) lists Miles Davis, Dizzy Gillespie (piano and trumpet), Sadik Hakim (piano on later titles), Curley Russell and Max Roach and does not name Jackson. The date, 1945-11-26, is agreed by both. jazzdisco also lists a Gillespie studio “Anthropology” of 1946-02-22, which is later. No earlier recording found; first-recording entry unchanged.

#### Pending Spotify match

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Charlie Parker (FIRST) | Miles Davis, Sadik Hakim, Curley Russell, Milt Jackson, Max Roach (Wikipedia; jazzdisco differs, see above) | 1945-11-26 | Wikipedia: https://en.wikipedia.org/wiki/Anthropology_(composition); jazzdisco: https://www.jazzdisco.org/charlie-parker/discography/ | Savoy 903 (as Thriving on a Riff) | (search under “Thriving from a Riff”) |   | Bebop |
| Dizzy Gillespie and His Orchestra | Dizzy Gillespie trumpet, Don Byas tenor, Milt Jackson vibes, Al Haig piano, Bill DeArango guitar, Ray Brown bass, J.C. Heard drums | 1946-02-22 | jazzdisco: https://www.jazzdisco.org/dizzy-gillespie/discography/ | RCA Victor 40-0132 | (RCA Bluebird compilation, check) |   | Bebop |
| Barry Ulanov All Star Metronome Jazzmen (radio) | Fats Navarro trumpet, John LaPorta clarinet, Charlie Parker alto, Allen Eager tenor, Lennie Tristano piano, Billy Bauer guitar, Tommy Potter bass, Buddy Rich drums | 1947-11-08 | jazzdisco: https://www.jazzdisco.org/charlie-parker/discography/ | Spotlite LP 108 |   |   | Bebop |
| Charlie Parker Septet (Royal Roost broadcast) | Kenny Dorham trumpet, Charlie Parker alto, Al Haig piano, Tommy Potter bass, Max Roach drums, plus Lucky Thompson tenor, Milt Jackson vibes | 1949-03-05 | jazzdisco: https://www.jazzdisco.org/charlie-parker/discography/ | Savoy ZDS 4414 | Bird At The Roost: The Savoy Years Vol. 4 |   | Bebop |
| Charlie Parker Sextet (live, Birdland) | Red Rodney trumpet, J.J. Johnson trombone, Charlie Parker alto, Al Haig piano, Tommy Potter bass, Roy Haynes drums | 1950-02-14 | jazzdisco: https://www.jazzdisco.org/charlie-parker/discography/ | EPM FDC 5710 (Live Birdland 1950) |   |   | Bebop |
| Charlie Parker Quintet (live, St. Nicholas Arena) | Red Rodney trumpet, Charlie Parker alto, Al Haig piano, Tommy Potter bass, Roy Haynes drums | 1950-02-18 | jazzdisco: https://www.jazzdisco.org/charlie-parker/discography/ | Jazz Workshop JWS 500 | Bird At St. Nick's |   | Bebop |
| Charlie Parker with Swedish All Stars (live, Malmö) | Rolf Ericson trumpet, Charlie Parker alto, Gösta Theselius piano, Thore Jederby bass, Jack Noren drums | 1950-11-22 | jazzdisco: https://www.jazzdisco.org/charlie-parker/discography/ | Spotlite LP 124/125 | Bird In Sweden |   | Bebop |
| Dizzy Gillespie – Charlie Parker Quintet (live, Birdland) | Dizzy Gillespie trumpet, Charlie Parker alto, Bud Powell piano, Tommy Potter bass, Roy Haynes drums | 1951-03-31 | jazzdisco: https://www.jazzdisco.org/charlie-parker/discography/ | Columbia JC 34831 | Summit Meeting At Birdland |   | Bebop |
| Claude Thornhill |   | 1948 (transcription; date not found) | sample title only |   | The 1948-Transcription Performance |   | Big band/cool |
| Charlie Parker (live) |   | 1950–54 (dates not found) | sample title only |   | The New York Anthology: 1950-1954 |   | Bebop |
| Leonard Feather / George Wallington |   | date not found | — |   | Leonard Feather Presents Bop |   | Bebop |
| Gerald Wilson |   | date not found | — |   | Theme For Monterey |   | Big band |
| Kitty Margolis |   | date not found | — |   | Evolution |   | Vocal jazz |

### 484. Misterioso — `documented`
- Monk quintet with Milt Jackson, 1948-07-02 (Wikipedia list and Genius of Modern Music article).
- **Extended:** jazzdisco.org (Monk discography) confirms 1948-07-02, Apex Studios, NYC (Blue Note 560, spelled “Mysterioso” in the listing). No earlier recording found.

#### Pending Spotify match

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Thelonious Monk (FIRST) | Milt Jackson, John Simmons, Shadow Wilson | 1948-07-02 | Wikipedia; jazzdisco: https://www.jazzdisco.org/thelonious-monk/discography/ | Blue Note 560 | The Best Of Thelonious Monk (or Wizard of the Vibes) |   | Bebop |
| Sonny Rollins (with Monk) | Sonny Rollins tenor, Thelonious Monk piano, Paul Chambers bass, Art Blakey drums | 1957-04-14 | jazzdisco: https://www.jazzdisco.org/thelonious-monk/discography/ | Blue Note BLP 1558, Sonny Rollins Vol. 2 | Volume Two (RVG Edition) |   | Hard bop |
| Thelonious Monk Quartet (live, Five Spot) | Johnny Griffin, Ahmed Abdul-Malik, Roy Haynes | 1958-08-07 | Wikipedia: https://en.wikipedia.org/wiki/Misterioso_(Thelonious_Monk_album) | Riverside, Misterioso (1958) | Misterioso | 10:52 | Hard bop |
| Thelonious Monk Quartet (live, It Club, Los Angeles) | Charlie Rouse, Larry Gales, Ben Riley | 1964-11-01 | jazzdisco: https://www.jazzdisco.org/thelonious-monk/discography/ ; album Oct 31 / Nov 1: https://en.wikipedia.org/wiki/Live_at_the_It_Club | Columbia, Live at the It Club (1982) | Live At The It Club | 8:20 (LP) | Hard bop |
| Thelonious Monk Quartet (live, Jazz Workshop, San Francisco) | Charlie Rouse, Larry Gales, Ben Riley | 1964-11-04 | jazzdisco: https://www.jazzdisco.org/thelonious-monk/discography/ | Columbia, Live at the Jazz Workshop | Live At The Jazz Workshop (Complete) |   | Hard bop |
| Joe Lovano | Joe Lovano saxes (the album lists other players; track-level lineup not confirmed) | 1986-03-16 (snippet: AllMusic and jazzdisco per search result) | https://en.wikipedia.org/wiki/Hometown_Sessions ; https://www.jazzdisco.org/joe-lovano/discography | JSL, Hometown Sessions (issued 1999–2000) | Hometown Sessions |   | Contemporary |
| Paul Motian | Paul Motian drums, Bill Frisell electric guitar, Joe Lovano tenor, Jim Pepper tenor/soprano, Ed Schuller bass | 1986-07-14 / 07-16 | Wikipedia: https://en.wikipedia.org/wiki/Misterioso_(Paul_Motian_album) | Soul Note, Misterioso (1987) | Misterioso | 6:50 | Post-bop/avant-garde |
| Bill Frisell / Ron Carter / Paul Motian | Bill Frisell guitar, Ron Carter bass, Paul Motian drums | 2005-02-14 / 02-15 (snippet: Wikipedia mirror via search) | https://kaweah.freedombox.rocks/kiwix/wikipedia_en_all_maxi_2023-10/Bill_Frisell%2C_Ron_Carter%2C_Paul_Motian | Nonesuch (2006) | Bill Frisell, Ron Carter, Paul Motian |   | Contemporary |

Monk's “Misterioso (Recorded on Tour)” (Columbia, 1965; Misterioso 9:40; Charlie Rouse, Butch Warren, Frankie Dunlop) is not dated on its Wikipedia page, so it is not counted.

### 485. When the Sun Comes Out — `earliest-known`
- Helen O’Connell with Jimmy Dorsey, 1941 (Decca 3657A); “introduced by”, session date not found.

#### Pending Spotify match

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Jimmy Dorsey / Helen O’Connell (earliest-known) |   | 1941 (day not found) | Wikipedia: https://en.wikipedia.org/wiki/When_the_Sun_Comes_Out | Decca 3657A |   |   | Swing vocal |
| Benny Goodman / Helen Forrest |   | 1941 (day not found) | Wikipedia: https://en.wikipedia.org/wiki/When_the_Sun_Comes_Out | Columbia 36209 | Plays Eddie Sauter (check whether same version) |   | Swing |
| Mel Tormé with the Marty Paich Dek-Tette | Mel Tormé vocal, Marty Paich arranger, Pete Candoli, Don Fagerquist trumpets, Bud Shank alto, Bob Cooper tenor, Red Mitchell bass, Mel Lewis drums (full roster in source) | 1956-01-20 (whole album) | Wikipedia: https://en.wikipedia.org/wiki/Mel_Torm%C3%A9_and_the_Marty_Paich_Dek-Tette | Bethlehem, Mel Tormé and the Marty Paich Dek-Tette | Mel Tormé And The Marty Paich Dek-Tette | 3:20 | Cool/West Coast vocal |
| June Christy | June Christy vocal, Pete Rugolo arranger/conductor, Howard Roberts guitar, Benny Aronov piano (full roster in source) | 1957-06-18 / 07-02 / 07-15 (album sessions; track not tied to one day) | Wikipedia: https://en.wikipedia.org/wiki/Gone_for_the_Day | Capitol, Gone for the Day | Gone For The Day/Fair And Warmer | 3:08 | Cool/West Coast vocal |
| Helen Merrill | Helen Merrill vocal, Bobby Jaspar flute, Bill Evans piano, Barry Galbraith guitar, Oscar Pettiford bass, Jo Jones drums, George Russell arranger (the track belongs to the group with this lineup per the source) | 1957-12-18 / 12-19 / 1958-02-21 (album sessions; the page does not say which one) | Wikipedia: https://en.wikipedia.org/wiki/The_Nearness_of_You_(Helen_Merrill_album) | EmArcy, The Nearness of You | The Nearness Of You | 4:47 | Vocal jazz |
| Ella Fitzgerald | Ella Fitzgerald vocal, Billy May arranger/conductor, Paul Smith piano (full roster in source) | 1960-08-01 to 1961 (album sessions; infobox end Jan 14, 1961, personnel section July 14, 1961, so only start is agreed) | Wikipedia: https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_the_Harold_Arlen_Songbook | Verve, Ella Fitzgerald Sings the Harold Arlen Song Book | Ella Fitzgerald Sings The Harold Arlen Song Book | 5:10 | Vocal jazz |
| Barbra Streisand (single) | George Williams arranger/conductor | 1962-10-26 | Wikipedia: https://en.wikipedia.org/wiki/When_the_Sun_Comes_Out | Columbia single | — |   | Vocal pop |
| Barbra Streisand (re-recording) |   | 1963-06-03 | Wikipedia: https://en.wikipedia.org/wiki/When_the_Sun_Comes_Out | Columbia, The Second Barbra Streisand Album | The Second Barbra Streisand Album |   | Vocal pop |
| Stanley Turrentine | Stanley Turrentine tenor, Blue Mitchell trumpet, Julian Priester trombone, James Spaulding alto/flute, Pepper Adams baritone, McCoy Tyner piano, Bob Cranshaw bass, Mickey Roker drums, Duke Pearson arranger | 1966-09-22 | Wikipedia: https://en.wikipedia.org/wiki/The_Spoiler_(album) | Blue Note BST 84256, The Spoiler | The Spoiler | 6:00 | Soul jazz/hard bop |
| Art Pepper | Art Pepper alto, Stanley Cowell piano, Howard Roberts guitar, Cecil McBee bass, Carl Burnett drums, strings (Bill Holman, Jimmy Bond arrangers) | 1980-09-03 / 09-04 | Wikipedia: https://en.wikipedia.org/wiki/Winter_Moon_(Art_Pepper_album) | Galaxy, Winter Moon | Winter Moon | 5:47 | Cool/mainstream with strings |
| Stan Getz |   | date not found | — |   | Jazz 'Round Midnight: Stan Getz |   | Cool/bossa |
| Nancy Wilson |   | date not found | — |   | Capitol Sings Harold Arlen |   | Vocal jazz |

### 486. Am I Blue — `earliest-known`
- Ethel Waters, 1929 (month possibly May per an unopened SecondHandSongs snippet).
- **Extended:** a DAHR snippet gives Waters’s Columbia matrix W148532 as recorded 1929-05-14 in New York (Columbia 1837-D), a second source copying the same date and label. The first-recording date can be refined from “1929” to 1929-05-14; Hanshaw (1929-05-31) and Noone (1929-07-11) come after it. No earlier version found.

#### Pending Spotify match

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Ethel Waters (earliest-known) |   | 1929-05-14 (snippet) | DAHR Columbia matrix W148532 (search snippet; DAHR gives 403): https://adp.library.ucsb.edu/index.php/matrix/refer/2000038093 | Columbia 1837-D | Ethel Waters 1929-1939 |   | Early jazz vocal |
| Annette Hanshaw |   | 1929-05-31 (snippet) | DAHR date listing (search snippet): https://adp.library.ucsb.edu/index.php/date/browse/1929-05-31 | Columbia (matrix W148647) | Volume 6 1929 |   | Dance band vocal |
| Jimmie Noone’s Apex Club Orchestra |   | 1929-07-11 (snippet) | DAHR Brunswick matrix C3845 / date listing (search snippets): https://adpprod2.library.ucsb.edu/index.php/date/browse/1929-07-11 | Brunswick |   |   | New Orleans/Chicago jazz |
| Billie Holiday and Her Orchestra | Roy Eldridge trumpet, Lester Boone and Jimmy Powell alto, Ernie Powell tenor, Eddie Heywood piano, Paul Chapman guitar, Grachan Moncur bass, Herbert Cowans drums | 1941-05-09 | jazzdisco: https://www.jazzdisco.org/billie-holiday/discography/ | Columbia 37586 | (Lady Day: The Complete Billie Holiday On Columbia) |   | Swing vocal |
| Ray Charles | Ralph Burns arranger | 1959-05-06 (snippet; album sessions May 6 and June 23) | https://raycharles.cydstumpel.nl/?p=366 ; https://en.wikipedia.org/wiki/The_Genius_of_Ray_Charles | Atlantic 1312, The Genius of Ray Charles | The Genius Of Ray Charles |   | Soul/vocal jazz |
| Grant Green | Grant Green guitar, Johnny Coles trumpet, Joe Henderson tenor, Big John Patton organ, Ben Dixon drums | 1963-05-16 | Wikipedia: https://en.wikipedia.org/wiki/Am_I_Blue_(album) | Blue Note, Am I Blue (1964) | Am I Blue | 6:56 | Soul jazz |
| Ben Selvin / Smith Ballew |   | 1929 (date not found) | album title |   | Dance With The Sweet Bands |   | Dance band |

Dated candidates: 6 (fewer than 8: about ten versions were checked; few jazz recordings of this song surfaced with a dated source. Dinah Washington’s 1953 or 1954 versions were skipped because two sources disagree on the session date.)

### 487. I’ve Got a Crush on You — `earliest-known`
- Lee Wiley, 1939-11-13 (CJS earliest dated).
- **Extended:** CJS lists dated versions with personnel; all new rows below come from that page. No earlier recording found.

#### Pending Spotify match

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Lee Wiley (earliest-known) | Fats Waller piano, Max Kaminsky orchestra | 1939-11-13 | CJS: https://www.classicjazzstandards.com/songs/i-ve-got-a-crush-on-you/ |   | The Great Songs Of George Gershwin (check) |   | Vocal jazz/swing |
| Sarah Vaughan | George Treadwell trumpet/director, Jimmy Jones piano, Al McKibbon bass, William Barker drums (more in source) | 1946-07-18 | CJS: https://www.classicjazzstandards.com/songs/i-ve-got-a-crush-on-you/ |   |   |   | Vocal |
| Frank Sinatra | Axel Stordahl orchestra | 1947-11-05 | CJS | Columbia |   |   | Vocal |
| Ella Fitzgerald / Ellis Larkins | Ella Fitzgerald vocal, Ellis Larkins piano | 1950-09-11 | CJS | Decca |   |   | Vocal jazz |
| Lee Wiley | Bobby Hackett trumpet, Joe Bushkin Swinging Strings | 1950-12-14 | CJS: https://www.classicjazzstandards.com/songs/i-ve-got-a-crush-on-you/ | Columbia |   |   | Vocal jazz |
| Oscar Peterson Trio | Oscar Peterson piano, Barney Kessel guitar, Ray Brown bass | 1952-12 (day not given) | CJS | |   |   | Piano trio |
| Dinah Washington | Cannonball Adderley alto, Junior Mance piano, Hal Mooney orchestra | 1956-04-24 | CJS | Mercury | The Complete Dinah Washington On Mercury Vol.4 |   | Vocal |
| Thad Jones Quintet | Thad Jones trumpet, Billy Mitchell tenor, Barry Harris piano, Percy Heath bass, Max Roach drums | 1956-07-14 | CJS: https://www.classicjazzstandards.com/songs/i-ve-got-a-crush-on-you/ |   |   |   | Hard bop |
| Chris Connor | Joe Newman trumpet, Al Cohn tenor, Eddie Costa vibes, Ralph Sharon piano, Milt Hinton bass, Osie Johnson drums | 1957-02-01 | CJS | |   |   | Vocal jazz |
| Dorothy Dandridge | Oscar Peterson piano, Herb Ellis guitar, Ray Brown bass, Alvin Stoller drums | 1958-01-20 | CJS |   |   |   | Vocal |
| Ella Fitzgerald | Nelson Riddle orchestra | 1959-01-08 | CJS |   |   |   | Vocal jazz |
| Eddie “Lockjaw” Davis Quintet | Eddie Davis tenor, Harry “Sweets” Edison trumpet, Hugh Lawson piano, Ike Isaacs bass, Clarence Johnston drums | 1962-04-18 | CJS |   |   |   | Soul jazz |
| Zoot Sims Quintet | Zoot Sims tenor, Oscar Peterson piano, Joe Pass guitar, George Mraz bass, Grady Tate drums | 1975-06-06 | CJS | | Zoot Sims And The Gershwin Brothers |   | Mainstream |
| Stacey Kent | Jim Tomlinson clarinet/flute/tenor, Simon Thorpe bass | 2000-06-19 | CJS | | Dreamsville |   | Contemporary vocal |

### 488. Parker’s Mood — `documented`
- Parker, 1948-09-18 (Wikipedia: “original recording”).
- **Extended:** jazzdisco.org (Charlie Parker discography) also gives 1948-09-18, Harry Smith Studios, NYC, with five takes; one web-search summary mentioned September 24, 1948 from an unnamed source, which is not supported by the two sources read. No earlier recording found.

#### Pending Spotify match

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Charlie Parker (FIRST) | John Lewis, Curley Russell, Max Roach | 1948-09-18 (three complete takes) | Wikipedia; jazzdisco: https://www.jazzdisco.org/charlie-parker/discography/ | Savoy 936 | (search Charlie Parker Savoy) |   | Bebop |
| Charlie Parker Quintet (live, New Brunswick NJ) | Charlie Parker alto (others unknown) | 1950-08-28 | jazzdisco: https://www.jazzdisco.org/charlie-parker/discography/ | Stash ST-CD-10, The Bird You Never Heard |   |   | Bebop |
| King Pleasure (vocalese) | John Lewis piano, Percy Heath bass, Kenny Clarke drums, King Pleasure vocal | 1953-12-24 | Wikipedia: https://en.wikipedia.org/wiki/King_Pleasure | Prestige 880 | King Pleasure Sings / Annie Ross Sings |   | Vocalese |
| Eddie Jefferson (“Bless My Soul”) | James Moody alto/flute, Arthur Clarke baritone, Sam Jones bass (partial list), Ernie Wilkins arranger (1987 reissue credit) | 1961-12-18 to 1962-02-08 (snippet: AllMusic via search; Jazz Music Archives agrees on the window) | https://www.allmusic.com/album/letter-from-home-mw0000194611 | Riverside RLP 411 (sources disagree on label), Letter from Home | Letter From Home |   | Vocalese |
| Sonny Stitt | Sonny Stitt alto, John Lewis piano, Jim Hall guitar, Richard Davis bass, Connie Kay drums | 1963-01-29 (Wikipedia; one liner sheet gives 01-30, so only the month is agreed) | Wikipedia: https://en.wikipedia.org/wiki/Stitt_Plays_Bird | Atlantic, Stitt Plays Bird (1964) | Stitt Plays Bird | 4:21 | Bebop |
| Roy Hargrove / Christian McBride / Stephen Scott | Roy Hargrove trumpet, Christian McBride bass, Stephen Scott piano | 1995-04-12 / 04-14 | Wikipedia: https://en.wikipedia.org/wiki/Parker%27s_Mood_(album) | Verve, Parker's Mood (1995) | Parker's Mood | 4:19 | Contemporary hard bop |
| Horace Parlan | Horace Parlan piano (solo per the listing) | 1999-01-14 / 01-15 (snippet: Storyville listing via search) | https://storyvillerecords.com/?p=535 | Storyville (issued 2008) | In Copenhagen | 5:27 | Hard bop |
| Curtis Stigers |   | date not found | — |   | Baby Plays Around |   | Contemporary |

Dated candidates: 7 (fewer than 8: about eight versions were checked; the Wikipedia article lists no others and the 1979 Archie Shepp and 1989 Judy Niemack versions seen in a search result had no dated source).

### 489. Manhattan — `earliest-known`
- Ben Selvin, 1925 (search snippet; not verified earliest).

#### Pending Spotify match

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Ben Selvin (earliest-known, unverified) |   | 1925 (date not found) | Wikipedia lists it under 1925 (Columbia 422-D per audio file name): https://en.wikipedia.org/wiki/Manhattan_(song) | Columbia 422-D |   |   | Dance band |
| Paul Whiteman |   | 1925 (date not found) | Wikipedia (year only) |   |   |   | Dance band |
| Lee Wiley | (album has Bobby Hackett trumpet and Joe Bushkin; track lineup not tied) | 1950-12 (album sessions Dec 12 and 14, 1950; snippet) | Wikipedia: https://en.wikipedia.org/wiki/Manhattan_(song) ; AllMusic via search: https://www.allmusic.com/album/MW0000269538 | Columbia, A Night in Manhattan | Night In Manhattan |   | Vocal jazz |
| Ella Fitzgerald | Buddy Bregman arranger/conductor | 1956-08-21 / 08-31 (album sessions; snippet, Wikipedia mirror; per-track date not found) | https://ipfs.aleph.im/ipfs/QmXoypizjW3WknFiJnKLwHCnL72vedxjQkDDP1mXWo6uco/wiki/Ella_Fitzgerald_Sings_the_Rodgers_%26_Hart_Songbook.html | Verve | Ella Fitzgerald Sings The Rodgers And Hart Songbook |   | Vocal jazz |
| Tony Bennett | Ruby Braff cornet, George Barnes and Wayne Wright guitar, John Giuffrida bass | 1973-09 | Tony Bennett discography: https://discography.bloggingtonybennett.com/song/manhattan | Improv, Tony Bennett Sings 10 Rodgers & Hart Songs (1976) | Tony Bennett Sings 10 Rodgers & Hart Songs |   | Vocal jazz |
| Blossom Dearie |   | date not found (album 1959) | — |   | Verve Jazz Masters 51 / Once Upon A Summertime |   | Vocal jazz |
| Stacey Kent |   | date not found | — |   | In Love Again |   | Contemporary vocal |

Dated candidates: 4 (fewer than 8: about twelve versions were checked on the Wikipedia list; few have a dated source and the Dinah Washington, Harry James and Mel Tormé albums gave only years).

### 490. Manteca — `earliest-known`
- Gillespie big band with Chano Pozo, December 1947 (DAHR 12/30; Wikipedia 12/22).
- **Extended:** jazzdisco.org (Gillespie discography) gives 1947-12-30 for the studio recording, matching DAHR; Wikipedia’s 12/22 still conflicts, so the month is kept. No earlier recording found.

#### Pending Spotify match

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Dizzy Gillespie Orchestra (earliest-known) | Chano Pozo | 1947-12 (30th per DAHR and jazzdisco, 22nd per Wikipedia) | DAHR D7VB-3080; Wikipedia; jazzdisco: https://www.jazzdisco.org/dizzy-gillespie/discography/ | Victor 20-3023 | A Night In Tunisia |   | Afro-Cuban bebop |
| Dizzy Gillespie Orchestra (live, Pasadena) | Dizzy Gillespie trumpet, James Moody tenor, Chano Pozo conga (more in source) | 1948-07-19 | jazzdisco: https://www.jazzdisco.org/dizzy-gillespie/discography/ | Gene Norman Presents (GNP) |   |   | Afro-Cuban bebop |
| Dizzy Gillespie and His Orchestra (Chico O’Farrill arranger) | Quincy Jones, Jimmy Nottingham, Ernie Royal trumpets, J.J. Johnson trombone, Hank Mobley, Lucky Thompson tenors, Wade Legge piano, Candido, Mongo Santamaria congas (more in source) | 1954-05-24 | jazzdisco: https://www.jazzdisco.org/dizzy-gillespie/discography/ | Norgran MGN-1003, Afro; Verve, Manteca | Afro / Manteca (Verve) |   | Afro-Cuban jazz |
| Dizzy Gillespie Big Band (Newport) | Dizzy Gillespie, Lee Morgan trumpets, Melba Liston trombone, Benny Golson tenor, Wynton Kelly piano (more in source) | 1957-07-06 | jazzdisco: https://www.jazzdisco.org/dizzy-gillespie/discography/ | Verve MGV-8242, Dizzy Gillespie at Newport | Dizzy Gillespie At Newport |   | Big band |
| Dizzy Gillespie Big Band (Carnegie Hall) | Clark Terry trumpet, Leo Wright alto/flute, Lalo Schifrin piano, Art Davis bass, Chuck Lampkin drums (more in source) | 1961-03-04 | jazzdisco: https://www.jazzdisco.org/dizzy-gillespie/discography/ | Verve, Carnegie Hall Concert | The Dizzy Gillespie Big Band - Carnegie Hall Concert |   | Big band |
| Dizzy Gillespie Sextet (Paris) | Dizzy Gillespie trumpet, Johnny Griffin tenor, Kenny Drew piano, Niels-Henning Ørsted Pedersen bass, Kenny Clarke drums, Humberto Canto conga | 1973-04-13 | jazzdisco: https://www.jazzdisco.org/dizzy-gillespie/discography/ | America (F) 30 AM 6135, The Source; Prestige, The Giant |   |   | Hard bop/Latin |
| Dizzy Gillespie Trio (Montreux) | Dizzy Gillespie trumpet, Toots Thielemans guitar, Bernard Purdie drums | 1980-07-19 | jazzdisco: https://www.jazzdisco.org/dizzy-gillespie/discography/ | Pablo Live, Digital at Montreux 1980 | Digital At Montreux, 1980 |   | Mainstream |
| Cal Tjader |   | date not found | — | Verve | Talkin' Verve: Roots Of Acid Jazz |   | Latin jazz |
| Chico O’Farrill |   | date not found | — |   | The Colors Of Latin Jazz: Soul Cookin' |   | Latin jazz |
| Poncho Sanchez |   | date not found | — |   | Papa Gato |   | Latin jazz |
| Michel Camilo |   | date not found | — |   | Thru My Eyes |   | Latin/contemporary |
| Arturo Sandoval |   | date not found | — |   | Trumpet Evolution |   | Contemporary |

### 491. If Dreams Come True — `earliest-known`
- Chick Webb’s Savoy Orchestra, 1934-01-15, “When Dreams Come True” (DAHR snippet).

#### Pending Spotify match

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Chick Webb (earliest-known; DAHR page not opened) |   | 1934-01-15 | DAHR via search snippet | Columbia |   |   | Swing |
| Benny Goodman Orchestra |   | 1937-12-03 | DAHR BS-017454 (https://adp.library.ucsb.edu/index.php/matrix/refer/200030343, cited in the data file; page not reopened) | Victor | King Of Swing |   | Swing |
| Teddy Wilson and His Orchestra with Billie Holiday | Buck Clayton trumpet, Benny Morton trombone, Lester Young tenor, Teddy Wilson piano, Freddie Green guitar, Walter Page bass, Jo Jones drums, Billie Holiday vocal | 1938-01-06 (snippet) | Session listing via search: https://billieholiday.be/song/0143_if_dreams_come_true.html ; DAHR Brunswick B22255: https://adp.library.ucsb.edu/index.php/matrix/refer/2000472245 | Brunswick | Lester Young: Ken Burns's Jazz (the existing row’s album) |   | Swing vocal |
| Benny Goodman Orchestra (Carnegie Hall concert) | Benny Goodman clarinet, Harry James, Ziggy Elman, Chris Griffin trumpets, Jess Stacy piano, Gene Krupa drums (full roster in source) | 1938-01-16 | Wikipedia: https://en.wikipedia.org/wiki/The_Famous_1938_Carnegie_Hall_Jazz_Concert | Columbia (1999 reissue only) | The Famous 1938 Carnegie Hall Jazz Concert (1999 edition) | 2:34 | Swing, live |
| James P. Johnson |   | 1939-06-14 (aggregator database snippet; unconfirmed, not counted) | search result listing | |   |   | Stride piano |
| Ruby Braff / Ellis Larkins |   | 1972-01 (aggregator database snippet; unconfirmed, not counted) | search result listing |   | Grand Reunion | 4:42 | Mainstream |
| Teddy Wilson |   | 1972-05 (aggregator database snippet; unconfirmed, not counted) | search result listing |   | Blue Mood |   | Swing |

Dated candidates: 4 (fewer than 8: about ten versions were checked; the later versions are dated only by an unnamed track database, flagged above).

### 492. Old Folks at Home — `earliest-known` (changed in sweep: was null)
- No dated early recording found.
- **Sweep:** now A. C. Weaver, 1895-03-30, earliest-known. Berliner matrix 164, take of March 30, 1895 (DAHR, baritone; DAHR marks the date and place as unconfirmed and says it may be the first take). George J. Gaskin remade the same number on October 14, 1896. It is the earliest dated recording found; undated 1890s cylinders (e.g. Vess Ossman’s Edison banjo solo) also exist. No source calls it the first.
- **Extended:** no earlier dated recording found; first-recording entry unchanged. Wikipedia lists Len Spencer 1892 as an early recording (year only, no session date), which would precede Weaver if it is confirmed.

#### Pending Spotify match

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| A. C. Weaver (earliest-known) |   | 1895-03-30 (DAHR marks date unconfirmed) | DAHR Berliner matrix 164: https://adp.library.ucsb.edu/index.php/matrix/refer/2000147829 (cited in the data file; DAHR gives 403 now) | Berliner |   |   | Parlour/acoustic |
| Bunny Berigan and His Orchestra (as “Swanee River”) |   | 1937-05-13 (snippet) | DAHR Victor matrix BS-010167 (search snippet): https://adp.library.ucsb.edu/index.php/matrix/refer/200027766 | Victor 25588 | Let's Do It! |   | Swing |
| Louis Armstrong with the Mills Brothers | Louis Armstrong trumpet/vocal, Mills Brothers | 1937-06-29 (snippet) | DAHR Decca matrix 62323 (search snippet): https://adp.library.ucsb.edu/index.php/matrix/refer/2000290436 | Decca |   |   | Swing vocal |
| Dave Brubeck Quartet | Dave Brubeck piano, Paul Desmond alto, Gene Wright bass, Joe Morello drums | 1959-04-22 / 04-23 | Wikipedia: https://en.wikipedia.org/wiki/Gone_with_the_Wind_(Dave_Brubeck_album) | Columbia, Gone with the Wind | Gone With The Wind | 5:55 | Cool |
| Django Reinhardt |   | 1934–39 (compilation title only; a crowd database suggests 1935-04, unconfirmed) | — |   | The Very Best Of 1934-1939 |   | Gypsy jazz |
| Jimmie Lunceford |   | date not found (a crowd database suggests 1935-09, unconfirmed) | — |   | Jukebox Hits 1935-1947 |   | Swing |
| Kenny Ball |   | date not found | — |   | The Pye Jazz Anthology |   | Trad revival |

Dated candidates: 4 (fewer than 8: about twelve versions were checked; the Wikipedia article and searches turned up few jazz recordings with sourced session dates).

### 493. Panama — `earliest-known`
- Friars Society Orchestra (NORK), 1922 (Wikipedia).

#### Pending Spotify match

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Friars Society Orchestra / New Orleans Rhythm Kings (earliest-known) | Leon Roppolo | 1922 | Wikipedia: https://en.wikipedia.org/wiki/Panama_(jazz_standard) | Gennett |   |   | Early jazz |
| Luis Russell | (New York) | 1930-09-05 | Wikipedia: https://en.wikipedia.org/wiki/Panama_(jazz_standard) |   |   |   | Early swing |
| Bunk Johnson | (New Orleans) | 1942-06-11 | Wikipedia: https://en.wikipedia.org/wiki/Panama_(jazz_standard) |   | Masters of Classic Jazz: Dixieland |   | New Orleans revival |
| Louis Armstrong All Stars | (New York) | 1950-04-26 / 04-27 | Wikipedia: https://en.wikipedia.org/wiki/Panama_(jazz_standard) | Decca, Vol. 2 – Jazz Concert | New Orleans Nights (check) |   | Dixieland |
| The Big Chief Jazz Band | (Oslo) | 1955-06-07 | Wikipedia: https://en.wikipedia.org/wiki/Panama_(jazz_standard) | Philips P 53033 H |   |   | Trad jazz |
| Chris Barber with Wendell Brunious |   | 1991-01-12 (snippet: AllMusic via search; Düsseldorf) | https://www.allmusic.com/album/panama!-mw0000969323 | Panama! (issued 2000) |   |   | Trad jazz |
| Boilermaker Jazz Band |   | 2000-01-14 / 01-15 (snippet: AllMusic via search) | https://www.allmusic.com/album/panama-mw0000992139 | Panama (issued 2002) |   |   | Trad jazz |
| Al Hirt / Marty Paich |   | 1963 album (Our Man in New Orleans; recording dates not given on Wikipedia) | https://en.wikipedia.org/wiki/Our_Man_in_New_Orleans | RCA Victor LPM-2607 | Honey In The Horn and Our Man in New Orleans |   | Dixieland |

Dated candidates: 7 (fewer than 8: about twelve versions were checked; Kid Ory’s version is dated 1944 or 1945 depending on the source, so it was skipped, and the Jimmy Dorsey 1949 and Turk Murphy 1953 versions came only from a magazine article).

### 494. Pannonica — `documented`
- Monk, 1956-10-09, Brilliant Corners (Wikipedia list).

#### Pending Spotify match

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Thelonious Monk (FIRST) | Thelonious Monk piano/celesta, Ernie Henry alto, Sonny Rollins tenor, Oscar Pettiford bass, Max Roach drums | 1956-10-09 | Wikipedia: https://en.wikipedia.org/wiki/Brilliant_Corners ; jazzdisco: https://www.jazzdisco.org/thelonious-monk/discography/ | Riverside, Brilliant Corners | Brilliant Corners | 8:50 | Hard bop |
| Thelonious Monk (solo, San Francisco) | Thelonious Monk piano | 1959-10-21 / 10-22 | jazzdisco: https://www.jazzdisco.org/thelonious-monk/discography/ | Riverside RLP 12-312, Thelonious Alone in San Francisco | Thelonious Alone In San Francisco |   | Solo piano |
| Thelonious Monk Quartet (live, Tokyo) | Charlie Rouse, Butch Warren, Frankie Dunlop | 1963-05-21 | jazzdisco: https://www.jazzdisco.org/thelonious-monk/discography/ | CBS/Sony | Monk In Tokyo (check) |   | Hard bop |
| Thelonious Monk Quartet | Charlie Rouse, Larry Gales, Ben Riley | 1964-10-08 | jazzdisco: https://www.jazzdisco.org/thelonious-monk/discography/ | Columbia CL 2291 | Monk (1964) (check) |   | Hard bop |
| Chick Corea | Chick Corea piano, Miroslav Vitous bass, Roy Haynes drums | 1968-03-14 / 03-19 / 03-27 (sessions of the album; track not tied to one day) | Wikipedia: https://en.wikipedia.org/wiki/Now_He_Sings,_Now_He_Sobs | Blue Note, Circling In (1975); CD bonus on Now He Sings, Now He Sobs | Now He Sings, Now He Sobs | 2:58 | Post-bop |
| Tommy Flanagan | Tommy Flanagan piano, George Mraz bass, Art Taylor drums | 1982-11-30 / 12-01 | Wikipedia: https://en.wikipedia.org/wiki/Thelonica | Enja, Thelonica | Thelonica | 6:58 | Hard bop |
| Paul Motian | Paul Motian drums, Bill Frisell guitar, Joe Lovano tenor, Jim Pepper tenor/soprano, Ed Schuller bass | 1986-07-14 / 07-16 | Wikipedia: https://en.wikipedia.org/wiki/Misterioso_(Paul_Motian_album) | Soul Note, Misterioso | Misterioso | 3:45 | Post-bop |
| Carmen McRae (as “Little Butterfly”, Jon Hendricks lyric) | Carmen McRae vocal, Clifford Jordan saxes, Eric Gunnison piano, George Mraz bass, Al Foster drums | 1988-04-12 / 04-13 | Wikipedia: https://en.wikipedia.org/wiki/Carmen_Sings_Monk | Novus, Carmen Sings Monk | Carmen Sings Monk | 5:15 | Vocal jazz |
| Kurt Rosenwinkel (live, Smalls) | Kurt Rosenwinkel guitar, Avishai Cohen bass, Jorge Rossy drums | 1996-07-10 / 07-24 (snippet: Wikipedia via search; an All About Jazz article says 1995) | https://en.wikipedia.org/wiki/East_Coast_Love_Affair | Fresh Sound New Talent, East Coast Love Affair | East Coast Love Affair | 3:35 | Contemporary |

### 495. In Walked Bud — `documented`
- Monk, 1947-11-21 (Wikipedia list and song article).
- **Extended:** jazzdisco.org confirms 1947-11-21, WOR Studios, NYC.

#### Pending Spotify match

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Thelonious Monk (FIRST) | George Taitt, Sahib Shihab, Bob Paige, Art Blakey | 1947-11-21 | Wikipedia (Genius of Modern Music); jazzdisco: https://www.jazzdisco.org/thelonious-monk/discography/ | Blue Note 548 | Finest In Jazz (or Genius of Modern Music) |   | Bebop |
| Art Blakey’s Jazz Messengers with Monk | Art Blakey drums, Bill Hardman trumpet, Johnny Griffin tenor, Spanky DeBrest bass | 1957-05-14 / 05-15 (album dates; jazzdisco gives 05-15 for this track) | Wikipedia: https://en.wikipedia.org/wiki/Art_Blakey%27s_Jazz_Messengers_with_Thelonious_Monk ; jazzdisco | Atlantic | Art Blakey's Jazz Messengers With Thelonious Monk | 6:39 | Hard bop |
| Monk Quartet (live, Five Spot) | Johnny Griffin, Ahmed Abdul-Malik, Roy Haynes | 1958-08-07 | Wikipedia: https://en.wikipedia.org/wiki/Misterioso_(Thelonious_Monk_album) | Riverside | Misterioso | 11:20 | Hard bop |
| Thelonious Monk Quartet (Underground, Jon Hendricks vocal) | Charlie Rouse tenor, Larry Gales bass, Ben Riley drums, Jon Hendricks vocal | 1967-12-14 / 12-21 / 1968-02-14 (album sessions; the page dates only two other tracks, and sources disagree on whether Dec 14, 1968 belongs to the album; the track is not tied to a day) | Wikipedia: https://en.wikipedia.org/wiki/Underground_(Thelonious_Monk_album) | Columbia, Underground (1968) | Underground | 4:17 | Hard bop/vocal |
| Carmen McRae (as “Suddenly”, live) | Carmen McRae vocal, Charlie Rouse tenor, Larry Willis piano, George Mraz bass, Al Foster drums | 1988-01-30 / 02-01 (live at the Great American Music Hall; the page does not say which night) | Wikipedia: https://en.wikipedia.org/wiki/Carmen_Sings_Monk | Novus, Carmen Sings Monk | Carmen Sings Monk | 3:41 | Vocal jazz |
| Eddie Palmieri | Brian Lynch trumpet, Conrad Herwig, Doug Beavers trombones, Donald Harrison alto, John Benitez bass, Horacio Hernandez drums, Giovanni Hidalgo congas (library record; one source also lists Nicholas Payton) | 2005-01-19 / 01-23 (snippet: Wikipedia via search; a library record says 19–21 and 23) | https://en.wikipedia.org/wiki/Listen_Here!_(Eddie_Palmieri_album) | Concord Picante, Listen Here! | Listen Here! | 5:59 | Latin jazz |

Dated candidates: 6 (fewer than 8: about ten versions were checked; the Wikipedia article names few others, and jazzdisco rows for a 1958-09-11 Coltrane and a 1959-02-28 Town Hall quartet were not used because they did not match album track lists).

### 496. My Buddy — `earliest-known`
- Henry Burr, 1922 (Wikipedia).

#### Pending Spotify match

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Henry Burr (earliest-known) |   | 1922 (date not found) | Wikipedia: https://en.wikipedia.org/wiki/My_Buddy_(song) | Victor |   |   | Popular/early |
| Harry James / Frank Sinatra |   | 1939-08-17 | Wikipedia: https://en.wikipedia.org/wiki/My_Buddy_(song) | Columbia | The Complete Harry James And His Orchestra featuring Frank Sinatra |   | Swing vocal |
| Bing Crosby / Victor Young |   | 1940-12-30 | Wikipedia: https://en.wikipedia.org/wiki/My_Buddy_(song) | Decca |   |   | Vocal |
| Chet Baker | Chet Baker vocal/trumpet, Russ Freeman piano, plus bass and drums (Jimmy Bond, Larance Marable or Peter Littman on the 1956 tracks) | 1956-07-23 / 07-30 (the six additional 1956 tracks) | Wikipedia: https://en.wikipedia.org/wiki/Chet_Baker_Sings | Pacific Jazz PJ-1222 (1956 reissue of Chet Baker Sings) | Chet Baker Sings | 3:19 | Cool vocal |
| Stan Getz / Cal Tjader | Stan Getz tenor, Cal Tjader vibes, Vince Guaraldi piano, Eddie Duran guitar, Scott LaFaro bass, Billy Higgins drums (bass and drums per a library record, not Wikipedia) | 1958-02-08 (snippet: Wikipedia and NYPL catalogue via search) | https://en.wikipedia.com/wiki/Cal_Tjader-Stan_Getz_Sextet | Fantasy 3266 | Stan Getz with Cal Tjader Sextet | 5:14 | Cool/Latin |
| Coleman Hawkins |   | live, date not found | — |   | Somebody Loves Me |   | Swing |

Dated candidates: 5 (fewer than 8: about fourteen versions on the Wikipedia list were checked; most carry only an album year, and the Hawkins, Basie, Tormé and Earl Hines versions had no dated source).

### 497. Evidence — `documented`
- Milt Jackson and the Thelonious Monk Quintet, 1948-07-02 (Wikipedia list).
- **Extended:** jazzdisco.org confirms 1948-07-02, Apex Studios (Blue Note 549). The Carnegie Hall date, once “from memory”, is now confirmed by Wikipedia as 1957-11-29. No earlier recording found.

#### Pending Spotify match

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Thelonious Monk / Milt Jackson (FIRST) | Jackson, John Simmons, Shadow Wilson | 1948-07-02 | Wikipedia; jazzdisco: https://www.jazzdisco.org/thelonious-monk/discography/ | Blue Note 549 | The Best Of Thelonious Monk |   | Bebop |
| Art Blakey’s Jazz Messengers with Monk | Art Blakey drums, Bill Hardman trumpet, Johnny Griffin tenor, Spanky DeBrest bass | 1957-05-14 / 05-15 (album dates; jazzdisco gives 05-15) | Wikipedia: https://en.wikipedia.org/wiki/Art_Blakey%27s_Jazz_Messengers_with_Thelonious_Monk | Atlantic | Art Blakey's Jazz Messengers With Thelonious Monk | 6:46 | Hard bop |
| Monk Quartet with John Coltrane (live, Carnegie Hall) | Thelonious Monk piano, John Coltrane tenor, Ahmed Abdul-Malik bass, Shadow Wilson drums | 1957-11-29 | Wikipedia: https://en.wikipedia.org/wiki/Thelonious_Monk_Quartet_with_John_Coltrane_at_Carnegie_Hall | Blue Note (issued 2005) | At Carnegie Hall | 4:41 | Hard bop |
| Monk Quartet (live, Five Spot) | Johnny Griffin, Ahmed Abdul-Malik, Roy Haynes | 1958-08-07 | jazzdisco: https://www.jazzdisco.org/thelonious-monk/discography/ ; Wikipedia: https://en.wikipedia.org/wiki/Misterioso_(Thelonious_Monk_album) | Riverside; CD bonus on Misterioso | Misterioso | 10:14 | Hard bop |
| Monk Quartet (live, Blackhawk, San Francisco) | Charlie Rouse, John Ore, Billy Higgins, with Joe Gordon trumpet and Harold Land tenor | 1960-04-29 | jazzdisco: https://www.jazzdisco.org/thelonious-monk/discography/ | Riverside/OJC, At the Blackhawk | At The Blackhawk |   | Hard bop |
| Monk Quartet (live, Sankei Hall, Tokyo) | Charlie Rouse, Butch Warren, Frankie Dunlop | 1963-05-21 | jazzdisco: https://www.jazzdisco.org/thelonious-monk/discography/ | Columbia | Monk In Tokyo (check) |   | Hard bop |
| Monk Quartet (live, It Club, Los Angeles) | Charlie Rouse, Larry Gales, Ben Riley | 1964-10-31 | jazzdisco: https://www.jazzdisco.org/thelonious-monk/discography/ ; https://en.wikipedia.org/wiki/Live_at_the_It_Club | Columbia, Live at the It Club | Live At The It Club | 5:45 (LP) / 8:37 (CD) | Hard bop |
| Monk Quartet (live, Jazz Workshop, San Francisco) | Charlie Rouse, Larry Gales, Ben Riley | 1964-11-03 | jazzdisco: https://www.jazzdisco.org/thelonious-monk/discography/ | Columbia, Live at the Jazz Workshop | Live At The Jazz Workshop (Complete) |   | Hard bop |
| Jaki Byard | Jaki Byard piano, Richard Davis bass, Alan Dawson drums (Rahsaan Roland Kirk is on the session) | 1968-09-17 (snippet: jazzdisco via search; one source gives Englewood Cliffs, another NYC) | https://www.jazzdisco.org/prestige-records/catalog-7600-series/ | Prestige PRST 7615, The Jaki Byard Experience; later Pre-Rahsaan | Pre-Rahsaan |   | Post-bop |
| Wynton Marsalis | (septet) | 1994-10-03 / 10-04 (snippet: ECU library record via search; Wikipedia gives Sept 17–18, 1993 and Oct 3–4, 1994 for the album) | https://en.wikipedia.org/wiki/Standard_Time,_Vol._4:_Marsalis_Plays_Monk | Columbia, Marsalis Plays Monk (1999) | Marsalis Plays Monk - Standard Time Vol. 4 |   | Contemporary |

### 498. Shine — `earliest-known`
- Louis Armstrong, 1931-03-09 (earlier popular versions, e.g. California Ramblers 1924, undated).

#### Pending Spotify match

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Louis Armstrong (earliest dated found) | Sebastian New Cotton Club Orchestra | 1931-03-09 | Wikipedia: https://en.wikipedia.org/wiki/Shine_(1910_song) | OKeh 41486 | The Satchmo Era (check) |   | Early swing |
| Bing Crosby / Mills Brothers | Victor Young | 1932-02-29 | Wikipedia: https://en.wikipedia.org/wiki/Shine_(1910_song) | Brunswick 11376 | Jazz Singer 1931-1941 |   | Vocal |
| Ella Fitzgerald |   | 1936-11-19 | Wikipedia: https://en.wikipedia.org/wiki/Shine_(1910_song) | Decca 1062 |   |   | Swing vocal |
| Art Hodes’ Hot Five (Blue Note) | Wild Bill Davison cornet, Sidney Bechet soprano sax/clarinet, Art Hodes piano, Pops Foster bass, Fred Moore drums | 1945-10-12 (jazzdisco shows no LP for this take; a retail listing says Giant of Jazz Vol. 1 has a “Shine”) | jazzdisco: https://www.jazzdisco.org/blue-note-records/discography-1945-1950/ | Blue Note (matrix BN265-0) | Giant Of Jazz Vol. 1 (Bechet/Davison, check) |   | Dixieland |
| Frankie Laine | Carl Fischer conductor, unidentified orchestra | 1947-11-08 (snippet; location given with a question mark) | jazzdisco Mercury listing (search snippet): https://www.jazzdisco.org/mercury-records/discography-1947/session-index | Mercury |   |   | Vocal |
| Albert Nicholas with The Big Chief Jazz Band | Albert Nicholas clarinet (Oslo) | 1955-08-29 | Wikipedia: https://en.wikipedia.org/wiki/Shine_(1910_song) | Philips P 53037 H |   |   | Trad jazz |
| Benny Goodman |   | date not found | — |   | Big Band Hits of Benny Goodman |   | Swing |
| Jesse Stafford |   | 1922–30 (compilation) | — |   | The Herb Wiedoeft - Jesse Stafford Orchestra 1922-1930 |   | Dance band |

Dated candidates: 6 (fewer than 8: about twelve versions were checked; the California Ramblers, Goodman, James and Ry Cooder versions had no sourced session date).

### 499. Bye Bye Blues — `earliest-known`
- Fred Hamm, 1925 (Victor 19662); the 1930 revised song was first recorded by Bert Lown.
- **Extended:** Wikipedia’s list gives “May 1, 1925” for Hamm (Victor 19662-B) but does not say whether this is the session or release date, so the session date stays 1925. No earlier recording found.

#### Pending Spotify match

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Fred Hamm (earliest-known; 1925 version) |   | 1925 (Wikipedia shows May 1, 1925; recording versus release not stated) | Wikipedia: https://en.wikipedia.org/wiki/Bye_Bye_Blues_(song) | Victor 19662-B |   |   | Dance band |
| Bert Lown Hotel Biltmore Orchestra |   | 1930 (date not found) | Wikipedia | Columbia 2258-D |   |   | Dance band |
| Peggy Lee |   | 1947-12-26 | Wikipedia: https://en.wikipedia.org/wiki/Bye_Bye_Blues_(song) |   |   |   | Vocal |
| Les Paul and Mary Ford |   | 1952 (Wikipedia: released) | Wikipedia | Capitol 2316 |   |   | Pop/guitar |
| Julie London | Julie London vocal, Russ Garcia arranger/conductor, Barney Kessel guitar, Shelly Manne drums (selected personnel from the source) | 1956–1957 (album sessions, Radio Recorders, Hollywood) | Wikipedia: https://en.wikipedia.org/wiki/About_the_Blues | Liberty, About the Blues | About The Blues | 1:38 | Vocal |
| Bing Crosby and Louis Armstrong | Billy May arranger/conductor, Stan Wrightsman piano, George Van Eps guitar, Morty Corb bass, Nick Fatool drums | 1960-06-28 / 06-30 | Wikipedia: https://en.wikipedia.org/wiki/Bing_%26_Satchmo | Verve, Bing & Satchmo | Bing & Satchmo | 3:48 | Dixieland vocal |
| Harry James |   | date not found | — |   | The Best Of The War Years |   | Swing |
| Mose Allison |   | date not found (Creek Bank was recorded 1958-08-15, but Wikipedia’s track list for it does not include this tune) | https://en.wikipedia.org/wiki/Creek_Bank |   | Creek Bank |   | Piano/vocal |

Dated candidates: 5 (fewer than 8: about twelve versions of the Wikipedia list were checked; most carry only a year, and the Louis Armstrong 1930 Parlophone, Cal Tjader and Oscar Peterson versions had no dated source).

### 500. I Didn’t Know About You — `earliest-known`
- Ellington with Joya Sherrill, 1944-12-01 (DAHR); instrumental ancestor “Sentimental Lady” 1942.
- **Extended:** a DAHR snippet dates “Sentimental Lady” (the same tune as a Johnny Hodges instrumental, Victor matrix BS-074782, Victor 20-1528) as 1942-07-28 in Chicago; another catalogue entry lists a related take on July 27, so only July 1942 is safe. The instrumental is the earlier recording of the tune; the 1944 song-with-lyrics entry is unchanged.

#### Pending Spotify match

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington (instrumental “Sentimental Lady”) | Johnny Hodges alto | 1942-07 (28th per DAHR snippet) | DAHR Victor matrix BS-074782 (search snippet): https://adp.library.ucsb.edu/index.php/matrix/refer/200055331 | Victor 20-1528 |   |   | Swing |
| Duke Ellington / Joya Sherrill (earliest-known as a song) |   | 1944-12-01 | DAHR D4VB-0456 | Victor 20-1623 |   |   | Swing vocal |
| Count Basie / Thelma Carpenter |   | 1944–45 (date not found) | Wikipedia (charted 1945) |   |   |   | Swing vocal |
| Jo Stafford |   | 1945 (Wikipedia: available that year) | Wikipedia |   | Great Ladies Of Song / Spotlight On Jo Stafford |   | Vocal |
| June Christy | June Christy vocal, Pete Rugolo arranger/conductor, Pete Candoli trumpet, Claude Williamson piano, Laurindo Almeida guitar (full track lineup in source) | 1955-07-26; 1956-01-09 / 01-16 / 01-23 / 01-30; 1956-05-23 (album sessions; track not tied to one day) | Wikipedia: https://en.wikipedia.org/wiki/The_Misty_Miss_Christy | Capitol, The Misty Miss Christy | The Misty Miss Christy | 2:54 | Cool vocal |
| Abbey Lincoln | Benny Carter, Marty Paich and Jack Montrose arrangers (no player list found) | 1956-11-05 / 11-06 (snippet: Wikipedia via search; AllMusic gives July–Nov 1956 for the album with the 1993 bonus tracks) | https://en.wikipedia.org/wiki/Abbey_Lincoln%27s_Affair | Liberty, Abbey Lincoln's Affair... | Abbey Lincoln's Affair... A Story Of A Girl In Love |   | Vocal jazz |
| Ella Fitzgerald with Duke Ellington | Ella Fitzgerald vocal, Duke Ellington arranger/conductor, Barney Kessel guitar (full roster in source) | 1957-06 to 1957-10 (album sessions; infobox June 25–Oct 17, track list June 15–Oct 27, so only the months are agreed) | Wikipedia: https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_the_Duke_Ellington_Song_Book | Verve, Ella Fitzgerald Sings the Duke Ellington Song Book | Ella Fitzgerald Sings The Duke Ellington Song Book | 4:10 | Vocal jazz |
| Jo Stafford | Johnny Mandel orchestrator, Ben Webster, Johnny Hodges, Ray Nance, Conte Candoli (page lists players without track detail) | 1960 (album year; recording dates not given) | Wikipedia: https://en.wikipedia.org/wiki/Jo_%2B_Jazz | Columbia, Jo + Jazz | Jo + Jazz | 3:30 | Vocal jazz |
| Thelonious Monk | Charlie Rouse tenor, Larry Gales bass, Ben Riley drums | 1966–1967 (album range; track not dated) | Wikipedia: https://en.wikipedia.org/wiki/Straight,_No_Chaser_(Thelonious_Monk_album) | Columbia, Straight, No Chaser (1967) | Straight, No Chaser | 6:50 (LP) | Hard bop |
| Kenny Burrell | Kenny Burrell guitar (instrumental) | 1975-02-04 / 02-05 (snippet: Wikipedia via search; Berkeley) | https://en.wikipedia.org/wiki/Ellington_Is_Forever | Fantasy F-79005, Ellington Is Forever | Ellington Is Forever, Vol. 1 | 5:10 | Guitar jazz |
| Cal Tjader / Mary Stallings |   | date not found | — |   | Cal Tjader Plays, Mary Stallings Sings |   | Latin jazz |

Dated candidates: 7 (fewer than 8: about fourteen versions were checked; several are dated only by album year or an album-wide range).

## Doubtful points
- #486 Ethel Waters: day now from a DAHR snippet (1929-05-14), page not opened; #489 Ben Selvin: from a search snippet; #491 Chick Webb: DAHR page not opened.
- #490 Manteca: DAHR and jazzdisco 1947-12-30 vs Wikipedia 12-22, only the month is used.
- #497 Carnegie Hall Coltrane date: confirmed 1957-11-29 by Wikipedia (was “from memory”).
- #484/#497: Wikipedia’s Monk list says Misterioso and Evidence were first recorded 1948-07-02; jazzdisco agrees.
- #499: the 1930 revised song vs the 1925 original; Fred Hamm’s record predates the standard version.
- #482: Wikipedia also dates a Django Reinhardt version 1928, which looks wrong and was not used.
- #483: Wikipedia lists Milt Jackson in the 1945-11-26 lineup; jazzdisco does not.
- #488: Stitt Plays Bird is dated Jan 29, 1963 by Wikipedia but Jan 30 on one liner sheet.
- #500: DAHR snippet 1942-07-28 for “Sentimental Lady” versus a related take listed on July 27.
- jazzdisco rows summarised through a fetch tool (Anthropology Gillespie 1946-02-22, Evidence Blackhawk 1960-04-29, Frankie Laine “Shine” 1947) should be re-checked on the page before being copied into the catalog.

## Spotify matching

Done on 2026-11-16: 135 query lines in one throttled `tracks:search` run (no DAILY CAP, RATE LIMITED or QUOTA_EXCEEDED), saved in the scratch folder as search.txt. Candidates without a sourced date were not queried (date-not-found rows, album-year-only rows). 95 recordings were written; every tune has at least 2. Spotify release dates were never used as `recorded`. `tracks:verify -- 481-500`: 95 tracks, 3 title flags (see the end).

Per tune (Spotify album and length in brackets). "Left out" lists candidates that were queried but not matched, or not queried.

- **#481 My Man's Gone Now (7)**: Jepson, FIRST (Highlights from Porgy and Bess, 4:04); Anne Brown (An Original Cast Album, 4:01); Ella Fitzgerald and Louis Armstrong (Porgy & Bess, 4:04; year only, album sessions); Miles Davis (Porgy and Bess, 6:14); Bill Evans Trio (Sunday At The Village Vanguard, 6:21); Nina Simone (Sings The Blues, 4:15; sessions straddle 1966-67, so the album release year is used with `dateIsRelease`); Mulgrew Miller (Work!, on the Chapters 1 & 2 reissue, 6:00). Left out: Miles Davis 1981 (Spotify's track is a Kix Club, Boston, June 1981 recording, which does not match the Avery Fisher Hall date in the notes).
- **#482 Runnin' Wild (6)**: Original Memphis Five, FIRST (Collection Vol. 1, 2:56; label not named by the compilation); Nora Bayes (vaudeville compilation, 2:45); Ellington Jungle Band (Creole Rhapsody, 2:40); Lunceford (Essential Masters, 3:13); Goodman Quartet (Essential Benny Goodman, 2:37); Ella Fitzgerald (Rhythm Is My Business, 2:43). Left out: Patricola, Ted Weems (not on Spotify under these names), Teddy Wilson 1945 (only unrelated 1950s versions found).
- **#483 Anthropology (2)**: Parker, FIRST, as "Thriving From A Riff" (Savoy compilation, 2:58; take not identified); Gillespie 1946 (Essential Dizzy Gillespie, Take 1, 2:38). Left out: the Parker live versions (1949 Roost, 1950 Birdland, St Nick's, Sweden) and the 1951 Birdland concert, since the Spotify hits could not be tied to those dates, and Claude Thornhill and others with no dated source.
- **#484 Misterioso (7)**: Monk, FIRST (Genius Of Modern Music Vol. 1, 3:20); Rollins (Volume Two, 9:24); Monk Five Spot 1958 (10:53); Monk at the It Club (Complete, 8:22; Oct 31 or Nov 1, year only); Lovano (Hometown Sessions, 5:48); Motian (Misterioso, 6:55); Frisell/Carter/Motian (6:36). Left out: Monk at the Jazz Workshop (search returned only the It Club track).
- **#485 When the Sun Comes Out (6)**: Dorsey/O'Connell, FIRST (The Very Best Of, 3:24; year only); Tormé (Dek-Tette remaster, 3:18); Christy (Gone For The Day, 3:08); Streisand 1963 (Second Album, 3:21); Turrentine (The Spoiler, 6:00); Pepper (Winter Moon, 5:49). Left out: Helen Merrill and Ella Fitzgerald (found on Spotify, but the album sessions span two years and the notes do not say which session holds the track), Goodman/Forrest (not queried).
- **#486 Am I Blue (5)**: Ethel Waters, FIRST (Complete Jazz Series 1926-1929, track titled "Am I Blue (05-14-29)", 3:16); Noone (Jimmie Noone 1929, 3:31); Holiday (Complete on Columbia, 2:50); Ray Charles (The Genius of Ray Charles, 3:39; album sessions May and June 1959, so year only); Grant Green (Am I Blue, 6:56). Left out: Hanshaw (three Hanshaw versions on Spotify, none tied to the Columbia take).
- **#487 I've Got a Crush on You (9)**: Lee Wiley 1939, FIRST (Sweet And Lowdown, 3:15, compilation); Fitzgerald/Larkins (Ella Sings Gershwin, 3:16); Wiley 1950 (Night in Manhattan, 3:26); Dinah Washington (In the Land of Hi-Fi, 3:03); Thad Jones (Magnificent Thad Jones Vol. 3, 7:36); Fitzgerald 1959 (Gershwin Song Book, 3:30); Lockjaw Davis (Jawbreakers, 5:54); Zoot Sims (and the Gershwin Brothers, 3:01); Stacey Kent (Dreamsville, 4:43). Left out: Vaughan 1946 and Sinatra 1947 (Spotify has only later versions), Peterson 1952 (only a Bill Henderson album), Chris Connor and Dorothy Dandridge (not queried).
- **#488 Parker's Mood (5)**: Parker, FIRST (Savoy 10-inch LP Collection, 3:04; take not identified); King Pleasure (King Pleasure Sings, 2:58); Stitt (Stitt Plays Bird, 4:18); Hargrove/McBride/Scott (Parker's Mood, 4:19); Parlan (In Copenhagen, 5:29). Left out: Parker 1950 New Brunswick (the Stash album is not on Spotify), Eddie Jefferson (date only a range).
- **#489 Manhattan (3)**: Wiley (Night in Manhattan, 3:25); Fitzgerald (Rodgers and Hart Song Book, 2:53); Bennett (3:16). Left out: Ben Selvin 1925 (FIRST; two Spotify hits, neither tied to Columbia 422-D) and Paul Whiteman 1925 (no session date).
- **#490 Manteca (4)**: Gillespie 1947, FIRST (Essential Dizzy Gillespie, 3:06); Newport 1957 (7:11); Carnegie Hall 1961 (6:26); Montreux 1980 (9:26). Left out: Pasadena 1948 and Paris 1973 (no distinct Spotify track), "Manteca Theme" on Afro (Spotify dates the album 1954-01-26, before the 1954-05-24 session in the notes, so the session date looks wrong).
- **#491 If Dreams Come True (3)**: Chick Webb, FIRST (Introducing Chick Webb, 3:23, matches the DAHR length); Goodman (King of Swing, 3:08); Teddy Wilson/Holiday (Complete on Columbia, take 1, 3:03). Left out: Goodman's Carnegie Hall concert (not found).
- **#492 Old Folks at Home (2)**: Berigan, as "Swanee River" (Bunny, 2:25); Armstrong and the Mills Brothers (Decca Singles Vol. 2, 2:18). Left out: Weaver 1895 (FIRST; not on Spotify), Brubeck 1959 (only a 101 Strings album returned).
- **#493 Panama (5)**: NORK/Friars, FIRST (Complete Recordings 1922-1925, 2:39); Luis Russell (The Luis Russell Story, 3:15); Bunk Johnson (Superior Jazz Band, 2:56); Armstrong All Stars (New Orleans Nights, 5:04); Boilermaker (Panama, 6:57). Left out: Big Chief Jazz Band 1955 and Chris Barber 1991 (not found).
- **#494 Pannonica (7)**: Monk, FIRST (Brilliant Corners, 8:49); Monk solo SF (Remastered 2026, 3:52); Monk Tokyo (7:45); Corea (3:00); Flanagan (Thelonica, 7:02); Motian (3:51); McRae as "Little Butterfly" (5:14). Left out: Monk 1964 (only a re-take, 9:02), Rosenwinkel (the date is disputed, 1995 or 1996).
- **#495 In Walked Bud (4)**: Monk, FIRST (Genius Of Modern Music Vol. 1, 2:54); Blakey/Monk (Deluxe Edition); Monk Five Spot (11:22); Palmieri (5:59). Left out: Underground and the McRae live track (dates are album-wide ranges).
- **#496 My Buddy (4)**: Harry James/Sinatra (2:53); Crosby (3:08); Chet Baker (Chet Baker Sings, 3:19); Getz/Tjader (5:15). Left out: Henry Burr 1922 (FIRST; the Spotify tracks are not tied to the 1922 Victor).
- **#497 Evidence (5)**: Monk/Jackson, FIRST (Milt Jackson And The Thelonious Monk Quintet, 2:34); Blakey/Monk (6:42); Monk Five Spot (OJC, 10:17); Monk Tokyo (7:51); Jaki Byard (The Jaki Byard Experience, 4:24). Left out: Carnegie Hall 1957, Blackhawk 1960, It Club and Jazz Workshop 1964 (no matching Spotify track), Marsalis (album sessions in 1993 and 1994).
- **#498 Shine (3)**: Armstrong 1931, FIRST (budget compilation Saga Jazz, 3:24; less certain); Crosby/Mills Brothers (Chronological Vol. 1, 3:24); Laine (Mercury Years, 2:53; date from a snippet). Left out: Ella Fitzgerald 1936 (two Spotify compilations, neither tied to Decca 1062), Hodes and Nicholas (not found).
- **#499 Bye Bye Blues (3)**: Fred Hamm, FIRST (Bye Bye Blues, 3:18; year only); Peggy Lee (Miss Peggy Lee, 2:50); Crosby/Armstrong (Bing & Satchmo, 3:48). Left out: Julie London (album sessions 1956-57), Bert Lown (no date).
- **#500 I Didn't Know About You (5)**: Ellington/Hodges "Sentimental Lady", FIRST (BD Music Presents Johnny Hodges, 3:05, budget compilation); Christy (Misty Miss Christy, 2:51; sessions span 1955-56, so the 1956 release year is used with `dateIsRelease`); Abbey Lincoln (2:47); Fitzgerald/Ellington (4:10; year only); Burrell (5:09). Left out: Ellington/Sherrill 1944 (only an undated 2026 compilation), Jo Stafford 1960 (no session date).

### First-recording decisions

- **#486 Am I Blue**: refined from "1929" to 1929-05-14. DAHR (matrix W148532, Columbia 1837-D, New York) states the date; a second listing repeats it. Still `earliest-known`.
- **#492 Old Folks at Home**: unchanged (A. C. Weaver, 1895-03-30). Wikipedia names Len Spencer in 1892, but a search found no page giving the issue or a session, only a year in a notable-recordings list, so it is not counted.
- **#500 I Didn't Know About You**: now the instrumental "Sentimental Lady" (Ellington, Johnny Hodges feature), Victor matrix BS-074782, 1942-07-28 in Chicago (DAHR), issued on Victor 20-1528 in 1943. The 1944 Joya Sherrill recording is the first with lyrics and is described in the note. The tune's `year` stays 1944 (the song).
- **#491 If Dreams Come True**: checked: Chick Webb's Columbia W152686 (1934-01-15) was issued on Columbia 2883-D, as "When Dreams Come True"; unchanged.
- Other existing first recordings (#481 Victor 11881, #483 Savoy 903, #484 Blue Note 560, #488 Savoy 936, #490 Victor 20-3023, #494 Riverside, #495 Blue Note 548, #497 Blue Note 549, #498 OKeh 41486, #499 Victor 19662) were all issued at the time. #482, #485, #489, #493 and #496 were year-only 78 issues.

### Checks

`tracks:verify` title flags, justified: `anthropology--charlie-parker-1945` (first issued as "Thriving on a Riff", Spotify "Thriving From A Riff"); `old-folks-at-home--bunny-berigan-1937` (Berigan's record is titled "Swanee River"); `pannonica--carmen-mcrae-1988` (Jon Hendricks's lyric version, "Little Butterfly").
