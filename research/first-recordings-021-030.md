# Research notes: first recordings and recording dates (tunes #21–#30)

These notes record how Swingster decides, for each tune in this batch, which recording was the
**first**, and which session dates back each candidate version for
[`src/data/songs-021-030.ts`](../src/data/songs-021-030.ts). They were written in November 2026.

**Status:** the Spotify search API was rate-limited for the shared app (`retry-after` of about
82,000 seconds, roughly 23 hours) on the first search call of this batch, before any track had been
matched. The `.ts` file therefore has every song's metadata, facts, sources and `firstRecording`, but
**no recordings yet**. Every candidate version is listed under [Pending Spotify match](#pending-spotify-match)
with its documented session date and the Spotify album it is most likely on.

## Method

**Sources, in order of reliance**

| Source | Used for | Notes |
|---|---|---|
| [JazzStandards.com](https://www.jazzstandards.com/compositions/index.htm) song pages | Song history, origin, "Recommendations for This Tune" | Gives chart history, but rarely exact session dates. |
| [ClassicJazzStandards.com](https://www.classicjazzstandards.com/songs/songs-alphabetical-order/) (CJS) song pages | Dated recording lists (YYYY.MM.DD), personnel | The main source for session dates. All 10 tunes have a page; "The Way You Look Tonight" is at the irregular slug `the-way-look-tonight-1`. |
| Wikipedia song and album articles | First recordings (Tenderly, These Foolish Things), Les Paul and Basie album dates | |
| [UCSB DAHR](https://adp.library.ucsb.edu/) | 78-rpm session dates and matrix numbers (via search-result listings; the site returned 403 to direct fetches) | Oh, Lady Be Good!, Embraceable You, I'll Remember April, Love for Sale |
| SecondHandSongs | Not browsed (bot check). One search snippet only. | |

**Certainty labels and rules** are the same as for tunes #1–#20: `documented` only when a source
explicitly says this recording was the first; otherwise `earliest-known`. Dates are session dates,
never Spotify release dates. Expected track lengths below: a 10-inch 78 side runs about 2:20–3:30, a
12-inch side up to about 4:50; LP-era lengths are given as rough ranges to help spot the right take.

## Per-song findings

### 21. How High the Moon — `earliest-known`
- **Earliest:** Benny Goodman and His Orchestra (Helen Forrest, vocal), **1940-02-07**, Columbia
  35391. The revue opened the next day (1940-02-08).
- CJS and Wikipedia both give 1940-02-07. Wikipedia calls it "the earliest recorded hit version",
  which is not an explicit "first", hence `earliest-known`. Mitchell Ayres recorded it one day later
  (1940-02-08, CJS).

### 22. Oh, Lady Be Good! — `earliest-known`
- **Earliest:** Carl Fenton and His Orchestra (Walter Haenschen's Brunswick studio band),
  **1924-12-11**, Brunswick 2790.
- CJS and Wikipedia (citing 78discography.com) give 1924-12-11; a DAHR listing of the Australian
  Brunswick 2790 pressing carries the same date. A SecondHandSongs search snippet calls it the first
  recording, but the site couldn't be checked directly, so the label stays `earliest-known`.
- Later the same month: Ben Bernie (Vocalion, 1924-12-18, DAHR) and Paul Whiteman (Victor,
  1924-12-29, CJS).

### 23. Take the "A" Train — `documented`
- **First:** Duke Ellington and His Famous Orchestra, **1941-01-15**, RCA studios, Hollywood
  (instrumental).
- CJS states that the band recorded it "for the first time" on 1941-01-15, and that the
  commercially issued Victor 27380 is a different recording from 1941-02-15. JazzStandards.com only
  mentions the February session.
- The January recording is unlikely to be on Spotify under a clear label; any match must be checked
  against the date, not just the title. The February Victor side is the version to include.

### 24. Embraceable You — `earliest-known`
- **Earliest:** Red Nichols and His Orchestra (Dick Robertson, vocal), **1930-10-23**, Brunswick
  4957 (matrix E34958), with "I Got Rhythm" on the flip side.
- CJS lists it under the name "The Captivators"; DAHR lists the same date under Red Nichols. The show
  opened 1930-10-14. No source says it was first.

### 25. On Green Dolphin Street — `earliest-known`
- **Earliest:** Jimmy Dorsey and His Orchestra (Bill Lawrence, vocal), **1947** (year only).
- Wikipedia lists it as the earliest version ("soundtrack" tie-in; charted at No. 25 in January 1948).
  CJS gives 1947.10.15 in its "date of recording" column, but that is exactly the film's New York
  release date, so it was not used. No session date or matrix was found.
- A Wikipedia talk page asks about a 1947 Mel Tormé version; nothing confirms it.

### 26. Tenderly — `documented`
- **First:** Dick Farney, **1947-06-15**.
- Wikipedia: "first recorded by Brazilian singer and pianist Dick Farney on June 15, 1947"
  (citing Billboard, 19 July 1947), with Sarah Vaughan's Musicraft recording (1947-07-02, CJS and
  Wikipedia) as the second. JazzStandards.com and CJS only discuss Vaughan's, and Vaughan reportedly
  believed hers was first.

### 27. The Way You Look Tonight — `earliest-known`
- **Earliest:** Guy Lombardo and His Royal Canadians (Carmen Lombardo, vocal), **1936-07-24** (CJS).
- Fred Astaire recorded his No. 1 version on **1936-07-26** in Los Angeles (CJS; Wikipedia citing
  Brian Rust and 78discography.com, Brunswick 7717). Neither is called "first" by any source.

### 28. These Foolish Things — `documented`
- **First:** Leslie "Hutch" Hutchinson, **1936** (year only).
- Wikipedia (citing Maschwitz's 1957 memoir): Hutch found the song on a piano at the BBC, recorded
  it, and "This first recording by Hutch" made it a hit; Wikipedia says HMV.
- **Conflict:** a 45worlds listing has a Hutch recording on Parlophone F 373 dated February 1936. Hutch
  recorded for both EMI labels. No exact session date found, so only the year is used.
- Earliest dated jazz recording on CJS: Benny Carter Orchestra, London, 1936-04-15.

### 29. I'll Remember April — `earliest-known`
- **Earliest:** Woody Herman and His Orchestra (Woody Herman, vocal), **1941-08-28**, Los Angeles,
  Decca matrix DLA 2706, Decca 4135.
- CJS and DAHR agree. The film was released in February 1942. JazzStandards.com mentions early
  versions by Martha Tilton, Bing Crosby (1944-07-07 per Wikipedia) and the King Cole Trio, all later.

### 30. Love for Sale — `earliest-known`
- **Earliest:** Fred Waring's Pennsylvanians (Three Waring Girls, vocal), **1930-12-24**, New York,
  Victor matrix BVE-67733, Victor 22598.
- CJS and DAHR agree. The show opened 1930-12-08.
- **Unresolved:** songswithearlierhistories.com mentions a Jack Hylton recording from "February 1930",
  before the show existed; no other source confirms it, and it was not used.

## Pending Spotify match

None of these has a Spotify ID yet. For each: performer (key personnel) · session date (source) ·
original release · likely Spotify album(s) · expected length. Run `npm run tracks:search` when the ban
lifts, match by album and length, and add the recordings to the `.ts` file with the dates below.

CJS URLs: `https://www.classicjazzstandards.com/songs/<slug>/` with slugs `how-high-the-moon`,
`oh-lady-be-good`, `take-the-a-train`, `embraceable-you`, `on-green-dolphin-street`, `tenderly`,
`the-way-look-tonight-1`, `these-foolish-things`, `i-ll-remember-april`, `love-for-sale`.

### 21. How High the Moon
| Performer (personnel) | Recorded | Source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|
| Benny Goodman Orch. (Helen Forrest, voc) — **first** | 1940-02-07 | CJS, [Wikipedia](https://en.wikipedia.org/wiki/How_High_the_Moon) | Columbia 35391 | Goodman Columbia compilations (1940) | 2:40–3:20 | Swing |
| King Cole Trio (Nat Cole, Oscar Moore, Johnny Miller) | 1947-08-13 | CJS | Capitol 78 | King Cole Trio Capitol compilations | 2:30–3:20 | Vocal jazz / piano trio |
| Ella Fitzgerald (Ray Brown, b) | 1947-12-20 | CJS | Decca 78 | Decca-era compilations | 2:40–3:30 | Vocal jazz (bebop scat) |
| Stan Kenton Orch. (June Christy, voc) | **1947-12** | CJS gives 12-21 in one table and 12-31 in another | Capitol 78 | Kenton Capitol compilations | 2:40–3:30 | Progressive big band |
| Erroll Garner Trio (John Simmons, Shadow Wilson) | 1950-10-07 | CJS | Columbia | Garner Columbia compilations | 3:00–5:00 | Piano trio |
| Les Paul & Mary Ford | 1951-01-04, home studio, Queens | CJS, [Wikipedia](https://en.wikipedia.org/wiki/How_High_the_Moon) | Capitol 1451 | Capitol hits compilations | ~2:10 | Pop / multi-track guitar |
| Art Tatum, Lionel Hampton, Buddy Rich | 1955-08-01 | CJS | Clef/Verve | *The Tatum Group Masterpieces, Vol. 3* | 5:00–8:00 | Swing / mainstream |
| Count Basie Orch. (live, Gothenburg) | 1956-09-07 | CJS, [Wikipedia](https://en.wikipedia.org/wiki/Basie_in_London) | *Basie in London* (Verve MGV-8199) | *Basie in London* | 3:00–6:00 | Big band (live) |
| Sarah Vaughan (Jimmy Jones, Richard Davis, Roy Haynes) | 1957-08-06, Mister Kelly's, Chicago | CJS | *At Mister Kelly's* (EmArcy) | *At Mister Kelly's* | 3:00–6:00 | Vocal jazz (live) |
| Chet Baker (Pepper Adams, Bill Evans, Kenny Burrell, Paul Chambers, Connie Kay) | 1958-12-30 | CJS | *Chet* (Riverside) | *Chet* | 3:00–6:00 | Cool jazz |
| Ella Fitzgerald (Paul Smith, Jim Hall) | 1960-02-13, Deutschlandhalle, Berlin | CJS | *Ella in Berlin* (Verve) | *Ella in Berlin: Mack the Knife* | ~7:00 | Vocal jazz (live scat) |
| Jaki Byard (George Benson, Ray Nance, Ron Carter, Richard Davis, Alan Dawson) | 1968-04-02 | CJS | *Jaki Byard with Strings!* (Prestige) | *Jaki Byard with Strings!* or *Solo/Strings* | 4:00–8:00 | Post-bop |
| Stéphane Grappelli & McCoy Tyner | 1990-04-18 | CJS | *One on One* (Milestone) | *One on One* | 3:00–7:00 | Contemporary duo |

### 22. Oh, Lady Be Good!
| Performer (personnel) | Recorded | Source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|
| Carl Fenton Orch. — **first** | 1924-12-11 | CJS, [Wikipedia](https://en.wikipedia.org/wiki/Oh,_Lady_Be_Good!) | Brunswick 2790 | Gershwin-era compilations, if any | 2:50–3:30 | 1920s dance band |
| Paul Whiteman Orch. | 1924-12-29 | CJS | Victor 78 | Whiteman Victor compilations | 2:50–3:30 | 1920s dance band |
| Cliff Edwards (voc, uke) | 1925-01-02 | Wikipedia (Gioia); CJS has 1925.01.?? | Pathé/Perfect 78 | Cliff Edwards compilations | 2:40–3:20 | 1920s vocal |
| Django Reinhardt / Quintette du Hot Club de France (Grappelli) | 1934-12-28, Paris | CJS | Ultraphone 78 | *First Recordings* or QHCF 1934–35 compilations | 2:30–3:10 | Gypsy jazz |
| Benny Goodman Trio (Teddy Wilson, Gene Krupa) | 1936-04-27 | CJS, Wikipedia | Victor 78 (B-side of "China Boy") | Goodman Trio/Quartet Victor sessions | 2:30–3:20 | Swing (small group) |
| Jones-Smith Incorporated (Carl Smith, Lester Young, Count Basie, Walter Page, Jo Jones) | 1936-10-09, Chicago | CJS | Vocalion 78 | Lester Young / Basie 1936 compilations | 3:00–3:20 | Kansas City swing |
| Jazz at the Philharmonic (Charlie Parker, Lester Young, Willie Smith) | 1946-01-28, Philharmonic Auditorium, L.A. | CJS | Clef/Mercury JATP | JATP / Parker Verve compilations | 6:00–11:00 | Bebop jam (live) |
| Ella Fitzgerald (Bob Haggart Orch.) | 1947-03-19 | CJS | Decca 78 | Decca-era compilations | 3:00–3:20 | Vocal jazz (scat) |
| Tadd Dameron (Fats Navarro, Allen Eager, Curley Russell, Kenny Clarke) | 1948-08-29 | CJS | Royal Roost broadcast | *Fats Navarro Featured with the Tadd Dameron Band* | 4:00–8:00 | Bebop |
| Jimmy Smith Trio (Thornel Schwartz, Bay Perry) | 1956-02-18 | CJS | Blue Note | *A New Sound, A New Star* | 3:00–6:00 | Organ jazz |
| Slim Gaillard | 1959-04-15 | CJS | Dot | *Slim Gaillard Rides Again* | 2:00–4:00 | Vocal jive |
| Oscar Peterson Trio (Ray Brown, Ed Thigpen) | 1959-07 | CJS | *Plays the George Gershwin Song Book* (Verve) | same | 2:00–4:00 | Piano trio |
| Kenny Burrell (Tina Brooks, Bobby Timmons, Ben Tucker, Art Blakey) | 1959-08-25, Five Spot, NYC | CJS | *On View at the Five Spot Cafe* (Blue Note) | same | 6:00–12:00 | Hard bop (live) |
| Tommy Flanagan Trio (Peter Washington, Lewis Nash) | 1993-07-30 | CJS | *Lady Be Good... For Ella* (Groovin' High/Verve) | same | 4:00–8:00 | Contemporary piano trio |

### 23. Take the "A" Train
| Performer (personnel) | Recorded | Source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|
| Duke Ellington Famous Orch. (Ray Nance, tp; Ben Webster; Jimmy Blanton) | 1941-02-15, Hollywood | CJS, JazzStandards.com | Victor 27380 | *Never No Lament: The Blanton–Webster Band* | 2:50–3:00 | Swing (big band) |
| Duke Ellington Famous Orch. — **first** (January instrumental) | 1941-01-15, Hollywood | CJS | Not issued commercially at the time | Unknown; only with a dated track title | 2:30–3:30 | Swing |
| Oscar Peterson Trio (Barney Kessel, Ray Brown) | 1952-12-01 | CJS | Clef | *Plays Duke Ellington* | 2:30–4:00 | Piano trio |
| Clifford Brown–Max Roach Quintet (Harold Land, Richie Powell, George Morrow) | 1955-02-23 | CJS | *Study in Brown* (EmArcy) | *Study in Brown* | 4:00–4:30 | Hard bop |
| Betty Roché (Conte Candoli, Eddie Costa) | 1956-04 | CJS | *Take the "A" Train* (Bethlehem) | same | 2:30–4:00 | Vocal jazz / bop |
| Ella Fitzgerald with Duke Ellington Orch. | 1957-06-24 | CJS | *Ella Fitzgerald Sings the Duke Ellington Song Book* (Verve) | same | 3:00–7:00 | Vocal jazz / big band |
| Clark Terry (Britt Woodman, Paul Gonsalves, Tyree Glenn) | 1957-09-06 | CJS | *Duke with a Difference* (Riverside) | same | 3:00–6:00 | Mainstream / hard bop |
| Stuff Smith Quartet (John Eaton) | 1959-10-22 | CJS | *Cat on a Hot Fiddle* (Verve) | same | 3:00–5:00 | Swing violin |
| Duke Ellington Orch. | 1960-06-28 | CJS | *Piano in the Background* (Columbia) | same | 3:00–5:00 | Big band |
| Kenny Burrell (Snooky Young, Jerome Richardson, Jimmy Smith) | 1975-02-05 | CJS | *Ellington Is Forever, Vol. 2* (Fantasy) | same | 4:00–8:00 | Guitar/organ jazz |
| Sun Ra (solo piano) | 1977-11-24, Teatro La Fenice, Venice | CJS | *Solo Piano Recital* (Horo) | same | 3:00–8:00 | Avant-garde |
| Joe Henderson (Wynton Marsalis, Stephen Scott, Christian McBride, Gregory Hutchinson) | 1991-09-06 | CJS | *Lush Life: The Music of Billy Strayhorn* (Verve) | same | 4:00–6:00 | Contemporary post-bop |

### 24. Embraceable You
| Performer (personnel) | Recorded | Source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|
| Red Nichols Orch. (Dick Robertson, voc; Goodman, Miller, Krupa) — **first** | 1930-10-23 | CJS, DAHR (matrix E34958) | Brunswick 4957 | Red Nichols Brunswick compilations | 2:50–3:20 | Early jazz / dance band |
| Bobby Hackett Orch. (Pee Wee Russell, Eddie Condon) | 1939-04-13 | CJS | Vocalion 78 | Bobby Hackett 1938–40 compilations | 2:40–3:20 | Dixieland / swing |
| King Cole Trio | 1943-12-15 | CJS | Capitol 78 | King Cole Trio compilations | 2:40–3:20 | Vocal jazz |
| Billie Holiday (Eddie Heywood Orch.) | 1944-04-01 | CJS | Commodore 78 | *The Complete Commodore Recordings* / *The Commodore Master Takes* | 2:50–3:10 | Vocal jazz |
| Frank Sinatra (Axel Stordahl) | 1944-12-19 | CJS | Columbia 78 | Sinatra Columbia compilations | 2:50–3:20 | Vocal pop |
| Charlie Parker Quintet (Miles Davis, Duke Jordan, Tommy Potter, Max Roach) | 1947-10-28, New York | CJS | Dial 78 | *The Complete Dial Sessions* / Dial master takes | 3:20–4:00 (two takes exist) | Bebop |
| Sarah Vaughan (Jimmy Jones, Joe Benjamin, Roy Haynes) | 1954-12-18 | CJS | *Sarah Vaughan* (EmArcy, with Clifford Brown) | *Sarah Vaughan (with Clifford Brown)* | 4:00–5:30 | Vocal jazz |
| Clifford Brown with Strings | **1955-01** | CJS gives 1955-01-20; album sessions 18–20 Jan, so month only (as in batch 001-020) | *Clifford Brown with Strings* (EmArcy) | same | 3:00–3:30 | Ballad / strings |
| Chet Baker Trio (Dave Wheat, Russ Savakus) | 1957-12-09 | CJS | Issued much later (*Embraceable You*, Pacific Jazz) | *Embraceable You* | 3:00–6:00 | Cool jazz (vocal) |
| Ornette Coleman Quartet (Don Cherry, Charlie Haden, Ed Blackwell) | 1960-07-26 | CJS | *This Is Our Music* (Atlantic) | same | 4:30–5:00 | Free jazz |
| Eric Kloss (Don Patterson, Pat Martino, Billy James) | 1965-09-01 | CJS | *About Time* (Prestige) | same | 4:00–7:00 | Soul jazz / organ |
| George Cables Trio (John Heard, Ralph Penland) | 1987-02-27 | CJS | *By George* (Contemporary) | same | 4:00–8:00 | Contemporary piano trio |

### 25. On Green Dolphin Street
| Performer (personnel) | Recorded | Source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|
| Jimmy Dorsey Orch. (Bill Lawrence, voc) — **first** | 1947 | Wikipedia; CJS date rejected (see above) | MGM 78 | Dorsey compilations | 2:40–3:20 | Big band (vocal) |
| Urbie Green Septet (Jimmy Lyon, celeste; Oscar Pettiford) | 1955-01-12 | CJS | Blue Note 10" | *Urbie Green Septet* / Blue Note compilations | 3:00–4:30 | Cool / mainstream |
| Miles Davis Sextet (Adderley, Coltrane, Evans, Chambers, Cobb) | 1958-05-26 | CJS | *Jazz Track* (Columbia) | *1958 Miles* / *Jazz Track* | ~9:50 | Modal / hard bop |
| Bill Evans Trio (Paul Chambers, Philly Joe Jones) | 1959-01-19 | CJS | Riverside, issued 1977 | *On Green Dolphin Street* | 5:00–6:00 | Piano trio |
| Eric Dolphy Quintet (Freddie Hubbard, Jaki Byard) | 1960-04-01 | CJS | *Outward Bound* (Prestige/New Jazz) | same | 5:30–6:30 | Avant-garde / post-bop |
| Nancy Wilson & George Shearing Quintet | 1960-07-05 | CJS | *The Swingin's Mutual!* (Capitol) | same | 2:00–3:00 | Vocal jazz |
| Milt Jackson & Oscar Peterson Trio | 1961-09-15 | CJS | *Very Tall* (Verve) | same | 7:00–8:00 | Mainstream |
| Mark Murphy | 1961-09-19 | CJS | *Rah* (Riverside) | same | 2:30–3:30 | Vocal jazz |
| Al Grey Septet (Bobby Hutcherson) | 1962-02-19 | CJS | *Snap Your Fingers* (Argo) | same | 4:00–7:00 | Hard bop |
| Joe Henderson (Wynton Kelly, Paul Chambers, Jimmy Cobb) | 1968-04-21, Baltimore | CJS | *Four* (Verve, issued 1994) | same | 8:00–12:00 | Post-bop (live) |
| Herbie Hancock (solo) | 1978-10-25 | CJS | *The Piano* (CBS/Sony Japan) | same | 4:00–7:00 | Solo piano |
| Stan Getz Quartet (Kenny Barron, Rufus Reid, Victor Lewis) | 1987-07-06, Montmartre, Copenhagen | CJS | *Anniversary!* or *Serenity* (EmArcy) | same | 8:00–12:00 | Contemporary (live) |

### 26. Tenderly
| Performer (personnel) | Recorded | Source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|
| Dick Farney — **first** | 1947-06-15 | [Wikipedia](https://en.wikipedia.org/wiki/Tenderly) | 78 (label not found) | Farney compilations | 2:40–3:20 | Vocal ballad |
| Sarah Vaughan (George Treadwell Orch., Jimmy Jones) | 1947-07-02 | CJS, Wikipedia | Musicraft 78 | Musicraft-era compilations | 2:50–3:20 | Vocal jazz |
| Woody Herman Orch. (Gene Ammons, Serge Chaloff) | 1949-07-20 | CJS | Capitol 78 | Herman Capitol compilations | 2:40–3:20 | Big band |
| Oscar Peterson (Ray Brown) | 1950-03 | CJS; JazzStandards.com calls it the first jazz recording | Mercury/Clef 78 | early Peterson compilations | 2:40–3:20 | Piano |
| Rosemary Clooney (Percy Faith Orch.) | 1951-11-21 | CJS | Columbia 78 | Clooney Columbia compilations | 2:50–3:20 | Vocal pop |
| Nat King Cole (Nelson Riddle) | 1953-01-27 | CJS | Capitol | Cole Capitol compilations | 2:40–3:20 | Vocal pop |
| Ben Webster (Oscar Peterson, Herb Ellis, Ray Brown, Alvin Stoller) | 1953-12-08 | CJS | *King of the Tenors* (Norgran) | same | 3:00–4:00 | Swing ballad |
| Ella Fitzgerald & Louis Armstrong (Oscar Peterson) | 1956-08-16 | CJS | *Ella and Louis* (Verve) | same | 5:00–5:30 | Vocal jazz |
| Duke Ellington Orch. | 1957-09-09 | CJS | *Ellington Indigos* (Columbia) | same | 4:00–6:00 | Big band ballad |
| Bill Evans Trio (Sam Jones, Philly Joe Jones) | 1958-12-15 | CJS | *Everybody Digs Bill Evans* (Riverside) | same | 3:30–4:00 | Piano trio |
| Eric Dolphy (solo alto) | 1960-12-21 | CJS | *Far Cry* (New Jazz) | same | 4:00–4:30 | Avant-garde |
| Phineas Newborn Jr. (Ray Brown, Elvin Jones) | 1969-02-13 | CJS | *Harlem Blues* (Contemporary) | same | 4:00–7:00 | Piano trio |
| Gary Burton & Friends (Fred Hersch, John Scofield) | 1996-10-05 | CJS | *Departure* (Concord) | same | 5:00–8:00 | Contemporary |

### 27. The Way You Look Tonight
| Performer (personnel) | Recorded | Source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|
| Guy Lombardo (Carmen Lombardo, voc) — **first** | 1936-07-24 | CJS | 78 | Lombardo compilations | 2:40–3:20 | Sweet dance band |
| Fred Astaire (Johnny Green Orch.) | 1936-07-26, Los Angeles | CJS, [Wikipedia](https://en.wikipedia.org/wiki/The_Way_You_Look_Tonight) | Brunswick 7717 | Astaire 1930s compilations / *Swing Time* | 2:50–3:20 | Vocal (film) |
| Teddy Wilson Orch. (Billie Holiday, voc; Ben Webster) | 1936-10-21 | CJS | Brunswick 78 | Holiday/Wilson *Quintessential Vol. 2* / Columbia master takes | 2:50–3:10 | Swing vocal |
| Benny Goodman (Peggy Lee, voc) | 1942-03-10 | CJS | Okeh/Columbia 78 | Goodman/Peggy Lee compilations | 2:40–3:20 | Swing |
| Erroll Garner Trio | 1951-01-11 | CJS | Columbia | Garner compilations | 3:00–5:00 | Piano trio |
| Stan Getz Quintet (Jimmy Raney, Duke Jordan) | 1952-12-12 | CJS | Roost/Clef | Getz Roost/Clef compilations | 3:00–4:30 | Cool jazz |
| Art Blakey Quintet (Clifford Brown, Lou Donaldson, Horace Silver) | 1954-02-21, Birdland | CJS | *A Night at Birdland, Vol. 2* (Blue Note) | same | 5:00–6:00 | Hard bop (live) |
| Lionel Hampton Quintet (Buddy DeFranco, Oscar Peterson, Buddy Rich) | 1954-04-13 | CJS | *The Lionel Hampton Quintet* (Clef) | same | 5:00–10:00 | Mainstream |
| Johnny Griffin (Coltrane, Mobley, Lee Morgan, Wynton Kelly, Chambers, Blakey) | 1957-04-06 | CJS | *A Blowin' Session* (Blue Note) | same | 9:00–10:00 | Hard bop |
| Tina Brooks (Lee Morgan, Sonny Clark, Doug Watkins, Art Blakey) | 1958-03-16 | CJS | *Minor Move* (Blue Note, issued 1980) | same | 6:00–8:00 | Hard bop |
| Paul Desmond–Gerry Mulligan Quartet | 1962-06-26 | CJS | *Two of a Mind* (RCA Victor) | same | 4:00–7:00 | Cool jazz |
| Barry Harris Trio (Bob Cranshaw, Clifford Jarvis) | 1962-08-23 | CJS | *Chasin' the Bird* (Riverside) | same | 4:00–6:00 | Bebop piano |
| Frank Sinatra (Nelson Riddle) | 1964-01-27 | CJS | Reprise | *Days of Wine and Roses, Moon River...* | 3:20–3:30 | Vocal pop |

### 28. These Foolish Things
| Performer (personnel) | Recorded | Source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|
| Leslie "Hutch" Hutchinson — **first** | 1936 | Wikipedia | HMV or Parlophone (conflict) | Hutch compilations | 2:50–3:20 | British vocal/piano |
| Benny Carter Orch. (London) | 1936-04-15 | CJS | Vocalion (UK) 78 | Benny Carter 1936 compilations | 2:50–3:20 | British swing |
| Benny Goodman Orch. (Helen Ward, voc) | 1936-06-15 | CJS | Victor 78 | Goodman Victor compilations | 2:50–3:20 | Swing |
| Teddy Wilson Orch. (Billie Holiday, voc; Johnny Hodges) | 1936-06-30 | CJS | Brunswick 78 | Holiday/Wilson Columbia master takes | 2:50–3:10 | Swing vocal |
| Benny Goodman Sextet (Charlie Christian, Lionel Hampton) | 1940-06-20 | CJS | Columbia 78 | *The Benny Goodman Sextet Featuring Charlie Christian 1939–1941* | 2:50–3:20 | Swing (small group) |
| Lester Young (Vic Dickenson, Dodo Marmarosa) | 1945-12-01 | CJS | Aladdin 78 | Lester Young Aladdin sessions | 2:50–3:20 | Swing / early bop |
| Lester Young with the Oscar Peterson Trio | 1952-08-04 | CJS | Norgran | *The President Plays with the Oscar Peterson Trio* | 3:00–4:00 | Mainstream |
| Thelonious Monk Trio (Gerry Mapp, Max Roach) | 1952-12-18 | CJS | Prestige 78 | *Thelonious Monk Trio* (Prestige/OJC) | 2:50–3:20 | Bebop |
| Ella Fitzgerald (Oscar Peterson, Herb Ellis, Ray Brown, Jo Jones) | 1957-10-19, Chicago Opera House | CJS | *At the Opera House* (Verve) | same | 3:00–4:00 | Vocal jazz (live) |
| Frank Sinatra (Axel Stordahl) | 1961-09-12 | CJS | *Point of No Return* (Capitol) | same | 3:00–3:40 | Vocal pop |
| Chet Baker Sextet (Bobby Jaspar, René Thomas) | 1962-01-05, Rome | CJS | *Chet Is Back!* (RCA Italiana) | same | 5:00–8:00 | Cool / hard bop |
| Erroll Garner Trio | 1962-03-13 | CJS | *Campus Concert* (MGM) | same | 3:00–6:00 | Piano trio (live) |
| Johnny Hartman (Hank Jones, Barry Galbraith) | 1964-09-22 | CJS | *The Voice That Is!* (Impulse!) | same | 3:00–5:00 | Vocal jazz |
| Stéphane Grappelli & Michel Petrucciani (George Mraz, Roy Haynes) | 1995-06-15 | CJS | *Flamingo* (Dreyfus) | same | 4:00–7:00 | Contemporary |

### 29. I'll Remember April
| Performer (personnel) | Recorded | Source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|
| Woody Herman Orch. (Herman, voc) — **first** | 1941-08-28, Los Angeles | CJS, DAHR (DLA 2706) | Decca 4135 | Herman Decca compilations | 2:40–3:20 | Swing (big band) |
| Bud Powell Trio (Curley Russell, Max Roach) | 1947-01-10 | CJS | Roost 78 | *Bud Powell Trio* (Roost) compilations | 2:50–3:20 | Bebop |
| George Shearing Quintet (Marjorie Hyams, Chuck Wayne) | 1949-12-12 | CJS | MGM 78 | Shearing MGM compilations | 2:40–3:20 | Cool / bop |
| Red Norvo Trio (Tal Farlow, Charles Mingus) | 1950-10-13 | CJS | Discovery 78 | *The Red Norvo Trio* compilations | 2:50–3:30 | Chamber bop |
| Erroll Garner Trio (Eddie Calhoun, Denzil Best) | 1955-09-19, Carmel | CJS | *Concert by the Sea* (Columbia) | same | 3:00–4:00 | Piano trio (live) |
| Johnny Hartman (Howard McGhee, Ralph Sharon) | 1955-10 | CJS | *Songs from the Heart* (Bethlehem) | same | 2:30–4:00 | Vocal jazz |
| Clifford Brown–Max Roach (Sonny Rollins) | 1956-02-17 | CJS | *At Basin Street* (EmArcy) | same | ~8:00 | Hard bop |
| Julie London (Pete King Orch.) | 1956-05 | CJS | Liberty | *Calendar Girl* | 2:00–3:00 | Vocal pop |
| Kenny Dorham (Sonny Rollins, Hank Jones, Oscar Pettiford, Max Roach) | 1957-05-21 | CJS | *Jazz Contrasts* (Riverside) | same | 7:00–9:00 | Hard bop |
| Sonny Rollins Trio (Wilbur Ware, Elvin Jones) | 1957-11-03, Village Vanguard | CJS | *A Night at the Village Vanguard* (Blue Note) | same or *The Complete...* | 6:00–10:00 | Hard bop (live) |
| Herbie Mann's Cuban Band (Ray Barretto, Olatunji) | 1960-07-26 | CJS | Atlantic (album unconfirmed) | check album | 3:00–6:00 | Latin jazz |
| Frank Sinatra (Axel Stordahl) | 1961-09-12 | CJS | *Point of No Return* (Capitol) | same | 2:40–3:20 | Vocal pop |
| Jim Hall & Ron Carter | 1972-08-04, Playboy Club, NYC | CJS | *Alone Together* (Milestone) | same | 5:00–8:00 | Guitar–bass duo |

### 30. Love for Sale
| Performer (personnel) | Recorded | Source | Original release | Likely Spotify album | Length | Style |
|---|---|---|---|---|---|---|
| Fred Waring's Pennsylvanians (Three Waring Girls) — **first** | 1930-12-24, New York | CJS, DAHR (BVE-67733) | Victor 22598 | Cole Porter era compilations | 2:50–3:20 | Dance band (vocal) |
| Libby Holman (Brunswick studio orch.) | 1931-02-02 | CJS | Brunswick 78 | Holman compilations | 2:50–3:20 | Torch song |
| Hal Kemp Orch. (The Smoothies) | 1939-05-19 | CJS | Victor 78 | Kemp compilations | 2:40–3:20 | Sweet band |
| Sidney Bechet Quartet | 1947-07-31 | CJS | Columbia 78 | Bechet compilations | 2:50–3:20 | New Orleans jazz |
| Art Tatum (solo) | 1953-12-28 | CJS | Clef | *The Tatum Solo Masterpieces* | 2:30–4:30 | Solo piano |
| Dinah Washington (Clark Terry, Eddie Chamblee, Junior Mance) | 1954-02-05 | CJS | *After Hours with Miss "D"* (EmArcy) | same | 6:00–10:00 | Vocal jazz / blues |
| Ahmad Jamal Trio (Ray Crawford, Walter Perkins) | 1955-10 | CJS | Epic | *The Legendary Okeh & Epic Recordings* | 3:00–5:00 | Piano trio |
| Ella Fitzgerald (Buddy Bregman Orch.) | 1956-02-08 | CJS | *Sings the Cole Porter Song Book* (Verve) | same | 2:50–3:30 | Vocal jazz |
| Cannonball Adderley (Miles Davis, Hank Jones, Sam Jones, Art Blakey) | 1958-03-09 | CJS | *Somethin' Else* (Blue Note) | same | ~7:00 | Hard bop |
| Miles Davis Sextet (Coltrane, Adderley, Evans) | 1958-05-26 | CJS | First issued in the 1970s (*1958 Miles*, CBS/Sony Japan) | *1958 Miles* or *'58 Sessions* | ~11:50 | Modal / hard bop |
| Cecil Taylor Trio (Buell Neidlinger, Rudy Collins) | 1959-04-15 | CJS | *Love for Sale* (United Artists) | same | 7:00–9:00 | Avant-garde |
| George Shearing & the Montgomery Brothers | 1961-10-09 | CJS | *Love Walked In* (Jazzland) | same | 3:00–5:00 | Mainstream |
| Dexter Gordon (Sonny Clark, Butch Warren, Billy Higgins) | 1962-08-27 | CJS | *Go* (Blue Note) | same | ~8:00 | Hard bop |
| Eddie Harris (Cedar Walton, Ron Carter, Billy Higgins) | 1965-08-30 | CJS | *The In Sound* (Atlantic) | same | 5:00–8:00 | Soul jazz |

## Candidates left out (before Spotify matching)

- Mitchell Ayres, "How High the Moon" (1940-02-08): a charting version, but the Goodman side covers
  the same moment.
- Mingus, "Take the 'A' Train" (1960-05-25): CJS lists the session, but it is unclear which album
  and medley holds it.
- Stan Getz, "I'll Remember April" (1954-11-09 per CJS): the *At the Shrine* concert is usually dated
  1954-11-08, so the date conflicts.
- Keith Jarrett, "I'll Remember April": JazzStandards.com recommends *Tokyo '96*, while CJS gives a
  1993 date; it is not clear which recording CJS means.
- Tony Bennett & Lady Gaga, "Love for Sale" (2021): no exact recording date found.
- Mel Tormé, "On Green Dolphin Street" (1947): its existence is unconfirmed.

## Spotify matching

Done on 2026-11-10 with `npm run tracks:search` (one query file for all ten tunes, 133 lines). A second
search for the candidates that found nothing was stopped by `RATE LIMITED` on its first request, so those
were not retried and are left out. Matched tracks were checked against the session list on CJS (date,
personnel, album); lengths are Spotify's. "Left out" means no confident match. After the matching, the
notes' "likely album" and personnel cells were replaced by what CJS actually lists (CJS gives no labels).

### 21. How High the Moon (9)
Matched: King Cole Trio 1947-08-13 (*Complete Capitol Recordings*, 2:41; the 3:59 "1946 Version" is a
different recording); Ella Fitzgerald 1947-12-20 (*Legendary Decca Recordings*, 3:16); Stan Kenton/June Christy
1947-12 (*Retrospective: The Capitol Years*, 2:32; month only because CJS gives Dec 21 and Dec 31); Les Paul &
Mary Ford 1951-01-04 (*Best of the Capitol Masters*, 2:07); Tatum/Hampton/Rich 1955-08-01 (trio album, 5:09);
Sarah Vaughan 1957-08-06 (*At Mister Kelly's*, 2:57); Chet Baker 1958-12-30 (*Chet*, 3:38); Ella Fitzgerald
1960-02-13 (*Ella in Berlin*, 8:09); Grappelli/Tyner 1990-04-18 (*One on One*, 3:57).
Left out: Goodman 1940 (first recording; only unlabelled compilation tracks of 2:57 and 3:01 with no Forrest
credit; re-search rate limited), Garner 1950 (only "Columbia Jazz" compilation, unclear provenance), Basie in
London and Jaki Byard (not found).

### 22. Oh, Lady Be Good! (8)
Matched: Carl Fenton 1924-12-11 (*Song Collection: Volume 2*, 2:45; first recording, doubtful compilation but
the only Fenton track and the length fits); Paul Whiteman 1924-12-29 (*Fascinating Rhythm: The Broadway
Gershwin*, 3:00); Goodman Trio 1936-04-27 (*Complete RCA Victor Small Group Recordings*, 2:59); Jones-Smith
Inc. 1936-10-09 (*Columbia Jazz*, "78rpm Version", 3:04); JATP 1946-01-28 (*Complete JATP 1944-1949*, 11:13,
title names the Los Angeles auditorium); Ella 1947-03-19 (*Legendary Decca Recordings*, 3:08); Oscar Peterson
1959-07 (*Gershwin Song Book*, 3:01); Kenny Burrell 1959-08-25 (*On View at the Five Spot Cafe*, 9:59).
Left out: Cliff Edwards 1925 (CJS gives month only; several compilations, no way to tell), Django 1934,
Dameron 1948, Jimmy Smith 1956, Gaillard 1959 (not found), Flanagan 1993 (split into Pt. 1 and Pt. 2).

### 23. Take the "A" Train (10)
Matched: Ellington 1941-02-15 (*Never No Lament*, 2:54); Peterson Trio 1952-12-01 (*Plays Duke Ellington*,
3:15); Brown–Roach 1955-02-23 (*Study in Brown*, 4:15); Betty Roché 1956-04 (*Take the "A" Train*, 3:15);
Ella with Ellington 1957-06-24 (*Duke Ellington Song Book*, 6:44); Clark Terry 1957-09-06 (*Duke with a
Difference*, 3:29); Stuff Smith 1959-10-22 (*Cat on a Hot Fiddle*, 4:10); Ellington 1960-06-28 (*Piano in the
Background*, 5:31); Sun Ra 1977-11-24 (*Solo Piano Venice 1977*, 3:55); Joe Henderson 1991-09-06 (*Lush Life*, 7:12).
The first recording (1941-01-15, unissued) is not on Spotify. Left out: Burrell 1975 (two different "A" Train
tracks on *Ellington Is Forever* Vol. 1 and 2; unclear which is the Feb 5 session).

### 24. Embraceable You (10)
Matched: Red Nichols 1930-10-23 (*Red Nichols 1929-1930*, 3:09, first recording); Cole Trio 1943-12-15
(*Complete Capitol Recordings*, 3:24, master not the alternate take); Billie Holiday 1944-04-01 (*Commodore
Master Takes*, 3:18); Sinatra 1944-12-19 (*Columbia Years Vol. 2*, 3:16); Parker 1947-10-28 (*Complete Savoy &
Dial Master Takes*, 3:21); Sarah Vaughan/Clifford Brown 1954-12-18 (*Brownie: Complete EmArcy*, 4:49); Clifford
Brown with Strings 1955-01 (3:00); Ornette Coleman 1960-07-26 (*This Is Our Music*, 4:54); Eric Kloss 1965-09-01
(*About Time*, 4:31); George Cables 1987-02-27 (*By George*, 6:51).
Left out: Hackett 1939 (no clear match), Chet Baker 1957 (2:09 on the 1995 *Embraceable You* album, too short
to trust as the documented trio session).

### 25. On Green Dolphin Street (10)
Matched: Jimmy Dorsey 1947 (*Jimmy Dorsey Hits Collection 1935-57*, 2:52; first recording, year only, the
only Dorsey version); Urbie Green 1955-01-12 (*East Coast Jazz /6*, 3:33; album label not confirmed against
the "Blue Note" in the old notes, so no label given); Miles Davis 1958-05-26 (*1958 Miles*, 9:49); Bill Evans
1959-01-19 (*On Green Dolphin Street*, 8:08; longer than the old estimate); Dolphy 1960-04-01 (*Outward Bound*,
5:44); Nancy Wilson/Shearing 1960-07-05 (2:23); Milt Jackson/Peterson 1961-09-15 (*Very Tall*, 7:31); Mark
Murphy 1961-09-19 (*Rah!*, 3:43); Joe Henderson 1968-04-21 (*Four!*, 16:04, live); Hancock 1978-10-25
(*The Piano*, 3:20). Left out: Al Grey 1962 (surplus), Getz 1987 (not found).

### 26. Tenderly (8)
Matched: Nat Cole 1953-01-27 (*Sings for Two in Love*, 2:57); Ben Webster 1953-12-08 (*King of the Tenors*,
3:05); Ella & Louis 1956-08-16 (5:10); Ellington 1957-09-09 (*Ellington Indigos*, 5:20; CJS date, album
recording dates not independently checked); Bill Evans 1958-12-15 (*Everybody Digs*, 3:34); Dolphy
1960-12-21 (*Far Cry*, 4:18; Spotify also credits Booker Little, CJS lists Dolphy alone); Phineas Newborn
1969-02-13 (5:53); Gary Burton 1996-10-05 (*Departure*, 5:48).
Left out: Farney (first recording; compilations undated), Sarah Vaughan 1947 (2:31 / 2:33 / 3:08 versions
and no way to tell which is the Musicraft side), Herman 1949, Peterson 1950 (only 1949 concert), Clooney 1951.

### 27. The Way You Look Tonight (10)
Matched: Guy Lombardo 1936-07-24 (*Hits Collection Vol. 1 1927-37*, 3:18, first recording); Billie Holiday
1936-10-21 (*Complete Jazz Series 1935-1936*, "10/21/36", 3:02); Goodman Sextet/Peggy Lee 1942-03-10 (3:20);
Getz 1952-12-12 (*Stan Getz Plays*, 3:04); Blakey 1954-02-21 (*A Night at Birdland Vol. 2*, 10:14); Hampton
1954-04-13 (11:11); Griffin 1957-04-06 (*A Blowing Session*, 9:36); Desmond–Mulligan 1962-06-26 (7:21);
Barry Harris 1962-08-23 (4:56); Sinatra 1964-01-27 (3:22).
Left out: Astaire 1936 (can't separate the 1936 side from his 1952 remake), Garner 1951 (not found), Tina
Brooks 1958 (surplus).

### 28. These Foolish Things (10)
Matched: Benny Carter 1936-04-15 (*Complete Jazz Series 1933-1936*, "04-15-36", 3:05); Goodman/Helen Ward
1936-06-15 (*The Birth of Swing*, 2:45); Holiday/Wilson 1936-06-30 (*Complete Columbia*, 3:17); Lester Young
1945-12-01 (*Complete Aladdin*, 3:10); Young/Peterson 1952-08-04 (3:24); Monk 1952-12-18 (*Thelonious Monk Trio*,
2:45); Ella 1957-10-19 (*At the Opera House*, Chicago track, 3:45); Chet Baker 1962-01-05 (*Chet Is Back!*, 4:54);
Johnny Hartman 1964-09-22 (4:19); Grappelli/Petrucciani 1995-06-15 (*Flamingo*, 4:30).
Left out: Hutch (first recording; no dated Spotify track), Goodman Sextet 1940 (not found), Sinatra 1961 (3:59
long for the old estimate; surplus), Garner 1962 (surplus).

### 29. I'll Remember April (10)
Matched: Bud Powell 1947-01-10 (*Roost Sessions*, 2:53); Shearing 1949-12-12 (*September in the Rain*, 2:46);
Red Norvo Trio 1950-10-13 (*The Savoy Sessions*, 3:21; reissue of the Discovery sides); Garner 1955-09-19
(*Concert by the Sea*, 4:19); Hartman 1955-10 (*Songs from the Heart*, 3:11); Brown–Roach 1956-02-17 (*At Basin
Street*, 9:13); Julie London 1956-05 (*Calendar Girl*, 2:01); Rollins 1957-11-03 (*Village Vanguard*, 9:34);
Sinatra 1961-09-12 (*Point of No Return*, 2:50); Hall/Carter 1972-08-04 (*Alone Together*, 6:50).
Left out: Woody Herman 1941 (first recording; search returned nothing), Dorham 1957 (12:02 vs the old
estimate; surplus), Herbie Mann 1960 (album unconfirmed).

### 30. Love for Sale (11)
Matched: Libby Holman 1931-02-02 (*The First Torch Singers Vol. 2*, 3:15); Hal Kemp 1939-05-19 (*Swingtime
Elegance: The 1939 Hal Kemp Recordings*, 3:14); Sidney Bechet Quartet 1947-07-31 (3:19; compilation of
uncertain provenance, accepted on artist, title and length); Art Tatum 1953-12-28 (*Solo Masterpieces Vol. 1*,
4:39); Dinah Washington 1954-02-05 (*After Hours with Miss D*, 2:11); Ella 1956-02-08 (*Cole Porter Song Book*,
5:52); Cannonball Adderley 1958-03-09 (*Somethin' Else*, 7:04); Miles Davis 1958-05-26 (*1958 Miles*, 11:47);
Cecil Taylor 1959-04-15 (8:15); Dexter Gordon 1962-08-27 (*Go!*, 7:37); Eddie Harris 1965-08-30 (*The In Sound*, 6:02).
Left out: Fred Waring 1930 (first recording; 3:36-3:41 is too long for a Victor side), Ahmad Jamal 1955 (8:30
vs the expected short Epic side; unclear), Shearing/Montgomery 1961 (surplus).
