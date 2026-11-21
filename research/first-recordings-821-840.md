# Research notes: first recordings and recording dates (#821–#840, LIGHT tier, extended November 2026)

Data file: [`src/data/songs-821-840.ts`](../src/data/songs-821-840.ts). Written November 2026.

**Status:** Spotify matching done 2026-11-21 (106 queries); see "Spotify matching" at the end.
None of these 20 tunes has a ClassicJazzStandards.com page. JazzStandards.com pages are stubs (credits + audio samples).

## Method

Sources: JazzStandards.com stub pages (credits, sample list), Wikipedia song/album articles, UCSB DAHR and discography pages seen as
search snippets (direct DAHR fetches were not attempted). `documented` is used nowhere: no source read says outright
"this was the first recording". Dates are session dates; where only an album/release year was found it says so.
Many cells below are blank because the value was not in a source I read. Search-snippet-only dates are marked (snippet).

Extended research (November 2026): the goal was 8-12 dated versions per tune, each date with its page. Sources read: Wikipedia song and album
articles (infobox "Recorded" dates, track lists with lengths), jazzdisco.org (Grant Green, Billy Strayhorn, Cecil Taylor discographies),
Radio Swiss Jazz music database, jazzleadsheets.com, allsolos.com, bluenotehistory.blogspot.com, billieholiday.be, dippermouth blog,
jazzfuel, JazzWax and Bunny Berigan fan site. DAHR (adp.library.ucsb.edu) answered 403 to the one direct fetch (matrix 2000287077), so I did
not fetch it again; every DAHR date is from a search-result snippet and marked "(snippet)". SFJazz also answered 403 and was not retried.
SecondHandSongs, MusicBrainz and Discogs pages were not opened (bot checks); MusicBrainz and Discogs mirrors that appeared in search results were
not cited. No other site refused. Wikipedia answered every request without 429. Several guessed Wikipedia titles returned 404; these said nothing about
the tunes and were replaced by search-found pages. Five of the 20 tunes reached 8 or more dated versions (#825, #831, #836, #837, #840); the rest are limited by obscurity and by DAHR being unreachable. Fetched pages are summarised by a small model, so detailed
personnel and lengths should be re-checked before matching. First-recording challenges found are listed under "Challenges" below; src/ was not changed.

## Per-song findings

### 821. Love Is Just Around the Corner
earliest-known: Cliff Edwards 1934-10-19 (Wikipedia); Crosby/Decca 1934-11-09. Film Here Is My Heart (Dec 28, 1934).
### 822. Exodus
earliest-known: Ernest Gold RCA Victor single 1960 (session date not found). Ferrante & Teicher Oct 1960 (single date). Eddie Harris 1961-01-17.
### 823. Fidgety Feet
earliest-known: ODJB 1918-06-25, Victor 18564. Year 1919 on JS is composition/copyright year.
### 824. That Old Devil Called Love
earliest-known: Billie Holiday 1944-11-08, Decca 23391 (discography snippets; Decca spells "Ole").
### 825. Glad to Be Unhappy
earliest-known: Bea Wain 1939 (year only, Wikipedia). Wikipedia says one recording existed near the 1936 show but gives no name; not found.
### 826. Shim-Me-Sha-Wabble
earliest-known: Harold Veo's Orchestra 1917-08-02, Victor B-20484 (DAHR snippet).
### 827. By Myself — `null` (changed in review: the sweep's 1939 candidate is unconfirmed)
`null`. Wikipedia names no first recording; earliest it lists is Mabel Mercer 1953 (album year only), and the stage original (1937) is not a recording.
- **Sweep:** DAHR via search snippets: Decca 64926, Ruby Newman Orchestra, Jan 21, 1939, Decca 2303 in album A-37, 10 Favorite Dance Tunes of Café Society (with Love for Sale etc.); composer not given, so only probably this song. Kokomo Arnold’s Decca 63752 (1938) is a different, unissued blues. No 1937–38 record found. Set Newman, `1939-01-21`, caveat in note. Source: https://adp.library.ucsb.edu/index.php/matrix/refer/2000293039
- **Review:** reset to `null`. The sweep's Ruby Newman Decca record (1939-01-21) may be a different song of the same title, since DAHR names no composer. [Wikipedia](https://en.wikipedia.org/wiki/By_Myself_(1937_song)) says the song stayed obscure until Fred Astaire's 1953 *The Band Wagon*, and its earliest listed recording is Mabel Mercer (1953). Naming either as the earliest known would be a guess.
### 828. After Hours
earliest-known: Erskine Hawkins 1940-06-10 (DAHR BS-051264, Bluebird B-10879). JS year 1946 is later than the record; explained in note.
### 829. Star Crossed Lovers
earliest-known: Ellington, Such Sweet Thunder, `1957`. Conflict: album sessions 1956-08-07 to 1957-05-03; one listing 1957-05-03, one site 1956-12-06. JS year 1944 unexplained.
### 830. You're a Lucky Guy
earliest-known: Billie Holiday 1939-12-13 (billieholiday.be snippet; other listing "1939/40"). Armstrong 1939-12-18 Decca. Second look advised.
### 831. Sometime Ago
earliest-known: Art Farmer (Interaction) listed 1963-08-01; a quartet performance 1964-01-10. Stored as `1963`. Composition year disputed (1962/1963).
### 832. Don't Go to Strangers
earliest-known: Etta Jones 1960-06-21 (Wikipedia album article). 1954–59 versions not checked.
### 833. The Duke
earliest-known: Brubeck live at Basin Street East, Oct 1954 (JazzWax says 10-13, Wikipedia 10-12), stored `1954-10`.
### 834. Johnny Come Lately
earliest-known: Ellington 1942-06-26 (DAHR PBS-072439), issued Feb 1944. JS year = release year.
### 835. Tain't What You Do
earliest-known: Lunceford 1939-01-03 (single discography snippet). Webb/Fitzgerald 1939-02-17; Waller 1939-04-05. Index-name warning is just the apostrophe style.
### 836. Deep Night
earliest-known: Rudy Vallee 1929 (year only).
### 837. Black and Tan Fantasy
earliest-known: Ellington 1927-04-07 (Brunswick E-22299); Victor 1927-10-26; Okeh 1927-11-03.
### 838. Marie — `earliest-known` (changed in sweep: was null)
`null`. No dated earliest version found. Vallee 1928–29 is claimed in one source without date. Dorsey 1937-01-29 (Berigan blog; a discography shows a July 21, 1937 session, unresolved).
- **Sweep:** DAHR via search snippets: Victor BVE-47766, The Troubadours (Nat Shilkret, vocal Lewis James), Oct 18, 1928 (Victor 21746); Glen Wick Brunswick E28486 Oct 20, 1928; Edward K. House Oct 26; Pete Woolery Columbia Nov 7, 1928. Set Troubadours, `1928-10-18`. Source: https://adp.library.ucsb.edu/index.php/matrix/refer/800021610
### 839. Summer Night
earliest-known: James Melton 1936-12 (NYPL catalogue snippet; weak).
### 840. Cottage for Sale
earliest-known: The Revelers 1930-01-30 (DAHR snippet); Cummins Mar 1930.

## Challenges to current first recordings (research only; src/ untouched)

- **#830 You're a Lucky Guy:** current Billie Holiday 1939-12-13. Earlier, issued, same song: Sammy Kaye / Jimmy Brown, Victor BS-041750, 1939-10-10, Victor 26405 released 1939-11-10; Artie Shaw / Tony Pastor 1939-10-26 (Bluebird B-10482); Jimmy Dorsey, Decca, 1939-11-03. DAHR snippets only.
- **#832 Don't Go to Strangers:** current Etta Jones 1960-06-21. The song is from 1954; Redd Evans and The Satisfiers (Redd-E 78, recorded New York 1954) and The Orioles (Quality, 1954) were issued earlier. Year-only, from snippets.
- **#839 Summer Night:** current James Melton 1936-12 (weak). Earlier, issued: Guy Lombardo, Victor BS-03274, 1936-11-24, Victor 25477 (snippet). allsolos.com also claims Russ Morgan 1936 as first recording: unconfirmed.
- **Doubtful, not a challenge:** #829 (a Johnny Hodges "Pretty Girl" feature before the 1957 suite, undated); #836 (Sam Lanin / Ipana Troubadours, Columbia W147990, date unknown, may be earlier than Vallee 1929-02-06); #826 (Veo issue number unread).
- **Existing first recording looks unissued at the time:** none of the first recordings looks unissued. Rows noted as unissued: #835 Chick Webb 1939-02-17 (first released 1990), #837 1927-10-06 take (probably unissued), #824 Holiday 1947 party recording, #834 Ellington 1943 Carnegie Hall (issued later), #824 Art Farmer 1960 (issued 1996). The date for Cliff Edwards (#821) is a release date, not a session date.

## Pending Spotify match

Columns: Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style.
**Bold** = first recording. "(snippet)" = date from a search snippet.

#### 821
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Cliff Edwards** | | released 1934-10-19 (Wikipedia gives this as a release date, not a session date; the earlier row called it a session date) | https://en.wikipedia.org/wiki/Love_Is_Just_Around_the_Corner | Perfect/Banner | | | early/dance |
| Dorsey Brothers Orchestra | | 1934-11-07 (snippet) | DAHR matrix 38964 (search snippet; page itself returns 403) https://adp.library.ucsb.edu/index.php/matrix/refer/2000287077 | Decca 311 | | | dance band |
| Bing Crosby, Georgie Stoll Orch. | (orchestra credit from Wikipedia; DAHR names only Crosby) | 1934-11-09 (snippet) | DAHR matrix DLA 72 https://adp.library.ucsb.edu/index.php/matrix/refer/2000266495 | Decca 310 | Bing - His Legendary Years (JS sample) | | vocal/swing |
| Frank Sinatra | | 1962-04-10/11 | Wikipedia https://en.wikipedia.org/wiki/Sinatra_and_Swingin%27_Brass | Sinatra and Swingin' Brass (Reprise, 1962) | Sinatra and Swingin' Brass | 2:27 | vocal/swing |
| The Four Freshmen with five trombones (Pete Rugolo arr.) | Frank Rosolino, Harry Betts, Milt Bernhart, Tommy Pederson, George Roberts, trombones; Claude Williamson piano; Barney Kessel guitar; Joe Mondragon bass; Shelly Manne drums | released 1956-02-08 (session date not found) | Wikipedia https://en.wikipedia.org/wiki/4_Freshmen_and_5_Trombones | 4 Freshmen and 5 Trombones (Capitol) | 4 Freshmen and 5 Trombones | 2:00 | vocal group |
| Jo Jones | | 1969-06-02 to 1975-07-17 (compilation range; per-track date not found) | AllMusic https://www.allmusic.com/album/smiles-mw0001339547 | Black & Blue compilation (2004) | Smiles | | swing drums |
| June Christy | | session not found; album listed 1957 | Wikipedia | The Uncollected June Christy Vol. II (1957) | | | vocal/cool |
| Billy Eckstine | | released 1958 per Wikipedia song list (original issue not verified; album page is a stub) | https://en.wikipedia.org/wiki/Love_Is_Just_Around_the_Corner | Billy Eckstine's Imagination | | | vocal |
| Pee Wee Russell / Eddie Condon / George Shearing / Hampton Hawes | | not found | JS samples only | | Jazz Original; Verve Jazz Masters 57; Four! | | |

Dated candidates: 7 (fewer than 8: DAHR is bot-blocked and most 1950s albums in the Wikipedia list give album years only; the Jo Jones row is a range and the Eckstine year is unverified).
Note: Wikipedia calls Edwards's 1934-10-19 a release date. Nothing earlier found; Dorsey session 1934-11-07 and Crosby 1934-11-09 are later.

#### 822
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Ernest Gold** | | released 1960 (year only; session not found) | https://en.wikipedia.org/wiki/Theme_of_Exodus | RCA Victor single, B-side "Summer in Cyprus" | Exodus soundtrack | 2:45 | film |
| Ferrante & Teicher | | released 1960-10 (session not found) | https://en.wikipedia.org/wiki/Theme_of_Exodus | United Artists | Golden Piano Hits | | pop |
| Eddie Harris | Willie Pickens piano, Joe Diorio guitar, Bill Yancey bass, Harold Jones drums | 1961-01-17 | https://en.wikipedia.org/wiki/Exodus_to_Jazz | Exodus to Jazz (Vee-Jay VJLP 3016, 1961) | Exodus to Jazz | 6:38 | hard bop |
| Grant Green Quartet | Kenny Drew piano, Ben Tucker bass, Ben Dixon drums | 1961-06-04 | jazzdisco.org Grant Green discography https://www.jazzdisco.org/grant-green/discography/ (read via summarizer; the track grouping looked odd, re-check before matching) | Sunday Mornin' (Blue Note BLP 4099, 1962) | Sunday Mornin' | | soul jazz |
| Manny Albam (arr., cond.) | Clark Terry, Bob Brookmeyer, Phil Woods, Oliver Nelson, Eddie Costa, Jim Hall, Jimmy Raney, Bill Crow, Gus Johnson (album-wide; soloists on this track not labelled) | 1962-01 / 1962-02 (infobox: Jan 12, Jan 25, Feb 12; track note says Jan 26 for tracks 1, 3, 5, 6; page inconsistent) | https://en.wikipedia.org/wiki/Jazz_Goes_to_the_Movies | Jazz Goes to the Movies (Impulse!, 1962) | Jazz Goes to the Movies | 5:10 | big band/post-bop |
| Count Basie / Jimmy Scott | | not found | JS samples | | Count Basie Picks the Winners | | |

Dated candidates: 5 (fewer than 8: few jazz versions of this film theme, and the other versions on Wikipedia carry no dates or albums).
Note: Gold's single and the Ferrante & Teicher single (Oct 1960) were both issued at the time; no earlier issued version found.

#### 823
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Original Dixieland Jass Band** | | 1918-06-25 | https://en.wikipedia.org/wiki/Fidgety_Feet | Victor 18564 (issued at the time) | | | early jazz |
| Wolverines (Bix Beiderbecke) | | 1924-02-18 | https://en.wikipedia.org/wiki/Fidgety_Feet ; https://bixbeiderbecke.com/?p=2750 (snippet) | | | | early jazz |
| Fletcher Henderson | | 1927-03-19 | https://en.wikipedia.org/wiki/Fidgety_Feet | released 1927-07-07 | The Very Best of Fletcher Henderson (JS) | | dance band |
| Sidney Bechet's Blue Note Jazzmen (with Wild Bill Davison, Art Hodes) | per discography snippet only | 1949-03-23 (a different blog lists 1950-04-19 for BN359-0; 1949 better supported) | https://bluenotehistory.blogspot.com/2023/06/1949-march-23.html (snippet) | Blue Note | Sidney Bechet's Blue Note Jazzmen (check before matching) | | New Orleans revival |
| Kid Ory's Creole Jazz Band | Marty Marsala trumpet, Darnell Howard clarinet, Cedric Haywood piano, Frank Haggerty guitar, Charles Oden bass, Earl Watkins drums | 1957-08-26 (Mosaic listing; jazzdisco lists Ory sessions Aug 25 and 26, 1957; snippet) | https://www.earlyjas.org/BertsBits/KidOrySongOfWandererURCD241.html ; https://www.jazzdisco.org/verve/1957-dis/c/session-index/ (snippet) | Dance with Kid Ory or Just Listen (Verve MGV1022) (check before matching) | Dance with Kid Ory or Just Listen | | New Orleans revival |
| Bob Crosby's Bobcats / Bud Freeman / Joe Sullivan / Chris Barber / George Lewis | | not found with a readable source (DAHR gave matrices Decca L 10084 and 67478 but no date in snippets; SecondHandSongs dates not opened because of its bot check) | JS samples | | | | |

Dated candidates: 5 (fewer than 8: early-jazz tune with few recordings; DAHR returns 403 and SecondHandSongs is bot-checked, so Bobcats, Freeman and Lewis stay undated).
Note: no recording earlier than ODJB 1918-06-25 found; it was issued (Victor 18564).

#### 824
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Billie Holiday** | Toots Camarata, cond. | 1944-11-08 | DAHR matrix 72497 https://adp.library.ucsb.edu/index.php/matrix/refer/2000300714 (snippet; page returns 403 for direct fetch) | Decca 23391 (B-side of "Lover Man", 1945; issued at the time) | Complete Decca Recordings | | vocal |
| Art Farmer | Tommy Flanagan piano, Tommy Williams bass, Albert "Tootie" Heath drums | 1960-09-21 | Radio Swiss Jazz https://www.radioswissjazz.ch/en/music-database/title/532873f2037eb8e29c82c3aa749dc639caef | Out of the Past (Chess, 1996; unissued until 1996, so not a first-recording candidate) | Out of the Past | | hard bop |
| Birgit Ellmerer & Sophisticated Lady | Andreas Steiner trumpet, Rolf Hasler tenor sax, Eliane Cueni piano, Reimund Gerstner bass, Lukas Bitterlin drums | 2002-08-05 | Radio Swiss Jazz https://www.radioswissjazz.ch/en/music-database/title/503422b5eff47be4a404764f5d50703ca8a3 | Swing (Elite Special, 2002; title "It's That Ole Devil Called Love ...") | Swing (check before matching) | | contemporary vocal |
| Zoot Sims, Jimmy Rowles, Spike Robinson, Diane Schuur | | not found (Zoot Sims "Recorded Live at E.J.'s" is a 2003 release; its date was not found) | JS samples | | Live at E.J.'s; Piano Playhouse | | |

Dated candidates: 3 (fewer than 8: obscure standard; Wikipedia lists Bennett, Fitzgerald, Schuur, Southern and McCorkle without dates, and DAHR is bot-blocked).
Note: a Billie Holiday version dated 1947-07-01 (billieholiday.be, date "unsure", Detroit party recording, https://billieholiday.be/session/0086_1947-jul-01.html) is later than the Decca record and was not issued at the time. Holiday 1944 stays first.

#### 825
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Bea Wain** | | 1939 (year) | https://en.wikipedia.org/wiki/Glad_to_Be_Unhappy | Victor (matrix BS-038251 per DAHR snippet, "Walter Gross ; Bea Wain"; date not shown) | | | vocal/swing |
| Lee Wiley | | 1940-02 | https://en.wikipedia.org/wiki/Glad_to_Be_Unhappy | | | | vocal |
| Lena Horne | | 1946-10 | https://en.wikipedia.org/wiki/Glad_to_Be_Unhappy | | | | vocal |
| Helen Merrill | | 1954-02 | https://en.wikipedia.org/wiki/Glad_to_Be_Unhappy | | | | vocal |
| Frank Sinatra | | 1955-02-08 | https://en.wikipedia.org/wiki/Glad_to_Be_Unhappy | In the Wee Small Hours | In the Wee Small Hours | | vocal |
| Ella Fitzgerald | | 1956-02-02 | https://en.wikipedia.org/wiki/Glad_to_Be_Unhappy | Ella at Zardi's | Ella at Zardi's | | vocal |
| Billie Holiday | | 1958-02-21 | https://en.wikipedia.org/wiki/Glad_to_Be_Unhappy | Lady in Satin | Lady in Satin | | vocal |
| Chris Connor | | 1959-01-29 | https://en.wikipedia.org/wiki/Glad_to_Be_Unhappy | Sings Ballads of the Sad Cafe | | | vocal |
| Eric Dolphy | | 1960 (year only) | https://en.wikipedia.org/wiki/Glad_to_Be_Unhappy | Outward Bound | Outward Bound | | hard bop |
| Clare Fischer | | 1963-08-08 | https://en.wikipedia.org/wiki/Glad_to_Be_Unhappy | Easy Livin' (limited edition 1966) | | | |
| Paul Desmond | Jim Hall guitar, Gene Cherico or Eugene Wright bass, Connie Kay drums | 1964-07 to 1964-09 (most of the album; RCA Studio A, New York) | https://en.wikipedia.org/wiki/Glad_to_Be_Unhappy_(album) | Glad to Be Unhappy (RCA Victor LPM 3407, 1965) | Glad to Be Unhappy | | cool |
| The Mamas & the Papas | | 1967 | https://en.wikipedia.org/wiki/Glad_to_Be_Unhappy | single, Oct 1967 | Golden Era Vol. 2 | | pop |

Dated candidates: 12 (the Bea Wain, Dolphy and some other rows are year-only).
Note: Wikipedia says only one recording existed at the time of the 1936 show, but names none and tags it citation needed; a search found none for 1936-38. DAHR matrix BS-038251 (Bea Wain) shows no date in the snippet (https://adp.library.ucsb.edu/index.php/matrix/refer/200038129), so Bea Wain 1939 remains the earliest dated recording; no challenge.

#### 826
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Harold Veo's Orchestra** | | 1917-08-02 | DAHR matrix B-20484 https://adp.library.ucsb.edu/index.php/matrix/refer/700005572 (snippet) | Victor | | | early |
| McKinney's Cotton Pickers (dir. Don Redman) | | 1928-07-12 | DAHR matrix BVE-46402 https://adp.library.ucsb.edu/index.php/matrix/refer/800020395 (snippet) | Victor 21611 | | | swing |
| Little Molers (Miff Mole) | | 1928-07-06 | DAHR matrix W400850 https://adp.library.ucsb.edu/index.php/matrix/refer/2000209635 (snippet; New York) | OKeh | | | early |
| Red Nichols' Five Pennies | | not found (Brunswick matrix E33334 per DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000231855; no date in snippet) | DAHR | Brunswick E33334 | Harlem Twist | | |
| Benson Orchestra of Chicago | | not found (a Rust-table snippet showed 1923-08-21 with no matrix number; not confirmed for Victor B-28437) | https://adp.library.ucsb.edu/index.php/matrix/refer/800002458 | Victor | | | dance band |

Dated candidates: 3 (fewer than 8: DAHR direct pages return 403, so dates come only from snippets; Nichols, Benson, Ted Lewis (Columbia W146642), Original Wolverines (Brunswick C1292-4) and Don Redman (Victor BS-045948) have no date in any snippet).
Note: Veo 1917-08-02 remains the earliest found; no earlier version seen. Whether it was issued at the time is not shown in the snippet (Victor B-20484 matrix; issue number not read), so check.

#### 827
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Mabel Mercer (earliest listed; not confirmed first) | | released 1953 (album year only; session not found) | https://en.wikipedia.org/wiki/By_Myself_(1937_song) | Songs by Mabel Mercer Vol. 2 | | | vocal |
| Art Farmer | Hank Mobley tenor sax, Kenny Drew piano, Addison Farmer bass, Elvin Jones drums | 1956-11-23 (Van Gelder Studio, Hackensack) | https://en.wikipedia.org/wiki/Farmer%27s_Market_(album) | Farmer's Market (New Jazz PRLP 8203, 1958) | Farmer's Market | 7:03 | hard bop |
| Johnny Mathis (Percy Faith arr., cond.) | | 1957-10-22/24 (CBS 30th Street Studio) | https://en.wikipedia.org/wiki/Warm_(Johnny_Mathis_album) | Warm (Columbia CL 1078, 1957-11-11) | Warm | 4:09 | vocal pop |
| Tony Bennett | | 1958-11-03 (blog snippet) | https://bloggingtonybennett.com/song-day-18 (snippet; check) | Hometown, My Town (1959) | Hometown, My Town | | vocal |
| Carmen McRae | Don Abney piano, Joe Benjamin bass, Charlie Smith drums, Frank Hunter arr. | 1958-12-01/02 (New York) | https://en.wikipedia.org/wiki/Book_of_Ballads | Book of Ballads (Kapp KL-1117, 1959) | Book of Ballads | 3:12 | vocal |
| Shirley Scott | Stanley Turrentine (credited "Stan Turner") tenor sax, Herbie Lewis bass, Roy Brooks drums | 1961-06-02 (Van Gelder Studio, Englewood Cliffs) | https://en.wikipedia.org/wiki/Hip_Soul | Hip Soul (Prestige PRLP 7205, 1961) | Hip Soul | 5:59 | soul jazz |
| Ella Fitzgerald, Joe Pass | | 1986-02-25 / 02-28 | https://en.wikipedia.org/wiki/Easy_Living_(Ella_Fitzgerald_and_Joe_Pass_album) | Easy Living (Pablo, 1986) | Easy Living | 3:26 | vocal/guitar duo |
| Mal Waldron (listed in the Wikipedia song article; NOT confirmed) | | 1958-01-31 for the album Mal/3: Sounds, but the album's track list on Wikipedia does not include "By Myself": the song-article row may be wrong | https://en.wikipedia.org/wiki/Mal/3:_Sounds | Mal/3: Sounds (New Jazz, 1958) | check before matching | | |

Dated candidates: 7 (fewer than 8; the Waldron row is unconfirmed and not counted). Other Wikipedia-listed versions (Helen Merrill, Sammy Davis Jr., Freddie Redd, Shelly Manne, Doc Severinsen, Shirley Horn, Johnny Hartman, Dave McKenna and others) give album years only; not yet dated.
Note: first-recording stays `null`. Nothing earlier than Mercer 1953 found.

#### 828
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Erskine Hawkins Orch.** | Avery Parrish, piano | 1940-06-10 (Victor Studio 2, New York) | DAHR matrix BS-051264 https://adp.library.ucsb.edu/index.php/matrix/refer/200044869 (snippet); https://en.wikipedia.org/wiki/After_Hours_(Avery_Parrish_song) | Bluebird B-10879 (issued at the time) | | ~3:00 | swing |
| Ray Bryant | solo piano | 1972-06-23 (Montreux Jazz Festival) | https://en.wikipedia.org/wiki/Alone_at_Montreux | Alone at Montreux (Atlantic SD 1626, 1972) | Alone at Montreux | 3:28 | solo piano |
| Jay McShann | Ole Skipper Mosgard bass, Thomas Puggaard-Muller electric guitar, Thorkild Moller drums (tracks 1 and 10 only; this track is likely solo/vocal, not stated) | 1977-04-12 (Copenhagen) | https://en.wikipedia.org/wiki/After_Hours_(Jay_McShann_album) | After Hours (Storyville SLP 4024, issued 1982) | After Hours | 4:52 | blues piano |
| Hazel Scott / Benny Goodman / Woody Herman / Muddy Waters | | not found (named in Wikipedia without dates) | https://en.wikipedia.org/wiki/After_Hours_(Avery_Parrish_song) | | | | |

Dated candidates: 3 (fewer than 8: the tune is a piano feature, and Wikipedia and searches give no dates for other versions).
Note: JS year 1946 is later than the 1940 record. No earlier recording found.

#### 829
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Duke Ellington Orch.** (as "Pretty Girl"/"Star-Crossed Lovers") | Hodges, Carney, Anderson, Terry, Nance, Gonsalves, Woode, Woodyard (album-wide) | 1957 (album sessions 1956-08-07 to 1957-05-03; per-track date conflicts: 1957-05-03 per jazzfuel, 1956-12-06 per allsolos) | https://en.wikipedia.org/wiki/Such_Sweet_Thunder ; https://jazzfuel.com/essential-billy-strayhorn-tunes/ ; https://www.allsolos.com/tune/231/star-crossed-lovers | Such Sweet Thunder (Columbia, 1957) | Such Sweet Thunder | 4:00 | big band |
| Emmet Cohen with Joe Lovano | | 2021 (album year) | https://www.allsolos.com/tune/231/star-crossed-lovers | Live From Emmet's Place Vol. 56 | check before matching | | contemporary |
| Abdullah Ibrahim | | not found | JS sample | | Duke's Memories (Berlin 1981) | | |
| Ray Anderson Quartet / Pepper Adams | | not found | JS sample; allsolos | | Bonemeal | | |

Dated candidates: 2 (fewer than 8: a late-1950s Ellington-Strayhorn feature with few jazz covers; searches found no dated album for Ibrahim, Anderson or Adams).
CHALLENGE / doubtful first recording: jazzfuel ("A Hodges feature titled 'Pretty Girl'" became the Romeo and Juliet movement) and SFJazz (snippet; page returned 403) say a Johnny Hodges feature called "Pretty Girl" or "Pretty Little Girl" (Creamy) existed before the suite; jazzfuel mentions "the 1940 Hodges recording" in a search summary. I could not find a date, an issue or confirmation that it is the same melody, so no earlier first recording is claimed. Worth a check of the Ellingtonia.com discography. JS year 1944 stays unexplained.

#### 830
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Sammy Kaye ("Swing and Sway"), vocal Jimmy Brown (EARLIER: challenge) | | 1939-10-10 (snippet) | DAHR matrix BS-041750 https://adp.library.ucsb.edu/index.php/matrix/refer/200039584 (search-snippet only; page returns 403) | Victor 26405, released 1939-11-10 | | | sweet dance band |
| Artie Shaw Orch. (EARLIER: challenge) | Tony Pastor, vocal | 1939-10-26 (snippet; New York) | DAHR matrix BS-043319 https://adp.library.ucsb.edu/index.php/matrix/refer/200040605 (snippet) | Bluebird B-10482, released 1939-11-10 | Essential Artie Shaw | | swing |
| Jimmy Dorsey Orch. (EARLIER: challenge) | | 1939-11-03 (snippet; mentioned in a search summary, matrix page not identified) | DAHR date browse https://adp.library.ucsb.edu/index.php/date/browse/1939-11-03 (not opened) | Decca | | | swing |
| **Billie Holiday and her Orchestra** (current first) | | 1939-12-13 (New York, 711 Fifth Avenue) | https://billieholiday.be/song/0319_you're_a_lucky_guy.html | Vocalion 5302 (matrix W26344-A, Columbia) | check before matching | 2:46 | vocal/swing |
| Louis Armstrong Orch. | | 1939-12-18 | https://dippermouth.blogspot.com/2010/04/you-lucky-guy-louis.html | Decca (matrix 66985) | | 3:17 | swing |
| Clifford Brown Quartet | Henri Renaud piano, Pierre Michelot bass, Benny Bennett drums | 1953-10-15 (Paris) | https://bluenotehistory.blogspot.com/2023/08/1953-october-15.html | Blue Note BLP 5047 (Clifford Brown Quartet) | Clifford Brown Quartet / Complete Paris Sessions | | bebop/hard bop |
| Al Cohn Quintet; Maxine Sullivan | | not found | JS samples | | Al and Zoot | | |

Dated candidates: 6 (fewer than 8: obscure 1939 pop tune; DAHR pages 403 and later jazz versions not dated by the sources reached).
CHALLENGE (first recording): the current first recording is Billie Holiday, 1939-12-13. DAHR search snippets show three earlier issued versions of the same Cahn/Chaplin song: Sammy Kaye with Jimmy Brown, Victor matrix BS-041750, 1939-10-10, issued Victor 26405 on 1939-11-10; Artie Shaw with Tony Pastor, BS-043319, 1939-10-26, issued Bluebird B-10482 on 1939-11-10; Jimmy Dorsey, Decca, 1939-11-03. All were issued at the time and are the same composition. Kaye 1939-10-10 is the earliest; the dates are from search snippets (DAHR direct fetch refused), so confirm in DAHR before changing src/.

#### 831
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Art Farmer** (earliest found) | Jim Hall guitar, Steve Swallow bass, Walter Perkins drums | 1963-08-01 (another source: July 1963; unresolved) | https://jazzleadsheets.com/sometime-ago-tonight.html | Interaction (Atlantic SD 1412) | Interaction | | cool/hard bop |
| Bob Brookmeyer (with Stan Getz) | Stan Getz tenor sax, Herbie Hancock piano, Ron Carter bass, Elvin Jones drums | 1964-05-27 | https://jazzleadsheets.com/sometime-ago-tonight.html | Bob Brookmeyer and Friends (Columbia CL 2237) | Bob Brookmeyer and Friends | | cool/post-bop |
| Clark Terry & Bob Brookmeyer | Roger Kellaway piano, Bill Crow bass, Dave Bailey drums | 1964-11-23 / 11-24 | https://jazzleadsheets.com/sometime-ago-tonight.html | Tonight (Mainstream M56043) | Tonight | | mainstream |
| Irene Kral | | 1965 (album year; her first recording of the song) | https://jazzleadsheets.com/sometime-ago-kral-space.html | Wonderful Life | check before matching | | vocal |
| Irene Kral | Emil Richards vibes, Alan Broadbent piano, Fred Atwood bass, Nick Ceroli drums | 1977-06 | https://jazzleadsheets.com/sometime-ago-kral-space.html | Kral Space (Catalyst CAT 7625) | Kral Space | | vocal |
| Bill Evans | Eddie Gomez bass, Eliot Zigmund drums | 1977-08-23 (Radio Swiss Jazz, Hollywood) / 1977-08-23 to 08-25 (jazzleadsheets) | https://www.radioswissjazz.ch/en/music-database/title/94126aafc1ddd0be6569af6e46b5d81802e6 ; https://jazzleadsheets.com/sometime-ago-tonight.html | You Must Believe in Spring (Warner Bros., 1981) | You Must Believe in Spring | | modern |
| Mark Murphy | | 1999-12-27 / 12-28 (M&I Recording Studios, New York) | https://en.wikipedia.org/wiki/Some_Time_Ago | Some Time Ago (HighNote, 2000) | Some Time Ago | | vocal |
| Judy Niemack | | 2002 (year only, per jazzleadsheets text) | https://jazzleadsheets.com/sometime-ago-kral-space.html | | check before matching | | vocal |
| Cannonball Adderley; George Shearing; Joe Pass; John Abercrombie; Lee Ritenour; June Christy | | not found | JS samples; Wikipedia Sergio Mihanovich | | Impromptu; Topics; Stolen Moments | | |

Dated candidates: 8 (Kral 1965 and Niemack 2002 are year-only).
Note: Art Farmer / Jim Hall performances dated 1964-01-10 (Jazz Casual TV) and 1964-06-06 (BBC) are broadcasts, not issued at the time, and later than the Interaction session in any case. Interaction (1963-08-01) is earlier than every other dated version; no challenge.

#### 832
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Redd Evans and The Satisfiers (EARLIER: challenge) | Dave Mann arr., cond.; Redd Evans vocal | 1954 (year; "Recorded New York, N.Y. 1954" per listing snippet) | https://mail.45worlds.com/78rpm/record/nc006004us (search snippet; page not opened) | Redd-E label 78 rpm, 1954 | | | pop vocal |
| **Etta Jones** (current first) | | 1960-06-21 (Van Gelder Studio, Englewood Cliffs) | https://en.wikipedia.org/wiki/Don%27t_Go_to_Strangers | Don't Go to Strangers (Prestige, 1960) | Don't Go to Strangers | 3:51 | vocal/soul |
| Gene Ammons | Patti Bown piano, George Duvivier bass, Art Taylor drums, Ray Barretto congas (tracks 1-4) | 1961-10-18 (Van Gelder Studio) | https://en.wikipedia.org/wiki/Boss_Soul! | Boss Soul! (Prestige, 1961) | Boss Soul! | 6:23 | soul jazz |
| Dinah Washington; Nancy Wilson; Joni Mitchell | | not found (a SecondHandSongs snippet shows 1961 for Dinah Washington with The Orioles and Sid Bass Orchestra: unverified, bot-checked site, not used) | JS samples | | Gentle Jug Vol. 2; Both Sides Now | | |

Dated candidates: 3 (fewer than 8: 1954 pop song; jazz versions found are few, and no source gave sessions for Washington, Wilson or Mitchell).
CHALLENGE (first recording): the current first recording is Etta Jones 1960-06-21. The song (Kent/Mann/Evans) dates from 1954 and a search snippet shows issued 1954 recordings: Redd Evans and The Satisfiers (Redd-E 78, "Recorded New York 1954") and The Orioles (Quality label, 1954, paired with "Secret Love"); Ronnie Harris and the Coronets and Alma Warren (with Ron Goodwin) also appear without dates. Same composition, issued at the time; dates are year-only from snippets (45worlds, not opened) so confirm a month before changing src/.

#### 833
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Dave Brubeck Quartet (live)** | Paul Desmond alto sax, Bob Bates bass, Joe Dodge drums | 1954-10-12/13 (JazzWax says 10-13; Wikipedia 10-12; Basin Street East) | https://www.jazzwax.com/p/perfection-dave-brubeck-the-dukehtml ; Wikipedia (as in first round) | Jazz: Red, Hot and Cool (Columbia, 1955; issued at the time) | Jazz: Red, Hot and Cool | | cool |
| Dave Brubeck (solo piano, studio) | | 1956-04-18 | Wikipedia (as in first round; page not reopened) | Brubeck Plays Brubeck | Brubeck Plays Brubeck | | solo piano |
| Miles Davis / Gil Evans | Gil Evans arr., cond.; Miles Davis flugelhorn; Paul Chambers bass; Art Taylor drums | 1957-05-06 / 05-10 / 05-23 / 05-27 (album sessions, per-track date not given; overdubs 1957-08-22) | https://en.wikipedia.org/wiki/Miles_Ahead_(album) | Miles Ahead (Columbia CL 1041, 1957-10-21) | Miles Ahead | 3:35 | cool/orchestral |
| Phil Woods Quintet | | 1984-12-28 / 12-29 (snippet) | https://musicfactsdb.com/Recording/Index/16154176 (snippet) | check before matching | check before matching | | post-bop |
| Anthony Braxton | | not found | JS sample | | 20 Standards (Quartet) 2003 | | free |

Dated candidates: 4 (fewer than 8: a Brubeck original with few jazz covers; Teddy Wilson (1959), The Poll Winners (1960), Barney Kessel/Shelly Manne/Ray Brown (1960) appeared only in aggregator snippets with no source page I could cite).
Note: Brubeck live 1954-10 is the earliest found and was issued in 1955; no challenge.

#### 834
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Duke Ellington Famous Orch.** | Strayhorn (pn, arr) | 1942-06-26 (Hollywood) | DAHR matrix PBS-072439 https://adp.library.ucsb.edu/index.php/matrix/refer/200054425 (snippet); FITT collection | Victor 20-1556 (Feb 1944; issued) | | ~3:00 | swing |
| Duke Ellington Orch. (Carnegie Hall concert, "Stomp (Johnny Come Lately)") | Ben Webster tenor sax | 1943-01-23 (live concert; issued only decades later, so not a first-recording candidate) | https://musicfactsdb.com/Recording/Index/4170328 (snippet) | later live issue | check before matching | | big band |
| Billy Strayhorn Trio | Duke Ellington and Billy Strayhorn piano, Joe Shulman bass | 1950-11 (New York; day not listed) | https://www.jazzdisco.org/billy-strayhorn/discography/ | Mercer M 1963 / Jazz Selection JS 690 | | | piano trio |
| Cecil Taylor Quartet | Steve Lacy soprano sax, Buell Neidlinger bass, Denis Charles drums | 1957-07-05/06 (Newport; jazzdisco and Presto give 07-06) | https://www.jazzdisco.org/cecil-taylor/discography/ ; https://en.wikipedia.org/wiki/At_Newport_(Cecil_Taylor_and_Gigi_Gryce_album) | At Newport (Verve MGV-8238, 1957 or 1958) | At Newport | 7:13 | free |
| Joe Henderson | album-wide: Wynton Marsalis trumpet, Stephen Scott piano, Christian McBride bass, Gregory Hutchinson drums | 1991-09-03 / 09-06 / 09-08 (Van Gelder Studio) | https://en.wikipedia.org/wiki/Lush_Life:_The_Music_of_Billy_Strayhorn | Lush Life: The Music of Billy Strayhorn (Verve, 1992) | Lush Life | 6:30 | post-bop |
| Jimmy Smith; Herb Geller; Art Farmer; Ray Barretto | | not found | JS samples | | | | |

Dated candidates: 5 (fewer than 8: a Strayhorn tune with few documented recordings; Louie Bellson and Don Ellis versions were named without dates).
Note: Ellington 1942-06-26 is the earliest and was issued in 1944; no challenge.

#### 835
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Jimmie Lunceford Orch.** | Trummy Young, vocal | 1939-01-03 (snippet; search summary of a discography) | https://en.wikipedia.org/wiki/%27Tain%27t_What_You_Do_(It%27s_the_Way_That_You_Do_It) (year 1939 only); day from a discography snippet, page not identified | Vocalion 4582 per one search snippet (first-round note said 4595; unresolved) | | ~3:00 | swing |
| Chick Webb Orch., Ella Fitzgerald | | 1939-02-17 (snippet) | DAHR matrix 65040 https://adp.library.ucsb.edu/index.php/matrix/refer/2000293153 (snippet) | Decca 65040-A; a musicfactsdb snippet says first released only in 1990, so NOT issued at the time | Ella Fitzgerald Chick Webb compilations (check) | | swing |
| Fats Waller & His Rhythm | | 1939 (conflict: DAHR snippet says 1939-03-09, Victor BS-032944; Wikipedia cites Discogs for 1939-04-05) | https://adp.library.ucsb.edu/index.php/matrix/refer/200036215 (snippet); https://en.wikipedia.org/wiki/%27Tain%27t_What_You_Do_(It%27s_the_Way_That_You_Do_It) | Bluebird B-10192 | | | swing |
| Fun Boy Three with Bananarama | | 1981 (released 1982-01-29) | https://en.wikipedia.org/wiki/%27Tain%27t_What_You_Do_(It%27s_the_Way_That_You_Do_It) | Fun Boy Three (Chrysalis, 1982); also a single | Fun Boy Three | 2:48 | pop/new wave |
| Julie London; Annie Ross; Stanley Turrentine; Harry James | | not found | JS samples | | | | |

Dated candidates: 4 (fewer than 8: a swing novelty with few dated jazz versions; no source found for Turrentine, Ross or London; Harry James, Adelaide Hall and Nat Gonella are listed on Wikipedia for 1939 without days).
Note: Lunceford 1939-01-03 remains earliest, issued at the time. DAHR and Wikipedia disagree on Waller's date, so only 1939 is given.

#### 836
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Rudy Vallee, Connecticut Yankees** | | 1929-02-06 (snippet; matrix BVE-49925 is the best candidate, not confirmed to be the "Weary River" B-side) | DAHR name page https://adp.library.ucsb.edu/names/103912 (snippet); https://en.wikipedia.org/wiki/Deep_Night (year 1929) | Victor, B-side of "Weary River" (issued) | | | dance band |
| Nathaniel Shilkret and the Victor Salon Orchestra | | 1929-03-27 (snippet) | DAHR name page https://adp.library.ucsb.edu/names/103912 (snippet; matrix BVE-49796, Vallee credited as lyricist only) | Victor | | | dance band |
| Ruth Etting | | 1929-04-08 (New York) | DAHR matrix W148193 https://adp.library.ucsb.edu/index.php/matrix/refer/2000037754 (snippet) | Columbia 1801-D | | | vocal |
| Tony Martin | | 1949 (year only) | https://en.wikipedia.org/wiki/Deep_Night | You, and the Night, and the Music ... | | | vocal |
| Frank Sinatra / Harry James | | 1951 (year) | https://en.wikipedia.org/wiki/Deep_Night | Columbia 39527 | | | vocal |
| Sonny Clark | Art Farmer trumpet, Jackie McLean alto sax, Paul Chambers bass, Philly Joe Jones drums (album-wide) | 1958-01-05 (Van Gelder Studio, Hackensack) | https://en.wikipedia.org/wiki/Cool_Struttin%27 | Cool Struttin' (Blue Note BLP 1588, Aug 1958) | Cool Struttin' | 10:19 | hard bop |
| Ann Richards | | released 1958 (album year per Wikipedia; original issue not verified) | https://en.wikipedia.org/wiki/Deep_Night | I'm Shooting High | | | vocal |
| Vic Damone | | released 1962 (album year per Wikipedia; original issue not verified) | https://en.wikipedia.org/wiki/Deep_Night | Linger Awhile with Vic Damone | | | vocal |
| Booker Ervin | | 1966-12-14/15/16 | https://en.wikipedia.org/wiki/Structurally_Sound | Structurally Sound (Pacific Jazz, 1967) | Structurally Sound | 7:15 is the alternate take; master length not read | hard bop |
| Bud Powell; Art Tatum; Betty Carter | | not found (Powell 1955 per a SecondHandSongs snippet; Tatum/DeFranco 1956-02-06 only on a MusicBrainz mirror, not cited) | JS samples | | Bud Powell '57 | | |

Dated candidates: 9 (Martin, Sinatra, Richards and Damone are year-only or unverified album years).
Note: Vallee 1929 is the earliest found, issued. Unresolved: DAHR shows other 1929 sides (Sam Lanin's Ipana Troubadours, Columbia W147990, https://adp.library.ucsb.edu/index.php/matrix/refer/2000037552) whose date was not in any snippet; its matrix number is lower than Etting's (8 April) so it could be earlier than the Vallee record and should be checked in DAHR.

#### 837
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Ellington / Washingtonians** | | 1927-04-07 (matrix E-22299) | https://en.wikipedia.org/wiki/Black_and_Tan_Fantasy | Brunswick 3526 (issued at the time) | | | early |
| Duke Ellington Orch. (BVE-40155-2) | | 1927-10-06 (Wikipedia: "probably unissued"; not a candidate) | https://en.wikipedia.org/wiki/Black_and_Tan_Fantasy | unissued (probably) | | | early |
| Duke Ellington Orch. | Bubber Miley, Tricky Sam Nanton | 1927-10-26 (matrix BVE-40155-4) | DAHR (first round); https://en.wikipedia.org/wiki/Black_and_Tan_Fantasy | Victor 21137 (B-side of "Creole Love Call", Feb 1928) | | ~3:00 | early jazz |
| Duke Ellington Orch. | | 1927-11-03 (matrix W 81776) | https://en.wikipedia.org/wiki/Black_and_Tan_Fantasy | OKeh 40955 / 8521 | | | |
| Duke Ellington Orch. | | 1930-06-12 (matrix 150590) | https://en.wikipedia.org/wiki/Black_and_Tan_Fantasy | Clarion 5331-C / Diva 6056-G / Velvet Tone 7082-V | | | big band |
| Duke Ellington Orch. | | 1932-02-09 (matrix 71836, part of a medley) | https://en.wikipedia.org/wiki/Black_and_Tan_Fantasy | Victor Transcription L-16007 | | | big band |
| Duke Ellington Orch. ("Prologue to / The New Black and Tan Fantasy") | | 1938-01-13 | https://en.wikipedia.org/wiki/Black_and_Tan_Fantasy | Brunswick | | | big band |
| Thelonious Monk | Oscar Pettiford bass, Kenny Clarke drums | 1955-07-21 / 07-27 (album sessions; per-track date not given; Van Gelder Studio) | https://en.wikipedia.org/wiki/Thelonious_Monk_Plays_Duke_Ellington | Thelonious Monk Plays Duke Ellington (Riverside RLP 12-201, Dec 1955) | Thelonious Monk Plays Duke Ellington | 3:24 | modern piano trio |
| Louis Armstrong & Duke Ellington | Ellington piano, Armstrong All Stars minus Billy Kyle | 1961-04-03 / 04-04 (RCA Studio One, New York) | https://www.allaboutjazz.com/the-great-summit-complete-sessions-duke-ellington-review-by-jim-santella | Together for the First Time (Roulette, 1961) | The Great Summit | ~3:59 | swing/mainstream |

Dated candidates: 9 (counting 8 issued rows; the 1927-10-06 take is probably unissued).
Note: Ellington 1927-04-07 is the earliest recording and was issued; no challenge.

#### 838
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **The Troubadours (Nat Shilkret, vocal Lewis James)** (earliest found) | | 1928-10-18 (snippet) | DAHR matrix BVE-47766 https://adp.library.ucsb.edu/index.php/matrix/refer/800021610 (snippet) | Victor 21746 | | | dance band |
| Glen Wick | | 1928-10-20 (New York; snippet) | DAHR matrix E28486 https://adp.library.ucsb.edu/index.php/matrix/refer/2000227720 (snippet) | Brunswick 4106 | | | vocal |
| Edward K. House | | 1928-10-26 (snippet, from first round) | DAHR matrix C2492 https://adp.library.ucsb.edu/index.php/matrix/refer/2000237048 (date not re-confirmed this round) | Brunswick | | | vocal |
| Franklyn Baur | | 1928-11-03 (New York; snippet) | DAHR matrix BVE-47869 https://adp.library.ucsb.edu/index.php/matrix/refer/800021711 (snippet) | Victor 21787 | | | vocal |
| Tommy Dorsey Orch. | Bunny Berigan, trumpet; Jack Leonard, vocal; Freddie Stulce arr. | 1937-01-29 (fan site; a discography shows 1937-07-21, unresolved) | https://bunnyberiganmrtrumpet.com/2018/07/27/marie-1937-with-tommy-dorsey-evolution-of-a-masterpiece/ ; DAHR matrix https://adp.library.ucsb.edu/index.php/matrix/refer/200026033 | Victor | The Best of Tommy Dorsey (JS) | | swing |
| Django Reinhardt | | not found | JS sample | | Djangology 49 | | gypsy jazz |
| Claude Hopkins (Orlando Roberson); Pete Woolery (Columbia, 1928-11-07 per first round, URL not kept); Teddy Hill ("My Marie" V-Disc, 1941-07-15 per a Friedwald article snippet) | | no dates read at a citable page | https://adp.library.ucsb.edu/index.php/matrix/refer/2000042138 | | | | |

Dated candidates: 5 (fewer than 8: a 1928 pop song; DAHR gave dates for the 1928 pop sides and the 1937 Dorsey record but I found no dated jazz versions).
Note: Troubadours 1928-10-18 is the earliest dated record found; no earlier version seen. Whether Victor 21746 was issued at the time follows from its issue number but the DAHR page was not opened.

#### 839
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Guy Lombardo and His Royal Canadians, vocal Carmen Lombardo (EARLIER: challenge) | | 1936-11-24 (New York; snippet) | DAHR matrix BS-03274 https://adp.library.ucsb.edu/index.php/matrix/refer/200025792 (snippet; also dated 1936-11-24 on an FAU entry https://rsa.fau.edu/album/10101) | Victor 25477 | | | dance band |
| **James Melton** (current first, weak) | | 1936-12 (NYPL catalogue snippet; DAHR Decca matrix 61486 shows no date) | https://www.nypl.org/research/research-catalog/bib/b16012889 ; https://adp.library.ucsb.edu/index.php/matrix/refer/2000289599 | Decca (film "Sing Me a Love Song"), 78 rpm | | | film |
| Abe Lyman Orch. | | 1936-12-23 (snippet) | DAHR matrix 61498 https://adp.library.ucsb.edu/index.php/matrix/refer/2000289611 (snippet) | Decca | | | dance band |
| Charles Owens Sextet | Charles Owens tenor/soprano sax, James Newton flute, George Cables piano, Ray Brown bass, Red Callender tuba, Roy McCurdy drums | 1980-02-15 (Los Angeles) | https://www.radioswissjazz.ch/en/music-database/title/16147f0c4deff20a5b170f9e00e30dc65a229 | Music of Harry Warren (Discovery, 1987) | Music of Harry Warren | | post-bop |
| Miles Davis Quintet | George Coleman tenor sax, Victor Feldman piano, Ron Carter bass, Frank Butler drums | 1963-04-17 (CBS Columbia Square, Hollywood) | https://en.wikipedia.org/wiki/Quiet_Nights_(Miles_Davis_album) | Quiet Nights (Columbia, 1963-12-16) | Quiet Nights | 6:04 | cool |
| Joe Pass | John Pisano guitar, Jim Hughart bass, Colin Bailey drums | 1989-12 (Hollywood) | https://www.radioswissjazz.ch/en/music-database/title/15207ffee6202cbc79cc42713a1785f03365e | Summer Nights (Pablo, 1990) | Summer Nights | | guitar quartet |
| Keith Jarrett; Stan Getz; Bill Perkins | | not found | JS samples | | Bye Bye Blackbird; In Hamburg; The Song Is You; Swing Spring | | |

Dated candidates: 6 (fewer than 8: a 1936 film song; few dated jazz versions found).
CHALLENGE (first recording): the current first recording is James Melton, 1936-12 (weak NYPL snippet). DAHR search snippets show Guy Lombardo, Victor BS-03274, recorded 1936-11-24 (Harry Warren / Al Dubin credit), issued Victor 25477: earlier, issued at the time, same composition. Dated from snippets (DAHR direct fetch refused), confirm in DAHR before changing src/. Also allsolos.com says Russ Morgan's Orchestra made the "first recording" in 1936: no date, matrix or label found, so unconfirmed (https://www.allsolos.com/tune/394/summer-night).

#### 840
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **The Revelers** | | 1930-01-30 (snippet from first round; this round's DAHR snippet for BVE-58536 showed no date; Wikipedia: released January 1930) | DAHR matrix BVE-58536 https://adp.library.ucsb.edu/index.php/matrix/refer/800029260 ; https://en.wikipedia.org/wiki/A_Cottage_for_Sale | Victor (issued Jan 1930) | | | vocal quartet |
| Bernie Cummins, New Yorker Hotel Orchestra (vocal Walter Cummins) | | 1930-03-10 (New York; snippet; first round gave 1930-03) | DAHR matrix BVE-59623 https://adp.library.ucsb.edu/index.php/matrix/refer/800030237 (snippet) | Victor 22351 | | | dance band |
| Guy Lombardo | | 1930-03-11 (snippet) | DAHR (first round) | Columbia | | | |
| Willard Robison | | 1930-03-24 (snippet) | DAHR matrix W150113 https://adp.library.ucsb.edu/index.php/matrix/refer/2000039659 (snippet) | Columbia W150113 / Harmony 1131-H | | | |
| Ruth Etting | | 1930-03-25 (snippet) | DAHR (first round) | Columbia | | | vocal |
| Billy Eckstine Orch. | | 1945 (year) | https://en.wikipedia.org/wiki/A_Cottage_for_Sale | | | | vocal |
| Frank Sinatra (Gordon Jenkins arr., cond.) | | 1959-03-24 to 03-26 and 1959-05-14 (album sessions; Capitol Studio A, Hollywood) | https://en.wikipedia.org/wiki/No_One_Cares | No One Cares (Capitol, 1959-07-20) | No One Cares | 3:16 | vocal |
| Jack Teagarden | Don Goldie trumpet; Bob Brookmeyer arr., cond.; probably Bernie Leighton piano, Barry Galbraith guitar, Art Davis bass | 1962-01-17 / 01-19 (Van Gelder Studio, Englewood Cliffs; album-wide) | https://en.wikipedia.org/wiki/Think_Well_of_Me | Think Well of Me (Verve V6 8465, 1962; the first-round row said "1965", wrong) | Think Well of Me | 3:34 | trad/mainstream |
| Jackie McLean | Junko Onishi piano, Nat Reeves bass, Lewis Nash drums | 1996-01-28 to 01-31 (Power Station, New York) | https://en.wikipedia.org/wiki/Hat_Trick_(Jackie_McLean_album) | Hat Trick (somethin'else/Toshiba EMI TOCJ-5581, 1996-05-22) | Hat Trick | 7:42 | post-bop |
| Don Byas | | not found | JS sample | | Jazz in Paris | | bebop |

Dated candidates: 9 (Eckstine is year-only).
Note: The Revelers' January 1930 release is the earliest found (Wikipedia says the first ones released were by The Revelers in January 1930, then Cummins in March 1930); no earlier version seen. Wikipedia also lists Coleman Hawkins (1957), Nat King Cole (1957), Dinah Washington (1956), Howard McGhee (1961) and others with album years only.


## Spotify matching

Run 2026-11-21: 106 query lines, all run (no DAILY CAP or RATE LIMITED; two transient ETIMEDOUT retries). Search output: `.matching/match/821-840/search.txt`; verify output: `.matching/match/821-840/verify.txt`. Dates are as in the tables above; DAHR dates are search snippets.

First-recording changes (decided by the project owner after the challenges section): #830 Sammy Kaye / Jimmy Brown 1939-10-10 (DAHR BS-041750, snippet; Victor 26405); #832 Redd Evans and The Satisfiers 1954, year only (45worlds snippet, flagged); #839 Guy Lombardo / Carmen Lombardo 1936-11-24 (DAHR BS-03274 snippet plus FAU entry; Victor 25477). Kept: #836 Vallee 1929-02-06 (the undated Lanin side does not count); #829 and #826 doubtful entries unchanged; #835 Chick Webb 1939-02-17 was unissued until 1990 so it is not a first-recording candidate (the Spotify track is listed only as an ordinary recording, flagged). No tune `year` needed lowering. None of the three new first recordings is on Spotify (searches for Kaye, Redd Evans and Lombardo found nothing).

- **#821:** matched Dorsey Brothers (We Call It Jazz! Vol. 13, 2:44), Crosby (Bing: His Legendary Years, single version 3:04), Sinatra (Swingin' Brass, 2:27), Four Freshmen (4 Freshmen and 5 Trombones, 2:00; release date only). Left out: Cliff Edwards (first recording; only compilations, release-only date, no way to tie them to the Perfect/Banner side), Jo Jones, Christy, Eckstine (no dates).
- **#822:** matched Harris (Exodus to Jazz 6:43), Green (Sunday Mornin' 7:01), Albam (Jazz Goes to the Movies 5:20; year only because the page's dates disagree). Left out: Ernest Gold (soundtrack album, not the RCA single; length 2:29 vs expected 2:45), Ferrante & Teicher (compilations).
- **#823:** matched ODJB (first; Classics 1917-1918, 2:43), Wolverines (2:26), Henderson (2:53), Bechet (3:02), Ory (6:02, month only; credit on Spotify is "Kid Ory").
- **#824:** matched Holiday (first; Verve remaster of the Decca master, 2:56), Farmer (4:17). Left out: Ellmerer (Spotify credit is "Sophisticated Lady").
- **#825:** matched Wain (first, year only, 3:01), Horne, Merrill, Sinatra, Fitzgerald (Zardi's), Holiday, Connor, Dolphy, Desmond. Left out: Wiley (several candidate takes), Fischer and Mamas & Papas (not found or not searched).
- **#826:** matched McKinney's Cotton Pickers (2:36), Little Molers (3:02, compilation matched by title and length only). Veo (first) not on Spotify.
- **#827:** matched Farmer (7:00), Mathis (4:12), Scott (5:57), Fitzgerald/Pass (3:31). Left out: Mercer (compilation, album year only), Bennett (date from a blog snippet), McRae (only compilations).
- **#828:** matched Hawkins (first; The Original Tuxedo Junction, 3:22), McShann (4:56). Left out: Ray Bryant (Spotify 4:00 vs 3:28 in the notes).
- **#829:** matched Ellington (first, 4:00, Expanded Edition). Cohen not found.
- **#830:** matched Shaw (2:37), Holiday (2:43), Armstrong (3:17), Clifford Brown (master take 1, 2:46). Not on Spotify: Kaye (new first recording). Left out: Dorsey (date not sourced to a page).
- **#831:** matched Farmer (first, 6:22, year only), Terry/Brookmeyer (4:44), Kral (Wonderful Life, release-year only), Evans (4:33), Murphy (5:22), Niemack (5:21). Brookmeyer/Getz not found; Kral Space not found.
- **#832:** matched Etta Jones (3:49), Ammons (6:23). Not on Spotify: Redd Evans (new first recording). Left out: Orioles (compilations, no source page).
- **#833:** matched Brubeck live (first, 2:46), Brubeck solo (2:52), Miles Davis (3:34, month only). Left out: Phil Woods (snippet source only).
- **#834:** matched Cecil Taylor (7:13), Henderson (6:29). Left out: Ellington 1942 (first; only radio and later remakes found), Strayhorn trio (unclear compilations).
- **#835:** matched Lunceford (first; Lunceford Special, 3:03), Chick Webb (2:58, flagged as unissued until 1990). Left out: Waller (date conflict), Fun Boy Three (pop).
- **#836:** matched Vallee (first, 3:21; matrix not confirmed), Etting (3:21), Clark (9:30; notes said 10:19), Ervin (5:00 master). Shilkret not found.
- **#837:** matched Washingtonians OKeh session 1927-11-03 (3:23), "The New Black and Tan Fantasy" 1938-01-13 (2:43), Monk (3:24), Armstrong/Ellington (3:59). Not matched: the Brunswick first recording of 1927-04-07 and the Victor 1927-10-26 (no track could be tied to that session), 1930 and 1932 versions.
- **#838:** matched Baur (2:53). Troubadours (first), Wick, House not found; Dorsey 1937 left out because the date is unresolved.
- **#839:** matched Miles Davis (6:06), Joe Pass (4:21). Not on Spotify: Lombardo (new first). Left out: Melton (weak NYPL date), Lyman (dubious compilation), Owens (not found).
- **#840:** matched Revelers (first; track title says "Recorded 1930", 3:29, date from a snippet), Sinatra (3:16), Teagarden (3:45 vs 3:34 expected), McLean (7:43; Japanese-script title). Left out: Cummins (not found), Lombardo 1930 (later remakes on the same compilations), Etting 1930 (no page cited), Robison.

Unrun query lines: none.
