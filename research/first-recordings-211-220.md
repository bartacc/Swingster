# Research notes: first recordings and recording dates (#211–#220)

These notes record how Swingster decides, for each tune in this batch, which recording was the
**first**, and how the recording dates in [`src/data/songs-211-220.ts`](../src/data/songs-211-220.ts)
were chosen. Written in November 2026.

**Status:** Spotify access is banned for this account, so **no Spotify track has been matched**.
Every song is written in the data file, but its `recordings` list is empty and marked
`// TODO pending Spotify match`. The candidates are listed under [Pending Spotify match](#pending-spotify-match).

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

### 217. When Your Lover Has Gone — `earliest-known`
- **Earliest dated:** Louis Armstrong, OKeh 41498, **1931-04-29** (DAHR) / 04-28 (Wikipedia). Month only.
- Ethel Waters and Her Ebony 4 and Benny Goodman also recorded in 1931 (JazzStandards.com); no dates found.
  "First jazz artist to record" (Chris Tyle) is not "first recording".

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
| Modern Jazz Quartet (**first**) | Lewis, Milt Jackson, Percy Heath, Kenny Clarke (see above) | 1954-12-23 | Wikipedia | Prestige PRLP 170 / 7057 | *Django* | 7:00 | Cool / chamber jazz |
| Modern Jazz Society (Lewis, Gunther Schuller) | J.J. Johnson, Stan Getz, Lucky Thompson | 1955 (year only) | JS | | *A Concert of Contemporary Music* | 4:00–6:00 | Third stream |
| Vince Guaraldi Trio | | 1956 (year only) | WP | | *Vince Guaraldi Trio* | 3:00–6:00 | Piano trio |
| Stan Kenton Orchestra | Charlie Mariano | 1959 (year only) | JS | Capitol | *Standards in Silhouette* | 4:00–6:00 | Big band |
| Gil Evans | | 1959 (year only) | WP | | *Great Jazz Standards* | 4:00–6:00 | Big band / cool |
| Art Farmer–Benny Golson Jazztet | John Lewis arr. | 1961 (year only) | JS | | *The Jazztet & John Lewis* | 4:00–7:00 | Hard bop |
| Joe Pass | | 1964 (year only) | WP | | *For Django* | 3:00–5:00 | Guitar |
| Grant Green | | 1965 (year only) | WP | Blue Note | *Idle Moments* | 4:00–7:00 | Soul jazz |
| Bill Evans / Eddie Gómez | | 1975 (year only) | WP, JS | | *Montreux III* | 4:00–7:00 | Piano duo, live |
| John Lewis (solo) | | 1999 (year only) | JS | | *Evolution* | 4:00–6:00 | Solo piano |

### 212. Tangerine
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Jimmy Dorsey Orch., O'Connell/Eberly (**earliest known**) | | 1941-12-10 | DAHR 70028, WP | Decca 4123 | *The Sweetest Sounds* (O'Connell, JS) | 3:00–3:15 | Swing, big band |
| Al Cohn / Zoot Sims | Kai Winding, George Wallington, Percy Heath, Art Blakey (per JS) | 1952 (year only) | JS | | *The Brothers* | 4:00–6:00 | Bebop / cool |
| Coleman Hawkins–Ben Webster | | 1957 (year only) | JS | Verve | *Coleman Hawkins Encounters Ben Webster* | 4:00–6:00 | Mainstream |
| Chet Baker | | date not found | JS | | *Jazz Moods – Cool* (compilation) | 3:00–5:00 | Cool / West Coast |
| Gene Ammons | | date not found | JS | | *Jug* | 4:00–6:00 | Soul jazz |
| Oliver Nelson | | date not found | JS | | *Main Stem* | 4:00–6:00 | Hard bop |
| Herb Alpert & the Tijuana Brass | | 1965 (year only) | JS | A&M | | 2:30–3:00 | Latin pop |
| Dave Brubeck Quartet (live) | | date not found | JS | | *The Great Concerts* | 4:00–8:00 | Cool, live |
| Eliane Elias | | date not found | JS | | *Dreamer* | 4:00–6:00 | Contemporary / Latin |

