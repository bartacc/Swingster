# Research notes: first recordings and recording dates (#231–#240)

How Swingster decided, for each tune in this batch, which recording was the **first**, and how the dates in
[`src/data/songs-231-240.ts`](../src/data/songs-231-240.ts) were chosen. Written in November 2026.

**Status:** Spotify matching done on 2026-11-13 (82 recordings, 7–10 per tune); see
[Spotify matching](#spotify-matching). The candidate tables stay under
[Pending Spotify match](#pending-spotify-match) for reference.

## Method

| Source | Used for | Notes |
|---|---|---|
| JazzStandards.com page text (local dumps) | History, "Jazz History Notes" candidates | Rarely gives session days. |
| ClassicJazzStandards.com | Not used | Its alphabetical index has no page for any of these ten tunes. |
| Wikipedia song and album articles | Session dates, personnel, first-recording statements | Album pages often give only a date range, not per-track dates. |
| UCSB DAHR | 78-rpm matrix dates | Direct fetches returned 403; dates come from web-search snippets, flagged "snippet". |
| SecondHandSongs | Not used (bot check) | |

Certainty labels: `documented` = a source explicitly says it was first; `earliest-known` = earliest dated
recording found. Dates are session dates, never reissue dates; where only an album range was available the
date is shortened to the month or year.

Extended research (November 2026): sources read were Wikipedia album and song articles (fetched via
en.wikipedia.org, no refusals), jazzdisco.org (Lennie Niehaus, Kid Ory, Donald Byrd discographies),
MusicFactsDB, Radio Swiss Jazz, billieholiday.be, discography.bloggingtonybennett.com, and web-search
snippets (flagged "snippet"). UCSB DAHR pages answered 403 again, so DAHR dates come only from search
snippets. No site answered 429. Rows marked "released YYYY" use the original album's release year because no
session date was found; JazzStandards.com album years that could not be confirmed as original issues are
marked "date unconfirmed" (Ernie Andrews, 231). Page text was treated as data; no page contained instructions.

## Per-song findings

### 231. Just Squeeze Me (But Don't Tease Me) — `earliest-known`
- **Earliest:** the instrumental "Subtle Slough", 1941-07-03, Hollywood, Victor PBS-061343, credited to
  Rex Stewart's orchestra but called an Ellington unit by DAHR (snippet). It is the tune before Lee Gaines' lyric.
- **Under the song's title:** Ellington band 1946-07-09 (JazzStandards.com; DAHR Victor D6VB-2096 snippet;
  a slower remake reportedly 1946-07-11). Paul Weston with Matt Dennis, Capitol, about July 1946 (NYPL
  catalog; day not found).
- JazzStandards.com's reading is that the Ellington 1946 session is the first recording of the song; nobody
  says "first". Re-check the 1941 date.

### 232. What Is There to Say — `earliest-known`
- **Earliest:** The Connecticut Yankees (Rudy Vallée), 1933-11-24, Victor BS-78590 (DAHR snippet), before
  the January 1934 Ziegfeld Follies opening. Emil Coleman (Columbia) is dated "1933" by a Belgian discography,
  no day.
- No source states a first recording. The 1934 cast album is undated.

### 233. Cottontail — `earliest-known`
- **Earliest:** Duke Ellington, 1940-05-04, Victor (DAHR 5/4/1940; JazzStandards.com; Wikipedia text). The
  Wikipedia recordings list says May 2; we use May 4.
- Flip Phillips (Clef/Mercury, June 1952; 9th vs 10th unresolved) and Ben Webster (Norgran 1953; 21 May or
  12 Aug disagree) were left out of the usable list.

### 234. Ill Wind — `earliest-known`
- **Earliest (changed 2026-11-13):** Harold Arlen (vocal) with Arthur Schutt (piano), 1934-02-06, Victor
  BS-81701, issued on Victor 24569 (released 1934-03-07), per a DAHR search snippet showing date and matrix
  (https://adp.library.ucsb.edu/index.php/matrix/refer/200016096). This is the unnamed February 6, 1934
  recording SecondHandSongs lists. Next: Edith Caldwell with Ted Black's orchestra, 1934-02-15, Victor
  BS-81395, issued on Bluebird B-5387 (DAHR snippet). Then Eddy Duchin with Harold Arlen vocal, 1934-02-28,
  Victor BS-81755 (DAHR snippet), the earlier `firstRecording`.
- **Duchin date conflict resolved:** MusicFactsDB's 1934-03-21 is the release date of Duchin's Victor 24579
  (45worlds gives the same release date); DAHR's 1934-02-28 is the session date, so the session date stands.
- Leo Reisman (Thelma Nevins or Phil Neely vocal; sources disagree) undated.

### 235. You and the Night and the Music — `earliest-known`
- **Earliest:** Richard Himber / Libby Holman, 1934-12-19, Victor BS-86484 (DAHR snippet), same day as
  George Hall / Loretta Lee (BS-86481). Reisman/Dewey and the Kostelanetz cast recording are undated.

### 236. Ol' Man River — `earliest-known`
- **Earliest:** "Kenn" Sisson and His Orchestra (Irving Kaufman), 1927-12-27 (Wikipedia: "first known
  recording"). The date equals the show's opening day, so double-check; no DAHR entry found.
- Whiteman (Crosby, Bix): 1928-01-11, Victor BVE-41607 (snippet). Robeson with Whiteman: 1928-03-01
  (Wikipedia). Bix and His Gang: 1928-07-07, OKeh W400994 (DAHR snippet). Horace Henderson:
  1933-10-03, Columbia W265152 (DAHR snippet). Cootie Williams: 1938-04-04 (DAHR snippet).

### 237. Day Dream — `documented`
- **First:** Johnny Hodges and His Orchestra, 1940-11-02, Victor BS-053603 (DAHR snippet). Wikipedia:
  "first recorded by saxophonist Johnny Hodges and his ensemble on November 2, 1940." JazzStandards.com
  says 1941; Wikipedia's talk page reportedly says that is wrong. The location (Chicago) is from a secondary
  listing only.

### 238. Stars Fell on Alabama — `earliest-known`
- **Earliest:** Guy Lombardo, 1934-08-27, Decca 104 (Wikipedia; DAHR snippet). Goodman 1934-09-11
  (JazzStandards.com: "first jazz artist"), Teagarden 1934-09-18, Himber 1934-10-05 (Victor BS-84439, snippet).

### 239. St. James Infirmary — `earliest-known`
- **Earliest:** Fess Williams, "Gamblers' Blues", 1927-02-25 (JazzStandards.com, quoting Rob Walker).
  Wikipedia says Williams' band "became the first to record the song" yet also mentions an undated 1924
  "Charleston Cabin" fragment. JazzStandards.com's own text calls Armstrong (1928-12-12, OKeh W402225) "first",
  which holds only for the title. Hence `earliest-known`.
- Harlem Hot Chocolates (Ellington band, Mills vocal), March 1930 (JazzStandards.com, no day). Artie Shaw
  with Hot Lips Page: 1941-11-12 (DAHR snippet BS-068195/6).

### 240. Someday My Prince Will Come — `earliest-known`
- **Earliest:** Adriana Caselotti's film soundtrack, 1937 (Wikipedia infobox); Victor J-8 album issued January
  1938. A catalog's 1937-12-10 is unverified. A film soundtrack counts as a recording.
- Jazz firsts: JazzStandards.com says Donald Byrd and Dave Brubeck both recorded it in 1957; Byrd's date
  and album could not be found.

## Pending Spotify match

Table columns: Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style.

### 231. Just Squeeze Me (aim 6–7)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington unit, "Subtle Slough" (**earliest**, other title) | Rex Stewart, Lawrence Brown, Ben Webster, Harry Carney, Jimmy Blanton, Sonny Greer | 1941-07-03 (snippet) | DAHR PBS-061343 | Victor | Ellington Blanton–Webster compilations | 2:40–3:20 | Swing |
| Duke Ellington Orch. | | 1946-07-09 | JS; DAHR D6VB-2096 | Victor | Ellington 1946 compilations | 2:30–3:30 | Big band |
| Miles Davis Quintet | Coltrane, Garland, Chambers, P.J. Jones | 1955-11-16 | Wikipedia | *Miles* (Prestige) | *Miles Davis Plays for Lovers* / *Miles* | 4:00–6:00 | Hard bop |
| Clark Terry | Hodges, Gonsalves, Britt Woodman, Tyree Glenn, Woode, Woodyard | 1957-09-06 | Wikipedia | *Duke with a Difference* (Riverside) | same | 6:00–6:30 | Mainstream |
| Shelly Manne & His Men | Joe Gordon, Richie Kamuca, Victor Feldman, Monty Budwig | 1959 (Blackhawk, day not found) | deaddisc.com | *At the Blackhawk Vol. 4* | same | 5:00–8:00 | West Coast hard bop (live) |
| Louis Armstrong & Duke Ellington | Bigard, Trummy Young, Herbert, Barcelona | 1961-04 (3 or 4) | Wikipedia | *The Great Reunion* (Roulette) | *The Great Summit* | 3:50–4:10 | Vocal / trad |
| Ernie Andrews | big band | 1969 (year only; JS album year, original issue not confirmed, date unconfirmed; a search found no 1969 GNP Andrews album, only *In the Dark*, GNP 1957, with a "Squeeze Me" track) | JS | | *Ernie Andrews* (GNP) | | Vocal / R&B big band |
| Ella Fitzgerald & Duke Ellington Orch. | Ellington orchestra | released 1957 (album sessions 1957-06-25 to 10-17; per-track day not found) | Wikipedia https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_the_Duke_Ellington_Song_Book (via search snippet; track 3, 4:13) | *Ella Fitzgerald Sings the Duke Ellington Song Book* (Verve, 1957) | same | 4:13 | Vocal / big band |
| Chris Connor | | released 1958 (session date not found) | 45worlds https://mail.45worlds.com/vinyl/album/1286us (snippet: Atlantic 1286 LP, June 1958); Chris Connor discography on Wikipedia https://www.wikipedia.org/wiki/Chris_Connor_discography | *A Jazz Date with Chris Connor* (Atlantic, 1958) | same | | Vocal jazz. Track on this album per Wikipedia "Just Squeeze Me" article list; track listing page not read |
| Claude Bolling Trio | Claude Bolling p, Jacques Hess b, Arnie Wise d | 1959-11-19 (Paris) | Radio Swiss Jazz https://www.radioswissjazz.ch/en/music-database/title/9870aa92ad135228ab15ccf00085691d5688 | *Claude Bolling Plays Duke Ellington* (Fontana; sources disagree on original release year) | same / *Joue Duke Ellington* | 3:08 (jazzmusicarchives) | Piano trio |
Dated candidates: 10 (plus Andrews unconfirmed). Not pursued: Joni James 1961, Peggy Lee 1961 (pop vocal, no dates read).

### 232. What Is There to Say (aim 6–8)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Connecticut Yankees, Rudy Vallée (**earliest**) | | 1933-11-24 | DAHR BS-78590 (snippet) | Victor | Vallée compilations | 2:40–3:20 | Dance band |
| Bud Freeman & his Windy City Five | Bunny Berigan, Claude Thornhill, Eddie Condon, Cozy Cole | 1935-12-04 | DAHR Decca 60190 (snippet) | Decca 18113 | *Complete Commodore & Decca*-type compilations | 2:40–3:20 | Swing |
| Ella Fitzgerald & Ellis Larkins | | 1954-03-29/30 | Wikipedia | *Songs in a Mellow Mood* (Decca) | same | 3:00–4:00 | Vocal jazz |
| Nat King Cole | Juan Tizol, Willie Smith, Harry Edison, Stuff Smith | 1956-08/09 (day not found) | Wikipedia | *After Midnight* (Capitol, bonus track) | *After Midnight: The Complete Session* | 2:30–4:00 | Vocal / small group |
| Sonny Rollins | Sonny Clark, Paul Chambers, Roy Haynes | 1957-06 (11, 12 or 19) | Wikipedia | *The Sound of Sonny* (Riverside) | same | 4:50–5:00 | Hard bop |
| Bill Evans Trio | Sam Jones, Philly Joe Jones | 1958-12-15 | Wikipedia | *Everybody Digs Bill Evans* (Riverside) | same | 4:40–4:55 | Post-bop piano trio |
| Gerry Mulligan Quartet | Art Farmer, Bill Crow, Dave Bailey | 1959-01-15 | Wikipedia | *What Is There to Say?* (Columbia) | same | 4:00–6:00 | Cool jazz |
| Dizzy Gillespie with Johnny Richards Orch. | Dizzy Gillespie tp, Johnny Richards arr/cond, Paul Smith p, Jack Cascales b, Specs Wright d, strings, harp, flute | 1950-10-31 | MusicFactsDB https://musicfactsdb.com/Recording/Index/15195703 | *The Dizzy Gillespie Story* (Savoy, first released 1957 per MusicFactsDB) | same / *Chronological Classics 1949-1950* | 2:45 | Bebop / strings |
| Beverly Kenney | | 1957-12-02 (snippet) | DAHR Decca matrix 103871 https://adp.library.ucsb.edu/index.php/matrix/refer/2000322173 (date from search snippet; page not fetchable) | *Beverly Kenney Sings for Playboys* (Decca DL 8743, 1958) | same | | Vocal jazz |
| André Previn | André Previn p | 1958-08-12/13, 20, 30 (album sessions, Los Angeles) | Wikipedia https://en.wikipedia.org/wiki/Andr%c3%a9_Previn_Plays_Songs_by_Vernon_Duke | *André Previn Plays Songs by Vernon Duke* (Contemporary, 1958) | same | 3:58 | Solo piano |
Dated candidates: 10. Not used: Artie Shaw (Victor PBS-055185, 1940; DAHR page 403, no date in snippet), Emil Coleman/Jerry Cooper (Columbia W152586, no date seen), Eileen Farrell (no date).

### 233. Cottontail (aim 8–9)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington Famous Orch. (**earliest**) | Ben Webster, Jimmy Blanton | 1940-05-04 | JS; DAHR; Wikipedia | Victor | *Never No Lament* / Blanton–Webster | 3:00–3:20 | Swing |
| Flip Phillips | Charlie Shavers, Oscar Peterson, Ray Brown | 1952-06 (day unconfirmed) *partial* | search snippets | Clef/Mercury 78 | *The Clef Years* | 3:00–3:30 | JATP swing |
| Clark Terry | Hodges, Gonsalves | 1957-09-06 | Wikipedia | *Duke with a Difference* | same | 6:40–7:10 | Mainstream |
| Lambert, Hendricks & Ross | | 1960 (May–Aug) *partial* | search snippet | *Sing Ellington* (Columbia) | *Sing Ellington* / *Everybody's Boppin'* | 2:30–3:30 | Vocalese |
| Louis Armstrong & Duke Ellington | | 1961-04 (3 or 4) | Wikipedia | *Together for the First Time* (Roulette) | *The Great Summit* | 3:30–3:50 | Trad / swing |
| Wes Montgomery | Hank Jones, Ron Carter, Ray Barretto, Lex Humphries | 1961-08-04 | Wikipedia | *So Much Guitar!* (Riverside) | same | 3:30–3:45 | Hard bop guitar |
| Ella Fitzgerald & Duke Ellington | | 1965-10-18/20 | Wikipedia | *Ella at Duke's Place* (Verve) | same | 3:30–3:50 | Vocal / big band |
| Duke Ellington Famous Orch. (live, Crystal Ballroom, Fargo ND) | Ben Webster, Jimmy Blanton, Ray Nance and band | 1940-11-07 | Wikipedia https://en.wikipedia.org/wiki/Duke_Ellington_at_Fargo,_1940_Live ; Concertzender https://www.concertzender.nl/?p=322025 (both via search snippet; personnel not read, only the band) | *Duke Ellington at Fargo, 1940 Live* (first issued 1978) | same / *The Duke at Fargo 1940* | ~3:06 | Swing, live dance date |
| Ella Fitzgerald & Duke Ellington Orch. | | released 1957 (album sessions 1957-06-25 to 10-17; per-track day not found) | Wikipedia https://en.wikipedia.org/wiki/Cotton_Tail (lists the tune on this album, 1957); album page https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_the_Duke_Ellington_Song_Book | *Ella Fitzgerald Sings the Duke Ellington Song Book* (Verve, 1957) | same | | Vocal / big band (scat) |
| Harry James and his New Swinging Band | | released 1959 (session date not found) | Wikipedia https://en.wikipedia.org/wiki/Cotton_Tail | *Harry James and His New Swingin' Band* (MGM SE-3778, 1959) | same | | Big band |
Conflict: Wikipedia's recordings list dates the LHR tune "August 6, 1959" on *Everybody's Boppin'*, but a discography seen in a snippet puts "Cotton Tail" in 1960 sessions (May 9 / June 2) and a CD listing treats it as a reissue bonus from the 1960 *Sing Ellington* sessions; the 1959 date is not supported, row stays "1960".
Dated candidates: 10.

### 234. Ill Wind (aim 6–8)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Eddy Duchin Orch., Harold Arlen (**earliest**) | | 1934-02-28 | DAHR BS-81755 (snippet) | Victor | Duchin / Arlen compilations | 2:40–3:20 | Dance band |
| Frank Sinatra | Nelson Riddle | 1955-02-16 | Wikipedia | *In the Wee Small Hours* (Capitol) | same | 2:50–3:30 | Vocal |
| Art Blakey's Jazz Messengers | Byrd, Mobley, H. Silver, Watkins | 1956-04-06 or 05-04 *partial* | Wikipedia | *Originally* (Columbia, 1982) | *The Jazz Messengers* (CD reissue) | 2:50–3:00 | Hard bop |
| Billie Holiday | | 1956-08-14 | bloggingtonybennett | Verve | *All or Nothing at All* | 3:00–4:00 | Vocal jazz |
| Ben Webster | Peterson, Ellis, Brown, Levey | 1957-10-15 | Wikipedia | *Soulville* (Verve) | same | 3:20–3:35 | Swing / tenor |
| Horace Silver Quintet | | 1958-01-13 *partial* | MusicFactsDB snippet | *Further Explorations* (Blue Note) | same | 5:00–7:00 | Hard bop |
| Lee Morgan | McLean, Mobley, Hancock, Ridley, Higgins | 1965-09-18 | Wikipedia | *Cornbread* (Blue Note, 1967) | same | 7:50–8:05 | Hard bop |
| Milt Jackson | Benny Golson ts, Art Farmer tp, Tommy Flanagan p, Paul Chambers b, Connie Kay d (personnel from a Wikipedia mirror via search) | 1958-12-28/29 (Nola's Penthouse, New York) | Wikipedia https://en.wikipedia.org/wiki/Bags%27_Opus (via search snippet) | *Bags' Opus* (United Artists, 1959) | same / *Bean & Bags + Bags' Opus* | ~4:28 | Hard bop, opening track |
| Oscar Peterson Trio | Oscar Peterson p, Ray Brown b, Ed Thigpen d | 1959-07-14 to 08-09 (Universal Recorders, Chicago) | Wikipedia https://en.wikipedia.org/wiki/Oscar_Peterson_Plays_the_Harold_Arlen_Songbook (track 12 "Ill Wind") | *Oscar Peterson Plays the Harold Arlen Song Book* (Verve, May 1960) | same | | Piano trio |
Conflict: MusicFactsDB (https://musicfactsdb.com/Work/Index/9354509) gives Eddy Duchin's record as 1934-03-21; the current first-recording date (1934-02-28) comes from a DAHR snippet. MusicFactsDB also lists Lena Horne 1942-04-03 and Feb 1945 (no album/source read). Benny Carter, Victor BS-066793, 1941-10-16 per DAHR (snippet) was not issued under that matrix, so not listed as a candidate. Thad Jones 1956: the album *The Magnificent Thad Jones* (1956-07-14) has no "Ill Wind" track, so rejected.
Dated candidates: 9 (fewer than 8 not applicable). Lee Morgan 1965 also appears in MusicFactsDB as released Jan 1967.

### 235. You and the Night and the Music (aim 5–6)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Richard Himber Orch., Libby Holman (**earliest**) | | 1934-12-19 | DAHR BS-86484 (snippet) | Victor 24839 | Holman / 1934 compilations | 2:40–3:20 | Dance band |
| Shelly Manne & His Men | Marty Paich (p) | 1953-04-06 | radioswissjazz | *The West Coast Sound* (Contemporary) | same | 3:00–6:00 | West Coast |
| Chet Baker | Herbie Mann, Pepper Adams, Bill Evans, Chambers | 1958-12-30 or 1959-01-19 *partial* | Wikipedia | *Chet* (Riverside) | same | 4:30–6:00 | Cool / ballad |
| Keith Jarrett Trio | Peacock, DeJohnette | 1986-07-13 *partial* | search snippet | *Still Live* (ECM) | same | 8:00–14:00 | Contemporary piano trio |
| Lennie Niehaus Octet | Stu Williamson tp, Bob Enevoldsen valve tb, Lennie Niehaus as, Bill Holman ts, Jimmy Giuffre bs, Pete Jolly p, Monty Budwig b, Shelly Manne d | 1955-01-11, 01-26, 02-15 (album sessions, Los Angeles; track's own day not given) | jazzdisco.org https://www.jazzdisco.org/lennie-niehaus/catalog/ | *Lennie Niehaus Vol. 3: The Octet #2* (Contemporary C3503, 1955) | same | 2:28–2:33 (sources differ) | West Coast octet |
| Bill Evans Trio with Freddie Hubbard, Jim Hall | Bill Evans p, Freddie Hubbard tp, Jim Hall g, Percy Heath b, Philly Joe Jones d | 1962-07-16/17 | Wikipedia https://en.wikipedia.org/wiki/Interplay_(Bill_Evans_album) | *Interplay* (Riverside RLP-445, June 1963) | same | 7:04 | Post-bop |
| Julie London | Dick Reynolds arr/cond | 1960-08 (Capitol Studios, Los Angeles) | Wikipedia https://en.wikipedia.org/wiki/Around_Midnight | *Around Midnight* (Liberty LRP-3164, 1960) | same | 2:40 | Vocal |
| Paul Motian | Paul Motian d, Bill Frisell g, Joe Lovano ts, Charlie Haden b | 1989-09 (RPM Sound, New York) | Wikipedia https://en.wikipedia.org/wiki/On_Broadway_Volume_2 | *On Broadway Volume 2* (JMT, 1989/1990) | same | 5:32 | Contemporary jazz |
| Ron Carter | Stephen Scott p, Lewis Nash d, Steve Kroon perc | 1997-01-14 (Van Gelder Studio) | Wikipedia https://en.wikipedia.org/wiki/The_Bass_and_I | *The Bass and I* (Somethin' Else / Blue Note, 1997) | same | 5:36 | Contemporary trio |
Undated: Tommy Dorsey 1950. Mal Waldron's *You and the Night and the Music* (Paddle Wheel, 1983-12-09, King Studios Tokyo, Wikipedia https://en.wikipedia.org/wiki/You_and_the_Night_and_the_Music_(Mal_Waldron_album)): the page's track list excerpt did not show this tune, so it is not counted. Kenny Burrell *Night Song* (1968-69) does not contain it (rejected). Chet Baker session date: sources disagree (1958-12-30 vs 1959-01-19), kept as in the row.
Dated candidates: 9.

### 236. Ol' Man River (aim 9–10)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| "Kenn" Sisson Orch., Irving Kaufman (**earliest**) | | 1927-12-27 | Wikipedia | | rare; may be absent | 2:50–3:20 | Dance band |
| Paul Whiteman Orch. | Bing Crosby, Bix Beiderbecke | 1928-01-11 | Victor BVE-41607 (snippet) | Victor | *The Roaring Twenties* | 3:00–3:30 | Dance band |
| Bix Beiderbecke and His Gang | | 1928-07-07 | DAHR W400994 (snippet) | OKeh | Bix compilations | 3:00–3:30 | Early jazz |
| Horace Henderson Orch. | Red Allen, Hawkins | 1933-10-03 | DAHR W265152 (snippet) | Columbia / Decca 18172 | *Blue Rhythm* | 2:50–3:20 | Swing |
| Cootie Williams & His Rug Cutters | Duke Ellington (p) | 1938-04-04 | DAHR; 45worlds | Vocalion 4086 | *Reefer Madness* | 2:50–3:20 | Swing |
| Django Reinhardt & Stéphane Grappelli | | 1947-11 (two sessions) | JS | | *Intégrale Django Reinhardt Vol. 15* | 2:40–3:30 | Gypsy jazz |
| Gene Ammons | | 1961-01-27 | Wikipedia | *Jug* (Prestige) | same | 5:00–8:00 | Soul jazz |
| Jimmy Smith | Oliver Nelson arr/cond, big band (Phil Woods, Joe Newman, Doc Severinsen, Urbie Green etc.), George Duvivier b, Ed Shaughnessy d | 1962-03-26/28 (Van Gelder Studio; updated, was "release only"; tracks 1-4 are the big-band ones, per-track day not given) | Wikipedia https://en.wikipedia.org/wiki/Bashin%27:_The_Unpredictable_Jimmy_Smith | *Bashin': The Unpredictable Jimmy Smith* (Verve V6-8474, May 1962) | same | 3:56 (track 2) | Organ + big band |
| Kenny Dorham Quintet | Jimmy Heath ts, Kenny Drew p, Jimmy Garrison b, Art Taylor d | 1960-12-09 (New York) | Wikipedia https://en.wikipedia.org/wiki/Showboat_(Kenny_Dorham_album) | *Showboat* (Time 52024, Jan 1961) | same | 4:14 | Hard bop |
Dated candidates: 9. Not used: Tony Bennett & Count Basie (page lists 1958-12-30 but album unclear), Ray Charles 1963 EP, Maynard Ferguson 1960 and Coleman Hawkins (no dates read); Brubeck à la mode does not contain the tune.

### 237. Day Dream (aim 5–6)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Johnny Hodges Orch. (**first**) | Duke Ellington/Strayhorn (p) | 1940-11-02 | Wikipedia; DAHR | Bluebird B-11021 | *Passion Flower 1940–46* | 2:50–3:20 | Swing |
| Johnny Hodges, Leroy Lovett (celeste) | | 1952-01 (13 or 17) *partial* | jazzdisco | Clef/Norgran | *Memories of Ellington* | 2:50–3:30 | Mainstream |
| Steve Lacy | Wynton Kelly, Neidlinger, Dennis Charles | 1957-11-01 | Wikipedia | *Soprano Sax* (Prestige) | same | 4:15–4:30 | Hard bop / soprano |
| Ella Fitzgerald | | 1957-06/10 *partial* | Wikipedia | *Duke Ellington Song Book* (Verve) | same | 3:00–5:00 | Vocal |
| Duke Ellington Orch. | Hodges | 1967-08-28 to 11-15 *partial* | Wikipedia | *…And His Mother Called Him Bill* | same | 4:15–4:30 | Big band |
| Duke Ellington Orch. | Ray Nance, Hodges, Hamilton, Gonsalves, Carney, Woode, Woodyard (band list, per-track soloists not given) | 1956-02-07/08 (Universal Recording, Chicago) | Wikipedia https://en.wikipedia.org/wiki/Duke_Ellington_Presents... | *Duke Ellington Presents...* (Bethlehem, 1956) | same | 3:39 | Big band |
| June Christy | Pete Rugolo arr/cond; Shelly Manne d, Bob Cooper ts, Bud Shank as | 1955-07-26; 1956-01-09, 16, 23, 30 and 1956-05-23 (album sessions, per-track day not given) | Wikipedia https://en.wikipedia.org/wiki/The_Misty_Miss_Christy | *The Misty Miss Christy* (Capitol, 30 Jul 1956) | same | 2:59 | Vocal jazz |
| Billy Strayhorn | Billy Strayhorn p, Paris String Quartet | 1961-05 (Barclay Studios, Paris) | Wikipedia https://en.wikipedia.org/wiki/The_Peaceful_Side | *The Peaceful Side* (United Artists Jazz, 1963) | same / *The Peaceful Side of Billy Strayhorn* | 4:01 | Piano with strings |
| Duke Ellington's jazz violin session | Ray Nance vn (feature), Stéphane Grappelli vn, Svend Asmussen vla, Duke Ellington p, Billy Strayhorn p, Paul Gonsalves ts, Russell Procope as | 1963-02-22 (Barclay, Paris; unreleased until 1976) | Wikipedia https://en.wikipedia.org/wiki/Duke_Ellington%27s_Jazz_Violin_Session | *Duke Ellington's Jazz Violin Session* (Atlantic, 1976) | same | 3:11 | Swing / violin |
Notes: Wikipedia's *Day Dream* article gives Hodges' *Memories of Ellington* as 1954 (our row says 1952-01 from jazzdisco; conflict unresolved). The Hodges/Strayhorn Verve album (1961-12-11/12) is not shown to contain the tune on its Wikipedia page, so not counted. Not pursued (no dates read): Jo Stafford *Jo + Jazz* 1960, Sarah Vaughan 1979, Betty Carter 1993/94.
Dated candidates: 9.

### 238. Stars Fell on Alabama (aim 8–9)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Guy Lombardo Royal Canadians (**earliest**) | Carmen Lombardo | 1934-08-27 | Wikipedia | Decca 104 | Lombardo compilations | 2:50–3:20 | Dance band |
| Benny Goodman Orch. | | 1934-09-11 | JS; MusicFactsDB | | *1934–1935* | 2:50–3:20 | Swing |
| Jack Teagarden | Benny Goodman (cl) | 1934-09-18 | search snippet | | Teagarden compilations | 2:50–3:20 | Swing / trad |
| Richard Himber Orch. | Joey Nash | 1934-10-05 | DAHR (snippet) | Victor | | 2:40–3:20 | Dance band |
| Louis Armstrong All-Stars | Teagarden | 1947 (Boston Symphony Hall; day not found) | JS | | *Satchmo at Symphony Hall* | 4:00–6:00 | Trad |
| Stan Getz | Jimmy Raney, Duke Jordan | 1952-12 (12 or 29) | Wikipedia | Clef MGC 137 | *Stan Getz Plays* | 3:15–3:30 | Cool |
| Ben Webster | Teddy Wilson | 1955-02-03 *partial* | Wikipedia | CD only, 1995 | *Music for Loving* (Polygram) | 4:30–4:45 | Ballad with strings |
| Frank Sinatra | Nelson Riddle | 1956-11 (15–28) | Wikipedia | *A Swingin' Affair!* (Capitol) | same | 2:30–3:10 | Vocal |
| Ella Fitzgerald & Louis Armstrong | Oscar Peterson p, Herb Ellis g, Ray Brown b, Buddy Rich d | 1956-08-16 (Capitol Studios, Hollywood) | Wikipedia https://en.wikipedia.org/wiki/Ella_and_Louis | *Ella and Louis* (Verve MGV 4003, Oct 1956) | same | 3:34 | Vocal duet / jazz |
| Billie Holiday | Billie Holiday recording unit (personnel not given on source) | 1957-01-08 (Capitol Studios, Los Angeles) | billieholiday.be https://billieholiday.be/song/0237_stars_fell_on_alabama.html (issued Verve MGV 8257) | *Songs for Distingué Lovers* (Verve MGV 8257, 1957; album title per a search result listing, not on the source page) | same | 4:30 | Vocal jazz |
Dated candidates: 10.

### 239. St. James Infirmary (aim 8–9)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Fess Williams Royal Flush Orch., "Gamblers' Blues" (**earliest**) | | 1927-02-25 | JS | | Williams compilations | 2:50–3:20 | Early jazz |
| Louis Armstrong & Savoy Ballroom Five | Earl Hines | 1928-12-12 | DAHR W402225 | OKeh | Armstrong Hot Five/Seven | 3:00–3:30 | Early jazz |
| Harlem Hot Chocolates / Hotsy Totsy Gang | Ellington band, Mills vocal | 1930 (day not found) | JS | | *Irving Mills Vol. 2* | 2:50–3:20 | Dance band |
| Artie Shaw Orch., Hot Lips Page | Ray Conniff | 1941-11-12 | DAHR BS-068195/6 (snippet) | Victor 27895 | Shaw compilations | 2:50–3:20 | Swing |
| Louis Armstrong All-Stars | Jack Teagarden | 1947 (Town Hall; day not found) | JS | | *Complete Town Hall Concert* | 4:00–6:00 | Trad (live) |
| Lou Rawls | | 1963 (year only) | Wikipedia | | *Black and Blue* | 4:00–5:30 | Soul jazz |
| Jack Teagarden Orch. | | 1941-05-26 (snippet) | DAHR Decca matrix DLA 2414 https://adp.library.ucsb.edu/index.php/matrix/refer/2000268837 (date only from search snippet; page not fetched) | Decca | Teagarden compilations (e.g. *1941-1943*; not confirmed) | | Swing / Teagarden vocal |
| Kid Ory's Creole Jazz Band | Teddy Buckner cnt, Kid Ory tb, Pud Brown cl, Lloyd Glenn p, Julian Davidson g, Ed Garland b, Minor Hall d | 1953-07-17 (Los Angeles) | jazzdisco.org https://www.jazzdisco.org/kid-ory/discography/ | *Kid Ory's Creole Jazz Band 1953* (Good Time Jazz L-21, 1954) | same / *This Kid's the Greatest!* | | New Orleans revival |
| Bobby "Blue" Bland | Joe Scott tp/arr, Melvin Jackson tp, Teddy Reynolds p, Wayne Bennett g, Hamp Simmons b, Jabo Starks d | 1960-11-12 (Universal Recording, Chicago) | Wikipedia https://en.wikipedia.org/wiki/Two_Steps_from_the_Blues | *Two Steps from the Blues* (Duke, 1 Jan 1961) | same | 2:26 | Blues / soul-blues (not jazz) |
Undated: Django Reinhardt in Rome 1949/50. Cab Calloway (Brunswick E35882, 1931 per Wikipedia; DAHR date not seen) not counted.
Dated candidates: 9.

### 240. Someday My Prince Will Come (aim 7–8)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Adriana Caselotti (**earliest**) | | 1937 | Wikipedia | Victor J-8 (1938) | *Snow White* soundtrack | 2:00–3:00 | Film |
| Dave Brubeck Quartet | Paul Desmond | 1957 (Jun 29/30, Aug 8) *partial* | Wikipedia | *Dave Digs Disney* (Columbia) | same | 5:00–8:00 | Cool |
| Bill Evans Trio | LaFaro, Motian | 1959-12-28 | Wikipedia | *Portrait in Jazz* (Riverside) | same | 4:55–5:00 | Piano trio |
| Miles Davis Sextet | Mobley, Coltrane, Kelly, Chambers, Cobb | 1961-03 (7/20/21) *partial* | Wikipedia | *Someday My Prince Will Come* (Columbia) | same | 9:00–9:05 | Post-bop |
| Paul Desmond | Hancock, Carter, Sebesky | 1968-10/12 *partial* | Wikipedia | *Summertime* (CTI) | same | 3:00–6:00 | Jazz / bossa |
| Cassandra Wilson | Breit, Regina Carter, Plaxico | 1997-12 to 1998-09 *partial* | Wikipedia | *Traveling Miles* (Blue Note) | same | 3:50–3:55 | Contemporary vocal |
| Ron Carter | Stephen Scott p, Lewis Nash d, Steve Kroon perc | 1997-01-14 (Van Gelder Studio; updated from year only) | Wikipedia https://en.wikipedia.org/wiki/The_Bass_and_I | *The Bass and I* (Somethin' Else / Blue Note, 1997) | same | 7:25 | Contemporary trio |
| Wynton Kelly Trio | Wynton Kelly p, Paul Chambers b, Jimmy Cobb d | 1961-07-20 (Bell Sound, New York; track 1 of the CD per Wikipedia) | Wikipedia https://en.wikipedia.org/wiki/Someday_My_Prince_Will_Come_(Wynton_Kelly_album) | *Someday My Prince Will Come* (Vee-Jay, 1961) | same | 3:02 | Piano trio |
| Mimi Benzell | | 1951-04-04 (New York) (snippet) | DAHR Decca matrix 80822 https://adp.library.ucsb.edu/index.php/matrix/refer/2000309039 (date from search snippet) | Decca | unlikely on Spotify | | Vocal (pop/classical), non-jazz |
Details added: Dave Brubeck's tune is track 5 of *Dave Digs Disney* (8:15), sessions 1957-06-29/30 and 08-08, Brubeck p, Desmond as, Norman Bates b, Joe Morello d (Wikipedia https://en.wikipedia.org/wiki/Dave_Digs_Disney). Miles Davis: sessions 1961-03-07, 20, 21 (track-level date not given), title track 9:02, Coltrane and Mobley both on it per Wikipedia https://en.wikipedia.org/wiki/Someday_My_Prince_Will_Come_(Miles_Davis_album).
Not counted: Donald Byrd with Clare Fischer and strings. jazzdisco.org (https://www.jazzdisco.org/donald-byrd/discography/) dates the session "circa May-June 1959", Los Angeles, issued only on *September Afternoon* (Discovery DS-869, 1983). This does not support JS's "1957" for Byrd and it is a late issue. A search note says "the first jazz version was by singer Ruth Price in 1951"; no 1951 Price recording could be found (her Kapp debut is 1955) so that is not used. No recording earlier than the 1937 soundtrack found (a Victor PBS-019323 "technical staff" entry exists on DAHR, date not seen).
Dated candidates: 9.

## Spotify matching

Done 2026-11-13: one search call with 93 query lines (`queries.txt` / `search.txt` in the session's
`match/231-240` folder) and one re-search call with 8 lines (`queries2.txt` / `search2.txt`) for candidates
that found nothing plus two new ones (Arlen 1934, the Ellington violin-session "Cotton Tail"). No DAILY CAP
or RATE LIMITED, so no lines are left to run. Recordings per tune: 0 → 82. `tracks:verify -- 231-240`: 8
flags, all title spellings (see the end of this section).

- **231 Just Squeeze Me (8):** matched "Subtle Slough" 1941-07-03 (*The Great Ellington Units*, 3:18, credited
  Rex Stewart and His Orchestra / Duke Ellington; first recording, DAHR date re-checked: Bluebird B-11258,
  released 1941-08-15), Miles Davis 1955-11-16 (*Miles: The New Miles Davis Quintet*, 7:28), Clark Terry
  1957-09-06 (*Duke with a Difference*, 6:15; WP gives Sept 6 for track 4), Ella 1957 (*Duke Ellington Song
  Book*, 4:16; WP gives only the June–October 1957 span), Chris Connor released 1958 (*A Jazz Date with Chris
  Connor*, 4:16; `dateIsRelease`, WP Chris Connor discography), Shelly Manne 1959-09 (*The Vinyl Masters: At
  the Black Hawk Vol. 4*, 13:04; WP gives Sept 22–24, 1959), Claude Bolling 1959-11-19 (*Claude Bolling Plays
  Duke Ellington (Mono Version)*, 3:12), Armstrong/Ellington 1961-04 (*The Great Summit – The Master Tapes*,
  3:58). Not found: the Ellington Victor side of 1946-07-09 (only live and compilation tracks of unclear
  source). Not queried: Ernie Andrews (date unconfirmed).
- **232 What Is There to Say (10):** matched Connecticut Yankees/Rudy Vallée 1933-11-24 (single "What Is There
  To Say", 3:25; a reissue of uncertain provenance, accepted because title, artist and a 78-length fit and
  no better release turned up; DAHR gives Victor 24476; first recording), Bud Freeman 1935-12-04 (Complete
  Jazz Series 1928-1938, 3:31, track title carries "12-04-35"), Gillespie/Johnny Richards 1950-10-31 (*The
  Dizzy Gillespie Story*, 2:46), Ella/Larkins 1954-03 (*Songs in a Mellow Mood*, 3:20), Nat King Cole 1956
  (*After Midnight: The Complete Session*, 3:36; WP gives Aug–Sept 1956), Rollins 1957-06 (*The Sound of Sonny*,
  4:52), Beverly Kenney 1957-12-02 (*Beverly Kenney Sings for Playboys*, 3:54; DAHR snippet), Previn 1958-08
  (*André Previn Plays Vernon Duke*, 3:55), Bill Evans 1958-12-15 (*Everybody Digs Bill Evans*, 4:55),
  Mulligan 1959-01-15 (*What Is There to Say?*, 4:03; WP's recording-dates list gives Jan 15 for track 1).
- **233 Cottontail (8):** matched Ellington 1940-05-04 (*Never No Lament*, 3:11; first recording), Ellington
  1956-02 (*Duke Ellington Presents*, 2:54; a find from the Fargo query, WP gives Feb 7–8, 1956), Ella 1957
  (*Song Book*, 3:26), Clark Terry 1957-09-06 (6:54), Lambert, Hendricks & Ross 1960 (*The Hottest New Group
  in Jazz*, 2:59), Armstrong/Ellington 1961-04 (3:42), Wes Montgomery 1961-08-04 (*So Much Guitar!*, 3:38),
  Ella/Ellington 1965-10 (*Ella at Duke's Place*, 3:41, found on the re-search).
  **LHR date:** the Spotify track is a CD bonus on *The Hottest New Group in Jazz*; WP's album page says the
  CD adds the 1960–61 LPs, and the track belongs to *Lambert, Hendricks & Ross Sing Ellington* (Columbia CL
  1510; bsnpubs lists "Cottontail" on it). Fresh Sound's page for that album gives the recording year 1960
  and the personnel (Ike Isaacs trio); a mediatheque.be listing (snippet; the page refused connections)
  gives May, June and August 1960. WP's *Cotton Tail* list date "August 6, 1959, *Everybody's Boppin'*" is
  not supported: the 1959 LP has no "Cotton Tail" and *Everybody's Boppin'* is a later compilation. So
  `recorded: '1960'`. Not found: Fargo 1940 (twice; only studio tracks), the violin-session "Cotton Tail"
  1963 (re-search found only the 1940 track). Left out: Harry James 1959 (hits of 2:48, 3:17, 3:19 on
  compilations, none tied to the MGM album), Flip Phillips (no hits; day also unresolved).
- **234 Ill Wind (8):** matched Sinatra 1955-02-16 (*In the Wee Small Hours*, 3:46; WP's session table puts
  side 2 track 4 = track 12 on Feb 16 with Harry Edison and Skeets Herfurt, who solo on it), Blakey 1956
  (*The Jazz Messengers*, 2:51; track 9, first issued on *Originally* 1982, from the April 6 or May 4
  sessions), Billie Holiday 1956-08-14 (*All or Nothing at All*, 6:17; billieholiday.be song and session
  pages), Ben Webster 1957-10-15 (*Soulville*, 3:34), Horace Silver 1958-01-13 (*Further Explorations*, 6:56),
  Milt Jackson 1958-12 (*Bags' Opus*, 4:29; Dec 28–29), Oscar Peterson 1959 (*Plays the Harold Arlen Song
  Book*, 2:33; July 14–Aug 9, 1959), Lee Morgan 1965-09-18 (*Cornbread*, 7:59).
  **First recording:** changed to Harold Arlen with Arthur Schutt, 1934-02-06 (see Per-song findings): a DAHR
  snippet shows matrix and date, it was issued (Victor 24569), and it is the same Arlen–Koehler song. Not on
  Spotify with confidence: the re-search found Arlen tracks of 3:03 ("Porter and Arlen Play Their
  Classics") and 3:34 ("The Elegant Eddy Duchin"), neither tied to a session, so no recording carries
  `isFirstRecording`. Duchin 1934-02-28 left out: compilations give 3:05 and 3:47–3:53 versions, so the
  1934 Victor side can't be told apart.
- **235 You and the Night and the Music (7):** matched Himber/Libby Holman 1934-12-19 (*Libby Holman: Moanin'
  Low*, 2:51; first recording), Shelly Manne 1953-04-06 (*The West Coast Sound, Vol. 1*, 3:09; WP gives track
  5 on April 6), Lennie Niehaus 1955 (*Vol. 3: The Octet #2*, 2:32; jazzdisco gives three 1955 sessions),
  Chet Baker 1959-01-19 (*Chet (Mono)*, 4:06; WP puts track 9 on Jan 19, so the research row's 1958/1959
  conflict is settled), Julie London 1960-08 (*Around Midnight*, 2:39), Bill Evans 1962-07 (*Interplay*,
  7:05), Keith Jarrett 1986-07-13 (*Still Live*, 19:08; Spotify joins the tune with the "Extension" and
  "Someday My Prince Will Come" into one track, so the track is used here only). Not found: Ron Carter *The
  Bass and I* (twice). Left out: Paul Motian (only *Standards Plus One*, 5:35, a compilation not tied to *On
  Broadway Vol. 2*).
- **236 Ol' Man River (9):** matched Whiteman/Crosby 1928-01-11 (*The Essential Bing Crosby*, 3:11; DAHR,
  MusicFactsDB), Robeson/Whiteman 1928-03-01 (*Songs from Early Broadway Musicals*, 4:01; track title carries
  "Victor 35912A", DAHR CVE-43122), Bix and His Gang 1928-07-07 (Columbia *Vol. II: At the Jazz Band Ball*,
  2:57; DAHR), Horace Henderson 1933-10-03 (*1933*, 3:11), Cootie Williams 1938-04-04 (*Swing Time – The
  Encyclopedia of Jazz Vol. 18*, 2:50; DAHR M804, Vocalion 4086), Django/Grappelli 1947-11 (*Djangologie
  Vol. 15 / 1946-1947*, 2:37; JazzStandards.com says two sessions a week apart in November 1947, and which
  one this take is from is not known), Dorham 1960-12-09 (*Jerome Kern Show Boat*, 4:14; the 1960-02-12 Spotify
  album was avoided because its date precedes the session), Ammons 1961-01-27 (*Jug*, 5:11), Jimmy Smith
  1962-03 (*Bashin'*, 3:59). Not found: Kenn Sisson 1927 (first recording, twice). DAHR does list the record
  (Brunswick E25772-E25774), added to the song's sources.
- **237 Day Dream (9):** matched Hodges 1940-11-02 (*The Great Ellington Units*, 2:59; first recording),
  Ellington 1956-02 (*Duke Ellington Presents*, 3:41), June Christy released 1956-07-30 (*The Misty Miss
  Christy*, 2:58; `dateIsRelease`, as the album's sessions run July 1955–May 1956 without per-track dates),
  Ella 1957 (3:59), Steve Lacy 1957-11-01 (*Soprano Sax*, 4:23), Strayhorn 1961-05 (*The Peaceful Side of
  Jazz*, 4:03; WP: Paris Blue Notes choir on this track, not the string quartet), Hodges with Strayhorn
  1961-12 (*Johnny Hodges with Billy Strayhorn and the Orchestra*, 3:56; WP album page gives Dec 11–12, 1961
  but no track list; the Spotify album holds the track and WP's *Day Dream* article lists that album among the
  tune's recordings), Ellington violin session 1963-02-22 (*Jazz Violin Sessions*, 3:11), Ellington 1967 (*…And His
  Mother Called Him Bill*, 4:26; Aug–Nov 1967). Left out: Hodges/Lovett 1952 (no track tied to it; date
  conflict with WP's 1954).
- **238 Stars Fell on Alabama (9):** matched Goodman 1934-09-11 (*King of Swing, Vol. I*, 3:13, credited with
  Tony Sacco, who MusicFactsDB lists as the vocalist; first issued 1994), Teagarden 1934-09-18 (*Jack
  Teagarden Stars Fell on Alabama*, 3:03, credits Goodman and Trumbauer; 45worlds listing for Brunswick 01913
  and JazzStandards.com), Himber/Joey Nash 1934-10-05 (*With Every Breath I Take*, 3:13; the "Complete Richard
  Himber Vol. 2" copy was avoided because Spotify dates it 1934-07-01), Armstrong/Teagarden at Symphony Hall
  1947-11-30 (*Satchmo at Symphony Hall*, 5:18; Louis Armstrong House Museum page), Getz 1952-12-12 (*Stan
  Getz Plays*, 3:22; WP puts track 7 on Dec 12), Ben Webster 1955-02-03 (*Music for Loving*, 4:32, the master
  rather than the 4:37 alternate), Ella & Louis 1956-08-16 (3:34), Sinatra 1956-11 (*A Swingin' Affair!*,
  2:38), Billie Holiday 1957-01-08 (*Songs for Distingué Lovers*, 4:31).
  **Left out: Guy Lombardo (first recording).** Spotify has several Lombardo tracks of 3:06–3:10 on
  compilations, but DAHR lists a later Decca remake (matrix 87186) besides the 1934 Decca 104 side, so the
  tracks can't be tied to the 1934 session.
- **239 St. James Infirmary (7):** matched Fess Williams "Gambler's Blues" 1927-02-25 (*Fess Williams
  1926-1930*, 2:54; first recording; DAHR shows Brunswick master E4598 on that date, issued on Vocalion 1087),
  Armstrong 1928-12-12 (*The Essential Louis Armstrong*, 3:20), Artie Shaw/Hot Lips Page 1941-11-12 (*The
  Essential Artie Shaw*, "Parts I & II", 6:20; DAHR BS-068195), Armstrong All Stars at Town Hall 1947-05-17
  (Naxos *Stop Playing Those Blues (1946-1947)*, 3:38, credited with Teagarden; re-search; date from the
  Louis Armstrong House Museum page), Kid Ory 1953-07-17 (*This Kid's the Greatest*, 3:17; jazzdisco lists
  that album as a reissue of this session), Bobby Bland 1960-11-12 (*Two Steps from the Blues*, 2:24), Lou
  Rawls released 1963 (*Black and Blue*, 4:42; `dateIsRelease`, WP Lou Rawls article). Not found: Harlem Hot
  Chocolates 1930. Left out: Teagarden 1941-05-26 (hits of 3:39–4:15 from different sessions, none tied to
  the Decca date).
- **240 Someday My Prince Will Come (7):** matched Caselotti 1937 (*Songs and Story: Snow White*, 1:51,
  "From Snow White … Soundtrack"; first recording), Brubeck 1957 (*Dave Digs Disney (Legacy Edition)*, 8:13;
  sessions June 29/30 and Aug 8), Bill Evans 1959-12-28 (*Portrait in Jazz*, 4:52), Miles Davis 1961-03
  (title track, 9:02), Wynton Kelly 1961-07-20 (3:06; WP puts track 1 and take 5 on July 20), Paul Desmond
  1968-10-24 (*Summertime*, 3:08; WP puts track 5 on Oct 24), Cassandra Wilson released 1999-03-23 (*Traveling
  Miles*, 3:53; `dateIsRelease`, sessions Dec 1997–Sept 1998). Not found: Ron Carter *The Bass and I*
  (twice). Jarrett's *Still Live* medley is filed under 235.

**`tracks:verify` flags (justified, need entries in `scripts/spotify-tracks.mjs`):** the seven #233 tracks
are titled "Cotton Tail" on Spotify while the catalog title is "Cottontail" (one `TITLE_ALIASES` entry,
`cottontail: 'Cotton Tail'`, would clear them); the Caselotti track is spelled "Some Day My Prince Will
Come". The "Subtle Slough" and "Gambler's Blues" tracks pass because their `originalRelease` names the
issued title.

## Doubts pass (Nov 2026)

- **#233 Cottontail (Lambert, Hendricks & Ross):** the track is the opening track of the original LP Sing Ellington (Columbia CL 1510, June 1961; bsnpubs Columbia listing), recorded May-June 1960 (AllMusic). Wikipedia's Cotton Tail list shows "Everybody's Boppin', August 6, 1959", which is another album and is not supported. The data note called it a CD bonus track; corrected, year-level date 1960 kept.
- **#234 Ill Wind:** the Duchin date is settled: Victor BS-81755 was recorded 1934-02-28; 03-21 is the release. Neither is the first recording (Harold Arlen with Arthur Schutt, 1934-02-06). Confirmed.
