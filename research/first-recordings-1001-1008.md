# Research notes: first recordings and recording dates (#1001–#1008, swing-dance extras)

Data file: [`src/data/songs-1001-1008.ts`](../src/data/songs-1001-1008.ts). Written December 2026.

**Status:** Spotify matching done 2026-12-04 (34 recordings, 6 first recordings). Query lines in `.matching/extras/1001-1008/queries.txt`, output in `search.txt` / `verify.txt` there.

## Method

- Web research only; no Spotify calls. Sources read: Wikipedia (Minnie the Moocher, Blackbirds of 1928, Side by Side, Jammin' the Blues, Midnight Symphony, Duke Ellington Meets Coleman Hawkins, The Count Basie Story), the Internet Archive 78rpm page for Keynote K-619, Bandcamp track pages (Crytzer, Carolina Reapers Swing), MusicFactsDB, Jazzomat, originals.be, and the in-repo notes research/modern-swing-bands.md (release dates of Hot Swing Sextet, Jazz Dreamers, Reverent Juke, Brooks Prumo, Le Dancing Pepa, Jonathan Stout).
- DAHR dates come from search-result summaries only (direct fetches 403; cited as adp.library.ucsb.edu). Rows marked "(snippet)" rest on a search summary only. Rows marked "released YYYY" use the original release year.
- Sites that refused: Discogs (403), SecondHandSongs (403), AllMusic (403), Smithsonian collections (403), DAHR (403), MusicBrainz (bot check), soloflight.cc (expired certificate, not bypassed). Not retried. Nothing on fetched pages asked for any action.
- None of the eight titles is already in the catalog (grep of src/data/songs-*.ts: only "Bugle Call Rag", "My Little Suede Shoes" and "Shoe Shine Boy" resemble them, all different tunes).

## Per-song findings

### 1001. Benny's Bugle: `earliest-known`
Benny Goodman (credit "B. Goodman"; Discogs summaries also list Basie). Benny Goodman Sextet with Cootie Williams, Georgie Auld, Count Basie, Charlie Christian, Artie Bernstein, Harry Jaeger; Columbia matrix CO 29030, 1940-11-07, Columbia 35901 (backed "As Long As I Live"). Date from discography listings via search (a Columbia listing, 45worlds); Discogs/Smithsonian 403. MusicBrainz lists broadcast versions (WNEW Make Believe Ballroom 1940-11-19, Mutual/Madison Square Garden 1941-05-28) and two Charlie Christian "No. 1 / No. 2" takes, undated. A February 1940 Christian listing for the title was seen in one summary but conflicts and is not used.
- Facts: Sextet with Basie, 1940; Columbia 78 coupling; broadcasts survive; the Hot Swing Sextet and Brooks Prumo Orchestra play it.
- Dated candidates: 6 (fewer than 8: few recordings of this tune exist; Shazam lists unnamed 2004 "Universe" and 2015 "Tim Gill Music" tracks, not counted).

### 1002. Dickie's Dream: `earliest-known`
Count Basie, Lester Young. Count Basie's Kansas City Seven, New York, 1939-09-05 (Jazzomat, MusicBrainz, NYPL via search). Named for Dicky Wells. One search summary pairs it with "Lester Leaps In" on Vocalion 5118 but its date line was wrong, so the issue number is unverified.
- Dated candidates: 6 (fewer than 8: few recordings found; a 1996 Columbia/Legacy This Is Jazz compilation is a reissue).

### 1003. Big Shoe: `earliest-known`
**Identification:** the only recorded "Big Shoe" I could find is Jimmy Hamilton's tune on Johnny Hodges' Verve session of 1958-08-14 (Side by Side, Wikipedia). Searches for a 1930s–40s Lindy hop tune with this title found nothing (the 1937 "Big Apple" and "Lindy Hop" titles are different). If the Lindy scene means another tune, this entry is wrong; flag for the user.
- Dated candidates: 2 (fewer than 8: one original recording; only one modern cover, by Jazz Dreamers).

### 1004. Jammin' the Blues: `earliest-known`
Soundtrack for Gjon Mili's 1944 Warner Bros. short (released 1944-11-09). Recorded in Los Angeles in summer 1944: "August 1944" in Wikipedia's Lester Young article, Discogs and a Lester Young blog; Wikipedia's Midnight Symphony stub says "May 1944 jam"; a Life photo is dated 1944-10-10. Written as 1944-08. Composer credit not settled (Young per Wikipedia's film-music pages; one 1975 LP says traditional). Same name as the film, a different tune from "Midnight Symphony".
- Dated candidates: 4 (fewer than 8: the tune is essentially one film number; covers are by dance bands only).

