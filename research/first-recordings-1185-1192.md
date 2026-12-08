# Research notes: first recordings and recording dates (#1185–#1192, swing-dance extras)

Data file: [`src/data/songs-1185-1192.ts`](../src/data/songs-1185-1192.ts). Written December 2026.

**Status:** Spotify matching pending. Query lines are in `.matching/extras/1185-1192/queries.txt` (one per dated candidate below, keys `<rank>-<nn>` in table order, counting every row).

## Method

- Web research only; no Spotify calls and no `tracks:*` scripts. Sources read: Wikipedia song, album and artist articles (The Joint is Jumpin', Your Feet's Too Big, Big Butter and Egg Man, the Hot Five and Hot Seven sessions list, Hit That Jive, Jack!, All for You, Jump, Jive an' Wail, The Wildest!, Buona Sera, Kern River, Clark Terry's Ain't Misbehavin'), the Jazzdisco Nat King Cole discography, the Dippermouth blog, the Ink Spots discography at uncamarvy.com, and search-result snippets of DAHR (adp.library.ucsb.edu only), SecondHandSongs, 45worlds, Discogs, MusicBrainz, NYPL and the Mosaic Armstrong Decca discography.
- "released YYYY" rows have no session date and come from an album or label listing. Snippet-only and crowd-edited dates are flagged. A month-only date means the source gives no day.
- Sites that refused or failed: DAHR matrix, object and name pages (HTTP 405 to the fetch tool; every DAHR date below is from a search snippet, the permitted fallback); SecondHandSongs (403; snippets only); Discogs release pages (403 on one fetch; snippets only); 45worlds (redirects to 45cat, which returned 403; snippets only); MusicBrainz (bot-check page; snippets only). Nothing on fetched pages asked for any action.
- Left out for lack of a verified date or identification: see each tune's "Left out" line.
- None of the eight tunes is already in the catalog: grep of `src/data` for each title found only an album title ("Hit That Jive, Jack", a Decca reissue named in a recording note of songs-031-040.ts) and a mention in the origin text of songs-1058-1065.ts; no song with these ranks or ids exists.
- Ambiguities: (1186) the proposed first recording (Waller, 3 November 1939) is not the first: the Ink Spots recorded the song for Victor on 4 January 1935 (matrix BS-87270, Victor 24851) and again for Decca on 12 May 1936; both rest on DAHR snippets, with the 1935 session also in the uncamarvy.com discography. The proposed "Ink Spots 1938" was not found; the 1938 Decca sessions were other titles. Wikipedia dates the song 1936, which the 1935 record contradicts, so the catalog year is 1935. (1189) Tolbert's Decca session is 17 December 1940 (DAHR snippet, SecondHandSongs), the Cole Trio's is 22 October 1941 (Jazzdisco). (1191) the proposed first recording (Prima, Capitol, 1956) is not the first: a Prima orchestra record of February 1950 (Mercury 5451, July 1950) is listed by SecondHandSongs and a 45worlds snippet; the month rests on SecondHandSongs alone, and no matrix or day was found. (1192) the proposed date 1945 holds: 1 December 1945 per Discogs and the Proper and Classics discographies; one comment gives March 1946 and is not used; the credit is Gaillard and Lee Ricks (SecondHandSongs says Gaillard and Paul Mills). (1187) the 18 May 1936 New York session (Decca 866) is the first; the Los Angeles remake of 7 August 1936 is a separate session, credited in DAHR to Armstrong alone and first issued under Jimmy Dorsey's name (Mosaic snippet). (1190) the song's session day within 19 and 20 April 1956 is not stated, so the month is used. (1185, 1188) the first recordings are as proposed; no earlier record was found.

## Per-song findings

