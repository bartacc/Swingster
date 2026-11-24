# Research notes: first recordings and recording dates (#861–#880, LIGHT tier)

Data file: [`src/data/songs-861-880.ts`](../src/data/songs-861-880.ts). Written November 2026.
Spotify matching done 2026-11-21, finished 2026-11-22 (the first run stopped at a rate limit).
**Status: matched; see "Spotify matching" at the end.**

## Method

Sources: the JazzStandards.com stub pages (credits, year, audio samples), Wikipedia song/album articles,
UCSB DAHR matrix pages, and a few discography blogs found by web search. ClassicJazzStandards.com has no page
for any tune in this batch. Dates are session dates; day-level disagreement is shortened to the month.
`earliest-known` = earliest dated recording found; no source here calls any recording the first, so there are
no `documented` entries. Search-result summaries were the main way pages were read; day-level dates from
blogs are flagged.

Extended research (November 2026): the candidate tables were extended toward 8–12 dated versions per tune. Sources
read: Wikipedia song and album articles (recording dates, track lengths, personnel), jazzdisco.org (Bud Powell,
Miles Davis and Dizzy Gillespie catalogs), Michael Minn’s Sarah Vaughan discography, billieholiday.be, the
Chiaroscuro and percyfaith.info pages, and DAHR matrix pages as shown in search results. Where a date is a
search-result snippet or an album year taken from a Wikipedia list that does not say “recorded” or “released”, the
row says so. “released YYYY” rows use the original issue year only. One DAHR matrix page answered 403 and was not
retried, and no other DAHR page was fetched afterwards. MusicBrainz was used once, through a search snippet
(874 Django Reinhardt), and is flagged as crowd-edited, sole source; no Discogs or MusicBrainz mirror is cited.
Challenges found, following the rule that only a record issued at the time counts as first: 874 (Hackett 1921
Columbia session never released, so Edward Allen 1921-07-05 is first), 876 (Powell’s January 1947 Deluxe session
was issued only in 1949, so Monk 1947-10-24 stays first), 869 (the 1941 Sun Valley Serenade outtake was unissued
at the time, so Miller/Eberle 1942-05-20 is first). 866’s 1946-11-12 Gillespie session is shown on jazzdisco only
under a 1973 LP, so its issue at the time is unconfirmed. Tunes still under 8 dated versions say why in their
“Dated candidates” line.

## Per-song findings

- **861 Wild Man Blues** (`earliest-known`): Johnny Dodds’ Black Bottom Stompers 1927-04-22 (blog + jazz.com, single-source); Armstrong Hot Seven 1927-05-07 (blog); Morton Red Hot Peppers 1927-06-04 (DAHR BVE-38629).
- **862 My Reverie** (`earliest-known`): Larry Clinton/Bea Wain 1938-07-16 (DAHR BS-024049). Melody from Debussy’s Rêverie. Crosby 1938-10-14 (Wikipedia).
- **863 For Sentimental Reasons** (`earliest-known`): Deek Watson & the Brown Dots, Manor, 1945 (Wikipedia; vocal-group sites say recut Sept 1946, catalog numbers disagree). No session day. King Cole Trio session date not found (charted 1946-11-22).
- **864 Maybe You’ll Be There** (`null`): Gordon Jenkins/Charles LaVere, Decca 24403, charted 1948-06-11; no session date found. Wikipedia mentions a 1948 Billie Holiday version, undated.
- **865 I’ll Close My Eyes** (`earliest-known`): Johnny Desmond with Page Cavanaugh Trio 1946-12-06 (DAHR). A 1945 Dorothy Squires version (Reid’s original words) is listed in a Wikipedia-derived list but unverified and undated. JazzStandards.com credits “William Gordon Reid” (Billy Reid).
- **866 I Waited for You** (`earliest-known`, year only): Gillespie big band 1946 with Kenny Hagood; no day. Check an Armstrong/Gillespie discography (Classics 1946 volume).
- **867 New Orleans** (`earliest-known`): Bennie Moten 1932-12-13 (DAHR BS-74850). Casa Loma version exists, undated. Carmichael/Ella Logan 1938-10-18.
- **868 Conception** (`earliest-known`, year only): Shearing 1949 (Lewis Porter article). Miles Davis “Conception/Deception” Birdland 1950-06-30. Powell live 1953, studio 1955 (Norgran) per Wikipedia. Authorship disputed (Powell/Shearing).
- **869 At Last** (`earliest-known`): Glenn Miller/Ray Eberle 1942-05-20, Victor 27934-B (Wikipedia). Extended research (Nov 2026): the unreleased 1941 Sun Valley Serenade outtake was not issued at the time (first issued 1954), so it does not count as the first recording; the table matches this. Etta James 1960 (single release Nov 15, 1960; sessions Jan–Oct 1960).
- **870 Jim** (`earliest-known`): Dinah Shore 1941-05-09 (DAHR BS-063876); Jimmy Dorsey 1941-08-01 (Wikipedia).
- **871 Yours Is My Heart Alone** (`earliest-known`): Richard Tauber, “Dein ist mein ganzes Herz,” 1929-10-03 (Wikipedia) or 10-04 (DAHR); month used. Crosby 1940-03-22, Sinatra/Tommy Dorsey 1940-03-25.
- **872 Bad and the Beautiful** (`null`): no dated early recording found; film year given as 1952 or 1953 by different sources (JazzStandards.com says 1953).
- **873 My Honey’s Lovin’ Arms** (`earliest-known`): the Virginians, Victor B-26241, 1922-03 (DAHR gives 3/9 and 3/22). Isham Jones ~1922-07, Crumit 1922-08-15.
- **874 The World Is Waiting for the Sunrise** (`earliest-known`): Extended research (Nov 2026): Edward Allen, Edison 80667, 1921-07-05 (Wikipedia). Charles Hackett’s earlier Columbia session 1921-03-09 (DAHR, Columbia 79783) was never released, so it does not count. Isham Jones ~1922-07; Les Paul & Mary Ford 1951-07.
- **875 Bohemia After Dark** (`earliest-known`, year only): Kenny Clarke Savoy album, sessions 1955-06-28 and 1955-07-14; track-by-date not known. No earlier Pettiford version checked.
- **876 Off Minor** (`earliest-known`): Monk Trio 1947-10-24, Blue Note 547 (Blue Note history blog; Wikipedia’s Complete Blue Note Recordings). Extended research (Nov 2026): Bud Powell’s trio session of 1947-01-10 (jazzdisco, matrix 2996) was cut for Deluxe and issued only in 1949 on Roost, so it does not count as the first recording; the table matches this.
- **877 You’ll Never Know** (`earliest-known`): Dick Haymes/Song Spinners 1943-05-27. Faye film soundtrack predates (film out 1943-03-11), undated.
- **878 The Best Is Yet to Come** (`earliest-known`): Tony Bennett 1960-07-30 (Bennett discography blog). Sinatra/Basie 1964-06-09.
- **879 Triste** (`earliest-known`, year only): Jobim, Wave, sessions 1967-05-22/23/24 and 06-15 (one source). Earlier Brazilian versions not checked.
- **880 Haunted Heart** (`null`): Jo Stafford/Paul Weston and Perry Como were the hits (1948); no session dates found.

## Pending Spotify match

Blank cells mean the value was not found in a source I read. “partial” = date only partly confirmed.

