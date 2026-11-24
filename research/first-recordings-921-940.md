# Research notes: first recordings and recording dates (#921–#940)

LIGHT-tier batch. Written November 2026. Spotify was not used: every song's `recordings` list in
[`src/data/songs-921-940.ts`](../src/data/songs-921-940.ts) is empty and marked `// TODO pending Spotify match`.

**Status:** Spotify matching done 2026-11-22 (see the last section).

## Method

- Credits and audio-sample lists: the JazzStandards.com stub page of each tune (local page text).
- None of these 20 tunes has a ClassicJazzStandards.com page.
- First recordings: Wikipedia song articles, UCSB DAHR matrix pages (mostly seen through search-result
  snippets; direct DAHR fetches returned 403) and discography listings. Wikipedia rate-limited several
  fetches, so some song articles (Hello Young Lovers, Mambo Inn, Rosalie, They All Laughed, Jump for Joy) were
  read through search summaries rather than the page itself.
- `documented` is used only where a source says "first recorded". Everything else is `earliest-known`
  and an earlier record may exist.
- Candidate tables list only values I read. Blank cells were not found. "(JS sample)" means the album
  comes from the JazzStandards.com audio-sample list, not a checked source; its session date is unknown.
- **Extended research (November 2026):** The candidate tables were extended with sourced session dates (original release year only where marked). Sources read: Wikipedia song and album articles (fetched one at a time; no 429 this time), jazzdisco.org (Nat King Cole catalog), the Fitt Jazz Collection record listings at MacEwan University (fittcollection.macewan.ca), the Sondheim Guide (Cole Porter recordings), the Dippermouth blog, microgroove.jp (Mercury), castalbums.org, Jazz Music Archives and DAHR dates that appeared in search-result summaries. DAHR was fetched once (403, on adp.library.ucsb.edu), after which it was not fetched again; DAHR links in the tables are for pages seen only in search results (rows marked "snippet"), always written on adp.library.ucsb.edu, with no alternate DAHR host used or fetched. SecondHandSongs also answered 403 and was not used. No MusicBrainz or Discogs page was fetched, and database mirrors of them (for example brainz.musichoarders.xyz) were not cited. A first-recording sweep (DAHR search summaries) found earlier dated records than the round-one first recording for three tunes (924 Tommy Tucker 1937-03-03, 937 OKeh Melodians 1927-02-02, 939 Sammy Kaye 1937-09-07); those tunes’ first-recording bullets and table markers were changed here, while `src/` was not touched. Rows marked "NOT counted" or lacking a URL are not dated candidates. Nothing on the fetched pages asked for any action.

## Per-song findings

### 921. Any Old Time — `earliest-known`
- **First:** Artie Shaw and His Orchestra (Billie Holiday, vocal), **1938-07-24**. Recorded for Bluebird (B-7759, Victor matrix BS-024083) in New York. DAHR and a Billie Holiday session discography both give July 24, 1938. No source calls it the first recording, and no earlier version was found. JazzStandards.com files the tune under 1930; the first dated recording found is from 1938.
- JazzStandards.com credits only Artie Shaw (“Written by”); Shaw’s own site names a different lyricist, unresolved, so `lyrics` is left empty. Only Shaw’s 1938 date was verified; the three JS-sample versions are undated.

### 922. My Baby Just Cares for Me — `earliest-known`
- **First:** Ted Weems and His Orchestra (Art Jarrett, vocal), **1930-07-25**. Victor matrix BVE-64001 (Victor 22499), recorded in Camden, NJ, per DAHR; SecondHandSongs lists it as the first recording but gives no stated source, so it is not marked documented. Cantor’s own recording was not found in DAHR, so an earlier version cannot be ruled out. Lloyd Keating followed on 1930-09-16.
- Nina Simone’s year/month is from Wikipedia (“late 1957”); no day.

### 923. Peace — `documented`
- **First:** Horace Silver Quintet, **1959-08**. Wikipedia’s song article says it was first recorded on August 29, 1959, at Van Gelder Studio, Englewood Cliffs, with Blue Mitchell, Junior Cook, Gene Taylor and Louis Hayes. The album article and a Blue Note discography put the take on August 30, so only the month is given.
- Day-level conflict (Aug 29 vs 30) reduced to month. The Baker/Getz “Peace” sample is a joint album, dated not found.

### 924. There’s a Lull in My Life — `earliest-known`
- **First (revised in extended research, challenge to src):** Tommy Tucker Orchestra (Amy Arnell, vocal), **1937-03-03**, Los Angeles, DAHR Brunswick matrix LA1269, issued on Melotone 7-05-22 (seen in a search summary; the Brunswick/Melotone labelling is as DAHR shows it). Next come Glen Gray (1937-03-30, Decca 1211), Ruth Etting (1937-04-01), Duke Ellington with Ivie Anderson (1937-04-09, matrix M 379-1, Master MA 117, Fitt Collection), Benny Fields (04-12), Kay Thompson (04-13, Victor 25564), Shep Fields (04-18) and Teddy Wilson (04-23, round-one listing, unconfirmed). Alice Faye’s own record (the film was released early in 1937) and George Hall’s remain undated, so an earlier version cannot be ruled out. `src/data/songs-921-940.ts` still has Wilson 1937-04-23.
- Faye’s record, Hall, Ellington: 1937, no day found.

### 925. Stormy Monday Blues — `documented`
- **First:** Earl Hines and His Orchestra (Billy Eckstine, vocal), **1942-03-19**. Wikipedia: “first recorded in 1942 by Earl Hines and His Orchestra with Billy Eckstine”; its infobox and DAHR (Victor matrix BS-073462, Bluebird) date the session 1942-03-19.
- Bluebird B-11567 appeared in the DAHR search list but I did not confirm it is the Hines issue; treat as unverified.

### 926. Change Partners — `earliest-known`
- **First:** Fred Astaire (Ray Noble and His Orchestra), **1938-03-24**. Recorded in Los Angeles for Brunswick 8189, per Wikipedia and a 78-rpm listing; released July 1938, before the film. Jimmy Dorsey, Ozzie Nelson and Lawrence Welk (also 1938) were not dated.
- Connick year is the album’s release year (Wikipedia list), not a session date.

### 927. They All Laughed — `earliest-known`
- **First:** Fred Astaire (Johnny Green and His Orchestra), **1937-03-18**. Per Wikipedia (via search), recorded in Los Angeles for Brunswick. Not cross-checked on DAHR. No earlier recording was found.
- JazzStandards.com says 1936; the film opened in 1937. The Wikipedia song page was not fetched directly (rate-limited).

### 928. Hello Young Lovers — `earliest-known`
- **First:** Frank Sinatra (Axel Stordahl and His Orchestra), **1951-03-02**. Per Wikipedia’s song article, which dates the Sinatra record to March 2, 1951, before Perry Como (March 20) and Bing Crosby (April 9). The original-cast Decca session is dated 1951-04-17 (Decca session list via search).
- Hank Mobley’s album *Another Workout* was issued decades later; its year (1961) is as Wikipedia gives it and the session date was not checked. I did not verify Sinatra’s label.

### 929. Kansas City — `documented`
- **First:** Little Willie Littlefield (as “K. C. Loving”), **1952**. Wikipedia: “First recorded by Little Willie Littlefield” in 1952, at his first Federal session in Los Angeles (Federal 12110), retitled “K. C. Loving” by Ralph Bass. A search result gave August 12, 1952 for the session; in extended research Wikipedia’s “Kansas City (Leiber and Stoller song)” article was read and states August 12, 1952 (Los Angeles), so the day is now sourced (`src/data/songs-921-940.ts` still has only the year 1952).
- JazzStandards.com lists Leiber as music and Stoller as lyrics; Wikipedia says Leiber wrote the lyrics, so I followed Wikipedia. Harrison is not a jazz version but the hit one.

### 930. Roll ’Em Pete — `documented`
- **First:** Pete Johnson and Big Joe Turner, **1938-12-30**. Wikipedia: “originally recorded in December 1938 by Big Joe Turner and Pete Johnson”, with the Vocalion session on December 30, 1938. JazzStandards.com files the tune under 1941, when Columbia issued it in the album Boogie Woogie. At the Carnegie Hall concert a week earlier they recorded an earlier version under the title “It’s All Right Baby”.
- Wikipedia’s “It’s Alright Baby” Carnegie recording is a different title, so it is not counted as the first recording.

### 931. Every Tub — `earliest-known`
- **First:** Count Basie and His Orchestra, **1938-02-16**. DAHR: Decca matrix 63287, released as Decca 1728, recorded in New York on February 16, 1938. No source calls it the first, and the King Oliver version in JazzStandards.com’s sample list is undated.
- Only 3 candidates (JS gives only 3 samples). The King Oliver track is undated; it could be a different tune with a similar title, so check before use.

### 932. Ring Dem Bells — `earliest-known`
- **First:** Duke Ellington and His Orchestra, **1930-08**. DAHR listings via search show Victor sessions in Hollywood on 1930-08-20 (Victor 22528) and 1930-08-26, with an OKeh recording on 1930-10-30 (matrix W404519). Which August date is the first was not settled, so only the month is given.
- OKeh and Victor versions are different recordings; the Victor/film one is probably the better match for “Ellington 1930”. Origin (film) comes from the DAHR search listing only.

