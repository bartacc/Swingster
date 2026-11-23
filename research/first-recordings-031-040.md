# Research notes: first recordings and recording dates (tunes #31–#40)

These notes record how Swingster decides, for each tune in this batch, which recording was the
**first**, and which versions should go into [`src/data/songs-031-040.ts`](../src/data/songs-031-040.ts).
They were written in November 2026.

**Status:** Spotify matching was done on 2026-11-09 (see [Spotify matching](#spotify-matching) at the end).
The candidates it started from are kept under [Pending Spotify match](#pending-spotify-match).

## Method

**Sources, in order of reliance**

| Source | Used for | Notes |
|---|---|---|
| [JazzStandards.com](https://www.jazzstandards.com/compositions/index.htm) song pages | Song history, origin, "Recommendations for This Tune" | Its recommendation years are sometimes reissue or wrong years (see per-song notes). |
| [ClassicJazzStandards.com](https://www.classicjazzstandards.com/songs/songs-alphabetical-order/) (CJS) | Dated recording lists (YYYY.MM.DD) | No page for Lush Life or Night in Tunisia. |
| Wikipedia song and album articles | First recordings, album session dates | |
| [UCSB DAHR](https://adp.library.ucsb.edu/) | 78-rpm matrix dates | The site returns 403 to direct fetches, so DAHR data was read from search-result listings of its matrix pages. |
| [originals.be](https://www.originals.be/) | Its "original version" listing | Secondary; used as supporting evidence only. |
| [patsyclinediscography.com Nat King Cole Capitol sessions](https://patsyclinediscography.com/natkingcole/nat-king-cole-capitol-1948-1952.php) | Nat King Cole's "Lush Life" session | |

SecondHandSongs was not used (bot check).

**Certainty labels and date rules** are the same as in
[first-recordings-001-020.md](first-recordings-001-020.md): `documented` only when a source
explicitly says the recording was first; `earliest-known` otherwise. Dates are session dates;
Spotify release dates are never used.

## Per-song findings

### 31. Sophisticated Lady — `earliest-known` (changed in review: "introduced" is not an explicit first-recording claim)
- **First:** Duke Ellington and His Orchestra, **1933-02-15**, for Columbia.
- JazzStandards.com and Wikipedia both say Ellington's orchestra introduced the tune with a 1933
  record. CJS says he recorded it for Columbia on 1933-02-15 and again on 1933-05-16 (Brunswick
  6600); the May recording is the chart hit (entered 1933-05-27, No. 3).
- Next: Art Tatum solo, 1933-03-21; Don Redman, 1933-04-26; Casa Loma, 1933-06-05 (all CJS).
- JazzStandards.com's recommendation lists the Ellington original as "1934", which conflicts with
  its own text and with CJS; ignored.

### 32. Ain't Misbehavin' — `documented`
- **First:** The Charleston Chasers (Eva Taylor, vocal), **1929-06-28**, Columbia 1891-D, matrix
  W148762.
- [originals.be](https://www.originals.be/en/originals/51) calls it the "oldest recording",
  made a week after the show opened; [SongsWithEarlierHistories](https://www.songswithearlierhistories.com/?p=12841)
  says it was first released by the Charleston Chasers. DAHR gives 6/28/1929.
- **Conflict:** the [Dippermouth blog list](https://dippermouth.blogspot.com/2009/07/80-years-of-aint-misbehavin-1920s.html)
  puts the Charleston Chasers on July 28 and starts with Leo Reisman (1929-07-09, Victor BVE-53498).
  DAHR's matrix date is preferred.
- Other 1929 dates: Jimmie Noone 07-18, Louis Armstrong 07-19 (CJS's chart table says 06.19, a
  typo; its own vocal list and the blog say 07-19), Gene Austin 07-30, Fats Waller solo 08-02.
- Vocalist on Reisman's record: Wikipedia says Lew Conrad, DAHR and 45worlds say Larry Levin.

### 33. Night and Day — `earliest-known`
- **Earliest:** Leo Reisman and His Orchestra with Fred Astaire, **1932-11-22**, Victor 24193,
  a week before Gay Divorce opened. Wikipedia and CJS agree.
- Eddy Duchin followed on 1932-12-07. Astaire's British remake (1933-05-23, Columbia DB 1215) and
  the 1934 film soundtrack are separate recordings; don't confuse them with the Victor side.

### 34. After You've Gone — `earliest-known`, recorded `1918-04`
- **Earliest:** Henry Burr and Albert Campbell, Columbia A2582, matrix 77800. DAHR gives
  1918-04-29; a Steyn Online article gives April 18; CJS gives "1918.04.??". Stored as `1918-04`.
- Marion Harris recorded it on 1918-07-22 for Victor (Wikipedia, CJS) and had the No. 1 hit.

### 35. Laura — `earliest-known`
- **Earliest commercial record:** Woody Herman and His Orchestra, **1945-02-19**, Columbia 36785
  (CJS; 45worlds).
- The film soundtrack (Emil Newman conducting, film released 1944-10-11) is listed as the
  "original" by originals.be, but following the rule used for Stella by Starlight in batch 1 it is
  not counted as a record.
- **Conflict:** JazzStandards.com says Don Byas made "the first recording" in 1945 for American.
  CJS dates Byas's session 1945-09-06, after at least five charting versions (Herman, Jerry Wald,
  Dick Haymes 03-02, Johnnie Johnston 03-06, Freddy Martin), so the claim is not followed.
  Jerry Wald's session is dated only "1945.02" by CJS and could not be ordered against Herman's.

### 36. Lush Life — `documented`
- **First:** Duke Ellington Orchestra with Kay Davis (vocal) and Billy Strayhorn (piano),
  **1948-11-13**, live at Carnegie Hall; issued 1991 on Vintage Jazz Classics.
- JazzStandards.com calls it the first documented performance; Wikipedia says the song was first
  performed in public that night; originals.be lists it as the original recording.
- First studio record: Nat King Cole, **1949-03-29**, WMGM Studios, New York, Capitol session
  #1136, matrix 3751-3, arranged by Pete Rugolo, 3:15; issued on Capitol 57-606 (1950).

### 37. Sweet Lorraine — `earliest-known`
- **Earliest:** The Radiolites, **1928-05-18**, Columbia 1432-D, matrix W146307 (DAHR). Vocal
  credited by DAHR to Nelson Bitterman and by 45worlds to Scrappy Lambert, so no vocalist is stored.
- Then Lou Gold's orchestra (Columbia, 1928-05-28) and a Rudy Vallée Victor test with Cliff
  Burwell at the piano (BVE-Test-152, 1928-06-04), per DAHR listings. JazzStandards.com and CJS
  mention a Vallée "Heigh-Ho Yale Collegians" record but give no date.
- Jimmie Noone's Apex Club Orchestra (Vocalion 1207, matrix C2268): DAHR and CJS say 1928-08-23;
  Syncopated Times and an Organissimo thread say 08-25. Use `1928-08` if this version is added.

### 38. Don't Blame Me — `earliest-known`
- **Earliest:** Guy Lombardo and His Royal Canadians (Carmen Lombardo, vocal), **1933-06-07**,
  Brunswick (CJS). originals.be calls it the oldest recording for Brunswick.
- Then Rudy Vallée (Victor BS-76605, 1933-07-07), Leo Reisman (Victor BS-76619, 1933-07-11) and
  Ethel Waters (1933-07-18). No 1932 recording was found, even though the song was introduced on
  stage in Chicago in 1932.
- JazzStandards.com's "entered the charts July 1932" for Lombardo is inconsistent with its own
  1933 chart year; ignored.

### 39. Cherokee (Indian Love Song) — `earliest-known`
- **Earliest:** Ray Noble and His Orchestra, **1938-10-08**, Brunswick (CJS; 45worlds lists
  Brunswick 8247). originals.be lists Noble's 1938 record as the original (it names HMV, probably
  the British issue).
- Count Basie (two parts, 1939) and Charlie Barnet (1939-07-17, Bluebird, Billy May arrangement)
  followed.

### 40. Night in Tunisia — `documented`
- **First:** Sarah Vaughan, as **"Interlude"**, **1944-12-31**, Continental, with Dizzy Gillespie.
  JazzStandards.com calls it "that first recording"; Wikipedia gives the same date and says it was
  issued in 1946.
- **Caveats:** JazzStandards.com says Charlie Parker was also a sideman; Wikipedia mentions only
  Gillespie, so Parker is not named in the data. Wikipedia also lists a live recording by the
  Gillespie–Pettiford quintet at the Onyx Club in January 1944, but no issue or discography entry
  confirming it was found.
- Origin conflict: JazzStandards.com says Gillespie wrote it in Earl Hines's band; Wikipedia says
  Benny Carter's band. The data avoids naming either.
- Later early versions: Boyd Raeburn with Gillespie (1945-01), Gillespie for Victor (1946-02-22),
  Parker for Dial (1946-03-28).

## Pending Spotify match

These are the candidates the matching started from (matched results are in "Spotify matching" below). "Expected length" is what a matching Spotify track should run;
78-era sides should be about 2:30–3:30. Sources: CJS = the song's CJS page,
`https://www.classicjazzstandards.com/songs/<slug>/`.

### 31. Sophisticated Lady (CJS slug `sophisticated-lady`)

| Performer | Personnel | Session | Source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington and His Orchestra (**first**) | Hardwick, Bigard, Brown, Ellington soloists | 1933-02-15 | CJS | Columbia 78 | Ellington 1933 compilations; must not be the 05-16 Brunswick take | 2:50–3:30 | Early jazz orchestra |
| Duke Ellington and His Famous Orchestra | same band | 1933-05-16 | CJS | Brunswick 6600 | Ken Burns Jazz: Duke Ellington | 2:50–3:30 | Early jazz orchestra |
| Art Tatum | solo piano | 1933-03-21 | CJS | Brunswick 78 | Tatum 1932–34 compilations | 2:50–3:20 | Stride piano |
| Casa Loma Orchestra | Glen Gray | 1933-06-05 | CJS | Brunswick 78 | Casa Loma compilations | 2:50–3:20 | Dance band |
| Coleman Hawkins Quartet | Jean-Paul Mengeon, Pierre Michelot, Kenny Clarke | 1949-12-21 (Paris) | CJS | 78 | Hawkins in Paris compilations | 2:50–3:30 | Swing / bop |
| Thelonious Monk Trio | Oscar Pettiford, Kenny Clarke | 1955-07-21 | CJS; [Wikipedia](https://en.wikipedia.org/wiki/Thelonious_Monk_Plays_Duke_Ellington) | Thelonious Monk Plays Duke Ellington (Riverside) | same | ~4:27 | Bebop piano |
| Rosemary Clooney with Duke Ellington Orchestra | | 1956-01-23 | CJS; [Wikipedia](https://en.wikipedia.org/wiki/Blue_Rose_(album)) | Blue Rose (Columbia) | same | ~2:57 | Vocal jazz |
| Sarah Vaughan | Mundell Lowe, George Duvivier | 1961-07-18 | CJS; [Wikipedia](https://en.wikipedia.org/wiki/After_Hours_(1961_Sarah_Vaughan_album)) | After Hours (Roulette) | same | ~3:52 | Vocal jazz |
| Dexter Gordon Quartet | Junior Mance, Martin Rivera, Oliver Jackson | 1970-06-18 (Montreux) | CJS | The Montreux concert (Prestige) | Dexter Gordon with Junior Mance at Montreux | 6–12 min | Hard bop (live) |
| James Carter Quartet | Craig Taborn, Jaribu Shahid, Tani Tabbal | 1993-04-16 | CJS | JC on the Set (DIW/Columbia) | same | 5–10 min | Contemporary |

### 32. Ain't Misbehavin' (CJS slug `ain-t-misbehavin`)

| Performer | Personnel | Session | Source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Charleston Chasers (**first**) | Eva Taylor, vocal | 1929-06-28 | [DAHR W148762](https://adp.library.ucsb.edu/index.php/matrix/refer/2000038320) | Columbia 1891-D | unlikely on Spotify | 2:50–3:20 | Dance band |
| Leo Reisman and His Orchestra | vocal Lew Conrad or Larry Levin | 1929-07-09 | [DAHR BVE-53498](https://adp.library.ucsb.edu/index.php/matrix/refer/800025349) | Victor 22047 | Reisman compilations | 2:50–3:20 | Dance band |
| Louis Armstrong and His Orchestra | Carroll Dickerson band | 1929-07-19 | CJS | OKeh 8714 | Louis in New York / Hot Fives compilations | 3:10–3:30 | Early jazz |
| Fats Waller | solo piano | 1929-08-02 | CJS | Victor 22092 | Piano Masterworks Vol. 1 | 2:50–3:20 | Stride piano |
| Teddy Wilson Quartet | Harry James, Red Norvo, John Simmons | 1937-08-29 | CJS | Brunswick 78 | Teddy Wilson compilations | 2:40–3:20 | Swing (small group) |
| Sarah Vaughan | Columbia session | 1950-05-18 | CJS | Columbia 78 | Sarah Vaughan in Hi-Fi | 2:40–3:30 | Vocal jazz |
| Art Tatum | solo piano | 1953-12-29 | CJS | Clef (Solo Masterpieces) | The Complete Pablo Solo Masterpieces | 3–5 min | Solo piano |
| Billie Holiday | | 1955-02-14 | CJS | Clef | Music for Torching / Lady Sings the Blues compilations | 3–4 min | Vocal jazz |
| Dave Brubeck Quartet with Jimmy Rushing | Desmond, Wright, Morello | 1960-08-04 | CJS; [Wikipedia](https://en.wikipedia.org/wiki/Brubeck_and_Rushing) | Brubeck & Rushing (Columbia) | same | ~3:25 | Cool jazz / blues vocal |
| Ray Brown | Russ Garcia arrangements, Ray Brown on cello | 1960-08-31 | CJS; [Wikipedia](https://en.wikipedia.org/wiki/Jazz_Cello) | Jazz Cello (Verve) | same | ~5:12 | West Coast |
| McCoy Tyner | solo piano | 2000-06-14 | CJS | Jazz Roots (Telarc) | same | 3–6 min | Contemporary |

### 33. Night and Day (CJS slug `night-and-day`)

| Performer | Personnel | Session | Source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Leo Reisman and His Orchestra (**first**) | Fred Astaire, vocal | 1932-11-22 | CJS; [Wikipedia](https://en.wikipedia.org/wiki/Night_and_Day_(song)) | Victor 24193 | Astaire compilations; must be ~3:25, not the 3:10 UK remake or ~5 min film take | 3:15–3:35 | Dance band |
| Eddy Duchin Orchestra | Lee Sherwood, vocal | 1932-12-07 | CJS | Victor 78 | Duchin compilations | 2:50–3:30 | Dance band |
| Quintette du Hot Club de France | Reinhardt, Grappelli | 1938-01-31 | CJS | 78 | Django compilations | 2:40–3:20 | Gypsy jazz |
| Billie Holiday | Lester Young, Buck Clayton, Basie rhythm | 1939-12-13 | CJS; Wikipedia | Vocalion 78 | Lady Day compilations | 2:50–3:20 | Vocal jazz / swing |
| Frank Sinatra with Axel Stordahl | | 1942-01-19 | CJS | Bluebird 78 | Sinatra 1942 Bluebird compilations | 3:00–3:20 | Vocal pop |
| Coleman Hawkins Quartet | Teddy Wilson, Israel Crosby, Cozy Cole | 1944-02-17 | CJS | 78 | Hawkins 1944 compilations | 2:50–3:30 | Swing |
| Frank Sinatra | Nelson Riddle | 1956-11 (album Nov 15–28) | CJS (1956-11-26); [Wikipedia](https://en.wikipedia.org/wiki/A_Swingin%27_Affair!) | A Swingin' Affair! (Capitol) | same | ~3:58 | Vocal jazz |
| Bill Evans Trio | Sam Jones, Philly Joe Jones | 1958-12-15 | CJS; [Wikipedia](https://en.wikipedia.org/wiki/Everybody_Digs_Bill_Evans) | Everybody Digs Bill Evans (Riverside) | same | ~7:12 | Post-bop piano |
| Anita O'Day | Billy May | 1959-04-09 (album April 2 & 9) | CJS; [Wikipedia](https://en.wikipedia.org/wiki/Anita_O%27Day_Swings_Cole_Porter_with_Billy_May) | Verve | same | ~1:59 | Vocal jazz |
| Stan Getz & Bill Evans | Ron Carter, Elvin Jones | 1964-05-06 (album May 5–6) | CJS; [Wikipedia](https://en.wikipedia.org/wiki/Stan_Getz_%26_Bill_Evans) | Stan Getz & Bill Evans (Verve) | same (master ~6:45, not the alternate) | ~6:45 | Post-bop |
| Joe Henderson | McCoy Tyner, Bob Cranshaw, Elvin Jones | 1964-11-30 | CJS; [Wikipedia](https://en.wikipedia.org/wiki/Inner_Urge_(Joe_Henderson_album)) | Inner Urge (Blue Note) | same | ~7:24 | Hard bop / modal |
| Joe Pass | solo guitar | 1973-08-28 | CJS; [Wikipedia](https://en.wikipedia.org/wiki/Virtuoso_(Joe_Pass_album)) | Virtuoso (Pablo) | same | ~3:32 | Solo guitar |

### 34. After You've Gone (CJS slug `after-you-ve-gone`)

| Performer | Personnel | Session | Source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Henry Burr & Albert Campbell (**first**) | | 1918-04 | [DAHR 77800](https://adp.library.ucsb.edu/index.php/matrix/refer/2000025581) | Columbia A2582 | unlikely on Spotify | 2:50–3:20 | Vocal duet |
| Marion Harris | | 1918-07-22 | [Wikipedia](https://en.wikipedia.org/wiki/After_You%27ve_Gone_(song)); CJS | Victor 18509 | Marion Harris compilations | 2:50–3:20 | Pop / blues vocal |
| Bessie Smith | Fletcher Henderson, piano | 1927-03-02 | CJS | Columbia 78 | The Essential Bessie Smith | 2:50–3:20 | Classic blues |
| Louis Armstrong and His Orchestra | | 1929-11-26 | CJS | OKeh 78 | Louis in New York | 3:00–3:30 | Early jazz |
| Benny Goodman Trio | Teddy Wilson, Gene Krupa | 1935-07-13 | CJS | Victor 78 | The Original Benny Goodman Trio and Quartet Sessions | 2:40–3:10 | Swing (small group) |
| Quintette du Hot Club de France | Reinhardt, Grappelli | 1936-05-04 (CJS; verify against the track title) | CJS | 78 | Django compilations | 2:40–3:20 | Gypsy jazz |
| Gene Krupa Orchestra | Roy Eldridge | 1941-06-05 | CJS | Okeh 78 | Uptown | 2:50–3:30 | Swing |
| Sonny Criss | | 1956-07-31 | CJS | Imperial | Complete Imperial Sessions | 3–5 min | Bebop |
| Dinah Washington | | 1958-01-07 | CJS | Dinah Sings Bessie Smith (EmArcy) | same | 2:30–4:00 | Vocal jazz |
| Shirley Horn | Quincy Jones arrangements | 1963-12-16 | CJS | Shirley Horn with Horns (Mercury) | Loads of Love & Shirley Horn with Horns | 2:30–3:30 | Vocal jazz |
| Nicholas Payton | | 1995-11-28 | CJS | Gumbo Nouveau (Verve) | same | 4–8 min | Contemporary New Orleans |

### 35. Laura (CJS slug `laura`)

| Performer | Personnel | Session | Source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Woody Herman and His Orchestra (**first**) | Woody Herman, vocal | 1945-02-19 | CJS; [45worlds](https://mail.45worlds.com/78rpm/record/36785) | Columbia 36785 | Herman Columbia compilations | 2:50–3:20 | Swing big band |
| Don Byas Quartet | | 1945-09-06 | CJS | American 78 | Don Byas 1945 (Classics) | 2:50–3:20 | Swing tenor |
| Erroll Garner Trio | | 1945-09-25 | CJS | 78 | Garner 1945 compilations | 2:50–3:20 | Piano trio |
| Charlie Parker with Strings | | 1950-07-05 | CJS; [Wikipedia](https://en.wikipedia.org/wiki/Charlie_Parker_with_Strings) | Clef | Charlie Parker with Strings | ~2:57 | Bebop with strings |
| Clifford Brown | Neal Hefti strings | 1955-01-19 | CJS | Clifford Brown with Strings (EmArcy) | same (use a track not already in batch 1) | 3:00–3:30 | Ballad / strings |
| Julie London | Barney Kessel, Ray Leatherwood | 1955-08 (Wikipedia: Aug 8–9; CJS: 1955.07) | [Wikipedia](https://en.wikipedia.org/wiki/Julie_Is_Her_Name) | Julie Is Her Name (Liberty) | same | 2:00–2:40 | Vocal jazz |
| Oscar Peterson Trio | Herb Ellis, Ray Brown | 1955-11-08 | CJS | At Zardi's (issued 1994) | same | 3–6 min | Piano trio (live) |
| Charles Mingus Trio | Hampton Hawes, Dannie Richmond | 1957-07-09 | CJS; [Wikipedia](https://en.wikipedia.org/wiki/Mingus_Three) | Mingus Three (Jubilee) | same | ~6:33 | Hard bop trio |
| Ella Fitzgerald | Nelson Riddle | 1964-10-19 (album Oct 19–21) | CJS; [Wikipedia](https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_the_Johnny_Mercer_Song_Book) | Johnny Mercer Song Book (Verve) | same | ~3:43 | Vocal jazz |
| Ellis & Branford Marsalis | | 1995-09-11 | CJS | Loved Ones (Columbia) | same | 3–6 min | Contemporary |

### 36. Lush Life (no CJS page)

| Performer | Personnel | Session | Source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington Orchestra (**first**) | Kay Davis, vocal; Billy Strayhorn, piano | 1948-11-13 | [JazzStandards.com](https://www.jazzstandards.com/compositions-0/lushlife.htm); [Wikipedia](https://en.wikipedia.org/wiki/Lush_Life_(jazz_song)) | Carnegie Hall, November 13, 1948 (VJC, 1991) | same, if present | 3–5 min | Big band (live) |
| Nat King Cole | Pete Rugolo orchestra | 1949-03-29 | [Cole discography](https://patsyclinediscography.com/natkingcole/nat-king-cole-capitol-1948-1952.php) | Capitol 57-606 | Nat King Cole Capitol compilations | ~3:15 | Vocal pop / jazz |
| John Coltrane | Red Garland, Paul Chambers, Louis Hayes, Donald Byrd | 1958-01-10 | [Wikipedia](https://en.wikipedia.org/wiki/Lush_Life_(John_Coltrane_album)) | Lush Life (Prestige) | same | ~14 min | Hard bop |
| John Coltrane & Johnny Hartman | McCoy Tyner, Jimmy Garrison, Elvin Jones | 1963-03-07 | [Wikipedia](https://en.wikipedia.org/wiki/John_Coltrane_and_Johnny_Hartman) | Impulse! A-40 | same | ~5:29 | Vocal jazz |
| Ella Fitzgerald | | 1957 (album June 25 – Oct 17) | [Wikipedia](https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_the_Duke_Ellington_Song_Book) | Duke Ellington Song Book (Verve) | same | 3–4 min | Vocal jazz |
| Linda Ronstadt | Nelson Riddle | 1984 (album Aug 24 – Oct 5) | [Wikipedia](https://en.wikipedia.org/wiki/Lush_Life_(Linda_Ronstadt_album)) | Lush Life (Asylum) | same | 3–4 min | Vocal pop |
| Joe Henderson | solo tenor on this track | 1991-09 (album Sept 3, 6, 8) | [Wikipedia](https://en.wikipedia.org/wiki/Lush_Life:_The_Music_of_Billy_Strayhorn) | Verve | same | ~5:03 | Post-bop |
| Stan Getz | Chick Corea, Stanley Clarke, Tony Williams | 1972 (day not found) | JazzStandards.com | Captain Marvel (Columbia) | same | 3–6 min | Fusion-era post-bop |

### 37. Sweet Lorraine (CJS slug `sweet-lorraine`)

| Performer | Personnel | Session | Source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| The Radiolites (**first**) | | 1928-05-18 | [DAHR W146307](https://adp.library.ucsb.edu/index.php/matrix/refer/2000036020) | Columbia 1432-D | unlikely on Spotify | 2:50–3:20 | Dance band |
| Jimmie Noone's Apex Club Orchestra | Earl Hines, piano | 1928-08 (23 or 25) | CJS; DAHR C2268 | Vocalion 1207 | Noone / Hines compilations | 2:50–3:20 | Chicago jazz |
| Teddy Wilson Orchestra | | 1935-07-31 | CJS | Brunswick 78 | Teddy Wilson compilations | 2:40–3:20 | Swing |
| Benny Goodman Trio | Teddy Wilson, Gene Krupa | 1938-03-25 | CJS | Victor 78 | Goodman Trio and Quartet compilations | 2:40–3:20 | Swing (small group) |
| Art Tatum | solo | 1940-02-22 | CJS | Decca 78 | Tatum Decca compilations | 2:40–3:20 | Stride piano |
| King Cole Trio | Oscar Moore, Wesley Prince | 1940-12-06 | CJS; Wikipedia | Decca 8520 | Nat King Cole early compilations | 2:40–3:10 | Vocal jazz / piano trio |
| Nat King Cole Trio | | 1956-08-15 | CJS; [Wikipedia](https://en.wikipedia.org/wiki/After_Midnight_(Nat_King_Cole_album)) | After Midnight (Capitol) | same | ~4:33 | Vocal jazz |
| Louis Armstrong & Oscar Peterson | | 1957-10-14 | CJS; [Wikipedia](https://en.wikipedia.org/wiki/Louis_Armstrong_Meets_Oscar_Peterson) | Verve | same | ~5:11 | Vocal jazz |
| Benny Carter & Oscar Peterson | | 1986-11-14 | CJS; [Wikipedia](https://en.wikipedia.org/wiki/Benny_Carter_Meets_Oscar_Peterson) | Pablo | same | ~6:46 | Mainstream |
| Cassandra Wilson | | 1988-02 | CJS; [Wikipedia](https://en.wikipedia.org/wiki/Blue_Skies_(Cassandra_Wilson_album)) | Blue Skies (JMT) | same | ~5:31 | Contemporary vocal |

### 38. Don't Blame Me (CJS slug `don-t-blame-me`)

| Performer | Personnel | Session | Source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Guy Lombardo and His Royal Canadians (**first**) | Carmen Lombardo, vocal | 1933-06-07 | CJS | Brunswick 78 | Lombardo compilations | 2:50–3:20 | Sweet dance band |
| Ethel Waters | Bunny Berigan, Tommy & Jimmy Dorsey | 1933-07-18 | CJS | Brunswick 78 | Ethel Waters compilations | 2:50–3:20 | Vocal |
| Teddy Wilson | solo piano | 1937-11-12 | CJS | Brunswick 78 | Teddy Wilson compilations | 2:40–3:20 | Swing piano |
| Coleman Hawkins Quartet | | 1944-05-29 | CJS | 78 | Hawkins 1944 compilations | 2:50–3:30 | Swing |
| King Cole Trio | | 1944-11-21 | CJS | Capitol 78 | Cole Capitol compilations | 2:40–3:10 | Vocal jazz |
| Sarah Vaughan | | 1947-07-02 | CJS | Musicraft 78 | Vaughan Musicraft compilations | 2:50–3:20 | Vocal jazz |
| Charlie Parker Quintet | Miles Davis, Duke Jordan, Tommy Potter, Max Roach | 1947-11-04 | CJS | Dial 78 | Complete Dial Sessions Master Takes | 2:50–3:30 | Bebop |
| Jackie McLean | (not checked) | 1960-04-17 | CJS; [Wikipedia](https://en.wikipedia.org/wiki/Capuchin_Swing) | Capuchin Swing (Blue Note) | same | ~4:24 | Hard bop |
| Thelonious Monk | solo piano | 1963-02-27 | CJS; [Wikipedia](https://en.wikipedia.org/wiki/Criss-Cross_(album)) | Criss-Cross (Columbia) | same (not the 7:04 retake) | 3–5 min | Bebop piano |
| Joe Lovano Quartet | | 2003-06-11 | CJS | | Lovano 2003 album | 4–8 min | Contemporary |

Personnel in these tables beyond what the cited source states should be re-checked before it goes into the data file.

### 39. Cherokee (CJS slug `cherokee-indian-love-song`)

| Performer | Personnel | Session | Source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Ray Noble and His Orchestra (**first**) | | 1938-10-08 | CJS | Brunswick 8247 | Ray Noble compilations | 2:50–3:20 | Dance band |
| Charlie Barnet and His Orchestra | Billy May arrangement | 1939-07-17 | CJS | Bluebird 78 | Cherokee (ASV) or Barnet compilations; not the 1958 Everest stereo remake | 2:50–3:20 | Swing |
| Bud Powell Trio | Ray Brown, Max Roach | 1949-02 (Wikipedia: Feb 23, 1949) | CJS; [Wikipedia](https://en.wikipedia.org/wiki/Jazz_Giant) | Jazz Giant (Norgran) | same | ~3:39 | Bebop piano |
| Clifford Brown–Max Roach Quintet | Harold Land, Richie Powell, George Morrow | 1955-02-25 (album Feb 23–25) | CJS; [Wikipedia](https://en.wikipedia.org/wiki/Study_in_Brown) | Study in Brown (EmArcy) | same | ~5:44 | Hard bop |
| Lionel Hampton & Stan Getz | | 1955-08-01 | CJS | Hamp and Getz (Norgran) | same | 5–9 min | Swing meets cool |
| Sarah Vaughan | | 1955-10-26 | CJS | Mercury | Verve Jazz Masters 18 or Vaughan Mercury compilations | 2:30–3:30 | Vocal jazz |
| Jimmy Smith | | 1957-02-13 (album Feb 11–13) | CJS; [Wikipedia](https://en.wikipedia.org/wiki/The_Sounds_of_Jimmy_Smith) | The Sounds of Jimmy Smith (Blue Note) | same | ~8:12 | Soul jazz / organ |
| Dakota Staton | | 1958-02-05 | CJS | Capitol | Staton Capitol album | 2:30–3:30 | Vocal jazz |
| Joe Pass | solo guitar | 1973-08-28 | CJS; [Wikipedia](https://en.wikipedia.org/wiki/Virtuoso_(Joe_Pass_album)) | Virtuoso (Pablo) | same | ~3:37 | Solo guitar |
| Wynton Marsalis Quartet | | 1986-05-29 | CJS | Standard Time Vol. 1 (Columbia) | same | 4–7 min | Neo-bop |

### 40. Night in Tunisia (no CJS page)

| Performer | Personnel | Session | Source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Sarah Vaughan, "Interlude" (**first**) | Dizzy Gillespie | 1944-12-31 | [JazzStandards.com](https://www.jazzstandards.com/compositions-0/nightintunisia.htm); [Wikipedia](https://en.wikipedia.org/wiki/A_Night_in_Tunisia) | Continental 78 (1946) | Vaughan 1944–46 compilations, track titled "Interlude" | 2:50–3:20 | Bebop vocal |
| Dizzy Gillespie Sextet | Don Byas, Milt Jackson, Al Haig, Ray Brown | 1946-02-22 | [Wikipedia](https://en.wikipedia.org/wiki/A_Night_in_Tunisia) | Victor 78 | Gillespie Victor compilations | 2:50–3:20 | Bebop |
| Charlie Parker Septet | Miles Davis (Wikipedia) | 1946-03-28 | [Wikipedia](https://en.wikipedia.org/wiki/A_Night_in_Tunisia) | Dial 1002 | Complete Dial Sessions Master Takes | 3:00–3:20 | Bebop |
| Bud Powell's Modernists/Trio | Curly Russell, Max Roach | 1951-05-01 | [Wikipedia](https://en.wikipedia.org/wiki/The_Amazing_Bud_Powell) | Blue Note 1576 | The Amazing Bud Powell Vol. 1 | ~4:12 | Bebop piano |
| The Quintet | Parker, Gillespie, Powell, Mingus, Roach | 1953-05-15 | [Wikipedia](https://en.wikipedia.org/wiki/Jazz_at_Massey_Hall) | Jazz at Massey Hall (Debut) | same | ~7:34 | Bebop (live) |
| Sonny Rollins Trio | Wilbur Ware, Elvin Jones | 1957-11-03 | [Wikipedia](https://en.wikipedia.org/wiki/A_Night_at_the_%22Village_Vanguard%22) | A Night at the Village Vanguard (Blue Note) | same (several takes; afternoon vs evening) | 6–9 min | Hard bop (live) |
| Lambert, Hendricks & Ross | | 1959 (day not found) | [Wikipedia](https://en.wikipedia.org/wiki/The_Hottest_New_Group_in_Jazz) | The Hottest New Group in Jazz (Columbia) | same | ~2:45 | Vocalese |
| Art Blakey & the Jazz Messengers | Lee Morgan, Wayne Shorter, Bobby Timmons, Jymie Merritt | 1960-08 (album Aug 7 & 14) | [Wikipedia](https://en.wikipedia.org/wiki/A_Night_in_Tunisia_(1961_album)) | A Night in Tunisia (Blue Note) | same | ~11:16 | Hard bop |
| Ella Fitzgerald | | 1961 (album Jan 23, June 22–23) | [Wikipedia](https://en.wikipedia.org/wiki/Clap_Hands,_Here_Comes_Charlie!) | Clap Hands, Here Comes Charlie! (Verve) | same | ~4:06 | Vocal jazz |
| Dexter Gordon | Bud Powell, Pierre Michelot, Kenny Clarke | 1963-05-23 | [Wikipedia](https://en.wikipedia.org/wiki/Our_Man_in_Paris) | Our Man in Paris (Blue Note) | same | ~8:15 | Hard bop |
| Art Pepper | George Cables, Charlie Haden, Billy Higgins | 1977-07-29 | [Wikipedia](https://en.wikipedia.org/wiki/Friday_Night_at_the_Village_Vanguard) | Friday Night at the Village Vanguard (Contemporary; track is a CD bonus) | same | ~5:45 | Post-bop (live) |

## Candidates left out

- Charlie Parker's 1942 "Cherokee" (Early Bird): an informal recording with no firm date.
- Dinah Washington, "Ain't Misbehavin'" (1947-11-13) and the Count Basie 1969 version: lower
  priority; add only if the set is short.
- Kenny Garrett, "Night and Day" (Trilogy, 1995): CJS has no day; add only with a dated source.

## Spotify matching

Done 2026-11-09 with `npm run -s tracks:search` (one batch call of 105 queries plus one retry call of 7).
The candidate tables' personnel and album columns were partly from general knowledge, so personnel in the data
file come only from CJS or the Wikipedia album article, and several table entries were corrected: the Art Pepper
Vanguard band was Cables/Mraz/Jones (not Haden/Higgins), Hampton and Getz had Levy/Vinnegar/Manne, and the
Sonny Rollins track used here is the evening set (Ware/Jones). `tracks:verify` could not be run (RATE LIMITED
at the start), so it is still to do. Lengths below are Spotify's.

### 31. Sophisticated Lady
- Matched: Casa Loma Orchestra 1933-06-05 (*Casa Loma Orchestra 1933-37*, 3:27); Art Tatum 1933-03-21 (*Piano Starts Here*, 3:15); Monk Trio 1955-07-21 (*Plays Duke Ellington*, 4:27); Clooney with Ellington 1956-01-23 (*Blue Rose*, 2:56); Sarah Vaughan 1961-07-18 (*After Hours*, 3:52); Dexter Gordon 1970-06-18 (*At Montreux With Junior Mance*, 7:54).
- Left out: both Ellington 1933 versions (the only hit, 3:16 on *Hold That Tiger!*, cannot be told apart from the May Brunswick take, so the Feb 15 first recording is not claimed); Hawkins 1949 (compilations only, no date); James Carter (not on Spotify under that title).

### 32. Ain't Misbehavin'
- Matched: Charleston Chasers 1929-06-28 (**first**, *1929-1930*, 3:08); Teddy Wilson Quartet 1937-08-29 (*Complete Jazz Series 1937*, track titled 08-29-37, 3:03); Sarah Vaughan 1950-05-18 (*In Hi-Fi*, 3:05); Art Tatum 1953-12-29 (*Solo Masterpieces Vol. 6*, 2:35); Billie Holiday 1955-02-14 (*Complete Jazz Series 1954-1955*, track titled 2-14-55, 4:41); Brubeck/Rushing 1960 (*Brubeck And Rushing*, 3:22); Ray Brown 1960-08-31 (*Jazz Cello*, 5:10); McCoy Tyner 2000-06-14 (*Jazz Roots*, 3:38).
- Left out: Reisman and Armstrong 1929 (only undated compilations); Waller 1929 (the 3:58 and 3:57 hits look like later remakes, the 2:59 single has unknown provenance).

### 33. Night and Day
- Matched: Quintette du Hot Club de France 1938-01-31 (*Django Reinhardt 1938-1939*, 2:44); Sinatra 1956-11 (*A Swingin' Affair!*, 4:00); Bill Evans Trio 1958-12-15 (*Everybody Digs Bill Evans*, 7:19, mono mix); Anita O'Day 1959-04 (*Swings Cole Porter With Billy May*, 2:02); Getz and Evans 1964-05-06 (*Stan Getz & Bill Evans*, 6:45 master); Joe Henderson 1964-11-30 (*Inner Urge*, 7:25); Joe Pass 1973-08-28 (*Virtuoso*, 3:31).
- Left out: Reisman/Astaire first recording (only a 0:42 snippet; Astaire hits are later or UK remakes); Duchin (compilation spanning 1932-42, no date); Holiday 1939 (only Take 1 on a complete set); Sinatra 1942, Hawkins 1944 (no match).

### 34. After You've Gone
- Matched: Bessie Smith 1927-03-02 (*The Essential Bessie Smith*, 2:55); Roy Eldridge with Krupa 1941-06-05 (*Uptown*, 2:35); Sonny Criss 1956-07-31 (*Go Man!*, 3:41); Dinah Washington 1958-01-07 (*Dinah Sings Bessie Smith*, 3:38); Nicholas Payton 1995-11-28 (*Gumbo Nouveau*, 6:31).
- Left out: Burr and Campbell first recording (3:04 on a budget "Essential Collection (1918)" of unknown label, so not claimed); Marion Harris (undated budget compilations); Armstrong 1929, Goodman Trio 1935 (only a Take 1), Django 1936 (no dated track); Shirley Horn 1963 (Spotify shows the album released 1963-04-07, before the 1963-12-16 session, so the date could not be reconciled).

### 35. Laura
- Matched: Don Byas Quartet 1945-09-06 (*Complete Jazz Series 1945 Vol. 1*, track titled 09-06-45, 2:50); Charlie Parker with Strings 1950-07-05 (*Complete Master Takes*, 2:57); Clifford Brown with Strings 1955-01-19 (3:25); Julie London 1955-08 (*Julie Is Her Name*, 1:44); Oscar Peterson Trio 1955-11-08 (*At Zardi's*, 6:37); Mingus Trio 1957-07-09 (*Mingus Three*, 6:33); Ella Fitzgerald 1964-10-19 (*Mercer Song Book*, 3:43); Ellis and Branford Marsalis 1995-09-11 (*Loved Ones*, 6:19).
- Left out: Woody Herman first recording (no hit); Erroll Garner 1945 (no hit).

### 36. Lush Life
- Matched: Nat King Cole 1949-03-29 (*Complete Capitol Recordings of the Nat King Cole Trio*, 3:18; slightly longer than the 3:15 in the discography, the 1961 remake at 3:46 was rejected); Coltrane 1958-01-10 (*Lush Life*, 13:57); Ella Fitzgerald 1957 (*Duke Ellington Song Book*, 3:40); Coltrane and Hartman 1963-03-07 (*John Coltrane and Johnny Hartman*, 5:30); Linda Ronstadt 1984 (*Lush Life*, 3:55); Joe Henderson 1991-09 (*Lush Life: The Music of Billy Strayhorn*, 4:56).
- Left out: Ellington/Davis/Strayhorn Carnegie Hall 1948 first recording (not found on Spotify; the 3:41 and 7:23 hits are other recordings); Stan Getz 1972 (no matching track).

### 37. Sweet Lorraine
- Matched: The Radiolites 1928-05-18 (**first**, *Columbia Recordings of 1928*, 3:10); Teddy Wilson Orchestra 1935-07-31 (*Complete Jazz Series 1934-1935*, track titled 07-31-35, 3:10); Nat King Cole 1956-08-15 (*After Midnight*, 4:36); Armstrong and Peterson 1957-10-14 (3:11 on the remastered album); Benny Carter and Peterson 1986-11-14 (6:46).
- Left out: Noone 1928 (several overlapping Part 1/Part 2 and "Version" tracks, no way to tell which is Vocalion 1207); Goodman Trio 1938 (undated, 3:46); Tatum 1940 (the hit is from the private *God Is in the House* recordings, not Decca); King Cole Trio 1940, Cassandra Wilson 1988 (no hit).

### 38. Don't Blame Me
- Matched: Guy Lombardo 1933-06-07 (**first**, *Hits Collection Vol. 1 1927-37*, 3:16; doubtful provenance, chosen over a 3:15 "Sweet Big Band" album); Ethel Waters 1933-07-18 (*The First Torch Singers Vol. 2*, 3:14); Teddy Wilson 1937-11-12 (track titled 11-12-37, 3:03); Charlie Parker 1947-11-04 (*Complete Savoy & Dial Master Takes*, 2:46); Joe Lovano 2003-06-11 (*I'm All For You*, 7:51).
- Left out: Hawkins 1944 (4:51, above the 78-era limit); Sarah Vaughan 1947 (undated compilations); Jackie McLean (Wikipedia says McLean does not play on the track); Monk 1963 (the LP track is the 7:04 retake and it is unclear whether it is the dated solo take); King Cole 1944.

### 39. Cherokee
- Matched: Charlie Barnet 1939-07-17 (*Complete Jazz Series 1939*, track titled 07-17-39, 3:22); Bud Powell Trio 1949-02-23 (*Jazz Giant*, 3:37); Hampton and Getz 1955-08-01 (*Hamp & Getz*, 9:16); Brown-Roach 1955-02-25 (*Study in Brown*, 5:44); Jimmy Smith 1957-02-13 (*The Sounds of Jimmy Smith* CD bonus track, 8:12); Joe Pass 1973-08-28 (*Virtuoso*, 3:36); Wynton Marsalis 1986-05-29 (*Standard Time Vol. 1*, 2:20).
- Left out: Ray Noble first recording (only compilations without a date); Sarah Vaughan 1955, Dakota Staton 1958 (no match).

### 40. Night in Tunisia
- Matched: Sarah Vaughan "Interlude" 1944-12-31 (**first**, *Interlude 1944-1947*, 2:33); Parker Septet 1946-03-28 (*Complete Savoy & Dial Master Takes*, 3:03); Bud Powell 1951-05-01 (*The Amazing Bud Powell*, 4:15); Massey Hall 1953-05-15 (7:34); Sonny Rollins 1957-11-03 (evening set, 8:53); Art Blakey 1960-08 (11:16); Ella Fitzgerald 1961-06 (4:10); Dexter Gordon 1963-05-23 (*Our Man in Paris*, 8:15).
- Left out: Gillespie 1946 (only later recordings found); Lambert, Hendricks and Ross (the track is a disc-two rarity with no dates); Art Pepper (Spotify labels the track July 28, 1977 and 5:57, Wikipedia says July 29 and 5:45).

## Top-up pass (Nov 2026)

### 36. Lush Life — first recording changed
- The first recording is now Nat King Cole (Capitol, WMGM Studios, New York, 1949-03-29, matrix 3751-3;
  first 78 issue Capitol 606, 1950; source patsyclinediscography.com, Wikipedia says 1949). Ellington's
  Carnegie Hall performance of 1948-11-13 was first issued in 1991 and so does not count; it is an ordinary
  candidate (not on Spotify in the first pass).

### Phase 2 (Spotify)
Added tracks (Spotify album, length, date source):
- #31: Billy Eckstine 1947-04-21 (*Complete Jazz Series 1947*, 2:55, title carries 04-21-47; CJS). Left out: Ella
  Fitzgerald (the Song Book article gives only 1957 album dates, nothing ties the track to CJS's 1956-09-04); Mingus
  (Cornell/Bremen/Paris tracks are other concerts, not CJS's 1964-04-28); Garner 1951 and Boswell Sisters 1933 (no
  dated track).
- #33: Art Tatum/Ben Webster 1956-09-11 (*The Tatum Group Masterpieces, Vol. 8*, 5:26; Wikipedia album article, CJS).
  Left out: Peterson, Norvo, Sims, Hawkins (only one version needed).
- #34: Armstrong 1929-11-26 (*Vol. V: Louis in New York*, vocal, 3:21; doubtful, the album also has a non-vocal take);
  Venuti-Lang 1931-10-22 (*Complete Jazz Series 1930-1933*, 2:58, date in title); Stuff Smith 1936-03-13 (*Complete Jazz
  Series 1936-1939*, 3:12, date in title). Left out: Hampton 1937 (CJS lists a chart date), Dodds, JATP 1946.
- #36: Phineas Newborn 1961 (*A World of Piano!*, 6:42; album recorded Oct 16 and Nov 21, 1961, year only). Left out:
  Ellington Carnegie 1948 (only unrelated 3:41 and 7:23 tracks), Chris Connor 1953 (several versions of the song, none
  tied to a date). The tune stays at 7.
- #37: Bechet-Spanier Big Four 1940-03-28 (*Spreadin' Joy*, 4:19; the date is in an Early Jazz Society article and CJS);
  Wardell Gray 1949-11-11 (*Memorial, Vol. 1*, 4:05; Wikipedia album article); Kenny Barron 1991-01-17 (*Lemuria-Seascape*,
  7:19). Left out: Red Allen 1957 and Jo Jones 1958 (not tied to the session), Goodman Trio 1938 (undated).
- #38: J.J. Johnson 1949-05-11 (*Complete Jazz Series 1946-1949*, 2:49, date in title). Left out: Jamal 1955 (the *Chamber
  Music of the New Jazz* article does not list the tune), Cole 1944 (a discography dates it 1945-05-19, not CJS's 1944-11-21),
  Jacquet 1946 (only later compilations), Ben Webster 1943, Tristano 1947 (no hit). The tune stays at 6.
- #39: Earl Bostic 1952-12-17 (*Classics 1952-1953*, 3:02, date in title). Left out: Byas, Griffin (not tied to a session).
