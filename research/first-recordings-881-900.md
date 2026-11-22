# Research notes: first recordings and recording dates (#881–#900, LIGHT tier)

Data file: [`src/data/songs-881-900.ts`](../src/data/songs-881-900.ts). Written November 2026.

**Status:** Spotify matching was done on 2026-11-22 (see the last section, "Spotify matching"). The candidate versions below are the list it started from. ClassicJazzStandards.com has no page
for any tune in this batch.

## Method

- Credits: the JazzStandards.com stub pages (local text dumps). Their "Listen and Compare" samples supply the
  performer/album names in the "Likely Spotify album" column.
- Facts and dates: Wikipedia song/album articles, plus search-result snippets from UCSB DAHR, MusicBrainz and
  SecondHandSongs (its pages were not opened, only quoted in search results). Dates that rest on one snippet are
  flagged "unverified".
- `certainty` is `earliest-known` everywhere, because no source I read says in so many words "this was the first
  recording"; `documented` is used only for #883. Stage/film premieres are not counted as recordings.
- Blank cells mean no source I read gave the value. "Released YYYY" means no session date was found.

- **Extended research (November 2026):** the file was extended toward 8–12 dated versions per tune, using only sources that were read or whose search snippet showed the date. Sources: Wikipedia song and album articles (recording dates, personnel, track lengths), plosin.com (Bird/Miles sessions), the Wikipedia list "songs introduced by Fred Astaire", Sounds and Colours, the Leroy Anderson Foundation, a blog quoting a Blue Note session listing, a forum discography (Lotus Blossom; flagged), and DAHR/MusicBrainz/SecondHandSongs search-result snippets (flagged; no URL given where none was returned). Refused or failed: DAHR (403 on direct fetch), castalbums.org (403, from the sweep), tonybennett discography site (503), pepperadams.com (timeout), a Billboard PDF (too large to open); none was retried or worked around, and no mirrors were used. Several wrongly guessed Wikipedia titles returned 404 and were replaced by searched titles. Each tune has a "Dated candidates: N" line. Challenges to the first recordings (not applied to src/): #884 Fred Astaire 1936-01-30; #890 Perry Como single, December 1960; #887 José Prates "Nanã Imborô" 1958 (same melody, for the user to rule on). Doubtful existing first recordings: #886 (1947 Hodges/Ellington side, first released 1951, so perhaps unissued at the time), #895 (issue date of Parker's side not found).

## Per-song findings

- **881 Dizzy Atmosphere** — earliest-known: Dizzy Gillespie Sextet with Charlie Parker, Musicraft, 1945-02
  (searches give Feb 9 or Feb 28; Wikipedia says only 1945). No earlier version found.
- **882 Moonlight Serenade** — earliest-known: Glenn Miller, 1939-04-04 (Wikipedia). Earlier 1935 song "Now I Lay
  Me Down to Weep" is the same melody, no recording found.
