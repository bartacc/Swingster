# Research notes: first recordings and recording dates (#461–#480, light tier)

Data file: [`src/data/songs-461-480.ts`](../src/data/songs-461-480.ts). Written November 2026.

**Status:** Spotify matching done on 2026-11-16 (see "Spotify matching" at the end); the candidate tables below are the
research input. In the data file #461, #467, #469 and #470 now have a different firstRecording than the first pass. No ClassicJazzStandards page exists for any of these tunes.

## Method

Sources: local JazzStandards.com page text (credits, audio samples), Wikipedia song and album articles, UCSB DAHR
(via search results). `earliest-known` = earliest dated recording found; no source read says outright that any of
these was the first, so no `documented` labels. Dates are session dates. Candidate rows list only what a source
read supports; "JS sample" means the performer and album come from the JazzStandards.com sample list (no session
date read).

Extended research (November 2026): web search plus Wikipedia album and song articles (infobox "Recorded" and track lists),
jazzdisco.org discographies (Parker, Gillespie, Monk, Coltrane, Verve 1960; Miles Davis and Gillespie pages were only partly
readable, the fetch tool returns the first 100,000 characters), Radio Swiss Jazz and musicfactsdb database pages, the Mr. Trumpet
Berigan blog, the Blue Note history blog, and MacEwan Fitt collection records via search. Dates marked "(snippet)" come only from a
search-result excerpt (mostly DAHR matrix titles) and were not confirmed on the page. UCSB DAHR answered 403 to every direct
fetch (adp, adpprod1/2 hosts) and was not retried; billieholiday.be refused the connection; no other site returned 429. No fetched page
contained instructions aimed at the agent. New findings: (1) 461 Ellington's own Victor session of 1941-06-05 predates the
catalog's Delta Rhythm Boys 1945 first recording; (2) 467 jazzdisco dates Gillespie's "Our Delight" 1946-06-10, not Wikipedia's
1946-07-09, and Fats Navarro is not in that band; (3) 469 Roger Wolfe Kahn's Victor session of 1927-04-14 (DAHR snippet) predates
Fradkin/White 1927-06-03; (4) 475 jazzdisco lists the 1951 Monk session as a quintet with Sahib Shihab and Milt Jackson.

## Per-song findings

- **461 Just A-Sittin' and A-Rockin'**: earliest dated = Delta Rhythm Boys, 1945-07-09, Decca 72969 (DAHR search result; Decca 18739). Kenton/June Christy AFRS 1944-45 undated (Wikipedia). June 1946 LA Delta Rhythm Boys remake (Decca L 4116, 1946-04-11). **Extended:** Duke Ellington Orch., Victor (Ben Webster), 1941-06-05 (Radio Swiss Jazz; DAHR matrix PBS-061285 title seen in search) is earlier than the Delta Rhythm Boys: the catalog's firstRecording should change.
- **462 Ornithology**: Charlie Parker Septet 1946-03-28, Dial 1002 (Wikipedia). Hawkins "Look Here" (1944-11-14) only quotes two bars.
- **463 Beale Street Blues**: Prince's Band 1917-05-24, Columbia A2327 (DAHR). Marion Harris charted Dec 1921; Jelly Roll Morton 1926-09-21, Chicago, Victor 20415 (Wikipedia).
- **464 I Don't Know Why**: Lloyd Keating 1931-08-20 (Wikipedia list; same list gives many Sept 1931 dates).
- **465 I've Never Been in Love Before**: Bing Crosby 1950-09-07 (Wikipedia). Partner not stated there.
- **466 If I Were a Bell**: Crosby with Patty Andrews 1950-09-07 (Wikipedia). Identical date to #465: plausible but WORTH A SECOND LOOK. Doris Day 1950-09-28. Miles Davis *Relaxin'* date not on the article. **Extended:** Miles Davis's "If I Were a Bell" is from the 1956-10-26 session (Wikipedia track table), not May 11.
- **467 Our Delight**: Dizzy Gillespie 1946-07-09, Musicraft (Wikipedia). The article also says Fats Navarro is featured, which doesn't fit a Gillespie session: CHECK a discography. **Extended:** jazzdisco.org (Gillespie discography) gives the Musicraft 399 session as 1946-06-10 (matrices 5550/5551), not 1946-07-09 (a different session, with "One Bass Hit Pt 2", "Ray's Idea", "Things to Come"); Navarro is not in the personnel. Catalog should use 1946-06-10.
- **468 See See Rider**: Ma Rainey 1924-10-16, Paramount (Wikipedia "C. C. Rider"). Lena Arant co-credited. WARN (first recording predates listed year 1943) is explained: JS dates it by Wee Bea Booze's 1943 hit.
- **469 Russian Lullaby**: Fredric Fradkin/Lew White 1927-06-03, Brunswick E23437-40 (DAHR search snippet); other 1927 versions exist, may not be earliest. Coltrane *Soultrane* 1958-02-07 from a non-Wikipedia site. **Extended:** DAHR snippet puts Roger Wolfe Kahn's Victor BVE-38468 at 1927-04-14, before Fradkin/White; Franklyn Baur (BVE-38363) is undated here. Recheck on DAHR.
- **470 The Good Life**: Tony Bennett 1962-12-19 (Bennett discography blog; Columbia). Betty Carter reportedly first in English, Distel's French "La belle vie": no dates found. **Extended:** Wikipedia says Betty Carter recorded the English version "later in 1962" (no day), and Distel's instrumental "Marina" (December 1961) is the same tune.
- **471 The Folks Who Live on the Hill**: Bing Crosby 1937-09-20, Decca 1462 (Wikipedia).
- **472 My Man**: Fanny Brice, DAHR B-25752: first session 1921-11-08, issued take 6 on 1921-11-15, so `1921-11`. French "Mon homme" 1920 recordings not checked.
- **473 I'll See You in My Dreams**: Isham Jones/Ray Miller orch., Frank Bessinger, 1924-12-04, Brunswick 2788 (DAHR snippet). Marion Harris, Earl and Bell: dates not read.
- **474 The Touch of Your Lips**: Ray Noble/Al Bowlly, 1936 (Wikipedia "original version", no date). Dated: Crosby 1936-03-24.
- **475 Ask Me Now**: Monk trio 1951-07-23, Blue Note, WOR Studios (search results only; Wikipedia song page not found). **Extended:** jazzdisco.org lists the 1951-07-23 session as a quintet (Sahib Shihab as, Milt Jackson vib, McKibbon, Blakey).
- **476 Silent Night**: `earliest-known` (changed in sweep: was null). Wikipedia: first recorded 1905, no performer/date. JS stub also credits "Mtume" as lyricist (a jazz-version credit); omitted from `lyrics`.
  - **Sweep:** now Haydn Quartet, 1905-10-05, earliest-known. “Silent night, hallowed night”, Victor matrix B-2784, Philadelphia, October 5, 1905 (DAHR), unaccompanied male quartet, issued on Victor 4511 (a 1908 remake was later used on the same number). Wikipedia says the carol was first recorded in 1905 without naming the performer, so this stays earliest-known. A collector’s page dates an Edison cylinder in German by Hans Hoffman (No. 12388) to circa 1902, but without a source for that date.
- **477 Soul Eyes**: *Interplay for 2 Trumpets and 2 Tenors* 1957-03-22 (Wikipedia). Personnel is album-wide; it doesn't say who plays on the track.
- **478 Swing Low, Sweet Chariot**: Standard Quartette 1894 (year only, Wikipedia). Dated: Fisk Jubilee Quartet 1909-12-01; Paul Robeson 1926-01-07; Bing Crosby 1938-04-25.
- **479 The Girl from Ipanema**: Pery Ribeiro 1962 (year only, Wikipedia). Getz/Gilberto March 1963.
- **480 Let's Fall in Love**: George Hall/Barry Wells, Victor BVE-81010, 1933-12-27 (DAHR listing of a Montgomery Ward reissue; unconfirmed). Duchin 1934-01-05 (DAHR BS-81037, catalogue no. doubtful); Annette Hanshaw 1934-02-03, Vocalion 2635.

## Pending Spotify match

Columns: Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Length | Style

### 461. Just A-Sittin' and A-Rockin'
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington Orch. (**first**, new: earlier than catalog) | Ben Webster ts (soloist) | 1941-06-05 | Radio Swiss Jazz database https://www.radioswissjazz.ch/en/music-database/title/8351ad53bf9c7ae39478b64aa2b34570559e (DAHR Victor matrix PBS-061285, seen only as a search-result title; DAHR page answered 403) | Victor 27587 (Sept 1941, per search snippet) | *The Blanton-Webster Band* (disc 2, 3:33; Wikipedia) / *Cotton Tail* | 3:33 | Swing / big band |
| Delta Rhythm Boys | | 1945-07-09 | DAHR (existing note) | Decca 18739 | Delta Rhythm Boys compilations | 2:40-3:20 | Vocal group |
| Illinois Jacquet | Hank Jones p, John Collins g, Gene Ramey b, Art Blakey d | 1951-05-24 | Wikipedia *Groovin' with Jacquet* https://en.wikipedia.org/wiki/Groovin%27_with_Jacquet | *Groovin' with Jacquet* (Clef/Verve) | same | 2:50 | Jump / swing tenor |
| Rosemary Clooney with Duke Ellington Orch. | Billy Strayhorn p | 1956-01-27 (snippet) | musicfactsdb search-result snippet https://musicfactsdb.com/Recording/Index/2169340 | *Blue Rose* (Columbia) | same | | Vocal jazz |
| Ella Fitzgerald | Ellington orch. and others (album-wide) | 1957 (June-Oct; the Wikipedia article gives two different ranges) | Wikipedia https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_the_Duke_Ellington_Song_Book | Verve (1957) | *Ella Fitzgerald Sings the Duke Ellington Song Book* | 3:30 | Vocal jazz |
| Oscar Peterson Trio | Ray Brown b, Ed Thigpen d | 1959-07-14 / 08-09 | Wikipedia https://en.wikipedia.org/wiki/Oscar_Peterson_Plays_Duke_Ellington (album-wide range; track not confirmed there, title taken from JS sample) | Verve (Feb 1960) | *Plays the Duke Ellington Song Book* | | Piano trio |
| Duke Ellington / Paul Gonsalves | | 1962-05-01 (snippet) | search-result snippet (A&R Studio, OJC CD) | | | | Swing |
| Paul Gonsalves / Ray Nance | | 1970-09-03 (snippet) | Radio Swiss Jazz search snippet | Black Lion | | | Mainstream |
| Loren Schoenberg Orch. | | 1989-09-06 / 09-07 (snippet) | search-result snippet (RCA Studios NY) | *Just A-Settin' and A-Rockin'* | same | | Big band |
| Chico Hamilton / Eric Dolphy | | session date not found | JS sample | | *The Original Ellington Suite* | | Cool / chamber |
| Kenny Burrell | | session date not found | JS sample | | *Verve Jazz Masters 45* | | Guitar |

