# Research notes: first recordings and recording dates (#1114–#1121, swing-dance extras)

Data file: [`src/data/songs-1114-1121.ts`](../src/data/songs-1114-1121.ts). Written December 2026.

**Status:** Spotify matching pending. Query lines are in `.matching/extras/1114-1121/queries.txt` (one per dated candidate below, keys `<rank>-<nn>` in table order, counting every row).

## Method

- Web research only; no Spotify calls. Sources read: Wikipedia song, album and group articles (Hound Dog (song), Pledging My Love, The Things That I Used to Do, Baby Don't Do It, I Don't Know (Willie Mabon song), Mambo Baby, Briefcase Full of Blues, Live Wire/Blues Power, Couldn't Stand the Weather, Memorial Album, The "5" Royales, B.B. King discography, Guitar Slim) and search-result snippets of DAHR, 45worlds, MusicFactsDB, MusicBrainz mirrors, Blues Hall of Fame, AllMusic and SecondHandSongs.
- "released YYYY" rows have no session date and come from Wikipedia or a catalogue listing. Snippet-only and crowd-edited dates are flagged.
- Sites that refused: SecondHandSongs (403 on direct fetch; used as search snippets only); DAHR matrix pages answered 405 to direct fetch (snippets only); a few guessed Wikipedia URLs answered 404 (You Upset Me Baby, Dedicated tribute album, Buddy Guy and Junior Wells Play the Blues) and were not retried. No 429 responses. Nothing on fetched pages asked for any action.
- Coverage of modern swing-band versions is thin: only Blue Harlem's Hound Dog (2011) and the James Hunter Six's Baby Don't Do It (2018) turned up. Searches for Big Bad Voodoo Daddy, Brian Setzer, Royal Crown Revue and Roomful of Blues versions of these eight tunes found nothing sourced.
- None of the eight titles is already in the catalog (grep of `src/data/songs-*.ts`).
- Ambiguities: 1115 is the "5" Royales' song, not Marvin Gaye's 1964 Baby Don't You Do It; 1116 is the Leiber and Stoller song, not Hound Dog Taylor or other titles; several sources disagree on session dates (1118 Guitar Slim: 16, 26 or 27 October 1953; 1120: 11 August vs 20 December 1954) and on the Please Love Me studio city and personnel.

## Per-song findings

### 1114. I Don't Know: `documented`
- Composers: music Willie Mabon; lyrics none credited separately (1952).
- Origin: Chicago R&B hit by the singer and pianist Willie Mabon, recorded with his combo at Universal Recording in October 1952 and issued first on Parrot, then on Chess after Chess took over the Parrot masters. It reached number one on the R&B chart in December 1952; the shuffle groove is a fixture of blues and Lindy hop dance floors.
- First recording: **Willie Mabon**, 1952-10. Wikipedia dates the session to October 1952 at Universal Recording Corporation, Chicago (Willie Mabon and His Combo); Parrot issued it in November 1952 with Worry Blues on the B-side. No exact session day was found and no earlier version is known.
- Facts: Wikipedia: Mabon is credited as the writer, but the historian Gerard Herzhaft says the song was inspired by Cripple Clarence Lofton. | Wikipedia: Parrot first issued it in November 1952; Chess reissued it soon after buying Parrot, and the Chess single hit number one on Billboard's R&B chart in December 1952 (length 3:07). | It appears on the 1959 Chess compilation Oldies in Hi Fi with Mabon's follow-up hits I'm Mad and Poison Ivy. | The Blues Brothers played it on their live album Briefcase Full of Blues, recorded at the Universal Amphitheatre, Los Angeles, on 9 September 1978 (track length 4:14) and released on 28 November 1978. | Not to be confused with other songs called I Don't Know; this is Mabon's 1952 blues.
- Sources: Wikipedia: I Don't Know (Willie Mabon song) https://en.wikipedia.org/wiki/I_Don%27t_Know_(Willie_Mabon_song) ; Wikipedia: Briefcase Full of Blues https://en.wikipedia.org/wiki/Briefcase_Full_of_Blues
- Dated candidates: 2

### 1115. Baby Don't Do It: `documented`
- Composers: music Lowman Pauling; lyrics none credited separately (1952).
- Origin: Gospel-flavoured R&B stomper written by the guitarist Lowman Pauling and recorded by the "5" Royales (with Charlie Ferguson's tenor and orchestra) for Apollo; it was issued as Apollo 443 in late 1952 and reached number one on the R&B chart for three weeks in early 1953. Its popularity brought several answer records and it remains a favourite of R&B and swing dancers.
- First recording: **The "5" Royales**, 1952. Wikipedia and 45worlds give the Apollo 443 release as late 1952 (December per Wikipedia's infobox and 45worlds, September per the group's article and a discography); no session date was found. It is the group's first hit, so no earlier version is known.
- Facts: Wikipedia: the single, backed with Take All of Me, was a number one on the R&B National Best Sellers chart for three weeks, the first of the group's two chart-topping singles (length 2:40). | Sources disagree on the date: the song article gives December 1952, Wikipedia's article on the group says September 1952, and Billboard chart listings show it at number one in February 1953. | A 45worlds listing credits the record to the group with Charlie Ferguson, His Tenor and Orchestra. | Steve Cropper produced the 2011 tribute album Dedicated: A Salute to the 5 Royales (429 Records, released 9 August 2011), which has the song with B.B. King and Shemekia Copeland. | Not Marvin Gaye's 1964 Baby Don't You Do It, a different song.
- Sources: Wikipedia: Baby Don't Do It https://en.wikipedia.org/wiki/Baby_Don%27t_Do_It ; Wikipedia: The "5" Royales https://en.wikipedia.org/wiki/The_%225%22_Royales ; DAHR: Jaye P. Morgan, Decca matrix 87699 (search snippet) https://adp.library.ucsb.edu/index.php/matrix/detail/2000315916/87699-Baby_dont_do_it ; AllMusic: Dedicated, A Salute to the 5 Royales https://www.allmusic.com/album/dedicated-a-salute-to-the-5-royales-mw0002139015
- Dated candidates: 4

### 1116. Hound Dog: `documented`
- Composers: music Jerry Leiber, Mike Stoller; lyrics none credited separately (1952).
- Origin: Twelve-bar blues written in August 1952 by the teenage songwriters Jerry Leiber and Mike Stoller for Willie Mae "Big Mama" Thornton, recorded on 13 August 1952 with Johnny Otis's band and issued on Peacock in February 1953, when it spent seven weeks at number one on the R&B chart. Freddie Bell and the Bellboys rewrote the words and Elvis Presley's 1956 version made it a rock and roll standard; dancers use Thornton's original and many blues and rock and roll covers.
- First recording: **Big Mama Thornton**, 1952-08-13. Wikipedia: recorded 13 August 1952 at Radio Recorders Annex, Los Angeles, with Johnny Otis on drums (credited as Kansas City Bill and Orchestra) and Pete Lewis on guitar; issued as Peacock 1612 in late February 1953.
- Facts: Wikipedia: Leiber and Stoller, both 19, wrote the song in 12 to 15 minutes after Johnny Otis introduced them to Thornton. | Thornton's record sold an estimated 500,000 to 750,000 copies, was added to the Grammy Hall of Fame in 2013 and the National Recording Registry in 2017. | Wikipedia: Freddie Bell and the Bellboys recorded their rewritten version in Philadelphia in 1955 (Teen 101); Presley's version was modelled on it. | Elvis Presley recorded it on 2 July 1956 in New York and RCA issued it on 13 July 1956 as the B-side of Don't Be Cruel; it spent 11 weeks at the top of the pop chart. | Little Esther cut an answer-style cover on 11 March 1953 (Federal 12126), and Rufus Thomas's Bear Cat answer record (Sun) followed on 8 March 1953, according to Wikipedia's list. | Thornton re-recorded it live in London on 20 October 1965 for Big Mama Thornton in Europe (Arhoolie), with Buddy Guy among the American Folk Blues Festival musicians.
- Sources: Wikipedia: Hound Dog (song) https://en.wikipedia.org/wiki/Hound_Dog_(song) ; Library catalogue record of Big Mama Thornton in Europe (recorded 20 Oct 1965, Wessex Studio, London) https://librarycatalog.ecu.edu/catalog/1066111 ; Blue Harlem blog: Hallelujah! I Love Him So https://powerpop.blog/2024/11/02/blue-harlem-hallelujah-i-love-him-so/
- Dated candidates: 15

### 1117. Please Love Me: `documented`
- Composers: music B.B. King, Jules Taub; lyrics none credited separately (1952).
- Origin: Medium-tempo blues credited to B.B. King and the producer Jules Taub, cut for RPM in Houston in December 1952 and issued in 1953 as the A-side of RPM 380 (with Highway Bound). It became one of King's early R&B chart hits and is a staple of blues-dance sets.
- First recording: **B.B. King**, 1952-12. A discography page lists the session as December 1952 at ACA Studio, Houston (Joe Bihari producing); the single was issued on RPM 380 in June 1953. One search listing placed ACA in Los Angeles, but ACA Studios were in Houston. Sources disagree on the personnel.
- Facts: The credits go to B.B. King and Jules Taub. | The RPM single was released in June 1953 and charted on Billboard's R&B charts; the B-side was Highway Bound. | Albert King recorded it live at the Fillmore Auditorium, San Francisco, on 26 and 27 June 1968 for Live Wire/Blues Power (Stax, released November 1968). | Ike & Tina Turner covered it on their Blue Thumb album Outta Season (1968-69). | B.B. King's own Live at the Regal (recorded 21 November 1964 in Chicago) is the best-known later performance; the track list was not checked on a page read in this research.
- Sources: MusicFactsDB: Please Love Me by B.B. King (search snippet) https://musicfactsdb.com/Recording/Index/675797 ; Wikipedia: Live Wire/Blues Power https://en.wikipedia.org/wiki/Live_Wire/Blues_Power ; Wikipedia: B.B. King discography https://en.wikipedia.org/wiki/B._B._King_discography
- Dated candidates: 4

### 1118. The Things That I Used to Do: `documented`
- Composers: music Eddie Jones (Guitar Slim); lyrics none credited separately (1953).
- Origin: Slow 12-bar blues written by Eddie 'Guitar Slim' Jones and recorded in New Orleans at J&M Studio in October 1953 with the young Ray Charles arranging and playing piano. It came out on Specialty and was 1954's best-selling R&B record (six weeks at number one), a blues-dance standard whose loud, distorted guitar was unusual for its time.
- First recording: **Guitar Slim**, 1953-10-27. The Blues Hall of Fame entry (citing The Blues Discography 1943-1970) and a Ray Charles discography site give 27 October 1953 at J&M, New Orleans; other sources say 16 or 26 October. Released on Specialty in late 1953 (B-side Well, I Done Got Over It).
- Facts: Wikipedia: Ray Charles arranged the session and played piano; Specialty's Art Rupe expected a rural Southern market but urban stations pushed it into a national hit. | It spent 42 weeks on the R&B chart, six at number one, and sold over a million copies; it is in the Rock and Roll Hall of Fame's 500 Songs That Shaped Rock and Roll. | James Brown cut it in 1964 (database date 24 March 1964, charting at number 99 on the Hot 100), and Jimi Hendrix and Johnny Winter jammed a slide-guitar version in 1969 released on Both Sides of the Sky (2018). | Stevie Ray Vaughan and Double Trouble recorded it in January 1984 at the Power Station, New York (Jimmie Vaughan on rhythm guitar) for Couldn't Stand the Weather, released 15 May 1984. | A SecondHandSongs snippet lists later versions by Ike & Tina Turner (1966), Buddy Guy (Nov 1968), Bobby Rush (Mar 1969), Freddie King (Jan 1970), Van Morrison with Joey DeFrancesco (2018) and Magic Slim and the Teardrops (2019).
- Sources: Wikipedia: The Things That I Used to Do https://en.wikipedia.org/wiki/The_Things_That_I_Used_to_Do ; Blues Hall of Fame https://blues.org/?p=13907 ; Wikipedia: Couldn't Stand the Weather https://en.wikipedia.org/wiki/Couldn%27t_Stand_the_Weather ; SecondHandSongs: versions (search snippet; page refused direct fetch) https://secondhandsongs.com/work/139813/versions
- Dated candidates: 11

### 1119. You Upset Me Baby: `documented`
- Composers: music B.B. King, Jules Taub; lyrics none credited separately (1954).
- Origin: Up-tempo shuffle blues credited to B.B. King and Jules Taub, recorded for RPM at Modern's studio in Culver City, California, in 1954 and issued in October 1954; it became a number one R&B hit for King and a regular on dance and band stages.
- First recording: **B.B. King**, 1954-08-18. A discography listing gives 18-19 August 1954 at Modern Studios, Culver City (another listing says May 1954); RPM issued it in October 1954. Sources conflict on writer credits (King and Taub; other listings add Joe Josea and Maxwell Davis).
- Facts: A MusicFactsDB-style listing credits B.B. King and Jules Taub as writers; other listings name Joe Josea and Maxwell Davis too. | B.B. King played it live at the Regal Theater, Chicago, on 21 November 1964 (Live at the Regal; track list from catalog knowledge, not read on a source page). | A SecondHandSongs snippet lists covers by Albert King (1977), Luther Allison (1979), Eddy Clearwater (1991), Magic Slim (1994), Gary Moore (2001), Joe Bonamassa (released 26 August 2003) and Sugaray (2010). | Wikipedia's B.B. King discography notes that studio sessions for the Modern/RPM releases were cut before 1962.
- Sources: MusicFactsDB: You Upset Me Baby (search snippet) https://musicfactsdb.com/Recording/Index/457375 ; SecondHandSongs: You Upset Me Baby versions (search snippet) https://secondhandsongs.com/performance/145529/versions ; Wikipedia: B.B. King discography https://en.wikipedia.org/wiki/B._B._King_discography
- Dated candidates: 9

### 1120. Mambo Baby: `documented`
- Composers: music Charles Singleton, Rose Marie McCoy; lyrics none credited separately (1954).
- Origin: Latin-tinged R&B number written by Charles Singleton and Rose Marie McCoy and recorded by Ruth Brown and Her Rhythmakers for Atlantic in New York on 11 August 1954; it was Brown's last number one on the R&B chart and is a lively dance favourite.
- First recording: **Ruth Brown**, 1954-08-11. DAHR dates Atlantic matrix 1310 (issued on Atlantic 1044) to 11 August 1954 in New York, citing Ruppli's Atlantic discography; a fan site gives 20 December 1954 but DAHR is preferred.
- Facts: Wikipedia: the 1954 Atlantic single, credited to Ruth Brown and Her Rhythmmakers, held number one on the R&B chart for one week and was her last chart-topper. | Writers per Wikipedia: Charles Singleton and Rose Marie McCoy (a Discogs listing spells the second name Rosemary McCoy). | It is on the Ruth Brown compilations The Best of Ruth Brown (Atlantic, 1962) and Miss Rhythm. | No cover with a sourced date was found.
- Sources: Wikipedia: Mambo Baby https://en.wikipedia.org/wiki/Mambo_Baby ; DAHR: Atlantic matrix 1310, Mambo baby / Ruth Brown (search snippet) https://adp.library.ucsb.edu/index.php/matrix/refer/2000495457
- Dated candidates: 1

### 1121. Pledging My Love: `documented`
- Composers: music Don Robey, Ferdinand Washington; lyrics none credited separately (1954).
- Origin: Slow blues ballad by Ferdinand Washington and the Duke label owner Don Robey, recorded by Johnny Ace with Johnny Otis's band (credited as Johnny Board's Orchestra) in 1954 and issued as Duke 136 in December 1954, soon after Ace's fatal accidental shooting. It spent ten weeks at number one on the R&B chart and is a slow-dance classic.
- First recording: **Johnny Ace**, 1954. Wikipedia: Duke 136, December 1954, produced by Johnny Otis (vibraphone); sources place a 1954 Houston session in June or July but none gives a day for this song, so only the year is used.
- Facts: Wikipedia: Duke reissued it in December 1958 with added background vocals. | Teresa Brewer's version (Coral 61362) reached number 17 in 1955; DAHR listings date it to a session of 22 January 1955. | Roy Hamilton's Epic 9294 charted at number 45 in 1958; Emmylou Harris took it to number 9 on the country chart in 1984 from White Shoes (October 1983). | Elvis Presley cut it at Graceland on 29 October 1976, issued on Moody Blue (1977). | Wikipedia lists covers by Percy Sledge (1967), Jay and the Americans (1969), LaVern Baker (1970), Kitty Wells (1971), Jerry Lee Lewis (1972), Diana Ross and Marvin Gaye (1973), Roy Orbison (1976), Aaron Neville (1986), Solomon Burke (1993) and Little Milton (1994).
- Sources: Wikipedia: Pledging My Love https://en.wikipedia.org/wiki/Pledging_My_Love ; DAHR: Decca matrix 87366, Teresa Brewer (search snippet) https://adp.library.ucsb.edu/index.php/matrix/refer/2000315583 ; Wikipedia: White Shoes https://en.wikipedia.org/wiki/White_Shoes ; Keith Flynn: Elvis recording sessions, 29 Oct 1976 https://www.keithflynn.uk/recording-sessions/761029.html
- Dated candidates: 14

## Pending Spotify match

Only values read in a source are filled; blank = not found. "released YYYY" rows have no session date. Lengths are from the source where given.

### 1114. I Don't Know

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Willie Mabon and His Combo (**first**) |  | 1952-10 | Wikipedia https://en.wikipedia.org/wiki/I_Don%27t_Know_(Willie_Mabon_song) | Parrot (78), Nov 1952; Chess reissue | Willie Mabon: I Don't Know / Chess compilations | 3:07 | Chicago R&B shuffle, vocal and piano |
| The Blues Brothers | John Belushi lead vocals, Dan Aykroyd harmonica, Steve Cropper guitar, Matt Murphy guitar, Donald Dunn bass, Paul Shaffer keyboards, Steve Jordan drums, horns (Lou Marini, Alan Rubin, Tom Scott, Tom Malone) | 1978-09-09 | Wikipedia https://en.wikipedia.org/wiki/Briefcase_Full_of_Blues (live, Universal Amphitheatre, Los Angeles) | Atlantic LP, 28 Nov 1978 | Briefcase Full of Blues | 4:14 | Blues revival, live |

Dated candidates: 2 (fewer than 8: only the original and the Blues Brothers live version have a sourced date; searches for others found none)

### 1115. Baby Don't Do It

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| The "5" Royales with Charlie Ferguson and His Orchestra (**first**) | Lowman Pauling guitar; Charlie Ferguson tenor saxophone | released 1952 | Wikipedia https://en.wikipedia.org/wiki/Baby_Don%27t_Do_It (Apollo 443, Dec 1952); 45worlds https://mail.45worlds.com/78rpm/record/nc089764us; session date not found | Apollo 443 (78), late 1952 | The 5 Royales: Apollo Sessions / Dedicated to You compilations | 2:40 | Gospel-tinged R&B |
| Jaye P. Morgan |  | 1955-06-30 | DAHR search snippet https://adp.library.ucsb.edu/index.php/matrix/detail/2000315916/87699-Baby_dont_do_it (Decca matrix 87699) | Decca 9-29722 (45), 1955 | Jaye P. Morgan: Decca singles compilations |  | Pop cover |
| Steve Cropper with B.B. King and Shemekia Copeland |  | released 2011-08-09 | AllMusic https://www.allmusic.com/album/dedicated-a-salute-to-the-5-royales-mw0002139015 (album release date; track credits from SecondHandSongs snippet; recording dates not found) | 429 Records CD, 9 Aug 2011 | Dedicated: A Salute to the 5 Royales |  | Soul/blues tribute |
| The James Hunter Six |  | released 2018 | Daptone Bandcamp/Records page https://shopdaptonerecords.com/products/baby-dont-do-it (cut at the Whatever It Takes session, issued separately; MusicBrainz snippet lists 2018 single; exact date unconfirmed) | Daptone digital single, 2018 | Whatever It Takes (bonus track) / single |  | Retro soul and R&B (modern) |

Dated candidates: 4 (fewer than 8: few covers exist; four sourced)

### 1116. Hound Dog

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Big Mama Thornton (**first**) | Johnny Otis drums, Pete Lewis guitar, Mario Delagarde bass | 1952-08-13 | Wikipedia https://en.wikipedia.org/wiki/Hound_Dog_(song) | Peacock 1612 (78), Feb 1953 | Big Mama Thornton: Hound Dog / The Complete Peacock Recordings |  | Texas R&B / jump blues, vocal |
| Little Esther |  | 1953-03-11 | Wikipedia https://en.wikipedia.org/wiki/Hound_Dog_(song) | Federal 12126 (78), 1953 | Little Esther Phillips: Federal sides |  | R&B cover |
| Freddie Bell and the Bellboys |  | 1955 | Wikipedia https://en.wikipedia.org/wiki/Hound_Dog_(song) (recorded in Philadelphia in 1955); 45worlds Teen 101 | Teen 101 (78), 1955 | Freddie Bell and the Bellboys: Hound Dog / Rock and roll compilations |  | Rock and roll novelty rewrite |
| Elvis Presley |  | 1956-07-02 | Wikipedia https://en.wikipedia.org/wiki/Hound_Dog_(song) (RCA, New York) | RCA Victor 47-6604 (45), 13 Jul 1956 | Elvis Presley (1956) / Elvis' Golden Records |  | Rock and roll |
| Gene Vincent and His Blue Caps |  | 1956 | Wikipedia https://en.wikipedia.org/wiki/Hound_Dog_(song) (recorded 1956, released 2004) | Released 2004 | Gene Vincent compilations |  | Rockabilly |
| Jerry Lee Lewis |  | 1958-02-14 | Wikipedia https://en.wikipedia.org/wiki/Hound_Dog_(song) (Sun Studios, Memphis) | Sun session, later issued | Jerry Lee Lewis: Sun Records compilations |  | Rock and roll piano |
| Chubby Checker |  | 1960 | Wikipedia https://en.wikipedia.org/wiki/Hound_Dog_(song) (recorded 1960, released Dec 1961) | Released Dec 1961 | Chubby Checker compilations |  | Twist-era rock and roll |
| Little Richard |  | 1964-06 | Wikipedia https://en.wikipedia.org/wiki/Hound_Dog_(song) | 1964 | Little Richard: Vee-Jay / compilations |  | Rock and roll |
| The Everly Brothers |  | 1964-12-01 | Wikipedia https://en.wikipedia.org/wiki/Hound_Dog_(song) (released March 1965) | 1965 | The Everly Brothers: Beat and Soul (1965) |  | Pop/rock and roll |
| Junior Wells |  | 1965-09-22 | Wikipedia https://en.wikipedia.org/wiki/Hound_Dog_(song) | 1965 | Junior Wells compilations |  | Chicago blues |
| Big Mama Thornton (London) | Buddy Guy guitar and the American Folk Blues Festival musicians | 1965-10-20 | Library catalogue https://librarycatalog.ecu.edu/catalog/1066111 (Wessex Studio, London); personnel summary from search snippet, not verified | Arhoolie LP, 1966 | Big Mama Thornton in Europe |  | Electric Chicago blues, vocal |
| The Jimi Hendrix Experience |  | 1967 | Wikipedia https://en.wikipedia.org/wiki/Hound_Dog_(song) (BBC session recorded 1967, released 1998) | BBC Sessions, 1998 | BBC Sessions |  | Psychedelic blues rock |
| Vanilla Fudge |  | 1968-02 | Wikipedia https://en.wikipedia.org/wiki/Hound_Dog_(song) | 1968 | Vanilla Fudge: Near the Beginning |  | Psychedelic rock |
| Eric Clapton |  | released 1989 | Wikipedia https://en.wikipedia.org/wiki/Hound_Dog_(song) (Journeyman, Nov 1989; session date not found) | Journeyman (Reprise LP), Nov 1989 | Journeyman |  | Blues rock |
| Blue Harlem |  | released 2011 | Powerpop blog https://powerpop.blog/2024/11/02/blue-harlem-hallelujah-i-love-him-so/ (album year from a single blog post; session date not found) | Me and My Radio, 2011 | Me and My Radio |  | Modern swing and jump blues (London) |

Dated candidates: 15

### 1117. Please Love Me

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| B.B. King (**first**) |  | 1952-12 | MusicFactsDB search snippet https://musicfactsdb.com/Recording/Index/675797 (ACA Studios, Houston; crowd-edited, personnel disputed) | RPM 380 (78), Jun 1953 | B.B. King: The Vintage Years / RPM sides compilations |  | Electric Texas/Memphis blues |
| B.B. King (Live at the Regal) | B.B. King vocal and guitar; Lucille band | 1964-11-21 | Wikipedia https://en.wikipedia.org/wiki/B._B._King_discography (album recording date); track presence not verified on a page read | ABC-Paramount LP, 1965 | Live at the Regal |  | Live Chicago blues |
| Albert King | Albert King guitar and vocal, Willie James Exon guitar, James Washington organ, Roosevelt Pointer bass, Theotis Morgan drums | 1968-06-26 / 06-27 | Wikipedia https://en.wikipedia.org/wiki/Live_Wire/Blues_Power (Fillmore Auditorium, San Francisco) | Stax LP, Nov 1968 | Live Wire/Blues Power | 4:01 | Live electric blues |
| Ike & Tina Turner |  | released 1968 | WhoSampled snippet https://www.whosampled.com/cover/177767/Ike-%26-Tina-Turner-Please-Love-Me-B.B.-King-Please-Love-Me/ (Outta Season; release year from snippet, unconfirmed) | Blue Thumb LP, 1968-69 | Outta Season |  | Soul and blues revue |

Dated candidates: 4 (fewer than 8: only a handful of sourced versions found; SecondHandSongs refused direct fetch)

### 1118. The Things That I Used to Do

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Guitar Slim (**first**) | Ray Charles piano and arranger; Eddie Jones guitar and vocal | 1953-10-27 | Blues Hall of Fame https://blues.org/?p=13907 and Ray Charles site https://raycharles.cydstumpel.nl/?p=2102 (other sources: 16 or 26 Oct) | Specialty 482 (78), 1953 | Guitar Slim: The Things That I Used to Do / Specialty compilations | 2:57 | New Orleans blues |
| James Brown |  | 1964-03-24 | MusicBrainz search snippet (The Singles, Volume 3: 1964-1965; crowd-edited, sole source) | 1964 single | The Singles, Vol. 3: 1964-1965 / Showtime |  | Soul blues |
| Ike & Tina Turner |  | released 1966 | SecondHandSongs search snippet https://secondhandsongs.com/work/139813/versions (1966) | 1966 | Ike & Tina Turner: River Deep, Mountain High era compilations |  | Soul revue |
| Buddy Guy |  | 1968-11 | SecondHandSongs search snippet https://secondhandsongs.com/work/139813/versions (Nov 1968) | 1968 | Buddy Guy: A Man and the Blues |  | Chicago blues |
| Bobby Rush |  | 1969-03 | SecondHandSongs search snippet (Mar 1969) | 1969 | Bobby Rush compilations |  | Funk blues |
| Jimi Hendrix with Johnny Winter | Jimi Hendrix and Johnny Winter guitars | 1969 | Wikipedia https://en.wikipedia.org/wiki/The_Things_That_I_Used_to_Do (impromptu 1969 jam; released 2018) | Both Sides of the Sky, 2018 | Both Sides of the Sky |  | Blues jam |
| Freddie King |  | 1970-01 | SecondHandSongs search snippet (Jan 1970) | 1970 | Freddie King: Getting Ready... / compilations |  | Texas blues |
| Stevie Ray Vaughan and Double Trouble | Stevie Ray Vaughan guitar and vocal, Tommy Shannon bass, Chris Layton drums, Jimmie Vaughan rhythm guitar | 1984-01 | Wikipedia https://en.wikipedia.org/wiki/Couldn%27t_Stand_the_Weather (recorded Jan 1984, Power Station, New York) | Epic LP, 15 May 1984 | Couldn't Stand the Weather | 4:53 | Texas blues rock |
| The Fabulous Thunderbirds |  | 2001 | Search snippet of a fan discography (live; unverified) | 2001 | Fabulous Thunderbirds live release (title not confirmed) |  | Texas blues rock, live |
| Van Morrison and Joey DeFrancesco | Van Morrison vocals and saxophone, Joey DeFrancesco organ and trumpet, Dan Wilson guitar, Michael Ode drums, Troy Roberts tenor saxophone | released 2018-04-27 | Album release date from a search snippet (Sausalito sessions, 2018; exact days not found) | Sony Legacy CD, 27 Apr 2018 | You're Driving Me Crazy |  | Jazz-blues, modern |
| Magic Slim and the Teardrops |  | released 2019-03 | SecondHandSongs search snippet (Mar 2019; posthumous release, session date not found) | 2019 | Magic Slim and the Teardrops: late-career release (title not confirmed) |  | Chicago blues |

Dated candidates: 11

### 1119. You Upset Me Baby

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| B.B. King (**first**) |  | 1954-08-18 / 08-19 | MusicFactsDB/MusicBrainz-based snippet https://musicfactsdb.com/Recording/Index/457375 (Modern Studios, Culver City; another listing says 1954-05; crowd-edited) | RPM 416 (78), Oct 1954 | B.B. King: The Vintage Years / RPM sides compilations |  | Shuffle blues |
| B.B. King (Live at the Regal) | B.B. King vocal and guitar | 1964-11-21 | Wikipedia https://en.wikipedia.org/wiki/B._B._King_discography (album recording date); track presence not verified on a page read | ABC-Paramount LP, 1965 | Live at the Regal |  | Live Chicago blues |
| Albert King |  | released 1977 | SecondHandSongs snippet https://secondhandsongs.com/performance/145529/versions (1977; album and session date not found) | 1977 | Albert King late-1970s album (title not confirmed) |  | Electric blues |
| Luther Allison |  | released 1979 | SecondHandSongs snippet (1979; session date not found) | 1979 | Luther Allison late-1970s album (title not confirmed) |  | Chicago blues |
| Eddy Clearwater |  | released 1991 | SecondHandSongs snippet (1991; session date not found) | 1991 | Eddy Clearwater early-1990s album (title not confirmed) |  | Chicago blues |
| Magic Slim and the Teardrops |  | released 1994 | SecondHandSongs snippet (1994; session date not found) | 1994 | Magic Slim mid-1990s album (title not confirmed) |  | Chicago blues |
| Gary Moore |  | released 2001 | SecondHandSongs snippet (2001; session date not found) | 2001 | Back to the Blues (album title not confirmed from a page read) |  | British blues rock |
| Joe Bonamassa |  | released 2003-08-26 | SecondHandSongs snippet (release 26 Aug 2003; session date not found) | 2003 | Blues Deluxe (album title not confirmed from a page read) |  | Blues rock |
| Sugaray Rayford |  | released 2010 | SecondHandSongs snippet (credited as Sugaray, 2010; session date not found) | 2010 | Sugaray Rayford early album (title not confirmed) |  | Modern soul blues |

Dated candidates: 9

### 1120. Mambo Baby

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Ruth Brown and Her Rhythmakers (**first**) |  | 1954-08-11 | DAHR (search snippet) https://adp.library.ucsb.edu/index.php/matrix/refer/2000495457; a fan site gives 1954-12-20 (conflict) | Atlantic 1044 (78), 1954 | Ruth Brown: Miss Rhythm / Best of Ruth Brown |  | Latin-tinged R&B |

Dated candidates: 1 (fewer than 8: no cover with a sourced date was found)

### 1121. Pledging My Love

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Johnny Ace (**first**) | Johnny Otis vibraphone and band (credited as Johnny Board's Orchestra) | 1954 | Wikipedia https://en.wikipedia.org/wiki/Pledging_My_Love (Duke 136, Dec 1954; session day not found) | Duke 136 (78), Dec 1954 | Johnny Ace: Memorial Album / Pledging My Love | 2:29 | R&B slow blues ballad |
| Teresa Brewer | Jack Pleis orchestra | 1955-01-22 | DAHR search snippet https://adp.library.ucsb.edu/index.php/matrix/refer/2000315583 (date from release listings) | Coral 61362 (78), 1955 | Teresa Brewer: Coral singles |  | Pop cover |
| Roy Hamilton | Neal Hefti arrangement | released 1958-09 | 45worlds https://mail.45worlds.com/78rpm/record/9294ca (Epic 9294, Sep 1958; session date not found) | Epic 9294 (45), Sep 1958 | With All My Love |  | Pop-soul ballad |
| Percy Sledge |  | released 1967 | Wikipedia https://en.wikipedia.org/wiki/Pledging_My_Love (1967 single; session date not found) | 1967 single | Percy Sledge singles compilations |  | Southern soul |
| LaVern Baker |  | released 1970 | Wikipedia https://en.wikipedia.org/wiki/Pledging_My_Love (album Let Me Belong to You) | Let Me Belong to You, 1970 | Let Me Belong to You |  | Soul/R&B vocal |
| Kitty Wells |  | released 1971 | Wikipedia https://en.wikipedia.org/wiki/Pledging_My_Love (single, country chart 49) | 1971 single | Pledging My Love (Kitty Wells) |  | Country |
| Jerry Lee Lewis |  | released 1972 | Wikipedia https://en.wikipedia.org/wiki/Pledging_My_Love (double LP Live (London); recording date not found) | 1972 | Live (Jerry Lee Lewis, London) |  | Country rock and roll, live |
| Diana Ross and Marvin Gaye |  | released 1973 | Wikipedia https://en.wikipedia.org/wiki/Pledging_My_Love (album Diana & Marvin) | Diana & Marvin, 1973 | Diana & Marvin |  | Soul duet |
| Roy Orbison |  | released 1976 | Wikipedia https://en.wikipedia.org/wiki/Pledging_My_Love (album I'm Still in Love with You) | 1976 | I'm Still in Love with You |  | Pop-country ballad |
| Elvis Presley |  | 1976-10-29 | Keith Flynn session log https://www.keithflynn.uk/recording-sessions/761029.html and a Wikipedia-mirror Moody Blue table (Graceland Jungle Room); fan-site sources | RCA LP, 1977 | Moody Blue |  | Pop-country ballad |
| Emmylou Harris |  | released 1983-10 | Wikipedia https://en.wikipedia.org/wiki/White_Shoes (released Oct 1983; session date not found) | Warner Bros. LP, 1983 | White Shoes |  | Country |
| Aaron Neville |  | released 1986 | Wikipedia https://en.wikipedia.org/wiki/Pledging_My_Love (EP Orchids in the Storm) | Orchids in the Storm EP, 1986 | Orchids in the Storm |  | New Orleans soul |
| Solomon Burke |  | released 1993 | Wikipedia https://en.wikipedia.org/wiki/Pledging_My_Love (album Soul of the Blues) | 1993 | Soul of the Blues |  | Soul blues |
| Little Milton |  | released 1994 | Wikipedia https://en.wikipedia.org/wiki/Pledging_My_Love (album I'm a Gambler) | 1994 | I'm a Gambler |  | Soul blues |

Dated candidates: 14

## Spotify matching (2026-12-08)

44 recordings matched; `tracks:verify` reports 0 issues. Every tune has its first recording.

Per tune: I Don't Know 2, Baby Don't Do It 4, Hound Dog 13, Please Love Me 4, The Things That I Used to Do 6, You Upset Me Baby 6, Mambo Baby 1, Pledging My Love 11.

Left out (fewer is better than wrong):
- Hound Dog: Freddie Bell and the Bellboys (Spotify copies may be a later re-recording, not Teen 101), Gene Vincent and Vanilla Fudge (no hit).
- The Things That I Used to Do: Ike & Tina Turner 1966 and Buddy Guy 1968 (only later, different recordings found); Bobby Rush, Hendrix/Winter, Fabulous Thunderbirds, Magic Slim (no hit).
- You Upset Me Baby: Eddy Clearwater (album dated 1989 on Spotify, notes say 1991); Magic Slim, Sugaray Rayford (no hit).
- Pledging My Love: Jerry Lee Lewis (London hits are the 1973 Session album, not the 1972 live album in the notes); Roy Orbison (only a 2005 compilation); Kitty Wells, Aaron Neville (no hit).

Judgement calls:
- Pledging My Love, Roy Hamilton: Spotify dates the album April 1958, the notes September 1958; kept as release year 1958.
- Hound Dog, Little Esther: the Spotify track (with Johnny Otis and the Robins) is taken as Federal 12126; it comes from a compilation, not the original issue.
- Pledging My Love, Teresa Brewer: taken from the 1956 Coral album Teresa, assumed to be the Coral 61362 single recording.
- The Things That I Used to Do: Freddie King and Van Morrison tracks are titled "The Things I Used to Do" (added to KNOWN_OK).