### 1005. El Salon de Gutbucket: `earliest-known`
Composed by Charlie Shavers. First recording: Charlie Shavers and his All American Five (Shavers, Coleman Hawkins, Teddy Wilson, Billy Taylor, Denzil Best), Keynote K-619 B, matrix HL-69, 1944-10-18 (Internet Archive). Credited to Hawkins on some reissues (same recording).
- Dated candidates: 4 (fewer than 8: obscure tune; only dance-band covers found).

### 1006. Diga Diga Doo: `earliest-known`
McHugh/Fields, Blackbirds of 1928 (opened 1928-05-09; Adelaide Hall sang it). Earliest dated disc: Ellington OKeh W400859, 1928-07-10 (DAHR snippet, MusicFactsDB, Fitt Collection). Aaronson (Victor, 1928-11-07), Ellington Victor (1928-11-15), Sizzlers (Edison, 1928-11-27) follow. Adelaide Hall's record of the show songs lacks this title. Artie Shaw "Dance Program" and Lena Horne 1943 (originals.be) and Toots Thielemans 1955 were not confirmed and are not counted.
- Dated candidates: 15.

### 1007. Minnie the Moocher: `documented`
Calloway/Mills/Gaskill (Gaskill "citation needed"). Brunswick E36212, 1931-03-03 (DAHR, Wikipedia). Search summaries also mentioned Gary U.S. Bonds 1961, Barry Martin 1959, Bobby Darin 1965, The Gaylords 1955, Calloway's 1959 "Hi De Hi, Hi De Ho" re-recordings and a Chick Bullock/Mills Blue Rhythm Band Victor side (BRC-69980); none had a date I could confirm, so not counted.
- Dated candidates: 15.

### 1008. Limbo Jazz: `earliest-known`
Ellington. Duke Ellington Meets Coleman Hawkins, Van Gelder Studio, 1962-08-18 (Wikipedia); a two-part 7-inch edit (1962) is the same session. Nothing found by any other artist except Reverent Juke.
- Dated candidates: 2 (fewer than 8: little-covered Ellington original).

## Pending Spotify match

Only values read in a source are filled; blank = not found.