### 933. Rocks in My Bed — `earliest-known`
- **First:** Duke Ellington and His Famous Orchestra (Ivie Anderson, vocal), **1941-09-26**. DAHR: Victor matrix PBS-061685, recorded in Hollywood on September 26, 1941 (Victor 27639). Turner sang it in the revue, which opened in July 1941, but no earlier record was found.
- Wikipedia gives Ella’s record as 1958 (Songbook). Roché recorded 1960, released 1961.

### 934. Let Me Off Uptown — `earliest-known`
- **First:** Gene Krupa and His Orchestra (Anita O’Day and Roy Eldridge), **1941-05**. Wikipedia says May 1941, issued on OKeh in June 1941 as the A-side of “Flamingo”. A Krupa discography lists 05/08/1941 (matrix 30443-1); in extended research a 45worlds listing for OKeh 6210 and the Gold-Mor reissue discography (gkrp.net) both give the master date as 5/8/1941 in US order, so the day is probably 1941-05-08 (`src/data/songs-921-940.ts` still has 1941-05).
- Writers per JazzStandards.com; Wikipedia agrees (Earl Bostic, Redd Evans).

### 935. Jump for Joy — `earliest-known`
- **First:** Duke Ellington and His Orchestra, **1941-07-02**. A Victor discography and Hollywood session database give 2 July 1941 (Herb Jeffries vocal; Victor 27517). A second take with Ivie Anderson was made the same day but issued much later. Extended research settled the vocalist: DAHR and three Fitt Collection records for Victor 27517 give Herb Jeffries on the issued disc, and the Ivie Anderson take (BS 061340-2) was an alternate from the same day, unissued at the time.
- Wikipedia page for the revue exists at kiwix mirror only; I cited it without direct fetch. The kiwix-mirror note in round one is superseded: the revue and disc details above come from DAHR and the Fitt Collection.

### 936. Make Believe — `earliest-known`
- **First:** Paul Whiteman and His Orchestra (Bing Crosby, vocal), **1928-01-27**. Wikipedia calls this “the first successful recording” (not the first recording), and DAHR (Victor BVE-41470) dates it 1928-01-27. Another Whiteman “Make believe” matrix (B-24893) in the search is likely an older song; not checked.
- Hawkins and De Franco are undated.

### 937. It All Depends on You — `earliest-known`
- **First (revised in extended research, challenge to src):** OKeh Melodians (pseudonym of Lanin’s Famous Players), **1927-02-02**, issued as OKeh 40761 (date from a DAHR release listing seen in a search result; the matrix page showed no take date). Earlier than Ben Bernie (1927-02-17), Ruth Etting (1927-02-28) and Paul Whiteman (1927-03-09). A Whispering Jack Smith Victor record dated 1927-01-14 on SecondHandSongs (403, not read) is an unverified lead for something even earlier. `src/data/songs-921-940.ts` still has Bernie 1927-02-17.
- JS says 1926; Wikipedia says Big Boy opened in 1925 stage production. The Singing Fool detail is from Wikipedia.

### 938. Mambo Inn — `null` (still null after sweep)
- **First:** none found; no source gives a dated recording.
- No dated recording found, so firstRecording is null. JS credits “Grace Samson”; other sources name Edgar Sampson. Attribution unresolved.
- **Sweep:** still null. Checked Wikipedia (Mario Bauzá), UCLA Frontera (Machito, Perfect P52216; Tito Puente, Tico 10-190, matrix TR-853, both undated), Fresh Sound (Puente’s Mambo-scope, recorded 1952–54, track not dated), reviews of Machito’s Columbia masters (1951–55, track not dated) and DAHR searches. No source gives a session date for any early recording. Extended research (Nov 2026): the earliest dated recording found is Count Basie’s on 1956-01-05 (Wikipedia, *April in Paris*), which is certainly not the first (the undated Machito and Puente 78s are earlier), so `firstRecording` stays null.