Dated candidates: 9 (3 of them from search snippets only). The Ellington 1941-06-05 session is earlier than the catalog's firstRecording (Delta Rhythm Boys 1945-07-09); the catalog should be updated. The Radio Swiss Jazz page gives only the date and Ben Webster, no location. Search results disagree on 1941 personnel, so only Webster is listed.

### 462. Ornithology
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Charlie Parker Septet (**first**) | Miles Davis tp, Charlie Parker as, Lucky Thompson ts, Dodo Marmarosa p, Arvin Garrison g, Vic McMillan b, Roy Porter d | 1946-03-28 | jazzdisco.org Parker discography https://www.jazzdisco.org/charlie-parker/discography/ and Wikipedia | Dial 1002 | *The Complete Dial Sessions* / Bird compilations | 3:00 | Bebop |
| Charlie Parker Quintet (Royal Roost broadcast; listed as "Thriving On A Riff" with the Ornithology head, per jazzdisco) | Miles Davis tp, Charlie Parker as, Al Haig p, Tommy Potter b, Max Roach d | 1948-12-11 | jazzdisco.org https://www.jazzdisco.org/charlie-parker/discography/ | Savoy MG 12179 (*The 'Bird' Returns*) | *Bird at the Roost* / Savoy compilations | | Bebop, live |
| Charlie Parker Quintet (Royal Roost broadcast) | Kenny Dorham tp, Charlie Parker as, Al Haig p, Tommy Potter b, Joe Harris d | 1949-01-01 | jazzdisco.org https://www.jazzdisco.org/charlie-parker/discography/ | ESP-Disk' ESP-BIRD-2 / Savoy ZDS 4412 | Savoy / Bird at the Roost compilations | | Bebop, live |
| Gerry Mulligan / Chet Baker | Chet Baker tp, Gerry Mulligan bs, Henry Grimes b, Dave Bailey d | 1957-12-03 / 12-11 / 12-17 | Wikipedia https://en.wikipedia.org/wiki/Reunion_with_Chet_Baker (album-wide dates) | *Reunion with Chet Baker* (Pacific Jazz) | same | 5:11 | Cool |
| Bud Powell Trio | George Duvivier b, Art Taylor d | 1957-12-02 | Wikipedia https://en.wikipedia.org/wiki/Bud_Plays_Bird (dated by track) | *Bud Plays Bird* (Roulette, 1958) | same | 5:06 | Bebop piano trio |
| Lou Donaldson | Lonnie Smith org, Peter Bernstein g, Kenny Washington d, Ralph Dorsey congas | 1993-07 | Wikipedia https://en.wikipedia.org/wiki/Caracas_(album) | *Caracas* (Milestone) | same | 7:07 | Soul jazz |
| Milt Jackson | | date not found | JS sample | | *Bebop* | | Hard bop |
| Warne Marsh / Red Mitchell | | date not found | JS sample | | *Big Two Vol. 2* | | Cool duo |

