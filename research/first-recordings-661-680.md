# Research notes: first recordings and recording dates (#661–#680, LIGHT tier)

Notes for [`src/data/songs-661-680.ts`](../src/data/songs-661-680.ts). Written in November 2026.

**Status:** Spotify matching was done on 2026-11-19 (see [Spotify matching](#spotify-matching)). The candidates
that were not matched stay listed under [Pending Spotify match](#pending-spotify-match).

## Method

- JazzStandards.com stub pages (local page text): credits and the "Listen and Compare" samples. They give no
  dates, so sample rows list album only.
- ClassicJazzStandards.com has no page for any tune in this batch.
- Wikipedia song and album articles supplied first recordings, session dates and facts. Where Wikipedia had
  only a disambiguation page (Prisoner of Love, Dancing on the Ceiling, When a Woman Loves a Man, It's a Blue
  World, You Leave Me Breathless, Tickle Toe, Little White Lies), I used the specific song article or
  searches of UCSB DAHR and discographies; those dates come from search snippets and are flagged.
- `documented` only when a source says "first"; otherwise `earliest-known`. No tune here has `null`.
- Earlier versions were looked for in the same sources only; nothing deeper was checked. Key personnel is left
  blank except where noted, because no personnel list was read.

- Extended research (November 2026): per-tune searches for dated versions (target 8 to 12 per tune). Sources actually
  read or seen in search results: Wikipedia song and album articles (In the Wee Small Hours, Lady in Satin, Chet Baker
  Sings, The Intimate Miss Christy, The Look of Love, Nice 'n' Easy, Tender Moving Swinging Aretha, Rockin' Chair,
  Jazz in 3/4 Time, I'll Take Romance, Sassy Swings the Tivoli, Annie Ross Sings a Song with Mulligan, That's Him!,
  Ella Sings the Johnny Mercer Song Book, Point of No Return, It's a Blue World (Garland), Tormé, Playboys and others);
  jazzdisco.org (Oscar Peterson discography, Blue Note 1945-1950, Fantasy, Savoy 78s); Michael Minn's Sarah Vaughan
  discography; sammydavisjr.info; Phil Schaap's essay on Tickle Toe; bunnyberiganmrtrumpet.com; dippermouth blog;
  musicfactsdb; Radio Swiss Jazz; Chiaroscuro and Syncopated Times catalog pages; and UCSB DAHR through search-result
  snippets only. DAHR matrix pages answered 403 on every direct fetch (and the adpprod mirrors did not resolve), so all
  DAHR dates are marked "snippet". jazzjournal.co.uk answered 429 once and was not retried. No page tried to give
  instructions. Wikipedia titles that 404ed when guessed (Ella Rodgers and Hart, Chet Baker It Could Happen to You,
  Mel Tormé Comin' Home Baby) were found through search or left as search-result sourced. Changes proposed to first
  recordings: 664 (Jolson date 1928-08-20), 666 (Vincent Lopez OKeh, Oct/Nov 1923), 667 (Whiteman 1926-09-03, not 1927),
  669 (New Orleans Rhythm Kings, 1923-03-13), 675 (Himber 1934-03-19; song is from 1934).

## Per-song findings

### 661. I Get Along Without You Very Well — `earliest-known`
- **First/earliest:** Charlie Barnet and His Orchestra, **1939-01-20**.
- Wikipedia lists Charlie Barnet (Bluebird 10119A) and Larry Clinton (Victor 26151A) as recording it on the same day, January 20, 1939; Red Norvo and Dick Todd followed on February 8, 1939. No source calls any of them the first, and I did not check further for earlier versions.

### 662. Easter Parade — `earliest-known`
- **First/earliest:** Sam Ash (as “Smile and Show Your Dimple”), **1918**.
- The melody was first issued as Berlin’s 1917 song “Smile and Show Your Dimple”, which Wikipedia says Sam Ash recorded in 1918 (session date not given). The Easter lyric version’s earliest dated record found is Leo Reisman with Clifton Webb, 1933 (date not given). Other early versions were not checked.

### 663. Try a Little Tenderness — `documented`
- **First/earliest:** Ray Noble and His Orchestra (Val Rosing, vocal), **1932-12-08**.
- Wikipedia states the Ray Noble Orchestra recording with Val Rosing on December 8, 1932 was the first recording of the song.

### 664. Sonny Boy — `earliest-known`
- **First/earliest:** Al Jolson, **1928**.
- Wikipedia says Jolson recorded it for The Singing Fool in 1928 and that record sold a million copies; no session date is given and I did not check for earlier recordings.
- **Extended research:** DAHR snippet dates Jolson's Brunswick master (LAE250) to 1928-08-20; see the Pending table. Catalog year-only value can be refined.

### 665. The Lady’s in Love with You — `earliest-known`
- **First/earliest:** Gene Krupa and His Orchestra, **1939-02-26**.
- Wikipedia lists Krupa (Brunswick 8340) first among the 1939 recordings, February 26, 1939, ahead of Benny Goodman (April 7) and Bob Hope and Shirley Ross (June 16). It does not call Krupa the first. The film premiere is not counted.

### 666. Linger Awhile — `earliest-known`
- **First/earliest:** Paul Whiteman and His Orchestra, **1923-11-22**.
- UCSB DAHR lists Whiteman’s Victor session of November 22, 1923 (matrix B-28978, Victor 19211), seen through a search snippet only. One site (allsolos.com) says Bailey’s Lucky Seven recorded it first in 1924, which would be later. Not confirmed that no earlier version exists.
- **Extended research (possible change):** DAHR snippets list earlier 1923 versions: Vincent Lopez's Hotel Pennsylvania Orchestra on OKeh (Oct 1923 or 1923-11-01), Bailey's Lucky Seven 1923-11-10, Gene Rodemich 1923-11-19, all before Whiteman's 1923-11-22. Details in the Pending table.

### 667. In a Little Spanish Town — `earliest-known`
- **First/earliest:** Paul Whiteman and His Orchestra (Jack Fulton, vocal), **1927**.
- Wikipedia names Whiteman’s 1927 record as a hit that topped the US charts for eight weeks; it gives no session date and does not name an earlier recording. Not checked further.
- **Extended research (correction):** Whiteman's Victor session (BVE-36067) is dated 1926-09-03 by DAHR (snippet) and 45worlds, not 1927.

### 668. Humoresque — `earliest-known`
- **First/earliest:** Mischa Elman and Fritz Kreisler (separate Victor records), **1910**.
- Wikipedia says both violinists recorded their own violin-and-piano arrangements for Victor in 1910 (Victor 74163 and 74180). These are classical arrangements, not jazz, and I did not look for earlier recordings.

### 669. Wolverine Blues — `earliest-known`
- **First/earliest:** Jelly Roll Morton, **1923-07**.
- Wikipedia dates Morton’s Gennett session in Richmond, Indiana to July 18, 1923; one blog places it the day after, so only the month is given. A search result mentions an earlier version by Gene Rodemich’s Orchestra that I could not confirm, so the earliest status is uncertain.
- **Extended research (possible change):** New Orleans Rhythm Kings recorded it for Gennett in Richmond, Indiana in March 1923 (1923-03-13 per one listing), before Morton's 1923-07-18 solo. Details in the Pending table.

### 670. Prisoner of Love — `earliest-known`
- **First/earliest:** Russ Columbo, **1931-10-09**.
- Wikipedia lists Russ Columbo (Victor, October 9, 1931) as the earliest recording. It does not call it the first; no earlier version was checked.

### 671. Dancing on the Ceiling — `earliest-known`
- **First/earliest:** Jack Hylton and His Orchestra (Pat O’Malley, vocal), **1932**.
- Wikipedia calls Hylton’s record an early popular US recording of 1932 (no session date). Jessie Matthews recorded it in 1934. No source calls either the first, and earlier versions were not checked.

### 672. I’ll Take Romance — `earliest-known`
- **First/earliest:** Rudy Vallée and His Connecticut Yankees, **1937-12-08**.
- UCSB DAHR search snippet lists a Victor session of 12/8/1937 for this title by the Connecticut Yankees and Rudy Vallée. Grace Moore’s own recording date was not found, so an earlier version may exist.

### 673. Look for the Silver Lining — `earliest-known`
- **First/earliest:** Marion Harris, **1920-12-29**.
- Wikipedia gives Marion Harris’s recording date as December 29, 1920 but says it does not identify the first recording. Other 1920 and 1921 versions were not checked.

### 674. Gloomy Sunday — `documented`
- **First/earliest:** Pál Kalmár, **1935**.
- Wikipedia states that pop singer Pál Kalmár was the first to record it, in Hungarian, in 1935 (no session date). The first English version was Hal Kemp’s in 1936. The title is the Hungarian original.

### 675. When a Woman Loves a Man — `earliest-known`
- **First/earliest:** Billie Holiday and Her Orchestra, **1938-01**.
- DAHR lists Vocalion matrix 22284 under Holiday; a Holiday discography gives January 12, 1938 (Vocalion 40292) and another listing January 27, 1938, so only the month is given. One catalogue shows June 15, 1937 for the matrix, which looks like an error. No earlier version found, but this was not checked in depth.
- **Extended research (correction):** DAHR snippets show Victor recordings of 1934 by Richard Himber (1934-03-19) and Eddy Duchin (1934-04-13), so the song dates from 1934, not 1938, and Holiday (1938-01) is not the first.

### 676. It’s a Blue World — `earliest-known` (confirmed in sweep)
- **First/earliest:** Glenn Miller and His Orchestra (Ray Eberle, vocal), **1939-12-06**.
- UCSB DAHR lists a Glenn Miller session dated 12/6/1939 (Victor matrix BS-043975, shown as not issued on Victor 20-3498). Tony Martin’s hit record is dated December 19, 1939 by CastAlbums, so Miller may be earlier. Seen through search snippets; the Miller date is uncertain.
- **Sweep:** Confirmed Miller 1939-12-06 and that it WAS issued (Bluebird B-10536 per DAHR snippet; the “not issued” refers to Victor 20-3498). Martin 1939-12-19, Baker 1939-12-22 (DAHR snippets).

### 677. Ballin’ the Jack — `earliest-known`
- **First/earliest:** National Promenade Band, **1914**.
- The only dated recording in Wikipedia is an Edison Blue Amberol cylinder (No. 2480) by the National Promenade Band, 1914 (session date not given). Earlier 1913 versions may exist; not checked.

### 678. You Leave Me Breathless — `earliest-known`
- **First/earliest:** Tommy Dorsey and His Orchestra (Jack Leonard, vocal), **1938-04-15**.
- UCSB DAHR search snippet lists Tommy Dorsey (Victor) and Jimmie Grier (Decca) both on April 15, 1938. Jimmy Dorsey’s film recording was not dated, so an earlier version may exist. AFI credits Burton Lane for the music, while JazzStandards.com credits Hollander.

### 679. Tickle Toe — `earliest-known`
- **First/earliest:** Count Basie and His Orchestra, **1940-03-19**.
- Discography listings give a New York session of March 19, 1940 (matrix 26656-1, Columbia 35521). One listing mixed up the personnel with a Benny Goodman octet, so the Basie attribution rests on the second listing. No earlier version found, though not checked in depth.
- **Extended research:** Phil Schaap's essay confirms 1940-03-19 and attributes the session to the Basie Orchestra (not a Goodman octet).

### 680. Little White Lies — `earliest-known`
- **First/earliest:** Fred Waring’s Pennsylvanians (Clare Hanlon and the Waring Girls, vocal), **1930-07-25**.
- Wikipedia calls the July 25, 1930 Victor session the earliest dated recording in its article, listing Ted Wallace, Earl Burtnett, Marion Harris and others the same year without dates. Not called the first by any source.


## Pending Spotify match

Personnel is blank throughout (no source read lists it). Lengths are blank. “Likely Spotify album” comes from the JazzStandards.com sample titles or from Wikipedia. First recording is marked **(FIRST)**.


### 661. I Get Along Without You Very Well

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Charlie Barnet and His Orchestra **(FIRST)** |  | 1939-01-20 | Wikipedia song article https://en.wikipedia.org/wiki/I_Get_Along_Without_You_Very_Well | Bluebird 10119A |  |  | swing |
| Larry Clinton and His Orchestra |  | 1939-01-20 | Wikipedia song article https://en.wikipedia.org/wiki/I_Get_Along_Without_You_Very_Well | Victor 26151A |  |  | swing |
| Red Norvo (Terry Allen, vocal) |  | 1939-02-08 | Wikipedia song article https://en.wikipedia.org/wiki/I_Get_Along_Without_You_Very_Well | Vocalion 4648 |  |  | swing |
| Dick Todd and His Orchestra |  | 1939-02-08 | Wikipedia song article https://en.wikipedia.org/wiki/I_Get_Along_Without_You_Very_Well | Bluebird 10150 |  |  | swing-era vocal |
| Dinah Shore |  | 1947-10 (month only) | Wikipedia song article https://en.wikipedia.org/wiki/I_Get_Along_Without_You_Very_Well | Columbia 38201 |  |  | pop vocal |
| Chet Baker |  | 1954-02-15 (infobox; the two tracks cut Oct 1953 are not this one) | Wikipedia album article https://en.wikipedia.org/wiki/Chet_Baker_Sings | Chet Baker Sings, Pacific PJLP-11 (1954); LP 1956 | Chet Baker Sings | 2:59 | cool/West Coast vocal |
| Frank Sinatra | Nelson Riddle arr., Bill Miller piano, George Van Eps guitar, Mike Rubin bass, Morty Corb bass, Lou Singer drums | 1955-02-17 (inferred by me from the Wikipedia personnel table grouping; not stated per track; album span 1955-02-08 to 03-04) | Wikipedia album article https://en.wikipedia.org/wiki/In_the_Wee_Small_Hours | In the Wee Small Hours (Capitol, 1955) | In The Wee Small Hours | 3:42 | vocal jazz |
| Sammy Davis Jr. | Mundell Lowe electric guitar | 1957-10-15 (tracks A1–B4 of that LP) | sammydavisjr.info https://sammydavisjr.info/music/releases/original-albums/mood-to-be-wooed/ | Mood to Be Wooed (Decca DL-8676, 1958) | Mood To Be Wooed | 3:28 | vocal with guitar |
| Billie Holiday | Ray Ellis cond., Claus Ogerman arr., Mal Waldron piano, Barry Galbraith guitar, Milt Hinton bass, Osie Johnson drums, J.J. Johnson trombone | 1958-02-19 / 02-21 (session range; per-track day not read) | Wikipedia album article https://en.wikipedia.org/wiki/Lady_in_Satin | Lady in Satin (Columbia, 1958) | Lady In Satin | 2:59 | vocal jazz with strings |
| June Christy | Al Viola guitar, Don Bagley bass, Bud Shank flute, Jonah Jones trumpet, Teddy Brannon piano, George Foster drums | 1963 (song article says April 1963; album article gives span 1960-09-16 to 1963-05; only year agreed) | Wikipedia album article https://en.wikipedia.org/wiki/The_Intimate_Miss_Christy | The Intimate Miss Christy (Capitol, 1963) | The Intimate Miss Christy | 3:08 | cool vocal |
| Diana Krall | Diana Krall piano, Christian McBride bass, Russell Malone guitar, Peter Erskine drums, Claus Ogerman arr., London Symphony Orchestra | 2001-01-22/27 or 2001-03-09/11 (track 8 falls in these two session blocks; exact one not stated) | Wikipedia album article https://en.wikipedia.org/wiki/The_Look_of_Love_(Diana_Krall_album) | The Look of Love (Verve, 2001) | The Look Of Love | 3:44 | contemporary vocal |


### 662. Easter Parade

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Sam Ash (as “Smile and Show Your Dimple”) **(FIRST)** |  | 1918 (year only) | Wikipedia song article https://en.wikipedia.org/wiki/Easter_Parade_(song) |  |  |  | early pop |
| Leo Reisman and Clifton Webb |  | 1933 (year only) | Wikipedia song article https://en.wikipedia.org/wiki/Easter_Parade_(song) |  |  |  | dance band |
| Jimmie Lunceford and His Orchestra | Sy Oliver trumpet, Trummy Young trombone, Willie Smith reeds, Edwin Wilcox piano, Jimmy Crawford drums (15-piece list on source) | 1939-04-07 | musicfactsdb https://musicfactsdb.com/Recording/Index/33210423 (matrix 24351-A) | single "Easter Parade / I'm Alone With You", 1940 |  | 2:42 | swing big band |
| Bing Crosby |  | 1942-06-01 | Wikipedia song article https://en.wikipedia.org/wiki/Easter_Parade_(song) |  |  |  | pop/swing era |
| Harry James and His Orchestra |  | 1942 (year only) | Wikipedia song article https://en.wikipedia.org/wiki/Easter_Parade_(song) | Columbia (matrix CO32474, per DAHR search snippet) |  |  | swing |
| Roy Eldridge (with unidentified orchestra cond. George Williams) | Roy Eldridge trumpet | 1951-12 (month only; Wikipedia track table) | Wikipedia album article https://en.wikipedia.org/wiki/Rockin%27_Chair_(Roy_Eldridge_album) (a listing elsewhere says 1952) | Clef single; Rockin' Chair, Clef MGC 704 (1955) | Rockin' Chair / Complete Verve Roy Eldridge studio sessions | 2:50 | swing trumpet |
| Fred Waring and the Pennsylvanians (Gordon Goodman, vocal) |  | 1954-02-16 (snippet) | UCSB DAHR search snippet, Decca matrix 85876 https://adp.library.ucsb.edu/index.php/matrix/refer/2000314093 | Decca |  |  | choral dance band |
| Sarah Vaughan and Billy Eckstine | Hal Mooney cond., studio orchestra | 1957-04-24 / 04-26 | Michael Minn Sarah Vaughan discography https://michaelminn.net/discographies/vaughan/1950s/index.html | Mercury; album probably the Irving Berlin songbook duet LP (album not named on source) | Sarah Vaughan and Billy Eckstine Sing the Irving Berlin Songbook (to verify at matching) |  | vocal jazz duet |
| Oscar Peterson Trio | Oscar Peterson piano, Barney Kessel guitar, Ray Brown bass | c. 1952-12 (Los Angeles; "circa" per source) | jazzdisco.org Oscar Peterson discography https://jazzdisco.org/oscar-peterson/discography | Mercury MGC-604 | (Mercury/Clef Peterson trio LP; verify at matching) |  | piano trio |
| Al Jolson |  | (release year only or unknown) | sample on JazzStandards.com; date not found |  | Just One of Those Things |  | vocal |

Dated candidates: 9 (Ash and James are year-only; Lunceford and Waring were read on musicfactsdb / DAHR snippet). Not found despite searches: dated jazz-trio versions (Charlap, Jamal, Peterson); DAHR returned 403 on direct fetch.

### 663. Try a Little Tenderness

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Ray Noble Orchestra (Val Rosing) **(FIRST)** |  | 1932-12-08 | Wikipedia song article https://en.wikipedia.org/wiki/Try_a_Little_Tenderness |  |  |  | dance band |
| Charlie Palloy and His Orchestra |  | 1932 (year only) | Wikipedia song article https://en.wikipedia.org/wiki/Try_a_Little_Tenderness |  |  |  | dance band |
| Bing Crosby |  | 1933-01-09 | Wikipedia song article https://en.wikipedia.org/wiki/Try_a_Little_Tenderness | Brunswick |  |  | vocal |
| Florian Zabach (violin) |  | 1953-09-24 (snippet) | UCSB DAHR search snippet, Decca matrix 85244 https://adp.library.ucsb.edu/index.php/matrix/refer/2000313461 | Decca |  |  | pop violin |
| Sammy Davis Jr. | Mundell Lowe electric guitar | 1957-10-15 | sammydavisjr.info https://sammydavisjr.info/music/releases/original-albums/mood-to-be-wooed/ | Mood to Be Wooed (Decca DL-8676, 1958) | Mood To Be Wooed | 4:11 | vocal with guitar |
| Frank Sinatra | Nelson Riddle arr./cond. | 1960-03-01/03 or 1960-04-13 (album dates; track not specified) | Wikipedia album article https://en.wikipedia.org/wiki/Nice_%27n%27_Easy | Nice 'n' Easy (Capitol, 1960) | Nice 'N' Easy | 3:22 | vocal jazz |
| Aretha Franklin | Aretha Franklin piano, Robert Mersey arr./cond. | 1962-04-27 / 05-04/05 / 05-11 (album session dates; track not specified) | Wikipedia album article https://en.wikipedia.org/wiki/The_Tender,_the_Moving,_the_Swinging_Aretha_Franklin | The Tender, the Moving, the Swinging Aretha Franklin (Columbia, 1962) | The Tender, The Moving, The Swinging Aretha Franklin | 3:16 | soul/jazz vocal |
| Otis Redding | Booker T. & the M.G.'s (per search results) | 1966 (year only; Stax, Memphis; album window May–Sept 1966) | Wikipedia song article https://en.wikipedia.org/wiki/Try_a_Little_Tenderness | Volt single, Nov 1966; Complete & Unbelievable: The Otis Redding Dictionary of Soul | Complete & Unbelievable: The Otis Redding Dictionary Of Soul | ~3:50 | soul |
| World Saxophone Quartet (arr. David Murray) |  | 1988-11 (snippet; month only) | musicfactsdb search snippet https://musicfactsdb.com/Recording/Index/1944733 | released 1989 |  |  | post-bop sax quartet |
| Ted Lewis and His Band |  | (release year only or unknown) | Wikipedia: hit in 1933, Columbia 2748 D; session date not given |  | Ted Lewis & His Band 1929-1934 |  | early jazz/dance band |
| David Sanborn |  | (release year only or unknown) | JazzStandards.com sample; date not found |  | The Mirror Has Two Faces soundtrack |  | contemporary |
| Buddy Childers Big Band; Bobby Troup |  | (release year only or unknown) | JazzStandards.com samples; date not found |  |  |  | big band; vocal |

Dated candidates: 9 (Palloy year-only; Redding year-only; Zabach and WSQ snippets). Peter Ecklund 5.7.1992 appears in a snippet in ambiguous day/month format and is not used.

### 664. Sonny Boy

New finding: DAHR (search snippet) dates Al Jolson's Brunswick master LAE250 to **1928-08-20** (Los Angeles, Lou Singer Orchestra, Brunswick 4033), which refines the catalog's year-only `1928`. Not confirmed that no earlier version exists.

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Al Jolson (Lou Singer Orchestra) **(FIRST)** |  | 1928-08-20 (snippet; Wikipedia gives year 1928) | UCSB DAHR search snippet, Brunswick matrix LAE250 https://adp.library.ucsb.edu/index.php/matrix/refer/2000244257 | Brunswick 4033 |  |  | early vocal |
| Ben Bernie and the Hotel Roosevelt Orchestra |  | 1928-09-14 (snippet) | UCSB DAHR search snippet, Brunswick matrix E28224 https://adp.library.ucsb.edu/index.php/matrix/refer/2000227404 | Brunswick |  |  | dance band |
| Colonial Club Orchestra |  | 1928-10-08 (snippet) | UCSB DAHR search snippet, Brunswick matrix E28456 https://adp.library.ucsb.edu/index.php/matrix/refer/2000227621 | Brunswick |  |  | dance band |
| Wolverines (Richard Dick, leader; Harry Maxfield, vocal) |  | 1928-10-15 (snippet) | UCSB DAHR search snippet, Brunswick matrix C2441 https://adp.library.ucsb.edu/index.php/matrix/refer/2000236995 | Brunswick |  |  | jazz/dance band |
| Lee Sims |  | 1928-11-07 (snippet) | UCSB DAHR search snippet, Brunswick matrix C2535 https://adp.library.ucsb.edu/index.php/matrix/refer/2000237094 | Brunswick |  |  | pop piano |
| Mel Tormé (Frank De Vol orchestra) |  | 1949-08-28 (snippet; single discography source) | Copacetic Comics Tormé discography listing (search snippet) https://copaceticcomics.com/artists/Mel Torme | Capitol 78-126 (per MusicBrainz listing) |  |  | vocal jazz |
| Arild Andresen (piano, guitar, bass), medley "Klaver-Cocktail Nr. 4" |  | 1955-03-11 | Wikipedia song article https://en.wikipedia.org/wiki/Sonny_Boy_(song) | HMV A.L. 3514 |  |  | piano medley (jazz not established) |
| Chet Baker and Art Pepper | Chet Baker trumpet, Art Pepper alto sax, Richie Kamuca tenor, Pete Jolly piano, Leroy Vinnegar bass, Stan Levey drums (Japanese retail listing; Playboys personnel differs) | 1956-07-26 (snippet: CD "compiles all known sides cut during a July 26, 1956 session"; "Sonny Boy" is not on the Oct 1956 Playboys LP per Wikipedia) | Barnes & Noble album blurb for The Route (search snippet) https://valsec.barnesandnoble.com/w/the-route/163014; Wikipedia Playboys article https://en.wikipedia.org/wiki/Playboys_(Chet_Baker_and_Art_Pepper_album) | Pacific Jazz; CD The Route (1989) | The Route |  | cool/West Coast |
| Cal Tjader | (not read) | 1965-06-22 (Radio Swiss Jazz entry and track listing; Wikipedia gives June 1, 2 and 22; one blog says July 21/22, conflict) | Radio Swiss Jazz database https://www.radioswissjazz.ch/en/music-database/title/7303d58a092bdb47670a5ddd60f5b34671e7; Wikipedia https://en.wikipedia.org/wiki/Soul_Bird:_Whiffenpoof | Soul Bird: Whiffenpoof (Verve, 1965) | Soul Bird: Whiffenpoof |  | Latin/soul jazz vibes |

Dated candidates: 9 (all but Andresen, Tjader are search snippets). Mel Tormé's JazzStandards sample may be a different, later recording (Spotlight on Mel Tormé / Great Gentlemen of Song); not dated.

### 665. The Lady’s in Love with You

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Gene Krupa and His Orchestra **(FIRST)** |  | 1939-02-26 | Wikipedia song article https://en.wikipedia.org/wiki/The_Lady%27s_in_Love_with_You | Brunswick 8340 |  |  | swing |
| Benny Goodman and His Orchestra |  | 1939-04-07 | Wikipedia song article https://en.wikipedia.org/wiki/The_Lady%27s_in_Love_with_You | Victor 26211 |  |  | swing |
| Bob Hope and Shirley Ross |  | 1939-06-16 | Wikipedia song article https://en.wikipedia.org/wiki/The_Lady%27s_in_Love_with_You | Decca 2568A |  |  | film vocal |
| Glenn Miller Orchestra (Tex Beneke) |  | 1939 (year only) | Wikipedia song article https://en.wikipedia.org/wiki/The_Lady%27s_in_Love_with_You |  | The Broadcast Archives Vol. 1 (sample, may be a broadcast) |  | swing |
| Bob Crosby and His Orchestra |  | 1939 (year only) | Wikipedia song article https://en.wikipedia.org/wiki/The_Lady%27s_in_Love_with_You |  |  |  | Dixieland swing |
| Vince Guaraldi Trio | Vince Guaraldi piano, Eddie Duran guitar, Dean Reilly bass | 1956-04 (album recorded April 1956; track list on the Wikipedia page was not read for this title, so it rests on the JazzStandards sample) | Wikipedia album article https://en.wikipedia.org/wiki/Vince_Guaraldi_Trio_(album) | Vince Guaraldi Trio (Fantasy, 1956) | Vince Guaraldi Trio (Remastered) |  | cool piano trio |
| Annie Ross with Gerry Mulligan | Annie Ross vocals, Gerry Mulligan baritone, Chet Baker trumpet, Henry Grimes bass, Dave Bailey drums | 1957-12-11 / 12-12 (tracks 7–16 of the CD; this track is no. 14) | Wikipedia album article https://en.wikipedia.org/wiki/Annie_Ross_Sings_a_Song_with_Mulligan! | CD bonus track on Annie Ross Sings a Song with Mulligan! | Sings A Song With Mulligan! | 2:25 | vocal jazz/cool |
| Mel Tormé | Shorty Rogers arr./cond. (Claus Ogerman arranged two other tracks) | 1962-07-11 / 09-13 (album session range, Los Angeles; track not specified) | Wikipedia album article (via search result) https://en.wikipedia.org/wiki/Comin%27_Home_Baby! ; 45worlds listing | Comin' Home Baby! (Atlantic, 1962) | Comin' Home Baby |  | vocal jazz |
| Sarah Vaughan | Kirk Stuart piano, Buster Williams bass, George Hughes drums | 1963-07-18 / 07-21 (live, Tivoli Gardens, Copenhagen) | Wikipedia album article https://en.wikipedia.org/wiki/Sassy_Swings_the_Tivoli | Sassy Swings the Tivoli (Mercury, 1963) | Sassy Swings The Tivoli | 2:15 | live vocal jazz |

Dated candidates: 9 (Miller and Crosby year-only). Not dated: Sammy Davis Jr. (Sammy Swings, 1957), Jimmy Rowles, Muggsy Spanier.

### 666. Linger Awhile

**Possible first-recording change (needs confirmation):** DAHR search snippets list several 1923 versions dated before Whiteman's 1923-11-22 session: Vincent Lopez's Hotel Pennsylvania Orchestra (OKeh matrix S-71992; DAHR says October 1923, the Syncopated Times discography says 1923-11-01 — conflict, but both are earlier than Whiteman), Bailey's Lucky Seven (Gennett 5300, 1923-11-10, snippet) and Gene Rodemich's Orchestra (Brunswick, 1923-11-19). The catalog's `firstRecording` (Whiteman, 1923-11-22) should probably become the Vincent Lopez OKeh recording, "1923-10 / 11-01". DAHR pages returned 403 on direct fetch, so everything here is from search snippets.

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Vincent Lopez and His Hotel Pennsylvania Orchestra **(earliest found; see above)** |  | 1923-10 (DAHR) or 1923-11-01 (Syncopated Times); date conflict (snippet) | UCSB DAHR, OKeh matrix S-71992 https://adp.library.ucsb.edu/index.php/matrix/refer/2000204142 ; Syncopated Times https://syncopatedtimes.com/vincent-lopez-and-his-hotel-pennsylvania-orchestra | OKeh 4979 |  |  | early dance band |
| Bailey's Lucky Seven |  | 1923-11-10 (snippet; a site says it was first recorded in 1924, conflict) | discography listing in search result (Gennett 5300-A); https://syncopatedtimes.com/baileys-lucky-seven | Gennett 5300 |  |  | early jazz |
| Gene Rodemich's Orchestra |  | 1923-11-19 (snippet) | UCSB DAHR, Brunswick matrix 11919-11923 https://adp.library.ucsb.edu/index.php/matrix/refer/2000217987 | Brunswick |  |  | dance band |
| Paul Whiteman and His Orchestra **(catalog first)** |  | 1923-11-22 | UCSB DAHR, Victor matrix B-28978 (search snippet) https://adp.library.ucsb.edu/index.php/matrix/refer/800003034 | Victor 19211 |  |  | early jazz/dance band |
| Fletcher Henderson's Orchestra |  | 1923-11-27 (snippet) | UCSB DAHR, Edison matrix 9267 https://adp.library.ucsb.edu/index.php/matrix/refer/2000156257 | Edison |  |  | early big band |
| Benny Krueger's Orchestra |  | 1923-11-30 and 1923-12-06 (snippet) | UCSB DAHR, Brunswick matrices 12004-12006 and 12045-12047 https://adp.library.ucsb.edu/index.php/matrix/refer/2000218018 | Brunswick |  |  | dance band |
| Sarah Vaughan (Percy Faith orch.) | Percy Faith arr./cond., Louis Stein piano, Art Ryerson guitar, Frank Carroll bass, Terry Snyder drums | 1953-01-05 | Michael Minn Vaughan discography https://michaelminn.net/discographies/vaughan/songs/index.html and /1950s/index.html | label/album not stated (CBS studio orchestra session) |  |  | vocal jazz with orchestra |
| Sarah Vaughan | Jimmy Jones piano, Richard Davis bass, Roy Haynes drums | 1957-02-14 | Michael Minn Vaughan discography https://michaelminn.net/discographies/vaughan/1950s/index.html | album not stated; JazzStandards sample suggests Swingin' Easy (EmArcy) | Swingin' Easy |  | vocal jazz trio |
| Earl Hines | piano (others not read) | 1977-11-07 | Chiaroscuro catalog, In New Orleans https://chiaroscurojazz.org/catalog/in-new-orleans/ | In New Orleans (Chiaroscuro; "previously unissued") | Earl Hines In New Orleans |  | swing/Dixieland piano |
| Casa Loma Orchestra (Glen Gray) |  | 1935 (year in JazzStandards sample label only; not counted) | JazzStandards.com sample label |  | The Continental |  | swing |
| Samara Joy | Samara Joy vocals, Pasquale Grasso guitar, Ben Paterson piano, David Wong bass, Kenny Washington drums, Terell Stafford trumpet, Donovan Austin trombone, Kendric McCallister tenor | (release year only; Sear Sound, NYC; released 2022-09-16; session dates not given) | Wikipedia album article https://en.wikipedia.org/wiki/Linger_Awhile | Verve | Linger Awhile | 1:47 (track 8) | contemporary vocal |

Dated candidates: 9 (all except Vaughan 1957 and Hines are DAHR or discography snippets). Not found: dated Condon, Catlett, Braff, Kid Thomas versions.

### 667. In a Little Spanish Town

**First-recording correction:** DAHR (search snippet; 45worlds gives the same date) dates Paul Whiteman's Victor session (matrix BVE-36067, Victor 20266, Jack Fulton vocal) to **1926-09-03**, not 1927 (1927 was the chart-hit year, per a Wikipedia mirror). The catalog's `recorded: '1927'` should become 1926-09-03.

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Paul Whiteman and His Orchestra (Jack Fulton) **(FIRST)** |  | 1926-09-03 (snippet) | UCSB DAHR, Victor matrix BVE-36067 https://adp.library.ucsb.edu/index.php/matrix/refer/800010312 ; 45worlds https://mail.45worlds.com/78rpm/record/20266 | Victor 20266 |  |  | dance band |
| The Revelers |  | 1927-01-20 (snippet) | UCSB DAHR, Victor matrix BVE-37556 https://adp.library.ucsb.edu/index.php/matrix/refer/800011813 | Victor 20457 |  |  | vocal quartet |
| Jesse Crawford (organ) |  | 1927-01-20 (secondary source: Crawford discography at hammondclub.nl; DAHR snippet did not show the date) | https://adp.library.ucsb.edu/index.php/matrix/refer/800011983 ; https://hammondclub.nl/nl/menu/Muziek/Hammond-Organisten/Organisten-A-E/Jesse-Crawford | Victor |  |  | theatre organ |
| Bunny Berigan and His Orchestra | Bunny Berigan trumpet, Steve Lipkins trumpet, Irving Goodman trumpet, Sonny Lee trombone, Al George trombone, Mike Doty alto/clarinet, Joe Dixon clarinet/alto, Georgie Auld tenor, Clyde Rounds tenor, Joe Lippman piano/arr., Tom Morganelli guitar, Hank Wayland bass, George Wettling drums | 1937-12-23 | bunnyberiganmrtrumpet.com https://bunnyberiganmrtrumpet.com/2025/02/10/in-a-little-spanish-town-1937/ | Victor (New York, 24th Street studios) | The Complete Bunny Berigan (RCA Bluebird) |  | swing |
| Bing Crosby with Buddy Cole Trio |  | 1955 (radio track; year only) | Wikipedia song article https://en.wikipedia.org/wiki/In_a_Little_Spanish_Town | Decca single |  |  | cha-cha pop |
| Benny Carter Quartet | Benny Carter alto sax/trumpet, Earl Hines piano, Leroy Vinnegar bass, Shelly Manne drums | 1958-11-02 | Wikipedia album article via search result https://en.wikipedia.org/wiki/Swingin%27_the_%2720s | Swingin' the '20s (Contemporary, 1959) | Swingin' The '20s | ~3:12 (other listings show 2:44, 2:33) | swing/mainstream |
| Lester Young | Teddy Wilson piano, Gene Ramey bass, Jo Jones drums (per Jazz Journal listing) | not used: a search summary suggested 1956-01-13, but the listing was not read (jazzjournal.co.uk answered 429) and the tie to this track is unclear | JazzStandards sample; Verve studio set | Verve | The Complete Lester Young Studio Sessions On Verve |  | swing/cool |
| Tommy Dorsey; Jimmy Dorsey; Charlie Shavers; Will Bradley and Ray McKinley; Glenn Miller |  | (release year only or unknown) | JazzStandards.com samples; dates not found | | 50 Big Band Favorites (Tommy Dorsey sample) |  |  | swing |

Dated candidates: 6 (fewer than 8: obscure tune; DAHR blocked direct reads, so dates for the other 1920s–1940s big-band versions (T. Dorsey, J. Dorsey, Pied Pipers BS-037190, Shavers, Bradley/McKinley, Miller) could not be confirmed. Pied Pipers Victor matrix BS-037190 exists but its date was not shown.)

### 668. Humoresque

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Mischa Elman / Fritz Kreisler **(FIRST)** |  | 1910 (year only) | Wikipedia article https://en.wikipedia.org/wiki/Humoresques_(Dvo%C5%99%C3%A1k) | Victor 74163 / 74180 |  |  | classical violin |
| Emilio Cáceres Trio (“Humoresque in Swing Time”) |  | 1937-11-05 (snippet; title differs) | UCSB DAHR search snippet | Victor |  |  | swing |
| Matty Malneck and His Orchestra |  | 1938 (year only) | search result listing |  |  |  | swing |
| Art Tatum | Art Tatum piano (solo) | 1940-02-22 (snippet; Los Angeles; one source mentions Decca 1939 and a possible second 1940 take, not settled) | UCSB DAHR search snippet, Decca 1937 / NYPL catalog entry for The Art of Tatum | Decca 1937 (78) | Complete Original American Decca Recordings / The Art Of Tatum | | stride/swing piano |
| Stuff Smith Trio | Stuff Smith violin, Jimmy Jones piano, John Levy bass | 1943-11-17 (snippet) | UCSB DAHR, Decca matrix C 24954 https://adp.library.ucsb.edu/index.php/matrix/refer/2000359263 | Decca |  |  | swing violin |
| Oscar Peterson Quartet | Oscar Peterson piano, Armand Samson guitar, Bert Brown bass, Roland Verdon drums | 1945-08-17 (Montreal) | jazzdisco.org Oscar Peterson discography https://jazzdisco.org/oscar-peterson/discography | RCA Victor Canada; reissued as RCA Masters FXM1 7233 (Oscar Peterson: I Got Rhythm) | (JazzStandards sample: 52nd Street Theme) |  | swing piano, early Peterson |
| Joe Venuti and George Barnes | violin, guitar | 1975 (unverified database entry; not counted) | musicfactsdb/Presto search result |  |  |  | swing violin/guitar |
| Tommy Dorsey; Earl Hines; Claude Thornhill; Don Byas Quartet; Joe Venuti & Stéphane Grappelli |  | (release year only or unknown) | JazzStandards.com samples; dates not found (Byas "Humoresque" is on Classic Don Byas Sessions 1944–1946; the date was not shown) |  |  |  |  |

Dated candidates: 6 (fewer than 8: a classical piece with few jazz versions; DAHR direct pages blocked (403), and the jazzdisco Savoy 78 page did not list the Byas title).

### 669. Wolverine Blues

**Possible first-recording change (needs confirmation):** the New Orleans Rhythm Kings recorded "Wolverine Blues" for Gennett in Richmond, Indiana in **March 1923** (one discography gives matrix 11357-A, 1923-03-13; another lists Gennett 5102 take A as 3-13-1923 with the flip recorded 3-12-1923; the record was issued May/June 1923), four months before Morton's own solo session of 1923-07-18. Both seen only via search snippets (syncopatedtimes.com, 45worlds). The catalog's `firstRecording` (Morton, 1923-07) should probably become the NORK recording, 1923-03 (day 13 per one listing). This also resolves the earlier "unconfirmed Gene Rodemich version" note in the Method section: not found again.

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| New Orleans Rhythm Kings **(earliest found; see above)** |  | 1923-03-13 (March 1923 agreed by sources; day from one listing; snippet) | syncopatedtimes.com https://syncopatedtimes.com/?p=23044 ; 45worlds https://mail.45worlds.com/78rpm/record/nc739952us | Gennett 5102 |  | | early New Orleans jazz |
| Jelly Roll Morton **(catalog first)** | piano solo | 1923-07-18 (a blog says the 19th; day conflict) | Wikipedia song article https://en.wikipedia.org/wiki/Wolverine_Blues_(song) | Gennett 5289 (per 45worlds, Dec 1923) | Jelly Roll Morton 1923/24 |  | early jazz piano |
| Jelly Roll Morton (trio) | Jelly Roll Morton piano, Johnny Dodds clarinet, Baby Dodds drums | 1927-06-10 (Chicago, Victor studio) | UCSB DAHR, Victor matrix BVE-38663 (search snippet) https://adp.library.ucsb.edu/index.php/matrix/refer/800012923 ; Japanese early-jazz wiki entry (trio, Oak Street Studio) | Victor 21064 (1928) | Jelly Roll Morton: The Complete Library of Congress / Victor sessions (verify at matching) |  | New Orleans jazz trio |
| Louis Armstrong and His Orchestra | Louis Armstrong trumpet/vocal, Henry "Red" Allen trumpet, Sid Catlett drums (partial list); Chappie Willet arr. | 1940-03-14 (snippet) | UCSB DAHR, Decca matrix 67324 https://adp.library.ucsb.edu/index.php/matrix/refer/2000295437 ; musicfactsdb https://musicfactsdb.com/Recording/Index/11514547 | Decca 3105 | Highlights From His Decca Years |  | swing big band |
| Art Hodes' Hot Seven | Max Kaminsky trumpet, George Lugg trombone, Bujie Centobie clarinet, Art Hodes piano, Chick Robertson guitar, Jack Lesberg bass, Danny Alvin drums | 1945-05-23 (WOR Studios, NYC; NYPL lists May 17 and 22, 1945 for the album; day conflict) | jazzdisco.org Blue Note 1945-1950 https://www.jazzdisco.org/blue-note-records/discography-1945-1950/ | Blue Note 550; BLP 7015 (Dixieland Clambake) | Art Hodes' Hot Seven / Hot Jazz at Blue Note compilation |  | Dixieland |
| Louis Armstrong and the Dukes of Dixieland | Louis Armstrong trumpet/vocal, Frank Assunto trumpet, Fred Assunto trombone, Jerry Fuller clarinet, Stanley Mendelsohn piano, Jac Assunto banjo, Rich Matteson bass, Owen Mahoney drums | 1960-05-24 (Webster Hall, NYC) | dippermouth.blogspot.com https://dippermouth.blogspot.com/2007/09/wolverine-blues.html | Audio Fidelity; alternate take on Chiaroscuro | Louis Armstrong and the Dukes of Dixieland (verify at matching) |  | traditional jazz |
| Bob Crosby Orchestra |  | (date not shown: DAHR Decca matrix 63272 exists https://adp.library.ucsb.edu/index.php/matrix/refer/2000291385 ) |  | Decca | The Bob Crosby Orchestra |  | Dixieland swing |
| Harry Connick Jr.; Turk Murphy; Bobby Hackett; Red Allen / Kid Ory |  | (release year only or unknown) | JazzStandards.com samples; dates not found |  | Eleven (Connick); Favorites (Murphy) |  |  |

Dated candidates: 6 (fewer than 8: DAHR direct reads blocked (403); no sourced dates found for Connick, Murphy, Hackett, Allen/Ory or Bob Crosby).

### 670. Prisoner of Love

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Russ Columbo **(FIRST)** |  | 1931-10-09 | Wikipedia song article https://en.wikipedia.org/wiki/Prisoner_of_Love_(Russ_Columbo_song) | Victor |  |  | early crooner |
| Roy Fox and His Band (Al Bowlly, vocal) |  | 1932 (year only) | Wikipedia song article https://en.wikipedia.org/wiki/Prisoner_of_Love_(Russ_Columbo_song) |  |  |  | British dance band |
| Mildred Bailey |  | 1939-03-16 | Wikipedia song article https://en.wikipedia.org/wiki/Prisoner_of_Love_(Russ_Columbo_song) | Vocalion 5268 |  |  | swing vocal |
| Teddy Wilson (Lena Horne, vocal) |  | 1941-09-16 | Wikipedia song article https://en.wikipedia.org/wiki/Prisoner_of_Love_(Russ_Columbo_song) |  |  |  | swing |
| Billy Eckstine | Richard Ellington piano, Art Blakey drums | 1945-09-04 | Wikipedia song article https://en.wikipedia.org/wiki/Prisoner_of_Love_(Russ_Columbo_song) |  | Prisoner of Love |  | vocal/bop era |
| Perry Como (Russ Case Orchestra) |  | 1945-12-18 | Wikipedia song article https://en.wikipedia.org/wiki/Prisoner_of_Love_(Russ_Columbo_song) | RCA Victor 20-1814-B |  |  | pop vocal |
| The Ink Spots |  | 1946-03-18 | Wikipedia song article https://en.wikipedia.org/wiki/Prisoner_of_Love_(Russ_Columbo_song) | Decca 18864 |  |  | vocal group |
| Benny Carter Quintet | Benny Carter alto sax, Oscar Peterson piano, Herb Ellis guitar, Ray Brown bass, Bobby White drums | 1954-11-12 (Los Angeles) | jazzdisco.org Oscar Peterson discography https://jazzdisco.org/oscar-peterson/discography | Norgran (MGN-1035 likely; not stated on the page) | Benny Carter: Alone Together / Norgran sessions (verify at matching) |  | swing/mainstream |
| Coleman Hawkins and Ben Webster | Coleman Hawkins tenor, Ben Webster tenor, Oscar Peterson piano, Herb Ellis guitar, Ray Brown bass, Alvin Stoller drums | 1957-10-16 (Capitol Tower, Los Angeles) | jazzdisco.org Oscar Peterson discography https://jazzdisco.org/oscar-peterson/discography | Verve MGV-8327 (Coleman Hawkins Encounters Ben Webster) | Coleman Hawkins Encounters Ben Webster | | mainstream tenor |
| James Brown | | 1962-12-17 (Bell Sound, NYC) | Wikipedia song article https://en.wikipedia.org/wiki/Prisoner_of_Love_(Russ_Columbo_song) | King 5739 (1963); album Prisoner of Love | Prisoner of Love | | R&B/soul |
| Coleman Hawkins (JazzStandards sample) |  | (release year only or unknown) | JazzStandards.com sample; date not found (probably the Hawkins–Webster date above) |  | Jazz 'Round Midnight |  | swing/mainstream |

### 671. Dancing on the Ceiling

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Jack Hylton Orchestra (Pat O’Malley) **(FIRST)** |  | 1932 (year only) | Wikipedia song article https://en.wikipedia.org/wiki/Dancing_on_the_Ceiling_(1930_song) |  |  |  | dance band |
| Jessie Matthews |  | 1934 (year only) | Wikipedia song article https://en.wikipedia.org/wiki/Dancing_on_the_Ceiling_(1930_song) | single |  |  | stage/film vocal |
| Frank Sinatra | Nelson Riddle arr./cond. | 1955-02-08 to 03-04 (album-level span; track date not read) | Wikipedia album article https://en.wikipedia.org/wiki/In_the_Wee_Small_Hours | In the Wee Small Hours (Capitol, 1955) | In The Wee Small Hours |  | vocal jazz |
| Ella Fitzgerald | Buddy Bregman arr./cond. | 1956-08-21 / 08-31 (album span, Capitol Studios, Los Angeles; one mirror listing puts this song on Aug 31, not confirmed) | Wikipedia mirror infobox + ECU library catalog record (via search results) https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_the_Rodgers_%26_Hart_Song_Book | Ella Fitzgerald Sings the Rodgers & Hart Song Book (Verve, 1956) | Ella Fitzgerald Sings The Rodgers & Hart Songbook |  | vocal jazz |
| Chet Baker | Kenny Drew piano, Sam Jones bass, Philly Joe Jones drums (drummer credit disputed: Dannie Richmond on Italian Wikipedia) | 1958-08 (Reeves Sound Studios, New York; month only) | Wikipedia article (via search result) https://www.wikipedia.org/wiki/(Chet_Baker_Sings)_It_Could_Happen_to_You | (Chet Baker Sings) It Could Happen to You (Riverside, 1958) | It Could Happen to You | | cool vocal |
| Oscar Peterson (with others) |  | 1960 (year only; CBC Studios, Canada) | jazzdisco.org Oscar Peterson discography https://jazzdisco.org/oscar-peterson/discography | Oscar Peterson Trio Live at CBC Studios 1960 (Just A Memory, 1997) |  |  | piano trio, live |
| Oscar Peterson (solo) | piano | 1970-11-10 / 11-13 (Villingen, Germany) | jazzdisco.org Oscar Peterson discography https://jazzdisco.org/oscar-peterson/discography | Tracks (MPS/BASF, 1972) | Tracks |  | solo piano |
| Erroll Garner Trio | Erroll Garner piano, Eddie Calhoun bass, Martin Kelly drums | 1961–1965 (sessions span for EmArcy compilation; track date not given; not counted) | Pointculture listing (via search result) |  | Dancing On The Ceiling |  | piano jazz |
| Jimmy Smith and the Sonotones | organ | 1954 (SecondHandSongs listing in a search result; unverified, not counted) |  |  | First Recordings |  | soul jazz/organ |
| Artie Shaw's Gramercy Five (June Hutton); Jeri Southern | Norman Leyden cond. (Southern) | (DAHR Decca matrices 80476 and 83416 exist; dates not shown; Shaw material 1944–45 range per UNT catalog) |  | Decca |  |  | swing/small group; vocal |

Dated candidates: 7 (fewer than 8: Hylton, Matthews and Peterson (CBC) are year-only; direct DAHR reads were blocked, so dates for Shaw, Southern, Shearing, Garner and Smith could not be pinned).

### 672. I’ll Take Romance

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Rudy Vallée and His Connecticut Yankees (Gentlemen Songsters) **(FIRST)** |  | 1937-12-08 (snippet) | UCSB DAHR, Victor matrix BS-017480 https://adp.library.ucsb.edu/index.php/matrix/refer/200030362 | Victor |  |  | dance band |
| Henri Renaud (with Fats Sadi, André Ross) |  | 1952-02-15 (snippet) | musicfactsdb https://musicfactsdb.com/Recording/Index/9903118 | release listed 2000 |  |  | modern jazz piano |
| June Christy | Pete Rugolo arr./cond. | 1954-01-19 (snippet) | musicfactsdb https://musicfactsdb.com/Recording/Index/9542727 | first release 1954-08-02 (per musicfactsdb) | Tampico (JazzStandards sample) |  | cool vocal |
| Max Roach (Jazz in 3/4 Time) | Max Roach drums, Kenny Dorham trumpet, Sonny Rollins tenor, Bill Wallace piano, George Morrow bass | 1957-03-18 (Capitol Tower, Hollywood; tracks 1 and 3) | Wikipedia album article https://en.wikipedia.org/wiki/Jazz_in_3/4_Time | Jazz in 3/4 Time (EmArcy, 1957) | Jazz In 3/4 Time | 4:31 | hard bop |
| Bud Shank with Len Mercer Strings | Bud Shank alto/flute; Italian players on this track (Giulio Libano trumpet etc.), Len Mercer arr. | 1954-11-29 or 1958-04-04/05 (track not matched on the page; the Milan players suggest the 1958 sessions but that is an inference, so the span stays) | Wikipedia album article https://en.wikipedia.org/wiki/I%27ll_Take_Romance | I'll Take Romance (World Pacific WP 1251, 1958) | I'll Take Romance | 1:56 | cool/West Coast with strings |
| Johnny Varro Trio |  | 2004-01-22 (Bradenton, FL; snippet) | Radio Swiss Jazz database https://radioswissjazz.ch/en/music-database/title/106771d1fb7d15d67dcd39db293b89582a4a1 | | | | mainstream piano trio |
| McCoy Tyner | | (release year only or unknown) | JazzStandards.com sample; date not found (jazzdisco Tyner discography page read only to 1965) |  | Good Vibration |  | post-bop |

Dated candidates: 6 (fewer than 8: obscure standard; DAHR direct reads blocked (403); Grace Moore's own recording not found; Tyner and Susannah McCorkle, Tina May, Beegie Adair, Joe Castro versions have no sourced session date).

### 673. Look for the Silver Lining

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Marion Harris **(FIRST)** |  | 1920-12-29 | Wikipedia song article https://en.wikipedia.org/wiki/Look_for_the_Silver_Lining |  |  |  | early vocal |
| Oscar Peterson Trio | Oscar Peterson piano, Barney Kessel guitar, Ray Brown bass | 1953-12-07 (Los Angeles) | jazzdisco.org Oscar Peterson discography https://jazzdisco.org/oscar-peterson/discography | Clef MGC-695 | (Clef/Verve Peterson trio LP; verify at matching) |  | piano trio |
| Chet Baker | Chet Baker vocal/trumpet, Russ Freeman piano/celesta, Carson Smith or Joe Mondragon bass, Bob Neel drums | 1954-02-15 (infobox date; two other tracks were cut Oct 1953) | Wikipedia album article https://en.wikipedia.org/wiki/Chet_Baker_Sings | Chet Baker Sings (Pacific PJLP-11) | Chet Baker Sings | 2:39 | cool/West Coast vocal |
| Paul Desmond Quartet featuring Don Elliott | Paul Desmond alto, Don Elliott mellophone, Norman Bates bass, Joe Dodge drums | 1956-02-14 (San Francisco; the Oct 1954 quintet session did not include this tune) | jazzdisco.org Fantasy 1955-1956 (via search result) https://www.jazzdisco.org/fantasy-records/discography-1955-1956/ | Fantasy 3-235 (Paul Desmond Featuring Don Elliott) | The Paul Desmond Quintet Plus The Paul Desmond Quartet |  | cool |
| Sonny Stitt (Burnin') | alto sax | 1958-08-01 (Chicago; snippet) | Radio Swiss Jazz database https://www.radioswissjazz.ch/en/music-database/title/8592b4e50f1eb0a010fb20f49bdedc96e26b | Burnin' (Argo/Verve) | Burnin' |  | bebop/hard bop |
| Etta Jones | (not read) | 1962-02-08 / 02-09 (Van Gelder Studio; track on the album from JazzStandards sample, not confirmed against a track list) | Wikipedia album article via search result https://en.wikipedia.org/wiki/From_the_Heart_(Etta_Jones_album) | From the Heart (Prestige PRLP 7214, 1962) | From The Heart |  | vocal jazz |
| Aretha Franklin | Aretha Franklin piano, Robert Mersey arr./cond. | 1962-04-27 / 05-04/05 / 05-11 (album session dates; track not specified) | Wikipedia album article https://en.wikipedia.org/wiki/The_Tender,_the_Moving,_the_Swinging_Aretha_Franklin | The Tender, the Moving, the Swinging Aretha Franklin (Columbia, 1962) | The Tender, The Moving, The Swinging Aretha Franklin | 3:04 | soul/jazz vocal |
| Susannah McCorkle |  | 1998 (year only, release year of From Broken Hearts to Blue Skies per Wikipedia; session date not given; not counted) | Wikipedia song article |  | From Broken Hearts To Blue Skies |  | vocal jazz |

Dated candidates: 7 with day-level dates (fewer than 8: no further sourced jazz sessions found; Brad Mehldau 2020 (Suite: April 2020) and Etta Jones track listing not verified; DAHR direct reads blocked).

### 674. Gloomy Sunday

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Pál Kalmár **(FIRST)** |  | 1935 (year only) | Wikipedia song article https://en.wikipedia.org/wiki/Gloomy_Sunday |  |  |  | Hungarian pop |
| Paul Whiteman and His Orchestra (Johnny Hauser, vocal) |  | 1936-03-13 (New York, Studio 2; snippet) | UCSB DAHR, Victor matrix BS-99879 https://adp.library.ucsb.edu/index.php/matrix/refer/200023385 | Victor |  |  | dance band |
| Hal Kemp and His Orchestra |  | 1936 (year only; first English version; exact date not found) | Wikipedia song article https://en.wikipedia.org/wiki/Gloomy_Sunday | Brunswick |  |  | dance band |
| Artie Shaw (Pauline Byrne) |  | 1940 (year only) | Wikipedia song article https://en.wikipedia.org/wiki/Gloomy_Sunday |  | 1944-45 (sample) |  | swing |
| Billie Holiday and Teddy Wilson Orchestra | Emmett Berry trumpet, Jimmy Hamilton clarinet, Hymie Schertzer alto, Babe Russin tenor, Teddy Wilson piano, Gene Fields or Al Casey guitar (sources differ), John Williams bass, J.C. Heard drums | 1941-08-07 (New York) | UCSB DAHR, Columbia matrix 31005 https://adp.library.ucsb.edu/index.php/matrix/refer/2000472189 ; billieholiday.be discography | OKeh 6451 | Lady Day: The Complete Billie Holiday on Columbia / The Great Depression - American Music In The 30's | 3:13 | vocal jazz/swing |
| Luis Russell (Lee Richardson, vocal) |  | 1946 (year only) | Wikipedia song article https://en.wikipedia.org/wiki/Gloomy_Sunday |  |  |  | swing |
| Mel Tormé | Marty Paich arr. | 1958-06-25 / 06-27 | Wikipedia album article via search result https://en.wikipedia.org/wiki/Torm%C3%A9_(album) | Tormé (Verve, 1958) | Tormé | 5:16 | vocal jazz |
| Sarah Vaughan | (not read) | 1960-10-13 | Michael Minn Vaughan discography https://michaelminn.net/discographies/vaughan/songs/index.html | released 1961 (The Divine Sarah Vaughan / The Divine One) | The Divine One |  | vocal jazz |
| Page Cavanaugh | | (release year only or unknown) | JazzStandards.com sample; date not found | | Carries The Torch |  | contemporary |

Dated candidates: 8 (4 with day-level dates: Whiteman, Holiday, Tormé, Vaughan; 4 year-only: Kalmár, Kemp, Shaw, Russell). DAHR could not be read directly, so the Kemp, Hildegarde, Robeson, Shaw and Russell session dates, and the Lorez Alexandria, Carmen McRae and Branford Marsalis versions, were not sourced.

### 675. When a Woman Loves a Man

**First-recording (and year) change needed:** DAHR (search snippets) shows the song was already recorded for Victor in **1934**, four years before Billie Holiday's January 1938 session: Richard Himber and His Ritz-Carlton Hotel Orchestra (Joey Nash, vocal), Victor matrix BS-81957, **1934-03-19** (SecondHandSongs gives April 4, 1934, which is probably the release date), and Eddy Duchin's Orchestra with the De Marco Sisters, BS-82313, **1934-04-13**. Art Tatum's Decca solo (matrix 38389) is dated 1934-08-22. So the catalog's `year: 1938` and `firstRecording` (Holiday, 1938-01) should change to the Himber record, 1934-03-19 (earliest found; not checked for anything earlier).

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Richard Himber and His Ritz-Carlton Hotel Orchestra (Joey Nash) **(earliest found)** |  | 1934-03-19 (snippet; SecondHandSongs says April 4, probably the release date) | UCSB DAHR, Victor matrix BS-81957 https://adp.library.ucsb.edu/index.php/matrix/refer/200016276 | Victor (released 1934-04-04) |  |  | dance band |
| Eddy Duchin Orchestra (De Marco Sisters) |  | 1934-04-13 (New York; snippet) | UCSB DAHR, Victor matrix BS-82313 https://adp.library.ucsb.edu/index.php/matrix/refer/200016469 | Victor 24611 |  |  | dance band |
| Art Tatum | piano solo | 1934-08-22 (New York; snippet) | UCSB DAHR, Decca matrix 38389 https://adp.library.ucsb.edu/index.php/matrix/refer/2000286502 | Decca 741 | Art Tatum: Complete Original American Decca Recordings |  | stride/swing piano |
| Billie Holiday and Her Orchestra **(catalog first)** |  | 1938-01 (Jan 12 per a Holiday discography, Jan 27 per another listing; month only) | UCSB DAHR, Vocalion matrix 22284 https://adp.library.ucsb.edu/index.php/matrix/refer/2000472161 ; billieholiday.be https://billieholiday.be/song/0292_when_a_woman_loves_a_man.html | Vocalion 4029 (one discography; earlier note said 40292) |  | 2:25 | swing vocal |
| Dardanelle Trio |  | 1946-08-12 (snippet) | UCSB DAHR, Victor matrix D6VB-2644 https://adp.library.ucsb.edu/index.php/matrix/refer/300007512 | Victor |  |  | small-group jazz vocal |
| Abbey Lincoln | Kenny Dorham trumpet, Sonny Rollins tenor, Wynton Kelly piano, Paul Chambers bass, Max Roach drums (Kelly plays bass on track 11 only) | 1957-10-28 (Reeves Sound Studios, New York) | Wikipedia album article https://en.wikipedia.org/wiki/That%27s_Him! | That's Him! (Riverside RLP 12-251, 1958) | That's Him! | 4:28 | hard bop vocal |
| Ella Fitzgerald | Nelson Riddle arr./cond., Paul Smith piano, Plas Johnson tenor, Willie Smith alto, Buddy DeFranco clarinet, Frank Flynn vibes | 1964-10-19 / 10-21 (Hollywood) | Wikipedia album article https://en.wikipedia.org/wiki/Ella_Fitzgerald_Sings_the_Johnny_Mercer_Song_Book | Ella Fitzgerald Sings the Johnny Mercer Song Book (Verve, 1964) | Ella Fitzgerald Sings The Johnny Mercer Songbook | 3:51 | vocal jazz |
| Ranee Lee |  | 1989-10 (Montreal; snippet; month only) | Radio Swiss Jazz database (search result) https://www.radioswissjazz.ch/en/music-database/title/142829955e46007c13d20d18ab29d1ca95546 |  |  |  | vocal jazz |
| Tony Bennett | | (release year only or unknown) | JazzStandards.com sample; Bennett's Tony Bennett on Holiday released 1997; session date not found |  | Tony Bennett On Holiday |  | vocal jazz |

Dated candidates: 8 (Gordon Jenkins's own Decca recording, matrix L 5571, exists but its date was not shown).

### 676. It’s a Blue World

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Glenn Miller Orchestra (Ray Eberle) **(FIRST)** |  | 1939-12-06 (partly confirmed; DAHR snippet; unissued on Victor 20-3498, issued on Bluebird B-10536) | UCSB DAHR, Victor matrix BS-043975 https://adp.library.ucsb.edu/index.php/matrix/refer/200040981 | Bluebird B-10536 | Candlelight Miller |  | swing |
| Tony Martin (Ray Sinatra orch.) |  | 1939-12-19 (snippet) | CastAlbums / UCSB DAHR, Decca matrix 66989 https://adp.library.ucsb.edu/index.php/matrix/refer/2000295102 | Decca 66989 (per DAHR) |  |  | pop vocal |
| Kenny Baker |  | 1939-12-22 (snippet) | UCSB DAHR (Victor PBS-042313) | Victor |  |  | pop vocal |
| Lionel Hampton Quartet | Lionel Hampton vibes, Oscar Peterson piano, Ray Brown bass, Buddy Rich drums | 1954-09-13 (New York) | jazzdisco.org Oscar Peterson discography https://jazzdisco.org/oscar-peterson/discography | Clef MGC-744 (full version); Clef 89128 and Verve MGV-8275 (short) | Just One of Those Things (JazzStandards sample: Oscar Peterson / Lionel Hampton) |  | mainstream swing |
| Red Garland Trio | Red Garland piano, Paul Chambers bass, Art Taylor drums | 1958-02-07 (Van Gelder Studio, Hackensack) | Wikipedia album article https://en.wikipedia.org/wiki/It%27s_a_Blue_World_(Red_Garland_album) | It's a Blue World (Prestige PRLP 7838, released Dec 1970) | It's a Blue World | 5:34 | hard bop piano trio |
| Frank Sinatra | Axel Stordahl arr./cond. | 1961-09-11 / 09-12 (Capitol Studio A, Hollywood) | Wikipedia album article https://en.wikipedia.org/wiki/Point_of_No_Return_(Frank_Sinatra_album) | Point of No Return (Capitol, 1961) | Point Of No Return | 2:49 | vocal jazz |
| Jonah Jones Quartet |  | 1962 (year only; snippet) | search result listing (album I Dig Jonah!) |  |  |  | swing/mainstream trumpet |
| Zoot Sims | | (release year only or unknown) | JazzStandards.com sample; Wikipedia's discography lists Waiting Game as 1966, not 1985; session date not found |  | Waiting Game |  | mainstream |

Dated candidates: 6 with day-level dates, 7 with Jones (fewer than 8: not found for Zoot Sims, Jonah Jones, Dale Fielder and other versions; DAHR direct reads blocked).

### 677. Ballin’ the Jack

No 1913 recording was found (DAHR snippets show only 1914 sides). Prince's Band (Columbia, 1914-07-31) is dated precisely; the National Promenade Band Edison cylinder in the catalog has only the year 1914, so which is earlier is unknown. No change proposed.

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| National Promenade Band **(FIRST, catalog)** |  | 1914 (year only) | Wikipedia song article https://en.wikipedia.org/wiki/Ballin%27_the_Jack | Edison Blue Amberol 2480 |  |  | early dance band |
| Prince's Band | (Columbia, G. Hepburn Wilson supervising) | 1914-07-31 (snippet; DAHR also gives an estimated Jan–July 1914 range) | UCSB DAHR, Columbia matrix 37014 https://adp.library.ucsb.edu/index.php/matrix/refer/2000142353 | Columbia A5595 |  |  | early dance band |
| Victor Military Band |  | 1914-09-25 (snippet; DAHR also shows 1914-11-09 takes 4 and 5; conflict) | UCSB DAHR, Victor matrix C-15221 https://adp.library.ucsb.edu/index.php/matrix/refer/700000213 | Victor |  |  | military/dance band |
| Chicago Footwarmers | (not read) | 1928-12-03 (Chicago; snippet) | syncopatedtimes.com listing (search result) https://syncopatedtimes.com/chicago-footwarmers ; DAHR OKeh matrix W82000 | OKeh 8533 |  |  | hot jazz |
| Jelly Roll Morton's New Orleans Jazzmen | Albert Nicholas clarinet, Sidney De Paris trumpet, Happy Caldwell tenor, Wellman Braud bass (partial list) | 1939-09-28 (New York, Studio 3; snippet) | UCSB DAHR, Victor matrix BS-041363 https://adp.library.ucsb.edu/index.php/matrix/refer/200039273 | Bluebird B-10450 | Jelly Roll Morton (Bluebird/Victor 1939 sessions; verify at matching) |  | New Orleans jazz |
| Miff Mole and His Dixieland Orchestra |  | 1944-02-09 (snippet; four takes) | UCSB DAHR, Decca matrix N 1652 (search result) | Decca |  |  | Dixieland |
| Kid Ory's Creole Jazz Band | (not read) | 1945-02-12 (Los Angeles; Exner EX8; may be a broadcast/transcription; snippet) | syncopatedtimes.com Kid Ory page (search result) https://syncopatedtimes.com/kid-orys-creole-orchestra/ | Exner EX8 | Kid Ory & His Creole Jazz Band 1922 - 1947 |  | New Orleans |
| Sidney Bechet and His Hot Six | (not read) | 1951-11-05 (unlabelled compilation table in a search result; unconfirmed, flag) | search result, not a primary discography | | The Fabulous Sidney Bechet (JazzStandards sample) |  | New Orleans |
| Bob Crosby's Bobcats; Pete Fountain; Lizzie Miles |  | (release year only or unknown) | JazzStandards.com samples; dates not found |  | Dixieland Swing (Crosby) |  | Dixieland |

Dated candidates: 8 (counting Bechet, which is unconfirmed; 7 without it).

### 678. You Leave Me Breathless

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Tommy Dorsey (Jack Leonard) **(FIRST)** |  | 1938-04-15 (snippet) | UCSB DAHR, Victor matrix BS-022449 https://adp.library.ucsb.edu/index.php/matrix/refer/200032115 | Victor |  |  | swing |
| Jimmie Grier Orchestra |  | 1938-04-15 (snippet) | UCSB DAHR, Decca DLA 1216 https://adp.library.ucsb.edu/index.php/date/browse/1938-04-15 | Decca DLA 1216 |  |  | dance band |
| Red Norvo and His Orchestra |  | 1938-04-19 (side A) and 1938-05-02 (side B), New York (snippet; which date is this title not stated) | UCSB DAHR search result | Brunswick |  |  | swing |
| Lee Wiley with Joe Bushkin | Lee Wiley vocal, Joe Bushkin piano | 1939-03-16 ("likely", per the page's author; private acetate, never issued, so not on Spotify) | bunnyberiganmrtrumpet.com https://bunnyberiganmrtrumpet.com/2018/05/26/berigan-as-an-audience-of-one-you-leave-me-breathless-1939-lee-wiley-with-joe-bushkin/ | unissued acetate |  |  | vocal jazz (private) |
| Nat King Cole | Antonio Morelli and Dave Cavanaugh arr. | 1960-01-14 (live, Copa Room, Sands Hotel, Las Vegas; snippet) | uDiscover Music article https://www.udiscovermusic.com/stories/nat-king-cole-at-the-sands-live-album | At the Sands (Capitol; issued 2002) | At The Sands | 2:32 | live vocal jazz |
| Junior Cook Quintet | (not read) | 1991-12 | Wikipedia album article https://en.wikipedia.org/wiki/You_Leave_Me_Breathless | SteepleChase 1992 | You Leave Me Breathless |  | hard bop |
| Carmen McRae; Milt Jackson; Freddy Cole; Tardo Hammer; Mildred Bailey; Joe Kennedy Jr. |  | (release year only or unknown) | JazzStandards.com samples; dates not found |  | Here To Stay (McRae) |  |  |

Dated candidates: 5 plus the unissued Wiley acetate (fewer than 8: Jimmy Dorsey's film recording and Ozzie Nelson's Victor PBS-019199 have no date shown; DAHR direct reads blocked; no dates found for McRae, Jackson, Freddy Cole, Hammer, Bailey, Kennedy).

### 679. Tickle Toe

The Basie date is now confirmed by a second source and the personnel conflict is resolved: Phil Schaap attributes the 1940-03-19 session to the Count Basie Orchestra (not a Benny Goodman octet), with Andy Gibson as arranger. No earlier version found; the next preserved recording is the Lester Young Quintet of 1941-02-15.

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Count Basie and His Orchestra **(FIRST)** | Lester Young tenor, Harry "Sweets" Edison trumpet, Count Basie piano, Jo Jones drums; Andy Gibson arr. | 1940-03-19 (New York; matrix 26656-1) | Phil Schaap essay https://philschaapjazz.com/essays/researching-the-march-19-1940-count-basie-orchestra-recording-of-louisiana-that-led-to-exploring-tickle-toe-from-the-same-date-the-story-and-the-results ; Mosaic/discography listings | Columbia 35521 | Lester Young with Count Basie / Basie Columbia compilations (verify at matching) |  | swing |
| Lester Young Quintet | Lester Young tenor, Shad Collins trumpet, John Collins guitar | 1941-02-15 (Manhattan Center concert/broadcast; not a studio record) | Phil Schaap essay (same URL as above) | WNYC broadcast; issued later on live/private-recording compilations | (Lester Young live/private recordings compilation; verify at matching) |  | swing, live |
| Marian McPartland's Hickory House Trio | Marian McPartland piano (others not read) | 1954-09 to 1954-12 (span) | Wikipedia album article via search result https://en.wikipedia.org/wiki/Marian_McPartland_at_the_Hickory_House | Marian McPartland at the Hickory House (Capitol T574, 1955) | At The Hickory House |  | piano trio |
| Johnny Griffin and Eddie "Lockjaw" Davis Quintet | Johnny Griffin tenor, Eddie "Lockjaw" Davis tenor, Junior Mance piano, Larry Gales bass, Ben Riley drums | 1960-11-04 / 11-10 (Plaza Sound Studios, New York; snippet of Wikipedia-derived text) | Wikipedia album article via search result https://en.wikipedia.org/wiki/Tough_Tenors | Tough Tenors (Jazzland, 1960) | Tough Tenors | ~5:30 | hard bop |
| Zoot Sims | tenor | 1962 (year only; snippet; album Recado Bossa Nova) | Radio Swiss Jazz database search result https://radioswissjazz.ch/en/music-database/title/27214a5af9b26dd7f8c0d430ebe96d8de580 |  |  |  | mainstream/bossa |
| Lee Konitz and Richie Kamuca (duet) | Lee Konitz alto and tenor, Richie Kamuca tenor | 1967-09-25 (Plaza Sound Studios, New York) | Wikipedia album article via search result https://en.wikipedia.org/wiki/The_Lee_Konitz_Duets | The Lee Konitz Duets (Milestone MSP 9013, 1968) | The Lee Konitz Duets | | cool/modern duet |
| Illinois Jacquet Big Band | Illinois Jacquet (others not read) | 1987-08-19 / 08-21 (Atlantic Studios, NYC; I did not confirm "Tickle Toe" is on the original LP track list) | search result summary of AllMusic/jazzmusicarchives https://jazzmusicarchives.com/album/illinois-jacquet/jacquets-got-it | Jacquet's Got It! (Atlantic, 1988) | Jacquet's Got It | | big band swing/jump |
| Marian McPartland Hickory House Trio (reunion) | Marian McPartland piano | 1998-09 (live at Birdland; month only) | All About Jazz review via search result https://www.allaboutjazz.com/reprise-marian-mcpartland-concord-music-group-review-by-jim-santella | Reprise (Concord, 1999) | Reprise |  | piano trio, live |

Dated candidates: 8 (several rest on search-result summaries of Wikipedia/AllMusic rather than a page I read directly).

### 680. Little White Lies

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Fred Waring's Pennsylvanians (Clare Hanlon and the Waring Girls) **(FIRST)** |  | 1930-07-25 | Wikipedia song article https://en.wikipedia.org/wiki/Little_White_Lies_(1930_song) | Victor |  |  | dance band |
| Chick Webb and His Orchestra (Ella Fitzgerald) | Chick Webb drums, Beverly Peer bass, Ella Fitzgerald vocal | 1939-04-21 (New York; snippet; Wikipedia says only "spring 1939") | UCSB DAHR, Decca matrix 65446 https://adp.library.ucsb.edu/index.php/matrix/refer/2000293559 | Decca | The Chronological Classics: Ella Fitzgerald 1939 |  | swing vocal |
| Dick Haymes | | 1947-11-03 | Wikipedia song article https://en.wikipedia.org/wiki/Little_White_Lies_(1930_song) | Decca 24280 |  |  | pop vocal |
| Dinah Shore |  | 1947-12-12 | Wikipedia song article https://en.wikipedia.org/wiki/Little_White_Lies_(1930_song) | Columbia 38114 |  |  | pop vocal |
| Oscar Peterson Duo | Oscar Peterson piano, Major Holley bass | 1950-05-08 (New York) | jazzdisco.org Oscar Peterson discography https://jazzdisco.org/oscar-peterson/discography | Mercury 8926; MGC-110; Clef MGC-696; Verve | (Peterson early Mercury/Clef collection; verify at matching) |  | piano/bass duo |
| Red Norvo Trio | Red Norvo vibes, Tal Farlow guitar, Charles Mingus bass | 1950-10-31 | musicfactsdb https://musicfactsdb.com/Recording/Index/5207690 | single "Little White Lies / Move" (Discovery/Savoy), 1953 | The Savoy Sessions / The Young Rebel | 3:47 | cool/small-group swing |
| Count Basie Octet |  | (release year only or unknown) | JazzStandards.com sample; date not found (Basie's 1950 octet is described on Indiana Public Media, but no session dates were read) |  | America's #1 Band |  |  | swing |
| George Shearing; Tommy Dorsey; Stacey Kent; Frank Sinatra; Buddy Rich |  | (release year only or unknown) | JazzStandards.com samples; dates not found |  | Grand Classics (Shearing) |  |  |

Dated candidates: 6 (fewer than 8: DAHR direct reads blocked; no dates found for the Basie Octet, Shearing, Dorsey, Kent, Sinatra and Rich versions; Eartha Kitt 1963 and 1930 pop versions without dates are not jazz or undated).


## Spotify matching

Matched on 2026-11-19 with one `tracks:search` query per dated candidate (129 lines, one call, no cap or rate limit). Each track was matched by credited artist, album and length; no spotifyId was typed by hand. `tracks:verify` reported 0 recordings needing attention.

### First-recording decisions
- #666 Linger Awhile: changed to Vincent Lopez and His Hotel Pennsylvania Orchestra, OKeh matrix S-71992 (take B, master), issued on OKeh 4979 and Parlophone E 5157. DAHR (https://adp.library.ucsb.edu/index.php/matrix/refer/2000204142) dates the session to October 1923, a Syncopated Times discography to 1923-11-01; both are earlier than Bailey's Lucky Seven (Gennett 5300, 1923-11-10), Gene Rodemich (1923-11-19) and Whiteman (1923-11-22). Stored as `1923-10`, earliest-known. Not on Spotify (no hit); Bailey's Lucky Seven and Whiteman hits could not be tied to the sessions.
- #669 Wolverine Blues: changed to the New Orleans Rhythm Kings, Gennett 5102-A, Richmond, Indiana, 1923-03-13 (Syncopated Times discography; 45worlds gives the same date and a May 1923 issue; the flip side was cut 1923-03-12). It was issued at the time and precedes Morton's solo session (1923-07-18, Wikipedia). The Gene Rodemich version stays unconfirmed. On Spotify: Complete Recordings 1922-1925 (3:01); Morton is kept as an ordinary version.
- #672 I'll Take Romance: kept Rudy Vallée and His Connecticut Yankees, Victor BS-017480, 1937-12-08 (DAHR snippet). Grace Moore's own recording has no date in any source I could reach (the DAHR artist page lists her records only by title), so it cannot be ranked; note added to the firstRecording text. On Spotify (Anthology: The Deluxe Collection, 3:11).
- #676 It's a Blue World: Glenn Miller, Victor BS-043975, 1939-12-06, issued on Bluebird B-10536 (DAHR; release 1939-12-22 from the Victor card), predates Tony Martin (1939-12-19) and Kenny Baker (1939-12-22). It was already the catalogue's first recording; confirmed. On Spotify (Complete Bluebird RCA Victor Recordings Vol. 4, 3:18).
- #664 Sonny Boy: Al Jolson's session date refined to 1928-08-20 (DAHR snippet, Brunswick LAE250, Brunswick 4033). Not on Spotify with a certain match (see below).
- #667 In a Little Spanish Town: Whiteman's session corrected to 1926-09-03 (DAHR snippet BVE-36067). Not on Spotify with a certain match.
- #675 When a Woman Loves a Man: changed to Richard Himber, Victor BS-81957, 1934-03-19 (DAHR snippet); song year changed from 1938 to 1934. On Spotify (Volume 1: Isn't It Fair 1932-1934, 3:12).
- Other first recordings on Spotify: #661 Barnet, #665 Krupa, #670 Columbo, #673 Harris, #678 Dorsey, #679 Basie, #680 Waring, #672 Vallée. Not found or not matched: #662 Ash, #663 Noble, #668 Elman/Kreisler, #671 Hylton, #674 Kalmár.

### Per tune (matched / left out)
- 661 (8): Barnet (Complete Jazz Series 1937-1939, 2:57), Norvo (Nuances by Norvo Vol. 5, 2:59), Baker (Chet Baker Sings, 2:59), Sinatra (3:42), Davis (Mood to Be Wooed, 3:28), Holiday (Lady in Satin, 3:00), Christy (3:08), Krall (3:44). Left out: Clinton (compilation tracks of 3:18 and 3:20 cannot be tied to Victor 26151), Todd (3:00 to 3:02 compilations), Shore (2:32 to 2:54, three unlinked compilations).
- 662 (3): Lunceford (For Dancers Only, 2:41), Eldridge (Complete Verve Studio Sessions, 2:50), Vaughan/Eckstine (3:15). Left out: Crosby (four different tracks of 2:11 to 2:55), Waring (no matching track), Ash, Reisman and James (year-only, not queried).
- 663 (4): Crosby (1931-1933 chronological set, 3:10), Davis (4:10), Sinatra (3:22), Franklin (3:14). Left out: Noble (the hits run 3:54 and 4:30, too long for the 78), Zabach and World Saxophone Quartet (no hit), Redding (year only).
- 664 (3): Tormé (Great Entertainers 1946-1954, 2:47; date from one discography snippet), Baker/Pepper (The Route, 3:58; date from a CD blurb), Tjader (3:30). Left out: Jolson (all hits are 3:06 to 3:12 compilations, and the 1946 remakes cannot be told apart), Bernie, Wolverines (no hit).
- 665 (6): Krupa (2:45), Hope/Ross (2:35), Guaraldi (3:56), Ross/Mulligan (2:25), Tormé (2:59), Vaughan (2:15). Left out: Goodman (the 3:09 track credits Martha Tilton and the session cannot be confirmed).
- 666 (3): Henderson (Jazz & Blues on Edison Vol. 2, 4:00), Vaughan 1957 (Swingin' Easy, 1:00), Hines (In New Orleans, 6:15). Left out: Lopez and Rodemich (no hit), Bailey (only a 1927-dated compilation), Whiteman (2:41 to 2:48 versions, no way to tell the 1923 session), Vaughan 1953 (the 2:02 tracks cannot be assigned).
- 667 (2): Revelers (3:25), Carter (2:45). Left out: Whiteman (3:04 to 3:13 compilations), Berigan (the Spotify title says 11-23-37 while the Berigan site gives 1937-12-23, so unresolved), Crawford (no hit).
- 668 (2): Smith (title shows 11-17-43, 2:32), Peterson (2:50). Left out: Tatum (the hits are 1950s Pablo solos), Malneck (no hit), Elman/Kreisler (classical).
- 669 (3): NORK (3:01, first), Morton 1923 (Classics 1923/24, 3:22), Armstrong (Decca Singles, 3:13). Left out: Morton 1927 (only a Take 1 on Birth of the Hot, issued take unclear), Hodes (no matching Blue Note track), Armstrong/Dukes (the Spotify album date 1960-04-30 is earlier than the cited session 1960-05-24).
- 670 (8): Columbo (3:35), Bailey (2:49), Wilson/Horne (title shows 09-16-41, 3:23), Eckstine (2:55), Como (3:29), Ink Spots (3:00), Carter (3:49), Hawkins/Webster (4:12). Left out: James Brown (not jazz).
- 671 (4): Sinatra (2:57), Fitzgerald (4:08), Baker (3:09), Peterson 1970 (5:05). Left out: Hylton, Matthews (no hit).
- 672 (3): Vallée (3:11, first), Renaud (4:32), Roach (4:31). Left out: Moore (undated), Christy (mono and stereo remakes of 2:19 to 2:21 cannot be assigned to the 1954 session), Varro (album date unknown).
- 673 (6): Harris (title shows Recorded December 1920, 3:00, first), Peterson (2:29), Baker (2:39), Desmond (4:45), Jones (2:25), Franklin (3:02). Left out: Stitt (no hit).
- 674 (3): Holiday (Take 1, 3:10), Tormé (5:11), Vaughan (3:26). Left out: Kalmár, Whiteman (no hit).
- 675 (6): Himber (3:12, first), Duchin (3:28), Holiday (2:23), Lincoln (4:26), Fitzgerald (3:51), Lee (4:10). Left out: Tatum (takes A and B, issued take unknown), Dardanelle (no hit).
- 676 (4): Miller (3:18, first), Hampton (78 rpm take, 2:59), Garland (5:34), Sinatra (2:49). Left out: Martin (2:40 to 2:44 compilations), Baker (no hit).
- 677 (1): Chicago Footwarmers (2:49). Left out: Prince's Band (Spotify album date 1914-04-07 is earlier than the 1914-07-31 session), Morton (2:11 to 2:59, several versions), Mole, Ory (compilations not tied to the session), Victor Military Band (no hit).
- 678 (3): Dorsey (title shows 04-15-38, 2:52, first), Cole (live, 2:31), Cook (12:09). Left out: Norvo 1938 (the DAHR citation has no page URL in the notes), Grier (no hit).
- 679 (6): Basie (The Real Kansas City, 2:35, first), McPartland 1954 (2:57), Griffin/Davis (5:27), Konitz/Kamuca (2:55), Jacquet (7:12), McPartland 1998 (5:11). Left out: Lester Young 1941 (broadcast, not tied to a track).
- 680 (5): Waring (feat. Clare Hanlon, 3:00, first), Webb (2:53), Shore (2:23), Peterson (3:06), Norvo (3:47). Left out: Haymes (2:35 and 3:13 versions cannot be told apart).

Verify exceptions needed: none (all 83 recordings passed). Doubtful but kept: #661 Norvo (compilation), #662 Lunceford (several 2:41 compilations), #663 Crosby, #664 Tormé and Baker/Pepper (single-source dates), #666 Henderson and Vaughan 1957 (1:00), #667 Revelers (3:25), #670 Bailey, #673 Harris, #680 Waring.

## Doubts pass (Nov 2026)

- **#662 Easter Parade** (the brief says #663): `year` 1933 is later than the first recording "Smile and Show Your Dimple" (Sam Ash, 1918), the same melody under another title. Left as is, for the user to decide.
- **#674 Gloomy Sunday:** `year` 1936 (Sam Lewis's English lyric) is later than the first recording (Pal Kalmar, 1935) and the composition (1933). Left as is, for the user to decide.
