# Research notes: first recordings and recording dates (#541–#560, LIGHT tier)

Data file: [`src/data/songs-541-560.ts`](../src/data/songs-541-560.ts). Written November 2026.

**Status:** no Spotify matching (account banned); every `recordings` list is empty with a
`// TODO pending Spotify match` comment. Candidates are in [Pending Spotify match](#pending-spotify-match).

## Method

- JazzStandards.com page text (stubs): credits and "Listen and Compare" samples only (no dates).
- ClassicJazzStandards.com has **no page** for any tune in this batch.
- Wikipedia song/album articles (fetched; several tune articles returned 404 or are only disambiguation pages: Monk's Mood, Blues in the Closet, Alfie, Then I'll Be Tired of You, UMMG, Struttin').
- Web search snippets of UCSB DAHR, MusicBrainz-derived and discography sites for the gaps.
- Nothing is `documented`: no source read explicitly says "first recording" for any tune here.
- Dates are session dates; precision is cut to what sources agree on.

## Per-song findings

### 541. Chicago
- earliest-known Synco Jazz Band 1922-08-10 (Wikipedia). A Markel's Orchestra OKeh session of "August 1922" (DAHR) also exists, order unconfirmed.
### 542. Monk's Mood
- earliest-known **Thelonious Monk Sextet, 1947-11-21** (Blue Note; corrected in review). Wikipedia's [Genius of Modern Music](https://en.wikipedia.org/wiki/Genius_of_Modern_Music:_Volume_1) article dates the Blue Note take to November 21, 1947 (Monk, George Taitt, Sahib Shihab, Bob Paige, Art Blakey). The agent had first picked the 1957 Riverside trio version with Coltrane and Wilbur Ware (Apr 12 vs Apr 16, 1957), which is ten years later. No source calls the 1947 take the first, so `earliest-known`.
### 543. Blues in the Closet
- earliest-known Pettiford/Babasin cellos, 1953 (May 14 session vs June 27 radio date). WARN: 1953 is before JS's year 1955 (JS dates the tune later; recording is the earlier fact).
### 544. Sister Sadie
- earliest-known Horace Silver, 1959-08-30 (Wikipedia).
### 545. Alfie
- earliest-known Cilla Black, autumn 1965 (year only). Rollins' album session 1966-01-26.
### 546. Warm Valley
- earliest-known Ellington, 1940-09 (Sept 5 Chicago per discography snippets; other dates surfaced).
### 547. Darktown Strutters Ball
- earliest-known Six Brown Brothers 1917-05-09 (Wikipedia).
### 548. Blue 'N' Boogie — `earliest-known` (changed in sweep: was null)
- `null`. Sources conflict (a Hawkins 1944 claim; Guild 1945 dates that are inconsistent, e.g. "February 29, 1945"), nothing reliable.
- **Sweep:** JazzStandards.com Groovin’ High page: sextet session Feb 9, 1945 produced “Blue ’N’ Boogie”; Guild 1001 (MusicBrainz snippet). Discounted the Hawkins 1944 claim (no source) and the impossible “February 29, 1945”.
### 549. Cabin in the Sky
- earliest-known Ethel Waters, 1940, no session date.
### 550. Pick Yourself Up
- earliest-known Fred Astaire 1936-07-26 (Wikipedia).
### 551. Then I'll Be Tired of You
- earliest-known Freddy Martin 1934-08-09 (one non-discography source); DAHR Waller 1934-08-17. Doubtful.
### 552. How Insensitive
- earliest-known Jobim, 1963 album, no session date.
### 553. I Love Paris
- earliest-known Bing Crosby 1953-12-31 (only dated one); Baxter and Tony Martin 1953 undated and possibly earlier.
### 554. Let It Snow
- earliest-known Vaughn Monroe, fall 1945.
### 555. You Better Go Now — `earliest-known` (changed in sweep: was null)
- `null`. Wikipedia's "first recorded" account is a stage performance and self-contradictory (1936 vs 1937 revue); Holiday 1945 is year-only.
- **Sweep:** DAHR ARC P19909 “You better go now” / Fairchild and Carroll ; Ray Gliersdorf, work title New Faces (snippet, date not shown); SHS snippet: 1936, vocal Rae Giersdorf. Wikipedia: Mayfield & Bard 1936 “first recorded performance” (undated). Holiday Decca 73008, 1945-08-14 (DAHR snippet). Set 1936 year-only.
### 556. Struttin' with Some Barbecue
- earliest-known Hot Five 1927-12-09, Chicago (DAHR OKeh W82037).
### 557. Blue Bossa
- earliest-known Joe Henderson, Page One, 1963-06-03.
### 558. UMMG
- earliest-known Ellington, 1956-02 (single secondary database).
### 559. How Long, How Long Blues
- earliest-known Carr/Blackwell 1928-06-19 (JS year 1929).
### 560. After I Say I'm Sorry
- earliest-known Sam Lanin 1926-01-15.

## Pending Spotify match

Only values read in sources are filled; blanks mean not found. "FIRST" marks the firstRecording row.

| Tune | Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|---|
| Chicago | Synco Jazz Band (FIRST) | | 1922-08-10 | Wikipedia | | | | early jazz |
| Chicago | The Georgians | | 1922-11-29 | DAHR matrix 80696 | | | | dance band |
| Chicago | Frank Sinatra | | 1957-08-13 (one source) | DNAinfo | | | | vocal |
| Chicago | Django Reinhardt; Anita O'Day | | not found | JS samples only | | Digitalised; There's Only One... | | swing; vocal |
| Monk's Mood | Thelonious Monk w/ Coltrane, Ware (FIRST) | Coltrane, Wilbur Ware | 1957-04 (12 or 16, partial) | Wikipedia/search | Riverside | Thelonious Himself / Monk's Music | | bebop |
| Blues in the Closet | Pettiford/Babasin (FIRST) | Joe Comfort, Arnold Ross, Alvin Stoller | 1953 (May 14 or June 27) | search snippets, partial | | | | bebop |
| Blues in the Closet | Bud Powell | Ray Brown, Osie Johnson | 1956-09 | Wikipedia album | Verve 1958 | Blues in the Closet | | bebop |
| Sister Sadie | Horace Silver (FIRST) | | 1959-08-30 | Wikipedia | Blue Note 1959 | Blowin' the Blues Away | | hard bop |
| Sister Sadie | Hank Crawford | | 1960 (year only) | Wikipedia | Atlantic | More Soul | | soul jazz |
| Sister Sadie | Ray Charles | | 1961 (year only) | Wikipedia | Impulse! | Genius + Soul = Jazz | | soul jazz |
| Sister Sadie | Maceo Parker | | 1991 (year only) | Wikipedia | Verve | Mo' Roots | | funk |
| Alfie | Cilla Black (FIRST) | | 1965 autumn | Wikipedia | | | | pop |
| Alfie | Sonny Rollins | | 1966-01-26 | search snippet | | Alfie | | hard bop |
| Alfie | Carmen McRae | | 1966 (year only) | Wikipedia | | Alfie | | vocal |
| Warm Valley | Duke Ellington (FIRST) | Johnny Hodges | 1940-09 (Sept 5, partial) | search snippets | Victor | | ~3:00 | swing |
| Warm Valley | Art Farmer | Fred Hersch, Ray Drummond, Akira Tana | 1982-09 | Wikipedia | Concord 1983 | Warm Valley | 7:52 | contemporary |
| Darktown Strutters Ball | Six Brown Brothers (FIRST) | | 1917-05-09 | Wikipedia | | | | early |
| Darktown Strutters Ball | Original Dixieland Jazz Band | | 1917-05-30 | Wikipedia | Columbia A-2297 | | | early jazz |
| Darktown Strutters Ball | Fats Waller | | 1939-11-03 | Wikipedia | | | | swing |
| Darktown Strutters Ball | Dave Brubeck Quartet | | 1960 (year only) | Wikipedia | | | | cool |
| Blue 'N' Boogie | Dizzy Gillespie (Guild) | | 1945, day uncertain | search snippets | Guild | Groovin' High | | bebop |
| Blue 'N' Boogie | Miles Davis | | 1954 (year only) | Wikipedia | | Walkin' | | hard bop |
| Blue 'N' Boogie | Wes Montgomery | | 1962 (year only) | Wikipedia | | Full House | | hard bop |
| Blue 'N' Boogie | Sonny Rollins | | 1964 (year only) | Wikipedia | | Now's the Time | | |
| Cabin in the Sky | Ethel Waters (FIRST) | | 1940 | cast album listing | shellac set | | | stage |
| Pick Yourself Up | Fred Astaire (FIRST) | | 1936-07-26 | Wikipedia | Brunswick 7717 | | | film |
| Pick Yourself Up | Nat King Cole | | 1944 (year only) | Wikipedia | | | | vocal |
| Pick Yourself Up | George Shearing | | 1950 (year only) | Wikipedia | | | | cool |
| Pick Yourself Up | Ella Fitzgerald/Nelson Riddle | | 1962 (year only) | Wikipedia | | | | vocal |
| Then I'll Be Tired of You | Freddy Martin (FIRST, unconfirmed) | | 1934-08-09 | one web source | | | | dance band |
| Then I'll Be Tired of You | Fats Waller and his Rhythm | | 1934-08-17 | DAHR BS-84106 | Victor 24708 | | | swing |
| Then I'll Be Tired of You | Don Mayfield | | 1934-08-22 | DAHR BS-83794 | | | | dance band |
| How Insensitive | Jobim (FIRST) | | 1963 (year only) | Wikipedia | Verve | The Composer of Desafinado, Plays | 2:53 | bossa nova |
| How Insensitive | Stan Getz & Luiz Bonfa | | 1963 (year only) | Wikipedia | | Jazz Samba Encore! | | Latin |
| How Insensitive | Wes Montgomery | | 1966 (year only) | Wikipedia | | Tequila | | |
| How Insensitive | Pat Martino | | 1972 (year only) | Wikipedia | | The Visit | | |
| I Love Paris | Bing Crosby (FIRST dated) | | 1953-12-31 | Wikipedia | Decca | | | vocal |
| I Love Paris | Ella Fitzgerald | | 1956 (year only) | Wikipedia | | Cole Porter Song Book | | vocal |
| I Love Paris | Cal Tjader | | 1956 (year only) | Wikipedia | | Latin Kick | | Latin |
| I Love Paris | Stan Kenton | | 1958 (year only) | Wikipedia | | The Stage Door Swings | | big band |
| Let It Snow | Vaughn Monroe (FIRST) | | 1945 fall | Wikipedia | RCA Victor | | | pop |
| Let It Snow | Woody Herman | | 1946 (year only) | Wikipedia | Columbia | | | swing |
| Let It Snow | Dean Martin | | 1959 (year only) | Wikipedia | | A Winter Romance | | vocal |
| You Better Go Now | Billie Holiday | | 1945 (year only) | Wikipedia | | | | vocal |
| You Better Go Now | Billie Holiday (Carnegie Hall) | | 1947 (year only) | Wikipedia | | | | live |
| You Better Go Now | Percy Faith | | 1957 (live radio) | Wikipedia | | | | |
| Struttin' with Some Barbecue | Louis Armstrong Hot Five (FIRST) | Hardin, St. Cyr, Ory, Dodds | 1927-12-09 | DAHR W82037 | OKeh 8566 | | | early jazz |
| Blue Bossa | Joe Henderson (FIRST) | Kenny Dorham, McCoy Tyner, Butch Warren, Pete La Roca | 1963-06-03 | search (Wikipedia album) | Blue Note | Page One | | hard bop |
| Blue Bossa | Art Farmer; McCoy Tyner; Lou Donaldson; Eddie Daniels; Chet Baker; Bobby McFerrin | | not found | JS samples only | | Live at Stanford Jazz Workshop; Blue Bossa; Birdseed; My Funny Valentine | | various |
| UMMG | Duke Ellington (FIRST) | Johnny Hodges, Clark Terry | 1956-02-07/08 (partial) | Music Facts DB | | | | big band |
| UMMG | Art Farmer | Hersch, Drummond, Tana | 1982-09 | Wikipedia | Concord 1983 | Warm Valley | | contemporary |
| How Long, How Long Blues | Leroy Carr & Scrapper Blackwell (FIRST) | | 1928-06-19 | Wikipedia | Vocalion | | | blues |
| After I Say I'm Sorry | Sam Lanin (FIRST) | | 1926-01-15 | Wikipedia | Banner | | | dance band |
| After I Say I'm Sorry | Jean Goldkette | | 1926-01-28 | Wikipedia | Victor | | | dance band |
| After I Say I'm Sorry | Ella Fitzgerald | | 1939-10-12 | Wikipedia | Decca | | | swing |
| After I Say I'm Sorry | Tommy Dorsey | | 1940-02-01 | Wikipedia | Victor | | | swing |