### 213. How Long Has This Been Going On?
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Bobbe Arnst (**earliest known**, partial) | | 1928 (year only) | originals.be | OKeh | | 2:45–3:15 | Show tune / early |
| Lee Wiley | Eddie Condon group, Bud Freeman, Joe Bushkin | 1939-11 (partial, one blog) | JS (personnel), blog | Liberty Music Shop | *Completists' Ultimate Collection Vol. 3* (JS) | 3:00–3:30 | Vocal jazz / Dixieland |
| Benny Goodman, Peggy Lee (vocal) | | 1941-11-13 | peggylee.com, musicfactsdb | Okeh 6562 | *Benny Goodman Featuring Peggy Lee* (JS) | 3:00–3:20 | Swing |
| Kai Winding / J.J. Johnson / Bennie Green | strings | 1954 (year only) | JS | Prestige | *With Strings* | 3:30–5:00 | Bebop |
| Stan Kenton–June Christy | Kenton, piano | 1955-05 | JS | Capitol | *Duet* | 3:00–4:00 | Vocal jazz |
| Frank Rosolino Quintet | Richie Kamuca, Vince Guaraldi, Monte Budwig, Stan Levey | 1957 (year only) | JS | | *Frank Rosolino Quintet* | 4:00–6:00 | West Coast |
| Chet Baker | Kenny Drew, Sam Jones, Dannie Richmond | 1958 (year only) | JS | Riverside | *Chet Baker Sings It Could Happen to You* | 3:00–4:00 | Cool vocal |
| René Thomas Quintet | Tootie Heath, Ted Kotick | 1960 (year only) | JS | Prestige | *Guitar Groove* | 4:00–6:00 | Hard bop |
| Sarah Vaughan | | 1978 (year only) | JS | | | 4:00–6:00 | Vocal jazz |
| Bill Charlap | Frank Wess | 2005 (year only) | JS | Blue Note | *Plays George Gershwin* | 4:00–6:00 | Contemporary |

### 214. Taking a Chance on Love
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Sammy Kaye Orch. (**earliest dated**) | Kaydets (voc) | 1940-11-12 | DAHR BS-057387 | Victor 27239 | | 2:45–3:15 | Sweet dance band |
| Benny Goodman Orch., Helen Forrest | Fletcher Henderson arr. | 1940-11-29 | 45worlds (CO 29177) | Columbia | *Benny Goodman & His Great Vocalists* | 2:50–3:15 | Swing |
| Teddy Powell, Ruth Gaylor | | 1941-01-09 | DAHR BS-058792 | Bluebird B-11016 | | 2:50–3:15 | Dance band |
| John Kirby Sextet | Charlie Shavers, Don Byas | 1944 (year only) | JS | | *Complete Associated Transcriptions Vol. 2* | 2:30–3:15 | Small-group swing |
| Ethel Waters / J.C. Heard | | 1946 (year only) | originals.be | Remington | | 3:00 | Vocal |
| Lester Young–Teddy Wilson | | date not found | JS | | *Pres & Teddy* | 3:00–5:00 | Swing / mainstream |
| Anita O'Day | | date not found | JS | Verve | *Anita Sings the Most* | 2:30–3:30 | Vocal jazz |
| Dave Brubeck Quartet | | date not found | JS | | *Jazz: Red, Hot and Cool* | 4:00–8:00 | Cool |
| Jane Monheit | | 2004 (year only) | JS | | *Taking a Chance on Love* | 3:30–5:00 | Contemporary vocal |

### 215. I Want to Be Happy
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Carl Fenton's Orch. (**earliest known**) | Billy Jones, Ernest Hare (voc, per WP) | 1924-06-26 | DAHR 13410 | Brunswick 2640 | | 2:45–3:15 | Early dance band |
| Chick Webb Orch. (Ella Fitzgerald voc per WP, partial) | | 1937-12-17 | DAHR 62886 | Decca 15039 (per WP) | *Strictly Jive* (JS) | 2:45–3:15 | Swing |
| Glenn Miller Orch. | | 1939 (year only) | WP | Bluebird | *The Glenn Miller Story Vol. 5–6* (JS) | 2:45–3:15 | Swing |
| Edmond Hall / Teddy Wilson | | 1944 (year only) | JS | | *Piano Solos* | 3:00–4:00 | Swing small group |
| Lester Young–Nat Cole–Buddy Rich | | 1946-03/04 (partial) | WP album listing | Clef / Norgran | *Lester Young Trio* | 3:45–4:00 | Mainstream |
| Stan Getz & Oscar Peterson Trio | | 1957 (year only) | JS | Verve | *Stan Getz and the Oscar Peterson Trio* | 4:00–6:00 | Cool / bop |
| Roy Eldridge | | date not found | JS | | *Little Jazz Giant* | 3:00–5:00 | Swing / bop |
| June Christy | | date not found | JS | | *Gone for the Day / Fair and Warmer* | 2:30–3:15 | Vocal jazz |
| Paul Bley | | date not found | JS | | *Paul Bley* | 4:00–8:00 | Free / piano |
| Orrin Evans Trio | | date not found | JS | | *Déjà Vu* | 4:00–7:00 | Contemporary |

