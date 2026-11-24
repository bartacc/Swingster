# Research notes: first recordings and recording dates (#131–#140)

These notes record how Swingster decides, for each tune in this batch, which recording was the
**first**, and how the recording dates in [`src/data/songs-131-140.ts`](../src/data/songs-131-140.ts)
were chosen. Written in November 2026.

**Status:** Spotify matching was done on 2026-11-11 (see [Spotify matching](#spotify-matching) at the end).
Every tune has verified `recordings` entries; the researched candidates are still listed under
[Pending Spotify match](#pending-spotify-match) below for reference.

## Method

**Sources, in order of reliance**

| Source | Used for | Notes |
|---|---|---|
| JazzStandards.com song pages (local text dumps of `compositions-1/…`) | Song history, origin, recommendations | Often names the introducer or first hit; dates are usually album years. |
| [ClassicJazzStandards.com](https://www.classicjazzstandards.com/songs/songs-alphabetical-order/) (CJS) | Dated recording lists (YYYY.MM.DD) | Main source for session dates. No page for Days of Wine and Roses, I Remember Clifford or In a Mellotone. |
| Wikipedia song and album articles | First recordings (Solitude, When I Fall in Love, I Remember Clifford, In a Mellotone); album session dates | |
| [UCSB DAHR](https://adp.library.ucsb.edu/) | 78-rpm matrix dates (via search-result snippets) | Revelers, Ethel Waters, Shilkret, Ellington (×2), Whiteman. |
| [jazzdisco.org](https://www.jazzdisco.org/) | Donald Byrd discography (Jazz Lab session) | |
| SecondHandSongs | Not used | Behind a bot check. |

**Certainty labels:** `documented` = a source explicitly says this was the first recording;
`earliest-known` = the earliest dated recording found.

**Rules:** session dates only, never release dates; when sources disagree on the day, the date is
shortened to what they agree on; stage/film premieres don't count as recordings. Expected lengths
for 78-rpm sides are 2:20–3:40; LP lengths come from the Wikipedia album article where given,
otherwise they are estimates.

**Summary:** 3 `documented` (Solitude, I Remember Clifford, In a Mellotone), 7 `earliest-known`,
0 `null`.

## Per-song findings

### 131. Time After Time — `earliest-known`
- **Earliest:** Frank Sinatra with Axel Stordahl's orchestra, **1946-10**, Columbia, Hollywood.
- CJS (and MusicBrainz metadata seen in search results) give 1946-10-24; JazzStandards.com says
  1946-10-26. Only the month is used.
- Wikipedia's song article says "The first recording was on November 19, 1946" (Sarah Vaughan,
  Musicraft), which conflicts with both Sinatra dates. Sinatra's is earlier, so it is the earliest
  known, but no source we trust explicitly calls it first.
- CJS lists a Miles Davis 1984-01-26 "Time After Time". That is Cyndi Lauper's 1984 song, not this
  one, so it is **excluded**.
- JazzStandards.com dates the J.J. Johnson version to 1955 in one place and 1954 in another; CJS
  gives 1954-09-24.

### 132. Softly As in a Morning Sunrise — `earliest-known`
- **Earliest:** Nat Shilkret and the Victor Orchestra, Franklyn Baur (vocal), **1928-10-18**, New
  York, Victor matrix BVE-47767, Victor 21775 ([DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/800021611); CJS agrees).
- Wikipedia: "made the first hit recording in 1928", which is not a first-recording claim.
- JazzStandards.com's "Nat Shilkret (as The Troubadors)" mixes in the group on the other side of
  the same disc ("One Kiss").
- Introducer: JazzStandards.com and CJS say Robert Halliday; Wikipedia says the song belongs to
  Philippe, the hero's friend. The `origin` field names neither.

### 133. But Beautiful — `earliest-known` (date partly confirmed)
- **Earliest:** Eddie "Lockjaw" Davis with Al Haig, Gene Ramey, Denzil Best, **1947-04-12** (CJS).
- JazzStandards.com: Davis "was the first jazz player to record this tune in 1947." No second
  source gives the day: a compilation lists the track as "c. 1947", and a lead-sheet site mentions
  a Davis–Denzil Best quartet session on 1947-08-12 without naming titles. **Worth a second look**;
  either way Davis is still ahead of Sinatra (1947-08-17).
- Earliest vocal: Frank Sinatra, Axel Stordahl, **1947-08-17** (CJS). Wikipedia names Tex Beneke
  (Garry Stevens, vocal) as a 1947 recording, undated.

### 134. Dinah — `earliest-known`
- **Earliest:** The Revelers, **1925-09-04**, Camden, NJ, Victor BVE-33252 take 5 → Victor 19796
  (Dec. 1925) ([DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/800007520); CJS agrees).
  Victor ledgers list takes 1–5 under "Shannon Quartet"; a remake (take 9, 1926-01-13) was issued
  on HMV B-2182.
- Ethel Waters: Columbia W141164-2 → Columbia 487-D, **1925-10-20** per DAHR and CJS,
  **1925-10-10** per Wikipedia. The candidate table uses 1925-10.
- Wikipedia lists the Savoy Orpheans (London), 1925-10-30, as "an early instrumental version".
- Kid Boots opened in 1923; the song was added during its run. It was not a recording.

### 135. Days of Wine and Roses — `earliest-known` (year only)
- **Earliest:** Henry Mancini and His Orchestra and Chorus, **1962**, RCA Victor 47-8120 (single
  with "Seventy-Six Trombones", issued 1962 per search results / Discogs mirror). No session date
  was found. The *Our Man in Hollywood* LP says "Recorded 1963", yet a Billboard review of
  1963-01-05 means it was out by then. The film soundtrack recording (first issued 2013) is undated.
- Andy Williams: Columbia 42674 (B-side of "Can't Get Used to Losing You"), released March 1963;
  session not confirmed (one database entry says 1963-01-16).
- Perry Como: **1963-03-19** (Wikipedia).
- Wikipedia's "Billy Eckstine in 1961" must be a mistake for a song written in 1962.
- No CJS page.

### 136. Solitude — `documented`
- **First:** Duke Ellington and His Orchestra, **1934-01-10**, Chicago, Victor BS-80149 → Victor
  24755 ([DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/200015330)).
- Wikipedia ("(In My) Solitude"): "The first recording of the song was by Ellington on January 10,
  1934." CJS says the same.
- JazzStandards.com says January 1934 but later in the same page says the first-recording session
  was held on December 9–10, 1934. That is wrong (the September 1934 Brunswick remake came before it).
- Billie Holiday: JazzStandards.com says a 1940 session with Roy Eldridge; CJS has 1941-05-09 with
  Eddie Heywood's orchestra (Lester Young, Shad Collins). Only the CJS version is used.
- Ella Fitzgerald: JazzStandards.com describes a duet with Barney Kessel; CJS dates a 1956-09-04
  version with Ben Webster and Stuff Smith. These may be different takes. **Check** which one the
  Spotify track is.

### 137. When I Fall in Love — `earliest-known`
- **Earliest:** Jeri Southern with Victor Young's orchestra, **1952-04-03**, Decca (CJS). CJS: she
  recorded it "a few months before the premiere". Wikipedia: "recorded the first vocal version,
  released in April 1952". The film's instrumental (Richard Hayman per JazzStandards.com) is not a
  dated recording, so `earliest-known`.
- Doris Day: **1952-06-05**, Columbia 39786 (CJS, Wikipedia). JazzStandards.com says No. 7 and
  Carl Fischer's orchestra; CJS and Wikipedia say No. 20, and CJS names Percy Faith's orchestra.
- Nat King Cole: 1956-12-28 (CJS, Wikipedia). JazzStandards.com says both 1956 and 1957.

### 138. I Remember Clifford — `documented` (year only)
- **First:** Donald Byrd and Gigi Gryce, *Jazz Lab* (Columbia CL 998), **1957**.
- Wikipedia (song): "first recorded by Donald Byrd and Gigi Gryce on the album Jazz Lab in February
  1957". The session date is disputed: jazzdisco.org says **1957-01-13** (CO56457, same nonet
  personnel), JazzStandards.com January 1957, and Wikipedia's album article **1957-03-13**. Only the
  year is used. All are before Lee Morgan (1957-03-24).
- JazzStandards.com says Gillespie's band "introduced it at Newport" (1957-07-06). That was a later
  performance, not the first recording.
- Willie Bobo: JazzStandards.com says 1965 (*Spanish Grease*), but the track is on *Uno Dos Tres*,
  recorded **1966-04-26** (Wikipedia).
- No CJS page.

### 139. I Get a Kick Out of You — `earliest-known`
- **Earliest:** Paul Whiteman and His Orchestra, **1934-10-26**, Victor BS-84771 → Victor 24769
  (coupled with "You're the Top") ([DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/200017998); CJS same date).
- Vocal credit conflict: DAHR names **Ramona**, while JazzStandards.com and CJS name Bob Lawrence
  (DAHR has Lawrence on other titles from the same session). The data file names no singer.
- Recorded before the Broadway opening (1934-11-21). Ethel Merman's record: 1934-12-04 (CJS).
- Artie Shaw: JazzStandards.com says 1949 transcriptions; CJS gives 1950-01-03.

### 140. In a Mellotone — `documented`
- **First:** Duke Ellington and His Famous Orchestra, **1940-09-05**, Chicago (Studio A), Victor
  BS-053428-1 → Victor 26788 (with "Rumpus in Richmond") ([DAHR](https://adp.library.ucsb.edu/index.php/matrix/refer/200045418)).
- Wikipedia: "Ellington and his orchestra made the original recording … on September 5, 1940."
  The Fitt collection lists the matrix as 053427-1, which conflicts with DAHR (BS-053427 is "There
  Shall Be No Night"). DAHR is followed.
- JazzStandards.com says Ray Nance has a solo spot. Wikipedia names Cootie Williams, and Nance only
  joined the band in late 1940, so the facts follow Wikipedia.
- First recording with lyrics, as "In a Mellow Tone": Mills Brothers, 1955 (Wikipedia; no session
  date).
- No CJS page.

## Pending Spotify match

None of these has a Spotify ID yet. "Spotify album" is where the track most likely sits (filled only
from a source that names the album). "Length" is the range to accept. CJS = the song's
ClassicJazzStandards.com page; JS = JazzStandards.com; WP = Wikipedia.

### 131. Time After Time (aim: 8–12)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Frank Sinatra, Axel Stordahl Orch. (**first**, earliest known) | Mark McIntyre, Allan Reuss | 1946-10 (24 per CJS, 26 per JS) | CJS; JS | Columbia (JS) | *Sings His Greatest Hits* (JS) / Columbia Years sets | 2:50–3:30 | Vocal / pop |
| Sarah Vaughan with Teddy Wilson Quartet | Charlie Ventura, Remo Palmieri, Billy Taylor | 1946-11-19 | CJS; WP | Musicraft (WP) | *1946–1947* (Classics) (JS) | 2:40–3:20 | Vocal jazz |
| Chet Baker Quartet | Russ Freeman, Carson Smith, Bob Neal | 1954-02-15 | CJS | | *Chet Baker Sings* / *Let's Get Lost* (JS) | 2:40–3:00 | West Coast cool / vocal |
| J.J. Johnson Quartet | Wynton Kelly, Charles Mingus, Kenny Clarke | 1954-09-24 | CJS | | *The Eminent J.J. Johnson, Vol. 2* (JS) | 3:00–5:00 | Bebop |
| Stan Getz Quartet | Lou Levy, Leroy Vinnegar, Stan Levey | 1957-08-02 | CJS | *Award Winner* (Verve) | *Award Winner* (JS) | 4:00–6:00 | Cool |
| Hank Mobley Sextet | Donald Byrd, John Jenkins, Bobby Timmons, Wilbur Ware, Philly Joe Jones | 1957-04-21 | CJS | | | 5:00–9:00 | Hard bop |
| John Coltrane Quartet | Red Garland, Paul Chambers, Art Taylor | 1958-12-26 | CJS | | | 5:00–6:30 | Hard bop ballad |
| Ben Webster & Associates | Hawkins, Budd Johnson, Roy Eldridge, Jimmy Jones, Les Spann, Ray Brown, Jo Jones | 1959-04-09, New York | CJS; WP album | *Ben Webster and Associates* (Verve MGV 8318) | same | 4:25–4:45 (WP: 4:35) | Swing / mainstream |
| Sonny Stitt–Jack McDuff Quintet | Eddie Diehl, Art Taylor, Ray Barretto | 1962-02-16 | CJS | *Stitt Meets Brother Jack* (Prestige) | same (JS) | 4:00–7:00 | Soul jazz / organ |
| June Christy | Bud Shank (fl), Al Viola, Don Bagley | 1963-04 | CJS | *The Intimate Miss Christy* (Capitol) | same (JS) | 2:30–4:00 | Vocal jazz |
| Ella Fitzgerald | Marty Paich arr.; Bill Perkins, Jimmy Rowles, Shelly Manne | 1966-07-20 | CJS | *Whisper Not* (Verve) | same (JS) | 2:30–4:00 | Vocal jazz |
| Jane Ira Bloom Quartet | Fred Hersch, Mark Dresser, Bobby Previte | 1997-05-29 | CJS | *The Red Quartets* (Arabesque; JS says 1999) | same (JS) | 4:00–8:00 | Contemporary |

Excluded: Miles Davis 1984 (a different song, Cyndi Lauper's).

### 132. Softly As in a Morning Sunrise (aim: 8–12)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Nat Shilkret Victor Orch., Franklyn Baur (**first**, earliest known) | | 1928-10-18, New York | CJS; DAHR BVE-47767 | Victor 21775 | 1920s Victor compilations | 2:50–3:30 | Dance band / operetta |
| Artie Shaw Orch. | Jerry Gray arr.; Tony Pastor, Cliff Leeman | 1938-11-17 | CJS | 78 | *His First Three Bands 1936–1940* / Shaw Bluebird sets (JS) | 2:50–3:30 | Swing |
| Milt Jackson Quartet | John Lewis, Percy Heath, Kenny Clarke | 1952-04 | CJS | 78 | *Birth of the Modern Jazz Quartet* (JS) | 2:30–3:30 | Bebop / cool |
| June Christy | Pete Rugolo Orch. | 1954-03-25 | CJS | *Something Cool* (Capitol; JS says 1955 = release) | *Something Cool* (JS) | 2:30–3:30 | Vocal jazz |
| Modern Jazz Quartet | Connie Kay | 1955-07-02 | CJS | *Concorde* (Prestige) | same (JS) | 5:00–6:30 | Cool / chamber jazz |
| Sonny Clark Trio | Paul Chambers, Philly Joe Jones | 1957-10-13 | CJS | *Sonny Clark Trio* (Blue Note) | same (JS) | 4:00–5:00 | Hard bop piano trio |
| Sonny Rollins Trio | Wilbur Ware, Elvin Jones | 1957-11-03 (live) | CJS | *A Night at the Village Vanguard* (Blue Note) | same (JS) | 5:00–8:00 | Hard bop |
| Abbey Lincoln | Kenny Dorham, Sam Jones, Philly Joe Jones | 1959-03-25 | CJS | *Abbey Is Blue* (Riverside) | same (JS) | 3:00–5:00 | Vocal jazz |
| Art Pepper Quartet | Wynton Kelly, Paul Chambers, Jimmy Cobb (CJS lists Philly Joe Jones) | 1960-02-29 | CJS | | *Essential Standards* compilation (JS) | 5:00–7:00 | West Coast / hard bop |
| John Coltrane | McCoy Tyner, Reggie Workman, Elvin Jones (CJS also lists Bushell, Dolphy) | 1961-11-02 (live) | CJS | *Live at the Village Vanguard* (Impulse!) | same (JS) | 6:00–7:00 | Modal |
| Larry Young Quartet | Woody Shaw, Joe Henderson, Elvin Jones | 1965-11-10 | CJS | *Unity* (Blue Note) | same (JS) | 6:00–7:30 | Modal / organ |
| Jim Hall & Ron Carter | | 1972-08-04 | CJS | *Alone Together* (Milestone) | same (JS) | 4:00–6:00 | Guitar–bass duo |
| Jay Clayton & Don Lanphere | Marc Seales, Chuck Deardorf, Dean Hodges | 1988-09-08 | CJS | *The Jazz Alley Tapes* (Hep, 2004) | same (JS) | 5:00–9:00 | Contemporary vocal |

Note: Art Pepper personnel differ (JS: Jimmy Cobb, CJS: Philly Joe Jones). The session date is CJS's.

### 133. But Beautiful (aim: 8–12)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Eddie "Lockjaw" Davis (**first**, earliest known; day only from CJS) | Al Haig, Gene Ramey, Denzil Best | 1947-04-12 (partly confirmed) | CJS; JS | 78 | *1946–1947* (Classics) (JS) | 2:40–3:20 | Swing / early bop tenor |
| Frank Sinatra, Axel Stordahl | | 1947-08-17 | CJS | 78 | Columbia Years sets | 2:50–3:20 | Vocal / pop |
| Bing Crosby, John Scott Trotter | | 1947-11-13 | CJS | 78 | Crosby compilations | 2:50–3:20 | Vocal / pop |
| Margaret Whiting, Frank DeVol | | 1947-11-25 | CJS | 78 | Whiting compilations | 2:50–3:20 | Vocal / pop |
| Kenny Dorham | Sonny Rollins, Hank Jones, Betty Glamann (harp), Oscar Pettiford, Max Roach | 1957-05-21 | CJS | *Jazz Contrasts* (Riverside) | same (JS) | 4:00–6:00 | Hard bop ballad |
| Billie Holiday, Ray Ellis Orch. | Mal Waldron, Barry Galbraith, Milt Hinton | 1958-02-19 | CJS | *Lady in Satin* (Columbia) | same (JS) | 4:00–4:40 | Vocal jazz with strings |
| Freddie Hubbard Quintet | Tina Brooks, McCoy Tyner, Sam Jones, Clifford Jarvis | 1960-06-19 | CJS | *Open Sesame* (Blue Note) | same (JS) | 6:00–7:00 | Hard bop |
| Ray Brown (cello) | Russ Garcia arr. | 1960-09-01 | CJS | *Jazz Cello* (Verve) | same (JS) | 3:00–4:30 | Orchestral jazz |
| Stan Getz–Bill Evans | Ron Carter, Elvin Jones | 1964-05-06 | CJS | *Stan Getz & Bill Evans* (Verve) | same (JS) | 4:30–5:30 | Cool / post-bop |
| Tony Bennett & Bill Evans | | 1975-06-13 (WP: sessions June 10–13) | CJS; WP album | *The Tony Bennett/Bill Evans Album* (Fantasy F-9489) | same | 3:30–3:45 (WP: 3:36) | Vocal–piano duo |
| Shirley Horn | Charles Ables, Steve Williams | 1988-11-16 | CJS | *Close Enough for Love* (Verve; JS says 1989) | same (JS) | 5:00–8:00 | Contemporary vocal |
| Clark Terry–Max Roach Quartet | Don Friedman, Marcus McLaurine | 2002-03-10 | CJS | *Friendship* (Columbia) | same (JS) | 4:00–7:00 | Mainstream |

### 134. Dinah (aim: 8–12)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| The Revelers (**first**, earliest known) | Ed Smalle (p) | 1925-09-04, Camden NJ | DAHR BVE-33252; CJS | Victor 19796 | Revelers compilations | 2:50–3:30 | Vocal group / pop |
| Ethel Waters | Plantation Orchestra | 1925-10 (20 per DAHR/CJS, 10 per WP) | DAHR W141164; CJS; WP | Columbia 487-D | *Am I Blue?* (ASV) (JS) | 2:50–3:20 | Early vocal jazz |
| Clarence Williams' Stompers | Bubber Miley, Coleman Hawkins or Prince Robinson (CJS) | 1926-01-04 | CJS; WP | 78 | *Clarence Williams 1924–1926* (Classics) (JS) | 2:50–3:20 | Early jazz |
| Fletcher Henderson Orch. | Joe Smith, Buster Bailey, Coleman Hawkins | 1926-01-06 | CJS | 78 | *Fletcher Henderson 1925–1926* (Classics) (JS) | 2:50–3:20 | Early jazz / dance band |
| Louis Armstrong Orch. | | 1930-05-04, New York | CJS; WP | OKeh 78 | *Louis Armstrong with the Big Bands* (JS) | 3:00–3:20 | Early jazz / vocal |
| Bing Crosby & The Mills Brothers | Eddie Lang | 1931-12-16, New York | CJS; WP | Brunswick 78 | *Jazz Singer 1931–1941* (JS) | 2:40–3:10 | Vocal / pop |
| Quintette du Hot Club de France | Django Reinhardt, Stéphane Grappelli | 1934-12-28, Paris (WP: Dec 1934) | CJS; WP | 78 (US: Oriole, per WP) | *The Very Best of 1934–1939* (JS) | 2:30–3:00 | Gypsy jazz |
| Fats Waller & His Rhythm | Herman Autrey, Rudy Powell | 1935-06-24, Camden | CJS; WP | Victor 78 | *If You Got to Ask, You Ain't Got It!* (JS) | 2:40–3:10 | Stride / swing |
| Benny Goodman Quartet | Teddy Wilson, Lionel Hampton, Gene Krupa | 1936-08-26 | CJS; WP | Victor 78 | *Original Benny Goodman Trio and Quartet Sessions, Vol. 1* (JS) | 2:30–3:10 | Swing (small group) |
| Pee Wee Russell's Rhythmakers | Max Kaminsky, Dicky Wells, James P. Johnson, Freddie Green, Zutty Singleton | 1938-08-31 | CJS | 78 | *His Best Recordings 1927–1944* (JS) | 3:00–4:40 | Dixieland / swing |
| Gerry Mulligan Quartet | Chet Baker, Jimmy Rowles, Joe Mondragon | 1952-07-09, Los Angeles | CJS; WP | | *The Original Quartet with Chet Baker* (JS) | 2:30–4:00 | West Coast cool |
| Jimmy Rushing | Emmett Berry, Vic Dickenson, Buddy Tate, Jo Jones | 1957-03-05 | CJS | | *Oh Love* (JS) | 3:00–5:00 | Swing / blues vocal |
| Thelonious Monk (solo) | | 1964-11-02 | CJS; WP | *Solo Monk* (Columbia) | same (JS) | 2:20–2:40 | Stride-rooted solo piano |
| Doc Cheatham & Nicholas Payton | Butch Thompson | 1996-10-09 | CJS | *Doc Cheatham & Nicholas Payton* (Verve) | same (JS) | 3:00–6:00 | Trad / contemporary |

### 135. Days of Wine and Roses (aim: 6–8)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Henry Mancini Orch. & Chorus (**first**, earliest known) | | 1962 (session not found) | Single issued 1962 (search results); WP charts | RCA Victor 47-8120 | Mancini compilations; *Our Man in Hollywood* also has the song (WP), but may be a separate recording | 2:00–2:30 | Film / easy listening |
| Andy Williams | | released March 1963, session date not found | WP | Columbia 42674 | *Days of Wine and Roses and Other TV Requests* | 2:30–3:00 | Vocal / pop |
| Perry Como | | 1963-03-19 | WP | RCA Victor | | 2:30–3:30 | Vocal / pop |
| Wes Montgomery | Melvin Rhyne, Jimmy Cobb | 1963-04-22, New York | WP album | *Boss Guitar* (Riverside) | same | 3:35–3:55 (WP: 3:44) | Soul jazz / organ trio |
| Oscar Peterson Trio | Ray Brown, Ed Thigpen | 1964-10-20, New York | WP album | *We Get Requests* (Verve) | same | 2:35–2:50 (WP: 2:40) | Mainstream piano trio |
| Sonny Criss | Walter Davis Jr., Paul Chambers, Alan Dawson | 1966-10-21, Englewood Cliffs | WP album | *This Is Criss!* (Prestige 7511) | same | 3:10–3:30 (WP: 3:20) | Hard bop |
| Tony Bennett & Bill Evans | | 1975-06 (sessions June 10–13) | WP album | *The Tony Bennett/Bill Evans Album* (Fantasy) | same | 2:15–2:30 (WP: 2:23) | Vocal–piano duo |

Not usable yet (no session date found): Nancy Wilson *Hollywood: My Way* (1963), Joe Pass *Catch
Me!* (1963), Art Farmer *Interaction* (1964), Duke Ellington (Reprise, "1965"), Joe Henderson with
Wynton Kelly *Straight No Chaser* (1968 per JS), Bill Frisell *Is That You?* (1989), McCoy Tyner
*Nights of Ballads & Blues*.

### 136. Solitude (aim: 8–12)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington Orch. (**first**, documented) | Cootie Williams, Harry Carney, Johnny Hodges | 1934-01-10, Chicago | DAHR BS-80149; WP; CJS | Victor 24755 | *Ken Burns Jazz: Duke Ellington* (JS) | 3:00–3:30 | Swing / early Ellington |
| Duke Ellington Orch. (charting remake) | | 1934-09-12, New York | CJS | Brunswick 78 | Ellington Brunswick compilations | 3:00–3:30 | Swing |
| Mills Blue Rhythm Band | Red Allen, Buster Bailey, Chuck Richards (voc) | 1934-12-05 | CJS | 78 | | 2:50–3:20 | Dance band / swing |
| Duke Ellington Orch., Ivie Anderson | Ben Webster, Jimmy Blanton | 1940-02-14 | CJS | 78 | *Duke Ellington and His Great Vocalists* (JS) | 3:00–3:20 | Swing / vocal |
| Billie Holiday, Eddie Heywood Orch. | Lester Young, Shad Collins | 1941-05-09 | CJS | 78 | *The Quintessential Billie Holiday, Vol. 9* (JS) | 3:00–3:20 | Vocal jazz |
| Johnny Hodges Orch. | Emmett Berry, Lawrence Brown, Al Sears | 1951-02-28 | CJS | (JS: recorded for Verve) | *The Jeep Is Jumpin'* (Proper) (JS) | 2:50–3:30 | Swing (small group) |
| Thelonious Monk | (CJS: Monk, piano) | 1955-07-27 | CJS | *Plays Duke Ellington* (Riverside) | same (JS) | 3:30–4:00 | Bebop piano |
| Ella Fitzgerald | Ben Webster, Stuff Smith, Paul Smith, Barney Kessel | 1956-09-04 | CJS | *Duke Ellington Song Book* (Verve) | *Day Dreams* comp. (JS) — JS describes a Kessel duet; check take | 3:00–5:00 | Vocal jazz |
| Sonny Rollins Trio | Ray Brown, Shelly Manne | 1957-03-07 | CJS | *Way Out West* (Contemporary) | same (JS) | 5:00–6:00 | Hard bop |
| Duke Ellington Orch. | Clark Terry, Paul Gonsalves | 1957-10-14 | CJS | *Indigos* (Columbia) | same (JS) | 4:00–5:00 | Ellington big band |
| Helen Humes | Teddy Edwards, Wynton Kelly | 1961-07-29 | CJS | *Swingin' with Humes* (Contemporary) | same (JS) | 3:00–5:00 | Vocal jazz |
| Louis Armstrong & Duke Ellington | Trummy Young, Barney Bigard | 1961-04 (sessions April 3–4; CJS 04-03) | CJS; WP album | *The Great Reunion* (Roulette) | *The Great Summit* | 4:45–5:05 (WP: 4:55) | Mainstream / vocal |
| Duke Ellington, Charles Mingus, Max Roach | | 1962-09-17 | CJS | *Money Jungle* (United Artists) | same (JS) | 5:00–5:40 | Post-bop trio |
| Johnny Lytle Quintet | Milt Harris (org), Bob Cranshaw | 1963-09-18 (JS: 1965; partly confirmed) | CJS | *The Village Caller* | same (JS) | 3:00–6:00 | Soul jazz |

Note: CJS lists only Monk (p) for this track; JS calls it an evocative reading from his all-Ellington
Riverside album. Check the track's personnel when matching.

### 137. When I Fall in Love (aim: 8–12)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Jeri Southern, Victor Young Orch. (**first**, earliest known) | | 1952-04-03 | CJS; WP ("first vocal version") | Decca (CJS) | Southern compilations | 2:50–3:30 | Vocal / pop |
| Doris Day, Norman Luboff Choir | | 1952-06-05 | CJS; WP | Columbia 39786 | Day compilations | 2:50–3:30 | Vocal / pop |
| Miles Davis Quintet (quartet on this track) | Red Garland, Paul Chambers, Philly Joe Jones | 1956-05-11, Hackensack | CJS; WP | *Steamin'* (Prestige) | *Steamin'* / *Plays for Lovers* (JS) | 4:20–4:30 | Hard bop ballad |
| Jackie McLean Quartet | Mal Waldron, Doug Watkins, Art Taylor | 1956-07-20 | CJS | *4, 5 and 6* (Prestige) | same (JS) | 4:00–6:00 | Hard bop |
| Nat King Cole, Gordon Jenkins | | 1956-12-28 | CJS; WP | *Love Is the Thing* (Capitol) | same / *The Very Best of Nat King Cole* (JS) | 3:00–3:15 | Vocal / pop |
| Ben Webster Septet | Harold Ashby, Art Farmer, Jimmy Jones | 1958-07 | CJS | *The Soul of Ben Webster* (Verve) | same (JS) | 4:00–6:00 | Swing / mainstream |
| Carmen McRae | Don Abney, Frank Hunter Orch. | 1958-12-02 | CJS | | *Carmen McRae Sings Great American Songwriters* (JS) | 3:00–4:30 | Vocal jazz |
| Bill Evans Trio | Scott LaFaro, Paul Motian | 1959-12-28 | CJS | *Portrait in Jazz* (Riverside) | same (JS) | 4:50–5:00 | Post-bop piano trio |
| Betty Roché | Jimmy Forrest, Jack McDuff (org), Roy Haynes | 1960-06-03 | CJS | *Singin' & Swingin'* (Prestige) | same (JS) | 3:00–5:00 | Vocal / soul jazz |
| Blue Mitchell Quartet | Wynton Kelly, Sam Jones, Roy Brooks | 1960-08-24 | CJS | *Blue's Moods* (Riverside) | same (JS) | 4:00–5:30 | Hard bop |
| Oscar Peterson–Milt Jackson | Ray Brown, Louis Hayes | 1971-07 | CJS | *Reunion Blues* | same (JS) | 4:00–7:00 | Mainstream |
| Chucho Valdés | | 1991-09 | CJS | *Solo Piano* (Blue Note) | same (JS) | 6:00–12:00 | Latin jazz |
| Scott Hamilton Quartet | John Pearce, Dave Green, Steve Brown | 2002-04-02, London (JS: 2003) | CJS | *Live in London* (Concord) | same (JS) | 5:00–8:00 | Mainstream tenor |

### 138. I Remember Clifford (aim: 7–9)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Donald Byrd & Gigi Gryce (**first**, documented) | Jimmy Cleveland, Julius Watkins, Sahib Shihab, Wade Legge, Wendell Marshall, Art Taylor | 1957 (01-13 jazzdisco; 03-13 WP album) | WP song; jazzdisco; WP album | *Jazz Lab* (Columbia CL 998) | *Jazz Lab* / *Jazz Lab and Modern Jazz Perspective* (JS) | 4:50–5:05 (WP: 4:57) | Hard bop / cool nonet |
| Lee Morgan | Gigi Gryce, Benny Golson, Wynton Kelly, Paul Chambers, Charlie Persip | 1957-03-24, Hackensack | WP album | *Lee Morgan Vol. 3* (Blue Note 1557) | same / *The Very Best* (JS) | 7:00–7:15 (WP: 7:07) | Hard bop |
| Dizzy Gillespie Big Band | Benny Golson arr., Lee Morgan, Wynton Kelly | 1957-07-06, Newport (live) | WP album | *Dizzy Gillespie at Newport* (Verve) | same (JS) | 4:40–4:55 (WP: 4:48) | Big band bebop |
| Art Farmer–Benny Golson Jazztet | Curtis Fuller, McCoy Tyner, Addison Farmer, Lex Humphries | 1960-02 (6, 9 or 10) | WP album | *Meet the Jazztet* (Argo 664) | same (JS) | 3:05–3:15 (WP: 3:10) | Hard bop |
| Modern Jazz Quartet | | 1960-04-11, Stockholm (live) | WP album | *European Concert* (Atlantic) | same (JS) | 5:10–5:20 (WP: 5:15) | Cool / chamber jazz |
| Sonny Rollins | Bob Cranshaw, Roy McCurdy | 1964-04-14 | WP album | *Now's the Time* (RCA Victor) | same | 2:30–2:45 (WP: 2:36) | Post-bop |
| Willie Bobo | Chico O'Farrill arr. | 1966-04-26, Englewood Cliffs | WP album | *Uno Dos Tres 1•2•3* (Verve) | *Spanish Grease / Uno Dos Tres* (JS) | 2:00–2:10 (WP: 2:04) | Latin jazz |

Not usable yet (no session date found): Dinah Washington (1958 per JS), Bud Powell & Don Byas (Paris,
1961), Kenny Dorham (*This Is the Moment!*, 1958), Ron Carter *The Bass and I* (1997), Gonzalo
Rubalcaba *Diz*, Helen Merrill *Brownie* (1994).

### 139. I Get a Kick Out of You (aim: 9–12)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Paul Whiteman Orch. (**first**, earliest known) | vocal: Ramona (DAHR) or Bob Lawrence (JS/CJS) | 1934-10-26 | DAHR BS-84771; CJS | Victor 24769 | Whiteman compilations | 2:50–3:30 | Dance band |
| Leo Reisman Orch., Sally Singer | | 1934-11-23 | CJS | 78 | | 2:50–3:20 | Dance band |
| Ethel Merman, Johnny Green Orch. | | 1934-12-04 | CJS | 78 | Merman compilations | 2:50–3:20 | Broadway vocal |
| Erroll Garner Trio | John Simmons, Doc West | 1944-12-18 | CJS | | | 2:40–3:30 | Swing piano trio |
| Sarah Vaughan, Ted Dale Orch. | | 1947-11-08 | CJS | | | 2:40–3:20 | Vocal jazz |
| Artie Shaw Orch. | Don Fagerquist, Al Cohn, Zoot Sims, Jimmy Raney | 1950-01-03 (JS: 1949) | CJS | transcription | *Stardust* (BMG) (JS) | 3:00–4:00 | Progressive swing |
| Charlie Parker Quintet | Walter Bishop Jr., Jerome Darr, Teddy Kotick, Roy Haynes | 1954-03-31 | CJS | | *The Cole Porter Songbook* (JS) | 3:00–4:00 | Bebop |
| Clifford Brown–Max Roach Quintet | Harold Land, Richie Powell, George Morrow | 1954-08-05 | CJS | *Brown and Roach Incorporated* (EmArcy) | same (JS) | 7:30–8:30 | Hard bop |
| Dinah Washington | Clark Terry, Wynton Kelly, Quincy Jones dir. | 1955-03-15 | CJS | | *The Essential Dinah Washington* (JS) | 3:00–5:00 | Vocal jazz |
| Ahmad Jamal Trio | Ray Crawford, Israel Crosby | 1955-05-23 | CJS | *Chamber Music of the New Jazz* (Argo) | same (JS) | 2:30–4:00 | Cool piano trio |
| Ella Fitzgerald | Barney Kessel, Buddy Bregman Orch. | 1956-02-09 | CJS | *Cole Porter Song Book* (Verve) | same (JS) | 3:00–4:00 | Vocal jazz |
| Louis Armstrong & Oscar Peterson | Herb Ellis, Ray Brown, Louis Bellson | 1957-07-31 | CJS | *Louis Armstrong Meets Oscar Peterson* (Verve) | same (JS) | 3:00–5:00 | Vocal / mainstream |
| Ernie Henry Quartet | Wynton Kelly, Wilbur Ware, Philly Joe Jones | 1957-09-03 | CJS | *Seven Standards and a Blues* (Riverside) | same (JS) | 5:00–7:00 | Hard bop |
| Tony Bennett | Nat Adderley, Al Cohn, Art Blakey | 1957-10-14 | CJS | (CD bonus, *The Beat of My Heart*) | *The Beat of My Heart* (JS) | 2:30–3:30 | Vocal jazz |
| Earl Hines (solo) | | 1974-04 | CJS (day garbled) | *Earl Hines Plays Cole Porter* (New World) | same (JS) | 4:00–8:00 | Solo stride piano |

### 140. In a Mellotone (aim: 8–10)
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington Famous Orch. (**first**, documented) | Johnny Hodges, Cootie Williams, Ben Webster, Jimmy Blanton | 1940-09-05, Chicago | DAHR BS-053428; WP | Victor 26788 | *Never No Lament: The Blanton–Webster Band* (JS) | 3:10–3:30 | Swing |
| Erroll Garner | Wyatt Ruther, Fats Heard, Candido | 1954-07-27, Chicago | WP album | *Contrasts* (EmArcy) | same (JS) | 4:10–4:25 (WP: 4:17) | Swing piano trio |
| Ella Fitzgerald | Duke Ellington Orch. / Ben Webster (JS) | 1957 (June–October; day not found) | WP album | *Duke Ellington Song Book* (Verve) | same (JS) | 5:00–5:15 (WP: 5:07) | Vocal jazz |
| Ben Webster & Associates | Hawkins, Budd Johnson, Roy Eldridge, Jimmy Jones, Les Spann, Ray Brown, Jo Jones | 1959-04-09, New York | WP album | *Ben Webster and Associates* (Verve) | same (JS) | 20:00–20:30 (WP: 20:16) | Swing jam |
| Gerry Mulligan & Ben Webster | Jimmy Rowles, Leroy Vinnegar, Mel Lewis | 1959 (Nov 3 or Dec 2) | WP album | *Gerry Mulligan Meets Ben Webster* (Verve) | same / *Complete* edition (JS) | 6:50–7:25 | Cool / mainstream |
| Louis Armstrong & Duke Ellington | Trummy Young, Barney Bigard | 1961-04 (3–4) | WP album | *Together for the First Time* (Roulette) | *The Great Summit* (JS) | 3:40–3:55 (WP: 3:48) | Mainstream / vocal |
| Jimmy Smith with Oliver Nelson Orch. | | 1962-03 (26 or 28) | WP album | *Bashin'* (Verve V6-8474) | same (JS) | 4:20–4:30 (WP: 4:25) | Soul jazz / organ big band |

Not usable yet (no session date found): Bill Harris *and Friends* (1957), Lambert, Hendricks & Ross
(on the *Sing Ellington* sessions, CD bonus of *The Hottest New Group in Jazz*, 3:31), Mills Brothers
1955 (first vocal version), Milt Jackson *Soul Route* (1983), Tony Bennett *Hot & Cool* (1999),
Howard Alden & Bucky Pizzarelli.

## Spotify matching

Done on 2026-11-11 with `tracks:search` (one query per candidate with a sourced session date; four searches had
to be restarted after network timeouts, plus one re-search for tunes that found nothing) and checked with
`tracks:verify`. Candidates marked year-only or "session not found" were not queried. Lengths are the Spotify
track lengths. All 95 entries pass `tracks:verify`, except five "In a Mellotone" tracks flagged only because
Spotify spells the title "In a Mellow Tone" (same tune).

### 131. Time After Time (12 matched, 1 first recording)
Matched: Sinatra 1946 (*Sinatra Sings His Greatest Hits*, 3:09; first recording, matched on artist, album named by JS and length, no session date on the album, so moderately certain); Sarah Vaughan with Teddy Wilson (*Sassy, The Divine One*, 3:07); Chet Baker vocal (*Chet Baker Sings*, 2:46); J.J. Johnson (*The Eminent J.J. Johnson Vol. 2*, 4:13); Getz (*Award Winner*, 6:45, longer than the guessed range); Mobley (*Hank*, 6:45); Coltrane (*Stardust*, 7:41); Ben Webster (*Ben Webster and Associates*, 4:37); Stitt–McDuff (4:34); June Christy (2:22); Ella (*Whisper Not*, 3:31); Jane Ira Bloom (*The Red Quartets*, 4:40).
Left out: Sinatra "78 rpm Version" on the Columbia Years box (credited with Four Hits and a Miss, which does not match the documented session).

### 132. Softly As in a Morning Sunrise (12 matched, 0 first)
Matched: Artie Shaw 1938 (*The Essential Artie Shaw*, 3:12; the 1945 and 1949 Shaw versions are on other albums, so this one is the Bluebird version but only moderately certain); Milt Jackson Quartet 1952 (*Classics of Modern Jazz*, 3:27; the same take is on several Dee Gee compilations); June Christy (*Something Cool*, mono 1955 version, 2:14; the 1960 stereo version is a remake and was not used); MJQ *Concorde* (7:54); Sonny Clark Trio (6:33); Rollins at the Village Vanguard (evening take on the original LP, 6:39); Abbey Lincoln (*Abbey Is Blue*, 2:46); Art Pepper (*Gettin' Together!*, 6:57); Coltrane Vanguard (*Live at the Village Vanguard*, 6:39); Larry Young (*Unity*, 6:24); Jim Hall–Ron Carter (*Alone Together*, 2:53, shorter than guessed); Jay Clayton–Don Lanphere (*The Jazz Alley Tapes*, 8:23).
Left out: Nat Shilkret 1928 (first recording; nothing on Spotify).

### 133. But Beautiful (9 matched, 1 first)
Matched: Eddie "Lockjaw" Davis (*Complete Jazz Series 1946–1947*, 3:08; first recording); Sinatra (Columbia Years box, "78 rpm Version", 3:11); Dorham (*Jazz Contrasts*, 2:41); Holiday (*Lady in Satin*, 4:31); Hubbard (*Open Sesame*, 6:26); Ray Brown (*Jazz Cello*, 3:59); Getz–Evans (4:40); Bennett–Evans (3:36); Shirley Horn (4:41).
Left out: Crosby and Whiting (pop vocal records in the same year as Sinatra, not needed); Clark Terry–Max Roach 2002 (no hit).

### 134. Dinah (12 matched, 1 first)
Matched: Revelers (*1920's Male Quartets*, "Recorded 1925", 3:17; first recording, labelled with the year but no day, moderately certain); Ethel Waters (Classics *Complete Jazz Series 1925–1926*, track titled 10-20-25, 3:16; DAHR and CJS say October 20, Wikipedia October 10); Clarence Williams' Stompers (Classics, 01-04-26, 2:38); Fletcher Henderson (Classics, 01-06-26, 3:08); Armstrong 1930 (*Vol. 6 St. Louis Blues*, 3:17, compilation without session data); Crosby–Mills Brothers (*The Essential Bing Crosby*, 2:51); Fats Waller (*Milestones of a Jazz Legend Vol. 3*, 3:05; several compilations carry a 3:05–3:09 track, so this is not certain); Benny Goodman Quartet (*Best of Benny Goodman Trio, Quartet*, 2:45); Mulligan Quartet (*The Original Quartet with Chet Baker*, 2:58); Jimmy Rushing (*Oh Love*, 5:46); Monk (*Solo Monk* expanded edition, take 1, 2:22); Cheatham–Payton (2:24).
Left out: Quintette du Hot Club de France 1934 (several 2:34–2:37 tracks on Django compilations but none on the named album, and the Gypsy-jazz genre does not exist here); Pee Wee Russell's Rhythmakers 1938 (only solo-credited Russell tracks, lengths do not fit a 1938 12-inch side).

### 135. Days of Wine and Roses (5 matched, 0 first)
Matched: Perry Como (*The Songs I Love*, 2:46; session date 1963-03-19 from Wikipedia); Wes Montgomery (*Boss Guitar*, 3:48); Oscar Peterson Trio (*We Get Requests*, 2:40); Sonny Criss (*This Is Criss!*, 3:16); Tony Bennett–Bill Evans (2:23).
Not queried (no session date): Mancini (first recording), Andy Williams.

### 136. Solitude (9 matched, 1 first)
Matched: Ellington 1934-01-10 (*Ken Burns Jazz: Duke Ellington*, "78rpm Version", 3:11; first recording); Mills Blue Rhythm Band (Classics *1934–35*, 3:03); Ellington with Ivie Anderson 1940 (*The Ivie Anderson Collection 1932–46*, 2:56); Monk (*Plays Duke Ellington*, 3:41); Ella (*Duke Ellington Song Book*, 2:08, short for the guessed range); Rollins (*Way Out West*, 7:51); Helen Humes (*Swingin' with Humes*, 4:00); Armstrong–Ellington (*The Great Reunion*, 4:57); Ellington–Mingus–Roach (*Money Jungle*, 5:33 master).
Left out: Ellington's 1934-09 Brunswick remake and the 1957 *Indigos* version (no match); Billie Holiday 1941 with Eddie Heywood (only later Verve/Decca versions found); Johnny Hodges 1951 (lengths vary 2:51–2:57 across compilations, no named album); Johnny Lytle (JazzStandards.com says 1965, CJS 1963, year in doubt).

### 137. When I Fall in Love (11 matched, 0 first)
Matched: Miles Davis (*Steamin'*, 4:24); Jackie McLean (*4, 5 and 6*, 5:30); Nat King Cole (*Love Is the Thing*, 3:10); Ben Webster (*The Soul of Ben Webster*, 4:59); Carmen McRae (*Sings Great American Songwriters*, 3:48); Bill Evans Trio (*Portrait in Jazz*, 4:52); Betty Roché (*Singin' & Swingin'*, 3:22); Blue Mitchell (*Blue's Moods*, 5:40); Oscar Peterson–Milt Jackson (*Reunion Blues*, 5:13); Chucho Valdés (*Solo Piano*, 9:07, Latin jazz); Scott Hamilton (*Live in London*, 6:18).
Left out: Jeri Southern 1952 (first recording; only later albums found) and Doris Day 1952 (compilation tracks credited to Percy Faith or Paul Weston, orchestra unclear).

### 138. I Remember Clifford (7 matched, 1 first)
Matched: Byrd–Gryce (*Jazz Lab*, 4:54; first recording, recorded year only because sources disagree); Lee Morgan (*Lee Morgan Vol. 3*, 7:09); Dizzy Gillespie at Newport (4:47); Jazztet (*Meet the Jazztet*, 3:13); MJQ (*European Concert*, 5:15); Sonny Rollins (*Now's the Time*, 2:34); Willie Bobo (*Uno Dos Tres 1•2•3*, 2:06, Latin jazz).

### 139. I Get a Kick Out of You (12 matched, 1 first)
Matched: Paul Whiteman 1934 (*King of Jazz: The Complete A to Z Collection Vol. 15*, 3:15; first recording; chronological compilation, moderately certain); Erroll Garner (*Historical First Recording 1944*, 2:57); Sarah Vaughan (*Complete Masters 1944–1952*, 2:50); Charlie Parker (*The Cole Porter Songbook*, 3:35); Brown–Roach (7:37); Dinah Washington (*For Those in Love*, 6:21); Ahmad Jamal (*Chamber Music of the New Jazz*, 4:50); Ella (*Cole Porter Song Book*, 4:01); Armstrong–Peterson (4:17); Ernie Henry (*Seven Standards and a Blues*, 4:39); Tony Bennett (*The Beat of My Heart*, 3:05); Earl Hines (*Plays Cole Porter*, 4:11).
Left out: Reisman and Merman 1934 (found, but more 1934 dance-band and Broadway vocals were not needed); Artie Shaw 1950 (the Thesaurus tracks are dated 1949 on Spotify, the day in doubt).

### 140. In a Mellotone (6 matched, 1 first)
Matched: Ellington 1940 (*Never No Lament*, 3:15; first recording); Erroll Garner (*Contrasts*, 4:19); Ben Webster & Associates (20:28); Mulligan–Webster (*Complete Gerry Mulligan Meets Ben Webster Sessions*, 7:03, recorded 1959 only because November 3 and December 2 are both given); Armstrong–Ellington (*The Great Summit: The Master Tapes*, 3:48); Jimmy Smith (*Bashin'*, 4:27). The first search used the title "In a Mellotone", which Spotify mostly spells "In a Mellow Tone", so a re-search with that spelling was needed.
Not queried: Ella Fitzgerald (no session day), the other undated candidates.


## Top-up pass (Nov 2026)

Citations changed: #137 Miles Davis -> *Steamin' with the Miles Davis Quintet*, #137 Nat Cole -> *Love Is the Thing*, #134 Monk *Dinah* also cites *Solo Monk*. First recordings checked, none replaced.
Pending: query lines 135-04, 138-01..04, 140-01..05 are not yet run (Spotify block); #135, #138 and #140 are unchanged until then. Candidate notes: `.matching/topup/111-150/candidates.md`.

Update (query lines now run): the "Pending" note above is resolved.
- **#135 Days of Wine and Roses (+2, now 7):** Andy Williams (2:45; no session date, March 1963 single release with `dateIsRelease`); Guaraldi/Bola Sete (5:22, Aug 1963, Wikipedia album article). Left out: Joe Pass *Catch Me!* (only Capitol Vaults/compilation hits, length not documented), Mancini (*Our Man in Hollywood* 2:10 cannot be tied to the 1962 single).
- **#138 I Remember Clifford (+3, now 10):** Kenny Dorham *This Is the Moment!* (2:56; dates conflict, so 1958 release year), Milt Jackson *Bags' Opus* (5:56, 1958-12), Art Blakey *1958 – Paris Olympia* (5:35, year only: Nov 22 and Dec 17, 1958). Left out: Golson *Stockholm Sojourn* (no result).
- **#140 In a Mellotone (+1, now 7):** Oscar Peterson Villingen April 1968 (6:01 on *Exclusively for My Friends: Mellow Mood*, vs 6:07 on the Wikipedia album article; doubtful). No result for Hawkins/Davis, Pepper/Cables, Ella; Basie only a Berlin broadcast.

## Doubts pass (Nov 2026)

- **MusicBrainz audit, #131 Time After Time:** MusicBrainz metadata and CJS give 1946-10-24 for Sinatra, JazzStandards.com 10-26; only the month is stored, so nothing rests on MusicBrainz alone.
