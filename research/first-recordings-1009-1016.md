# Research notes: first recordings and recording dates (#1009–#1016, swing-dance extras)

Data file: [`src/data/songs-1009-1016.ts`](../src/data/songs-1009-1016.ts). Written December 2026.

**Status:** Spotify matching done 2026-12-05 (27 recordings, 7 first recordings). Query lines, search and verify output in `.matching/extras/1009-1016/`.

## Method

- Web research only; no Spotify calls. Sources read: Wikipedia (The Atomic Mr. Basie, Chairman of the Board, First Time! The Count Meets the Duke, Bourbon Street Parade, Shad Collins), jazzdisco.org (Prestige 1961, Kenny Burrell discography), gkrp.net (Krupa Brunswick 8284), MusicFactsDB, Radio Swiss Jazz database pages, the Elsie Carlisle website, Bandcamp track pages (B# Big Band, George Gee), shuffleprojects.com, Ethan Hein's "Waiting for Benny", a Willie Humphrey blog, and the in-repo notes research/modern-swing-bands.md (release dates of Reverent Juke, Le Dancing Pepa).
- DAHR dates (Fletcher Henderson, Goodman Victor, Barbarin, Pete Fountain, Armstrong/Fitzgerald, Leon's Lone Star Cowboys, Goodman Sextet) come from search-result summaries only; direct fetches answered 405. Cited as adp.library.ucsb.edu. Rows marked "(snippet)" rest on those summaries. Rows marked "released YYYY" use the original release year.
- Sites that refused: DAHR (405), jazzmusicarchives.com (403), raygum.com (403). One Radio Swiss Jazz URL gave 404. SecondHandSongs, Discogs, AllMusic and MusicBrainz were not fetched. Not retried. Nothing on fetched pages asked for any action.
- Grep of src/data/songs-*.ts: none of the eight tunes is in the catalog ("A Smooth One" appears only as a Johnny Hodges album title in songs-161-170.ts; "Splanky" only as a mention in songs-291-300.ts; Big John Patton is a person).

## Per-song findings

### 1009. Rock-a-Bye Basie: `earliest-known`
Basie, Lester Young and Shad Collins credited (MusicFactsDB, NYPL; Wikipedia's Shad Collins article gives Collins as writer). Basie orchestra, New York, 1939-03-19 per Mosaic's discography (via search) and a Jazz Legends listing; MusicFactsDB says 19 May 1939 (conflict, month probably an error; its first-release year is 1997). Vocalion issue number not found. Francis Bay's Bay Big Band, Swingin' High (Omega OSL 26), recorded at the Brussels World's Fair, 1958 (blog; no day).
- Dated candidates: 4 (fewer than 8: few recordings found).

### 1010. Bolero at the Savoy: `earliest-known`
**Identification:** the tune is Gene Krupa's, not Chick Webb's: Brunswick 8284, matrix LA-1758-A, session 1938-12-01 (gkrp.net), issued 1939; writers Biondi, Mundy, Carpenter, Krupa; vocal Irene Daye. The Webb association is only the Savoy Ballroom name. A Basie/Helen Humes version is listed by MusicFactsDB as "19 May 1939", first released 1990; that database gives the same day for other titles, so the year only is used. Columbia 36726 (1944) is a reissue. A Krupa 1941–42 re-recording was mentioned in a search summary but not confirmed. Brooks Prumo Orchestra has it on one of three albums (Pass the Bounce, This Year's Kisses, Good Bait) per research/modern-swing-bands.md; the album could not be identified, so it is not counted.
- Dated candidates: 2 (fewer than 8: few recordings found; modern-band version undated).

### 1011. Splanky: `earliest-known`
Neal Hefti. The Atomic Mr. Basie, Capitol Studios NYC, 1957-10-21/22 (Wikipedia), Roulette, Jan 1958. Pages saying 1954 or "November 1957" contradict Wikipedia and are not used. Real Group (Radio Swiss Jazz, 1998, album One For All), Sam Burckhardt (2002-12-04), Big Band Connection (2004-10-29), George Gee (recorded 2005, shuffleprojects), Jumping Notes (2008), B# Big Band with Wycliffe Gordon (released 2019-12-09). Basie live versions (Live at the Sands, Tilburg 1971) exist but were not dated.
- Dated candidates: 7 (fewer than 8: remaining versions undated in sources read).

### 1012. Bourbon Street Parade: `earliest-known`
Paul Barbarin. Atlantic session NYC 1955-01-07 (DAHR via search; Willie Humphrey blog agrees, Capitol Studios), Atlantic EP 546 / LP 1215. Composition year: 1949 (Wikipedia) vs 1954 (64 Parishes). **Unresolved:** Wikipedia says Wilbur de Paris recorded it in 1952, and a CD review mentions an unreleased 1953 Barbarin version; neither could be confirmed, so the earliest documented date is used. Louis Cottrell Jr.'s album Bourbon Street (recorded 1961-01-26/27, AllMusic via search) is counted but the track was not confirmed on it. Dukes of Dixieland album year 1958 (release). Pete Fountain, Decca L 14362, 1967-01-30 (DAHR via search); his earlier L 12814 has no date. Chris Barber (1957 per a SecondHandSongs mention), Hirt, Armstrong, Marsalis, Connick, Preservation Hall and Hot Sardines were not dated.
- Dated candidates: 5 (fewer than 8: many versions found but undated).

### 1013. Big John's Special: `earliest-known`
Horace Henderson (DAHR; one discography credits Fletcher). Fletcher Henderson Decca 38600, 1934-09-11. Goodman: Camel Caravan 1937-11-16 (Verve discography via search), Carnegie Hall 1938-01-16 (Wikipedia), Victor BS-023508, 1938-05-28 (DAHR via search; Victor 25871). Erskine Hawkins' 'Bama State Collegians (ARC 19824, probably Sept 1936 by neighbouring matrices) has no stated date, not counted.
- Dated candidates: 5 (fewer than 8: few other versions).

### 1014. Who Walks In When I Walk Out: `earliest-known`
Music Al Goodhart and Al Hoffman, words Ralph Freed (1933). Elsie Carlisle, Decca F 3838, 1934-01-02. Ray Noble and Al Bowlly 1934-02-01 (MusicBrainz via search, crowd-edited, sole source). US versions of 1934 (Whiteman with Ramona, Victor BS-81269; Rollini) have no confirmed date. Bob Wills 1935-09-24 (snippet; a 1936 link was unverified). Leon's Lone Star Cowboys, Decca 61782, 1937-02-14. Armstrong and Fitzgerald, Decca L 6529, 1951-11-23 (DAHR via search).
- Dated candidates: 6 (fewer than 8: few jazz covers found).

### 1015. Blues in Hoss' Flat: `earliest-known`
Frank Foster (Basie co-credit). Chairman of the Board, Universal Studios Chicago, 1958-03-04 (Wikipedia per-track list). A blog says 28 March 1958; conflict, Wikipedia used. Basie/Ellington, First Time!, 1961-07-06 (Wikipedia; bonus track on the 1999 reissue). Basie orchestra live, Basie Is Back, 2005-10-28 (MusicBrainz via search, crowd-edited, sole source). George Gee Swing Orchestra, Swingin' Away (released 1999-11-01). B# Big Band (released 2019-12-09). Sammy Davis Jr., Turrentine and Gene Harris were named by a blog but not found or dated.
- Dated candidates: 6 (fewer than 8: other covers undated).

### 1016. A Smooth One: `earliest-known`
Benny Goodman Sextet, Columbia CO 29942, 1941-03-13 (DAHR and MusicFactsDB via search). Personnel in sources conflict; Basie is not on this side (his name belongs to "Benny's Bugle"). "Waiting for Benny" jam, same period, undated. Jack McDuff 1961-07-14 (jazzdisco Prestige 1961), Kenny Burrell 1966-12-15/16 (jazzdisco), Hazy Osterwald 1992-07-04 (Radio Swiss Jazz). Cab Calloway (1944), Erroll Garner (1955), Gene Roland/Clark Terry (DAHR) were named in search results without usable dates.
- Dated candidates: 5 (fewer than 8: other covers undated).

## Pending Spotify match

Only values read in a source are filled; blank = not found.

### 1009. Rock-a-Bye Basie
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Count Basie and His Orchestra (**first**) | Buck Clayton, Shad Collins tp, Lester Young, Buddy Tate ts, Freddie Green g, Walter Page b, Jo Jones d | 1939-03-19 | Mosaic via search https://www.mosaicrecords.com/lester-young-1936-1940-okeh-recordings-mosaic-records/ (snippet; MusicFactsDB https://musicfactsdb.com/Recording/Index/10595828 says 1939-05-19) | Vocalion (number not found) | Rock-A-Bye Basie (1939-1940) / The Complete Decca-Columbia Basie | 3:02 | Swing |
| Bay Big Band, Francis Bay | | 1958 (released; recorded at Brussels World's Fair) | https://artworkbymanicmark.blogspot.com/2025/01/rock-bye-basie-swingin-high-francis-bay.html | Omega OSL 26 | Swingin' High | | Big band swing |
| Reverent Juke | | 2024-12-01 (released) | research/modern-swing-bands.md (https://reverentjuke.be/the-band) | Jukin' around, 2024 | Jukin' around | | Swing (modern) |
| Le Dancing Pepa Swing Band | | 2026-08-25 (released) | research/modern-swing-bands.md (https://ledancingpepaswingband.bandcamp.com/album/fast-feet-society) | Fast Feet Society, 2026 | Fast Feet Society | | Swing (modern) |

Dated candidates: 4 (fewer than 8: few recordings found)

### 1010. Bolero at the Savoy
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Gene Krupa and His Orchestra (**first**) | Irene Daye voc, Jimmy Mundy arr | 1938-12-01 | gkrp.net https://www.gkrp.net/?p=10615 ; 45worlds https://mail.45worlds.com/78rpm/record/8284us | Brunswick 8284, 1939 | Gene Krupa compilations (Bolero at the Savoy) | 2:43 | Swing |
| Count Basie and His Orchestra | Helen Humes voc, Basie p, Lester Young, Buddy Tate ts | 1939 (day unverified; MusicFactsDB sole source, "19 May 1939") | https://musicfactsdb.com/Recording/Index/5676415 | first released 1990 | The Chronological Classics: Count Basie 1939, Vol. 2 | | Swing |

Dated candidates: 2 (fewer than 8: few recordings found; Brooks Prumo version undated)

### 1011. Splanky
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Count Basie and His Orchestra (**first**) | | 1957-10-21 / 10-22 | Wikipedia https://en.wikipedia.org/wiki/The_Atomic_Mr._Basie | Roulette, Jan 1958 | The Atomic Mr. Basie | 3:35 | Big band swing |
| The Real Group (Katarina Stenström voc) | Margareta Jalkéus arr | 1998 | Radio Swiss Jazz https://www.radioswissjazz.ch/fr/base-de-donnees-musicale/titre/16875acf713a2b87e75e4f2cc5becbf5bacc2 (snippet) | | One For All | | Vocal group |
| Sam Burckhardt | Doug Angelaccio, Juli Wood, Chuck Parrish, Jason Wick, Pete Benson, Kyle Asche, Marlene Rosenberg, Corey Radford | 2002-12-04 | Radio Swiss Jazz https://www.radioswissjazz.ch/en/music-database/title/5861d0c3c555c83e8cd1250cf4a326c93d31 | Airway Records | A Walk In Time | | Mainstream |
| Big Band Connection | Bernhard "Schugi" Schoch cond | 2004-10-29 | Radio Swiss Jazz https://www.radioswissjazz.ch/en/music-database/title/18398dbc8930d1f11434579554cdc7a44996e | | Ya Gotta Try ... | | Big band |
| George Gee Swing Orchestra | | 2005 | Shuffle Projects https://shuffleprojects.com/?p=5000 | Hop Spot compilation, 2012 | Let's Do The Hop | | Swing (modern) |
| Jumping Notes Dixieland Band | | 2008 | Radio Swiss Jazz https://radioswissjazz.ch/de/musikdatenbank/titel/129144b7bf147e92836c64f89aa44da123e28 | Elite Special Jazz | Lover Come Back To Me | | Dixieland |
| B# Big Band, Wycliffe Gordon | | released 2019-12-09 | Bandcamp https://bbigband.bandcamp.com/track/splanky | | United In Swing | | Swing (modern) |

Dated candidates: 7 (fewer than 8: other versions undated)

### 1012. Bourbon Street Parade
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Paul Barbarin and His New Orleans Jazz Band (**first**) | John Brunious tp, Bob Thomas tb, Willie Humphrey cl, Lester Santiago p, Danny Barker bjo/voc, Milt Hinton b, Paul Barbarin d | 1955-01-07 | DAHR via search; https://williehumphrey.blogspot.com/2020/05/paul-barbarins-atlantic-album.html ; https://www.jazzdisco.org/atlantic-records/discography-1955/ | Atlantic EP 546, LP 1215 | New Orleans Jazz (Atlantic) / Atlantic Jazz: New Orleans | | New Orleans jazz |
| Wilbur de Paris | | 1952 (year per Wikipedia; label unconfirmed) | https://en.wikipedia.org/wiki/Bourbon_Street_Parade | | Wilbur De Paris and his Rampart Street Ramblers | | New Orleans revival |
| Dukes of Dixieland | | released 1958 (album year, snippet) | AllMusic via search https://www.allmusic.com/album/bourbon-street-parade-mw0000111860 | Audio Fidelity | On Bourbon Street | | Dixieland |
| Louis Cottrell Trio | | 1961-01-26 / 01-27 (album Bourbon Street; track not confirmed) | AllMusic via search (https://discover.library.unt.edu/catalog/b6822888 for the album) (snippet) | | Bourbon Street | | New Orleans jazz |
| Pete Fountain | | 1967-01-30 | DAHR via search https://adp.library.ucsb.edu/index.php/matrix/refer/2000344803 (snippet) | Decca | Pete Fountain's New Orleans | | New Orleans clarinet |

Dated candidates: 5 (fewer than 8: many versions found but undated)

### 1013. Big John's Special
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Fletcher Henderson and His Orchestra (**first**) | Horace Henderson p/arr, Lawrence Lucie g, Elmer James b, Walter Johnson d | 1934-09-11 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000286713 (snippet); Syncopated Times https://syncopatedtimes.com/fletcher-henderson-orchestra | Decca 214 | Fletcher Henderson 1934 compilations | | Swing |
| Benny Goodman and His Orchestra, Camel Caravan broadcast | | 1937-11-16 | Verve discography via search https://www.jazzdisco.org/verve-records/discography-1944-1946/ (snippet) | MGM E-3789 | Benny Goodman Camel Caravan broadcasts | | Swing (broadcast) |
| Benny Goodman Orchestra, Carnegie Hall | | 1938-01-16 | Wikipedia https://www.wikipedia.org/wiki/Carnegie_Hall_Jazz_Concert | Columbia, 1950 | The Famous 1938 Carnegie Hall Jazz Concert | 3:48 | Swing (live) |
| Benny Goodman Orchestra | | 1938-05-28 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200032471 (snippet; 45worlds agrees) | Victor 25871 | Benny Goodman Victor compilations | | Swing |
| Le Dancing Pepa Swing Band | | 2026-08-25 (released) | research/modern-swing-bands.md | Fast Feet Society, 2026 | Fast Feet Society | | Swing (modern) |

Dated candidates: 5 (fewer than 8: few other versions)

### 1014. Who Walks In When I Walk Out
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Elsie Carlisle (**first**) | | 1934-01-02 | https://www.elsiecarlisle.com/?p=5301 | Decca F 3838 | Elsie Carlisle compilations | | Dance-band vocal |
| Ray Noble and His Orchestra | Al Bowlly voc | 1934-02-01 | MusicBrainz via search, crowd-edited, sole source https://musicbrainz.org/recording/feba7e63-eae2-4c2f-aac3-4350731c2246 | HMV / Victor 24594 | The Ray Noble Hits Collection | | Dance band |
| Bob Wills and His Texas Playboys | Leon McAuliffe | 1935-09-24 | search snippet of oldtimeblues.net / discography (snippet) | Vocalion | Bob Wills compilations | | Western swing |
| Leon's Lone Star Cowboys | | 1937-02-14 | DAHR via search https://adp.library.ucsb.edu/index.php/matrix/refer/2000289895 (snippet) | Decca 5377 | Leon's Lone Star Cowboys compilations | | Western swing |
| Louis Armstrong, Ella Fitzgerald | Dave Barbour orch, Hank Jones p | 1951-11-23 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000272952 (snippet) | Decca L 6529 | Ella and Louis / Decca singles | 2:20 | Vocal jazz |
| Le Dancing Pepa Swing Band | | 2020-02-21 (released) | research/modern-swing-bands.md | Dancin' in Storyville, 2020 | Dancin' in Storyville | | Swing (modern) |

Dated candidates: 6 (fewer than 8: few jazz covers found)

### 1015. Blues in Hoss' Flat
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Count Basie and His Orchestra (**first**) | | 1958-03-04 | Wikipedia https://en.wikipedia.org/wiki/Chairman_of_the_Board_(album) | Roulette R 52032, 1959 | Chairman of the Board | 3:13 | Big band swing |
| Duke Ellington, Count Basie | | 1961-07-06 | Wikipedia https://en.wikipedia.org/wiki/First_Time!_The_Count_Meets_the_Duke | bonus track, 1999 reissue | First Time! The Count Meets the Duke | 3:13 | Big band swing |
| George Gee Swing Orchestra | | released 1999-11-01 | Bandcamp https://zortmusic.bandcamp.com/track/blues-in-hoss-flat | | Swingin' Away | | Swing (modern) |
| Count Basie Orchestra, live | | 2005-10-28 | MusicBrainz via search, crowd-edited, sole source https://musicbrainz.org/recording/e612572f-f053-4962-8eef-9db6cc6c1546 | | Basie Is Back | | Big band swing |
| B# Big Band, Wycliffe Gordon | | released 2019-12-09 | Bandcamp https://bbigband.bandcamp.com/track/blues-in-hoss-flat | | United In Swing | | Swing (modern) |
| Le Dancing Pepa Swing Band | | 2020-02-21 (released) | research/modern-swing-bands.md | Dancin' in Storyville, 2020 | Dancin' in Storyville | | Swing (modern) |

Dated candidates: 6 (fewer than 8: other covers undated)

### 1016. A Smooth One
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Benny Goodman Sextet (**first**) | Goodman cl, Charlie Christian g (sources conflict on the rest) | 1941-03-13 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000598953 (snippet); MusicFactsDB https://musicfactsdb.com/Recording/Index/1470351 | Columbia matrix CO 29942 | The Benny Goodman Sextet Featuring Charlie Christian | | Swing |
| Brother Jack McDuff | Harold Vick ts, Grant Green g, Joe Dukes d | 1961-07-14 | jazzdisco https://www.jazzdisco.org/prestige-records/discography-1961/ | Prestige PRLP 7220, 1962 | Goodnight, It's Time To Go | | Soul jazz |
| Kenny Burrell Quartet | Phil Woods sax, Ron Carter b, Grady Tate d | 1966-12-15 / 12-16 | jazzdisco https://jazzdisco.org/kenny-burrell/discography | Verve V6-8656, 1967 | A Generation Ago Today | | Mainstream |
| Hazy Osterwald and The Swing Makers | | 1992-07-04 | Radio Swiss Jazz https://www.radioswissjazz.ch/en/music-database/title/3431239f3b6a41d940e1b73038fa15a99cf9 | Downtown Records, 1992 | Tribute To Benny Goodman | | Swing |
| Le Dancing Pepa Swing Band | | 2020-02-21 (released) | research/modern-swing-bands.md | Dancin' in Storyville, 2020 | Dancin' in Storyville | | Swing (modern) |

Dated candidates: 5 (fewer than 8: other covers undated)

## Spotify matching

One throttled `tracks:search` run over all 40 lines (no cap or rate-limit stop), then `tracks:verify 1009-1016`: 0 flags after one justified exception (`a-smooth-one--benny-goodman-sextet-1941`: the 78 title is spelled "A Smo-o-o-oth One"). MusicBrainz mirror links in these notes were rewritten to musicbrainz.org.

- **1009 Rock-a-Bye Basie (3):** Basie 1939 (first; Columbia's The Essential Count Basie Vol. I, 3:00; March vs May conflict kept in the note); Reverent Juke (Jukin' around, 2:52); Le Dancing Pepa (2:40). Left out: Bay Big Band (no hit).
- **1010 Bolero at the Savoy (2):** Krupa/Irene Daye 1938-12-01 (first; "Original", 2:43, the same length as the Brunswick side; the other Krupa hits are 1941-46 remakes); Basie/Helen Humes, dated by year only (MusicFactsDB sole source), from the Columbia, OKeh & Vocalion Sessions set ("78rpm Version", 3:00). The "first released 1990" in the table conflicts with that title, so no original release is given.
- **1011 Splanky (4):** Basie 1957-10 (first; The Atomic Mr Basie, 3:37); The Real Group 1998 (3:47); Jumping Notes 2008 (Spotify: "The Jumping Notes", same album, 4:33); B# Big Band with Wycliffe Gordon 2019 (3:54). Left out: Burckhardt, Big Band Connection, George Gee (no hit).
- **1012 Bourbon Street Parade (2):** Barbarin 1955-01-07 (first; original Atlantic album, 5:58); Louis Cottrell Trio 1961-01 (album Bourbon Street, 2:59). Left out: Wilbur de Paris (several hits, but the 1952 year is unconfirmed and the album is unknown); Dukes of Dixieland ("On Bourbon Street" not found; the hits are other albums); Pete Fountain (only compilation hits; he recorded it more than once).
- **1013 Big John's Special (4):** Fletcher Henderson 1934-09-11 (first; Fletcher Henderson 1934, "Big John Special", 2:55); Goodman Carnegie Hall 1938-01-16 (3:44); Goodman Victor 1938-05-28 (Bumblebee Stomp (1937-1939), 3:16); Le Dancing Pepa (2:29). Left out: the Camel Caravan 1937 broadcast (no hit).
- **1014 Who Walks In When I Walk Out (3):** Ray Noble/Al Bowlly 1934-02-01 (The HMV Sessions 1930-1934 Vol. 11, 3:07; MusicBrainz sole source, flagged); Ella Fitzgerald and Louis Armstrong 1951-11-23 (The Complete Decca Singles Vol. 4, 2:20); Le Dancing Pepa (3:17). Left out: the Elsie Carlisle first recording (no hit); Leon's Lone Star Cowboys (no hit); Bob Wills 1935 (Spotify has it, but the date rests on a search snippet with no citable page).
- **1015 Blues in Hoss' Flat (5):** Basie 1958-03-04 (first; Chairman of the Board, 3:13); Ellington and Basie 1961-07-06 (First Time!, 3:12); Count Basie Orchestra 2005-10-28 (Basie Is Back, 4:54; MusicBrainz sole source); B# Big Band (3:11); Le Dancing Pepa (3:07). Left out: George Gee (no hit).
- **1016 A Smooth One (4):** Goodman Sextet 1941-03-13 (first; Columbia Jazz, 3:16); Jack McDuff 1961-07-14 (original Prestige album, 10:47); Kenny Burrell 1966-12 (original Verve album, 4:02); Le Dancing Pepa (3:22). Left out: Hazy Osterwald (the only hit was Harry Skoler's 1996 tribute, a different band).
