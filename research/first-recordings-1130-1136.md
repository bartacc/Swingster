# Research notes: first recordings and recording dates (#1130–#1136, swing-dance extras)

Data file: [`src/data/songs-1130-1136.ts`](../src/data/songs-1130-1136.ts). Written December 2026.

**Status:** Spotify matching pending. Query lines are in `.matching/extras/1130-1136/queries.txt` (one per dated candidate below, keys `<rank>-<nn>` in table order, counting every row).

## Method

- Web research only; no Spotify calls. Sources read: Wikipedia song, album and artist articles (Green Onions, Green Onions (album), Hit the Road Jack, The Genius Hits the Road, Julia Lee (musician), I Wish I Could Shimmy Like My Sister Kate), jazzdisco.org (Roy Eldridge and Kid Ory discographies), Internet Archive 78 rpm pages and the Alex Hill collection page, Cover Me, and search-result snippets of DAHR (adp.library.ucsb.edu only), 45worlds, MusicBrainz, SecondHandSongs, the harlem-fuss.com Julian Baugh listing, Syncopated Times and the Mosaic Hines listing.
- "released YYYY" rows have no session date and come from Wikipedia (album or single year) or a catalogue listing. Snippet-only and crowd-edited dates are flagged.
- Sites that refused: DAHR matrix pages answered 405 to direct fetch and 403 to curl (all DAHR dates are from search snippets; no matrix page was read); SecondHandSongs (403), AllMusic and Discogs (403), and a guessed jazzdisco Eddie Condon URL (404). Nothing on fetched pages asked for any action.
- Coverage of modern swing-band versions is thin: none turned up with a sourced date for any of the seven tunes (searches for Big Bad Voodoo Daddy, Brian Setzer and similar found nothing sourced). Fewer candidates were kept rather than guessed ones: 1132, 1134 and 1135 have one each.
- None of the seven titles is already in the catalog (grep of `src/data` for ids and titles; only an unrelated Hit the Road to Dreamland medley note in songs-441-460.ts).
- Ambiguities: (1130) the single's day in June 1962 is not given; (1131) Percy Mayfield's 1960 a cappella demo for Art Rupe was not issued, so Ray Charles stays first, and the Stampeders' year is 1975 (Wikipedia) or 1976 (another source); (1132) Wikipedia places the song in Capitol's November 1947 session but the single appeared in 1949 (one blog says it was recorded in 1949) and writer credits differ (Gordon and Gomez, or Jimmy Gomez), so the 1947-11 date is only the earliest known; (1133) Muggsy Spanier's 10 November 1939 record is not the first: Leona Williams (18 September 1922) is the earliest firmly dated version, but Mary Straine and Joseph Smith's Jazz Band (Black Swan, issued September 1922) may be earlier and its session date c. June 1922 comes from one doubtful listing; Earl Hines is 15 February 1929 in DAHR but 12 December 1928 in the Mosaic listing; (1134) the record is credited to both Eddie Condon and His Orchestra and the Chicago Rhythm Kings, the personnel is unverified, and the issue date of the Parlophone is 1944 per Internet Archive but "at the time" per a CODA article; (1135) no composer and no other recording of the title found; (1136) Ted Lewis (5 September 1919) is the earliest issued version found, but a Marion Harris Victor B-23000 exists whose date (11 June 1919, takes destroyed) one search summary gave and another could not confirm, and an Irving Kaufman 1919 first-recording claim from a blog is uncorroborated.

## Per-song findings

### 1130. Green Onions: `documented`
- Composers: Booker T. Jones, Steve Cropper, Lewie Steinberg, Al Jackson Jr. (1962).
- First recording: **Booker T. and the M.G.'s**, 1962-06 (Memphis; Volt then Stax 127; 2:52).
- Dated candidates: 5 (fewer than 8: no swing-band version with a sourced session date was found)

### 1131. Hit the Road Jack: `documented`
- Composers: Percy Mayfield (1961).
- First recording: **Ray Charles**, 1961-06 (ABC-Paramount; issued August 1961; 2:00). Mayfield's 1960 a cappella demo was unissued.
- Dated candidates: 4 (fewer than 8: Wikipedia names few covers; two are snippet-only)

