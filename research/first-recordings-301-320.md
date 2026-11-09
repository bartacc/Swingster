# Research notes: first recordings and recording dates (#301–#320)

Light-tier batch. Written November 2026. **No Spotify track has been matched** (the account is banned); every `recordings` list in [`src/data/songs-301-320.ts`](../src/data/songs-301-320.ts) is empty and marked `// TODO pending Spotify match`. Candidate versions are in [Pending Spotify match](#pending-spotify-match).

## Method

- JazzStandards.com stub pages (local text dumps): credits and the “Listen and Compare” list.
- ClassicJazzStandards.com: no page exists for any tune in this batch (checked against cjs-slugs.txt).
- Wikipedia song/album articles: facts and some dates.
- UCSB DAHR: direct fetches return 403, so DAHR dates come from web-search result snippets (flagged “snippet”). SecondHandSongs not fetched (bot check); one date seen only in a snippet is flagged.
- `documented` only where Wikipedia explicitly says “first recorded”. Otherwise `earliest-known`; `null` where no dated recording was found.
- A web-search result page (a Wikiwand mirror) contained embedded text asking for an unrelated task; it was ignored.

## Per-song findings

### 301. Con Alma — `earliest-known`
- **Dizzy Gillespie and His Orchestra**, 1954. Wikipedia dates the Afro album sessions to May 24 and June 3, 1954 (New York) but does not say which session produced “Con Alma”; one discography search result places it on June 3, so only the year is given. JazzStandards.com dates the tune 1956, but the Afro recording is from 1954, so the first recording predates that year; no source calls it the first recording in so many words.

### 302. Always — `earliest-known`
- **Paul Ash Orchestra (Milton Watson, vocal)**, 1926-02-09. Earliest dated issued side found (Columbia, Chicago, DAHR search snippet); Henry Burr’s Victor version is dated February 10, 1926 on a Wikipedia-derived page. A Victor trial of Berlin singing with piano (1925-12-21) appears to be an unissued test, not counted. Other 1926 sides (e.g. Brunswick, Frivolity Club Orchestra) were undated in what I read, so an earlier one cannot be ruled out.

### 303. I Never Knew — `earliest-known`
- **Radio Franks**, 1925-11-02. Earliest dated side found: Columbia 500-D, New York, per a DAHR search snippet. A Peerless Quartet Victor take (1925-10-23) was marked for destruction; Roger Wolfe Kahn’s Victor 19845 is dated 1925-11-13; one secondary page claims Lou Gold’s orchestra cut it first in October 1925, which I could not confirm.

### 304. I’ve Grown Accustomed to Her Face — `earliest-known`
- **Shelly Manne & His Friends (André Previn, piano)**, 1956-08-17. Earliest dated recording found, from a MusicBrainz entry for the Contemporary album My Fair Lady, Los Angeles. The original Broadway cast recording (Rex Harrison) was probably made earlier in 1956 but no source I read dates it, so this may not be the first.

### 305. The Christmas Song — `documented`
- **The King Cole Trio**, 1946-06-14. Wikipedia: the Nat King Cole Trio first recorded the song on June 14, 1946, at WMCA Radio Studios, New York (Cole, Oscar Moore, Johnny Miller). Cole then pushed for a second version with strings on August 19, 1946, which became the hit.

### 306. King Porter Stomp — `documented`
- **Jelly Roll Morton (piano solo)**, 1923-07. Wikipedia says Morton first recorded the tune in 1923 as a piano solo (Gennett, Richmond, Indiana). Search results mostly give July 17, 1923 (Gennett 5289), but one Wikipedia article places the session on July 18, so only the month is given.

### 307. My Shining Hour — `earliest-known` (changed in sweep: was null)
- No source I read gives a dated early recording. Wikipedia lists a Mabel Mercer version as 1943 without a day, and Glen Gray’s Casa Loma Orchestra (Eugenie Baird) had the 1944 hit, also undated.
- **Sweep:** now Glen Gray and the Casa Loma Orchestra (Eugenie Baird, vocal), 1943-10-01, earliest-known. Decca matrix 71440-A, New York, October 1, 1943 (DAHR, from Ruppli’s Decca discography), issued on Decca 18567. This is the hit version; no earlier dated recording was found (the AFM recording ban kept most labels out of the studio until autumn 1943), and no source calls it the first.

### 308. Jeepers Creepers — `earliest-known`
- **Paul Whiteman and His Swing Wing**, 1938-12-08. DAHR (Decca matrix 64793, via search snippet) dates Whiteman’s Decca 2222 to December 8, 1938, with Jack Teagarden. Louis Armstrong’s Decca studio version is 1939-01-18, and he sang the song in the film (shot 1938). No source names a first recording.

### 309. Love Letters — `earliest-known`
- **Dick Haymes (Victor Young and His Orchestra)**, 1945-03-02. DAHR (Decca L 3743, Los Angeles; Decca 18699) dates the Haymes vocal to March 2, 1945. A commenter mentions a Dick Brown version (Guild 140, about Feb 1945) which I could not confirm. Young’s own instrumental for Decca is dated 1945-08-30.

### 310. You Took Advantage of Me — `earliest-known`
- **Paul Whiteman and His Orchestra (Bing Crosby, vocal)**, 1928-04-25. Date from Wikipedia’s recording history only (one source); it is one day before the show opened. No source calls it the first recording; Selvin’s and other 1928 sides were undated in what I read.

### 311. Secret Love — `earliest-known`
- **Doris Day (Ray Heindorf, conductor)**, 1953-08-05. Search results dating the soundtrack-era Columbia recording to August 5, 1953 at Warner Bros., Burbank. The single came out October 9, 1953, three weeks before the film premiere. No source calls it the first recording.

### 312. I Wish I Knew — `earliest-known` (changed in sweep: was null)
- Dick Haymes’s Decca recording and Harry James’s version are both 1945, but I found no dated session; no first recording could be named.
- **Sweep:** now Dick Haymes (Victor Young Orchestra), 1945-01-21, earliest-known. Decca matrix L 3721, Los Angeles, January 21, 1945 (DAHR), issued on Decca 18662 with “The More I See You”. Harry James (Kitty Kallen, vocal) tried Columbia matrix HCO1200 on January 3, 1945 (take status unknown), but the issued master is take 2 from January 22, 1945 (DAHR), a day after Haymes. No source calls either the first.

### 313. Well You Needn’t — `earliest-known`
- **Thelonious Monk Trio**, 1947-10-24. A Blue Note trio session with Gene Ramey and Art Blakey, per a search result citing a Blue Note history page; Monk’s first-ever recording was with Coleman Hawkins in 1944, but not this tune as far as I found. No source says it was the first.

### 314. Soft Winds — `earliest-known`
- **Benny Goodman Sextet (Charlie Christian)**, 1939-11-22. Search results cite a discography dating the first studio recording to November 22, 1939 (Columbia 35320). Wikipedia calls the tune a 1940 standard, which seems to reflect publication or UK reissue. No source calls it the first recording.

### 315. This Is Always — `earliest-known` (changed in review: sources conflict on who recorded it first)
- **Bobby Byrne and His Orchestra**, 1946-05. Wikipedia: the song was first recorded in May 1946 by Bobby Byrne and His Orchestra, and first released in June by George Paxton. (A different Wikipedia passage and a web page credit Dick Haymes / Jo Stafford, so sources conflict; the exact day was not confirmed.)

### 316. Good Morning Heartache — `earliest-known`
- **Billie Holiday (Bill Stegmeyer and His Orchestra)**, 1946-01-22. Wikipedia and other sources date Holiday’s Decca recording to January 22, 1946, New York. None says it was the first recording of the song.

### 317. Until the Real Thing Comes Along — `earliest-known`
- **Andy Kirk and His Twelve Clouds of Joy (Pha Terrell, vocal)**, 1936-04-02. Decca ledger via DAHR search results: matrix 60972 on April 2, 1936 (Decca 809). An earlier matrix, 60887, is dated March 11, 1936; I did not confirm whether it was issued or is the same title. Some sources say the tune dates from a 1931 revue number, so earlier recordings may exist.

### 318. The More I See You — `earliest-known` (changed in sweep: was null)
- Wikipedia says Dick Haymes introduced it in the 1945 film, but I found no dated recording from 1945.
- **Sweep:** now Harry James and His Orchestra (Buddy Di Vito, vocal), 1945-01, earliest-known. allsolos.com dates Harry James’s Columbia recording to January 3, 1945. Only the month is kept: no discography page for this side was found, and the same January 3 session’s “I Wish I Knew” was issued from a January 22 remake (DAHR), so the issued take of this side may also be later. Dick Haymes’s Decca matrix L 3720 is firmly dated January 21, 1945 (DAHR). No source calls either the first recording.

### 319. I’m a Fool to Want You — `documented`
- **Frank Sinatra (Axel Stordahl, arranger; Ray Charles Singers)**, 1951-03-27. Wikipedia’s “Original recording” section: Sinatra first recorded it with the Ray Charles Singers on March 27, 1951 in New York (Columbia 39425).

### 320. Strike Up the Band — `earliest-known`
- **Frank Crumit**, 1927-10-25. From a SecondHandSongs listing in a search snippet (site not fetched; unconfirmed, though the date matches Crumit’s “’S Wonderful” session in batch 91–100). The same page lists a Gertrude Lawrence date of 1926-10-29, which cannot be right for a 1927 show. Red Nichols’s Brunswick version is dated 1930-01-17 (Wikipedia). JazzStandards.com dates the tune 1929 (revised version), but the original 1927 show predates it, so a 1927 recording is plausible.

## Pending Spotify match

Blank cells mean no source I read gave the information. “Session date not found” means only a release year or nothing was available.

### 301. Con Alma
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Dizzy Gillespie and His Orchestra (Afro; **first**) | Gilbert Valdez fl, René Hernandez p, Ralph Miranda perc, Cándido Camero cga (Wikipedia credits for tracks 5–7) | 1954 (May 24 or June 3, New York) | Wikipedia: Afro (album); discography search result | Norgran MGN 1003, Nov 1954 | *Afro* / *Manteca* (Verve reissue) | 2:30–4:30 | Afro-Cuban bop |
| Wes Montgomery |  | released 1965; session date not found | Wikipedia: Con Alma | *Bumpin’* (Verve, 1965) | *Bumpin’* |  | Hard bop / soul jazz guitar |
| Oscar Peterson Trio |  | released 1959; session date not found | Wikipedia: Con Alma | *The Jazz Soul of Oscar Peterson* (Verve, 1959) | same |  | Piano trio |
| Sonny Stitt |  | released 1957; session date not found (one source: Dec 1957) | Wikipedia: Con Alma; search result | *Duets* (Verve, 1957) | same |  | Bebop / hard bop |
| Stan Getz |  | released 1967; session date not found | Wikipedia: Con Alma | *Sweet Rain* (Verve, 1967) | same |  | Post-bop |
| Brother Jack McDuff |  | released 1968; session date not found | Wikipedia: Con Alma | *The Natural Thing* (Cadet, 1968) | same |  | Soul jazz / organ |

### 302. Always
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Paul Ash Orchestra, Milton Watson (**earliest found**) |  | 1926-02-09, Chicago | DAHR (Columbia matrix W141648, search snippet) | Columbia | Paul Ash compilations | 2:45–3:30 | Dance band |
| Henry Burr |  | 1926-02-10 (partly confirmed) | Wikipedia-derived page via search; DAHR Victor BVE-34552 | Victor 19959 |  | 2:45–3:30 | Popular vocal |
| Billy May & His Orchestra |  | session date not found | JazzStandards.com listing | *All of Me* |  |  | Big band |
| Sarah Vaughan |  | session date not found | JazzStandards.com listing | *Irving Berlin: Always* |  |  | Vocal jazz |

### 303. I Never Knew
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Radio Franks (**earliest found**) |  | 1925-11-02, New York | DAHR search snippet (Columbia W141234) | Columbia 500-D |  | 2:45–3:15 | Dance band |
| Roger Wolfe Kahn Orchestra |  | 1925-11-13, New York | DAHR search snippet (Victor BVE-33868) | Victor 19845 |  | 2:45–3:15 | Dance band |
| Gene Austin |  | session date not found (DAHR BVE-34104) | DAHR | Victor |  |  | Popular vocal |
| Coleman Hawkins |  | released 1959?; session date not found | JazzStandards.com listing: *Hawk Eyes* | *Hawk Eyes* |  |  | Swing / mainstream |
| Erroll Garner |  | session date not found | JazzStandards.com listing: *Body and Soul* | *Body and Soul* |  |  | Piano |
| Sonny Stitt |  | session date not found | JazzStandards.com listing: *Personal Appearance* | *Personal Appearance* |  |  | Bebop / hard bop |

### 304. I’ve Grown Accustomed to Her Face
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Shelly Manne & His Friends (**earliest dated found**) | André Previn p | 1956-08-17, Los Angeles (partly confirmed) | MusicBrainz entry via search | *My Fair Lady* (Contemporary, 1956) | same |  | Cool / West Coast |
| Sonny Rollins |  | released 1956?; session date not found | Wikipedia link list |  |  |  | Hard bop |
| Chet Baker |  | session date not found | Wikipedia link list |  |  |  | Cool |
| Billy Eckstine |  | session date not found | JazzStandards.com listing: *No Cover No Minimum* | *No Cover, No Minimum* |  |  | Vocal jazz |
| McCoy Tyner |  | session date not found | JazzStandards.com listing: *Time for Tyner* | *Time for Tyner* |  |  | Post-bop |
| Paul Desmond / Jim Hall | Percy Heath, Connie Kay | session date not found | JazzStandards.com listing: *Easy Living* | *Easy Living* |  |  | Cool |

### 305. The Christmas Song
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| The King Cole Trio (**first**) | Oscar Moore g, Johnny Miller b | 1946-06-14, New York | Wikipedia | Capitol 311 (first pressing) | *Billboard Greatest Christmas Hits* compilations (rarely on streaming) | 2:30–3:10 | Vocal jazz trio |
| The King Cole Trio with String Choir | Oscar Moore, Johnny Miller, Jack Parker, Charlie Grean arr. | 1946-08-19, New York | Wikipedia | Capitol 311 (Nov 1946) | *The Christmas Song* compilations | 3:00 | Vocal jazz / strings |
| Nat King Cole (orchestra, Nelson Riddle) |  | 1953-08-24, Hollywood | Wikipedia | Capitol 90036 |  |  | Vocal pop / jazz |
| Nat King Cole (Ralph Carmichael orch.) |  | 1961 | Wikipedia | *The Christmas Song* (Capitol, 1962) | *The Christmas Song* | 3:10 | Vocal |
| Ella Fitzgerald |  | session date not found | JazzStandards.com listing | *Jukebox Ella* |  |  | Vocal jazz |
| Diana Krall |  | released 2005; session date not found | JazzStandards.com listing: *Christmas Songs* | *Christmas Songs* |  |  | Contemporary vocal jazz |

### 306. King Porter Stomp
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Jelly Roll Morton, piano (**first**) |  | 1923-07-17 (Gennett session; Wikipedia says 1923, another article July 18) | Wikipedia; search results | Gennett 5289 | *Jelly Roll Morton: Piano Solos* compilations | 2:30–3:15 | New Orleans / early jazz |
| Fletcher Henderson and His Orchestra |  | 1928 (chart year); session date not found | JazzStandards.com (chart info) |  | *The Fletcher Henderson Story* |  | Early big band |
| Benny Goodman and His Orchestra | Bunny Berigan tp; Fletcher Henderson arr. | 1935-07-01 | Wikipedia | Victor 25090 | *King of Swing* | 3:00–3:20 | Swing |
| Harry James |  | 1939; session date not found | Wikipedia | Brunswick 8366 |  |  | Swing |
| Gil Evans Orchestra | Tony Williams, David Sanborn, George Adams | released 1975; session date not found | Wikipedia | *There Comes a Time* (RCA, 1975) | same |  | Jazz-rock / fusion |
| Wynton Marsalis |  | session date not found | JazzStandards.com listing: *Mr. Jelly Lord* | *Mr. Jelly Lord* (Standard Time Vol. 6) | same |  | Contemporary |

### 307. My Shining Hour
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Glen Gray and the Casa Loma Orchestra, Eugenie Baird |  | 1943–44; session date not found | Wikipedia (hit, No. 4) | Decca |  |  | Dance band |
| Ella Fitzgerald |  | released 1961; session date not found (Wikipedia lists 1960) | Wikipedia | *Sings the Harold Arlen Song Book* (Verve) | same |  | Vocal jazz |
| John Coltrane |  | released 1961; session date not found | Wikipedia | *Coltrane Jazz* (Atlantic) | same |  | Hard bop / post-bop |
| Stanley Turrentine |  | session date not found | JazzStandards.com listing: *Dearly Beloved* | *Dearly Beloved* (Blue Note) | same |  | Soul jazz |
| June Christy with the Lou Levy Sextet | Lou Levy | released 1977; session date not found | Wikipedia | *Impromptu* | same |  | Cool vocal |

### 308. Jeepers Creepers
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Paul Whiteman and His Swing Wing (**earliest found**) | Jack Teagarden vocal/tb, Allan Reuss g | 1938-12-08, New York | DAHR (via search snippet) | Decca 2222 |  | 2:45–3:15 | Swing / dance band |
| Louis Armstrong and His Orchestra |  | 1939-01-18, New York | Frémeaux / MusicBrainz via search | Decca 2267 | *Louis Armstrong Vol. 5: Jeepers Creepers* | 3:00 | Swing / vocal |
| Django Reinhardt / Stéphane Grappelli, Quintette du Hot Club de France |  | session date not found | JazzStandards.com listing: *Parisian Swing* |  |  |  | Gypsy jazz |
| Ethel Waters |  | session date not found | JazzStandards.com listing: *Stormy Weather* |  |  |  | Vocal swing |
| Count Basie and His Orchestra |  | session date not found | JazzStandards.com listing |  |  |  | Big band |

### 309. Love Letters
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Dick Haymes with Victor Young Orchestra (**earliest found**) |  | 1945-03-02, Los Angeles | DAHR via search snippet; Wikipedia | Decca 18699 | Haymes compilations | 3:00 | Vocal pop |
| Victor Young and His Orchestra |  | 1945-08-30 | search result (Decca 23468) | Decca 23468 |  |  | Orchestral |
| Sonny Rollins |  | session date not found | JazzStandards.com listing: *The RCA Years* | RCA | *The Essential Sonny Rollins: The RCA Years* |  | Hard bop |
| Diana Krall |  | released 2001; session date not found | JazzStandards.com listing: *The Look of Love* | *The Look of Love* | same |  | Contemporary vocal |
| Eddie Higgins Trio |  | session date not found | JazzStandards.com listing |  |  |  | Piano trio |

### 310. You Took Advantage of Me
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Paul Whiteman Orchestra, Bing Crosby (**earliest found**) |  | 1928-04-25 (single source) | Wikipedia |  | *Bing Crosby: 1926–1932* | 3:00 | Dance band |
| Billie Holiday |  | session date not found | JazzStandards.com listing: *Complete Verve Studio Master Takes* | Verve | same |  | Vocal jazz |
| Carmen McRae |  | session date not found | JazzStandards.com listing |  | *Sings Great American Songwriters* |  | Vocal jazz |
| Benny Carter (with Oscar Peterson) |  | session date not found | JazzStandards.com listing: *Cosmopolite* |  | *Cosmopolite: The Oscar Peterson Verve Sessions* |  | Swing / mainstream |
| Charlie Byrd |  | session date not found | JazzStandards.com listing: *Solo Flight* |  | *Solo Flight* |  | Guitar |

### 311. Secret Love
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Doris Day (**earliest found**) | Ray Heindorf cond. | 1953-08-05, Burbank | Wikipedia via search | Columbia single, Oct 1953 | *Calamity Jane* | 2:45 | Vocal pop |
| Dexter Gordon |  | live; session date not found | JazzStandards.com listing: *Live at Carnegie Hall* | *Live at Carnegie Hall* | same |  | Hard bop |
| Bing Crosby |  | session date not found | JazzStandards.com listing |  |  |  | Vocal pop |

### 312. I Wish I Knew
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Dick Haymes |  | 1945; session date not found | search result (discography) | Decca |  |  | Vocal pop |
| Harry James |  | 1945; session date not found | search result |  |  |  | Big band |
| John Coltrane |  | released 1963; session date not found | JazzStandards.com listing: *Ballads* | *Ballads* (Impulse!) | same |  | Post-bop ballad |
| Ahmad Jamal Trio |  | session date not found | JazzStandards.com listing: *Ahmad’s Blues* | *Ahmad’s Blues* | same |  | Piano trio |
| Jimmy Scott |  | session date not found | JazzStandards.com listing: *The Source* | *The Source* | same |  | Vocal jazz |

### 313. Well You Needn’t
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Thelonious Monk Trio (**earliest found**) | Gene Ramey b, Art Blakey d | 1947-10-24 (partly confirmed) | search result (Blue Note history) | Blue Note | *Genius of Modern Music, Vol. 1* | 3:00–3:20 | Bebop |
| Thelonious Monk Septet | Coleman Hawkins et al. | released 1957; session date not found | Search result: *Monk’s Music* (Riverside) | *Monk’s Music* | same |  | Hard bop |
| Miles Davis |  | session date not found | JazzStandards.com listing |  |  |  | Hard bop |
| Cannonball Adderley Quintet |  | session date not found | JazzStandards.com listing: *The Quintet Plus* |  |  |  | Hard bop |
| Jimmy Smith |  | session date not found | JazzStandards.com listing: *At the Organ, Vol. 3* |  |  |  | Soul jazz / organ |
| Poncho Sanchez |  | session date not found | JazzStandards.com listing: *Conga Caliente* |  |  |  | Latin jazz |

### 314. Soft Winds
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Benny Goodman Sextet (**earliest found**) | Charlie Christian g | 1939-11-22 (partly confirmed) | search results (discography; Columbia 35320) | Columbia 35320 | Goodman Sextet compilations | 2:50–3:20 | Swing small group |
| Art Blakey and the Jazz Messengers |  | 1954 (Cafe Bohemia live); session date not found | JazzStandards.com listing | *At the Cafe Bohemia, Vol. 1* | same |  | Hard bop |
| Herb Ellis |  | released 1958; session date not found | Wikipedia | *Nothing But the Blues* | same |  | Mainstream guitar |
| Dinah Washington |  | session date not found | JazzStandards.com listing | *What a Diff’rence a Day Makes* | same |  | Vocal jazz / R&B |
| Dorothy Ashby |  | released 1961 | Wikipedia | *Soft Winds* (Jazzland) | same |  | Harp jazz |

### 315. This Is Always
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Bobby Byrne and His Orchestra (**first**) |  | 1946-05 (day unconfirmed) | Wikipedia |  |  | 2:45–3:15 | Dance band |
| Harry James and His Orchestra (Buddy DeVito) |  | 1946-07-15 (search result) | search result |  |  |  | Big band |
| Charlie Parker Quartet with Earl Coleman |  | 1947-02-19 (database via search) | search result | Dial | *Charlie Parker on Dial* | 3:00 | Bebop vocal |
| Chet Baker |  | session date not found | JazzStandards.com listing |  | *The Very Best* |  | Cool / West Coast |
| King Pleasure |  | session date not found | JazzStandards.com listing |  |  |  | Vocalese |
| Joe Lovano |  | released 1992 | JazzStandards.com listing: *Universal Language* | *Universal Language* | same |  | Contemporary |

### 316. Good Morning Heartache
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Billie Holiday (**earliest found**) | Joe Guy tp, Joe Springer p, Tiny Grimes g, Sid Catlett d, strings | 1946-01-22, New York | Wikipedia | Decca | *Billie Holiday’s Greatest Hits* | 2:50–3:10 | Vocal jazz |
| Dinah Washington |  | 1958–60; session date not found | JazzStandards.com listing | Mercury |  |  | Vocal jazz / R&B |
| McCoy Tyner Trio |  | session date not found | JazzStandards.com listing: *Infinity* | *Infinity* |  |  | Post-bop |
| Etta Jones |  | session date not found | JazzStandards.com listing: *From the Heart* |  |  |  | Soul jazz vocal |
| Hank Crawford |  | session date not found | JazzStandards.com listing: *Wildflower* | *Wildflower* |  |  | Soul jazz |

### 317. Until the Real Thing Comes Along
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Andy Kirk and His Clouds of Joy, Pha Terrell (**earliest found**) |  | 1936-04-02 (earlier matrix 1936-03-11) | DAHR via search results | Decca 809 | *Jukebox Hits 1936–1949* | 3:00 | Swing / territory band |
| Sonny Stitt with Gene Ammons Band |  | 1949–52; session date not found | JazzStandards.com listing |  | *Stitt’s Bits* |  | Bebop |
| Dexter Gordon |  | released 1962?; session date not found | JazzStandards.com listing: *A Swingin’ Affair* | *A Swingin’ Affair* | same |  | Hard bop |
| Carmen McRae |  | session date not found | JazzStandards.com listing: *Fine and Mellow* |  |  |  | Vocal jazz |
| Sonny Criss |  | session date not found | JazzStandards.com listing: *Complete Imperial Sessions* |  |  |  | West Coast / bop |

### 318. The More I See You
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Dick Haymes |  | 1945; session date not found | Wikipedia | Decca |  |  | Vocal pop |
| Chet Baker |  | released 1958; session date not found | Wikipedia | *Chet Baker Sings: It Could Happen to You* | same |  | Cool vocal |
| Ramsey Lewis Trio |  | 1960–67; session date not found | JazzStandards.com listing |  | *In Person 1960–1967* |  | Soul jazz |
| Ella Fitzgerald and Jimmy Jones Trio |  | 1966-07 (live; date not verified) | Wikipedia (1967 release) | *Ella and Duke at the Côte d’Azur* | same |  | Vocal jazz |
| Nancy Wilson |  | session date not found | JazzStandards.com listing |  |  |  | Vocal jazz |

### 319. I’m a Fool to Want You
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Frank Sinatra (**first**) | Axel Stordahl arr., Ray Charles Singers | 1951-03-27, New York | Wikipedia | Columbia 39425 | Columbia-years compilations | 3:15 | Vocal pop |
| Frank Sinatra (Gordon Jenkins) |  | 1957-05-01, Hollywood | Wikipedia | *Where Are You?* (Capitol) | same |  | Vocal jazz |
| Billie Holiday |  | released 1958; session date not found | JazzStandards.com listing |  |  |  | Vocal jazz |
| Dexter Gordon |  | session date not found | JazzStandards.com listing: *Ballads* | *Ballads* |  |  | Hard bop |
| Donald Byrd |  | released 1962; session date not found | JazzStandards.com listing: *Royal Flush* | *Royal Flush* | same |  | Hard bop |
| Roy Hargrove |  | session date not found | JazzStandards.com listing: *Moment to Moment* |  |  |  | Contemporary |

### 320. Strike Up the Band
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Frank Crumit (**earliest found**) |  | 1927-10-25 (partly confirmed) | SecondHandSongs snippet, unverified | Victor |  | 2:45–3:15 | Vocal / dance band |
| Red Nichols and His “Strike Up the Band” Orchestra |  | 1930-01-17 | Wikipedia | Brunswick |  | 3:00 | Dixieland / hot dance |
| Victor Arden–Phil Ohman Orchestra |  | 1930-01-31 (search snippet) | search result (Victor BVE-58640) | Victor |  |  | Dance band |
| Ella Fitzgerald and Louis Armstrong |  | session date not found | JazzStandards.com listing |  | *Ella & Louis Sing Gershwin* |  | Vocal jazz |
| Stanley Turrentine and the Three Sounds |  | session date not found | JazzStandards.com listing | Blue Note | *The Complete Blue Hour Sessions* |  | Soul jazz |
| Sonny Stitt |  | session date not found | JazzStandards.com listing |  |  |  | Hard bop |