### 216. Wave
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Antonio Carlos Jobim (**earliest known**) | Claus Ogerman arr., Urbie Green | 1967 (sessions May 22–24, June 15) | WP, AAJ | A&M/CTI *Wave* | *Wave* | 3:00–3:15 | Bossa nova |
| Stanley Turrentine | | 1969 (year only) | JS | Blue Note | *Blue Note Plays Jobim* (JS) / *Another Story* | 4:00–6:00 | Soul jazz |
| Oscar Peterson (German ensemble) | | 1969 (year only, per JS) | JS | MPS | *The Will to Swing* | 3:00–5:00 | Piano / large ensemble |
| Paul Desmond Quartet (Ed Bickert) | | 1975 (year only, live) | JS | | *The Paul Desmond Quartet Live* | 4:00–7:00 | Cool, live |
| Buddy Rich Big Band | Alan Broadbent arr. | date not found | JS | | *Stick It!* | 4:00–6:00 | Big band |
| Ella Fitzgerald | | 1981 (year only) | JS | Pablo | *Ella Abraça Jobim* | 3:00–5:00 | Vocal jazz |
| Duke Ellington Orchestra | | date not found | JS | | *Continuum* | 3:00–5:00 | Big band |
| Sergio Mendes & Brasil '66 | | date not found | JS | A&M | | 2:30–3:30 | Bossa pop |

### 217. When Your Lover Has Gone
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Louis Armstrong Orch. (**earliest dated**) | Preston Jackson, Lester Boone, George James, Albert Washington, Charlie Alexander, Mike McKendrick, Tubby Hall (blog) | 1931-04 (04-28/29) | DAHR W404873, WP | OKeh 41498 | *The Big Band Recordings 1930–1932* (compilation) | 3:00–3:15 | Hot jazz |
| Ethel Waters & Her Ebony 4 | | 1931 (year only) | JS | | | 2:45–3:15 | Early vocal |
| Benny Goodman | | 1931 (year only) | JS | | | 2:45–3:15 | Dance band |
| Frank Sinatra | Nelson Riddle | 1955 release; session not found | JS | Capitol | *In the Wee Small Hours* | 3:20 | Vocal / concept album |
| Art Blakey | | date not found | JS | Blue Note | *A Night in Tunisia* | 4:00–8:00 | Hard bop |
| Ella Fitzgerald | Nelson Riddle | 1961-11 (partial) | JS; sessions Nov 1961 | Verve | *Ella Swings Brightly with Nelson* | 2:30–3:00 | Vocal jazz |
| Sarah Vaughan & Count Basie | | 1962 (year only) | JS | | | 3:00–4:00 | Big band vocal |
| Ben Webster | | date not found | JS | | *Music for Loving* | 4:00–6:00 | Mainstream ballad |
| Carmen McRae | | date not found | JS | | *Finest Hour* | 3:00–5:00 | Vocal jazz |
| Wild Bill Davis / Eddie "Lockjaw" Davis | Billy Butler, Oliver Jackson | 1976 (year only, per title) | JS | Black & Blue | *All Right, OK, You Win* | 4:00–7:00 | Organ jazz |

### 218. Confirmation
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Dizzy Gillespie small group (**first**) | Lucky Thompson (jazz.com), Milt Jackson, Al Haig per partial sources | 1946-02 (day uncertain) | WP | Dial | | 2:45–3:15 | Bebop |
| Parker / Gillespie, Carnegie Hall | John Lewis | 1947 (year only) | JS, WP | Roost / Savoy | *Diz 'N Bird at Carnegie Hall* | 3:00–4:00 | Bebop, live |
| Charlie Parker Quartet | Al Haig, Percy Heath, Max Roach | 1953 (JS: Aug 4; WP: July) | JS, WP | Verve | *Confirmation: Best of the Verve Years* / *Now's the Time* | 3:00–3:30 | Bebop |
| Ben Webster with MJQ (Birdland) | | 1953 (year only) | JS | | *1953: An Exceptional Encounter* | 4:00–6:00 | Live, mainstream |
| Art Blakey Quintet (Birdland) | Clifford Brown, Lou Donaldson, Horace Silver | 1954 (year only) | JS | Blue Note | *A Night at Birdland Vol. 2* | 5:00–8:00 | Hard bop |
| Jimmy Smith | | date not found | JS | Blue Note | *House Party* | 5:00–9:00 | Organ |
| Sonny Stitt | | date not found | JS | | *Stitt Plays Bird* | 3:00–5:00 | Bebop |
| Modern Jazz Quartet | | 1974 (year only) | WP | Atlantic | *The Complete Last Concert* | 5:00–8:00 | Live |
| Sheila Jordan | Cameron Brown, Alan Pasqua, Beaver Harris | 1975 (year only) | JS | | *Confirmation* | 3:00–5:00 | Vocal jazz |