### 1132. I Didn't Like It the First Time: `earliest-known`
- Composers: Bill Gordon and Johnny Gomez (sources disagree; one has Jimmy Gomez).
- First recording: **Julia Lee and Her Boy Friends**, 1947-11 (Wikipedia session list; single issued 1949 on Capitol 15367).
- Dated candidates: 1 (no cover found)

### 1133. Sister Kate (I Wish I Could Shimmy Like My Sister Kate): `earliest-known`
- Composers: Armand J. Piron (1922).
- First recording: **Leona Williams and Her Dixie Band**, 1922-09-18 (DAHR snippet, Columbia 80556). Spanier's Ragtime Band (1939-11-10) is the best-known jazz version, not the first.
- Dated candidates: 8

### 1134. Madame Dynamite: `earliest-known`
- Composers: Alex Hill (1933).
- First recording: **Eddie Condon and His Orchestra**, 1933-10-21 (New York; matrix B14195-A).
- Dated candidates: 1 (fewer than 8: no other version with a date was found)

### 1135. Jump Through the Window: `earliest-known`
- Composers: none credited in sources read.
- First recording: **Roy Eldridge and His Orchestra**, 1943-11-16 (Chicago; Decca C 15096; Brunswick 80117).
- Dated candidates: 1 (fewer than 8: no other version found)

### 1136. Blues My Naughty Sweetie Gives to Me: `earliest-known`
- Composers: Charles R. McCarron, Carey Morgan, Arthur Swanstrom (1919).
- First recording: **Ted Lewis Jazz Band**, 1919-09-05 (Columbia 78624, A2798; DAHR snippet).
- Dated candidates: 7 (fewer than 8: three rows rest on MusicBrainz alone, flagged)

## Pending Spotify match

Only values read in a source are filled; blank = not found. "released YYYY" rows have no session date. Lengths are from the source where given. DAHR dates are from search snippets (pages refused fetching).

### 1130. Green Onions

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Booker T. and the M.G.'s (**first**) | Booker T. Jones organ, Steve Cropper guitar, Lewie Steinberg bass, Al Jackson Jr. drums | 1962-06 | Wikipedia https://en.wikipedia.org/wiki/Green_Onions (Memphis; day not given; album sessions June-August 1962 per https://en.wikipedia.org/wiki/Green_Onions_(album)) | Volt then Stax 127 (45), 1962 | Green Onions | 2:52 | Soul jazz organ blues |
| Henry Mancini |  | released 1963 | Search snippet of a discography listing (session date not found) | Uniquely Mancini, RCA, 1963 | Uniquely Mancini |  | Orchestral pop |
| Harry James | Harry James trumpet | released 1965 | Search snippet (WorldCat and NYPL catalogue records give 1965) | Harry James Plays Green Onions and Other Great Hits, Dot, 1965 | Harry James Plays Green Onions and Other Great Hits |  | Big-band swing |
| Count Basie |  | released 1967 | Cover Me https://www.covermesongs.com/2021/11/five-good-covers-green-onions-booker-t-the-mgs.html (album; year only from a search snippet; DAHR Decca matrices 119508 and L 14620 exist but their dates were not shown) | Basie's in the Bag, 1967 | Basie's in the Bag |  | Big band |
| Dick Hyman |  | released 1969 | Wikipedia https://en.wikipedia.org/wiki/Green_Onions (album year) | The Age of Electronicus, 1969 | The Age of Electronicus |  | Electronic organ |

