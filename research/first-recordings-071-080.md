# Research notes: first recordings and recording dates (tunes #71–#80)

These notes record how Swingster decides, for each tune in this batch, which recording was the
**first**, and which dated sessions should be matched on Spotify. They were written in November
2026.

> **Status:** Spotify matching was done on 2026-11-10 (after an earlier ~23-hour rate limit); see
> [Spotify matching](#spotify-matching) at the end for what was matched and what was left out.

## Method

**Sources, in order of reliance**

| Source | Used for | Notes |
|---|---|---|
| [JazzStandards.com](https://www.jazzstandards.com/compositions/index.htm) song pages | Song history, origin, "Recommendations for This Tune" | Gives first recordings only for I've Found a New Baby (Blue Five, 1926-01-22). |
| [ClassicJazzStandards.com](https://www.classicjazzstandards.com/songs/songs-alphabetical-order/) (CJS) song pages | Dated recording lists (YYYY.MM.DD) | Pages exist for 9 of the 10 tunes. **No page for I've Found a New Baby** (slugs `i-found-a-new-baby`, `i-ve-found-a-new-baby`, `ive-found-a-new-baby`, `found-a-new-baby` all 404; not in the index). States the first recording outright only for All of Me. |
| Wikipedia song and album articles | First recordings (More Than You Know, Someone to Watch Over Me, September Song), album session dates | |
| [UCSB DAHR](https://adp.library.ucsb.edu/) | 78-rpm session dates and matrices | Seen through search-result snippets; direct page fetches returned HTTP 403. |
| SecondHandSongs | Not used | Behind a bot check. |

**Certainty labels** are as in `first-recordings-001-020.md`: `documented` only when a source says
"first"; otherwise `earliest-known`.

## Per-song findings

### 71. All of Me — `documented`
- **First:** Paul Whiteman and His Orchestra (Mildred Bailey, vocal), **1931-12-01**.
- CJS: Whiteman's orchestra with Mildred Bailey "were the first ones to record". JazzStandards.com
  gives the same date and calls it the first major hit (No. 1 for three weeks, early 1932).
- Next: Ben Selvin 1931-12-18, Louis Armstrong 1932-01-27 (also No. 1).

### 72. More Than You Know — `earliest-known`
- **Earliest:** Helen Morgan, **1929-10-08**, Victor matrix BVE-56712 (Victor 22149), New York,
  nine days before Great Day opened (1929-10-17).
- Sources: Wikipedia song article (gives 1929-10-08, Victor 22149B) and DAHR
  (https://adp.library.ucsb.edu/index.php/matrix/refer/800027649, seen as a search snippet).
- CJS's earliest entry is Ruth Etting, 1929-11-12, and it doesn't list Morgan; Libby Holman
  recorded it in November 1929 (Brunswick 4613). No source calls any of them the first.

### 73. I Got Rhythm — `earliest-known`
- **Earliest:** Fred Rich and His Orchestra (Paul Small, vocal), **1930-10-20**, Columbia matrix
  W150885 (Columbia 2328-D), New York. Source: DAHR
  (https://adp.library.ucsb.edu/index.php/matrix/refer/2000040431, search snippet).
- CJS's earliest entry is Red Nichols (Dick Robertson, vocal), **1930-10-23**, the chart hit (No. 5).
  Luis Russell (1930-10-24, per MusicBrainz) and Ethel Waters (1930-11-18) followed.
- Girl Crazy opened 1930-10-14 (tryout in Philadelphia from 1930-09-29), so a pre-October 20
  record can't be ruled out.

### 74. Just One of Those Things — `earliest-known`
- **Earliest:** Richard Himber and His Orchestra (Stuart Allen, vocal), **1935-10-21** (CJS), nine
  days after Jubilee opened. Charted at No. 10 (JazzStandards.com, CJS). Not called the first.

### 75. Mean to Me — `earliest-known`
- **Earliest:** Annette Hanshaw with the New England Yankee Orchestra, **1929-02-20** (CJS).
- Then Helen Morgan 1929-03-06, Ruth Etting 1929-03-11 (the hit; JazzStandards.com says Etting
  introduced the song), Dorsey Brothers 1929-03-15, Napoleon's Emperors 1929-05-14.
- CJS names Hanshaw among "three big stars" who recorded it, with the earliest date, but doesn't
  say "first".

### 76. September Song — `earliest-known`
- **Earliest:** Walter Huston, Maurice Abravanel orchestra, **1938-11-14**, Brunswick 8272, Columbia
  studio, 1776 Broadway, New York (Wikipedia; CJS gives the same date).
- JazzStandards.com's chart-entry date "January 28, 1938" is impossible (before the October 1938
  opening); it is ignored. Huston re-recorded the song for Decca in 1944 (matrix L 3666, Victor Young
  orchestra), which must not be confused with the 1938 Brunswick.

### 77. Someone to Watch Over Me — `earliest-known`
- **Earliest:** Gertrude Lawrence, with piano, **1926-10-29**, Victor matrix BVE-36654 take 3,
  Camden, NJ, Victor 20331 (coupled with "Do, Do, Do"). Sources: Wikipedia infobox; DAHR
  (https://adp.library.ucsb.edu/index.php/matrix/refer/800010900).
- George Gershwin, piano solo, **1926-11-08**, Columbia matrix W142925 (Columbia 812-D), per DAHR
  (https://adp.library.ucsb.edu/index.php/matrix/refer/2000032683) and CJS. George Olsen
  1926-11-12 (Victor BVE-36924).
- **Conflict:** CJS dates Lawrence's record 1927-10-25. That is probably her later London recording
  (castalbums.org lists a 1927 Original London Cast "Someone to Watch Over Me / Maybe"). Her 1926
  Victor charted in February 1927, so the 1926-10-29 date is used.

### 78. I've Found a New Baby — `earliest-known`
- **Earliest:** Clarence Williams' Blue Five, **1926-01-22**, OKeh 8286 (matrices 73957/73958),
  New York. JazzStandards.com and The Syncopated Times give January 22; DAHR gives only
  "January 1926". The day is kept because no source contradicts it.
- Ted Lewis and His Band followed on 1926-02-11 (Columbia W141673, Chicago; DAHR). Ethel Waters
  also had a 1926 version (Wikipedia; undated).

### 79. Polka Dots and Moonbeams — `earliest-known`
- **Earliest:** Tommy Dorsey and His Orchestra (Frank Sinatra, vocal), **1940-03-04** (CJS).
- JazzStandards.com says it was written for Dorsey's band and was Sinatra's first hit with it
  (No. 18), but neither source uses the word "first" about the recording.

### 80. Easy Living — `earliest-known`
- **Earliest:** Teddy Wilson and His Orchestra (Billie Holiday, vocal), **1937-06-01**, Brunswick
  (CJS; DAHR lists matrix B21218 on that date). One listing gives 1937-06-15 and is the outlier.
- The 1937 film used the song only as an instrumental; no soundtrack issue was found. Frankie
  Newton recorded it on 1937-07-13.

## Pending Spotify match

For each candidate: performer, personnel, session date (source), original release, the album it
most likely appears under on Spotify, and the expected track length. Length guide: 78-era sides
2:30–3:40 (12-inch up to ~4:50); LP-era lengths are from the album listings where known, otherwise
"LP-length" (expect 3–8 min, but the match must be by album, not length). **Match only the
session given; skip anything that can't be pinned down.**

### 71. All of Me (aim for 9–10)
| Key | Performer / personnel | Session | Original release | Likely Spotify album | Length |
|---|---|---|---|---|---|
| first | Paul Whiteman Orch., Mildred Bailey voc | 1931-12-01 (CJS) | Victor 78 | Whiteman or Mildred Bailey 1930s compilations | 2:40–3:30 |
| | Louis Armstrong and His Orch. | 1932-01-27 (CJS) | OKeh 78 | *This Is Jazz Vol. 23: Louis Armstrong Sings*; Columbia/OKeh compilations | 2:40–3:10 |
| | Billie Holiday (Eddie Heywood Orch.) | 1941-03-21 (CJS) | OKeh 78 | *Lady Day: The Complete Billie Holiday on Columbia* | 2:50–3:10 |
| | Count Basie Orch., Lynne Sherman voc | 1941-11-03 (CJS) | OKeh/Columbia 78 | Basie Columbia/OKeh compilations | 2:40–3:20 |
| | Erroll Garner Trio | 1949-03-29 (CJS) | Savoy? 78 | *Erroll Garner 1949* (Classics) | 2:40–3:30 |
| | Sidney Bechet Blue Note Jazzmen | 1953-08-25 (CJS) | Blue Note | *The Fabulous Sidney Bechet* | LP-length |
| | Frank Sinatra, Nelson Riddle Orch. | 1954-04-19 (CJS) | *Swing Easy!* (Capitol) | *Swing Easy!* | ~2:05 |
| | Lester Young–Teddy Wilson Quartet | 1956-01-13 (CJS) | *Pres and Teddy* (Verve) | *Pres and Teddy* | LP-length |
| | Sarah Vaughan | 1957-02-14 (CJS) | Mercury/EmArcy | *Swingin' Easy* | ~2:10 |
| | King Pleasure | 1960-04-14 (CJS) | *Golden Days* (HiFi Jazz) | *Golden Days* | LP-length |
| | Lee Konitz Trio (Sonny Dallas, Elvin Jones) | 1961-08-24 (CJS) | *Motion* (Verve) | *Motion* | LP-length |
| | Ella Fitzgerald, Nelson Riddle Orch. | 1961-11-15 (CJS) | *Ella Swings Brightly with Nelson* (Verve) | same | ~2:15 |
| | Sonny Stitt–Jack McDuff | 1962-02-16 (CJS) | *Stitt Meets Brother Jack* (Prestige) | same | LP-length |
| | Echoes of an Era with Chaka Khan | 1982 (CJS: 1982.??.??) | *Echoes of an Era* (Elektra Musician) | same | LP-length |

### 72. More Than You Know (aim for 8–9)
| Key | Performer / personnel | Session | Original release | Likely Spotify album | Length |
|---|---|---|---|---|---|
| first | Helen Morgan | 1929-10-08 (Wikipedia, DAHR) | Victor 22149 | Helen Morgan compilations | 2:50–3:30 |
| | Ruth Etting | 1929-11-12 (CJS, Wikipedia) | Columbia 2038-D | Etting compilations | 2:50–3:20 |
| | Benny Goodman Trio (Wilson, Krupa) | 1936-04-24 (CJS) | Victor 78 | *The Complete Small Group Recordings* | 2:50–3:20 |
| | Mildred Bailey (Teddy Wilson, Ziggy Elman, …) | 1936-11-09 (CJS) | Vocalion 78 | Bailey compilations | 2:50–3:10 |
| | Billie Holiday with Teddy Wilson Orch. | 1939-01-30 (CJS) | Vocalion/Brunswick 78 | *Lady Day: The Complete Billie Holiday on Columbia* | 3:00–3:20 |
| | Monk–Rollins Quartet (Potter, Taylor) | 1954-10-25 (CJS) | Prestige | *Moving Out* (Sonny Rollins) or *Thelonious Monk and Sonny Rollins* | ~10:00 |
| | Art Tatum, Lionel Hampton, Buddy Rich | 1955-08-01 (CJS) | Clef/Verve | *The Tatum Group Masterpieces, Vol. 3* | LP-length |
| | Blossom Dearie (Ellis, Brown, Jones) | 1956-09-12 (CJS) | *Blossom Dearie* (Verve) | same | LP-length |
| | Shirley Scott Trio | 1960-09-27 (CJS) | *Like Cozy* (Prestige/Moodsville) | same | LP-length |
| | Coleman Hawkins All Stars (Burrell, Carter, …) | 1961-02-28 (CJS) | *The Hawk Relaxes* (Moodsville) | same | LP-length |
| | Sarah Vaughan (Peterson, Pass, Brown, Bellson) | 1978-04-25 (CJS) | *How Long Has This Been Going On?* (Pablo) | same | LP-length |
| | Dexter Gordon Quintet (Griffin, Cables, …) | 1978-09-23, Carnegie Hall (CJS) | Columbia | *Live at Carnegie Hall: Complete* | LP-length |
| | Jane Monheit (Barron, Carter, Pizzarelli) | 2000-01-14 (CJS) | *Never Never Land* (N-Coded) | same | LP-length |
| | Brad Mehldau Trio | 2006-10-11 (CJS) | Nonesuch (*Brad Mehldau Trio Live*?) | check | LP-length |

### 73. I Got Rhythm (aim for 10–12)
| Key | Performer / personnel | Session | Original release | Likely Spotify album | Length |
|---|---|---|---|---|---|
| first | Fred Rich Orch., Paul Small voc | 1930-10-20 (DAHR) | Columbia 2328-D | dance-band compilations | 2:40–3:20 |
| | Red Nichols Orch., Dick Robertson voc | 1930-10-23 (CJS) | Brunswick | Red Nichols compilations | 2:40–3:20 |
| | Ethel Waters, Ben Selvin Orch. | 1930-11-18 (CJS) | Columbia | Waters compilations | 2:50–3:20 |
| | Louis Armstrong Orch. | 1931-11-06 (CJS) | OKeh | Armstrong 1931–32 compilations | 2:40–3:10 |
| | Don Redman Orch. | 1932-06-30 (CJS) | Brunswick | Redman compilations | 2:40–3:20 |
| | Fats Waller and His Rhythm | 1935-12-04 (CJS) | Victor | Waller compilations | 2:40–3:20 |
| | Stéphane Grappelli & His Hot Four | 1935-10 (CJS, day unknown) | Ultraphone | *Swing from Paris* / Hot Club compilations | 2:30–3:10 |
| | Benny Goodman Quartet (Wilson, Hampton, Krupa) | 1938-01-16, Carnegie Hall (CJS) | Columbia (1950) | *The Famous 1938 Carnegie Hall Jazz Concert* | ~6:00–6:30 |
| | Art Tatum Trio (Tiny Grimes, Slam Stewart) | 1944-01-05 (CJS) | Comet/World | Tatum trio compilations | 2:40–3:20 |
| | Don Byas & Slam Stewart | 1945-06-09, Town Hall (CJS) | Commodore | *Town Hall Concert* / Byas compilations | ~4:00–5:00 |
| | King Cole Trio | 1946-04-25 (CJS) | Capitol transcription? | *The Complete Capitol Trio* / *Transcriptions* | 2:30–3:30 |
| | Hampton Hawes Trio | 1955-06-28 (CJS) | *Hampton Hawes Trio, Vol. 1* (Contemporary) | same | LP-length |
| | Chris Connor | 1957-02-01 (CJS) | Atlantic | Connor Atlantic albums | LP-length |
| | Mark Murphy, Ralph Burns Orch. | 1957-04-23 (CJS) | *Meet Mark Murphy* (Decca) | *Crazy Rhythm: His Debut Recordings* | 2:00–3:00 |
| | Ella Fitzgerald, Nelson Riddle Orch. | 1959-01-05 (CJS) | *Ella Fitzgerald Sings the George and Ira Gershwin Songbook* | same | ~2:30–3:00 |
| | Paul Chambers Quintet | 1959-02-02 (CJS) | *Go* (Vee-Jay)? | check | LP-length |
| | Zoot Sims Quintet | 1975-06-06 (CJS) | *Zoot Sims and the Gershwin Brothers* (Pablo) | same | LP-length |

### 74. Just One of Those Things (aim for 9–10)
| Key | Performer / personnel | Session | Original release | Likely Spotify album | Length |
|---|---|---|---|---|---|
| first | Richard Himber Orch., Stuart Allen voc | 1935-10-21 (CJS) | Victor | Himber compilations | 2:40–3:20 |
| | Garland Wilson, piano | 1936-09-07, London (CJS) | | Wilson compilations | 2:30–3:20 |
| | Lena Horne, MGM orch. (George Stoll) | 1941-05-14 (CJS) | *Panama Hattie* soundtrack | soundtrack compilations | 2:00–3:30 |
| | Coleman Hawkins All American Four | 1944-01-31 (CJS) | Keynote | *The Complete Keynote*, Hawkins compilations | 2:40–3:30 |
| | Benny Goodman Sextet (Norvo, Wilson, …) | 1945-05-07 (CJS) | Columbia | Goodman sextet compilations | 2:40–3:20 |
| | Bud Powell, piano | 1951-02 (CJS, day unknown) | Clef/Verve | *The Complete Bud Powell on Verve* / *Jazz Giant* | LP-era |
| | Peggy Lee, Gordon Jenkins Orch. | 1952-04-28 (CJS) | Decca | Lee Decca compilations | 2:30–3:10 |
| | Charlie Parker Quintet | 1954-03-31 (CJS) | Clef | *Charlie Parker Plays Cole Porter* | 2:30–3:00 |
| | Ella Fitzgerald, Buddy Bregman Orch. | 1956-02-07 (CJS) | *Ella Fitzgerald Sings the Cole Porter Songbook* | same | ~2:10–2:30 |
| | Max Roach Quintet (Dorham, Rollins) | 1956-09-17 (CJS) | *Max Roach + 4* (EmArcy) | same | LP-length |
| | Billie Holiday (Edison, Webster, Rowles, …) | 1957-01-04 (CJS) | Verve | *Songs for Distingué Lovers* / *All or Nothing at All* | LP-length |
| | Gil Evans Orch. | 1957-10-10 (CJS) | *Gil Evans & Ten* (Prestige) | same | LP-length |
| | Louis Armstrong & Oscar Peterson | 1957-10-14 (CJS) | Verve | *Louis Armstrong Meets Oscar Peterson* | LP-length |
| | Cannonball Adderley & Milt Jackson | 1958-10-28 (CJS) | *Things Are Getting Better* (Riverside) | same | LP-length |
| | Stan Getz–João Gilberto | 1975-05-21 (CJS) | *The Best of Two Worlds* (Columbia) | same | LP-length |

### 75. Mean to Me (aim for 8–9)
| Key | Performer / personnel | Session | Original release | Likely Spotify album | Length |
|---|---|---|---|---|---|
| first | Annette Hanshaw, New England Yankee Orch. | 1929-02-20 (CJS) | | Hanshaw compilations | 2:40–3:20 |
| | Helen Morgan, Leonard Joy Orch. | 1929-03-06 (CJS) | Victor | Morgan compilations | 2:50–3:20 |
| | Ruth Etting (Dorseys, Venuti, Lang) | 1929-03-11 (CJS) | Columbia | Etting compilations | 2:50–3:20 |
| | Billie Holiday, Teddy Wilson Orch. (Lester Young) | 1937-05-11 (CJS) | Brunswick | *Lady Day: Complete … on Columbia*, Holiday/Young sets | 2:50–3:10 |
| | Sarah Vaughan with Dizzy Gillespie (Parker) | 1945-05-25 (CJS) | Continental | Vaughan/Gillespie 1945 compilations | 2:50–3:20 |
| | Lester Young–Buddy Rich Trio (Nat Cole) | 1946-03/04 (CJS gives 1946.04.??; a German discography gives 1946-03-04) → store `1946` | Clef/Mercury | *The Lester Young Buddy Rich Trio* | ~4:10 |
| | Sarah Vaughan, Jimmy Jones band (Miles Davis) | 1950-05-19 (CJS) | Columbia | *Sarah Vaughan in Hi-Fi* | 2:30–3:00 |
| | Poll Winners (Kessel, Brown, Manne) | 1957-03-18 (CJS) | *The Poll Winners* (Contemporary) | same | LP-length |
| | Curtis Counce Quintet | 1957-09-03 (CJS) | *You Get More Bounce with Curtis Counce!* | same | LP-length |
| | Nat Adderley Quartet (Wes Montgomery) | 1960-01-25 (CJS) | *Work Song* (Riverside) | same | LP-length |
| | Helen Humes (Marty Paich, Webster, Pepper) | 1960-09-06 (CJS) | *Songs I Like to Sing!* (Contemporary) | same | LP-length |
| | Betty Carter, Ray Weiss Orch. | 1960-08-29 (CJS) | *The Modern Sound of Betty Carter* (ABC) | check / *I Can't Help It* | LP-length |
| | Dave Brubeck Quartet | 1994-02-22 (CJS) | Telarc | check | LP-length |

### 76. September Song (aim for 9–10)
| Key | Performer / personnel | Session | Original release | Likely Spotify album | Length |
|---|---|---|---|---|---|
| first | Walter Huston, Maurice Abravanel Orch. | 1938-11-14 (CJS, Wikipedia) | Brunswick 8272 | *Knickerbocker Holiday* / Weill compilations. **Beware the 1944 Decca remake** | 2:40–3:30 |
| | Teddy Wilson Quartet, Sarah Vaughan voc | 1944-11-19 (CJS) | | Vaughan early compilations | 2:40–3:30 |
| | Artie Shaw Orch. (Roy Eldridge, Dodo Marmarosa) | 1945-04-05 (CJS) | Victor | Shaw compilations | 2:50–3:30 |
| | Frank Sinatra, Axel Stordahl | 1946-07-30 (CJS) | Columbia | *The Columbia Years* / *Songs by Sinatra*. **Beware 1962 and 1965 remakes** | 3:00–3:30 |
| | Django Reinhardt, QHCF (Hubert Rostaing) | 1947-07-18 (CJS) | Swing | Django 1947 compilations | 2:30–3:20 |
| | Sidney Bechet Circle Seven (James P. Johnson) | 1949-01-31 (CJS) | Circle | Bechet compilations | 2:50–3:30 |
| | Red Norvo Trio (Farlow, Mingus) | 1950-10-13 (CJS) | Discovery | *Modern Red Norvo* / *The Red Norvo Trio* | 2:40–3:20 |
| | Stan Kenton Orch. | 1951-03-20 (CJS) | Capitol | Kenton compilations | 2:40–3:30 |
| | Sarah Vaughan with Clifford Brown | 1954-12-16 (CJS) | *Sarah Vaughan* (EmArcy) | same | ~5:45 |
| | Art Tatum All Stars (Edison, Hampton, Kessel, Rich) | 1955-09-07 (CJS) | Clef | *The Tatum Group Masterpieces, Vol. 5* | LP-length |
| | Jimmy Smith Trio | 1958-02-26 (CJS) | Blue Note | *Groovin' at Smalls' Paradise* (check) | LP-length |
| | Chet Baker Quartet (Burrell, Chambers, Kay) | 1958-12-30 (CJS) | *Chet* (Riverside) | same | LP-length |
| | Ella Fitzgerald, Paul Smith piano | 1960-04-19 (CJS) | *Hello, Love* / *Let No Man Write My Epitaph* (Verve) | check | LP-length |
| | Art Pepper Quartet (Flanagan, Mitchell, Higgins) | 1979-09-21 (CJS) | *So in Love* / *Straight Life* | check | LP-length |

### 77. Someone to Watch Over Me (aim for 9–10)
| Key | Performer / personnel | Session | Original release | Likely Spotify album | Length |
|---|---|---|---|---|---|
| first | Gertrude Lawrence, piano | 1926-10-29 (Wikipedia, DAHR) | Victor 20331 | Lawrence/Oh, Kay! compilations. **Beware her 1927 London recording** (CJS 1927-10-25) | 2:50–3:30 |
| | George Gershwin, piano solo | 1926-11-08 (DAHR, CJS) | Columbia 812-D | *Gershwin Plays Gershwin* etc. Beware piano rolls | 2:40–3:20 |
| | George Olsen and His Music | 1926-11-12 (CJS) | Victor | Olsen compilations | 2:50–3:20 |
| | Lee Wiley, Fats Waller organ | 1939-11-13 (CJS) | Liberty Music Shop | Wiley *Sings Gershwin* compilations | 2:40–3:20 |
| | Coleman Hawkins Orch. (Howard McGhee) | 1945-03-09 (CJS) | Capitol | Hawkins compilations | 2:40–3:20 |
| | Erroll Garner Trio | 1947-04-29 (CJS) | | Garner compilations | 2:40–3:20 |
| | Ella Fitzgerald, Ellis Larkins | 1950-09-12 (CJS) | *Ella Sings Gershwin* (Decca) | *Pure Ella* | ~3:10 |
| | Chet Baker with strings | 1955-02-28 (CJS) | *Chet Baker & Strings* (Columbia) | same | LP-length |
| | Donald Byrd Quintet | 1955-09-29 (CJS) | Savoy | *Timeless* / *Byrd's Word* | LP-length |
| | Stéphane Grappelli | 1956-02-06 (CJS) | Barclay | *Improvisations* | LP-length |
| | Sarah Vaughan, Hal Mooney | 1957-03-20 (CJS) | *Sings George Gershwin* (Mercury) | same | LP-length |
| | Ella Fitzgerald, Nelson Riddle | 1959-03-26 (CJS) | *Gershwin Songbook* (Verve) | same | LP-length |
| | Blossom Dearie Quartet | 1959-05-22 (CJS) | *My Gentleman Friend* (Verve) | same | LP-length |
| | Roland Kirk Quartet (Hancock, Haynes) | 1962-04-17 (CJS) | *Domino* (Mercury) | same | LP-length |
| | Keith Jarrett, solo | 1998 (CJS; check day) | *The Melody at Night, with You* (ECM) | same | ~5:00 |

### 78. I've Found a New Baby (aim for 8–9)
No CJS page, so each date needs its own source.
| Key | Performer / personnel | Session | Original release | Likely Spotify album | Length |
|---|---|---|---|---|---|
| first | Clarence Williams' Blue Five (Eva Taylor voc on one matrix) | 1926-01-22 (JazzStandards.com; DAHR: Jan 1926) | OKeh 8286 | Clarence Williams compilations | 2:50–3:20 |
| | Ted Lewis and His Band | 1926-02-11, Chicago (DAHR W141673) | Columbia 600-D | Lewis compilations | 2:50–3:20 |
| | Sidney Bechet's New Orleans Feetwarmers | 1932-09-15 (Wikipedia) | Victor | Bechet compilations | 2:50–3:20 |
| | Mills Brothers | 1934-09-14 (DAHR Decca 38638) | Decca 228 | *The 1930s Recordings* | 2:30–3:00 |
| | Benny Goodman Sextet (Christian, Cootie Williams, Basie, Auld, Jo Jones) | 1941-01-15 (DAHR CO29514) | Columbia 36039 | Goodman Sextet/Christian compilations | 2:50–3:20 |
| | Lester Young–Buddy Rich Trio (Nat Cole) | 1946-03/04 (Wikipedia: March–April 1946) → store `1946` | Clef/Mercury | *The Lester Young Buddy Rich Trio*. **Beware the Dexter Gordon bonus track of the same title** | ~3:00–4:00 |
| | Roy Eldridge & Dizzy Gillespie (Peterson, Ellis, Brown, Bellson) | 1954-10-29 (Wikipedia *Roy and Diz*; place disputed) | Clef | *Roy and Diz* | ~9:14 |
| | Sonny Rollins (Kessel, Hawes, Vinnegar, Manne) | 1958-10 (Oct 20–22; Wikipedia) | Contemporary | *Sonny Rollins and the Contemporary Leaders* | ~3:40 (master take, not the 4:25 alternate) |
| | Herb Ellis & Joe Pass | 1974 (Jan 30, Feb 13, 20; jazzdisco Pablo index) | *Two for the Road* (Pablo) | same | LP-length |

### 79. Polka Dots and Moonbeams (aim for 8–9)
| Key | Performer / personnel | Session | Original release | Likely Spotify album | Length |
|---|---|---|---|---|---|
| first | Tommy Dorsey Orch., Frank Sinatra voc | 1940-03-04 (CJS) | Victor | *The Essential Frank Sinatra with the Tommy Dorsey Orchestra* | 2:50–3:20 |
| | Claude Thornhill Orch. (Gil Evans arr.) | 1947-11 (CJS) | Columbia | Thornhill compilations | 2:50–3:20 |
| | Lester Young Quartet (Hank Jones, Brown, Rich) | 1950-03 (CJS; JazzStandards.com says 1949) → store `1950-03` with note, or skip | Clef/Mercury | Lester Young Verve compilations | 2:50–3:30 |
| | Bud Powell Trio | 1953-08-14 (CJS) | Blue Note | *The Amazing Bud Powell, Vol. 2* | ~3:00 |
| | Sarah Vaughan | 1954-04-02 (CJS) | EmArcy | *Swingin' Easy* (check: JazzStandards.com gives 1954 and 1957) | LP-length |
| | Gerry Mulligan Sextet | 1954-12-14 (CJS) | Pacific Jazz? | check | LP-length |
| | Elmo Hope Sextet (Coltrane, Mobley, Byrd) | 1956-05-07 (CJS) | *Informal Jazz* (Prestige) | same / *Two Tenor Winner* | LP-length |
| | Chet Baker Quartet (Haig, Chambers, Philly Joe) | 1958-09 (CJS) | *Chet Baker in New York* (Riverside) | same | LP-length |
| | Wes Montgomery Quartet (Flanagan, Heaths) | 1960-01-26 (CJS) | *The Incredible Jazz Guitar of Wes Montgomery* | same | ~4:30 |
| | Bill Evans Trio (Israels, Motian) | 1962-06-05 (CJS) | *Moon Beams* (Riverside) | same | ~5:00 |
| | Paul Desmond Quartet (Jim Hall) | 1963-06-05 (CJS) | RCA | *Take Ten* (check) | LP-length |
| | Dexter Gordon Quartet (Catherine, NHØP, Higgins) | 1975-09-13 (CJS) | SteepleChase | *Something Different* | LP-length |
| | Cassandra Wilson | 1988-02 (CJS) | *Blue Skies* (JMT) | same | LP-length |

### 80. Easy Living (aim for 8–9)
| Key | Performer / personnel | Session | Original release | Likely Spotify album | Length |
|---|---|---|---|---|---|
| first | Teddy Wilson Orch., Billie Holiday voc (Lester Young, Buck Clayton) | 1937-06-01 (CJS, DAHR) | Brunswick | *Lady Day: Complete … on Columbia*; Holiday/Young sets | 3:00–3:15 |
| | Wardell Gray Quartet (Al Haig) | 1949-11-11 (CJS) | Prestige | *Wardell Gray Memorial, Vol. 1* | 2:50–3:20 |
| | Clifford Brown Sextet (Gryce, Rouse, Lewis, Heath, Blakey) | 1953-08-28 (CJS) | Blue Note | *Memorial Album* / *The Definitive Clifford Brown* | 3:30–4:00 |
| | Stan Getz with Count Basie Orch. | 1954-12-16 (CJS) | | check | |
| | Miles Davis (Woodman, Charles, Mingus, Elvin Jones) | 1955-07-09 (CJS) | *Blue Moods* (Debut) | same | ~4:30–5:00 |
| | Bill Evans Trio (Kotick, Motian) | 1956-09-27 (CJS) | *New Jazz Conceptions* (Riverside) | same | ~3:30–4:00 |
| | Hank Mobley Quintet (Lee Morgan) | 1956-11-05 (CJS) | Blue Note | *Hank Mobley and His All Stars*? check | LP-length |
| | June Christy (Bob Cooper) | 1958-07 (CJS) | Capitol | check | LP-length |
| | Nancy Wilson (Hank Jones, Ron Carter) | 1969 (CJS) | *But Beautiful* (Capitol) | same | LP-length |
| | Dexter Gordon Quartet (Montoliu, NHØP, Higgins) | 1975-09-14 (CJS) | SteepleChase | *Bouncin' with Dex* | LP-length |
| | Sarah Vaughan (Peterson, Pass, Brown, Bellson) | 1978-04-25 (CJS) | *How Long Has This Been Going On?* | same | LP-length |
| | Kurt Elling | 2001-01-29 (CJS) | *Flirting with Twilight* (Blue Note) | same | LP-length |

## Other date decisions (to apply when the recordings are added)

| Recording | Decision | Why |
|---|---|---|
| Lester Young–Buddy Rich Trio, "Mean to Me" / "I've Found a New Baby" | `1946` | CJS gives April 1946 (no day); a German discography (via search) gives 1946-03-04; Wikipedia says March–April 1946. |
| Lester Young, "Polka Dots and Moonbeams" | `1950-03` or leave out | CJS says March 1950; JazzStandards.com says 1949. |
| Gertrude Lawrence, "Someone to Watch Over Me" | `1926-10-29` | CJS's 1927-10-25 looks like her London remake; DAHR and Wikipedia give the 1926 Victor session. |
| Walter Huston, "September Song" | `1938-11-14` | JazzStandards.com's "January 28, 1938" chart date is impossible; the 1944 Decca remake exists. |
| Roy and Diz, "I've Found a New Baby" | `1954-10-29` | Location disputed (New York vs. Los Angeles), so `location` should be left out. |
| Herb Ellis & Joe Pass, *Two for the Road* | `1974` | Three sessions; the track-level day isn't known. |

## Candidates left out

None excluded yet on matching grounds; matching hasn't started. Every exclusion made during the
Spotify pass should be recorded here.


## Spotify matching

Done 2026-11-10 with `npm run tracks:search` (98 candidate queries, one batch) and checked with
`tracks:verify`. A track was kept only when the credited artist, an original-release or
chronological/label album and the length fit the documented session. "Take 1"/"Take 3" in an album's
track title is the same session as the master. The sessions not queried were skipped to save requests
(year-only, or lower priority).

### 71. All of Me (8 matched)
- Matched: Whiteman/Bailey 1931 (*Mildred Bailey Vol. III*, 3:21; first recording); Holiday/Heywood 1941
  (*Lady Day: Complete Columbia*, take 3, 3:57); Garner 1949 (*Complete Savoy Master Takes*, 2:49);
  Bechet 1953 (*The Fabulous Sidney Bechet*, 4:08); Sinatra 1954 (*Swing Easy!*, 2:06); Young/Wilson 1956
  (*Pres and Teddy*, 5:10); Vaughan 1957 (*Swingin' Easy*, 3:18); Stitt/McDuff 1962 (*Stitt Meets Brother Jack*, 4:47).
- Left out: Armstrong 1932 (only 1950s-length or undated compilation tracks, 2:55 on a budget set);
  Basie 1941 (no track that identifies the OKeh session); King Pleasure, Konitz, Ella 1961 and Echoes of an Era (not queried).

### 72. More Than You Know (8 matched)
- Matched: Goodman Trio 1936 (*Complete RCA Victor Small Group Recordings*, 3:13); Holiday 1939 (*Lady Day: Complete
  Columbia*, take 1, 3:05); Rollins/Monk 1954 (*Moving Out*, 10:48); Tatum/Hampton/Rich 1955 (*Group Masterpieces Vol. 3*,
  4:13); Dearie 1956 (*Blossom Dearie*, 3:29); Scott 1960 (*Like Cozy*, 4:07); Hawkins 1961 (*The Hawk Relaxes*, 4:08);
  Vaughan 1978 (*How Long Has This Been Going On?*, 6:41).
- Left out: Helen Morgan 1929 (the first recording) and Ruth Etting 1929: only unspecific budget compilations (2:54-3:06),
  nothing tying a track to the 1929 session. Not queried: Bailey, Dexter Gordon, Monheit, Mehldau.

### 73. I Got Rhythm (8 matched)
- Matched: Fred Rich 1930 (*The Columbia House Bands: Fred Rich Vol. 1*, "I Got Rhythm #1" with Paul Small, 3:12; first recording);
  Nichols 1930 (*Red Nichols 1929-1930*, 2:58); Redman 1932 (*Complete Jazz Series 1931-1933*, track title dated 06-30-32, 3:09);
  Armstrong 1931 (*Stardust*, 3:03); Tatum Trio 1944 (*I Got Rhythm Vol. 3 1935-1944*, 2:15); Hawes 1955 (*Hampton Hawes Trio Vol. 1*,
  3:18); Ella 1959 (*Gershwin Song Book*, 3:10); Sims 1975 (*Zoot Sims and the Gershwin Brothers*, 7:09).
- Left out: Ethel Waters 1930 (undated compilations only), Waller 1935 (no hit), Goodman Quartet 1938 (Carnegie Hall has only a
  medley; the 5:08 studio-style tracks are a different performance), Grappelli, Byas, Cole, Connor, Murphy, Chambers (not queried).

### 74. Just One of Those Things (10 matched)
- Matched: Himber 1935 (*Top 100 Classics: Richard Himber*, 2:49; first recording; budget compilation, length fits and it is
  the only Himber version known); Garland Wilson 1936 (*Complete Jazz Series 1931-1938*, track dated 09-07-36, 3:08); Hawkins 1944
  (*Complete Coleman Hawkins: Essential Keynote Collection 6*, 4:33); Goodman Sextet 1945 (*I Got Rhythm (1945-1946)*, 3:07);
  Parker 1954 (*Charlie Parker Plays Cole Porter*, 2:39); Ella 1956 (*Cole Porter Song Book*, 3:31); Roach 1956 (*Max Roach + 4*, 7:20);
  Holiday 1957 (*Songs for Distingué Lovers*, master take 8, 5:33); Evans 1957 (*Gil Evans & Ten*, 4:23); Adderley/Jackson 1958
  (*Things Are Getting Better*, 6:45).
- Left out: Peggy Lee 1952 (compilations of unclear date/label; she also recorded it for Capitol); Lena Horne, Bud Powell, Armstrong/Peterson,
  Getz/Gilberto (not queried).

### 75. Mean to Me (9 matched)
- Matched: Hanshaw 1929 (*Volume 6 1929*, 3:17; first recording); Holiday 1937 (*Lady Day: Complete Columbia*, take 1, 3:05);
  Vaughan/Gillespie 1945 (*The Early Years 1944-48*, 2:41); Young/Cole/Rich 1946 (*The Lester Young-Buddy Rich Trio*, 4:11, stored as `1946`);
  Vaughan 1950 (*Columbia Jazz Profile*, 2:54); Poll Winners 1957 (6:28); Counce 1957 (*You Get More Bounce*, 4:31);
  Nat Adderley 1960 (*Work Song*, 5:01); Humes 1960 (*Songs I Like to Sing!*, 3:29).
- Left out: Helen Morgan and Ruth Etting 1929 (undated budget/compilation tracks only), Betty Carter and Brubeck (not queried).

### 76. September Song (5 matched)
- Matched: Wilson/Vaughan 1944 (*The Early Years 1944-48*, 3:03); Norvo Trio 1950 (*The Savoy Sessions: The Red Norvo Trio*, 3:33;
  Savoy reissued the Discovery masters); Vaughan/Brown 1954 (*Sarah Vaughan with Clifford Brown*, 5:46); Tatum All Stars 1955
  (*Group Masterpieces Vol. 5*, 7:02); Baker 1958 (*Chet*, 3:05).
- Left out: Walter Huston 1938 (first recording; only budget compilations, can't tell from the 1944 Decca remake), Shaw 1945
  (compilations mix the 1945 Victor and 1950 Gramercy Five versions), Sinatra 1946 (only 1960s remakes found), Django 1947 (3:21 tracks on
  compilations without a session date), Pepper 1979 (no hit); Kenton, Bechet, Jimmy Smith, Ella (not queried).

### 77. Someone to Watch Over Me (7 matched)
- Matched: Lawrence 1926 (*Fascinating Rhythm: The Broadway Gershwin 1919-1933*, "1926 - Remastered 1998", 3:29; first recording);
  Gershwin piano 1926 (*The Historical Gershwin*, 3:09); Olsen 1926 (*Love Songs of 1926*, 2:57); Hawkins 1945 (*Hollywood Stampede*,
  2:50); Ella/Larkins 1950 (*Ella Sings Gershwin*, 3:16); Vaughan 1957 (*Sarah Vaughan Sings George Gershwin*, 4:03);
  Ella/Riddle 1959 (*Gershwin Song Book*, 4:33).
- Left out: Lee Wiley 1939 (the only hit is a 1989 reissue that may be her 1950s Gershwin sessions), Baker 1955 (found only the Pacific Jazz
  album, not the strings session), Byrd 1955 (7:39 compilation track, can't tie to the Savoy session), Kirk 1962 (only breakdown and alternate
  takes found). Not queried: Garner, Grappelli, Dearie, Jarrett.

### 78. I've Found a New Baby (6 matched)
- Matched: Clarence Williams' Blue Five 1926 (*1924-1926*, "II", with Eva Taylor, 2:57; first recording); Bechet 1932 (*The Legendary Sidney
  Bechet*, 3:14); Mills Brothers 1934 (*The Decca Singles Vol. 1: 1934-1937*, 2:53); Young/Cole/Rich 1946 (4:03, stored as `1946`);
  Eldridge/Gillespie 1954 (*Roy and Diz*, 9:17); Rollins 1958 (*Contemporary Leaders*, master take 3:36).
- Left out: Ted Lewis 1926 (only undated compilations), Goodman Sextet 1941 (3:25/3:34/3:02 versions in compilations, can't pin the 1941-01-15
  Columbia take), Ellis/Pass 1974 (track found on *Two for the Road*, but no URL-backed source for the date).

### 79. Polka Dots and Moonbeams (9 matched)
- Matched: Dorsey/Sinatra 1940 (*The Essential Frank Sinatra with the Tommy Dorsey Orchestra*, 3:19; first recording); Thornhill 1947
  (*Claude Thornhill and His Orchestra, 1947*, 2:38); Young 1950 (*Pres*, 3:38; date from CJS, JazzStandards.com says 1949); Powell 1953
  (*The Amazing Bud Powell Vol. 2*, 4:06); Vaughan 1954 (*Swingin' Easy*, 2:36); Hope 1956 (*Informal Jazz*, 8:39); Baker 1958
  (*Chet Baker in New York*, 7:56); Montgomery 1960 (*The Incredible Jazz Guitar*, 4:41); Evans 1962 (*Moon Beams*, 5:01).
- Left out: Dexter Gordon 1975 (only live tracks and a 6:40 compilation track), Mulligan, Desmond, Cassandra Wilson (not queried).

### 80. Easy Living (7 matched)
- Matched: Holiday/Wilson 1937 (*Lady Day: Complete Columbia*, 3:02; first recording); Clifford Brown 1953 (*Memorial Album*, 3:44);
  Miles Davis 1955 (*Blue Moods*, 5:03); Evans 1956 (*New Jazz Conceptions*, 3:50); Nancy Wilson 1969 (*But Beautiful*, 3:07, year only);
  Vaughan 1978 (*How Long Has This Been Going On?*, 4:36); Elling 2001 (*Flirting with Twilight*, 5:22).
- Left out: Wardell Gray 1949 (tracks of 4:22+ don't fit a 1949 78-rpm side), Mobley 1956 (only a ballad medley), Dexter Gordon 1975 (only
  live Keystone Korner tracks), Getz/Basie, June Christy (not queried).

### Other
- No source URLs: the Mills Brothers link is the DAHR date-browse page for the session date, not a fetched page.

## Top-up pass (Nov 2026)

Searches were run once (see `.matching/topup/070-110/search.txt`); no first-recording or citation change in #71-80.

- **#76 September Song (5 -> 8):** added Ella Fitzgerald/Paul Smith (*Let No Man Write My Epitaph* soundtrack album, 3:43; CJS 1960-04-19, Wikipedia gives April 14-19), Stan Kenton (*Retrospective - The Capitol Years*, 3:21; date from CJS only, compilation), Nat King Cole/George Shearing (*Nat King Cole Sings/George Shearing Plays*, 2:59; CJS 1961-12-20, Wikipedia December 19-22). Left out: Sinatra 1946 (only the 1965 remake), Pepper 1979 (no hit), Garner (only the 1940s Savoy master takes, not a 1961 session).
- **#77 Someone to Watch Over Me (7 -> 9):** added Blossom Dearie (*My Gentleman Friend*, 5:57; 1959-05-22, Wikipedia May 21-22) and Keith Jarrett (*The Melody at Night, with You*, 5:00; year 1998, Wikipedia). Left out: Garner and Grappelli (only undated compilations).
- **#78 I've Found a New Baby (6 -> 7):** added Herb Ellis/Joe Pass (*Two for the Road*, 3:58; Wikipedia: sessions Jan 30-Feb 20, 1974, stored as 1974). Left out: Ted Lewis 1926 (no URL for the DAHR date, compilations only), Goodman Sextet 1941 (cannot pin the take), Crosby/Heywood 1945 (no hit).
- **#80 Easy Living (7 -> 9):** added George Benson/Jack McDuff (*The New Boss Guitar of George Benson*, 6:36; 1964-05-01) and June Christy (*June's Got Rhythm*, 4:17; CJS 1958-07, month only). Left out: Lee Morgan (*Expoobident*; Wikipedia says October 14, 1960, CJS October 13), Hartman (album-to-session link unconfirmed).

## Doubts pass (Nov 2026)

- **MusicBrainz audit:** Luis Russell 1930-10-24 (MusicBrainz only, crowd-edited, sole source) is mentioned in these notes but not used in the data. No date in songs-071-080.ts rests on MusicBrainz alone.
