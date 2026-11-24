# Research notes: first recordings and recording dates, tunes #51–#60

These notes record how Swingster decides, for tunes #51–#60, which recording was the **first**,
and how the recording dates in [`src/data/songs-051-060.ts`](../src/data/songs-051-060.ts) were
chosen. They were written in November 2026.

## Method

Same sources, labels and rules as [`first-recordings-001-020.md`](first-recordings-001-020.md):

| Source | Used for | Notes |
|---|---|---|
| [JazzStandards.com](https://www.jazzstandards.com/compositions/index.htm) song pages | Song history, origin, "Recommendations for This Tune" | Its Ellington date for "There Is No Greater Love" (1935) is wrong; see below. |
| [ClassicJazzStandards.com](https://www.classicjazzstandards.com/songs/songs-alphabetical-order/) (CJS) | Dated recording lists (YYYY.MM.DD); states the first recording for "It Could Happen to You" | Has no page for "You Don't Know What Love Is". |
| Wikipedia song and album articles | First recordings (Come Rain or Come Shine, On the Sunny Side of the Street, Misty, Perdido); album session dates | |
| [UCSB DAHR](https://adp.library.ucsb.edu/) | 78-rpm session dates | Blocks direct fetches (HTTP 403); its data was read through search-result snippets only. |
| NYPL research catalog, originals.be | Cross-check for Ella Fitzgerald's 1941 "You Don't Know What Love Is" | |

SecondHandSongs was not used (bot check).

**Spotify status.** The shared Spotify app was rate-limited (a ban of about 23 hours) on the very first
search of this batch, so **no track could be matched**. The `.ts` file has every song's metadata,
facts, sources and `firstRecording`, but every `recordings` list is empty and marked
`// TODO pending Spotify match`. All candidate versions are listed below under
**Pending Spotify match**, ready to be searched and matched once the ban lifts.

## Per-song findings

### 51. Come Rain or Come Shine — `documented`
- **First:** Tommy Dorsey and His Orchestra (Sy Oliver, vocal and arrangement), **1946-01-31**,
  Victor 20-1819 (matrix D6VB-1606). That is two months before *St. Louis Woman* opened (1946-03-30).
- Wikipedia's recording list marks Dorsey "(1946, first recording)". DAHR gives the session date
  ([matrix D6VB-1606](https://adp.library.ucsb.edu/index.php/matrix/refer/300004532)).
- CJS doesn't list Dorsey; its earliest entry is Margaret Whiting (Paul Weston Orchestra), 1946-02-17,
  the No. 17 chart hit. JazzStandards.com names Whiting's as the hit but not as the first record.

### 52. There Is No Greater Love — `earliest-known`
- **Earliest:** Isham Jones and His Orchestra (Woody Herman, vocal), **1936-02-03**, Decca
  (matrix 60430), per CJS. It was the B-side of "Life Begins When You're in Love".
- JazzStandards.com says the Jones band "introduced" it but does not explicitly call the record the
  first, hence `earliest-known`.
- **Conflict:** JazzStandards.com dates Duke Ellington's version to 1935. CJS (1936.02.27) and DAHR
  ([Brunswick matrix B18735](https://adp.library.ucsb.edu/index.php/matrix/refer/2000655976),
  2/27/1936, New York, Ivie Anderson vocal refrain) agree on **1936-02-27**, so JazzStandards.com's
  1935 is wrong and Jones remains the earliest.

### 53. You Don't Know What Love Is — `earliest-known`
- **Earliest:** Ella Fitzgerald, **1941-10-28**, New York, Decca 4082 (matrix 69876).
- DAHR ([matrix 69876](https://adp.library.ucsb.edu/index.php/matrix/refer/2000297989)) and
  the NYPL catalog (citing Ruppli's Decca discography) agree on the date. originals.be calls it
  the oldest record version and puts Harry James's "a day later" (not otherwise confirmed).
- Earl Hines Orchestra with Billy Eckstine: **1941-11-17**, Bluebird B-11394 (DAHR matrix BS-068403,
  via search snippet). Benny Goodman (Art Lund) and Harry James (Dick Haymes) also recorded it in
  1941; no exact dates found. Wikipedia also lists a 1941 Jan Savitt version, undated.
- The song was introduced on film by Carol Bruce (cut from *Keep 'Em Flying*, then in *Behind the
  Eight Ball*); a film performance doesn't count as a recording.
- CJS has no page for this song, so dates come from Wikipedia album articles.

### 54. But Not for Me — `earliest-known`
- **Earliest found:** Lee Wiley, **1939-11-15**, with Max Kaminsky, Pee Wee Russell, Bud Freeman,
  Joe Bushkin, Eddie Condon, Artie Shapiro, George Wettling (CJS). Liberty Music Shop Gershwin album.
- **Unresolved:** no 1930–31 dance-band or cast recording could be documented (DAHR couldn't be
  queried directly, and searches found none). Wikipedia's earliest listed record is Harry James
  (Helen Forrest), 1941-12-30. A 1930 record may exist, so the label stays `earliest-known`.

### 55. On the Sunny Side of the Street — `documented`
- **First:** Ted Lewis and His Orchestra (Lewis, vocal), **1930-02-28**, Columbia 2144-D.
- Wikipedia: Lewis "did the first recording of the song in 1930 (Catalog #2144-D)". The day comes
  from CJS. The revue had opened on 1930-02-25.
- Harry Richman (Brunswick 4747): CJS gives 1930-04-30 but also a chart entry of 1930-04-19, which
  is impossible; the Richman date is therefore unreliable and needs a DAHR check.

### 56. Misty — `documented`
- **First:** Erroll Garner Trio (Wyatt Ruther, b; Eugene Heard, d), **1954-07-27**, Universal
  Recording Studio, Chicago; issued as a single (Mercury) and on *Contrasts* (EmArcy).
- JazzStandards.com, CJS and Wikipedia (song and album articles) all agree.
- Dakota Staton (1957-02-28, CJS) was the first recording with Burke's lyric, per Wikipedia.

### 57. Love Is Here to Stay — `earliest-known`
- **Earliest:** Larry Clinton and His Orchestra (Bea Wain, vocal), **1938-01-05** (CJS), Victor.
- Red Norvo (Mildred Bailey) followed on 1938-01-21 (CJS). Wikipedia names Kenny Baker as the film
  introducer, which is not a recording.

### 58. Perdido — `documented`
- **First:** Duke Ellington and His Famous Orchestra, **1941-12-03**, radio transcription for
  Standard Radio Transcription Services. Wikipedia: Ellington "recorded it first ... for radio
  transcription on December 3, 1941"; JazzStandards.com gives the same.
- The Victor studio recording of **1942-01-21** is "regarded as the original" (JazzStandards.com,
  CJS). If the transcription isn't on Spotify, the Victor side goes in `recordings` without
  `isFirstRecording`.

### 59. Tea for Two — `earliest-known`
- **Earliest:** Benson Orchestra of Chicago, **1924-08-28** (CJS), Victor. JazzStandards.com calls
  it "the first instrumental version"; no source calls it the first recording outright.
- Marion Harris (vocal), **1924-10-15**, Brunswick 2747 — Wikipedia (citing DAHR matrix 13957–13959)
  and CJS agree. Ben Bernie also 1924-10-15 (CJS).

### 60. It Could Happen to You — `documented`
- **First:** Jo Stafford with Paul Weston and His Orchestra, **1943-12-03**, Capitol.
- CJS says Stafford recorded it "for the first time" on that date. CJS's text names Paul Whiteman's
  orchestra, but its chart table and JazzStandards.com name Paul Weston; Weston is used.
- Bing Crosby (John Scott Trotter) followed on 1943-12-29 (CJS).

## Date decisions and conflicts

| Recording | Date used | Why |
|---|---|---|
| Duke Ellington, "There Is No Greater Love" | `1936-02-27` | JazzStandards.com says 1935; CJS and DAHR agree on 1936-02-27. |
| Dinah Washington, *Dinah Jams* (2 songs) | `1954-08` | CJS gives 1954-08-14; Wikipedia's album article gives 1954-08-15. |
| Ella Fitzgerald, "Come Rain or Come Shine" (*Arlen Song Book*) | `1961-01` | CJS gives 1961-01-16, Wikipedia's album span ends 1961-01-14; both say January 1961. |
| Stan Getz & Kenny Barron, *People Time* | `1991-03` | CJS gives 1991-03-06; the album covers four nights (March 3–6, 1991) and the track's night isn't confirmed. |
| Billie Holiday, *Lady in Satin* | `1958-02` | Sessions February 19–21, 1958; track day not confirmed. |
| Chet Baker, *Sings and Plays* | `1955-02/03` → `1955` until checked | Sessions February 28 and March 7, 1955; the track's day isn't confirmed. |
| Carmen McRae, *Alive!* | `1965-11` | CJS gives 1965.11.??; jazzdiscography.com gives November 3–21, 1965; Wikipedia infobox says December 1965. Use `1965` if not settled. |
| Harry Richman, "Sunny Side" | omit until checked | CJS's recording date (1930-04-30) falls after its own chart-entry date. |

## Pending Spotify match

Matching was done on 2026-11-10; see "Spotify matching" below. For each candidate: performer (personnel) — session date [source] —
original release — Spotify album(s) to look for — expected length. Lengths: 78-era sides about
2:30–3:30 (12-inch up to about 4:50); album lengths from Wikipedia track lists where available.

Source URLs for the bracketed tags:
- [CJS] = the song's CJS page: `https://www.classicjazzstandards.com/songs/<slug>/` with slugs
  `come-rain-or-come-shine`, `there-is-no-greater-love`, `but-not-for-me`,
  `on-the-sunny-side-of-the-street`, `misty`, `love-is-here-to-stay`, `perdido`, `tea-for-two`,
  `it-could-happen-to-you`.
- [Wikipedia *Album*] = `https://en.wikipedia.org/wiki/<Album_title>` (for example
  `Portrait_in_Jazz`, `Saxophone_Colossus`, `Lady_in_Satin`, `Jazz_at_Massey_Hall`).
- [DAHR …] = `https://adp.library.ucsb.edu/index.php/matrix/refer/<id>`: D6VB-1606 → 300004532,
  B18735 → 2000655976, Decca 69876 → 2000297989, BS-068403 → 200052589.
- [NYPL] = https://www.nypl.org/research/research-catalog/bib/b18150224

**51. Come Rain or Come Shine**
- Tommy Dorsey Orch. (Sy Oliver, voc) — **1946-01-31** [DAHR D6VB-1606] — Victor 20-1819 — RCA/Bluebird Dorsey compilations; title may be "Come Rain or Come Shine (1946)" — 2:45–3:30. **First recording.**
- Margaret Whiting (Paul Weston Orch.) — 1946-02-17 [CJS] — Capitol 78 — Capitol Whiting compilations — 2:45–3:30.
- Sarah Vaughan (Miles Davis, Budd Johnson, Jimmy Jones) — 1950-05-19 [CJS] — Columbia 78 — Columbia/Legacy Vaughan sets — ~3:00.
- Clifford Brown Quartet (Henri Renaud, Pierre Michelot, Benny Bennett) — 1953-10-15, Paris [CJS] — Vogue — *The Clifford Brown Quartet in Paris* / Vogue sets; two takes exist — 3:00–4:00.
- Art Blakey & the Jazz Messengers (Lee Morgan, Benny Golson, Bobby Timmons, Jymie Merritt) — 1958-10-30 [CJS] — *Moanin'* (Blue Note 4003) — *Moanin'* — ~5:50.
- Ray Charles (Ralph Burns Orch.) — 1959-05-06 [CJS; Wikipedia: *The Genius of Ray Charles*, sessions May 6 & June 23, 1959] — Atlantic — *The Genius of Ray Charles* — ~3:45.
- Bill Evans Trio (Scott LaFaro, Paul Motian) — 1959-12-28 [CJS; Wikipedia *Portrait in Jazz*] — Riverside RLP 12-315 — *Portrait in Jazz* (master 3:24; avoid "Take 4") — 3:20–3:30.
- Art Pepper Quartet (Dolo Coker, Jimmy Bond, Frank Butler) — 1960-11-23 [CJS; album sessions Nov 23–25] — *Intensity* (Contemporary) — *Intensity* — ~4:45.
- Ella Fitzgerald (Billy May Orch.) — 1961-01 [CJS 1961-01-16; Wikipedia] — *Ella Fitzgerald Sings the Harold Arlen Song Book* (Verve) — ~3:24.
- Wes Montgomery (Johnny Griffin, Wynton Kelly, Paul Chambers, Jimmy Cobb) — 1962-06-25, live at Tsubo, Berkeley [CJS; Wikipedia] — *Full House* (Riverside) — master 6:49 (alternates 6:57/7:18).
- Modern Jazz Quartet with Branford Marsalis — 1993-04-27 [CJS] — *MJQ & Friends: A 40th Anniversary Celebration* (Atlantic) — 4–6 min.

**52. There Is No Greater Love**
- Isham Jones Orch. (Woody Herman, voc) — **1936-02-03** [CJS] — Decca 78 — Jones/Herman compilations — 2:45–3:20. **First recording.**
- Duke Ellington Famous Orch. (Ivie Anderson, voc refrain) — 1936-02-27 [CJS; DAHR B18735] — Brunswick 7625 — Ellington 1936 compilations — 2:50–3:20.
- Dinah Washington (Junior Mance, George Morrow, Max Roach and jam group) — 1954-08 [CJS 08-14 / Wikipedia 08-15] — *Dinah Jams* (EmArcy) — long jam track.
- Miles Davis Quintet (Coltrane, Garland, Chambers, Philly Joe Jones) — 1955-11-16 [CJS; Wikipedia *Miles: The New Miles Davis Quintet*] — Prestige 7014 — *Miles: The New Miles Davis Quintet* — ~5:20.
- Sonny Rollins Trio (Ray Brown, Shelly Manne) — 1957-03-07 [CJS; Wikipedia] — *Way Out West* (Contemporary) — 5:14–5:17.
- Ahmad Jamal Trio (Israel Crosby, Vernell Fournier) — 1958-01-16, live at the Pershing [CJS] — Argo — *At the Pershing: But Not for Me* — ~3:30.
- Miles Davis Quintet (George Coleman, Hancock, Carter, Tony Williams) — 1964-02-12, Philharmonic Hall [CJS; Wikipedia *Four & More*] — Columbia — *"Four" & More* (track title includes "Go-Go") — ~8–9 min.
- Circle (Chick Corea, Anthony Braxton, Dave Holland, Barry Altschul) — 1971-02-21, Paris [CJS; Wikipedia] — ECM 1018/19 — *Paris Concert* (track "No Greater Love") — long track.
- Stan Getz & Kenny Barron — 1991-03 [CJS; Wikipedia, Montmartre] — *People Time* (Verve) — ~8:56 (complete edition).
- Stefon Harris — 1999-02-14 [CJS] — *Black Action Figure* (Blue Note) — 5–8 min.

**53. You Don't Know What Love Is**
- Ella Fitzgerald — **1941-10-28** [DAHR matrix 69876; NYPL] — Decca 4082 — Decca/MCA Ella 1941 compilations — 2:45–3:20. **First recording.**
- Earl Hines Orch. (Billy Eckstine, voc) — 1941-11-17 [DAHR BS-068403] — Bluebird B-11394 — Hines/Eckstine Bluebird compilations — 2:45–3:20.
- Miles Davis Quintet (Dave Schildkraut, Horace Silver, Percy Heath, Kenny Clarke) — 1954-04-03 [needs check; Wikipedia *Walkin'* page could not be fetched] — Prestige — *Walkin'* / *Blue Haze* — ~4:30.
- Chet Baker — 1955 (Feb 28 or Mar 7) [Wikipedia *Chet Baker Sings and Plays*] — Pacific Jazz PJ 1202 — *Chet Baker Sings and Plays* — ~4:50.
- Lennie Tristano Quartet (Lee Konitz, Gene Ramey, Art Taylor) — 1955-06-11, Confucius Restaurant [Wikipedia *Lennie Tristano* (album): live side recorded June 11, 1955 — track placement needs check] — Atlantic — *Lennie Tristano*.
- Sonny Rollins Quartet (Tommy Flanagan, Doug Watkins, Max Roach) — 1956-06-22 [Wikipedia *Saxophone Colossus*] — Prestige 7079 — *Saxophone Colossus* — ~6:30.
- Billie Holiday (Ray Ellis Orch., Mel Davis trumpet solo) — 1958-02 [Wikipedia *Lady in Satin*] — Columbia — *Lady in Satin* (master 3:48; avoid "takes 1–3") — 3:45–3:50.
- John Coltrane Quartet (Tyner, Garrison, Elvin Jones) — date needs check within *Ballads* sessions (Dec 21, 1961 / Sept 18 & Nov 13, 1962) — Impulse A-32 — *Ballads* — ~5:15.
- Eric Dolphy (Misja Mengelberg, Jacques Schols, Han Bennink), flute — 1964-06-02 [Wikipedia *Last Date*] — Limelight — *Last Date* — ~11:20.
- Cassandra Wilson — 1992–93, date unconfirmed — *Blue Light 'til Dawn* (Blue Note) — ~6:05.
- Charlie Haden & Kenny Barron — 1996-09 (Sept 20–22, Iridium) [Wikipedia *Night and the City*] — Verve — *Night and the City* — ~7:00.

**54. But Not for Me**
- Lee Wiley (Kaminsky, Russell, Freeman, Bushkin, Condon, Shapiro, Wettling) — **1939-11-15** [CJS] — Liberty Music Shop — Wiley *Sings Gershwin & Cole Porter* compilations — 2:45–3:30. **Earliest known.**
- Harry James Orch. (Helen Forrest) — 1941-12-30 [CJS; Wikipedia] — Columbia — James/Forrest compilations — 2:45–3:30.
- Modern Jazz Quartet (Jackson, Lewis, Heath, Clarke) — 1953-06-25 [CJS; Wikipedia *Django*] — Prestige — *Django* — ~3:44.
- Chet Baker (Russ Freeman, Carson Smith, Bob Neal) — 1954-02-15 [CJS; Wikipedia *Chet Baker Sings*] — Pacific Jazz — *Chet Baker Sings* — ~3:04.
- Miles Davis (Sonny Rollins, Horace Silver, Percy Heath, Kenny Clarke) — 1954-06-29 [CJS; Wikipedia *Bags' Groove*] — Prestige — *Bags' Groove* (two takes on the album) — 4:30–6:00.
- Billie Holiday (Edison, Webster, Rowles, Kessel, Mitchell, Stoller) — 1957-01-07 [CJS] — Verve — *All or Nothing at All* / *Songs for Distingué Lovers* sets — ~3:30–4:30.
- Ahmad Jamal Trio — 1958-01-16, Pershing Lounge [CJS] — Argo — *At the Pershing: But Not for Me* — ~3:30.
- Ella Fitzgerald (Nelson Riddle) — 1959-01-08 [CJS] — *Ella Fitzgerald Sings the George and Ira Gershwin Song Book* — ~3:31 (not the 2:05 45-rpm take).
- Sun Ra Arkestra — 1960-06-17 [CJS; Wikipedia: "1960, Chicago"] — Saturn — *Holiday for Soul Dance* — ~4:11.
- John Coltrane Quartet (Tyner, Steve Davis, Elvin Jones) — 1960-10-26 [CJS] — Atlantic — *My Favorite Things* — ~9:30.

**55. On the Sunny Side of the Street**
- Ted Lewis Orch. — **1930-02-28** [CJS; Wikipedia] — Columbia 2144-D — Lewis compilations — 2:45–3:20. **First recording.**
- Louis Armstrong Orch. — 1934-11-07, Paris [CJS] — Brunswick (France) — Armstrong 1934 Paris sides (two parts exist) — ~3:00 each part.
- Lionel Hampton Orch. (Johnny Hodges, Buster Bailey, Jess Stacy, Cozy Cole) — 1937-04-26 [CJS] — Victor — *Hot Mallets* / Hampton Victor compilations — ~3:00.
- Billie Holiday (Eddie Heywood Trio) — 1944-04-08 [CJS] — Commodore — *The Complete Commodore Recordings* — ~2:45–3:00.
- Tommy Dorsey Orch. (The Sentimentalists) — 1944-11-14 [CJS] — Victor — Dorsey compilations — ~3:00.
- Sidney Bechet — 1949-05-16, Paris [CJS] — Vogue — Bechet Vogue compilations — ~3:00.
- Lester Young & Oscar Peterson Trio — date conflict: CJS 1952-08-04 vs Wikipedia album 1952-11-28 — Norgran — *Lester Young with the Oscar Peterson Trio* — resolve before use.
- Dizzy Gillespie, Sonny Stitt, Sonny Rollins — 1957-12-19 [CJS; Wikipedia *Sonny Side Up*] — Verve — *Sonny Side Up* — ~5:41.
- Jimmy Smith (Stanley Turrentine, Kenny Burrell, Donald Bailey) — 1960-04-25 [CJS; Wikipedia] — Blue Note — *Back at the Chicken Shack* — ~5:45.
- Diana Krall (John Clayton, Jeff Hamilton) — 1992-10 (Oct 18–19) [Wikipedia *Stepping Out*; CJS says 1993] — Justin Time — *Stepping Out*.

**56. Misty**
- Erroll Garner Trio — **1954-07-27**, Chicago [CJS; Wikipedia *Contrasts*] — Mercury/EmArcy — *Contrasts* — ~2:45. **First recording.** (Avoid the 1957 *Other Voices* orchestral remake.)
- Dakota Staton (Van Alexander Orch.) — 1957-02-28 [CJS] — Capitol — *The Late, Late Show* — ~2:30–3:30.
- Sarah Vaughan (Quincy Jones Orch., Paris) — 1958-07-07 [CJS; Wikipedia *Vaughan and Violins*: July 7–12] — Mercury — *Vaughan and Violins* — ~3:02.
- Johnny Mathis (Glenn Osser Orch.) — 1959-04-09, Columbia 30th Street [Wikipedia; CJS gives 1959.04.??] — Columbia — *Heavenly* — ~3:35.
- Lou Donaldson (Jack McDuff, Grant Green, Joe Dukes) — 1961-09-25 [CJS; Wikipedia *A Man with a Horn*] — Blue Note (issued 1999) — *A Man with a Horn* — ~8:32.
- Frank Sinatra (Don Costa Orch.) — 1961-11-21 [CJS; Wikipedia *Sinatra and Strings*] — Reprise — *Sinatra and Strings* — ~2:40.
- Sarah Vaughan (Kirk Stuart Trio), live — 1963-07-18 [CJS; Wikipedia *Sassy Swings the Tivoli*: July 18–21] — Mercury — *Sassy Swings the Tivoli*.
- Richard "Groove" Holmes (Gene Edwards, Jimmie Smith) — 1965-08-03 [CJS; Wikipedia *Soul Message*] — Prestige — *Soul Message* — ~6:03.
- Joe Pass, solo guitar — 1976-09-14 [CJS; Wikipedia *Virtuoso No. 2*] — Pablo — *Virtuoso #2* — ~5:25.
- Freddie Hubbard (Lew Tabackin, Joanne Brackeen, Eddie Gómez, Roy Haynes) — 1983-06-13 [CJS; Wikipedia: June 13–14] — Atlantic — *Sweet Return* — ~5:58.

**57. Love Is Here to Stay**
- Larry Clinton Orch. (Bea Wain) — **1938-01-05** [CJS] — Victor — Clinton compilations — 2:45–3:20. **Earliest known.**
- Red Norvo Orch. (Mildred Bailey) — 1938-01-21 [CJS] — Brunswick — Norvo/Bailey compilations — ~3:00.
- Nat King Cole (Nelson Riddle) — 1953-01-27 [CJS] — Capitol — *Sings for Two in Love* — ~2:45.
- Carmen McRae (Dick Katz, Mundell Lowe, Wendell Marshall, Kenny Clarke) — 1955-06-14 [CJS] — Bethlehem/Decca — *By Special Request* or *Here to Stay* — ~3:00.
- Billie Holiday (Edison, Webster, Rowles, Kessel) — 1957-01-08 [CJS] — Verve — *All or Nothing at All* — ~4:00.
- Ella Fitzgerald & Louis Armstrong (Oscar Peterson quartet) — 1957-07-23 [CJS; Wikipedia *Ella and Louis Again*] — Verve — *Ella and Louis Again* — ~4:00.
- Dexter Gordon (Bud Powell, Pierre Michelot, Kenny Clarke) — 1963-05-23, Paris [CJS; Wikipedia *Our Man in Paris*] — Blue Note BLP 4146 — *Our Man in Paris* (track "Our Love Is Here to Stay").
- Booker Ervin (Tommy Flanagan, Richard Davis, Alan Dawson) — 1964-02-27 [CJS] — Prestige — *The Song Book*.
- Bill Evans Trio (Eddie Gomez, Marty Morell) — 1969-11-24 [CJS] — *You're Gonna Hear from Me* (Milestone).
- Shirley Horn Trio — 1987-05 (May 12–13, Vine St. Bar & Grill) [CJS 05-12; Wikipedia] — Verve — *I Thought About You* — ~3:33.

**58. Perdido**
- Duke Ellington Orch., Standard transcription — **1941-12-03** [Wikipedia; JazzStandards.com] — transcription disc — look for "Standard Transcriptions" / "Treasury"-type Ellington sets; include with `isFirstRecording` only if the track is clearly labelled as the 1941 transcription. **First recording.**
- Duke Ellington Famous Orch. (Rex Stewart, Ben Webster, Jimmy Blanton, Tizol) — 1942-01-21 [CJS; Wikipedia] — Victor 27880 — *Never No Lament: The Blanton–Webster Band* — ~3:00.
- Sarah Vaughan (Norman Leyden Orch.) — 1950-07-20 [CJS] — Columbia — Columbia Vaughan sets — ~2:45–3:15.
- Duke Ellington Orch. (Clark Terry feature) — 1952-07-01 [CJS; Wikipedia *Ellington Uptown*] — Columbia — *Ellington Uptown* — ~8:25.
- Dave Brubeck Quartet (Paul Desmond) — 1953-03-02, Oberlin [CJS; Wikipedia *Jazz at Oberlin*] — Fantasy — *Jazz at Oberlin* — ~8:03.
- The Quintet (Parker, Gillespie, Powell, Mingus, Roach) — 1953-05-15, Massey Hall [CJS; Wikipedia] — Debut — *Jazz at Massey Hall* — ~7:43.
- Art Tatum, Lionel Hampton, Buddy Rich — 1955-08-01 [CJS] — Clef/Pablo — *The Tatum Group Masterpieces, Vol. 3*.
- Ella Fitzgerald with Duke Ellington Orch. — 1957-06-27 [CJS] — Verve — *Ella Fitzgerald Sings the Duke Ellington Song Book*.
- Carmen McRae (Norman Simmons trio), live Village Gate — 1965-11 [CJS; see conflicts] — Mainstream — *Alive!* — ~2:59.
- Don Patterson (Houston Person, George Coleman, Pat Martino) — 1969-06-02 [CJS] — Prestige — *Opus de Don* / *Dem New York Dues*.
- Herb Ellis & Joe Pass (Ray Brown, Jake Hanna) — 1973-07-29, Concord Boulevard Park [CJS; Wikipedia *Seven, Come Eleven*] — Concord — *Seven, Come Eleven* — ~4:51.

**59. Tea for Two**
- Benson Orchestra of Chicago — **1924-08-28** [CJS] — Victor — 1920s dance-band compilations — 2:45–3:20. **Earliest known.**
- Marion Harris — 1924-10-15 [CJS; Wikipedia/DAHR] — Brunswick 2747 — Harris compilations — ~3:00.
- Art Tatum, solo — 1939-04-12 [CJS] — Decca — Tatum Decca compilations — ~2:45–3:10. (His 1933-03-21 Brunswick solo also exists — CJS.)
- Teddy Wilson Orch. (Ben Webster, Vido Musso) — 1936-12-16 [CJS] — Brunswick — ~3:00.
- Quintette du Hot Club de France — 1939-03-22 and 1939-05-17 [CJS] — two versions; match carefully.
- Nat King Cole–Lester Young Trio (Red Callender) — 1942-07-15 [CJS] — Philo/Aladdin — ~3:00–3:30.
- Bud Powell Trio (Ray Brown, Buddy Rich) — 1950-07-01 [CJS; Wikipedia *Jazz Giant* lists February 1950 — **conflict**, resolve before use] — Norgran — *Jazz Giant* — ~3:49.
- Gerry Mulligan Quartet with Chet Baker — 1953-04-30 [CJS] — Pacific Jazz — *The Original Quartet with Chet Baker*.
- Anita O'Day — 1958-07-06, Newport [CJS] — Verve — *Anita O'Day at Newport*.
- Tommy Dorsey Orch., "Tea for Two Cha Cha" — 1958 (CJS 1958.??.??) — Decca — ~2:30–3:00.
- Thelonious Monk Trio (John Ore, Ben Riley) — 1963-02-26 [CJS; Wikipedia *Criss-Cross*] — Columbia — *Criss-Cross* — master 3:46 (avoid Take 9).
- Ella Fitzgerald & Count Basie Orch. (Quincy Jones arr.) — 1963-07-16 [CJS; Wikipedia: July 15–16] — Verve — *Ella and Basie!* — ~3:10.
- Cassandra Wilson & Jacky Terrasson — 1997-01-19 [CJS; Wikipedia *Rendezvous*] — Blue Note — *Rendezvous*.

**60. It Could Happen to You**
- Jo Stafford (Paul Weston Orch.) — **1943-12-03** [CJS] — Capitol — Stafford Capitol compilations — 2:45–3:20. **First recording.**
- Bing Crosby (John Scott Trotter Orch.) — 1943-12-29 [CJS] — Decca — Crosby Decca compilations — ~3:00.
- Erroll Garner Trio — 1950-06-28 [CJS] — Columbia — ~3:00.
- Bud Powell Trio (Curley Russell, Max Roach) — 1951-05-01 [CJS] — Blue Note — *The Amazing Bud Powell, Vol. 1*.
- June Christy (Pete Rugolo Orch.) — 1954-01-18 [CJS] — Capitol — *Something Cool*.
- Frank Sinatra (Nelson Riddle) — 1956-04-05 [CJS] — Capitol — *A Swingin' Affair!* / Capitol compilations.
- Miles Davis Quintet (Coltrane, Garland, Chambers, Philly Joe Jones) — 1956-05-11 [CJS; Wikipedia *Relaxin'*] — Prestige 7129 — *Relaxin' with the Miles Davis Quintet*.
- Sonny Rollins, unaccompanied tenor — 1957-06-11 [CJS; Wikipedia *The Sound of Sonny*: June 11, 12, 19] — Riverside — *The Sound of Sonny*.
- Chet Baker (Kenny Drew, Sam Jones, Dannie Richmond) — 1958-08-01 [CJS] — Riverside — *Chet Baker Sings It Could Happen to You*.
- Ahmad Jamal Trio — 1958-09-06 [CJS] — Argo.
- Dinah Washington (Belford Hendricks Orch.) — 1959-04-07 [CJS] — Mercury — *What a Diff'rence a Day Makes!* (bonus track) — ~2:19.
- Shirley Horn (Buck Hill, Charles Ables, Steve Williams) — 1988-11-16 [CJS; Wikipedia: Nov 14–16] — Verve — *Close Enough for Love* — ~2:48.
- Chick Corea & Origin — 1997-12 [CJS] — Stretch — *A Week at the Blue Note* / *Live at the Blue Note*.

## Candidates left out

See "Spotify matching" below for what was left out on Spotify grounds. Left out
on date grounds until resolved: Harry Richman's "Sunny Side" (impossible CJS date), Benny Goodman
(Art Lund) and Harry James (Dick Haymes) "You Don't Know What Love Is" (no exact 1941 dates found).

## Spotify matching

Done 2026-11-10 with `tracks:search` (one query per sourced candidate) and `tracks:verify -- 51-60`. Dates in the
data are session dates from CJS/DAHR/Wikipedia; Spotify release dates were never used. Candidates with no
sourced date or an unresolved date conflict (Miles *Walkin'*, Chet Baker *Sings and Plays*, Tristano, Coltrane
*Ballads*, Cassandra Wilson, Lester Young/Peterson, Quintette du Hot Club, Bud Powell *Jazz Giant*, Tommy Dorsey
cha-cha, Ahmad Jamal "It Could Happen", Circle) were not searched.

**51. Come Rain or Come Shine** (10 matched). Tommy Dorsey 1946-01-31 (*Tommy Dorsey 1946-50*, 3:14; first
recording); Whiting (*Complete Capitol Hits*, 2:59); Vaughan (*Divine Sarah Vaughan: Columbia Years*, 3:23);
Blakey (*Moanin'*, 5:45); Ray Charles (*Genius of Ray Charles*, 3:41); Evans (*Portrait in Jazz*, 3:19 master);
Pepper (*Intensity*, 4:46); Ella (*Arlen Song Book*, 3:23); Wes Montgomery (*Complete Full House* take 2, 6:59);
MJQ (*MJQ & Friends*, 5:29). Left out: Clifford Brown Paris (no hit).

**52. There Is No Greater Love** (7). Ellington 1936 (*Ellington in Order Vol. 6*, 3:10); Dinah Washington
(*Dinah Jams*, 2:15); Miles 1955 (*Miles: The New Miles Davis Quintet*, 5:20); Rollins (*Way Out West*, 5:14);
Jamal (*Complete Live at the Pershing Lounge*, 3:26); Miles 1964 (*"Four" & More*, 10:06); Getz/Barron
(*People Time*, 8:55; Spotify title says March 3, CJS says March 6, so `1991-03`). Left out: Isham Jones (not on
Spotify under that credit), Circle (not searched), Stefon Harris (track is 2:27, too short to be the described version).

**53. You Don't Know What Love Is** (6). Ella 1941 (*Complete Jazz Series 1941-1944*, 3:25, date in title; first
recording); Hines (*Complete Jazz Series 1941*, 3:22); Rollins (*Saxophone Colossus*, 6:27); Billie Holiday (*Lady
in Satin*, 3:50 master); Dolphy (*Last Date*, 11:21); Haden/Barron (*Night and the City*, 7:00). Left out: Chet Baker,
Tristano, Coltrane, Cassandra Wilson, Miles (dates unresolved).

**54. But Not for Me** (9). Lee Wiley 1939-11-15 (*Sings the Songs of George & Ira Gershwin & Cole Porter*, 3:12;
earliest known); Harry James (Helen Forrest compilation, 3:06); MJQ (*Django*, 3:43); Chet Baker (*Chet Baker
Sings*, 3:04); Billie Holiday (*All or Nothing at All*, 3:50); Jamal (*At the Pershing: But Not for Me*, 3:32);
Ella (*Gershwin Song Book*, 3:34); Sun Ra (*Holiday for Soul Dance*, 4:05); Coltrane (*My Favorite Things*, 9:41).
Left out: Miles *Bags' Groove* (two takes of 4:36 and 5:43, which one is on the issued LP is unclear).

**55. On the Sunny Side of the Street** (7). Ted Lewis 1930 (*Is Everybody Happy? 1923-1931*, 3:35; first
recording); Hampton 1937 (*In the Mood for Swing 1937-1940*, 3:21); Billie Holiday (*Commodore Master Takes*, 3:02);
Dorsey 1944 (*Land of Dreams 1944-46*, 3:27); *Sonny Side Up* (5:43); Jimmy Smith (*Back at the Chicken Shack*
bonus track, 5:46); Diana Krall (*Stepping Out*, 4:52; date 1992-10 per Wikipedia, CJS says 1993). Left out:
Armstrong Paris (only "Part 2" found), Bechet (no clear match), Lester Young/Peterson (date conflict).

**56. Misty** (9). Garner 1954 (*The Original Misty*, 2:49; first recording); Staton (*The Late, Late Show*,
2:32); Vaughan (*Vaughan and Violins*, 3:02); Mathis (*Heavenly*, 3:36); Donaldson (*A Man with a Horn*, 8:32);
Sinatra (*Sinatra & Strings*, 2:42); Holmes (*Soul Message*, 6:00); Joe Pass (*Virtuoso #2*, 5:23); Hubbard (*Sweet
Return*, 5:58). Left out: Vaughan *Tivoli* live (no hit).

**57. Love Is Here to Stay** (9). Larry Clinton/Bea Wain 1938-01-05 (*All the Hits and More 1937-48*, 3:06; earliest
known); Norvo (*Complete Jazz Series 1937-1938*, 2:47); Nat Cole (*Sings for Two in Love*, 2:49); McRae (*By Special
Request*, 2:39); Billie Holiday (*All or Nothing at All*, 3:42); Dexter Gordon (*Our Man in Paris*, 5:39); Ervin
(*The Song Book*, 6:27); Evans (*You're Gonna Hear from Me*, 3:55); Horn (*I Thought About You*, 3:32). Left out:
Ella and Louis (the notes' 1957-07-23 date does not fit the album, which Spotify dates February 1957; unresolved).

**58. Perdido** (7). Ellington 1942-01-21 (*Never No Lament*, take 1, 3:07); Vaughan (*Columbia Years*, 2:29);
Brubeck (*Jazz at Oberlin*, 7:52); Massey Hall (7:50); Tatum (*Group Masterpieces Vol. 3*, 5:03); Ella/Ellington
(*Duke Ellington Song Book*, 6:16); Ellis/Pass (*Seven, Come Eleven*, 4:51). Left out: 1941 transcription (first
recording; no labelled track), *Ellington Uptown* (only a wrong 8:20 hit), McRae *Alive!* (length and date
conflict), Tatum/Patterson (no hit).

**59. Tea for Two** (6). Teddy Wilson (*Complete Jazz Series 1936-1937*, 3:13); Lester Young/Nat Cole (*Complete
Aladdin Recordings*, 3:08; the 4:48 track is another take); Mulligan/Baker (*Original Quartet*, 2:49); Monk
(*Criss-Cross*, 3:46 master); Ella/Basie (*Ella and Basie!*, 3:15); Cassandra Wilson/Terrasson (*Rendezvous*, 4:47).
Left out: Benson (first recording; no hit), Marion Harris (Spotify title says November 1924, CJS October 15),
Tatum, O'Day, Powell, Quintette du Hot Club, Dorsey cha-cha.

**60. It Could Happen to You** (8). Stafford (*Capitol Collectors Series*, 3:06; first recording); Bud Powell
(*The Amazing Bud Powell*, 2:27); June Christy (*Something Cool*, 1:57); Miles (*Relaxin'*, 6:36); Rollins
(*The Sound of Sonny*, 3:43); Chet Baker (*Sings It Could Happen to You*, 2:5x); Dinah Washington (2:21 bonus
track); Horn (*Close Enough for Love*, 2:57). Left out: Crosby (no hit), Garner (3:45 does not fit 78 era),
Sinatra (no clear match), Corea (night unknown).

## Top-up pass (Nov 2026)
- #52: Peggy Lee 1957-04 (*The Man I Love*, 3:37; Wikipedia album article gives a recording span, CJS April 4). Left out:
  Chambers, Betty Carter, Chet Baker, Ammons/Stitt (one version was enough).
- #53 (no CJS page): Miles Davis 1954-04-03 (*Walkin'*, 4:24; Wikipedia); Dinah Washington 1955-03 (*For Those in Love*,
  4:05); Chet Baker 1955-03-07 (*Chet Baker Sings and Plays*, 4:50; Wikipedia tracklist places track 8 on March 7). Left
  out: Ahmad Jamal (the Spotify track is 3:28 against 4:21 on the article), Coltrane *Ballads* (no per-track date).
- #55: Sinatra 1961-03-20 (*Come Swing with Me!*, 2:42). Left out: Bechet, Goodman, Armstrong.
- #58: Oscar Pettiford 1956-06 (*Orchestra in Hi-Fi*, 4:05; recorded June 11, 12 and 19). Left out: Vaughan/Basie, Garner, McRae.
- #59: Blossom Dearie 1958-09 (*Once Upon a Summertime*, 3:24). Left out: Bud Powell (the Spotify track is take 10, unissued
  at the time), Tatum, Waller, Django (not tied to a session). The tune stays at 7.
- Citation: see the note under #4 in the 001-020 file (that tune's Monk citation).