### 1001. Benny's Bugle
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Benny Goodman Sextet (**first**) | Cootie Williams tp, Georgie Auld ts, Count Basie p, Charlie Christian g, Artie Bernstein b, Harry Jaeger d | 1940-11-07 | Columbia matrix CO 29030 (search summaries of a Columbia listing and 45worlds https://mail.45worlds.com/vinyl/album/va7997) (snippet) | Columbia 35901 | The Benny Goodman Sextet Featuring Charlie Christian | | Swing |
| Benny Goodman Sextet, WNEW Make Believe Ballroom broadcast | | 1940-11-19 | MusicBrainz via search (crowd-edited, sole source) https://musicbrainz.org/artist/82eb0cc2-84be-44b2-8b5d-543e3a1a4003/recordings | | Charlie Christian broadcast compilations | | Swing (broadcast) |
| Benny Goodman Sextet, Mutual broadcast, Madison Square Garden | | 1941-05-28 | MusicBrainz via search (crowd-edited, sole source) same URL | | Goodman Sextet broadcast compilations | | Swing (broadcast) |
| Brooks Prumo Orchestra | | 2017-06-18 (released) | research/modern-swing-bands.md (Pass the Bounce, Bandcamp/MusicBrainz) | Pass the Bounce, 2017 | Pass the Bounce | 3:44 | Swing (modern) |
| Hot Swing Sextet | | 2018-09-21 (released) | research/modern-swing-bands.md (Bandcamp https://melodinoteproduction.bandcamp.com/album/black-market-stuff) | Black Market Stuff, 2018 | Black Market Stuff | | Swing (modern) |
| Dave Bennett, Dick Hyman, Bucky Pizzarelli | Bennett cl, Hyman p, Pizzarelli g | released 2008 | Raygum https://raygum.com/releases/7CGUgekMnnUg (Hoopla lists 2009: conflict, 2008 used for Raygum) | Arbors | Dave Bennett Celebrates 100 Years of Benny | 8:13 | Swing |

Dated candidates: 6 (fewer than 8: few recordings of this tune)

### 1002. Dickie's Dream
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Count Basie's Kansas City Seven (**first**) | Buck Clayton tp, Dicky Wells tb, Lester Young ts, Count Basie p, Freddie Green g, Walter Page b, Jo Jones d | 1939-09-05 | Jazzomat https://jazzomat.hfm-weimar.de/dbformat/synopsis/solo46.html ; NYPL/MusicBrainz via search | Vocalion/OKeh 1939–40 (issue not verified) | The Complete Decca / Columbia Basie with Lester Young | 3:09 | Swing |
| Benny Goodman Septet ("Lester's Dream") | Goodman cl, Buck Clayton tp, Lester Young ts, Charlie Christian g, Count Basie p, Walter Page b, Jo Jones d | 1940-10-28 (rehearsal, Columbia Studios) | MusicFactsDB https://musicfactsdb.com/Recording/Index/26504517 | first released 1978 | Charlie Christian: Solo Flight / Lester Young 1939-1940 | 3:18 | Swing (unissued until 1978) |
| Count Basie all-stars, The Sound of Jazz | Basie, Lester Young, Coleman Hawkins, Joe Wilder, Dicky Wells | 1957-12-05 (CBS rehearsal/recording; broadcast 12-08) | see research/first-recordings-941-960.md (billieholiday.be date for the Sound of Jazz sessions); personnel from a search summary | Columbia CL 1098 | The Sound of Jazz | | Mainstream (date for this track not directly read) |
| Count Basie Orchestra, The Count Basie Story | Joe Newman, Snooky Young, Frank Wess, Eddie "Lockjaw" Davis, Freddie Green, Sonny Payne | 1960-06-07 to 1960-07-13 (album span; one summary says 1960-07-12) | Wikipedia https://en.wikipedia.org/wiki/The_Count_Basie_Story | Roulette SRB-1, 1961 | The Count Basie Story | 4:09 | Big band swing |
| Jazz Dreamers | | 2024-01-25 (released) | research/modern-swing-bands.md | Happy Feet, 2024 | Happy Feet | | Swing (modern) |
| Le Dancing Pepa Swing Band | | 2026-08-25 (released) | research/modern-swing-bands.md (Bandcamp https://ledancingpepaswingband.bandcamp.com/album/fast-feet-society) | Fast Feet Society, 2026 | Fast Feet Society | | Swing (modern) |

Dated candidates: 6 (fewer than 8: few recordings found)

### 1003. Big Shoe
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Johnny Hodges (**first**) | Roy Eldridge tp, Lawrence Brown tb, Ben Webster ts, Billy Strayhorn p, Wendell Marshall b, Jo Jones d | 1958-08-14 | Wikipedia https://en.wikipedia.org/wiki/Side_by_Side_(Duke_Ellington_and_Johnny_Hodges_album) ; Radio Swiss Jazz https://www.radioswissjazz.ch/en/music-database/title/8643862dae1811021af833d3e8002d2b779f | Verve, 1959 | Side by Side | 5:37 | Mainstream / swing |
| Jazz Dreamers | | 2024-01-25 (released) | research/modern-swing-bands.md | Happy Feet, 2024 | Happy Feet | | Swing (modern) |

Dated candidates: 2 (fewer than 8: single original recording; identification uncertain, see findings)

### 1004. Jammin' the Blues
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Lester Young, Harry Edison, Illinois Jacquet (film soundtrack) | Marlowe Morris p, Barney Kessel g, Red Callender b, Jo Jones d | 1944-08 (summer 1944; sources conflict, see findings) | Wikipedia https://en.wikipedia.org/wiki/Jammin%27_the_Blues and Lester Young article; Discogs via search (snippet) | film released 1944-11-09 | Jammin' with Lester / The Complementary Works Vol. 6 (1944) | | Swing / mainstream |
| Jonathan Stout and his Campus Five | | 2003 (released) | research/modern-swing-bands.md | Jammin' The Blues, 2003 | Jammin' The Blues | | Swing (modern) |
| Reverent Juke | | 2018 (released) | research/modern-swing-bands.md | We Are the Juke, 2018 | We Are the Juke | | Swing (modern) |
| Jazz Dreamers | | 2024-01-25 (released) | research/modern-swing-bands.md | Happy Feet, 2024 | Happy Feet | | Swing (modern) |

Dated candidates: 4 (fewer than 8: essentially one film number; covers only by dance bands)

### 1005. El Salon de Gutbucket
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Charlie Shavers' All American Five (**first**) | Charlie Shavers tp, Coleman Hawkins ts, Teddy Wilson p, Billy Taylor b, Denzil Best d | 1944-10-18 | Internet Archive https://archive.org/details/78_el-salon-de-gutbucket_charlie-shavers-and-his-all-american-five-teddy-wilson-charle_gbia0063375b | Keynote K-619 B | Coleman Hawkins & The Trumpet Kings: Swinging Sounds of the 40s / Young Shavers | 3:09 | Swing |
| Glenn Crytzer and His Syncopators | | released 2012-10-09 | Bandcamp https://glenncrytzer.bandcamp.com/track/el-salon-de-gutbucket | Skinny Minne, 2012 | Skinny Minne | 3:53 | Swing (modern) |
| Carolina Reapers Swing | | 2018-11-07 (released) | Bandcamp https://carolinareapersswing.bandcamp.com/track/el-salon-de-gutbucket | Deal With It, 2018 | Deal With It | | Swing (modern) |
| Jazz Dreamers | | 2024-01-25 (released) | research/modern-swing-bands.md | Happy Feet, 2024 | Happy Feet | | Swing (modern) |

Dated candidates: 4 (fewer than 8: obscure tune; only dance-band covers found)

### 1006. Diga Diga Doo
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington and His Orchestra (**first**) | Irving Mills v, Barney Bigard, Johnny Hodges, Harry Carney, Fred Guy, Wellman Braud, Sonny Greer | 1928-07-10 | MusicFactsDB https://musicfactsdb.com/Recording/Index/1574043 ; DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000209645 (snippet) | OKeh 41096 | The OKeh Ellington | | Early jazz |
| Irving Aaronson and His Commanders | male vocal | 1928-11-07 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/800021935 (snippet) | Victor | Irving Aaronson | | Early jazz / dance band |
| Duke Ellington, Cotton Club Orchestra | | 1928-11-15 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/800021969 (snippet) | Victor V-38008 / Bluebird B-6305 | Duke Ellington 1928 Victor | | Early jazz |
| The Sizzlers | | 1928-11-27 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000159710 (snippet) | Edison | | | Early jazz (snippet) |
| The Mills Brothers with Duke Ellington and His Famous Orchestra | | 1932-12-22 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000650719 (snippet); Fitt Collection | Brunswick 6519 (1933) | The Complete 1932-1940 Brunswick Ellington | | Vocal group / swing |
| Tito and His Swingtette | | 1938-11-22 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200034966 (snippet) | Bluebird B-10083 | | | Swing |
| Bob Crosby and His Orchestra | | 1938-10-19 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000282889 (snippet) | Decca 2275 (parts 1 and 2) | Bob Crosby 1938 | | Swing |
| Van Alexander Orchestra | | 1938-12-27 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200035185 (snippet) | Bluebird B-10102 | | | Swing |
| Woody Herman | | released 1946 (radio shows; search summary only) | MusicFactsDB https://musicfactsdb.com/Recording/Index/21994409 (snippet) | | The Woody Herman Shows 1944-46 | | Swing (broadcast) |
| Boots Mussulli | | 1954-06-14 | Fresh Sound listing via search (snippet) https://www.freshsoundrecords.com/boots-mussulli-albums/56624-little-man-1954-1956-quartet-sessions.html | Capitol T-6506 (Stan Kenton Presents), 1955 | Little Man: 1954-1956 Quartet Sessions | | Cool / mainstream |
| Ralph Sutton and Bob Barnard | | released 1983 (search summary only) | catalogue entry via search (snippet) | | | | Mainstream |
| New Orleans Jazz Vipers (live) | | 2002 (live; search summary only) | catalogue entry via search (snippet) | | | | Revival swing |
| Hot Club of Cowtown | | 2003-05 (live, Continental Club, Austin) | MusicBrainz via search; Apple Music 2003 | Hightone, 2003 | Continental Stomp | 2:52 | Western swing / Swing (modern) |
| Reverent Juke | | 2018 (released) | research/modern-swing-bands.md | We Are the Juke, 2018 | We Are the Juke | | Swing (modern) |
| Jazz Dreamers | | 2025-11-19 (released) | research/modern-swing-bands.md | Back in Town, 2025 | Back in Town | | Swing (modern) |

Dated candidates: 15 (rows marked snippet rest on search summaries)

### 1007. Minnie the Moocher
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Cab Calloway and His Orchestra (**first**) | | 1931-03-03 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000358948 (snippet); Wikipedia https://en.wikipedia.org/wiki/Minnie_the_Moocher | Brunswick 6074 | Cab Calloway: Minnie the Moocher (The Ho De Ho Song) | 3:00 | Swing |
| Five Rhythm Kings (Washboard Rhythm Kings) | | 1931-04-02 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/800033342 (snippet) | Victor | | | Early jazz |
| Earl Jackson and His Musical Champions (Mills Blue Rhythm Band) | | 1931-04-28 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000233821 (snippet) | Melotone M-12164 | | | Early jazz / swing |
| Cab Calloway and His Cotton Club Orchestra | | 1933-12-18 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/800043549 (snippet) | Victor | Cab Calloway Victor sessions | | Swing |
| Jimmy Carroll and His Orchestra | | released 1953 | Wikipedia https://en.wikipedia.org/wiki/Minnie_the_Moocher | Bell | | | Big band |
| The Cherokees | | released 1967 | Wikipedia; https://poparchives.com.au/the-cherokees/minnie-the-moocher | Go!! (Melbourne) | | | Beat / Other |
| Commander Cody and His Lost Planet Airmen | | released 1975 | Wikipedia | Warner Bros., Tales from the Ozone | Tales from the Ozone | | Western swing / rock |
| Cab Calloway (disco version) | | released 1978 | Wikipedia | | | | R&B / disco |
| The Blues Brothers with Cab Calloway | | released 1980 | Wikipedia | Atlantic, soundtrack | The Blues Brothers (Original Soundtrack) | | Rhythm and blues |
| Reggae Philharmonic Orchestra | | released 1988 | Wikipedia | | | | Reggae |
| Big Bad Voodoo Daddy | | released 1998 | Wikipedia | Americana Deluxe | Americana Deluxe | | Swing (modern) |
| Band from TV (Hugh Laurie) | | released 2006 | Wikipedia | | | | Other |
| Big Bad Voodoo Daddy | | released 2009 | Wikipedia | How Big Can You Get? The Music of Cab Calloway | How Big Can You Get? | | Swing (modern) |
| Robbie Williams | | released 2013 | Wikipedia | Swings Both Ways | Swings Both Ways | | Vocal pop / swing |
| Reverent Juke | | 2020 (released; band site says 2021) | research/modern-swing-bands.md | A Night With the Jukes | A Night With the Jukes | | Swing (modern) |

Dated candidates: 15 (Wikipedia-dated covers carry the year only)

### 1008. Limbo Jazz
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Duke Ellington and Coleman Hawkins (**first**) | Ray Nance cnt, Johnny Hodges as, Harry Carney bs, Lawrence Brown tb, Aaron Bell b, Sam Woodyard d | 1962-08-18 | Wikipedia https://en.wikipedia.org/wiki/Duke_Ellington_Meets_Coleman_Hawkins | Impulse!, 1963 | Duke Ellington Meets Coleman Hawkins | 5:14 | Mainstream / swing |
| Reverent Juke | | 2020 (released; band site says 2021) | research/modern-swing-bands.md | A Night With the Jukes | A Night With the Jukes | | Swing (modern) |

Dated candidates: 2 (fewer than 8: little-covered Ellington original)

## Spotify matching

One throttled `tracks:search` run over all 54 lines (no cap or rate-limit stop), then `tracks:verify 1001-1008`: 0 flags.

- **1001 Benny's Bugle (3):** Goodman Sextet 1940-11-07 (first; Columbia's The Genius of the Electric Guitar, 3:04); Brooks Prumo (Pass the Bounce, 3:44); Hot Swing Sextet (Black Market Stuff, 3:06). Left out: the 1940/1941 broadcasts (every hit is the Columbia side, no broadcast release found); Dave Bennett (no hit).
- **1002 Dickie's Dream (5):** Kansas City Seven 1939-09-05 (first; "78rpm Version" on The Columbia, OKeh & Vocalion Sessions Vol. 2, 3:10); The Sound of Jazz 1957-12-05 (Columbia 2000 CD, 5:52); The Count Basie Story 1960 (4:09); Jazz Dreamers (3:54); Le Dancing Pepa (2:34). Left out: Goodman Septet "Lester's Dream" (no hit).
- **1003 Big Shoe (2):** Hodges 1958-08-14 (first; Side By Side 2025 remaster, 5:38); Jazz Dreamers (4:03).
- **1004 Jammin' the Blues (3):** Jonathan Stout (3:42); Reverent Juke (2:04); Jazz Dreamers (3:07). Left out: the 1944 film soundtrack. The hits are "Lester Young & Helen Humes, Original Mix" on a budget album, and "Live ver." tracks on a Japanese collection; neither can be tied to the film session.
- **1005 El Salon de Gutbucket (3):** Shavers 1944-10-18 (first; The Keynote Jazz Collection Vol. 5, 2:57); Crytzer (Skinny Minne (Live), 3:53, matches Bandcamp); Jazz Dreamers (2:42). Left out: Carolina Reapers Swing (no hit).
- **1006 Diga Diga Doo (6):** Mills Brothers/Ellington 1932-12-22 (take A, Ellington In Order Vol. 5, 3:04); Bob Crosby 1938-10-19 (both 78 parts joined, 5:41); Boots Mussulli 1954-06-14 (Fresh Sound's Little Man, 2:46); Hot Club of Cowtown 2003-05 (Continental Stomp; recorded 10-12 May 2003 per a library catalogue record, so the date is now a session month, not a release year); Reverent Juke (2:30); Jazz Dreamers (2:49). Left out: **the 1928 Ellington first recording**. "Ellington In Order, Volume 2 (1928-30)" has one "Diga Diga Doo" (2:59), but the OKeh (July) and Victor (November) 1928 versions can't be told apart, and the album page answered 403. "A Nite at the Cotton Club" (budget) was left out for the same reason. Also left out: Aaronson, Sizzlers, Tito, Van Alexander, Woody Herman, Sutton/Barnard (no hit); "Jazz Pigalle, Live Indeed 2002" (a different band from the New Orleans Jazz Vipers).
- **1007 Minnie the Moocher (10):** Calloway 1931-03-03 (first; Cab Calloway and His Orchestra 1930-1931, 3:12); Five Rhythm Kings 1931-04-02 (3:09); Calloway Victor 1933-12-18 (take 2, RCA's The First Label in Jazz, 3:32); Calloway with Jimmy Carroll, Bell 1953 (Bell 1006, September 1953 per 45worlds; Wikipedia: cleaned-up lyrics); The Cherokees 1967 (Go Records Complete Collection, 2:23); Commander Cody 1975; Blues Brothers soundtrack 1980 (Calloway sings); Big Bad Voodoo Daddy 2009; Robbie Williams 2013; Reverent Juke (A Night With the Jukes). Left out: Earl Jackson/Mills Blue Rhythm Band 1931 ("Mills Blue Rhythm Band 1931" has four "Minnie the Moocher" tracks, so the Melotone side can't be picked out); the 1978 disco remake (no clean hit); BBVD 1998 (Americana Deluxe has no such track; only the 2009, 1994 and live versions turned up); Reggae Philharmonic, Band from TV (no hit).
- **1008 Limbo Jazz (2):** Ellington/Hawkins 1962-08-18 (first; original Impulse! album, 5:15); Reverent Juke (3:43).
