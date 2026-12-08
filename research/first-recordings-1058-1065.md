# Research notes: first recordings and recording dates (#1058–#1065, swing-dance extras)

Data file: [`src/data/songs-1058-1065.ts`](../src/data/songs-1058-1065.ts). Written December 2026.

**Status:** Spotify matching pending. Query lines are in `.matching/extras/1058-1065/queries.txt` (one per dated candidate below, keys `<rank>-<nn>` in table order).

## Method

- Web research only; no Spotify calls. Sources read: Wikipedia song articles (Mr. Five by Five, Cow-Cow Boogie, Apollo Jump, Don't Cry Baby, Shoo Shoo Baby, That Ain't Right, A Slip of the Lip), and search-result snippets of the UCSB Discography of American Historical Recordings (DAHR), 45worlds, SecondHandSongs, musicfactsdb, NYPL and Will Friedwald's essay on That Ain't Right.
- "released YYYY" rows have no session date and come from a Wikipedia version list or an album listing. SecondHandSongs and musicfactsdb dates are flagged (crowd-edited / snippet).
- Sites that refused: DAHR direct fetches answer 405 (only search snippets used); one Wikipedia guess (`Don't_Cry_Baby_(1943_song)`) returned 404 and the correct title was found by search. No 429 responses. Nothing on fetched pages asked for any action.
- Swing-dance coverage: searches for Jonathan Stout, Gordon Webster, Glenn Crytzer, Hot Sugar Band, Naomi and Her Handsome Devils, Big Bad Voodoo Daddy, Brian Setzer, Royal Crown Revue, Squirrel Nut Zippers and Lavay Smith found no dated release of these eight tunes. The latest dance-oriented rows are Imelda May (Mr. Five by Five, 2013) and Haruomi Hosono (Cow-Cow Boogie, 2013).
- None of the eight titles is already in the catalog under another title (grep of src/data/songs-*.ts). The only hit for "Take It and Git" is the title of an Andy Kirk compilation named in the Dedicated to You entry (#561-580), not the tune.
- Ambiguity: the chart list dates "Take It and Git" 1936; DAHR shows the tune recorded 31 July 1942 and a 1936 Kirk title "Git" that was not shown to be the same melody. "Apollo Jump": DAHR (5 Sep 1941) and Wikipedia (29 Jul 1942) disagree; DAHR preferred.

## Per-song findings


### 1058. Mr. Five by Five: `earliest-known`
- Composers: music Gene de Paul; Don Raye; lyrics none credited (1942).
- Origin: Jump novelty of 1942 by Don Raye and Gene de Paul, a tribute to the heavyweight blues shouter Jimmy Rushing of Count Basie's band. Ella Mae Morse sang it with Freddie Slack's orchestra for the young Capitol label (Capitol 115), and Harry James with Helen Forrest and the Andrews Sisters covered it the same year.
- First recording: **Ella Mae Morse with Freddie Slack and His Orchestra**, 1942. Wikipedia names the Slack and Morse record (Capitol 115, 1942) as the original; it was number one on the Harlem Hit Parade for two non-consecutive weeks. No session date was found: Slack's third Capitol session was 21 May 1942 (Cow-Cow Boogie, Capitol 102) and Mr. Five by Five followed on a later session, so the year only is given. The Andrews Sisters' Decca session of 22 July 1942 is the earliest exact date found for the tune.
- Facts: Wikipedia credits the song to Don Raye and Gene de Paul and says it was inspired by Jimmy Rushing, featured vocalist of Count Basie's orchestra from 1935 to 1948. | The Slack/Morse record on Capitol 115 reached number 10 on the pop chart and number one on the Harlem Hit Parade for two non-consecutive weeks (Wikipedia). | The Andrews Sisters recorded it for Decca on 22 July 1942 (DAHR matrix 71152, Decca 18470) and reached number 14 on Billboard. | Harry James and his orchestra with Helen Forrest recorded it for Columbia later in 1942 and it appeared on Variety's coin-machine best-seller list in December 1942 (Wikipedia). | The Harmony Sisters recorded it in Stockholm on 31 August 1943 with Thore Ehrling's orchestra (Telefunken A-5359), and Imelda May sang it on the 2013 film soundtrack of Gangster Squad (Wikipedia).
- Sources: Wikipedia: Mr. Five by Five https://en.wikipedia.org/wiki/Mr._Five_by_Five ; DAHR: Decca matrix 71152, The Andrews Sisters (seen through search results) https://adp.library.ucsb.edu/index.php/matrix/refer/2000299265 ; DAHR: Columbia matrix HCO911, Harry James (seen through search results; no date read) https://adp.library.ucsb.edu/index.php/matrix/refer/2000617705
- Dated candidates: 6

### 1059. Cow-Cow Boogie: `documented`
- Composers: music Don Raye; lyrics Benny Carter; Gene de Paul (1942).
- Origin: Country-flavoured boogie novelty of 1942, written for the Abbott and Costello film Ride 'Em Cowboy, in which Ella Fitzgerald was to sing it; the number was cut from the film. Ella Mae Morse learned it from a soundtrack of Fitzgerald and recorded it with Freddie Slack's orchestra in one take; the record was Capitol's first million-seller.
- First recording: **Ella Mae Morse with Freddie Slack and His Orchestra**, 1942-05-21. A discography entry and Freddie Slack's Wikipedia article place the Capitol 102 session in Los Angeles on 21 May 1942; Wikipedia calls it Capitol's second release and first million-seller. Morse recalled doing it in a single take she thought was a rehearsal. Wikipedia also lists the Ink Spots with Ella Fitzgerald (3 November 1943).
- Facts: Wikipedia credits the music to Don Raye and the lyrics to Benny Carter and Gene de Paul; a Decca session listing credits all three jointly. | The song was written for the 1942 Abbott and Costello film Ride 'Em Cowboy and cut from it, though Ella Fitzgerald was in the cast (Wikipedia). | Slack and Morse recorded it in Los Angeles on 21 May 1942 and Capitol released it around 29 June to 1 July 1942 as Capitol 102 (45worlds, Wikipedia). | The Ink Spots with Ella Fitzgerald recorded it for Decca on 3 November 1943 (DAHR matrix 71482); it reached number one on the Harlem Hit Parade and number 10 on the pop chart. | Later versions include Frankie Laine (1961), the Mills Brothers (San Antonio Rose, 1961), Ray Stevens (Misty, 1975), Mel Torme with Rob McConnell and the Boss Brass (1986) and The Judds (Heartland, 1987).
- Sources: Wikipedia: Cow-Cow Boogie https://en.wikipedia.org/wiki/Cow-Cow_Boogie ; Wikipedia: Freddie Slack https://en.wikipedia.org/wiki/Freddie_Slack ; 45worlds: Capitol 102 (seen through search results) https://mail.45worlds.com/78rpm/record/nc543764us ; DAHR: Decca matrix 71482, Ella Fitzgerald and the Ink Spots (seen through search results) https://adp.library.ucsb.edu/index.php/matrix/refer/2000299699
- Dated candidates: 8

### 1060. Apollo Jump: `documented`
- Composers: music Lucky Millinder; Prince Robinson; Ernest Purce; lyrics none credited (1941).
- Origin: Fast instrumental by Lucky Millinder, the tenor saxophonist Prince Robinson and the baritone saxophonist Ernest Purce, named for the Apollo Theater in Harlem. Millinder's Decca record (Decca 18529, issued early 1943) was his second number one on the Harlem Hit Parade and became a Lindy hop favourite.
- First recording: **Lucky Millinder and His Orchestra**, 1941-09-05. DAHR lists Decca matrix 69708, "Apollo jump" by the Lucky Millinder Orchestra, taken in New York on 5 September 1941 and issued on Decca 18529 (seen through search results). Wikipedia says 29 July 1942, but the DAHR matrix for that date is a different title ("Are you ready?"), so DAHR is preferred. No earlier recording is known.
- Facts: Wikipedia credits Lucius "Lucky" Millinder, Prince Robinson and Ernest Purce; DAHR's credit field does not identify a composer. | DAHR dates Decca matrix 69708 to 5 September 1941 in New York; Wikipedia gives 29 July 1942, a date DAHR attaches to a different matrix. | The record was issued as Decca 18529 with "Are You Ready" on the flip side (45worlds dates the issue January 1943). | It was Millinder's second number one on the Harlem Hit Parade and held the top spot for two weeks in February 1943 (Wikipedia). | Modern reissues include The Chronological Lucky Millinder 1941-1942 (Classics 712) and a 2002 Proper Records collection titled Apollo Jump.
- Sources: Wikipedia: Apollo Jump https://en.wikipedia.org/wiki/Apollo_Jump ; DAHR: Decca matrix 69708, Lucky Millinder Orchestra (seen through search results) https://adp.library.ucsb.edu/index.php/matrix/refer/2000297821 ; DAHR: Decca 18529 https://adp.library.ucsb.edu/index.php/objects/refer/317686
- Dated candidates: 1

### 1061. Take It and Git: `earliest-known`
- Composers: music not identified; lyrics none credited (1942).
- Origin: Kansas City-style riff number that Andy Kirk and his Twelve Clouds of Joy recorded for Decca in July 1942; it became the first record to top the Harlem Hit Parade (24 October 1942). The chart list that prompted this entry dates it 1936, probably from the Kirk compilation of that title; Kirk's 1936 Decca session instead produced "Git" (matrix 60861), whose relation to this tune was not checked.
- First recording: **Andy Kirk and His Twelve Clouds of Joy**, 1942-07-31. DAHR lists Decca matrix 71240, "Take it and git" by Andy Kirk and his Twelve Clouds of Joy, taken in New York on 31 July 1942 and issued on Decca 4366 with "Hip hip hooray" (seen through search results). A different title, "Git" (Decca matrix 60861, 3 March 1936, Decca 931), was not shown to share the melody, so it is not treated as the first recording; DAHR does not identify the composer of either.
- Facts: DAHR dates the Decca 4366 recording to 31 July 1942 in New York and does not identify a composer. | Wikipedia's Andy Kirk article says the 1942 record was the first single to reach number one on the Harlem Hit Parade, on 24 October 1942. | Mary Lou Williams, the band's pianist and arranger, left the Kirk band in 1941 per a Folkways note, so she is probably not on the 1942 record (not confirmed from a personnel listing). | Kirk's 1936 Decca session of 3 March 1936 produced a different title, "Git" (Decca 931 with "Steppin' pretty"); whether it is the same riff was not established. | The tune was reissued on compilations such as Jukebox Hits 1936-1949 (2005) and Take It and Git: The Very Best of Andy Kirk.
- Sources: DAHR: Decca matrix 71240, Andy Kirk (seen through search results) https://adp.library.ucsb.edu/index.php/matrix/refer/2000299353 ; DAHR: Decca 4366 https://adp.library.ucsb.edu/index.php/objects/refer/313316 ; DAHR: Decca matrix 60861 "Git" (seen through search results) https://adp.library.ucsb.edu/index.php/matrix/refer/2000288974 ; Wikipedia: Andy Kirk (musician) https://en.wikipedia.org/wiki/Andy_Kirk_(musician)
- Dated candidates: 1

### 1062. Don't Cry Baby: `documented`
- Composers: music James P. Johnson; lyrics Saul Bernie; Stella Unger (1929).
- Origin: Blues ballad written by the stride pianist James P. Johnson with words by Saul Bernie and Stella Unger. Bessie Smith recorded it with Johnson at the piano in 1929, her last year of major-label sessions; Erskine Hawkins' 1942 Bluebird record, with a trimmed arrangement and a Jimmy Mitchell vocal, became the biggest Harlem Hit Parade success of 1943 and a slow-dance standard.
- First recording: **Bessie Smith with James P. Johnson**, 1929-10-11. DAHR lists Columbia matrix W149137, "Don't cry, baby" by James P. Johnson and Bessie Smith, taken in New York on 11 October 1929 and issued on Columbia 14487-D; Wikipedia names it as the earliest documented recording.
- Facts: DAHR credits James P. Johnson as composer with Saul Bernie and Stella Unger as lyricists; the Bluebird label of the Hawkins record credits Jimmy Mitchell and Sammy Lowe. | Erskine Hawkins recorded it for Victor in New York on 27 May 1942 (matrix BS-073288, Bluebird 30-0813, released 2 July 1943) with Jimmy Mitchell singing. | Wikipedia says Hawkins simplified Johnson's original, dropping the verse and the bridge, and that the record went to number one on the Harlem Hit Parade and number 15 on the pop chart. | The Hawkins record is heard on the soundtrack of Spike Lee's 1992 film Malcolm X (Wikipedia). | Etta James had a hit with it in 1961 (Argo; number six R&B), Aretha Franklin recorded it on 27 April 1962 (SecondHandSongs snippet), and Ray Charles and James Brown cut it in 1964.
- Sources: Wikipedia: Don't Cry Baby https://en.wikipedia.org/wiki/Don%27t_Cry_Baby ; DAHR: Columbia matrix W149137, Bessie Smith (seen through search results) https://adp.library.ucsb.edu/index.php/matrix/refer/2000038695 ; DAHR: Victor matrix BS-073288, Erskine Hawkins (seen through search results) https://adp.library.ucsb.edu/index.php/matrix/refer/200054611
- Dated candidates: 9

### 1063. A Slip of the Lip (Can Sink a Ship): `documented`
- Composers: music Mercer Ellington; Luther Henderson; lyrics none credited (1942).
- Origin: Wartime caution song ("loose lips sink ships") by Mercer Ellington and Luther Henderson, recorded by Duke Ellington's orchestra with Ray Nance singing and playing cornet and Johnny Hodges on alto. The Victor record (20-1528) topped the Harlem Hit Parade for a week in 1943.
- First recording: **Duke Ellington and His Famous Orchestra**, 1942-07-28. DAHR lists Victor matrix BS-074783, "A slip of the lip (can sink a ship)" by the Duke Ellington Famous Orchestra with Ray Nance, recorded in Chicago (Studio A) on 28 July 1942 and issued as Victor 20-1528; one Fitt Collection entry gives 27 July. Wikipedia says the single was sung by Nance with a cornet solo by him and an alto solo by Hodges.
- Facts: Wikipedia credits Mercer Ellington and Luther Henderson as writers. | Victor 20-1528 has "Sentimental Lady" on the flip side; the catalogue release date is 1943. | The record reached number one on the Harlem Hit Parade for one week in September 1943 (Wikipedia). | Ellington made a "very similar" version in November 1943 for World Transcriptions; a Circle Records release lists 8 November 1943 (Wikipedia, NYPL). | Sources disagree by one day on the 1942 session (27 or 28 July).
- Sources: Wikipedia: A Slip of the Lip (Can Sink a Ship) https://en.wikipedia.org/wiki/A_Slip_of_the_Lip_(Can_Sink_a_Ship) ; DAHR: Victor matrix BS-074783 (seen through search results) https://adp.library.ucsb.edu/index.php/matrix/refer/200055332 ; DAHR: Victor 20-1528 https://adp.library.ucsb.edu/index.php/objects/refer/15961 ; NYPL Research Catalog: Circle release https://www.nypl.org/research/research-catalog/bib/b16159414
- Dated candidates: 2

### 1064. Shoo-Shoo Baby: `documented`
- Composers: music Phil Moore; lyrics Phil Moore (1943).
- Origin: Wartime song by Phil Moore (a soldier's girl waiting at home), sung by the Andrews Sisters in the 1943 film Three Cheers for the Boys. Their Decca record reached number two on the pop chart in 1944 and Ella Mae Morse took it to number one on the R&B chart for Capitol in December 1943.
- First recording: **The Andrews Sisters**, 1943-10-05. Wikipedia gives the Andrews Sisters' recording date as 5 October 1943, released in December 1943 on Decca with "Down in the Valley" on the other side. It is the earliest version listed; Ella Mae Morse's Capitol 143 was released the same month.
- Facts: Wikipedia credits the song to Phil Moore; the Andrews Sisters sang it in the 1943 film Three Cheers for the Boys. | The Andrews Sisters' Decca single was a 1944 hit reaching number two (Wikipedia). | Ella Mae Morse recorded it with Dick Walters and his orchestra for Capitol 143 (December 1943); it reached number four on the pop chart and number one on the R&B charts for two weeks. | Glenn Miller (with the Crew Chiefs) and Frank Sinatra also recorded it in the 1940s, and Georgia Gibbs cut it for Decca (DAHR matrix 80498); no dates for these were read. | Later covers include Bobbysocks! (1984) and Mis-Teeq, who recorded it for the 2005 film Valiant.
- Sources: Wikipedia: Shoo Shoo Baby (song) https://en.wikipedia.org/wiki/Shoo_Shoo_Baby_(song) ; 45worlds: Capitol 143 (seen through search results) https://mail.45worlds.com/78rpm/record/143us ; DAHR: Decca matrix 80498, Georgia Gibbs (seen through search results) https://adp.library.ucsb.edu/index.php/matrix/refer/2000308715
- Dated candidates: 4

### 1065. That Ain't Right: `documented`
- Composers: music Nat King Cole; Irving Mills; lyrics Irving Mills (1941).
- Origin: Blues-flavoured swing number credited to Nat King Cole and the publisher Irving Mills, who according to Will Friedwald bought it and "Straighten Up and Fly Right" from Cole outright. The King Cole Trio's only issued Decca record of it (backed with "Hit That Jive Jack") topped the Harlem Hit Parade in early 1943.
- First recording: **King Cole Trio**, 1941-10. DAHR lists Decca matrix 69852, "That ain't right" by the King Cole Trio, with a session date of 22 October 1941; 45worlds gives 23 October, so only the month is stated here. Wikipedia and Friedwald place it at the trio's last of four Decca sessions (Cole, Oscar Moore guitar, Wesley Prince bass).
- Facts: Wikipedia credits Nat King Cole and Irving Mills; both Decca reissues credit Cole alone, according to Will Friedwald. | The record was the trio's debut single on Decca and number one on the Harlem Hit Parade for one week (Wikipedia). | Fats Waller and Ada Brown performed it in the 1943 film Stormy Weather (a musicfactsdb listing gives 23 January 1943). | Mildred Bailey recorded it with the Ellis Larkins Trio for Victor (matrix D7VB-0154), dated 20 February 1947 in DAHR's Cole listing. | Frankie Laine included it on his 1957 album Rockin'; Savoy rushed out an early cover by the "Bunny Banks Trio" while the song charted (Friedwald).
- Sources: Wikipedia: That Ain't Right https://en.wikipedia.org/wiki/That_Ain%27t_Right ; DAHR: Decca matrix 69852, King Cole Trio (seen through search results) https://adp.library.ucsb.edu/index.php/matrix/refer/2000297965 ; Will Friedwald: Nat King Cole deep cuts, That Ain't Right https://willfriedwald.substack.com/p/nat-king-cole-deep-cuts-that-aint ; DAHR: Victor matrix D7VB-0154, Mildred Bailey (seen through search results) https://adp.library.ucsb.edu/index.php/matrix/refer/300008363
- Dated candidates: 4

## Pending Spotify match

Only values read in a source are filled; blank = not found. "released YYYY" rows have no session date. Lengths are from the source where given.

### 1058. Mr. Five by Five

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Ella Mae Morse with Freddie Slack and His Orchestra (**first**) | Ella Mae Morse vocal, Freddie Slack piano | released 1942 | Wikipedia https://en.wikipedia.org/wiki/Mr._Five_by_Five (Capitol 115; session date not found) | Capitol 115 (78), 1942 | Freddie Slack: Capitol compilation (Cow-Cow Boogie / Mr. Five by Five) |  | Jump blues / boogie swing vocal |
| The Andrews Sisters with Vic Schoen and His Orchestra | Andrews Sisters vocal, Vic Schoen conducting | 1942-07-22 | DAHR Decca matrix 71152 (search result) https://adp.library.ucsb.edu/index.php/matrix/refer/2000299265 ; Decca 18470 | Decca 18470 (78), 1942 | The Andrews Sisters: Decca compilation |  | Swing vocal trio |
| Harry James and His Orchestra (Helen Forrest vocal) | Helen Forrest vocal | released 1942 | Wikipedia https://en.wikipedia.org/wiki/Mr._Five_by_Five (Columbia, later in 1942; DAHR matrix HCO911 seen but date not read) | Columbia (78), 1942 | Harry James: Columbia 1942 compilation |  | Big-band swing vocal |
| Harmony Sisters with Thore Ehrling's Orchestra |  | 1943-08-31 | Wikipedia https://en.wikipedia.org/wiki/Mr._Five_by_Five (recorded Stockholm) | Telefunken A-5359 (78), 1943 | Thore Ehrling: Swedish swing compilation |  | Swedish swing vocal trio |
| Dave Pell's Big Band |  | released 1959 | SecondHandSongs work page snippet (Dave Pell's Big Band, 1959; crowd-edited) https://secondhandsongs.com/work/139551/versions | LP, 1959 | Dave Pell: 1959 big-band album |  | Cool-school big band |
| Imelda May |  | released 2013 | Wikipedia https://en.wikipedia.org/wiki/Mr._Five_by_Five (Gangster Squad soundtrack, 2013) | Gangster Squad soundtrack, 2013 | Gangster Squad (Original Motion Picture Soundtrack) |  | Retro vocal, film soundtrack |

Dated candidates: 6 (fewer than 8: the Morse, James, Dave Pell and Imelda May rows are release years only; Humphrey Lyttelton with Jimmy Rushing and Harry Parry were listed without dates, a Jimmy Rushing Columbia matrix CO60473 has no date in the snippet, and no modern swing-band version was found)

### 1059. Cow-Cow Boogie

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Ella Mae Morse with Freddie Slack and His Orchestra (**first**) | Ella Mae Morse vocal, Freddie Slack piano | 1942-05-21 | 45worlds Capitol 102 (search result) https://mail.45worlds.com/78rpm/record/nc543764us ; Wikipedia Freddie Slack https://en.wikipedia.org/wiki/Freddie_Slack | Capitol 102 (78), 1942 | Freddie Slack: Capitol compilation / Cow-Cow Boogie |  | Boogie-woogie swing vocal |
| Ella Fitzgerald and the Ink Spots | Ella Fitzgerald vocal, Ink Spots vocal | 1943-11-03 | DAHR Decca matrix 71482 (search result) https://adp.library.ucsb.edu/index.php/matrix/refer/2000299699 ; Wikipedia https://en.wikipedia.org/wiki/Cow-Cow_Boogie | Decca (78), 1944 | Ella Fitzgerald: Decca compilation (Ella Fitzgerald and the Ink Spots) | 2:52 | Vocal group swing |
| Frankie Laine |  | released 1961 | Wikipedia https://en.wikipedia.org/wiki/Cow-Cow_Boogie (Bear Family Rawhide 9-CD set; session date not read) | Columbia, 1961 | Frankie Laine: Rawhide (Bear Family) |  | Pop vocal, western swing flavour |
| The Mills Brothers |  | released 1961 | Wikipedia https://en.wikipedia.org/wiki/Cow-Cow_Boogie (album San Antonio Rose, 1961) | LP, 1961 | San Antonio Rose |  | Vocal group |
| Ray Stevens |  | released 1975 | Wikipedia https://en.wikipedia.org/wiki/Cow-Cow_Boogie (album Misty, 1975) | LP, 1975 | Misty |  | Country pop novelty |
| Mel Torme with Rob McConnell and the Boss Brass | Mel Torme vocal, Rob McConnell conducting | released 1986 | Wikipedia https://en.wikipedia.org/wiki/Cow-Cow_Boogie (album, 1986) | Concord LP, 1986 | Mel Torme, Rob McConnell and the Boss Brass |  | Vocal jazz with big band |
| The Judds | Wynonna Judd vocal, Naomi Judd vocal | released 1987-02-02 | Wikipedia https://en.wikipedia.org/wiki/Cow-Cow_Boogie ; readdork track page (album date 2 February 1987) | Heartland (LP), 1987 | Heartland |  | Country duo |
| Haruomi Hosono |  | released 2013 | Search snippet (Heavenly Music covers album, 2013; not read in full) | Heavenly Music, 2013 | Heavenly Music |  | Japanese pop standards cover |

Dated candidates: 8 (Fitzgerald/Ink Spots and Slack rows have session dates; the later rows are album release years; no modern swing-dance band version was found)

### 1060. Apollo Jump

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Lucky Millinder and His Orchestra (**first**) |  | 1941-09-05 | DAHR Decca matrix 69708 (search result) https://adp.library.ucsb.edu/index.php/matrix/refer/2000297821 ; Wikipedia gives 1942-07-29 (conflict, DAHR preferred) | Decca 18529 (78), 1943 | The Chronological Lucky Millinder 1941-1942 / Apollo Jump (Proper, 2002) |  | Jump band, Harlem big-band stomp |

Dated candidates: 1 (fewer than 8: no other recording of this tune was found; searches for Illinois Jacquet, Lionel Hampton, Basie and the modern swing bands turned up only Millinder reissues, and Jacquet's "Jumpin' at the Apollo" is a different piece)

### 1061. Take It and Git

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Andy Kirk and His Twelve Clouds of Joy (**first**) |  | 1942-07-31 | DAHR Decca matrix 71240 (search result) https://adp.library.ucsb.edu/index.php/matrix/refer/2000299353 ; Decca 4366 | Decca 4366 (78), 1942 | Take It and Git: The Very Best of Andy Kirk |  | Kansas City swing riff band |

Dated candidates: 1 (fewer than 8: no other version found; the 1936 "Git" is a different title not shown to be the same melody, and the sources found list no covers or modern swing-band recordings)

### 1062. Don't Cry Baby

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Bessie Smith with James P. Johnson (**first**) | Bessie Smith vocal, James P. Johnson piano | 1929-10-11 | DAHR Columbia matrix W149137 (search result) https://adp.library.ucsb.edu/index.php/matrix/refer/2000038695 | Columbia 14487-D (78), 1929 | Bessie Smith: The Complete Recordings Vol. 5 / Columbia compilation |  | Classic blues with stride piano |
| Erskine Hawkins and His Orchestra (Jimmy Mitchell vocal) | Jimmy Mitchell vocal | 1942-05-27 | DAHR Victor matrix BS-073288 (search result) https://adp.library.ucsb.edu/index.php/matrix/refer/200054611 | Bluebird 30-0813 (78), released 1943-07-02 | Erskine Hawkins: Bluebird compilation (Malcolm X soundtrack) |  | Swing big band slow blues |
| Tony Bennett |  | released 1950 | Wikipedia https://en.wikipedia.org/wiki/Don%27t_Cry_Baby (Columbia, 1950) | Columbia (78), 1950 | Tony Bennett: Columbia early singles |  | Pop vocal |
| Etta James |  | released 1961 | Wikipedia https://en.wikipedia.org/wiki/Don%27t_Cry_Baby (Argo single July 1961; album The Second Time Around) | Argo (45), 1961 | The Second Time Around |  | Rhythm and blues |
| Aretha Franklin |  | 1962-04-27 | SecondHandSongs performance snippet (first recording date; crowd-edited) https://secondhandsongs.com/performance/263910/versions | Columbia, 1962 | The Tender, the Moving, the Swinging Aretha Franklin |  | Soul-jazz vocal |
| Ray Charles |  | released 1964 | originals.be https://www.originals.be/en/originals/13479 (album Sweet and Sour Tears, 1964) | ABC-Paramount LP, 1964 | Sweet and Sour Tears |  | R&B vocal with orchestra |
| James Brown |  | released 1964 | search snippet (Showtime, Smash, April 1964; not read in full) | Smash LP, 1964 | Showtime |  | Soul revue |
| Tony Bennett |  | released 2001 | Wikipedia https://en.wikipedia.org/wiki/Don%27t_Cry_Baby (Playin' with My Friends: Bennett Sings the Blues) | Columbia CD, 2001 | Playin' with My Friends: Bennett Sings the Blues |  | Vocal jazz |
| Madeleine Peyroux |  | released 2004 | Wikipedia https://en.wikipedia.org/wiki/Don%27t_Cry_Baby (Careless Love, 2004) | Rounder CD, 2004 | Careless Love |  | Vocal jazz |

Dated candidates: 9 (two session-dated rows 1929 and 1942, one 1962 session date from a snippet, six release years; no modern swing-dance band version found; Billie Holiday, Bob Wills, Kenny Burrell and others are listed by Wikipedia without dates)

### 1063. A Slip of the Lip (Can Sink a Ship)

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington and His Famous Orchestra (Ray Nance vocal) (**first**) | Ray Nance vocal and cornet, Johnny Hodges alto saxophone | 1942-07-28 | DAHR Victor matrix BS-074783 (search result) https://adp.library.ucsb.edu/index.php/matrix/refer/200055332 ; Victor 20-1528 | Victor 20-1528 (78), 1943 | The Duke Ellington Orchestra: Victor compilation (Never No Lament / Blanton-Webster era) |  | Swing big band novelty vocal |
| Duke Ellington and His Orchestra (World Transcription) |  | 1943-11 | Wikipedia https://en.wikipedia.org/wiki/A_Slip_of_the_Lip_(Can_Sink_a_Ship) ; NYPL Circle release lists 8 November 1943 https://www.nypl.org/research/research-catalog/bib/b16159414 | World Transcriptions (transcription disc), 1943 | Duke Ellington: Circle / Hindsight transcription compilation |  | Swing big band |

Dated candidates: 2 (fewer than 8: searches found no other artist's recording of this tune, and no modern swing-band version)

### 1064. Shoo-Shoo Baby

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| The Andrews Sisters (**first**) | Andrews Sisters vocal | 1943-10-05 | Wikipedia https://en.wikipedia.org/wiki/Shoo_Shoo_Baby_(song) | Decca (78), December 1943 | The Andrews Sisters: Decca compilation (Greatest Hits) |  | Swing vocal trio |
| Ella Mae Morse with Dick Walters and His Orchestra | Ella Mae Morse vocal | released 1943-12 | 45worlds Capitol 143 (search result; Wikipedia says 1943) https://mail.45worlds.com/78rpm/record/143us | Capitol 143 (78), December 1943 | Ella Mae Morse: Capitol compilation |  | Jump blues vocal |
| Bobbysocks! |  | released 1984 | Wikipedia https://en.wikipedia.org/wiki/Shoo_Shoo_Baby_(song) (debut LP, 1984) | LP, 1984 | Bobbysocks |  | Pop vocal duo |
| Mis-Teeq |  | released 2005 | Wikipedia mirror https://wiki.riteme.site/wiki/Shoo_Shoo_Baby_(song) (Valiant, 2005) | Valiant soundtrack, 2005 | Valiant (Original Soundtrack) |  | R&B film soundtrack |

Dated candidates: 4 (fewer than 8: the Glenn Miller/Crew Chiefs, Sinatra and Georgia Gibbs versions turned up without dates and no modern swing-band version was found)

### 1065. That Ain't Right

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| King Cole Trio (**first**) | Nat King Cole piano and vocal, Oscar Moore guitar, Wesley Prince bass | 1941-10 | DAHR Decca matrix 69852 (search result: 22 Oct 1941) https://adp.library.ucsb.edu/index.php/matrix/refer/2000297965 ; 45worlds says 23 Oct, so month only | Decca 8630 (78), 1942 | The King Cole Trio: Decca Sessions 1940-1941 |  | Small-group blues swing |
| Fats Waller and Ada Brown | Fats Waller piano and vocal, Ada Brown vocal, Benny Carter trumpet | 1943-01-23 | musicfactsdb listing (search snippet, crowd-edited) https://musicfactsdb.com/Recording/Index/8260797 | Stormy Weather film soundtrack, 1943 | Stormy Weather (Original Soundtrack) |  | Film swing duet |
| Mildred Bailey with the Ellis Larkins Trio | Mildred Bailey vocal, Ellis Larkins piano | 1947-02-20 | DAHR Victor matrix D7VB-0154 (search result) https://adp.library.ucsb.edu/index.php/matrix/refer/300008363 | Victor (78), 1947 | Mildred Bailey: Victor sides / Jazzline compilation |  | Swing vocal with piano trio |
| Frankie Laine |  | released 1957 | Wikipedia https://en.wikipedia.org/wiki/That_Ain%27t_Right (album Rockin') | Columbia LP, 1957 | Rockin' |  | Pop vocal, rock and roll era |

Dated candidates: 4 (fewer than 8: the Bunny Banks Trio (Savoy) cover has no date found, and no modern swing-band or later jazz version turned up)

## Spotify matching (2026-12-07)

26 recordings matched from 35 search queries. Picks per tune are the row numbers of the pending tables above; rows not listed were left out.

- 1058 Mr. Five by Five: 01 (first), 02, 03, 06. Out: 04 (no hit); 05 Dave Pell (the hit is on a 1999 compilation and may not be the 1959 album).
- 1059 Cow-Cow Boogie: 01 (first), 03, 05, 06, 07, 08. Out: 02 Ella Fitzgerald and the Ink Spots, 04 Mills Brothers (no hit).
- 1060 Apollo Jump: 01 (first). Its date stays as DAHR gives it (5 September 1941); Wikipedia says 29 July 1942.
- 1061 Take It and Git: 01 (first).
- 1062 Don't Cry Baby: 01 (first), 02, 03, 04, 05, 07, 08, 09. Out: 06 Ray Charles (the only hit is "Baby, Don't You Cry", a different song).
- 1063 A Slip of the Lip: 01 (first). Out: 02 (the 1943 transcription can't be told apart from the Victor side on compilations).
- 1064 Shoo-Shoo Baby: 01 (first), 02, 03. Out: 04 (no hit). 01 is the 2:44 track; a 2:53 track on "Hits" (2012) was not used.
- 1065 That Ain't Right: 01 (first), 04. Out: 02 (no hit); 03 Mildred Bailey (Spotify's two tracks are labelled 2 February and 1 March 1947, neither the notes' 20 February).

## Follow-up research (2026-12-08)

- Apollo Jump: DAHR is right. Decca matrix 69708 was recorded 5 September 1941; Wikipedia's 29 July 1942 is the date of the flip side, Are You Ready? (matrix 71243). Decca 18529 came out in January 1943 (45worlds, snippet). https://adp.library.ucsb.edu/index.php/objects/detail/317686/Decca_18529