Dated candidates: 6 (fewer than 8: Wikipedia's Warne Marsh (1958) album does not contain the tune; no dated page found for the Milt Jackson and Marsh/Mitchell JS-sample albums; more Parker live items exist but are less likely on Spotify). Coleman Hawkins's 1944-11-14 "Look Here" only quotes the head; Parker's 1947-02-19 "Cool Blues (as Ornithology)" is a different issue. Search-result summaries for Phil Woods (1994) and Stephen Riley (2018) gave years only.

### 463. Beale Street Blues
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Prince's Band (**first**) | | 1917-05-24 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000024857 (existing note; search snippet shows the date) | Columbia A2327 | 1910s compilations | ~3:00 | Early dance band |
| Ted Lewis Jazz Band | | 1923-04-19 (snippet) | DAHR Columbia matrix 80979, search-result snippet https://adp.library.ucsb.edu/index.php/matrix/refer/2000028746 | Columbia | Ted Lewis compilations | | Early jazz |
| Jelly Roll Morton's Red Hot Peppers | | 1926-09-21 | Wikipedia https://en.wikipedia.org/wiki/Beale_Street_Blues (a DAHR snippet for Victor BVE-38661 gives 1927-06-10: a different matrix, possibly a later remake; not resolved) | Victor 20415 | *Complete Jelly Roll Morton* | ~3:00 | Early jazz |
| All Star Orchestra with Eddie Lang and Joe Venuti | Eddie Lang g, Joe Venuti vn | 1931-10-22 (snippet) | DAHR Brunswick matrix E37269, search-result snippet https://adp.library.ucsb.edu/index.php/matrix/refer/2000234584 | Brunswick | Venuti/Lang compilations | | Hot jazz |
| Tommy Dorsey Orch. | | 1937-05-26 (snippet) | DAHR Victor matrix CS-010345, search-result snippet https://adp.library.ucsb.edu/index.php/matrix/refer/200027833 | Victor 25767 | *Stop, Look & Listen* / Dorsey compilations | | Swing |
| Miff Mole | | 1944-02-09 (snippet) | DAHR Decca matrix N 1660, search-result snippet https://adp.library.ucsb.edu/index.php/matrix/refer/2000359590 | Decca | | | Dixieland |
| Duke Ellington Orch. | | 1946-08-26 | MacEwan Fitt Collection record for RCA Victor 20-2326 https://fittcollection.macewan.ca/node/16157 and musicfactsdb (DAHR matrix D6VB-2117, Hollywood) | RCA Victor 20-2326 | Ellington Victor compilations | | Big band |
| Louis Armstrong All-Stars | Trummy Young tb, Barney Bigard cl, Billy Kyle p, Arvell Shaw b, Barrett Deems d, Velma Middleton voc | 1954-07-12 / 07-14 | Wikipedia https://en.wikipedia.org/wiki/Louis_Armstrong_Plays_W._C._Handy (album-wide) | *Louis Armstrong Plays W.C. Handy* (Columbia) | same | 4:56 | Trad / swing |
| Marion Harris | | 1921 (chart Dec 1921; session date not found) | Wikipedia | | | | Vocal |

Dated candidates: 8 (5 resting on search-result snippets: Lewis, Venuti/Lang, Dorsey, Mole and the Morton conflict noted; the DAHR site answered 403 for direct fetches).

### 464. I Don't Know Why (I Just Do)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Lloyd Keating Orch. (**first**) | | 1931-08-20 | Wikipedia https://en.wikipedia.org/wiki/I_Don%27t_Know_Why_(I_Just_Do) | Clarion 11002 | 1931 compilations | ~3:00 | Dance band |
| Bobby Sherwood Orch. | | 1942-05-05 | Wikipedia https://en.wikipedia.org/wiki/I_Don%27t_Know_Why_(I_Just_Do) | Capitol 107 | Sherwood compilations | | Swing |
| Claude Thornhill Orch. | | 1942-07-25 | Wikipedia https://en.wikipedia.org/wiki/I_Don%27t_Know_Why_(I_Just_Do) | Columbia 36858 | *Buster's Last Stand* (check) | | Swing / dance |
| Frank Sinatra | | 1945-07-30 | Wikipedia https://en.wikipedia.org/wiki/I_Don%27t_Know_Why_(I_Just_Do) | Columbia 36918 | Columbia 1940s compilations | ~3:00 | Vocal |
| DeMarco Sisters with Bud Freeman | Bud Freeman ts | 1945-10 | Wikipedia https://en.wikipedia.org/wiki/I_Don%27t_Know_Why_(I_Just_Do) | Majestic 7194 | | | Vocal / swing |
| Georgie Auld Orch. | | 1946-04-30 | Wikipedia https://en.wikipedia.org/wiki/I_Don%27t_Know_Why_(I_Just_Do) | Musicraft 15078 | Auld compilations | | Swing |
| Eddie Heywood | | 1946-05-29 | Wikipedia https://en.wikipedia.org/wiki/I_Don%27t_Know_Why_(I_Just_Do) | Decca 23590 | Heywood compilations | | Swing piano |
| Erroll Garner Trio | | 1950-06-28 | Wikipedia https://en.wikipedia.org/wiki/I_Don%27t_Know_Why_(I_Just_Do) | Columbia 39038 / 39168 | *Long Ago and Far Away* (check) | | Piano trio |
| Eddie "Lockjaw" Davis Trio | | 1955-08-16 | Wikipedia https://en.wikipedia.org/wiki/I_Don%27t_Know_Why_(I_Just_Do) | King 4832 | | | Hard bop |
| Lou Donaldson | Lonnie Smith org, Peter Bernstein g, Kenny Washington d, Ralph Dorsey congas | 1993-07 | Wikipedia https://en.wikipedia.org/wiki/Caracas_(album) (the song article calls it a 1995 album) | *Caracas* (Milestone) | same | 4:58 | Soul jazz |

Dated candidates: 10. King Cole Trio (Capitol 1030) and Hoagy Carmichael have no date on the page read.

### 465. I've Never Been in Love Before
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Bing Crosby (**first**) | | 1950-09-07 | Wikipedia https://en.wikipedia.org/wiki/I%27ve_Never_Been_in_Love_Before (no partner stated there) | Decca | Crosby Decca compilations | ~3:00 | Vocal pop |
| Billy Eckstine | | 1950-10 | Wikipedia https://en.wikipedia.org/wiki/I%27ve_Never_Been_in_Love_Before | MGM | Eckstine MGM compilations | | Vocal |
| Chet Baker | Russ Freeman p, Jimmy Bond b, Larance Marable or Peter Littman d | 1956-07-23 / 07-30 | Wikipedia https://en.wikipedia.org/wiki/Chet_Baker_Sings (Forum Theatre, Los Angeles) | *Chet Baker Sings* (Pacific Jazz, 1956 reissue) | *Chet Baker Sings* | 4:29 | Cool vocal |
| June Christy | Pete Rugolo arr., Don Fagerquist tp, Frank Rosolino tb, Bud Shank as, Bob Cooper ts, Red Mitchell b, Shelly Manne d (album-wide) | 1957-01-03 / 01-15 / 01-21 | Wikipedia https://en.wikipedia.org/wiki/Fair_and_Warmer! (album-wide) | *Fair and Warmer!* (Capitol) | same | 1:51 | Vocal jazz |
| Oscar Peterson Trio (live, London House, Chicago) | Ray Brown b, Ed Thigpen d | 1961-07-28 / 07-29 | Wikipedia https://en.wikipedia.org/wiki/The_Trio_(Oscar_Peterson_album) | *The Trio* (Verve) | same | 5:35 | Piano trio |
| Monty Alexander Trio | | 1971-12-01 (snippet) | Radio Swiss Jazz search-result snippet https://www.radioswissjazz.ch/en/music-database/ (title page not read) | *We've Only Just Begun* (MPS) | same | | Piano trio |
| Pete Jolly / Jan Lundgren Quartet | | 2001-09-06 (snippet) | Radio Swiss Jazz search-result snippet (not read) | | | | Contemporary |

Dated candidates: 7 (fewer than 8: the other Wikipedia-listed names (Bassey, Darin, Day, Ronstadt, Streisand, Bergonzi, Laufey) carry no session dates on the pages read; Sonny Red 1959-12-05 appeared in a snippet under a garbled title, so it is left out). Wikipedia's list gives no duet partner for Crosby; Wikipedia's "If I Were a Bell" article names Patty Andrews for that tune on the same date.

### 466. If I Were a Bell
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Bing Crosby & Patty Andrews (**first**) | | 1950-09-07 | Wikipedia https://en.wikipedia.org/wiki/If_I_Were_a_Bell | Decca | Crosby compilations | ~3:00 | Vocal pop |
| Doris Day | | 1950-09-28 | Wikipedia https://en.wikipedia.org/wiki/If_I_Were_a_Bell | Columbia | Day compilations | | Vocal pop |
| Dinah Washington | Cannonball Adderley as, Junior Mance p, Hal Mooney arr. | 1956-04 | Wikipedia https://en.wikipedia.org/wiki/In_the_Land_of_Hi-Fi_(Dinah_Washington_album) (a fan site says April 24-25) | *In the Land of Hi-Fi* (EmArcy) | same | 2:04 | Vocal jazz |
| Miles Davis Quintet | John Coltrane ts, Red Garland p, Paul Chambers b, Philly Joe Jones d | 1956-10-26 | Wikipedia https://en.wikipedia.org/wiki/Relaxin%27_with_the_Miles_Davis_Quintet | *Relaxin'* (Prestige, 1958) | same | 8:15 | Hard bop |
| Red Garland Trio | Paul Chambers b, Art Taylor d | 1956-12-14 | Wikipedia https://en.wikipedia.org/wiki/Red_Garland%27s_Piano | *Red Garland's Piano* (Prestige) | same | 6:41 | Piano trio |
| Blossom Dearie | Ray Brown b, Mundell Lowe g, Ed Thigpen d | 1958-09-12 / 09-13 | Wikipedia https://en.wikipedia.org/wiki/Once_Upon_a_Summertime_(Blossom_Dearie_album) | *Once Upon a Summertime* (Verve) | same | 3:05 | Vocal jazz |
| Ella Fitzgerald | | 1958-11-22 / 11-23 | Wikipedia https://en.wikipedia.org/wiki/Ella_Swings_Lightly | *Ella Swings Lightly* (Verve) | same | 2:33 | Vocal jazz |

Dated candidates: 7 (fewer than 8: further jazz versions found (Carmen McRae, Eddie Costa, Three Sounds, Sarah Vaughan/Basie bonus track) had no date on a readable page; the DAHR pages answered 403). Sarah Vaughan's Basie album sessions are 1960-07-19 and 1961-01-10/13, but the track (a 1996 bonus) is not assigned to one. Earlier note: the catalog's Dinah/Ella "1956/1958" years are now sourced above; the Miles date is 1956-10-26, not May.

### 467. Our Delight
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Dizzy Gillespie Orch. (**first**; date corrected from the catalog) | Dave Burns, Talib Daawud, John Lynch, Ray Orr, Dizzy Gillespie tp; Leon Comegys, Charles Greenlea, Al Moore tb; John Brown, Howard Johnson as; Ray Abrams, Warren Lucky ts; Pee Wee Moore bs; Milt Jackson (listed as p), Ray Brown b, Kenny Clarke d | 1946-06-10 | jazzdisco.org Gillespie discography https://www.jazzdisco.org/dizzy-gillespie/discography/ (matrix 5550, Musicraft 399; no Fats Navarro in the personnel) | Musicraft 399 | Gillespie 1940s big band compilations | ~3:00 | Bebop big band |
| Tadd Dameron Sextet | Fats Navarro tp, Ernie Henry as, Charlie Rouse ts, Tadd Dameron p, Nelson Boyd b, Shadow Wilson d | 1947-09-26 (snippet) | Fresh Sound listing seen via search result; Wikipedia https://en.wikipedia.org/wiki/The_Fabulous_Fats_Navarro,_Vol._1 gives three album dates (1947-09-26, 1948-10-11, 1949-08-09) without matching tracks | Blue Note (issued 1957 on *The Fabulous Fats Navarro Vol. 1*) | *The Fabulous Fats Navarro Vol. 1* | 3:00 (alt take 3:09) | Bebop |
| Miles Davis with Jimmy Forrest | Jimmy Forrest ts, Charles Fox p, Johnny Mixon b, Oscar Oldham d | c. spring 1952 (live at The Barrel, St. Louis) | jazzdisco.org Miles Davis discography https://www.jazzdisco.org/miles-davis/discography/ ("circa") | Prestige P-7858 / PCD-24117-2 | *Our Delight: Recorded Live at The Barrel* | | Bop, live |
| Bill Evans Trio | Teddy Kotick b, Paul Motian d | 1956-09-18 / 09-27 | Wikipedia https://en.wikipedia.org/wiki/New_Jazz_Conceptions (album-wide) | *New Jazz Conceptions* (Riverside) | same | 4:47 | Piano trio |
| Red Garland Quintet | John Coltrane ts, Donald Byrd tp, George Joyner b, Art Taylor d | 1957-11-15 | musicfactsdb https://musicfactsdb.com/Recording/Index/3031802 (Van Gelder Studio) | *All Mornin' Long* (Prestige, 1958) | same | | Hard bop |
| Cannonball Adderley Quintet (live, Lighthouse, Hermosa Beach) | Nat Adderley cnt, Victor Feldman p, Sam Jones b, Louis Hayes d | 1960-10-16 | Wikipedia https://en.wikipedia.org/wiki/The_Cannonball_Adderley_Quintet_at_the_Lighthouse (via search result) | *At the Lighthouse* (Riverside; track added on later CD/Landmark reissue) | same (check CD) | 6:54 | Hard bop, live |
| Tadd Dameron Orch. | Clark Terry, Ernie Royal, Charlie Shavers, Joe Wilder tp; Johnny Griffin ts; Bill Evans p; Ron Carter, George Duvivier b; Philly Joe Jones d; Barbara Winfield voc | 1962-02 / 04 | Wikipedia https://en.wikipedia.org/wiki/The_Magic_Touch_(Tadd_Dameron_album) (album-wide) | *The Magic Touch* (Riverside) | same | | Big band bebop |

Dated candidates: 7 (6 solid, 1 snippet; the Miles/Forrest row is "circa"). Fewer than 8: the 2010 Ethan Iverson trio and other covers were undated on pages read. **Correction to the catalog:** Wikipedia's 1946-07-09 is wrong for "Our Delight"; jazzdisco places it at the 1946-06-10 NYC Gillespie session (Musicraft 399, matrices 5550/5551), and 1946-07-09 is a different session (One Bass Hit Pt 2, Ray's Idea, Things to Come). Fats Navarro is not in the 1946 band personnel; he plays on the Dameron 1947 sextet version. Two Hi-Fly "Spotlight Lounge, Washington" broadcasts (May-June and 1946-06-18) also contain it, undated or later. Also check: the Cannonball track is a bonus on later issues, not the original LP.

