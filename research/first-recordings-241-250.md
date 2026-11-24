# Research notes: first recordings and recording dates (#241–#250)

How Swingster decided, for each tune in this batch, which recording was the **first** and which dates
go in [`src/data/songs-241-250.ts`](../src/data/songs-241-250.ts). Written in November 2026.

**Status:** Spotify matching done on 2026-11-13 (see [Spotify matching](#spotify-matching)). The original note follows: every song was fully written, but its
`recordings` list was empty and marked `// TODO pending Spotify match`. The candidate versions are in
[Pending Spotify match](#pending-spotify-match).

## Method

| Source | Used for | Notes |
|---|---|---|
| JazzStandards.com page text (local dumps) | Song history, facts, "Jazz History Notes" recordings | Rarely gives session dates. |
| ClassicJazzStandards.com (CJS) | Dated lists | Only **Begin the Beguine** has a page; the other nine slugs returned 404 and are not in the CJS index. |
| Wikipedia song / album articles | First recordings, album session dates | Mostly years only. |
| UCSB DAHR (via search snippets) | 78-rpm matrix dates | Used for Fields, Selvin, Krueger, Moten, Astaire, Shaw. |
| jazzdisco.org (via search snippets) | Verve session dates | |

- `documented`: a source explicitly says it was the first recording. `earliest-known`: earliest dated one found.
- Dates are **session** dates, never reissue or Spotify release dates. Where only a year is known, only the year is given.

Extended research (November 2026): Wikipedia album and song articles (per-track lengths, session dates, personnel), jazzdisco.org (Verve 1954 and 1959, Kenny Burrell discography), billieholiday.be, dippermouth.blogspot.com (Armstrong), musicfactsdb.com, Radio Swiss Jazz, and search-result snippets (marked "snippet" in the rows: DAHR matrices for Vallee and McKinney's, Dorough, Dorham, Ella Rodgers & Hart, Chet Baker, Brubeck, Stockholm 1960, Plugged Nickel, Cookery, Face to Face). UCSB DAHR pages answered 403 and AllMusic answered 403, so DAHR dates come only from snippets. A few guessed Wikipedia addresses returned 404 and were replaced by search. Wikipedia never answered 429. Where JazzStandards.com gave only an album year, the row says "released YYYY" only when a source shows the album is the original issue (Tormé, Rushing, Reeves, Horn, Whiting, Kisor, Bartz); otherwise it says "date unconfirmed". Conflicts are noted in the rows (Spivak 1946/1947; Benny Carter sidemen; Goodman 1937/1938; Bud Shank catalog and sidemen; Plugged Nickel set date). No page asked for any action.

## Per-song findings

### 241. We'll Be Together Again — `earliest-known`
- **Earliest:** the Pied Pipers, **1945** (Capitol 207; a web page puts the session around March 1945, not verified). JazzStandards.com: Fischer and Laine recorded it in 1945 but the Pipers' version was *released* first. Wikipedia instead says Carl Fischer's wife Terry Fischer was first to release it, then the Pipers. Neither gives a date for Terry Fischer. Release order is not recording order, so `earliest-known`.
- Frankie Laine's own 1945 version: undated.

### 242. Old Devil Moon — `earliest-known`
- **Earliest:** Charlie Spivak and His Orchestra with Margaret Manning. Wikipedia: 1946 (cited to a YouTube upload and 45cat); "Songs with Earlier Histories": 1947. **Year disagreement unresolved**; no DAHR entry found. `1947` used (the show opened January 10, 1947). Worth a second look.
- Margaret Whiting (No. 11) and Gene Krupa/Carolyn Grey (No. 21) charted in 1947; no session dates found.

### 243. You're Driving Me Crazy — `earliest-known`
- **Update 2026-11-13:** DAHR snippets date Lombardo's W150944 to 1930-11-11, a day after Vallée's 1930-11-10, so `firstRecording` is now Rudy Vallée. Details under [Spotify matching](#spotify-matching).
- **Earliest:** Guy Lombardo and His Royal Canadians (Carmen Lombardo, vocal), **1930** (Columbia W150944). JazzStandards.com: Lombardo "introduced" it. Wikipedia: Lee Morse, Rudy Vallée (Victor BVE-64351) and Lombardo all recorded it in 1930; no dates. No source says who was first.
- Extended research: DAHR (snippet) dates Rudy Vallee's Victor BVE-64351 to **1930-11-10** (New York) and McKinney's Cotton Pickers (BVE-64056) to 1930-12-17. Lombardo's matrix W150944 has no confirmed day (the adjacent matrix is 1930-11-11), so Vallee may be earlier than Lombardo; not confirmed, catalog unchanged.
- Dated: Louis Armstrong **1930-12-23**, Los Angeles (a blog, not checked against DAHR); Django Reinhardt **1937-04-21** (Wikipedia).

### 244. That Old Feeling — `earliest-known`
- **Earliest dated:** Shep Fields and His Rippling Rhythm Orchestra (Bobby Goday), **1937-07-02**, Victor BS-011071, issued Bluebird B-7066 (DAHR, release 1937-07-21). The film (Vogues of 1938, Virginia Verrill) is undated and a soundtrack.
- Adelaide Hall with Fats Waller **1938-08-28** (HMV OEA6391, per Wikipedia).

### 245. I Cried for You — `earliest-known`
- **Earliest dated:** Benny Krueger and His Orchestra, **1923-05-29**, New York, Brunswick matrix 10772 / Brunswick 2453 (DAHR). Wikipedia's table marks an undated 1923 Abe Lyman record as "first recording" and JazzStandards.com says Lyman introduced the song, but Lyman's Brunswick sessions began that summer. Also DAHR: the Collegians (Victor) 1923-06-05 (composer credit shown as Lyman).
- Bing Crosby **1938-12-12** (Wikipedia).

### 246. My Heart Stood Still — `earliest-known`
- **Earliest dated:** Ben Selvin as the Broadway Nitelites (Franklyn Baur), **1927-11-07**, Columbia W144960, issued 1187-D (DAHR). Wikipedia also lists 1927 records by Jessie Matthews (disputed: found only a Brunswick claim, no HMV) and the Hamilton Sisters and Fordyce (HMV, London) with no dates; one of these could be earlier (the London revue opened May 19, 1927).
- Artie Shaw **1939-01-17**, Victor BS-031492 / Bluebird B-10125 (DAHR).

### 247. Begin the Beguine — `earliest-known`
- **Earliest:** Xavier Cugat and His Waldorf Astoria Orchestra (Don Reid), **1935-09-05** (CJS: "does not explicitly identify the first recording"). Jubilee opened October 12, 1935.
- CJS dates: Artie Shaw 1938-07-24; Mildred Bailey 1939-01-18; Art Tatum 1940-04-11; Eddie Heywood 1944-12-06; Stan Kenton 1945-11-27; Sinatra 1946-02-24; Charlie Parker 1952-01-23; Ella 1956-02-08.

### 248. All Blues — `earliest-known`
- **Earliest:** Miles Davis sextet, **1959-04-22** (Wikipedia; JazzStandards.com). The tune was written for that session; no source says "first recording" in so many words. Location not given by the sources I read.

### 249. Moten Swing — `earliest-known`
- **Earliest:** Bennie Moten's Kansas City Orchestra, **1932-12-13**, Camden NJ, Victor BS-74847 (DAHR; Wikipedia agrees). A 45worlds page gives a different matrix number (74846); date not in dispute.
- Authorship: Wikipedia notes Count Basie claimed it with Eddie Durham.

### 250. I'm Old Fashioned — `documented`
- **First:** Fred Astaire with John Scott Trotter, **1942-07-26**, Los Angeles, Decca L 3138 / 18490 (DAHR; Wikipedia says "first recording"; JazzStandards.com: "Astaire was the first to record").

## Pending Spotify match

"Partial" = date or personnel could not be fully confirmed. Style tags from the brief's list.

### 241. We'll Be Together Again
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **The Pied Pipers (earliest known)** | | 1945 (partial) | JazzStandards.com, Wikipedia | Capitol 207 | | ~3:00 | Vocal jazz / swing |
| Benny Carter Quintet | Benny Carter (as), Oscar Peterson (p), Herb Ellis (g), Ray Brown (b), Bobby White (d) (jazzdisco; a Flatfive listing names different sidemen, Teddy Wilson, George Duvivier, Jo Jones: personnel conflict, date agrees) | 1954-11-12, Los Angeles | jazzdisco.org https://jazzdisco.org/verve-records/discography-1954 (Flatfive https://flatfivejazzdb.com/album/benny-carter-345-the-verve-small-group-sessions/ agrees on date) | Clef MGC-742 | 3, 4, 5: The Verve Small Group Sessions (track 19, ~4:00 per Lyreka/Hoopla listings) | ~4:00 | Swing |
| Stan Getz Quintet | Bob Brookmeyer (vtb), Stan Getz (ts), John Williams (p), Bill Anthony (b), Frank Isola (d) | 1954-11-09, Los Angeles | jazzdisco.org https://jazzdisco.org/verve-records/discography-1954 | Norgran MGN-2000-2 / EPN-2001 (Stan Getz at the Shrine, 1955, per jazzdisco) | album on Spotify not checked | | Cool |
| Billie Holiday | not named in source | 1956-08-18, Los Angeles (Radio Recorders; matrix YBC2929-4) | billieholiday.be https://billieholiday.be/song/0284_we'll_be_together_again.html | Verve MGV 8329 (All or Nothing at All) | All or Nothing at All | 4:26 | Vocal jazz |
| Frank Sinatra | Nelson Riddle (arr) | Oct 1955-Jan 1956 (album span; track date not found) | Wikipedia https://en.wikipedia.org/wiki/Songs_for_Swingin%27_Lovers! | Songs for Swingin' Lovers! (Capitol, released 1956-03-05) | Songs for Swingin' Lovers! | 4:26 | Vocal jazz |
| Louis Armstrong with Russell Garcia | Russell Garcia orchestra, Paul Smith (p), Alvin Stoller (d) | 1957-08-14, Los Angeles | dippermouth blog https://dippermouth.blogspot.com/2007/07/well-be-together-again.html | Verve LP I've Got the World on a String | I've Got the World on a String / Louis Under the Stars (CD) | | Vocal jazz |
| Anita O'Day | Oscar Peterson (p), Herb Ellis (g), Ray Brown (b), John Poole (d), Milt Holland (d) | 1957-01, Chicago | Wikipedia https://en.wikipedia.org/wiki/Anita_Sings_the_Most | Anita Sings the Most (Verve, April 1958) | Anita Sings the Most | 3:41 | Vocal jazz |
| Ella Fitzgerald | Frank DeVol (arr, cond), Stan Getz (ts) | 1957-10-15 (tracks 1-11 of the album), Capitol Studios, Hollywood | Wikipedia https://en.wikipedia.org/wiki/Like_Someone_in_Love_(Ella_Fitzgerald_album) | Like Someone in Love (Verve, 1957) | Ella Fitzgerald: Like Someone in Love | 3:18 | Vocal jazz |
| McCoy Tyner Trio | McCoy Tyner (p), Steve Davis (b), Lex Humphries (d) | 1963-03-04, Van Gelder Studio, Englewood Cliffs | Wikipedia https://en.wikipedia.org/wiki/Nights_of_Ballads_%26_Blues | Nights of Ballads & Blues (Impulse!, July 1963) | Nights of Ballads & Blues | 3:40 | Post-bop piano trio |
| Tony Bennett and Bill Evans | Tony Bennett (voc), Bill Evans (p) | 1975-06-10 to 13, Fantasy Studios, Berkeley | Wikipedia https://en.wikipedia.org/wiki/The_Tony_Bennett/Bill_Evans_Album | The Tony Bennett/Bill Evans Album (Fantasy, July 1975) | The Tony Bennett / Bill Evans Album | 4:38 | Vocal jazz |
| Lena Horne | Frank Owens (p, arr), Toots Thielemans (harmonica), Houston Person (ts), others (album personnel list is not per track) | 1993-09 to 1993-10 (album span) | Wikipedia https://en.wikipedia.org/wiki/We%27ll_Be_Together_Again_(album) | We'll Be Together Again (Blue Note, 1994-05-17), track 6 | We'll Be Together Again | | Vocal jazz |
| Ruby Braff Quartet | Ruby Braff (cnt), Dick Hyman (p), Howard Alden (g), Jake Hanna (d) | 2001-09-12 | Radio Swiss Jazz https://www.radioswissjazz.ch/en/music-database/title/102747b325efd1b91a97ca542f42e1f6a3f86 | Watch What Happens... (Arbors, 2002) | Watch What Happens | | Mainstream / swing |
| Dianne Reeves | | released 2003 | Wikipedia https://en.wikipedia.org/wiki/We%27ll_Be_Together_Again | A Little Moonlight (original issue, 2003) | A Little Moonlight | | Contemporary |
| Ben Webster with strings | Ralph Burns orchestra | date unconfirmed (jazzdisco's 1954 Verve page lists no "We'll Be Together Again" at Webster's 1954 sessions of Mar 30, May 28, Dec 15) | jazzdisco.org https://jazzdisco.org/verve-records/discography-1954 | Music for Loving | Music for Loving | | Swing / ballad |

Notes: Charlie Ventura / Mary Ann McCall recorded it 1954-08-16 (NYC) but it was not issued (jazzdisco); not a candidate. Dated candidates above: 12 (Webster row excluded).

### 242. Old Devil Moon
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Charlie Spivak (earliest known)** | Margaret Manning (voc) | 1947 or 1946 (sources conflict; agreed part: mid-1940s, not settled) | Wikipedia, Songs with Earlier Histories | Victor | | ~3:00 | Dance band |
| Margaret Whiting | | date unconfirmed (1947 chart year only) | JazzStandards.com | single | | | Vocal pop/jazz |
| Gene Krupa | Carolyn Grey (voc) | date unconfirmed (1947 chart year only) | JazzStandards.com | single | | | Swing |
| Miles Davis Quartet | Miles Davis (tp), Horace Silver (p), Percy Heath (b), Art Blakey (d) (pianist per Wikipedia track-by-track statement; bass/drums from earlier notes) | 1954-03-15, Beltone Studios NYC (Blue Haze sessions: 1953-05-19, 1954-03-15, 1954-04-03) | Wikipedia https://en.wikipedia.org/wiki/Blue_Haze (and earlier Miles '54 / jazzdisco snippet) | Blue Haze (Prestige PRLP 7054, 1956); earlier on 10" PRLP 161 | Blue Haze | 3:24 | Hard bop / cool |
| Bob Dorough | Dorough quintet (personnel not read) | 1956-10, New York (snippet: AllMusic, bsnpubs Bethlehem discography, jazzdisco 1956 index all give October 1956, no day) | search snippet https://www.bsnpubs.com/king/bethlehem/bethlehem10.html ; https://www.jazzdisco.org/bethlehem-records/discography-1956/session-index | Devil May Care (Bethlehem BCP-11, issued 1957 per bsnpubs) | Devil May Care | | Vocal jazz / bop |
| Frank Sinatra | Nelson Riddle (arr) | Oct 1955-Jan 1956 (album span; track date not found) | Wikipedia https://en.wikipedia.org/wiki/Songs_for_Swingin%27_Lovers! | Songs for Swingin' Lovers! (Capitol, 1956-03-05) | Songs for Swingin' Lovers! | 3:56 | Vocal jazz |
| Anita O'Day | Oscar Peterson (p), Herb Ellis (g), Ray Brown (b), John Poole (d), Milt Holland (d) | 1957-01, Chicago | Wikipedia https://en.wikipedia.org/wiki/Anita_Sings_the_Most | Anita Sings the Most (Verve, April 1958) | Anita Sings the Most | 2:54 | Vocal jazz |
| Sonny Rollins | Wilbur Ware (b), Elvin Jones (d) (evening set; the afternoon set used Donald Bailey, Pete LaRoca) | 1957-11-03, Village Vanguard | Wikipedia https://en.wikipedia.org/wiki/A_Night_at_the_Village_Vanguard | A Night at the Village Vanguard (Blue Note BLP 1581, 1958), opening track | A Night at the Village Vanguard | 8:19 | Hard bop |
| Mel Tormé | Marty Paich (arr, p), Art Pepper (as), Bill Perkins (ts), Al Porcino (tp), Frank Rosolino (tb), Joe Mondragon (b), Mel Lewis (d) | released 1960 (session date not found; Wikipedia gives year only) | Wikipedia https://en.wikipedia.org/wiki/Mel_Torm%C3%A9_Swings_Shubert_Alley | Mel Tormé Swings Shubert Alley (Verve, 1960) | Mel Tormé Swings Shubert Alley | 2:46 | Vocal jazz / West Coast |
| McCoy Tyner Trio | McCoy Tyner (p), Henry Grimes (b), Roy Haynes (d) | 1962-11-14, Van Gelder Studio, Englewood Cliffs | Wikipedia https://en.wikipedia.org/wiki/Reaching_Fourth | Reaching Fourth (Impulse! A-33, Feb 1963) | Reaching Fourth | 7:27 | Post-bop piano trio |
| Ahmad Jamal Trio | Ahmad Jamal (p), Israel Crosby (b), Vernel Fournier (d) | date unconfirmed (album "mainly recorded 1958" at the Spotlite Club, Washington; track not matched to an original LP) | Wikipedia https://en.wikipedia.org/wiki/Poinciana_(Ahmad_Jamal_album) | Poinciana (Argo, 1963, a compilation: most tracks first on Portfolio of Ahmad Jamal, 1959) | Poinciana | 3:50 | Piano trio |
| Milt Jackson with Hubert Laws | Milt Jackson (vib), Hubert Laws (fl), Cedar Walton (p), Ron Carter (b), Steve Gadd (d) | 1973-12, Van Gelder Studio, Englewood Cliffs (the four tracks other than "S.K.J."; per-track day not given) | Wikipedia https://en.wikipedia.org/wiki/Goodbye_(Milt_Jackson_album) | Goodbye (CTI, 1974) | Goodbye | 5:50 | Soul jazz / fusion |
| J.J. Johnson | Wynton Kelly, Charles Mingus, Kenny Clarke, Sabu (cong) (partial) | 1954-09-24 or 1955-06-06 (partial; track not matched to a session) | Wikipedia (Eminent Jay Jay Johnson) | Eminent Jay Jay Johnson Vol. 2 | The Eminent Jay Jay Johnson Vol. 2 | | Latin / hard bop |
| Mose Allison / Milt Jackson-Hubert Laws | | date unconfirmed | JazzStandards.com sample list | Ramblin' With Mose / Goodbye (1974) | | | Soul jazz / fusion |
| Bud Shank (Cal Tech) | Claude Williamson (p) | date unconfirmed (1956 per JazzStandards.com) | JazzStandards.com | | Mosaic Select: Bud Shank and Bob Cooper | | Cool / West Coast |
| Terell Stafford | | date unconfirmed (1990s-2000s) | JazzStandards.com | Centripetal Force | Centripetal Force | | Contemporary |

Dated candidates: 8 (Miles, Dorough (snippet), Sinatra (span), O'Day, Rollins, Tormé (released 1960), Tyner, Jackson/Laws). Spivak's 1946/1947 conflict is unresolved: still no DAHR or other source found.

### 243. You're Driving Me Crazy
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Guy Lombardo (earliest known)** | Carmen Lombardo (voc) | 1930 (day unconfirmed; a search snippet inferred 1930-11-11 from the adjacent matrix W150945 on Columbia 2335-D, not confirmed for W150944) | JazzStandards.com, Wikipedia; DAHR matrix W150944 (https://adp.library.ucsb.edu/index.php/matrix/refer/2000250005, not opened: DAHR answered 403) | Columbia | | ~3:00 | Dance band |
| Rudy Vallee and His Connecticut Yankees | Rudy Vallee (voc) | 1930-11-10, New York (snippet) | DAHR matrix BVE-64351 via search snippet https://adp.library.ucsb.edu/index.php/matrix/refer/800033478 (page itself returned 403) | Victor 22572 (issued Jan 1931) | | | Dance band |
| McKinney's Cotton Pickers | Dave Wilborn (voc) | 1930-12-17, Camden NJ (snippet) | DAHR matrix BVE-64056 via search snippet https://adp.library.ucsb.edu/index.php/matrix/refer/800033315 | Victor 23031 | | | Early jazz / big band |
| Louis Armstrong | Sebastian New Cotton Club Orchestra: Louis Armstrong (tp, voc), McClure Morris, Harold Scott (tp), Luther Craven (tb), Les Hite (as), Marvin Johnson (as), Charlie Jones (cl, ts), Henry Prince (p), Bill Perkins (bj), Joe Bailey (b), Lionel Hampton (d) | 1930-12-23, Los Angeles | dippermouth blog https://dippermouth.blogspot.com/2008/08/you-driving-me-crazy-alt.html (not checked against DAHR) | OKeh 41478 | Louis Armstrong Collection Vol. 7: You're Driving Me Crazy; JSP The Big Band Sides 1930-1932 | 3:11 | Early jazz |
| Django Reinhardt / Quintette du Hot Club | Stéphane Grappelli | 1937-04-21 | Wikipedia https://en.wikipedia.org/wiki/You%27re_Driving_Me_Crazy | | Django Reinhardt Vol. 3 1936-1937 | | Swing / gypsy |
| The Keynoters (Jonah Jones, Budd Johnson, Charlie Shavers) | Johnny Guarnieri (p) | date unconfirmed (1944 per JazzStandards.com) | JazzStandards.com | Keynote | | | Swing |
| Buddy Greco | | date unconfirmed (1953 is a chart year) | JazzStandards.com | | | | Vocal |
| Gene Ammons (Jug & Dodo) | Gene Ammons (ts), Dodo Marmarosa (p), Sam Jones (b), Marshall Thompson (d) | 1962-05-04, Chicago | Wikipedia https://en.wikipedia.org/wiki/Jug_%26_Dodo | Jug & Dodo (Prestige PR 24021, 1972, recorded ten years earlier) | Jug & Dodo | 6:48 | Soul jazz |
| Julien-Francois Zbinden Trio | Julien-Francois Zbinden (p), Antoine Ogay (b), Marcel Papaux (d) | not counted: the Radio Swiss Jazz page I opened shows the album (recorded 2007-09-12, Lausanne) but its page did not state the tune title, so the track is unconfirmed | https://www.radioswissjazz.ch/en/music-database/title/11435c018ce95585a4ce29977ab8dd460a4e0 | It's the Talk of the Town (TCB, 2007) | | | Piano trio |
| Lee Konitz with the Jimmy Giuffre Orchestra | Lee Konitz (as), Jimmy Giuffre (arr, cond), Bob Brookmeyer (vtb), Jim Hall (g), Sonny Dallas (b), Roy Haynes (d), Marky Markowitz, Ernie Royal, Phil Sunkel (tp), Eddie Bert, Billy Byers (tb); jazzdisco's page is unclear on the pianist | 1959-10-30, New York (matrix 22968-5) | jazzdisco.org https://www.jazzdisco.org/verve-records/discography-1959/ | You and Lee (Verve MGV-8362, 1959) | You and Lee | | Cool / third stream |
| Van Morrison and Joey DeFrancesco | Van Morrison (voc, as), Joey DeFrancesco (org, tp), Dan Wilson (g), Michael Ode (d), Troy Roberts (ts, ss) | 2018, Studio D, Sausalito (year only) | Wikipedia https://en.wikipedia.org/wiki/You%27re_Driving_Me_Crazy_(album) | You're Driving Me Crazy (Sony Legacy, 2018-04-27) | You're Driving Me Crazy | 4:46 | Contemporary vocal / organ jazz |
| Art Pepper | | date unconfirmed. Wikipedia's article on The Return of Art Pepper (recorded 1956-08-06) lists no such track, so the album claim is withdrawn; maybe a CD bonus track, unverified | JazzStandards.com sample list; https://en.wikipedia.org/wiki/The_Return_of_Art_Pepper | | | | West Coast |
| Betty Carter | | date unconfirmed | JazzStandards.com sample list | Finest Hour | | | Vocal jazz |

Dated candidates: 8 (Konitz added; Lombardo year only; Vallee and McKinney's snippet dates; Armstrong, Django, Ammons, Van Morrison). Reaches 8 but with thin sourcing: three rows are year/snippet-level; DAHR answered 403.
Finding: Vallee's DAHR date (1930-11-10) is a dated 1930 record; Lombardo's day is unconfirmed (possibly 1930-11-11), so no change to the catalog's firstRecording, but Vallee may be earlier than Lombardo and is worth confirming when DAHR is reachable. The Lee Morse and Nick Lucas 1930 records were not dated.

### 244. That Old Feeling
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Shep Fields (earliest dated)** | Bobby Goday (voc) | 1937-07-02 | DAHR | Bluebird B-7066 | | ~3:10 | Dance band |
| Teddy Wilson (solo piano) | | date unconfirmed (1938 per JazzStandards.com) | JazzStandards.com | | His Piano and Orchestra 1938-1939 | | Swing |
| Adelaide Hall with Fats Waller | | 1938-08-28 | Wikipedia https://en.wikipedia.org/wiki/That_Old_Feeling_(song) | HMV OEA6391 | | | Vocal / swing |
| Eddie Fisher with Hugo Winterhalter | Hugo Winterhalter orchestra | 1952-07-01, Manhattan Center, New York | Wikipedia https://en.wikipedia.org/wiki/That_Old_Feeling_(song) | RCA Victor 20-4842A | | | Vocal pop |
| Frankie Laine with Buck Clayton (Jazz Spectacular) | Frankie Laine (voc), Buck Clayton (tp), Sir Charles Thompson (p), Budd Johnson (ts), Urbie Green (tb), J.J. Johnson and Kai Winding (tb, guests) | 1955-10-24 / 10-25 | Wikipedia https://en.wikipedia.org/wiki/Jazz_Spectacular | Jazz Spectacular (Columbia, 1956), track 6 | Jazz Spectacular | | Swing / vocal |
| Chet Baker | Russ Freeman (p), Jimmy Bond (b), Larance Marable (d) or Peter Littman (d) (1956 reissue tracks; the article does not give per-track personnel) | 1956-07-23 or 1956-07-30, Forum Theatre, Los Angeles (tracks 1-6 of the 1956 reissue; track day not given) | Wikipedia https://en.wikipedia.org/wiki/Chet_Baker_Sings | Chet Baker Sings (Pacific PJ-1222, 1956 reissue; not on the original 1954 PJLP-11) | The Best of Chet Baker Sings / Chet Baker Sings | 3:03 | Cool |
| Frank Sinatra | Nelson Riddle (arr, cond) | 1960-03-01 to 03-03 and 1960-04-13 (album sessions; track date not given), Capitol Studio A, Hollywood | Wikipedia https://en.wikipedia.org/wiki/Nice_%27n%27_Easy | Nice 'n' Easy (Capitol, 1960-07-25), track 2 | Nice 'n' Easy | 3:33 | Vocal jazz |
| Art Blakey & the Jazz Messengers (live) | Art Blakey (d), Freddie Hubbard (tp), Curtis Fuller (tb), Wayne Shorter (ts), Cedar Walton (p), Jymie Merritt (b) | 1962-03-18, Club Renaissance, Hollywood (most tracks; the two tracks from the Village Gate 1961-08-17 are not this one) | Wikipedia https://en.wikipedia.org/wiki/Three_Blind_Mice_(album) | Three Blind Mice (United Artists, Aug 1962), track 3 | Three Blind Mice Vol. 1 | 6:36 | Hard bop |
| Bud Shank | Wikipedia: George Cables (p), John Heard (b), Albert Heath (d); jazzdisco: Dave Peck, Chuck Deardorf, Jeff Hamilton (personnel conflict; dates agree) | 1986-02-17 / 02-18, Berkeley | Wikipedia https://en.wikipedia.org/wiki/That_Old_Feeling_(Bud_Shank_album) (jazzdisco https://jazzdisco.org/contemporary-records/discography-1983-1986 agrees on the dates per a snippet) | That Old Feeling (Contemporary, 1986; catalog C-14031 per Wikipedia, C-14019 per a snippet: conflict) | That Old Feeling | 5:47 | Cool / mainstream |
| Paul Desmond | | date unconfirmed | sample list | | Easy Living | | Cool |
| Gary Urwin Jazz Orchestra | Bill Watrous, Pete Christlieb | date unconfirmed (2000s) | JazzStandards.com | Kindred Spirits | Kindred Spirits | | Contemporary |

Dated candidates: 8 (Fields, Hall, Fisher, Laine/Clayton, Baker, Sinatra, Blakey, Shank). Not used: Zoot Sims "That Old Feeling" (a compilation of 1956 Oct/Nov sessions; the tune's session was not identified).

### 245. I Cried for You
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Benny Krueger (earliest dated)** | | 1923-05-29 | DAHR | Brunswick 2453 | | ~3:00 | Early dance band |
| Abe Lyman | | date unconfirmed (1923; "first recording" per Wikipedia, no day) | Wikipedia | Brunswick | | | Early dance band |
| Billie Holiday / Teddy Wilson Orchestra | Teddy Wilson (p), Jonah Jones (tp), Lawrence Lucie (g) per a search snippet; JazzStandards.com lists Johnny Hodges, Harry Carney, John Kirby (unresolved) | 1936-06-30 (billieholiday.be and DAHR matrix B19498 snippet agree; JazzStandards.com says 1935 or 1936, so only 1936-06-30 is firm) | https://adp.library.ucsb.edu/index.php/matrix/refer/2000472211 (snippet); billieholiday.be | Brunswick 7729 | The Quintessential Billie Holiday Vol. 2 / Billie Holiday - Greatest Hits | 3:13 | Swing / vocal |
| Benny Goodman Quintet | Teddy Wilson, Lionel Hampton, John Kirby (JS) | date unconfirmed (Wikipedia says 1937; JazzStandards.com describes a 1938 session: conflict, agreed part: late 1930s) | Wikipedia, JazzStandards.com | Victor | The Complete RCA Victor Small Group Recordings | | Swing |
| Bing Crosby | John Scott Trotter orchestra | 1938-12-12 | Wikipedia https://en.wikipedia.org/wiki/I_Cried_for_You | Decca | | | Vocal |
| Jazz at the Philharmonic (Billie Holiday) | Coleman Hawkins, Illinois Jacquet, Lester Young, Buck Clayton (per Wikipedia) | 1946-06-03 (live; year 1946 per Wikipedia, "recorded June 3") | Wikipedia https://en.wikipedia.org/wiki/I_Cried_for_You | | JATP release not identified | | Swing / live |
| Erroll Garner (solo) | | date unconfirmed (1944-45 per album title; Wikipedia says 1945) | JazzStandards.com sample list, Wikipedia | | Solo, New York, 1944-45 | | Swing / bebop |
| Sarah Vaughan | Swingin' Easy, track 3: Jimmy Jones (p), Richard Davis (b), Roy Haynes (d) | 1954-04-02 or 1957-02-14, New York (the article gives both session dates and no per-track date; the track personnel suggest 1957 but that is inference) | Wikipedia https://en.wikipedia.org/wiki/Swingin%27_Easy | Swingin' Easy (EmArcy 36109, 1957) | Swingin' Easy | 1:42 | Vocal jazz |
| Zoot Sims | Dave McKenna (p), George Tucker (b), Dannie Richmond (d) | 1960-06-07 | Wikipedia https://en.wikipedia.org/wiki/Down_Home_(Zoot_Sims_album) | Down Home (Bethlehem, July 1960), track 4 | Down Home | 6:50 | Mainstream / swing |
| Jimmy Rushing | Ray Bryant (p) | released 1959 (session date not found) | Wikipedia song page https://en.wikipedia.org/wiki/I_Cried_for_You | Rushing Lullabies (Columbia, 1959) | Rushing Lullabies | | Vocal / blues |
| John Pizzarelli | | 1993 | JazzStandards.com | Naturally | Naturally | | Contemporary |

Dated candidates: 8 firm (Krueger, Holiday/Wilson, Crosby, JATP, Zoot Sims, Rushing, Pizzarelli, plus Vaughan with two possible dates). The conflict on Holiday's year is resolved by the 1936-06-30 DAHR/billieholiday.be agreement.

### 246. My Heart Stood Still
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Ben Selvin / Broadway Nitelites (earliest dated)** | Franklyn Baur (voc) | 1927-11-07 | DAHR | Columbia 1187-D | | ~3:10 | Early dance band |
| Artie Shaw | | 1939-01-17 | DAHR | Bluebird B-10125 | King of the Clarinet 1938-39 | ~3:00 | Swing |
| Lennie Niehaus | Hampton Hawes, Monty Budwig, Shelly Manne, Stu Williamson | date unconfirmed (1955 per JazzStandards.com) | JazzStandards.com | | Lennie Niehaus Vol. 4 | | West Coast |
| Kenny Dorham (Cafe Bohemia, live) | J.R. Monterose | 1956-05-31 (snippet, Wikipedia-based; the track is NOT on the original LP, only on the expanded 2-CD "The Complete 'Round About Midnight at the Cafe Bohemia", per a snippet) | search snippet of https://en.wikipedia.org/wiki/%27Round_About_Midnight_at_the_Cafe_Bohemia | Blue Note (original LP lacks this track) | The Complete Round About Midnight at the Cafe Bohemia | | Hard bop |
| Kenny Burrell Quintet | Frank Foster (ts), Tommy Flanagan (p), Kenny Burrell (g), Oscar Pettiford (b), Shadow Wilson (d) | 1956-03-12, Audio-Video Studios, New York (take tk.42) | jazzdisco.org https://jazzdisco.org/kenny-burrell/discography | listed on Blue Note (J) GXF-3070 / BNJ-61008/10; original LP not identified | | | Hard bop |
| Dave Brubeck | | date unconfirmed (1956 album year; Black Hawk album page not found) | Wikipedia song page | Jazz at the Black Hawk | | | Cool |
| Ella Fitzgerald | Buddy Bregman (arr, cond) | 1956-08-21 to 08-31 (album sessions; snippet of a Wikipedia mirror; track date not given) | search snippet of https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_the_Rodgers_%26_Hart_Song_Book | Ella Fitzgerald Sings the Rodgers & Hart Song Book (Verve, 1956), track 8 | Ella Fitzgerald Sings the Rodgers & Hart Song Book | ~3:02 | Vocal jazz |
| Art Blakey and the Jazz Messengers | Art Blakey (d), Bill Hardman (tp), Jackie McLean (as), Sam Dockery (p), Spanky DeBrest (b) | 1956-12-12 / 12-13, Columbia 30th Street Studio, New York | Wikipedia https://en.wikipedia.org/wiki/Hard_Bop_(album) | Hard Bop (Columbia CL 1040, Oct 1957), track 3 | Hard Bop | 5:33 | Hard bop |
| Chet Baker | Kenny Drew (p), George Morrow (b), Philly Joe Jones (d) (snippet: allaboutjazz track-level listing) | 1958-08, Reeves Sound Studios, New York (no day found; snippet) | search snippet https://www.allaboutjazz.com/ ; https://en.wikipedia.org/wiki/(Chet_Baker_Sings)_It_Could_Happen_to_You | (Chet Baker Sings) It Could Happen to You (Riverside RLP 12-278) | Chet Baker Sings: It Could Happen to You | | Cool / vocal |
| Oscar Peterson Trio | Oscar Peterson (p), Ray Brown (b), Ed Thigpen (d) | 1959-07-14 to 08-09 (album span) | Wikipedia https://en.wikipedia.org/wiki/The_Jazz_Soul_of_Oscar_Peterson | The Jazz Soul of Oscar Peterson (Verve, 1959), track 5 | The Jazz Soul of Oscar Peterson | 5:40 | Piano trio |
| Bill Evans | | 1963-05 | Wikipedia https://en.wikipedia.org/wiki/My_Heart_Stood_Still | Time Remembered (released 1983) | Time Remembered | | Modal / piano |
| Shirley Horn | Johnny Mandel | released 2001 (session date not found) | Wikipedia song page | You're My Thrill (original issue, 2001) | You're My Thrill | | Vocal jazz |
| Brad Mehldau | | date unconfirmed (recorded twice) | JazzStandards.com | | | | Contemporary |

Dated candidates: 10 (Burrell added; Selvin, Shaw, Dorham, Ella, Blakey, Baker, Peterson, Evans, Horn). Dorham, Ella and Baker rest on search snippets. Earlier-recording question (Jessie Matthews / Hamilton Sisters 1927, London) is still open: no dates found.

### 247. Begin the Beguine
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Xavier Cugat (earliest dated)** | Don Reid (voc) | 1935-09-05 | CJS | Victor | | ~3:00 | Latin dance band |
| Artie Shaw | Full personnel on CJS | 1938-07-24 | CJS | Bluebird | Big Band Era / Begin the Beguine | 3:16 (verify) | Swing |
| Mildred Bailey | Charlie Shavers, Russell Procope, Buster Bailey, Billy Kyle, John Kirby | 1939-01-18 | CJS | | | | Vocal swing |
| Art Tatum (solo) | | 1940-04-11 | CJS | | | | Swing / stride |
| Eddie Heywood Sextet | Vic Dickenson, Dick Vance, Lem Davis | 1944-12-06 | CJS | Commodore | Begin the Beguine: 1939-1946 | | Swing |
| Stan Kenton | | 1945-11-27 | CJS | Capitol | | | Big band |
| Frank Sinatra | Axel Stordahl | 1946-02-24 | CJS | Columbia | Sinatra Sings Cole Porter | | Vocal |
| Charlie Parker Sextet | Walter Bishop Jr., Teddy Kotick, Roy Haynes, José Mangual, Luis Miranda | 1952-01-23 | CJS | Mercury/Clef | South of the Border | | Bebop / Latin |
| Ella Fitzgerald | Buddy Bregman | 1956-02-08 | CJS | Verve | Ella Fitzgerald Sings the Cole Porter Songbook | | Vocal jazz |
| Art Pepper Quartet | Carl Perkins, Ben Tucker, Chuck Flores | 1957-04-01 | CJS | Intro | Modern Art | | West Coast |
| Doc Severinsen / Tonight Show Band | | 1986-08-05 | CJS | | The Very Best of Doc Severinsen | | Big band / contemporary |
| Django Reinhardt & Grappelli | | 1949-01 (day unknown) | CJS | | Django in Rome 1949/1950 | | Gypsy swing |

### 248. All Blues
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Miles Davis (first)** | Adderley, Coltrane, Evans, Chambers, Cobb | 1959-04-22 | Wikipedia https://en.wikipedia.org/wiki/All_Blues | Kind of Blue (Columbia, 1959-08-17) | Kind of Blue | ~11:35 (verify) | Modal |
| Miles Davis (live, Stockholm) | Miles Davis (tp), John Coltrane (ts), Wynton Kelly (p), Paul Chambers (b), Jimmy Cobb (d) | 1960-03-22, Konserthuset, Stockholm (snippet: a Notebeast listing puts "All Blues" in the March 22 second concert; the Dragon set also has an October 13, 1960 concert, and the listing did not show which date holds this track) | search snippet https://search.notebeast.com/release/2ada97ef-b91f-44d6-805b-9fddecda0813 | Dragon DRCD 228 (1992); also released as In Stockholm, 1960 | In Stockholm 1960 Complete | | Modal |
| Miles Davis Quintet (live) | Miles Davis (tp), George Coleman (ts), Herbie Hancock (p), Ron Carter (b), Tony Williams (d) | 1964-02-12, Philharmonic Hall, Lincoln Center, New York | Wikipedia https://en.wikipedia.org/wiki/My_Funny_Valentine:_Miles_Davis_in_Concert | My Funny Valentine (Columbia, 1965-02-23), side 2 track 2 | My Funny Valentine | 8:57 | Post-bop |
| Miles Davis Quintet (live, Plugged Nickel) | Wayne Shorter (ts), Herbie Hancock (p), Ron Carter (b), Tony Williams (d) | 1965-12-22 / 12-23, Chicago (sources disagree whether the track is from the Dec 22 third set or Dec 23 fourth set; snippet) | search snippet https://en.wikipedia.org/wiki/Live_at_the_Plugged_Nickel | At the Plugged Nickel / The Complete Live at the Plugged Nickel 1965 | The Complete Live at the Plugged Nickel 1965 | 12:18 (per snippet) | Post-bop |
| Mary Lou Williams | Mary Lou Williams (p), Brian Torff (b) | 1975-11, The Cookery, New York (snippet) | search snippet https://www.allmusic.com/album/MW0000091515 | Live at the Cookery (Chiaroscuro CR 146, 1976); CD track 10 is previously unissued material per the snippet, so the tune may be only on the 1990 CD | Live at the Cookery | | Piano jazz |
| The Great Jazz Trio | Hank Jones (p), Ron Carter (b), Tony Williams (d) | 1977-10-03 / 10-04, Warner Brothers Recording Studios, Los Angeles | Wikipedia https://en.wikipedia.org/wiki/Kindness_Joy_Love_%26_Happiness | Kindness Joy Love & Happiness (East Wind EW-8056, 1977), track 6 | Kindness Joy Love & Happiness | 8:07 | Post-bop piano trio |
| Freddie Hubbard & Oscar Peterson | Oscar Peterson (p), Freddie Hubbard (tp) (other musicians varied between sources: not stated) | 1982-05-24, Group IV Studios, Hollywood (snippet) | search snippet https://en.wikipedia.org/wiki/Face_to_Face_(Oscar_Peterson_and_Freddie_Hubbard_album) | Face to Face (Pablo, 1982), opening track | Face to Face | 13:55 | Post-bop |
| Chick Corea et al. (Underground Peace Music) | Metheny, DeJohnette, Vitous, Konitz, Braxton | date unconfirmed | JazzStandards.com sample list | | | | Free / fusion |
| Gary Bartz et al. (Miles from India) | | released 2007 (session date not found; Wikipedia gives year) | Wikipedia | Miles from India (Times Square, 2007) | Miles from India | | World / contemporary |
| Ernestine Anderson (live) | | date unconfirmed (Wikipedia: 1996) | sample list | Blues, Dues and Love News | | | Vocal |

Dated candidates: 8 (Kind of Blue, Stockholm, My Funny Valentine, Plugged Nickel, Cookery, Great Jazz Trio, Face to Face, Bartz). Stockholm, Plugged Nickel (range), Cookery and Face to Face rest on search snippets. Also in Wikipedia: Oscar Brown Jr. (1963, Tell It Like It Is!), Roland Hanna (2002), World Saxophone Quartet (1998): not dated here.

### 249. Moten Swing
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Bennie Moten (earliest dated)** | Count Basie (p), Hot Lips Page, Walter Page, Eddie Durham | 1932-12-13, Camden NJ | DAHR, Wikipedia https://en.wikipedia.org/wiki/Moten_Swing | Victor 23384 | | ~3:00 | Kansas City / early swing |
| Benny Goodman (broadcast) | Harry James | 1938 (year only; Kansas City radio session per Wikipedia) | JazzStandards.com, Wikipedia | | Benny Goodman on the Air 1937-38 | | Swing |
| Count Basie (Southland, Boston, live) | Harry Edison, Eddie Durham | 1940 (year only) | JazzStandards.com, Wikipedia | | America's #1 Band | | Swing |
| Charlie Barnet | | date unconfirmed | sample list | | The Everest Years | | Swing |
| Django Reinhardt (radio) | | date unconfirmed (1945-46 per album title) | sample list | | Django on the Radio | | Swing |
| Kenny Burrell Quintet | Frank Foster (ts), Tommy Flanagan (p), Kenny Burrell (g), Oscar Pettiford (b), Shadow Wilson (d) (this replaces the earlier row's Chambers/Clarke/Candido lineup, which belongs to different 1956 sessions) | 1956-03-12, Audio-Video Studios, New York (take tk.64) | jazzdisco.org https://jazzdisco.org/kenny-burrell/discography | Blue Note BLP 1543 Kenny Burrell (Vol. 2), 1957 (inferred from the page's "-" convention, not stated) | Kenny Burrell (Blue Note) | | Hard bop |
| Bob Brookmeyer | Bob Brookmeyer (vtb), Al Cohn, Paul Quinichette (ts), Jim Hall (g), Nat Pierce (p), Addison Farmer (b), Osie Johnson (d) | 1958-10-23, Olmstead Sound Studios, New York | musicfactsdb https://musicfactsdb.com/Recording/Index/21427009 | Kansas City Revisited (UA, first released May 1962) | Kansas City Revisited | 10:14 | Mainstream / swing |
| Tricky Lofton & Carmell Jones | | 1962-03-26, Pacific Jazz Studios (snippet) | search snippet https://musicfactsdb.com/Recording/Index/5939762 | compilation Brass Bag | | | West Coast / hard bop |
| Kenny Burrell Quartet | Leo Wright (as), Jack McDuff (org), Kenny Burrell (g), Joe Dukes (d) | 1962-04-30, Van Gelder Studio, Englewood Cliffs (take CO70109) | jazzdisco.org https://jazzdisco.org/kenny-burrell/discography | Bluesin' Around (Columbia FC 38507, 1983) | Bluesin' Around | | Soul jazz |
| Oscar Peterson Trio | Oscar Peterson (p), Ray Brown (b), Ed Thigpen (d) | 1962-12-15 / 12-16, Los Angeles | Wikipedia https://en.wikipedia.org/wiki/Night_Train_(Oscar_Peterson_album) | Night Train (Verve, 1963), track 5 | Night Train | 2:55 | Piano trio |
| Count Basie Orchestra (studio) | Conductor Ernie Wilkins; Freddie Green (g), Cleveland Eaton (b), Dennis Mackrel (d), full band per source | 1983-02-22 to 02-28, Group IV Studios, Los Angeles | musicfactsdb https://musicfactsdb.com/Recording/Index/6695197 | Me and You (released 1996-10-01) | Me and You | 5:31 | Big band |
| Jimmy Witherspoon & Savoy Sultans (Paris 1980) | | date unconfirmed (1980 per album title) | sample list title | Black & Blue | | | Blues / swing |

Withdrawn: the earlier "Count Basie (studio), April in Paris" row. Wikipedia's April in Paris article (Verve MGV 8012; sessions July 26 1955, Jan 4-5 1956) lists no "Moten Swing".
Dated candidates: 9 (Moten, Goodman and Basie 1940 are year or day-level; Lofton is a snippet).

### 250. I'm Old Fashioned
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Fred Astaire (first)** | John Scott Trotter orchestra | 1942-07-26, Los Angeles | DAHR | Decca 18490 | | ~3:00 | Vocal / film |
| Charlie Mariano ("Boston All-Stars") | Joe Gordon | date unconfirmed (1954 per JazzStandards.com) | JazzStandards.com | | Boston All-Stars | | Bop / hard bop |
| Dave Brubeck (solo) | | 1957-02-08, Brubeck's home, Oakland (snippet; Wikipedia-derived page; one source gives the album year as 1958: release-year conflict only) | search snippet https://en.wikipedia.org/wiki/Plays_and_Plays_and... | Plays and Plays and Plays (Fantasy, 1957) | Plays and Plays and Plays | | Cool |
| John Coltrane | Lee Morgan (tp), Curtis Fuller (tb), Kenny Drew (p), Paul Chambers (b), Philly Joe Jones (d) | 1957-09-15, Van Gelder Studio, Hackensack NJ | Wikipedia https://en.wikipedia.org/wiki/Blue_Train_(album) | Blue Train (Blue Note, Jan 1958), side 2 track 2 | Blue Train | 7:58 | Hard bop |
| Kenny Drew (solo) | | date unconfirmed (1957 per JazzStandards.com) | JazzStandards.com | | | | Hard bop |
| Chet Baker | Kenny Drew (p), George Morrow (b), Philly Joe Jones (d) (snippet: allaboutjazz track-level listing) | 1958-08, Reeves Sound Studios, New York (no day found; snippet) | search snippet https://en.wikipedia.org/wiki/(Chet_Baker_Sings)_It_Could_Happen_to_You | (Chet Baker Sings) It Could Happen to You (Riverside RLP 12-278) | Chet Baker Sings: It Could Happen to You | | Cool / vocal |
| Margaret Whiting | Russ Garcia | released 1960 (original LP year per JazzStandards.com; session date not found) | JazzStandards.com | Sings the Jerome Kern Songbook (1960) | Sings the Jerome Kern Songbook | | Vocal |
| Ella Fitzgerald | Nelson Riddle (arr, cond), Paul Smith (p), Joe Comfort (b), Alvin Stoller (d), Plas Johnson (ts) | 1963-01-05 to 01-07, Radio Recorders Studio 10H, Los Angeles | Wikipedia https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_the_Jerome_Kern_Song_Book | Ella Fitzgerald Sings the Jerome Kern Song Book (Verve V6-4060, 1963), side 2 track 1 | Ella Fitzgerald Sings the Jerome Kern Song Book | 3:27 | Vocal jazz |
| Paul Desmond | Ed Bickert (g), Ron Carter (b), Connie Kay (d) | 1974-09-26, Van Gelder Studio, Englewood Cliffs | Wikipedia https://en.wikipedia.org/wiki/Pure_Desmond | Pure Desmond (CTI 6059S1, 1975), track 2 | Pure Desmond | 4:55 | Cool |
| Cassandra Wilson | Mulgrew Miller (p), Lonnie Plaxico (b), Terri Lyne Carrington (d) | 1988-02, A&R Recording Studios, New York | Wikipedia https://en.wikipedia.org/wiki/Blue_Skies_(Cassandra_Wilson_album) | Blue Skies (JMT 834 419, Feb 1988), track 6 | Blue Skies | 3:07 | Contemporary vocal |
| Kenny Burrell Quintet | Cedar Walton (p), Kenny Burrell (g), Rufus Reid (b), Lewis Nash (d), Ray Mantilla (perc) | 1991-06-10 to 06-12, DK-USA, New York | jazzdisco.org https://jazzdisco.org/kenny-burrell/discography | Sunup to Sundown (Contemporary CCD-14065-2, 1991) | Sunup to Sundown | | Mainstream / hard bop |
| Ryan Kisor | Sam Yahel (org), Peter Bernstein, Brian Blades | released 1998 | JazzStandards.com | Battle Cry | Battle Cry | | Organ / contemporary |

Dated candidates: 11 (Astaire, Brubeck (snippet), Coltrane, Baker (snippet), Whiting (released 1960), Ella, Desmond, Wilson, Burrell, Kisor (released 1998)). The 1957 Kenny Drew solo and Mariano rows stay undated. Wikipedia also lists Judy Garland (Judy, 1956), Dinah Shore (1959), Eileen Farrell (1960): not dated here. No first-recording change.

## Spotify matching

Done on 2026-11-13: one `tracks:search` batch of 95 queries (all ran; no DAILY CAP or RATE LIMITED) and a re-search of
5 candidates that found nothing (only Selvin turned up). 78 recordings in all; 8 of 10 first recordings are on Spotify
(not Spivak #242 or Astaire #250). `tracks:verify` flags only the Armstrong #243 track, whose Spotify title is spelled
"You're Drivin' Me Crazy" (Columbia's Louis Armstrong Collection Vol. 7); it needs a KNOWN_OK entry in scripts/. Spotify release dates were never used as recording dates. "dateIsRelease" =
no session date known, so the original release year is shown.

### First-recording change (#243)
DAHR (read through search-result snippets, since its pages answer 403) dates Rudy Vallée and His Connecticut Yankees'
Victor matrix BVE-64351 to **1930-11-10**, New York, issued on Victor 22572, and Guy Lombardo's Columbia matrix
W150944 to **1930-11-11** (issued Columbia 2335-D). Later DAHR dates for the same song: Nick Lucas's Crooning
Troubadours (Brunswick E35404) 1930-11-15, Lee Morse (Columbia W150986) 1930-11-26, Grace Johnston (Brunswick E35251)
1930-11-30, McKinney's Cotton Pickers 1930-12-17, Louis Armstrong (OKeh W404418) 1930-12-23. Vallée's record has a
sourced date, was issued, and is the same Donaldson song, so `firstRecording` now names Vallée (`earliest-known`).
Other challenges in these notes stay open with no dated evidence: Abe Lyman (#245), Jessie Matthews / Hamilton
Sisters (#246), Spivak's 1946/1947 conflict (#242).

### 241. We'll Be Together Again — 12
Matched: Pied Pipers (Capitol Collectors Series, 3:12, first recording, year only); Benny Carter (3,4,5 The Verve
Small Group Sessions, 4:01; sidemen conflict, so only Carter named); Stan Getz (Stan Getz at the Shrine, 8:43);
Billie Holiday (All or Nothing at All, 4:26); Sinatra (Songs for Swingin' Lovers!, 4:26, dateIsRelease 1956: album
spans Oct 1955–Jan 1956); Louis Armstrong (I've Got the World on a String, 4:06); Anita O'Day (Anita Sings the Most,
3:40); Ella (Like Someone in Love, 3:21); McCoy Tyner (Nights of Ballads & Blues, 3:40); Bennett/Evans (Tony Bennett /
Bill Evans Album, 4:38); Lena Horne (We'll Be Together Again, 3:41, 1993); Ruby Braff (Watch What Happens, 5:45).
Left out: Dianne Reeves (release-year only; the tune already had 12); Ben Webster (undated).

### 242. Old Devil Moon — 8
Matched: Miles Davis (Blue Haze, 3:22); Bob Dorough (Devil May Care, 4:18, Oct 1956 per snippets); Sinatra (Songs
for Swingin' Lovers!, 3:56, dateIsRelease 1956); Anita O'Day (Anita Sings the Most, 2:55); Sonny Rollins (A Night at
the Village Vanguard, evening take, 7:43; the LP lists 8:19, the difference is probably the spoken intro); Mel Tormé
(Swings Shubert Alley, 2:47, dateIsRelease 1960); McCoy Tyner (Reaching Fourth, 7:29); Milt Jackson / Hubert Laws
(Goodbye, 5:50). Left out: Charlie Spivak (first recording): only compilations at 2:32–2:38 of unclear source
(including a Palladium broadcast album), and the year is unsettled.

### 243. You're Driving Me Crazy — 7
Matched: Rudy Vallée (I'm Just a Vagabond Lover 1929–1931, 3:20, new first recording); McKinney's Cotton Pickers
(Complete Jazz Series 1930–1940, title "(12-17-30)", 2:45); Louis Armstrong (Louis Armstrong Collection Vol. 7,
3:04; DAHR W404418 has issued takes B and C, take not identified); Django Reinhardt (Djangologie Vol. 2, 2:55);
Lee Konitz (You and Lee, 4:14); Gene Ammons (Jug & Dodo, 6:45); Van Morrison / Joey DeFrancesco (2018 album, 4:46).
Left out: Guy Lombardo (Spotify tracks at 2:28 credit Kenny Gardner, and the 3:15–3:24 ones are compilations;
DAHR shows Lombardo remade it for Decca, so the 1930 Columbia side could not be identified).

### 244. That Old Feeling — 7
Matched: Shep Fields (1937 compilation, 2:25, first recording; short for a 78 side, see report); Adelaide Hall with
Fats Waller (Duets, 3:03); Eddie Fisher (I'm in the Mood for Love, 2:58); Frankie Laine / Buck Clayton (Jazz
Spectacular, 6:12); Chet Baker (Chet Baker Sings, 3:03); Sinatra (Nice 'n' Easy, 3:33, year 1960); Art Blakey (Three
Blind Mice, 6:36). Left out: Bud Shank 1986 (not found in two searches).

### 245. I Cried for You — 7
Matched: Benny Krueger (single upload with a made-up 1926 date, 3:25, first recording, doubtful source); Billie
Holiday / Teddy Wilson (Lady Day: Complete on Columbia, take 2, 3:11); Bing Crosby (Selected Favorites Vol. 5,
"Original Mono", 3:05); Sarah Vaughan (Swingin' Easy, 1:42, dateIsRelease 1957); Jimmy Rushing (Rushing Lullabies,
4:01; NYPL catalog gives sessions June 11/17/19, 1959, so year 1959 is a session year); Zoot Sims (Down Home, 6:48);
John Pizzarelli (Naturally, 4:01, dateIsRelease 1993). Left out: JATP 1946 (search found only Holiday's 1954 Recital);
Goodman Quintet (year conflict).

### 246. My Heart Stood Still — 8
Matched: Ben Selvin as the Broadway Nitelites (The Hits Collection 1919-34, 3:18, found by the re-search under the label name, first recording); Kenny Dorham (Complete 'Round About Midnight at the Cafe Bohemia, title gives May 31, 1956, 7:49); Kenny
Burrell (Introducing Kenny Burrell: The First Blue Note Sessions, 5:13); Ella (Rodgers & Hart Song Book, 3:05); Chet
Baker (It Could Happen to You, 3:28); Oscar Peterson (Jazz Soul of Oscar Peterson, 5:39); Bill Evans (Time
Remembered, 4:31, May 1963); Shirley Horn (You're My Thrill, 4:38, dateIsRelease 2001). Left out: Artie Shaw 1939 (only compilations at 2:48–2:50 of unclear source, plus 1940s broadcasts); Art Blakey
Hard Bop (Spotify's track is 7:18, Wikipedia gives 5:33; may be a different take).

### 247. Begin the Beguine — 9 (all dates from CJS)
Matched: Xavier Cugat (Waldorf Astoria Orchestra 1933–1942, 3:15, first recording); Artie Shaw (Bluebird CD Begin
the Beguine, 3:16); Mildred Bailey (Complete Jazz Series 1939, title "(01-18-39)", 2:46); Sinatra (Columbia Years
complete set, 2:54); Django Reinhardt (Djangologie Vol. 17 / 1949, 3:46); Charlie Parker (South of the Border, 3:16);
Ella (Cole Porter Song Book, 3:38); Art Pepper (The Art of Pepper Vol. 1, 7:21: CJS's 1957-04-01 line-up of Perkins,
Tucker, Flores is the Art of Pepper session, not Modern Art); Doc Severinsen (The Tonight Show Band, 3:52). Left out:
Art Tatum 1940 (several solo versions on Spotify, none tied to the Decca session); Eddie Heywood (CJS lists both a
1944 and a 1945 version, and Spotify's 5:13 tracks are too long to place); Stan Kenton 1945 (Spotify has 1944
transcriptions and the 1953 Sketches on Standards).

### 248. All Blues — 5
Matched: Miles Davis (Kind of Blue, 11:32, first); Miles Davis / Coltrane Stockholm 1960-03-22 second concert (The
Final Tour: Bootleg Series Vol. 6, 16:10; Losin's Miles Ahead session page lists it at 16:07); My Funny Valentine
(8:54); Mary Lou Williams (Live at the Cookery, 4:46; Chiaroscuro says recorded November 1975, track first on CD);
Freddie Hubbard / Oscar Peterson (Face to Face, 13:56). Left out: Plugged Nickel 1965-12-23 (fourth set per Losin; not
found on Spotify in two searches); Great Jazz Trio (not found in two searches); Gary Bartz / Miles from India (not
found).

### 249. Moten Swing — 6
Matched: Bennie Moten (Planet Jazz: Swing, RCA, 3:24, first); Kenny Burrell 1956 (Kenny Burrell, 6:08); Bob
Brookmeyer (Kansas City Revisited, 10:11); Tricky Lofton / Carmell Jones (Brass Bag mono, 5:27); Kenny Burrell 1962
(Bluesin' Around, 6:20); Oscar Peterson (Night Train, 2:52). Left out: Benny Goodman 1938 broadcast (On the Air
1937–38, 2:45, but the broadcast date is only a year in Wikipedia and could not be tied to this track); Count Basie
1940 Southland and 1983 Me and You (not found on Spotify).

### 250. I'm Old Fashioned — 9
Matched: Dave Brubeck (Plays and Plays and Plays, 4:58); John Coltrane (Blue Train, 7:59); Chet Baker (It Could
Happen to You, 5:06); Margaret Whiting (Jerome Kern Song Book, 2:42; Wikipedia gives recorded 1960); Ella (Jerome Kern
Song Book, 3:27); Paul Desmond (Pure Desmond, 4:54); Cassandra Wilson (on the 1994 compilation A Fine Romance: The
Jerome Kern Songbook, 3:06; Blue Skies itself not found; length fits the 3:07 album track); Kenny Burrell (Sunup to
Sundown, 7:01); Ryan Kisor (Battle Cry, 10:43; Criss Cross gives the session as 1997-10-11). Left out: Fred Astaire
1942 Decca (first recording): two searches found only the film soundtrack with Nan Wynn, not the Decca record.

## Doubts pass (Nov 2026)

- **#243 You're Driving Me Crazy:** already applied. Vallee (Victor BVE-64351, 1930-11-10, issued on Victor 22572) is a day before Lombardo's Columbia (W150944, 11-11). Confirmed.
