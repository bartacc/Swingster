# Research notes: first recordings and recording dates (#301–#320)

Light-tier batch. Written November 2026. Spotify matching is done (see “Spotify matching” at the end); every tune in [`src/data/songs-301-320.ts`](../src/data/songs-301-320.ts) now has recordings. Candidate versions are in [Pending Spotify match](#pending-spotify-match).

## Method

- JazzStandards.com stub pages (local text dumps): credits and the “Listen and Compare” list.
- ClassicJazzStandards.com: no page exists for any tune in this batch (checked against cjs-slugs.txt).
- Wikipedia song/album articles: facts and some dates.
- UCSB DAHR: direct fetches return 403, so DAHR dates come from web-search result snippets (flagged “snippet”). SecondHandSongs not fetched (bot check); one date seen only in a snippet is flagged.
- `documented` only where Wikipedia explicitly says “first recorded”. Otherwise `earliest-known`; `null` where no dated recording was found.
- A web-search result page (a Wikiwand mirror) contained embedded text asking for an unrelated task; it was ignored.

Extended research (November 2026): candidates were extended toward 8–12 dated versions per tune. Session dates come from Wikipedia album and song articles (infobox “Recorded” and per-track tables), jazzdisco.org (Charlie Parker discography), microgroove.jp (Mercury discography checked against Ruppli/Novitsky), the Bloggin’ Tony Bennett discography, allsolos.com, and, as flagged “(snippet)”, DAHR, MusicBrainz, musicfactsdb, Radio Swiss Jazz and SecondHandSongs result snippets. DAHR pages answered 403 to direct fetches, so no DAHR page was read; jazzdisco’s Verve session index lists sessions but not tracks. SecondHandSongs was not fetched. No other site refused requests; several guessed Wikipedia titles returned 404 and were skipped or re-found by search. No fetched page contained instructions. Tunes with fewer than 8 dated rows say so under their tables.

## Per-song findings

### 301. Con Alma — `earliest-known`
- **Dizzy Gillespie and His Orchestra**, 1954. Wikipedia dates the Afro album sessions to May 24 and June 3, 1954 (New York) but does not say which session produced “Con Alma”; one discography search result places it on June 3, so only the year is given. JazzStandards.com dates the tune 1956, but the Afro recording is from 1954, so the first recording predates that year; no source calls it the first recording in so many words.

### 302. Always — `earliest-known`
- **Paul Ash Orchestra (Milton Watson, vocal)**, 1926-02-09. Earliest dated issued side found (Columbia, Chicago, DAHR search snippet); Henry Burr’s Victor version is dated February 10, 1926 on a Wikipedia-derived page. A Victor trial of Berlin singing with piano (1925-12-21) appears to be an unissued test, not counted. Other 1926 sides (e.g. Brunswick, Frivolity Club Orchestra) were undated in what I read, so an earlier one cannot be ruled out.
- **Extended research:** two DAHR snippets give dates earlier than Paul Ash: Nick Lucas (Brunswick matrix E17846-E17849) 1926-02-06 and Kaplan’s Melodists (Edison 10823) 1926-02-08. They contradict “earliest-known 1926-02-09”; DAHR was not readable directly, so the first-recording field is left unchanged but should be rechecked (Nick Lucas, 1926-02-06, is the likely earlier one).

### 303. I Never Knew — `earliest-known`
- **Radio Franks**, 1925-11-02. Earliest dated side found: Columbia 500-D, New York, per a DAHR search snippet. A Peerless Quartet Victor take (1925-10-23) was marked for destruction; Roger Wolfe Kahn’s Victor 19845 is dated 1925-11-13; one secondary page claims Lou Gold’s orchestra cut it first in October 1925, which I could not confirm.

### 304. I’ve Grown Accustomed to Her Face — `earliest-known`
- **Shelly Manne & His Friends (André Previn, piano)**, 1956-08-17. Earliest dated recording found, from a MusicBrainz entry for the Contemporary album My Fair Lady, Los Angeles. The original Broadway cast recording (Rex Harrison) was probably made earlier in 1956 but no source I read dates it, so this may not be the first.

### 305. The Christmas Song — `documented`
- **The King Cole Trio**, 1946-06-14. Wikipedia: the Nat King Cole Trio first recorded the song on June 14, 1946, at WMCA Radio Studios, New York (Cole, Oscar Moore, Johnny Miller). Cole then pushed for a second version with strings on August 19, 1946, which became the hit.

### 306. King Porter Stomp — `documented`
- **Jelly Roll Morton (piano solo)**, 1923-07. Wikipedia says Morton first recorded the tune in 1923 as a piano solo (Gennett, Richmond, Indiana). Search results mostly give July 17, 1923 (Gennett 5289), but one Wikipedia article places the session on July 18, so only the month is given.

### 307. My Shining Hour — `earliest-known` (changed in sweep: was null)
- No source I read gives a dated early recording. Wikipedia lists a Mabel Mercer version as 1943 without a day, and Glen Gray’s Casa Loma Orchestra (Eugenie Baird) had the 1944 hit, also undated.
- **Sweep:** now Glen Gray and the Casa Loma Orchestra (Eugenie Baird, vocal), 1943-10-01, earliest-known. Decca matrix 71440-A, New York, October 1, 1943 (DAHR, from Ruppli’s Decca discography), issued on Decca 18567. This is the hit version; no earlier dated recording was found (the AFM recording ban kept most labels out of the studio until autumn 1943), and no source calls it the first.

### 308. Jeepers Creepers — `earliest-known`
- **Paul Whiteman and His Swing Wing**, 1938-12-08. DAHR (Decca matrix 64793, via search snippet) dates Whiteman’s Decca 2222 to December 8, 1938, with Jack Teagarden. Louis Armstrong’s Decca studio version is 1939-01-18, and he sang the song in the film (shot 1938). No source names a first recording.
- **Extended research:** two DAHR snippets are earlier than Whiteman: Ethel Waters with the Edward Mallory Orchestra (Bluebird BS-028390) 1938-11-09 and Larry Clinton with Ford Leary (Victor BS-028950) 1938-11-11. They contradict the 1938-12-08 earliest-known; the first-recording field is left unchanged pending a direct DAHR check (Waters, 1938-11-09, is the likely earlier one).

### 309. Love Letters — `earliest-known`
- **Dick Haymes (Victor Young and His Orchestra)**, 1945-03-02. DAHR (Decca L 3743, Los Angeles; Decca 18699) dates the Haymes vocal to March 2, 1945. A commenter mentions a Dick Brown version (Guild 140, about Feb 1945) which I could not confirm. Young’s own instrumental for Decca is dated 1945-08-30.

### 310. You Took Advantage of Me — `earliest-known`
- **Paul Whiteman and His Orchestra (Bing Crosby, vocal)**, 1928-04-25. Date from Wikipedia’s recording history only (one source); it is one day before the show opened. No source calls it the first recording; Selvin’s and other 1928 sides were undated in what I read.

### 311. Secret Love — `earliest-known`
- **Doris Day (Ray Heindorf, conductor)**, 1953-08-05. Search results dating the soundtrack-era Columbia recording to August 5, 1953 at Warner Bros., Burbank. The single came out October 9, 1953, three weeks before the film premiere. No source calls it the first recording.
- **Extended research:** Wikipedia reports that Gogi Grant (RCA Victor, July 1953) possibly recorded the song before Doris Day; no exact date, so unchanged.

### 312. I Wish I Knew — `earliest-known` (changed in sweep: was null)
- Dick Haymes’s Decca recording and Harry James’s version are both 1945, but I found no dated session; no first recording could be named.
- **Sweep:** now Dick Haymes (Victor Young Orchestra), 1945-01-21, earliest-known. Decca matrix L 3721, Los Angeles, January 21, 1945 (DAHR), issued on Decca 18662 with “The More I See You”. Harry James (Kitty Kallen, vocal) tried Columbia matrix HCO1200 on January 3, 1945 (take status unknown), but the issued master is take 2 from January 22, 1945 (DAHR), a day after Haymes. No source calls either the first.

### 313. Well You Needn’t — `earliest-known`
- **Thelonious Monk Trio**, 1947-10-24. A Blue Note trio session with Gene Ramey and Art Blakey, per a search result citing a Blue Note history page; Monk’s first-ever recording was with Coleman Hawkins in 1944, but not this tune as far as I found. No source says it was the first.

### 314. Soft Winds — `earliest-known`
- **Benny Goodman Sextet (Charlie Christian)**, 1939-11-22. Search results cite a discography dating the first studio recording to November 22, 1939 (Columbia 35320). Wikipedia calls the tune a 1940 standard, which seems to reflect publication or UK reissue. No source calls it the first recording.
- **Extended research:** musicfactsdb and MusicBrainz snippets agree on 1939-11-22 (matrix WCO 26285-B, with Fletcher Henderson on piano and Lionel Hampton on vibes). A live NBC broadcast of 1939-10-21 exists but is not a studio recording.

### 315. This Is Always — `earliest-known` (changed in review: sources conflict on who recorded it first)
- **Bobby Byrne and His Orchestra**, 1946-05. Wikipedia: the song was first recorded in May 1946 by Bobby Byrne and His Orchestra, and first released in June by George Paxton. (A different Wikipedia passage and a web page credit Dick Haymes / Jo Stafford, so sources conflict; the exact day was not confirmed.)
- **Extended research:** a SecondHandSongs snippet gives 1946-05-20 for Bobby Byrne’s first recording, consistent with Wikipedia’s May 1946; not fetched.

### 316. Good Morning Heartache — `earliest-known`
- **Billie Holiday (Bill Stegmeyer and His Orchestra)**, 1946-01-22. Wikipedia and other sources date Holiday’s Decca recording to January 22, 1946, New York. None says it was the first recording of the song.

### 317. Until the Real Thing Comes Along — `earliest-known`
- **Andy Kirk and His Twelve Clouds of Joy (Pha Terrell, vocal)**, 1936-04-02. Decca ledger via DAHR search results: matrix 60972 on April 2, 1936 (Decca 809). An earlier matrix, 60887, is dated March 11, 1936; I did not confirm whether it was issued or is the same title. Some sources say the tune dates from a 1931 revue number, so earlier recordings may exist.

### 318. The More I See You — `earliest-known` (changed in sweep: was null)
- Wikipedia says Dick Haymes introduced it in the 1945 film, but I found no dated recording from 1945.
- **Sweep:** now Harry James and His Orchestra (Buddy Di Vito, vocal), 1945-01, earliest-known. allsolos.com dates Harry James’s Columbia recording to January 3, 1945. Only the month is kept: no discography page for this side was found, and the same January 3 session’s “I Wish I Knew” was issued from a January 22 remake (DAHR), so the issued take of this side may also be later. Dick Haymes’s Decca matrix L 3720 is firmly dated January 21, 1945 (DAHR). No source calls either the first recording.

### 319. I’m a Fool to Want You — `documented`
- **Frank Sinatra (Axel Stordahl, arranger; Ray Charles Singers)**, 1951-03-27. Wikipedia’s “Original recording” section: Sinatra first recorded it with the Ray Charles Singers on March 27, 1951 in New York (Columbia 39425).

### 320. Strike Up the Band — `earliest-known`
- **Frank Crumit**, 1927-10-25. From a SecondHandSongs listing in a search snippet (site not fetched; unconfirmed, though the date matches Crumit’s “’S Wonderful” session in batch 91–100). The same page lists a Gertrude Lawrence date of 1926-10-29, which cannot be right for a 1927 show. Red Nichols’s Brunswick version is dated 1930-01-17 (Wikipedia). JazzStandards.com dates the tune 1929 (revised version), but the original 1927 show predates it, so a 1927 recording is plausible.

## Pending Spotify match

Blank cells mean no source I read gave the information. “Session date not found” means only a release year or nothing was available. “(snippet)” means the date was seen only in a web-search result that itself showed the date and source (DAHR pages answer 403 to direct fetches). Wikipedia source URLs are the album or song articles named in the “Date source” column.

### 301. Con Alma
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Dizzy Gillespie and His Orchestra (Afro; **first**) | Gilbert Valdez fl, René Hernandez p, Ralph Miranda perc, Cándido Camero cga (Wikipedia credits for tracks 5–7) | 1954 (May 24 or June 3, New York) | Wikipedia: Afro (album) https://en.wikipedia.org/wiki/Afro_(album); discography search result | Norgran MGN 1003, Nov 1954 | *Afro* / *Manteca* (Verve reissue) | 2:30–4:30 | Afro-Cuban bop |
| Wes Montgomery | Wes Montgomery g, Roger Kellaway p, Bob Cranshaw b, Grady Tate d, Candido Camero cga, Helcio Milito d, Don Sebesky arr/cond, strings | 1965-03-16 / 05-18–20 (no per-track date) | Wikipedia: Bumpin’ https://en.wikipedia.org/wiki/Bumpin%27_(Wes_Montgomery_album) | *Bumpin’* (Verve, 1965) | *Bumpin’* | 3:25 | Soul jazz guitar with strings |
| Oscar Peterson Trio | Oscar Peterson p, Ray Brown b, Ed Thigpen d | 1959-07-14 / 08-09 (no per-track date) | Wikipedia: The Jazz Soul of Oscar Peterson https://en.wikipedia.org/wiki/The_Jazz_Soul_of_Oscar_Peterson | *The Jazz Soul of Oscar Peterson* (Verve, 1959) | same | 6:55 | Piano trio |
| Sonny Stitt |  | released 1957; session date not found (one source: Dec 1957, unconfirmed) | Wikipedia: Con Alma; search result | *Duets* (Verve, 1957) | same |  | Bebop / hard bop |
| Stan Getz | Stan Getz ts, Chick Corea p, Ron Carter b, Grady Tate d | 1967-03-30 | Wikipedia: Sweet Rain https://en.wikipedia.org/wiki/Sweet_Rain | *Sweet Rain* (Verve, 1967) | same | 8:06 | Post-bop |
| Brother Jack McDuff | Jack McDuff org, Cliff Davis fl/as/ts, Roland Faulkner g, Phil Upchurch g, Morris Jennings d, James Slaughter d, Marshall Thompson d | 1968-04, Chicago | Wikipedia: The Natural Thing (Jack McDuff album) https://en.wikipedia.org/wiki/The_Natural_Thing_(Jack_McDuff_album) | *The Natural Thing* (Cadet, 1968) | same | 3:35 | Soul jazz / organ |
| The Jazztet | Art Farmer tp, Benny Golson ts, Tom McIntosh tb, Cedar Walton p, Tommy Williams b, Albert Heath d | 1960-09-16 / 09-19 / 09-20 (no per-track date) | Wikipedia: Big City Sounds https://en.wikipedia.org/wiki/Big_City_Sounds | *Big City Sounds* (Argo, 1960) | same | 5:00 | Hard bop |
| Charles McPherson | Charles McPherson as, Clifford Jordan ts, Barry Harris p, George Tucker b, Alan Dawson d | 1965-08-04 | Wikipedia: Con Alma! https://en.wikipedia.org/wiki/Con_Alma! | *Con Alma!* (Prestige, 1965) | same | 5:31 | Hard bop |
| Kenny Burrell | Kenny Burrell g, orchestra arr. Richard Evans | 1967-09, Chicago | Wikipedia: Ode to 52nd Street https://en.wikipedia.org/wiki/Ode_to_52nd_Street | *Ode to 52nd Street* (Cadet, 1967) | same | 3:29 | Jazz guitar with orchestra |


### 302. Always
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Nick Lucas (**earlier than the row below; see findings**) |  | 1926-02-06, New York (snippet) | DAHR Brunswick matrix E17846-E17849 (search snippet) https://adp.library.ucsb.edu/index.php/matrix/refer/2000220932 | Brunswick |  |  | Popular vocal / guitar |
| Kaplan’s Melodists |  | 1926-02-08, New York (snippet) | DAHR Edison matrix 10823 (search snippet) https://adp.library.ucsb.edu/index.php/matrix/refer/2000157675 | Edison |  |  | Dance band |
| Paul Ash Orchestra, Milton Watson | | 1926-02-09, Chicago | DAHR (Columbia matrix W141648, search snippet) | Columbia | Paul Ash compilations | 2:45–3:30 | Dance band |
| Henry Burr |  | 1926-02-10 (partly confirmed) | Wikipedia-derived page via search; DAHR Victor BVE-34552 | Victor 19959 |  | 2:45–3:30 | Popular vocal |
| Frivolity Club Orchestra |  | 1926-02-12, New York (snippet) | DAHR Brunswick matrix E2420-E2422 (search snippet) https://adp.library.ucsb.edu/index.php/matrix/refer/2000220986 | Brunswick |  |  | Dance band |
| Brunswick Hour Orchestra |  | 1926-02-13, New York (snippet) | DAHR Brunswick matrix E17969-E17971 (search snippet) https://adp.library.ucsb.edu/index.php/matrix/refer/2000220989 | Brunswick |  |  | Dance band |
| Billy Eckstine and Sarah Vaughan | Hal Mooney cond., Harry “Sweets” Edison tp, orchestra | 1957-04-25, New York | microgroove.jp, Mercury MG 20316 (checked against Ruppli/Novitsky, *The Mercury Labels*) https://microgroove.jp/mercury/MG20316a.shtml | *Sing the Best of Irving Berlin* (Mercury, 1957) | same | 2:35 | Vocal jazz |
| Ella Fitzgerald | Paul Weston arr/cond. | 1958-03-13 / 03-19 (no per-track date) | Wikipedia: Ella Fitzgerald Sings the Irving Berlin Song Book https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_the_Irving_Berlin_Song_Book | *Ella Fitzgerald Sings the Irving Berlin Song Book* (Verve, 1958) | same | 3:09 | Vocal jazz |
| Billy May & His Orchestra |  | session date not found | JazzStandards.com listing | *All of Me* |  |  | Big band |
| Sarah Vaughan (solo album) |  | session date not found | JazzStandards.com listing | *Irving Berlin: Always* |  |  | Vocal jazz |


### 303. I Never Knew
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Radio Franks (**earliest found**) |  | 1925-11-02, New York | DAHR search snippet (Columbia W141234) | Columbia 500-D |  | 2:45–3:15 | Dance band |
| Roger Wolfe Kahn Orchestra |  | 1925-11-13, New York | DAHR search snippet (Victor BVE-33868) | Victor 19845 |  | 2:45–3:15 | Dance band |
| Gene Austin |  | session date not found (DAHR BVE-34104) | DAHR | Victor |  |  | Popular vocal |
| Jackie McLean | Jackie McLean as, Mal Waldron p, Arthur Phipps b, Art Taylor d (the session credited for tracks 1, 3, 4) | 1957-02-15 or 1957-08-30 (per-track date not given), Hackensack NJ | Wikipedia: Makin’ the Changes https://en.wikipedia.org/wiki/Makin%27_the_Changes | *Makin’ the Changes* (New Jazz, 1960) | same | 3:00 | Hard bop |
| Coleman Hawkins | Coleman Hawkins ts, Ray Bryant p, George Duvivier b, Osie Johnson d (no Shavers or Grimes on this track) | 1959-04-03, Hackensack NJ | Wikipedia: Hawk Eyes (album) https://en.wikipedia.org/wiki/Hawk_Eyes_(album) | *Hawk Eyes* (Prestige/Swingville, 1959; NYPL record suggests this track may be a later issue) | same | 5:42 | Swing / mainstream |
| Erroll Garner |  | session date not found | JazzStandards.com listing: *Body and Soul* | *Body and Soul* |  |  | Piano |
| Sonny Stitt |  | session date not found (one tag page says May 1957; not a discography, not counted) | JazzStandards.com listing: *Personal Appearance* | *Personal Appearance* |  |  | Bebop / hard bop |

Dated candidates: 4 (fewer than 8: few jazz sessions of this tune have a date on any page I could read; jazzdisco’s Verve index lists sessions but not tracks, and the Lester Young compilation gives only a date range).

### 304. I’ve Grown Accustomed to Her Face
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Shelly Manne & His Friends (**earliest dated found**) | Shelly Manne d, André Previn p, Leroy Vinnegar b | 1956-08-17, Los Angeles (single session) | Wikipedia: My Fair Lady (Shelly Manne album) https://en.wikipedia.org/wiki/My_Fair_Lady_(Shelly_Manne_album) | *My Fair Lady* (Contemporary, 1956) | same | 3:21 | Cool / West Coast |
| Sonny Rollins |  | released 1956/57; a single search-result discography listing gives 1956-10-05 (Prestige; unnamed source, not counted) | Wikipedia link list; search result | probably *Sonny Rollins Plays for Bird* / *Plays for Bird* (Prestige) |  |  | Hard bop |
| Chet Baker |  | session date not found | Wikipedia link list |  |  |  | Cool |
| Billy Eckstine | Billy Eckstine vc, Charlie Walp tp, Bucky Manieri tb, Buddy Balboa sax, Charlie McLean sax, Bobby Tucker p, Buddy Grievey d | 1960, New Frontier Hotel, Las Vegas (live) | Wikipedia: No Cover, No Minimum https://en.wikipedia.org/wiki/No_Cover,_No_Minimum | *No Cover, No Minimum* (Roulette, 1960) | same | 2:26 | Vocal jazz |
| Nat King Cole (Ralph Carmichael arr/cond.) | Nat King Cole vc, Philadelphia Orchestra members | 1963-09-17 / 09-20, Philadelphia | Wikipedia: Nat King Cole Sings My Fair Lady https://en.wikipedia.org/wiki/Nat_King_Cole_Sings_My_Fair_Lady | *Nat King Cole Sings My Fair Lady* (Capitol, 1963) | same | 2:48 | Vocal pop / jazz |
| Paul Desmond / Jim Hall | Paul Desmond as, Jim Hall g, Percy Heath b, Connie Kay d | 1965-06-01, RCA Studio A, New York | Wikipedia: Easy Living (Paul Desmond album) https://en.wikipedia.org/wiki/Easy_Living_(Paul_Desmond_album) | *Easy Living* (RCA Victor, 1966) | same | 4:19 | Cool |
| McCoy Tyner | McCoy Tyner p (solo) | 1968-05-17, Van Gelder Studio | Wikipedia: Time for Tyner https://en.wikipedia.org/wiki/Time_for_Tyner | *Time for Tyner* (Blue Note, 1969) | same | 4:27 | Post-bop piano |
| Oscar Peterson Trio | Oscar Peterson p, Ray Brown b, Gene Gammage d | released 1958; session date not found | Wikipedia: Oscar Peterson Plays My Fair Lady | *Oscar Peterson Plays My Fair Lady* (Verve, 1958) | same |  | Piano trio |

Dated candidates: 5 (fewer than 8: the Broadway cast recording, Rollins and Baker had no dated source; no discography page for the rest was reachable).

### 305. The Christmas Song
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| The King Cole Trio (**first**) | Nat King Cole p/vc, Oscar Moore g, Johnny Miller b | 1946-06-14, WMCA Radio Studios, New York | Wikipedia https://en.wikipedia.org/wiki/The_Christmas_Song | Capitol 311 (first pressing) | *Billboard Greatest Christmas Hits* compilations (rarely on streaming) | 2:30–3:10 | Vocal jazz trio |
| The King Cole Trio with String Choir | Cole, Oscar Moore g, Johnny Miller b, Jack Parker d, Charlie Grean arr/cond. (four strings and harp) | 1946-08-19, WMCA Radio Studios, New York | Wikipedia (same page) | Capitol 311 (Nov 1946) | *The Christmas Song* / *The Holiday Album* compilations | 3:00 | Vocal jazz / strings |
| Nat King Cole (Nelson Riddle cond.) | Cole vc, Buddy Cole p, John Collins g, Charlie Harris b, Lee Young d, Ann Stockton harp; arr. Grean, Rugolo, Riddle | 1953-08-24, Capitol Studios, Hollywood | Wikipedia (same page) | Capitol 90036 (1953) | *Cole, Christmas, & Kids* / Capitol compilations |  | Vocal pop / jazz |
| Nat King Cole (Ralph Carmichael cond.; first stereo recording) | Cole vc, Hank Jones p, John Collins g, Charlie Harris b, Lee Young d | 1961-03-30, Capitol Studios, New York | Wikipedia (same page) | *The Nat King Cole Story* (1961); *The Christmas Song* (Capitol, 1962) | *The Christmas Song* | 3:10 | Vocal |
| Bing Crosby | Ken Darby Singers, John Scott Trotter Orchestra | 1947-03-19 | Wikipedia (same page) | Decca single |  |  | Vocal pop |
| Ella Fitzgerald | Frank DeVol arr/cond. | 1960-07-15 / 07-16 / 08-05, New York (sessions; per-track date not given) | Wikipedia: Ella Wishes You a Swinging Christmas https://en.wikipedia.org/wiki/Ella_Wishes_You_a_Swinging_Christmas | *Ella Wishes You a Swinging Christmas* (Verve, 1960) | same | 3:00 | Vocal jazz |
| Mel Tormé | Wally Stott arr/cond. | 1961-07-18 / 07-21 | Wikipedia: My Kind of Music (Mel Tormé album) | *My Kind of Music* (Verve, 1961) | same | 2:48 | Vocal jazz |
| Diana Krall | Diana Krall p/vc, Anthony Wilson g, John Clayton b, Jeff Hamilton d; Clayton/Hamilton Jazz Orchestra | 2005 | Wikipedia: Christmas Songs (Diana Krall album) https://en.wikipedia.org/wiki/Christmas_Songs_(Diana_Krall_album) | *Christmas Songs* (Verve, 2005) | same | 4:24 | Contemporary vocal jazz |


### 306. King Porter Stomp
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Jelly Roll Morton, piano (**first**) |  | 1923-07-17 (Gennett session; Wikipedia says 1923, another article July 18) | Wikipedia; search results | Gennett 5289 | *Jelly Roll Morton: Piano Solos* compilations | 2:30–3:15 | New Orleans / early jazz |
| Fletcher Henderson and His Orchestra |  | 1928-03-14 (snippet) | DAHR Columbia matrix W145763 (search snippet) https://adp.library.ucsb.edu/index.php/matrix/refer/2000035478 | Columbia 1543-D | *The Fletcher Henderson Story* |  | Early big band |
| Glenn Miller Orchestra |  | 1938-09-27, New York, Studio 3 (snippet) | DAHR Victor matrix BS-027413 (search snippet) https://adp.library.ucsb.edu/index.php/matrix/refer/200033799 | Bluebird B-7853 |  |  | Swing |
| Benny Goodman and His Orchestra | Bunny Berigan tp; Fletcher Henderson arr. | 1935-07-01 | Wikipedia https://en.wikipedia.org/wiki/King_Porter_Stomp | Victor 25090 | *King of Swing* | 3:00–3:20 | Swing |
| Harry James | | 1939-04-06, New York (snippet) | DAHR Brunswick matrix WB24349 (search snippet) https://adp.library.ucsb.edu/index.php/matrix/refer/2000662141 | Brunswick 8366 |  |  | Swing |
| Pat Williams |  | 1968 (Wikipedia gives a year only; recording vs release not stated; not counted) | Wikipedia | *Shades of Today* (Verve, 1968) | same |  | Big band |
| Gil Evans Orchestra | Tony Williams, David Sanborn, George Adams | 1975 (release year; session date not found; not counted) | Wikipedia | *There Comes a Time* (RCA, 1975) | same |  | Jazz-rock / fusion |
| Wynton Marsalis |  | session date not found | JazzStandards.com listing: *Mr. Jelly Lord* | *Mr. Jelly Lord* (Standard Time Vol. 6) | same |  | Contemporary |

Dated candidates: 5 (fewer than 8: the tune has few documented jazz-LP versions; Evans, Williams and Marsalis had only years or nothing).

### 307. My Shining Hour
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Glen Gray and the Casa Loma Orchestra, Eugenie Baird (**earliest found**) |  | 1943-10-01, New York | DAHR Decca matrix 71440 https://adp.library.ucsb.edu/index.php/matrix/refer/2000299657 | Decca 18567 |  |  | Dance band |
| André Previn |  | 1947-11-07, Hollywood (snippet) | DAHR Victor matrix D7VB-1843 (search snippet) https://adp.library.ucsb.edu/index.php/matrix/refer/300009749 | Victor |  |  | Piano / popular |
| John Coltrane | John Coltrane ts, Wynton Kelly p, Paul Chambers b, Jimmy Cobb d | 1959-12-02 | Wikipedia: Coltrane Jazz https://en.wikipedia.org/wiki/Coltrane_Jazz | *Coltrane Jazz* (Atlantic, 1961) | same | 4:54 | Hard bop / post-bop |
| Ella Fitzgerald | Billy May arr/cond.; Benny Carter as, Plas Johnson ts, Paul Smith p, John Collins g, Joe Mondragon b, Alvin Stoller d (album personnel) | 1960-08-01 / 1961 (five sessions; per-track date not given; the page gives two end dates, 1961-01-14 and 1961-07-14) | Wikipedia: Ella Fitzgerald Sings the Harold Arlen Song Book https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_the_Harold_Arlen_Song_Book | *Sings the Harold Arlen Song Book* (Verve, 1961) | same | 4:02 | Vocal jazz |
| Stanley Turrentine | Stanley Turrentine ts, Shirley Scott org, Roy Brooks d | 1961-06-08, Van Gelder Studio | Wikipedia: Dearly Beloved (Stanley Turrentine album) https://en.wikipedia.org/wiki/Dearly_Beloved_(Stanley_Turrentine_album) | *Dearly Beloved* (Blue Note, 1961) | same | 6:52 | Soul jazz |
| Tommy Flanagan | Tommy Flanagan p, George Mraz b, Connie Kay d | 1978-09-30 / 10-02, New York | Wikipedia: Tommy Flanagan Plays the Music of Harold Arlen https://en.wikipedia.org/wiki/Tommy_Flanagan_Plays_the_Music_of_Harold_Arlen | *Tommy Flanagan Plays the Music of Harold Arlen* (Inner City, 1978) | same | 5:15 | Piano trio |
| June Christy with the Lou Levy Sextet | June Christy vc, Lou Levy p, Jack Sheldon tp, Frank Rosolino tb, Bob Cooper ts/fl, Bob Daugherty b, Shelly Manne d | 1977-06-07 / 06-09, Los Angeles | Wikipedia: Impromptu (June Christy album) https://en.wikipedia.org/wiki/Impromptu_(June_Christy_album) | *Impromptu* (Discovery, 1977) | same | 3:20 | Cool vocal |

Dated candidates: 7 (fewer than 8: no other jazz version had a date on a page I could read).

### 308. Jeepers Creepers
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Ethel Waters with Edward Mallory Orchestra (**earlier than Whiteman; see findings**) |  | 1938-11-09, New York (snippet) | DAHR Bluebird matrix BS-028390 (search snippet) https://adp.library.ucsb.edu/index.php/matrix/refer/200034436 | Bluebird |  |  | Vocal swing |
| Larry Clinton Orchestra, Ford Leary |  | 1938-11-11 (snippet) | DAHR Victor matrix BS-028950 (search snippet) https://adp.library.ucsb.edu/index.php/matrix/refer/200034882 | Victor 26108 |  |  | Swing / dance band |
| Paul Whiteman and His Swing Wing | Jack Teagarden vocal/tb, Allan Reuss g | 1938-12-08, New York | DAHR (via search snippet) | Decca 2222 |  | 2:45–3:15 | Swing / dance band |
| Louis Armstrong and His Orchestra |  | 1939-01-18, New York | Frémeaux / MusicBrainz via search | Decca 2267 | *Louis Armstrong Vol. 5: Jeepers Creepers* | 3:00 | Swing / vocal |
| Django Reinhardt / Stéphane Grappelli, Quintette du Hot Club de France |  | session date not found | JazzStandards.com listing: *Parisian Swing* |  |  |  | Gypsy jazz |
| Al Donahue Orchestra |  | session date not found (sources disagree on 1938 vs 1939) | Wikipedia; search results |  |  |  | Dance band |
| Count Basie and His Orchestra |  | session date not found | JazzStandards.com listing |  |  |  | Big band |

Dated candidates: 4 (fewer than 8: apart from the 1938–39 hit versions I found no dated jazz session of this tune).

### 309. Love Letters
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Dick Haymes with Victor Young Orchestra (**earliest found**) |  | 1945-03-02, Los Angeles | DAHR via search snippet; Wikipedia (March 1945) | Decca 18699 | Haymes compilations | 3:00 | Vocal pop |
| Victor Young and His Orchestra | Ray Turner p | 1945-08-30, Los Angeles | DAHR Decca matrix L 3944 (search snippet) https://adp.library.ucsb.edu/index.php/matrix/refer/2000270367 | Decca 23468 |  |  | Orchestral |
| Nat King Cole | Gordon Jenkins arr/cond., Charlie LaVere p | 1956-12-19 or 1956-12-28, Capitol Studios, Hollywood (per-track date not given) | Wikipedia: Love Is the Thing https://en.wikipedia.org/wiki/Love_Is_the_Thing | *Love Is the Thing* (Capitol, 1957; mono LP only) | same | 2:46 | Vocal pop / jazz |
| Ketty Lester | Lincoln Mayorga p/org, Earl Palmer d | 1962 | Wikipedia: Love Letters (song) https://en.wikipedia.org/wiki/Love_Letters_(song) | Era single; *Love Letters* (1962) | same |  | Pop / R&B vocal |
| Sonny Rollins | Sonny Rollins ts, Jim Hall g, Bob Cranshaw b, Mickey Roker d | 1964-06-26, New York | Wikipedia: The Standard Sonny Rollins https://en.wikipedia.org/wiki/The_Standard_Sonny_Rollins | *The Standard Sonny Rollins* (RCA Victor, 1965) | same | 3:27 | Hard bop |
| Elvis Presley (pop, historically important) | Scotty Moore g, Chip Young g, Floyd Cramer p, D. J. Fontana d et al. | 1966-05-26, RCA Studio B, Nashville | Wikipedia: Love Letters (song) | RCA single, June 1966 | *Elvis’ Gold Records Volume 4* |  | Pop |
| Diana Krall | Diana Krall p/vc, Christian McBride b, Russell Malone g, Peter Erskine d, London Symphony Orchestra, Claus Ogerman arr. | 2001-01-22 / 01-27 and 2001-03-09 / 03-11 (tracks 2, 4, 6–10 sessions) | Wikipedia: The Look of Love (Diana Krall album) https://en.wikipedia.org/wiki/The_Look_of_Love_(Diana_Krall_album) | *The Look of Love* (Verve, 2001) | same | 4:55 | Contemporary vocal |
| Eddie Higgins Trio |  | session date not found | JazzStandards.com listing |  |  |  | Piano trio |

Dated candidates: 7 (fewer than 8: no further jazz version had a dated page).

### 310. You Took Advantage of Me
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Paul Whiteman Orchestra, Bing Crosby (**earliest found**) | Bix Beiderbecke, Frankie Trumbauer (per Wikipedia) | 1928-04-25 (single source) | Wikipedia https://en.wikipedia.org/wiki/You_Took_Advantage_of_Me |  | *Bing Crosby: 1926–1932* | 3:00 | Dance band |
| Ella Fitzgerald | Buddy Bregman arr/cond. | 1956-08-21 / 08-31 (no per-track date) | Wikipedia: Ella Fitzgerald Sings the Rodgers and Hart Songbook https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_the_Rodgers_and_Hart_Songbook | *Ella Fitzgerald Sings the Rodgers & Hart Song Book* (Verve, 1957) | same | 3:27 | Vocal jazz |
| Billie Holiday | Ray Ellis arr/cond., Harry Edison tp, Joe Wilder tp, Al Cohn ts, Hank Jones p, Barry Galbraith g, Milt Hinton b, Osie Johnson d | 1959-03-03 / 03-04 / 03-11 (no per-track date) | Wikipedia: Last Recording https://en.wikipedia.org/wiki/Last_Recording | *Last Recording* (Verve, 1959) | same / *Complete Verve Studio Master Takes* | 2:46 | Vocal jazz |
| Charlie Byrd | Charlie Byrd g (solo) | 1964, New York | Wikipedia: Solo Flight (Charlie Byrd album) | *Solo Flight* (Riverside, 1964) | same | 3:25 | Guitar |
| Ella Fitzgerald and Joe Pass | Ella Fitzgerald vc, Joe Pass g | 1976-01-26 / 02-08, Hollywood | Wikipedia: Fitzgerald and Pass… Again https://en.wikipedia.org/wiki/Fitzgerald_and_Pass..._Again | *Fitzgerald and Pass… Again* (Pablo, 1976) | same | 3:35 | Vocal jazz |
| Keith Jarrett Standards Trio | Keith Jarrett p, Gary Peacock b, Jack DeJohnette d | 2001-07-22, Montreux Jazz Festival (live) | Wikipedia: My Foolish Heart (Keith Jarrett album) https://en.wikipedia.org/wiki/My_Foolish_Heart_(Keith_Jarrett_album) | *My Foolish Heart* (ECM, 2007) | same | 8:54 | Piano trio, live |
| Carmen McRae |  | 1956 (year only on Wikipedia; not counted) | Wikipedia | *CABU Jazz Masters* anthology | *Sings Great American Songwriters* |  | Vocal jazz |
| Benny Carter (with Oscar Peterson) |  | session date not found (the Wikipedia track list of *Cosmopolite* does not include this tune; recorded 1952–54) | JazzStandards.com listing: *Cosmopolite* |  | *Cosmopolite: The Oscar Peterson Verve Sessions* |  | Swing / mainstream |

Dated candidates: 6 (fewer than 8: pages for the other versions gave only years or no date).

### 311. Secret Love
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Doris Day (**earliest found**; see findings on Gogi Grant) | Ray Heindorf cond. | 1953-08-05, Warner Bros. Studio, Burbank (single take) | Wikipedia https://en.wikipedia.org/wiki/Secret_Love_(Doris_Day_song) | Columbia single, Oct 1953 | *Calamity Jane* | 2:45 | Vocal pop |
| Bing Crosby | John Scott Trotter Orchestra | 1953-12-31 | Wikipedia (same page) | *Bing Sings the Hits* (Decca, 1954) |  |  | Vocal pop |
| Ahmad Jamal Trio | Ahmad Jamal p, Israel Crosby b, Vernell Fournier d | 1958-09-06, Spotlite Club, Washington DC (live) | Wikipedia: Ahmad’s Blues https://en.wikipedia.org/wiki/Ahmad%27s_Blues | *Ahmad’s Blues* (Argo, 1958) | same | 3:51 | Piano trio |
| Count Basie and His Orchestra | Count Basie p, Thad Jones tp, Joe Newman tp, Frank Wess, Frank Foster, Billy Mitchell reeds, Freddie Green g, Eddie Jones b, Sonny Payne d | 1959-12-16 / 12-18 / 12-28 / 12-30 / 12-31 (no per-track date), New York | Wikipedia: Dance Along with Basie https://en.wikipedia.org/wiki/Dance_Along_with_Basie | *Dance Along with Basie* (Roulette, 1959) | same | 3:17 | Big band |
| Art Blakey and the Jazz Messengers | Art Blakey d, Chuck Mangione tp, Frank Mitchell ts, Keith Jarrett p, Reggie Johnson b | 1966-01-01 / 01-09, Lighthouse, Hermosa Beach (live) | Wikipedia: Buttercorn Lady https://en.wikipedia.org/wiki/Buttercorn_Lady | *Buttercorn Lady* (Limelight, 1966) | same | 9:00 | Hard bop, live |
| Dexter Gordon | Dexter Gordon ts, Hampton Hawes p, Bob Cranshaw el b, Kenny Clarke d | 1973-07-07, Montreux Jazz Festival (live) | Wikipedia: Blues à la Suisse https://en.wikipedia.org/wiki/Blues_%C3%A0_la_Suisse | *Blues à la Suisse* (Prestige, 1973) | same | 14:31 | Hard bop, live |
| Dexter Gordon (Carnegie Hall) |  | live; session date not found | JazzStandards.com listing: *Live at Carnegie Hall* | *Live at Carnegie Hall* | same |  | Hard bop |

Dated candidates: 6 (fewer than 8: Eckstine, Dinah Washington, Jim Hall, Al Cohn and Mehldau versions named on Wikipedia had no date on a page I could read).

### 312. I Wish I Knew
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Dick Haymes (Victor Young Orchestra) (**earliest found**) |  | 1945-01-21, Los Angeles | DAHR Decca matrix L 3721 https://adp.library.ucsb.edu/index.php/matrix/refer/2000270144 | Decca 18662 |  |  | Vocal pop |
| Harry James (Kitty Kallen) |  | 1945-01-22 (issued take 2; an earlier try is dated 1945-01-03) | DAHR Columbia matrix HCO1200 https://adp.library.ucsb.edu/index.php/matrix/refer/2000617733 | Columbia |  |  | Big band |
| Ahmad Jamal Trio | Ahmad Jamal p, Israel Crosby b, Vernell Fournier d | 1958-09-06, Spotlite Club, Washington DC (live) | Wikipedia: Ahmad’s Blues https://en.wikipedia.org/wiki/Ahmad%27s_Blues | *Ahmad’s Blues* (Argo, 1958) | same | 3:45 | Piano trio |
| John Coltrane | John Coltrane ts, McCoy Tyner p, Elvin Jones d; bassist Jimmy Garrison or Reggie Workman | 1961-12-21 / 1962-09-18 / 1962-11-13 (per-track date not given) | Wikipedia: Ballads (John Coltrane album) https://en.wikipedia.org/wiki/Ballads_(John_Coltrane_album) | *Ballads* (Impulse!, 1963) | same | 4:54 | Post-bop ballad |
| Paul Motian | Bill Frisell g, Charlie Haden b, Joe Lovano ts | 1991-08, Sigma Sound Studios, New York (snippet) | musicfactsdb (search snippet) https://musicfactsdb.com/Recording/Index/11257898 | Paul Motian / JMT-Winter & Winter album |  |  | Post-bop |
| Harper Brothers (with Harry “Sweets” Edison) |  | 1991-10-15, New York (snippet) | Radio Swiss Jazz music database (search snippet) https://www.radioswissjazz.ch/en/music-database/title/144079efee8c0e29e44d18c6b07d6e5795063 |  |  |  | Hard bop revival |
| Lionel Hampton Orchestra |  | session date not found (DAHR Decca matrix 75753) | DAHR search result | Decca |  |  | Big band |
| Jimmy Scott |  | session date not found | JazzStandards.com listing: *The Source* | *The Source* | same |  | Vocal jazz |

Dated candidates: 6 (fewer than 8: the Scott and Hampton sessions had no dated page; two dates are snippets).

### 313. Well You Needn’t
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Thelonious Monk Trio (**earliest found**) | Gene Ramey b, Art Blakey d | 1947-10-24, WOR Studios, New York | Wikipedia: List of compositions by Thelonious Monk https://en.wikipedia.org/wiki/Well,_You_Needn%27t; search result (Blue Note history) | Blue Note | *Genius of Modern Music, Vol. 1* | 3:00–3:20 | Bebop |
| Miles Davis Quartet | Miles Davis tp, Horace Silver p, Percy Heath b, Art Blakey d | 1954-03-06, Van Gelder Studio, Hackensack | Wikipedia: Miles Davis Volume 1 https://en.wikipedia.org/wiki/Miles_Davis_Volume_1 | *Miles Davis, Volume 2* (Blue Note) | *Miles Davis, Volume 1* (CD) | 5:24 | Hard bop |
| Miles Davis Quintet | Miles Davis tp, John Coltrane ts, Red Garland p, Paul Chambers b, Philly Joe Jones d | 1956-10-26, Van Gelder Studio | Wikipedia: Steamin’ with the Miles Davis Quintet https://en.wikipedia.org/wiki/Steamin%27_with_the_Miles_Davis_Quintet | *Steamin’* (Prestige, 1961) | same | 6:19 | Hard bop |
| Thelonious Monk Septet | Thelonious Monk p, Ray Copeland tp, Gigi Gryce as, Coleman Hawkins ts, John Coltrane ts, Wilbur Ware b, Art Blakey d | 1957-06-26 (infobox says June 25–26; article body says June 26), Reeves Sound Studios, New York | Wikipedia: Monk’s Music https://en.wikipedia.org/wiki/Monk%27s_Music | *Monk’s Music* (Riverside, 1957) | same | 11:24 | Hard bop |
| Cannonball Adderley Quintet | Cannonball Adderley as, Nat Adderley cnt, Victor Feldman p/vib, Sam Jones b, Louis Hayes d (Wynton Kelly also on piano on some tracks) | 1961-05-11, Plaza Sound, New York | Wikipedia: The Cannonball Adderley Quintet Plus https://en.wikipedia.org/wiki/The_Cannonball_Adderley_Quintet_Plus | *The Cannonball Adderley Quintet Plus* (Riverside, 1961) | same | 6:27 | Hard bop |
| Jimmy Smith |  | session date not found | JazzStandards.com listing: *At the Organ, Vol. 3* |  |  |  | Soul jazz / organ |
| Poncho Sanchez |  | session date not found | JazzStandards.com listing: *Conga Caliente* |  |  |  | Latin jazz |

Dated candidates: 5 (fewer than 8: the Smith and Sanchez sessions had no dated page, and the Misterioso and Carnegie Hall Monk albums do not contain the tune).

### 314. Soft Winds
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Benny Goodman Sextet (**earliest found**) | Benny Goodman cl, Charlie Christian g, Fletcher Henderson p, Lionel Hampton vib, Artie Bernstein b, Nick Fatool d | 1939-11-22, New York (matrix WCO 26285-B; snippet) | musicfactsdb; MusicBrainz release page (search snippets) https://musicfactsdb.com/Recording/Index/32345172 | Columbia 35320 | Goodman Sextet compilations | 2:50–3:20 | Swing small group |
| Art Blakey and the Jazz Messengers | Kenny Dorham tp, Hank Mobley ts, Horace Silver p, Doug Watkins b, Art Blakey d | 1955-11-23, Café Bohemia, New York (live) | Wikipedia: At the Cafe Bohemia, Vol. 1 https://en.wikipedia.org/wiki/At_the_Cafe_Bohemia,_Vol._1 | *At the Cafe Bohemia, Vol. 1* (Blue Note, 1956) | same | 12:34 (CD) | Hard bop, live |
| Herb Ellis | Herb Ellis g, Roy Eldridge tp, Stan Getz ts, Ray Brown b, Stan Levey d | 1957-10-11, Hollywood | Wikipedia: Nothing but the Blues (Herb Ellis album) https://en.wikipedia.org/wiki/Nothing_but_the_Blues_(Herb_Ellis_album) | *Nothing But the Blues* (Verve, 1958) | same | 4:45 | Mainstream guitar |
| Dorothy Ashby | Dorothy Ashby harp, Terry Pollard p/vib, Herman Wright b, Jimmy Cobb d | 1961-08-15 / 08-16, Plaza Sound, New York | Wikipedia: Soft Winds (album) https://en.wikipedia.org/wiki/Soft_Winds_(album) | *Soft Winds* (Jazzland, 1961) | same |  | Harp jazz |
| Dinah Washington |  | session date not found | JazzStandards.com listing | *What a Diff’rence a Day Makes* | same |  | Vocal jazz / R&B |

Dated candidates: 4 (fewer than 8: Dinah Washington had no dated page and the other versions Wikipedia names for this tune were undated). A live Goodman broadcast (NBC, 1939-10-21) predates the studio side but is not a studio recording.

### 315. This Is Always
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Bobby Byrne and His Orchestra (**first**) |  | 1946-05 (SecondHandSongs snippet: 1946-05-20) | Wikipedia (May 1946); SecondHandSongs (search snippet, not fetched) |  |  | 2:45–3:15 | Dance band |
| Harry James and His Orchestra (Buddy DeVito) |  | 1946-07-15 (search result; may be a release date) | search result (SecondHandSongs snippet) |  |  |  | Big band |
| Charlie Parker Quartet with Earl Coleman | Charlie Parker as, Erroll Garner p, Red Callender b, Doc West d, Earl Coleman vc | 1947-02-19, C. P. MacGregor Studios, Los Angeles | jazzdisco.org: Charlie Parker discography https://www.jazzdisco.org/charlie-parker/discography/ | Dial 1019 | *Charlie Parker on Dial* | 3:00 | Bebop vocal |
| Etta Jones (with Earl Coleman) | Etta Jones vc, Earl Coleman vc, Houston Person ts, George Devens vib, Randy Johnston g, Stan Hope p, Peter Martin Weiss b, Bertel Knox d | 1989-10-18 / 10-30, Van Gelder Studio | Wikipedia: Sugar (Etta Jones album) https://en.wikipedia.org/wiki/Sugar_(Etta_Jones_album) | *Sugar* (Muse, 1990) | same | 5:07 | Soul jazz vocal |
| Joe Lovano | Joe Lovano ts, Tim Hagans tp, Kenny Werner p, Charlie Haden b, Scott Lee b, Jack DeJohnette d (album personnel) | 1992-06-26 / 06-28, Skyline Studios, New York | Wikipedia: Universal Language (Joe Lovano album) https://en.wikipedia.org/wiki/Universal_Language_(Joe_Lovano_album) | *Universal Language* (Blue Note, 1993) | same | 5:13 | Contemporary |
| Chet Baker | Chet Baker tp/vc, Doug Raney g, Niels-Henning Ørsted Pedersen b | 1979-10-04, Jazzhus Montmartre, Copenhagen (live) | Wikipedia: This Is Always (album) https://en.wikipedia.org/wiki/This_Is_Always | *This Is Always* (SteepleChase, 1982) | same | 9:14 | Cool, live |
| King Pleasure |  | session date not found | JazzStandards.com listing |  |  |  | Vocalese |

Dated candidates: 6 (fewer than 8: the other versions had no dated page).

### 316. Good Morning Heartache
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Billie Holiday (Bill Stegmeyer and His Orchestra; **earliest found**) | Chris Griffin tp, Joe Guy tp, Bill Stegmeyer as, Hank Ross ts, Bernie Kaufman ts, Armand Camgros ts, Joe Springer p, Tiny Grimes g, John Simmons b, Sid Catlett d, four strings | 1946-01-22, New York (Decca session 54) | Wikipedia https://en.wikipedia.org/wiki/Good_Morning_Heartache | Decca | *Billie Holiday’s Greatest Hits* | 2:50–3:10 | Vocal jazz |
| Etta Jones | Etta Jones vc, Lloyd Mayers p, Wally Richardson g, Bob Bushnell b, Ed Shaughnessy d | 1962-02-09, Van Gelder Studio | Wikipedia: From the Heart (Etta Jones album) https://en.wikipedia.org/wiki/From_the_Heart_(Etta_Jones_album) | *From the Heart* (Prestige, 1962) | same | 2:33 | Soul jazz vocal |
| Diana Ross (pop, film soundtrack) |  | 1972, Motown | Wikipedia (same page as above) | *Lady Sings the Blues* (Motown, 1972) | same |  | Pop / vocal |
| Hank Crawford | Hank Crawford as, Richard Tee el p/org, Joe Beck g, Bob Cranshaw b, Idris Muhammad d, Bob James arr/cond., brass and percussion | 1973-06-28 / 06-29, Van Gelder Studio | Wikipedia: Wildflower (Hank Crawford album) https://en.wikipedia.org/wiki/Wildflower_(Hank_Crawford_album) | *Wildflower* (Kudu, 1973) | same | 6:07 | Soul jazz |
| McCoy Tyner | McCoy Tyner p, Michael Brecker ts, Avery Sharpe b, Aaron Scott d, Valtinho Anastacio perc | 1995-04-14, Van Gelder Studio | Wikipedia: Infinity (McCoy Tyner album) https://en.wikipedia.org/wiki/Infinity_(McCoy_Tyner_album) | *Infinity* (Impulse!, 1995) | same | 5:26 | Post-bop |
| Dinah Washington |  | 1958–60; session date not found | JazzStandards.com listing | Mercury |  |  | Vocal jazz / R&B |

Dated candidates: 5 (fewer than 8: apart from the Holiday original, the jazz versions I could date were few, and Dinah Washington had no dated page).

### 317. Until the Real Thing Comes Along
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Andy Kirk and His Clouds of Joy, Pha Terrell (**earliest found**) |  | 1936-04-02 (earlier matrix 1936-03-11) | DAHR via search results | Decca 809 | *Jukebox Hits 1936–1949* | 3:00 | Swing / territory band |
| Fats Waller and His Rhythm |  | 1936-08-01 | Wikipedia: Until the Real Thing Comes Along (cites DAHR Victor BS-102402) https://en.wikipedia.org/wiki/Until_the_Real_Thing_Comes_Along | Victor |  |  | Swing |
| Ella Fitzgerald and Ellis Larkins | Ella Fitzgerald vc, Ellis Larkins p | 1954-03-29 / 03-30 | Wikipedia: Songs in a Mellow Mood https://en.wikipedia.org/wiki/Songs_in_a_Mellow_Mood | *Songs in a Mellow Mood* (Decca, 1954) | same | 2:58 | Vocal jazz duo |
| Frankie Laine and Buck Clayton | Buck Clayton tp, Sir Charles Thompson p, Budd Johnson ts, Urbie Green tb | 1955-10-24 / 10-25 | Wikipedia: Jazz Spectacular https://en.wikipedia.org/wiki/Jazz_Spectacular | *Jazz Spectacular* (Columbia, 1956) | same |  | Vocal / mainstream |
| Dexter Gordon | Dexter Gordon ts, Sonny Clark p, Butch Warren b, Billy Higgins d | 1962-08-29, Van Gelder Studio | Wikipedia: A Swingin’ Affair https://en.wikipedia.org/wiki/A_Swingin%27_Affair | *A Swingin’ Affair* (Blue Note, 1962) | same | 6:49 | Hard bop |
| Carmen McRae |  | released 1956; session date not found | Wikipedia: Blue Moon (Carmen McRae album) | *Blue Moon* (Decca, 1956) | same | 3:23 | Vocal jazz |
| Sonny Stitt with Gene Ammons Band |  | 1949–52; session date not found | JazzStandards.com listing |  | *Stitt’s Bits* |  | Bebop |
| Sonny Criss |  | session date not found | JazzStandards.com listing: *Complete Imperial Sessions* |  |  |  | West Coast / bop |

Dated candidates: 5 (fewer than 8: the other versions had no dated page).

### 318. The More I See You
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Harry James (Buddy Di Vito) (**first**, see Per-song findings) |  | 1945-01 | allsolos.com https://www.allsolos.com/tune/124/the-more-i-see-you; DAHR for the same session | Columbia |  |  | Big band |
| Dick Haymes |  | 1945-01-21, Los Angeles | DAHR Decca matrix L 3720 https://adp.library.ucsb.edu/index.php/matrix/refer/2000270143 | Decca |  |  | Vocal pop |
| Chet Baker | Chet Baker tp/vc, Kenny Drew p | 1958 (sources disagree on month: August or September) | Wikipedia; allsolos.com (year only) | *Chet Baker Sings: It Could Happen to You* (Riverside, 1958) | same |  | Cool vocal |
| Bobby Darin | Richard Behrke p, Al Hendrickson g, Joe Mondragon b, Larry Bunker d, Ronnie Zito d, Torrie Zito arr/cond. | 1961-03-21 / 03-23 | Wikipedia: Love Swings https://en.wikipedia.org/wiki/Love_Swings | *Love Swings* (Atco, 1961) | same | 1:44 | Vocal swing |
| Ella Fitzgerald and Jimmy Jones Trio | Ella Fitzgerald vc, Jimmy Jones p, Jim Hughart b, Grady Tate d | 1966-06-26 / 07-29 (festival dates; per-track date not given), Juan-les-Pins | Wikipedia: Ella and Duke at the Cote D’Azur https://en.wikipedia.org/wiki/Ella_and_Duke_at_the_Cote_D%27Azur | *Ella and Duke at the Cote d’Azur* (Verve, 1967) | same | 3:56 | Vocal jazz, live |
| Ramsey Lewis Trio |  | 1960–67; session date not found | JazzStandards.com listing |  | *In Person 1960–1967* |  | Soul jazz |
| Nancy Wilson |  | session date not found | JazzStandards.com listing |  |  |  | Vocal jazz |

Dated candidates: 5 (fewer than 8: the Lewis and Wilson versions had no dated page).

### 319. I’m a Fool to Want You
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Frank Sinatra (**first**) | Axel Stordahl arr., Ray Charles Singers | 1951-03-27, New York | Wikipedia https://en.wikipedia.org/wiki/I%27m_a_Fool_to_Want_You | Columbia 39425 | Columbia-years compilations | 3:15 | Vocal pop |
| Frank Sinatra (Gordon Jenkins) | Gordon Jenkins arr/cond. | 1957-05-01, Capitol Tower, Hollywood | Wikipedia (same page) | *Where Are You?* (Capitol, 1957) | same |  | Vocal jazz |
| Billie Holiday | Ray Ellis cond., Claus Ogerman arr., Mal Waldron p, Barry Galbraith g, Milt Hinton b, Osie Johnson d, Billy Butterfield tp, J. J. Johnson tb, strings | 1958-02-19 / 02-21, Columbia 30th Street Studio, New York | Wikipedia: Lady in Satin https://en.wikipedia.org/wiki/Lady_in_Satin | *Lady in Satin* (Columbia, 1958) | same | 3:23 | Vocal jazz |
| Donald Byrd | Donald Byrd tp, Herbie Hancock p, Butch Warren b, Billy Higgins d (Pepper Adams on the album, flagged “citation needed” for this track) | 1961-09-21, Van Gelder Studio | Wikipedia: Royal Flush (album) https://en.wikipedia.org/wiki/Royal_Flush_(album) | *Royal Flush* (Blue Note, 1962) | same | 6:15 | Hard bop |
| Roy Hargrove | Roy Hargrove tp, Sherman Irby as, Larry Willis p, Gerald Cannon b, Willie Jones III d, Monterey Jazz Festival Chamber Orchestra | 1999-10-04 / 10-10, Red Barn Studio, Big Sur | Wikipedia: Moment to Moment (Roy Hargrove album) https://en.wikipedia.org/wiki/Moment_to_Moment_(Roy_Hargrove_album) | *Moment to Moment* (Verve, 1999) | same | 5:51 | Contemporary jazz with strings |
| Ketty Lester |  | late 1961 / 1962; session date not found | Wikipedia |  | *Love Letters* |  | Pop / R&B vocal |
| Dexter Gordon |  | session date not found | JazzStandards.com listing: *Ballads* | *Ballads* |  |  | Hard bop |

Dated candidates: 5 (fewer than 8: Gordon had no dated page, and Wikipedia describes only Sinatra and Holiday in detail).

### 320. Strike Up the Band
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Frank Crumit (**earliest found**) |  | 1927-10-25 (partly confirmed) | SecondHandSongs snippet, unverified | Victor |  | 2:45–3:15 | Vocal / dance band |
| Red Nichols and His “Strike Up the Band” Orchestra |  | 1930-01-17 | Wikipedia https://en.wikipedia.org/wiki/Strike_Up_the_Band_(song) | Brunswick | | 3:00 | Dixieland / hot dance |
| Victor Arden–Phil Ohman Orchestra |  | 1930-01-31 (search snippet) | search result (Victor BVE-58640) | Victor |  |  | Dance band |
| Stan Getz and Chet Baker |  | 1953-06-16, The Haig, Los Angeles (live; snippet) | search result (Wikipedia-style listing; not fetched) |  |  |  | Cool, live |
| Tony Bennett with Count Basie | Ralph Sharon arr. | 1959-01-05 | Bloggin’ Tony Bennett discography https://discography.bloggingtonybennett.com/song/strike-up-the-band/ | *Basie Swings, Bennett Sings* (Roulette, 1959) | same |  | Vocal / big band |
| Ella Fitzgerald | Nelson Riddle arr/cond. | 1959-01 / 03 / 07 (per-track date not given), Capitol Studio A, Hollywood | Wikipedia: Ella Fitzgerald Sings the George and Ira Gershwin Songbook https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_the_George_and_Ira_Gershwin_Songbook | *Ella Fitzgerald Sings the George and Ira Gershwin Song Book* (Verve, 1959) | same | 2:33 | Vocal jazz |
| Lucky Thompson |  | 1960-10-14 (snippet) | search result (*Lucky Sessions* listing) |  | *Lucky Sessions* |  | Swing / hard bop |
| Stanley Turrentine and the Three Sounds |  | session date not found | JazzStandards.com listing | Blue Note | *The Complete Blue Hour Sessions* |  | Soul jazz |
| Sonny Stitt |  | session date not found | JazzStandards.com listing |  |  |  | Hard bop |

Dated candidates: 7 (fewer than 8: four of the seven dates are search snippets or unverified; Turrentine and Stitt had no dated page).

## Spotify matching

Done 2026-11-12 with `tracks:search`. The search stopped with **RATE LIMITED (QUOTA_EXCEEDED)** (Spotify asked to wait about 17.5 h, until 2026-11-13 12:55) after 33 of 113 query lines (through `kps--henderson`). Tunes #301–#305 and the Morton version of #306 are matched; everything else keeps its `// TODO pending Spotify match`. The 80 unrun lines plus 14 extra lines (candidates with only a recording year or an original release date, added under the later brief rules; not yet checked against sources) are in `/tmp/claude-1000/-home-bart-Projects-Swingster/41e1c6f3-3c01-49cb-b21a-d9e7e49b7d3c/scratchpad/match/301-320/remaining.txt`. They start at `kps--miller` and cover #306 (rest) to #320.

- **301 Con Alma** (7): Gillespie *Afro* (5:05, first recording, year 1954 only), Wes Montgomery *Bumpin’* (3:25), Oscar Peterson *Jazz Soul* (6:55), Jazztet *Big City Sounds* (5:00), Getz *Sweet Rain* (8:05), McPherson *Con Alma!* (5:31), Burrell *Ode to 52nd Street* (3:29). Left out: McDuff (no search hit). Sonny Stitt has not been searched (release year only).
- **302 Always** (2): Eckstine/Vaughan *Sing the Best of Irving Berlin* (2:37), Ella *Irving Berlin Song Book* (3:08). Left out: Paul Ash (no hit; the first recording is not on Spotify), Kaplan’s Melodists (only an undated 1923 “Collection”), Henry Burr (hits are compilations; session date source not readable), Nick Lucas (Spotify has a track marked “Recorded February, 1926” but the issued Lucas side is DAHR 1926-02-14 and no readable page ties the track to it). First-recording check: the Nick Lucas 1926-02-06 DAHR entry (matrix E17846-E17849) has takes of status “Unknown”; the version issued on Brunswick 3088 is dated 1926-02-14, after Paul Ash. Kaplan’s (1926-02-08) not confirmed as issued. Paul Ash stays.
- **303 I Never Knew** (2): McLean *Makin’ the Changes* (2:57, 1957 year only), Hawkins *Hawk Eyes* (5:43). Left out: Radio Franks (hit is a different 1928 Wright and Bessinger track), Roger Wolfe Kahn (only compilations with doubtful release dates).
- **304 I’ve Grown Accustomed to Her Face** (5): Manne (3:23, first), Eckstine *No Cover, No Minimum* (2:26), Cole (2:47), Desmond *Easy Living* (4:15), Tyner *Time for Tyner* (4:26, 2005 reissue of the original album).
- **305 The Christmas Song** (2): Tormé *My Kind of Music* (2:47), Krall *Christmas Songs* (4:23). Left out: Cole Trio 1946 and Cole 1953/1961 (Spotify offers several near-identical 3:10–3:14 Cole tracks on compilations and the Expanded Edition, and nothing separates the June 1946, August 1946 and 1961 versions), Bing Crosby 1947 and Ella (no hit).
- **306 King Porter Stomp** (1): Morton (Classics *1923/24*, 2:36, first). Henderson 1928 left out: the Spotify tracks are 2:51–2:57 and none is tied to the 1928 Columbia session rather than the 1933 remake.
- **308 Jeepers Creepers: first recording changed** from Paul Whiteman (1938-12-08) to Ethel Waters with the Edward Mallory Orchestra, 1938-11-09 (DAHR Victor matrix BS-028390, issued on Bluebird B-10025 with “They say”; seen in a search-result listing, the DAHR page returns 403). Larry Clinton (Victor 26108, 1938-11-11) and Whiteman follow. Still `earliest-known`. Not yet searched on Spotify.
- **311 Secret Love**: Gogi Grant (July 1953) has no exact date; Doris Day stays.

### Resumed 2026-11-13

The remaining 94 query lines (80 left over plus 14 year-only or release-only candidates) were run in one search call after the quota pause; none was left unrun. Before writing, the 14 extra candidates were checked against sources: Duets (Gillespie with Stitt, 1957-12-11, Wikipedia: Duets (Dizzy Gillespie album)), Personal Appearance (Stitt, 1957-05-12, Wikipedia), Rollins Plays for Bird (1956-10-05, Wikipedia; Dorham not on this track), There Comes a Time (Gil Evans, “King Porter Stomp” track 1 = 1975-04-11, Wikipedia), Mr. Jelly Lord (Marsalis, January 12–13, 1999, Wikipedia), Carmen McRae “You Took Advantage of Me” (DAHR Decca matrix 88151, 1955-06-16, snippet; By Special Request, not a 1956 session), Carmen McRae “Until the Real Thing Comes Along” (DAHR Decca matrix 89655, 1956-03-29, Jimmy Mundy Orchestra, snippet; Blue Moon, Decca DL-8347), Jimmy Scott *The Source* (jazzdisco Atlantic 1969: 1969-03-03, matrix 16463), Jimmy Smith (the tune is on *The Incredible Jimmy Smith at the Organ*, BLP 1525, recorded 1956-06-18 per Wikipedia, not a 1957 “At the Organ” volume), Turrentine “Strike Up the Band” (1960-06-29, Blue Hour Complete Sessions, Wikipedia: Blue Hour), Diana Ross (recorded 1972, Wikipedia: Lady Sings the Blues (soundtrack)), Oscar Peterson *Plays My Fair Lady* (no session date: Wikipedia stub gives the 1958 release only; sellers disagree between Nov 18 and Nov 20–21, 1958, so it uses the release year with `dateIsRelease`). Pat Williams (Shades of Today) found nothing on Spotify; Poncho Sanchez was left out (the album, *La Familia*, is dated 1988 or 1989 by different sources and no session date was found). Extra dates found while checking: Coltrane “I Wish I Knew” 1962-11-13 (jazzdisco), Dick Haymes “Love Letters” DAHR URL (matrix L 3743), Andy Kirk DAHR URL (matrix 60972), Louis Armstrong “Jeepers Creepers” DAHR matrix 64907 (1939-01-18), Whiteman Decca matrix 64793 (coupling 64792 dated 1938-12-08), Getz/Baker at the Haig in June 1953 (Wikipedia: West Coast Live gives June 12; Fresh Sound says June 16, so only the month is used).

- **301 Con Alma** (+1 = 8): Gillespie with Stitt, *Duets* (Remastered, 9:27).
- **303 I Never Knew** (+1 = 3): Stitt, *Personal Appearance* (4:24).
- **304 I’ve Grown Accustomed to Her Face** (+2 = 7): Rollins (*Tenor Madness* compilation, 4:51; Wikipedia length 4:52; credited “Sonny Rollins Quartet”, matching the track’s line-up), Oscar Peterson *Plays My Fair Lady* (6:37, release year only).
- **306 King Porter Stomp** (+4 = 5): Goodman *The Birth of Swing* (RCA, 3:11), Glenn Miller *RCA Original Masters* (3:29), Gil Evans *There Comes a Time* (3:53), Marsalis *Mr. Jelly Lord* (3:09). Left out: Harry James (only budget compilations, 2:29–3:07, could be a later remake), Henderson (see above), Pat Williams (no hit).
- **307 My Shining Hour** (5): Glen Gray (compilation *Smoke Rings*, 2:54; all hits 2:54–3:03, consistent with the Decca side; first recording), Coltrane *Coltrane Jazz* (4:48), Ella *Harold Arlen Song Book* (4:01; sessions Aug 1960–1961 with no per-track date, so the 1961 release year with `dateIsRelease`), Turrentine *Dearly Beloved* (6:54), Flanagan (5:15). Left out: André Previn (2:48 tracks on compilations could be any 1940s side; the 1961 LP is a remake), June Christy (only the 1954 *Something Cool* version, 1:49; *Impromptu* not found).
- **308 Jeepers Creepers** (4): Ethel Waters (*1938-1939: Push Out*, Jazz Archives, 2:49; first recording), Larry Clinton with Ford Leary (*All the Hits and More 1937-48*, 2:23), Whiteman’s Swing Wing (*Hooray for Spinach*, 2:20), Armstrong (*Highlights from His Decca Years*, 2:45; the 4:39 tracks are the 1960s remake).
- **309 Love Letters** (5): Haymes (*The Voice of Perfection*, 2:43; all hits 2:43–2:47; first recording), Cole (*The World of Nat King Cole*, 2:45; *Love Is the Thing* not found), Ketty Lester *Love Letters* (2:41), Rollins *The Standard Sonny Rollins* (3:26), Krall *The Look of Love* (4:55). Left out: Victor Young (hits are a “1945 Film Score” track, possibly the soundtrack, not the Decca side).
- **310 You Took Advantage of Me** (7): Whiteman/Crosby/Bix (*The Indispensable Bix Beiderbecke*, 2:51; first recording), Carmen McRae (*Priceless Jazz 17*, GRP, 2:37), Ella *Rodgers and Hart Song Book* (3:28), Holiday (*Billie Holiday with Ray Ellis*, 3:11), Byrd *Solo Flight* (3:21), Ella & Pass (3:36), Jarrett *My Foolish Heart* (8:54).
- **311 Secret Love** (5): Doris Day (*Golden Girl: The Columbia Recordings*, 3:38; first recording), Jamal *Ahmad’s Blues* (3:51), Basie *Dance Along with Basie* (3:17), Blakey *Buttercorn Lady* (9:10), Dexter Gordon (*The Complete Prestige Recordings*, 14:33, matching Blues à la Suisse’s 14:31). Left out: Gogi Grant (only a 1955–61 collection; no date), Bing Crosby (2:27 tracks on compilations, provenance unclear).
- **312 I Wish I Knew** (4): Harry James (*Complete Jazz Series*, track titled “01-22-45”, 3:24), Jamal (3:45), Coltrane *Ballads* (4:50), Jimmy Scott *The Source* (4:24). Left out: Dick Haymes (first recording; hits split into 3:04–3:06, 3:10–3:11 and 1:58 versions, so the Decca side cannot be told apart), Motian and Harper Brothers (no hit).
- **313 Well You Needn’t** (6): Monk *Genius of Modern Music Vol. 1* (2:57, master, first recording), Miles *Volume 2* (5:22), Jimmy Smith (*At the Organ*, 2005 RVG reissue of BLP 1525, 6:23), Miles Quintet *Steamin’* (6:19), Monk *Monk’s Music* (11:22), Adderley *The Quintet Plus* (6:25). Left out: Poncho Sanchez (no sourced date).
- **314 Soft Winds** (4): Goodman Sextet (*Saga Jazz: Goodman Days*, 2:25; four compilations agree on 2:25–2:30; first recording, date from musicfactsdb/MusicBrainz snippets), Blakey *Cafe Bohemia Vol. 1* RVG (12:34), Herb Ellis *Nothing but the Blues* (6:06; Wikipedia lists 4:45 for the LP track, but album and line-up match), Ashby (*The Jazz Harpist*, track labelled “Soft Winds, 1961”, 3:01).
- **315 This Is Always** (3): Earl Coleman with the Parker Quartet (*This Is Always* compilation, 3:13; an “alternative version” at 3:09 is also there), Chet Baker *This Is Always* (9:14), Lovano *Universal Language* (5:19). Left out: Bobby Byrne (no hit; the first recording is not on Spotify), Harry James (no sourced session date: a track titled “05-22-46” conflicts with the July 1946 snippet), Etta Jones *Sugar* (no hit).
- **316 Good Morning Heartache** (5): Holiday (*The Decca Singles Vol. 1*, 3:08; first recording; the 3:28 track is a later Verve remake), Etta Jones *From the Heart* (2:31), Diana Ross *Lady Sings the Blues* (2:21), Crawford *Wildflower* (6:07), Tyner *Infinity* (5:26).
- **317 Until the Real Thing Comes Along** (6): Andy Kirk (*Complete Jazz Series*, track titled “04-02-36”, 3:01; first recording — the same set also has a “03-11-36” take, matrix 60887, whose issue status is unknown), Fats Waller (*Ain’t Misbehavin’*, 3:27), Ella & Larkins *Songs in a Mellow Mood* (2:56), Laine & Clayton *Jazz Spectacular* (4:20), Carmen McRae *Blue Moon* (3:20), Dexter Gordon *A Swingin’ Affair* (6:49).
- **318 The More I See You** (4): Harry James (*Complete Jazz Series*, track titled “01-03-45”, 3:18; first recording, month only), Chet Baker (OJC remaster, 3:06; year only), Darin *Love Swings* (1:44), Ella at the Côte d’Azur (Verve complete set, track labelled 7/28/1966, 4:00; year only, since Wikipedia gives only the festival span). Left out: Dick Haymes (one hit is the 1955 Capitol remake *Rain or Shine*; the other compilations cannot be tied to the 1945 Decca side).
- **319 I’m a Fool to Want You** (5): Sinatra 1951 (*The Essential Frank Sinatra*, 2:55; the only other Sinatra length is the 4:51 1957 remake; first recording), Sinatra 1957 *Where Are You?* (4:51), Holiday *Lady in Satin* (3:25), Byrd *Royal Flush* (6:12), Hargrove *Moment to Moment* (5:49).
- **320 Strike Up the Band** (5): Red Nichols (*Red Nichols 1929-1930*, credited to his “Strike Up the Band” Orchestra, 2:44; the 1959 *Meet the Five Pennies* track is a remake), Getz/Baker at the Haig (*West Coast Live*, 5:07), Bennett/Basie (1:34), Ella *Gershwin Song Book* (2:38), Turrentine with the Three Sounds (*Complete Blue Hour Sessions*, 5:26). Left out: Frank Crumit (no hit; first recording not on Spotify), Arden–Ohman (no hit), Lucky Thompson (two different-length tracks on unrelated albums; *Lucky Sessions* not found).