### 468. See See Rider
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Ma Rainey and Her Georgia Jazz Band (**first**) | Louis Armstrong cnt (per Wikipedia) | 1924-10-16 | Wikipedia https://en.wikipedia.org/wiki/C._C._Rider | Paramount 12252 (1925) | Rainey compilations | ~3:00 | Classic blues |
| Wee Bea Booze | probably Sam Price p | 1942-03-26 (snippet; the 1943 hit year in the old row is the chart year) | DAHR Decca matrix 70570, search-result snippet https://adp.library.ucsb.edu/index.php/matrix/refer/2000298683 | Decca 48055 | | | Jump blues |
| Red Prysock / Tiny Grimes Quintet | | 1948-08-01 (snippet) | DAHR Atlantic matrix 138, search-result snippet https://adp.library.ucsb.edu/index.php/matrix/refer/2000494285 | Atlantic | | | R&B / jump |
| Louis Armstrong | | 1957-01-28 (snippet) | DAHR Decca matrix 101495, search-result snippet https://adp.library.ucsb.edu/index.php/matrix/refer/2000319797 | Brunswick 45 | | | Trad / swing |
| Jimmy Smith | Kenny Burrell g, Percy France ts, Donald Bailey d | 1959-06-16 | Wikipedia https://en.wikipedia.org/wiki/Home_Cookin%27_(album) (via search result) and a Blue Note blog (BLP 4050) | *Home Cookin'* (Blue Note) | same | 6:35 | Soul jazz |
| Yusef Lateef (live, Pep's, Philadelphia) | Richard Williams tp, Mike Nock p, Ernie Farrow b, James Black d | 1964-06-29 | Wikipedia https://en.wikipedia.org/wiki/Live_at_Pep%27s | *Live at Pep's* (Impulse!) | same | 5:21 | Hard bop |
| Gene Harris Quartet | Ron Escheté g, Luther Hughes b, Harold Jones d | 1991-06-29 | Radio Swiss Jazz https://www.radioswissjazz.ch/en/music-database/title/49986369ce3b128c788b4b0474af0ffc7e93 | *Black and Blue* (Concord) | same | | Soul jazz piano |
| Ray Charles Trio | Gossie McKee g, Milton Garret b | spring 1950 (snippet; month not given) | search-result snippet (itsallaboutray.com page not read) | | | | R&B |
| Jimmy Rushing | | session date not found | JS sample | | *The Essential Jimmy Rushing* | | Swing blues |
| Jimmy McGriff | | session date not found | JS sample | | *Greatest Hits* | | Soul jazz |

Dated candidates: 8 (5 resting on snippets: Booze, Prysock/Grimes, Armstrong, Charles (spring only), and the Rainey row is solid). Wee Bea Booze's Decca session is dated 1942-03-26 in the DAHR snippet, so her recording predates the 1943 chart year; Rainey's remains the earliest. Chuck Willis (1957) and LaVern Baker (1963) are year-only on Wikipedia.

### 469. Russian Lullaby
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Roger Wolfe Kahn Orch. (**first dated found**; earlier than catalog, snippet) | Henri Garden voc | 1927-04-14 (snippet; take 3) | DAHR Victor matrix BVE-38468, search-result snippet https://adp.library.ucsb.edu/index.php/matrix/refer/800012728 (DAHR fetch answered 403) | Victor 20602 (7/1927) | 1920s dance-band compilations | | Dance band |
| Fredric Fradkin / Lew White | | 1927-06-03 | DAHR (existing note) https://adp.library.ucsb.edu/index.php/matrix/refer/2000224141 | Brunswick | likely not on Spotify | | Dance |
| Bunny Berigan Orch. | Bunny Berigan tp, Steve Lipkins tp, Georgie Auld ts, Joe Lippman p, George Wettling d (full band on source), Dick Rose arr. | 1937-12-23 | Mr. Trumpet blog https://bunnyberiganmrtrumpet.com/2019/10/30/russian-lullaby-1937/ and DAHR snippet (BS-017768) | Victor | *Let's Do It!* / Berigan compilations | | Swing |
| Guy Lombardo Orch. | | 1938-02-23 (snippet) | DAHR search-result snippet | | | | Sweet dance band |
| Benny Goodman Orch. | | 1938-09-14 | DAHR Victor matrix BS-025478 (Chicago), search-result snippet https://adp.library.ucsb.edu/index.php/matrix/refer/200033267; MusicFactsDB agrees | Victor 26060 (per snippet list) | *Sing, Sing, Sing*-era Goodman compilations (check) | | Swing |
| John Coltrane | Red Garland p, Paul Chambers b, Art Taylor d | 1958-02-07 | Wikipedia https://en.wikipedia.org/wiki/Soultrane (Van Gelder Studio) | *Soultrane* (Prestige) | same | 5:33 | Hard bop |
| Ella Fitzgerald | Paul Weston arr. | 1958-03-13 / 03-19 | Wikipedia https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_the_Irving_Berlin_Song_Book (album-wide) | *Ella Fitzgerald Sings the Irving Berlin Song Book* (Verve) | same | 1:55 | Vocal jazz |
| Cab Calloway Orch. | | date not found | JS sample | | *Boog It* | | Swing |
| Tony Bennett / Dizzy Gillespie | Dizzy Gillespie tp, Ralph Sharon p | 1987 (date not found on Wikipedia; the Bennett discography gives May 1987 only for another track) | Wikipedia https://en.wikipedia.org/wiki/Bennett/Berlin | *Bennett/Berlin* (Columbia) | same | 2:11 | Vocal |

Dated candidates: 7 (4 rest on snippets or one-page sources). Fewer than 8: Oscar Alemán, Red Norvo (1944), Franklyn Baur, Shilkret and other 1927 Victor versions appear in search results without dates I could read (DAHR direct fetches answer 403). **Possible earlier first recording:** Roger Wolfe Kahn's Victor session (matrix BVE-38468) is dated 1927-04-14 in a DAHR snippet, before the catalog's 1927-06-03 Fradkin/White; Franklyn Baur's Victor BVE-38363 (a lower matrix number, same year) is undated here and may be earlier still. The catalog should be rechecked directly on DAHR.

### 470. The Good Life
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Sacha Distel & ensemble, instrumental "Marina" (same tune, French; not under this title) | | 1961-12 | Wikipedia https://en.wikipedia.org/wiki/The_Good_Life_(1962_song) | early 1962 release | Distel compilations | | French pop / jazz |
| Betty Carter (English lyric, said to precede Bennett) | | "later in 1962" (no exact date) | Wikipedia https://en.wikipedia.org/wiki/The_Good_Life_(1962_song) | *'Round Midnight* (Atco, 1963) | same | | Vocal jazz |
| Tony Bennett (**first English release, dated**) | | 1962-12-19 | Wikipedia https://en.wikipedia.org/wiki/The_Good_Life_(1962_song); Bennett discography https://discography.bloggingtonybennett.com/?p=1730 | *I Wanna Be Around* (Columbia) | same | ~3:00 | Vocal pop/jazz |
| Hank Mobley | Donald Byrd tp, Herbie Hancock p, Butch Warren b, Philly Joe Jones d | 1963-03-07 | Wikipedia https://en.wikipedia.org/wiki/The_Turnaround! | *The Turnaround!* (Blue Note, 1965) | same | 5:09 | Hard bop |
| Shirley Horn | | 1963-12-15 (snippet) | Radio Swiss Jazz search-result snippet (title page not read) | *Jazz for Dining* | same | | Vocal jazz |
| Duke Ellington Orch. | Duke Ellington p, Johnny Hodges as, Paul Gonsalves ts, Cootie Williams tp, and others | 1964-05-19 | musicfactsdb https://musicfactsdb.com/Recording/Index/11789757 (Fine Recording Studios) | *Ellington '66* | same | | Big band |
| Dena DeRose | | 2002-02-05 (snippet) | Radio Swiss Jazz search-result snippet | | | | Piano / vocal |
| Julie London | | date not found | JS sample | | *The Very Best Of* | | Vocal |
| Nancy Wilson | | date not found | JS sample | | *Today, Tomorrow, Forever* | | Vocal jazz |
| Charles McPherson | | date not found | JS sample | | *From This Moment On!* | | Bop |

Dated candidates: 6 (fewer than 8: further versions (Eckstine, Ann-Margret, Drifters, Nancy Wilson, McPherson, Julie London) had no session date on pages read; the Wikipedia pages for the Wilson and McPherson albums were not found by direct address). The Wikipedia article says Betty Carter recorded the English version first, "later in 1962", with no exact date, so Bennett's 1962-12-19 stays the earliest exactly dated English version. Distel's instrumental of the same tune ("Marina", December 1961) predates it but under another title.

### 471. The Folks Who Live on the Hill
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Bing Crosby (**first**) | | 1937-09-20 | Wikipedia https://en.wikipedia.org/wiki/The_Folks_Who_Live_on_the_Hill | Decca 1462 | Crosby compilations | ~3:00 | Vocal pop |
| Peggy Lee, Nelson Riddle arr., Frank Sinatra cond. | | 1957-04 (sessions April 2 to April 30 or to August 30; sources differ) | Wikipedia https://en.wikipedia.org/wiki/The_Man_I_Love_(album) (via search result) | *The Man I Love* (Capitol) | same | 3:37 | Vocal jazz |
| Stan Getz Quartet (live/church session, Copenhagen) | Jan Johansson p, Daniel Jordan b, William Schiopffe d | 1960-01-14 / 01-15 | jazzdisco.org Verve 1960 https://www.jazzdisco.org/verve-records/discography-1960 (track not assigned to a day) | Verve MGV-8393-2 (*Stan Getz at Large*, 1961) | *Stan Getz at Large* | | Cool tenor |
| Johnny Mathis | Glenn Osser arr. | 1960-05-25 | Wikipedia https://en.wikipedia.org/wiki/Johnny%27s_Mood (liner-note dates; musicfactsdb's 1960-07-18 is the release date) | *Johnny's Mood* (Columbia) | same | 3:50 | Vocal pop |
| Bill Henderson with the Oscar Peterson Trio | Oscar Peterson p, Ray Brown b, Ed Thigpen d | 1963-02 | Wikipedia https://en.wikipedia.org/wiki/Bill_Henderson_with_the_Oscar_Peterson_Trio | *Bill Henderson with the Oscar Peterson Trio* (Verve) | same | 3:41 | Vocal jazz |
| Diana Krall | Christian McBride b, Lewis Nash d | 1994-09-13 / 09-16 | Wikipedia https://en.wikipedia.org/wiki/Only_Trust_Your_Heart_(album) (Power Station, New York) | *Only Trust Your Heart* (GRP) | same | 4:18 | Contemporary vocal |
| Johnny Hartman | | 1972 (album year only) | Wikipedia | *Today* | same | | Vocal jazz |

Dated candidates: 6 (fewer than 8: of some 18 versions checked (Wikipedia and musicfactsdb lists), the rest gave only album years, e.g. Hartman, Nina Simone, Gloria Lynne, Sammy Davis Jr.; musicfactsdb's dates mix release and session dates and were not used as session dates).

### 472. My Man
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Fanny Brice (**first English**) | | 1921-11 (Nov 8 / Nov 15) | DAHR (existing note) https://adp.library.ucsb.edu/index.php/matrix/refer/700011014 | Victor 45263 | Brice compilations | ~3:00 | Vaudeville |
| Billie Holiday with Teddy Wilson Orch. | Teddy Wilson p | 1937-11-01 | DAHR Brunswick matrix B21984, search-result snippet https://adp.library.ucsb.edu/index.php/matrix/refer/2000472240 (billieholiday.be agrees; page would not load) | Brunswick 8008 | *Anthology Deluxe Edition* (JS) / Holiday-Wilson compilations | | Vocal jazz / swing |
| Peggy Lee | Jack Marshall arr. | 1959-05 | Wikipedia https://en.wikipedia.org/wiki/I_Like_Men! | *I Like Men!* (Capitol) | same | 2:13 | Vocal |
| Barbra Streisand | | 1965-02-01 / 04-26 / 04-30 | Wikipedia https://en.wikipedia.org/wiki/My_Name_Is_Barbra (album-wide; Columbia Studio A) | *My Name Is Barbra* (Columbia) | same | 2:57 | Vocal pop |
| Diana Ross (live, Frontier Hotel, Las Vegas) | | 1970-01-14 | Wikipedia https://en.wikipedia.org/wiki/My_Man_(song) | *Farewell* (Motown, 1970) | same | | Vocal pop, live |
| Etta James | Cedar Walton p, Red Holloway ts, George Bohanon tb | 2000-11-30 / 2001-02-27 (album-wide) | Wikipedia https://en.wikipedia.org/wiki/Blue_Gardenia_(album) | *Blue Gardenia* (Private Music) | same | 5:09 | Contemporary vocal |
| Pearl Bailey | | date not found | JS sample | | *My Man* | | Vocal |

Dated candidates: 6 (fewer than 8: the other versions on Wikipedia (Jack Hylton 1921, Alice Faye, Mireille Mathieu, Maruja Garrido) have no session date on the page; Holiday's later 1948 and 1952 takes were not read; nothing dated was found for Mistinguett's 1920 French recording, so Brice's remains the earliest dated).

### 473. I'll See You in My Dreams
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Isham Jones Orch. with Ray Miller's Orch., Frank Bessinger voc (**first**) | | 1924-12-04 | Wikipedia https://en.wikipedia.org/wiki/I%27ll_See_You_in_My_Dreams_(1924_song) and DAHR (existing note) | Brunswick 2788 (Feb 1925) | 1920s compilations | ~3:00 | Dance band |
| Django Reinhardt, Quintette du Hot Club de France | Django Reinhardt g (Grappelli on the JS sample) | 1939-06-30 (snippet, Paris; one database entry) | MusicBrainz search-result snippet (https://mb.videolan.org/track/7428737c-f569-304a-accb-e20e1aba0e73, track page not read) | | *Parisian Swing* | 2:28-2:37 | Gypsy jazz |
| Bing Crosby | | 1947-11-27 | Wikipedia https://en.wikipedia.org/wiki/I%27ll_See_You_in_My_Dreams_(1924_song) | Decca | Crosby compilations | | Vocal pop |
| Anita O'Day | Buddy Bregman arr., Barney Kessel g, Paul Smith p, Joe Mondragon b, Alvin Stoller d | 1955-12-06 / 12-08 | Wikipedia https://en.wikipedia.org/wiki/This_Is_Anita (album-wide; Capitol Studios, LA) | *Anita* / *This Is Anita* (Verve) | *Anita* | 2:45 | Vocal jazz |
| Rossano Sportiello / Bernd Lhotzky | | 2010-10-23 (snippet) | Radio Swiss Jazz search-result snippet (Boswil) | *Piano Summit - Finale* | | | Stride / swing piano |
| Diana Krall | Tony Garnier b, Karriem Riggins d, Marc Ribot g, Stuart Duncan fiddle | fall 2016 (Capitol Studios, Hollywood) | Wikipedia https://en.wikipedia.org/wiki/Turn_Up_the_Quiet | *Turn Up the Quiet* (Verve) | same | 3:51 | Contemporary vocal |
| Claude Thornhill Orch. | | date not found (1949-53) | JS sample | | *1949-1953 Performances* | | Swing |
| Ella Fitzgerald | | date not found | JS sample | | *The Best Of* | | Vocal |

Dated candidates: 5 solid-or-snippet (6 with the fall-2016 year-level row) (fewer than 8: Whiteman (1925), Lombardo (BS-017022), Armstrong, Marion Harris, Doris Day (album Dec 1951), Teddy Wilson (1936-12-16 only as a session header in a snippet) lacked a dated page I could read; Wikipedia gives only years for most others).

### 474. The Touch of Your Lips
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Ray Noble Orch., Al Bowlly (**first**, year only) | | 1936 (date not found) | Wikipedia https://en.wikipedia.org/wiki/The_Touch_of_Your_Lips | single | 1930s compilations | ~3:00 | Dance band |
| Bing Crosby, Victor Young Orch. | | 1936-03-24 | Wikipedia https://en.wikipedia.org/wiki/The_Touch_of_Your_Lips | Decca | Crosby compilations | ~3:00 | Vocal |
| Art Farmer | Benny Golson ts, Bill Evans p, Addison Farmer b, Dave Bailey d | 1958-09-10 / 09-11 / 09-14 | Wikipedia https://en.wikipedia.org/wiki/Modern_Art_(Art_Farmer_album) (album-wide; Nola's Penthouse, NYC) | *Modern Art* (United Artists) | same | 4:52 | Hard bop |
| Ben Webster / Oscar Peterson | Ray Brown b, Ed Thigpen d | 1959-11-06 | Wikipedia https://en.wikipedia.org/wiki/Ben_Webster_Meets_Oscar_Peterson (United Recorders, Hollywood) | *Ben Webster Meets Oscar Peterson* (Verve) | same | 6:20 | Mainstream |
| Bobby Timmons | Blue Mitchell tp, Sam Jones b, Art Blakey d | 1960-08-12 / 08-17 | Wikipedia https://en.wikipedia.org/wiki/Soul_Time (album-wide) | *Soul Time* (Riverside) | same | 4:10 | Soul jazz |
| Bill Evans Trio (live, Montreux) | Eddie Gomez b, Jack DeJohnette d | 1968-06-15 | Wikipedia https://en.wikipedia.org/wiki/Bill_Evans_at_the_Montreux_Jazz_Festival | *Bill Evans at the Montreux Jazz Festival* (Verve) | same | 4:45 | Piano trio, live |
| Tony Bennett / Bill Evans | | 1975-06-10 / 06-13 | Wikipedia https://en.wikipedia.org/wiki/The_Tony_Bennett/Bill_Evans_Album | *The Tony Bennett/Bill Evans Album* (Fantasy) | same | 3:56 | Vocal / piano duo |
| Bill Evans (solo) | | 1975-12-16 / 12-18 | Wikipedia https://en.wikipedia.org/wiki/Alone_(Again) (Fantasy Studios; "Alone (Again)" is the album title) | *Alone (Again)* (Fantasy) | same | 7:07 | Solo piano |

Dated candidates: 8 (7 exactly dated). Wikipedia says Noble/Bowlly is the original but gives no session date, so Crosby's 1936-03-24 stays the earliest exactly dated.

### 475. Ask Me Now
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Thelonious Monk (**first**) | Sahib Shihab as, Milt Jackson vib, Al McKibbon b, Art Blakey d (per jazzdisco; other sources describe a trio of Monk, McKibbon, Blakey) | 1951-07-23 | jazzdisco.org Monk discography https://www.jazzdisco.org/thelonious-monk/discography/ (WOR Studios, NYC; take BN396-1) | Blue Note 1591 / BLP 1511 | *Genius of Modern Music Vol. 2* | ~3:00 | Bebop |
| Steve Lacy | Mal Waldron p, Buell Neidlinger b, Elvin Jones d | 1958-10-17 | Wikipedia https://en.wikipedia.org/wiki/Reflections_(Steve_Lacy_album) (via search result; Van Gelder Studio) | *Reflections: Steve Lacy Plays Thelonious Monk* (New Jazz) | same | 4:58 | Hard bop / Monk repertoire |
| Thelonious Monk Quintet | Thad Jones cnt, Charlie Rouse ts, Sam Jones b, Art Taylor d | 1959-06-01 / 06-02 | jazzdisco.org Monk discography https://www.jazzdisco.org/thelonious-monk/discography/ (Reeves Sound Studios; release inferred from a "same as above" line: Riverside RLP 12-305) | Riverside | *5 by Monk by 5* (check) | | Hard bop |
| Pee Wee Russell | Marshall Brown vtb, Russell George b, Ronnie Bedford d | 1963-04-09 / 04-10 | Wikipedia https://en.wikipedia.org/wiki/Ask_Me_Now! | *Ask Me Now!* (Impulse!) | same | 2:30 | Mainstream clarinet |
| Thelonious Monk (solo) | | 1965-02-23 | jazzdisco.org Monk discography https://www.jazzdisco.org/thelonious-monk/discography/ (take CO85578-2) | *Solo Monk* (Columbia CL 2349) | same | 4:35 | Solo piano |
| Tommy Flanagan Trio | George Mraz b, Art Taylor d | 1982-11-30 / 12-01 | Wikipedia https://en.wikipedia.org/wiki/Thelonica (Eurosound, NYC) | *Thelonica* (Enja) | same | 4:10 | Piano trio |
| Kenny Barron Trio | Ray Drummond b, Ben Riley d | 1991-01-17 | Wikipedia https://en.wikipedia.org/wiki/Lemuria-Seascape (Van Gelder Studio) | *Lemuria-Seascape* (Candid) | same | 5:31 | Contemporary piano trio |
| Barry Harris Trio | | session date not found | JS sample | *Backyard* | same | | Bop |

Dated candidates: 7 (fewer than 8: other covers (Walter Smith III 2018, Doug Webb 2014, Kreisberg 2004) are year-level only on allsolos; the Wikipedia page for the Barry Harris album was not found). Date note: jazzdisco lists a quintet (with Shihab and Jackson) for the 1951 session, but the old row's trio personnel (McKibbon, Blakey) comes from search results; the date agrees. Solo Monk's album range per Wikipedia is 1964-10-31 to 1965-03-02; jazzdisco dates this take 1965-02-23.

### 476. Silent Night, Holy Night
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Haydn Quartet (**first dated found**) | male vocal quartet, unaccompanied | 1905-10-05 | DAHR Victor matrix B-2784 (see the song's findings above; https://adp.library.ucsb.edu/index.php/matrix/refer/200004249) | Victor 4511 | early-acoustic compilations | ~3:00 | Carol / vocal quartet |
| Bing Crosby (Georgie Stoll orch. per a session note) | | 1935-11-13 (snippet; an earlier DAHR "white label special" DLA 97 is dated 1935-02-21, also snippet) | DAHR Decca matrix DLA 261, search-result snippet https://adp.library.ucsb.edu/index.php/matrix/refer/2000266684 | Decca 621 | *Bing: His Legendary Years* | | Vocal |
| Chet Baker | | 1986-01-07 (snippet; New Orleans; "Part 1") | Radio Swiss Jazz search-result snippet (page not read; day/month order as shown) | *Silent Nights* | same | | Cool jazz |
| Dave Brubeck (solo piano) | | 1996-06-06 / 06-08 | Wikipedia https://en.wikipedia.org/wiki/A_Dave_Brubeck_Christmas (Ambient Recording Studio, Stamford) | *A Dave Brubeck Christmas* (Telarc) | same | 4:53 | Solo piano |
| Mark Shane's X-Mas Allstars | Mark Shane p, Harry Allen ts, James Chirillo g, Pat O'Leary b, Dave Ratajczak d | 1998-12-17 | Radio Swiss Jazz https://www.radioswissjazz.ch/en/music-database/title/212786863bdb25b8aa06b0b03c066b868db0 (New York) | *What Would Santa Say?* (Nagel-Heyer, 1999) | same | | Swing |
| Doc Severinsen | | c. 1991 (release year; session date not found) | JS sample; sessiondays/jazz archive snippets | *Merry Christmas from Doc Severinsen and the Tonight Show Orchestra* | same | 2:55 | Big band |
| Joe Satriani | | session date not found | JS sample | | *Merry Axemas* | | Rock guitar |

Dated candidates: 5 (3 solid, 2 snippets) (fewer than 8: the tune is a carol with few jazz sessions; Wikipedia's recording list is chart-based without session dates; Ella's *Swinging Christmas* does not include it; further Radio Swiss Jazz titles (Galloway/McShann 1992, Caribbean Jazz Project 2001, DeFrancesco 2014) gave years only).

### 477. Soul Eyes
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Mal Waldron et al., Prestige All Stars (**first**) | John Coltrane ts, Bobby Jaspar ts, Idrees Sulieman tp, Webster Young tp, Kenny Burrell g, Paul Chambers b, Art Taylor d (album-wide) | 1957-03-22 | jazzdisco.org Coltrane discography https://www.jazzdisco.org/john-coltrane/discography/ and Wikipedia (Van Gelder Studio, Hackensack) | *Interplay for 2 Trumpets and 2 Tenors* (Prestige PRLP 7112) | same | 17:31 | Hard bop |
| John Coltrane Quartet | McCoy Tyner p, Jimmy Garrison b, Elvin Jones d | 1962-06-19 (unissued tries on 1962-04-11 and 04-12) | jazzdisco.org https://www.jazzdisco.org/john-coltrane/discography/ (take 10981; Van Gelder Studio, Englewood Cliffs) | *Coltrane* (Impulse!) | same | 5:26 | Modal / post-bop |
| Mal Waldron (solo piano) | | 1978-05-08 | Wikipedia https://en.wikipedia.org/wiki/Moods_(Mal_Waldron_album) (Tonstudio Bauer, Ludwigsburg) | *Moods* (Enja) | same | 6:52 | Solo piano |
| Stan Getz / Kenny Barron (live, Jazzhus Montmartre, Copenhagen) | Kenny Barron p | 1991-03-03 (also 03-04 and 03-05 takes) | Wikipedia https://en.wikipedia.org/wiki/People_Time | *People Time* (box set, 2009) | same | 5:45 / 7:47 / 7:30 | Duo, live |
| Art Farmer (live, Blue Note, Fukuoka) | Geoff Keezer p, Kenny Davis b, Lewis Nash d | 1991-05 (snippet) | AllMusic snippet via search result (https://allmusic.com/album/soul-eyes-mw0000081096; page not read) | *Soul Eyes: Live at the Blue Note* (Enja, 1992) | same | | Post-bop, live |
| Vanessa Rubin | | 1991 (year only, Brooklyn; snippet) | Radio Swiss Jazz snippet (the album is 1992, Novus) | *Soul Eyes* (Novus) | same | | Vocal jazz |
| Jeanne Lee / Mal Waldron | | 1997 (year only) | Wikipedia | *Soul Eyes* (BMG) | same | | Vocal |
| Kandace Springs | | 2016 (year only) | Wikipedia | *Soul Eyes* | same | | Contemporary |

Dated candidates: 5 (fewer than 8: Rubin, Lee, Springs are year-level only; Wikipedia pages for the Waldron 1997 and Springs albums were not found at the addresses tried; the Antonioli 1984 vocal and other versions gave no dated page). The tune's first recording stays the 1957-03-22 Prestige session (jazzdisco and Wikipedia agree).

### 478. Swing Low, Sweet Chariot
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Standard Quartette (**first**, year only) | | 1894 | Wikipedia https://en.wikipedia.org/wiki/Swing_Low,_Sweet_Chariot | | unlikely on Spotify | | Early vocal |
| Fisk University Jubilee Quartet | | 1909-12-01 | Wikipedia https://en.wikipedia.org/wiki/Swing_Low,_Sweet_Chariot; Library of Congress per search result | Victor 16453 | spiritual compilations | | Spiritual |
| Apollo Jubilee Quartette | | 1912-02-26 | Wikipedia https://en.wikipedia.org/wiki/Swing_Low,_Sweet_Chariot | Columbia A1169 | spiritual compilations | | Spiritual |
| Paul Robeson | | 1926-01-07 | Wikipedia https://en.wikipedia.org/wiki/Swing_Low,_Sweet_Chariot | Victor 20068 | Robeson compilations | | Vocal |
| Benny Goodman Orch. | Allan Reuss g, Art Rollini ts, Vido Musso ts, Ziggy Elman tp | 1936-12-09 (snippet) | musicfactsdb search-result snippet https://musicfactsdb.com/Recording/Index/7924440 | (first issued 1995) | Goodman compilations | 2:25 | Swing |
| Bing Crosby | | 1938-04-25 | Wikipedia https://en.wikipedia.org/wiki/Swing_Low,_Sweet_Chariot | Decca | Crosby compilations | | Vocal |
| Tommy Dorsey Orch. | Ziggy Elman tp, Sid Weiss b | 1941-02-17 (snippet) | musicfactsdb search-result snippet https://musicfactsdb.com/Recording/Index/19947776 | Victor | Dorsey compilations | | Swing |
| Louis Armstrong with Sy Oliver choir | | 1958-02-04 / 02-06 / 02-07 (snippet; the track is not assigned to a day) | Presto listing and DAHR matrix snippet (Decca DL-8741), https://live.prestomusic.com/jazz/products/8475552--louis-and-the-good-book | *Louis and the Good Book* (Decca) | same | 3:10 | Vocal / trad |
| Albert Ayler | | 1964-02-24 (snippet) | Wikipedia mirror of *Swing Low Sweet Spiritual* seen via search result https://www.wikipedia.com/wiki/Swing_Low_Sweet_Spiritual (Atlantic Studios, NYC; first issued 1981) | *Swing Low Sweet Spiritual* | same | | Free jazz |
| Eric Clapton | Dick Sims org, Carl Radle b, Jamie Oldaker d, Yvonne Elliman voc | late 1974 to early 1975 | Wikipedia https://en.wikipedia.org/wiki/There%27s_One_in_Every_Crowd | *There's One in Every Crowd* (RSO) | same | 3:33 | Reggae-rock |

Dated candidates: 10 (several rest on snippets: Goodman, Dorsey, Armstrong (range), Ayler). Dizzy Gillespie's "Swing Low, Sweet Cadillac" (live 1967-05-25 / 05-26, Memory Lane, Los Angeles, Impulse! AS-9149) is a derived tune and is not counted. Peggy Lee (1946), Sam Cooke (1961) and Kenny Ball (1962) are year-level only.

### 479. The Girl from Ipanema
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Pery Ribeiro (**first**, year only) | | 1962 | Wikipedia https://en.wikipedia.org/wiki/The_Girl_from_Ipanema | | Brazilian compilations | | Bossa nova |
| Stan Getz / Joao Gilberto (Astrud Gilberto voc) | Antonio Carlos Jobim p, Sebastiao Neto b, Milton Banana d | 1963-03-18 / 03-19 | Wikipedia https://en.wikipedia.org/wiki/Getz/Gilberto (A&R Studios, NYC) | *Getz/Gilberto* (Verve) | same | 5:21 (single 2:54) | Bossa nova |
| Antonio Carlos Jobim | George Duvivier b, Edison Machado d, Leo Wright fl, Claus Ogerman cond. | 1963-05-09 / 05-10 | Wikipedia https://en.wikipedia.org/wiki/The_Composer_of_Desafinado,_Plays (A&R Studios) | *The Composer of Desafinado, Plays* (Verve) | same | 2:42 | Bossa nova |
| Vince Guaraldi / Bola Sete | Bola Sete g, Fred Marshall or Monty Budwig b, Jerry Granelli or Nick Martinez d | late 1964 (no exact date) | Wikipedia https://en.wikipedia.org/wiki/From_All_Sides | *From All Sides* (Fantasy, 1965) | same | 5:19 | Piano / guitar jazz |
| Oscar Peterson Trio | Ray Brown b, Ed Thigpen d | 1964-10-19 / 10-20 (snippet) | musicfactsdb search-result snippet https://musicfactsdb.com/Recording/Index/30435838 (RCA Studios, NYC) | *We Get Requests* (Verve) | same | 3:54 | Piano trio |
| Archie Shepp | | 1965-02-16 (snippet) | musicfactsdb search-result snippet https://musicfactsdb.com/Recording/Index/795318 (Van Gelder Studio) | *Fire Music* (Impulse!) | same | | Free jazz |
| Frank Sinatra & Antonio Carlos Jobim | Claus Ogerman arr. | 1967-01-30 / 02-01 | Wikipedia https://en.wikipedia.org/wiki/Francis_Albert_Sinatra_%26_Antonio_Carlos_Jobim (United Western Recorders, Hollywood) | *Francis Albert Sinatra & Antonio Carlos Jobim* (Reprise) | same | 3:00 | Vocal |
| Ella Fitzgerald | Clark Terry tp, Zoot Sims ts, Toots Thielemans hca, Joe Pass g | 1980-09-17 / 09-19 and 1981-03-18 / 03-20 | Wikipedia https://en.wikipedia.org/wiki/Ella_Abra%C3%A7a_Jobim (album-wide) | *Ella Abraca Jobim* (Pablo) | same | 3:50 | Vocal jazz / bossa nova |
| Diana Krall ("The Boy from Ipanema") | Anthony Wilson g, John Clayton b, Jeff Hamilton d | 2009 (year only) | Wikipedia https://en.wikipedia.org/wiki/Quiet_Nights_(Diana_Krall_album) | *Quiet Nights* (Verve) | same | 4:52 | Contemporary vocal |
| Eliane Elias | Michael Brecker ts, Marc Johnson b | session date not found (album released 1998) | Wikipedia https://en.wikipedia.org/wiki/Eliane_Elias_Sings_Jobim | *Eliane Elias Sings Jobim* (Blue Note) | same | 3:53 | Contemporary |

Dated candidates: 7 (fewer than 8: Getz/Gilberto, Jobim, Sinatra and Ella solid; Guaraldi month-level (late 1964); Peterson and Shepp rest on snippets; Krall (2009) and Pery Ribeiro (1962) are year-only; Elias undated). The catalog's earliest (Pery Ribeiro, 1962) is still year-only; Wikipedia gives no day. Getz/Gilberto was recorded 1963-03-18/19, issued 1964; Wikipedia's "1963-03" is now narrowed.

### 480. Let's Fall in Love
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| George Hall Orch., Barry Wells (**first**, unconfirmed) | | 1933-12-27 | DAHR listing (existing note; not re-read, DAHR answers 403) | Victor | 1930s compilations | ~3:00 | Dance band |
| Eddy Duchin, Lew Sherwood | | 1934-01-05 | DAHR (existing note) https://adp.library.ucsb.edu/index.php/matrix/refer/200015683 | Victor | | ~3:00 | Dance band |
| Annette Hanshaw | | 1934-02-03 | Wikipedia https://en.wikipedia.org/wiki/Let%27s_Fall_in_Love (New York) | Vocalion 2635 | | | Vocal |
| Stan Getz / Gerry Mulligan | Lou Levy p, Ray Brown b, Stan Levey d | 1957-10-12 | Wikipedia https://en.wikipedia.org/wiki/Getz_Meets_Mulligan_in_Hi-Fi (Los Angeles) | *Getz Meets Mulligan in Hi-Fi* (Verve) | same | 6:25 | Cool |
| Louis Armstrong / Oscar Peterson | Oscar Peterson p, Herb Ellis g, Ray Brown b, Louie Bellson d | 1957-07-31 / 10-14 | Wikipedia https://en.wikipedia.org/wiki/Louis_Armstrong_Meets_Oscar_Peterson (album-wide; Capitol Studios) | *Louis Armstrong Meets Oscar Peterson* (Verve) | same | 3:14 | Mainstream vocal / trumpet |
| Johnny Hodges | Roy Eldridge tp, Lawrence Brown tb, Ben Webster ts, Billy Strayhorn p, Wendell Marshall b, Jo Jones d | 1958-08-14 (inferred from the track-group lineups; the other session is 1959-02-20) | Wikipedia https://en.wikipedia.org/wiki/Side_by_Side_(Duke_Ellington_and_Johnny_Hodges_album) | *Side by Side* (Verve) | same | 6:47 | Swing / mainstream |
| Ella Fitzgerald | Billy May arr. and cond. | 1960-08-01 to 1961 (range's end differs by section of the article: 1961-01-14 or 1961-07-14) | Wikipedia https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_the_Harold_Arlen_Song_Book | *Ella Fitzgerald Sings the Harold Arlen Song Book* (Verve) | same | 4:05 | Vocal jazz |
| Frank Sinatra | Johnny Mandel arr. | 1960-12-19 / 12-21 | Wikipedia https://en.wikipedia.org/wiki/Ring-a-Ding-Ding! (Los Angeles; album-wide) | *Ring-a-Ding-Ding!* (Reprise) | same | 2:11 | Vocal |
| Oscar Peterson | | session date not found | JS sample | | *Plays the Harold Arlen Song Book* | | Piano trio |

Dated candidates: 8 (George Hall's date still unconfirmed on a matrix page; Hodges is inferred by lineup; Ella's range end conflicts). Wikipedia also lists Ella's 1959 *Sweet Songs for Swingers* (no session date read), Vic Damone, Shirley Bassey, Diana Krall (1999) at year level only; the Wikipedia page for the Peterson Arlen album was not found at the address tried.

## Spotify matching

Done on 2026-11-16: 133 `tracks:search` queries and 4 re-searches (137 requests), no DAILY CAP, RATE LIMITED or QUOTA_EXCEEDED. All
lines were run (nothing left over). A recording was written in only where the Spotify album, credited artist and length fit a documented
session and a page states its date; Spotify's own release dates were never used. 99 recordings in total.

### First-recording decisions

- **#461**: changed to Duke Ellington's Victor session of 1941-06-05 (Ben Webster solo; Radio Swiss Jazz gives the date, DAHR matrix
  PBS-061285 seen as a search-result title, issued on Victor 27587). It was an instrumental issued as "Just A-Settin' and A-Rockin'",
  before Lee Gaines's lyric, so it counts under the instrumental rule. The Delta Rhythm Boys (1945-07-09) is now an ordinary dated
  version, not on the list below because Spotify has a fast and a slow take and the 1945 Decca 18739 one cannot be told apart.
- **#467**: date corrected to 1946-06-10 (jazzdisco, Musicraft 399, matrix 5550); Wikipedia's 1946-07-09 is a different session and Navarro is not in
  the band. Issued at the time, so it stays the first.
- **#469**: changed to Roger Wolfe Kahn, Victor BVE-38468, 1927-04-14 (DAHR snippet shows date and matrix; issued as Victor 20602), earlier than
  Fradkin/White 1927-06-03. Flagged: the date rests on a snippet, and Franklyn Baur's BVE-38363 is still undated.
- **#470**: changed to Sacha Distel's instrumental "Marina" (recorded December 1961, released early 1962; Wikipedia), the same tune under another
  title, per the instrumental rule. It is not on Spotify with confidence (the "Marina" tracks are compilation and film-extract releases whose session cannot
  be tied to the 1961 recording), so Tony Bennett (1962-12-19) is an ordinary recording. The tune's `year` (1962) was left as is.
- Existing firstRecordings checked for "issued at the time": all are commercial discs (Dial 1002, Columbia A2327, Clarion 11002, Decca, Paramount 12252,
  Brunswick 2788, Blue Note 1591, Victor 4511, PRLP 7112). Not verified as issued: #478 Standard Quartette 1894 (year only, Wikipedia), #479
  Pery Ribeiro (year only), #480 George Hall (date from a Montgomery Ward reissue listing). Also #475: jazzdisco shows the "Ask Me Now" takes are
  a trio (the alto and vibes are only on the earlier tunes of the session), so the existing trio credit stands.

### Per tune (album and Spotify length; Spotify marks the album, not the session)

- **#461 (5)**: Ellington 1941 (compilation "Ben Webster meets Duke Ellington", 3:37; no better release found, expected 3:33); Jacquet, *Groovin' with Jacquet* (2:55);
  Clooney/Ellington, *Blue Rose* (2:40; orchestra Jan 23/27, vocals Feb 8/11, so `1956-01`); Ella, *Duke Ellington Song Book* (3:34, `1957`); Oscar Peterson,
  *Plays Duke Ellington* (1952 Clef, 3:41; Wikipedia lists 3:45). Left out: Delta Rhythm Boys (two takes, see above), Peterson 1959 (track not confirmed on its page),
  Schoenberg 1989 (not on Spotify), Gonsalves/Ellington 1962 and Gonsalves/Nance 1970 (snippets without a page to cite).
- **#462 (3)**: Parker (Savoy and Dial Master Takes, 3:01); Mulligan/Baker, *Reunion* (5:14); Donaldson, *Caracas* (7:08). Left out: Bud Powell (the Spotify
  "Ornithology" tracks are 2:2x Fantasy/Roost items, not the 5:06 *Bud Plays Bird* track), Royal Roost broadcasts (listed under another title).
- **#463 (2)**: Dorsey 1937-05-26 (Classics, 3:18, snippet date); Armstrong, *Plays W. C. Handy* (4:56). Left out: Prince's Band (not on Spotify), Ted Lewis, Venuti/Lang, Miff Mole (only
  compilations whose provenance is unclear), Ellington 1946 (not found), Morton (date conflict).
- **#464 (8)**: Sherwood (2:47), Thornhill (2:56), Sinatra (*The Voice of Frank Sinatra*, 2:42), Auld (2:58), Heywood (Classics, 3:14), Garner (*Piano Moods*, 3:26), Lockjaw Davis (*Big Beat Jazz*, 2:05), Donaldson (*Caracas*, 4:58). Left out: Keating (not found), DeMarco Sisters/Freeman (1955 compilation).
- **#465 (5)**: Crosby (compilation, 2:54), Eckstine (MGM best-of, 3:04, month from Wikipedia), Baker (*Chet Baker Sings*, 4:29), Christy (1:52), Peterson live (*The Trio*, 5:34). Left out: Monty Alexander and Jolly/Lundgren (snippets, no page).
- **#466 (6)**: Doris Day (Columbia singles set, 2:49), Dinah (2:04), Miles (8:19), Garland (6:38), Dearie (3:08), Ella (2:36). Left out: Crosby/Andrews (not found).
- **#467 (7)**: Gillespie (*Groovin' High*, 2:32; same 2:3x take on several albums), Dameron/Navarro (3:00 / master take 2:59), Miles/Forrest (7:23), Evans (4:44), Garland (6:21), Cannonball live (6:53), Dameron 1962 (2:51).
- **#468 (4)**: Rainey (Document *Vol. 2*, 3:13, labeled Take 1), Wee Bea Booze (Document, 2:36, snippet date), Jimmy Smith (6:36), Lateef live (5:23). Left out: Prysock/Grimes, Gene Harris (not found), Armstrong 1957 (compilation only), Ray Charles (no date).
- **#469 (5)**: Kahn (*Clap Yo' Hands* compilation, 3:13), Berigan (3:05), Coltrane (5:33), Ella (1:54), Bennett/Gillespie (2:10, `dateIsRelease`, 1987). Left out: Goodman 1938 (budget compilation, 2:22), Lombardo (no page).
- **#470 (4)**: Bennett (2:14), Betty Carter (2:37; `1962` year-level), Mobley (5:08), Ellington (3:16, Reprise set). Left out: Distel (see above), Horn and DeRose (snippets with no page).
- **#471 (6)**: Crosby (*Gold*, 3:07), Peggy Lee (3:38), Getz live Copenhagen (4:16), Mathis (3:53), Henderson/Peterson (3:43), Krall (4:19). Left out: Hartman (year only, no page).
- **#472 (3)**: Brice (RCA *Nipper's Greatest Hits*, 3:31), Peggy Lee (2:13), Streisand (2:56). Left out: Billie Holiday 1937 (only 2:37 and later-version compilation tracks, no safe match), Ross (live set title differs), Etta James (session range 2000-11 to 2001-02 unresolved).
- **#473 (4)**: Isham Jones/Ray Miller (2:55), Django 1939 (2:33; MusicBrainz crowd-edited sole source), O'Day (2:49), Krall (3:53, `2016`). Left out: Crosby 1947 (not found), Sportiello/Lhotzky (snippet only).
- **#474 (7)**: Noble/Bowlly (compilation, 3:34, year only), Farmer (4:54), Webster/Peterson (6:20), Timmons (4:16), Evans Montreux (4:45), Bennett/Evans (3:56), Evans *Alone (Again)* (7:03). Left out: Crosby 1936 (not found twice).
- **#475 (7)**: Monk 1951 trio (3:16), Lacy (4:53), Monk quintet 1959 (10:46), Pee Wee Russell (2:28), Monk solo 1965 (4:37), Flanagan (4:14), Barron (5:31).
- **#476 (2)**: Brubeck (4:53), Mark Shane (3:40). Left out: Haydn Quartet 1905 (Spotify only has "Silent Night, Hallowed Night" 2:10 tracks on cylinder and Christmas compilations; could be the Edison rather than the Victor B-2784 version), Crosby 1935 (only 1940s Trotter versions), Chet Baker and Severinsen (no page).
- **#477 (4)**: Coltrane 1962 (5:24), Waldron solo (6:53), Getz/Barron live March 4, 1991 (7:47), Art Farmer live (9:48, AllMusic snippet date). Left out: the 1957 Prestige first recording (the 17:31 *Interplay* track is not on Spotify), Rubin, Lee, Springs (year only).
- **#478 (4)**: Fisk Quartet 1909 (2:37), Crosby 1938 (compilation, 2:59), Armstrong *Good Book* (3:09), Clapton (3:32). Left out: Robeson 1926 (several 2:09 to 2:49 versions, none tied to Victor 20068), Goodman 1936 and Dorsey 1941 (compilations, lengths not fitting the sources), Ayler (not found), Apollo Quartette (not found).
- **#479 (8)**: Pery Ribeiro (2:14), Getz/Gilberto (2:54 single edit), Jobim (2:42), Guaraldi/Sete (5:20), Peterson (3:51), Shepp (8:33), Sinatra/Jobim (3:17), Krall (4:52, `dateIsRelease`). Left out: Ella *Abraca Jobim* (sessions in 1980 and 1981, track not dated).
- **#480 (5)**: Duchin (compilation, 3:07), Hanshaw (compilation, 2:50), Getz/Mulligan (6:30), Armstrong/Peterson (3:16, `1957`), Sinatra (2:11). Left out: George Hall (not found), Hodges (date inferred only), Ella (range spans 1960-61).

Not first recordings but flagged: #461 Ellington, #469 Kahn, #468 Booze, #463 Dorsey, #477 Farmer use snippets or single pages for the date; #473 Django rests on MusicBrainz alone.

## Doubts pass (Nov 2026)

- **#478 Swing Low, Sweet Chariot:** Standard Quartette, 1894, a Columbia wax cylinder from a spring 1894 trip to Columbia's Washington studio (Archeophone, 2016; SecondHandSongs gives 1894-04-11 and probably released 1895). The quartet's cylinders are documented in period catalogues, but no catalogue listing of this title was seen, so issue at the time is probable, not proven. Kept; note extended.
- **#479 The Girl from Ipanema:** Pery Ribeiro is called the first commercial recording by Wikipedia's song article (1962), so it was issued; the Pery Ribeiro article says it was recorded in January 1963 for the LP Pery e Todo Bossa (Odeon). Date conflict 1962 vs 1963 noted; either way before the Getz/Gilberto session (March 1963). Kept.
- **#480 Let's Fall in Love: first recording changed** to Harold Arlen with Ray Sinatra's Orchestra, Victor BS-78375, recorded 1933-11-01, Victor 24467 (DAHR search snippets; pages 403). It is earlier than George Hall (BVE-81010, 1933-12-27, Bluebird B-5314, DAHR snippet), whose date and issue are now confirmed, so Hall is no longer a doubt. Not on Spotify yet (query 480-90, 480-91).
- **Search results (Nov 24):** 480-90 (Harold Arlen 1933) found only later Arlen versions and reissues with no tie to the 1933-11-01 session, and 480-91 (George Hall) found nothing. Neither is matched; the first recording is not on Spotify.
