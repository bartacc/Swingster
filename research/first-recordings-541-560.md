# Research notes: first recordings and recording dates (#541–#560, LIGHT tier)

Data file: [`src/data/songs-541-560.ts`](../src/data/songs-541-560.ts). Written November 2026.

**Status:** Spotify matching done on 2026-11-17 (see [Spotify matching](#spotify-matching)); 83 recordings in the data file.
Candidates are in [Pending Spotify match](#pending-spotify-match).

## Method

- JazzStandards.com page text (stubs): credits and "Listen and Compare" samples only (no dates).
- ClassicJazzStandards.com has **no page** for any tune in this batch.
- Wikipedia song/album articles (fetched; several tune articles returned 404 or are only disambiguation pages: Monk's Mood, Blues in the Closet, Alfie, Then I'll Be Tired of You, UMMG, Struttin').
- Web search snippets of UCSB DAHR, MusicBrainz-derived and discography sites for the gaps.
- Nothing is `documented`: no source read explicitly says "first recording" for any tune here.
- Dates are session dates; precision is cut to what sources agree on.

Extended research (November 2026): candidate lists extended for all 20 tunes from Wikipedia album pages (infobox "Recorded" and per-track session lists), Wikipedia song articles, jazzdisco.org (Tal Farlow, Dizzy Gillespie, Fantasy 1955-56, Blue Note 1961-62), and the MacEwan Fitt Collection (Ellington 1940). Dates seen only in search-result snippets (UCSB DAHR, MusicFactsDB, MusicBrainz, radioswissjazz.ch, 45worlds) are marked "(snippet)". Refusals: UCSB DAHR answered 403 (not retried), jazzmusicarchives.com 403, billieholiday.be refused the connection, jazzdisco.org's Pettiford page 404; no Wikipedia 429. No fetched page contained instructions. Several guessed Wikipedia album titles 404'd and were not treated as evidence (Walkin' resolved at /Walkin%27).

## Per-song findings

### 541. Chicago
- earliest-known Synco Jazz Band 1922-08-10 (Wikipedia). A Markel's Orchestra OKeh session of "August 1922" (DAHR) also exists, order unconfirmed.
### 542. Monk's Mood
- **Extended:** the April 1957 take is 1957-04-12 on Wikipedia's Monk with Coltrane page, but Thelonious Himself gives only a range (April 5 and 16) and a snippet says April 16: only the month is kept.
- earliest-known **Thelonious Monk Sextet, 1947-11-21** (Blue Note; corrected in review). Wikipedia's [Genius of Modern Music](https://en.wikipedia.org/wiki/Genius_of_Modern_Music:_Volume_1) article dates the Blue Note take to November 21, 1947 (Monk, George Taitt, Sahib Shihab, Bob Paige, Art Blakey). The agent had first picked the 1957 Riverside trio version with Coltrane and Wilbur Ware (Apr 12 vs Apr 16, 1957), which is ten years later. No source calls the 1947 take the first, so `earliest-known`.
### 543. Blues in the Closet
- earliest-known Pettiford/Babasin cellos, 1953 (May 14 session vs June 27 radio date). WARN: 1953 is before JS's year 1955 (JS dates the tune later; recording is the earlier fact).
### 544. Sister Sadie
- **Extended:** Wikipedia's song article lists Ray Charles, Genius + Soul = Jazz (1961), but that album's track list has no "Sister Sadie"; row left unconfirmed.
- earliest-known Horace Silver, 1959-08-30 (Wikipedia).
### 545. Alfie
- **Extended:** Rollins' album has no "Alfie" song track (score pieces such as "Alfie's Theme"). Carmen McRae's album sessions (Aug/Sep 1964, 1965-02-02/03) cannot all hold "Alfie"; per-track date unknown.
- earliest-known Cilla Black, autumn 1965 (year only). Rollins' album session 1966-01-26.
### 546. Warm Valley
- **Date correction (extended):** the MacEwan Fitt Collection session list (https://fittcollection.macewan.ca/node/81340) dates Victor matrix 053430-2/-3 "Warm valley" to **1940-10-17**, Chicago, not 1940-09; the 09-05 date in other snippets looks wrong. Catalog `1940-09` should become `1940-10-17`. Not an earlier recording.
- earliest-known Ellington, 1940-09 (Sept 5 Chicago per discography snippets; other dates surfaced).
### 547. Darktown Strutters Ball
- earliest-known Six Brown Brothers 1917-05-09 (Wikipedia).
### 548. Blue 'N' Boogie — `earliest-known` (changed in sweep: was null)
- `null`. Sources conflict (a Hawkins 1944 claim; Guild 1945 dates that are inconsistent, e.g. "February 29, 1945"), nothing reliable.
- **Sweep:** JazzStandards.com Groovin’ High page: sextet session Feb 9, 1945 produced “Blue ’N’ Boogie”; Guild 1001 (MusicBrainz snippet). Discounted the Hawkins 1944 claim (no source) and the impossible “February 29, 1945”.
### 549. Cabin in the Sky
- earliest-known Ethel Waters, 1940, no session date.
### 550. Pick Yourself Up
- earliest-known Fred Astaire 1936-07-26 (Wikipedia).
### 551. Then I'll Be Tired of You
- earliest-known Freddy Martin 1934-08-09 (one non-discography source); DAHR Waller 1934-08-17. Doubtful.
### 552. How Insensitive
- **Earlier dated recording found (extended):** Wikipedia's Jazz Samba Encore! page gives sessions 1963-02-08, 02-09 and 02-27 with "Insensatez (How Insensitive)" (Stan Getz, Luiz Bonfa, Jobim piano, Maria Toledo vocal), earlier than Jobim's own 1963-05-09/10 session. Catalog `firstRecording` (Jobim, 1963) should be reconsidered; no source says either is first.
- earliest-known Jobim, 1963 album, no session date.
### 553. I Love Paris
- earliest-known Bing Crosby 1953-12-31 (only dated one); Baxter and Tony Martin 1953 undated and possibly earlier.
### 554. Let It Snow
- earliest-known Vaughn Monroe, fall 1945.
### 555. You Better Go Now — `earliest-known` (changed in sweep: was null)
- `null`. Wikipedia's "first recorded" account is a stage performance and self-contradictory (1936 vs 1937 revue); Holiday 1945 is year-only.
- **Sweep:** DAHR ARC P19909 “You better go now” / Fairchild and Carroll ; Ray Gliersdorf, work title New Faces (snippet, date not shown); SHS snippet: 1936, vocal Rae Giersdorf. Wikipedia: Mayfield & Bard 1936 “first recorded performance” (undated). Holiday Decca 73008, 1945-08-14 (DAHR snippet). Set 1936 year-only.
### 556. Struttin' with Some Barbecue
- earliest-known Hot Five 1927-12-09, Chicago (DAHR OKeh W82037).
### 557. Blue Bossa
- earliest-known Joe Henderson, Page One, 1963-06-03.
### 558. UMMG
- earliest-known Ellington, 1956-02 (single secondary database).
### 559. How Long, How Long Blues
- earliest-known Carr/Blackwell 1928-06-19 (JS year 1929).
### 560. After I Say I'm Sorry
- earliest-known Sam Lanin 1926-01-15.

## Pending Spotify match

Only values read in sources are filled; blanks mean not found. "FIRST" marks the firstRecording row. "(snippet)" = date seen only in a search-result snippet. Rows added in the November 2026 extension are marked "ext".

| Tune | Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|---|
| Chicago | Synco Jazz Band (FIRST) | | 1922-08-10 | Wikipedia https://en.wikipedia.org/wiki/Chicago_(That_Toddlin%27_Town) | | | | early jazz |
| Chicago | The Georgians | | 1922-11-29 | DAHR matrix 80696 https://adp.library.ucsb.edu/index.php/matrix/refer/2000028463 | | | | dance band |
| Chicago | Frank Sinatra | Billy May arr. | 1957-08-13 (one source; album sessions 1957-10-01/03/08 are for Come Fly with Me, where it is a CD bonus track) | DNAinfo; Wikipedia https://en.wikipedia.org/wiki/Come_Fly_with_Me_(Frank_Sinatra_album) | Capitol single 1957 | Come Fly with Me (CD bonus) | 2:14 | vocal |
| Chicago | Django Reinhardt / Quintette du Hot Club de France (ext) | | 1937-04 (21st per 78discography.com, 26th per MusicBrainz-derived entries; matrix OLA 1713-1) (snippet) | 78discography.com https://78discography.com/SwingFR.htm | | Digitalised; Djangologie | | swing |
| Chicago | Judy Garland (ext) | | 1961-04-23 | Wikipedia https://en.wikipedia.org/wiki/Judy_at_Carnegie_Hall | Capitol 1961 | Judy at Carnegie Hall | 5:15 | vocal; live |
| Chicago | Oscar Peterson Trio (ext) | Oscar Peterson piano, Ray Brown bass, Ed Thigpen drums | 1961-07-27 / 08-06 (London House, Chicago; per-track date not given) | Wikipedia https://en.wikipedia.org/wiki/The_London_House_Sessions | Verve, The Trio 1961 | The Trio / The London House Sessions | 8:55 | piano trio; live |
| Chicago | Anita O'Day | | not found | JS samples only | | There's Only One... | | vocal |

Dated candidates: 6 (fewer than 8: remaining jazz versions on the song article list only names; Sinatra date from one source)

| Tune | Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|---|
| Monk's Mood | Thelonious Monk Sextet (ext; earliest, see findings) | Thelonious Monk piano, George Taitt trumpet, Sahib Shihab alto sax, Bob Paige bass, Art Blakey drums | 1947-11-21 | Wikipedia https://en.wikipedia.org/wiki/Genius_of_Modern_Music:_Volume_1 | Blue Note, Genius of Modern Music Vol. 2 (BLP 1511) | Genius of Modern Music, Vol. 1 | | bebop |
| Monk's Mood | Thelonious Monk w/ Coltrane, Ware (FIRST in old data) | Thelonious Monk piano, John Coltrane tenor sax, Wilbur Ware bass | 1957-04 (12th per Wikipedia Monk w/ Coltrane page; Himself page gives April 5 and 16 range; a snippet says 16th) | Wikipedia https://en.wikipedia.org/wiki/Thelonious_Monk_with_John_Coltrane ; https://en.wikipedia.org/wiki/Thelonious_Himself | Riverside RLP 12-235 | Thelonious Himself | 7:49 (1987 CD) | hard bop |
| Monk's Mood | Thelonious Monk Quartet with John Coltrane, Carnegie Hall (ext) | Thelonious Monk piano, John Coltrane tenor sax, Ahmed Abdul-Malik bass, Shadow Wilson drums | 1957-11-29 | Wikipedia https://en.wikipedia.org/wiki/Thelonious_Monk_Quartet_with_John_Coltrane_at_Carnegie_Hall | Blue Note 2005 | Thelonious Monk Quartet with John Coltrane at Carnegie Hall | 7:52 | hard bop; live |
| Monk's Mood | Thelonious Monk Orchestra at Town Hall (ext) | Monk piano, Donald Byrd trumpet, Eddie Bert trombone, Phil Woods alto sax, Charlie Rouse tenor sax, Pepper Adams baritone sax, Sam Jones bass, Art Taylor drums | 1959-02-28 | Wikipedia https://en.wikipedia.org/wiki/The_Thelonious_Monk_Orchestra_at_Town_Hall | Riverside 1959 | The Thelonious Monk Orchestra at Town Hall | 10:15 | big band; live |
| Monk's Mood | Wynton Marsalis (ext) | Wynton Marsalis trumpet, Wycliffe Gordon trombone, Eric Reed piano | 1993-09-17/18 and 1994-10-03/04 (album sessions; per-track date not given) | Wikipedia https://en.wikipedia.org/wiki/Standard_Time,_Vol._4:_Marsalis_Plays_Monk | Columbia 1999 | Standard Time Vol. 4: Marsalis Plays Monk | 3:02 | post-bop |

Dated candidates: 5 (fewer than 8: few other albums with Wikipedia-dated Monk's Mood found; Fortune/Liebman albums not verified)

| Tune | Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|---|
| Blues in the Closet | Pettiford/Babasin (FIRST) | Oscar Pettiford and Harry Babasin cellos, Joe Comfort bass, Arnold Ross piano, Alvin Stoller drums | 1953 (May 14, May 31 or June 1953 in various listings; unresolved) | search snippets, partial | | In a Cello Mood | | bebop |
| Blues in the Closet | Tal Farlow (ext) | Tal Farlow and Barry Galbraith guitars, Oscar Pettiford bass, Joe Morello drums | 1954-06-02 (NYC) | jazzdisco.org https://www.jazzdisco.org/tal-farlow/discography | Norgran MGN-19 / MGN-1047 | The Tal Farlow Album | | cool; guitar |
| Blues in the Closet | Bud Powell | Bud Powell piano, Ray Brown bass, Osie Johnson drums | 1956-09-23 (Fine Sound, NYC) | Wikipedia https://en.wikipedia.org/wiki/Blues_in_the_Closet_(Bud_Powell_album) | Verve 1958 | Blues in the Closet | | bebop |
| Blues in the Closet | Red Garland Trio (ext) | Red Garland piano, Sam Jones bass, Charlie Persip drums | 1961-07-19 | Wikipedia https://en.wikipedia.org/wiki/Bright_and_Breezy | Jazzland JLP 48 | Bright and Breezy | 4:23 | hard bop; piano trio |
| Blues in the Closet | Tommy Flanagan Trio (ext) | Tommy Flanagan piano, Ron Carter bass, Tony Williams drums | 1983-06-16/17 | Wikipedia https://en.wikipedia.org/wiki/Blues_in_the_Closet_(Tommy_Flanagan_album) | Baybridge 1983 | Blues in the Closet | | post-bop; piano trio |

Dated candidates: 5 (fewer than 8: obscure tune; Pettiford 1953 date unresolved)

| Tune | Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|---|
| Sister Sadie | Horace Silver (FIRST) | Blue Mitchell trumpet, Junior Cook tenor sax, Horace Silver piano, Eugene Taylor bass, Louis Hayes drums | 1959-08-30 | Wikipedia https://en.wikipedia.org/wiki/Blowin%27_the_Blues_Away | Blue Note 1959 | Blowin' the Blues Away | 6:19 | hard bop |
| Sister Sadie | Hank Crawford (ext date) | Hank Crawford alto sax, David Newman tenor sax, Leroy Cooper baritone sax, Phillip Guilbeau trumpet, John Hunt flugelhorn, Edgar Willis bass, Milt Turner drums | 1960-10-07 | Wikipedia https://en.wikipedia.org/wiki/More_Soul | Atlantic | More Soul | 4:36 | soul jazz |
| Sister Sadie | Gil Evans (ext) | Gil Evans piano; Elvin Jones, Charlie Persip drums; Ron Carter bass; Budd Johnson tenor sax | 1960-11-18 to 1960-12-15 (album session range; the page does not say which date; CD bonus track) | Wikipedia https://en.wikipedia.org/wiki/Out_of_the_Cool | Impulse! 1961 (bonus track on CD) | Out of the Cool | 6:57 | big band; post-bop |
| Sister Sadie | Ray Charles | | unconfirmed; Wikipedia's Genius + Soul = Jazz page (1960-12-26/27) has no "Sister Sadie" track | Wikipedia https://en.wikipedia.org/wiki/Genius_%2B_Soul_%3D_Jazz | Impulse! | Genius + Soul = Jazz | | soul jazz (date unconfirmed) |
| Sister Sadie | Shirley Scott (ext) | Shirley Scott organ, Henry Grimes bass, Otis Finch drums | 1961-11-17 | Wikipedia https://en.wikipedia.org/wiki/Shirley_Scott_Plays_Horace_Silver | Prestige PR 7240 | Shirley Scott Plays Horace Silver | 7:24 | soul jazz; organ trio |
| Sister Sadie | James Moody (ext) | James Moody sax/flute, Howard McGhee trumpet, Bernard McKinney trombone, Musa Kaleem baritone sax, Sonny Donaldson piano, Steve Davis bass, Arnold Enlow drums | 1961-06 (The Jazz Workshop, San Francisco) | Wikipedia https://en.wikipedia.org/wiki/Cookin%27_the_Blues | Argo LP 756 (1964) | Cookin' the Blues | 2:42 | hard bop; live |
| Sister Sadie | Les McCann Ltd (ext) | Les McCann piano, Joe Pass guitar, Paul Chambers bass, Paul Humphrey drums | 1963-10-29/30 | Wikipedia https://en.wikipedia.org/wiki/Soul_Hits | Pacific Jazz PJ 78 | Soul Hits | 4:02 | soul jazz |
| Sister Sadie | Buddy Rich Big Band (ext) | Buddy Rich drums, John Bunch piano, Barry Zweig guitar, Carson Smith bass | 1966 (year only) | Wikipedia https://en.wikipedia.org/wiki/Swingin%27_New_Big_Band | Pacific Jazz PJ 10113 | Swingin' New Big Band | 3:15 | big band |
| Sister Sadie | Dee Dee Bridgewater (ext) | Dee Dee Bridgewater vocals, Thierry Eliez piano, Hein van de Geyn bass, Andre Ceccarelli drums | 1992-12-08/10 (Paris) | Wikipedia https://en.wikipedia.org/wiki/Keeping_Tradition | Verve 1993 | Keeping Tradition | 4:37 | vocal |
| Sister Sadie | Maceo Parker | | 1991 (year only) | Wikipedia | Verve | Mo' Roots | | funk |

Dated candidates: 8 counting the Gil Evans album range and Moody month (Rich 1966 and Maceo Parker year only)

| Tune | Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|---|
| Alfie | Cilla Black (FIRST) | | 1965 autumn (Abbey Road) | Wikipedia https://en.wikipedia.org/wiki/Alfie_(Burt_Bacharach_song) | Parlophone single | | | pop |
| Alfie | Sonny Rollins (score, no "Alfie" song track) | Sonny Rollins tenor sax, J.J. Johnson trombone, Oliver Nelson arr., Kenny Burrell guitar, Roger Kellaway piano | 1966-01-26 | Wikipedia https://en.wikipedia.org/wiki/Alfie_(Sonny_Rollins_album) | Impulse! 1966 | Alfie | 10:25 (Alfie's Theme) | hard bop; film score |
| Alfie | Dee Dee Warwick (ext) | | 1966 spring (Philips Studio, Marble Arch) | Wikipedia song article | UK single B-side 1967 | | | soul |
| Alfie | Jerry Butler (ext) | | 1966-05 | Wikipedia song article | Mr. Dream Merchant (1967) | | | soul |
| Alfie | Dionne Warwick (ext) | Burt Bacharach arr. | 1966 (year only; Bell Sound, NYC) | Wikipedia https://en.wikipedia.org/wiki/Here_Where_There_Is_Love | Scepter | Here Where There Is Love | 2:43 | pop |
| Alfie | Carmen McRae | | 1964-65 (album sessions 1964-08-04, 1964-09, 1965-02-02/03; per-track date unknown) | Wikipedia https://en.wikipedia.org/wiki/Alfie_(Carmen_McRae_album) | Mainstream 1966 | Alfie | 2:43 | vocal |
| Alfie | Bill Evans Trio (ext) | Bill Evans piano, Eddie Gomez bass, Marty Morell drums | 1968-10 (Top of the Gate, NYC) | All About Jazz review https://www.allaboutjazz.com/live-at-art-dlugoffs-top-of-the-gate-bill-evans-resonance-records-review-by-larry-taylor.php | Resonance (2012) | Live at Art D'Lugoff's Top of the Gate | | piano trio; live |

Dated candidates: 4 (fewer than 8: Wikipedia lists most jazz covers without dates)

| Tune | Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|---|
| Warm Valley | Duke Ellington (FIRST) | Duke Ellington piano, Johnny Hodges alto sax, Ben Webster tenor sax, Jimmy Blanton bass, Sonny Greer drums | 1940-10-17 (Chicago; Fitt list; matrix 053430-2/-3; another listing says 1940-09-05) | MacEwan Fitt Collection https://fittcollection.macewan.ca/node/81340 | Victor 26796 | | ~3:00 | swing |
| Warm Valley | Duke Ellington, Fargo (ext) | Ellington piano, Johnny Hodges alto sax, Ben Webster tenor sax, Jimmy Blanton bass, Sonny Greer drums | 1940-11-07 (Crystal Ballroom, Fargo ND) | Wikipedia https://en.wikipedia.org/wiki/Duke_Ellington_at_Fargo,_1940_Live | Book-of-the-Month 1978 | Duke Ellington at Fargo, 1940 Live | 3:36 | swing; live |
| Warm Valley | Duke Ellington, Charles Mingus, Max Roach (ext) | Ellington piano, Charles Mingus bass, Max Roach drums | 1962-09-17 | Wikipedia https://en.wikipedia.org/wiki/Money_Jungle | United Artists 1963 | Money Jungle | 3:33 | post-bop; piano trio |
| Warm Valley | Art Farmer | Art Farmer flugelhorn, Fred Hersch piano, Ray Drummond bass, Akira Tana drums | 1982-09 | Wikipedia https://en.wikipedia.org/wiki/Warm_Valley | Concord 1983 | Warm Valley | 7:52 | contemporary |

Dated candidates: 4 (fewer than 8: few recordings found with dates; DAHR blocked)

| Tune | Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|---|
| Darktown Strutters Ball | Six Brown Brothers (FIRST) | | 1917-05-09 | Wikipedia https://en.wikipedia.org/wiki/At_the_Darktown_Strutters%27_Ball | | | | early |
| Darktown Strutters Ball | Original Dixieland Jazz Band | | 1917-05-30 | Wikipedia (same) | Columbia A-2297 | | | early jazz |
| Darktown Strutters Ball | Arthur Collins & Byron G. Harlan (ext) | | 1917-12 | Wikipedia (same) | Columbia A-2478 | | | vocal duet |
| Darktown Strutters Ball | Brown & Terry Jazzola Boys (ext) | | 1921-06 | Wikipedia (same) | OKeh 8006 | | | early jazz |
| Darktown Strutters Ball | Gid Tanner's Skillet Lickers (ext) | | 1927-03-29 | Wikipedia (same) | Columbia 15188-D | | | old-time |
| Darktown Strutters Ball | Chick Webb (ext) | | 1934-01-15 (New York) | Wikipedia (same) | Columbia CB-754 (England) | | | swing |
| Darktown Strutters Ball | Boswell Sisters (ext) | | 1934-05-23 (New York) | Wikipedia (same) | Columbia DO-1255 (Australia) | | | vocal swing |
| Darktown Strutters Ball | Phil Harris & his Orchestra (ext) | | 1937-02-27 | Wikipedia (same) | Vocalion 3565 | | | dance band |
| Darktown Strutters Ball | Ruby Newman & his Orchestra (ext) | | 1939-01-21 | Wikipedia (same) | Decca 23621 | | | swing |
| Darktown Strutters Ball | Fats Waller | | 1939-11-03 | Wikipedia (same) | Bluebird 10573 | | | swing |
| Darktown Strutters Ball | Castle Jazz Band (ext) | | 1949-01-11 | Wikipedia (same) | Castle 3 | | | revival Dixieland |
| Darktown Strutters Ball | Dave Brubeck Quartet | Brubeck piano, Paul Desmond alto sax, Gene Wright bass, Joe Morello drums | 1959 (10 Sept per MusicFactsDB snippet; Brubeck Collection groups the album with Oct 1959 tapes) | search snippets https://musicfactsdb.com/Recording/Index/2996041 | Columbia CL 1439 (1960) | Southern Scene | | cool |
| Darktown Strutters Ball | Alberta Hunter (ext) | Doc Cheatham trumpet, Vic Dickenson trombone, Frank Wess reeds, Gerald Cook piano | not found (album year 1980) | Wikipedia https://en.wikipedia.org/wiki/Amtrak_Blues | Columbia 1980 | Amtrak Blues | 5:20 | classic blues/swing |

Dated candidates: 12

| Tune | Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|---|
| Blue 'N' Boogie | Dizzy Gillespie Sextet (Guild) | Dizzy Gillespie trumpet, Dexter Gordon tenor sax, Frank Paparelli piano, Chuck Wayne guitar, Murray Shipinski bass, Shelly Manne drums | 1945-02-09 (NYC) | jazzdisco.org https://www.jazzdisco.org/dizzy-gillespie/discography/ | Guild 1001 | Groovin' High | | bebop |
| Blue 'N' Boogie | Dizzy Gillespie-Charlie Parker Quintet, Birdland (ext) | Gillespie trumpet, Charlie Parker alto sax, Bud Powell piano, Tommy Potter bass, Roy Haynes drums | 1951-03-31 | jazzdisco.org (same) | Columbia JC 34831 (1977) | Summit Meeting at Birdland | | bebop; live |
| Blue 'N' Boogie | Miles Davis All-Star Sextet (ext date) | Miles Davis trumpet, Lucky Thompson tenor sax, J.J. Johnson trombone, Horace Silver piano, Percy Heath bass, Kenny Clarke drums | 1954-04-29 | Wikipedia https://en.wikipedia.org/wiki/Walkin%27 | Prestige PRLP 7076 | Walkin' | 8:16 | hard bop |
| Blue 'N' Boogie | Wes Montgomery (ext date) | Wes Montgomery guitar, Johnny Griffin tenor sax, Wynton Kelly piano, Paul Chambers bass, Jimmy Cobb drums | 1962-06-25 (Tsubo, Berkeley) | Wikipedia https://en.wikipedia.org/wiki/Full_House_(Wes_Montgomery_album) | Riverside | Full House | 9:31 | hard bop; live |
| Blue 'N' Boogie | Dizzy Gillespie and the Double Six of Paris (ext) | Gillespie trumpet, Bud Powell piano, Pierre Michelot bass, Kenny Clarke drums | 1963-07-08 / 1963-09-20 (album sessions Paris and Chicago; per-track date not given) | Wikipedia https://en.wikipedia.org/wiki/Dizzy_Gillespie_and_the_Double_Six_of_Paris | Philips | Dizzy Gillespie and the Double Six of Paris | 3:08 | vocalese |
| Blue 'N' Boogie | Sonny Rollins (ext date) | Sonny Rollins tenor sax, Bob Cranshaw bass (tracks 2-5), Roy McCurdy drums | 1964-01-20 / 02-14 / 02-18 / 04-14 (album sessions; per-track date not given) | Wikipedia https://en.wikipedia.org/wiki/Now%27s_the_Time_(Sonny_Rollins_album) | RCA Victor | Now's the Time | 5:32 | hard bop |
| Blue 'N' Boogie | The Giants of Jazz (ext) | Dizzy Gillespie trumpet, Kai Winding trombone, Sonny Stitt sax, Thelonious Monk piano, Al McKibbon bass, Art Blakey drums | 1971-11-14 (Victoria Theatre, London) | Wikipedia https://en.wikipedia.org/wiki/The_Giants_of_Jazz_(album) | Atlantic 1972 | The Giants of Jazz | 13:50 | bebop; live |
| Blue 'N' Boogie | Gene Ammons / Sonny Stitt (ext) | Gene Ammons tenor sax, Sonny Stitt sax, Cedar Walton piano, Sam Jones bass, Billy Higgins drums | 1973-06-24 (Famous Ballroom, Baltimore) | Wikipedia https://en.wikipedia.org/wiki/God_Bless_Jug_and_Sonny | Prestige 2001 | God Bless Jug and Sonny | 16:36 | hard bop; live |

Dated candidates: 8

| Tune | Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|---|
| Cabin in the Sky | Ethel Waters (FIRST) | | 1940 | cast album listing | shellac set | | | stage |
| Cabin in the Sky | Ella Fitzgerald and Her Famous Orchestra (ext) | | 1940-11-08 (snippet) | MusicFactsDB https://musicfactsdb.com/Recording/Index/16995529 | Decca (probable) | The Complete Chick Webb & Ella Fitzgerald Decca Sessions | | swing; vocal |
| Cabin in the Sky | Claude Thornhill (ext) | Claude Thornhill piano | 1947-11-04 (snippet) | MusicFactsDB https://musicfactsdb.com/Recording/Index/5912258 | transcription | 1947 Transcription Performances | 2:10 | cool/big band |
| Cabin in the Sky | Dinah Washington | | 1961 (year only, compilation tracklist) | search | | | | vocal |
| Cabin in the Sky | Curtis Fuller (ext) | Curtis Fuller trombone, Freddie Hubbard trumpet, Hank Jones piano, Milt Hinton bass, Osie Johnson drums, Manny Albam arr. | 1962-04-24/25 (Van Gelder) | Wikipedia https://en.wikipedia.org/wiki/Cabin_in_the_Sky_(Curtis_Fuller_album) | Impulse! A-22 | Cabin in the Sky | 3:53 | big band jazz |

Dated candidates: 3 (fewer than 8: Ella and Thornhill dates snippet-only; Waters/Washington year only)

| Tune | Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|---|
| Pick Yourself Up | Fred Astaire (FIRST) | | 1936-07-26 | Wikipedia https://en.wikipedia.org/wiki/Pick_Yourself_Up | Brunswick 7717 | | | film |
| Pick Yourself Up | Anita O'Day (ext) | Paul Smith piano, Barney Kessel guitar, Joe Mondragon bass, Alvin Stoller drums, Buddy Bregman arr. | 1956-01-04 to 1956-12-20 (album range; track not dated) | Wikipedia https://en.wikipedia.org/wiki/Pick_Yourself_Up_with_Anita_O%27Day | Verve 1957 | Pick Yourself Up with Anita O'Day | 3:05 | vocal |
| Pick Yourself Up | Nat King Cole / George Shearing (ext) | Nat King Cole vocals, George Shearing piano, Ralph Carmichael arr. | 1961-12-19/22 | Wikipedia https://en.wikipedia.org/wiki/Nat_King_Cole_Sings/George_Shearing_Plays | Capitol 1962 | Nat King Cole Sings / George Shearing Plays | 3:11 | vocal; cool |
| Pick Yourself Up | Frank Sinatra / Neal Hefti (ext) | Frank Sinatra vocals, Neal Hefti arr. | 1962-04-10/11 (album dates) | Wikipedia https://en.wikipedia.org/wiki/Sinatra_and_Swingin%27_Brass | Reprise R 1005 | Sinatra and Swingin' Brass | 2:33 | vocal |
| Pick Yourself Up | Diana Krall (ext) | Krall piano, Russell Malone guitar, John Clayton bass, Jeff Hamilton drums | not found (album 1999; Avatar, NYC) | Wikipedia https://en.wikipedia.org/wiki/When_I_Look_in_Your_Eyes | Verve 1999 | When I Look in Your Eyes | 3:02 | vocal (date not found) |
| Pick Yourself Up | Ella Fitzgerald/Nelson Riddle | | 1962 (year only) | Wikipedia | | | | vocal |
| Pick Yourself Up | Nat King Cole; George Shearing (1944; 1950) | | year only | Wikipedia | | | | vocal; cool |

Dated candidates: 4 (fewer than 8: Wikipedia gives most covers by year only)

| Tune | Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|---|
| Then I'll Be Tired of You | Freddy Martin (FIRST, unconfirmed) | | 1934-08-09 | one web source (Timothy Judd blog https://thelistenersclub.com/2023/02/17 says the same) | | | | dance band |
| Then I'll Be Tired of You | Fats Waller and his Rhythm | | 1934-08-17 | DAHR BS-84106 | Victor 24708 | | | swing |
| Then I'll Be Tired of You | Don Mayfield | | 1934-08-22 | DAHR BS-83794 | | | | dance band |
| Then I'll Be Tired of You | Stanley Turrentine Quintet (ext) | Tommy Turrentine trumpet, Stanley Turrentine tenor sax, Horace Parlan piano, George Tucker bass, Al Harewood drums | 1961-01-20 (Van Gelder) | jazzdisco.org https://www.jazzdisco.org/blue-note-records/discography-1961-1962 | Blue Note (BN-LA883-J2, 1978) | Jubilee Shouts | | hard bop |
| Then I'll Be Tired of You | Herb Geller (ext) | | 2004-11-19 (London) (snippet) | radioswissjazz.ch https://www.radioswissjazz.ch/en/music-database/title/14257c6c639c13feceaecfd17945d82979f0e | | Herb Geller Plays the Arthur Schwartz Songbook | | contemporary |
| Then I'll Be Tired of You | John Coltrane | | date unconfirmed (MusicFactsDB snippet says 1958-12-26; Wikipedia's Bahia and Standard Coltrane track lists do not include it) | not accepted | Prestige | | | hard bop (date unconfirmed) |

Dated candidates: 5 (fewer than 8: Martin date unconfirmed; Coltrane date unverified)

| Tune | Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|---|
| How Insensitive | Jobim (FIRST in old data) | Antonio Carlos Jobim piano/guitar, George Duvivier bass, Edison Machado drums, Leo Wright flute, Claus Ogerman arr. | 1963-05-09/10 (A&R Studios, NYC) | Wikipedia https://en.wikipedia.org/wiki/The_Composer_of_Desafinado,_Plays | Verve | The Composer of Desafinado, Plays | 2:53 | bossa nova |
| How Insensitive | Stan Getz & Luiz Bonfa (ext; earlier, see findings) | Stan Getz tenor sax, Luiz Bonfa guitar, Antonio Carlos Jobim piano, Maria Toledo vocal | 1963-02-08 / 02-09 / 02-27 (Webster Hall; per-track date not given) | Wikipedia https://en.wikipedia.org/wiki/Jazz_Samba_Encore! | Verve V6-8523 | Jazz Samba Encore! | 3:21 | Latin; bossa nova |
| How Insensitive | Peggy Lee (ext) | Dick Hazard/Bill Holman/Shorty Rogers arr. | 1963-05 to 1963-12 (album range) | Wikipedia https://en.wikipedia.org/wiki/In_Love_Again! | Capitol 1964 | In Love Again! | 2:48 | vocal |
| How Insensitive | Wes Montgomery | Wes Montgomery guitar, Ron Carter bass, Grady Tate drums, Claus Ogerman arr. | 1966-03-17/21 (album; "Insensatez" track 6) | Wikipedia https://en.wikipedia.org/wiki/Tequila_(Wes_Montgomery_album) | Verve 1966 | Tequila | | jazz guitar |
| How Insensitive | Frank Sinatra & Jobim (ext) | Sinatra vocals, Jobim guitar/piano, Claus Ogerman arr. | 1967-01-30 / 02-01 (album dates) | Wikipedia https://en.wikipedia.org/wiki/Francis_Albert_Sinatra_%26_Antonio_Carlos_Jobim | Reprise FS 1021 | Francis Albert Sinatra & Antonio Carlos Jobim | 3:15 | vocal; bossa nova |
| How Insensitive | Pat Martino (ext date) | Pat Martino and Bobby Rose guitars, Richard Davis bass, Billy Higgins drums | 1972-03-24 (NYC) | Wikipedia https://en.wikipedia.org/wiki/The_Visit! | Cobblestone CST 9015 | The Visit! (Footprints) | 6:13 | jazz guitar |
| How Insensitive | Roy Hargrove (ext) | Roy Hargrove trumpet, Sherman Irby alto sax, Larry Willis piano, Gerald Cannon bass, Willie Jones III drums | 1999-10-04/10 (Red Barn Studio, Big Sur) | Wikipedia https://en.wikipedia.org/wiki/Moment_to_Moment_(Roy_Hargrove_album) | Verve 2000 | Moment to Moment | 5:34 | post-bop; strings |

Dated candidates: 7 (fewer than 8: most others year only)

| Tune | Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|---|
| I Love Paris | Bing Crosby (FIRST dated) | | 1953-12-31 | Wikipedia https://en.wikipedia.org/wiki/I_Love_Paris | Decca | Bing Sings the Hits | | vocal |
| I Love Paris | Ella Fitzgerald (ext date) | Buddy Bregman arr., Paul Smith piano, Barney Kessel guitar, Joe Mondragon bass, Alvin Stoller drums | 1956-02-07/09 and 1956-03-27 (album dates) | Wikipedia https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_the_Cole_Porter_Song_Book | Verve MG V-4001-2 | Cole Porter Song Book | 4:57 | vocal |
| I Love Paris | Cal Tjader (ext) | Cal Tjader vibes, Manuel Duran piano, Carlos Duran bass, Luis Miranda congas, Bayardo Velarde timbales | 1956 (jazzdisco: 1956-11; a snippet says 1956-05-24/26; conflict, year only) | jazzdisco.org https://jazzdisco.org/fantasy-records/discography-1955-1956 | Fantasy 3250 (1958) | Latin Kick | | Latin jazz |
| I Love Paris | Stan Kenton (ext) | Stan Kenton piano/conductor, Lennie Niehaus alto sax, Bill Perkins tenor sax, Jack Sheldon trumpet | 1958-09-22 (Riverside Plaza Hotel, NYC) | Wikipedia https://en.wikipedia.org/wiki/The_Stage_Door_Swings | Capitol ST 1166 | The Stage Door Swings | 2:28 | big band |
| I Love Paris | Jacky Terrasson (ext) | Jacky Terrasson piano, Ugonna Okegwo bass, Leon Parker drums | 1994-06 to 1994-08 (Clinton Studios, Power Station; per-track date not given) | Wikipedia https://en.wikipedia.org/wiki/Jacky_Terrasson_(album) | Blue Note 1994 | Jacky Terrasson | 7:30 | piano trio |

Dated candidates: 4 (fewer than 8: Wikipedia lists most covers by year only; Tjader dates conflict)

| Tune | Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|---|
| Let It Snow | Vaughn Monroe (FIRST) | Vaughn Monroe's Orchestra, Norton Sisters | 1945-10-31 (New York, snippet) | UCSB DAHR Victor matrix D5VB-0815 https://adp.library.ucsb.edu/index.php/matrix/refer/300002680 ; 45worlds agrees | RCA Victor 20-1759 | | | pop |
| Let It Snow | Woody Herman (ext date) | | 1945-12-10 (MusicBrainz snippet) | MusicBrainz via search | Columbia | | | swing |
| Let It Snow | Frank Sinatra (ext) | B. Swanson Quartet | 1950-11-05 (MusicBrainz snippet) | MusicBrainz via search | Columbia single | | 2:39 | vocal |
| Let It Snow | Dean Martin (ext date) | Gus Levene arr., Red Callender bass | 1959-07-29 / 08-04 / 08-06 (album session days; track not named) | Wikipedia https://en.wikipedia.org/wiki/A_Winter_Romance | Capitol T 1285 | A Winter Romance | 1:55 | vocal |
| Let It Snow | Ella Fitzgerald (ext) | Frank DeVol arr. | 1960-07-15 to 08-05 (album range) | Wikipedia https://en.wikipedia.org/wiki/Ella_Wishes_You_a_Swinging_Christmas | Verve 1960 | Ella Wishes You a Swinging Christmas | 2:43 | vocal |
| Let It Snow | Lena Horne (ext) | Jack Parnell arr. | 1966 (year only) | Wikipedia https://en.wikipedia.org/wiki/Merry_from_Lena | United Artists | Merry from Lena | 2:23 | vocal |
| Let It Snow | Diana Krall (ext) | Krall piano/vocals, Jeff Clayton alto sax, Ira Nepus trombone, John Clayton arr. | 2005 (year only) | Wikipedia https://en.wikipedia.org/wiki/Christmas_Songs_(Diana_Krall_album) | Verve 2005 | Christmas Songs | 4:02 | vocal |

Dated candidates: 5 (fewer than 8: Herman and Sinatra dates snippet-only; others year only)

| Tune | Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|---|
| You Better Go Now | Fairchild and Carroll (FIRST, year only) | Rae Giersdorf vocal | 1936 (year only) | DAHR ARC P19909 snippet | ARC | | | piano duo |
| You Better Go Now | Billie Holiday (Decca) | Bob Haggart conductor | 1945-08-14 (snippet: DAHR Decca 73008, MusicFactsDB) | https://adp.library.ucsb.edu/index.php/matrix/refer/2000301225 | Decca | | | vocal |
| You Better Go Now | Billie Holiday (Carnegie Hall) | | 1947 (year only; no date found) | Wikipedia | | | | live |
| You Better Go Now | Percy Faith | | 1957 (live radio; some sources say 1956-12-09) | Wikipedia https://en.wikipedia.org/wiki/You_Better_Go_Now | | | | radio |
| You Better Go Now | Jeri Southern (ext) | | not found (album 1956) | Wikipedia https://en.wikipedia.org/wiki/Jeri_Southern | Decca 1956 | You Better Go Now | | vocal (date not found) |

Dated candidates: 1 (fewer than 8: Holiday 1945-08-14 snippet; most covers undated and no album pages found)

| Tune | Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|---|
| Struttin' with Some Barbecue | Louis Armstrong Hot Five (FIRST) | Louis Armstrong, Lil Hardin piano, Johnny St. Cyr banjo, Kid Ory trombone, Johnny Dodds clarinet | 1927-12-09 | DAHR W82037 | OKeh 8566 | | | early jazz |
| Struttin' with Some Barbecue | Louis Armstrong and his Orchestra (ext) | | 1938-01-12 (Los Angeles, snippet) | DAHR matrix DLA 1134 via search https://adp.library.ucsb.edu/index.php/matrix/refer/2000267557 | Decca 1661 | | | swing |
| Struttin' with Some Barbecue | Louis Armstrong with Edmond Hall's All Stars (ext) | Louis Armstrong trumpet, Edmond Hall clarinet, Ellis Larkins piano, Johnny Williams bass, Jimmy Crawford drums | 1947-02-08 (Carnegie Hall) | Wikipedia https://en.wikipedia.org/wiki/Struttin%27_(Louis_Armstrong_album) | Drive Archive 1996 | Struttin' | 1:43 | New Orleans revival; live |
| Struttin' with Some Barbecue | Louis Armstrong All-Stars (ext) | | 1954-03-19 (New York, snippet) | DAHR via search | Decca DL-8329 | | | New Orleans revival |
| Struttin' with Some Barbecue | Louis Armstrong and Gary Crosby (ext) | | 1955-01-18 (Los Angeles, snippet) | DAHR matrix L 8107 via search | Decca | | | swing; vocal |

Dated candidates: 5 (fewer than 8: three dates are DAHR snippets; DAHR blocked)

| Tune | Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|---|
| Blue Bossa | Joe Henderson (FIRST) | Kenny Dorham trumpet, McCoy Tyner piano, Butch Warren bass, Pete La Roca drums | 1963-06-03 | Wikipedia https://en.wikipedia.org/wiki/Page_One_(Joe_Henderson_album) | Blue Note BST 84140 | Page One | 8:03 | hard bop |
| Blue Bossa | Joe Henderson, Lighthouse (ext) | Joe Henderson tenor sax, Woody Shaw trumpet, George Cables electric piano, Ron McClure bass, Lenny White drums | 1970-09-24/26 | Wikipedia https://en.wikipedia.org/wiki/If_You're_Not_Part_of_the_Solution,_You're_Part_of_the_Problem | Milestone | If You're Not Part of the Solution, You're Part of the Problem | 9:15 | post-bop; live |
| Blue Bossa | New York Unit (ext) | | 1990-12-16 (Music Inn, Tokyo; snippet) | Wikipedia via search https://en.wikipedia.org/wiki/Blue_Bossa_(New_York_Unit_album) | Paddle Wheel | Blue Bossa | 8:40 | post-bop |
| Blue Bossa | McCoy Tyner (ext) | McCoy Tyner piano, Claudio Roditi trumpet, Avery Sharpe bass, Aaron Scott drums, Raphael Cruz percussion | 1991-02-11/12 | Wikipedia https://en.wikipedia.org/wiki/Blue_Bossa_(McCoy_Tyner_album) | LRC 1991 | Blue Bossa | 9:57 | post-bop |
| Blue Bossa | Lou Donaldson (ext date) | Lou Donaldson alto sax, David Braham organ, Peter Bernstein guitar, Fukushi Tainaka drums, Ralph Dorsey congas | 1992-04-28/29 | Wikipedia https://en.wikipedia.org/wiki/Birdseed_(album) | Milestone 1992 | Birdseed | 5:45 | soul jazz |
| Blue Bossa | Art Farmer; Eddie Daniels; Chet Baker; Bobby McFerrin | | not found | JS samples only | | Live at Stanford Jazz Workshop; Blue Bossa; My Funny Valentine | | various |

Dated candidates: 5 (fewer than 8: most Blue Bossa covers not on Wikipedia-dated albums found)

| Tune | Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|---|
| UMMG | Duke Ellington (FIRST) | Johnny Hodges, Clark Terry | 1956-02-07/08 (partial) | Music Facts DB https://musicfactsdb.com/Recording/Index/715237 | | | | big band |
| UMMG | Duke Ellington with Dizzy Gillespie (ext) | Ellington piano, Dizzy Gillespie trumpet, Johnny Hodges alto sax, Clark Terry trumpet, Paul Gonsalves tenor sax | 1959-02-19 / 02-25 (album dates) | Wikipedia https://en.wikipedia.org/wiki/Jazz_Party | Columbia 1959 | Jazz Party | 4:32 | big band |
| UMMG | Tommy Flanagan Trio (ext) | Tommy Flanagan piano, Keter Betts bass, Bobby Durham drums | 1975-02-15 | Wikipedia https://en.wikipedia.org/wiki/The_Tommy_Flanagan_Tokyo_Recital | Pablo 1975 | The Tommy Flanagan Tokyo Recital | 4:42 | piano trio; live |
| UMMG | Kenny Burrell (ext) | Kenny Burrell guitar, John Heard bass, Roy McCurdy drums, Kenneth Nash percussion | 1979-12 (Coast Recorders) | Wikipedia https://en.wikipedia.org/wiki/Moon_and_Sand | Concord 1979 | Moon and Sand | 2:56 | guitar quartet |
| UMMG | Art Farmer | Hersch, Drummond, Tana | 1982-09 | Wikipedia https://en.wikipedia.org/wiki/Warm_Valley | Concord 1983 | Warm Valley | 5:41 | contemporary |
| UMMG | Joe Henderson (ext) | Joe Henderson tenor sax, Wynton Marsalis trumpet, Stephen Scott piano, Christian McBride bass, Gregory Hutchinson drums | 1991-09-03 / 09-06 / 09-08 | Wikipedia https://en.wikipedia.org/wiki/Lush_Life:_The_Music_of_Billy_Strayhorn | Verve 1992 | Lush Life: The Music of Billy Strayhorn | 5:02 | post-bop |

Dated candidates: 6 (fewer than 8: obscure tune)

| Tune | Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|---|
| How Long, How Long Blues | Leroy Carr & Scrapper Blackwell (FIRST) | | 1928-06-19 | Wikipedia https://en.wikipedia.org/wiki/How_Long,_How_Long_Blues | Vocalion | | | blues |
| How Long, How Long Blues | Count Basie, Freddie Green, Walter Page, Jo Jones (ext) | Count Basie piano, Freddie Green guitar, Walter Page bass, Jo Jones drums | 1938-11-09 (New York) | All About Jazz https://www.allaboutjazz.com/php/fact.php?id=3250 ; DAHR matrix 64731 snippet | Decca 2355 | | | swing |
| How Long, How Long Blues | Ray Charles & Milt Jackson (ext) | | 1957-09-12 (New York, snippet) | MusicFactsDB https://musicfactsdb.com/Recording/Index/4919214 | Atlantic 1279 | Soul Brothers | | soul jazz |
| How Long, How Long Blues | Jimmy Witherspoon (ext) | | 1959-12-04 (Renaissance Club, Hollywood; snippet) | MusicBrainz via search | | Rockin' with Spoon | | blues; live |
| How Long, How Long Blues | Henri Chaix Trio (ext) | | 1996-10-06 (Villigen; snippet) | radioswissjazz.ch via search | | Just Friends | | piano trio |

Dated candidates: 5 (fewer than 8: three dates are snippets)

| Tune | Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|---|
| After I Say I'm Sorry | Sam Lanin (FIRST) | | 1926-01-15 | Wikipedia https://en.wikipedia.org/wiki/After_I_Say_I%27m_Sorry | Banner | | | dance band |
| After I Say I'm Sorry | Jean Goldkette | | 1926-01-28 | Wikipedia (same) | Victor | | | dance band |
| After I Say I'm Sorry | Ella Fitzgerald | | 1939-10-12 | Wikipedia (same) | Decca | | | swing |
| After I Say I'm Sorry | Bobby Hackett & His Orchestra (ext) | | 1940-01-25 | Wikipedia (same) | OKeh | | | swing |
| After I Say I'm Sorry | Jack Jenney & His Orchestra (ext) | | 1940-01-30 | Wikipedia (same) | Vocalion | | | swing |
| After I Say I'm Sorry | Tommy Dorsey | | 1940-02-01 | Wikipedia (same) | Victor | | | swing |
| After I Say I'm Sorry | Oscar Peterson (ext) | Oscar Peterson piano/vocals, Ray Brown/Richard Davis bass, Herb Ellis/Barry Galbraith guitar, Manny Albam arr. | 1965-10-28 to 1965-11-13 (album range) | Wikipedia https://en.wikipedia.org/wiki/With_Respect_to_Nat | Mercury/Limelight | With Respect to Nat | 2:39 | piano with orchestra |
| After I Say I'm Sorry | Carmen McRae (ext) | Red Holloway sax, Jack McDuff organ, Phil Upchurch guitar, John Clayton bass, Paul Humphrey drums | 1987-12 (Birdland West, Long Beach; the song article says 1986) | Wikipedia https://en.wikipedia.org/wiki/Fine_and_Mellow:_Live_at_Birdland_West | Concord 1988 | Fine and Mellow: Live at Birdland West | 5:07 | vocal; live |
| After I Say I'm Sorry | Jo Stafford; Peggy Lee; Benny Goodman 1954 | | not found | Wikipedia | Columbia; Decca | Jo + Jazz; Songs from Pete Kelly's Blues | 3:08; 3:44 | vocal |

Dated candidates: 8

## Spotify matching

Done 2026-11-17: 119 `tracks:search` queries plus 8 re-searches; no DAILY CAP or rate limit hit; nothing left unrun. Lengths are Spotify's. Dates in the data file are session dates (year-only or month where sources disagree), except #555 Jeri Southern (original album year, `dateIsRelease`).

### First-recording decisions
- #546 Warm Valley: Fitt Collection (https://fittcollection.macewan.ca/node/81340) holds, so `firstRecording` is now 1940-10-17 (Victor 053430, issued Victor 26796). Matched to the 1999 remaster of take 3 (Never No Lament).
- #552 How Insensitive: `firstRecording` changed to Getz/Bonfa/Jobim/Toledo, Jazz Samba Encore!, **1963-02** (sessions Feb 8, 9, 27; album released April 1963, both from Wikipedia), earlier than Jobim's May 9-10 session. Month only because the page does not say which day held the track. Both are on Spotify.
- #543 Blues in the Closet: dates conflict (Fresh Sound May 14; Flatfive May 31; Lyreka, SecondHandSongs and a Czech thesis June 1953), so year only; the June 27 radio recording is not used. The Spotify track "Blues In The Closet (06-?-53)" (Classics 1951-1954, 3:16) is the studio cello session, but the Imperial/Bethlehem issue year could not be confirmed. Doubtful.
- #553 I Love Paris: Crosby 1953-12-31 kept; Baxter and Tony Martin remain undated, no change.
- #541, #542, #544, #545, #547-#551, #554-#560: unchanged.

### Matched (Spotify album, length)
- **541 Chicago:** Synco Jazz Band (single "Chicago", 2:51; first); Georgians (The Georgians 1922-1923, 2:48); Django (Djangologie Vol3 / 1937, 3:25); Judy Garland (Judy at Carnegie Hall, 4:51); Oscar Peterson Trio (The Trio Live From Chicago, 8:54). Left out: Sinatra (CD bonus track; Wikipedia gives no date for it), Anita O'Day (no date).
- **542 Monk's Mood:** Monk 1947 (Genius of Modern Music Vol. 1 expanded, 3:10; first); Monk/Coltrane/Ware (Thelonious Himself, 7:48); Town Hall Orchestra (10:25). Left out: Carnegie Hall 1957 (not found, also in re-search), Marsalis (not queried: sessions 1993 and 1994 with no per-track date).
- **543 Blues in the Closet:** Pettiford/Babasin (Classics 1951-1954, 3:16; first); Tal Farlow (The Tal Farlow Album, 2:51); Bud Powell (Blues in the Closet, 3:00); Red Garland (Bright and Breezy, 4:22). Left out: Flanagan 1983 (not on Spotify).
- **544 Sister Sadie:** Silver (6:19; first); Crawford (More Soul, 4:36); Gil Evans (Out of the Cool, CD bonus track, 6:59, year only); Shirley Scott (7:21); Les McCann (Soul Hits, 2019 edition, 4:15; the 1963-05-04 Spotify date of the other copy precedes the October 1963 session, so the 2019 copy was used); Buddy Rich (3:15); Maceo Parker (5:30); Dee Dee Bridgewater (4:37). Left out: James Moody (Spotify "At the Jazz Workshop" 2:46 vs Cookin' the Blues 2:42; album identity unconfirmed).
- **545 Alfie:** Cilla Black (35th Anniversary Collection, 2:39; first); Jerry Butler (2:43); Dionne Warwick (2:47); Bill Evans (Top of the Gate, 5:07). Left out: Dee Dee Warwick (not found), Carmen McRae (per-track date unknown), Rollins (no "Alfie" song track).
- **546 Warm Valley:** Ellington 1940 (Never No Lament, take 3, 3:21; first); Money Jungle (3:32); Art Farmer (ARTistry compilation, 7:52). Left out: Fargo 1940 live (not found).
- **547 Darktown Strutters Ball:** ODJB (Ragtime to Jazz 1, 2:53); Skillet Lickers (2:59); Boswell Sisters (3:06); Fats Waller (2:41). Left out: Six Brown Brothers, Collins and Harlan, Brown and Terry, Castle Jazz Band (not on Spotify); Chick Webb (Spotify title dates it 12-20-33 but Wikipedia says 1934-01-15, conflict); Phil Harris (1937 or later remake unclear); Brubeck (compilations only, date from one snippet); Alberta Hunter (Spotify album date 1978 predates the 1980 release).
- **548 Blue 'N' Boogie:** Gillespie sextet (Groovin' High, 2:58; first); Miles (Walkin', 8:18); Wes (Full House, 2026 remaster, 9:31); Gillespie/Double Six (3:08); Rollins (Complete RCA Victor, 5:29); Ammons/Stitt (16:36). Left out: Birdland 1951 (not found), Giants of Jazz (Spotify has Paris 1972, not London 1971).
- **549 Cabin in the Sky:** Ethel Waters/Max Meth (Original Recordings 1938-1940 compilation, 3:22; first; match on artist, year and length only, doubtful); Ella (11-08-40, 2:43); Thornhill (1947 album, 2:07); Curtis Fuller (4:00). Left out: Dinah Washington 1961 (no citable page); Waters/Rochester/Hall Johnson Choir (film soundtrack).
- **550 Pick Yourself Up:** O'Day (3:06); Cole/Shearing (3:11); Sinatra (2:32); Ella (2:10). Left out: Astaire 1936 (Spotify cannot tell the Brunswick studio record, 7717, from the film recording), Krall (no date).
- **551 Then I'll Be Tired of You:** Freddy Martin (2:54, year only; first, unconfirmed); Waller (Complete Recorded Works Vol. 2, 3:14; other Waller copies are on a solo-piano album); Turrentine (Comin' Your Way CD, 6:09; the single take of this session was first issued on Jubilee Shouts 1978); Herb Geller (5:26). Left out: Mayfield (not found), Coltrane (date unverified).
- **552 How Insensitive:** Getz/Bonfa (3:21; first); Jobim (The Composer of Desafinado, Plays, "Insensatez - Instrumental", 2:55); Peggy Lee (2:51); Sinatra/Jobim (3:18); Pat Martino (6:13, as Footprints); Roy Hargrove (5:33). Left out: Wes Montgomery (not found, two searches).
- **553 I Love Paris:** Ella (4:58); Tjader (Latin Kick, 5:53); Kenton (2:27); Terrasson (7:31). Left out: Crosby (Spotify has only recent compilations, no Decca provenance), Baxter, Tony Martin (undated).
- **554 Let It Snow:** Vaughn Monroe (The Main Event, 3:07; first); Dean Martin (1:57); Ella (2:42); Lena Horne (2:26); Diana Krall (4:01). Left out: Woody Herman 1945-12-10 and Sinatra 1950-11-05 (dates only in MusicBrainz snippets with no page given in the notes).
- **555 You Better Go Now:** Billie Holiday (Decca Singles Vol. 1, 2:36); Jeri Southern (3:02, release year). Left out: Fairchild and Carroll (not on Spotify), Holiday Carnegie, Percy Faith.
- **556 Struttin' with Some Barbecue:** Hot Five (Hot Fives & Sevens Vol. 2, 3:06; first). Left out: Armstrong 1938, 1947 Carnegie Hall, 1954, 1955 (no dated Spotify copy found; the Gary Crosby 1955 copy has no citable date page).
- **557 Blue Bossa:** Joe Henderson (Page One, 8:02; first); Lou Donaldson (Birdseed, 5:45). Left out: Lighthouse 1970 (Spotify 9:47 vs 9:15 for the Milestone album), New York Unit, Tyner (not found).
- **558 UMMG:** Ellington 1956 (Historically Speaking, 3:06; first); Ellington/Gillespie (Jazz Party, 4:27); Flanagan (4:47); Art Farmer (5:41); Joe Henderson (5:00). Left out: Burrell (not found).
- **559 How Long, How Long Blues:** Carr/Blackwell (3:08; first); Basie trio (Count Basie at the Piano, 2:57); Ray Charles/Milt Jackson (9:16). Left out: Witherspoon (album not identified), Chaix (not found).
- **560 After I Say I'm Sorry:** Goldkette (3:17); Ella (2:48); Hackett (2:32); Jenney (3:22); Tommy Dorsey (3:16); Oscar Peterson (2:42). Left out: Sam Lanin (first recording, not on Spotify), Carmen McRae (Spotify copy is a different, 4:10 performance).

### Verify exceptions needed (KNOWN_OK, scripts not edited)
- `how-insensitive--stan-getz-luiz-bonfa-1963`: recorded as "Insensatez", the Portuguese original title.
- `how-insensitive--jobim-1963`: Spotify title "Insensatez - Instrumental".
- `upper-manhattan-medical-group--duke-ellington-dizzy-gillespie-1959`: Spotify title "U.M.M.G. (feat. Dizzy Gillespie)" (abbreviated title).

## Doubts pass (Nov 2026)

- **#543 Blues in the Closet:** issue confirmed. Fresh Sound's In a Cello Mood notes say the tracks first appeared on a 7-inch EP, Oscar Pettiford & His Jazz All Stars (Imperial IMP122), and SecondHandSongs gives June 1953 for the original; a forum post says the same. The day stays open (May 14 per Fresh Sound, May 31/June per others), so `1953`. Kept.