- **883 Goin’ Out of My Head** — documented: Little Anthony and the Imperials, 1964 (Wikipedia: "first recorded
  by"; single released 1964-10-13, session date not found).
- **884 I’m Putting All My Eggs in One Basket** — CHALLENGE (extended research): Fred Astaire, 1936-01-30, Brunswick 7609 (Wikipedia, List of songs introduced by Fred Astaire), predates Louis Armstrong 1936-02-04 (Wikipedia, cites 78discography.com), the first-round entry. The catalog (src/) is unchanged; the table marks Astaire as **first**.
- **885 Perfidia** — earliest-known: Orquesta Hermanos Domínguez, 1939 (DAHR: “before 2/22/1939”, Victor 75939; from the sweep, matches src/). Xavier Cugat’s session is 1939-06-12 per Wikipedia (not 1940); Juan Arvizu 1939-04-17.
- **886 Lotus Blossom** — earliest-known (DOUBTFUL, extended research): first-round entry Duke Ellington orchestra 1947-11-11 could not be confirmed. Johnny Hodges recorded it as “Charlotte Russe” in 1947 but SecondHandSongs (snippet) gives first release January 1951, so it may not have been issued at the time; first dated version under the title “Lotus Blossom” is Hodges 1959-04-07 (forum quoting Dryden). Kenny Dorham’s “Lotus Blossom” is a different tune. See the table notes.
- **887 Mas Que Nada** — earliest-known: Zé Maria album *Tudo Azul - Bossa E Balanço*, 1962 (Wikipedia); Jorge Ben
  single 1963-01-10. Extended research: possible earlier same-melody record, José Prates “Nanã Imborô” (LP *Tam... Tam... Tam...!*, released 1958), for the user to rule on; the table keeps Zé Maria as first.
- **888 I Ain’t Got Nothin’ but the Blues** — earliest-known: Ellington/Al Hibbler, 1944-12-01 (Wikipedia).
- **889 Maple Leaf Rag** — earliest-known: US Marine Band, 1906 (earliest surviving per Wikipedia); Sweatman
  cylinder c.1900 lost.
- **890 Make Someone Happy** — CHALLENGE (extended research): Perry Como single RCA Victor 47-7812, issued December 1960 (Billboard ad 1960-12-19, chart 1960-12-24, snippets; session date not found), predates the Do Re Mi cast album (recorded 1961-01-08, released January 1961; sweep). src/ unchanged; the table marks Como as **first**.
- **891 Serenata** — earliest-known: Leroy Anderson "Pops" Concert Orchestra, 1950-09-11 (DAHR matrix 76809);
  premiere 1947-05-10 is not a recording.
- **892 Black Coffee** — earliest-known: Sarah Vaughan, 1949-01-20 (MusicBrainz snippet; unverified).
- **893 A Taste of Honey** — earliest-known: Bobby Scott, 1960-10-25 (SecondHandSongs snippet; unverified).
- **894 Half Nelson** — earliest-known: Miles Davis All Stars, 1947-08-14 (Wikipedia Savoy/Dial article).
- **895 Cheryl** — earliest-known: Charlie Parker Quintet, 1947-05-08 (Wikipedia Savoy/Dial article).
- **896 I’m an Old Cowhand** — earliest-known: Bing Crosby/Jimmy Dorsey, 1936-07-17 (Wikipedia).
- **897 The Glory of Love** — earliest-known: Willie Bryant, 1936-04-09 (DAHR matrix BS-99975, Bluebird B-6374, seen in a search snippet; extended research). Goodman 1936-04-23 is DAHR-confirmed.
- **898 Baby, It’s Cold Outside** — earliest-known: Dinah Shore & Buddy Clark, 1949-03-17 (Wikipedia). The Loesser/
  Garland Mercury disc is undated, so this may not be the earliest.
- **899 Route 66** — earliest-known: King Cole Trio, 1946-03-16 (Wikipedia).
- **900 Snowfall** — earliest-known: Claude Thornhill, 1941-05-26 (search snippets: discography and
  SecondHandSongs). JazzStandards.com lists "Ray Charles" as lyricist; another page mentions Ruth Thornhill;
  unresolved.

## Pending Spotify match

Columns: Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style

### 881. Dizzy Atmosphere
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Dizzy Gillespie Sextet (**first**) | Charlie Parker as, Clyde Hart p, Remo Palmieri g, Slam Stewart b, Cozy Cole d | 1945-02-28 | plosin.com Bird sessions https://www.plosin.com/milesahead/BirdSessions.aspx?s=450228 | Musicraft 488 (78) | Savoy compilations (e.g. *Groovin' High*) | 2:46 | Bebop |
| Dizzy Gillespie / Charlie Parker (live) | Parker as, John Lewis p, Al McKibbon b, Joe Harris d | 1947-09-29 (Carnegie Hall) | plosin.com https://plosin.com/MilesAhead/BirdSessions.aspx?s=470929 | Black Deuce 78 / Roost etc. | *Diz 'N Bird at Carnegie Hall* | 4:04 | Bebop |
| Charlie Parker Quintet (live, Onyx Club; title spelled "Dizzy at Atmosphere") | Miles Davis tp, Duke Jordan p, Tommy Potter b, Max Roach d | 1948-07-06 | Wikipedia https://en.wikipedia.org/wiki/Bird_on_52nd_St. | *Bird on 52nd St.* (Fantasy/OJC) | *Bird on 52nd Street* | 2:59 | Bebop |
| Charlie Parker / Fats Navarro (live Birdland, private tape) | Fats Navarro tp, Bud Powell p, Curley Russell b, Art Blakey d | 1950-05-15/16 | Wikipedia https://en.wikipedia.org/wiki/One_Night_in_Birdland | *One Night in Birdland* (Columbia, 1977) | *One Night in Birdland* | 6:52 | Bebop |
| Dizzy Gillespie with Stan Getz, Paul Gonsalves, Coleman Hawkins | Wynton Kelly p, Wendell Marshall b, J.C. Heard d | 1957-06-26 | Wikipedia https://en.wikipedia.org/wiki/Sittin'_In_(Dizzy_Gillespie_album) | *Sittin' In* (Verve MG V-8225) | same | 10:57 | Mainstream/bop jam |
| Oscar Peterson & Dizzy Gillespie | duo | 1974-11-28/29 | Wikipedia https://en.wikipedia.org/wiki/Oscar_Peterson_and_Dizzy_Gillespie | *Oscar Peterson and Dizzy Gillespie* (Pablo) | same | 4:55 | Mainstream/bop |
Dated candidates: 6 (fewer than 8: searched the Gillespie/Parker live and Savoy compilations, Wikipedia track lists and plosin.com; other versions found without a session date were not counted; *Groovin' High* (Savoy, 1955) is a compilation of the 1945-47 sessions, so not a separate version).
- **Extended research:** 1945-02-28 date from plosin.com (Musicraft 488 was issued, so it counts). The Wikipedia song article gives only "1945". Earlier version: none found. Guitarist credit differs between sources (Palmieri per plosin; some list Paparelli). A 1945-12-10 AFRS Jubilee broadcast (Rebop Six, no Parker) is a broadcast, not counted. The previous rows "Charlie Parker, *Bird on 52nd Street*" and "Oscar Peterson & Dizzy Gillespie" now have dates.

### 882. Moonlight Serenade
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Glenn Miller and His Orchestra (**first**) | | 1939-04-04 | Wikipedia https://en.wikipedia.org/wiki/Moonlight_Serenade | Bluebird (A-side with "Sunrise Serenade") | *The Essential Glenn Miller* | 3:15–3:45 | Swing/dance band |
| Jan Savitt Orchestra | | 1939-07-07 | DAHR matrix 65935 (search-result snippet; page itself returned 403) https://adp.library.ucsb.edu/index.php/matrix/refer/2000294048 | Decca | | | Dance band |
| Teddy Phillips Orchestra | | 1957-03-15 | DAHR matrix (search-result snippet; Decca DL-8550) https://adp.library.ucsb.edu/index.php/matrix/refer/2000320300 | Decca DL-8550 | | | Dance band |
| Ella Fitzgerald | Harry Edison tp, Frank DeVol cond. | 1958-11-24 / 1959-07-11 (per-track date not given) | Wikipedia https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_Sweet_Songs_for_Swingers | *Sings Sweet Songs for Swingers* (Verve, 1959) | same | 3:03 | Vocal jazz |
| Henry Mancini | | released 1963 (session not found) | Wikipedia https://en.wikipedia.org/wiki/Uniquely_Mancini | *Uniquely Mancini* (RCA Victor LSP-2692) | same | | Orchestral pop/jazz |
| Frank Sinatra | Nelson Riddle arr., Bill Miller p, Al Viola g, Irving Cottler d | 1965-11-29/30 | Wikipedia https://en.wikipedia.org/wiki/Moonlight_Sinatra | *Moonlight Sinatra* (Reprise, 1966) | same | 3:26 | Vocal |
| Kurt Elling | Laurence Hobgood p, Clay Jenkins tp, Bob Sheppard reeds, Marc Johnson b, Peter Erskine d | 2001-01-29 / 02-01 | Wikipedia https://en.wikipedia.org/wiki/Flirting_with_Twilight | *Flirting with Twilight* (Blue Note, 2001) | same | 4:22 | Contemporary vocal |
| Carly Simon | | 2004–2005 | Wikipedia https://en.wikipedia.org/wiki/Moonlight_Serenade_(Carly_Simon_album) | *Moonlight Serenade* (Columbia, 2005) | same | 4:02 | Pop standards |
| Ben Bernie Orchestra | | date not found (not counted) | | | *Dinah* | | Dance band |
| Dick Hyman | | date not found (not counted) | | | *Stompin' at the Savoy* | | Jazz organ |
Dated candidates: 8
- **Extended research:** DAHR pages return 403 to direct fetches, so the two DAHR rows (Savitt, Phillips) rest on search-result snippets that showed the date; the Phillips URL came from a search result on an alternate DAHR host and is cited on the main host. Wikipedia's song article lists no earlier recording; the 1935 "Now I Lay Me Down to Weep" version was never recorded.

### 883. Goin’ Out of My Head
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Little Anthony & the Imperials (**first**) | | released 1964-10-13 (session date not found) | Wikipedia https://en.wikipedia.org/wiki/Goin'_Out_of_My_Head | DCP single 1119 / *Goin' Out of My Head* | | 2:30–3:00 | Pop/R&B |
| Wes Montgomery | Oliver Nelson arr., Herbie Hancock/Roger Kellaway p, George Duvivier b, Grady Tate d, Candido congas | 1965-11-20 / 12-07 / 12-08 / 12-22 (per-track date not given) | Wikipedia https://en.wikipedia.org/wiki/Goin'_Out_of_My_Head_(album) | *Goin' Out of My Head* (Verve, 1966) | same | 2:14 | Jazz guitar/pop-jazz |
| The Zombies | | 1966-10-23 | Wikipedia https://en.wikipedia.org/wiki/Goin'_Out_of_My_Head | Decca single (1967-03-17) | | | Pop/rock |
| Ella Fitzgerald & Duke Ellington (live) | | 1966 (Juan-les-Pins, Jun 26 – Jul 29; search snippet) | Wikipedia https://en.wikipedia.org/wiki/Ella_and_Duke_at_the_Cote_D%27Azur | *Côte d'Azur Concerts* (Verve) | *Ella & Duke Ellington Cote D'Azur Concerts* | ~3:03 | Vocal jazz |
| Les McCann | | date not found (not counted) | | | *Talkin' Verve* | | Soul jazz |
Dated candidates: 4 (fewer than 8: the Wikipedia song article lists no jazz covers; searches for Les McCann, Ramsey Lewis, Earl Grant (Decca) found versions but no readable dated source, DAHR returns 403)
- **Extended research:** no earlier recording found. Little Anthony's single is an issued record (1964-10-13); the actual session date is not stated in any source read. The date given for Ella's track in one streaming listing is 1966-07-28 (not counted as a source).

### 884. I’m Putting All My Eggs in One Basket
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Fred Astaire (**first**, CHALLENGE: replaces Armstrong) | | 1936-01-30 (Los Angeles) | Wikipedia, List of songs introduced by Fred Astaire https://en.wikipedia.org/wiki/List_of_songs_introduced_by_Fred_Astaire | Brunswick 7609 (A-side with "We Saw the Sea") | *The Astaire Story* / Astaire compilations (check before matching) | | Film-song vocal |
| Louis Armstrong | | 1936-02-04 | Wikipedia https://en.wikipedia.org/wiki/I'm_Putting_All_My_Eggs_in_One_Basket (cites 78discography.com) | Decca 698A | *Rhythm Saved the World* | 2:45–3:15 | Early swing |
| Boswell Sisters | | 1936-02-12 | Wikipedia https://en.wikipedia.org/wiki/I'm_Putting_All_My_Eggs_in_One_Basket | Decca 709A | | | Vocal group |
| Zarah Leander (Swedish version) | | 1936 (year only) | Wikipedia https://en.wikipedia.org/wiki/I'm_Putting_All_My_Eggs_in_One_Basket | | | | Vocal |
| Bob Wills and His Texas Playboys | | 1945 (year only; radio transcription) | Wikipedia https://en.wikipedia.org/wiki/I'm_Putting_All_My_Eggs_in_One_Basket | *Tiffany Transcriptions Vol. 6* (released 1987) | same | | Western swing |
| Carmen McRae | Tadd Dameron or Jimmy Mundy arr. | released 1956 (session not found) | Wikipedia https://en.wikipedia.org/wiki/Blue_Moon_(Carmen_McRae_album) | *Blue Moon* (Decca) | same | 2:24 | Vocal jazz |
| Ella Fitzgerald & Louis Armstrong | Oscar Peterson p, Herb Ellis g, Ray Brown b, Louie Bellson d | 1957-07-23 / 07-31 / 08-13 (per-track date not given) | Wikipedia https://en.wikipedia.org/wiki/Ella_and_Louis_Again | *Ella and Louis Again* (Verve MGV 4006-2, 1957) | same | 3:26 | Vocal jazz |
| Ella Fitzgerald | Paul Weston arr. | 1958-03-13 to 03-19 (per-track date not given) | Wikipedia https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_the_Irving_Berlin_Song_Book | *Ella Fitzgerald Sings the Irving Berlin Song Book* (Verve MGV 4019-2) | same | 3:01 | Vocal jazz |
| Diane Schuur & B.B. King | | released 1994 | Wikipedia https://en.wikipedia.org/wiki/I'm_Putting_All_My_Eggs_in_One_Basket | *Heart to Heart* | same | | Vocal jazz/blues |
| Stacey Kent | | released 2000 | Wikipedia https://en.wikipedia.org/wiki/I'm_Putting_All_My_Eggs_in_One_Basket | *Let Yourself Go: Celebrating Fred Astaire* | same | | Contemporary vocal |
| Dave Pell Octet | | date not found (not counted) | | | *Irving Berlin Songbook* | | Cool/West Coast |
Dated candidates: 10
- **CHALLENGE (earlier first recording):** Fred Astaire, recorded 1936-01-30 in Los Angeles, Brunswick 7609 (a commercial 78, so issued at the time), same song (from *Follow the Fleet*). Source: Wikipedia, List of songs introduced by Fred Astaire (its column is "Date of first commercial recording"; the page lists Brunswick 7609 for both this song and "We Saw the Sea", which is consistent with the two being the A and B side). This is 5 days earlier than Armstrong 1936-02-04. src/ not changed. Weak spot: the date comes from one Wikipedia list; not verified in DAHR (403 / not reached) or 78discography.

### 885. Perfidia — `earliest-known` (changed in sweep: was Cugat 1940)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Orquesta Hermanos Domínguez (**first**) | | 1939 (DAHR: "before 2/22/1939") | DAHR (from the sweep; search snippet) https://adp.library.ucsb.edu/index.php/objects/refer/48251 | Victor 75939 | | | Mexican bolero |
| Lupita Palomera / Lira de San Cristóbal | | 1939 (passed 2/22/1939) | DAHR matrix MBS-032027 (sweep, snippet) https://adp.library.ucsb.edu/index.php/matrix/refer/200035718 | Victor | | | Bolero vocal |
| Xavier Cugat and His Waldorf-Astoria Orchestra | | 1939-06-12 | Wikipedia https://en.wikipedia.org/wiki/Perfidia | Victor (released 1939-08-21, B-side "Nana") | | 2:45–3:15 | Latin dance band |
| Glenn Miller Orchestra (Dorothy Claire, Modernaires) | | 1941-02-19 | DAHR matrix BS-060914 (search snippet; page not fetched) https://adp.library.ucsb.edu/index.php/matrix/refer/200048863 | Bluebird B-11095 | Glenn Miller compilations (check before matching) | | Swing |
| Los Panchos | | 1947-02-17 | Wikipedia https://en.wikipedia.org/wiki/Perfidia | | | | Bolero trio |
| Ahmad Jamal's Three Strings | | 1952-06 (SecondHandSongs snippet, page not opened) | https://secondhandsongs.com/artist/2997/covers | Epic 627 (per ahmadjamal.com) | *Legendary Okeh & Epic Recordings* (check before matching) | | Piano trio |
| Mel Tormé & Billy May | Billy May arr. | 1959-03-21 to 04-02 | Wikipedia https://en.wikipedia.org/wiki/%C2%A1Ol%C3%A9_Torm%C3%A9!:_Mel_Torm%C3%A9_Goes_South_of_the_Border_with_Billy_May | *¡Olé Tormé!* (Verve, 1959) | same | 2:08 | Vocal/Latin |
| The Ventures | | released late 1960 (session not found) | Wikipedia https://en.wikipedia.org/wiki/Perfidia | Dolton single | | | Instrumental rock |
| Phyllis Dillon | | 1967 | Wikipedia https://en.wikipedia.org/wiki/Perfidia | Treasure Isle | | | Rocksteady |
| Jimmy Dorsey | | date not found (not counted; Decca matrix 67711 "Tonight (Perfidia)") | | | *The Great Jimmy Dorsey* | | Swing |
| Nat King Cole | | date not found (not counted) | | | *Nat King Cole* | | Vocal jazz |
Dated candidates: 9
- **Extended research:** the table previously still showed Cugat as first, while the sweep (and src/) already use Hermanos Domínguez; fixed here. Wikipedia gives Cugat's session as 1939-06-12 (so "1940" in the first-round note was wrong), still later than the Domínguez disc (before 1939-02-22). Hermanos Domínguez date is "before 2/22/1939" only, an issued Victor record. No earlier recording found. DAHR returned 403 for a direct fetch earlier in this research; the DAHR rows rely on snippets.

### 886. Lotus Blossom
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington Orchestra / Johnny Hodges (as "Charlotte Russe") (**first**, UNVERIFIED, see note) | | 1947-11-11 (first-round search entry; not confirmed); SecondHandSongs snippet says recorded 1947, first released January 1951 | search-result discography (first round); https://secondhandsongs.com/performance/323713 (snippet only, bot-check site) | possibly Sunrise/Mercer, issue date unclear | | | Big band/small group |
| Johnny Hodges ("Lotus Blossom", first under this title) | | 1959-04-07 | forum post quoting Ken Dryden (Mosaic MD7-200); crowd-posted, not primary https://www.organissimo.org/forum/topic/92693-billy-strayhorns-lotus-blossom-aka-charlotte-russe/ | Verve (first released 1979 per a snippet) | | | Mainstream |
| Duke Ellington Trio | Aaron Bell b, Sam Woodyard d | 1961-03-02 | Wikipedia https://en.wikipedia.org/wiki/Piano_in_the_Foreground | *Piano in the Foreground* (Columbia, 1961) | same | 3:18 | Piano trio |
| Duke Ellington (solo piano) | | 1967-08-28 to 11-15 (album span; musicfactsdb snippet says 1967-08-30 for the solo take) | Wikipedia https://en.wikipedia.org/wiki/...And_His_Mother_Called_Him_Bill | *...And His Mother Called Him Bill* (RCA, 1968) | same | 3:54 | Solo piano |
| Duke Ellington (live, duo) | Joe Benjamin b, Rufus Jones d | 1972-04-10 | Wikipedia https://en.wikipedia.org/wiki/Live_at_the_Whitney | *Live at the Whitney* (Impulse!, released 1995) | same | 2:35 | Piano trio |
| Joe Henderson | Wynton Marsalis tp, Stephen Scott p, Christian McBride b, Gregory Hutchinson d | 1991-09-03 / 09-06 / 09-08 | Wikipedia https://en.wikipedia.org/wiki/Lush_Life:_The_Music_of_Billy_Strayhorn | *Lush Life: The Music of Billy Strayhorn* (Verve, 1992) | same | 4:31 | Post-bop |
| Charles Lloyd | John Abercrombie g, Brad Mehldau p, Larry Grenadier b, Billy Higgins d | 1999-12 | Wikipedia https://en.wikipedia.org/wiki/The_Water_Is_Wide_(Charles_Lloyd_album) | *The Water Is Wide* (ECM, 2000) | same | 5:39 | Post-bop/ECM |
| Chris Potter | Craig Taborn Fender Rhodes, Wayne Krantz g, Nate Smith d | 2006-01-31 | Wikipedia https://en.wikipedia.org/wiki/Underground_(Chris_Potter_album) | *Underground* (Sunnyside, 2006) | same | 5:09 | Contemporary jazz |
| George Cables Trio | Essiet Essiet b, Victor Lewis d | 2015-02-10 | Wikipedia https://en.wikipedia.org/wiki/In_Good_Company_(George_Cables_album) | *In Good Company* (HighNote, 2015) | same | 8:17 | Piano trio |
| Kenny Dorham Quartet (**different composition**: Dorham's own "Lotus Blossom") | Ernie Henry, Eddie Mathias, G.T. Hogan | 1957-11-13 (search snippet) | https://en.wikipedia.org/wiki/2_Horns_/_2_Rhythm | *2 Horns / 2 Rhythm* (Riverside) | *Two Horns, Two Rhythms* | | Hard bop |
Dated candidates: 9 (not counting the Dorham row, a different tune)
- **Doubtful first recording:** the first-round "Duke Ellington Orchestra, 1947-11-11" could not be confirmed anywhere. What the sources do say: Hodges recorded it as "Charlotte Russe" in 1947 (late October, Detroit, per a snippet; Songfacts and Night Lights say for Ellington's Sunrise label), and SecondHandSongs gives first release January 1951 (Mercer era). If that is right the 1947 session was NOT issued at the time, which under the user's rule means it should not count as the first recording; the earliest issued-at-the-time version I can date is then Hodges 1950/51 (release, session 1947) or the first one named "Lotus Blossom", Hodges 1959-04-07. src/ not changed. Needs a proper Ellington discography (Timmer, Lordisco) to settle.
- **Different composition:** Kenny Dorham's "Lotus Blossom" (2 Horns/2 Rhythm; also Max Roach's version) is Dorham's own tune, not Strayhorn's. The first-round row was a Dorham album; it should not be matched as this tune.
- **Date conflict resolved:** the Ellington trio date is 1961-03-02 on Wikipedia (the first-round note said 03-01/02; the forum discography also says 03-02).

### 887. Mas Que Nada
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| José Prates, "Nanã Imborô" (CHALLENGE candidate, same melody under another title; see note) | | released 1958 (session date not found) | Sounds and Colours https://soundsandcolours.com/articles/brazil/jose-prates-incredibly-rare-brazilian-classic-tamtamtam-reissued-26911/ ; Wikipedia https://en.wikipedia.org/wiki/Mas_que_nada | *Tam... Tam... Tam...!* (1958 LP; label Polydor per a search summary only) | *Tam Tam Tam* (Trunk reissue, 2015; check before matching) | | Afro-Brazilian percussion/vocal |
| Zé Maria with Jorge Ben (**first** in src/) | | 1962 (year only) | Wikipedia https://en.wikipedia.org/wiki/Mas_que_nada | *Tudo Azul - Bossa E Balanço* | | | Bossa nova |
| Jorge Ben | | single released 1963-01-10 (session date not found) | Wikipedia https://en.wikipedia.org/wiki/Mas_que_nada | *Samba Esquema Novo* (Philips) | same | 2:20–3:00 | Samba |
| Tamba Trio | | 1963 (year only) | Wikipedia https://en.wikipedia.org/wiki/Mas_que_nada | | | | Bossa nova |
| Sérgio Mendes & Brasil '66 | Lani Hall voc, Sérgio Mendes p | released 1966-08 (session date not found) | Wikipedia https://en.wikipedia.org/wiki/Herb_Alpert_Presents_Sergio_Mendes_%26_Brasil_%2766 | *Herb Alpert Presents Sergio Mendes & Brasil '66* (A&M SP-4116) | same | 2:38 | Latin jazz/pop |
| Oscar Peterson | Sam Jones b, Louis Hayes d, Henley Gibson cga | 1966-12-12 / 12-14 | Wikipedia https://en.wikipedia.org/wiki/Soul_Espa%C3%B1ol | *Soul Español* (Limelight, 1966) | same | 2:27 | Latin jazz |
| Dizzy Gillespie (live, Memory Lane, Los Angeles) | James Moody reeds, Mike Longo p, Frank Schifano b, Otis Candy Finch d | 1967-05-25 / 05-26 | Wikipedia https://en.wikipedia.org/wiki/Swing_Low,_Sweet_Cadillac | *Swing Low, Sweet Cadillac* (Impulse!, 1967) | same | 6:15 | Jazz/Latin |
| Sérgio Mendes | | 1989 (year only; re-recording) | Wikipedia https://en.wikipedia.org/wiki/Mas_que_nada | *Arara* | same | | Brazilian pop |
| Sérgio Mendes feat. The Black Eyed Peas | | released 2006-06-19 (session not found) | Wikipedia https://en.wikipedia.org/wiki/Mas_que_nada | *Timeless* | same | | Pop/Brazilian |
Dated candidates: 9
- **CHALLENGE candidate (possible earlier first recording):** José Prates's "Nanã Imborô" on the LP *Tam... Tam... Tam...!* (released 1958) "contains the track that would be later shaped by Jorge Ben into 'Mas Que Nada'" (Sounds and Colours); Wikipedia says the track has the melody and vocalizations Ben later used. Issued at the time: yes (a 1958 LP). Same composition: only partly. It is a different title and, as far as the sources say, a vocal/percussion chant; neither page says whether it is instrumental, and no page names a recording date. Whether it counts as "the same melody under another title" is the user's call; I did not change src/. Even if rejected, Zé Maria 1962 is still a year only.
- **Extended research:** the src/ first recording (Zé Maria 1962) stands otherwise. Sérgio Mendes's debut recording date and Tamba Trio's session date were not found.

### 888. I Ain’t Got Nothin’ but the Blues
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington & Al Hibbler (**first**) | | 1944-12-01 | Wikipedia https://en.wikipedia.org/wiki/I_Ain't_Got_Nothin'_but_the_Blues (cites 78discography.com) | RCA Victor 20-1623B | | 2:45–3:15 | Big band |
| Ella Fitzgerald | Duke Ellington p/arr., Ben Webster/Johnny Hodges reeds etc. (album-wide) | 1957-06 to 10 (album span; Wikipedia gives two slightly different ranges, per-track date not given) | Wikipedia https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_the_Duke_Ellington_Song_Book | *Ella Fitzgerald Sings the Duke Ellington Song Book* (Verve, 1957) | same | 4:39 | Vocal jazz |
| Dinah Shore with Red Norvo | Red Norvo vib, Jerry Dodgion as, Jimmy Wyble g, John Mosher b, John Markham d | 1960 (year only) | Wikipedia https://en.wikipedia.org/wiki/Dinah_Sings_Some_Blues_with_Red | *Dinah Sings Some Blues with Red* (Capitol, 1960) | same | 3:52 | Vocal jazz |
| Ella Fitzgerald & Joe Pass | Joe Pass g | 1976-01-26 to 02-08 | Wikipedia https://en.wikipedia.org/wiki/Fitzgerald_and_Pass..._Again | *Fitzgerald and Pass... Again* (Pablo, 1976) | same | 4:04 | Vocal/guitar duo |
| Sarah Vaughan | Norman Granz prod. | 1979 (year only; Hollywood and New York) | Wikipedia https://en.wikipedia.org/wiki/The_Duke_Ellington_Songbook,_Vol._2 | *Duke Ellington Song Book Two* (Pablo, 1979/80 per sources) | same | 4:36 | Vocal jazz |
| Robben Ford | | released 1988 (session not found) | Wikipedia https://en.wikipedia.org/wiki/I_Ain't_Got_Nothin'_but_the_Blues | *Talk to Your Daughter* | same | | Blues-rock/jazz |
| Roseanna Vitro | | released 1993 (session not found) | Wikipedia https://en.wikipedia.org/wiki/I_Ain't_Got_Nothin'_but_the_Blues | *Softly* | same | | Vocal jazz |
| Karrin Allyson | | 1996-01-05 / 1997-03-10 to 03-14 / 03-17 / 04-24 to 04-25 (per-track date not given) | Wikipedia https://en.wikipedia.org/wiki/Daydream_(Karrin_Allyson_album) | *Daydream* (Concord, 1997-08-19) | same | 6:59 | Vocal jazz |
| E.G. Kight | | released 2004 (session not found) | Wikipedia https://en.wikipedia.org/wiki/I_Ain't_Got_Nothin'_but_the_Blues | *Takin' It Easy* | same | | Blues |
| Mose Allison | | 1972 (live; "in your ear"; not verified) | JS sample (title only) | *Mose in Your Ear* | same | | Blues-jazz |
| Charlie Byrd | | date not found (not counted) | | | *Bluebyrd* | | Guitar jazz |
Dated candidates: 9 (Mose Allison's 1972 is not counted: only guessed from the album title; Byrd undated)
- **Extended research:** no earlier recording found; Ellington/Hibbler 1944-12-01 (issued as RCA Victor 20-1623B) stands. Sarah Vaughan's release year is 1979 or 1980 depending on the source.

### 889. Maple Leaf Rag
All DAHR rows below rest on search-result snippets that showed the date (DAHR pages return 403 to direct fetches).

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| US Marine Band (**first surviving**) | | 1906-10-15 (DAHR snippet; Wikipedia says 1906) | DAHR matrix B-3887 https://adp.library.ucsb.edu/index.php/matrix/refer/200005528 ; Wikipedia https://en.wikipedia.org/wiki/Maple_Leaf_Rag | Victor 16792 (a 1909 issue is shown on the DAHR issue page; first issue date not checked) | | 2:30–3:30 | Band/ragtime |
| Vess L. Ossman (banjo) | | 1907 (Jan–May range, DAHR snippet) | DAHR Columbia matrix 3626 https://adp.library.ucsb.edu/index.php/matrix/refer/2000139183 | Columbia | | | Banjo/ragtime |
| Lionel Belasco (piano) | | 1914-09-16 (DAHR snippet) | DAHR Victor matrix G-182 https://adp.library.ucsb.edu/index.php/matrix/refer/600000631 | Victor | | | Piano/Trinidad |
| Scott Joplin (piano roll) | | 1916-06 | Wikipedia https://en.wikipedia.org/wiki/Maple_Leaf_Rag | Aeolian Uni-Record roll | | | Ragtime |
| Albert Brunies' Halfway House Dance Orchestra | | 1925-09-25 (New Orleans; DAHR snippet) | DAHR Columbia matrix W140998 https://adp.library.ucsb.edu/index.php/matrix/refer/2000030763 | Columbia | | | New Orleans |
| Sidney Bechet & His New Orleans Feetwarmers | | 1932-09-15 (New York; DAHR snippet) | DAHR Victor matrix BS-73502 https://adp.library.ucsb.edu/index.php/matrix/refer/800039138 | Victor | | | New Orleans/trad |
| Tommy Dorsey Orchestra | | 1936-10-18 (DAHR snippet) | DAHR Victor matrix BS-02172 https://adp.library.ucsb.edu/index.php/matrix/refer/200025056 | Victor | | | Swing |
| Jelly Roll Morton | | 1938 (May/June/Dec at LoC; exact day not found) | search snippet (first round) | LoC recordings | *Complete Library of Congress Recordings* | | New Orleans |
| Lawson-Haggart Jazz Band | | 1953-01-09 (New York; DAHR snippet) | DAHR Decca matrix 83803 https://adp.library.ucsb.edu/index.php/matrix/refer/2000312020 | Decca | | | Dixieland |
| Joshua Rifkin | | released 1970-11 (session not found) | Wikipedia https://en.wikipedia.org/wiki/Maple_Leaf_Rag | *Scott Joplin: Piano Rags* (Nonesuch) | same | | Ragtime revival |
| James P. Johnson, Pops Foster, Baby Dodds | | 1940s (Town Hall concert; date not found; not counted) | | | *Jazz at Town Hall* | | Trad/stride |
| Ken Colyer's Allstars | | live; date not found (not counted) | | | *Live at York Arts Centre* | | Trad revival |
Dated candidates: 10 (Morton's 1938 is a year only)
- **Extended research:** no source read gives a recording date for the c.1900 Wilbur Sweatman cylinder (lost; Wikipedia, citing RedHotJazz). The 1906 Marine Band date comes from DAHR snippets, consistent with Wikipedia's "1906". Earlier first recording: none found.

### 890. Make Someone Happy — `earliest-known` (changed in sweep: was null; extended research challenges it, see note)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Perry Como (**first**, CHALLENGE; replaces the cast album) | | released 1960-12 (session date not found; shown in a Billboard ad of 1960-12-19; chart entry dated 1960-12-24) | search snippets: Billboard Record Programming 1960-12-19 https://www.worldradiohistory.com/Archive-All-Music/Billboard/60s/1960/Billboard-Record-Programming-1960-12-19.pdf (PDF too large to open; seen only in a snippet); Wikipedia https://en.wikipedia.org/wiki/Make_Someone_Happy_(song) | RCA Victor 47-7812 (b/w "Gone Is My Love") | *Make Someone Happy* (RCA Camden 1962; check before matching) | | Pop vocal |
| Original Broadway cast (John Reardon, Nancy Dussault) | | 1961-01-08 (Manhattan Center, New York; per the sweep's search results) | Cast Album Database https://castalbums.org/releases/21506 (403 to direct fetch); AllMusic https://www.allmusic.com/album/do-re-mi-rca-original-broadway-cast-mw0000115107 | RCA Victor cast album (released January 1961) | *Do Re Mi* cast album | | Show tune |
| June Christy & Bob Cooper | Bob Cooper ts/oboe/arr. | 1961-02 (Wikipedia 6 Feb; Presto Music 2 Feb; sources differ, only the month agrees) | Wikipedia https://en.wikipedia.org/wiki/Do-Re-Mi_(June_Christy_and_Bob_Cooper_album) | *Do-Re-Mi* (Capitol ST-1586, 1961) | same | | Cool/West Coast vocal |
| Coleman Hawkins | Tommy Flanagan p, Major Holley b, Eddie Locke d | 1962 (Wikipedia mirrors say 1962-04-16, Jazz Music Archives says 1962-08-16; only the year is certain) | Wikipedia https://en.wikipedia.org/wiki/Coleman_Hawkins_Plays_Make_Someone_Happy_from_Do_Re_Mi | Moodsville MV 31 | same | | Swing/mainstream |
| Aretha Franklin | Robert Mersey arr./cond. | 1963-04-17 / 1963-06-12 to 14 (per-track date not given) | Wikipedia https://en.wikipedia.org/wiki/Laughing_on_the_Outside | *Laughing on the Outside* (Columbia CL 8879) | same | 3:48 | Vocal jazz/pop |
| Dinah Washington | Fred Norman arr./cond. | released 1963 (session not found) | Wikipedia https://en.wikipedia.org/wiki/Dinah_%2763 | *Dinah '63* (Roulette) | same | 3:13 | Vocal jazz/R&B |
| Bill Evans (solo) | | 1975-12-16 / 12-18 | Wikipedia https://en.wikipedia.org/wiki/Alone_(Again) | *Alone (Again)* (Fantasy, 1977) | same | 7:14 | Piano |
| Tony Bennett & Bill Evans | | 1976-09-27 to 09-30 | Wikipedia https://en.wikipedia.org/wiki/Together_Again_(Tony_Bennett_and_Bill_Evans_album) | *Together Again* (Improv, 1977) | same | 3:53 | Vocal/piano |
| Sarah Vaughan | | date not found (not counted) | | | *Sarah for Lovers* | | Vocal jazz |
Dated candidates: 8
- **CHALLENGE (earlier first recording):** Perry Como, "Make Someone Happy", RCA Victor 47-7812 (b/w "Gone Is My Love"), a commercial single issued in December 1960 (search snippet of the Billboard ad of 1960-12-19 shows it; a Billboard statistics site gives Hot 100 dates of 1960-12-24 and 1960-12-31, peak 80), i.e. before the Do Re Mi cast album was recorded (1961-01-08) and released (January 1961). Issued at the time: yes. Same composition: yes (Styne/Comden/Green, from the musical which opened 1960-12-26). Weak points: no session date found; the dates come from snippets, and the Billboard PDF was too large to open. src/ not changed.

### 891. Serenata
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Leroy Anderson "Pops" Concert Orchestra (**first**) | Leroy Anderson cond. | 1950-09-11 (New York) | DAHR matrix 76809 (search-result snippet; DAHR 403 to direct fetch) https://adp.library.ucsb.edu/index.php/matrix/refer/2000305026 | Decca 28168 / Decca 10-in. | Anderson compilations | 3:55 (Anderson Foundation) | Light orchestral |
| Cannonball Adderley | Wynton Kelly p, Paul Chambers b, Jimmy Cobb d | 1959-04-27 | Wikipedia https://en.wikipedia.org/wiki/Cannonball_Takes_Charge | *Cannonball Takes Charge* (Riverside, 1959) | same | 4:16 | Hard bop |
| The Jazztet (Art Farmer, Benny Golson) | Curtis Fuller tb, McCoy Tyner p, Addison Farmer b, Lex Humphries d | 1960-02-06 / 02-09 / 02-10 (per-track date not given) | Wikipedia https://en.wikipedia.org/wiki/Meet_the_Jazztet | *Meet the Jazztet* (Argo, 1960) | same | 3:33 | Hard bop |
| Nat King Cole & George Shearing | Shearing Quintet & String Choir, Ralph Carmichael arr./cond. | 1961-12-19 to 12-22 (per-track date not given) | Wikipedia https://en.wikipedia.org/wiki/Nat_King_Cole_Sings/George_Shearing_Plays | *Nat King Cole Sings, George Shearing Plays* (Capitol, 1962) | same | | Vocal/piano |
| Alan Broadbent Trio | Brian Bromberg b, Joe LaBarbera d | released 2004/2005 (sources differ; AllMusic says 2005-09-27; session not found) | AllMusic https://www.allmusic.com/album/round-midnight-mw0000170282 | *'Round Midnight* (Artistry) | same | 7:25 | Piano trio |
Dated candidates: 5 (fewer than 8: obscure instrumental/light-orchestral piece; Wikipedia has no recordings list; searches found no dated source for Sarah Vaughan, Quincy Jones or other jazz versions)
- **Extended research:** no earlier recording found. The 1947-05-10 premiere (Boston Pops) is not a recording. A Feenotes page claims Anderson "first recorded" the piece in 1949, with no date or label; the Leroy Anderson Foundation page says only that the piece was completed 1947-02-12. Not counted.

### 892. Black Coffee
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Sarah Vaughan (**first**) | Joe Lipman arr./orch. | 1949 (a MusicBrainz snippet says 1949-01-20: crowd-edited, sole source for the day, no musicbrainz.org page URL verified; SecondHandSongs snippet gives 1949-05-02, which looks like the release) | Wikipedia (year, Columbia) https://en.wikipedia.org/wiki/Black_Coffee_(1948_song) | Columbia single | *The Divine Sarah Vaughan: Columbia Years 1949–53* | 2:50–3:20 | Vocal jazz |
| Peggy Lee | Pete Candoli tp, Jimmy Rowles p, Max Wayne b, Ed Shaughnessy d | 1953-05-04 (song article; the album sessions were 1953-04-30, 05-01, 05-04) | Wikipedia https://en.wikipedia.org/wiki/Black_Coffee_(1948_song) ; album https://en.wikipedia.org/wiki/Black_Coffee_(Peggy_Lee_album) | *Black Coffee* (Decca DL-5482, 10-in., 1953) | same | 3:05 | Vocal jazz |
| Ann Richards / Stan Kenton | | released 1955 (single; session not found) | Wikipedia https://en.wikipedia.org/wiki/Black_Coffee_(1948_song) | | | | Big band vocal |
| Ray Charles | David Newman reeds, Joe Bridgewater tp, Oscar Pettiford b (album-wide) | released 1957-08 (session not found) | Wikipedia https://en.wikipedia.org/wiki/The_Great_Ray_Charles | *The Great Ray Charles* (Atlantic) | same | 5:32 | Soul jazz/piano |
| Duke Pearson Trio | Gene Taylor b, Lex Humphries d | 1959-10-25 | Wikipedia https://en.wikipedia.org/wiki/Profile_(Duke_Pearson_album) | *Profile* (Blue Note BLP 4022, 1960) | same | 4:32 | Hard bop piano trio |
| Julie London | | released 1960 (session not found) | Wikipedia https://en.wikipedia.org/wiki/Black_Coffee_(1948_song) | *Around Midnight* | | | Vocal jazz |
| Bobby Darin | | released 1960 (session not found) | Wikipedia https://en.wikipedia.org/wiki/Black_Coffee_(1948_song) | *This Is Darin* | same | | Pop/jazz vocal |
| Sonny Criss | Walter Davis Jr. p, Paul Chambers b, Alan Dawson d | 1966-10-21 | Wikipedia https://en.wikipedia.org/wiki/This_Is_Criss! | *This Is Criss!* (Prestige 7511) | same | 7:52 | Hard bop |
| k.d. lang | | released 1988 (session not found) | Wikipedia https://en.wikipedia.org/wiki/Black_Coffee_(1948_song) | *Shadowland* | same | | Country/torch |
| Earl Hines | | live Aalborg 1965 (per album title; not counted) | JS sample | | *Live Aalborg, Denmark 1965* | | Piano |
| Ann Richards / Stan Kenton live | | 1957–59 (per album title; not counted) | JS sample | | *Live 1957–1959* | | Big band vocal |
Dated candidates: 9
- **Extended research:** Sarah Vaughan stays first. A MusicBrainz snippet also dates Ella Fitzgerald's Decca "Black Coffee" to 1949-04-27 (after Vaughan); not cited because no musicbrainz.org URL was verified. Mary Lou Williams's 1938 "What's Your Story Morning Glory" shares the first two bars (Wikipedia) but "differs significantly after" and is not the same composition, so it is not counted as an earlier recording. The first-round row for Peggy Lee wrongly stated the date for the album as a whole; the 10-in. LP was recorded over three days.

### 893. A Taste of Honey
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Bobby Scott (**first**, single-source day) | | 1960-10-25 (SecondHandSongs snippet, page not opened; Wikipedia says only 1960) | SecondHandSongs snippet; Wikipedia https://en.wikipedia.org/wiki/A_Taste_of_Honey_(song) | *A Taste of Honey* (Atlantic 1355; the Atlantic discography on Wikipedia lists the number under 1961, release year differs between sources) | same | | Jazz/theme |
| Billy Dee Williams (first vocal) | | released 1961 (session not found) | Wikipedia https://en.wikipedia.org/wiki/A_Taste_of_Honey_(song) | *Let's Misbehave* (Prestige) | same | | Vocal jazz |
| Quincy Jones | | 1962 (year only) | Wikipedia https://en.wikipedia.org/wiki/A_Taste_of_Honey_(song) | *Big Band Bossa Nova* (Mercury) | same | | Big band/bossa |
| The Beatles | | 1963-02-11 | Wikipedia https://en.wikipedia.org/wiki/A_Taste_of_Honey_(song) | *Please Please Me* | same | ~2:00 | Rock |
| Tony Bennett | Ralph Sharon Trio | 1963-09-11 | Wikipedia https://en.wikipedia.org/wiki/A_Taste_of_Honey_(song) | *The Many Moods of Tony* (Columbia, 1964) | same | | Vocal jazz |
| Paul Desmond | Jim Hall g, Eugene Wright b, Connie Kay d | 1964-07-14 | Wikipedia https://en.wikipedia.org/wiki/Glad_to_Be_Unhappy_(album) | *Glad to Be Unhappy* (RCA Victor LPM 3407, 1965) | same | 4:29 | Cool jazz |
| Chet Baker | Bobby Scott p/arr., Kenny Burrell g | 1964-11-14 (CD bonus track of the 1965 LP) | Wikipedia https://en.wikipedia.org/wiki/Baby_Breeze | *Baby Breeze* (Limelight, 1965; this take is a later CD bonus) | same | 2:57 | Cool |
| Herb Alpert & the Tijuana Brass | | 1965-03-10 | Wikipedia https://en.wikipedia.org/wiki/A_Taste_of_Honey_(song) | *Whipped Cream & Other Delights* (A&M, released 1965-08 as single) | same | ~2:40 | Pop-instrumental |
| Stanley Turrentine | Oliver Nelson arr., Herbie Hancock p, Kenny Burrell g, Bob Cranshaw b, Grady Tate d | 1965-04-14 | Wikipedia https://en.wikipedia.org/wiki/Joyride_(Stanley_Turrentine_album) | *Joyride* (Blue Note, 1965) | same | 3:57 | Soul jazz |
| Morgana King | | 1964 (year only) | Wikipedia https://en.wikipedia.org/wiki/A_Taste_of_Honey_(song) | | | | Vocal jazz |
| Sarah Vaughan | | date not found (not counted) | | | *Viva Vaughan* | | Vocal jazz |
Dated candidates: 10
- **Extended research:** no earlier recording found; Bobby Scott wrote it for the 1960 Broadway production (Wikipedia). The "1960-10-25" day for his recording rests on one SecondHandSongs snippet (page not opened) and Wikipedia gives only "1960", so the first recording's day remains weak. Billy Dee Williams (1961) is the first vocal version. The Beatles' album track was recorded 1963-02-11, issued 1963.

### 894. Half Nelson
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Miles Davis All Stars (**first**) | Charlie Parker ts, John Lewis p, Nelson Boyd b, Max Roach d | 1947-08-14 (Harry Smith Studios, New York) | Wikipedia https://en.wikipedia.org/wiki/First_Miles | Savoy 951 (78, issued at the time) | *Milestones* (Savoy) / *Complete Savoy & Dial Master Takes* | 2:44 (master) | Bebop |
| Miles Davis All-Stars (live broadcast, Birdland) | J.J. Johnson tb, Sonny Rollins ts, Kenny Drew p, Tommy Potter b, Art Blakey d | 1951-02-17 (a June 2, 1951 broadcast is also listed in some sources; takes may be confused) | Wikipedia https://en.wikipedia.org/wiki/Birdland_1951 | *Birdland 1951* (released long after the broadcast; label not checked) | *Birdland 1951* | 7:42 | Bebop/hard bop |
| Miles Davis Quintet | John Coltrane ts, Red Garland p, Paul Chambers b, Philly Joe Jones d | 1956-10-26 | Wikipedia https://en.wikipedia.org/wiki/Half_Nelson_(composition) (redirects to the *Workin' with the Miles Davis Quintet* article) | *Workin'* (Prestige PRLP 7166, released January 1960) | same | 4:48 | Hard bop |
| Anthony Braxton (solo alto, live) | | 1988-04-16 (Intersection for the Arts, San Francisco) | Wikipedia https://en.wikipedia.org/wiki/19_(Solo)_Compositions,_1988 | *19 (Solo) Compositions, 1988* (New Albion) | same | 5:10 | Free/avant-garde |
| Gerry Mulligan & Chet Baker | | date not found (not counted) | | | *Gerry Mulligan Tentet and Quartet* | | Cool/West Coast |
Dated candidates: 4 (fewer than 8: few jazz recordings of this tune appear in Wikipedia or jazzdisco listings; Konitz/Marsh/Don Elliott septet version is a 1958 TV broadcast, not a record; Mulligan/Baker could not be sourced)
- **Extended research:** first recording confirmed as issued at the time (Savoy 951). One site (allsolos.com) says "April 21, 1948"; Wikipedia, plosin and other sources agree on 1947-08-14, so the 1948 date is treated as wrong. Note that the Savoy credit reads "Miles Davis & Charlie Parker". Earlier version: none found. The Workin' track Wikipedia calls recorded 1956-10-26 (the Miles Davis Quintet's last Prestige session). Same changes as "Lady Bird" (Tadd Dameron, early 1947), but that is a different tune.

### 895. Cheryl
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Charlie Parker Quintet (**first**; issue date of this side not found, see note) | Miles Davis tp, Bud Powell p, Tommy Potter b, Max Roach d | 1947-05-08 (some pages, e.g. allsolos.com, say 1947-05-07) | Wikipedia https://en.wikipedia.org/wiki/Charlie_Parker's_Savoy_and_Dial_sessions (cites plosin.com) | Savoy (78) | *The Charlie Parker Story* / *Complete Savoy & Dial Master Takes* | 2:30–3:15 | Bebop |
| Kenny Clarke 52nd Street Boys ("A la Colette") | | 1948 (year only) | Wikipedia https://en.wikipedia.org/wiki/Cheryl_(composition) | described there as the "first released recording" | | | Bebop |
| Art Blakey & the Jazz Messengers | Wynton Marsalis tp, Robert Watson as, Bill Pierce ts, James Williams p, Charles Fambrough b | 1981-04-12 (Paris) | Wikipedia https://en.wikipedia.org/wiki/Album_of_the_Year_(Art_Blakey_album) | *Album of the Year* (Timeless, 1981) | same | 5:23 | Hard bop |
| Paul Motian Band | Chris Cheek, Tony Malaby ts, Jakob Bro/Ben Monder/Steve Cardenas g, Jerome Harris b | 2004-11 | Wikipedia https://en.wikipedia.org/wiki/Garden_of_Eden_(album) | *Garden of Eden* (ECM, 2006) | same | 2:00 | Contemporary |
| George Shearing | | date not found (not counted) | | | *Walkman Jazz* | | Cool |
Dated candidates: 4 (fewer than 8: Wikipedia lists only two recordings of this tune; searches for other jazz versions (Phineas Newborn, a 1949 Parker live version on *The Complete Live Performances on Savoy*) gave no dated source)
- **Doubtful point on the first recording:** the Wikipedia song article calls Kenny Clarke's 1948 "A la Colette" the "first released recording". I could not find the issue date of Parker's May 1947 Savoy side. If Parker's was issued only after Clarke's, Parker's session still counts only if it was issued at the time; this needs the Savoy 78 issue data (not found). Not changed in src/.

### 896. I’m an Old Cowhand
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Bing Crosby & Jimmy Dorsey Orch. (**first**) | | 1936-07-17 | Wikipedia https://en.wikipedia.org/wiki/I'm_an_Old_Cowhand (cites bingmagazine.co.uk) | Decca 871 (b/w "I Can't Escape from You") | *Centennial Anthology (Decca)* | 2:45–3:15 | Swing/pop |
| Bing Crosby | | released 1954 (session not found) | Wikipedia https://en.wikipedia.org/wiki/I'm_an_Old_Cowhand | *Bing: A Musical Autobiography* | same | | Vocal pop |
| Ray Conniff | | released 1956 (session not found) | Wikipedia https://en.wikipedia.org/wiki/I'm_an_Old_Cowhand | *'S Wonderful!* (Columbia) | same | | Orchestral pop |
| Sonny Rollins | Ray Brown b, Shelly Manne d | 1957-03-07 (Los Angeles; one search snippet said 03-16, others 03-07) | Wikipedia https://en.wikipedia.org/wiki/Way_Out_West_(Sonny_Rollins_album) | *Way Out West* (Contemporary, 1957) | same | 5:42 | Hard bop |
| Donald Byrd & Pepper Adams Quintet | Herbie Hancock p, Doug Watkins b, Teddy Robinson d | 1961-04-17 (Van Gelder Studio) | blp1553 blog (session listing; not a primary source) https://blp1553.blogspot.com/2021/04/lt-991.html | *Chant* (Blue Note LT-991, released 1979; not issued at the time) | *Chant* | | Hard bop |
| Herb Alpert & the Tijuana Brass | | released 1969 (session not found) | Wikipedia https://en.wikipedia.org/wiki/I'm_an_Old_Cowhand | *The Brass Are Comin'* (A&M) | same | | Pop-instrumental |
| Joshua Redman | Joe Lovano / Chris Cheek / Dewey Redman guests; bass/drums trios | 2006-05-19 / 05-20 / 06-18 (Avatar, New York) | Wikipedia https://en.wikipedia.org/wiki/Back_East | *Back East* (Nonesuch, 2007) | same | 6:06 | Contemporary |
| Dave Pell Octet | | date not found (not counted) | | | *High Definition Country* | | West Coast |
Dated candidates: 7 (fewer than 8: further versions (Monty Alexander 2002-12-17, Jimmy Smith *Bashin'* 1962-03, Art Lund and Eddy Duchin on DAHR) were seen only in snippets without a page I could cite, or had no date)
- **Extended research:** no earlier recording found; Crosby/Dorsey 1936-07-17 (Decca 871) stands. A Pepper Adams page says a different take was recorded for the Warwick LP on 1961-03-02 (snippet, not verified).

### 897. The Glory of Love
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Willie Bryant & His Orchestra (**first**) | Taft Jordan, Richard Clarke, Jack Butler tp, George Matthews tb (per DAHR snippet) | 1936-04-09 (New York) | DAHR matrix BS-99975 (search snippet; page not fetched) https://adp.library.ucsb.edu/index.php/matrix/refer/200023436 | Bluebird B-6374 (release date 1936-05-06 per the DAHR snippet) | *Willie Bryant & His Orchestra 1935–1936* (check before matching) | | Swing |
| Benny Goodman / Helen Ward | | 1936-04-23 (Chicago) | Wikipedia https://en.wikipedia.org/wiki/The_Glory_of_Love_(Benny_Goodman_song) ; DAHR BS-100381 https://adp.library.ucsb.edu/index.php/matrix/refer/200023520 | Victor 25316 (1936-05-06) | Goodman compilations | 3:00–3:15 | Swing |
| Billy Cotton and His Band | | released 1936 (session not found) | Wikipedia https://en.wikipedia.org/wiki/The_Glory_of_Love_(Benny_Goodman_song) | | | | Dance band |
| The Andrews Sisters | | released 1950 (session not found) | Wikipedia https://en.wikipedia.org/wiki/The_Glory_of_Love_(Benny_Goodman_song) | | | | Vocal group |
| The Five Keys | | 1951 | Wikipedia https://en.wikipedia.org/wiki/The_Glory_of_Love_(Benny_Goodman_song) | Aladdin | *Best of The Five Keys* | | Doo-wop/R&B |
| Big Bill Broonzy | | released 1957 (session not found) | Wikipedia https://en.wikipedia.org/wiki/The_Glory_of_Love_(Benny_Goodman_song) | | | | Blues |
| Peggy Lee | | released 1958 (session not found) | Wikipedia https://en.wikipedia.org/wiki/The_Glory_of_Love_(Benny_Goodman_song) | *Jump for Joy* (Capitol) | same | | Vocal jazz |
| Otis Redding | Steve Cropper prod. | 1967-12 | Wikipedia https://en.wikipedia.org/wiki/The_Glory_of_Love_(Benny_Goodman_song) | Volt S419 (b/w "I'm Coming Home") | *The Dock of the Bay* | | Soul |
| Paul McCartney | | released 2012 (session not found) | Wikipedia https://en.wikipedia.org/wiki/The_Glory_of_Love_(Benny_Goodman_song) | *Kisses on the Bottom* | same | | Pop standards |
| Kid Ory's Creole Jazz Band | | date not found (not counted) | | | *Kid Ory New Orleans Jazz Man* | | Trad |
| Humphrey Lyttelton | | 1955–56 (per album title; not counted) | | | *Bad Penny Blues 1955–1956* | | Trad |
| Count Basie / Jimmy Rushing | | date not found (not counted) | | | *Listen My Children...* | | Swing |
Dated candidates: 9
- **Extended research:** Willie Bryant's 1936-04-09 is now seen in a DAHR snippet (Bluebird B-6374, release 5/6/1936), so it is issued at the time; the first-round flag was SecondHandSongs only. Both Bryant and Goodman were issued 1936-05-06 per the snippets, so "first" rests on the earlier session date (14 days). No earlier recording found. Most rows are Wikipedia "released YYYY" years.

### 898. Baby, It’s Cold Outside — `earliest-known` (confirmed in sweep)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Dinah Shore & Buddy Clark (**first**, possibly not earliest) | Ted Dale orch. | 1949-03-17 | Wikipedia https://en.wikipedia.org/wiki/Baby,_It's_Cold_Outside | Columbia | | 2:40–3:00 | Pop |
| Margaret Whiting & Johnny Mercer | Paul Weston orch. | 1949-03-18 | Wikipedia https://en.wikipedia.org/wiki/Baby,_It's_Cold_Outside | Capitol | *Capitol Collectors Series* | 2:40–3:00 | Pop/jazz |
| Don Cornell & Laura Leslie | Sammy Kaye orch. | 1949-04-12 | Wikipedia https://en.wikipedia.org/wiki/Baby,_It's_Cold_Outside | RCA Victor | | | Pop |
| Ella Fitzgerald & Louis Jordan | Tympany Five | 1949-04-28 | Wikipedia https://en.wikipedia.org/wiki/Baby,_It's_Cold_Outside | Decca | | | Jump blues |
| Pearl Bailey & Hot Lips Page | | 1949 (year only; date not found) | Wikipedia https://en.wikipedia.org/wiki/Baby,_It's_Cold_Outside | | *16 Most Requested Songs* | | Swing |
| Dean Martin | female chorus, Capitol studios | 1959-08-06 | Wikipedia https://en.wikipedia.org/wiki/A_Winter_Romance | *A Winter Romance* (Capitol, 1959-11-16) | same | 2:23 | Vocal pop |
| Ray Charles & Betty Carter | Marty Paich arr./cond., Hank Crawford as, David Newman ts | 1960-08-23 to 1961-06-14 (per-track date not given) | Wikipedia https://en.wikipedia.org/wiki/Ray_Charles_and_Betty_Carter | *Ray Charles and Betty Carter* (ABC-Paramount, 1961-08) | same | 4:10 | Vocal jazz/duet |
| Jimmy Smith & Wes Montgomery | Oliver Nelson arr./cond., Grady Tate d, Richard Davis b, Ray Barretto cga | 1966-09-21 / 09-23 / 09-28 (per-track date not given) | Wikipedia https://en.wikipedia.org/wiki/Jimmy_%26_Wes:_The_Dynamic_Duo | *Jimmy & Wes: The Dynamic Duo* (Verve, 1966) | same | 6:05 | Organ/guitar |
| Lou Rawls & Dianne Reeves | | released 1995 (session not found) | Wikipedia https://en.wikipedia.org/wiki/Baby,_It's_Cold_Outside | *Jazz to the World* (Blue Note) | same | | Vocal jazz |
Dated candidates: 9
- **Sweep:** confirmed. Wikipedia’s 1949 recordings list (read) gives Dinah Shore/Buddy Clark recorded March 17, Whiting/Mercer March 18, Cornell/Leslie/Kaye April 12, Fitzgerald/Jordan April 28; the Lynn & Frank Loesser Mercury record has no date there, and searches found no matrix or session date for it. Homer and Jethro/June Carter is 1949-05-17 (DAHR, from the sweep; no URL kept, so not counted).
- **Extended research:** the Loesser/Garland Mercury 78 (listed with an Internet Archive disc page in Wikipedia) and the Wikipedia-listed radio performances (Crosby/Stewart, Hope/Day, Martin/Maxwell) are not dated records. Neptune's Daughter (MGM, 1949 film; song sold to MGM 1948) is a film performance, not counted. No dated earlier record found; the possibility that the Mercury disc (issued 1949) predates March 1949 remains unresolved, so the first recording is still only "earliest-known". src/ not changed.

### 899. Route 66
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| King Cole Trio (**first**) | Nat King Cole p/voc | 1946-03-16 (Radio Recorders, Los Angeles) | Wikipedia https://en.wikipedia.org/wiki/(Get_Your_Kicks_on)_Route_66 | Capitol (single 1946-04-22) | *After Midnight: The Complete Session* is the 1956 remake; need 1946 Trio compilation | 2:35–3:00 | Jazz trio |
| Bing Crosby & the Andrews Sisters | Vic Schoen orch. | 1946-05-11 (Los Angeles; DAHR snippet, matrix L 4177) | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000270600 | Decca 23569 | | | Vocal pop |
| Nat King Cole (remake) | Harry Edison tp, John Collins g, Charlie Harris b, Lee Young d | 1956-08 / 09 (Capitol Studios; per-track date not given) | Wikipedia https://en.wikipedia.org/wiki/After_Midnight_(Nat_King_Cole_album) | *After Midnight* (Capitol W-782, 1957) | same | 3:41 | Vocal jazz |
| Bobby Troup | | released 1957 (session not found) | Wikipedia https://en.wikipedia.org/wiki/(Get_Your_Kicks_on)_Route_66 | *Do-Re-Mi* (Liberty) | *Kicks on 66* (compilation) | | Vocal jazz |
| Perry Como | Joe Lipman arr. | 1959-04-09 / 04-16 / 04-23 / 05-21 (per-track date not given) | Wikipedia https://en.wikipedia.org/wiki/Como_Swings | *Como Swings* (RCA Victor, 1959-06) | same | 3:51 | Vocal pop/swing |
| Chuck Berry | Johnnie Johnson p, Leroy C. Davis ts | released 1961-03 (session not found) | Wikipedia https://en.wikipedia.org/wiki/New_Juke_Box_Hits | *New Juke Box Hits* (Chess) | same | 2:45 | Rock and roll |
| The Rolling Stones | | released 1964 (session not found) | Wikipedia https://en.wikipedia.org/wiki/(Get_Your_Kicks_on)_Route_66 | *The Rolling Stones* (Decca) | same | | Rock/R&B |
| Manhattan Transfer | | released 1981 (*Sharky's Machine* soundtrack; Hot 100 in 1982) | Wikipedia https://en.wikipedia.org/wiki/(Get_Your_Kicks_on)_Route_66 | *Sharky's Machine* soundtrack | | | Vocal jazz |
| Al Jarreau | | date not found (not counted) | | | *All I Got* | | Contemporary |
Dated candidates: 8
- **Extended research:** no earlier recording found. Crosby/Andrews Sisters (1946-05-11, DAHR snippet) is two months after Cole's session; Wikipedia gives only "1946" for it. The March 1946 date is taken from Wikipedia (the YouTube/Whitburn citations there do not name the day).

### 900. Snowfall
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Claude Thornhill Orchestra (**first**) | | 1941-05-26 (matrices 30532/30533; search snippets of a discography entry and SecondHandSongs; not verified on a page I could open; a Hep compilation lists sessions 1941-03-10 to 07-09 overall) | SecondHandSongs https://secondhandsongs.com/performance/260161 (snippet only, bot-check site) | Columbia 36268 (released 1941-08, per the same snippets) | *Snowfall – Vol. 1* | 3:00–3:15 | Dance band/cool precursor |
| Henry Mancini | Shelly Manne d, John Williams p, Victor Feldman vib, Bob Bain g | 1959-08-10 to 08-14 (Hollywood) | Wikipedia https://en.wikipedia.org/wiki/The_Mancini_Touch | *The Mancini Touch* (RCA Victor LPM-2101, 1960) | same | 3:40 | Orchestral pop/jazz |
| George Shearing | Billy May arr. | 1960 (year only) | Wikipedia https://en.wikipedia.org/wiki/The_Shearing_Touch | *The Shearing Touch* (Capitol ST 1472, 1960) | same | 2:05 | Piano/orchestra |
| Montgomery Brothers (Wes Montgomery, live in Vancouver) | Buddy Montgomery vib, Monk Montgomery b, Paul Humphrey d | 1961-09-16 (The Cellar, Vancouver) | Wikipedia https://en.wikipedia.org/wiki/The_Montgomery_Brothers_in_Canada | *The Montgomery Brothers in Canada* (Fantasy, 1961) | same | | Hard bop/guitar |
| Doris Day | Pete King cond. | released 1964-09-14 (session not found) | Wikipedia https://en.wikipedia.org/wiki/The_Doris_Day_Christmas_Album | *The Doris Day Christmas Album* (Columbia CL-2226) | same | | Vocal pop |
| Tony Bennett | Robert Farnon arr./cond. | 1968-10-01 (New York; the album's other sessions were June 1967 in London; the page lists "Snowfall" among the first group of tracks) | Wikipedia https://en.wikipedia.org/wiki/Snowfall:_The_Tony_Bennett_Christmas_Album | *Snowfall: The Tony Bennett Christmas Album* (Columbia, 1968) | same | 2:52 | Vocal |
| Emily Remler | Hank Jones p, Buster Williams b, Marvin Smith d | 1988-05 (Penny Lane Studios, New York) | Wikipedia https://en.wikipedia.org/wiki/East_to_Wes | *East to Wes* (Concord Jazz, 1988) | same | 6:36 | Guitar jazz |
| The Manhattan Transfer | | released 1992-11-30 (session not found) | Wikipedia https://en.wikipedia.org/wiki/The_Christmas_Album_(The_Manhattan_Transfer_album) | *The Christmas Album* (Columbia) | same | 5:35 | Vocal jazz |
| Ahmad Jamal Trio | | 1958–61 (per album title; not counted) | | | *Cross Country Tour: 1958–1961* | | Piano trio |
| Ramsey Lewis Trio | | date not found (not counted) | | | *Christmas for Lovers* | | Soul jazz |
Dated candidates: 8
- **Extended research:** no earlier recording found. The Thornhill date is not on a page I could read (Tony Bennett discography site returned 503; DAHR 403); it appears in two sets of snippets, one with the matrix numbers. On Wikipedia's Bennett album page tracks 1, 4–5 and 8–10 were recorded 1968-10-01 and "Snowfall" is track 1 on the original LP. Lyricist question (Ruth Thornhill vs "Ray Charles") unchanged: Wikipedia credits Ruth Thornhill.


## Spotify matching

Done on 2026-11-22 with `npm run tracks:search` (153 query lines, no rate limit) and `tracks:verify 881-900`. 117 recordings were matched in total. Dates follow the notes above; "release" means `dateIsRelease: true` (original album or single year, never the Spotify date). Spotify album dates of the form YYYY-01-01 are often placeholders.

**Decisions applied from the user:** #884 first recording is now Fred Astaire, 1936-01-30 (Brunswick 7609), source the Wikipedia list; #890 first recording is now Perry Como, RCA Victor 47-7812, 1960-12 (flagged: snippets only, no session date); #887 keeps Zé Maria (1962) as first, and José Prates's "Nanã Imborô" (1958) is only mentioned in the note as the melody's source and is not added as a recording. Doubtful first recordings kept and flagged in their notes: #886, #892, #895, #897, #898.

- **881 Dizzy Atmosphere (4):** matched Gillespie Sextet 1945-02-28 (first; *Parker: Ornithology 1945-1947*, 2:47, credited as a Gillespie quintet on Spotify), Parker/Navarro Birdland 1950-05 (*One Night in Birdland*, 6:52), Gillespie/Hawkins/Getz 1957-06-26 (*Sittin' In* inside a Verve compilation, 10:58), Peterson/Gillespie 1974-11 (4:51). Left out: Carnegie Hall 1947 and *Bird on 52nd Street* (no clear hit; the *Bird on 52nd St.* candidates found were other albums).
- **882 Moonlight Serenade (6):** Miller 1939-04-04 (first; *The Essential Glenn Miller*, 3:22), Ella 1959 (release), Mancini 1963 (release), Sinatra 1965-11, Elling 2001, Simon 2005 (release). Left out: Savitt and Phillips (Spotify compilations could not be tied to the DAHR sessions).
- **883 Goin' Out of My Head (4):** Little Anthony 1964 (first, release, 2:29), Wes Montgomery 1965 (year only; all sessions Nov–Dec 1965, released 1966), Zombies 1966-10-23, Ella (live, with the Jimmy Jones Trio) 1966 (year only; the Spotify title says 1966-07-28, 3:03).
- **884 I'm Putting All My Eggs in One Basket (8):** Astaire 1936-01-30 (first; *The Essential Fred Astaire*, 2:46, credited with Johnny Green), Armstrong 1936-02-04 (*Decca Singles*), Wills 1945 (radio transcription), McRae 1956, Ella and Louis 1957, Ella 1958-03, Schuur and King 1994, Kent 2000 (2023 remaster of the original album). Left out: Boswell Sisters (compilation lengths vary 2:43 to 2:56, could not tie to Decca 709), Zarah Leander (not searched).
- **885 Perfidia (4):** Miller 1941-02-19, Tormé 1959, Ventures 1960 (release), Dillon 1967. Not on Spotify or left out: Hermanos Domínguez (first; no hit), Palomera (unclear which of several compilations), Cugat 1939 (compilations mix 1939 and 1941 versions), Los Panchos (many re-recordings), Jamal (no source URL for the date).
- **886 Lotus Blossom (7):** Hodges 1959-04-07 (*Complete Verve Small Sessions*; forum-sourced date), Ellington trio 1961-03-02, Ellington solo 1967, Henderson 1991-09, Lloyd 1999-12, Potter 2006-01-31 (Spotify album titled *Underground Quartet*, same length as the *Underground* track), Cables 2015-02-10. Left out: Hodges "Charlotte Russe" (budget compilation, date unconfirmed), Ellington *Live at the Whitney* (not found). The Dorham tune is a different composition and was not searched.
- **887 Mas Que Nada (6):** Jorge Ben 1963-01-10 (release; *Samba Esquema Novo*, 2:59), Tamba Trio 1963, Mendes Brasil '66 1966-08 (release), Peterson 1966-12, Gillespie 1967-05, Mendes/Black Eyed Peas 2006 (release). Left out: Zé Maria (the Spotify tracks credited to Jorge Ben Jor and Zé Maria are dated 1963 and could not be tied to *Tudo Azul*), Prates (not counted as the tune), Mendes 1989 (not found).
- **888 I Ain't Got Nothin' but the Blues (7):** Ella 1957, Dinah Shore 1960, Ella and Pass 1976, Vaughan 1979, Vitro 1993 (release), Allyson 1997 (release), Kight 2004 (release). Left out: Ellington/Hibbler 1944 (first; not on Spotify), Robben Ford (not found).
- **889 Maple Leaf Rag (5):** Brunies 1925-09-25, Bechet 1932-09-15, T. Dorsey 1936-10-18 (*Complete Dorsey Vol. 2*), Lawson-Haggart 1953-01-09 (2021 compilation, weakest match), Rifkin 1970 (release). Left out: Marine Band 1906 (first; several compilations of the same length, could not tell which session), Ossman, Belasco (not found), Joplin roll (no match), Morton 1938 (year only; Spotify hits are other sessions).
- **890 Make Someone Happy (8):** Como 1960-12 (first; *Milestones of a Pop Legend*, 2:20, a 2019 compilation: weakest first-recording match), Reardon cast 1961-01-08, Christy 1961-02, Hawkins 1962 (compilation), Franklin 1963, D. Washington 1963 (release), Evans 1975-12, Bennett and Evans 1976-09.
- **891 Serenata (5):** Anderson 1950-09-11 (first; *The Leroy Anderson Collection*, 4:01 against 3:55 expected: doubtful), Cannonball 1959-04-27, Jazztet 1960-02, Cole and Shearing 1961-12, Broadbent 2005 (release).
- **892 Black Coffee (8):** Vaughan 1949 (first; year only, the 1949-01-20 day is MusicBrainz alone), Lee 1953-05-04 (Decca compilation), Charles 1957 (release), Pearson 1959-10-25, London 1960 (release), Darin 1960 (release), Criss 1966-10-21, k.d. lang 1988 (release). Left out: Richards/Kenton (undated release).
- **893 A Taste of Honey (8):** Scott 1960 (first; year only; the Spotify album has two takes of the theme), Billy Dee Williams 1961 (release), Beatles 1963-02-11, Bennett 1963-09-11, Desmond 1964-07-14, Baker 1964-11-14 (CD bonus take), Alpert 1965-03-10, Turrentine 1965-04-14. Left out: Quincy Jones (Spotify hit is another album), Morgana King (undated, 1991 album).
- **894 Half Nelson (3):** Davis All Stars 1947-08-14 (first; *Milestones*, 2:43), Davis Quintet 1956-10-26, Braxton 1988-04-16. Left out: *Birdland 1951* (not found).
- **895 Cheryl (3):** Parker 1947-05-08 (first; *On Savoy*, 3:00), Blakey 1981-04-12, Motian 2004-11. Left out: Clarke "A la Colette" (not found).
- **896 I'm an Old Cowhand (4):** Rollins 1957-03-07, Byrd 1961-04-17 (not issued until 1979; blog-sourced date), Alpert 1969 (release), Redman 2006. Left out: Crosby/Dorsey 1936 (first; not on Spotify), Crosby 1954 (a 1:20 excerpt with spoken introduction), Conniff (no match).
- **897 The Glory of Love (4):** Bryant 1936-04-09 (first; the Spotify title carries the date 04-09-36), Goodman 1936-04-23, Five Keys 1951, Lee 1958 (release). Left out: Andrews Sisters (hit credits Guy Lombardo, unclear), Broonzy, Redding (not jazz, single versus album unclear).
- **898 Baby, It's Cold Outside (8):** Shore/Clark 1949-03-17 (first), Whiting/Mercer 1949-03-18, Fitzgerald/Jordan 1949-04-28, Bailey/Page 1949 (compilation), Martin 1959-08-06, Charles/Carter 1961 (release; compilation 4:07), Smith/Montgomery 1966-09, Rawls/Reeves 1995 (release). Left out: Cornell/Leslie (credits lack the Kaye orchestra), Loesser/Garland (not on Spotify).
- **899 Route 66 (7):** King Cole Trio 1946-03-16 (first; Complete Capitol Recordings, 3:02), Crosby/Andrews 1946-05-11, Cole 1956, Troup 1957 (release), Como 1959, Berry 1961-03 (release), Rolling Stones 1964 (release). Left out: Manhattan Transfer (the Spotify hit is a later re-recording).
- **900 Snowfall (8):** Thornhill 1941-05-26 (first; *Snowfall, Vol. 1*, 2:59; snippet-sourced date), Mancini 1959-08, Shearing 1960, Montgomery Brothers 1961-09-16, Day 1964-09-14 (release), Bennett 1968-10-01, Remler 1988-05, Manhattan Transfer 1992-11-30 (release).

`tracks:verify` flags (Ella justified via KNOWN_OK; Wes fixed in review): `moonlight-serenade--ella-fitzgerald-1959` (Spotify gives the album 1958-01-01, a placeholder; Wikipedia says the album came out in 1959) and (fixed by review) `goin-out-of-my-head--wes-montgomery-1966`, renamed `-1965` and dated 1965 year-only, since all sessions were in Nov–Dec 1965 (released 1966).