Dated candidates: 5 (fewer than 8: no swing-band version with a sourced date was found; Machito's Machito Goes Memphis and Milt Buckner were left out as undated)

### 1131. Hit the Road Jack

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Ray Charles (**first**) | Ray Charles vocal and piano, the Raelettes | 1961-06 | Wikipedia https://en.wikipedia.org/wiki/Hit_the_Road_Jack (day not given) | ABC-Paramount (45), Aug 1961 | Ray Charles: Greatest Hits / The Genius Hits the Road (bonus track) | 2:00 | R&B |
| The Stampeders | with Wolfman Jack | released 1975 | Wikipedia https://en.wikipedia.org/wiki/Hit_the_Road_Jack (another source says 1976) | Steamin', 1975 | Steamin' |  | Rock |
| David Fathead Newman |  | 2004-08-14 | Search snippet (Englewood Cliffs, New Jersey; page not read) | I Remember Brother Ray, HighNote, 2005 | I Remember Brother Ray |  | Soul jazz |
| Maceo Parker |  | 2007-02 | Search snippet (page not read; album released 2010) | Roots and Grooves, released 2010 | Roots and Grooves |  | Funk |

Dated candidates: 4 (fewer than 8: no swing-band version with a sourced date was found; the 2004 and 2007 rows are snippets)

### 1132. I Didn't Like It the First Time

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Julia Lee and Her Boy Friends (**first**) | Julia Lee vocal and piano | 1947-11 | Wikipedia https://en.wikipedia.org/wiki/Julia_Lee_(musician) (Capitol session list; earliest known, not confirmed: the single came out in 1949) | Capitol 15367 (78), 1949 (45worlds https://mail.45worlds.com/78rpm/record/15367 gives February 1949) | Julia Lee: Capitol compilations / Party Time | | Kansas City blues novelty |

Dated candidates: 1 (fewer than 8: no cover with a sourced date was found)

### 1133. Sister Kate (I Wish I Could Shimmy Like My Sister Kate)

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Leona Williams and Her Dixie Band (**first**, earliest firmly dated) | Leona Williams vocal | 1922-09-18 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000028323 (snippet; matrix 80556, New York) | Columbia A3713 (78), 1922 | 1920s jazz and blues compilations |  | 1920s hot dance band |
| Mary Straine and Joseph Smith's Jazz Band | Joe Smith cornet, Julian Baugh clarinet | released 1922 | Wikipedia https://en.wikipedia.org/wiki/I_Wish_I_Could_Shimmy_Like_My_Sister_Kate ; 45worlds https://mail.45worlds.com/78rpm/record/14120 (Black Swan, September 1922); session c. June 1922 per one listing at harlem-fuss.com, which calls Black Swan dates dubious | Black Swan (78), 1922 | Black Swan compilations |  | 1920s jazz vocal |
| Ross Gorman and the Virginians |  | 1922-10-02 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/800000847 (snippet; matrix B-26917, New York) | Victor 18965 (78), 1922 | 1920s dance band compilations |  | 1920s dance band |
| The Southland Five |  | 1922-10-23 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000028389 (snippet; matrix 80621) | Columbia (78), 1922 | 1920s jazz compilations |  | 1920s hot jazz |
| Eva Taylor with Clarence Williams | Clarence Williams piano | 1922-11-25 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000203198 (snippet; matrix S-71056, take B) | OKeh 4740 (78), 1922 | Clarence Williams: early recordings |  | Jazz vocal |
| The Georgians |  | 1922-11-29 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000028462 (snippet; matrix 80695, New York) | Columbia (78), 1922 | The Georgians compilations |  | 1920s dance band |
| Earl Hines Orchestra | Earl Hines piano and vocal | 1929-02-15 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/800022674 (snippet; Syncopated Times agrees, Chicago; the Mosaic listing says 1928-12-12) | Victor 22683 (78) | Earl Hines: Classic Sessions 1928-1943 |  | Chicago big band |
| Muggsy Spanier's Ragtime Band | Muggsy Spanier cornet, George Brunis trombone and vocal | 1939-11-10 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200040650 (snippet; matrix BS-043376, New York) | Bluebird B-10506 (78), 1939 | Muggsy Spanier: The Great 16 / Ragtime Band sessions |  | Dixieland revival |

Dated candidates: 8

### 1134. Madame Dynamite

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Eddie Condon and His Orchestra (**first**; also credited as Chicago Rhythm Kings) | Alex Hill piano; one Internet Archive transfer lists Max Kaminsky, Floyd O'Brien, Bud Freeman, Eddie Condon, Pee Wee Russell, Artie Bernstein, Sidney Catlett (unverified) | 1933-10-21 | Internet Archive https://archive.org/details/03ShesFunnyThatWay (Alex Hill collection, New York); MusicBrainz also gives 1933-10-21 (snippet; crowd-edited) | Parlophone R 2938 (78; Internet Archive lists 1944), flip side Tennessee Twilight | Eddie Condon: 1933 / Chicago Style compilations | 2:57 (MusicBrainz) | Chicago-style hot jazz |

Dated candidates: 1 (fewer than 8: no other version with a date was found; Fessor's Big City Band has a record of the title but no date was read)

### 1135. Jump Through the Window

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Roy Eldridge and His Orchestra (**first**) | Roy Eldridge trumpet, Joe Eldridge and Andrew Gardner altos, Tom Archia and Ike Quebec tenors, Rozelle Gayle piano, Ted Sturgis bass, Harold West drums | 1943-11-16 | jazzdisco.org https://www.jazzdisco.org/roy-eldridge/discography/ ; DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000359260 (snippet; Chicago, matrix C 15096) | Brunswick 80117 (78), coupled with The Gasser | Roy Eldridge: Swing Trumpets / 1943-1944 compilations | 2:40 (snippet) | Small-band swing |

Dated candidates: 1 (fewer than 8: no other version found)

### 1136. Blues My Naughty Sweetie Gives to Me

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Ted Lewis Jazz Band (**first**, earliest issued found) | Ted Lewis clarinet | 1919-09-05 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000026401 (snippet; matrix 78624, New York; titled "gave me") | Columbia A2798 (78), 1919 | Ted Lewis: early recordings |  | Early jazz band |
| Esther Walker |  | 1919-09-26 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/700008342 (snippet; Camden, matrix B-23173) | Victor 18619 (78), Dec 1919 | 1919 vocal compilations |  | Vaudeville blues |
| Harry Raderman's Jazz Orchestra |  | 1920-02 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000199508 (snippet; OKeh S-7234; an Edison matrix 7108 is listed as 9 January 1920) | OKeh 4078 (78), 1920 | 1920 jazz compilations |  | Early jazz band |
| Jimmie Noone Apex Club Orchestra | Jimmie Noone clarinet | 1928-08-23 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000236812 (snippet; Chicago, matrix C2260); Syncopated Times agrees | Vocalion 1215 (78); Brunswick 80026 | Jimmie Noone: Apex Club sessions | | Chicago hot jazz |
| Gene Krupa Chicago Jazz Band | Gene Krupa drums | 1950-09-11 | MusicBrainz https://musicbrainz.org/work/3f9edf58-cc31-41ea-b421-f161bbac5635 (crowd-edited, sole source; SecondHandSongs says 1951) |  | Gene Krupa: Chicago Jazz Band compilations |  | Dixieland revival |
| Sidney Bechet and His Hot Six | Sidney Bechet clarinet | 1951-11-05 | MusicBrainz (crowd-edited, sole source; an alternate take is listed) |  | Sidney Bechet: Giant of Jazz / Hot Six sessions |  | New Orleans revival |
| Eddie Condon | Eddie Condon guitar | 1952-01-28 | MusicBrainz (crowd-edited, sole source; title listed as Blues My Naughty Sweetie Gave to Me) |  | Eddie Condon: Columbia and Commodore compilations |  | Chicago-style jazz |

Dated candidates: 7 (fewer than 8: three rows rest on MusicBrainz alone; Wild Bill Davison's 1956 version and Bix Beiderbecke's 1920s versions were not confirmed)

## Spotify matching (2026-12-08)

17 recordings matched; `tracks:verify` reports 0 issues. Every tune has its first recording.

Per tune: Green Onions 2, Hit the Road Jack 4, I Didn't Like It the First Time 1, Sister Kate 4, Madame Dynamite 1, Jump Through the Window 1, Blues My Naughty Sweetie Gives to Me 4.

Left out (fewer is better than wrong):
- Green Onions: Harry James (only a 5:48 track on a 2024 compilation, not clearly the 1965 album); Count Basie, Dick Hyman (no hit).
- Sister Kate: Mary Straine, Ross Gorman, the Southland Five, Eva Taylor (no hit).
- Blues My Naughty Sweetie: Harry Raderman (no hit); Gene Krupa 1950 (only a Lu Watters track came up); Eddie Condon 1952 (the Spotify track is from a 1954 jam-session album, not the 1952 date).

Judgement calls:
- Madame Dynamite: Eddie Condon's 1933 side was first issued in England; one archive dates that issue 1944. Kept as first recording, but whether it was issued at the time is not settled.
- I Didn't Like It the First Time: dated to the November 1947 session; the single came out in 1949.
- Sister Kate, Earl Hines: dated 15 February 1929 (DAHR); a Mosaic listing says 12 December 1928.

## Follow-up research (2026-12-08)

- Madame Dynamite: DAHR shows Brunswick matrix B14195 (21 October 1933) with no 1933–34 issue, and a 45worlds listing dates Parlophone R 2938 to May 1944. It was most likely unissued until 1944. It stays as the only (earliest-known) recording; no other version is known.