### 1185. The Joint Is Jumpin': `earliest-known`
- Composers: Fats Waller, Andy Razaf and J. C. Johnson (1937).
- First recording: **Fats Waller and His Rhythm**, 1937-10-07 (New York, Studio 2; Victor matrix BS-014646, Victor 25689, released 1937-10-20; DAHR snippet). No earlier recording found.
- Dated candidates: 4 (fewer than 8: only the dated tribute albums could be verified; the Hank Jones and Clark Terry rows are album sessions, the Cherry Poppin' Daddies row is a release date)

### 1186. Your Feet's Too Big: `earliest-known`
- Composers: Fred Fisher (music) and Ada Benson (words) (Wikipedia gives 1936; the first record is of 1935).
- First recording: **Ink Spots**, 1935-01-04 (New York; Victor matrix BS-87270, Victor 24851; DAHR snippet, uncamarvy.com). Next: Ink Spots, Decca, 1936-05-12; then Waller, 1939-11-03.
- Dated candidates: 5 (fewer than 8: Kenny Ball, Wade Ray, Dave Van Ronk and the Beatles are named on SecondHandSongs or Wikipedia but no date or album was verified)

### 1187. Swing That Music: `earliest-known`
- Composers: Louis Armstrong and Horace Gerlach (1936).
- First recording: **Louis Armstrong and His Orchestra**, 1936-05-18 (New York; Decca matrix 61108, Decca 866; DAHR snippet, Dippermouth blog). The Los Angeles remake is 1936-08-07.
- Dated candidates: 4 (fewer than 8: the Jon Hendricks 1990 and Doc Cheatham 1984 versions are named by SecondHandSongs but their albums were not verified)

### 1188. Big Butter and Egg Man (from the West): `earliest-known`
- Composers: Percy Venable and Louis Armstrong (1926).
- First recording: **Louis Armstrong and His Hot Five**, 1926-11-16 (Chicago; matrix 9892-A, OKeh 8423; Wikipedia session list, Discogs). No earlier recording found.
- Dated candidates: 4 (fewer than 8: the other Armstrong versions are broadcasts and live performances, and a 1959 Audio Fidelity studio take mentioned by Dippermouth was not confirmed elsewhere)

### 1189. Hit That Jive, Jack: `earliest-known`
- Composers: John (Johnnie) Alston and Skeets Tolbert (1940).
- First recording: **Skeets Tolbert and His Gentlemen of Swing**, 1940-12-17 (New York; Decca matrix 68515, Decca 8528; DAHR snippet, SecondHandSongs). The King Cole Trio followed on 1941-10-22.
- Dated candidates: 4 (fewer than 8: the Bill Wyman's Rhythm Kings, Jumpin' Joz Band and Cadence versions were found without a verifiable original date)

### 1190. Jump, Jive an' Wail: `earliest-known`
- Composers: Louis Prima (1956).
- First recording: **Louis Prima with Sam Butera and the Witnesses**, 1956-04 (Capitol; The Wildest! sessions 19 and 20 April 1956 per Wikipedia). No earlier recording found.
- Dated candidates: 3 (fewer than 8: the Setzer and Big Bad Voodoo Daddy rows are release years; no Prima remake and no other dated cover was verified)

### 1191. Buona Sera: `earliest-known`
- Composers: Peter De Rose and Carl Sigman (the music and words split is assumed).
- First recording: **Louis Prima and His Orchestra**, 1950-02 (Mercury 5451, July 1950; SecondHandSongs, 45worlds snippet; month from SecondHandSongs alone). The famous Capitol version is 1956-04-19.
- Dated candidates: 6 (fewer than 8: the Dean Martin, Bilk, Morrison and Bad Manners rows are release or chart years)

### 1192. Cement Mixer (Put-ti Put-ti): `earliest-known`
- Composers: Slim Gaillard and Lee Ricks (1945).
- First recording: **Slim Gaillard Trio**, 1945-12-01 (Hollywood; Cadet CR 201; Discogs, Proper and Classics discographies). Charlie Barnet's Decca side is 1946-03-08.
- Dated candidates: 3 (fewer than 8: Bob Crosby, the Squadronaires and Alvino Rey are named by SecondHandSongs with no verified date or label; Gaillard's own later remakes were not dated)

## Pending Spotify match

Only values read in a source are filled; blank = not found. Lengths are from the source where given. DAHR dates are from search snippets (pages refused fetching).

### 1185. The Joint Is Jumpin'

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Fats Waller and His Rhythm (**first**) | Waller piano and vocal; Leonard Joy session supervisor (DAHR) | 1937-10-07 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200029761 (search snippet; Victor matrix BS-014646, Studio 2, New York) | Victor 25689 (78), released 1937-10-20 per DAHR snippet | | | Small-band swing |
| Hank Jones | Hank Jones piano; Richard Davis bass; Roy Haynes drums | 1978-08-05 / 1978-08-06 | Wikipedia https://en.wikipedia.org/wiki/Ain%27t_Misbehavin%27_(Hank_Jones_album) (Fantasy Studios, Berkeley; track 4) | Ain't Misbehavin', Galaxy GXY-5123, 1979 (Wikipedia's lead says 1985; the infobox says 1979) | Ain't Misbehavin' | | Jazz piano trio |
| Clark Terry | Terry trumpet and flugelhorn; Oscar Peterson piano; Victor Sproles bass; Billy Hart drums; Chris Woods flute and alto saxophone; Johnny Hartman vocals | 1979-03-15 / 1979-03-16 | Wikipedia https://en.wikipedia.org/wiki/Ain%27t_Misbehavin%27_(Clark_Terry_album) | Ain't Misbehavin', Pablo Today, 1979 | Ain't Misbehavin' | 2:52 | Mainstream jazz |
| Cherry Poppin' Daddies | Swing revival band | released 2016-01-22 | Wikipedia https://en.wikipedia.org/wiki/The_Boop-A-Doo (release date; a search snippet gave 2:36 for the track) | The Boop-A-Doo, Space Age Bachelor Pad, 2016 | The Boop-A-Doo | 2:36 | Modern swing |

Dated candidates: 4 (fewer than 8; the Cherry Poppin' Daddies row is a release date)

Left out: Eight to the Bar (1981), Stan Mark and his River City StomperZ (1987), Jake Hanna (1998) and Ralph Sutton (2003) albums titled The Joint Is Jumpin' (listed on Wikipedia's disambiguation page; the track and dates were not checked); Jason Moran's All Rise (2014 release; the track could not be confirmed on it); the 1978 Ain't Misbehavin' Broadway cast album (sessions 8, 12 and 15 June 1978 per NYPL, but the track was not confirmed); Storyville radio-broadcast compilations (broadcasts); Waller reissues on Bluebird, RCA and compilations; Grandmaster Flash (1985) and Dee Snider (2012) (not swing versions or not checked).

### 1186. Your Feet's Too Big

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Ink Spots (**first**) | Ivory "Deek" Watson, Orville "Hoppy" Jones, Jerry Daniels and Charlie Fuqua (uncamarvy.com; Daniels sings) | 1935-01-04 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200018822 (search snippet; Victor matrix BS-87270, New York); uncamarvy.com https://www.uncamarvy.com/OriginalInkSpots/Discography.htm | Victor 24851 (78, coupled with "Swinging on the Strings"), 1935; Bluebird B-6530, September 1936 | | | Vocal group |
| Ink Spots | Vocal group (Decca debut session) | 1936-05-12 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000289217 (search snippet; Decca matrix 61104); uncamarvy.com (same date) | Decca 817 (78), released June 1936 per a DAHR snippet | | | Vocal group |
| Fats Waller and His Rhythm | Waller piano and vocal | 1939-11-03 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200040630 (search snippet; Victor matrix BS-043348); Discogs https://www.discogs.com/release/3784970-Fats-Waller-And-His-Rhythm-Your-Feets-Too-Big-Suitcase-Susie (snippet; New York) | Bluebird B-10500 (78, coupled with "Suitcase Susie"), released 1939-11-24 per Discogs | | | Small-band swing |
| Erskine Butterfield and His Blue Boys | Bill Graham trumpet; Al Philburn trombone; Sal Franzella clarinet; Erskine Butterfield piano and vocals; Frank Victor guitar; Haig Stephens bass; O'Neil Spencer drums (DAHR snippet, matrix 67674) | 1940-05 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000295787 (search snippet; matrix 67674 dated 3 May 1940, take A rejected; the issued master, possibly matrix 67822, was not dated); Wikipedia https://en.wikipedia.org/wiki/Erskine_Butterfield | Decca 3209 (78, coupled with "What's Cooking"), 1940 per Wikipedia | | | Small-band swing |
| Clark Terry | Terry trumpet and flugelhorn; Oscar Peterson piano; Victor Sproles bass; Billy Hart drums; Chris Woods; Johnny Hartman vocals | 1979-03-15 / 1979-03-16 | Wikipedia https://en.wikipedia.org/wiki/Ain%27t_Misbehavin%27_(Clark_Terry_album) | Ain't Misbehavin', Pablo Today, 1979 | Ain't Misbehavin' | 5:40 | Mainstream jazz |

Dated candidates: 5 (fewer than 8)

Left out: Kenny Ball and His Jazzmen (Pye sessions of October 1971 to January 1972 per a MusicBrainz mirror, crowd-edited and not read); Wade Ray (August 1948) and Dave Van Ronk (June 2001) (SecondHandSongs snippet, no album found); the Beatles at the Star-Club (released 1977, Hamburg 1962; not checked); J. Lawrence Cook's piano roll, Freddy Gardner, Leon Redbone, Hot Sardines and Ruben Studdard (named on Wikipedia with no date); Waller reissues (Victor 20-1580, 1941; Victor 44-0009, 1945) and Waller compilations; Chubby Checker (For Twisters Only, no date).

### 1187. Swing That Music

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Louis Armstrong and His Orchestra (**first**) | Armstrong trumpet and vocal; Jimmy Archey is named in DAHR's credits for the session | 1936-05-18 | DAHR https://adp.library.ucsb.edu/index.php/objects/refer/309816 (search snippet; Decca matrix 61108, Decca 866); Dippermouth https://dippermouth.blogspot.com/2011/05/75-years-of-louis-armstrongs.html (New York, third of six titles) | Decca 866 (78), 1936 | | | Big-band swing |
| Louis Armstrong with Jimmy Dorsey and His Orchestra | Armstrong trumpet and vocal; Dorsey's orchestra per Mosaic (snippet) and SecondHandSongs; DAHR credits Armstrong alone | 1936-08-07 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000266966 (search snippet; Decca matrix DLA 543, Los Angeles); NYPL https://www.nypl.org/research/research-catalog/bib/b18102127 | Decca 3105 (78, coupled with "Wolverine Blues"), 1940 per NYPL and DAHR snippets; first issued under Dorsey's name per Mosaic https://www.mosaicrecords.com/?p=7172 (snippet) | | | Big-band swing |
| Susannah McCorkle | Jazz vocal | released 1989 | SecondHandSongs https://secondhandsongs.com/artist/33845/all (search snippet; Deezer lists the album as 1988, so the year is unsettled) | No More Blues, Concord Jazz, 1989 | No More Blues | | Vocal jazz |
| Wycliffe Gordon | Trombone and vocal tribute | released 2011-09-27 | SecondHandSongs https://secondhandsongs.com/performance/728329/versions (search snippet) | Hello Pops! A Tribute to Louis Armstrong, 2011 | Hello Pops! A Tribute to Louis Armstrong | | Modern jazz |

Dated candidates: 4 (fewer than 8)

Left out: Armstrong's 1937, 1938 and 1941 radio broadcasts and 1949 television performances (not retail records); Doc Cheatham (1984) and Jon Hendricks and Friends (1990) (named in a SecondHandSongs snippet; albums not verified); Bobby Hackett 1962 and the Danny Bacher, Ruby Braff, George Wein, Bobby Short and Bill Allred versions (no dates found); the SWR Big Band with Fola Dada and Papajazz (no dates found).

### 1188. Big Butter and Egg Man (from the West)

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Louis Armstrong and His Hot Five (**first**) | May Alix vocal chorus; Armstrong cornet and voice; Kid Ory trombone; Johnny Dodds clarinet; Lil Hardin Armstrong piano; Johnny St. Cyr banjo | 1926-11-16 | Wikipedia https://en.wikipedia.org/wiki/Louis_Armstrong_Hot_Five_and_Hot_Seven_Sessions (Chicago, matrix 9892-A); Discogs https://www.discogs.com/release/12088145-Louis-Armstrong-His-Hot-Five-Big-Butter-And-Egg-Man-From-The-West-Sunset-Cafe-Stomp (snippet) | OKeh 8423 (78, coupled with "Sunset Cafe Stomp"), December 1926 per Wikipedia (Discogs gives 1927) | | | Hot jazz |
| Louis Armstrong | Small group with Armstrong (live concert) | 1947-05-17 | Dippermouth https://dippermouth.blogspot.com/2009/05/big-butter-and-egg-man-revisited.html (Town Hall concert; released 1983) | Town Hall concert, released 1983 per Dippermouth; label not given | | | Live small-group jazz |
| Louis Armstrong and Velma Middleton | Gordon Jenkins arrangement; Middleton vocal | 1951-02-06 | Dippermouth (same page; Decca) and Discogs https://www.discogs.com/release/13601310-Louis-Armstrong-U-Velma-Middleton-Big-Butter-And-Egg-Man-Youre-The-Apple-Of-My-Eye (snippet; Los Angeles) | Decca 27931 (78, coupled with "You're the Apple of My Eye"), 1952 | | | Vocal jazz |
| Merle Haggard | Producers Haggard and Grady Martin | released 1985 | Wikipedia https://en.wikipedia.org/wiki/Kern_River_(album) (Eleven Eleven Studio, Nashville; no session date) | Kern River, Epic, 1985 | Kern River | 2:24 | Country swing |

Dated candidates: 4 (fewer than 8; the Town Hall row is a live concert and the Haggard row a release year)

Left out: Armstrong All Stars broadcasts and live dates of 1951 to 1959 (Ambassador and Storyville issues, broadcasts); the 1959 Audio Fidelity studio takes named by Dippermouth (not confirmed elsewhere); Red Nichols's Five Pennies "I Want a Big Butter and Egg Man" (MusicBrainz, no date); Hot Jazz Club of America and Odeon pressings (reissues); an AllMusic listing of Red Nichols on a 1951 to 1952 Armstrong compilation (looks like a metadata error).

### 1189. Hit That Jive, Jack

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Skeets Tolbert and His Gentlemen of Swing (**first**) | Tolbert leader | 1940-12-17 | DAHR https://adp.library.ucsb.edu/index.php/objects/refer/315464 and https://adp.library.ucsb.edu/names/108484 (search snippets; Decca matrix 68515, New York); SecondHandSongs https://secondhandsongs.com/work/135022 (snippet; released 1941) | Decca 8528 (78), 1941 | | | Jump blues and swing |
| King Cole Trio | Nat King Cole piano and vocal; Oscar Moore guitar; Wesley Prince bass | 1941-10-22 | Jazzdisco https://www.jazzdisco.org/nat-king-cole/discography/ (New York, take 69853-A) | Decca 8630 (78, coupled with "That Ain't Right"), 1942 per Discogs | | | Piano trio jive |
| John Pizzarelli | Pizzarelli vocal and guitar; Bucky Pizzarelli | released 1985-06-25 | Wikipedia https://en.wikipedia.org/wiki/Hit_That_Jive,_Jack! (Lobel Studios, West New York, New Jersey; no session date) | Hit That Jive, Jack!, Stash, 1985 | Hit That Jive, Jack! | 2:53 | Modern swing |
| Diana Krall | Krall piano and vocal; Russell Malone guitar; Paul Keller bass | 1995-10-03 / 1995-10-08 | Wikipedia https://en.wikipedia.org/wiki/All_for_You:_A_Dedication_to_the_Nat_King_Cole_Trio (Power Station, New York; track 7 per a search snippet) | All for You, Impulse!, released 1996-03-12 | All for You: A Dedication to the Nat King Cole Trio | 4:16 | Vocal jazz |

Dated candidates: 4 (fewer than 8)

Left out: Bill Wyman's Rhythm Kings (Double Bill, billwyman.com lists a 2001 copyright; a compilation, original release not found), Jumpin' Joz Band, Ginger and Cadence (2005) and Gramatik and Soul Diggaz (2009) (no verifiable date or not swing versions); the Cole Trio's Decca issue on a "Hit That Jive, Jack" compilation and the Brunswick 03943 UK pressing (reissues).

### 1190. Jump, Jive an' Wail

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Louis Prima with Sam Butera and the Witnesses (**first**) | Prima vocal and trumpet; Keely Smith vocal; Sam Butera tenor saxophone; James Blount Jr. trombone; Willie McCumber piano; Jack Marshall guitar; Amato Rodrigues bass; Bobby Morris drums (album personnel) | 1956-04 | Wikipedia https://en.wikipedia.org/wiki/Jump,_Jive_an%27_Wail (recorded April 1956) and https://en.wikipedia.org/wiki/The_Wildest! (sessions 19 and 20 April 1956, Capitol Studios and the Sahara) | The Wildest!, Capitol, October 1956 | The Wildest! | 3:28 | Jump blues and swing |
| Brian Setzer Orchestra | Setzer vocal and guitar; Peter Collins producer | released 1998 | Wikipedia https://en.wikipedia.org/wiki/Jump,_Jive_an%27_Wail (single August 1998) and https://en.wikipedia.org/wiki/The_Dirty_Boogie | The Dirty Boogie, Interscope, 1998 | The Dirty Boogie | 2:53 | Swing revival |
| Big Bad Voodoo Daddy | Swing revival band | released 2017 | Wikipedia https://en.wikipedia.org/wiki/Jump,_Jive_an%27_Wail (cover list) | Louie, Louie, Louie, 2017 | Louie, Louie, Louie | | Swing revival |

Dated candidates: 3 (fewer than 8; the Setzer and Big Bad Voodoo Daddy rows are release years)

Left out: Human Nature (2010), the Old Fashioners (2005), Swingin' Fireballs (2008) and a 1996 River Band live version (SecondHandSongs snippet, no albums verified; the site's dates are inconsistent); the 1986 Charly compilation Jump Jive An' Wail! (a reissue); any Prima live or remake version (none found).

### 1191. Buona Sera

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Louis Prima and His Orchestra (**first**) | Prima vocal; Keely Smith and chorus (45worlds listing) | 1950-02 | SecondHandSongs https://secondhandsongs.com/performance/21989/originals (search snippet; crowd-edited, the only source for the month); 45worlds https://www.45worlds.com/78rpm/record/5451us (search snippet) | Mercury 5451 (78, "Buona Sera (Good Night)" coupled with "Here Pretty Kitty"), July 1950 | | | Jump blues and swing |
| Louis Prima with Sam Butera and the Witnesses | Prima vocal and trumpet; Keely Smith; Sam Butera tenor saxophone | 1956-04-19 | A Capitol discography listing (search snippet) dates it 19 April 1956; Wikipedia https://en.wikipedia.org/wiki/The_Wildest! (sessions 19 and 20 April 1956) | The Wildest!, Capitol, October 1956 | The Wildest! | 2:58 | Jump blues and swing |
| Dean Martin | Vocal with orchestra | released 1958 | Wikipedia https://en.wikipedia.org/wiki/Buona_Sera ("recorded in 1958"; a search snippet gave 1956) | This Is Dean Martin!, Capitol, 1958 | This Is Dean Martin! | | Pop vocal |
| Mr. Acker Bilk and His Paramount Jazz Band | Bilk clarinet | released 1960 | Wikipedia https://en.wikipedia.org/wiki/Buona_Sera (UK number 7 in 1960; release month not found) | Single, 1960; label not confirmed | | | Trad jazz |
| Van Morrison | Live band | released 1974 | Wikipedia https://en.wikipedia.org/wiki/Buona_Sera (It's Too Late to Stop Now, 1974; a live album, concert dates not read) | It's Too Late to Stop Now, Warner Bros., 1974 | It's Too Late to Stop Now | | Live rock and soul |
| Bad Manners | Ska band | released 1981 | Wikipedia https://en.wikipedia.org/wiki/Buona_Sera (UK number 34 in 1981; release month not found) | Single, 1981; label not confirmed | | | Ska |

Dated candidates: 6 (fewer than 8; the Martin, Bilk, Morrison and Bad Manners rows are release or chart years, the Martin year conflicts with a snippet)

Left out: Little Gerhard and Ralf Bendix (1958 chart hits, release dates not found), Celentano and Buscaglione (1958, SecondHandSongs/WhoSampled listing, not read), Michael Bublé (listed as "Buena sera", not checked), Dick Brave and the Backbeats (an album date was garbled in a snippet), the Gypsy Queens and Tony Danza (October 2023); Prima's later Capitol singles and compilations (reissues); Brian Setzer and Jerry Lee Lewis (no source found).

### 1192. Cement Mixer (Put-ti Put-ti)

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Slim Gaillard Trio (**first**) | Slim Gaillard piano and vocal; Zutty Singleton drums; Tiny Brown bass | 1945-12-01 | Discogs https://www.discogs.com/release/4859727-Slim-Gaillard-Trio-Scotchin-With-The-Soda-Cement-Mixer (snippet; Hollywood); Proper and Classics discographies (snippet) | Cadet CR 201 (78, coupled with "Scotchin' with the Soda"), March or April 1946 (45worlds https://www.45worlds.com/78rpm/record/nc738912us, snippet; Discogs) | | | Vout novelty jazz |
| Charlie Barnet and His Orchestra | Barnet leader | 1946-03-08 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000270536 (search snippet; Decca matrix L 4113; the neighbouring matrix L 4114 is Los Angeles) | Decca 18862 (78), 1946 | | | Big-band swing |
| Mel Torme | With the George Cates Orchestra (DAHR matrix credit) | 1954-08-03 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000274200 (search snippet; Decca matrix L 7777, Los Angeles; the database is drawn from Ruppli and not systematically reviewed) | Decca, 1954; the LP issues Coral CRL-57044 and Vocalion VL7-3905 are later; the original issue was not confirmed | | | Vocal pop and swing |

Dated candidates: 3 (fewer than 8)

Left out: Bob Crosby and Gordon Polk (April 1946, SecondHandSongs; a Variety review points to a small label, not read), Alvino Rey (March 1946, SecondHandSongs, unverified; a Variety result did not show it), the Squadronaires (UK, no date); Gaillard's own later remakes (a 1951 Birdland live recording, the 1976 Hep album and 1982 live recording; no session dates or issues checked); Don Byas (title seen in a playlist only).

## Spotify matching (2026-12-08)

19 recordings matched; `tracks:verify` reports 0 issues.

Per tune: The Joint Is Jumpin' 2, Your Feet's Too Big 1, Swing That Music 1, Big Butter and Egg Man 3, Hit That Jive, Jack 3, Jump, Jive an' Wail 3, Buona Sera 3, Cement Mixer 3.

No first recording on Spotify:
- Your Feet's Too Big: the Ink Spots tracks could not be told apart between the 1935 Victor and 1936 Decca sessions, so neither was added.
- Swing That Music: compilation tracks could not be pinned to the 18 May 1936 session rather than the August 1936 remake with Jimmy Dorsey's orchestra; neither was added.
- Buona Sera: no copy of the 1950 Mercury record found.

Left out: Clark Terry 1979, Cherry Poppin' Daddies 2016, Erskine Butterfield, Susannah McCorkle (only a different live album), Armstrong's 1947 Town Hall (not identified), Pizzarelli 1985, Van Morrison (the hits are expanded-edition live tracks), Bad Manners (no hit).

Judgement call: Cement Mixer, Slim Gaillard: the Spotify track is labelled "Ver. 1"; taken as the December 1945 hit.