### 861. Wild Man Blues
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Johnny Dodds’ Black Bottom Stompers (FIRST)** | with Louis Armstrong | 1927-04-22 | DAHR Brunswick matrix C796-C797 (https://adp.library.ucsb.edu/index.php/matrix/refer/2000235460); also Dippermouth blog / jazz.com. One discography gives 04-21 for the other session of that week; most list 04-22 for this title | Brunswick (issued at the time; later Melotone M12027) | Highlights From His Decca Years (JS sample; check before matching) | | early jazz |
| Louis Armstrong Hot Seven | Johnny Dodds cl, Lil Hardin Armstrong p, Johnny St. Cyr bj, Baby Dodds d | 1927-05-07 | DAHR OKeh matrix W80848 (https://adp.library.ucsb.edu/index.php/objects/refer/256686) | OKeh 8474 | Satchmo: A Musical Autobiography (JS sample) | | early jazz |
| Jelly Roll Morton’s Red Hot Peppers | Stump Evans, Quinn Wilson, Baby Dodds | 1927-06-04 | DAHR BVE-38629 | Victor (Bluebird reissue) | Greatest Hits (JS sample) | | early jazz |
| Sidney Bechet / New Orleans Feetwarmers | Sidney De Paris tp, Sandy Williams tb (per one discography entry) | 1940-06-04 | DAHR Victor matrix BS-051224 (https://adp.library.ucsb.edu/index.php/matrix/refer/200044829) | Victor / Bluebird | The Complete Sidney Bechet (check before matching) | | trad/swing |
| Roy Eldridge Duo | | (date unconfirmed) | | | Little Jazz Giant (JS sample) | | swing |
Dated candidates: 4 (fewer than 8: after about ten searches/pages no further dated versions with a readable source; a Roy Eldridge Little Jazz Four Paris version (a listing gave 1951-03-29) was seen only in a snippet with an incomplete date and is not counted).

### 862. My Reverie
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Larry Clinton / Bea Wain (FIRST)** | | 1938-07-16 | DAHR BS-024049 | Victor 26006 | | | swing/dance band |
| Bing Crosby | | 1938-10-14 | Wikipedia | | | | vocal |
| Mildred Bailey & Her Orchestra | | 1938-09-14 (snippet; compilation listing, not verified on a primary page) | https://musicfactsdb.com/Recording/Index/22998545 | | The Complete Columbia Recordings of Mildred Bailey (check before matching) | | swing vocal |
| Glenn Miller / Ray Eberle | | 1938-09-27 (DAHR; Wikipedia’s Glenn Miller Orchestra article says 09-07, conflict, 09-27 used) | DAHR Victor matrix BS-027410 (https://adp.library.ucsb.edu/index.php/matrix/refer/200033796) | Bluebird B-7853 | The Complete Glenn Miller and His Orchestra (JS sample) | | swing |
| Tony Bennett | Al Cohn ts (tracks 1 and 4 only, per Wikipedia), Chuck Wayne g | 1954-08-06 / 1954-12-22 (two sessions, track not known) | https://en.wikipedia.org/wiki/Cloud_7_(album) | Cloud 7 (1955-02-25) | Cloud 7 | 2:17 | vocal jazz |
| Sonny Rollins | Red Garland p, Paul Chambers b, Philly Joe Jones d | 1956-05-24 | https://en.wikipedia.org/wiki/Tenor_Madness | Prestige, Oct 1956 | Tenor Madness | 6:08 | hard bop |
| Ella Fitzgerald | | released 1961 (session date not found) | https://en.wikipedia.org/wiki/My_Reverie | Verve, Clap Hands, Here Comes Charlie! | Clap Hands, Here Comes Charlie! | | vocal jazz |
| Sarah Vaughan | | released 1963 (session date not found) | https://en.wikipedia.org/wiki/My_Reverie | Sarah Slightly Classical | Sarah Slightly Classical | | vocal jazz |
| Dizzy Gillespie | | | | | Birks Works: The Verve Big-Band Sessions (JS sample) | | bebop/big band |
Dated candidates: 8 (two are release-year rows, Ella and Vaughan; Gillespie undated and not counted)

### 863. For Sentimental Reasons
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Deek Watson & Brown Dots (FIRST, year only)** | Joe King, lead | 1945 | Wikipedia | Manor | | | vocal group |
| Ella Fitzgerald & Delta Rhythm Boys | | 1946-08-29 | DAHR Decca matrix 73669, search snippet (https://adp.library.ucsb.edu/index.php/matrix/refer/2000301886; page itself returned 403 when fetched, not retried; Wikipedia gives 1947) | Decca 23670 | The War Years (1941-1947) or similar (check before matching) | | vocal swing |
| King Cole Trio | | released 1946 (session date not found; one search snippet gave 1946-09-30 without a page I could cite) | https://en.wikipedia.org/wiki/(I_Love_You)_For_Sentimental_Reasons | Capitol 304 (charted 1946-11-22) | The Unforgettable Nat King Cole (JS sample) | | vocal/piano trio |
| Eddy Howard | | (undated; charted 1947-01-10) | | Majestic 1071 | The Best Of The Mercury Years (JS sample) | | pop |
| Sam Cooke | | released 1957 (session date not found) | https://en.wikipedia.org/wiki/(I_Love_You)_For_Sentimental_Reasons | Keen single | check before matching | | soul/pop |
| Vera Lynn | | released 1961 (album Yours) | https://en.wikipedia.org/wiki/(I_Love_You)_For_Sentimental_Reasons | Yours | Yours (check before matching) | | pop vocal |
| Dean Martin | | released 1962 (album Cha Cha de Amor) | https://en.wikipedia.org/wiki/(I_Love_You)_For_Sentimental_Reasons | Cha Cha de Amor | Cha Cha de Amor | | pop vocal |
| Marvin Gaye & Mary Wells | | released 1964 (album Together) | https://en.wikipedia.org/wiki/(I_Love_You)_For_Sentimental_Reasons | Together | Together | | soul |
| Dexter Gordon | | (date unconfirmed; one snippet says 1972, another listing 1971, album The Jumpin' Blues was recorded about 1970, so conflicting) | | Prestige | The Art Of The Ballad (JS sample) | | hard bop |
| Kurt Elling | | | | | Live In Chicago (JS sample) | | contemporary vocal |
Dated candidates: 7 (fewer than 8: Watson year-only; King Cole, Cooke, Lynn, Martin, Gaye/Wells are release-year rows; Gordon, Howard, Elling undated)

### 864. Maybe You’ll Be There — `earliest-known` (changed in sweep: was null)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Gordon Jenkins (earliest found; first not established) | Charles LaVere, vocal | 1947-02-27 (DAHR Decca matrix L 4366, see Sweep; the table row had said "not found") | https://adp.library.ucsb.edu/index.php/matrix/refer/2000270789 | Decca 23864, later 24403 | | | pop |
| Billie Holiday | | 1948-12-15 (billieholiday.be lists it as a broadcast, type BC; not issued at the time, later on JUTB 3037 etc.) | https://billieholiday.be/song/0181_maybe_you'll_be_there.html | issued later (Swing House / AFRS) | Lady Day box (check before matching) | 3:28 | vocal jazz, broadcast |
| Kay Starr | | released 1954 (album In a Blue Mood) | https://en.wikipedia.org/wiki/Maybe_You%27ll_Be_There | In a Blue Mood | In a Blue Mood (check before matching) | | vocal |
| June Christy | Pete Rugolo, arr. | 1955-07-26 / 1956-01-09, 16, 23, 30 / 1956-05-23 (track not known) | https://en.wikipedia.org/wiki/The_Misty_Miss_Christy | Capitol, 1956-07-30 | The Misty Miss Christy | 2:52 | cool/West Coast vocal |
| Frank Sinatra | Gordon Jenkins, arr. | 1957-04-10 to 1957-05-01 (track not known) | https://en.wikipedia.org/wiki/Where_Are_You%3F_(Frank_Sinatra_album) | Capitol, 1957-09-02 | Where Are You? | 3:07 | vocal |
| Jane Morgan | | released 1958 (album The Day The Rains Came) | https://en.wikipedia.org/wiki/Maybe_You%27ll_Be_There | The Day The Rains Came | check before matching | | pop vocal |
| Donna Hightower | | released 1958 (album Take One!) | https://en.wikipedia.org/wiki/Maybe_You%27ll_Be_There | Take One! | Take One! (check before matching) | | vocal jazz |
| Joni James | | released 1959 (album 100 Strings and Joni) | https://en.wikipedia.org/wiki/Maybe_You%27ll_Be_There | 100 Strings and Joni | check before matching | | pop vocal |
| Etta Jones | | released 1961 | https://en.wikipedia.org/wiki/Maybe_You%27ll_Be_There | Something Nice | Something Nice | | vocal jazz |
| Diana Krall | | released 2002 (Live in Paris) | https://en.wikipedia.org/wiki/Maybe_You%27ll_Be_There | Live in Paris | Live in Paris | | contemporary |
| Bob Dylan | | released 2016 (Fallen Angels) | https://en.wikipedia.org/wiki/Maybe_You%27ll_Be_There | Fallen Angels | Fallen Angels | | pop/standards |
Dated candidates: 11 (Gordon Jenkins and Christy, Sinatra with session dates; Billie Holiday is a broadcast; Starr, Morgan, Hightower, James, Jones, Krall, Dylan are release-year rows)
Unissued flag: the Billie Holiday 1948 entry is a broadcast issued only later, so it never counts as a first recording; the Jenkins Decca issue is a record issued at the time.
- **Sweep:** was null. DAHR (search snippets): Decca matrix L 4366, Gordon Jenkins Orchestra, vocal Charlie LaVere, 1947-02-27, Los Angeles, issued Decca 23864 (with “Linda”, L 4365), later Decca 24403. No earlier version found. Set to `earliest-known`. Sources: https://adp.library.ucsb.edu/index.php/matrix/refer/2000270789 , https://adp.library.ucsb.edu/index.php/objects/refer/318971

### 865. I’ll Close My Eyes — `earliest-known` (changed in sweep: was Johnny Desmond 1946)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Johnny Desmond / Page Cavanaugh Trio (FIRST found)** | | 1946-12-06 | DAHR | Victor | | | pop vocal |
| Dinah Washington | | 1956-12 (partial, album recording month) | musicalphabet.com | The Swingin’ Miss “D” | Dinah Washington For Lovers (JS sample) | | vocal jazz |
| Andy Russell | | 1947 (year per Wikipedia; recorded or released not stated) | https://en.wikipedia.org/wiki/I%27ll_Close_My_Eyes_(song) | | check before matching | | pop vocal |
| Sarah Vaughan | | 1957 (year per Wikipedia; recorded or released not stated) | https://en.wikipedia.org/wiki/I%27ll_Close_My_Eyes_(song) | | check before matching | | vocal jazz |
| Connie Francis | | 1959 (recorded; album My Thanks To You, 1959) | https://en.wikipedia.org/wiki/I%27ll_Close_My_Eyes_(song) | My Thanks To You | My Thanks To You (check before matching) | | pop vocal |
| Blue Mitchell | Wynton Kelly p, Sam Jones b, Roy Brooks d | 1960-08-25 | https://en.wikipedia.org/wiki/Blue%27s_Moods | Riverside, 1960 | Blue's Moods | 5:56 | hard bop |
| Cannonball Adderley | Ernie Wilkins arr., Wynton Kelly p, Nat Adderley tp et al. | 1961-02-28 / 05-09 / 05-15 (track not known) | https://en.wikipedia.org/wiki/African_Waltz | Riverside, 1961 | African Waltz (JS sample) | 3:42 | big band/Latin-tinged |
| Marilyn Michaels | | 1965 (year per Wikipedia; recorded or released not stated) | https://en.wikipedia.org/wiki/I%27ll_Close_My_Eyes_(song) | | check before matching | | vocal |
| Jimmy Scott | | | | Roost matrix 1241 | Over The Rainbow (JS sample) | | vocal |
| Jimmy Smith | | | | | Organ Grinder Swing (JS sample) | | soul jazz/organ |
Dated candidates: 9 (Squires year-only; Russell, Vaughan, Michaels year-only as the Wikipedia list gives only a year; Jimmy Scott and Jimmy Smith undated)
- **Sweep:** the old entry was Johnny Desmond, 1946-12-06. Wikipedia’s song article lists “Dorothy Squires (1945)” with the original Billy Reid words; 45worlds listings (via search) show Parlophone F.2102 and Australian Parlophone A7531 (1945, matrix CE-11404-1). No session date found, but 1945 is clearly before every dated version, so changed to Squires, `1945`, `earliest-known`. Source: https://en.wikipedia.org/wiki/I%27ll_Close_My_Eyes_(song)

### 866. I Waited for You
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Dizzy Gillespie Orchestra (FIRST found)** | Kenny Hagood, vocal; Milt Jackson vib, John Lewis p, Ray Brown b, James Moody ts | 1946-11-12 (matrix 5788) | jazzdisco.org Dizzy Gillespie catalog (https://www.jazzdisco.org/dizzy-gillespie/catalog/). Issue at the time NOT confirmed: jazzdisco lists only Prestige P-24030 "In The Beginning" (1973) for this take, so this may be a later issue (check Musicraft) | Prestige 1973 per jazzdisco (original issue unclear) | check before matching | | bebop big band |
| Dizzy Gillespie (Paris, with strings) | Arnold Ross p, Joe Benjamin b, Bill Clark d, Jo Boyer / Daniel White arr. | 1952-04-05 | https://www.jazzdisco.org/dizzy-gillespie/catalog/ | Verve MGV-8015, "Dizzy And Django" (1956 or later) | Dizzy And Django - Jazz From Paris (check before matching) | | bebop/strings |
| Dizzy Gillespie quintet | Lalo Schifrin p, Leo Wright as, Elek Bacsik g, Charlie Ventura ts | 1962 (day not given; the earlier "1962-05" was the release month) | https://en.wikipedia.org/wiki/Dizzy_on_the_French_Riviera | Philips, 1962-05 | Dizzy on the French Riviera (JS sample was Ballads V - Take Five, check before matching) | 2:44 | hard bop/Latin, live |
| Chet Baker | Doug Raney g, Niels-Henning Ørsted Pedersen b | 1979 | https://www.allsolos.com/tune/1022/i-waited-for-you | | The Touch of Your Lips | | cool |
| Paul Motian & the Electric Bebop Band | Joshua Redman ts | 1992-04 | https://musicalphabet.com/tag/i-waited-for-you | JMT, Feb 1993 | Paul Motian and the Electric Bebop Band | | post-bop |
| Joe Lovano | Hank Jones p, George Mraz b, Paul Motian d | 2002-06 | https://musicalphabet.com/tag/i-waited-for-you | Blue Note, May 2003 | I’m All For You | | contemporary |
| Horace Parlan | | | | | In Copenhagen (JS sample) | | hard bop |
Dated candidates: 6 (fewer than 8: after about eight pages/searches the Art Blakey Jazz Messengers Cafe Bohemia version was found but its date was not on a page I could read, and Parlan is undated). Doubtful: the 1946 first recording; a search snippet also listed a "Charlie Parker 1945-12-17" version in a database I could not verify

### 867. New Orleans
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Bennie Moten’s KC Orchestra (FIRST found)** | Jimmy Rushing, vocal | 1932-12-13 | DAHR BS-74850 | Victor | Band Box Shuffle (JS sample) | | Kansas City swing |
| Hoagy Carmichael / Ella Logan | Perry Botkin Orchestra | 1938-10-18 | DAHR LA1733 | Brunswick | | | vocal |
| Casa Loma Orchestra | vocal by Hutchenrider | 1932 (about two weeks after Moten, i.e. late December, per one article; no day) | https://syncopatedtimes.com/casa-loma-orchestra-a-vanguard-of-swing (label and matrix not found) | | check before matching | | swing band |
| Teddi King | | released 1954 (Miss Teddi King) | https://en.wikipedia.org/wiki/New_Orleans_(Hoagy_Carmichael_song) | Miss Teddi King | check before matching | | vocal jazz |
| Hoagy Carmichael (Hoagy Sings Carmichael) | | 1956 (recorded; no day) | https://en.wikipedia.org/wiki/Hoagy_Sings_Carmichael (via search snippet) | Pacific Jazz | Hoagy Sings Carmichael | 3:55 | vocal/jazz |
| Al Hirt | Marty Paich, arr. | 1962-09-04 / 09-05 (search summary of Wikipedia) | https://en.wikipedia.org/wiki/Our_Man_in_New_Orleans | RCA Victor LPM-2607, 1963 | Honey In The Horn / Our Man in New Orleans | | trad/pop |
| Stampeders | | released 1975 (Steamin') | https://en.wikipedia.org/wiki/New_Orleans_(Hoagy_Carmichael_song) | Steamin' | check before matching | | rock |
| Wynton Marsalis | Marcus Roberts p | 1986 (snippet; album Marsalis Standard Time, Vol. I) | https://www.allsolos.com/tune/221/new-orleans | Columbia | Marsalis Standard Time, Vol. I (check before matching) | | contemporary jazz |
| Marian McPartland trio | | | | | Reprise (JS sample) | | mainstream |
Dated candidates: 8 (Teddi King, Stampeders are release-year rows; Casa Loma, Carmichael 1956 and Marsalis year-only; McPartland undated)

### 868. Conception
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **George Shearing Quintet (FIRST found, year only)** | | 1949 | Lewis Porter | | The Shearing Sound -1949 (JS sample) | | cool/bop |
| Miles Davis sextet (“Conception/Deception”, Birdland broadcast) | Fats Navarro tp, Charlie Parker as, Walter Bishop Jr. p, Curly Russell b, Art Blakey d (per jazzdisco entry for the Alto LP) | 1950-06-30 (jazzdisco block; Wikipedia’s Conception article gives a February 1950 New York broadcast, conflict) | https://www.jazzdisco.org/miles-davis/catalog/ ; https://en.wikipedia.org/wiki/Conception_(song) | Alto AL 701 (1970s): NOT issued at the time | | | cool, broadcast |
| Miles Davis | Jackie McLean as, Sonny Rollins ts, Walter Bishop p, Tommy Potter b, Art Blakey d | 1951-10-05 | https://www.jazzdisco.org/miles-davis/catalog/ | Prestige (jazzdisco lists PRLP 7013, 1956+; Wikipedia says The New Sounds, 1951) | Miles Davis and Horns / Conception (check before matching) | | bebop/hard bop |
| Bud Powell (Club Kavakos live) | Charles Mingus b, Roy Haynes d | 1953-04-05 | https://www.jazzdisco.org/bud-powell/catalog/ | Elektra Musician E1-60030 (later): NOT issued at the time | Inner Fires (check before matching) | | bebop, live |
| Bud Powell (studio) | George Duvivier b, Art Taylor d | 1955-04-25 | https://www.jazzdisco.org/bud-powell/catalog/ | Norgran MGN-1077 (1956) | Piano Interpretations By Bud Powell / The Complete Bud Powell On Verve (JS sample) | | bebop |
| Bill Evans | Teddy Kotick b, Paul Motian d | 1956-09-18 / 09-27 (track not known) | https://en.wikipedia.org/wiki/New_Jazz_Conceptions | Riverside RLP 12-223 (1957-02) | New Jazz Conceptions (JS sample) | 4:47 | post-bop |
| Bud Powell (Stockholm trio) | Torbjorn Hultcrantz b, Sune Spangberg d | 1962-04 or 1962-09 | https://www.jazzdisco.org/bud-powell/catalog/ | SteepleChase SCCD 30007/9 (1992) | Budism (check before matching) | | bebop, live |
| Bud Powell (Birdland) | John Ore b, J.C. Moses d | 1964-09-30 | https://www.jazzdisco.org/bud-powell/catalog/ | Mythic Sound MS 6009-2 (later) | Return To Birdland (check before matching) | | bebop, live |
| Clifford Brown | | | | | Overnight In Paris (JS sample) | | hard bop |
Dated candidates: 8 (Shearing year-only; the Birdland 1950, Powell 1953 and 1962, 1964 rows are live/unissued-at-the-time recordings and could be dropped at the matching step; Clifford Brown undated). First-recording check: Shearing's 1949 MGM record (a 45worlds listing shows MGM 78 issues in 1950) stands; the 1949 date has no day. Miles Davis's "Deception" (Birth of the Cool, 1950-03-09, issued only on Capitol T-762 in 1957) is a rewrite and later than Shearing anyway.

### 869. At Last — `earliest-known` (sweep changed 1942 Victor to the 1941 outtake; extended research reverts to the 1942 Victor record because the outtake was unissued at the time)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Glenn Miller & Orchestra, Sun Valley Serenade outtake (earlier, NOT issued at the time: not counted as first) | Pat Friday and John Payne, dubbed vocal refrain | 1941 (Fox sessions 1941-03-24 to 1941-05-03; no day) | https://dennismspragg.com/wp-content/uploads/2025/03/Sun-Valley-Serenade.pdf ; https://en.wikipedia.org/wiki/At_Last_(song) | issued only later (RCA Victor LPT-3064, 1954 per Wikipedia; TCF-72/73 issue date unconfirmed) | | | swing, film |
| **Glenn Miller / Ray Eberle (FIRST issued)** | | 1942-05-20 (Hollywood) | https://en.wikipedia.org/wiki/At_Last_(song) | RCA Victor 27934-B, 1942 | Glenn Miller Orchestra (JS sample) | | swing |
| Ray Anthony | | released 1952 (chart success 1952, No. 2) | https://en.wikipedia.org/wiki/At_Last_(song) | label not stated | check before matching | | dance band |
| Nat King Cole | | 1956-12-28 (partial, one blog) | blog | | Songs From The Heart (JS sample) | | vocal |
| Etta James | Riley Hampton, arr. | 1960-01 to 1960-10 (album sessions; track not known) | https://en.wikipedia.org/wiki/At_Last! | Argo, 1960-11-15 | At Last! | 3:02 | R&B/soul |
| Gene Watson | | 1991 (recording year) | https://en.wikipedia.org/wiki/At_Last_(song) | | check before matching | | country |
| Celine Dion | | released 2002-11 | https://en.wikipedia.org/wiki/At_Last_(song) | Epic, A New Day Has Come | A New Day Has Come | | pop |
| Beyoncé | | released 2008-11 (single; Wikipedia’s infobox and body disagree on exact day) | https://en.wikipedia.org/wiki/At_Last_(song) | Columbia, Cadillac Records soundtrack | Cadillac Records (Music from the Motion Picture) | | R&B/soul |
| Ann Hampton Callaway | | | | | At Last (JS sample) | | contemporary vocal |
| Diane Schuur | | | | | The Best of Diane Schuur (JS sample) | | contemporary vocal |
Dated candidates: 8 (counting the 1941 outtake, which is not an issued first recording; 7 without it. Ray Anthony, Dion, Beyoncé are release rows; Watson and the Fox outtake year-only; Ann Hampton Callaway and Schuur undated)
Challenge: the sweep's first recording (1941 Fox outtake) is not an issued record at the time (Wikipedia: unissued, first issued 1954), so the first issued recording is Miller/Eberle, Victor 27934-B, 1942-05-20 (the pre-sweep value). Doubtful: Spragg's booklet lists the Fox discs TCF-72/73; if those were issued in 1941-42 the outtake would count again.
- **Sweep (superseded by the challenge above: the 1941 outtake was unissued at the time, so Victor 1942-05-20 is the first again):** the old entry was the Victor studio record of 1942-05-20. Dennis Spragg’s Sun Valley Serenade booklet (PDF, read) lists the Fox studio sessions “March 24, 1941 through May 3, 1941” and among them “AT LAST … Dubbed vocal refrain by Pat Friday and John Payne”, issued on 20th Century-Fox TCF-72/73, RCA Victor EPBT-3064 / LPT-3064 and later CDs. Wikipedia says the outtake was first issued on RCA Victor’s 1954 soundtrack LP. Because it was later issued, it counts; changed to `1941`, `earliest-known` (no day within the session span). Source: https://dennismspragg.com/wp-content/uploads/2025/03/Sun-Valley-Serenade.pdf

### 870. Jim
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Dinah Shore (FIRST found)** | Paul Wetstein orch. | 1941-05-09 | DAHR BS-063876 | Bluebird B-11204 | | | pop vocal |
| Jimmy Dorsey | Bob Eberly, Helen O'Connell, vocals | 1941-08-01 | https://en.wikipedia.org/wiki/Jim_(song) | Decca 3963 (1941-09-20) | | | swing |
| Billie Holiday / Teddy Wilson Orchestra | | 1941-08-07 | DAHR Columbia matrix 31002 (https://adp.library.ucsb.edu/index.php/matrix/refer/2000472186); also https://billieholiday.be/song/0158_jim.html | OKeh 6369 / Columbia | Lady Day box / The Complete Billie Holiday on Columbia (check before matching) | | vocal swing |
| Ella Fitzgerald | | 1941-10-06 | DAHR Decca matrix 69784 (https://adp.library.ucsb.edu/index.php/matrix/refer/2000297897) | Decca 4007 | The War Years (1941-1947) (JS sample) | | vocal swing |
| Art Jarrett Orchestra / Gale Robbins | | (date not read) | DAHR Victor matrix BS-064668 (https://adp.library.ucsb.edu/index.php/matrix/refer/200050410) | Victor | | | dance band |
| Sarah Vaughan | Ernie Wilkins arr.; Clifford Brown tp, Herbie Mann fl, Paul Quinichette ts, Jimmy Jones p, Joe Benjamin b, Roy Haynes d | 1954-12-16 / 12-18 (session range) | https://michaelminn.net/discographies/vaughan/1950s/index.html | EmArcy | Sarah Vaughan with Clifford Brown (check before matching; JS sample listed Complete Sarah Vaughan On Mercury Vol.1) | | vocal |
| Oscar Peterson / Clark Terry | Ray Brown b, Ed Thigpen d | 1964-08-17 | https://en.wikipedia.org/wiki/Oscar_Peterson_Trio_%2B_One | Mercury, 1964-09 | Oscar Peterson Trio + One | 3:01 | trio + trumpet |
Dated candidates: 6 (fewer than 8: few jazz versions of this 1941 pop song have a readable date; the Art Jarrett date was not read and is not counted). First-recording check: Shore 1941-05-09 stands; nothing earlier found.

### 871. Yours Is My Heart Alone
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Richard Tauber (FIRST found)** | | 1929-10 (3rd or 4th) | Wikipedia / DAHR BE8597 | Parlophone/Decca | | | operetta |
| Roy Fox and His Band | Al Bowlly, vocal (as "You Are My Heart's Delight") | 1931-08-18 | https://en.wikipedia.org/wiki/Yours_Is_My_Heart_Alone | | check before matching | | British dance band |
| Glen Gray / Casa Loma Orchestra | Kenny Sargent, vocal | 1940-02-27 | https://en.wikipedia.org/wiki/Yours_Is_My_Heart_Alone | Decca 3053A | check before matching | | swing |
| Benny Goodman | Helen Forrest, vocal | 1940-03-01 | https://en.wikipedia.org/wiki/Yours_Is_My_Heart_Alone | Columbia 35445 | check before matching | | swing |
| Bing Crosby | John Scott Trotter orch. | 1940-03-22 | https://en.wikipedia.org/wiki/Yours_Is_My_Heart_Alone | | | | pop vocal |
| Frank Sinatra / Tommy Dorsey | | 1940 (Wikipedia 04-10, DAHR 03-25: conflict, only year used) | https://en.wikipedia.org/wiki/Yours_Is_My_Heart_Alone | Victor | | | swing vocal |
| Glenn Miller | | 1940-03-30 | https://en.wikipedia.org/wiki/Yours_Is_My_Heart_Alone | Bluebird B-10728 | The Glenn Miller Story Vol. 7-8 (JS sample) | | swing |
| Jane Morgan | | released 1957 (Fascination) | https://en.wikipedia.org/wiki/Yours_Is_My_Heart_Alone | Fascination | check before matching | | pop vocal |
| Oscar Peterson Trio | | 1962 (year per Wikipedia; album Affinity) | https://en.wikipedia.org/wiki/Yours_Is_My_Heart_Alone | Verve/Mercury, Affinity | Affinity (check before matching) | | piano trio |
| Hank Jones | | 1978 (album title; no source for day) | JS sample | | Compassion (Brignoles, France 1978) (JS sample) | | mainstream |
Dated candidates: 10 (Tauber 1929-10; Dorsey/Sinatra year-only; Jane Morgan and Peterson year-only; the 1978 Hank Jones year comes from the JS album title and is counted as year-only)

### 872. Bad and the Beautiful (Theme from the) — `earliest-known` (changed in sweep: was null)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Percy Faith (FIRST dated found; the sweep row below) | | 1953-04-16 | https://www.percyfaith.info/discography/recordings?page=1 | Columbia, "Music from Hollywood" | | | film/easy listening |
| Victor Young & his Singing Strings | | 1953-04-17 | DAHR Decca matrix 84347 (https://adp.library.ucsb.edu/index.php/objects/refer/322598) | Decca 28735 | | | film/orchestral |
| David Raksin, New Philharmonia Orchestra | | released 1976 (no session date found) | RCA listing in earlier notes | RCA 1976 | Love Is for the Very Young | | film |
| Tony Bennett & Bill Evans | | 1976-09-27 to 1976-09-30 (corrects the earlier "1977", which was the release) | https://en.wikipedia.org/wiki/Together_Again_(Tony_Bennett_and_Bill_Evans_album) | Improv 7117, 1977 | Together Again | 2:18 | vocal jazz |
| Milt Jackson Quartet | | | | | Statements (JS sample) | | hard bop |
| Charlie Haden Quartet West | Ernie Watts ts, Alan Broadbent p, Larance Marable d | 1991-10-27 / 10-28 (AllMusic, via snippet) | https://www.allmusic.com/album/haunted-heart-mw0000083338 | Verve, 1992 (one review says Gitanes) | Haunted Heart | 2:25 (Wikipedia says 5:32, probably an error) | contemporary |
| Russell Malone | | | | | Heartstrings (JS sample) | | contemporary |
Dated candidates: 5 (fewer than 8: the film theme has few jazz versions with a readable date; Milt Jackson, Malone undated; the 1952 MGM soundtrack session is undated). First-recording check: Percy Faith 1953-04-16 stands, nothing earlier dated found.
- **Sweep:** was null. percyfaith.info recordings list (read): “1953-04-16 Percy Faith Theme from ‘The Bad and The Beautiful’ (Love Is For The Very Young), Music From Hollywood”. DAHR (search snippets): Victor Young and his Singing Strings, Decca matrix 84347, 1953-04-17, Decca 28735. The 1952 MGM soundtrack session itself is undated. Set to Percy Faith, `earliest-known`. Sources: https://www.percyfaith.info/discography/recordings?page=1 , https://adp.library.ucsb.edu/index.php/objects/refer/322598

### 873. My Honey’s Lovin’ Arms
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **The Virginians (FIRST found, partial)** | | 1922-03 (9th or 22nd) | DAHR B-26241 | Victor 18881 | | | dance band |
| Isham Jones Orchestra | | ~1922-07 | DAHR 8457-8459 | Brunswick 2301 | | | dance band |
| Frank Crumit | | 1922-08-15 | DAHR | Columbia A3699 | | | vocal |
| Benny Goodman Orchestra | | 1938-11-23 | DAHR Victor matrix BS-028999 (https://adp.library.ucsb.edu/index.php/matrix/refer/200034906, search snippet; page not fetched) | Victor | check before matching | | swing |
| Wingy Manone Orchestra | | 1939-09-06 | DAHR Victor matrix BS-041975 (https://adp.library.ucsb.edu/index.php/matrix/refer/200039728, search snippet) | Bluebird | check before matching | | Dixieland/swing |
| Joe Venuti & Zoot Sims | Spiegle Wilcox tb (per Chiaroscuro page; a Discogs-style listing gives Milt Hinton b, Bobby Rosengarden d: personnel conflict) | 1975-05 | https://chiaroscurojazz.org/catalog/joe-venuti-and-zoot-sims/ | Chiaroscuro CR 142 | Joe Venuti & Zoot Sims (JS sample) | | mainstream |
| Red Nichols & his Five Pennies | | (date not found; a catalog column shows 1930-12-01, likely a release date) | DAHR Brunswick matrix E35618 (https://adp.library.ucsb.edu/index.php/matrix/refer/2000232805) | Brunswick | | | jazz band |
| Bing Crosby | | (date not read) | DAHR Brunswick matrix B12992 (https://adp.library.ucsb.edu/index.php/matrix/refer/2000401639) | Brunswick | | | pop vocal |
Dated candidates: 6 (fewer than 8: after about six searches no other readable dates; Nichols and Crosby dates were not shown in snippets and DAHR pages were not fetched because DAHR returned 403 once)

### 874. The World Is Waiting for the Sunrise — first recording changed in extended research: Edward Allen 1921-07-05 (Hackett 1921-03-09 was unissued)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Charles Hackett (earlier, but NOT issued: Wikipedia says three takes, never released, assumed lost; not counted as first) | | 1921-03-09 | DAHR; https://en.wikipedia.org/wiki/The_World_Is_Waiting_for_the_Sunrise | Columbia 79783 (matrix only; not released) | | | vocal |
| **Edward Allen, vocalist with orchestra (FIRST issued)** | | 1921-07-05 (Edison studio, New York) | https://en.wikipedia.org/wiki/The_World_Is_Waiting_for_the_Sunrise | Edison 80667 (3 takes recorded, 2 released) | | | vocal/dance band |
| John Steel | | 1921-12-21 (Camden NJ) | https://en.wikipedia.org/wiki/The_World_Is_Waiting_for_the_Sunrise | Victor 18844, March 1922 | | | vocal |
| Isham Jones Orchestra | | ~1922-07 (exact date lost) | DAHR; https://en.wikipedia.org/wiki/The_World_Is_Waiting_for_the_Sunrise | Brunswick 2313, Oct 1922 | | | dance band |
| Les Paul & Mary Ford | | 1951-07 | https://en.wikipedia.org/wiki/The_World_Is_Waiting_for_the_Sunrise | Capitol | Best Of The Capitol Masters (JS sample) | | pop/guitar |
| Django Reinhardt | Stéphane Grappelli | 1949-01 or 1949-02 (MusicBrainz snippet lists 1949-01 for the Grappelli version, 1949-02 for a solo one; crowd-edited, sole source) | https://musicbrainz.org/work/e1b163d8-c6b2-46ae-937b-32574def1f8c | | Djangology 49 (JS sample) | | gypsy jazz |
| Bert Niosi | | 1946 (year per Wikipedia; recorded or released not stated) | https://en.wikipedia.org/wiki/The_World_Is_Waiting_for_the_Sunrise | | check before matching | | swing |
| Peter Appleyard | | 1957 (year per Wikipedia; recorded or released not stated) | https://en.wikipedia.org/wiki/The_World_Is_Waiting_for_the_Sunrise | | check before matching | | vibes/mainstream |
| Ed Bickert | | 1979 (year per Wikipedia; recorded or released not stated) | https://en.wikipedia.org/wiki/The_World_Is_Waiting_for_the_Sunrise | | check before matching | | guitar |
| Oscar Peterson | | 1980 (year per Wikipedia; recorded or released not stated) | https://en.wikipedia.org/wiki/The_World_Is_Waiting_for_the_Sunrise | | check before matching | | piano |
| Coleman Hawkins | | | | | Jazz Masters 34 (JS sample) | | swing |
Dated candidates: 10 (counting Hackett's unissued 1921 session, so 9 issued ones; Reinhardt, Niosi, Appleyard, Bickert, Peterson are year-level and a few are release-or-recording ambiguous)
Challenge: Hackett 1921-03-09 (Columbia, 3 takes) was never released, so under the issued-record rule the first recording is Edward Allen, Edison 80667, 1921-07-05 (Wikipedia, which gives issue status).

### 875. Bohemia After Dark
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Kenny Clarke (FIRST found)** | Cannonball Adderley as, Nat Adderley cnt, Donald Byrd tp, Jerome Richardson ts, Horace Silver p, Paul Chambers b | 1955-06-28 (title track, track 1; the album’s 07-14 session was only "With Apologies to Oscar") | https://en.wikipedia.org/wiki/Bohemia_After_Dark | Savoy MG-12017, Sep 1955 | Bohemia After Dark | 6:06 | hard bop |
| Oscar Pettiford (composer; Bethlehem "Volume 2" aka Bohemia After Dark) | | 1955-08-12 (one search summary; dates for this session are inconsistent across sources) | https://www.jazzmusicarchives.com/album/oscar-pettiford/volume-2-aka-bohemia-after-dark-aka-the-finest-of-oscar-pettiford (snippet) | Bethlehem | Volume 2 (check before matching) | | hard bop |
| Zoot Sims Quartet | John Williams p, Knobby Totah b, Gus Johnson d | 1956-10-12 (blog snippet for Argo LP 608; which track is not shown) | https://argorecords.blogspot.com/2022/01/lp-608.html | Argo LP 608 (1957) | Zoot! / That Old Feeling (JS sample; check before matching) | | mainstream |
| Cannonball Adderley Quintet (live, Jazz Workshop, San Francisco; aka "Birdland After Dark") | Nat Adderley cnt, Bobby Timmons p | 1959-10 (month only; musicfactsdb snippet) | https://musicfactsdb.com/Recording/Index/7958885 | Riverside, 1959-60 (check) | Cannonball Adderley Quintet in San Francisco (check before matching) | 8:03 | hard bop, live |
| Charlie Rouse | | | | | Soul Mates (JS sample) | | hard bop |
| Ron Carter | | | | | Stardust (JS sample) | | post-bop |
| John Patitucci | | | | | Communion (JS sample) | | contemporary |
Dated candidates: 4 (fewer than 8: a tune of one 1955 composition with few documented recordings; Rouse, Carter, Patitucci dates were not found in any readable source; Pettiford and Sims are snippet-level). First-recording check: Wikipedia’s Clarke album is the earliest documented date (1955-06-28); the Pettiford Bethlehem session appears later (1955-08-12) but its date is uncertain, so Pettiford may be earlier and is worth one more check on a Pettiford discography.

### 876. Off Minor — `earliest-known` (sweep changed Monk 1947-10-24 to Powell 1947-01-10; extended research reverts to Monk because Powell’s session was unissued at the time)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Bud Powell Trio (earlier, 1947-01-10, but cut for Deluxe and NOT issued at the time; issued by Roost in 1949 after Monk’s Blue Note 547: not counted as first) | Curly Russell b, Max Roach d | 1947-01-10 (NYC, matrix 2996) | https://www.jazzdisco.org/bud-powell/catalog/ ; https://en.wikipedia.org/wiki/Bud_Powell_Trio | Roost 513 (1949) | The Complete Bud Powell on Verve / Roost compilations (check before matching) | | bebop |
| **Thelonious Monk Trio (FIRST issued)** | Gene Ramey b, Art Blakey d | 1947-10-24 (WOR Studios, NYC) | https://bluenotehistory.blogspot.com/2023/05/1947-october-24.html ; dgmono.com Blue Note 547 listing (https://dgmono.com/records/blue-note-547/) | Blue Note 547 (1948), B-side of "Evonce" | Genius of Modern Music | | bebop |
| Thelonious Monk Septet | Ray Copeland tp, Gigi Gryce as, Coleman Hawkins ts, John Coltrane ts, Wilbur Ware b, Art Blakey d | 1957-06-26 | https://en.wikipedia.org/wiki/Monk%27s_Music | Riverside RLP 12-242, Nov 1957 | Monk’s Music | 5:07 | hard bop |
| Bud Powell (Paris) | Pierre Michelot b, Kenny Clarke d | 1961-12-17 | https://en.wikipedia.org/wiki/A_Portrait_of_Thelonious | Columbia, 1965 | A Portrait of Thelonious (JS sample) | 5:20 | bebop |
| Art Blakey / Freddie Hubbard | | 1988-10-31 / 1988-11-01 (Monster, Holland) | https://en.wikipedia.org/wiki/Feel_the_Wind | Timeless, 1989 | Feel the Wind (JS sample) | | hard bop |
| Milt Jackson | Joshua Redman ts | 1994 (North Hollywood; year only) | https://radioswissjazz.ch/en/music-database/title/1463289c9b6e506a8a551b4767a37923eaff3 (snippet) | 1994 | The Prophet Speaks (JS sample) | | hard bop |
| Alexander von Schlippenbach | | | | | Plays Monk (JS sample) | | free |
Dated candidates: 6 (fewer than 8: Monk-related recordings are plentiful but only these had dates in readable sources; Schlippenbach undated; Powell 1947 is unissued-at-the-time and counted in the six)
Challenge: the sweep’s first recording (Bud Powell Trio, Deluxe, 1947-01-10) was not issued at the time (Roost 1949 per Wikipedia and the sweep note), so under the issued-record rule the first recording is Monk’s Blue Note session of 1947-10-24 (Blue Note 547, 1948), the pre-sweep value.
- **Sweep (superseded by the extended-research challenge above: Powell’s Deluxe session was unissued at the time, so Monk 1947-10-24 is the first again):** the old entry was Monk’s 1947-10-24 Blue Note session. jazzdisco.org Bud Powell catalog (read): The Bud Powell Trio, Bud Powell, Curly Russell, Max Roach, NYC, January 10, 1947, matrix 2996 “Off Minor”. Search results (Wikipedia, The Complete Blue Note and Roost Recordings) say the session was cut for Deluxe, not released then, and issued by Roost in 1949 (Roost 513). Later issue counts, so changed to Powell, 1947-01-10, `earliest-known`. Sources: https://www.jazzdisco.org/bud-powell/catalog/ , https://en.wikipedia.org/wiki/Bud_Powell_Trio

### 877. You’ll Never Know
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Dick Haymes / Song Spinners (FIRST found)** | | 1943-05-27 | two web sources | Decca | | | pop vocal |
| Frank Sinatra | Bobby Tucker Singers | 1943 (first solo Columbia session; no day on the page) | https://en.wikipedia.org/wiki/You%27ll_Never_Know | Columbia single, charted July 1943 | The Columbia Years (JS sample) | | vocal |
| Harry James / Rosemary Clooney | | 1952 (year per Wikipedia) | https://en.wikipedia.org/wiki/You%27ll_Never_Know | | Love Songs (JS sample) | | swing/pop |
| Big Maybelle | | 1954 (year per Wikipedia; recorded or released not stated) | https://en.wikipedia.org/wiki/You%27ll_Never_Know | | check before matching | | R&B/blues |
| Doris Day | | 1958 (album Hooray for Hollywood) | https://en.wikipedia.org/wiki/You%27ll_Never_Know | Hooray for Hollywood | Hooray for Hollywood (check before matching) | | pop vocal |
| Bobby Darin | | 1962 (album Oh! Look at Me Now) | https://en.wikipedia.org/wiki/You%27ll_Never_Know | Oh! Look at Me Now | Oh! Look at Me Now | | vocal swing |
| Al Hirt | | 1965 (album They're Playing Our Song) | https://en.wikipedia.org/wiki/You%27ll_Never_Know | They're Playing Our Song | check before matching | | trad/pop |
| Duke Ellington | | | | | At The Hurricane (JS sample) | | big band |
| Joe Pass | | | | | Unforgettable (JS sample) | | guitar |
Dated candidates: 7 (fewer than 8: few jazz versions with readable dates; Haymes with day; Sinatra, Clooney/James, Big Maybelle, Day, Darin, Hirt year-level, from Wikipedia’s list that does not say recorded or released; Ellington and Pass undated). The Alice Faye film version (film released 1943-03-11) was never issued as a record per one source, so no earlier issued version.

### 878. The Best Is Yet to Come
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Tony Bennett (FIRST found)** | Cy Coleman, arr. | 1960-07-30 | Bennett discography blog | Columbia single | I Left My Heart in San Francisco (1962) | | vocal |
| Frank Sinatra / Count Basie | Quincy Jones, arr. | 1964-06-09 | Wikipedia | Reprise | It Might as Well Be Swing | | big band vocal |
| Sarah Vaughan | Quincy Jones, arr. | 1962 (Chicago; no day) | https://en.wikipedia.org/wiki/You%27re_Mine_You | Roulette, 1962-03 | You're Mine You | 2:59 | vocal jazz |
| Peggy Lee | | released 1962 (album Sugar 'n' Spice) | https://en.wikipedia.org/wiki/The_Best_Is_Yet_to_Come | Capitol, Sugar 'n' Spice | Sugar 'n' Spice (check before matching) | | vocal |
| Nancy Wilson | | released 1963 (album Yesterday's Love Songs/Today's Blues) | https://en.wikipedia.org/wiki/The_Best_Is_Yet_to_Come | Capitol | Yesterday's Love Songs/Today's Blues (check before matching) | | vocal jazz |
| Blossom Dearie | | released 1964 (May I Come In?) | https://en.wikipedia.org/wiki/The_Best_Is_Yet_to_Come | Capitol | May I Come In? (JS sample) | | vocal jazz |
| Diane Schuur | | released 1992 (album In Tribute) | https://en.wikipedia.org/wiki/The_Best_Is_Yet_to_Come | GRP | In Tribute (check before matching) | | contemporary vocal |
| Ella Fitzgerald | Nelson Riddle, arr.; Joe Pass g, Jimmy Rowles p, Shelly Manne d | 1982-02-04 / 02-05 | https://en.wikipedia.org/wiki/The_Best_Is_Yet_to_Come_(Ella_Fitzgerald_album) | Pablo Today, 1982 | The Best Is Yet to Come | 5:19 | vocal jazz |
| Stacey Kent | | released 2003 (The Boy Next Door) | https://en.wikipedia.org/wiki/The_Best_Is_Yet_to_Come | Candid | The Boy Next Door (JS sample) | | contemporary |
| Lorez Alexandria | | | | | Alexandria The Great (JS sample) | | vocal jazz |
Dated candidates: 9 (release-year rows: Peggy Lee, Wilson, Dearie, Schuur, Kent; Vaughan year-only). First-recording check: Bennett 1960-07-30 stands; Wikipedia says only that Cy Coleman performed it on Playboy’s Penthouse before Sinatra, undated.

### 879. Triste
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| **Antonio Carlos Jobim (FIRST found, year only)** | Claus Ogerman, arr. | 1967-05-22 / 05-23 / 05-24 / 06-15 (sessions; track not known; Van Gelder Studio) | https://en.wikipedia.org/wiki/Wave_(Ant%C3%B4nio_Carlos_Jobim_album) | A&M, 1967-10 | Wave | 2:09 | bossa nova |
| Sérgio Mendes & Brasil '66 | | released 1967 (album Equinox) | https://en.wikipedia.org/wiki/Triste_(Ant%C3%B4nio_Carlos_Jobim_song) | A&M | Equinox (check before matching) | | bossa nova/pop |
| Frank Sinatra / Antônio Carlos Jobim | | 1969 (recorded for the planned Sinatra-Jobim second album; released 1971 on Sinatra & Company) | https://en.wikipedia.org/wiki/Triste_(Ant%C3%B4nio_Carlos_Jobim_song) | Reprise, 1971 | Sinatra & Company | | vocal/bossa nova |
| Oscar Peterson Trio | | released 1970 (album Tristeza on Piano) | https://en.wikipedia.org/wiki/Triste_(Ant%C3%B4nio_Carlos_Jobim_song) | MPS | Tristeza on Piano (check before matching) | | piano trio |
| Elis Regina & Antônio Carlos Jobim | | released 1974 (album Elis & Tom) | https://en.wikipedia.org/wiki/Triste_(Ant%C3%B4nio_Carlos_Jobim_song) | Philips | Elis & Tom (check before matching) | | MPB/bossa nova |
| Sarah Vaughan | | released 1977 (album I Love Brazil!) | https://en.wikipedia.org/wiki/Triste_(Ant%C3%B4nio_Carlos_Jobim_song) | Pablo | I Love Brazil! (JS sample) | | vocal |
| Ella Fitzgerald | | released 1981 (album Ella Abraça Jobim) | https://en.wikipedia.org/wiki/Triste_(Ant%C3%B4nio_Carlos_Jobim_song) | Pablo | Ella Abraça Jobim (check before matching) | | vocal jazz |
| Joe Henderson | | released 1995 (album Double Rainbow) | https://en.wikipedia.org/wiki/Triste_(Ant%C3%B4nio_Carlos_Jobim_song) | Verve | Double Rainbow (check before matching) | | post-bop |
| Dianne Reeves | | released 2000 (album In the Moment – Live in Concert) | https://en.wikipedia.org/wiki/Triste_(Ant%C3%B4nio_Carlos_Jobim_song) | Blue Note | In The Moment (JS sample) | | contemporary vocal |
| Shirley Scott | | | | | Blues Everywhere (JS sample) | | soul jazz/organ |
| Elis Regina | | | | | Personalidade (JS sample) | | MPB |
Dated candidates: 9 (Jobim is a session range from Wikipedia’s Wave article; the other eight are release-year rows from Wikipedia’s list; Scott and the Elis Regina Personalidade version undated). First-recording check: Wikipedia states that Jobim’s Wave version (1967) is the first recording; no earlier version found.

### 880. Haunted Heart — `earliest-known` (changed in sweep: was null)
| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Perry Como (earliest dated, see Sweep) | Russ Case Orchestra | 1947-12-09 (the earlier "not found" was superseded by the sweep) | https://adp.library.ucsb.edu/index.php/matrix/detail/300010377/D7VB-2631-Haunted_heart | Victor 20-2713 | check before matching | | pop |
| Jo Stafford | Paul Weston orch. | released 1948-01 (Capitol 15023; session date not found) | https://78discography.com/Capitol15000.htm | Capitol 15023, 1948 78 | Best of Jo Stafford (JS sample) | | vocal pop |
| Bill Evans Trio | Scott LaFaro b, Paul Motian d | 1961-02-02 (Bell Sound, NYC) | https://en.wikipedia.org/wiki/Explorations_(Bill_Evans_album) | Riverside, 1961-03 | Explorations | 3:28 | post-bop |
| Charlie Haden Quartet West | Ernie Watts ts, Alan Broadbent p, Larance Marable d | 1991-10-27 / 10-28 (Sète, France) | https://www.allmusic.com/album/haunted-heart-mw0000083338 (search snippet; Wikipedia’s Haunted Heart (Charlie Haden album) article gives the same dates) | Verve, 1992-07-28 | Haunted Heart | 9:12 | contemporary |
| Renée Fleming | Fred Hersch p, Bill Frisell g | released 2005-10 | https://en.wikipedia.org/wiki/Haunted_Heart_(Ren%C3%A9e_Fleming_album) | Decca, 2005-10 | Haunted Heart | | jazz-influenced vocal |
| Tommy Dorsey Orchestra | J. Amorso, vocal | | | | The Complete Standard Transcriptions (JS sample) | | swing |
| Bill Evans (Village Vanguard) | | (date not found) | | | The Secret Sessions (JS sample) | | post-bop, live |
| Herb Geller | | | | | The Arthur Schwartz Songbook (JS sample) | | West Coast |
Dated candidates: 5 (fewer than 8: after about six searches no other readable dates; Stafford and Fleming are release rows; the Evans Portrait in Jazz/Explorations session information in the box set reviews is contradictory and not used; a Marc Copland Trio 2001 version was found only on a Discogs mirror, which is not cited, so it is not counted). First-recording check: Como 1947-12-09 stands (Victor 20-2713 issued at the time).
- **Sweep:** was null. DAHR (search snippets): Perry Como with Russ Case Orchestra, Victor matrix D7VB-2631, 1947-12-09, issued Victor 20-2713. Jo Stafford (Capitol 15023) is a January 1948 release; 78discography.com (read) gives no matrix or date for it. Set to Como, `earliest-known`. Sources: https://adp.library.ucsb.edu/index.php/matrix/detail/300010377/D7VB-2631-Haunted_heart , https://78discography.com/Capitol15000.htm


## Spotify matching

Done 2026-11-21 with `tracks:search` (112 of 122 query lines ran the first day; Spotify then answered RATE LIMITED / QUOTA_EXCEEDED). The 10 unrun lines (879-peterson ... 880-fleming) were run on 2026-11-22 (`queries2.txt`, `search2.txt`); all 122 lines are now done. First-recording changes applied: #869 Miller/Eberle 1942-05-20 (Wikipedia At_Last_(song); the 1941 Fox outtake was unissued), #874 Edward Allen 1921-07-05 (Hackett unissued), #876 Monk 1947-10-24 (Powell issued only in 1949). Kept: #866 Gillespie 1946 (issue at the time unconfirmed), #875 Clarke (Pettiford date unsettled), #862 Miller 1938-09-27 (DAHR matrix page; Wikipedia's 09-07 not used).

- **861**: matched Dodds (FIRST; Louis Armstrong Of New Orleans comp., 3:02; doubtful provenance), Hot Seven (Complete Hot Five & Hot Seven, 3:08), Morton (Vol. I comp., 3:08). Left out: Bechet 1940 (only alternate-take or budget comps found).
- **862**: Clinton (FIRST, Great Band Era Vol. 6, 3:19), Miller 1938-09-27, Bennett (Cloud 7, 2:15, year only), Rollins (Tenor Madness 6:05), Ella 1961 (release year). Left out: Crosby (only a radio recording), Bailey (date unverified), Vaughan 1963 (not found).
- **863**: Ella/Delta Rhythm Boys (3:08, DAHR snippet date), Cole (release 1946), Martin (1962), Gaye/Wells (1964). Left out: Watson, Cooke, Lynn (not found or not the original).
- **864**: Jenkins (FIRST, The Classic Years comp., 3:16, doubtful), Christy (release date), Sinatra 1957, Hightower, Jones, Krall (release years). Left out: Starr (only other albums found).
- **865**: Mitchell (5:53), Cannonball (3:42). Left out: Squires (cannot tie any Spotify track to the 1945 record), Desmond (compilation, unverifiable), Dinah Washington (no page URL for the date), Vaughan, Francis (no results).
- **866**: Gillespie 1962 (2:44), Baker 1979 (8:08), Lovano 2002-06 (9:28). Left out: Gillespie 1946 first recording (Odyssey 1945-1952 comp., 3:02, not verifiable), Paris 1952, Motian (not found).
- **867**: Carmichael/Logan, King, Carmichael 1956, Hirt, Marsalis. Left out: Moten (FIRST; notes give no DAHR page URL for BS-74850).
- **868**: Miles 1951, Powell 1955 and 1953 (live), Evans. Left out: Shearing 1949 (only unverifiable comps), the rest.
- **869**: Miller/Eberle (FIRST, Essential Glenn Miller, 3:09), Anthony (release 1952), Etta James. Left out: Cole (source not named), Callaway (undated).
- **870**: Shore (FIRST, 2:53), Dorsey, Holiday (Gloomy Sunday comp., master take assumed), Ella, Vaughan, Peterson.
- **871**: Casa Loma (doubtful comp.), Goodman, Sinatra/Dorsey, Miller, Peterson. Left out: Tauber (Spotify hit credited to composers), Hank Jones (year from album title only).
- **872**: Bennett/Evans, Haden. Left out: Faith (FIRST; the Spotify tracks run 6:37-7:04, far from a 1953 single), Raksin, Young.
- **873**: Goodman, Manone. Left out: Virginians, Venuti/Sims (no results), Isham Jones (notes give no DAHR page URL), Crumit.
- **874**: Isham Jones, Les Paul/Ford, Django/Grappelli (MusicBrainz sole source, year only). Left out: Allen, Steel (not on Spotify), Peterson (recorded or released unclear).
- **875**: Clarke (FIRST, 6:10), Sims (blog snippet date), Cannonball live. Left out: Pettiford (date conflict).
- **876**: Monk (FIRST), Powell 1947 (Roost), Monk 1957, Powell 1961, Blakey/Hubbard, Jackson.
- **877**: Sinatra 1943, Darin, Hirt. Left out: Haymes (FIRST; notes cite no URL), Day (not found).
- **878**: Bennett (FIRST, on the 1962 album), Sinatra/Basie, Vaughan, Lee, Wilson, Dearie, Ella, Kent.
- **879**: Jobim (FIRST, Wave, 2:09), Sinatra/Jobim 1969, and (second run) Peterson Tristeza on Piano (5:21), Elis & Tom (2:42), Vaughan I Love Brazil! (2:54), Ella Abraca Jobim (4:04), Henderson Double Rainbow (5:27), all with release-year dates. Left out: Mendes (only a different album found).
- **880** (second run): Stafford (Capitol compilation, 2:43, release 1948; the 78discography page gives no date or matrix, so weakest), Evans Explorations 1961-02-02 (3:25), Haden 1991-10 (9:13, credit also names Jo Stafford). Left out: Como (FIRST; no Spotify hit), Fleming (no results).