### 219. Lester Leaps In
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Count Basie's Kansas City Seven (**first**) | Lester Young, Buck Clayton, Dicky Wells, Freddie Green, Walter Page, Jo Jones | 1939-09-05 | JS, WP | Vocalion 5118 | *Lester Leaps In* (JS) | 2:45–3:15 | Swing, small group |
| Jazz at the Philharmonic | Lester Young, Charlie Parker, Roy Eldridge, Flip Phillips, Buddy Rich | 1949 (year only) | JS | Verve | *Bird: Complete on Verve* | 5:00–10:00 | Swing / bop, live |
| Ella Fitzgerald | | 1957 (year only) | JS | | | 3:00–5:00 | Vocal / scat |
| Count Basie at Newport, with Lester Young | Jo Jones | 1957 (year only) | JS | Verve | *Count Basie at Newport* | 3:30–6:00 | Big band, live |
| Gil Evans | | 1958 (year only) | WP | Pacific Jazz | *New Bottle, Old Wine* | 3:30–5:00 | Arranged big band |
| Harry James | | 1960 (year only) | WP | MGM | *Harry James... Today* | 3:00–4:00 | Big band |
| Sonny Stitt | | date not found | JS | | *Salt and Pepper* | 4:00–7:00 | Bebop |
| Zoot Sims (live at E.J.'s) | | date not found | JS | | *Recorded Live at E.J.'s* | 5:00–8:00 | Mainstream |
| Larry Vuckovich, Jon Hendricks | | date not found | JS | | *Reunion* | 4:00–6:00 | Vocalese |

### 220. Ev'ry Time We Say Goodbye
| Performer | Personnel | Session | Source | Original release | Spotify album (likely) | Length | Style |
|---|---|---|---|---|---|---|---|
| Benny Goodman Quintet, Peggy Mann (**earliest known**) | Red Norvo, Teddy Wilson, Sid Weiss, Morey Feld | 1944-11-16 | CJS | Columbia | *Small Groups: 1941–1945* (JS) | 3:00–3:15 | Swing |
| Teddy Wilson Quintet, Maxine Sullivan | Charlie Shavers, Red Norvo, Billy Taylor, Morey Feld | 1945-01-15 | CJS | | *1942–1945* (Classics) | 3:00 | Swing |
| Jeri Southern | Dave Barbour Trio | 1954-02-18 | CJS | Decca | | 3:00 | Vocal |
| June Christy / Stan Kenton (piano) | | 1955-05-19 | CJS | Capitol | *Duet* | 3:15–4:00 | Vocal jazz |
| Ella Fitzgerald | Buddy Bregman orch. | 1956-02-07 | CJS | Verve | *Ella Fitzgerald Sings the Cole Porter Songbook* | 4:00–5:00 | Vocal jazz |
| Sonny Rollins Quartet | Sonny Clark, Percy Heath, Roy Haynes | 1957-06-11 | CJS | Contemporary | *Sonny Rollins: The Sound of Sonny*? (JS lists it under Riverside) | 3:00–6:00 | Hard bop |
| John Coltrane Quartet | McCoy Tyner, Steve Davis, Elvin Jones | 1960-10-26 | CJS | Atlantic | *My Favorite Things* | 4:00–5:00 | Modal |
| Joe Williams with Count Basie | | 1960-12-14 | CJS | Roulette | *The Best of Joe Williams* (JS) | 3:00–4:00 | Big band vocal |
| Shelly Manne & His Men | Conte Candoli, Richie Kamuca, Russ Freeman | 1961-03-05 | CJS | Contemporary | *At the Manne-Hole Vol. 2* | 5:00–8:00 | West Coast, live |
| Bill Evans Trio with Warne Marsh | Eddie Gomez, Eliot Zigmund | 1977-03-28 | CJS | | | 5:00–9:00 | Post-bop / cool |
| Kurt Elling | Laurence Hobgood | 1998-01 | CJS | Blue Note | *This Time It's Love* | 4:00–6:00 | Contemporary vocal |

Notes: The Sonny Rollins row's album is uncertain (JazzStandards.com's recommendation names *The Sound of Sonny*, Riverside, 1957; CJS gives 1957-06-11, which should be checked against the album's sessions). Several "Original release" entries come from memory-free sources only where cited; blanks mean not found.
