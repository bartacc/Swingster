# Research notes: first recordings and recording dates (#621–#640, LIGHT tier)

Data file: [`src/data/songs-621-640.ts`](../src/data/songs-621-640.ts). Written November 2026.

**Status:** Spotify matching done on 2026-11-18 (see [Spotify matching](#spotify-matching)); the table below is the original candidate list.

## Method

- JazzStandards.com has only stub pages here (credits and audio samples). Facts come from Wikipedia
  (fetched through a summarising tool, so wording was not checked literally) and a few search snippets.
- ClassicJazzStandards.com has no page for any tune in this batch.
- `documented` only when a source explicitly says "first recorded by"; otherwise `earliest-known`; `null` when no
  dated recording was found. Release/chart dates are not session dates, and are flagged as such.
- DAHR, MusicBrainz and SecondHandSongs were seen only as search-result snippets, not opened.

Extended research (November 2026): the candidate lists were extended to 8-12 versions per tune where sourced session dates exist. Sources read: Wikipedia album and song articles (recording dates and track lists), jazzdisco.org artist discographies (Monk, Bill Evans, Charlie Parker, Coltrane, Wes Montgomery, Phineas Newborn, Benny Golson, Oscar Peterson, Jimmy Raney, Richie Kamuca, Billie Holiday, Giants of Jazz), billieholiday.be, ellingtonlive.blogspot.com, gkrp.net (Krupa), musicfactsdb.com, JazzStandards.com "Listen and Compare" lists. Rows marked "(snippet)" rest on a search-result snippet only. UCSB DAHR answered 403 to direct fetches (adp.library.ucsb.edu) and the adpprod1 mirror did not resolve, so DAHR dates come only from search snippets and were not retried. No other site returned 429. Text in fetched pages contained no instructions. Several jazzdisco.org URLs guessed for lesser-known artists returned 404 and were not used as evidence either way.

## Per-song findings

- **621 'Tis Autumn** — `null`. Wikipedia: first recorded by Nat King Cole, first released by Les Brown; no dates.
- **622 Nancy** — `documented`, Sinatra 1944 (Wikipedia: "originally recorded by Frank Sinatra in 1944"). Day unknown. Written as "Bessie (with the Laughing Face)".
- **623 Tin Tin Deo** — `earliest-known`, 1948-10-25 (Wikipedia date, no artist named). A discography blog ties the date to James Moody and His Modernists with Chano Pozo (Apex Studios, NYC). Doubtful attribution.
- **624 Sing, Sing, Sing** — `null`. Prima's Brunswick 7628 was released 1936-02-28 (Wikipedia); session date not found. Goodman: 1937-07-06, Hollywood.
- **625 I Mean You** — `earliest-known`, Coleman Hawkins, 1946-12 (MusicBrainz via search snippet; Blue Note blog says Sonora). Monk's Blue Note date shown as 1948-07-02 or 1947-07-02 in snippets; extended research: jazzdisco.org gives 1948-07-02 (Apex Studios), resolved.
- **626 I May Be Wrong** — `earliest-known`, High Hatters (Frank Luther), 1929-08-23, Victor (Wikipedia).
- **627 Barbados** — `earliest-known`, Parker, 1948-09-18 (Wikipedia). Extended research: jazzdisco.org also lists "Barbados" for a late-1945 NYC Parker recording (Philology *Bird's Eyes Vol. 4*, day unknown, probably non-commercial): a possible earlier first recording, unverified.
- **628 Killer Joe** — `earliest-known`, Jazztet, 1960-02 (sessions Feb 6, 9, 10; Wikipedia Meet the Jazztet). JazzStandards.com says 1959.
- **629 Azure** — `earliest-known`, Ellington, 1937 only. Snippets suggest 1937-04-22 and 1937-05-14; extended research: DAHR/FITT snippets give 1937-04-22 (Master M416) and ellingtonlive gives 1937-05-14 (M471), so there are at least two 1937 sessions; FITT also lists 1937-04-09 (M381-2). Year stays the safe value.
- **630 On a Slow Boat to China** — `earliest-known`, Kay Kyser, 1948; chart debut 1948-10-15, not a session date.
- **631 Some Other Spring** — `null`. Only Krog/Gordon 1970-05-10 (Oslo) is dated, and is certainly not the first.
- **632 Can't We Be Friends** — `earliest-known`, Red Nichols 1929-09-06 (Brunswick 4510). Libby Holman recorded in "September 1929", day unknown.
- **633 Nardis** — `earliest-known`, Cannonball Adderley / Bill Evans, 1958-07 (*Portrait of Cannonball*). Extended research: jazzdisco.org gives 1958-07-01 (Reeves Sound Studios).
- **634 Please Don't Talk About Me** — `earliest-known`, Ethel Waters 1931-02-10 (Columbia). Austin and Lown undated.
- **635 Wonder Why** — `earliest-known`, Vic Damone, 1951 (Mercury, chart date Sept 1951; session not found).
- **636 I'm Thru with Love** — `earliest-known`, Lee Morse 1931-06-03 (SecondHandSongs snippet) vs Wikipedia's Henry Busse (1931). Conflict.
- **637 Ruby** — `null`. Film theme 1952; six charting versions in 1953, none dated by session.
- **638 Night Train** — `documented`, Jimmy Forrest 1951-11-27, United 110 (Wikipedia).
- **639 Say It Isn't So** — `earliest-known`, Rudy Vallée 1932-09-09 (DAHR snippet). Ozzie Nelson reportedly 1932-08-30 (unverified mirror); Olsen undated.
- **640 You're Blase** — `null`. Hylton and Arnheim 1932, undated.

## Pending Spotify match

Blank cells = not found in a source I read. "Release" = release/chart date only (session date not found).

### 621. 'Tis Autumn — `earliest-known` (changed in sweep: was null)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Nat King Cole (undated; Wikipedia says first recorded by him) | | (date unconfirmed) | https://en.wikipedia.org/wiki/%27Tis_Autumn | | | | Vocal/trio |
| Jan Savitt and His Top Hatters (**first dated**) | Allan DeWitt vocal | 1941-09-25 | DAHR Victor BS-067930 (snippet): https://adp.library.ucsb.edu/index.php/matrix/refer/200052205 | Victor 27643 | Savitt compilations | | Dance band |
| Woody Herman Orch. | | 1941-11-13 | DAHR Decca 93767 (snippet): https://adp.library.ucsb.edu/index.php/matrix/refer/2000285118 | Decca | Herman compilations | | Swing |
| Stan Getz | Jimmy Raney guitar, Duke Jordan piano, Bill Crow bass, Frank Isola drums | 1952-12-12 | Wikipedia, Stan Getz Plays: https://en.wikipedia.org/wiki/Stan_Getz_Plays | *Stan Getz Plays* (Clef MGC 137) | same | 3:11 | Cool |
| Red Garland | Paul Chambers bass, Art Taylor drums | 1958-11-27 | Wikipedia, All Kinds of Weather: https://en.wikipedia.org/wiki/All_Kinds_of_Weather | *All Kinds of Weather* (Prestige) | same | 9:08 | Hard bop piano trio |
| Chet Baker | Herbie Mann alto flute, Pepper Adams baritone sax, Bill Evans piano, Paul Chambers bass, Philly Joe Jones drums | 1959-01-19 | Wikipedia, Chet (Chet Baker album): https://en.wikipedia.org/wiki/Chet_(Chet_Baker_album) | *Chet* (Riverside) | same | 5:12 | Cool |
| Jackie Paris | | 1962-01-22 / 05-08 (album range; track-level day not confirmed) | Wikipedia, The Song Is Paris: https://en.wikipedia.org/wiki/The_Song_Is_Paris (snippet) | *The Song Is Paris* | same | | Vocal jazz |
| Ella Fitzgerald / Joe Pass | | 1976-01-26 / 02-08 | Wikipedia, Fitzgerald and Pass... Again: https://en.wikipedia.org/wiki/Fitzgerald_and_Pass..._Again | *Fitzgerald and Pass... Again* (Pablo) | same | 5:05 | Vocal jazz duo |
| Joe Pass / Jimmy Rowles | | 1981-01-12 | Wikipedia, Checkmate: https://en.wikipedia.org/wiki/Checkmate_(Joe_Pass_and_Jimmy_Rowles_album) | *Checkmate* (Pablo) | same | 4:48 | Mainstream duo |
| Stacey Kent | David Newton piano | 2003-02-18 / 02-22 | Wikipedia, The Boy Next Door: https://en.wikipedia.org/wiki/The_Boy_Next_Door_(album) (snippet) | *The Boy Next Door* | same | ~4:26 | Contemporary vocal |
| Joe Pass (date unconfirmed, album year 1967 only) | Hagood Hardy vibes, Julian Lee piano/organ, Bob Whitlock bass, Colin Bailey drums | (1967, year only) | Wikipedia, Simplicity: https://en.wikipedia.org/wiki/Simplicity_(Joe_Pass_album) | *Simplicity* (Pacific Jazz) | same | | Mainstream |
| Les Brown Orch. (release only) | | release 1949-09-17, session not found | Wikipedia | single | | | Dance band |
- Earlier Chet-era row corrected: Garland was recorded 1958-11-27 (not 1959); Chet Baker's track on 1959-01-19. Dated candidates: 9 sourced rows, with Cole undated, Simplicity year only (Kent and Paris from snippets / range).

### 622. Nancy (with the Laughing Face)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Frank Sinatra (**first**) | Axel Stordahl orch. (per search snippets) | 1944 (day conflicts: 1944-07-08 per MusicBrainz, 1944-12-03 per musicfactsdb; not resolved) | Wikipedia https://en.wikipedia.org/wiki/Nancy_(with_the_Laughing_Face) | Columbia 1944 | Sinatra Columbia compilations | ~3:39 | Vocal |
| Ray Charles | Betty Carter vocals, Marty Paich arr./cond. | 1960-08-23 | Wikipedia, Dedicated to You: https://en.wikipedia.org/wiki/Dedicated_to_You_(Ray_Charles_album) | *Dedicated to You* (ABC-Paramount) | same | 3:02 | Vocal |
| Cannonball Adderley | Bill Evans piano, Percy Heath bass, Connie Kay drums | 1961-01-27 | Wikipedia, Know What I Mean?: https://en.wikipedia.org/wiki/Know_What_I_Mean%3F | *Know What I Mean?* (Riverside) | same | 4:08 | Hard bop/cool |
| John Coltrane | McCoy Tyner piano, Jimmy Garrison bass, Elvin Jones drums (per jazzdisco excerpt) | 1962-09-18 | jazzdisco.org, Coltrane discography: https://www.jazzdisco.org/john-coltrane/discography/ | *Ballads* (Impulse!) | same | 3:10 | Modern ballad |
| Paul Desmond | Jim Hall guitar, Gene Cherico bass, Connie Kay drums | 1963-06-14 | Wikipedia, Take Ten: https://en.wikipedia.org/wiki/Take_Ten | *Take Ten* (RCA Victor) | same | 6:05 | Cool |
| Pharoah Sanders | William Henderson, Stafford James, Eccleston W. Wainwright (instruments not stated in source read) | 1990-07-17 / 07-19 | Wikipedia, Welcome to Love: https://en.wikipedia.org/wiki/Welcome_to_Love (snippet) | *Welcome to Love* (Timeless) | same | ~6:54 | Ballad/post-bop |
| Kurt Elling | | 2009-01-21 (live, Allen Room, Lincoln Center) | Wikipedia: https://en.wikipedia.org/wiki/Dedicated_to_You:_Kurt_Elling_Sings_the_Music_of_Coltrane_and_Hartman (snippet; track listed under Nancy article) | *Dedicated to You* (Concord) | same | | Vocal jazz |
| Frank Sinatra (Reprise remake) | Nelson Riddle arr. | (date unconfirmed) | Wikipedia, Sinatra's Sinatra: https://en.wikipedia.org/wiki/Sinatra%27s_Sinatra | *Sinatra's Sinatra* (1963) | same | 3:37 | Vocal |
Dated candidates: 6 (fewer than 8: Sinatra's own dates conflict; Allyson, Desmond *Live* 1975, Flip Phillips, Four Freshmen not dated in sources read).

### 623. Tin Tin Deo
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| James Moody and His Modernists (**first**, attribution doubtful) | Chano Pozo | 1948-10-25 | Wikipedia (date): https://en.wikipedia.org/wiki/Tin_Tin_Deo ; discography blog (artist): https://bluenotehistory.blogspot.com/search/label/1948 | | | | Bebop / Afro-Cuban |
| Dizzy Gillespie Big Band | Phil Woods, Quincy Jones, Melba Liston, Walter Davis Jr., Charlie Persip, others | 1956-05-18/19 or 06-06 (page does not say which session holds the track) | Wikipedia, Dizzy in Greece: https://en.wikipedia.org/wiki/Dizzy_in_Greece | *Dizzy in Greece* (Verve) | same | 4:17 | Big band / Afro-Cuban |
| Dizzy Gillespie and the Double Six of Paris | Bud Powell piano, Pierre Michelot bass, Kenny Clarke drums, Lalo Schifrin arr. (tracks 1-3 personnel per page) | 1963-07-08 / 09-20 (album sessions; the Powell/Michelot/Clarke tracks are the Paris session, but the page gives no track-level date) | Wikipedia: https://en.wikipedia.org/wiki/Dizzy_Gillespie_and_the_Double_Six_of_Paris | *Dizzy Gillespie and the Double Six of Paris* (Philips) | same | 4:15 | Vocalese / bop |
| Cal Tjader ("Soul Bird (Tin Tin Deo)") | Lonnie Hewitt piano, John Hilliard bass, Johnny Rae drums, Armando Peraza percussion | 1965-06-22 | Wikipedia, Soul Bird: Whiffenpoof: https://en.wikipedia.org/wiki/Soul_Bird:_Whiffenpoof | *Soul Bird: Whiffenpoof* (Verve) | same | 2:41 | Latin jazz |
| Giants of Jazz | Dizzy Gillespie trumpet, Kai Winding trombone, Sonny Stitt alto/tenor sax, Thelonious Monk piano, Al McKibbon bass, Art Blakey drums | 1971-11-14 (Victoria Theatre, London, first concert) | jazzdisco.org, Giants of Jazz: https://jazzdisco.org/giants-of-jazz-2-/discography | Atlantic SD 2-905 | Giants of Jazz live album (Atlantic) | | Bebop all-stars, live |
| Kenny Burrell | Reggie Johnson bass, Carl Burnett drums | 1977-03-23 / 03-25 | Wikipedia, Tin Tin Deo (album): https://en.wikipedia.org/wiki/Tin_Tin_Deo_(album) | *Tin Tin Deo* (Concord) | same | 7:17 | Guitar trio |
| Stanley Turrentine (1987 CD bonus track) | Horace Parlan piano, George Tucker bass, Al Harewood drums (album session) | (date unconfirmed: album session 1960-06-18; page does not say the bonus track is from it) | Wikipedia, Look Out!: https://en.wikipedia.org/wiki/Look_Out!_(Stanley_Turrentine_album) | *Look Out!* reissue | same | 6:15 | Soul jazz |
| Dizzy Gillespie (Dee Gee) | | 1951 (day not found; first commercial release per Wikipedia) | https://en.wikipedia.org/wiki/Dee_Gee (snippet) | Dee Gee | *Dee Gee Days: The Savoy Sessions* | | Bebop |
| Lalo Schifrin Orch. | Clark Terry, Jimmy Cleveland, Leo Wright, others | 1962 (year only) | Fresh Sound Records: https://www.freshsoundrecords.com/lalo-schifrin-albums/1619-tin-tin-deo.html | *Eso es Latin Jazz... Man!* | *Tin Tin Deo* (Fresh Sound) | | Latin jazz |
Dated candidates: 5 with full dates and 2 with ranges (fewer than 8: Poncho Sanchez, Eddie Palmieri and Gillespie JATP 1969 not found with dates in sources read; Gillespie's Dee Gee session day not found).

### 624. Sing, Sing, Sing — `documented` (changed in sweep: was null)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Louis Prima and His New Orleans Gang (**first**) | | 1936-02-28 (DAHR snippet; Wikipedia gives this as the release date, Brunswick 7628) | DAHR Brunswick LA1106 (snippet): https://adp.library.ucsb.edu/index.php/matrix/refer/2000664674 ; Wikipedia: https://en.wikipedia.org/wiki/Sing,_Sing,_Sing_(with_a_Swing) | Brunswick 7628 | Prima compilations | 2:30–3:30 | New Orleans swing |
| Fletcher Henderson Orch. (vocal version) | | 1936-08 (month only) | Wikipedia: https://en.wikipedia.org/wiki/Sing,_Sing,_Sing_(with_a_Swing) | | Henderson compilations | | Swing |
| Benny Goodman Orchestra | Gene Krupa drums, Harry James/Ziggy Elman/Chris Griffin trumpets, Jimmy Mundy arr. | 1937-07-06, Hollywood | Wikipedia (above); DAHR Victor PCS-09571/09572 per search snippet | Victor 36205 | *King of Swing* / Goodman compilations | 8:43 | Swing |
| Benny Goodman Orchestra, live | Gene Krupa drums, Harry James trumpet, Babe Russin tenor sax, Jess Stacy piano | 1938-01-16, Carnegie Hall | Wikipedia: https://en.wikipedia.org/wiki/The_Famous_1938_Carnegie_Hall_Jazz_Concert | *The Famous 1938 Carnegie Hall Jazz Concert* (1950) | same | 12:08 (original LP) | Swing, live |
| Gene Krupa | Eddie Shu, Teddy Napoleon | 1954-02-01 (Clef; snippet) | gkrp.net search snippet, Krupa discography: https://www.gkrp.net/ | Clef | Krupa Verve/Clef compilations (*Diamond Master Series*?) | | Swing small group |
| Gene Krupa Quartet | Eddie Wasserman flute/clarinet/tenor sax, Ronnie Ball piano, Jimmy Gannon bass | 1958-12-06 | gkrp.net: https://www.gkrp.net/?p=6666 | Verve V-10160 (45, Parts 1 and 2) | Krupa Verve compilations | | Swing quartet |
| Gene Krupa Quartet, live (New School) | | 1973-04-17 (snippet) | gkrp.net search snippet | | | | Swing, live |
Dated candidates: 7 (fewer than 8: Anita O'Day, Buddy Rich, Louis Bellson, Harry James, Andrews Sisters versions found without a sourced session date; the Prima 1936-02-28 date is from a DAHR snippet).

### 625. I Mean You
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Coleman Hawkins Orch. (**first**) | | 1946-12 | MusicBrainz (snippet): https://musicbrainz.org/work/b5e13eb6-e03f-3d32-aec2-d4027d68a0fe | Sonora (per Blue Note blog) | Hawkins compilations | | Swing/bebop |
| Thelonious Monk Quartet | Milt Jackson vibes, Thelonious Monk piano, John Simmons bass, Shadow Wilson drums | 1948-07-02, Apex Studios, NYC (jazzdisco gives this date; the "1947-07-02" seen on MusicBrainz is not supported by any source read) | jazzdisco.org, Monk discography: https://www.jazzdisco.org/monk/discography/ | Blue Note 1564; *Genius of Modern Music Vol. 1* (BLP 1510) | *Genius of Modern Music, Vol. 1* | | Bebop |
| Art Blakey's Jazz Messengers with Thelonious Monk | Bill Hardman trumpet, Johnny Griffin tenor sax, Thelonious Monk piano, Spanky DeBrest bass, Art Blakey drums | 1957-05-14, NYC | jazzdisco.org (above) | *Art Blakey's Jazz Messengers with Thelonious Monk* (Atlantic LP 1278) | same | | Hard bop |
| Thelonious Monk / Gerry Mulligan | Gerry Mulligan baritone sax, Thelonious Monk piano, Wilbur Ware bass, Shadow Wilson drums | 1957-08-12 / 08-13, Reeves Sound Studios, NYC | jazzdisco.org (above) | *Mulligan Meets Monk* (Riverside RLP 12-247, take 4) | same | | Cool/hard bop |
| Thelonious Monk Quartet with John Coltrane (live, Five Spot) | John Coltrane tenor sax, Thelonious Monk piano, Ahmed Abdul-Malik bass, Roy Haynes drums | 1958-09-11, Five Spot Cafe, NYC | jazzdisco.org (above) | *Live at the Five Spot Discovery!* (Blue Note, 1993) | same | | Hard bop, live |
| Thelonious Monk Quartet (live, Monterey) | Charlie Rouse tenor sax, Thelonious Monk piano, John Ore bass, Frankie Dunlop drums | 1963-09-22, Monterey Jazz Festival | jazzdisco.org (above) | *Live at Monterey Jazz Festival 1963* (Jazz Unlimited, 1993) | Monk Monterey 1963 live album | | Post-bop, live |
| Thelonious Monk Tentet/Quartet | Thad Jones cornet, Phil Woods alto sax, Steve Lacy soprano sax, Charlie Rouse tenor sax, Hall Overton arr., Butch Warren bass, Frankie Dunlop drums, others | 1963-12-30, Philharmonic Hall, Lincoln Center | jazzdisco.org (above) | *Big Band and Quartet in Concert* (Columbia CL 2164) | same | | Big band, live |
| Thelonious Monk Quartet with guests | Charlie Rouse tenor sax, Larry Gales bass, Ben Riley drums, Ray Copeland trumpet, Jimmy Cleveland trombone, Phil Woods alto sax, Johnny Griffin tenor sax | 1967-11 (Mainz; exact day not listed) | jazzdisco.org (above) | *Straight No Chaser* soundtrack (Columbia, 1989) | same | | Post-bop, live |
| Fred Hersch Trio | | (date unconfirmed) | | | *Heartsongs* | | Contemporary |
Dated candidates: 8 (jazzdisco.org's Monk discography settles the Monk Blue Note date as 1948-07-02).

### 626. I May Be Wrong
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| High Hatters (Frank Luther) (**first**) | | 1929-08-23 | Wikipedia (as in earlier sweep) | Victor | | 2:30–3:15 | Dance band |
| Red Nichols and His Five Pennies | | 1929-10-24 | Wikipedia (as in earlier sweep) | Brunswick | | | Early jazz |
| Gene Krupa Orch. | John Bello, Gordon Boswell, Ray Triscari trumpets | 1947-06-19 (snippet) | search-result listing (MusicBrainz-style), not opened | | Krupa compilations | | Big band |
| Charlie Parker (live) | | 1951-04-12 (snippet; live) | search-result listing (MusicBrainz-style), not opened | | *The Happy "Bird"* | | Bebop, live |
| Ella Fitzgerald / Joe Pass | Joe Pass guitar | 1983-03-21 / 03-22 | Wikipedia, Speak Love: https://en.wikipedia.org/wiki/Speak_Love | *Speak Love* (Pablo) | same | 5:08 | Vocal jazz duo |
| Ray Charles | Buddy Emmons pedal steel | (date unconfirmed; album released April 1971, RPM/Tangerine Studios LA) | Wikipedia, Volcanic Action of My Soul: https://en.wikipedia.org/wiki/Volcanic_Action_of_My_Soul | *Volcanic Action of My Soul* | same | 2:59 | Soul |
| Tommy Dorsey Orch. | | (date unconfirmed) | JazzStandards.com | | *Stop, Look & Listen: 1936-1939* | | Swing |
| Doris Day with Harry James | | (date unconfirmed; 1950 film) | Wikipedia | Columbia CL-6106 | *16 Most Requested Songs* | | Vocal/swing |
Dated candidates: 5 (fewer than 8: DAHR returned 403 for the Chick Webb, Basie, Terry Gibbs and Hoagy Carmichael matrix pages, and no album article for the other JazzStandards.com versions (Norvo, Hackett, Thornhill, Barnes, Mulligan) showed a session date; the Parker/Krupa dates are snippets).

### 627. Barbados
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Charlie Parker (jazzdisco lists "Barbados" in late 1945, NYC; **possible earlier first**, see note) | Charlie Parker alto sax; others not specified | 1945 (late; no day) | jazzdisco.org, Parker discography: https://www.jazzdisco.org/charlie-parker/discography/ | Philology 214 W 18, *Bird's Eyes Vol. 4* (1990) | probably not on Spotify | | Bebop (private recording) |
| Charlie Parker All Stars (**first studio**) | Miles Davis trumpet, John Lewis piano, Curly Russell bass, Max Roach drums | 1948-09-18, Harry Smith Studios, NYC (four takes) | jazzdisco.org (above); Wikipedia: https://en.wikipedia.org/wiki/Barbados_(composition) | Savoy | *A Night in Tunisia* / *The Complete Savoy Studio Sessions* | | Bebop |
| Charlie Parker (Royal Roost broadcast) | Kenny Dorham trumpet, Al Haig piano, Tommy Potter bass, Max Roach drums | 1949-02-05, NYC | jazzdisco.org (above) | *Bird at the Roost: The Savoy Years Vol. 3* | same | | Bebop, live |
| Charlie Parker (Royal Roost broadcast) | Kenny Dorham trumpet, Al Haig piano, Tommy Potter bass, Max Roach drums | 1949-02-12, NYC | jazzdisco.org (above) | *The "Bird" Returns* (Savoy MG 12179) | same | | Bebop, live |
| Charlie Parker Septet (Waldorf-Astoria) | Kenny Dorham trumpet, Lucky Thompson tenor sax, Al Haig piano, Tommy Potter bass, Max Roach drums | 1949-03-05, NYC | jazzdisco.org (above) | *Bird on the Road* (Jazz Showcase) | same | | Bebop, live |
| Phineas Newborn Jr. | Calvin Newborn guitar, Oscar Pettiford bass, Kenny Clarke drums | 1956-05-03, Van Gelder Studio, Hackensack NJ | jazzdisco.org, Newborn discography: https://www.jazzdisco.org/phineas-newborn-jr/discography/ | *Here Is Phineas* (Atlantic LP 1235) | same | | Hard bop piano |
| The Montgomery Brothers (live, The Cellar, Vancouver) | Buddy Montgomery vibes, Wes Montgomery guitar, Monk Montgomery bass, Paul Humphries drums | 1961-09-16 | jazzdisco.org, Wes Montgomery discography: https://www.jazzdisco.org/wes-montgomery/discography/ | Fantasy LP 3323 (later *The Montgomery Brothers in Canada*) | Montgomery Brothers in Canada (or *Groove Brothers*, check) | | Hard bop, live |
| Tommy Flanagan Trio (Montreux '77) | | 1977-07-13, Montreux (snippet) | search-result listing (MusicBrainz-style), not opened | *Montreux '77* (Pablo) | same | | Piano trio, live |
| Tommy Flanagan / Kenny Burrell | Tommy Flanagan piano, Kenny Burrell guitar, George Mraz bass, Lewis Nash drums | 1990-04-29 / 04-30, Studio 44, Monster, Netherlands | Wikipedia, Beyond the Blue Bird: https://en.wikipedia.org/wiki/Beyond_the_Blue_Bird | *Beyond the Blue Bird* (Timeless) | same | | Mainstream |
Dated candidates: 8 (plus the late-1945 jazzdisco listing, day unknown, likely a non-commercial recording).

### 628. Killer Joe
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Art Farmer–Benny Golson Jazztet (**first**) | Curtis Fuller, McCoy Tyner, Addison Farmer, Lex Humphries | 1960-02-06/09/10 (track day unassigned) | Wikipedia: https://en.wikipedia.org/wiki/Meet_the_Jazztet | *Meet the Jazztet* (Argo LP 664) | same | 4:57 | Hard bop |
| Quincy Jones Orch. | Freddie Hubbard trumpet, J. J. Johnson trombone, Roland Kirk reeds, Toots Thielemans guitar, Ray Brown bass, Grady Tate drums, Bob James electric piano | 1969-06-18 / 06-19 | Wikipedia, Walking in Space: https://en.wikipedia.org/wiki/Walking_in_Space | *Walking in Space* (A&M) | same | 5:12 | Jazz-fusion/big band |
| Charles Earland | Gary Chandler trumpet, Grover Washington Jr. tenor sax, Maynard Parker guitar, Jesse Kilpatrick drums, Buddy Caldwell congas | 1970-09-17, The Key Club, NJ (live) | Wikipedia, Living Black!: https://en.wikipedia.org/wiki/Living_Black! | *Living Black!* (Prestige) | same | 14:28 | Soul jazz organ, live |
| Benny Golson (disco-funk "The New Killer Joe") | large ensemble, Quincy Jones co-credit | 1977 (year only) | Wikipedia, Killer Joe (Benny Golson album): https://en.wikipedia.org/wiki/Killer_Joe_(Benny_Golson_album) | *Killer Joe* (Columbia PC 34678) | same | 5:38 | Jazz-funk |
| Art Blakey / George Kawaguchi | Wallace Roney trumpet, Slide Hampton trombone, Branford Marsalis alto/tenor sax, Donald Brown piano, Charles Fambrough bass | 1981-12-04, Columbia Studio B, NYC | Wikipedia: https://en.wikipedia.org/wiki/Killer_Joe_(George_Kawaguchi_%26_Art_Blakey_album) | *Killer Joe* (Kawaguchi/Blakey) | same | 10:00 | Hard bop |
| Art Farmer–Benny Golson Jazztet (reunion) | Art Farmer flugelhorn/trumpet, Benny Golson tenor sax, Curtis Fuller trombone, Cedar Walton piano, Buster Williams bass, Albert Heath drums | 1982-04-24 / 04-25, CBS/Sony Studios, Tokyo (a search snippet said 1983; Wikipedia gives 1982) | Wikipedia, Voices All: https://en.wikipedia.org/wiki/Voices_All | *Voices All* | same | 7:43 | Hard bop |
| Brother Jack McDuff | | 1993-06-03 / 06-04 (snippet) | musicfactsdb search snippet: https://musicfactsdb.com/Recording/Index/15311189 | *Write On, Capt'n* (1993) | same | | Soul jazz |
| Benny Golson | Art Farmer trumpet, Curtis Fuller trombone, Geoff Keezer piano, Dwayne Burno bass, Joe Farnsworth drums | 1996-11-06, Sandhausen Studios, Germany | jazzdisco.org, Golson discography: https://www.jazzdisco.org/benny-golson/discography/ | *One Day, Forever* (Arkadia Jazz) | same | | Hard bop |
| Benny Golson | Eddie Henderson trumpet/flugelhorn, Mike LeDonne piano, Buster Williams bass, Carl Allen drums | 2004-02-24 / 02-26, 39th Street Studios, NYC | Wikipedia, Terminal 1: https://en.wikipedia.org/wiki/Terminal_1_(album) | *Terminal 1* (Concord) | same | 6:54 | Contemporary hard bop |
Dated candidates: 8 full dates (plus Golson 1977, year only). One search result tied the tune to Golson's *The Modern Touch* (1957) and an NPR quote said 1958; no source read supports either, so the 1960 Jazztet stays first.

### 629. Azure
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington Orch. (**first**; two 1937 sessions, see note) | | 1937-04-22 (Master M416, takes 1-2; DAHR snippet, FITT collection and ellingtonlive snippet) and 1937-05-14 (Master M471; ellingtonlive page read, MusicBrainz and musicfactsdb) | DAHR: https://adp.library.ucsb.edu/index.php/matrix/refer/2000667941 (snippet); ellingtonlive: https://ellingtonlive.blogspot.com/2024/07/discography-ellington-in-order-volume-8.html | Master | Ellington 1937 compilations | 3:00 | Swing |
| Cecil Taylor | Buell Neidlinger bass, Denis Charles drums (Steve Lacy only on tracks 2 and 4, so not on Azure) | 1956-09-14, Boston | Wikipedia, Jazz Advance: https://en.wikipedia.org/wiki/Jazz_Advance | *Jazz Advance* (Transition) | same | 7:29 | Avant-garde |
| Ella Fitzgerald (with Barney Kessel, guitar duo) | Barney Kessel guitar | 1957-06 to 1957-10 (Wikipedia gives two different ranges: June 25-Oct 17 and June 15-Oct 27; no track date) | Wikipedia: https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_the_Duke_Ellington_Song_Book | *Ella Fitzgerald Sings the Duke Ellington Song Book* (Verve) | same | 2:18 | Vocal |
| Earl Grant | | (date unconfirmed; album year 1962) | Wikipedia | *Midnight Sun* | same | | Lounge/pop |
| Ella Fitzgerald with Duke Ellington Orch. | Duke Ellington piano/cond., Cat Anderson, Cootie Williams trumpets, Johnny Hodges, Paul Gonsalves, Harry Carney, John Lamb bass, Louis Bellson drums | 1965-10-18 / 10-20, United Western Recorders, Hollywood | Wikipedia, Ella at Duke's Place: https://en.wikipedia.org/wiki/Ella_at_Duke%27s_Place | *Ella at Duke's Place* (Verve) | same | 6:48 | Vocal/big band |
| Duke Ellington Orch. (live, Juan-les-Pins) | Cat Anderson, Lawrence Brown, Harry Carney, Johnny Hodges, Paul Gonsalves, Ben Webster, Cootie Williams, Sam Woodyard, others | 1966-07 (page range 06-26 to 07-29; its session blocks imply 07-27, inferred) | Wikipedia, Ella and Duke at the Cote D'Azur: https://en.wikipedia.org/wiki/Ella_and_Duke_at_the_Cote_D'Azur | *Ella and Duke at the Cote D'Azur* (Verve) | same | 7:44 | Big band, live |
| Duke Ellington Orch. (70th birthday) | | 1969-11-25 / 11-26 (Bristol and Manchester; page does not assign the track) | Wikipedia, 70th Birthday Concert: https://en.wikipedia.org/wiki/70th_Birthday_Concert_(Duke_Ellington_album) (snippet) | *70th Birthday Concert* (Solid State) | same | 4:57 | Big band, live |
| Joe Pass | John Pisano guitar, Jim Hughart bass, Colin Bailey drums, Tom Ranier sax/piano/clarinet | 1993-02-02 / 02-04, Plant Recording Studio, Sausalito | Wikipedia, My Song: https://en.wikipedia.org/wiki/My_Song_(Joe_Pass_album) | *My Song* (Telarc) | same | 7:17 | Guitar quartet |
| Tony Bennett | Wynton Marsalis trumpet, Al Grey trombone, Ralph Sharon piano, Gray Sargent guitar, Paul Langosch bass, Clayton Cameron drums | 1999-02 to 1999-06 | Wikipedia, Bennett Sings Ellington: Hot & Cool: https://en.wikipedia.org/wiki/Bennett_Sings_Ellington:_Hot_%26_Cool | *Bennett Sings Ellington: Hot & Cool* (Columbia) | same | 3:56 | Vocal |
Dated candidates: 8 with usable (some range) dates. Ellington conflict: DAHR/FITT/ellingtonlive snippet give 1937-04-22 (M416); the ellingtonlive page read gives only 1937-05-14; FITT also lists a 1937-04-09 take (M381-2) and a 04-29 run-out, so there may be up to three 1937 sessions. Only the year is firm for the catalog; 04-22 is the earliest dated session found.

### 630. On a Slow Boat to China
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Kay Kyser Orch. (**first**) | Harry Babbitt, Gloria Wood vocals | 1948 (chart debut 1948-10-15; Columbia matrix HCO 2765 per 78 listing; session day not found) | Wikipedia: https://en.wikipedia.org/wiki/On_a_Slow_Boat_to_China | Columbia 38301 | Kyser compilations | | Dance band |
| Freddy Martin Orch. | Glenn Hughes vocal | 1948 (chart debut 1948-10-29; Victor D7VB-1851; session day not found) | Wikipedia (above) | RCA Victor 20-3123 | Martin compilations | | Dance band |
| Benny Goodman | | (1948, session day not found; Capitol 15208, chart debut 1948-11-12) | Wikipedia (above) | Capitol 15208 | *Capitol Sings Frank Loesser* | | Swing |
| Sonny Rollins | Kenny Drew piano, Percy Heath bass, Art Blakey drums | 1951-12-17, Apex Studios, NYC | Wikipedia, Sonny Rollins with the Modern Jazz Quartet: https://en.wikipedia.org/wiki/Sonny_Rollins_with_the_Modern_Jazz_Quartet | Prestige | *Sonny Rollins with the Modern Jazz Quartet* | 2:41 | Hard bop/bebop |
| Dave Pell Octet | | 1955-04 (snippet; Hollywood) | castalbums.org search snippet: https://castalbums.org/recordings/Jazz-Romantic-Places-1955-Dave-Pell-Octet/27382 | *Jazz & Romantic Places* (Trend) | same | | West Coast jazz |
| The Ellingtonians with Al Hibbler | Juan Tizol, Willie Smith, Jimmy Hamilton, Billy Strayhorn, Wendell Marshall, Louis Bellson | 1957-07-23, New York (DAHR snippet) | DAHR Decca 102958 (snippet): https://adp.library.ucsb.edu/index.php/matrix/refer/2000321260 | Brunswick | Hibbler/Ellington compilations | | Vocal/swing |
| Rosemary Clooney / Bing Crosby | Billy May arr./cond. | 1958-07-28 / 08-11 | Wikipedia, Fancy Meeting You Here: https://en.wikipedia.org/wiki/Fancy_Meeting_You_Here | *Fancy Meeting You Here* (RCA Victor) | same | 2:40 | Vocal |
| Bill Charlap Trio | | 2000-03, NYC (snippet) | Radio Swiss Jazz search snippet | *Written in the Stars* (Blue Note) | same | | Piano trio |
| Charlie Parker Sextet (live, Birdland; listed as "Slow Boat To China") | Red Rodney trumpet, J. J. Johnson trombone, Al Haig piano, Tommy Potter bass, Roy Haynes drums | 1950-02-14, Birdland, NYC | jazzdisco.org, Parker discography: https://www.jazzdisco.org/charlie-parker/discography/ | *Live Birdland 1950* (EPM Musique, 1989) | probably not on Spotify | | Bebop, live |
| Oscar Peterson / Clark Terry | | 1975-05-18, Cherokee Studios, Los Angeles | Wikipedia, Oscar Peterson and Clark Terry: https://en.wikipedia.org/wiki/Oscar_Peterson_and_Clark_Terry | *Oscar Peterson and Clark Terry* (Pablo) | same | 4:24 | Piano/trumpet duo |
Dated candidates: 7 (counting Pell and Charlap from snippets; fewer than 8 reliably: Kyser/Martin/Goodman 1948 sessions are known only by chart/release; DAHR returned 403 earlier in this run so the Larry Clinton, Previn, Wild Bill Davis, Four Aces dates could not be opened; Parker's studio version could not be located).

### 631. Some Other Spring — `earliest-known` (changed in sweep: was null)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Billie Holiday and Her Orchestra (**first**) | Bernard Addison guitar, Charlie Shavers trumpet, Eddie Dougherty drums, Johnny Williams bass, Kenneth Hollon and Stanley Payne tenor sax, Tab Smith alto/soprano sax, Sonny White piano | 1939-07-05, New York (Columbia W24877) | musicfactsdb: https://musicfactsdb.com/Recording/Index/2653544 and https://musicfactsdb.com/Recording/Index/18436435; DAHR (snippet): https://adp.library.ucsb.edu/index.php/matrix/refer/2000472265 | Vocalion/OKeh 5021 ("Them There Eyes" / "Some Other Spring") | *The Essential Billie Holiday: The Columbia Years* | ~3:00 | Vocal/swing |
| Teddy Wilson Orch. (with vocal) | | 1939-09-12 (snippet, from earlier sweep) | DAHR/billieholiday.be snippet | Brunswick | *Jumpin' for Joy* | | Swing |
| Benny Carter and His Strings with the Oscar Peterson Quartet | Benny Carter alto sax, Oscar Peterson piano, Barney Kessel guitar, Ray Brown bass, Buddy Rich drums, Joe Glover arr./cond. | 1952-09-18, Reeves Sound Studios, NYC | jazzdisco.org, Oscar Peterson discography: https://www.jazzdisco.org/oscar-peterson/discography/ | Norgran MGN-21 (*The Formidable Benny Carter*); *Alone Together* (Norgran MGN-1058) | *Alone Together* (Verve) | | Mainstream strings |
| Jimmy Raney Quartet | Hall Overton piano, Jimmy Raney guitar, Teddy Kotick bass, Art Mardigan drums | 1954-05-28, Van Gelder Studio, Hackensack NJ | jazzdisco.org, Raney discography: https://www.jazzdisco.org/jimmy-raney/discography/ | New Jazz NJLP 1101 (*Jimmy Raney - A*) | same | | Cool guitar |
| Karin Krog / Dexter Gordon | Kenny Drew, NHØP, Espen Rud | 1970-05-10, Oslo | Wikipedia: https://en.wikipedia.org/wiki/Some_Other_Spring | *Some Other Spring: Blues and Ballads* (Sonet) | same | 5:00 | Vocal/post-bop |
| Richie Kamuca Quartet | Mundell Lowe guitar, Monty Budwig bass, Nick Ceroli drums | 1976 (late), Los Angeles | jazzdisco.org, Kamuca discography: https://www.jazzdisco.org/richie-kamuca/discography/ | Jazzz JAZZZ 104; reissued as *Richie* (Concord CJ-41) | *Richie* | | Mainstream |
| Tony Bennett | | 1996-06 (snippet) | bloggingtonybennett.com discography snippet: https://discography.bloggingtonybennett.com/?p=2146 | *Tony Bennett on Holiday* (1997) | same | | Vocal |
| Anita O'Day | | (date unconfirmed) | | | *Trav'lin' Light* | | Vocal |
Dated candidates: 7 (fewer than 8: Wilson and Bennett dates are snippets; Burrell/Kelly and Lockjaw Davis/Adderley versions seen on Shazam could not be dated, and jazzdisco did not list them).

### 632. Can't We Be Friends
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Red Nichols (**first**, Holman undated) | | 1929-09-06 | Wikipedia: https://en.wikipedia.org/wiki/Can%27t_We_Be_Friends%3F | Brunswick 4510 | | 2:30–3:15 | Early jazz |
| Bing Crosby | | 1929-09-27 | Wikipedia (above) | Columbia 2001-D | | | Vocal |
| Ray Ventura & his Collegians | | 1929-10-19 | Wikipedia (above) | | | | French dance band |
| Smith Ballew | | 1929-11-11 | Wikipedia (above) | Okeh 41304 | | | Dance band vocal |
| The Georgians (Frank Guarente) | | 1929-11-22 | Wikipedia (above) | | | | Dance band |
| Al Bowlly with Ray Noble Orch. | | 1931-01-16 | Wikipedia (above) | Decca F2220 | | | British dance band vocal |
| Frank Sinatra | Nelson Riddle arr. | 1955-02-08 | Wikipedia (above) | *In the Wee Small Hours* | same | | Vocal |
| Gene Ammons | Art Farmer trumpet, Jackie McLean alto sax, Duke Jordan piano, Addison Farmer bass, Art Taylor drums, Candido congas | 1956-04-23, Van Gelder Studio, Hackensack NJ | Wikipedia, The Happy Blues: https://en.wikipedia.org/wiki/The_Happy_Blues | *The Happy Blues* (Prestige) | same | 12:54 | Hard bop jam |
| Ella Fitzgerald / Louis Armstrong | Oscar Peterson piano, Herb Ellis guitar, Ray Brown bass, Buddy Rich drums | 1956-08-16, Capitol Studios, Hollywood | Wikipedia, Ella and Louis: https://en.wikipedia.org/wiki/Ella_and_Louis | *Ella and Louis* (Verve) | same | 3:47 | Vocal jazz |
| Joe Pass / Jimmy Rowles | | 1981-01-12, Spectrum Studios, Venice CA | Wikipedia, Checkmate: https://en.wikipedia.org/wiki/Checkmate_(Joe_Pass_and_Jimmy_Rowles_album) | *Checkmate* (Pablo) | same | 4:14 | Mainstream duo |
| Art Tatum | | (date unconfirmed; Wikipedia gives none) | Wikipedia | | | | Stride/swing piano |
| Anita O'Day | | (date unconfirmed; album 1960) | Wikipedia | *Incomparable!* | same | | Vocal |
Dated candidates: 10.

### 633. Nardis
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Cannonball Adderley Quintet (**first**) | Blue Mitchell trumpet, Julian "Cannonball" Adderley alto sax, Bill Evans piano, Sam Jones bass, Philly Joe Jones drums | 1958-07-01, Reeves Sound Studios, NYC (refines the earlier "1958-07") | jazzdisco.org, Bill Evans discography: https://www.jazzdisco.org/bill-evans/discography/ | *Portrait of Cannonball* (Riverside RLP 12-269, take 5) | same | | Hard bop |
| Bill Evans Trio | Scott LaFaro bass, Paul Motian drums | 1961-02-02, Bell Sound Studios, NYC | jazzdisco.org (above) | *Explorations* (Riverside RLP 351) | same | | Piano trio |
| George Russell Sextet | Don Ellis trumpet, Dave Baker trombone, Eric Dolphy alto sax/bass clarinet, George Russell piano, Steve Swallow bass, Joe Hunt drums | 1961-05 (month only) | Wikipedia, Ezz-thetics: https://en.wikipedia.org/wiki/Ezz-thetics | *Ezz-thetics* (Riverside) | same | 4:34 | Modal/avant-garde |
| Bill Evans Trio (live, Montreux) | Eddie Gomez bass, Jack DeJohnette drums | 1968-06-15, Casino de Montreux | jazzdisco.org (above) | *Bill Evans at the Montreux Jazz Festival* (Verve V6-8762) | same | | Piano trio, live |
| Bill Evans Trio (Hilversum) | Eddie Gomez bass, Jack DeJohnette drums | 1968-06-22, NRU VARA Studio 8, Hilversum | jazzdisco.org (above) | *Another Time: The Hilversum Concert* (Resonance, 2017) | same | | Piano trio, studio/radio |
| Bill Evans Trio (live, Copenhagen) | Eddie Gomez bass, Marty Morell drums | 1969-11-24, Jazzhus Montmartre | jazzdisco.org (above) | *You're Gonna Hear From Me* (Milestone, 1988) | same | | Piano trio, live |
| Bill Evans Trio (Ljubljana festival) | Eddie Gomez bass, Tony Oxley drums | 1972-06-10 | jazzdisco.org (above) | *Live at the Festival* (Enja, 1973) | same | | Piano trio, live |
| Bill Evans Trio (Paris Concert) | Marc Johnson bass, Joe LaBarbera drums | 1979-11-26, Paris | jazzdisco.org (above) | *The Paris Concert, Edition 1* (Elektra Musician, 1983) | same | | Piano trio, live |
| Bill Evans Trio (Village Vanguard, last residency) | Marc Johnson bass, Joe LaBarbera drums | 1980-06-04 / 06-05 / 06-06 / 06-08 (set 2 each night) | jazzdisco.org (above) | *Turn Out the Stars: The Final Village Vanguard Recordings* (Warner Bros., 1996) | same | | Piano trio, live |
| Bill Evans Trio (Keystone Korner) | Marc Johnson bass, Joe LaBarbera drums | 1980-08-31 to 1980-09-08 (several nights listed) | jazzdisco.org (above) | *The Last Waltz* (Milestone, 2000) | same | | Piano trio, live |
| Jacky Terrasson | Sean Smith bass, Eric Harland drums | 2002-06-12 / 06-21, Studio Recall, Pompignan, France | Wikipedia, Smile: https://en.wikipedia.org/wiki/Smile_(Jacky_Terrasson_album) | *Smile* (Blue Note) | same | 5:42 | Contemporary |
| Hank Jones (Great Jazz Trio) | | (date unconfirmed; album year 1977) | Wikipedia | *At the Village Vanguard Vol. 2* | same | | Mainstream |
Dated candidates: 12 (jazzdisco lists about 40 Nardis sessions; only a spread is shown, and the Evans "Secret Sessions" Village Vanguard sets of 1966-10-21, 1967-02-26 and 1967-06-01 are also listed there).

### 634. Please Don't Talk About Me When I'm Gone
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Ethel Waters (**first**, others undated) | | 1931-02-10 | Wikipedia: https://en.wikipedia.org/wiki/Please_Don%27t_Talk_About_Me_When_I%27m_Gone | Columbia 2409-D | | | Early jazz/blues |
| Billie Holiday (TV, The Tonight Show with Steve Allen) | Carl Drinkard piano (probably), Skitch Henderson dir. | 1956-02-10, NYC | jazzdisco.org, Holiday discography: https://www.jazzdisco.org/billie-holiday/discography/ ; billieholiday.be: https://billieholiday.be/session/0137_1956-feb-10.html (snippet) | ESP-Disk' ESP 3006 (broadcast performances) | broadcast compilations; also *Velvet Mood* (1956 per Wikipedia) | | Vocal jazz, broadcast |
| Billie Holiday (radio, Red Hill Inn) | Carl Drinkard piano (probably) | 1956-08-29, Pennsauken NJ | jazzdisco.org (above) | ESP-Disk' ESP 3003 | broadcast compilations | | Vocal jazz, broadcast |
| Dean Martin | Nelson Riddle arr./cond., Al Hendrickson guitar, Joe Comfort bass, Plas Johnson sax | 1960-05 (month only; Capitol, Hollywood) | Wikipedia, This Time I'm Swingin'!: https://en.wikipedia.org/wiki/This_Time_I%27m_Swingin%27! | *This Time I'm Swingin'!* (Capitol) | same | | Vocal swing |
| Mose Allison | Aaron Bell bass, Osie Johnson drums | 1961-05-16 | Wikipedia, Takes to the Hills: https://en.wikipedia.org/wiki/Takes_to_the_Hills | *Takes to the Hills* (Epic) | same | 1:26 | Piano/vocal jazz |
| Frank Sinatra | Billy May arr./cond. | 1961-05-18 / 05-19 / 05-23, United Western Recorders, Hollywood (page does not assign the track) | Wikipedia, Swing Along with Me: https://en.wikipedia.org/wiki/Swing_Along_with_Me | *Swing Along with Me* (Reprise) | same | 2:56 | Vocal swing |
| Sonny Stitt | | 1963-06-10, Englewood Cliffs NJ (snippet; album not identified) | Radio Swiss Jazz search snippet | | | | Bebop/soul jazz |
| Ella Fitzgerald with Count Basie Orch. (live, Montreux) | | 1979-07-12 (snippet; album recording date per AllMusic via search) | Wikipedia mirror / AllMusic snippet | *A Perfect Match* (Pablo) | same | | Vocal/big band, live |
Dated candidates: 8 (counting two Holiday broadcasts and two snippet dates; fewer solid studio jazz versions: Lester Young, Helen Humes, Sidney Bechet and Buck Clayton (1953, year only per snippet) had no sourced session date).

### 635. Wonder Why
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Vic Damone (**first**) | | released 1951 (chart Sept 1951), session not found | Wikipedia: https://en.wikipedia.org/wiki/Wonder_Why_(song) | Mercury | | | Vocal |
| Dizzy Gillespie Big Band | Melba Liston arr., Al Grey, Benny Golson, Billy Mitchell, Lee Morgan, Wynton Kelly piano, Paul West bass, Charlie Persip drums, Austin Cromer vocal | 1957-07-08, WOR Studios, NYC | musicfactsdb: https://musicfactsdb.com/Recording/Index/5515884 | Verve | *Birks' Works: The Verve Big-Band Sessions* | | Big band |
| Red Garland Trio + Eddie "Lockjaw" Davis | Red Garland piano, Eddie "Lockjaw" Davis tenor sax | 1959-12-11, Van Gelder Studio, Hackensack NJ (snippet) | Wikipedia: https://en.wikipedia.org/wiki/The_Red_Garland_Trio_+_Eddie_%22Lockjaw%22_Davis (search snippet) | Prestige (1960) | same | 4:27 | Hard bop |
| Art Farmer–Benny Golson Jazztet | Art Farmer trumpet, Benny Golson tenor sax, Tom McIntosh trombone, Cedar Walton piano, Tommy Williams bass, Albert Heath drums | 1960-09-16 / 09-19 / 09-20, Nola's Penthouse, NYC | Wikipedia, Big City Sounds: https://en.wikipedia.org/wiki/Big_City_Sounds | *Big City Sounds* (Argo) | same | 5:54 | Hard bop |
| Sarah Vaughan | Mundell Lowe guitar, George Duvivier bass | 1961-07-18, RKO-Pathe Studio, NYC (one catalog entry says 1962, judged an error) | Wikipedia mirror (snippet): https://en.wikipedia.org/wiki/After_Hours_(1961_Sarah_Vaughan_album) | *After Hours* (Roulette) | same | | Vocal jazz |
| Scott Hamilton | | 2004-09-09 / 09-10, Nola's Penthouse, NYC (snippet) | Radio Swiss Jazz search snippet | | | | Mainstream |
| Bill Evans (*The Secret Sessions*) | | (date unconfirmed; named in Wikipedia) | Wikipedia | *The Secret Sessions* (Milestone, 1996) | same | | Piano |
Dated candidates: 5 (fewer than 8: Wikipedia names Broadbent, Cedar Walton, Evans, McRae (1991), Feinstein (1989) and Rucker without session dates; no further album article with a dated "Wonder Why" track was found; the Garland/Davis and Hamilton dates are snippets).

### 636. I'm Thru with Love
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Lee Morse (**first**, conflict) | Blue Grass Boys | 1931-06-03 (snippet) | SecondHandSongs search snippet (not opened) | | | | Early jazz vocal |
| Henry Busse Orch. (Wikipedia's "first") | Richard Barry vocal | 1931 (no day) | Wikipedia: https://en.wikipedia.org/wiki/I%27m_Thru_with_Love | | | | Dance band |
| Bing Crosby | | 1931-06-12, Los Angeles (snippet) | DAHR Brunswick LA1024 (snippet): https://adp.library.ucsb.edu/index.php/matrix/refer/2000245419 | Brunswick | Crosby compilations | | Vocal |
| Ziggy Elman Orch. | | 1939-12-26 (snippet) | DAHR Victor BS-046030 (snippet): https://adp.library.ucsb.edu/index.php/matrix/refer/200041823 | Bluebird B-10663 | Elman compilations | | Swing |
| Sarah Vaughan | George Treadwell Orch. | 1947-07 | Wikipedia (above) | Musicraft | *The Complete Sarah Vaughan on Musicraft* (check) | | Vocal |
| Chet Baker Quintet with Strings | | 1953-12-31, Los Angeles (snippet) | jazzdisco.org, Chet Baker catalog (search snippet): https://www.jazzdisco.org/chet-baker/catalog/ | *Chet Baker & Strings* (Columbia CL 549) | same | | Cool/West Coast |
| Carmen McRae | Ronnell Bright or Ray Bryant piano (per DAHR snippet) | 1957-04-18, New York (snippet) | DAHR Decca 102294 (snippet): https://adp.library.ucsb.edu/index.php/matrix/refer/2000320596 | *After Glow* (Decca) | same | | Vocal |
| Ella Fitzgerald | | 1959-03-25 | Wikipedia (above) | *Hello, Love* (Verve) | same | | Vocal jazz |
| Tony Bennett | | 1959-10-28 (snippet; released 1961) | bloggingtonybennett.com discography snippet: https://discography.bloggingtonybennett.com/song/im-thru-with-love | *Tony Sings for Two* | same | | Vocal |
| Keith Jarrett | | (1998, year only; taping began Dec 1997) | Wikipedia, The Melody at Night, with You: https://en.wikipedia.org/wiki/The_Melody_at_Night,_with_You | *The Melody at Night, with You* (ECM) | same | 2:56 | Solo piano |
Dated candidates: 8 (six of them rest on search snippets; first-recording conflict between Morse 1931-06-03 and Busse (1931, no day) remains; Crosby 1931-06-12 is later than Morse's snippet date).

### 637. Ruby — `earliest-known` (changed in sweep: was null)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Victor Young Orch. (**first dated**) | | 1953-03-25, Los Angeles (DAHR snippet) | DAHR Decca L 7108 (snippet): https://adp.library.ucsb.edu/index.php/matrix/refer/2000273531 | Decca 28675 | Young compilations | | Film orchestra |
| Coleman Hawkins | Neal Hefti arr./orchestra directed by Paul Neilson, Candido congas | 1953-04-27, New York | Wikipedia, The Hawk Talks: https://en.wikipedia.org/wiki/The_Hawk_Talks ; DAHR Decca 84387 (snippet) | Decca 28713; *The Hawk Talks* (1955) | *The Hawk Talks* | 2:28 | Swing/ballad with orchestra |
| Richard Hayman Orch. | | 1953 (chart year; session day not found) | Wikipedia | Mercury | | | Harmonica pop |
| Les Baxter Orch. | Danny Welton harmonica | 1953 (chart year) | Wikipedia | Capitol | | | Exotica/pop |
| Harry James Orch. | | 1953 (chart year; musicfactsdb lists "Apr 1953" without saying whether it is a session date) | Wikipedia | | | | Swing |
| Ray Charles | Betty Carter, Marty Paich arr./cond. | 1960-08-23, Bell Sound NYC | Wikipedia, Dedicated to You: https://en.wikipedia.org/wiki/Dedicated_to_You_(Ray_Charles_album) | ABC-Paramount, Nov 1960 single; *Dedicated to You* | same | 3:51 | Soul/R&B |
| Art Farmer with Oliver Nelson Orch. | Art Farmer flugelhorn, Tommy Flanagan piano, Jim Hall guitar, George Duvivier bass, Charlie Persip drums, Phil Woods reeds, others | 1962-09-20, Webster Hall, NYC (tracks 4 and 6-8) | Wikipedia, Listen to Art Farmer and the Orchestra: https://en.wikipedia.org/wiki/Listen_to_Art_Farmer_and_the_Orchestra | *Listen to Art Farmer and the Orchestra* (Mercury) | same | 4:38 | Hard bop with orchestra |
| Stevie Wonder | Benny Benjamin drums, James Jamerson bass | 1967 / 1968 (year range) | Wikipedia, Eivets Rednow: https://en.wikipedia.org/wiki/Eivets_Rednow | *Eivets Rednow* (Gordy) | same | 6:48 | Soul instrumental |
| Benny Carter | | (musicfactsdb lists 1991-06-25; kind of date unclear) | https://musicfactsdb.com/Work/Index/10374110 | | | 4:35 | Mainstream |
Dated candidates: 4 (fewer than 8: Hayman, Baxter and James 1953 versions have no session dates in readable sources; Milt Jackson (1963), Ahmad Jamal (1995), Mark Murphy and Jimmy Smith could be seen only as year or ambiguous musicfactsdb dates; DAHR returned 403).

### 638. Night Train
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Jimmy Forrest (**first**) | | 1951-11-27, Universal Recording, Chicago | Wikipedia: https://en.wikipedia.org/wiki/Night_Train_(Jimmy_Forrest_composition) | United 110 (1952-03-01); *Night Train* (United ULP-002) | *Night Train* (Delmark reissue) | ~3:00 | R&B/tenor |
| James Brown | James Brown drums (disputed) | 1961-02-09, King studio, Cincinnati (Wikipedia). Conflict: Star Time notes say October 1960 and Discogs says it first appeared on *Twist Around* (1961) | Wikipedia: https://en.wikipedia.org/wiki/Night_Train_(Jimmy_Forrest_composition) (snippet via Star Time page) | King 5614 (1962) | *Night Train* / *Star Time* | ~3:35 | Soul |
| James Brown and the Famous Flames (live) | | 1962-10-24, Apollo Theater, Harlem | Wikipedia, Live at the Apollo (1963 album): https://en.wikipedia.org/wiki/Live_at_the_Apollo_(1963_album) (snippet) | *Live at the Apollo* (King, 1963) | same | 3:26 | Soul, live |
| Oscar Peterson Trio | Ray Brown bass, Ed Thigpen drums | 1962-12-15 / 12-16, Los Angeles | Wikipedia, Night Train (Oscar Peterson album): https://en.wikipedia.org/wiki/Night_Train_(Oscar_Peterson_album) | *Night Train* (Verve, 1963) | same | 4:52 | Piano trio |
| Maynard Ferguson | Bill Watrous, Urbie Green, Charlie Mariano, Mike Abene piano, Richard Davis bass, Mel Lewis drums, others | 1964 (year only) | Wikipedia, The Blues Roar: https://en.wikipedia.org/wiki/The_Blues_Roar | *The Blues Roar* (Mainstream) | same | 9:00 | Big band |
| Christian McBride | Roy Hargrove trumpet, Joshua Redman tenor sax, Steve Turre trombone, Cyrus Chestnut piano, Lewis Nash drums | 1994-08-30 / 08-31 / 09-01, Clinton Recording Studios, NYC | Wikipedia, Gettin' to It: https://en.wikipedia.org/wiki/Gettin%27_to_It | *Gettin' to It* (Verve) | same | 3:38 | Post-bop |
| Buddy Morrow | | (date unconfirmed; 1953 UK hit per Wikipedia) | Wikipedia | RCA Victor | | | Big band |
| Louis Prima | | (date unconfirmed; 1956 per Wikipedia) | Wikipedia | | | | Swing/jump |
| Jimmy Smith | | (date unconfirmed) | | | *The Definitive Collection* | | Organ |
Dated candidates: 5 full dates (fewer than 8: Morrow, Prima, Smith, Basie and Ferguson dates not found; DAHR returned 403).

### 639. Say It Isn't So
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Rudy Vallée and His Connecticut Yankees (**first**, date partial) | | 1932-09-09 (DAHR snippet) | DAHR Columbia W152295 (snippet): https://adp.library.ucsb.edu/index.php/matrix/refer/2000041791 | Columbia | | | Dance band |
| George Olsen Orch. | Paul Small | 1932 (day not found) | Wikipedia: https://en.wikipedia.org/wiki/Say_It_Isn%27t_So_(Irving_Berlin_song) | Victor BS-73355 | | | Dance band |
| Ozzie Nelson Orch. | | 1932 (an unverified mirror says 1932-08-30) | Wikipedia | | | | Dance band |
| Billie Holiday with Tony Scott and His Orchestra | Tony Scott (leader) | 1955-02-14, Fine Sound Studios, NYC (matrix YBC2274-4) | billieholiday.be: https://billieholiday.be/song/0223_say_it_isn't_so.html | Verve MGV 8302 (album title not stated on the page; likely *Music for Torching*) | *Music for Torching* (check) | 3:03 | Vocal jazz |
| Julie London | Barney Kessel guitar, Ray Leatherwood bass | 1955-08-08 / 08-09, Western Recorders, Hollywood | Wikipedia, Julie Is Her Name: https://en.wikipedia.org/wiki/Julie_Is_Her_Name | *Julie Is Her Name* (Liberty) | same | 2:00 | Vocal jazz |
| Dinah Washington | Cannonball Adderley alto sax, Junior Mance piano, Hal Mooney arr./cond. | 1956-04 (month only) | Wikipedia, In the Land of Hi-Fi: https://en.wikipedia.org/wiki/In_the_Land_of_Hi-Fi_(Dinah_Washington_album) | *In the Land of Hi-Fi* (EmArcy) | same | 2:40 | Vocal jazz |
| Billie Holiday ("recording unit") | | 1957-01-08, Capitol Studios, Los Angeles (matrix 20562-2) | billieholiday.be (above) | Verve MGV 8329 (album title not stated; likely *Songs for Distingue Lovers*) | check | 3:18 | Vocal jazz |
| Stan Kenton Orch. | Stan Kenton piano/cond., Gabe Baltazar alto sax, Sam Donahue and Paul Renzi tenor sax, Peter Chivily bass, Jerry McKenzie drums | 1961-03-11 / 03-20, Goldwyn Sound Stage 5, Hollywood | Wikipedia, The Romantic Approach: https://en.wikipedia.org/wiki/The_Romantic_Approach | *The Romantic Approach* (Capitol) | same | 2:30 | Big band |
| Aretha Franklin | Robert Mersey arr./cond., Plas Johnson sax, Dave Grusin piano | 1963-04-17 / 06-12 to 06-14, Columbia, NYC and Hollywood | Wikipedia, Laughing on the Outside: https://en.wikipedia.org/wiki/Laughing_on_the_Outside | *Laughing on the Outside* (Columbia) | same | 3:05 | Vocal/jazz-pop |
| Stacey Kent | David Newton piano | 2003-02-18 / 02-22, Curtis Schwartz Studios, Ardingly | Wikipedia, The Boy Next Door: https://en.wikipedia.org/wiki/The_Boy_Next_Door_(album) (snippet) | *The Boy Next Door* | same | | Contemporary vocal |
Dated candidates: 8 (Vallée is a DAHR snippet; the two Holiday albums are named only by Verve catalog number on the source page).

### 640. You're Blase — `earliest-known` (changed in sweep: was null)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Binnie Hale | | 1932 (day not found; introduced it in *Bow Bells*) | Wikipedia: https://en.wikipedia.org/wiki/You%27re_Blas%C3%A9 | Columbia (London) | | | Stage/dance |
| Jack Hylton Orch. | Pat O'Malley | 1932 (day not found) | Wikipedia (above) | | | | Dance band |
| Eddy Duchin Orch. (**first dated**) | | 1932-07-01, New York (DAHR snippet) | DAHR Columbia W152231-2 (snippet): https://adp.library.ucsb.edu/index.php/matrix/refer/2000041727 | Columbia 2677-D | Duchin compilations | | Dance band |
| Chick Bullock | | 1932-08-16 (DAHR snippet) | DAHR ARC 12193 (snippet, from earlier sweep) | ARC | | | Dance band vocal |
| Peggy Lee | Lou Levy piano | 1956-06-05 / 06-07, Capitol Studios, Hollywood | Wikipedia, Dream Street: https://en.wikipedia.org/wiki/Dream_Street_(Peggy_Lee_album) | *Dream Street* (Decca) | same | 2:50 | Vocal jazz |
| Stan Getz Quartet | Lou Levy piano, Leroy Vinnegar bass, Stan Levey drums | 1956-11-24, Radio Recorders, Hollywood | Wikipedia, The Steamer: https://en.wikipedia.org/wiki/The_Steamer | *The Steamer* (Verve) | same | 4:13 | Cool |
| Louis Armstrong | Russell Garcia arr./cond. | 1957-08-14, Capitol Studios, Hollywood | Wikipedia, Louis Under the Stars: https://en.wikipedia.org/wiki/Louis_Under_the_Stars | *Louis Under the Stars* (Verve) | same | 5:01 | Vocal/trad |
| Ella Fitzgerald with Frank DeVol Orch. | Stan Getz tenor sax, Ted Nash alto sax | 1957-10-15 / 10-28, Capitol Studios, Hollywood (page does not assign the track) | Wikipedia, Like Someone in Love: https://en.wikipedia.org/wiki/Like_Someone_in_Love_(Ella_Fitzgerald_album) | *Like Someone in Love* (Verve) | same | 3:55 | Vocal jazz |
| Ella Fitzgerald / Joe Pass | Joe Pass guitar | 1973-08-28, MGM Studio, Los Angeles | Wikipedia, Take Love Easy: https://en.wikipedia.org/wiki/Take_Love_Easy | *Take Love Easy* (Pablo, 1974) | same | 3:27 | Vocal jazz duo |
| Sarah Vaughan | Oscar Peterson piano, Joe Pass guitar, Ray Brown bass, Louie Bellson drums | 1978-04-25 | Wikipedia, How Long Has This Been Going On?: https://en.wikipedia.org/wiki/How_Long_Has_This_Been_Going_On%3F_(Sarah_Vaughan_album) | *How Long Has This Been Going On?* (Pablo) | same | 5:10 | Vocal jazz |
Dated candidates: 8 (Duchin and Bullock are DAHR snippets; Hale and Hylton remain year-only, so a first recording earlier than 1932-07-01 is probable but unproven).


## Spotify matching

Done on 2026-11-18: 163 throttled `tracks:search` queries (one file, one run), then 18 re-searches for candidates that found nothing (second run). No DAILY CAP, RATE LIMITED or QUOTA_EXCEEDED. Every spotifyId was taken from the search output by script and matched by album, credited artists and track length. Result: **119 recordings** (the per-tune counts below add up to the data file). Spotify release dates were never used as `recorded`.

First-recording decisions (rules: sourced date, issued at the time, same melody):
- #621: Savitt (Victor 27643, issued 1941-10-24) kept; not on Spotify. Red Garland corrected to 1958-11-27 (matched, All Kinds of Weather); the tune fact now says so.
- #623: Moody 1948-10-25 kept and now confirmed: Apex Studios, matrix BN347, issued on Blue Note 555 (jazzdisco.org Moody catalog). On Spotify (1952 LP issue).
- #627: Parker 1948-09-18 kept and upgraded to `documented` (Wikipedia: "Parker first recorded it on September 18, 1948"); issued at the time on Savoy 936 (jazzdisco.org). The late-1945 jazzdisco "Barbados" (Philology 214 W 18, Bird's Eyes Vol. 4, 1990) was not issued at the time, so it does not count; not on Spotify.
- #640: Duchin 1932-07-01 kept as `earliest-known`; the note says that an earlier record by Hale or Hylton (1932, day unknown) is likely.
- #634: the two Billie Holiday broadcasts (1956-02-10 TV, 1956-08-29 radio) are never the first recording (first issued decades later) and were not matched on Spotify (the Spotify tracks could not be tied to the broadcasts).
- Issue at the time not independently confirmed (kept, flagged in the notes where relevant): #622 Sinatra (Columbia 1944), #636 Lee Morse (SecondHandSongs snippet), #626 High Hatters, #630 Kyser, #639 Vallee, #635 Damone (Wikipedia only).

Per tune (matched / left out):
- 621 'Tis Autumn (9): Herman (The Woody Herman Story, 3:13), Getz (Stan Getz Plays, 3:14), Garland (All Kinds of Weather, 9:07), Baker (Chet mono, 5:21), Paris (The Song Is Paris, 3:43), Fitzgerald/Pass (5:06), Pass/Rowles (Checkmate, 4:51), Kent (The Boy Next Door, remastered, 4:30), Pass (Simplicity, 3:28; release year 1967, dateIsRelease). Left out: Savitt (not on Spotify), Cole (undated), Les Brown (release only).
- 622 Nancy (6): Sinatra (Columbia Years complete recordings, 3:18, first; exact take not confirmed), Adderley (Know What I Mean?, 4:05), Coltrane (Ballads, 3:10), Desmond (Take Ten, 6:01), Sanders (Welcome to Love, 6:54), Elling (live, 4:56). Left out: Ray Charles (not on Spotify under that title), Sinatra Reprise remake (undated).
- 623 Tin Tin Deo (5): Moody (2:47, first), Gillespie (Dizzy in Greece, 4:15, 1956 year only), Double Six (4:15, 1963), Tjader (Soul Bird, 2:38), Schifrin (2009 Fresh Sound reissue, 3:43, moderately confident). Left out: Giants of Jazz and Kenny Burrell 1977 (not found), Dee Gee 1951 (Spotify tracks of The Champ / On Savoy cannot be tied to the session), Turrentine (undated).
- 624 Sing, Sing, Sing (2): Henderson (2:32), Goodman 1937 (8:40). Left out: Prima 1936 first recording (not on Spotify, two searches), Goodman Carnegie 1938 and the Krupa versions (not found).
- 625 I Mean You (6): Hawkins (Bean and the Boys, 3:03, first; match moderately confident), Monk 1948 (2:45), Blakey/Monk (7:59), Mulligan/Monk (take 4, mono mix, 6:49), Monk/Coltrane Five Spot (13:39), Monk tentet Lincoln Center (12:51). Left out: Monterey 1963 and Mainz 1967 (not found), Hersch (undated).
- 626 I May Be Wrong (2): High Hatters (3:03, first), Fitzgerald/Pass (5:05). Left out: Nichols, Krupa and Ray Charles (not found, two searches); Parker live 1951 (13:11; date only from an unopened snippet).
- 627 Barbados (6): Parker (Savoy master takes, 2:28, first), Parker Royal Roost 1949-02-12 (The Bird Returns, 3:53), Newborn (4:01), Montgomery Brothers (2:32), Flanagan Montreux 1977 (jazzdisco), Flanagan/Burrell (6:11). Left out: Royal Roost 1949-02-05 and Waldorf 1949-03-05 (not found).
- 628 Killer Joe (6): Jazztet (Meet the Jazztet, 4:58, first), Quincy Jones (5:11), Earland (live, 14:31), Golson 1977 (The New Killer Joe, 5:40, dateIsRelease), Golson 1996 (7:54), Golson 2004 (6:53). Left out: Blakey/Kawaguchi 1981, Voices All 1982, McDuff 1993 (not found).
- 629 Azure (7): Ellington 1937 (3:11, not marked first: two 1937 sessions), Taylor (7:29), Fitzgerald Song Book (2:24), Ella at Duke's Place (6:49), 70th Birthday Concert (4:57), Pass (7:17), Bennett (3:56). Left out: Earl Grant (date unconfirmed), Cote d'Azur 1966 (not found).
- 630 On a Slow Boat to China (7): Kyser (3:16, first), Martin (3:04), Goodman (3:06), Rollins (2:39), Pell (3:23), Clooney/Crosby (2:40), Peterson/Terry (4:21). Left out: Hibbler (not found), Charlap (no citable source for the date), Parker Birdland (not on Spotify).
- 631 Some Other Spring (5): Holiday 1939 (Ken Burns Jazz, 3:00, first; matched by length, the Verve remakes run 3:35), Carter (3:50), Raney (5:05), Krog/Gordon (5:05), Bennett (4:37). Left out: Wilson/Holiday 1939-09-12 (no source page found that states the date and Holiday's vocal), Kamuca (not found).
- 632 Can't We Be Friends (8): Nichols (3:02, first), Crosby (3:02), Ventura (2:40), Georgians (3:12), Sinatra (2:48), Ammons (12:51), Ella and Louis (3:47), Pass/Rowles (4:19). Left out: Ballew, Bowlly (not found), Tatum and O'Day (undated).
- 633 Nardis (6): Adderley take 5 (5:30, first), Evans Explorations (5:49), Russell (4:40), Evans Montreux 1968 (8:23), Evans Hilversum 1968 (8:45), Terrasson (5:45). Left out: Copenhagen 1969, Ljubljana 1972, Paris 1979, Vanguard 1980, Keystone 1980 (not found in two searches), Hank Jones (undated).
- 634 Please Don't Talk About Me (5): Waters (3:16, first), Dean Martin (2:24), Allison (1:31), Sinatra (2:57), Stitt (4:31). Left out: the Billie Holiday broadcasts, Fitzgerald/Basie 1979 (no page stating the date).
- 635 Wonder Why (4): Gillespie (3:51), Garland/Davis (4:27), Jazztet (5:54), Vaughan (4:21). Left out: Damone 1951 (not on Spotify), Hamilton 2004 (no citable source), Evans (undated).
- 636 I'm Thru with Love (8): Crosby (3:07), Elman (3:20), Vaughan 1947 (2:52), Baker (2:36), McRae (4:10), Ella (3:46), Bennett (3:17), Jarrett (2:57). Left out: Morse (first, not found in two searches) and Busse (not found).
- 637 Ruby (4): Hawkins (2:24), Charles (3:54, compilation), Farmer (4:37), Wonder (6:47, dateIsRelease). Left out: Young (the Spotify tracks are film-score compilations, not tied to the Decca single), Hayman, Baxter, James (no session dates).
- 638 Night Train (5): Forrest (2:59, first), Brown at the Apollo (3:26), Peterson (4:50), Ferguson (9:07), McBride (3:38). Left out: Brown's 1961 studio version (dates conflict).
- 639 Say It Isn't So (9): Vallee (3:39, first, compilation), Olsen (3:09), Holiday 1955 (Stay with Me, 3:03), Holiday 1957 (All or Nothing at All, 3:18), London (2:02), Washington (2:40), Kenton (2:36), Franklin (3:11), Kent (4:41). Left out: Nelson (date unverified).
- 640 You're Blase (9): Hale (3:11), Hylton, Duchin (3:10, first; compilation Sometimes, moderately confident), Lee (2:48), Getz (4:13), Armstrong (5:00), Ella/DeVol (3:58), Ella/Pass (3:23), Vaughan (5:05). Left out: Bullock (not found).

Verify flags needing KNOWN_OK (spelling "Through" for "Thru"): im-thru-with-love--elman-1939, --vaughan-1947, --jarrett-1998.

## Doubts pass (Nov 2026)

- **#622 Nancy:** issue confirmed: Columbia 36868 ("Nancy" / "Cradle Song"), 1945 per Wikipedia's image caption. Session day still unsettled (July 8, December 1 and December 3, 1944 appear in databases; MusicBrainz and MusicFactsDB, crowd-edited). Year kept.
- **#636 I'm Thru with Love: first recording changed** to Henry Busse and His Orchestra (Richard Barry), Victor BRC-68896, 1931-04-14, Victor 22677 (DAHR snippets; Wikipedia and SecondHandSongs call it the first). Lee Morse (Columbia W151586, 1931-06-03, Columbia 2474-D) is two months later, its issue confirmed. Queries 636-90 and 636-91.
- **#640 You're Blase:** the Duchin side (W152231, 1932-07-01, Columbia 2677-D) is solid, but the Spotify track on the compilation Sometimes is a weak match. Query 640-90 looks for a better release. Binnie Hale and Hylton dates still not found; open.
- **Search results (Nov 24):** 636-90 (Busse) and 636-91 (Morse) found nothing relevant, so neither is on Spotify. 640-90 (Duchin, alternative release) returned no tracks at all, so the weak Duchin match on the compilation Sometimes stays, as moderately confident (title, artist and 3:10 length fit the 78 side).
