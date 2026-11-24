# Research notes: first recordings and recording dates (#211–#220)

These notes record how Swingster decides, for each tune in this batch, which recording was the
**first**, and how the recording dates in [`src/data/songs-211-220.ts`](../src/data/songs-211-220.ts)
were chosen. Written in November 2026.

**Status:** Spotify matching done on 2026-11-12 (one search batch) and re-matched on 2026-11-13 from the extended candidate lists (second search batch); see [Spotify matching](#spotify-matching) at the end. The extended candidate lists under [Pending Spotify match](#pending-spotify-match) were added in a second research round (November 2026).
The candidates searched are listed under [Pending Spotify match](#pending-spotify-match).

## Method

| Source | Used for | Notes |
|---|---|---|
| JazzStandards.com pages (local text dumps of `compositions-2/…`) | Song history, "Jazz History Notes" recordings, Listen and Compare | Recommendation years are sometimes release years. |
| [ClassicJazzStandards.com](https://www.classicjazzstandards.com/songs/songs-alphabetical-order/) (CJS) | Dated recording list | Only Ev'ry Time We Say Goodbye has a page; the other nine tunes are not in the index. |
| Wikipedia (raw wikitext) | First recordings (Django, Confirmation, Lester Leaps In), album session dates | |
| UCSB DAHR, via search-result snippets | 78-rpm matrix dates (Tangerine, Taking a Chance, I Want to Be Happy, When Your Lover Has Gone) | Direct fetches were not attempted. |
| Web search (peggylee.com, 45worlds, originals.be, jazz.com) | Single cross-checks | Weaker; marked "partial". |

**Certainty labels**: `documented` = a source explicitly says it was the first recording;
`earliest-known` = earliest dated recording found. Dates are session dates, never release dates;
where sources disagree on the day, only the precision they agree on is used.

**Extended research (November 2026):** Sources read this round: Wikipedia album and song articles (no 429 answers; a few guessed titles returned 404 and were found by search or dropped), jazzdisco.org (Modern Jazz Quartet, Prestige 1952, Lester Young attempt, Charlie Parker, Stanley Turrentine discographies), plosin.com Bird sessions, musicfactsdb.com recording pages, ECU library catalog, jazzmusicarchives (403 on one page), and UCSB DAHR, Raggy Waltz, peggylee.com and big10inchrecord blog through search snippets (flagged "snippet"). Dates seen only in snippets are marked. Several guessed jazzdisco URLs returned 404. Per the user's Nov 12 rule, rows with no session date show `released YYYY` only when the album is the original issue. Main changes: #217's first recording moves earlier (see its findings); #213 Okeh number corrected; #219 Stitt *Salt and Pepper* does not contain the tune; #216 Turrentine's version is an unissued 1969 session.

**Totals:** 3 `documented` (Django, Confirmation, Lester Leaps In), 7 `earliest-known`, 0 `null`.

## Per-song findings

### 211. Django — `documented`
- **First:** Modern Jazz Quartet, **1954-12-23** (Wikipedia: "First recorded on December 23, 1954"). Issued on the
  10-inch *Modern Jazz Quartet, Vol. 2* (Prestige PRLP 170, 1955) and the 12-inch *Django* (PRLP 7057, 1956).
- JazzStandards.com names Connie Kay as drummer, but Kay replaced Kenny Clarke later; Percy Heath's remark
  quoted on Wikipedia refers to the original with "Kenny". Personnel left out of the data file.
- Other versions dated only by year (Wikipedia and JazzStandards.com).

### 212. Tangerine — `earliest-known`
- **Earliest:** Jimmy Dorsey Orchestra (Helen O'Connell, Bob Eberly), **1941-12-10**, New York, Decca 4123,
  matrix 70028 (DAHR; Wikipedia agrees). Issued January 1942, six weeks at No. 1.
- The rank list says 1942 (film year); the song was published in 1941.
- JazzStandards.com: the 1952 Cohn–Sims session was "one of the first jazz performances".

### 213. How Long Has This Been Going On? — `earliest-known` (weak)
- **Earliest found:** Bobbe Arnst (OKeh), **1928**, from a single listing on originals.be; no matrix or date.
  Needs a DAHR check.
- Lee Wiley Gershwin set: November 1939 (one blog, partial). Peggy Lee with Benny Goodman: **1941-11-13**
  (peggylee.com and musicfactsdb agree), Okeh 6562.
- **Sweep:** kept Bobbe Arnst (OKeh, 1928), still unverified. Re-read originals.be (OKeh, 1928, credited to George and Ira Gershwin; it warns of a different same-title song by Benny Davis and Pete Wendling recorded by Fred Elizalde and Sam Lanin). DAHR searches for Arnst and for the title on OKeh/Columbia/Harmony 1928 found no matrix, so the record is still known only from that one listing; no earlier dated version was found either.

### 214. Taking a Chance on Love — `earliest-known`
- **Earliest dated:** Sammy Kaye (Kaydets, vocal), **1940-11-12**, Victor BS-057387 (DAHR). Goodman/Helen Forrest:
  **1940-11-29**, Columbia CO 29177 (45worlds). JazzStandards.com's claim of Cootie Williams on the Goodman
  record could not be confirmed; other listings name different trumpeters.
- A 1940 Ethel Waters cast-recording set exists (Wikipedia, castalbums.org); session date not found.
- The Waters solo "first recording" with J.C. Heard is 1946 (originals.be).

### 215. I Want to Be Happy — `earliest-known`
- **Earliest:** Carl Fenton's Orchestra, **1924-06-26**, Brunswick 2640 (matrix 13410; DAHR), No. 5 hit.
- Chick Webb Orchestra, **1937-12-17**, Decca 62886 (DAHR); Ella Fitzgerald's vocal is per Wikipedia's film
  note, not confirmed in the DAHR snippet. Lester Young/Nat Cole/Buddy Rich: Hollywood, March–April 1946
  (one listing says March 4), partial.

### 216. Wave — `earliest-known`
- **Earliest:** Jobim's *Wave* album, **1967** (sessions May 22–24 and June 15, Van Gelder Studio; sources
  disagree on the track's day). Instrumental; English lyric came later in 1967.
- JazzStandards.com says Peterson's *The Will to Swing* was 1969 and Turrentine's was 1969.
- Extended research: Wikipedia calls Sergio Mendes's *Equinox* (1967) the first release of the tune; its session date was not found, so Jobim stays earliest-known.

### 217. When Your Lover Has Gone — `earliest-known`
- **Earliest dated:** Louis Armstrong, OKeh 41498, **1931-04-29** (DAHR) / 04-28 (Wikipedia). Month only.
- Ethel Waters and Her Ebony 4 and Benny Goodman also recorded in 1931 (JazzStandards.com); no dates found.
- **Extended research, EARLIER RECORDINGS FOUND:** DAHR (search snippets) and Wikipedia date Gene Austin (Victor BVE-64862) and Benny Goodman (Brunswick E35835 / Melotone M12120) on **1931-02-05**, Goodman as Johnny Walker 1931-02-09 and Ethel Waters (Columbia W151298) 1931-02-10, all before Armstrong's April 28/29. `firstRecording` should change to Austin/Goodman 1931-02-05 (earliest-known; which was first that day is unknown).
  "First jazz artist to record" (Chris Tyle) is not "first recording".
- **Applied 2026-11-13:** `firstRecording` is now Gene Austin, 1931-02-05 (`earliest-known`), tied with Goodman's Brunswick session the same day (see the re-match notes).

### 218. Confirmation — `documented`
- **First:** Dizzy Gillespie small group (Lucky Thompson in for the absent Parker), Dial, Glendale,
  **February 1946** (Wikipedia: "first recording ... made by Dizzy Gillespie"). Day uncertain: Feb 5, 6 or 7.
- JazzStandards.com: first *released* version was the 1947 Carnegie Hall broadcast; Parker's studio take is
  1953-08-04 (JS) vs July 1953 (Wikipedia).

### 219. Lester Leaps In — `documented`
- **First:** Count Basie's Kansas City Seven, **1939-09-05**, New York, Vocalion 5118 (Wikipedia: "originally
  recorded by"; JazzStandards.com gives the date). Personnel: Basie, Young, Buck Clayton, Dicky Wells,
  Freddie Green, Walter Page, Jo Jones.

### 220. Ev'ry Time We Say Goodbye — `earliest-known`
- **Earliest:** Benny Goodman Quintet (Peggy Mann), **1944-11-16** (CJS). Teddy Wilson/Maxine Sullivan
  1945-01-15 (CJS). No source states it was the first.

## Pending Spotify match

None has a Spotify ID. "(partial)" = date only partly confirmed; "year only" = session date not found.
Original release and Spotify album are filled only where a source I read names them.

### 211. Django
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Modern Jazz Quartet (**first**) | Milt Jackson vibraphone, John Lewis piano, Percy Heath bass, Kenny Clarke drums | 1954-12-23 | Wikipedia (https://en.wikipedia.org/wiki/Django_(composition)); jazzdisco (https://www.jazzdisco.org/the-modern-jazz-quartet/discography) | Prestige PRLP 170 / 7057 | *Django* | 7:00 | Cool / chamber jazz |
| Modern Jazz Society (Lewis, Gunther Schuller) | J.J. Johnson, Stan Getz, Lucky Thompson (JS) | released 1955 (session date unconfirmed) | Wikipedia (https://en.wikipedia.org/wiki/Django_(composition)) lists the 1955 album | 1955 | *A Concert of Contemporary Music* | 4:00-6:00 | Third stream |
| Vince Guaraldi Trio | Vince Guaraldi piano, Eddie Duran guitar, Dean Reilly bass | 1956-04 | Wikipedia (https://en.wikipedia.org/wiki/Vince_Guaraldi_Trio_(album)) | Fantasy, Sep 1956 | *Vince Guaraldi Trio* | 4:57 | Piano/guitar trio |
| Stan Kenton Orchestra | Stan Kenton piano, Charlie Mariano alto sax, Bill Mathieu arr., Jimmy Campbell drums | 1959-09-21 / 09-22 (Wikipedia also says Sept 21-23 for the sessions) | Wikipedia (https://en.wikipedia.org/wiki/Standards_in_Silhouette) | Capitol ST-1394, 1959 | *Standards in Silhouette* | 5:04 | Big band |
| Gil Evans | Steve Lacy, Johnny Coles, Curtis Fuller (per data file) | 1959 (early 1959; year only) | Wikipedia (https://en.wikipedia.org/wiki/Great_Jazz_Standards) | World Pacific | *Great Jazz Standards* | 8:05 | Big band / cool |
| Modern Jazz Quartet (Pyramid) | Jackson, Lewis, Heath, Connie Kay drums | 1959-08-22 (Music Inn, Lenox, MA; only this session has Django) | jazzdisco (https://www.jazzdisco.org/the-modern-jazz-quartet/discography); track on album: Wikipedia (https://en.wikipedia.org/wiki/Pyramid_(Modern_Jazz_Quartet_album)) | Atlantic 1325, 1960 | *Pyramid* | 4:36 | Cool / chamber jazz |
| Modern Jazz Quartet (European Concert) | Jackson, Lewis, Heath, Kay | 1960-04-12 (Goteborg, 1st concert) | jazzdisco (same URL) | Atlantic 2-603 (1961) / LP 1385 | *European Concert* | | Live, chamber jazz |
| Art Farmer-Benny Golson Jazztet & John Lewis | John Lewis arr. | released 1961 (session 1960-12-20/21 or 1961-01-09 per Wikipedia, sources conflict) | Wikipedia (https://en.wikipedia.org/wiki/Django_(composition)) lists the 1961 album | 1961 | *The Jazztet & John Lewis* | 4:00-7:00 | Hard bop |
| Grant Green (Idle Moments) | Grant Green guitar, Joe Henderson tenor, Duke Pearson piano, Bobby Hutcherson vibes, Bob Cranshaw bass, Al Harewood drums | 1963-11-15 (alt take 1963-11-04, CD bonus) | Wikipedia (https://en.wikipedia.org/wiki/Idle_Moments) | Blue Note BST 84154, Feb 1965 | *Idle Moments* | 8:44 | Soul jazz / hard bop |
| Joe Pass | Joe Pass, John Pisano guitars, Jim Hughart bass, Colin Bailey drums | 1964-10 | Wikipedia (https://en.wikipedia.org/wiki/For_Django) | Pacific Jazz | *For Django* | 3:20 | Guitar quartet |
| Modern Jazz Quartet with All-Star Jazz Band | Jackson, Lewis, Heath, Kay + band | 1965-06-25 (NYC) | jazzdisco (same URL) | Atlantic LP 1449, 1966 | *Jazz Dialogue* | | Chamber jazz + big band |
| Modern Jazz Quartet (The Last Concert) | Jackson, Lewis, Heath, Kay | 1974-11-25 (Avery Fisher Hall, NYC) | jazzdisco (same URL) | Atlantic SD 2-909, 1974 | *The Last Concert* / *The Complete Last Concert* | | Live |
| Bill Evans / Eddie Gomez | | 1975-07-20 | Wikipedia (https://en.wikipedia.org/wiki/Montreux_III) | Fantasy | *Montreux III* | 6:10 | Piano duo, live |
| John Lewis (solo) | | released 1999 (session date unconfirmed) | Wikipedia (https://en.wikipedia.org/wiki/Django_(composition)) lists *Evolution*, 1999 | 1999 | *Evolution* | 4:00-6:00 | Solo piano |

Findings: no earlier recording than 1954-12-23. Also on jazzdisco but unreleased or bootleg-only (not listed): Birdland 1955-01-20 and 01-30, Newport 1956-07-05 (Voice of America), San Remo 1958-01-19, Ljubljana 1960-05-27 (*Dedicated to Connie*), Tokyo 1966-03-14, Budokan 1981-10-19/20, Montreux 1982-07-25. Wikipedia names further versions without dates (Johnny Smith 1955, Ray Bryant 1957, Legrand Jazz/Miles Davis 1959, Grappelli 1962, Oscar Peterson 1965); Wikipedia's Legrand Jazz page gave no track data, so left out. Dated candidates: 14.

### 212. Tangerine
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Jimmy Dorsey Orch., O'Connell/Eberly (**earliest known**) | Helen O'Connell, Bob Eberly vocals | 1941-12-10 | DAHR 70028 (https://adp.library.ucsb.edu/index.php/matrix/refer/2000298141); Wikipedia (https://en.wikipedia.org/wiki/Tangerine_(1941_song)) | Decca 4123 | *The Sweetest Sounds* (O'Connell, JS) | 3:00-3:15 | Swing, big band |
| Vaughn Monroe's Orch. | male vocal (Monroe) | 1941-12-18 (snippet) | DAHR matrix BS-068677 (https://adp.library.ucsb.edu/index.php/matrix/refer/200052884), date shown in search snippet only | Bluebird B-11433 (released 1942-01-23 per snippet) | | 2:45-3:15 | Dance band |
| Al Cohn / Zoot Sims | Kai Winding trombone, George Wallington piano, Percy Heath bass, Art Blakey drums | 1952-09-08 (NYC) | jazzdisco Prestige 1952 (https://jazzdisco.org/prestige-records/discography-1952) | Prestige PRLP 138 (1953); PRLP 7022 *The Brothers* (1956) | *The Brothers* / *Zootcase* | | Bebop / cool |
| Coleman Hawkins-Ben Webster | Oscar Peterson piano, Herb Ellis guitar, Ray Brown bass, Alvin Stoller drums | 1957-10-16 (Los Angeles) | Wikipedia (https://en.wikipedia.org/wiki/Coleman_Hawkins_Encounters_Ben_Webster) | Verve, Nov 1959 | *Coleman Hawkins Encounters Ben Webster* | 5:21 | Mainstream |
| Gene Ammons | Richard Wyands piano, Doug Watkins bass, J.C. Heard drums, Ray Barretto congas | 1961-01-27 (Van Gelder Studio) | Wikipedia (https://en.wikipedia.org/wiki/Jug_(album)) | Prestige PRLP 7192, 1961 | *Jug* | 3:36 | Soul jazz |
| Oliver Nelson (with Joe Newman) | Joe Newman trumpet, Hank Jones piano, George Duvivier bass, Charlie Persip drums, Ray Barretto congas | 1961-08-25 (Van Gelder Studio) | Wikipedia (https://en.wikipedia.org/wiki/Main_Stem_(Oliver_Nelson_album)) | Prestige PRLP 7236, Oct 1962 | *Main Stem* | 7:03 | Hard bop |
| Herb Alpert & the Tijuana Brass | John Pisano guitar, Carol Kaye bass, Hal Blaine drums (Wikipedia list) | released 1965-04 (session date unconfirmed) | Wikipedia (https://en.wikipedia.org/wiki/Whipped_Cream_%26_Other_Delights) | A&M, Apr 1965 | *Whipped Cream & Other Delights* | 2:46 | Latin pop |
| Dexter Gordon | Thad Jones trumpet, Hank Jones piano, Stanley Clarke bass, Louis Hayes drums | 1972-06-22 (Van Gelder Studio) | Wikipedia (https://en.wikipedia.org/wiki/Tangerine_(Dexter_Gordon_album)) | Prestige PR 10091, 1975 | *Tangerine* | 8:54 | Post-bop |
| Chet Baker (with Paul Desmond) | Paul Desmond alto, Hubert Laws flute, Bob James e-piano, Ron Carter bass, Steve Gadd or Jack DeJohnette drums, Don Sebesky arr. | 1974-07-17 / 1974-10-31 / 1974-11-01 (album sessions; track date not given) | Wikipedia (https://en.wikipedia.org/wiki/She_Was_Too_Good_to_Me) | CTI, 1974 | *She Was Too Good to Me* | 5:27 | Cool / CTI jazz |
| Dave Brubeck Quartet (live) | | date not found (date unconfirmed) | JS | | *The Great Concerts* | 4:00-8:00 | Cool, live |
| Eliane Elias | | date not found (date unconfirmed) | JS | | *Dreamer* | 4:00-6:00 | Contemporary / Latin |

Findings: no earlier recording than Dorsey 1941-12-10 found (Monroe is 8 days later). Salsoul Orchestra single recorded 1975 at Sigma Sound (Wikipedia; no day, not included as a jazz row). The 1952 Cohn/Sims track is on The Brothers (PRLP 7022, 1956), a reissue-style compilation of Prestige sessions. Dated candidates: 9 dated rows (plus 2 unconfirmed).

### 213. How Long Has This Been Going On?
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Bobbe Arnst (**earliest known**, partial) | | 1928 (year only; unverified, single listing) | originals.be (https://originals.be/en/originals/2571) | OKeh | | 2:45-3:15 | Show tune / early |
| Lee Wiley | Max Kaminsky's or Joe Bushkin's orchestra credit; Bud Freeman tenor, Joe Bushkin piano, Max Kaminsky trumpet, George Wettling drums, Eddie Condon guitar (blog) | released 1939 (session 1939-11 per one blog, 1939-12 per a discography snippet: conflict) | big10inchrecord blog (https://big10inchrecord.blogspot.com/2024/01/lee-wiley-sings-gershwin.html): Liberty Music Shop set, 1939, track 1 | Liberty Music Shop, 1939 | *Completists' Ultimate Collection Vol. 3* (JS) | 3:00-3:30 | Vocal jazz / Dixieland |
| Benny Goodman, Peggy Lee (vocal) | | 1941-11-13 | peggylee.com discography (https://www.peggylee.com/original-vinyl-releases/the-early-years-with-benny-goodman-1941-1943/), date seen in search snippet | Okeh **6544** (snippet; the earlier 6562 in this file was the neighbouring "Somebody Nobody Loves") | *Benny Goodman Featuring Peggy Lee* (JS) | 3:00-3:20 | Swing |
| Kai Winding / J.J. Johnson / Bennie Green | strings | 1954 (year only; date unconfirmed) | JS | Prestige | *With Strings* | 3:30-5:00 | Bebop |
| Stan Kenton-June Christy | Stan Kenton piano | 1955-05 (Wikipedia gives May 7 or May 19) | Wikipedia (https://en.wikipedia.org/wiki/Duet_(Stan_Kenton_and_June_Christy_album)), track 9 of the original lineup | Capitol T 656, 1955 | *Duet* | 4:56 | Vocal jazz |
| Frank Rosolino Quintet | Richie Kamuca tenor, Vince Guaraldi piano, Monty Budwig bass, Stan Levey drums | 1957-06 (snippet) | jazzmusicarchives (https://jazzmusicarchives.com/album/frank-rosolino/quintet-aka-the-legend-of-frank-rosolino), track A3 | Mode MOD LP 107 | *Frank Rosolino Quintet* / *The Legend of Frank Rosolino* | | West Coast |
| Chet Baker | Kenny Drew piano, Sam Jones bass, Dannie Richmond drums | 1958-08 (snippet; Reeves Sound Studios, NYC) | search snippet citing Riverside catalog (https://www.jazzdisco.org/riverside-records/catalog-stereo-1100-series) | Riverside, Nov 1958 | *Chet Baker Sings It Could Happen to You* | | Cool vocal |
| Ella Fitzgerald | Nelson Riddle arr. | 1959-01 / 03 / 07 (album sessions, Capitol Studio A, Hollywood; track date not given) | Wikipedia (https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_the_George_and_Ira_Gershwin_Song_Book) | Verve, Dec 1959 | *Ella Fitzgerald Sings the George and Ira Gershwin Song Book* | 3:45 | Vocal jazz |
| René Thomas Quintet | J.R. Monterose tenor, Hod O'Brien piano, Teddy Kotick bass, Tootie Heath drums | 1960-09-07 / 09-08 (album dates); **track not confirmed on this album** | Fresh Sound / AllMusic via snippet | Jazzland JLP 27 (not Prestige) | *Guitar Groove* | | Hard bop |
| Ella Fitzgerald with Oscar Peterson | Oscar Peterson piano | 1975-05-19 (Cherokee Studios, Los Angeles) | Wikipedia (https://en.wikipedia.org/wiki/Ella_and_Oscar), track 2 | Pablo, 1975 | *Ella and Oscar* | 4:59 | Vocal duo |
| Sarah Vaughan | Oscar Peterson piano, Joe Pass guitar, Ray Brown bass, Louie Bellson drums | 1978-04-25 | Wikipedia (https://en.wikipedia.org/wiki/How_Long_Has_This_Been_Going_On%3F_(Sarah_Vaughan_album)) | Pablo, 1978 | *How Long Has This Been Going On?* | 6:03 | Vocal jazz |
| Bill Charlap (with Frank Wess) | Frank Wess tenor, Peter Washington bass, Kenny Washington drums | 2005-02-07 / 02-09 (Hit Factory, NYC) | ECU library catalog (https://librarycatalog.ecu.edu/catalog/3846768) | Blue Note, 2005-06-28 (snippet) | *Plays George Gershwin: The American Soul* | 6:21 | Contemporary |

Findings: no earlier dated recording than Arnst 1928 (still unverified; Wikipedia's song article documents no 1928 record, only the stage performance). Bing Crosby 1955 radio version exists (Mosaic CBS radio set, Wikipedia) but has no day. The René Thomas row is not counted (album date known, tune not shown on a track list). Dated candidates: 10 (Arnst weak; Rosolino and Chet Baker month only from snippets).

### 214. Taking a Chance on Love
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Sammy Kaye Orch. (**earliest dated**) | Kaydets (voc) | 1940-11-12 | DAHR BS-057387 (https://adp.library.ucsb.edu/index.php/matrix/refer/200047385) | Victor 27239 | | 2:45-3:15 | Sweet dance band |
| Benny Goodman Orch., Helen Forrest | Fletcher Henderson arr. | 1940-11-29 | 45worlds (CO 29177) | Columbia | *Benny Goodman & His Great Vocalists* | 2:50-3:15 | Swing |
| Teddy Powell, Ruth Gaylor | | 1941-01-09 | DAHR BS-058792 (https://adp.library.ucsb.edu/index.php/matrix/refer/200048039) | Bluebird B-11016 | | 2:50-3:15 | Dance band |
| John Kirby Sextet | Charlie Shavers, Don Byas | 1944 (year only) | JS | | *Complete Associated Transcriptions Vol. 2* | 2:30-3:15 | Small-group swing |
| Ethel Waters / J.C. Heard | | 1946 (year only) | originals.be | Remington | | 3:00 | Vocal |
| Sonny Stitt / Bud Powell Quartet | Bud Powell piano, Curley Russell bass, Max Roach drums, Stitt tenor | 1950-01-26 | musicfactsdb (https://musicfactsdb.com/Recording/Index/11620174), matrix JRC-1006-D | first released 1956 | *Sonny Stitt, Bud Powell & J.J. Johnson* | 2:35 | Bebop |
| Gerry Mulligan Tentette | Chet Baker, Pete Candoli trumpets, Bud Shank alto, Bob Enevoldsen, Ray Siegel, John Graas, Don Davidson, Joe Mondragon, Larry Bunker | 1953-01-31 (Capitol Studios) | musicfactsdb (https://musicfactsdb.com/Recording/Index/14353200) | *Modern Sounds*, 1956 | *Modern Sounds* / *Birth of the Cool Vol. 2* | 2:52 | West Coast / cool |
| Dave Brubeck Quartet (live, Basin Street) | Brubeck piano, Paul Desmond alto, Bob Bates bass, Joe Dodge drums | 1955-07-23 (snippet; track number ties it to the July date, only on 2001 CD reissue) | Raggy Waltz discography via search snippet (https://raggywaltz.com/2019/10/30/1955-dave-brubeck-quartet-discography/); Wikipedia album infobox lists 1955-07-23 and 08-09 | unissued until 2001 reissue | *Jazz: Red, Hot and Cool* (2001 reissue) | 4:00-8:00 | Cool, live |
| Lester Young-Teddy Wilson | Teddy Wilson piano, Gene Ramey bass, Jo Jones drums | 1956-01-13 (New York) | Wikipedia (https://en.wikipedia.org/wiki/Pres_and_Teddy) | Verve MGV-8205, 1959 | *Pres & Teddy* | 5:10 | Swing / mainstream |
| Rita Reys with Art Blakey's Jazz Messengers | | 1956-05 (snippet) | All About Jazz (https://www.allaboutjazz.com/news/rita-reys-and-the-jazz-messengers), seen in snippet | Philips | (album not confirmed) | | Vocal / hard bop |
| Anita O'Day | Oscar Peterson piano, Herb Ellis guitar, Ray Brown bass, John Poole/Milt Holland drums | 1957-01 (Chicago per Wikipedia) | Wikipedia (https://en.wikipedia.org/wiki/Anita_Sings_the_Most) | Verve, Apr 1958 | *Anita Sings the Most* | 2:23 | Vocal jazz |
| Tony Bennett with Count Basie | | 1958-12-30 (snippet) | musicfactsdb/bloggingtonybennett snippet; not read | 1959 | *In Person!* | | Big band vocal |
| Carol Sloane (live, CBS 30th Street Studio) | Bill Rubenstein piano, Bucky Pizzarelli guitar, George Duvivier bass, Sol Gubin drums | 1962-08-31 | musicfactsdb (https://musicfactsdb.com/Recording/Index/25668077) | *Live at 30th Street*, 1962 | *Live at 30th Street* | 2:02 | Vocal jazz |
| Jane Monheit | | released 2004 (session date unconfirmed) | JS (album *Taking a Chance on Love*, original issue) | 2004 | *Taking a Chance on Love* | 3:30-5:00 | Contemporary vocal |

Findings: no recording earlier than Sammy Kaye 1940-11-12; the Ethel Waters 1940 cast set remains undated (could be earlier; Wikipedia gives only 1940). The Sammy Kaye 1943 chart entry (Wikipedia) is a re-release. Dated candidates: 14.

### 215. I Want to Be Happy
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Carl Fenton's Orch. (**earliest known**) | Billy Jones, Ernest Hare (voc, per WP) | 1924-06-26 | DAHR 13410 (https://adp.library.ucsb.edu/index.php/matrix/refer/2000218576) | Brunswick 2640 | | 2:45-3:15 | Early dance band |
| Chick Webb Orch., Ella Fitzgerald (voc) | | 1937-12-17 | DAHR 62886; Wikipedia (https://en.wikipedia.org/wiki/I_Want_to_Be_Happy) now names Ella and Decca 15039A, recorded December 17, 1937 | Decca 15039 | *Strictly Jive* (JS) | 2:45-3:15 | Swing |
| Glenn Miller Orch. | | 1939 (year only) | Wikipedia (same page) | Bluebird (B-side of "In the Mood") | *The Glenn Miller Story Vol. 5-6* (JS) | 2:45-3:15 | Swing |
| Edmond Hall / Teddy Wilson | | 1944 (year only; date unconfirmed) | JS | Affinity / Commodore (not confirmed) | *Piano Solos* | 3:00-4:00 | Swing small group |
| Nat King Cole Trio | Oscar Moore guitar, Johnny Miller bass | 1946-03-20 (Radio Recorders) | musicfactsdb (https://musicfactsdb.com/Recording/Index/4628314) | Capitol | *The Complete Capitol Recordings of the Nat King Cole Trio* | 2:17 | Swing / piano trio |
| Lester Young-Nat Cole ("Aye Guy")-Buddy Rich | Radio Recorders, Hollywood | 1946-03 / 1946-04 (no per-track date; one source says Dec 1945, conflict) | Wikipedia (https://en.wikipedia.org/wiki/Lester_Young_Trio) | Clef MGC 135, 1953; Norgran MGN 1074, 1955 | *The Lester Young Buddy Rich Trio* | 3:58 | Mainstream |
| Bud Powell Trio | Art Taylor drums, George Duvivier bass | 1953-08-14 (WOR Studios) | musicfactsdb (https://musicfactsdb.com/Recording/Index/1589618) | Blue Note (not confirmed on page) | *The Amazing Bud Powell Vol. 2* | 2:53 | Bebop piano trio |
| Dave Brubeck Quartet (live, Univ. of Michigan) | Paul Desmond alto, Bob Bates bass, Joe Dodge drums | 1954 (musicfactsdb says May 1954 but also lists a Mar 1954 release: conflict, year only) | musicfactsdb (https://musicfactsdb.com/Recording/Index/1958660) | *Jazz Goes to College*, 1954 | *Jazz Goes to College* | 6:35 | Cool, live |
| June Christy | | 1957-01 (snippet) | search snippet (All About Jazz *Fair and Warmer* review page, not read) | Capitol | *Fair and Warmer* | 2:30-3:15 | Vocal jazz |
| Stan Getz & Oscar Peterson Trio | Herb Ellis guitar, Ray Brown bass | 1957-10-10 | Wikipedia (https://en.wikipedia.org/wiki/Stan_Getz_and_the_Oscar_Peterson_Trio) | Verve MGV 8251 | *Stan Getz and the Oscar Peterson Trio* | 7:34 | Cool / bop |
| Eddie Condon (live, The New School) | Dick Wellstood piano, Gene Krupa drums, Kenny Davern clarinet, Wild Bill Davison cornet | 1972-04 | musicfactsdb (https://musicfactsdb.com/Recording/Index/5260915) | *Jazz at the New School* | *Jazz at the New School* | 5:25 | Dixieland, live |
| Roy Eldridge | | date not found (date unconfirmed) | JS | | *Little Jazz Giant* | 3:00-5:00 | Swing / bop |
| Paul Bley | | date not found (date unconfirmed) | JS | | *Paul Bley* | 4:00-8:00 | Free / piano |
| Orrin Evans Trio | | date not found (date unconfirmed) | JS | | *Déjà Vu* | 4:00-7:00 | Contemporary |

Findings: no recording earlier than Fenton 1924-06-26 (Wikipedia lists Fenton, Lopez, Garber, Shannon Four in 1924-25; DAHR page B-30455 for Jan Garber appeared in search but its date was not read). Lester Young trio sources conflict between 1945-12 and 1946-03/04. Dated candidates: 11 (Brubeck year only, Miller year only).

### 216. Wave
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Antonio Carlos Jobim (**earliest known**) | Claus Ogerman arr., Urbie Green trombone | 1967 (sessions May 22-24, June 15; track day unknown) | Wikipedia, AAJ | A&M/CTI *Wave* | *Wave* | 2:56 | Bossa nova |
| Sergio Mendes & Brasil '66 (Lani Hall voc) | | released 1967 (session date unconfirmed) | Wikipedia (https://en.wikipedia.org/wiki/Wave_(Ant%C3%B4nio_Carlos_Jobim_song)) calls *Equinox* (1967) the first release of the tune | A&M, 1967 | *Equinox* | 2:30-3:30 | Bossa pop |
| Frank Sinatra with Jobim | | 1969-02-11 (per Wikipedia song article; it also says album year 1970/1971, so source is internally inconsistent) | Wikipedia (same page) | *Sinatra & Company*, 1971 | *Sinatra & Company* | | Vocal |
| Stanley Turrentine Quartet | McCoy Tyner piano, Gene Taylor bass, Billy Cobham drums | 1969-06-23 (Van Gelder Studio; take 19; unissued until 1981) | jazzdisco (https://www.jazzdisco.org/stanley-turrentine/discography/) | Blue Note LT-1095 *Ain't No Way* (1981) | *Easy Walker* (1997) / *Plays the Pop Hits: Easy!* (1998) | | Soul jazz |
| Oscar Peterson (with Claus Ogerman orch.) | Bucky Pizzarelli guitar, Sam Jones bass, Bobby Durham drums | released 1969 (session date unconfirmed) | Wikipedia (https://en.wikipedia.org/wiki/Motions_and_Emotions) | MPS, 1969 | *Motions and Emotions* | 6:05 | Piano / strings |
| Ahmad Jamal | Jamil Nasser bass, Frank Gant drums | 1970-02-02 / 02-03 (Plaza Sound Studios, NYC) | Wikipedia (https://en.wikipedia.org/wiki/The_Awakening_(Ahmad_Jamal_album)) | Impulse!, 1970 | *The Awakening* | 4:25 | Piano trio |
| Sarah Vaughan (live) | Carl Schroeder piano, John Giannelli bass, Jimmy Cobb drums | 1973-09-24 (Nakano Sun Plaza, Tokyo) | Wikipedia (https://en.wikipedia.org/wiki/Live_in_Japan_(Sarah_Vaughan_album)) | Mainstream, 1973 | *Live in Japan* | 7:03 | Vocal jazz, live |
| Paul Desmond Quartet (live, Bourbon Street, Toronto) | Ed Bickert guitar, Don Thompson bass, Jerry Fuller drums | 1975-10-25 / 10-27 / 10-30 / 10-31 / 11-01 (album dates; track day not given) (snippet) | Wikipedia (https://en.wikipedia.org/wiki/Live_(Paul_Desmond_album)) via search snippet | Horizon, 1976 | *The Paul Desmond Quartet Live* | 11:24 (reissue listing) | Cool, live |
| McCoy Tyner with Ron Carter, Tony Williams | | 1977-04-09 / 04-10 (Fantasy Studios, Berkeley; tracks 1-6) | Wikipedia (https://en.wikipedia.org/wiki/Supertrios) | Milestone, 1977 | *Supertrios* | 7:27 | Post-bop piano trio |
| Ella Fitzgerald | Clark Terry, Zoot Sims, Toots Thielemans, Joe Pass; Erich Bulling arr. | 1980-09-17/19 / 1981-03-18/20 (album sessions, Hollywood; track day not given) | Wikipedia (https://en.wikipedia.org/wiki/Ella_Abra%C3%A7a_Jobim) | Pablo Today, 1981 | *Ella Abraça Jobim* | 5:22 | Vocal jazz |
| Buddy Rich Big Band | Alan Broadbent arr. | date not found (date unconfirmed) | JS | | *Stick It!* | 4:00-6:00 | Big band |
| Duke Ellington Orchestra | | date not found (date unconfirmed) | JS | | *Continuum* | 3:00-5:00 | Big band |

Findings: no dated recording earlier than the Jobim album (1967) found. Wikipedia names the Mendes *Equinox* (1967) as the first release; its session date is not known, so it is not shown as earlier. Turrentine's recording, listed by JS as 1969, is actually unissued Blue Note session material (1969-06-23); Turrentine's *Another Story* does not contain Wave. Wikipedia also names Elis Regina/Toots Thielemans (1969), Johnny Mathis (1970), Joao Gilberto (1977), Fred Hersch/Bill Frisell (1998) without dates. Dated candidates: 11.

### 217. When Your Lover Has Gone
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Gene Austin, Leonard W. Joy orch. (**earliest dated**, tied) | Gene Austin tenor vocal | 1931-02-05 | DAHR Victor BVE-64862 (https://adp.library.ucsb.edu/index.php/matrix/refer/800033808), date seen in search snippet; Wikipedia (https://en.wikipedia.org/wiki/When_Your_Lover_Has_Gone) agrees | Victor 22635 | | 2:45-3:15 | Pop vocal |
| Benny Goodman Orch. (**earliest dated**, tied) | | 1931-02-05 | DAHR Brunswick E35835 (snippet; search via Melotone M12120 listing, https://adp.library.ucsb.edu/index.php/objects/refer/274040); Wikipedia agrees | Melotone M12120 | *Benny Goodman: The Early Years / Classics 1929-1931* (not confirmed) | 2:45-3:15 | Dance band / hot jazz |
| Benny Goodman as Johnny Walker & His Orch. (Charleston Chasers) | | 1931-02-09 | DAHR Columbia W151290 (https://adp.library.ucsb.edu/index.php/matrix/refer/2000040835), snippet | Columbia 2404-D | | 2:45-3:15 | Dance band |
| Ethel Waters (Ebony Four not confirmed) | | 1931-02-10 | DAHR Columbia W151298 (https://adp.library.ucsb.edu/index.php/matrix/refer/2000040843), snippet; Wikipedia agrees | Columbia 2409-D | *Ethel Waters' Greatest Years* | 2:45-3:15 | Early vocal |
| Louis Armstrong Orch. | Preston Jackson, Lester Boone, George James, Albert Washington, Charlie Alexander, Mike McKendrick, Tubby Hall (blog) | 1931-04 (DAHR 04-29, Wikipedia 04-28) | DAHR W404873 (https://adp.library.ucsb.edu/index.php/matrix/refer/2000213948), WP | OKeh 41498 | *The Big Band Recordings 1930-1932* (compilation) | 3:00-3:15 | Hot jazz |
| Maxine Sullivan with Charlie Shavers orch. | Charlie Shavers | 1942-01-28 | Wikipedia (https://en.wikipedia.org/wiki/When_Your_Lover_Has_Gone) | Decca 18555A | (not confirmed) | | Swing vocal |
| Harry James Orch. | | 1944-11-24 | Wikipedia (same page) | Columbia 36773 | | | Big band |
| Eddie Condon All Stars with Lee Wiley | | 1944-12-13 | Wikipedia (same page) | Decca 23393A | *Eddie Condon All Stars 1945* (per WP) | | Dixieland vocal |
| George Wallington Trio | | 1952-09-04 | Wikipedia (same page) | | (not confirmed) | | Bebop piano trio |
| Frank Sinatra | Nelson Riddle arr., Bill Miller piano, George Van Eps guitar | 1955-02-17 (KHJ Studios, Hollywood; Wikipedia infobox/body disagree on the album's overall dates, per-track date is from its personnel section) | Wikipedia (https://en.wikipedia.org/wiki/In_the_Wee_Small_Hours) | Capitol, 1955-04-25 | *In the Wee Small Hours* | 3:10 | Vocal / concept album |
| Sonny Rollins | Red Garland piano, Paul Chambers bass, Philly Joe Jones drums | 1956-05-24 (Van Gelder Studio; one date for whole album) | Wikipedia (https://en.wikipedia.org/wiki/Tenor_Madness) | Prestige, Oct 1956 | *Tenor Madness* | 6:11 | Hard bop |
| Ben Webster with Oscar Peterson Trio | Oscar Peterson piano, Ray Brown bass, Ed Thigpen drums | 1959-11-06 (United Recorders, Hollywood) | Wikipedia (https://en.wikipedia.org/wiki/Ben_Webster_Meets_Oscar_Peterson) | Verve, 1960 | *Ben Webster Meets Oscar Peterson* | 3:59 | Mainstream ballad |
| Ella Fitzgerald | Nelson Riddle arr. | 1961-11-13/15 or 1961-12-27 (album sessions, Capitol Studios; track date not given) | Wikipedia (https://en.wikipedia.org/wiki/Ella_Swings_Brightly_with_Nelson) | Verve V-4054, 1962 | *Ella Swings Brightly with Nelson* | 3:00 | Vocal jazz |
| Ella Fitzgerald with Oscar Peterson | Oscar Peterson piano | 1975-05-19 (Cherokee Studios, Los Angeles) | Wikipedia (https://en.wikipedia.org/wiki/Ella_and_Oscar) | Pablo, 1975 | *Ella and Oscar* | 4:58 | Vocal duo |
| Sarah Vaughan | Oscar Peterson piano, Joe Pass guitar, Ray Brown bass, Louie Bellson drums | 1978-04-25 | Wikipedia (https://en.wikipedia.org/wiki/How_Long_Has_This_Been_Going_On%3F_(Sarah_Vaughan_album)), track 10 | Pablo, 1978 | *How Long Has This Been Going On?* | 2:54 | Vocal jazz |
| Sarah Vaughan & Count Basie | | 1962 (year only; date unconfirmed) | JS | | | 3:00-4:00 | Big band vocal |
| Art Blakey | | date not found (date unconfirmed; Wikipedia lists 1960 *A Night in Tunisia*, 1989 reissue) | JS, Wikipedia | Blue Note | *A Night in Tunisia* | 4:00-8:00 | Hard bop |
| Ben Webster, *Music for Loving* / Carmen McRae, *Finest Hour* / Wild Bill Davis & Eddie "Lockjaw" Davis, *All Right, OK, You Win* (1976, per title) | | date unconfirmed | JS | | | | |

**FIRST-RECORDING CHANGE:** DAHR snippets (and Wikipedia's recordings table) show recordings dated **1931-02-05** (Gene Austin, Victor BVE-64862, and Benny Goodman, Brunswick E35835 / Melotone M12120), then Goodman as Johnny Walker 02-09 and Ethel Waters 02-10, all before Armstrong's April 28/29 date. Austin and Goodman fall on the same day, so which was first is unknown. The catalog's `firstRecording` (Armstrong, 1931-04) should be updated; the JazzStandards.com claim that Armstrong was the first jazz artist to record it is not contradicted for jazz bands only if Goodman is not counted. Dated candidates: 14.

### 218. Confirmation
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Dizzy Gillespie small group (**first**) | Lucky Thompson (jazz.com), Milt Jackson, Al Haig per partial sources; Ray Brown bass, Stan Levey drums (snippet) | 1946-02 (day uncertain: Feb 5 or 6 in snippets) | Wikipedia (https://en.wikipedia.org/wiki/Confirmation_(composition)) | Dial | | 2:45-3:15 | Bebop |
| Parker / Gillespie, Carnegie Hall (as "Riff Warmer") | Dizzy Gillespie trumpet, Charlie Parker alto, John Lewis piano, Al McKibbon bass, Joe Harris drums | 1947-09-29 | jazzdisco (https://www.jazzdisco.org/charlie-parker/discography/) | Savoy 45-308 / Roost | *Diz 'N Bird at Carnegie Hall* | 3:00-4:00 | Bebop, live |
| Charlie Parker (live, St. Nicholas Arena) | Red Rodney trumpet, Al Haig piano, Tommy Potter bass, Roy Haynes drums | 1950-02-18 | jazzdisco (same URL) | Debut DEP 37 *Bird at St. Nick's Vol. 3* (1958) | *Bird at St. Nick's* (not confirmed) | | Bebop, live |
| Charlie Parker Quartet | Al Haig piano, Percy Heath bass, Max Roach drums | 1953-07-28 per jazzdisco (Fulton Recording, NYC; take 1249-3 on MGV-8005); WP says July 1953; JS says Aug 4: the sources agree only on 1953 | jazzdisco (same URL), WP, JS | Clef MGC-157 (1954); Verve MGV-8005 | *Now's the Time* / *Confirmation: Best of the Verve Years* | 2:58 | Bebop |
| Ben Webster with MJQ (Birdland) | | 1953 (year only; date unconfirmed) | JS | | *1953: An Exceptional Encounter* | 4:00-6:00 | Live, mainstream |
| Art Blakey Quintet (Birdland) | Clifford Brown trumpet, Lou Donaldson alto, Horace Silver piano, Curley Russell bass | 1954-02-21 (Birdland) | Wikipedia (https://en.wikipedia.org/wiki/A_Night_at_Birdland_Vol._2) | Blue Note BLP 1521/1522, 1956 (the page's release table puts the track on Vol. 3) | *A Night at Birdland Vol. 2* | 9:12 | Hard bop, live |
| Dexter Gordon | | released 1955 (session date unconfirmed) | Wikipedia (https://en.wikipedia.org/wiki/Confirmation_(composition)) lists *Daddy Plays the Horn*, Bethlehem, 1955 | Bethlehem, 1955 | *Daddy Plays the Horn* | | Bebop / hard bop |
| Jimmy Smith | Lee Morgan trumpet and others | 1957-08-25 or 1958-02-25 (the album's two sessions; bonus track not assigned) | Wikipedia (https://en.wikipedia.org/wiki/House_Party_(Jimmy_Smith_album)) | 1987 CD bonus track; not on the 1958 LP | *House Party* | 10:34 | Organ |
| Gene Ammons | Tommy Flanagan piano, Doug Watkins bass, Art Taylor drums, Ray Barretto congas | 1960-06-16 (Van Gelder Studio) | Wikipedia (https://en.wikipedia.org/wiki/Boss_Tenor) | Prestige PRLP 7180, 1960 | *Boss Tenor* | 5:24 | Soul jazz / hard bop |
| Oscar Peterson Trio (London House, Chicago) | Ray Brown bass, Ed Thigpen drums | 1961-07-27 to 1961-08-06 (album range) | Wikipedia (https://en.wikipedia.org/wiki/The_London_House_Sessions) | 1996 5-CD box (track 48, disc 5); original LP issue not confirmed | *The London House Sessions* | 10:13 | Piano trio, live |
| Sonny Stitt (with John Lewis, Jim Hall) | Richard Davis bass, Connie Kay drums | 1963-01-29 (Atlantic Studios, NYC) | Wikipedia (https://en.wikipedia.org/wiki/Stitt_Plays_Bird) | Atlantic SD 1418, 1964 | *Stitt Plays Bird* | 4:36 | Bebop |
| Modern Jazz Quartet (Last Concert) | | 1974-11-25 (Avery Fisher Hall; date from jazzdisco's listing of the same concert) | jazzdisco (https://www.jazzdisco.org/the-modern-jazz-quartet/discography); WP lists the track on the album | Atlantic, 1974 | *The Complete Last Concert* | 5:00-8:00 | Live |
| Sheila Jordan | Cameron Brown, Alan Pasqua, Beaver Harris | 1975 (year only; date unconfirmed) | JS | | *Confirmation* | 3:00-5:00 | Vocal jazz |

Findings: no earlier recording than the Gillespie 1946 Dial session. jazzdisco (Parker page) lists a Dial 1004 issue of "Confirmation / Diggin' Diz" under the 1946-02-05 Tempo Jazz Men session, while a snippet gives Feb 6 for the Confirmation personnel: day still unresolved. Also on Wikipedia without dates: Jackie McLean 1956/1972, George Russell 1965, Warne Marsh 1975, Tommy Flanagan 1976, Bud Powell *Bud Plays Bird*. Dated candidates: 12 (one range-only, one box-only).

### 219. Lester Leaps In
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Count Basie's Kansas City Seven (**first**) | Lester Young, Buck Clayton, Dicky Wells, Freddie Green, Walter Page, Jo Jones | 1939-09-05 | JS, WP (https://en.wikipedia.org/wiki/Lester_Leaps_In) | Vocalion 5118 | *Lester Leaps In* (JS) | 2:45-3:15 | Swing, small group |
| Lester Young with Sarah Vaughan (live, Town Hall) | Shorty McConnell trumpet, Sadik Hakim / Sammy Benskin piano, Freddie Lacey guitar, Rodney Richardson bass, Roy Haynes drums | 1947-11-08 (The Town Hall, NYC) | Wikipedia (https://en.wikipedia.org/wiki/One_Night_Stand_%E2%80%93_The_Town_Hall_Concert_1947), track 1 | Blue Note, 1997 (first issue of the concert) | *One Night Stand: The Town Hall Concert 1947* | 3:11 | Swing / bop, live |
| Jazz at the Philharmonic (Carnegie Hall) | Lester Young, Flip Phillips tenors, Charlie Parker alto, Roy Eldridge trumpet, Tommy Turk trombone, Hank Jones piano, Ray Brown bass, Buddy Rich drums | 1949-09-17 / 09-18 (sources give both; concert) | plosin.com Bird sessions (https://www.plosin.com/MilesAhead/BirdSessions.aspx?s=490917), track 2 | Mercury/Clef 78 11054-56; Clef MG Vol. 12 | *Bird: Complete on Verve* / *Bird & Pres: Carnegie Hall 1949* | 12:12 | Swing / bop, live |
| Count Basie at Newport, with Lester Young | Lester Young tenor, Jo Jones drums, Freddie Green guitar, Eddie Jones bass | 1957-07-07 (Freebody Park, Newport) | Wikipedia (https://en.wikipedia.org/wiki/Count_Basie_at_Newport), track 4 | Verve, Nov 1957 | *Count Basie at Newport* | 3:02 | Big band, live |
| Gil Evans | Cannonball Adderley alto, Johnny Coles trumpet, Julius Watkins horn, Chuck Wayne guitar, Paul Chambers bass, Art Blakey drums | 1958-04-09 (NYC) | Wikipedia (https://en.wikipedia.org/wiki/New_Bottle,_Old_Wine), track 5 | World Pacific, Oct 1958 | *New Bottle, Old Wine* | 4:17 | Arranged big band |
| Harry James | | released 1960 (session date unconfirmed) | Wikipedia (https://en.wikipedia.org/wiki/Lester_Leaps_In) | MGM E-3848, 1960 | *Harry James... Today* | 3:00-4:00 | Big band |
| Slide Hampton (*World of Trombones*) | | 1979-01-08 / 01-09 (Celebration Recording Studios, Manhattan) (snippet) | search snippet, source page not read | | *World of Trombones* | | Trombone ensemble |
| Zoot Sims (live, E.J.'s, Atlanta) | Rick Bell tenor on this track (listing) | 1981-08-09 (snippet) | ECU library catalog (https://librarycatalog.ecu.edu/catalog/5287811) via snippet | Storyville, 2003 (album *At E.J.'s, Atlanta, GA*) | *Recorded Live at E.J.'s* / *At E.J.'s* | | Mainstream, live |
| Ella Fitzgerald | | 1957 (year only; date unconfirmed) | JS | | | 3:00-5:00 | Vocal / scat |
| Sonny Stitt | | date not found; **Salt and Pepper does not contain this tune** (its five tracks are Salt and Pepper, S'posin', Lord of the Flies theme, Perdido, Star Dust; recorded 1963-09-05) | search snippet of Wikipedia track list | | (album unknown) | | Bebop |
| Larry Vuckovich, Jon Hendricks | | date not found (date unconfirmed) | JS | | *Reunion* | 4:00-6:00 | Vocalese |

Findings: no earlier recording than the 1939-09-05 Kansas City Seven session (a snippet lists other Basie-group sessions on other dates, but they do not show this tune). Dated candidates: 8 (Hampton and Zoot Sims from snippets; Harry James release-only).

### 220. Ev'ry Time We Say Goodbye
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Benny Goodman Quintet, Peggy Mann (**earliest known**) | Red Norvo, Teddy Wilson, Sid Weiss, Morey Feld | 1944-11-16 | CJS | Columbia | *Small Groups: 1941–1945* (JS) | 3:00–3:15 | Swing |
| Teddy Wilson Quintet, Maxine Sullivan | Charlie Shavers, Red Norvo, Billy Taylor, Morey Feld | 1945-01-15 | CJS | | *1942–1945* (Classics) | 3:00 | Swing |
| Jeri Southern | Dave Barbour Trio | 1954-02-18 | CJS | Decca | | 3:00 | Vocal |
| June Christy / Stan Kenton (piano) | | 1955-05-19 | CJS | Capitol | *Duet* | 3:15–4:00 | Vocal jazz |
| Ella Fitzgerald | Buddy Bregman orch. | 1956-02-07 | CJS | Verve | *Ella Fitzgerald Sings the Cole Porter Songbook* | 4:00–5:00 | Vocal jazz |
| Sonny Rollins Quartet | Sonny Clark piano, Percy Heath bass, Roy Haynes drums | 1957-06-11 (CJS); Wikipedia gives the album sessions as June 11, 12 and 19, 1957, Reeves Sound Studios, NYC, with no per-track date | CJS; Wikipedia (https://en.wikipedia.org/wiki/The_Sound_of_Sonny), track 6 | Riverside, Nov 1957 (CJS's "Contemporary" label is wrong) | *The Sound of Sonny* | 3:23 | Hard bop |
| John Coltrane Quartet | McCoy Tyner, Steve Davis, Elvin Jones; soprano sax | 1960-10-26 (CJS); Wikipedia gives the album sessions as Oct 21, 24 and 26, 1960, no per-track date | CJS; Wikipedia (https://en.wikipedia.org/wiki/My_Favorite_Things_(John_Coltrane_album)), side one track 2 | Atlantic, Mar 1961 | *My Favorite Things* | 5:39 | Modal |
| Joe Williams with Count Basie | | 1960-12-14 | CJS | Roulette | *The Best of Joe Williams* (JS) | 3:00–4:00 | Big band vocal |
| Shelly Manne & His Men | Conte Candoli, Richie Kamuca, Russ Freeman | 1961-03-05 | CJS | Contemporary | *At the Manne-Hole Vol. 2* | 5:00–8:00 | West Coast, live |
| Bill Evans Trio with Warne Marsh | Eddie Gomez, Eliot Zigmund | 1977-03-28 | CJS | | | 5:00–9:00 | Post-bop / cool |
| Kurt Elling | Laurence Hobgood | 1998-01 | CJS | Blue Note | *This Time It's Love* | 4:00–6:00 | Contemporary vocal |
| Dinah Washington | Quincy Jones, director | 1956-12-05 | CJS (as used in the catalog data file) | EmArcy | *The Swingin' Miss "D"* | | Vocal jazz with big band |
| Sarah Vaughan | Mundell Lowe guitar, George Duvivier bass | 1961-07-18 | CJS (as used in the catalog data file) | Roulette | *After Hours* | | Voice, guitar and bass |
| Milt Jackson Quintet | Jimmy Heath flute, McCoy Tyner piano, Bob Cranshaw bass, Connie Kay drums | 1964-12-28 | CJS (as used in the catalog data file) | Limelight | *In a New Setting* | | Vibraphone quintet ballad |

Findings: no earlier recording than Goodman/Peggy Mann 1944-11-16. Dated candidates: 14 (all from CJS except Rollins and Coltrane, which Wikipedia confirms only at album-session level).

Notes: The Sonny Rollins row's album is uncertain (JazzStandards.com's recommendation names *The Sound of Sonny*, Riverside, 1957; CJS gives 1957-06-11, which should be checked against the album's sessions). Several "Original release" entries come from memory-free sources only where cited; blanks mean not found.

## Spotify matching

Done 2026-11-12: 27 query lines in one search call (no DAILY CAP or RATE LIMITED). Only candidates whose session date
had a page I read were queried. No second search was run, so lines that found nothing were not retried.

- **211 Django:** matched MJQ 1954-12-23 (*Django*, 7:07, Wikipedia album article; first recording), Gil Evans (*Great Jazz Standards*, 8:05, 1959 only), Joe Pass (*For Django*, 3:20, 1964-10), Bill Evans/Eddie Gomez (*Montreux III*, 6:10, 1975-07-20). Left out: Jazztet and John Lewis (Wikipedia gives two possible sessions, Dec 20-21 1960 or Jan 9 1961); Modern Jazz Society, Guaraldi, Kenton, Grant Green, John Lewis solo (no dated source).
- **212 Tangerine:** matched Jimmy Dorsey 1941-12-10 (*Contrasts*, 3:12, a compilation; title, artists and length fit). Others had no sourced date.
- **213 How Long Has This Been Going On?:** none. Arnst is unverified; Lee Wiley, Goodman/Peggy Lee (peggylee.com not read) and Kenton/Christy lacked a read source page for the date; the Wikipedia pages tried for Chet Baker (404) and Kenton/Christy (404) gave nothing.
- **214 Taking a Chance on Love:** none. Sammy Kaye (DAHR 1940-11-12) was found only on compilations (*The Sammy Kaye Collection*, 2:56, credit "Three Cadets") that I could not tie to the Victor side; Goodman/Forrest 1940-11-29 came from 45worlds (the page could not be read; Wikipedia gives only 1940), so it was not queried.
- **215 I Want to Be Happy:** matched Getz/Peterson Trio (*Stan Getz and the Oscar Peterson Trio*, 7:34, 1957-10-10). Carl Fenton 1924 found nothing on Spotify. Chick Webb 1937-12-17: DAHR page returned 403, not used; Lester Young trio Wikipedia page 404.
- **216 Wave:** matched Jobim (*Wave*, 2:56; recorded 1967, day unknown; first recording).
- **217 When Your Lover Has Gone:** matched Armstrong 1931-04 (Classics, *1930-1931*, 3:07; first dated). Others had no dates.
- **218 Confirmation:** matched Parker 1953 (*Now's the Time*, 2:58; day disputed). The Gillespie 1946 Dial first recording was not queried (no known Spotify release); Carnegie 1947, Blakey Birdland 1954 had no read date source. verify flags it only because Spotify dates that album 1952-12-12, an incorrect date for the 1956 LP.
- **219 Lester Leaps In:** matched Basie's Kansas City Seven 1939-09-05 (Classics-style Columbia/OKeh/Vocalion set, "78rpm Version", 3:15; first recording) and Gil Evans 1958-04-09 (*New Bottle Old Wine*, 4:15). Basie at Newport 1957-07-07 (3:02) was searched but no Newport track appeared.
- **220 Ev'ry Time We Say Goodbye:** matched Goodman Quintet (first, *Small Groups 1941-1945*, 3:26), Ella 1956-02-07 (3:33), Dinah Washington (2:31), Rollins (3:20), June Christy/Kenton (3:49), Shelly Manne (4:29), Sarah Vaughan (2:26), Milt Jackson (2:44), Bill Evans/Warne Marsh (3:31). Not found on Spotify: Wilson/Sullivan, Coltrane 1960 studio (only live 1962 hits), Konitz/Mitchell, Elling (no results). Jeri Southern, Joe Williams, Tony Bennett, Carmen McRae, Tormé, Peterson not queried (to limit requests).

Not re-searched (a second call was not allowed): Basie Newport, Fenton, Wilson/Sullivan, Coltrane studio, Konitz, Elling.

### Re-match, 2026-11-13

One search call with 73 query lines (`queries.txt` / `search.txt` in the session's `match/211-220-rematch` folder); no DAILY CAP or RATE LIMITED, so no lines are left to run. Only versions not already in the data file were queried; the MJQ *Pyramid* and Sinatra "Wave" tracks came from the 2026-11-12 output without a new request. Existing recordings were re-checked: all kept; sources added where a page stating the date was missing (Duet album page for Christy/Kenton, jazzdisco for Parker 1953). `tracks:verify -- 211-220`: 0 flags. Recordings per tune 20 → 83.

- **211 Django (4 → 10):** added Guaraldi Trio 1956-04 (*Vince Guaraldi Trio*, 4:55, WP album), MJQ 1959-08-22 (*Pyramid*, 4:35; jazzdisco gives the Music Inn date for Django, WP album only the sessions), Kenton 1959-09 (*Standards in Silhouette*, 5:04, WP), MJQ 1960-04-12 Gothenburg (*European Concert*, 5:32, WP gives per-track date), Grant Green 1963-11-15 (*Idle Moments*, 8:44, the LP take; WP per-track date), MJQ 1974-11-25 (*The Complete Last Concert*, 6:03). Not found: MJQ *Jazz Dialogue* 1965 (only compilations of the 1954 track). Not queried: Jazztet/John Lewis (session date conflict), Modern Jazz Society and John Lewis solo (release-only).
- **212 Tangerine (1 → 8):** added Vaughn Monroe 1941-12-18 (*Vaughn Monroe & His Orchestra*, 3:04; date from a DAHR search snippet, page 403), Cohn/Sims 1952-09-08 (*The Brothers*, 4:24, jazzdisco), Hawkins/Webster 1957-10-16 (5:20), Ammons 1961-01-27 (*Jug*, 3:36), Oliver Nelson 1961-08-25 (*Main Stem*, 7:03), Dexter Gordon 1972-06-22 (*Tangerine*, 8:59), Chet Baker 1974 (*She Was Too Good to Me*, 5:27; album sessions only). Not queried: Alpert (release-only, pop), Brubeck and Elias (no date).
- **213 How Long Has This Been Going On? (0 → 9):** added Lee Wiley 1939 (*How Long Has This Been Going On (The Music of George Gershwin 1939-1947)*, 3:27, credited to Max Kaminsky's Orchestra as on the Liberty Music Shop set; year from the big10inchrecord blog only, which also calls it apparently the first commercial recording; the Arnst 1928 listing is still unverified, so `firstRecording` is unchanged), Goodman/Peggy Lee 1941-11-13 (*Benny Goodman Featuring Peggy Lee*, 3:13; peggylee.com read, OKeh 6544), Christy/Kenton 1955-05 (*Duet*, 4:56; WP lists the track under both May 7 and May 19), Rosolino 1957-06 (*Frank Rosolino Quintet*, 3:40; jazzmusicarchives and Outlet Jazz), Chet Baker 1958-08 (Riverside *It Could Happen to You*, 4:10; jazzdisco Riverside catalog read), Ella 1959 (*Gershwin Song Book*, 3:49), Ella & Oscar 1975-05-19 (4:58), Sarah Vaughan 1978-04-25 (5:58), Charlap 2005-02 (6:21; ECU catalog gives Feb 7-9; Frank Wess left out of personnel because the catalog does not assign players to tracks). Not queried: Kai Winding (year only), René Thomas (track not confirmed).
- **214 Taking a Chance on Love (0 → 8):** added Teddy Powell 1941-01-09 (*Tapestry In Blue*, 3:13; a compilation, accepted on title, band and 78 length, DAHR), Stitt/Powell 1950-01-26 (2:33), Mulligan Tentette 1953-01-31 (*Modern Sounds*, 2:48), Brubeck 1955-07-23 Basin Street (*Jazz: Red, Hot and Cool* CD, 4:12; Raggy Waltz read: a CD bonus track, first issued 2001), Young/Wilson 1956-01-13 (*Pres and Teddy*, 5:10), Anita O'Day 1957-01 (2:24), Tony Bennett/Basie 1958-12-30 (*In Person!*, 1:54; bloggingtonybennett discography and WP; not his 1956 *Tony* version), Carol Sloane 1962-08-31 (*Live at 30th Street*, 2:02). Sammy Kaye (earliest) again left out: only compilations from the 2026-11-12 search, not tied to the Victor side. Not queried: Goodman/Forrest (45worlds page unread), Kirby, Waters 1946, Rita Reys, Monheit.
- **215 I Want to Be Happy (1 → 7):** added Chick Webb/Ella 1937-12-17 (*The Complete Decca Singles Vol. 1*, 4:31; a 12-inch Decca side, WP song page gives date), Glenn Miller 1939 (RCA *The Complete Glenn Miller and His Orchestra*, 3:03; year only, WP), Nat King Cole Trio 1946-03-20 (*Complete Capitol Recordings*, 2:17; musicfactsdb, which also lists it on a transcriptions set), Bud Powell 1953-08-14 (*The Amazing Bud Powell Vol. 2*, 2:55; WP album), Brubeck 1954 (*Jazz Goes to College*, 6:35; WP says the track's date is unknown, so year only), June Christy 1957-01 (*Fair and Warmer!*, 1:23; WP gives Jan 3, 15, 21). Carl Fenton (first) still not on Spotify. Not found: Eddie Condon New School 1972 (only other Condon versions). Not queried: Lester Young trio (1945/1946 conflict), Eldridge, Bley, Orrin Evans (no date).
- **216 Wave (1 → 6):** added Sinatra 1969-02-11 (*Sinatra & Company*, 3:19; date from the WP song article, consistent with the album's Feb 11, 1969 start), Turrentine 1969-06-23 (*Easy Walker* expanded, 8:13; jazzdisco; unissued until 1981), Jamal 1970-02 (*The Awakening*, 4:25), Vaughan 1973-09-24 (*Live in Japan Vol. 1*, 7:15), Tyner 1977-04 (*Supertrios*, 7:26). Desmond: Spotify returned only the 1975 CTI studio *Pure Desmond* version, not the Bourbon Street *Live* track; left out. Not queried: Mendes *Equinox* and Peterson *Motions and Emotions* (release-only), Ella *Abraça Jobim* (sessions span 1980-81).
- **217 When Your Lover Has Gone (1 → 10):** added Gene Austin 1931-02-05 (*My Blue Heaven (Original Recordings 1927-1934)*, 2:46; DAHR snippet + WP), Ethel Waters 1931-02-10 (Complete Jazz Series, 3:10, title carries "02-10-31"), Maxine Sullivan 1942-01-28 (Complete Jazz Series, 2:42, title carries the date), Sinatra 1955-02-17 (*In the Wee Small Hours*, 3:10), Rollins 1956-05-24 (*Tenor Madness*, 6:09), Webster/Peterson 1959-11-06 (3:56), Ella 1961 (*Ella Swings Brightly with Nelson*, 3:00), Ella & Oscar 1975-05-19 (4:57), Vaughan 1978-04-25 (2:53). Left out: Benny Goodman (two hits on 1930-33 compilations, 2:49, cannot be told apart from his 1931-02-09 "Johnny Walker" session), Harry James (the only Columbia-era track is titled "11-21-44", not WP's 11-24), Condon/Wiley and Wallington (no hits).
  **First recording:** changed from Armstrong (1931-04) to Gene Austin, 1931-02-05, `earliest-known`: Victor BVE-64862 has a dated DAHR snippet and matrix, was issued (Victor 22635, a No. 10 chart record) and is the Swan song (WP lists it under the song). Goodman's Brunswick E35835 (Melotone M12120) is dated the same day and the order is unknown; the two are recorded as tied in the notes, and Austin is the one named in `firstRecording` (and marked `isFirstRecording`) because his side is the one confidently on Spotify. Armstrong's entry no longer carries `isFirstRecording`. The tune's `year` (1931) is unchanged.
- **218 Confirmation (1 → 8):** added the first recording, Gillespie's Dial session 1946-02 ("Confirmation '46", Dizzy Gillespie & Tempo Jazzmen, *All Dizzy - 50 Tunes*, 2:55; a compilation, but the Tempo Jazzmen credit and title tie it to the Dial date; marked `isFirstRecording`), Parker at St. Nick's 1950-02-18 (*Bird at St. Nicks*, 3:14, jazzdisco), Blakey Birdland 1954-02-21 (9:13), Ammons 1960-06-16 (*Boss Tenor*, 5:24), Peterson London House 1961 (10:13; run July 27-Aug 6), Stitt 1963-01-29 (*Stitt Plays Bird*, 4:34), MJQ 1974-11-25 (*Complete Last Concert*, 4:54). Not used: Carnegie Hall 1947 (only a Saga compilation of unclear source), Jimmy Smith (two possible years).
- **219 Lester Leaps In (2 → 5):** added Basie at Newport 1957-07-07 (*Count Basie At Newport*, 3:02, found this time with an album hint), Slide Hampton 1979-01 (*World Of Trombones*, 4:27; WP album gives Jan 8-9, 1979), Zoot Sims 1981-08-09 (*Recorded Live at E.J.'s*, 7:41; Storyville's page gives the date). Not found: Lester Young Town Hall 1947. Left out: JATP Carnegie 1949 (only a 6:56 soundtrack track; the concert version runs 12:12).
- **220 Ev'ry Time We Say Goodbye (9 → 12):** added Jeri Southern 1954-02-18 (*Southern Hospitality*, 3:18, credited with the Dave Barbour Trio as in CJS), Coltrane 1960-10-26 (*My Favorite Things*, 5:45; CJS day, WP sessions Oct 21/24/26), Kurt Elling 1998-01 (*This Time It's Love*, 3:28). Left out: Teddy Wilson/Maxine Sullivan (only a Teddy Wilson track without Sullivan on a blues compilation), Joe Williams/Basie 1960 (hits are from *Sings About You*, not tied to the Roulette session CJS dates).

## Doubts pass (Nov 2026)

- **#217 When Your Lover Has Gone:** already applied. The first recording is the Gene Austin/Leonard Joy side of 1931-02-05 (DAHR, Victor 22635), tied with Goodman's Brunswick of the same day; Ethel Waters (02-10) and Armstrong (April) are later. Confirmed, no change.
