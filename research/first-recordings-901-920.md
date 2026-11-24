# Research notes: first recordings and recording dates (#901–#920, LIGHT tier)

Data file: [`src/data/songs-901-920.ts`](../src/data/songs-901-920.ts). Written November 2026.

**Status:** Spotify matching pending, so every song's `recordings` list is empty and marked
`// TODO pending Spotify match`. Candidate versions are in the [Pending Spotify match](#pending-spotify-match) tables.

## Method

Sources: local JazzStandards.com stub page text (credits and "Listen and Compare" samples); Wikipedia song and album
articles; web-search snippets from UCSB DAHR, Dot Time Records, 45worlds and MusicBrainz. ClassicJazzStandards.com has
no page for any of these 20 tunes. DAHR pages were only seen as search-result snippets, never fetched. Dates are
session dates, except rows marked "released YYYY" (original release year, never a reissue; allowed since Nov 12). `documented` was not used anywhere: no source I read says
outright "this was the first recording". Earlier versions were looked for via Wikipedia lists and DAHR snippets, but not
exhaustively (light tier).

Extended research (November 2026): each tune was extended toward 8-12 dated versions. Sources: Wikipedia song and album
articles (album infoboxes and track lists for session dates, personnel and lengths), the UCSB DAHR (matrix and record
pages seen only as search-result snippets, cited on adp.library.ucsb.edu; fetching them returned 403, so no DAHR page was
read directly and no alternate DAHR host was fetched), billieholiday.be (session page), a Radio Swiss Jazz database
snippet (Kenny Burrell 1966-10, no page URL kept, not counted), 45worlds (search snippets) and sondheimguide.com (search
snippet). jazzdisco.org was reached only through search listings. Rows with only a Wikipedia year are marked "year only" or
"released YYYY" and count as dated candidates; rows whose date could not be sourced have no URL and are not counted.
Challenges to the first recording found in this round: 906 (Louis Katzman, Decca, 1934-08-21), 910 (Tony Pastor, 1941-08-05)
and 915 (Ray Miller, Columbia, 1922-03-16); in the file the FIRST row and the per-song bullet were changed, src/ was not.
908 now shows the same first recording as src/ (Sammy Davis Jr., 1955-07-29). Search summaries sometimes disagreed with
each other (909 Clinton 08-01 vs 08-15) and are noted in the tune's table. DAHR pages (403) were not retried. No site asked
for a CAPTCHA or login, and no page asked me to do anything.

## Per-song findings

- **901. Aunt Hagar's Blues** — `earliest-known`: Tim Brymn's Black Devil Four, OKeh S-7856, 1921-04 (DAHR snippet; day not found). Alice Leslie Carter's recording is c. Sept 1921 (Wikipedia, called the first vocal one); Brown and Terry Jazzola Boys, Sept 1921. The song itself is 1920 (Handy, Brymn).
- **902. I See Your Face Before Me** — `earliest-known`: Mildred Bailey, Vocalion 3931, 1938-01-10 (Wikipedia). Lombardo and Casa Loma session dates not given, so an earlier one is not excluded.
- **903. Equinox** — `earliest-known`: Coltrane, Atlantic, 1960-10 (Wikipedia: sessions Oct 24 and 26, 1960; a search result puts Equinox on the 26th; only the month used).
- **904. I've Got My Love to Keep Me Warm** — `earliest-known`: Ray Noble / Howard Barrie, 1937-01-05 (Wikipedia).
- **905. I Want to Talk About You** — `earliest-known`: Billy Eckstine orchestra, 1944-12-05, arr. Tadd Dameron (Dot Time Records, WRTI via search). JazzStandards.com says 1946; the recording was released in 1945.
- **906. The Continental** — `earliest-known`: Louis Katzman's Orchestra (issued as The Castilians), Decca 109, 1934-08-21 (DAHR snippet; extended research, November 2026; was Leo Reisman, Brunswick 6973, 1934-09, 45worlds Sept 7, community-submitted). Film performance in The Gay Divorcee does not count as a recording.
- **907. Moonlight Becomes You** — `earliest-known`: Bing Crosby, Decca 18513, 1942-06-12 (Wikipedia).
- **908. Wait Till You See Her** — `earliest-known`: Sammy Davis Jr. (Morty Stevens), Decca L 8596, 1955-07-29 (DAHR snippet, as set in the sweep; Sinatra 1956-04-04 is the next one). Ella Fitzgerald's Rodgers and Hart songbook entry on Wikipedia is doubtful (her songbook has "Wait Till You See Him", a different song). No recording from 1942 found; no By Jupiter cast record found.
- **909. At Long Last Love** — `earliest-known`: Larry Clinton / Bea Wain, Victor BS-024427, 1938-08 (DAHR snippet says 8/15/1938; another listing gives the same day in Los Angeles for Casa Loma/Decca, so only the month is stated). Kay Kyser's Brunswick 8209 undated. JazzStandards.com says 1937, but the show was 1938.
- **910. Dream Dancing** — `earliest-known`: Tony Pastor Orchestra (Johnny McAfee), Victor BS-067529 / Bluebird B-11267, 1941-08-05 (DAHR, extended research November 2026; challenge to src/). Next: Fred Astaire with the Delta Rhythm Boys, Decca 18188, 1941-09-10 (DAHR session date; Wikipedia calls it the release date). In the film the song was an instrumental (not a record).
- **911. Brazil** — `earliest-known`: Francisco Alves, Odeon 11768, released Aug 1939, recorded `1939` (session date not found); title "Aquarela do Brasil". Year of tune on JazzStandards.com is 1941 (English lyric).
- **912. This Year's Kisses** — `earliest-known`: Shep Fields, Bluebird 6757, 1936-12-28 (Wikipedia).
- **913. There Are Such Things** — `earliest-known`: Tommy Dorsey / Sinatra / Pied Pipers, Victor BS-075400, 1942-07-01 (DAHR snippet). Wikipedia calls it the first version without a date.
- **914. Chattanooga Choo Choo** — `earliest-known`: Glenn Miller, 1941-05-07 (Wikipedia).
- **915. (Please) Do It Again** — `earliest-known`: Ray Miller Orchestra, Columbia matrix 80245, 1922-03-16 (DAHR snippet; issued Columbia (U.K.) 3127, Aug 1922; extended research November 2026, challenge to src/). Next: Paul Whiteman, Victor B-26247 master 1922-03-28 (first takes 03-15 unissued). Show: The French Doll, Feb 1922.
- **916. Tonight** — `earliest-known`: Original Broadway cast (Larry Kert, Carol Lawrence), 1957-09-29 (Wikipedia album article).
- **917. Away in a Manger** — `earliest-known`: Trapp Family Choir, Victor BS-047083, 1940-02-21 (DAHR; set in the sweep, caveat that DAHR searches were thin). Before the sweep no source dated an early recording. Wikipedia credits the 1887 melody to James R. Murray; the JazzStandards.com page also lists a stray "Mtume", which I treated as a data error and left out.
- **918. All Alone** — `earliest-known`: Abe Lyman's California Orchestra, Brunswick 2742, 1924-09-10 (DAHR snippets, set in the sweep). Wikipedia names several 1925 recordings (Jolson, McCormack, Whiteman, others) with no session dates.
- **919. You Are My Sunshine** — `earliest-known`: Pine Ridge Boys, Bluebird, 1939-08-22 (Wikipedia). Authorship disputed.
- **920. I Can't Stop Loving You** — `earliest-known`: Don Gibson, RCA Studio B, 1957-12-03 (Wikipedia). A country song; jazz versions are Basie 1963, Sinatra/Basie 1964, Ellington 1965 (years only).

## Pending Spotify match

Cells left blank were not found in a source I read. "Release" is the album as named on JazzStandards.com's sample list
unless stated. Rows marked FIRST are the first recordings above. Lengths were not available from my sources.

### 901. Aunt Hagar's Blues
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| FIRST Tim Brymn's Black Devil Four | | 1921-04 | DAHR snippet (S-7856); OKeh 8054 record page: https://adp.library.ucsb.edu/index.php/objects/refer/251987 | OKeh 8054 | | 78 rpm | early vocal group |
| King Oliver | | (date unconfirmed; probably the 1927-10-14 Dixie Syncopators side below) | | | Alligator Hop | | early jazz |
| James P. Johnson | | | | | The Original James P. Johnson | | stride |
| Kid Ory | | | | | Kid Ory Plays The Blues | | trad |
| Art Tatum | | 1949 (year only) | Wikipedia: https://en.wikipedia.org/wiki/Aunt_Hagar%27s_Blues | Capitol | | | swing piano |
| Louis Armstrong All-Stars | | | | | The Essential Louis Armstrong | | trad |
| Isham Jones Orchestra ("Aunt Hagar's Children Blues") | | 1922-11 (approx.; DAHR) | DAHR snippet: https://adp.library.ucsb.edu/index.php/matrix/refer/2000217069 | Brunswick (78) | | 78 rpm | dance band |
| Frank Westphal Orchestra | | 1923-03-29 | DAHR snippet (Columbia matrix 80916, Chicago): https://adp.library.ucsb.edu/index.php/matrix/detail/2000028683/80916-Aunt_Hagars_blues | Columbia (78) | | 78 rpm | dance band |
| Ted Lewis and his Band | | 1923-04-16 | DAHR (Columbia matrix 80970, take 3, A3879): https://adp.library.ucsb.edu/index.php/matrix/detail/2000028737/80970-Aunt_Hagars_blues | Columbia A3879 | | 78 rpm | jazz band |
| King Oliver's Dixie Syncopators | | 1927-10-14 | DAHR snippet (Brunswick matrix E6667): https://adp.library.ucsb.edu/index.php/matrix/refer/2000224849 | Brunswick (78) | Alligator Hop | 78 rpm | New Orleans jazz |
| Ted Lewis and his Band | | 1930-01-20 | DAHR snippet (Columbia W149784): https://adp.library.ucsb.edu/index.php/matrix/refer/2000039342 | Columbia (78) | | 78 rpm | dance band |
| Bob Chester Orchestra | | 1939-10-12 | DAHR snippet (Victor BS-040957, Bluebird B-10513): https://adp.library.ucsb.edu/index.php/matrix/refer/200038994 | Bluebird B-10513 | | 78 rpm | swing |
| Eddie Condon Orchestra | | 1947-08-06 | DAHR snippet (Decca 74030; page found on another DAHR host, path given on adp): https://adp.library.ucsb.edu/index.php/matrix/refer/2000302247 | Decca (78) | | 78 rpm | Dixieland |

Dated candidates: 9 (Brymn, Jones, Westphal, Lewis 1923, Oliver, Lewis 1930, Chester, Condon, Tatum). The Isham Jones date is approximate ("about November 1922"); the Brymn page URL is the OKeh 8054 object page cited in src/.

### 902. I See Your Face Before Me
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| FIRST Mildred Bailey | | 1938-01-10 | Wikipedia (cites 78discography): https://en.wikipedia.org/wiki/I_See_Your_Face_Before_Me | Vocalion 3931 | | 78 rpm | swing vocal |
| Frank Sinatra | arr. Nelson Riddle | released 1955 (session date not found) | Wikipedia: https://en.wikipedia.org/wiki/I_See_Your_Face_Before_Me | In the Wee Small Hours | In The Wee Small Hours | | vocal jazz |
| Hank Mobley | Lee Morgan tpt, Harold Mabern p, Larry Ridley b, Billy Higgins d | 1965-06-18 | Wikipedia (Dippin'): https://en.wikipedia.org/wiki/Dippin%27 | Dippin' (Blue Note BST 84209, 1966) | Dippin' | | hard bop |
| Dave Brubeck | | released 1957 (session date not found) | Wikipedia: https://en.wikipedia.org/wiki/I_See_Your_Face_Before_Me | Plays and Plays and... | Plays For Lovers | | cool |
| Johnny Hartman | | released 1955 (session date not found) | Wikipedia: https://en.wikipedia.org/wiki/I_See_Your_Face_Before_Me | Songs from the Heart | The Johnny Hartman Collection | | vocal |
| Miles Davis | Red Garland p, Oscar Pettiford b, Philly Joe Jones d | 1955-06-07 | Wikipedia (The Musings of Miles): https://en.wikipedia.org/wiki/The_Musings_of_Miles | The Musings of Miles (Prestige) | The Musings Of Miles (check before matching) | 4:46 | cool/hard bop |
| John Coltrane | Red Garland p, Paul Chambers b, Art Taylor d | 1958-03-26 | Wikipedia (Settin' the Pace): https://en.wikipedia.org/wiki/Settin%27_the_Pace | Settin' the Pace (Prestige, 1961) | Settin' The Pace | 9:59 | hard bop ballad |
| Carmen McRae | Ernie Wilkins arr./cond.; Zoot Sims, Phil Woods, Art Farmer et al. | 1959-11-10 / 11-12 | Wikipedia (Something to Swing About): https://en.wikipedia.org/wiki/Something_to_Swing_About | Something to Swing About (Kapp, 1960) | Something To Swing About (check before matching) | 2:21 | vocal jazz big band |
| Nat King Cole (piano) | | released 1956 (session date not found) | Wikipedia: https://en.wikipedia.org/wiki/I_See_Your_Face_Before_Me | The Piano Style of Nat King Cole | | | piano jazz |
| Doris Day | | released 1957 (session date not found) | Wikipedia: https://en.wikipedia.org/wiki/I_See_Your_Face_Before_Me | Day by Night | | | vocal |

Dated candidates: 10 (Bailey, Sinatra, Mobley, Brubeck, Hartman, Davis, Coltrane, McRae, Cole, Day; five by release year only). Bing Crosby's 1938-02-03 Kraft Music Hall item is a radio broadcast (issued only in a 2009 box set), not counted. The 1937 original cast (Evelyn Laye) has no record found.

### 903. Equinox
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| FIRST John Coltrane | McCoy Tyner, Steve Davis, Elvin Jones | 1960-10 (24th/26th) | Wikipedia: https://en.wikipedia.org/wiki/Equinox_(composition) | Coltrane's Sound (1964) | Coltrane's Sound | 8:33 | modal/hard bop |
| Gerald Wilson Orchestra | | 1969 (release year; session not found) | Wikipedia (year type not stated): https://en.wikipedia.org/wiki/Equinox_(composition) | Eternal Equinox | New York, New Sound (JS sample) | | big band |
| Hubert Laws | | 1972 (release year) | Wikipedia (year type not stated): https://en.wikipedia.org/wiki/Equinox_(composition) | Wild Flower | Wild Flower | | jazz-funk |
| Rhoda Scott | | 1972 (release year) | Wikipedia (year type not stated): https://en.wikipedia.org/wiki/Equinox_(composition) | Live at the Olympia | Jazz In Paris - Live At The Olympia | | soul jazz organ |
| Gil Scott-Heron | | released 1994 (year as given by Wikipedia; session/release not stated) | Wikipedia (year type not stated): https://en.wikipedia.org/wiki/Equinox_(composition) | Spirits | | | soul jazz |
| Larry Coryell, John Scofield, Joe Beck | | released 1979 (year as given by Wikipedia; type not stated) | Wikipedia: https://en.wikipedia.org/wiki/Equinox_(composition) | Tributaries (Novus) | Tributaries (check before matching) | | jazz-fusion guitar |
| Pharoah Sanders | | 1987 (year as given by Wikipedia; type not stated) | Wikipedia: https://en.wikipedia.org/wiki/Equinox_(composition) | Oh Lord, Let Me Do No Wrong | Oh Lord, Let Me Do No Wrong (check before matching) | | post-bop |
| Eddie Daniels | | 1990 (year as given by Wikipedia; type not stated) | Wikipedia: https://en.wikipedia.org/wiki/Equinox_(composition) | Nepenthe (GRP) | Nepenthe (check before matching) | | contemporary jazz |
| Dave Valentin | | 1996 (year as given by Wikipedia; type not stated) | Wikipedia: https://en.wikipedia.org/wiki/Equinox_(composition) | Primitive Passions | | | Latin jazz flute |
Dated candidates: 9 (Coltrane, Wilson, Laws, Scott, Scott-Heron, Coryell, Sanders, Daniels, Valentin; all but Coltrane are Wikipedia years whose session/release type is not stated). No earlier recording found; Wikipedia says Coltrane played it live earlier (with Miles Davis' rhythm section; Monterey 1960), undated and unissued, so not a first recording. src/ and this file agree (1960-10).

### 904. I've Got My Love to Keep Me Warm
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| FIRST Ray Noble (Howard Barrie) | | 1937-01-05 | Wikipedia (cites Rust): https://en.wikipedia.org/wiki/I%27ve_Got_My_Love_to_Keep_Me_Warm | | | 78 rpm | dance band |
| Red Norvo / Mildred Bailey | | 1937-01-08 | Wikipedia: https://en.wikipedia.org/wiki/I%27ve_Got_My_Love_to_Keep_Me_Warm ; DAHR snippet (Columbia C1736, Chicago): https://adp.library.ucsb.edu/index.php/matrix/refer/2000661987 | | Irving Berlin: A Hundred Years | | swing |
| Billie Holiday | | 1937-01-12 | Wikipedia (cites billieholiday jazzdisco): https://en.wikipedia.org/wiki/I%27ve_Got_My_Love_to_Keep_Me_Warm ; DAHR (Vocalion matrix 20507, page found via search): https://adp.library.ucsb.edu/index.php/matrix/refer/2000472143 | | | | swing vocal |
| Les Brown (arr. Skip Martin) | | 1946 (year only) | Wikipedia: https://en.wikipedia.org/wiki/I%27ve_Got_My_Love_to_Keep_Me_Warm | Columbia 38324 | | | big band |
| Ella Fitzgerald | Paul Weston arr./cond. | 1958-03-13 / 03-19 | Wikipedia (Ella Fitzgerald Sings the Irving Berlin Song Book): https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_the_Irving_Berlin_Song_Book | Irving Berlin Songbook (Verve, 1958) | The Complete Ella Fitzgerald Song Books | 3:00 | vocal jazz |
| Art Tatum and His Swingsters | Art Tatum p/celeste | 1937-02-26 | DAHR snippet (Decca DLA 727): https://adp.library.ucsb.edu/index.php/matrix/refer/2000267150 | Decca (78) | | 78 rpm | swing piano |
| Glen Gray / Casa Loma Orchestra (Kenny Sargent) | | 1937 (year only) | Wikipedia: https://en.wikipedia.org/wiki/I%27ve_Got_My_Love_to_Keep_Me_Warm | | | 78 rpm | dance band |
| Shep Fields Rippling Rhythm Orchestra | | 1937 (year only) | Wikipedia: https://en.wikipedia.org/wiki/I%27ve_Got_My_Love_to_Keep_Me_Warm | | | 78 rpm | dance band |
| Billie Holiday with Tony Scott Orchestra | Leroy Lovett arr.; Charlie Shavers tpt, Budd Johnson ts, Tony Scott cl, Billy Taylor or Carl Drinkard p, Billy Bauer g, Leonard Gaskin b, Cozy Cole d | 1955-02-14 | billieholiday.be session page: https://billieholiday.be/session/0132_1955-feb-14.html | Stay With Me (Verve MGV 8302) | Stay With Me (check before matching) | 3:57 | vocal jazz |
| Ella Fitzgerald and Louis Armstrong | Oscar Peterson p, Herb Ellis g, Ray Brown b, Louie Bellson d | 1957-07-23 / 07-31 / 08-13 (album; Radio Swiss Jazz snippet gives 08-13 for this track) | Wikipedia (Ella and Louis Again): https://en.wikipedia.org/wiki/Ella_and_Louis_Again | Ella and Louis Again (Verve, Oct 1957) | Ella And Louis Again | 3:09 | vocal jazz duet |

Dated candidates: 10 (Noble, Norvo, Holiday 1937, Tatum, Gray, Fields, Les Brown, Holiday 1955, Ella and Louis, Ella Songbook; Gray and Fields are Wikipedia year-only, 1937). The Powell/Faye film soundtrack (Feb 1937) has no recording date. Nothing earlier than Noble found.

### 905. I Want to Talk About You
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| FIRST Billy Eckstine Orchestra | arr. Tadd Dameron | 1944-12-05 | Dot Time / WRTI (via search): https://www.wrti.org/wrti-spotlight/2023-02-07/hear-catherine-russells-fine-new-single-i-want-to-talk-about-you ; https://www.dottimerecords.com/dot-time-news/catherine-russell-i-want-to-talk-about-you/ | DeLuxe 2003 (78, 1945; label no. per a discography snippet) | Together (JS sample) | | bebop big band |
| John Coltrane | McCoy Tyner, Jimmy Garrison, Elvin Jones | 1963-10-08 (live at Birdland, NYC) | Wikipedia (Live at Birdland): https://en.wikipedia.org/wiki/Live_at_Birdland_(John_Coltrane_album) | Live at Birdland (Impulse!, Jan 1964) | Live At Birdland | 8:11 | modal |
| David Murray Quartet | John Hicks, Ray Drummond, Ralph Peterson | 1986-03-01 | Wikipedia: https://en.wikipedia.org/wiki/I_Want_to_Talk_About_You | Black Saint, 1989 | | 13:40 | post-bop |
| Pharoah Sanders | William Henderson p, Stafford James b, Eccleston Wainwright Jr. d | 1990-07-17 / 07-19 | Wikipedia (Welcome to Love): https://en.wikipedia.org/wiki/Welcome_to_Love | Welcome to Love (Timeless, 1991) | Welcome To Love | 8:14 | spiritual/ballad |
| Stephane Grappelli / McCoy Tyner | Grappelli vln, Tyner p | 1990-04-18 | Wikipedia (One on One): https://en.wikipedia.org/wiki/One_on_One_(St%C3%A9phane_Grappelli_and_McCoy_Tyner_album) | One on One (Milestone, 1990) | One On One | 3:53 | violin/piano duo |
| John Coltrane | Red Garland p, Paul Chambers b, Art Taylor d | 1958-02-07 | Wikipedia (Soultrane): https://en.wikipedia.org/wiki/Soultrane | Soultrane (Prestige, Oct 1958) | Soultrane | 10:53 | hard bop ballad |
| Tete Montoliu Trio (as "I Wanna Talk About You") | George Mraz b, Al Foster d | 1980-03-22 | Wikipedia (I Wanna Talk About You): https://en.wikipedia.org/wiki/I_Wanna_Talk_About_You | I Wanna Talk About You (SteepleChase SCS 1137, 1980) | I Wanna Talk About You (check before matching) | 11:37 | piano trio |
Dated candidates: 7 (fewer than 8: Wikipedia and jazzdisco searches turned up only these dated versions; the Coltrane Paris 1961 and other live versions are unissued-at-the-time or undated). The Eckstine session date 1944-12-05 rests on WRTI/Dot Time pages seen via search only. Wikipedia's "I Want to Talk About You" is only the Murray album article.

### 906. The Continental
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| FIRST Louis Katzman's Orchestra (issued as The Castilians) | | 1934-08-21 | DAHR snippet (Decca matrix 38359, New York, take A): https://adp.library.ucsb.edu/index.php/matrix/refer/2000286472 ; record page https://adp.library.ucsb.edu/index.php/objects/refer/309059 | Decca 109 (issued at the time; 78) | | 78 rpm | dance band |
| Leo Reisman (vocal chorus Reisman) | | 1934-09 (Sept 7 per 45worlds, community-submitted, unconfirmed) | 45worlds: https://www.45worlds.com/78rpm/record/6973us | Brunswick 6973 | | 78 rpm | dance band |
| Casa Loma Orchestra | | (date not found; JS sample title says 1935) | JS sample title | | The Continental | | swing |
| Frank Sinatra | | 1964 (year only; a 1950 version is also listed, type not stated) | Wikipedia: https://en.wikipedia.org/wiki/The_Continental_(song) | Sinatra Sings Days of Wine and Roses, Moon River, and Other Academy Award Winners (Reprise, 1964) | Sinatra Sings Days Of Wine And Roses, Moon River And Other Academy Award Winners (check before matching) | | | | | vocal |
| Blossom Dearie | piano | 1955 (year only) | Wikipedia: https://en.wikipedia.org/wiki/The_Continental_(song) | | Jazz In Paris | | piano vocal |
| Cal Tjader | | | | | Latino! | | Latin jazz |
| Angelo Ferdinando and Hotel Great Northern Orchestra | | 1934-09-10 | DAHR snippet (Victor BS-84248; date as given in src note) via search of the DAHR date listing: https://adp.library.ucsb.edu/index.php/date/browse/1934-09-10 | Victor (78) | | 78 rpm | dance band |
| Jolly Coburn Orchestra (Roy Strom, Harold van Emburgh vocal) | | 1934-09-25 | DAHR snippet (Victor BS-84400): https://adp.library.ucsb.edu/index.php/date/browse/1934-09-25 | Victor (78) | | 78 rpm | dance band |
| Kate Smith (with Swanee Music, Ambassadors Trio) | | 1934-10-31 | DAHR snippet (Decca 38928): https://adp.library.ucsb.edu/index.php/matrix/refer/2000287041 | Decca (78) | | 78 rpm | pop vocal |
| Ambrose Orchestra (London) | | 1934-11-20 | DAHR snippet (Decca GB 6771): https://adp.library.ucsb.edu/index.php/matrix/refer/2000355434 | Decca UK (78) | | 78 rpm | British dance band |
| Harry James (Rosemary Clooney, vocal) | | 1952 (year only) | Wikipedia: https://en.wikipedia.org/wiki/The_Continental_(song) | Hollywood's Best (Columbia B-319 / CL-6224) | | | swing |
Dated candidates: 9 (Katzman, Reisman, Ferdinando, Coburn, Smith, Ambrose, James, Sinatra, Dearie; Casa Loma and Tjader have no date). CHALLENGE: Louis Katzman's Orchestra, Decca 109 (as The Castilians), 1934-08-21 (DAHR snippet) is earlier than Reisman (1934-09, 45worlds), was issued at the time and is the same composition. Not examined: Lud Gluskin, which DAHR searches did not show. The film performance (The Gay Divorcee, 1934) is not a record.

### 907. Moonlight Becomes You
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| FIRST Bing Crosby (arr. Vic Schoen) | | 1942-06-12 | Wikipedia: https://en.wikipedia.org/wiki/Moonlight_Becomes_You_(song) | Decca 18513 | | 78 rpm | pop |
| Harry James (Johnny McAfee) | | 1942-07-15 | DAHR (Columbia HCO852, Hollywood; via search): https://adp.library.ucsb.edu/index.php/matrix/refer/2000617665 | Columbia 36668 | | 78 rpm | swing |
| Glenn Miller (Skip Nelson, Modernaires) | | 1942 (year only; exact date not given) | Wikipedia: https://en.wikipedia.org/wiki/Moonlight_Becomes_You_(song) | | The Glenn Miller Story | | swing |
| Chet Baker | | released 1955 (a 1953-12-22 session is only an inference; not used) | Wikipedia: https://en.wikipedia.org/wiki/Moonlight_Becomes_You_(song) | The Trumpet Artistry of Chet Baker | My Funny Valentine (JS sample) | | cool |
| Tal Farlow | | | | | Verve Jazz Masters: Tal Farlow | | guitar |
| Ella Fitzgerald | Frank DeVol arr./cond.; Lou Levy p, Herb Ellis g, Joe Mondragon b, Alvin Stoller d | 1959-07-11 | Wikipedia (Get Happy!): https://en.wikipedia.org/wiki/Get_Happy!_(Ella_Fitzgerald_album) | Get Happy! (Verve, 1959) | Get Happy! | 3:06 | vocal jazz |
| Bobby Hackett | | released 1965 (session date not found) | Wikipedia: https://en.wikipedia.org/wiki/Moonlight_Becomes_You_(song) | Moonlight Becomes You (album) | Moonlight Becomes You (check before matching) | | trad/swing trumpet |
| Engelbert Humperdinck | | released 1995 (session date not found) | Wikipedia: https://en.wikipedia.org/wiki/Moonlight_Becomes_You_(song) | The Very Thought of You | | | vocal pop |
| Frank Sinatra | Nelson Riddle arr./cond.; Bill Miller p, Al Viola g | 1965-11-29 / 11-30 | Wikipedia (Moonlight Sinatra): https://en.wikipedia.org/wiki/Moonlight_Sinatra | Moonlight Sinatra (Reprise FS 1018, Mar 1966) | Moonlight Sinatra | 2:46 | vocal |
Dated candidates: 8 (Crosby, James, Miller, Baker, Ella, Hackett, Humperdinck, Sinatra; Miller is year-only, Baker/Hackett/Humperdinck by release year). Not dated: Tal Farlow, Mel Tormé, Jack Jones, Jerry Vale and Mathis are named by Wikipedia without dates. Nothing earlier than Crosby found; Miller and James are 1942 only (James 1942-07-15, after Crosby).

### 908. Wait Till You See Her — `earliest-known` (changed in sweep: was Sinatra 1956; now Sammy Davis Jr., 1955-07-29)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| FIRST (earliest dated, issued Decca DL7-4381 / reportedly a late-1955 EP) Sammy Davis Jr. (Morty Stevens, leader) | | 1955-07-29 | DAHR (Decca matrix L 8596, Los Angeles; via search): https://adp.library.ucsb.edu/index.php/matrix/refer/2000275019 ; LP page https://sammydavisjr.info/music/releases/original-albums/forget-me-nots-for-first-nighters/ | Forget-Me-Nots for First Nighters (Decca DL7-4381; LP dated 1963 by sammydavisjr.info) | Forget-Me-Nots For First Nighters (check before matching) | | vocal |
| Frank Sinatra | | 1956-04-04 | Wikipedia (cites jazzdiscography): https://en.wikipedia.org/wiki/Wait_Till_You_See_Her | Close to You and More (CD reissue; recorded for the 1957 Close to You) | Close To You And More | | vocal |
| Ella Fitzgerald | | DOUBTFUL, not counted (Wikipedia lists release 1956 with no session date; her Songbook has "Wait Till You See Him", a different Rodgers and Hart song, so this may be a mix-up) | Wikipedia: https://en.wikipedia.org/wiki/Wait_Till_You_See_Her | Rodgers & Hart Songbook (Verve) | Ella For Lovers | | vocal jazz |
| George Shearing Quintet (with Nancy Wilson on the album) | Eddie Costa vib, Dick Garcia g, George Duvivier b, Walter Bolden d (per JazzWax, via search) | 1960-06-29, 07-05/06; 1961-01-07 (album sessions; track date not found, snippet) | 45worlds CD listing (snippet): https://www.45worlds.com/cdalbum/cd/077779919024 | The Swingin's Mutual! (Capitol, 1961) | The Swingin's Mutual | | cool |
| Kurt Elling | | released 1995 (session date not found) | Wikipedia: https://en.wikipedia.org/wiki/Wait_Till_You_See_Her | Close Your Eyes | Close Your Eyes | | contemporary vocal |
| John Abercrombie Quartet | Mark Feldman vln, Thomas Morgan b, Joey Baron d | 2008-12 | Wikipedia (Wait Till You See Her album): https://en.wikipedia.org/wiki/Wait_Till_You_See_Her_(album) | ECM 2102 (2009) | Wait Till You See Her | 5:44 | contemporary |
| The Hi-Lo's with Frank Comstock Orchestra | | released 1958 (session date not found) | Wikipedia: https://en.wikipedia.org/wiki/Wait_Till_You_See_Her | Love Nest | Love Nest (check before matching) | | vocal group |
| Doris Day and André Previn | | released 1962 (session date not found) | Wikipedia: https://en.wikipedia.org/wiki/Wait_Till_You_See_Her | Duet | Duet (check before matching) | | vocal/piano |
| Johnny Hartman | | released 1985 (session date not found) | Wikipedia: https://en.wikipedia.org/wiki/Wait_Till_You_See_Her | This One's for Tedi | | | vocal jazz |
Dated candidates: 8 (Davis, Sinatra, Shearing [album sessions range only], Elling, Abercrombie, Hi-Lo's, Day, Hartman; Elling, Hi-Lo's, Day and Hartman by release year; Ella excluded as doubtful). src/ and this table now agree (Davis, 1955-07-29).
- **Sweep:** the old entry was Sinatra, 1956-04-04. DAHR (search snippets): Decca matrix L 8596 “Wait till you see her”, Sammy Davis Jr., Morty Stevens leader, 1955-07-29, Los Angeles, master issued on Decca DL7-4381. sammydavisjr.info dates the LP Forget-Me-Nots for First Nighters to 1963; a Joe.gr listing says it first appeared on a late-1955 EP (unverified). Issued either way, so changed to Davis, `earliest-known`. Wikipedia lists no 1940s recording; Ella Fitzgerald’s is Aug 1956. Sources: https://adp.library.ucsb.edu/index.php/matrix/refer/2000275019 , https://sammydavisjr.info/music/releases/original-albums/forget-me-nots-for-first-nighters/

### 909. At Long Last Love
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| FIRST (earliest dated) Larry Clinton (Bea Wain) | | 1938-08 (8/15 per DAHR matrix page found via search; another search summary said 8/1, so only the month is stated) | DAHR (Victor BS-024427, New York): https://adp.library.ucsb.edu/index.php/matrix/refer/200032857 ; record page https://adp.library.ucsb.edu/index.php/objects/refer/24248 | Victor 26014 | | 78 rpm | swing |
| Kay Kyser (Ginny Simms) | | 1938 (day not found) | 45worlds (page not retrieved; as in first round, no URL; cite only if the URL is found) | Brunswick 8209 | | 78 rpm | dance band |
| Billy Taylor Trio | Earl May b, Kenny Dennis d | 1959-06-24 | Wikipedia (One for Fun, via search): https://en.wikipedia.org/wiki/One_for_Fun | One for Fun (Atlantic, 1959) | One For Fun | | piano trio |
| Lena Horne | | (date not found) | | | Swingin' Lena Horne (check before matching) | | vocal |
| Grant Green | Hank Mobley ts, Larry Young org, Elvin Jones d | 1965-03-31 | Wikipedia (I Want to Hold Your Hand): https://en.wikipedia.org/wiki/I_Want_to_Hold_Your_Hand_(album) | I Want to Hold Your Hand (Blue Note, 1966) | I Want To Hold Your Hand | 7:17 | soul jazz guitar |
| Glen Gray and the Casa Loma Orchestra | | 1938-08-15 | DAHR snippet (Decca DLA 1410), artist page: https://adp.library.ucsb.edu/index.php/mastertalent/detail/104161/Gray_Glen?Matrix_page=12 | Decca (78) | | 78 rpm | swing |
| Ozzie Nelson Orchestra | | 1938-09-07 | DAHR snippet (Victor BS-027000), artist page: https://adp.library.ucsb.edu/index.php/mastertalent/detail/335972/Ozzie_Nelson_Orchestra?Matrix_page=100000 | Victor (78) | | 78 rpm | dance band |
| Frances Langford | | 1938-11-19 | DAHR snippet (Decca DLA 1563), page: https://adp.library.ucsb.edu/index.php/mastertalent/detail/104910/Langford_Frances?Matrix_page=3 | Decca (78) | | 78 rpm | pop vocal |
| Frank Sinatra | Nelson Riddle arr. | 1956-11-15 / 11-28 (album sessions) | Wikipedia (A Swingin' Affair!): https://en.wikipedia.org/wiki/A_Swingin%27_Affair! | A Swingin' Affair! (Capitol, May 1957) | A Swingin' Affair! | 2:23 | vocal swing |
| Nancy Wilson | | released 1965 (session date not found) | Wikipedia: https://en.wikipedia.org/wiki/At_Long_Last_Love_(song) | Gentle Is My Love | Gentle Is My Love (check before matching) | | vocal jazz |
Dated candidates: 8 (Clinton, Casa Loma, Nelson, Langford, Taylor, Sinatra, Green, Wilson; Kyser 1938 has no URL so it is not counted). Not dated: Lena Horne. Date conflict: two search summaries gave 1938-08-01 for the Clinton side, the matrix-page summary gave 08-15 (the first-round note also had 8/15); only the month is stated. Either way Clinton is not later than Casa Loma (1938-08-15). Nothing earlier than Clinton/Casa Loma found.

### 910. Dream Dancing
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| FIRST (earlier, challenge) Tony Pastor Orchestra (Johnny McAfee vocal) | 4 saxes, 4 trumpets, 3 trombones, guitar, piano, bass, drums (per DAHR snippet) | 1941-08-05 | DAHR (Victor matrix BS-067529, issued Bluebird B-11267, take 1; via search, one entry only): https://adp.library.ucsb.edu/index.php/matrix/refer/200051889 | Bluebird B-11267 (78, issued 1941; coupled with "So Near and Yet So Far" per Wikipedia/sondheimguide) | | 78 rpm | swing dance band |
| Fred Astaire, Delta Rhythm Boys | Harry Sosnik cond. | 1941-09-10 | DAHR (Decca matrix 69735, take A, New York; via search): https://adp.library.ucsb.edu/index.php/matrix/refer/2000297848 ; record page https://adp.library.ucsb.edu/index.php/objects/refer/317345 ; also a library catalog (Ruppli). Wikipedia says 1941-09-10 is the RELEASE date, DAHR says session | Decca 18188 | The Very Best Of (JS sample) | 78 rpm | vocal |
| Ella Fitzgerald | Nelson Riddle arr./cond.; Jackie Davis org, Louie Bellson d, John Heard b | 1978-02 | Wikipedia (Dream Dancing album): https://en.wikipedia.org/wiki/Dream_Dancing_(Ella_Fitzgerald_album) | Dream Dancing (Pablo, 1978) | Dream Dancing | 4:02 | vocal jazz |
| Tony Bennett / Bill Evans | Bill Evans p | 1976-09-27 / 09-30 | Wikipedia (Together Again): https://en.wikipedia.org/wiki/Together_Again_(Tony_Bennett_and_Bill_Evans_album) | Together Again (Improv, 1977; this track is a CD bonus track, so unissued at the time) | Together Again (check before matching) | 3:46 | vocal/piano |
| Pete Jolly Trio | | (date not found) | | | Yeah! (check before matching) | | piano trio |
| Herb Geller Quartet | | (date not found) | | | I'll Be Back! (check before matching) | | West Coast |
| Jimmy Knepper | Ralph Moore ts, Dick Katz p, George Mraz b, Mel Lewis d | 1986-04-03 | Wikipedia (Dream Dancing, Knepper): https://en.wikipedia.org/wiki/Dream_Dancing_(Jimmy_Knepper_album) | Dream Dancing (Criss Cross 1024, 1986) | Dream Dancing (check before matching) | 7:04 | post-bop trombone |
| Mel Torme and George Shearing | Don Thompson b, Donny Osborne d | 1983-10 | Wikipedia (An Evening at Charlie's): https://en.wikipedia.org/wiki/An_Evening_at_Charlie%27s | An Evening at Charlie's (Concord, 1983) | An Evening At Charlie's | 3:11 | vocal/piano |
| Dave McKenna (solo piano) | | 1989-11 | Wikipedia (Live at Maybeck Recital Hall, Volume Two): https://en.wikipedia.org/wiki/Live_at_Maybeck_Recital_Hall,_Volume_Two | Live at Maybeck Recital Hall, Vol. 2 (Concord) | Live At Maybeck Recital Hall, Volume Two (check before matching) | | solo piano |
| Spike Robinson | | 1992 (year as given by Wikipedia; type not stated) | Wikipedia: https://en.wikipedia.org/wiki/Dream_Dancing_(Cole_Porter_song) | Reminiscin' | | | tenor sax |
| Beegie Adair | | 2001 (year as given by Wikipedia; type not stated) | Wikipedia: https://en.wikipedia.org/wiki/Dream_Dancing_(Cole_Porter_song) | Dream Dancing: Songs of Cole Porter | | | piano |
Dated candidates: 9 (Pastor, Astaire, Ella, Bennett/Evans, Knepper, Tormé/Shearing, McKenna, Robinson, Adair; Pete Jolly and Herb Geller undated). CHALLENGE: Tony Pastor, Victor BS-067529 / Bluebird B-11267, 1941-08-05 (DAHR, one entry), is earlier than Astaire/Decca 18188 (DAHR 1941-09-10), a record issued in 1941, same song. Conflict: Wikipedia calls 1941-09-10 the release date; DAHR and NYPL (Ruppli) call it the session date.

### 911. Brazil
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| FIRST (earliest dated) Francisco Alves, arr. Radamés Gnattali | | 1939 (released Aug 1939; session date not found; one academic article seen only in a search summary says recorded Aug, released Oct 1939) | Wikipedia: https://en.wikipedia.org/wiki/Brazil_(1939_song) | Odeon 11768 | | 78 rpm | samba |
| Jimmy Dorsey (Bob Eberly, Helen O'Connell) | | 1942-07-14 | Wikipedia: https://en.wikipedia.org/wiki/Brazil_(1939_song) | Decca | The Dorsey Brothers (JS sample) | | swing |
| Xavier Cugat | | 1942 (year only; chart success 1943) | Wikipedia: https://en.wikipedia.org/wiki/Brazil_(1939_song) | | | | Latin dance band |
| Django Reinhardt | | 1947–1953 (three versions; dates not found; not counted) | Wikipedia: https://en.wikipedia.org/wiki/Brazil_(1939_song) | | Jazz In Paris - Nuages | | gypsy jazz |
| Frank Sinatra | Billy May arr. | 1957-10-01 / 10-03 / 10-08 (album sessions) | Wikipedia (Come Fly with Me): https://en.wikipedia.org/wiki/Come_Fly_with_Me_(Frank_Sinatra_album) | Come Fly With Me (Capitol, Jan 1958) | Come Fly With Me | 2:55 | vocal |
| Sylvio Caldas | | 1942 (year only) | Wikipedia: https://en.wikipedia.org/wiki/Brazil_(1939_song) | 78 rpm | | 78 rpm | Brazilian vocal |
| The Coasters | | released 1958 (session date not found) | Wikipedia: https://en.wikipedia.org/wiki/Brazil_(1939_song) | The Coasters | The Coasters (check before matching) | | R&B vocal group |
| Paul Anka | | released 1963 (session date not found) | Wikipedia: https://en.wikipedia.org/wiki/Brazil_(1939_song) | Our Man Around the World | | | pop vocal |
| Geoff and Maria Muldaur | | released 1968 (session date not found) | Wikipedia: https://en.wikipedia.org/wiki/Brazil_(1939_song) | Pottery Pie | | | folk/jazz |
| Chet Atkins and Les Paul | | released 1976 (session date not found) | Wikipedia: https://en.wikipedia.org/wiki/Brazil_(1939_song) | Guitar Monsters | Guitar Monsters (check before matching) | | guitar duo |
| João Gilberto, Caetano Veloso, Gilberto Gil | | released 1981 (session date not found) | Wikipedia: https://en.wikipedia.org/wiki/Brazil_(1939_song) | Brasil | Brasil (check before matching) | | bossa/MPB |
Dated candidates: 10 (Alves, Dorsey, Cugat, Sinatra, Caldas, Coasters, Anka, Muldaur, Atkins/Paul, Gilberto/Veloso/Gil; Cugat, Caldas, Coasters, Anka, Muldaur, Atkins/Paul and Gilberto are years only; Reinhardt not counted). Nothing earlier than Alves found (Cândido Botelho's "Aquarela brasileira" was a live concert, undated; Araci Cortes recorded it, no date found).

### 912. This Year's Kisses
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| FIRST (earliest dated) Shep Fields | | 1936-12-28 | Wikipedia (cites 78discography): https://en.wikipedia.org/wiki/This_Year%27s_Kisses | Bluebird 6757 | | 78 rpm | dance band |
| Benny Goodman (Margaret McCrae) | | 1936-12-30 | Wikipedia (cites 78discography): https://en.wikipedia.org/wiki/This_Year%27s_Kisses | Victor 25505 | | 78 rpm | swing |
| Billie Holiday / Teddy Wilson | Lester Young, Buck Clayton, Freddie Green, Walter Page, Jo Jones | 1937-01-25 | Wikipedia (cites 78discography): https://en.wikipedia.org/wiki/This_Year%27s_Kisses | Brunswick 7824 | A Musical Romance | | swing vocal |
| Lester Young (with Teddy Wilson) | Freddie Green, Jo Jones | 1956-01-12 | Wikipedia (cites 78discography): https://en.wikipedia.org/wiki/This_Year%27s_Kisses | The Jazz Giants '56 (Verve) | | | swing |
| June Christy | | released 1956 (session date not found) | Wikipedia (cites AllMusic): https://en.wikipedia.org/wiki/This_Year%27s_Kisses | The Misty Miss Christy | The Misty Miss Christy | | cool vocal |
| Nina Simone | | released 1966 (session date not found) | Wikipedia (cites AllMusic): https://en.wikipedia.org/wiki/This_Year%27s_Kisses | Let It All Out | Let It All Out | | vocal |
| Ella Fitzgerald | Lou Levy p, Herb Ellis g, Joe Mondragon b, Gus Johnson d | 1961-06-22 / 06-23 (tracks 1-14 on the album; this is side two, track 2, so most likely June; the January 23 date covers only tracks 15-17) | Wikipedia (Clap Hands, Here Comes Charlie!): https://en.wikipedia.org/wiki/Clap_Hands,_Here_Comes_Charlie! | Clap Hands, Here Comes Charlie! (Verve, 1961) | Clap Hands, Here Comes Charlie! | 2:14 | vocal jazz |
| Hal Kemp Orchestra | | 1937 (year only; exact date not given) | Wikipedia: https://en.wikipedia.org/wiki/This_Year%27s_Kisses | | | 78 rpm | sweet dance band |
| Hildegarde with Carroll Gibbons and His Boy Friends | | 1937 (year only; exact date not given) | Wikipedia: https://en.wikipedia.org/wiki/This_Year%27s_Kisses | | | 78 rpm | cabaret vocal |
Dated candidates: 9 (Fields, Goodman, Holiday/Wilson, Young, Christy, Simone, Ella, Kemp, Hildegarde; Christy and Simone by release year, Kemp and Hildegarde year only). DAHR searches for Kemp, Hildegarde and others turned up nothing earlier than Fields (1936-12-28). Note: Wikipedia's Holiday/Wilson personnel include Benny Goodman, which is questionable; the existing row omits him.

### 913. There Are Such Things
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| FIRST (earliest dated) Tommy Dorsey, Sinatra, Pied Pipers | | 1942-07-01 | DAHR (Victor BS-075400): https://adp.library.ucsb.edu/index.php/matrix/refer/200055659 | Victor 27974 | The Song Is You | 78 rpm | swing vocal |
| Billy Eckstine | | 1948 (year only) | Wikipedia (cites 78discography): https://en.wikipedia.org/wiki/There_Are_Such_Things | National Records | | | vocal |
| Sonny Rollins | Ray Bryant p, George Morrow b, Max Roach d | 1955-12-02 | Wikipedia (Work Time): https://en.wikipedia.org/wiki/Work_Time | Work Time (Prestige, 1956) | Work Time | 9:32 | hard bop |
| Count Basie / Sarah Vaughan | | released 1961 (session date not found) | Wikipedia: https://en.wikipedia.org/wiki/There_Are_Such_Things | Count Basie/Sarah Vaughan | Count Basie & Sarah Vaughan | | vocal jazz |
| Etta Jones | | released 1962 (session date not found) | Wikipedia: https://en.wikipedia.org/wiki/There_Are_Such_Things | Love Shout | Love Shout | | soul jazz vocal |
| Ahmad Jamal | Jamil Nasser b, Frank Gant d; Howard Roberts Choir, Hale Smith cond. | 1967-06-12 / 06-13 | Wikipedia (Cry Young): https://en.wikipedia.org/wiki/Cry_Young | Cry Young (Cadet, 1967) | Cry Young (check before matching) | 3:24 | piano trio with choir |
| Frank Sinatra | Axel Stordahl arr. | 1961-05-01 / 05-03 | Wikipedia (I Remember Tommy): https://en.wikipedia.org/wiki/I_Remember_Tommy | I Remember Tommy (Reprise, Oct 1961) | I Remember Tommy | 3:13 | vocal |
| Al Hibbler | | released 1956 (session date not found) | Wikipedia: https://en.wikipedia.org/wiki/There_Are_Such_Things | Starring Al Hibbler | | | vocal |
| Al Martino | | released 1968 (session date not found) | Wikipedia: https://en.wikipedia.org/wiki/There_Are_Such_Things | This Is Al Martino | | | vocal |
| Norman Simmons | | released 2000 (session date not found) | Wikipedia: https://en.wikipedia.org/wiki/There_Are_Such_Things | The Art of Norman Simmons | | | piano |
Dated candidates: 10 (Dorsey, Eckstine, Rollins, Basie/Vaughan, Jones, Jamal, Sinatra, Hibbler, Martino, Simmons; Eckstine, Basie/Vaughan, Jones, Hibbler, Martino, Simmons are year-level only). Nothing earlier than Dorsey found.

### 914. Chattanooga Choo Choo
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| FIRST (earliest dated) Glenn Miller (Tex Beneke, Paula Kelly, Modernaires) | | 1941-05-07 | Wikipedia: https://en.wikipedia.org/wiki/Chattanooga_Choo_Choo ; DAHR snippet (Victor PBS-061245): https://adp.library.ucsb.edu/index.php/mastertalent/detail/102013/Miller_Glenn?Matrix_page=100000 | Bluebird B-11230 (July 1941) | The Essential Glenn Miller |  | swing |
| Cab Calloway | | 1941 (year only) | Wikipedia: https://en.wikipedia.org/wiki/Chattanooga_Choo_Choo | Conqueror | | | swing |
| Claude Thornhill | | | | | Autumn Nocturne, Volume II | | big band |
| George Benson | | | | | The Shape Of Things To Come | | soul jazz/fusion |
| Regina Carter | | | | | Motor City Moments | | contemporary |
| Johnny Long Orchestra | | 1941-07-02 | DAHR snippet (Decca matrix 69463): https://adp.library.ucsb.edu/index.php/mastertalent/detail/311051/Davies_Angie?Matrix_page=2 | Decca (78) | | 78 rpm | dance band |
| Jan Savitt and the Top Hatters | | 1941-08-06 | DAHR snippet (Victor): https://adp.library.ucsb.edu/index.php/talent/detail/143296/Modernaires_The_Vocal_group | Victor/Bluebird (78) | | 78 rpm | swing |
| Knites of Rhythm | | 1941-10-29 | DAHR snippet (Victor): https://adp.library.ucsb.edu/index.php/talent/detail/143296/Modernaires_The_Vocal_group | Victor (78) | | 78 rpm | vocal group |
| The Andrews Sisters (Vic Schoen orch.) | | 1941-11-15 | DAHR snippet (Decca matrix 69947, New York, Decca 4094): https://adp.library.ucsb.edu/index.php/matrix/detail/2000298060/69947-Chattanooga_choo-choo | Decca 4094 | | 78 rpm | vocal trio |
| Bill Haley and His Comets | | 1954 (year only) | Wikipedia: https://en.wikipedia.org/wiki/Chattanooga_Choo_Choo | Essex single | | | rock and roll |
| Floyd Cramer | | 1962 (year only) | Wikipedia: https://en.wikipedia.org/wiki/Chattanooga_Choo_Choo | RCA single | | | country piano |
| The Shadows | | released 1964 (session date not found) | Wikipedia: https://en.wikipedia.org/wiki/Chattanooga_Choo_Choo | Dance with the Shadows | | | instrumental pop |
| Harpers Bizarre | | 1968 (year only) | Wikipedia: https://en.wikipedia.org/wiki/Chattanooga_Choo_Choo | single | | | pop |
Dated candidates: 10 (Miller, Calloway, Long, Savitt, Knites of Rhythm, Andrews Sisters, Haley, Cramer, Shadows, Harpers Bizarre; Claude Thornhill, George Benson, Regina Carter have no dates; I did not find their Wikipedia pages, so they were not checked). Nothing earlier than Miller (1941-05-07) found; the Calloway Conqueror record is 1941, day unknown. Mostly pop/rock covers: few jazz dates found.

### 915. (Please) Do It Again
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| FIRST (earlier, challenge) Ray Miller Orchestra | | 1922-03-16 | DAHR snippet (Columbia matrix 80245, "Do it again", work title The French Doll): https://adp.library.ucsb.edu/index.php/matrix/refer/2000028018 ; issue Columbia (U.K.) 3127, Aug 1922: https://adp.library.ucsb.edu/index.php/objects/refer/475357 (US issue number not confirmed) | Columbia (U.K.) 3127 (78) | | 78 rpm | dance band |
| Paul Whiteman | Phil Ohman (celeste); N. Shilkret cond. | 1922-03-28 (master, take 7; first takes were made 1922-03-15 but only the 03-28 master was issued) | DAHR (Victor B-26247): https://adp.library.ucsb.edu/index.php/matrix/refer/800000142 | Victor 18882 | | 78 rpm | early dance band |
| Cab Calloway | | (date not found) | | | (album not listed on JS; check before matching) | | swing |
| Judy Garland (live) | | released 1961 (live album; session date not found) | Wikipedia: https://en.wikipedia.org/wiki/Do_It_Again_(George_Gershwin_and_Buddy_DeSylva_song) | Judy at Carnegie Hall | Judy At Carnegie Hall (check before matching) | | vocal |
| Sarah Vaughan | | released 1958 (session date not found) | Wikipedia: https://en.wikipedia.org/wiki/Do_It_Again_(George_Gershwin_and_Buddy_DeSylva_song) | Sarah Vaughan Sings George Gershwin | Sarah Vaughan Sings George Gershwin | | vocal jazz |
| Shirley Horn | | released 1963 (session date not found) | Wikipedia: https://en.wikipedia.org/wiki/Do_It_Again_(George_Gershwin_and_Buddy_DeSylva_song) | Loads of Love (Mercury, 1963) | Loads Of Love | | vocal jazz |
| Diana Krall | | released 1999 (session date not found) | Wikipedia: https://en.wikipedia.org/wiki/Do_It_Again_(George_Gershwin_and_Buddy_DeSylva_song) | When I Look in Your Eyes | When I Look In Your Eyes | | contemporary |
| June Christy with Shorty Rogers and His Giants | | 1950-09-11 | Wikipedia: https://en.wikipedia.org/wiki/Do_It_Again_(George_Gershwin_and_Buddy_DeSylva_song) (cites AllMusic) | 78 rpm single, 1950 | Day Dreams (Blue Note/Capitol compilation) | | cool vocal |
| Julie London | | released 1961 (session date not found) | Wikipedia: https://en.wikipedia.org/wiki/Do_It_Again_(George_Gershwin_and_Buddy_DeSylva_song) | Whatever Julie Wants | | | vocal jazz |
| April Stevens | | released 1960 (session date not found) | Wikipedia: https://en.wikipedia.org/wiki/Do_It_Again_(George_Gershwin_and_Buddy_DeSylva_song) | Teach Me Tiger | | | pop vocal |
| Nancy Wilson | | released 1969 (session date not found) | Wikipedia: https://en.wikipedia.org/wiki/Do_It_Again_(George_Gershwin_and_Buddy_DeSylva_song) | But Beautiful | | | vocal jazz |
| Michael Feinstein | | released 1998 (session date not found) | Wikipedia: https://en.wikipedia.org/wiki/Do_It_Again_(George_Gershwin_and_Buddy_DeSylva_song) | Michael & George: Feinstein Sings Gershwin | | | vocal |
Dated candidates: 11 (Miller, Whiteman, Christy, Vaughan, Garland, London, Stevens, Horn, Wilson, Feinstein, Krall; Calloway undated). CHALLENGE: Ray Miller Orchestra, Columbia 80245, 1922-03-16 (DAHR snippet), issued on Columbia (U.K.) 3127 in Aug 1922 (US issue unconfirmed), is earlier than the Whiteman master (1922-03-28; Whiteman's first takes of 1922-03-15 were not issued). Same composition. Benny Krueger (Brunswick 7723, about 1922-03), Harry Raderman (Edison 8402, 1922-04-03) and Markel (OKeh, 1922-05) were seen in search summaries without page URLs, so not counted.

### 916. Tonight
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| FIRST (earliest dated) Original cast (Kert, Lawrence) | | 1957-09-29 | Wikipedia (West Side Story (Original Broadway Cast)): https://en.wikipedia.org/wiki/West_Side_Story_(Original_Broadway_Cast) | Columbia, Oct 1957 | West Side Story (Original Broadway Cast) | 3:53 | Broadway |
| Johnny Mathis | Glenn Osser cond. | 1959-11-06 | Wikipedia: https://en.wikipedia.org/wiki/Tonight_(West_Side_Story_song) | Faithfully | | | vocal |
| Dave Brubeck Quartet | | released 1961 (trade review Aug 1960; session date not found) | Wikipedia: https://en.wikipedia.org/wiki/Tonight_(West_Side_Story_song) | Bernstein Plays Brubeck Plays Bernstein | Music From Leonard Bernstein's 'West Side Story' And 'Wonderful Town' | | cool/West Coast |
| Cal Tjader | Clare Fischer arr. | 1960-10-18 | Wikipedia (West Side Story, Cal Tjader album, via search): https://en.wikipedia.org/wiki/West_Side_Story_(Cal_Tjader_album) | West Side Story (Fantasy, Jan 1961) | West Side Story (check before matching) | | Latin jazz |
| Oscar Peterson Trio | | 1962-01-24 / 01-25 | Wikipedia (West Side Story, Oscar Peterson Trio, via search): https://en.wikipedia.org/wiki/West_Side_Story_(Oscar_Peterson_Trio_album) | West Side Story (Verve, 1962) | West Side Story | | swing piano trio |
| Stan Kenton | | 1961 (year only; Wikipedia's discography says 1961, the first round said 1962; conflict) | Wikipedia (Discography of West Side Story, via search): https://en.wikipedia.org/wiki/Discography_of_West_Side_Story | Kenton's West Side Story (Capitol) | Ten Best | | big band |
| Marian McPartland | | released 1960 (session date not found) | Wikipedia: https://en.wikipedia.org/wiki/Tonight_(West_Side_Story_song) | Marian McPartland Plays Music of Leonard Bernstein | | | piano jazz |
| Eddie Fisher | | 1960 (recorded; released 1961) | Wikipedia: https://en.wikipedia.org/wiki/Tonight_(West_Side_Story_song) | Tonight with Eddie Fisher (Seven Arts) | | 2:44 | pop vocal |
| Billy Eckstine | | released 1961 (reviewed Jul 1961; session date not found) | Wikipedia: https://en.wikipedia.org/wiki/Tonight_(West_Side_Story_song) | Broadway, Bongos and Mr. B | | | vocal |
| Ferrante and Teicher | Don Costa prod. | 1961 (year only) | Wikipedia: https://en.wikipedia.org/wiki/Tonight_(West_Side_Story_song) | United Artists single; Music from the Motion Picture West Side Story and Other Motion Picture and Broadway Hits | | 2:52 | piano duo |
| Nancy Wilson | | released 1963 (reviewed Mar 1963; session date not found) | Wikipedia: https://en.wikipedia.org/wiki/Tonight_(West_Side_Story_song) | Broadway - My Way | | | vocal jazz |
Dated candidates: 11 (cast, Mathis, Brubeck, Tjader, Peterson, Kenton, McPartland, Fisher, Eckstine, Ferrante and Teicher, Wilson; Brubeck, McPartland, Eckstine, Wilson, Kenton and Ferrante and Teicher are year-level only). Date conflict: Kenton's West Side Story is 1961 in Wikipedia's discography, 1962 in the first round. Nothing earlier than the cast album (1957-09-29) found; Larry Kert's own album is 1960.

### 917. Away in a Manger — `earliest-known` (changed in sweep: was null)
Earliest dated: Trapp Family Choir, 1940-02-21 (see the Sweep note below). Extended research added dated candidates.
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| FIRST (earliest dated) Trapp Family Choir (Franz Wasner cond.) | unaccompanied mixed choir | 1940-02-21 | DAHR (Victor BS-047083, New York): https://adp.library.ucsb.edu/index.php/matrix/refer/200042366 | Victor Red Seal 2118 | | 78 rpm | choral |
| Ella Fitzgerald | Ralph Carmichael cond.; Robert Black, Grace Price arr. | 1967-07-17 / 07-18 | Wikipedia (Ella Fitzgerald's Christmas): https://en.wikipedia.org/wiki/Ella_Fitzgerald%27s_Christmas | Ella Fitzgerald's Christmas (Capitol, Nov 1967) | Ella Fitzgerald's Christmas | 2:12 | vocal jazz |
| Bing Crosby | | 1949-05-31 (Decca matrix 74948; per a search summary of the DAHR date page) | DAHR snippet: https://adp.library.ucsb.edu/index.php/date/browse/1949-05-31 | Decca (78) | Crosby And Christmas (check before matching) | 78 rpm | pop |
| Kenny Burrell | | 1966-10 (Radio Swiss Jazz database, Chicago, via search; no page URL kept, so not counted) | | Have Yourself a Soulful Little Christmas (Cadet, 1966) | Have Yourself A Soulful Little Christmas | | soul jazz guitar |
| Emile Coté and Victor Chapel Choir | organ | 1941-08-14 | DAHR snippet (Victor BS-067641; composer credit Praetorius): https://adp.library.ucsb.edu/index.php/mastertalent/detail/102865/Praetorius_Michael | Victor (78) | | 78 rpm | choral |
| Dennis Day with Mitchell Boys Choir | organ | 1950-07-12 | DAHR snippet (Victor E0VB-3704): https://adp.library.ucsb.edu/index.php/mastertalent/detail/102930/Day_Dennis | Victor (78) | | 78 rpm | pop vocal |
| Red Foley | | 1959-05-26 | DAHR snippet (Decca NA 10737): https://adp.library.ucsb.edu/index.php/date/browse/1959-05-26 | Decca | | | country gospel |
| Loretta Lynn | | 1966-07-15 | DAHR snippet (Decca NA 14158): https://adp.library.ucsb.edu/index.php/mastertalent/detail/328637/Lynn_Loretta?Matrix_page=100000 | Decca | | | country |
Dated candidates: 7 (fewer than 8: Trapp, Victor Chapel Choir, Crosby, Day, Foley, Lynn, Ella; Kenny Burrell 1966-10 has a date but no page URL, so it is not counted; jazz versions with dates are scarce). No pre-1940 recording found in DAHR searches (one search for the 1910s-30s found none); Wikipedia's article covers printed settings only.
- **Sweep:** was null. Searches of DAHR (by title and as “Luther’s cradle hymn”) found Trapp Family Choir, Victor BS-047083, 1940-02-21, New York, issued Victor 2118 (with BS-047085 “Children’s blessing”); later Victor Chapel Choir BS-067641 and Dennis Day 1950. Mary Lewis “The Holy Child” (BVE-35880, 1926) carries the alternate title but is credited to Easthope Martin, so it was ruled out. No pre-1940 dated record found; set to `earliest-known` with a caveat. Sources: https://adp.library.ucsb.edu/index.php/matrix/refer/200042366 , https://adp.library.ucsb.edu/index.php/objects/refer/18697

### 918. All Alone — `earliest-known` (changed in sweep: was null)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| FIRST (earliest dated) Abe Lyman's California Orchestra | | 1924-09-10 | DAHR snippets (Brunswick matrices 13762-13765, New York; as set in the sweep): https://adp.library.ucsb.edu/index.php/matrix/refer/2000218742 | Brunswick 2742 | | 78 rpm | early dance band |
| Al Jolson (with Ray Miller's orchestra) | | 1924-10-02 | DAHR snippet (Brunswick 13864-13867): https://adp.library.ucsb.edu/index.php/matrix/detail/2000218788/13864-13867-All_alone | Brunswick 2743 | | 78 rpm | pop vocal |
| John McCormack, Paul Whiteman, Cliff Edwards, Ben Selvin, Lewis James (others) | | 1925 (year only; Wikipedia, via Whitburn; the sweep found Lewis James 1924-10-30) | Wikipedia: https://en.wikipedia.org/wiki/All_Alone_(Irving_Berlin_song) | | | 78 rpm | early pop/dance band |
| Thelonious Monk | solo | 1957-04-05 / 04-16 | Wikipedia (Thelonious Himself): https://en.wikipedia.org/wiki/Thelonious_Himself | Thelonious Himself (Riverside, 1957) | Thelonious Himself | 4:49 | bebop piano |
| Julie London | Al Viola g | 1956-04 | Wikipedia (Lonely Girl): https://en.wikipedia.org/wiki/Lonely_Girl_(Julie_London_album) | Lonely Girl (Liberty, 1956) | Lonely Girl | 1:53 | vocal |
| Yusef Lateef | | (date not found) | | | Other Sounds (check before matching) | | hard bop |
| Shirley Scott | | (date not found) | | | Priceless Jazz: Irving Berlin Songbook (check before matching) | | soul jazz organ |
| Connee Boswell | | 1938 (year only; type not stated) | Wikipedia (cites 45worlds): https://en.wikipedia.org/wiki/All_Alone_(Irving_Berlin_song) | | | 78 rpm | swing vocal |
| Wayne King's Orchestra (Nancy Evans) | | 1946-03-04 | Wikipedia: https://en.wikipedia.org/wiki/All_Alone_(Irving_Berlin_song) | RCA Victor 20-1897 | | 78 rpm | sweet dance band |
| Carmen Cavallaro's Orchestra (Dick Haymes) | | 1947-12-28 | Wikipedia: https://en.wikipedia.org/wiki/All_Alone_(Irving_Berlin_song) | Decca 24423 | | 78 rpm | dance band |
| Frank Sinatra | | released 1962 (session date not found) | Wikipedia: https://en.wikipedia.org/wiki/All_Alone_(Irving_Berlin_song) | All Alone | All Alone (check before matching) | | vocal |
| Sarah Vaughan | Manny Albam, Thad Jones, Bob James, J.J. Johnson arr.; Phil Woods, Benny Golson, Freddie Hubbard, Clark Terry et al. | 1967-01-23 / 01-24 | Wikipedia (Sassy Swings Again): https://en.wikipedia.org/wiki/Sassy_Swings_Again | Sassy Swings Again (Mercury, 1967) | Sassy Swings Again | 2:19 | vocal jazz |
| Doris Day | | 1967-06-06 | Wikipedia: https://en.wikipedia.org/wiki/All_Alone_(Irving_Berlin_song) | The Love Album (not issued at the time; first issued later) | | | vocal |
| Rosemary Clooney | | released 1963 (session date not found) | Wikipedia: https://en.wikipedia.org/wiki/All_Alone_(Irving_Berlin_song) | Thanks for Nothing | | | vocal |
Dated candidates: 12 (Lyman, Jolson, the 1925 group row [year only], Monk, London, Boswell, King, Cavallaro, Sinatra, Vaughan, Day, Clooney; Lateef and Scott undated). The Doris Day Love Album was not released at the time; it is not a first-recording candidate. First recording agrees between this table and src/ (Lyman, 1924-09-10).
- **Sweep:** was null. Wikipedia (read) gives no dates for 1924–25 records. DAHR (search snippets): Abe Lyman’s California Orchestra, Brunswick 13762-13765, 1924-09-10, New York, Brunswick 2742; Carl Fenton’s Orchestra 13850-13852, 1924-09-26 (Brunswick 2739); Al Jolson / Ray Miller 13864-13867, 1924-10-02 (Brunswick 2743); Victor trial by Clark Morrell 1924-10-24 (trial, not issued); Lewis James Victor B-30975, 1924-10-30. Set to Lyman, `earliest-known`. Sources: https://adp.library.ucsb.edu/index.php/matrix/refer/2000218742 , https://adp.library.ucsb.edu/index.php/matrix/detail/2000218788/13864-13867-All_alone

### 919. You Are My Sunshine
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| FIRST (earliest dated) Pine Ridge Boys | Marv Taylor, Doug Spivey | 1939-08-22 | Wikipedia (Atlanta): https://en.wikipedia.org/wiki/You_Are_My_Sunshine | Bluebird B-8263, 6 Oct 1939 | | 78 rpm | country |
| Davis and Mitchell | | 1940-02-05 | Wikipedia (Decca Studios, New York): https://en.wikipedia.org/wiki/You_Are_My_Sunshine | Decca | | 78 rpm | country |
| Wayne King | | CORRECTION: 1940-09-04 is the chart-entry date on Wikipedia, not a session; session date not found, so not counted | Wikipedia: https://en.wikipedia.org/wiki/You_Are_My_Sunshine | | | 78 rpm | sweet dance band |
| Bing Crosby | | 1941-07-08 | Wikipedia (Decca studios, New York): https://en.wikipedia.org/wiki/You_Are_My_Sunshine | Decca | A Centennial Anthology Of His Decca Recordings | | pop |
| Ray Charles with the Raelettes | | released 1962 (Oct; a mirror snippet gave sessions 1962-09-05 in New York and 09-07 in Hollywood for the album, unconfirmed) | Wikipedia: https://en.wikipedia.org/wiki/Modern_Sounds_in_Country_and_Western_Music_Volume_Two | | | | R&B/soul |
| Erroll Garner | solo/trio | 1954-07-27 (Chicago; from a search summary of the Wikipedia album page, snippet) | Wikipedia (Contrasts): https://en.wikipedia.org/wiki/Contrasts_(Erroll_Garner_album) | Contrasts (EmArcy, Dec 1954) | Contrasts | | swing piano |
| Rice Brothers' Gang | Paul and Hoke Rice | 1939-09-13 | Wikipedia: https://en.wikipedia.org/wiki/You_Are_My_Sunshine | Decca, Oct 1939 | | 78 rpm | country/western swing |
| Bob Atcher and Bonnie Blue Eyes | | released 1940-02 (session date not found) | Wikipedia: https://en.wikipedia.org/wiki/You_Are_My_Sunshine | Vocalion | | 78 rpm | country |
| Gene Autry | | 1941-06-18 | Wikipedia (Columbia Square, Hollywood): https://en.wikipedia.org/wiki/You_Are_My_Sunshine | Okeh, July 1941 | | 78 rpm | country |
| Doris Day and Frankie Yankovic | | released 1951-01 (session date not found) | Wikipedia: https://en.wikipedia.org/wiki/You_Are_My_Sunshine | Columbia | | 78 rpm | pop |
| Johnny Cash | | released 1989 (session date not found) | Wikipedia: https://en.wikipedia.org/wiki/You_Are_My_Sunshine | | | | country |
Dated candidates: 10 (Pine Ridge, Davis/Mitchell, Rice Brothers, Atcher, Autry, Crosby, Day/Yankovic, Garner, Ray Charles, Cash; Wayne King's 1940-09-04 is a chart date, not a session, so not counted). Few jazz versions: Garner is the main one. Nothing earlier than Pine Ridge Boys (1939-08-22) found.

### 920. I Can't Stop Loving You
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| FIRST (earliest dated) Don Gibson | Chet Atkins prod. | 1957-12-03 | Wikipedia (RCA Studio B, Nashville): https://en.wikipedia.org/wiki/I_Can%27t_Stop_Loving_You | RCA Victor single (B-side of "Oh Lonesome Me") | | | country |
| Ray Charles | Randy Van Horne Singers; Sid Feller prod. | 1962-02-15 | Wikipedia (United Western Recorders, Hollywood): https://en.wikipedia.org/wiki/I_Can%27t_Stop_Loving_You | ABC-Paramount 10330 (Apr 1962); Modern Sounds in Country and Western Music | Modern Sounds In Country And Western Music | 4:12 | R&B |
| Count Basie (Quincy Jones arr.) | | 1963 (year only; album not named) | Wikipedia: https://en.wikipedia.org/wiki/I_Can%27t_Stop_Loving_You | | | | big band |
| Grant Green | Herbie Hancock p, Reggie Workman b, Billy Higgins d | 1962-11-30 | Wikipedia (Goin' West): https://en.wikipedia.org/wiki/Goin%27_West | Goin' West (Blue Note, 1969; unissued until then) | Goin' West | 3:29 | soul jazz guitar |
| Gene Ammons | | (date not found) | | | Legends Of Acid Jazz (check before matching) | | soul jazz tenor |
| Ella Fitzgerald | | 1972 (from the JS sample title only; not a Wikipedia date) | JS sample title (no URL; not counted) | | Jazz At The Santa Monica Civic '72 | | vocal jazz |
| Frank Sinatra with the Count Basie Orchestra | Quincy Jones arr./cond. | 1964-06-09 to 06-12 | Wikipedia (It Might as Well Be Swing): https://en.wikipedia.org/wiki/It_Might_as_Well_Be_Swing | It Might as Well Be Swing (Reprise, Aug 1964) | It Might As Well Be Swing | 3:00 | vocal swing big band |
| Duke Ellington Orchestra | Cat Anderson, Cootie Williams, Johnny Hodges, Paul Gonsalves, Harry Carney, Sam Woodyard et al. | 1965-01-19 / 01-21 | Wikipedia (Ellington '66): https://en.wikipedia.org/wiki/Ellington_%2766 | Ellington '66 (Reprise, 1965) | Ellington '66 | 3:57 | big band |
| Ray Anthony | | released 1962 (session date not found) | Wikipedia: https://en.wikipedia.org/wiki/I_Can%27t_Stop_Loving_You | Ray Anthony Plays Worried Mind | | | big band |
| Boots Randolph | | released 1963 (session date not found) | Wikipedia: https://en.wikipedia.org/wiki/I_Can%27t_Stop_Loving_You | Boots Randolph's Yakety Sax! | | | R&B/pop sax |
| Kitty Wells | | released 1958 (session date not found) | Wikipedia: https://en.wikipedia.org/wiki/I_Can%27t_Stop_Loving_You | Kitty Wells' Golden Favorites | | | country |
| Roy Orbison | | released 1961 (session date not found) | Wikipedia: https://en.wikipedia.org/wiki/I_Can%27t_Stop_Loving_You | Sings Lonely and Blue | | | pop/country |
Dated candidates: 10 (Gibson, Charles, Basie, Green, Sinatra/Basie, Ellington, Anthony, Randolph, Wells, Orbison; Basie, Anthony, Randolph, Wells and Orbison are year-level only; the Ella 1972 row has no URL and Ammons no date, so they are not counted). Nothing earlier than Gibson (1957-12-03) found. Grant Green's session (1962-11-30) was not issued until 1969.

## Spotify matching

Done 2026-11-22 with `npm run tracks:search` (160 queries plus 6 follow-up queries; no rate limit). Results are in
`.matching/match/901-920/`. Dates are those of the notes above; "release" rows use the original release year with
`dateIsRelease`. Doubtful matches carry a "Doubtful" note in the data file.

First-recording changes applied in `src/` (the challenges above): **906** Louis Katzman and His Castilians, Decca 109 /
matrix 38359, 1934-08-21 (DAHR snippet); **910** Tony Pastor Orchestra (Johnny McAfee), Victor BS-067529 / Bluebird
B-11267, 1941-08-05 (single DAHR snippet, flagged); **915** Ray Miller Orchestra, Columbia matrix 80245, 1922-03-16
(DAHR snippet; issued at the time on Columbia U.K. 3127, August 1922; a US issue is unconfirmed). None of the three is on
Spotify. The tunes' `year` values (1934, 1941, 1922) needed no change.

- **901** matched: King Oliver 1927 (compilation, doubtful album), Ted Lewis 1923 (Runnin' Wild, 2:55), Eddie Condon 1947
  (Complete Jazz Series 1947-1950, 3:18). Left out: Brymn first recording (Spotify has a vocal-groups compilation of
  1923-1929 only, so it is probably not the 1921 session), Westphal and Chester (not found), Ted Lewis 1930 and Tatum 1949
  (several compilation tracks, session not identifiable), Isham Jones (approximate date, not queried).
- **902** matched 8: Bailey (first, Vol. II compilation), Sinatra, Mobley, Brubeck, Hartman, Davis, Coltrane, McRae.
  Cole and Day not queried (release years only).
- **903** matched 5: Coltrane (first), Wilson (Eternal Equinox), Laws, Scott, Coryell. Left out: Sanders (only a 1992 live
  track found), Daniels (only a 1994 compilation), Scott-Heron (not found), Valentin (not queried).
- **904** matched 7: Noble (first, doubtful compilation), Norvo/Bailey, Holiday 1937, Ella 1958, Tatum, Holiday 1955,
  Ella and Louis. Left out: Les Brown (unclear which recording), Gray and Fields (not queried).
- **905** matched 7: Eckstine (first), Coltrane 1963 and 1958, Murray, Sanders, Grappelli/Tyner, Montoliu.
- **906** matched 3: Reisman (doubtful, 45worlds month), Sinatra, James/Clooney. First recording (Katzman) and Ferdinando not
  on Spotify; Dearie skipped (compilation of 1955 recordings); Coburn, Smith, Ambrose not queried.
- **907** matched 6: Crosby (first), James, Miller, Baker, Ella, Sinatra. Hackett (original album missing), Farlow (no date).
- **908** matched 5: Sinatra, Shearing/Wilson, Elling, Abercrombie, Hartman. The first recording (Sammy Davis Jr.) was
  searched twice and is not on Spotify.
- **909** matched 8: Clinton (first), Taylor, Green, Gray, Nelson, Langford, Sinatra, Wilson. Kyser undated.
- **910** matched 4: Ella, Bennett/Evans (CD bonus track), Knepper, McKenna. Not on Spotify: Pastor (first), Astaire, Tormé
  and Shearing (searched twice).
- **911** matched 3: Dorsey, Sinatra, Coasters. Alves first recording left out (Spotify's "Brasil" could not be tied to
  the Odeon side), Cugat, Caldas, Django (no dated recording found), Anka (not found), Atkins and Paul (release year
  conflict 1976/1978).
- **912** matched 6: Fields (first), Holiday/Wilson, Christy, Simone, Ella, Kemp. Goodman and Lester Young not found.
- **913** matched 6: Dorsey (first), Eckstine, Rollins, Jones, Sinatra, Hibbler. Basie/Vaughan only as a remix; Jamal not
  found (searched twice).
- **914** matched 4: Miller (first), Calloway, Haley, Cramer. Long, Savitt not found; Andrews Sisters ambiguous; Thornhill
  and Benson undated.
- **915** matched 8: Whiteman, Garland, Vaughan, Horn, Krall, Christy, London, Wilson. Ray Miller (first) not on Spotify.
- **916** matched 7: original cast (first, the Act I duet), Mathis, Tjader, Peterson, Kenton, McPartland, Wilson. Brubeck
  (Spotify album is a 1987 reissue with unclear release), Eckstine (only a compilation).
- **917** matched 2: Ella 1967, Dennis Day 1950. Trapp (first), Coté, Foley not on Spotify; Crosby only a medley; Burrell
  and Lynn lack a sourced date or an unaltered track.
- **918** matched 7: Lyman (first, compilation), Jolson, Monk, London, King, Sinatra, Vaughan. Left out: McCormack, Boswell
  (unclear year), Lateef and Shirley Scott (no date).
- **919** matched 6: Pine Ridge Boys (first), Crosby, Charles, Garner, Autry, Day/Yankovic. Davis and Mitchell, King, Rice
  not matched confidently.
- **920** matched 6: Gibson (first), Charles, Green, Sinatra/Basie, Ellington, Anthony. Basie and Ammons (no date).