### 939. Rosalie — `earliest-known`
- **First (revised in extended research, challenge to src):** Sammy Kaye (“Swing and Sway with Sammy Kaye”, Tommy Ryan, vocal), **1937-09-07**, New York, ARC matrix 21642, issued on Vocalion 3700 (DAHR, seen in a search result; Sondheim Guide says it was #1 on the charts from 1937-10-23). Earlier than Will Osborne (1937-09-20), Artie Shaw (1937-10-10, a transcription), Leo Reisman (1937-10-13) and Frankie Carle (1937-10-26). Jan Garber, Horace Heidt, Louis Prima and Art Kassel remain undated, so an earlier one cannot be ruled out. The Artie Shaw “1939-01-17” claim from round one is not supported by anything read in this pass. `src/data/songs-921-940.ts` still has Leo Reisman 1937-10-13.
- Wikipedia film page not fetched directly (rate limit); details from search summary.

### 940. You’re the Top — `earliest-known`
- **First:** Paul Whiteman and His Orchestra (Johnny Hauser and Peggy Healy, vocal), **1934-10-26**. From a Victor card seen via search (BS-84772, release 1934-11-19). Wikipedia’s song article dates Cole Porter’s own voice-and-piano record 1934-11-26, which would be later; a secondary source said Porter’s was the same day as Whiteman’s, unverified.
- Cole Porter date conflict: extended research found DAHR matrix BVE-84901 (Cole Porter) also dated 1934-10-26 in a search summary, while Wikipedia says 1934-11-26. Whiteman (BS-84772) stays first because its matrix number is lower and the dates are at best equal. `src/data/songs-921-940.ts` is unchanged by this.

## Pending Spotify match

### 921. Any Old Time
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Artie Shaw and His Orchestra (**first**) | Billie Holiday, vocal | 1938-07-24, New York | DAHR BS-024083 https://adp.library.ucsb.edu/index.php/matrix/refer/200032760 ; https://billieholiday.be/session/0033_1938-jul-24.html | Bluebird B-7759 |  | 3:14 (billieholiday.be) | Swing big band |
| Artie Shaw and His Orchestra | Helen Forrest, vocal | 1939-03-12, New York | DAHR BS-032961 https://adp.library.ucsb.edu/index.php/matrix/refer/200036226 (snippet) | Victor 20-1575 (reissue number; original issue not checked) |  |  | Swing big band |
| Ella Fitzgerald | Nelson Riddle, arr./cond.; Joe Pass, guitar; Jimmy Rowles, piano; Shelly Manne, drums | 1982-02-04 / 05 | Wikipedia https://en.wikipedia.org/wiki/The_Best_Is_Yet_to_Come_(Ella_Fitzgerald_album) | *The Best Is Yet to Come* (Pablo, 1982) | *The Best Is Yet to Come* | 4:19 | Vocal jazz |
| Carmen McRae | Clifford Jordan, tenor sax; John Collins, guitar; Eric Gunnison, piano; Scott Colley, bass; Mark Pulice, drums | 1986-06-23, New York | Wikipedia https://en.wikipedia.org/wiki/Any_Old_Time_(album) | *Any Old Time* (Denon, 1986) | *Any Old Time* | 3:02 | Vocal jazz |
| Carmen McRae | Fred Katz, orchestra | 1958-08 (day not found; snippet) | SecondHandSongs summary in a search result (page itself returns 403, not fetched; album not identified) |  |  |  | Vocal jazz |
| Beverly Kenney |  | session date not found (Like Yesterday, Decca, 1959 per Wikipedia; album year only, not counted) | https://en.wikipedia.org/wiki/Beverly_Kenney |  | Like Yesterday (JS sample; track not confirmed on the album) |  | Vocal jazz |
| Carmen McRae |  | session date not found |  |  | I’ll Be Seeing You: A Tribute To Carmen McRae (JS sample) |  | Vocal jazz |
| Ella Fitzgerald |  | session date not found |  |  | The Best Of Ella Fitzgerald (JS sample; probably a compilation) |  | Vocal jazz |

Dated candidates: 4 (fewer than 8: few jazz versions are documented; Forrest 1939, Fitzgerald 1982 and McRae 1986 are dated; the McRae 1958 row is a snippet with no day or album and is not counted; Kenney has an album year only). Not counted: Ella Fitzgerald "Best Of" (JS sample, undated).

### 922. My Baby Just Cares for Me
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Ted Weems and His Orchestra (**first**) | Art Jarrett, vocal | 1930-07-25, Camden NJ | DAHR BVE-64001 https://adp.library.ucsb.edu/index.php/matrix/refer/800033264 | Victor 22499 |  |  | Dance band |
| Nat King Cole Trio | Nat King Cole, piano, vocal; Irving Ashby, guitar; Joe Comfort, bass; Jack Costanzo, bongo; Gene Orloff, violin; Woody Herman, vocal (as listed) | 1949-11-07, New York | jazzdisco.org https://jazzdisco.org/nat-king-cole/catalog | not listed on the page |  |  | Vocal / piano trio |
| Nina Simone | Jimmy Bond, bass; Albert “Tootie” Heath, drums | 1957 (late, possibly December; day not found), Beltone Studios, New York | Wikipedia https://en.wikipedia.org/wiki/Little_Girl_Blue_(Nina_Simone_album) | *Little Girl Blue* (Bethlehem, Feb 1959) | *Little Girl Blue* | 3:38 | Vocal jazz / piano trio |
| Isham Jones Orchestra |  | 1930-08, Chicago (snippet; day not shown) | DAHR Brunswick C6127 https://adp.library.ucsb.edu/index.php/matrix/refer/2000240361 | Brunswick 4907 |  |  | Dance band |
| Lloyd Keating and His Music |  | 1930-09-16, New York (snippet) | DAHR Columbia W150809 https://adp.library.ucsb.edu/index.php/matrix/refer/2000040355 | Columbia group (not checked) |  |  | Dance band |
| Campus Boys (Ted Wallace) |  | 1930-09-23, New York (snippet) | DAHR Columbia W150837 https://adp.library.ucsb.edu/index.php/matrix/refer/2000040383 | Columbia group (not checked) |  |  | Dance band |
| Billy “Uke” Carpenter |  | 1930-10-01, New York (snippet) | DAHR Columbia W150851 https://adp.library.ucsb.edu/index.php/matrix/refer/2000040397 | Harmony 1221-H / Clarion 5081-C |  |  | Ukulele / vocal |
| Cliff Edwards |  | 1930-10-24, Los Angeles (snippet) | DAHR Columbia W149861 https://adp.library.ucsb.edu/index.php/matrix/refer/2000039419 | Columbia group (not checked) |  |  | Vocal / ukulele |
| Smith Ballew |  | 1930-10-28, New York (snippet) | DAHR OKeh W404512 https://adp.library.ucsb.edu/index.php/matrix/refer/2000213520 | OKeh |  |  | Vocal / dance band |
| Harry James |  | session date not found (Wikipedia list year 1946; one other discography says 1949) |  |  | Harry James & His Orchestra, 1943-46 (JS sample) |  | Swing big band |
| Julie London |  | session date not found |  |  | Live At The Americana (JS sample) |  | Vocal jazz |
| John Pizzarelli |  | session date not found |  |  | All Of Me (JS sample) |  | Contemporary |

Dated candidates: 9 (Weems, Cole, Simone and six 1930 DAHR snippets; all 1930 versions found are later than Weems 1930-07-25; Eddie Cantor’s film performance has no record date; Jack Payne 1930 not dated; Harry James, Julie London, Pizzarelli not dated)

### 923. Peace
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Horace Silver Quintet (**first**) | Blue Mitchell, trumpet; Junior Cook, tenor sax; Horace Silver, piano; Gene Taylor, bass; Louis Hayes, drums | 1959-08 (song article says Aug 29, album article says Aug 30; month only), Englewood Cliffs | Wikipedia https://en.wikipedia.org/wiki/Peace_(Horace_Silver_song) ; https://en.wikipedia.org/wiki/Blowin%27_the_Blues_Away | *Blowin’ the Blues Away* (Blue Note BLP 4017, Nov 1959) | *Blowin’ the Blues Away*; or *The Best Of Horace Silver* | 6:02 | Hard bop |
| Horace Silver (with Andy Bey, vocal) | Randy Brecker, trumpet; George Coleman or Houston Person, tenor sax; Bob Cranshaw or Jimmy Lewis, bass; Mickey Roker or Idris Muhammad, drums (per-track credits not given) | 1970-04-08 / 06-18 (per-track date not given), Englewood Cliffs | Wikipedia https://en.wikipedia.org/wiki/That_Healin%27_Feelin%27_(Horace_Silver_album) | *That Healin’ Feelin’* (Blue Note BST 84352, Oct 1970) | *That Healin’ Feelin’* |  | Soul jazz / vocal |
| Tommy Flanagan Trio | Tommy Flanagan, piano; Keter Betts, bass; Jimmie Smith, drums | 1978-01-30, Fantasy Studios, Berkeley | Wikipedia https://en.wikipedia.org/wiki/Something_Borrowed,_Something_Blue | *Something Borrowed, Something Blue* (Galaxy GXY 5110) | *Something Borrowed, Something Blue* | 6:13 | Mainstream piano |
| Chet Baker | David Friedman, vibraphone; Buster Williams, bass; Joe Chambers, drums | 1982-02 (Wikipedia: Feb 2; one library catalog says Feb 23, so month only), Vanguard Studios, New York | Wikipedia https://en.wikipedia.org/wiki/Peace_(Chet_Baker_album) | *Peace* (Enja 4016, 1982) | *Peace* | 4:10 | Cool / post-bop |
| Gonzalo Rubalcaba |  | session date not found |  |  | Avatar (JS sample) |  | Contemporary / Latin |
| Norah Jones |  | session date not found |  |  | A Very Special Acoustic Christmas (JS sample) |  | Contemporary |

Dated candidates: 4 (fewer than 8: few documented versions; Wikipedia’s Avatar page 404 under the guessed title, and Blue Mitchell 1961, Jean Carn 1971, Lonnie Liston Smith 1975 and Sam Dillon 2018 were seen only as a covers list on originals.be in a search result, with no session dates). The “Chet Baker / Stan Getz” JS sample was matched to Chet Baker’s *Peace* (Getz is not credited on it).

### 924. There’s a Lull in My Life
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Tommy Tucker Orchestra (**first, earliest dated; challenge, see findings**) | Amy Arnell, vocal | 1937-03-03, Los Angeles (snippet) | DAHR Brunswick matrix LA1269 https://adp.library.ucsb.edu/index.php/matrix/refer/2000664818 | Melotone 7-05-22 (also Conqueror and Vocalion per summary) |  |  | Dance band / vocal |
| Glen Gray and the Casa Loma Orchestra |  | 1937-03-30 (snippet) | DAHR Decca matrix 62082 https://adp.library.ucsb.edu/index.php/objects/refer/310161 (Decca 1211, back “Never in a Million Years”) | Decca 1211 |  |  | Swing big band |
| Ruth Etting |  | 1937-04-01, New York (snippet) | DAHR Decca matrix 62092 https://adp.library.ucsb.edu/index.php/matrix/refer/2000290205 | Decca (1212 per search listing; not confirmed) |  |  | Vocal |
| Duke Ellington and His Orchestra | Ivie Anderson, vocal | 1937-04-09, New York | Fitt Collection record listing https://fittcollection.macewan.ca/node/20253 (matrix M 379-1) | Master MA 117 (issued at the time) | *All God’s Chillun… Ivie & Duke Vol. 2* (previous table row; album not checked) |  | Swing big band |
| Benny Fields |  | 1937-04-12 (snippet) | DAHR Master matrix M386 https://adp.library.ucsb.edu/index.php/matrix/refer/2000667909 (seen in search summary; page not fetched) |  |  |  | Vocal / dance band |
| Kay Thompson Orchestra |  | 1937-04-13, New York (snippet) | DAHR Victor BS-07786 https://adp.library.ucsb.edu/index.php/matrix/refer/200027413 | Victor 25564 (release 1937-04-28 per DAHR) |  |  | Vocal / dance band |
| Shep Fields (Bobby Goday, vocal) |  | 1937-04-18 (snippet) | DAHR Victor BS-07823 https://adp.library.ucsb.edu/index.php/matrix/refer/200027427 | Bluebird (not checked) |  |  | Dance band |
| Teddy Wilson and His Orchestra | Helen Ward, vocal (one listing also names Boots Castle) | 1937-04-23, New York (unconfirmed: round-one search listing, no URL kept; a later DAHR search did not find the matrix; NOT counted) | no URL | Brunswick 7884 | *Fine & Dandy* (JS sample) |  | Swing |
| Anita O’Day | Buddy Bregman, arr.; Paul Smith, piano; Barney Kessel, guitar; Joe Mondragon, bass; Alvin Stoller, drums | 1956 (album sessions ran Jan 4 to Dec 20; per-track date not given), Capitol Studios, Los Angeles | Wikipedia https://en.wikipedia.org/wiki/Pick_Yourself_Up_with_Anita_O%27Day | *Pick Yourself Up with Anita O’Day* (Verve, Feb 1957) | *Pick Yourself Up with Anita O’Day* | 3:18 | Vocal jazz |
| Ella Fitzgerald and Oscar Peterson | Oscar Peterson, piano; Ray Brown, bass (second half of the album) | 1975-05-19, Cherokee Studios, Los Angeles | Wikipedia https://en.wikipedia.org/wiki/Ella_and_Oscar | *Ella and Oscar* (Pablo) | *Ella and Oscar* | 4:58 | Vocal jazz / duo |
| Chet Baker |  | session date not found |  |  | Embraceable You (JS sample) |  | Cool jazz |

Dated candidates: 9 (Tucker, Gray, Etting, Ellington, B. Fields, Thompson, S. Fields, O’Day, Ella and Oscar; Alice Faye’s record and George Hall remain undated; most 1937 dates are DAHR search-result snippets; the Wilson 1937-04-23 date has no URL and is not counted)

### 925. Stormy Monday Blues
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Earl Hines and His Orchestra (**first**) | Billy Eckstine, vocal; Maurice “Shorty” McConnell, trumpet | 1942-03-19 | Wikipedia https://en.wikipedia.org/wiki/Stormy_Monday_Blues ; DAHR BS-073462 https://adp.library.ucsb.edu/index.php/matrix/refer/200054751 (a search summary noted one DAHR listing giving 1948-02-23 for the same matrix; the 1942 date is the better supported one) | Bluebird (B-side “Second Balcony Jump”; B-11567 per DAHR search listing, unverified) |  |  | Swing big band / blues |
| Billy Eckstine with Count Basie | Count Basie, piano; Thad Jones, Joe Newman, Snooky Young, trumpets; Al Grey, trombone; Freddie Green, guitar; Sonny Payne, drums; arr. Quincy Jones / Thad Jones / Bobby Tucker | 1959-05-22 / 07-28 (album range; per-track date not given) | Wikipedia https://en.wikipedia.org/wiki/Basie/Eckstine_Incorporated | *Basie/Eckstine Incorporated* (Roulette, 1959) | *Basie/Eckstine Incorporated* | 3:11 | Vocal jazz / big band |
| Gene Ammons |  | session date not found |  |  | The Gene Ammons Story: Organ Combos (JS sample; 8:40, with Joe Newman and Jack McDuff per a retailer listing) |  | Soul jazz |
| Kenny Burrell |  | 1974-06-18 / 20, Fantasy Studios, Berkeley (https://en.wikipedia.org/wiki/Stormy_Monday_(Kenny_Burrell_album)) but NOT COUNTED: the album credits the title track to T-Bone Walker (“Call It Stormy Monday”), a different composition | Wikipedia | *Stormy Monday* (Fantasy F-9558, 1978) | Stormy Monday Blues (JS sample) |  | Guitar / soul jazz |
| Gloria Lynne |  | session date not found |  |  | Love Songs - The Singles Collection (JS sample) |  | Vocal jazz |

Dated candidates: 2 (fewer than 8: the title is shared with T-Bone Walker’s different 1947 “Call It Stormy Monday”, and most recordings under the shorter title are Walker’s song; Burrell’s dated session was excluded for that reason; Ammons’s and Lynne’s versions were not dated and may also be Walker’s song)

### 926. Change Partners
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Fred Astaire (**first**) | Ray Noble and His Orchestra | 1938-03-24, Los Angeles | Wikipedia https://en.wikipedia.org/wiki/Change_Partners | Brunswick 8189 (released July 1938) |  |  | Show / dance band |
| Jimmy Dorsey and His Orchestra |  | 1938-07-29 (snippet) | DAHR Decca matrix 64365 https://adp.library.ucsb.edu/index.php/matrix/refer/2000292478 (date seen in a search summary of a DAHR catalog record) | Decca 2002 (coupled with “The Yam”; per search summary) |  |  | Swing big band |
| Ozzie Nelson and His Orchestra |  | 1938-07-11, New York (snippet) | DAHR Victor BS-023681 https://adp.library.ucsb.edu/index.php/matrix/refer/200032554 | Bluebird B-7734 |  |  | Dance band |
| Larry Clinton and His Orchestra |  | 1938-07-16 (snippet) | DAHR Victor 26010 https://adp.library.ucsb.edu/index.php/objects/refer/24244 | Victor 26010 |  |  | Swing big band |
| Frank Sinatra with Antônio Carlos Jobim | Antônio Carlos Jobim, piano / guitar; Claus Ogerman, arr.; Al Viola, guitar | 1967-01-30 / 1967-02-01, United Western Recorders, Hollywood | Wikipedia https://en.wikipedia.org/wiki/Francis_Albert_Sinatra_%26_Antonio_Carlos_Jobim | *Francis Albert Sinatra & Antônio Carlos Jobim* (Reprise, 1967) | same | 2:40 | Bossa nova / vocal |
| Harry Connick Jr. |  | released 1999 (album year only; session date not found) | Wikipedia https://en.wikipedia.org/wiki/Change_Partners | *Come By Me* (Columbia, 1999) | *Come By Me* |  | Contemporary |
| Glenn Miller (Ray Eberle) |  | session date not found |  |  | The Glenn Miller Story Vol. 3-4 (JS sample) |  | Swing big band |
| Dave Pell Octet |  | session date not found |  |  | Irving Berlin Songbook (JS sample) |  | West Coast |
| Phil Woods Quintet |  | session date not found |  |  | Songs For Sisyphus (JS sample) |  | Post-bop |

Dated candidates: 6 (fewer than 8: few dated jazz versions; Astaire, Dorsey, Nelson, Clinton, Sinatra/Jobim and Connick (album year 1999) are dated, the 1938 dates from DAHR search-result snippets; Bunny Berigan’s Thesaurus transcription (1938-08-08/09, blog) was not issued as a record and is not counted; Lawrence Welk 1938 undated; Wikipedia’s other album years (Damone 1962, Lawrence 1964, Crosby 1975, Williams 1986) were not counted; the Songs for Sisyphus page returned 404 under a guessed title)

### 927. They All Laughed
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Fred Astaire (**first**) | Johnny Green and His Orchestra | 1937-03-18, Los Angeles | Wikipedia https://en.wikipedia.org/wiki/They_All_Laughed_(song) | Brunswick (single, charted) |  |  | Show / dance band |
| Fred Astaire | Charlie Shavers, trumpet; Flip Phillips, tenor sax; Oscar Peterson, piano; Barney Kessel, guitar; Ray Brown, bass; Alvin Stoller, drums | 1952-12, Radio Recorders, Hollywood | Wikipedia https://en.wikipedia.org/wiki/The_Astaire_Story | *The Astaire Story* (Mercury/Clef, 1953) | *The Astaire Story* | 2:55 | Jazz-backed vocal |
| Sarah Vaughan | Hal Mooney, arr. | 1957-03-20 / 21 | Wikipedia https://en.wikipedia.org/wiki/Sarah_Vaughan_Sings_George_Gershwin | *Sarah Vaughan Sings George Gershwin* (Mercury, 1957) | same | 2:23 | Vocal jazz |
| Ella Fitzgerald | Nelson Riddle, arr./cond. | 1959 (sessions in January, March and July 1959; per-track date not given), Capitol Studio A, Hollywood | Wikipedia https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_the_George_and_Ira_Gershwin_Song_Book | *Ella Fitzgerald Sings the George and Ira Gershwin Song Book* (Verve, Dec 1959) | same | 3:02 | Vocal jazz |
| Stacey Kent | Jim Tomlinson, clarinet / sax; David Newton, piano; Colin Oxley, guitar; Simon Thorpe, bass; Steve Brown, drums | 2000 (year only) | Wikipedia https://en.wikipedia.org/wiki/Let_Yourself_Go:_Celebrating_Fred_Astaire | *Let Yourself Go: Celebrating Fred Astaire* (Candid, 28 Mar 2000) | same | 4:31 | Contemporary vocal |
| Chet Baker |  | session date not found |  |  | Embraceable You (JS sample) |  | Cool jazz |
| Dakota Staton |  | session date not found |  |  | Dynamic! (JS sample; Wikipedia page 404 under a guessed title) |  | Vocal jazz |

Dated candidates: 5 (fewer than 8: remaining versions (Chet Baker, Staton, Sinatra *Trilogy* 1980) not dated in pages that loaded)

### 928. Hello Young Lovers
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Frank Sinatra (**first**) | Axel Stordahl and His Orchestra | 1951-03-02 | Wikipedia https://en.wikipedia.org/wiki/Hello,_Young_Lovers_(song) | Columbia (not stated on the page; unverified) |  |  | Vocal pop / jazz |
| Perry Como | Mitchell Ayres and His Orchestra | 1951-03-20 | Wikipedia https://en.wikipedia.org/wiki/Hello,_Young_Lovers_(song) | (label not stated) |  |  | Vocal pop |
| Bing Crosby | Victor Young and His Orchestra | 1951-04-09 | Wikipedia https://en.wikipedia.org/wiki/Hello,_Young_Lovers_(song) | (label not stated) |  |  | Vocal pop |
| Gertrude Lawrence (original cast) |  | 1951-04-17 (round-one Decca session list via search; no URL kept; NOT counted) | no URL |  Decca cast album |  |  | Show |
| Hank Mobley | Wynton Kelly, piano; Paul Chambers, bass; Philly Joe Jones, drums | 1961-12-05, Van Gelder Studio (not issued until 1985) | Wikipedia https://en.wikipedia.org/wiki/Another_Workout | *Another Workout* (Blue Note BST 84431, 1985) | *Another Workout* | 8:03 | Hard bop |
| Nancy Wilson | George Shearing and Milt Raskin, arr. | 1962 (year only) | Wikipedia https://en.wikipedia.org/wiki/Hello_Young_Lovers_(Nancy_Wilson_album) | *Hello Young Lovers* (Capitol T-1767, July 1962) | *Hello Young Lovers* | 2:08 | Vocal jazz |
| Frank Sinatra | Gordon Jenkins, arr./cond.; Bill Miller, piano | 1965-04-13 / 14 / 22 and 05-27 (per-track date not given), Hollywood | Wikipedia https://en.wikipedia.org/wiki/September_of_My_Years | *September of My Years* (Reprise, Aug 1965) | same | 3:41 | Vocal pop / jazz |
| Wes Montgomery |  | session date not found (a Presto listing says 1967, A&M; the June 1967 session date is ambiguous) |  |  | Wes Montgomery: Greatest Hits (JS sample) |  | Guitar jazz |

Dated candidates: 6 (fewer than 8: Mastersounds 1957 and Paul Anka 1960 are listed by Wikipedia with years only, and the Mastersounds album page returned 404 under a guessed title; Wes Montgomery’s session date ambiguous; Gertrude Lawrence’s 1951-04-17 has no URL and is not counted). Gertrude Lawrence (original cast) is dated after Sinatra, Como and Crosby, so Sinatra stays first.

### 929. Kansas City
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Little Willie Littlefield (**first**, as “K. C. Loving”) | Maxwell Davis, tenor sax | 1952-08-12, Los Angeles | Wikipedia https://en.wikipedia.org/wiki/Kansas_City_(Leiber_and_Stoller_song) (gives Aug 12; round one only had the year) | Federal 12110 (1952) |  |  | R&B |
| Little Richard (first version) |  | 1955 (day not stated; issued 1970 on *Well Alright!*; NOT the first issued) | Wikipedia https://en.wikipedia.org/wiki/Kansas_City_(Leiber_and_Stoller_song) | *The Fabulous Little Richard* (second 1955 version, late 1958) |  |  | R&B / rock and roll |
| Wilbert Harrison |  | 1959-03, New York | Wikipedia https://en.wikipedia.org/wiki/Kansas_City_(Leiber_and_Stoller_song) | Fury single (April 1959) |  |  | R&B |
| The Beatles |  | 1964-10-18, EMI Studios, London | Wikipedia https://en.wikipedia.org/wiki/Kansas_City_(Leiber_and_Stoller_song) | *Beatles for Sale* (Parlophone, 4 Dec 1964) | *Beatles for Sale* |  | Pop / rock (not jazz) |
| Count Basie and His Orchestra | Chico O’Farrill, arr.; Basie, piano and organ; Eddie “Lockjaw” Davis, tenor sax; Freddie Green, guitar; Sonny Payne, drums | 1966-05-03 / 05 | Wikipedia https://en.wikipedia.org/wiki/Basie%27s_Beatle_Bag | *Basie’s Beatle Bag* (Verve, 1966) | same | 4:00 | Big band |
| James Brown (live, Apollo) |  | 1967 (live; day not stated) | Wikipedia https://en.wikipedia.org/wiki/Kansas_City_(Leiber_and_Stoller_song) | King single | *Live at the Apollo, Volume II* (not checked) |  | Soul (live) |
| Lou Rawls |  | session date not found (Black and Blue sessions 1962-10 to 1963-08 per one reissue listing, ambiguous format) |  |  | Black and Blue/Tobacco Road (JS sample; Kansas City not confirmed on it) |  | Soul jazz |
| Jay McShann |  | session date not found (a McShann *Going to Kansas City* album was recorded 1972-03-06 in New York, but this version was not confirmed to be the Leiber–Stoller song) |  |  | Goin’ To Kansas City (JS sample) |  | Kansas City blues |

Dated candidates: 6 (fewer than 8: the song is mostly an R&B/rock title; few jazz versions have page-level dates; Wikipedia’s Little Richard 1956 “Hey-Hey-Hey-Hey!” is a different song and is not counted; Hank Ballard, Rocky Olson, etc. have no dates)

### 930. Roll ’Em Pete
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Pete Johnson & Big Joe Turner (**first**) | Big Joe Turner, vocal; Pete Johnson, piano | 1938-12-30, New York | Wikipedia https://en.wikipedia.org/wiki/Roll_%27Em_Pete | Vocalion 4607 (1939), 2:50; reissued in Columbia album C44 *Boogie Woogie* (1941) | *Juke Joint Jump* (JS sample) | 2:50 | Boogie-woogie / blues |
| Count Basie & Joe Williams | Joe Williams, vocal; Count Basie, piano; Thad Jones, Joe Newman, trumpets; Frank Foster, tenor sax; Freddie Green, guitar; Sonny Payne, drums; arr. Frank Foster | 1955-07-26, Fine Sound, New York (the song article’s “1956” is wrong; the album article gives the track date and a 1955 release) | Wikipedia https://en.wikipedia.org/wiki/Count_Basie_Swings,_Joe_Williams_Sings | *Count Basie Swings, Joe Williams Sings* (Clef MG C-678, 1955) | same | 3:12 | Big band blues |
| Big Joe Turner | Pete Johnson, piano; Joe Newman, trumpet; Frank Wess, tenor sax; Lawrence Brown, trombone; Freddie Green, guitar; Walter Page, bass; Cliff Leeman, drums; arr. Ernie Wilkins | 1956-03-06 / 07, New York (snippet: Blues Foundation award listing in a search summary; the album page gives no recording date) | https://www.blues.org/award-search/atlantic-records-co-owner-ahmet- (snippet); album page https://en.wikipedia.org/wiki/The_Boss_of_the_Blues | *The Boss of the Blues* (Atlantic 1234, June 1956) | *The Boss of the Blues* | 3:41 | Blues / swing |
| Lou Rawls | Onzy Matthews, arr. | released 1963 (Black and Blue sessions 1962-10 to 1963-08 per one reissue listing, ambiguous format; session date not found) | Wikipedia https://en.wikipedia.org/wiki/Roll_%27Em_Pete | *Black and Blue* (Capitol T 1824, 1963) | Black and Blue/Tobacco Road | 1:51 (Discogs listing seen in search) | Soul jazz |
| Harry James and His Orchestra (live) |  | 1966 (live; day not stated) | Wikipedia https://en.wikipedia.org/wiki/Roll_%27Em_Pete | *Live at the Riverboat* (Dot) |  |  | Big band (live) |
| Coleman Hawkins |  | session date not found |  |  | Bean And The Boys (JS sample) |  | Swing / mainstream |
| Jimmy Rushing |  | session date not found |  |  | Every Day (JS sample) |  | Blues shouter |

Dated candidates: 5 (fewer than 8: Wikipedia lists Albert Ammons, Chuck Berry, Witherspoon, Hampton, T-Bone Walker without years and Bill Wyman 2004, Agerbeek 1998 are not jazz-catalog targets; Hawkins and Rushing undated). The Carnegie Hall “It’s All Right Baby” (1938) is a different title issued much later and is not counted.

### 931. Every Tub
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Count Basie and His Orchestra (**first, earliest dated**) | Lester Young, tenor sax (per DAHR Brunswick 80115 listing in a search summary) | 1938-02-16, New York | DAHR 63287 https://adp.library.ucsb.edu/index.php/matrix/refer/2000291400 | Decca 1728 | *A Study in Brown* (JS sample; album not checked) |  | Swing big band |
| Count Basie and His Orchestra | Joe Newman, Charlie Shavers, trumpets; Marshall Royal, alto sax; Freddie Green, guitar; Gus Johnson, drums; arr. Neal Hefti | 1952-01-25, Fine Sound, New York | Wikipedia https://en.wikipedia.org/wiki/Basie_Rides_Again! (track note; the infobox gives different 1952 dates) | *Basie Rides Again!* (Clef MG C-729, 1956; earlier on *Basie Jazz*, 1954) | *Basie Rides Again!* | 2:47 | Big band |
| Count Basie and His Orchestra (re-recording) | Joe Newman, Snooky Young, trumpets; Marshal Royal, Frank Wess, reeds; Freddie Green, guitar; Eddie Jones, bass; Sonny Payne, drums | 1960-06 / 07 (sessions June 7–24 and July 12–13, 1960; per-track date not given), Capitol Studios, New York | Wikipedia https://en.wikipedia.org/wiki/The_Count_Basie_Story | *The Count Basie Story* (Roulette SRB-1, 1961) | *The Count Basie Story* | 3:11 | Big band |
| King Oliver |  | session date not found (may be a different tune with a similar title; check before use) |  |  | The Legendary King Oliver (JS sample) |  | Early jazz |
| Billy May |  | session date not found |  |  | Swing Era Plus No. 1 (JS sample) |  | Swing |

Dated candidates: 3 (fewer than 8: the tune is almost only a Basie vehicle; searches for Young, Clayton, Jacquet, Thad Jones, Burrell etc. found no other recording; a Roulette session with matrix 15157-10 in a Mosaic listing had no date)

### 932. Ring Dem Bells
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington and His Orchestra (**first, earliest dated**) | Cootie Williams, vocal | 1930-08 (take BVE 61011-3 on 1930-08-20 per Fitt record 18740; take 61011-6 on 1930-08-26 per Fitt records 19009 and 19748; month only), Hollywood | Fitt Collection https://fittcollection.macewan.ca/node/18740 ; https://fittcollection.macewan.ca/node/19009 | Victor 22528 (take 6) | *The Complete Duke Ellington 1927-1930* type compilation (not checked) | 2:50 | Early big band |
| Duke Ellington (as “Harlem Music Masters”, OKeh) | Arthur Whetsel, Freddie Jenkins, Cootie Williams, trumpets; Joe Nanton, Juan Tizol, trombones; Barney Bigard, Johnny Hodges, Harry Carney, reeds; Fred Guy, banjo; Wellman Braud, bass; Sonny Greer, drums | 1930-10-30, New York | Dippermouth blog (Ricky Riccardi) https://dippermouth.blogspot.com/2020/03/sixfine-three-minutes-with-satch-body.html ; round-one DAHR W404519 | OKeh 41468 (flip side of Louis Armstrong’s “Body and Soul”) |  |  | Early big band |
| Lionel Hampton and His Orchestra |  | 1938-01-18, New York (snippet) | DAHR BS-018337 https://adp.library.ucsb.edu/index.php/matrix/refer/200030602 | Victor 25889 (or 26017: sources differ) | *Ring Dem Bells (Bluebird’s Best)* (JS sample) |  | Swing |
| Andy Kirk and His Twelve Clouds of Joy | Mary Lou Williams, piano and arr.; June Richmond, vocal | 1941-01-03, New York (snippet) | DAHR Decca 68549 https://adp.library.ucsb.edu/index.php/matrix/refer/2000296662 | Decca 3663 |  |  | Swing big band |
| Mary Lou Williams |  | session date not found |  |  | Queen of Jazz Piano (JS sample) |  | Swing / piano |
| Zoot Sims & Bucky Pizzarelli, Buddy Rich |  | session date not found (the Wikipedia album page returned 404 under a guessed title) |  |  | Somebody Loves Me (JS sample) |  | Mainstream |

Dated candidates: 4 (fewer than 8: few documented versions; the Hampton and Kirk dates are DAHR snippets; no Ella Fitzgerald or other versions found)

### 933. Rocks in My Bed
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington and His Famous Orchestra (**first, earliest dated**) | Ivie Anderson, vocal | 1941-09-26, Hollywood | DAHR PBS-061685 https://adp.library.ucsb.edu/index.php/matrix/refer/200049312 ; Fitt Collection https://fittcollection.macewan.ca/node/14845 | Victor 27639 (flip side “Bli-Blip”) | *Never No Lament: The Blanton-Webster Band* (compilation; not checked) | 3:06 | Swing big band |
| Ella Fitzgerald | Duke Ellington, Billy Strayhorn, orchestra (per-track personnel not given) | 1957 (album sessions June to October 1957; the album page gives two different ranges; per-track date not given), Hollywood | Wikipedia https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_the_Duke_Ellington_Song_Book (the “Rocks in My Bed” article says 1958; the album page says 1957, released 1957) | *Ella Fitzgerald Sings the Duke Ellington Song Book* (Verve, 1957) | *Ella Fitzgerald Sings the Duke Ellington Song Book* | 3:56 | Vocal jazz |
| Red Garland Trio | Red Garland, piano | 1960-07-15, Hackensack NJ (snippet: search summary of a Prestige listing and Jazz Music Archives; track not confirmed to be from this date, only #9 is dated 1958-04-11) | https://jazzmusicarchives.com/album/red-garland/blues-in-the-night(compilation) | *Blues in the Night* (Prestige; the page is a compilation listing, original issue not confirmed) | *Blues in the Night* |  | Hard bop / piano trio |
| Sarah Vaughan | Norman Granz, producer | 1979 (year only), Group IV Studio, Hollywood and RCA Studio, New York | Wikipedia https://en.wikipedia.org/wiki/The_Duke_Ellington_Songbook,_Vol._2 | *The Duke Ellington Songbook, Vol. 2* (Pablo Today, 1980) | same | 5:22 | Vocal jazz |
| Betty Roché | Jimmy Neely, piano; Wally Richardson, guitar; Michel Mulia, bass; Rudy Lawless, drums | NOT COUNTED: Wikipedia album page says 1961-01-24, Van Gelder Studio, but the song article says recorded 1960, so the sources disagree on the year | Wikipedia https://en.wikipedia.org/wiki/Lightly_and_Politely | *Lightly and Politely* (Prestige PRLP 7198, 1961) | *Lightly and Politely* | 4:11 | Vocal jazz |
| Jimmy Witherspoon |  | session date not found |  |  | Baby, Baby, Baby (JS sample) |  | Blues |

Dated candidates: 4 (fewer than 8: few documented recordings; Georgia Carr 1964 single has a Wikipedia year only and no album; Roché is not counted because of the 1960/1961 conflict)

### 934. Let Me Off Uptown
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Gene Krupa and His Orchestra (**first**) | Anita O’Day, vocal; Roy Eldridge, trumpet; Elton Hill, arr. | 1941-05-08, New York (matrix 30443-1; Wikipedia says only “May 1941”) | 45worlds https://mail.45worlds.com/78rpm/record/6210 ; Gold-Mor discography https://www.gkrp.net/?p=209 ; Wikipedia https://en.wikipedia.org/wiki/Let_Me_off_Uptown | OKeh 6210 (June 1941; B-side “Flamingo”) | *I’m Beginning To See The Light* (JS sample) |  | Swing big band |
| Gene Krupa featuring Anita O’Day and Roy Eldridge | Roy Eldridge, trumpet; Anita O’Day, vocal; Norman Granz, producer | 1956-02 (Musicfactsdb says Feb 15, Radio Swiss Jazz says Feb 12; month only), New York | https://www.radioswissjazz.ch/en/music-database/title/9758d44290c560376ca4bebfa4a4ce51ca75 (12 Feb); Musicfactsdb https://musicfactsdb.com/Recording/Index/614638 (15 Feb) | *Drummer Man* (Verve, 1956) | *Drummer Man*; also *Let Me Off Uptown: The Best Of Anita O’Day* |  | Swing / vocal jazz |
| Dakota Staton | Sid Feller, arr./cond. | 1958 (album sessions Feb 2, 6 and 9 per Castalbums and Jazz Music Archives; AllMusic gives Feb to July; year only agreed), Capitol Studios, New York | https://castalbums.org/recordings/16317 ; https://jazzmusicarchives.com/album/dakota-staton/dynamic | *Dynamic!* (Capitol T1054, Oct 1958 per 45worlds) | *Dynamic!* |  | Vocal jazz |
| Benny Goodman |  | 1950 (Lausanne radio broadcast; day not found; broadcast material issued later, so not a first-issue candidate) | JS sample title |  | Lausanne 1950 / Swiss Radio Days |  | Swing (live) |

Dated candidates: 3 (fewer than 8: few documented versions; discographies mention later Krupa–O’Day–Eldridge recordings in 1942 and 1949 but no dates were found on pages that loaded)

### 935. Jump for Joy
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington and His Orchestra (**first, earliest dated**) | Herb Jeffries, vocal | 1941-07-02, Hollywood | Fitt Collection https://fittcollection.macewan.ca/node/14861 (also nodes 18891, 18897); DAHR PBS-061340 https://adp.library.ucsb.edu/index.php/matrix/refer/200049153 | Victor 27517 (flip side “The Brown-Skin Gal”), 2:50 | *Never No Lament: The Blanton-Webster Band* (compilation; not checked) | 2:50 | Swing big band |
| Duke Ellington (alternate take, Ivie Anderson, vocal) |  | 1941-07-02 (matrix BS 061340-2; unissued at the time, NOT a first-recording candidate; later issued on RCA/Smithsonian reissues) | Fitt Collection https://fittcollection.macewan.ca/node/81306 |  |  |  | Swing big band |
| Cannonball Adderley | Emmett Berry, trumpet; Bill Evans, piano; Barry Galbraith, guitar; Milt Hinton, bass; Jimmy Cobb, drums; strings; Richard Hayman and Bill Russo, arr. | 1958-08-20 / 21, New York | Wikipedia https://en.wikipedia.org/wiki/Jump_for_Joy_(Cannonball_Adderley_album) | *Jump for Joy* (EmArcy, 1958) | *Jump for Joy* | 3:18 | Hard bop with strings |
| Peggy Lee | Nelson Riddle, arr./cond. | 1957-12-05 / 12-20 / 1958-01-03 (per-track date not given); composition credit of the title track not read on the page, so check it is Ellington’s song | Wikipedia https://en.wikipedia.org/wiki/Jump_for_Joy_(Peggy_Lee_album) | *Jump for Joy* (Capitol, 1958 mono, 1959 stereo) | *Jump for Joy* (JS sample lists it under “Capitol Sings Duke Ellington”) | 2:07 | Vocal jazz |
| Kenny Burrell |  | session date not found |  |  | Kenny Burrell And The Jazz Giants (JS sample) |  | Guitar jazz |
| Joe Williams |  | session date not found |  |  | Mr. Williams, Vol. 2 (JS sample) |  | Vocal jazz |

Dated candidates: 3 (fewer than 8: few documented versions found; Sarah Vaughan’s October 1960 version on a Ellington/Strayhorn compilation was seen only in a snippet with no URL for the date)

### 936. Make Believe
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Paul Whiteman Orch. (**first successful**) | Bing Crosby, vocal | 1928-01-27 | Wikipedia https://en.wikipedia.org/wiki/Make_Believe_(Jerome_Kern_song) ; DAHR BVE-41470 https://adp.library.ucsb.edu/index.php/matrix/refer/800015704 | Victor |  |  | Dance band |
| Coleman Hawkins | Teddy Wilson, piano; Israel Crosby, bass; Cozy Cole, drums | 1944-02-17, New York (snippet) | Concertzender listing https://www.concertzender.nl/?p=177379 ; jazzdisco.org Mercury session index https://www.jazzdisco.org/mercury-records/discography-1941-1944/session-index (session only, not the title) | (not found) | Bean Soup (JS sample; album not confirmed to hold this session) |  | Swing / mainstream |
| Tony Martin |  | 1946-12-21 | Wikipedia https://en.wikipedia.org/wiki/Make_Believe_(Jerome_Kern_song) | Mercury |  |  | Vocal pop |
| Jo Stafford |  | 1950 (year only; Wikipedia lists it for *Autumn in New York*) | Wikipedia https://en.wikipedia.org/wiki/Make_Believe_(Jerome_Kern_song) |  | Yes Indeed - Haunted Heart (JS sample) |  | Vocal pop / jazz |
| Young Jessie |  | 1957-06-18, Los Angeles | Wikipedia https://en.wikipedia.org/wiki/Make_Believe_(Jerome_Kern_song) | Atco |  |  | R&B |
| Buddy De Franco |  | 1949-52 (studio performances; no single date) | JS sample title |  | 1949-’52 Studio Performances |  | Bebop clarinet |

Dated candidates: 5 (fewer than 8: few jazz versions documented; the Hawkins date is a snippet; Wikipedia’s other entries (Streisand 1964, Peggy Lee 1964, Presley 1960) are pop and have years only; no Benny Goodman 1938 or De Franco session date was found)

### 937. It All Depends on You
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| OKeh Melodians (pseudonym of Lanin’s Famous Players) (**first, earliest dated; challenge, see findings**) |  | 1927-02-02 (snippet: date taken from the DAHR release listing for OKeh 40761; the matrix page itself showed no take date in the snippet) | DAHR OKeh 40761 https://adp.library.ucsb.edu/index.php/objects/refer/254327 ; matrix W80383 https://adp.library.ucsb.edu/index.php/matrix/refer/2000207020 | OKeh 40761 (back: “Moonbeam! / Kiss her for me”) |  |  | Dance band |
| Ben Bernie / Hotel Roosevelt Orch. |  | 1927-02-17 (round-one search result; this run’s snippet of the matrix page did not show the date) | DAHR Brunswick matrix E21524-E21526 https://adp.library.ucsb.edu/index.php/matrix/refer/2000223144 | Brunswick / Vocalion (numbers assigned 1927-02-23 per snippet) |  |  | Dance band |
| Ruth Etting |  | 1927-02-28 (snippet) | DAHR Columbia W143551 https://adp.library.ucsb.edu/index.php/matrix/refer/2000033292 | Columbia 908-D | Love Me Or Leave Me (JS sample; probably a later album) |  | Vocal |
| Paul Whiteman Orchestra |  | 1927-03-09, New York | DAHR Victor BVE-38119 https://adp.library.ucsb.edu/index.php/matrix/refer/800012377 | Victor 20513 (May 1927; back “That Saxophone Waltz”) |  |  | Dance band |
| “Russell Douglas” (usually Les Reis) | Les Reis, vocal (per DAHR for the Les Reis take) | 1927-03-28 (snippet) | DAHR OKeh W80679 https://adp.library.ucsb.edu/index.php/matrix/refer/2000207320 | OKeh 40801 |  |  | Vocal |
| Lillie Delk Christian | Richard M. Jones’ Jazz Wizards | 1927-05-06 (snippet) | DAHR OKeh W80841 https://adp.library.ucsb.edu/index.php/matrix/refer/2000207484 | OKeh 8475 |  |  | Early jazz vocal |
| Eddie Condon |  | 1952 (Wikipedia year; session date not found) | Wikipedia https://en.wikipedia.org/wiki/It_All_Depends_on_You |  | Dr. Jazz, Vol. 8 (JS sample) |  | Dixieland |
| Les Reis (Rube Bloom, piano) |  | 1927-03-02 but NOT COUNTED: DAHR OKeh W80484 shows it as OKeh 40782 “Not issued” https://adp.library.ucsb.edu/index.php/matrix/refer/2000207122 | DAHR (snippet) | not issued |  |  | Vocal |
| Lester Young |  | session date not found |  |  | The Complete Lester Young Studio Sessions On Verve (JS sample) |  | Swing / cool |
| Sonny Stitt |  | session date not found |  |  | Sonny Stitt At The D.J. Lounge (JS sample) |  | Bebop |

Dated candidates: 7 (fewer than 8: no dated jazz-era versions beyond Condon found; Jack Smith (Victor, said to be 1927-01-14 on a SecondHandSongs page, which refuses requests (403) and was not read) is an unverified lead and not counted)

### 938. Mambo Inn
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Machito and His Afro-Cubans | Graciela, vocal (UCLA 78) | date not found (Clef sessions Dec 1948 to Jan 1949 are only a possibility) |  | Perfect P52216 (UCLA catalog) | *Machito The Early Years* (JS sample) |  | Afro-Cuban jazz |
| Tito Puente |  | session date not found |  | Tico 10-190 (per UCLA entry) | 20th Century Master (JS sample) |  | Latin jazz |
| George Shearing Quintet | Cal Tjader (per a forum post only) | 1954-03-28 NOT COUNTED (forum post only, unverified; MGM *An Evening with Shearing* E3122 reportedly includes the title) | forum snippet, no usable page | MGM | An Evening With The George Shearing Quintet (not checked) |  | Cool / Latin jazz |
| Count Basie and His Orchestra | Frank Foster, arr.; Joe Newman, Thad Jones, Wendell Culley, Reunald Jones, trumpets; Marshall Royal, Frank Wess, Frank Foster, Charlie Fowlkes, reeds; Eddie Jones, bass; Sonny Payne, drums; José Mangual Sr. and Ubaldo Nieto, percussion | 1956-01-05, Fine Sound, New York | Wikipedia https://en.wikipedia.org/wiki/April_in_Paris_(album) | *April in Paris* (Verve MGV 8012, 1957) | *April in Paris* | 3:23 | Big band / Latin |
| George Shearing Quintet (live) | Emil Richards, vibes; Toots Thielemans, guitar; Al McKibbon, bass; Percy Brice, drums; Armando Peraza, congas | 1958 (year only; live at the Crescendo Club, Sunset Strip, Los Angeles) | Wikipedia https://en.wikipedia.org/wiki/On_the_Sunny_Side_of_the_Strip | *On the Sunny Side of the Strip* (Capitol ST 1416, 1960) | *On the Sunny Side of the Strip* | 3:09 | Cool / Latin jazz (live) |

Dated candidates: 2 (fewer than 8: the early Machito and Puente 78s have no session dates in any source read; Machito’s Mercury session of 1950-12-21 (MG C-505) has no “Mambo Inn” on its track list; Mario Bauzá’s Wikipedia article, UCLA Frontera and Fresh Sound pages give no dates; Wikipedia’s “Mambo Inn” page returned 404 under a guessed title)

### 939. Rosalie
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Sammy Kaye (“Swing and Sway with Sammy Kaye”) (**first, earliest dated; challenge, see findings**) | Tommy Ryan, vocal | 1937-09-07, New York (snippet) | DAHR ARC matrix 21642 https://adp.library.ucsb.edu/index.php/matrix/refer/2000658249 | Vocalion 3700 (also Melotone, Conqueror, Perfect); #1 for two weeks from 1937-10-23 per Sondheim Guide |  |  | Dance band |
| Will Osborne and His Orchestra | Will Osborne, vocal chorus | 1937-09-20, New York (snippet) | DAHR Decca matrix 62615 https://adp.library.ucsb.edu/index.php/matrix/refer/2000290728 | Decca 1467 (Oct 1937 per 45worlds) |  |  | Dance band |
| Artie Shaw Orchestra (Thesaurus transcription) | Tony Pastor, vocal | 1937-10-10 (snippet; the DAHR matrix is Victor MS-015508, a transcription master, not a commercial 78; the earlier “1939-01-17” claim is not supported) | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200030064 ; Sondheim Guide https://sondheimguide.com/porter/rosalie.html (Thesaurus 455, 1937) | Thesaurus 455 (transcription) | The Very Best Of (JS sample; album not confirmed to hold this track) |  | Swing |
| Leo Reisman Orch. | Lee Sullivan, vocal | 1937-10-13 | DAHR BS-014671 https://adp.library.ucsb.edu/index.php/matrix/refer/200029777 | Victor (25698 per Sondheim Guide) |  |  | Dance band |
| Frankie Carle Orchestra |  | 1937-10-26 (snippet; the DAHR matrix 62715 covers “Rosalie; Why should I care; Who knows?”) | DAHR Decca 62715 https://adp.library.ucsb.edu/index.php/matrix/refer/2000290828 | Decca |  |  | Dance band |
| Erroll Garner Trio | Leonard Gaskin, bass; Charlie Smith, drums | 1949 (Savoy trio sessions; a database mirror says August, which is not cited; day not found) | Jazz Journal review https://jazzjournal.co.uk/?p=34313 (lists “Rosalie” among the 1949 trio recordings) | Savoy | The Original Misty (JS sample; probably a different compilation) |  | Piano jazz |
| Ray Brown |  | session date not found |  |  | Jazz Cello (JS sample) |  | Mainstream |
| Ned Goold Trio |  | session date not found |  |  | The Flows (JS sample) |  | Contemporary |

Dated candidates: 6 (fewer than 8: few jazz versions; Jan Garber (Brunswick 7969), Horace Heidt (Brunswick 8028), Louis Prima (Decca 1618), Art Kassel (Bluebird B-7255, DAHR BS-015831 date not shown) are undated in the pages read; Ray Brown not found)

### 940. You’re the Top
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Paul Whiteman Orch. (**first, earliest dated**) | Johnny Hauser and Peggy Healy, vocal | 1934-10-26, New York | DAHR Victor BS-84772 https://adp.library.ucsb.edu/index.php/matrix/refer/200017999 (snippet) | Victor 24769 |  |  | Dance band |
| Cole Porter | Cole Porter, vocal and piano | 1934 (DAHR matrix BVE-84901 says 1934-10-26 in a search summary; Wikipedia says 1934-11-26; only the year is given because they conflict) | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200018028 ; Wikipedia https://en.wikipedia.org/wiki/You%27re_the_Top | Victor | *Cole Porter: A Centennial Collection* (Sony, 2007) |  | Composer vocal / piano |
| George Hall Orchestra | Loretta Lee, Sonny Schuyler, vocal | 1934-12-19 (snippet) | DAHR Victor BS-86477 https://adp.library.ucsb.edu/index.php/matrix/refer/200018463 | Victor / Bluebird (not checked) |  |  | Dance band |
| Ella Fitzgerald | Buddy Bregman, arr.; Paul Smith, piano; Barney Kessel, guitar; Joe Mondragon, bass; Alvin Stoller, drums | 1956-02-07 / 09 and 03-27 (per-track date not given), Hollywood | Wikipedia https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_the_Cole_Porter_Song_Book | *Ella Fitzgerald Sings the Cole Porter Song Book* (Verve MG V-4001-2, 15 May 1956) | same | 3:33 | Vocal jazz |
| Anita O’Day | Billy May, arr./cond. | 1959-04-02 / 09 (album sessions; the song is only a CD bonus track, so its own date is not known; NOT counted) | Wikipedia https://en.wikipedia.org/wiki/Anita_O%27Day_Swings_Cole_Porter_with_Billy_May | *Anita O’Day Swings Cole Porter with Billy May* (Verve, 1959; bonus track on CD) | same |  | Vocal jazz |
| Louis Armstrong |  | session date not found (a Michael Minn discography lists a 1956-10-06 TV performance, not a record; album date conflicts: 1957 release vs 1958-11) |  |  | Cole Porter Songbook Vol. 2 (JS sample) |  | Vocal / trumpet |
| Marcus Roberts Trio |  | session date not found |  |  | Cole After Midnight (JS sample) |  | Contemporary |

Dated candidates: 4 (fewer than 8: few documented jazz versions; Gaxton and Merman’s Brunswick record (1934) was seen without a date; the Taft School Dance Orchestra DAHR entry (BS-83984) is dated 1935-03-15 in a snippet and was not counted)

## Spotify matching

Done 2026-11-22 with one batch of 106 throttled searches (no query hit RATE LIMITED, DAILY CAP or QUOTA; no lines left unrun). 62 recordings were written. Lengths are Spotify's.

**First-recording changes applied in the data file:** #924 Tommy Tucker (Amy Arnell), 1937-03-03, Melotone 7-05-22 (DAHR search snippet); #937 OKeh Melodians (Lanin's Famous Players), 1927-02-02, OKeh 40761 (DAHR release-listing snippet); #939 Sammy Kaye (Tommy Ryan), 1937-09-07, Vocalion 3700 (DAHR search snippet). Whispering Jack Smith's 1927-01-14 (#937) rests only on SecondHandSongs and is not used. Date refinements: #929 1952-08-12 (Wikipedia song article), #934 1941-05-08 (Gold-Mor discography and 45worlds). #940: the Porter own-record date conflicts (DAHR search summary 1934-10-26 vs Wikipedia 1934-11-26); no Porter track was matched on Spotify, so no recording carries it, and the first recording stays Whiteman 1934-10-26. Matrix numbering (Porter BVE-84901 after Whiteman BS-84772 and before George Hall BS-86477, 1934-12-19) favours the Wikipedia date, but this is inference only.

**Matched (Spotify album, length):**
- 921: Shaw/Holiday (first; *Begin The Beguine*, 3:13); Shaw/Forrest 1939 (*Sweeter As the Years Go By*, 3:12; date is a DAHR snippet); Ella Fitzgerald 1982 (*The Best Is Yet To Come*, 4:21); Carmen McRae 1986 (*Any Old Time*, 3:01). Left out: McRae/Katz 1958 (*Carmen for Cool Ones* 3:10 found, but the date is a SecondHandSongs snippet with no day).
- 922: Weems (first; modern compilation, 2:41); Nat King Cole Trio 1949 (2:46); Nina Simone (*Little Girl Blue*, 3:35); Isham Jones 1930-08 (*Isham Jones 1929-1934*, 2:34). Not found: Keating, Edwards, Ballew, Carpenter.
- 923: Silver 1959 (first; *Blowin' the Blues Away*, 6:02); Silver 1970 (3:25); Flanagan 1978 (6:13); Baker 1982 (4:07).
- 924: Etting (*Easy Come, Easy Go*, 2:41); Ellington/Anderson (*Ivie And Duke Vol 2*, 3:03); O'Day (3:18); Ella and Oscar (4:58). Not found: Tucker (first), Gray, B. Fields, Thompson, S. Fields, Wilson.
- 925: Eckstine/Basie (*Basie/Eckstine Inc*, 3:14). Hines (first) not found.
- 926: Astaire/Noble (first; modern single release, 3:04, doubtful provenance); Dorsey (*Dixieland Master*, "1938 Version", 3:05); Clinton (3:00); Sinatra/Jobim (2:41); Connick (*Come By Me*, 5:42; year is the album release year). Not found: Nelson.
- 927: Astaire 1952 (*The Astaire Story*, 2:55); Vaughan (2:28); Ella (3:05); Kent (4:30). Not found: Astaire/Green 1937 (first).
- 928: Sinatra 1951 (first; Columbia Years Vol. 12, 3:32); Como (*Essential Perry Como*, 2:48, less certain); Mobley (8:03); Nancy Wilson (2:05); Sinatra 1965 (3:44). Left out: Wes Montgomery (ambiguous date). Not found: Crosby.
- 929: Littlefield (first; *Sax Star*, 2:46, listed as "Kansas City"); Harrison (2:21); Basie 1966 (4:00). Left out: McShann (a different "Kansas City (Revisited)").
- 930: Johnson/Turner (first; *Juke Joint Jump*, 2:47); Basie/Williams (3:10); Turner 1956 (3:44, date is a snippet); Rawls (1:52, release-dated 1963). Left out: Hawkins, Rushing (undated).
- 931: Basie 1952 (*Basie Jazz / Basie Rides Again!*, 2:50). Left out: Basie 1938 and 1960. The only 1938-length hits (3:16, 3:21) and the 3:11 "Best of Basie" cannot be tied to Decca 1938 or Roulette 1960 with confidence.
- 932: Ellington 1930 (first; *Early Ellington 1927-1934*, 2:49); Hampton (Naxos *In The Mood For Swing 1937-1940*, 3:29); Kirk (*1930-1941*, 2:48). Left out: Mary Lou Williams (undated).
- 933: Ellington/Anderson (first; 3:06); Ella 1957 (4:01); Vaughan 1979 (5:19). Left out: Red Garland (date unconfirmed), Roché (1960/1961 conflict).
- 934: Krupa 1941 (first; Naxos *Let Me Off Uptown 1939-1945*, 3:02); Krupa 1956 (*Drummer Man*, 3:24); Staton (2:28).
- 935: Ellington 1941 (first; *All Duke - 50 Tunes*, 2:53, budget compilation); Cannonball (3:23); Peggy Lee (2:05; release-dated 1958 because sessions span Dec 1957 and Jan 1958). Left out: Sarah Vaughan, Joe Williams (undated).
- 936: Tony Martin (Mercury compilation, 2:59). Not found: Whiteman (first), Hawkins. Left out: Jo Stafford (unclear whether 1950 is a session or release year), De Franco (no date).
- 937: Bernie (2:51); Etting (3:00); Christian (3:11); Condon (*Dr. Jazz, Vol. 8*, 3:39; broadcast series, link to the 1952 date unconfirmed). Not found: OKeh Melodians (first). Left out: Whiteman (several candidate tracks, none tied to Victor 1927-03-09), Lester Young, Stitt (undated).
- 938: Basie 1956 (*April In Paris*, 3:23); Shearing live 1958 (3:15 vs 3:09 expected). Machito and Puente (undated) not used.
- 939: Kaye (first; 2:54); Osborne (2:39); Garner 1949 (*The Original Misty*, 2:37, year only). Left out: Shaw/Pastor (transcription, not tied to a Spotify track), Frankie Carle (medley). Not found: Reisman.
- 940: Ella 1956 (3:35). Left out: Porter (no confident track), Armstrong and Marcus Roberts (no sourced date). Not found: Whiteman (first), George Hall.

## Doubts pass (Nov 2026)

**#938 Mambo Inn: still null.** Rechecked: the UCLA Frontera page for Machito's Perfect P52216 (matrix P52216-1A, instrumental) has no date; the Frémeaux "Mambo Big Bands 1946-1957" set lists Machito's "Mambo Inn" as 1952, and the Sony Columbia set "Mambo Mucho Mambo" (recorded 1951-55) has it too; Wikipedia's Mario Bauzá article only says it followed "Tanga" (1943) and gives no recording date. DAHR has no Machito "Mambo Inn" session; the only DAHR "Mambo Inn" is Howard Lanin's Decca (1957-05-16), which is later. The Perfect 78 is probably older than the Columbia side, so the 1952 Columbia date is not safe as the first recording. No citable session date, so `firstRecording` stays null. Not queried on Spotify: no dated candidate.

**#940 You're the Top: date conflict resolved (data note updated).** DAHR gives Cole Porter's voice-and-piano record (Victor BVE-84901, issued on Victor 24766) as 1934-10-26, the same day as Whiteman (BS-84772, Victor 24769). Victor 24766's DAHR release date is 1934-11-07, so Wikipedia's 1934-11-26 for Porter cannot be right. Both sit on 1934-10-26. Whiteman stays first because his matrix number is the lower one (inference, flagged). Whiteman's own release date was 1934-11-19, Porter's 11-07, so Porter's was issued first; no source calls either the first. Porter is not on Spotify (not matched). Sources added: DAHR BS-84772, BVE-84901, Victor 24766.
