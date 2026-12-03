# Research notes: R&B, jump blues and soul-jazz artists

Recordings of catalog tunes by the first fourteen artists (Louis Prima, Lloyd Glenn, Sam Cooke, Louis Jordan,
Buddy Johnson, Joe Liggins, Sammy Price, Carrie Smith, Ray Charles, Roy Milton, Roy Brown, B. B. King, Earl Bostic
and Big Joe Turner) and then by every further artist listed in
[`rhythm-and-blues-research.md`](rhythm-and-blues-research.md), which also has the background on the genres.

**Status: the R&B research is completed for now.** Every listed artist has been researched, searched on Spotify
and merged. Rejected and undated candidates are noted in each artist's section.

## Method

- Discographies come from MusicBrainz (artist → recordings), checked against session discographies where one
  could be read: jazzdisco.org, DAHR, Wikipedia album and discography articles, label and reissue notes.
- Only tunes in the 1000-tune catalog are added. Originals, contrafacts and different songs with a catalog title
  are left out (listed below where the title could mislead).
- `recorded` is the session date where a source gives one. Otherwise it holds the original release date
  (`dateIsRelease: true`), never a reissue's.
- Each Spotify track was matched by title, credited artist, album and length, and checked as playable in PL.
  Remakes of an artist's own hits (Louis Jordan's 1956–57 Mercury versions, for example) were not taken for the
  original sessions.
- Genres follow the rule in the README: `Jump blues` for 1940s–mid-1950s small-band jump, `Rhythm and blues` for
  R&B from about 1950 that isn't jump, `Soul jazz`, `Vocal jazz`, `Swing` and `Mainstream jazz` as before. Each
  recording is classified by its own style, so one artist can appear in several genres.

## Existing recordings moved to the new genres

Recordings already in the catalog whose `style` names jump blues or R&B first were moved to the new genres,
following the rule that the first genre a style names wins:

- To `Jump blues`: Louis Jordan’s Is You Is or Is You Ain’t My Baby? (1943), Pinetop’s Boogie Woogie (1941) and
  Baby, It’s Cold Outside with Ella Fitzgerald (1949); Louis Prima’s Just a Gigolo (1956), Pennies from Heaven
  (1957) and That Old Black Magic (1958); Buddy Johnson’s Since I Fell for You (1945); Illinois Jacquet’s Just
  A-Sittin’ and A-Rockin’ (1951); Wee Bea Booze’s See See Rider (1942); Eddie “Cleanhead” Vinson’s Is You Is
  (1957).
- To `Rhythm and blues`: Earl Bostic’s Flamingo (1951) and Cherokee (1952); Percy Mayfield, The Drifters, Fats
  Domino, Dinah Washington (Teach Me Tonight), Brook Benton, Ray Charles (Alexander’s Ragtime Band), Jimmy
  Forrest (Night Train), Big Maybelle, Ruth Brown (Happiness Is a Thing Called Joe), Etta James (At Last, A
  Sunday Kind of Love), Little Willie John, The Coasters, Little Willie Littlefield, Wilbert Harrison and The
  Orioles.
- Left as they were: big-band jump (Cootie Williams, Lionel Hampton’s Red Top) stays `Swing`, King Curtis’s organ
  Harlem Nocturne stays `Soul jazz`, Al Hibbler’s R&B-flavoured jazz vocal stays `Vocal jazz`.
- Ray Charles’s Ruby (1960), from Dedicated to You, moves from `Soul jazz` to `Vocal jazz` like the rest of that
  album’s orchestral vocals.

## Roy Brown

- MusicBrainz: https://musicbrainz.org/artist/2054c4db-4d37-4748-a355-de7ee7a6d6fa
- Notes: New Orleans-born jump blues / R&B shouter (1925-1981; Good Rockin' Tonight, 1947 DeLuxe, Imperial, King, Bluesway, etc.). I pulled his complete MusicBrainz recording list (273 distinct titles) and compared normalised titles against catalog-titles.txt; the only hit was 'Love for Sale', which is a 1981 live track (San Francisco Blues Festival Vol. 1, 5:45) / 1993 live album, not a dated studio session of Cole Porter's tune and not worth a Spotify query. His repertoire is blues and R&B originals (Good Rockin' Tonight, Hard Luck Blues, Boogie at Midnight, Cadillac Baby, Butcher Pete, Rockin' at Midnight, Mighty Mighty Man, Miss Fanny Brown, Let the Four Winds Blow, Worried Life Blues, Please Don't Go, ...), none of which is a catalog tune. I did not consult Praguefrank/45cat/Ruppli because the MusicBrainz list (which includes the King, DeLuxe, Imperial and Bluesway material) showed no standards; sources not needed for any date. Spotify requests used: 0.
- Added: 0 recordings

Left out:

- Love for Sale (San Francisco Blues Festival Vol. 1 (1981); Good Rockin' Tonight (live, 1993)): Live 1981 performance (5:45), undated session and possibly a different song; not a studio original-era recording.
- Cry Baby Blues; Rainy Weather Blues; Trouble Blues; Train Time Blues; Jailhouse Blues; Worried Life Blues; Rocks Is My Pillow; Rockin' at Midnight; Caldonia's Wedding Day; Saturday Night; Everybody; Please Don't Go (various): Near-miss titles only: originals or blues songs that are not catalog tunes (e.g. Rocks Is My Pillow vs Rocks in My Bed #933; Trouble Blues vs Trouble in Mind #409; Worried Life Blues is not in the catalog).
- All other sides (Good Rockin' Tonight, Hard Luck Blues, Boogie at Midnight, Butcher Pete, Cadillac Baby, Let the Four Winds Blow, Mighty Mighty Man, Miss Fanny Brown, Hip Shakin' Baby, Queen of Diamonds, ...) (DeLuxe, Imperial, King, Bluesway): not in catalog

## B.B. King

- MusicBrainz: https://musicbrainz.org/artist/dcb03ce3-67a5-4eb3-b2d1-2a12d93a38f3
- Notes: Blues singer-guitarist (1925-2015). I pulled his full MusicBrainz recording list (2291 distinct titles) and matched normalised titles against the catalog; candidates were then dated from Wikipedia album pages (Heart to Heart, Reflections, Deuces Wild, Riding with the King, Makin' Love Is Good for You), Jazz Journal's review of the Mr. Blues / Confessin' the Blues CD, 45worlds and MusicBrainz. B.B. King sessions of the 1950s-60s are poorly dated in free sources (no Ruppli-based list was reachable), so almost every addition carries dateIsRelease: true (release year/date) rather than a session date; only 'By Myself' has a documented 1962-63 session window, and since sources disagree its August 1963 release date is given. The classification: Rhythm and blues for the ABC-Paramount R&B ballads and blues duets, Vocal jazz for the Diane Schuur duets (matching the catalog's existing entry) and the 2003 Reflections standards album, Jump blues for the Louis Jordan tribute track, Other for the spiritual. Doubtful: the catalog's 'The Thrill Is Gone' is a different song; 'Compositions of Duke Ellington and Others' and 'Walkin'' were rejected as unverifiable. Spotify requests used: 22 (19 + 1 + 2).
- Added: 22 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Come Rain or Come Shine | Come Rain or Come Shine | Reprise, Riding with the King (2000) | 2000-06-12 (release) | Rhythm and blues | `2Z7U506Agti2s9uxP564LE` | [1](https://en.wikipedia.org/wiki/Riding_with_the_King_(B._B._King_and_Eric_Clapton_album)) |
| They Can’t Take That Away from Me | They Can't Take That Away From Me | GRP, Heart to Heart (1994) | 1994 (release) | Vocal jazz | `5SfvEQWLjqoPhF3iBdClIr` | [1](https://en.wikipedia.org/wiki/Heart_to_Heart_(Diane_Schuur_and_B._B._King_album)) [2](https://en.wikipedia.org/wiki/Diane_Schuur) |
| Exactly Like You | Exactly Like You | Geffen, Reflections (2003) | 2003-06-10 (release) | Vocal jazz | `35wv6XmlsbJsk3faHowlZ7` | [1](https://en.wikipedia.org/wiki/Reflections_(B._B._King_album)) |
| Since I Fell for You | Since I Fell For You | MCA, Makin' Love Is Good for You (2000) | 2000-04-25 (release) | Rhythm and blues | `6wFzbfT5AHFH4Bth7mfpO0` | [1](https://en.wikipedia.org/wiki/Makin%27_Love_Is_Good_for_You) |
| Please Send Me Someone to Love | Please Send Me Someone To Love | ABC-Paramount, Confessin' the Blues (1965) | 1965 (release) | Rhythm and blues | `09BTLHW2vFbGrzjevQYePd` | [1](https://jazzjournal.co.uk/?p=38099) [2](https://musicbrainz.org/release/b8143515-5e59-4b5f-9d27-b106a1af310d) |
| Please Send Me Someone to Love | Please Send Me Someone To Love | MCA, Deuces Wild (1997) | 1997-11-04 (release) | Rhythm and blues | `1NRZsuvO69KzsPfUx3ZNo9` | [1](https://en.wikipedia.org/wiki/Deuces_Wild_(B._B._King_album)) |
| I Want a Little Girl | I Want A Little Girl | Geffen, Reflections (2003) | 2003-06-10 (release) | Vocal jazz | `36rWD36CCp3ngTuatIZbTH` | [1](https://en.wikipedia.org/wiki/Reflections_(B._B._King_album)) |
| It Had to Be You | It Had To Be You | GRP, Heart to Heart (1994) | 1994 (release) | Vocal jazz | `3s0ZaBGpBFholD906Zgqqy` | [1](https://en.wikipedia.org/wiki/Heart_to_Heart_(Diane_Schuur_and_B._B._King_album)) [2](https://en.wikipedia.org/wiki/Diane_Schuur) |
| See See Rider | See See Rider | ABC-Paramount, Confessin' the Blues (1965) | 1965 (release) | Rhythm and blues | `70eoFJQdasMXV0bROdkgDJ` | [1](https://jazzjournal.co.uk/?p=38099) [2](https://musicbrainz.org/release/b8143515-5e59-4b5f-9d27-b106a1af310d) |
| Swing Low, Sweet Chariot | Swing Low, Sweet Chariot | Crown, B.B. King Sings Spirituals (1959) | 1959 (release) | Other | `4tZ9h10e4jL1Xj3cZ5CbDf` | [1](https://musicbrainz.org/release/c702b517-efc9-414f-8149-7fc8c5851759) |
| Goin’ to Chicago Blues | Goin' To Chicago Blues | ABC-Paramount, Confessin' the Blues (1965) | 1965 (release) | Rhythm and blues | `2zaKOD6AV0Leu5D2PlsF0j` | [1](https://jazzjournal.co.uk/?p=38099) [2](https://musicbrainz.org/release/b8143515-5e59-4b5f-9d27-b106a1af310d) |
| How Long, How Long Blues | How Long, How Long Blues | ABC-Paramount, Confessin' the Blues (1965) | 1965 (release) | Rhythm and blues | `7o6xmSpOG6LQiQMZ9iZDB7` | [1](https://jazzjournal.co.uk/?p=38099) [2](https://musicbrainz.org/release/b8143515-5e59-4b5f-9d27-b106a1af310d) |
| Try a Little Tenderness | Try A Little Tenderness | GRP, Heart to Heart (1994) | 1994 (release) | Vocal jazz | `6mzJsnbJcrFvx9kbbqEMzJ` | [1](https://en.wikipedia.org/wiki/Heart_to_Heart_(Diane_Schuur_and_B._B._King_album)) [2](https://en.wikipedia.org/wiki/Diane_Schuur) |
| Is You Is or Is You Ain’t My Baby? | Is You Is, Or Is You Ain't (My Baby) | MCA, Let the Good Times Roll: The Music of Louis Jordan (1999) | 1999-10-05 (release) | Jump blues | `1EsMTWwfWPL9f97iG9gtx6` | [1](https://musicbrainz.org/release/e737e132-cfda-411f-8900-09c2474af399) |
| By Myself | By Myself | ABC-Paramount ABC-456, 1963 | 1963-08 (release) | Rhythm and blues | `1PPwCyKauiiOqR2z4nY8j6` | [1](https://jazzjournal.co.uk/?p=38099) [2](https://mail.45worlds.com/vinyl/album/abc456) |
| I’ll String Along with You | I'll String Along With You | Geffen, Reflections (2003) | 2003-06-10 (release) | Vocal jazz | `6BXo2x8kdwBqM3n6Jg7i8Y` | [1](https://en.wikipedia.org/wiki/Reflections_(B._B._King_album)) |
| For Sentimental Reasons | (I Love You) For Sentimental Reasons | Geffen, Reflections (2003) | 2003-06-10 (release) | Vocal jazz | `5TjlmUn3NKHB1O2C6CKBvD` | [1](https://en.wikipedia.org/wiki/Reflections_(B._B._King_album)) |
| At Last | At Last | GRP, Heart to Heart (1994) | 1994 (release) | Vocal jazz | `3pSwHjz9hksdC8z7fZg1h9` | [1](https://en.wikipedia.org/wiki/Heart_to_Heart_(Diane_Schuur_and_B._B._King_album)) [2](https://en.wikipedia.org/wiki/Diane_Schuur) |
| The Glory of Love | Glory Of Love | GRP, Heart to Heart (1994) | 1994 (release) | Vocal jazz | `1G5atoqpR1cAfYZUwxvYtG` | [1](https://en.wikipedia.org/wiki/Heart_to_Heart_(Diane_Schuur_and_B._B._King_album)) [2](https://en.wikipedia.org/wiki/Diane_Schuur) |
| I Can’t Stop Loving You | I Can't Stop Loving You | GRP, Heart to Heart (1994) | 1994 (release) | Vocal jazz | `6VpncbIdM3aokDaqqFr4IY` | [1](https://en.wikipedia.org/wiki/Heart_to_Heart_(Diane_Schuur_and_B._B._King_album)) [2](https://en.wikipedia.org/wiki/Diane_Schuur) |
| What a Wonderful World (1967; Bob Thiele | What A Wonderful World | Geffen, Reflections (2003) | 2003-06-10 (release) | Vocal jazz | `5pgRKmr3CTCLmCwszo3wmI` | [1](https://en.wikipedia.org/wiki/Reflections_(B._B._King_album)) |
| Nobody Knows You When You’re Down and Out | Nobody Knows You When You're Down And Out | MCA, Let the Good Times Roll: The Music of Louis Jordan (1999) | 1999-10-05 (release) | Rhythm and blues | `2eUyfVpeq45J3kQmAI78YZ` | [1](https://musicbrainz.org/release/e737e132-cfda-411f-8900-09c2474af399) |

Left out:

- The Thrill Is Gone (Bluesway BLS-6037 / Completely Well, 1969): Wrong song: B.B. King's 1969 hit is Roy Hawkins and Rick Darnell's blues; the catalog's The Thrill Is Gone (#760) is the 1931 Ray Henderson / DeSylva / Brown tune.
- Every Day I Have the Blues (Live at the Regal 1964 and later live versions; Crown 1959 (existing)): The Crown 1959 studio version is already in the catalog; the others are live (Regal, Fillmore East, etc.) and were not considered.
- Don't Get Around Much Anymore (and Cottontail, Solitude, Sophisticated Lady, Take the 'A' Train, Mood Indigo, Jeep's Blues) (Crown, Compositions of Duke Ellington and Others (1960/61)): Instrumental Maxwell Davis-led Crown album; B.B. King appears only as a guest/credited name (Spotify credits 'Members of The Original Duke Ellington Orchestra, B.B. King'); his role and the session date could not be verified.
- Walkin' (Crown, Easy Listening Blues (1962)): Instrumental, probably an original or another tune of that title; not verified as the catalog's Walkin' (Richard Carpenter).
- Stormy Monday Blues (various (2000, 2006, 2008, 2012 releases)): Wrong song (T-Bone Walker's), and the releases are live or undated.
- I Want a Little Girl / Exactly Like You (5.1 mixes), Yesterday, What a Wonderful World etc. 2003 extras (Reflections 5.1 mix, 2003): Duplicates of the stereo Reflections tracks.
- Trouble in Mind; St. Louis Blues; Walkin' (alt.); Swing Low (with overdubs); When the Saints Go Marching In (RPM-Kent box (2015), Blues on the Bayou etc.): Undated takes from compilations or alternate/unissued takes; not searched.
- Lover Man; Auld Lang Syne; You Are My Sunshine; Take the 'A' Train; Try a Little Tenderness (1995); Blue 'n' Boogie; By Myself (1963 alt.); Please Send Me Someone to Love (live 1972) (B.B. King & Friends / Newport 1972 / live compilations): Live, undated or not examined for lack of a Spotify budget; no session sources found.
- Love Me Tender medley 'Nightlife / Please Send Me Someone to Love' (Love Me Tender (1982)): Live medley.
- Goin' to Chicago Blues; How Long, How Long Blues; See See Rider (Great Moments with B.B. King, 1981) (Compilation reissues): Reissues of the 1965 Confessin' the Blues takes.
- Come Rain or Come Shine (Riding with the King 20th anniversary) (2020 reissue): Reissue of the same 2000 take.
- I'm Putting All My Eggs in One Basket (Heart to Heart (1994)): Duplicate of the catalog's existing Diane Schuur and B.B. King entry.
- Is You Is... / other Louis Jordan songs (Caldonia, Choo Choo Ch'Boogie, Ain't Nobody Here but Us Chickens, Saturday Night Fish Fry, Early in the Mornin', Buzz Me, Knock Me a Kiss, Let the Good Times Roll, Jack You're Dead) (Let the Good Times Roll (1999)): not in catalog (Is You Is and Nobody Knows You were added).
- Hold On / Sweet Sixteen / Three O'Clock Blues / Rock Me Baby / Sweet Little Angel / Please Love Me / Worried Life Blues / Help the Poor etc. (RPM, Kent, ABC, MCA): not in catalog

## B.B. King (follow-up pass)

- MusicBrainz: https://musicbrainz.org/artist/dcb03ce3-67a5-4eb3-b2d1-2a12d93a38f3
- Notes: Second pass. Re-matched the 2291-title MusicBrainz list against the catalog and existing entries. Only Auld Lang Syne (2001 Christmas album) was new and found; Yesterday from Reflections was not found on Spotify. Other candidates (Trouble in Mind, Lover Man, Crown Ellington/instrumental items) are undated RPM takes, live jams or unverifiable. Spotify requests this pass: 3 for B.B. King.
- Added: 1 recording

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Auld Lang Syne | Auld Lang Syne | MCA, 2001 | 2001 (release) | Rhythm and blues | `3k5ja9RLntFO9cfn0PwinU` | [1](https://musicbrainz.org/artist/dcb03ce3-67a5-4eb3-b2d1-2a12d93a38f3) |

Left out:

- Yesterday (#619) (MCA/Geffen, Reflections (2003-06-10)): searched twice (with 'B.B. King' and 'BB King'); no Spotify track returned. Reflections 'Yesterday' is not found in the PL search.
- Trouble in Mind (2:36, B.B. King Wails 2003 / RPM-Kent box); Lover Man (7:28 Move to the Groove 2005); I Love You (not the Porter song, 'I Love You So'-type RPM side) (various): undated RPM take / live jam / wrong song; not pursued.
- Walkin', Cottontail, Sophisticated Lady, Take the 'A' Train, Don't Get Around Much Anymore, Blue 'n' Boogie (Crown 1960-62 / 1982): unchanged from first pass: Maxwell Davis-led instrumental Crown LPs, B.B. King's role and dates unverified.

## Big Joe Turner

- MusicBrainz: https://musicbrainz.org/artist/b123ba15-c4a5-4281-8117-2e57f8f02496
- Notes: Kansas City blues shouter (1911-1985). Discography built from the jazzdisco.org Atlantic Records (1956-59) and Pablo Records (1973-78) session listings (dates, personnel, matrix order), DAHR matrix pages for the Decca sides (read only via search-result summaries because adp.library.ucsb.edu returns 403 to curl/WebFetch), MusicBrainz dated track titles for the 1942 Decca session, and the MusicBrainz recording list for catalog-title matching. WARNING: MusicBrainz merges Big Joe Turner with the stride pianist Joe Turner (1907-1990): the 1965 Feel So Fine, 1976 Another Epoch / In the Evening and other 'Joe Turner' tracks on standards (Honeysuckle Rose, Perdido, I Can't Get Started, Summertime, Sweet Lorraine, Squeeze Me, Liza, Rosetta, Star Dust, Pennies from Heaven (1976) ...) are not the shouter and were not used. Genres: Decca 1940-42 sides with Freddie Slack / Willie Smith are Swing (as the catalog's existing Goin' to Chicago Blues 1941); the 1956 Boss of the Blues and 1959 Big Joe Rides Again dates, and the Pablo dates, are Mainstream jazz (consistent with the catalog's Roll 'Em Pete 1956); the Atlantic R&B band sides of 1956-58 are Jump blues / Rhythm and blues. Gaps: Pennies from Heaven (Big Joe Rides Again, 4:19) could not be dated (jazzdisco lists the March 1956 Boss session's Pennies from Heaven as unissued and gives no 1959 take; Spotify length matches the 1956 outtake too), so it was rejected. Joe's Stormy Monday is T-Bone Walker's song, not the catalog's Eckstine/Hines Stormy Monday Blues. Spotify requests used for this artist: 22 searches (plus 0 retries), 3 of which were on candidates later rejected (Honeysuckle Rose, Pennies from Heaven, Stormy Monday) and 1 on the Pablo I Want a Little Girl, which found nothing usable.
- Added: 17 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| St. Louis Blues | St. Louis Blues | Atlantic LP 1234, 1956 | 1956-03-07 | Mainstream jazz | `3lEw8ehBj6BZ4VhjHPT1er` | [1](https://www.jazzdisco.org/atlantic-records/discography-1956/) [2](https://en.wikipedia.org/wiki/The_Boss_of_the_Blues) |
| Time After Time | Time After Time | Atlantic LP 1332, 1960 | 1959-09-10 | Mainstream jazz | `5kYFgnuRLnIvTBwq5YdsNb` | [1](https://www.jazzdisco.org/atlantic-records/discography-1959/) |
| Somebody Loves Me | Somebody Loves Me | Pablo 2310-943, 1991 | 1978-06-22 | Mainstream jazz | `6y9EdxwV3nCIwHlFCQaROd` | [1](https://www.jazzdisco.org/pablo-records/discography-1977-1978/) |
| Sweet Sue, Just You | Sweet Sue - Single Version | Atlantic 45-2072 (b/w My Reasons for Living), 1960 | 1958-01-22 | Rhythm and blues | `5snEuUkUnFmlnflFJtp3rA` | [1](https://www.jazzdisco.org/atlantic-records/discography-1958/) |
| Since I Fell for You | Since I Fell For You | Pablo 2310-709, 1974 | 1973-12-11 | Mainstream jazz | `0JoS3wMBUv6MawhmdihasJ` | [1](https://www.jazzdisco.org/pablo-records/discography-1973-1976/) |
| Blues in the Night | Blues In The Night | Decca (Blues in the Night / Cry Baby Blues), 1942 | 1942-01-28 | Swing | `0mCvYrc7EHoLAGxpAny5Y1` | [1](https://musicbrainz.org/recording/f5b30413-8be3-4a29-8562-62b6b65f24a9) [2](https://adp.library.ucsb.edu/index.php/matrix/refer/2000269288) |
| Blues in the Night | Blues In the Night | Atlantic 1184 (b/w Jump for Joy), 1958 | 1958-01-22 | Rhythm and blues | `1Fr4roAVAgsmDpPvUHCOna` | [1](https://www.jazzdisco.org/atlantic-records/discography-1958/) [2](https://adp.library.ucsb.edu/index.php/matrix/refer/2000497078) |
| You’re Driving Me Crazy (What Did I Do?) | You're Driving Me Crazy | Atlantic LP 1234, 1956 | 1956-03-07 | Mainstream jazz | `4Vdpi9Po1dEWrioEVPKdWw` | [1](https://www.jazzdisco.org/atlantic-records/discography-1956/) [2](https://en.wikipedia.org/wiki/The_Boss_of_the_Blues) |
| Until the Real Thing Comes Along | Until the Real Thing Comes Along | Atlantic LP 1332, 1960 | 1959-09-09 | Mainstream jazz | `32LK1VwvM4cj91BMdCF3Mo` | [1](https://www.jazzdisco.org/atlantic-records/discography-1959/) |
| I Want a Little Girl | I Want a Little Girl | Atlantic LP 1234, 1956 | 1956-03-07 | Mainstream jazz | `7tKTiH52ruAtk3uRjSOPki` | [1](https://www.jazzdisco.org/atlantic-records/discography-1956/) [2](https://en.wikipedia.org/wiki/The_Boss_of_the_Blues) |
| Trouble in Mind | Trouble In Mind | Atlantic 1155 (b/w I Need a Girl), 1957 | 1957-05-13 | Rhythm and blues | `1f19tEqSogj6aALDZcbYo3` | [1](https://www.jazzdisco.org/atlantic-records/discography-1957/) |
| How Long, How Long Blues | How Long Blues | Atlantic LP 1234, 1956 | 1956-03-06 | Mainstream jazz | `06KGQe80HpluetYuGxBivG` | [1](https://www.jazzdisco.org/atlantic-records/discography-1956/) [2](https://en.wikipedia.org/wiki/The_Boss_of_the_Blues) |
| How Long, How Long Blues | How Long, How Long Blues | Pablo 2310-760, 1976 | 1975-08-27 | Mainstream jazz | `6Jo2OLzq4QbAauxX4EgUZ0` | [1](https://www.jazzdisco.org/pablo-records/discography-1973-1976/) |
| Red Sails in the Sunset | Red Sails In the Sunset | Atlantic 1131 (b/w After Awhile), 1957 | 1956-11-20 | Rhythm and blues | `0TQzIeaXYKzFhzNPM7VVa0` | [1](https://www.jazzdisco.org/atlantic-records/discography-1956/) |
| Careless Love | Careless Love | Decca 7827, 1941 | 1940-11-26 | Swing | `0rNAie3ofypBfloM4nE126` | [1](https://adp.library.ucsb.edu/index.php/matrix/refer/2000296508) [2](https://adp.library.ucsb.edu/index.php/objects/refer/315352) [3](https://mail.45worlds.com/78rpm/record/7827) |
| Rocks in My Bed | Rocks In My Bed | Decca 4093, 1941 | 1941-09-08 | Swing | `7wPDkiRGhAwMkqmHhLDWsG` | [1](https://adp.library.ucsb.edu/index.php/matrix/refer/2000269161) [2](https://adp.library.ucsb.edu/index.php/objects/detail/313043/Decca_4093) [3](https://musicbrainz.org/release/de9d02e4-e3ff-4021-9212-647258a967c6) |
| Every Day I Have the Blues | Everyday I Have The Blues | Pablo 2310-818, 1978 | 1975-03-03 | Mainstream jazz | `2AH2RF73oIhWiSWtH5ZZHr` | [1](https://www.jazzdisco.org/pablo-records/discography-1973-1976/) |

Left out:

- Pennies from Heaven (Atlantic LP 1332, Big Joe Rides Again (1960) / Spotify 6OPmZKXNueAj07HNWzrwMc 4:19): Undated: jazzdisco's two Sept 1959 sessions do not include it, while the unissued 1956-03-07 Boss of the Blues session has a Pennies from Heaven of nearly the same length; the take cannot be assigned to a session.
- (We're Gonna) Jump for Joy (Atlantic 1184, 1958-01-22): Different song with the same title: a Turner original (DAHR notes composer Turner, Progressive BMI), not Ellington's Jump for Joy (catalog #935).
- Stormy Monday / Stormy Monday Blues (Pablo 1974-09-18 (Trumpet Kings), Pablo 1975-03-03 and others): Wrong song: T-Bone Walker's Call It Stormy Monday, not the catalog's 1942 Stormy Monday Blues (Eckstine, Hines, Crowder).
- Goin' to Chicago Blues (Decca 4093, 1941-09-08): Duplicate of the catalog's existing Joe Turner with the Freddie Slack Trio entry.
- Roll 'Em Pete (Atlantic 1956; Pablo 1973 (The Bosses); National / other remakes): The 1956 session is already in the catalog; the other versions are later remakes of his own hit and were not pursued.
- Rocks in My Bed (1945 National, 1978 Pablo) (National 1945-02-02; Pablo 2310-863, 1978-06-22): Remakes of the 1941 Decca record; only the original Decca take was added.
- Careless Love (1945-46 National with Pete Johnson; 1955 Atlantic) (Atomic Boogie / Joe Turner and Pete Johnson): Remakes of the 1940 Decca record; not added. ((Love Oh) Careless Love, Atlantic 1959-06-18 is a different song.)
- I Want a Little Girl (Pablo 1975-08-27) (Pablo 2310-760, Nobody in Mind): Dated (jazzdisco) but the Spotify search for it returned only the 1956 Atlantic version and Roomful of Blues remakes; the Pablo track was not found in the two searches.
- Red Sails in the Sunset (Pablo 1975-08-27) (Pablo 2310-760): Not searched (budget); the 1956 Atlantic version was added instead.
- Time After Time / St. Louis Blues (Pablo 1977-02-08) (Pablo 2310-800 / 2310-943): Dated (jazzdisco) but not searched; the earlier Atlantic sessions of the tunes were added.
- Honeysuckle Rose; Perdido; I Can't Get Started (Feel So Fine (Fontana 1965, with Buck Clayton, recorded Zagreb? 1965-06-02)): Joe's vocal on these is not documented (long instrumental tracks 7-9 min); Spotify only shows 'Honeysuckle Rose' as a 2:28 1965 All Star Jam Session track; date source is a single unverified listing.
- Summertime; Sweet Lorraine; I've Got the World on a String; Squeeze Me; Liza; Rosetta; Star Dust; Sweet Georgia Brown; Ain't Misbehavin'; Isn't It Romantic; Cheek to Cheek; Somebody Loves Me (1991); I Can't Give You Anything but Love; I Left My Heart in San Francisco; I'm Gonna Sit Right Down and Write Myself a Letter; Time After Time (1984) (various, 1976-2018): Mostly the stride pianist Joe Turner (merged with Big Joe in MusicBrainz), or late/live or undated material.
- Every Day I Have the Blues (Bluesway 1967-70) (Turns On the Blues, 1970): Not searched; the 1975 Pablo session was added instead.
- How Long, How Long Blues (National 1945-47; Savoy) (Atomic Boogie): Remake era National session; not dated or searched (a 1948 single exists).
- Kansas City Blues / Corrine, Corrina / Honey Hush / Shake, Rattle and Roll / Flip, Flop and Fly / Wee Baby Blues / Cherry Red / Piney Brown Blues / Chains of Love / Midnight Special Train and other sides (Decca, National, Atlantic): Not in catalog. (Kansas City Blues is a different song from the catalog's Kansas City, #929; no Joe Turner recording of that was found.)

## Big Joe Turner (follow-up pass)

- MusicBrainz: https://musicbrainz.org/artist/b123ba15-c4a5-4281-8117-2e57f8f02496
- Notes: Second pass. Re-reading the jazzdisco Pablo listing (https://www.jazzdisco.org/pablo-records/) showed the first pass was wrong to treat Pablo 2310-776 'In the Evening' (RCA Studios LA, 1976-03-10, Joe Turner vocal with a blues band) as the stride pianist's album; four tunes from it, four from The Midnight Special (1976-05-27), Red Sails in the Sunset (Nobody in Mind, 1975-08-27) and St. Louis Blues / Time After Time (1977-02-08) were matched and added (11 additions). Only the Pablo I Want a Little Girl was not on Spotify. Spotify requests this pass: about 15 searches for Joe Turner.
- Added: 11 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Summertime | Summertime | Pablo 2310-776 | 1976-03-10 | Mainstream jazz | `3bOsn9FoYfJ0nPW8onduPv` | [1](https://www.jazzdisco.org/pablo-records/) |
| St. Louis Blues | St. Louis Blues | Pablo 2310-800, 1977 | 1977-02-08 | Mainstream jazz | `7gSATPhDl8RlqEUM8Mo40Y` | [1](https://www.jazzdisco.org/pablo-records/) |
| Sweet Lorraine | Sweet Lorraine | Pablo 2310-776 | 1976-03-10 | Mainstream jazz | `4IPhjwtWLXPFtxI12FVwvn` | [1](https://www.jazzdisco.org/pablo-records/) |
| Pennies from Heaven | Pennies From Heaven | Pablo 2310-776 | 1976-03-10 | Mainstream jazz | `7mPXPNNNk6fltDmIQlprYL` | [1](https://www.jazzdisco.org/pablo-records/) |
| Time After Time | Time After Time | Pablo 2310-943, 1991 (recorded for 2310-800) | 1977-02-08 | Mainstream jazz | `4RWQufzlsXnJG8qMBTdisq` | [1](https://www.jazzdisco.org/pablo-records/) |
| I Can’t Give You Anything but Love | I Can't Give You Anything But Love | Pablo 2310-844, 1980 | 1976-05-27 | Mainstream jazz | `5zSTShXHT6oFheRg4pYkbg` | [1](https://www.jazzdisco.org/pablo-records/) |
| I’ve Got the World on a String | I've Got The World On A String | Pablo 2310-776 | 1976-03-10 | Mainstream jazz | `2ub6bqUfTL4ao6h2t4DUzQ` | [1](https://www.jazzdisco.org/pablo-records/) |
| You’re Driving Me Crazy (What Did I Do?) | You're Driving Me Crazy | Pablo 2310-844 | 1976-05-27 | Mainstream jazz | `0gazLqN1uKgJLpYWMI8OFh` | [1](https://www.jazzdisco.org/pablo-records/) |
| I’m Gonna Sit Right Down and Write Myself a Letter | I'm Gonna Sit Right Down And Write Myself A Letter | Pablo 2310-844, 1980 | 1976-05-27 | Mainstream jazz | `6DhHlugT4yYfF94UrbQQUk` | [1](https://www.jazzdisco.org/pablo-records/) |
| Red Sails in the Sunset | Red Sails In The Sunset | Pablo 2310-760, 1976 | 1975-08-27 | Mainstream jazz | `5O2eTZA2P0Lvzs2DyWQm1P` | [1](https://www.jazzdisco.org/pablo-records/) |
| I Left My Heart in San Francisco | I Left My Heart In San Francisco | Pablo 2310-844 | 1976-05-27 | Mainstream jazz | `569Fshh8fZVx32mOU3ZKku` | [1](https://www.jazzdisco.org/pablo-records/) |

Left out:

- Somebody Loves Me / Rocks in My Bed (Pablo 2310-863 (1978-06-22)): Somebody Loves Me already in catalog; Rocks in My Bed 1978 is a remake of his own 1941 hit.
- Pennies from Heaven (Atlantic, Big Joe Rides Again) (Atlantic 1332): still undated (4:19); the 1976 Pablo take was added instead.
- Every Day I Have the Blues (Bluesway 1967-70), How Long (National 1945-47), Honeysuckle Rose/Perdido (Feel So Fine 1965) (various): undated or doubtful vocal; unchanged from first pass. Summertime etc. from the stride pianist's 'Another Epoch' (1976, Pablo 2310-763, solo piano) are NOT Big Joe; 'In the Evening' is.
- Stormy Monday, Jump for Joy (Turner original), Roll 'Em Pete / Rocks in My Bed / Careless Love remakes (various): wrong song or remake of own earlier hit; unchanged from first pass.
- I Want a Little Girl (#360) (Pablo 2310-760, Nobody in Mind (1975-08-27)): no Pablo track found on Spotify in two searches (only the 1956 Atlantic take and Roomful of Blues remakes).

## Earl Bostic

- MusicBrainz: https://musicbrainz.org/artist/4fa43047-75f2-4590-b7a9-4c66dba0099d
- Notes: Earl Bostic, alto saxophonist, King Records 1948-59. Session dates from the King session list on copaceticcomics.com (Wikipedia-derived; the Wikipedia page itself gives no session dates), and from date tags in Spotify track titles on the Classics compilations (mm-dd-yy), which agree with the list except The Very Thought of You (06-04 vs 06-06). MusicBrainz title matches against the catalog; originals identified by length (Spotify vs MusicBrainz lengths of the 78s). Not every track is individually confirmed against matrix numbers: where Spotify carries no date the track is a compilation of original takes chosen by length. Gotham-era sides rejected for lack of precise dates.
- Added: 21 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| These Foolish Things | These Foolish Things (05-27-54) | King, 1954 | 1954-05-27 | Rhythm and blues | `5HQmI2Cp8rOL9ucKyznlGz` | [1](https://copaceticcomics.com/artists/Earl%20Bostic) |
| Ain’t Misbehavin’ | Ain't Misbehavin' (04-07-52) | King, 1952 | 1952-04-07 | Rhythm and blues | `6ONdsTgGGGpSN7eBLTlpcO` | [1](https://copaceticcomics.com/artists/Earl%20Bostic) |
| Night and Day | Night And Day | King, 1954 | 1954-10-08 | Rhythm and blues | `0eInDGmFs9vFc6KO0ytR6j` | [1](https://copaceticcomics.com/artists/Earl%20Bostic) |
| Sweet Lorraine | Sweet Lorraine | King, 1954 | 1954-10-09 | Rhythm and blues | `6YN8HdOs61MaWCQ0rGNNfl` | [1](https://copaceticcomics.com/artists/Earl%20Bostic) |
| You Go to My Head | You Go To My Head | King, 1952 | 1952-08-14 | Rhythm and blues | `0cZaYXBquDLRK4AgLyWsOB` | [1](https://copaceticcomics.com/artists/Earl%20Bostic) |
| Lover Come Back to Me | Lover Come Back To Me (10-04-51) | King, 1951 | 1951-10-04 | Rhythm and blues | `1hbHLDagwQqaNnJyYv9hJf` | [1](https://copaceticcomics.com/artists/Earl%20Bostic) |
| September Song | September Song | King, 1951 | 1951-01-10 | Rhythm and blues | `23zbhCWZlEsC48CSTG4Is1` | [1](https://copaceticcomics.com/artists/Earl%20Bostic) |
| Smoke Gets in Your Eyes | Smoke Gets In Your Eyes (08-14-52) | King 4570, 1952 | 1952-08-14 | Rhythm and blues | `6RVOJubXKOWQEK4wURDhk6` | [1](https://copaceticcomics.com/artists/Earl%20Bostic) |
| The Very Thought of You | The Very Thought of You (06-04-53) | King, 1953 | 1953-06 | Rhythm and blues | `09yeyvybOLUae03CIyk3zb` | [1](https://copaceticcomics.com/artists/Earl%20Bostic) |
| East of the Sun (and West of the Moon) | East Of The Sun | King, 1955 | 1955-05-04 | Rhythm and blues | `6TVLELtQYcJYz3anhQzh67` | [1](https://copaceticcomics.com/artists/Earl%20Bostic) |
| Moonglow | Moonglow | King, 1952 | 1952-04-07 | Rhythm and blues | `2NLx2pZbb2FAorCTfQWCNs` | [1](https://copaceticcomics.com/artists/Earl%20Bostic) |
| Blue Skies | Blue Skies | King, 1954 | 1954-05-27 | Rhythm and blues | `3dsAbbkSCVvdGEo5DTl8zr` | [1](https://copaceticcomics.com/artists/Earl%20Bostic) |
| Time on My Hands | Time On My Hands (05-27-54) | King, 1954 | 1954-05-27 | Rhythm and blues | `47IuwfyH2kvvOxmsNi4ZnR` | [1](https://copaceticcomics.com/artists/Earl%20Bostic) |
| Sheik of Araby | The Sheik of Araby (2003 - Remaster) | King, 1952 | 1952-12-17 | Rhythm and blues | `62A2GXAJnIAiMhRVkLLhKf` | [1](https://copaceticcomics.com/artists/Earl%20Bostic) |
| I’m Getting Sentimental Over You | I'm Getting Sentimental Over You | King, 1951 | 1951-01-23 | Rhythm and blues | `1YePDEvDypuuefwsC1mmHP` | [1](https://copaceticcomics.com/artists/Earl%20Bostic) |
| Wrap Your Troubles in Dreams | Wrap Your Troubles In Dreams (03-23-50) | King, 1950 | 1950-03-23 | Rhythm and blues | `6RZDYpbRGrmYFz1cvp3v9S` | [1](https://copaceticcomics.com/artists/Earl%20Bostic) |
| Deep Purple | Deep Purple | King, 1953 | 1953-08-24 | Rhythm and blues | `5mKLc8TrByZuPrhtReunZN` | [1](https://copaceticcomics.com/artists/Earl%20Bostic) |
| Always | Always | King, 1951 | 1951-01-23 | Rhythm and blues | `5l0yLjehwwTLp3UR4Ekcwx` | [1](https://copaceticcomics.com/artists/Earl%20Bostic) |
| The Song Is Ended | The Song Is Ended (12-17-52) | King, 1952 | 1952-12-17 | Rhythm and blues | `61IhvZG5dpanSC1JLmufBI` | [1](https://copaceticcomics.com/artists/Earl%20Bostic) |
| Linger Awhile | Linger Awhile (04-07-52) | King, 1952 | 1952-04-07 | Rhythm and blues | `0eH1UU4NPnL4kEw1gCWelo` | [1](https://copaceticcomics.com/artists/Earl%20Bostic) |
| The Hour of Parting | The Hour of Parting (08-14-52) | King, 1952 | 1952-08-14 | Rhythm and blues | `0yAZSgCPSRDA1hjCw09XDc` | [1](https://copaceticcomics.com/artists/Earl%20Bostic) |

Left out:

- Temptation (Gotham 160, 1947): session date only approximate; Spotify lengths 2:31-2:45 vary and no track identified as the original Gotham take
- Where or When (Gotham, 1947): session date only approximate (mid-1947); compilation tracks 2:40-3:05 unverified
- Liza, The Man I Love, Tiger Rag (Gotham 1945-47): approximate dates, no confirmed original take; not searched on Spotify
- The Song Is Ended 4:19 (Earl's Pearls): different (longer) version
- Harlem Nocturne / Night Train: undated; later King LP material
- Cherokee, Flamingo: already in catalog
- other Bostic sides (Sleep, Steam Heat, Flamingo variants, etc.): not in catalog

## Earl Bostic (follow-up pass)

- MusicBrainz: https://musicbrainz.org/artist/4fa43047-75f2-4590-b7a9-4c66dba0099d
- Notes: Second pass. Original LP years from Wikipedia (Earl Bostic) and MusicBrainz release groups; Spotify tracklists of Bostic Rocks, Roaring 20's, Fantastic 50's, Alto Magic, Dance Music, Blows a Fuse read and checked against the catalog by title; lengths compared with MusicBrainz where available (Jersey Bounce, Woodside, Air Mail, Night Train, Honeysuckle, Stairway matched within 2 s). All additions are dated by LP/single release (dateIsRelease), as no session dates were found for the later King sides. Spotify requests used: about 19.
- Added: 21 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Autumn Leaves (Les Feuilles Mortes) | Autumn Leaves | King 602, 1958 | 1958 (release) | Rhythm and blues | `0YywumE19GuvhKcbX0ITL7` | [1](https://en.wikipedia.org/wiki/Earl_Bostic) |
| Honeysuckle Rose | Honeysuckle Rose | King 571, 1958 | 1958 (release) | Rhythm and blues | `27npPi3zbz9laBt96EKgU9` | [1](https://musicbrainz.org/release-group/65c7a741-dfde-4330-8804-44ec4c1a5959) [2](https://en.wikipedia.org/wiki/Earl_Bostic) |
| Stompin’ at the Savoy | Stompin' at The Savoy | King 571, 1958 | 1958 (release) | Rhythm and blues | `3zT6m60DtSwUJ37zIYZ0YS` | [1](https://musicbrainz.org/release-group/65c7a741-dfde-4330-8804-44ec4c1a5959) [2](https://en.wikipedia.org/wiki/Earl_Bostic) |
| More Than You Know | More Than You Know | King 620, 1959 | 1959 (release) | Rhythm and blues | `7sTjxfIiaVXSwOfsiPBUse` | [1](https://musicbrainz.org/release-group/be9d1947-fbd1-4c00-bd81-8146e6a688df) [2](https://en.wikipedia.org/wiki/Earl_Bostic) |
| Softly As in a Morning Sunrise | Softly As In A Morning Sunrise | King 620, 1959 | 1959 (release) | Rhythm and blues | `61DHptuU4zPMlGop98vISF` | [1](https://musicbrainz.org/release-group/be9d1947-fbd1-4c00-bd81-8146e6a688df) [2](https://en.wikipedia.org/wiki/Earl_Bostic) |
| C Jam Blues | C Jam Blues | King 597, 1958 | 1958 (release) | Rhythm and blues | `4vgYT3VAfGHIo6jVp4OFEB` | [1](https://en.wikipedia.org/wiki/Earl_Bostic) |
| Stairway to the Stars (Park Avenue Fantasy) | Stairway to the Stars | King 597, 1958 | 1958 (release) | Rhythm and blues | `7dh5kuVIPrC4LbFDDw7Pfc` | [1](https://en.wikipedia.org/wiki/Earl_Bostic) |
| My Heart Stood Still | My Heart Stood Still | King 620, 1959 | 1959 (release) | Rhythm and blues | `2Rp9ptJhkfnBiLUwueilxJ` | [1](https://musicbrainz.org/release-group/be9d1947-fbd1-4c00-bd81-8146e6a688df) [2](https://en.wikipedia.org/wiki/Earl_Bostic) |
| Who Cares? (So Long As You Care for Me) | Who Cares | King 613, 1959 | 1959 (release) | Rhythm and blues | `1kFpnvtrCS3zj1VbEqm1JK` | [1](https://en.wikipedia.org/wiki/Earl_Bostic) [2](https://musicbrainz.org/release-group/4f5e0465-a31e-4a40-9277-ec1e62631d9b) |
| Jumpin’ At the Woodside | Jumpin' at the Woodside | King 571, 1958 | 1958 (release) | Rhythm and blues | `6BIRgK1rpfinXC8GV3DPIa` | [1](https://musicbrainz.org/release-group/65c7a741-dfde-4330-8804-44ec4c1a5959) [2](https://en.wikipedia.org/wiki/Earl_Bostic) |
| Air Mail Special | Air Mail Special | King 571, 1958 | 1958 (release) | Rhythm and blues | `53sUJhuPakjusSDIC0156r` | [1](https://musicbrainz.org/release-group/65c7a741-dfde-4330-8804-44ec4c1a5959) [2](https://en.wikipedia.org/wiki/Earl_Bostic) |
| Manhattan | Manhattan | King 620, 1959 | 1959 (release) | Rhythm and blues | `5yfi0ETdGUEaSqjWcKGMzD` | [1](https://musicbrainz.org/release-group/be9d1947-fbd1-4c00-bd81-8146e6a688df) [2](https://en.wikipedia.org/wiki/Earl_Bostic) |
| Canadian Sunset | Canadian Sunset | King 602, 1958 | 1958 (release) | Rhythm and blues | `1Xa7JkwfJvJ2DbXqxihQTJ` | [1](https://en.wikipedia.org/wiki/Earl_Bostic) |
| Night Train | Night Train | King 571, 1958 | 1958 (release) | Rhythm and blues | `2GEyHIbIdGMCWkgB4egy3r` | [1](https://musicbrainz.org/release-group/65c7a741-dfde-4330-8804-44ec4c1a5959) [2](https://en.wikipedia.org/wiki/Earl_Bostic) |
| Tuxedo Junction | Tuxedo Junction | King 571, 1958 | 1958 (release) | Rhythm and blues | `6XsOlNaC2EAjf1YC8dvNy0` | [1](https://musicbrainz.org/release-group/65c7a741-dfde-4330-8804-44ec4c1a5959) [2](https://en.wikipedia.org/wiki/Earl_Bostic) |
| Be My Love | Be My Love | King 597, 1958 | 1958 (release) | Rhythm and blues | `4ZOL6qdMkbnPjnIPaXzlfA` | [1](https://en.wikipedia.org/wiki/Earl_Bostic) |
| Sentimental Journey | Sentimental Journey | King 613, 1959 | 1959 (release) | Rhythm and blues | `486EEBZNLDI7gSppTlQY3F` | [1](https://en.wikipedia.org/wiki/Earl_Bostic) [2](https://musicbrainz.org/release-group/4f5e0465-a31e-4a40-9277-ec1e62631d9b) |
| Jersey Bounce | Jersey Bounce | King 571, 1958 | 1958 (release) | Rhythm and blues | `2H8aj1GJaQ29ZL1wS8XNpn` | [1](https://musicbrainz.org/release-group/65c7a741-dfde-4330-8804-44ec4c1a5959) [2](https://en.wikipedia.org/wiki/Earl_Bostic) |
| Harlem Nocturne | Harlem Nocturne | King single, 1957 (later LP Harlem Nocturne, King 1048, 1969) | 1957 (release) | Rhythm and blues | `1icsw9oyMdHiheWWJjXiWU` | [1](https://musicbrainz.org/release-group/cbd58f14-1db7-37d4-b009-6c6e266cc2cf) [2](https://en.wikipedia.org/wiki/Earl_Bostic) |
| Stranger in Paradise | Stranger in Paradise | King 602, 1958 | 1958 (release) | Rhythm and blues | `4zy8yl2sXIKtD9yvV6gfyZ` | [1](https://en.wikipedia.org/wiki/Earl_Bostic) |
| When Day Is Done | When Day Is Done | King 620, 1959 | 1959 (release) | Rhythm and blues | `660O2HRQeArDePHlYpR1hK` | [1](https://musicbrainz.org/release-group/be9d1947-fbd1-4c00-bd81-8146e6a688df) [2](https://en.wikipedia.org/wiki/Earl_Bostic) |

Left out:

- I Can't Give You Anything but Love (King session 1951-01-10): Spotify 'Dance To The Best Of Bostic' track is 3:18 vs 2:51-2:52 for the King 78 (MusicBrainz): different length, not confirmed as the original take
- Embraceable You (Bostic for You, 2:50), Linger Awhile/Moonglow/Cherokee/Night and Day etc. on 'Bostic for You' (King LP 503, 1956): same sides as 1950s singles already in catalog, or Embraceable You undated single reissued on the LP (a release-date label would be wrong)
- Always (3:20), Deep Purple, I'm Getting Sentimental Over You on 'Dance To The Best Of Bostic' (King 500, 1956) (King): already in catalog from the 1951/1953 sessions
- Temptation; Where or When; Liza, The Man I Love, Tiger Rag (Gotham 1945-47): only year-level dates (mid/late 1947; copaceticcomics.com/artists/Earl Bostic); Spotify album 'Early Earl: Gotham' not found in searches; no confirmed original take
- Plays the Old Standards (King 295-95, 1955), Dance Time (525, 1956), Alto-Tude (515, 1956), Invitation to Dance (547, 1957), Sweet Tunes of the Swinging '30s (632, 1959), Sentimental '40s (640, 1959), Big Broadway Shows (705, 1960) (King LPs): not on Spotify under album searches (only Roaring 20's, Fantastic 50's, Bostic Rocks, Bostic for You, Alto Magic, Dance Music, Dance To The Best Of Bostic, Blows a Fuse, Harlem Nocturne 2007 found)
- Love Letters in the Sand, Cherry Pink and Apple Blossom White, Because of You, Tammy, Unchained Melody, Ebb Tide, Be My Love dupe (King): not catalog tunes (Love Letters in the Sand is not the catalog's 'Love Letters')
- Alto Magic tunes Twilight Time, Goodnight Sweetheart (King 597): not in catalog

## Lloyd Glenn

- MusicBrainz: https://musicbrainz.org/artist/deff83b6-99fc-4e17-b08a-ffc22797c2b6
- Notes: Lloyd Glenn, LA R&B/blues pianist (Swing Time, Aladdin). Candidates from MusicBrainz and bebopwinorip's All Time Favorites post. After Hours dated 1951-04-13 from the Spotify Classics title; Pine Top Boogie Woogie dated by release. Spotify: 2 queries.
- Added: 2 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| After Hours | After Hours (04-13-51) | Swing Time 292, 1952 | 1951-04-13 | Rhythm and blues | `5Wadqmw5ZZkxSW0BtBhCxs` | [1](https://bebopwinorip.blogspot.com/2020/02/lloyd-glenn-presents-all-time-favorites.html) |
| Pinetop’s Boogie Woogie | Pine Top Boogie Woogie | Swing Time 293, 1952 | 1952 (release) | Rhythm and blues | `24unxY7gfXQvDTo4puBTyr` | [1](https://bebopwinorip.blogspot.com/2020/02/lloyd-glenn-presents-all-time-favorites.html) |

Left out:

- After Hours Part 1 / Part 2 (Lloyd Glenn After Hours, 2001; Expanded Edition, 3:13): alternate/later versions; the 1951 side is added
- later remakes (Aladdin, 1970s-80s): re-recordings
- Every Day I Have the Blues, Love for Sale, Muskrat Ramble, Heat Wave, Liza, Sunny Side, Sheik of Araby, St. Louis Blues, Strollin': MusicBrainz title hits from 1960s-2000s reissue/LP material, undated, not searched

## Lloyd Glenn (follow-up pass)

- MusicBrainz: https://musicbrainz.org/artist/deff83b6-99fc-4e17-b08a-ffc22797c2b6
- Notes: Second pass. Scanned the Classics '1951-1952' Spotify album (4B6ReOwK3JWprAlsPLe8WU): added Boogie Woogie on St. Louis Blues (month-level date from the track title). Spotify requests used: 2.
- Added: 0 recordings

Left out:

- The Sheik of Araby, True Blue Lou, On the Sunny Side of the Street, Liza (Spotify '1951-1952' (Classics) tracks 17-20, titles tagged (11-18-36)): title date 11-18-36 is implausible for Glenn's 1951-52 Aladdin sides (probably a different session or a mis-tag); no corroboration, so not added
- Tickle Toe Two Step (10-26-52) (Classics): different tune from Lester Young's Tickle Toe
- Every Day I Have the Blues, Love for Sale, Muskrat Ramble, Heat Wave, Liza, Strollin' etc. (1960s-80s LPs): undated; no Glenn album found beyond the Classics 1951-52 set
- Boogie Woogie On St. Louis Blues (06-?-51) (Aladdin, Boogie Woogie on St. Louis Blues, 1951): only date is a Spotify reissue track title, and the same reissue set carries clearly wrong date tags; left out

## Sammy Price

- MusicBrainz: https://musicbrainz.org/artist/a5eaa73b-62e7-4a6e-9723-2437dcb43ed5
- Notes: Sammy Price, boogie/blues pianist. Catalog tunes found on Jazz in Paris: Sammy Price & Doc Cheatham Play George Gershwin (MusicBrainz track list: tracks 1-16 solo piano, 17-24 Gershwin). Dates: one listing (via search of jazzmusicarchives, page blocked) says tracks 1-16 recorded 1956-04-09 and 17-24 October 1958 in Paris; Presto says 1956 for most and Qobuz gives a 1959 Decca France copyright; so dates are moderately uncertain. Spotify track lengths match MusicBrainz lengths for the CD (and each track is on several repackagings). Spotify: 14 queries.
- Added: 14 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Summertime | Summertime - Instrumental | French Vogue/Decca sessions, issued on Jazz in Paris (Gitanes, 2002) | 1958-10 | Mainstream jazz | `0fLgfZTvdvUSpB1y5mrfQb` | [1](https://musicbrainz.org/release/cddb9735-3523-49a5-a5da-91a156e85f1f) [2](https://www.jazzmusicarchives.com/album/sammy-price/play-george-gershwin(compilation)) |
| Willow Weep for Me | Willow Weep For Me - Instrumental | French Vogue/Decca sessions, issued on Jazz in Paris (Gitanes, 2002) | 1956-04-09 | Mainstream jazz | `0HEtwaVbEHJv1HwqxZkuCg` | [1](https://musicbrainz.org/release/cddb9735-3523-49a5-a5da-91a156e85f1f) [2](https://www.jazzmusicarchives.com/album/sammy-price/play-george-gershwin(compilation)) |
| The Man I Love | The Man I Love - Instrumental | French Vogue/Decca sessions, issued on Jazz in Paris (Gitanes, 2002) | 1958-10 | Mainstream jazz | `0fFQu7Y7I11DrrzgPUVndx` | [1](https://musicbrainz.org/release/cddb9735-3523-49a5-a5da-91a156e85f1f) [2](https://www.jazzmusicarchives.com/album/sammy-price/play-george-gershwin(compilation)) |
| St. Louis Blues | Saint Louis Blues - Instrumental | French Vogue/Decca sessions, issued on Jazz in Paris (Gitanes, 2002) | 1956-04-09 | Mainstream jazz | `4RQ7LItE2w4vAzzpTCOmki` | [1](https://musicbrainz.org/release/cddb9735-3523-49a5-a5da-91a156e85f1f) [2](https://www.jazzmusicarchives.com/album/sammy-price/play-george-gershwin(compilation)) |
| Embraceable You | Embraceable You - Instrumental | French Vogue/Decca sessions, issued on Jazz in Paris (Gitanes, 2002) | 1958-10 | Mainstream jazz | `6tLcBgeVB8ocIkHo7Pam6W` | [1](https://musicbrainz.org/release/cddb9735-3523-49a5-a5da-91a156e85f1f) [2](https://www.jazzmusicarchives.com/album/sammy-price/play-george-gershwin(compilation)) |
| On the Sunny Side of the Street | On The Sunny Side Of The Street - Instrumental | French Vogue/Decca sessions, issued on Jazz in Paris (Gitanes, 2002) | 1956-04-09 | Mainstream jazz | `1TprKxOKWPhxM7rQieI8eR` | [1](https://musicbrainz.org/release/cddb9735-3523-49a5-a5da-91a156e85f1f) [2](https://www.jazzmusicarchives.com/album/sammy-price/play-george-gershwin(compilation)) |
| Tea for Two | Tea For Two - Instrumental | French Vogue/Decca sessions, issued on Jazz in Paris (Gitanes, 2002) | 1956-04-09 | Mainstream jazz | `4kHknkOrBFyQ0ilh0FThq2` | [1](https://musicbrainz.org/release/cddb9735-3523-49a5-a5da-91a156e85f1f) [2](https://www.jazzmusicarchives.com/album/sammy-price/play-george-gershwin(compilation)) |
| I Got Rhythm | I Got Rhythm | French Vogue/Decca sessions, issued on Jazz in Paris (Gitanes, 2002) | 1958-10 | Mainstream jazz | `5U2e2utIalrErSHLvFELF1` | [1](https://musicbrainz.org/release/cddb9735-3523-49a5-a5da-91a156e85f1f) [2](https://www.jazzmusicarchives.com/album/sammy-price/play-george-gershwin(compilation)) |
| Someone to Watch Over Me | Someone To Watch Over Me | French Vogue/Decca sessions, issued on Jazz in Paris (Gitanes, 2002) | 1956-04-09 | Mainstream jazz | `3flzKTrClQbcRMXb7EIn46` | [1](https://musicbrainz.org/release/cddb9735-3523-49a5-a5da-91a156e85f1f) [2](https://www.jazzmusicarchives.com/album/sammy-price/play-george-gershwin(compilation)) |
| ’S Wonderful! | 'S Wonderful - Instrumental | French Vogue/Decca sessions, issued on Jazz in Paris (Gitanes, 2002) | 1958-10 | Mainstream jazz | `14ifaBDL7GdVp8svx2V9Jg` | [1](https://musicbrainz.org/release/cddb9735-3523-49a5-a5da-91a156e85f1f) [2](https://www.jazzmusicarchives.com/album/sammy-price/play-george-gershwin(compilation)) |
| Somebody Loves Me | Somebody Loves Me - Instrumental | French Vogue/Decca sessions, issued on Jazz in Paris (Gitanes, 2002) | 1958-10 | Mainstream jazz | `35WliBdIcZe8g4G6adYwR8` | [1](https://musicbrainz.org/release/cddb9735-3523-49a5-a5da-91a156e85f1f) [2](https://www.jazzmusicarchives.com/album/sammy-price/play-george-gershwin(compilation)) |
| Baby Won’t You Please Come Home | Baby Won't You Please Come Home | French Vogue/Decca sessions, issued on Jazz in Paris (Gitanes, 2002) | 1956-04-09 | Mainstream jazz | `51UnYy2X0d1OLUdf9je3r3` | [1](https://musicbrainz.org/release/cddb9735-3523-49a5-a5da-91a156e85f1f) [2](https://www.jazzmusicarchives.com/album/sammy-price/play-george-gershwin(compilation)) |
| Blues in My Heart | Blues In My Heart - Instrumental | French Vogue/Decca sessions, issued on Jazz in Paris (Gitanes, 2002) | 1956-04-09 | Mainstream jazz | `14lhA8SBWAYBZTXPOFbFfW` | [1](https://musicbrainz.org/release/cddb9735-3523-49a5-a5da-91a156e85f1f) [2](https://www.jazzmusicarchives.com/album/sammy-price/play-george-gershwin(compilation)) |
| Pinetop’s Boogie Woogie | Pinetop's Boogie Woogie - Instrumental | French Vogue/Decca sessions, issued on Jazz in Paris (Gitanes, 2002) | 1956-04-09 | Mainstream jazz | `0Dn2Oshd8piKF2bQxuOqdx` | [1](https://musicbrainz.org/release/cddb9735-3523-49a5-a5da-91a156e85f1f) [2](https://www.jazzmusicarchives.com/album/sammy-price/play-george-gershwin(compilation)) |

Left out:

- Keepin' Out of Mischief Now: 1:07 fragment (same 1956 session)
- Rosetta; I Can't Give You Anything but Love: 1956 fragments of 1:43 / 1:45; not searched
- After You've Gone, Body and Soul, Begin the Beguine, Honeysuckle Rose, Royal Garden Blues, Sweet Georgia Brown, St. James Infirmary, Please Don't Talk About Me, Trouble in Mind, I Want a Little Girl, Kansas City, Roll 'Em, Avalon, Love for Sale, Stormy Weather, etc.: 1970s-90s LP/ reissue material or undated, not searched
- Jazz Me Blues (Sidney Bechet with Sammy Price, 1956): already in catalog (Bechet recording)
- Spotify 'Piano Solo (Remastered Edition) (1956-05-19)' / Blues Legend duplicates: same takes as the chosen Play George Gershwin tracks; Spotify date is not a recording date

## Sammy Price (follow-up pass)

- MusicBrainz: https://musicbrainz.org/artist/a5eaa73b-62e7-4a6e-9723-2437dcb43ed5
- Notes: Second pass. Found Black & Blue sessions on Spotify: 'Boogie & jazz classics (Bern 1975)' (date 1975-05-25 per Jazz Music Archives via search) and 'Fire' (May 1975, AllMusic/Radio Swiss Jazz). Added 9 catalog tunes. Spotify requests used: about 10.
- Added: 9 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Indiana (Back Home Again in Indiana) | Indiana | Black & Blue (France), 1975 | 1975-05 | Mainstream jazz | `6EZQ5qTEhHFToZsh8MvGUp` | [1](https://www.allmusic.com/album/fire-mw0000654034) [2](https://www.jazzmusicarchives.com/album/sammy-price/fire) [3](https://www.radioswissjazz.ch/en/music-database/title/651412113b77be445fbc27cf86e9941d9baf) |
| Stormy Weather (Keeps Rainin’ All the Time) | Stormy Weather | Black & Blue 33.111 (France); Summit 1976 | 1975-05-25 | Mainstream jazz | `7KXJBsAvOPAmVeVc0fmn77` | [1](https://www.jazzmusicarchives.com/album/sammy-price/boogie-and-jazz-classics) [2](https://www.allaboutjazz.com/album/boogie-and-jazz-classics-sammy-price) |
| Gee Baby, Ain’t I Good to You | Gee Baby, Ain't I Good To You | Black & Blue 33.111 (France); Summit 1976 | 1975-05-25 | Mainstream jazz | `3KkSgfWz6nSRRIiL2QXyiD` | [1](https://www.jazzmusicarchives.com/album/sammy-price/boogie-and-jazz-classics) [2](https://www.allaboutjazz.com/album/boogie-and-jazz-classics-sammy-price) |
| St. James Infirmary | Saint James Infirmary | Black & Blue 33.111 (France); Summit 1976 | 1975-05-25 | Mainstream jazz | `5zdjZswc7fGnlXMNKYyWVA` | [1](https://www.jazzmusicarchives.com/album/sammy-price/boogie-and-jazz-classics) [2](https://www.allaboutjazz.com/album/boogie-and-jazz-classics-sammy-price) |
| Begin the Beguine | Begin The Beguine | Black & Blue (France), 1975 | 1975-05 | Mainstream jazz | `4u8C7S1Cws5S4OAd95194o` | [1](https://www.allmusic.com/album/fire-mw0000654034) [2](https://www.jazzmusicarchives.com/album/sammy-price/fire) [3](https://www.radioswissjazz.ch/en/music-database/title/651412113b77be445fbc27cf86e9941d9baf) |
| Sunday | Sunday | Black & Blue 33.111 (France); Summit 1976 | 1975-05-25 | Mainstream jazz | `0k7Gje7NRHdmn5URm9d3bt` | [1](https://www.jazzmusicarchives.com/album/sammy-price/boogie-and-jazz-classics) [2](https://www.allaboutjazz.com/album/boogie-and-jazz-classics-sammy-price) |
| My Blue Heaven | My Blue Heaven | Black & Blue 33.111 (France); Summit 1976 | 1975-05-25 | Mainstream jazz | `3yYWFTCyphE0YU7VSW0N5P` | [1](https://www.jazzmusicarchives.com/album/sammy-price/boogie-and-jazz-classics) [2](https://www.allaboutjazz.com/album/boogie-and-jazz-classics-sammy-price) |
| Ain’t She Sweet | Ain't She Sweet | Black & Blue (France), 1975 | 1975-05 | Mainstream jazz | `4XrT9CNEss0KoczNfrAqhp` | [1](https://www.allmusic.com/album/fire-mw0000654034) [2](https://www.jazzmusicarchives.com/album/sammy-price/fire) [3](https://www.radioswissjazz.ch/en/music-database/title/651412113b77be445fbc27cf86e9941d9baf) |
| Tain’t Nobody’s Business If I Do | Tain't Nobody's Business If I Do | Black & Blue (France), 1975 | 1975-05 | Mainstream jazz | `25awo0cJ6s6WdsFkxqA4NL` | [1](https://www.allmusic.com/album/fire-mw0000654034) [2](https://www.jazzmusicarchives.com/album/sammy-price/fire) [3](https://www.radioswissjazz.ch/en/music-database/title/651412113b77be445fbc27cf86e9941d9baf) |

Left out:

- Don't Blame Me; Ain't Misbehavin' (Boogie & Jazz Classics CD bonus tracks (Spotify 7oZVlhb90ZWXhByLy5Qeng, 7oZVlhb90ZWXhByLy5Qeng/1W306wKxCaBaZEXtrnDFPX)): CD bonus tracks; session date not confirmed to be the 1975-05-25 Bern date
- Black And Blue Blues, Walkin' Down Pigalle, Swingin' Kansas City Style, Back Home Again To France (Fire / Good Paree): different songs from the catalog titles with similar names
- After You've Gone, Body and Soul, Honeysuckle Rose, Royal Garden Blues, Sweet Georgia Brown, Please Don't Talk About Me, Trouble in Mind, Kansas City, Roll 'Em, Avalon, Love for Sale etc. (other Black & Blue / Sackville LPs; 'Blues Legend' (73-track comp 290sCyFV2VAjy04vcsjGKk), 'Good Paree' (2007)): Blues Legend and the other albums not scanned (budget/time); Good Paree scanned: no catalog tunes with a dated source

## Carrie Smith

- MusicBrainz: https://musicbrainz.org/artist/0ee6f0bd-60ab-478c-9a5f-98d1af110102
- Notes: Carrie Smith, blues/jazz singer (Black & Blue, Evidence, West 54, Audiophile). MusicBrainz releases checked (Confessin' the Blues, Evidence ECD 26021-2, 1993; Harlem on Parade 77; Jazz & Blues on Marians' Records). Per-track session dates not found (allmusic blocked; AllMusic range 1976-07-26 to 1977-07-19 reported by an earlier pass; Wikipedia lists When You're Down and Out, Black & Blue, 1977), so release year 1977 used with dateIsRelease. Spotify: 8 queries.
- Added: 2 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| St. Louis Blues | Saint Louis Blues | Black & Blue (LP, 1977); reissued on Evidence, Confessin' the Blues, 1993 | 1977 (release) | Vocal jazz | `4anPTQtUjzWVFpoZXB7oMI` | [1](https://musicbrainz.org/release/dfe15d98-2b80-4c57-bae7-4ba34779d7f0) [2](https://musicbrainz.org/artist/0ee6f0bd-60ab-478c-9a5f-98d1af110102) |
| Trouble in Mind | Trouble In Mind | Black & Blue (LP, 1977); reissued on Evidence, Confessin' the Blues, 1993 | 1977 (release) | Vocal jazz | `6n1FJlL5P6Mbbu1jTKcDQm` | [1](https://musicbrainz.org/release/dfe15d98-2b80-4c57-bae7-4ba34779d7f0) [2](https://musicbrainz.org/artist/0ee6f0bd-60ab-478c-9a5f-98d1af110102) |

Left out:

- Nobody Knows You When You're Down and Out: no Spotify match under that title (only 'Nobody Wants You When You're Down and Out' on the compilation, not searched further)
- Deed I Do: Spotify only has a 1978 Nice live version
- Careless Love; Everybody Loves My Baby; Yesterdays: no Spotify match for Carrie Smith
- Ill Wind: only Spotify track is on Roland Hanna's I've Got a Right to Sing the Blues (2002), 5:37 vs 5:34 original; different album, not the original take
- Deep Purple; Mean to Me (Jazz & Blues on Marians' Records, 1997); Am I Blue; Body and Soul: undated and not searched
- other repertoire (Do Your Duty, Country Man, etc.): not in catalog

## Carrie Smith (follow-up pass)

- MusicBrainz: https://musicbrainz.org/artist/0ee6f0bd-60ab-478c-9a5f-98d1af110102
- Notes: Second pass: no additions. Four track queries and one album search found nothing by Carrie Smith besides the tracks already in the catalog. Spotify requests used: 5.
- Added: 0 recordings

Left out:

- Nobody Knows You When You're Down and Out; Careless Love; Everybody Loves My Baby; Yesterdays (Black & Blue / Evidence): retried 2026-11-25 with track:/artist: queries under 'Carrie Smith': Spotify returned no tracks at all
- Deep Purple; Mean to Me; Am I Blue; Body and Soul (Marians' / Evidence): undated and Spotify has no Carrie Smith album (album search 'Carrie Smith blues singer' found nothing)

## Roy Milton

- MusicBrainz: https://musicbrainz.org/artist/2714bc8c-2755-47e3-803a-27826568f7d8
- Notes: Roy Milton and His Solid Senders (Specialty, Roy Milton USA). MusicBrainz title matches against the catalog; release dates from secondhandsongs / 45worlds as found earlier; no session dates in readable sources, so dateIsRelease is set. Spotify: 3 queries, one result set each.
- Added: 3 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| On the Sunny Side of the Street | On the Sunny Side of the Street | Specialty 513, 1947 | 1947 (release) | Jump blues | `6iIbZVYWb2HAFQQIS5YqjX` | [1](https://secondhandsongs.com) [2](https://musicbrainz.org/artist/2714bc8c-2755-47e3-803a-27826568f7d8) |
| Them There Eyes | Them There Eyes (1946) | Roy Milton USA 201 | 1946 (release) | Jump blues | `2pf7SBUxs4wbXq2bLoIe7F` | [1](https://secondhandsongs.com) [2](https://musicbrainz.org/artist/2714bc8c-2755-47e3-803a-27826568f7d8) |
| My Blue Heaven | My Blue Heaven | Specialty 522, 1948 | 1948 (release) | Jump blues | `56b9La9CANFoJJ1vXCMFH0` | [1](https://secondhandsongs.com) [2](https://musicbrainz.org/artist/2714bc8c-2755-47e3-803a-27826568f7d8) |

Left out:

- Night and Day (I Miss You So): different song
- One O'Clock Jump, Blue Skies, Coquette, Marie, Bye Bye Blues, Blues in My Heart, I Want a Little Girl, Blue Turning Grey Over You, Sometimes I'm Happy, The Song Is Ended: undated (later LP/ reissue material or unclear)
- other Milton hits (R.M. Blues, Milton's Boogie, Information Blues, etc.): not in catalog

## Roy Milton (follow-up pass)

- MusicBrainz: https://musicbrainz.org/artist/2714bc8c-2755-47e3-803a-27826568f7d8
- Notes: Second pass: scanned Spotify 'Hop, Skip and Jump' (48 tracks) and 'Roy Milton And His Solid Senders' (25); four catalog tunes found but undated. Spotify requests used: 3.
- Added: 0 recordings

Left out:

- I Want a Little Girl (23tuQeGrtpC3wHYGQJ7snZ, 2:46), One O'Clock Jump (7dXLcxn3prWWsLCuxNmVem, 1:56), Marie / Oh Marie (3dwVbvuWn2Xy7mB0tCCvO0 2:08 / 7bamUR5Gs0D0MGoljLObaY 2:21), Blue Turning Grey Over You (3f5C9l6ZhMykXQo3x9NMJk, 2:21) (Specialty (Spotify 'Hop, Skip and Jump' 2023, 'Roy Milton And His Solid Senders' 1992)): Spotify matches exist but no readable source gives a session or release date (Wikipedia, honkingduck, DAHR snippets read; 45cat blocked, 45worlds not reachable); could be added with release years once Specialty single dates are found
- Night and Day (I Miss You So) (Specialty): different song
- Other Milton hits (Specialty): not in catalog

## Louis Jordan

- MusicBrainz: https://musicbrainz.org/artist/b8b30699-7814-4fd1-ab75-6f22f5da0fac
- Notes: Scanned MusicBrainz recordings for Jordan, the Tympany Five and his orchestra (1,500+ mostly reissue-duplicated entries; no session dates), then used the Wikipedia Louis Jordan discography (Decca singles with recording dates) and 78discography.com Decca numerical listings for session dates; the Armstrong duet date is from Michael Minn's Armstrong discography/Dippermouth via search. DAHR (adp.library.ucsb.edu) returned 403 so was not read directly. Most Jordan sides are not catalog tunes. Catalog tunes found as Decca 78s: Honeysuckle Rose (1939), You Rascal You (with Armstrong, 1950), I Can't Give You Anything but Love (1951), Trust in Me (1951), Nobody Knows You When You're Down and Out (1954), Perdido (1954), I Didn't Know What Time It Was (1953). Spotify run was slow (shared throttle) so only one or two query pairs per tune were spent; those not found may exist under different titles. Second pass added four Mercury 'Man, We're Wailin'' tracks (1958 LP, recorded 1956-57; not remakes of Decca hits).
- Added: 7 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Honeysuckle Rose | Honeysuckle Rose | Decca 7675, 1939 | 1939-11-14 | Jump blues | `21Z8D4tEoNFx1Ke5n4TgRX` | [1](https://www.78discography.com/Dec7500.htm) [2](https://en.wikipedia.org/wiki/Louis_Jordan_discography) |
| Sweet Lorraine | Sweet Lorraine | Mercury, 1958 | 1958 (release) | Rhythm and blues | `2D0wUJtC1oe4QMvzPAcWnX` | [1](https://musicbrainz.org/release/10e128be-af31-47b8-8d8d-01eb9c30b51f) [2](https://en.wikipedia.org/wiki/Louis_Jordan_discography) |
| The Nearness of You | The Nearness Of You | Mercury, 1958 | 1958 (release) | Rhythm and blues | `5XxDUoOFiqIAtn1pmW93hO` | [1](https://musicbrainz.org/release/10e128be-af31-47b8-8d8d-01eb9c30b51f) [2](https://en.wikipedia.org/wiki/Louis_Jordan_discography) |
| Sunday | Sunday | Mercury, 1958 | 1958 (release) | Jump blues | `6Sf7uOyBEEu4SpiIHUnA5p` | [1](https://musicbrainz.org/release/10e128be-af31-47b8-8d8d-01eb9c30b51f) [2](https://en.wikipedia.org/wiki/Louis_Jordan_discography) |
| (I’ll Be Glad When You’re Dead) You Rascal You | (I'll Be Glad When You're Dead) You Rascal You | Decca 27212, 1950 | 1950-08-23 | Jump blues | `1bivtRzhgd2wxib82uiHF1` | [1](https://michaelminn.net/discographies/armstrong/all-stars/index.html) [2](https://dippermouth.blogspot.com/2010/09/louie-louie-louis-armstrong-meets-louis-jordan.html) |
| Route 66 | Route 66 | Mercury, 1958 | 1958 (release) | Jump blues | `2I0w7hQ8sjP1vInBZ6Guae` | [1](https://musicbrainz.org/release/10e128be-af31-47b8-8d8d-01eb9c30b51f) [2](https://en.wikipedia.org/wiki/Louis_Jordan_discography) |
| Nobody Knows You When You’re Down and Out | Nobody Knows You When You’re Down and Out | Decca 29018, 1954 | 1954-01-04 | Rhythm and blues | `0rV7c9SzqVrFLTJ9C0ACjy` | [1](https://www.78discography.com/Dec29000.htm) [2](https://en.wikipedia.org/wiki/Louis_Jordan_discography) |

Left out:

- I Can't Give You Anything but Love, Baby (Decca 27620, rec. 1951-03-01): no Spotify match for Jordan (two query pairs: only other artists); retried with 'Complete Jazz Series' album hints and 'and his Tympany Five' artist, still nothing
- Trust in Me (Decca 27784, rec. 1951-06-05 (Louis Jordan & His Trio)): no Spotify match (two query pairs); retried with 'Complete Jazz Series' album hints and 'and his Tympany Five' artist, still nothing
- Perdido (Decca 29424, rec. 1954-01-04): no Spotify match (two query pairs); retried with 'Complete Jazz Series' album hints and 'and his Tympany Five' artist, still nothing
- I Didn't Know What Time It Was (Decca 29166, 1953): no Spotify match for Jordan (one query pair); session date only Feb 1953 per Wikipedia; retried with 'Complete Jazz Series' album hints and 'and his Tympany Five' artist, still nothing
- I've Found a New Baby (V-Disc 175, 1943): undated session; not searched on Spotify
- Is You Is or Is You Ain't My Baby / Pinetop's Boogie Woogie / Baby It's Cold Outside (Decca 1941-49): already in catalog
- Other sides (Caldonia, Choo Choo Ch'Boogie, Saturday Night Fish Fry, Ain't Nobody Here But Us Chickens, G.I. Jive, Five Guys Named Moe ...) (Decca): not in catalog
- I Hadn't Anyone Till You, I Cried for You, September Song (Tangerine 1964), Black and Tan Fantasy (with Chris Barber), Take the A Train, Smooth Sailing, How Deep Is the Ocean, Georgia on My Mind (various Mercury/Tangerine/compilation): not searched on Spotify (budget) or no dated source; I Hadn't Anyone Till You is not a catalog tune

## Louis Jordan (follow-up pass)

- MusicBrainz: https://musicbrainz.org/artist/b8b30699-7814-4fd1-ab75-6f22f5da0fac
- Notes: Second pass. Spotify album searches for Classics 1950-51/1953-54 volumes found nothing (only Disc A/B 2001 set, Presenting Louis Jordan 116-track set and a 2020 compilation). Scanned all 116 tracks of 'Presenting Louis Jordan & His Tympany Five' (6VIAwVout3Ks3QVegzsOZN) against the catalog: only Is You Is, Baby It's Cold Outside, Honeysuckle Rose (all already in catalog) match; no I Can't Give You Anything but Love, Trust in Me, Perdido, I Didn't Know What Time It Was. Somebody Up There Digs Me (Mercury 1956/57, 3Oi4pLtW9GbwTX1Oycdjvt) tracklist was read and contains only remakes. Spotify requests used: 6. Spotify requests used: about 8.
- Added: 0 recordings

Left out:

- I Can't Give You Anything but Love, Baby; Trust in Me; Perdido; I Didn't Know What Time It Was (Decca 27620 (rec. 1951-03-01), 27784 (1951-06-05), 29424 (1954-01-04), 29166 (1953)): still no Spotify match: not on the 116-track Presenting Louis Jordan set; Classics volumes not on Spotify under album searches. Remaining ideas: 'Jazz & Blues Collection 18', 'Jivin' With Jordan', 'One Guy Named Louis' (Aladdin), 'Rockin' & Jivin' 1956/57' (MusicBrainz release groups in p2/rg-jordan.txt). retried after the block lifted: no further sets found
- Somebody Up There Digs Me (Mercury MG 20196, 1956/57) tracklist; Hallelujah! Louis Jordan Is Back (Tangerine 1964: September Song etc.); Louis Jordan & Chris Barber 1977 (Black and Tan Fantasy etc.); 1970s albums (Mercury/Tangerine/Black & Blue): Somebody Up There Digs Me (Mercury, 3Oi4pLtW9GbwTX1Oycdjvt) tracklist read: Caldonia, Is You Is, Run Joe, Early in the Morning, Choo Choo Ch'Boogie, etc. - these are the 1956 Mercury remakes of Decca hits; only Is You Is is a catalog tune and it is a remake (rejected). Hallelujah! Louis Jordan Is Back (Tangerine 1964) and the 1970s albums are not on Spotify under album searches.
- I've Found a New Baby (V-Disc 175, 1943) (V-Disc): undated session; not searched

## Louis Prima

- MusicBrainz: https://musicbrainz.org/artist/b5997eef-2516-491a-a10e-5cee842bbcdc
- Notes: Scanned MusicBrainz recordings for Prima (1,800+, mostly reissues, only first-release years) and read Wikipedia articles on The Wildest!, Breaking It Up! and Just a Gigolo. Session dates for the Capitol and Dot albums are not available in sources I could read (Bear Family box booklet not online; DAHR blocked), so most Capitol-era catalog tunes (Autumn Leaves, Embraceable You, Lazy River, I've Got You Under My Skin, Sentimental Journey, When You're Smiling/Sheik of Araby, Them There Eyes/Honeysuckle Rose, On the Sunny Side/Exactly Like You, Too Marvelous for Words, Moonglow, Baby Won't You Please Come Home, When the Saints, Chinatown etc.) were left out as undated. The Wildest! tracks added: Wikipedia says the album was cut 1956-04-19 in the Sahara lounge (live feel) with Capitol studio work (Just a Gigolo was 1956-04-23 at Capitol per the Just a Gigolo article, which the existing catalog uses); I therefore give only 1956-04. Spotify budget used: about 36 requests across the whole assignment. Second pass: used MusicBrainz release pages (read) for the Capitol LP tracklists and release years; album tracks were taken from Spotify's 'Expanded Edition'/live Capitol reissues of the original LPs and matched by title, album and length. Live Tahoe/Sahara tracks are labelled live in the style.
- Added: 18 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Body and Soul | Body And Soul - Remastered | Capitol T-755, 1956 | 1956-04 | Jump blues | `1kUwssSD3fdInbhV3b8Y75` | [1](https://en.wikipedia.org/wiki/The_Wildest!) |
| Autumn Leaves (Les Feuilles Mortes) | Autumn Leaves | Capitol T-836, 1957 | 1957 (release) | Jump blues | `0KFAM8DHNyrJq4mcPQzPkR` | [1](https://musicbrainz.org/release/a12ede89-23d1-450c-824e-1d5c2b9e8081) |
| How High the Moon | How High The Moon - Live | The Wildest Show at Tahoe (Capitol T-908), 1957 | 1957 (release) | Jump blues | `6h4krDQ3r9sChDdsaHO1XH` | [1](https://musicbrainz.org/release/df53df20-4810-45e3-b187-25f787c73e8f) |
| Embraceable You | Embraceable You/I Got It Bad and That Ain't Good - Medley / Live At Sahara Hotel, Las Vegas, 1958 | Capitol T-1010, 1958 | 1958 (release) | Jump blues | `3EQGtKKIk2utGnnGlwAjM8` | [1](https://musicbrainz.org/release/1aa9e986-edbd-4678-abda-fea790d792f9) |
| On the Sunny Side of the Street | On The Sunny Side Of The Street/Exactly Like You - Live/Medley | The Wildest Show at Tahoe (Capitol T-908), 1957 | 1957 (release) | Jump blues | `658DKqlA5wVDFRIRv7cK7F` | [1](https://musicbrainz.org/release/df53df20-4810-45e3-b187-25f787c73e8f) |
| Moonglow | Moonglow | Capitol T-1132, 1958 | 1958 (release) | Jump blues | `3PqmT2ODhr5osJzkOZB7b1` | [1](https://musicbrainz.org/release/008e1821-aef7-4340-9698-c551b0cac306) [2](https://en.wikipedia.org/wiki/Louis_Prima) |
| Don’t Worry ’Bout Me | Don't Worry 'Bout Me/I'm In The Mood For Love - Live/Medley | The Wildest Show at Tahoe (Capitol T-908), 1957 | 1957 (release) | Jump blues | `45sbaOMcEj2w5xl0FS5Q3r` | [1](https://musicbrainz.org/release/df53df20-4810-45e3-b187-25f787c73e8f) |
| Basin Street Blues | Basin Street Blues/When It's Sleepy Time Down South - Medley / Remastered | Capitol T-755, 1956 | 1956-04 | Jump blues | `3jCLGbY1yiTKGyDztuHc2j` | [1](https://en.wikipedia.org/wiki/The_Wildest!) [2](https://en.wikipedia.org/wiki/Just_a_Gigolo_(song)) |
| I’ve Got the World on a String | I've Got The World On A String | Capitol T-836, 1957 | 1957 (release) | Jump blues | `5UfOTKJ286FZcqwJGV5IJr` | [1](https://musicbrainz.org/release/a12ede89-23d1-450c-824e-1d5c2b9e8081) |
| Tiger Rag | Tiger Rag/Just Because - Medley / Live At Sahara Hotel, Las Vegas, 1958 | Capitol T-1010, 1958 | 1958 (release) | Jump blues | `3U3DrUpwBGQssvmqBXRWtv` | [1](https://musicbrainz.org/release/1aa9e986-edbd-4678-abda-fea790d792f9) |
| Them There Eyes | Them There Eyes/Honeysuckle Rose - Medley / Live At Sahara Hotel, Las Vegas, 1958 | Capitol T-1010, 1958 | 1958 (release) | Jump blues | `6fQC7h4dtJgNK3Z7pqUJ9L` | [1](https://musicbrainz.org/release/1aa9e986-edbd-4678-abda-fea790d792f9) |
| When the Saints Go Marching In | When The Saints Go Marching In | Capitol T-836, 1957 | 1957 (release) | Jump blues | `4Q7nagoDhHS8WBPfoskd4m` | [1](https://musicbrainz.org/release/a12ede89-23d1-450c-824e-1d5c2b9e8081) |
| Too Marvelous for Words | Too Marvelous for Words - Live At Sahara Hotel, Las Vegas, 1958 / Remastered 1999 | Capitol T-1010, 1958 | 1958 (release) | Jump blues | `1GpgrH6CN42DHx4IvXlIQJ` | [1](https://musicbrainz.org/release/1aa9e986-edbd-4678-abda-fea790d792f9) |
| I Gotta Right to Sing the Blues | I Gotta Right To Sing The Blues - Live | The Wildest Show at Tahoe (Capitol T-908), 1957 | 1957 (release) | Jump blues | `6qG3MMOw5W38lhFKAfasv9` | [1](https://musicbrainz.org/release/df53df20-4810-45e3-b187-25f787c73e8f) |
| (I’ll Be Glad When You’re Dead) You Rascal You | (I'll Be Glad When You're Dead) You Rascal You - Remastered | Capitol T-755, 1956 | 1956-04 | Jump blues | `3by1VIPUbXseKgDEc7nlnI` | [1](https://en.wikipedia.org/wiki/The_Wildest!) |
| Sing, Sing, Sing | Sing, Sing, Sing - Live | Capitol T-1132, 1958 | 1958 (release) | Jump blues | `1mA5jK262ewtVQicJhaRT5` | [1](https://musicbrainz.org/release/008e1821-aef7-4340-9698-c551b0cac306) [2](https://en.wikipedia.org/wiki/Louis_Prima) |
| Lazy River | Lazy River | Capitol T-1160 / EAP 2-1160, 1959 | 1959 (release) | Jump blues | `26feoXbsEjnLfHirBRDYEp` | [1](https://musicbrainz.org/release/789c4712-987b-477a-93db-ca4144815509) |
| Sentimental Journey | Sentimental Journey | Capitol T-836, 1957 | 1957 (release) | Jump blues | `4HVqqvvkVfFtdTZ5oXIZX2` | [1](https://musicbrainz.org/release/a12ede89-23d1-450c-824e-1d5c2b9e8081) |

Left out:

- Sing, Sing, Sing (With a Swing) (Brunswick 7628, 1936 (released Feb 1936)): original 1936 Prima/New Orleans Gang take not found on Spotify (only Witnesses remakes and Goodman-style reissues); session date not found either
- Just a Gigolo / Pennies from Heaven / That Old Black Magic / I'll Walk Alone (1944) (various): already in catalog
- Just a Gigolo (V-Disc 554, 1945), I'll Walk Alone (Mercury 1945) (V-Disc / Mercury): undated sessions, not searched
- Stardust, Dinah (1933-34 Brunswick/Bluebird, Prima & New Orleans Gang) (Brunswick): no session date found, not searched
- Columbia 1951-53 (Breaking It Up!), Oh Marie, Buona Sera, Jump Jive an' Wail, The Lip, Night Train etc.: not in catalog
- Fever (Hey Boy! Hey Girl! 1959): Spotify track credited to Sam Butera & The Witnesses only (Butera feature, not Prima); film version
- Louis and Keely! (Dot 1959): Night and Day, Tea for Two, And the Angels Sing, Why Do I Love You, I Don't Know Why, You're My Everything, I've Grown Accustomed to Her Face, Cheek to Cheek (Dot DLP 3210): only Spotify copy is credited 'Various Artists' (2011 reissue); could not confirm it is the original Dot album with Prima; not added
- Stardust, Dinah (1933-34), Lazy River/Basin Street with Wingy Manone 1934-35 (Brunswick/Bluebird): Stardust/Dinah not found on Spotify under Prima's own name; Manone Brunswick sides on Spotify have no dated source
- Dot 1960-61 albums (Prima Plays Pretty for the People etc.) and later Capitol albums: many are re-recordings of Capitol material, not searched

## Louis Prima (follow-up pass)

- MusicBrainz: https://musicbrainz.org/artist/b5997eef-2516-491a-a10e-5cee842bbcdc
- Notes: Second pass. Read Spotify album tracklists (Wonderland By Night, Wild Cool & Swingin', Capitol Collectors Series, Breaking It Up!, The Call of the Wildest and The Wildest! Expanded, Hey Boy! Hey Girl!, Strictly Prima!, Prima Show in the Casbar) and matched titles to the catalog automatically. Added 3 Capitol 1957 tracks and the 5 catalog tunes of the Dot album Wonderland by Night, all dated by original LP/single release (no readable session dates). The 1936 Brunswick Dinah/Lazy River/Sing Sing Sing takes are dated 1936-02-28 (DAHR matrix pages via search) but the Spotify check was blocked by Spotify's quota. Resumed after the block: Dinah (New Orleans Gang) added with the DAHR date. Spotify requests used this pass: about 24.
- Added: 9 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Polka Dots and Moonbeams | Polka Dots And Moonbeams | Dot, Wonderland by Night, 1960 | 1960 (release) | Other | `2bqYSnEFUQBTHNsAdHzhj3` | [1](https://musicbrainz.org/release-group/f5258ff3-9eb6-3251-a56d-d5fffbb2a48a) |
| Dinah | Dinah - Mono | Brunswick (LA1103), 1936 | 1936-02-28 | Swing | `4ckqyxSVLyuQpVLjTMaBrH` | [1](https://adp.library.ucsb.edu/index.php/matrix/refer/2000664671) |
| Moonlight in Vermont | Moonlight In Vermont | Dot, Wonderland by Night, 1960 | 1960 (release) | Other | `3Cy6iIjI1Bq54jUOi48v78` | [1](https://musicbrainz.org/release-group/f5258ff3-9eb6-3251-a56d-d5fffbb2a48a) |
| Baby Won’t You Please Come Home | Baby, Won't You Please Come Home | Capitol single, 1957-03-07 | 1957-03-07 (release) | Jump blues | `43nAwASZ7AZMWzfGyCnY48` | [1](https://musicbrainz.org/release/a12ede89-23d1-450c-824e-1d5c2b9e8081) [2](https://musicbrainz.org/release-group/f3674257-e8f3-45ba-8eed-696833592306) |
| When You’re Smiling | When You're Smiling/The Sheik Of Araby | Capitol T-836, 1957 | 1957 (release) | Jump blues | `5D4yBkYPvTRQXNhOPtS6QR` | [1](https://musicbrainz.org/release/a12ede89-23d1-450c-824e-1d5c2b9e8081) |
| You and the Night and the Music | You And The Night And The Music | Dot, Wonderland by Night, 1960 | 1960 (release) | Other | `5xmWLeP1Y8utvCIdXSk2f7` | [1](https://musicbrainz.org/release-group/f5258ff3-9eb6-3251-a56d-d5fffbb2a48a) |
| Birth of the Blues | The Birth Of The Blues | Capitol T-836, 1957 | 1957 (release) | Jump blues | `4ve245VkthFHUZwhirvlO0` | [1](https://musicbrainz.org/release/a12ede89-23d1-450c-824e-1d5c2b9e8081) |
| Goodnight My Love | Goodnight My Love | Dot, Wonderland by Night, 1960 | 1960 (release) | Other | `1dTUV52ZYa8i3xikQUnRjO` | [1](https://musicbrainz.org/release-group/f5258ff3-9eb6-3251-a56d-d5fffbb2a48a) |
| I Could Have Danced All Night | I Could Have Danced All Night | Dot, Wonderland by Night, 1960 | 1960 (release) | Other | `70YYlpTf6xky5Lb9b8LXha` | [1](https://musicbrainz.org/release-group/f5258ff3-9eb6-3251-a56d-d5fffbb2a48a) |

Left out:

- Solitude, It's Only a Paper Moon, Imagination, I Love Paris, You're Nobody 'Til Somebody Loves You (Prima with Gia Maione) (Prima Show in the Casbar, Spotify album 6hgJRTsEL9lcLS4P55pYTT (labelled 1963; MusicBrainz 2002 live release)): live album, original release date unclear (Spotify 1963-01-01, MusicBrainz 2002); not added until a dated source is found
- I'm in the Mood for Love (Don't Worry 'Bout Me medley), Embraceable You/I Got It Bad, Too Marvelous for Words, Them There Eyes/Honeysuckle Rose live medleys (Wild, Cool & Swingin' (live Tahoe/Las Vegas 1957-58 cuts)): overlap catalog tunes already added from the Tahoe/Sahara sets, or medley parts; not duplicated
- I've Got You Under My Skin, Don't Take Your Love From Me, Just a Gigolo remakes (Capitol 1959): not in catalog (or already in catalog)
- Louis and Keely! (Dot 1959): Night and Day, Tea for Two, And the Angels Sing, Cheek to Cheek (Dot DLP 3210): Only Spotify copy found credited 'Various Artists'; the original LP is not under Prima/Smith in searches; confirmed again 2026-11-25 (album search)
- Dot albums Pretty Music Prima Style (1960), Return of the Wildest (1961), The Wildest Comes Home (1962), Together (1960) (Dot): Spotify album search found no original issue (only 2012 Louis Prima Jr. 'Return of the Wildest!' and 2024 'Together'); Pretty Music not found
- Strictly Prima! (1959), Hey Boy! Hey Girl! (1959) (Capitol): tracklists checked: no further catalog tunes (Autumn Leaves, Lazy River, Saints, Moonglow, Sing Sing Sing already in catalog)
- Stardust (Prima 1930s sides): no Spotify track under Prima (only a Venuti/Norvo/Prima 1965 'Performance' track, 4:02)
- Just One of Those Things (The Wildest Comes Home! (Capitol T-1723, released 1962-06-04, per 45worlds snippet) / Wild, Cool & Swingin' comp.): Spotify has Witnesses 2:38 (Expanded Edition of The Wildest Comes Home) and 2:37 (1999 comp); I could not confirm the tune is on the original 1962 LP (it may be a bonus/single), so not added. A third, 'Louis Prima with Orchestra' 2:34 on a 2016 'Pennies From Heaven' album is undated.

## Buddy Johnson

- MusicBrainz: https://musicbrainz.org/artist/62924f76-6c13-4e81-8c07-387acd278829
- Notes: Pianist-bandleader (Decca 1939-52, Mercury later). Used Wikipedia's Buddy Johnson page for Decca single listings, 78discography.com Decca listings for matrix numbers and session dates (stormy weather, at last, when day is done), and Classics 'Complete Jazz Series 1950-1951' Spotify track titles, which carry the session dates (consistent with 78discography wherever both exist). Personnel not found. MusicBrainz recordings scan failed due to server busy; used web sources instead. Existing catalog already has Since I Fell for You (1945). Sessions are on Decca in New York (location assumed from Decca practice, not stated by sources). Vocal credits conflict between sources for My Reverie/Am I Blue (Prysock vs Ella Johnson).
- Added: 6 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Stormy Weather (Keeps Rainin’ All the Time) | Stormy Weather (01-24-51) | Decca 27711, 1951 | 1951-01-24 | Rhythm and blues | `1UVMX2fmodyJAkeRDolW30` | [1](https://www.78discography.com/Dec27500.htm) [2](https://en.wikipedia.org/wiki/Buddy_Johnson) |
| Am I Blue | Am I Blue (03-14-51) | Decca 27567, 1951 | 1951-03-14 | Rhythm and blues | `2RMrlBkTi6ssxgeh5XsCDb` | [1](https://en.wikipedia.org/wiki/Buddy_Johnson) [2](https://ia-petabox.archive.org/details/78_am-i-blue_buddy-johnson-and-his-orchestra-ella-johnson-harry-akst-grant-clarke_gbia0055232b) [3](https://www.78discography.com/Dec27500.htm) |
| What Will I Tell My Heart | What Will I Tell My Heart? (01-24-51) | Decca 27486, 1951 | 1951-01-24 | Rhythm and blues | `5FtizSejJ7Fua9j2ZrOZFN` | [1](https://en.wikipedia.org/wiki/Buddy_Johnson) [2](https://www.soulfulkindamusic.net/aprysock.htm) |
| My Reverie (1938; Larry Clinton, Claude Debussy | My Reverie (03-14-51) | Decca 27567, 1951 | 1951-03-14 | Rhythm and blues | `0cTfYAqzarYhoIxxdyXTn9` | [1](https://en.wikipedia.org/wiki/Buddy_Johnson) |
| At Last | At Last (01-24-51) | Decca 27998, 1952 | 1951-01-24 | Rhythm and blues | `7dl9fIPhoJ0NYgbSBLW5c5` | [1](https://www.78discography.com/Dec27500.htm) [2](https://en.wikipedia.org/wiki/Buddy_Johnson) |
| When Day Is Done | When Day Is Done (02-08-50) | Decca 24920, 1950 | 1950-02-08 | Rhythm and blues | `6K1QBUuIpPaGOtLquCTQM5` | [1](https://www.78discography.com/Dec24500.htm) [2](https://en.wikipedia.org/wiki/Buddy_Johnson) |

Left out:

- Since I Fell for You (Decca 48016, 1945): already in catalog
- Other sides (Because, Jet, Satisfy My Soul, Root Man Blues, When My Man Comes Home, They All Say I'm the Biggest Fool ...) (Decca): not in catalog

## Buddy Johnson (follow-up pass)

- MusicBrainz: https://musicbrainz.org/artist/62924f76-6c13-4e81-8c07-387acd278829
- Notes: Second pass: scanned four Spotify Buddy Johnson albums (2pVXgtrk2bzcFq45vx2ulO, 4BZGz34IiJHnbwKJRkthOM, 0JLPEXkix83CRRVH2Et7YP, 2HkDvVJTtoyxYwLHX9bbiW) against the catalog; nothing new. Spotify requests used: 5.
- Added: 0 recordings

Left out:

- Stormy Weather (3:18, 1946-1952 comp.), Since I Fell for You (other copies), Baby You're Always on My Mind etc. (Decca): same sessions as already-catalogued Stormy Weather 1951 and Since I Fell for You 1945, or not catalog tunes
- Further tunes on 'Presenting Buddy Johnson' (39 tracks), 'Buddy Johnson & His Orchestra' (56 tracks), 'Buddy Johnson and His Orchestra' (16) (Spotify): scanned with automatic catalog matching: no further catalog tunes (hits were When My Man Comes Home, No More Love, I Don't Care Who Knows: not catalog)
- Mercury LPs Walk 'Em, Rockin' and Rollin' (Mercury 1950s): not found on Spotify in album searches

## Joe Liggins

- MusicBrainz: https://musicbrainz.org/artist/0f466952-be31-4c2e-a74c-daf799d89ab3
- Notes: Pianist-bandleader (Honeydrippers; Exclusive 1945-50, Specialty 1950-54). Wikipedia (The Honeydripper) gives Exclusive 207 recorded 1945-04-20; Liggins's Exclusive 216 (Caravan) and 238 (Someday Sweetheart) have no readable session dates. DAHR dates Liggins's Exclusive sessions only as 1945-1948 (search snippet). Honeydripper, Pink Champagne etc. are not catalog tunes. Tenderly (MusicBrainz 1992 comp) could not be tied to Liggins.
- Added: 1 recording

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Someday Sweetheart | Someday Sweetheart (1946) | Exclusive 238, 1947 | 1947-02 (release) | Jump blues | `6huEm80WEk350nUFgtggQw` | [1](https://secondhandsongs.com/artist/35856/releases) [2](https://en.wikipedia.org/wiki/Joe_Liggins) |

Left out:

- Caravan (Exclusive 216): Spotify matches exist (e.g. 0tmBHaV7rSX5aRMQIcOFD6, 2:58) but no readable source dates the session or the Exclusive 216 release; the only date was in a Spotify track title
- Tenderly (MusicBrainz 1992 comp): could not confirm it is a Liggins recording
- Other sides (The Honeydripper, Pink Champagne, ...): not in catalog

## Joe Liggins (follow-up pass)

- MusicBrainz: https://musicbrainz.org/artist/0f466952-be31-4c2e-a74c-daf799d89ab3
- Notes: Second pass: scanned four Spotify albums (Joe Liggins & The Honeydrippers 1989, The Honeydripper 1996, After Hours at the Honeydripper, plus a search for others). The only catalog tune with a Spotify copy is I Cover the Waterfront, undated. Spotify requests used: 5.
- Added: 0 recordings

Left out:

- Caravan (Exclusive 216): undated: Wikipedia only says the 1948 LP (EX-1004) was recorded 1945-47; Spotify match from pass one stays unused
- I Cover the Waterfront (Exclusive, 'Fascination' coupling) (Exclusive): Spotify match exists (1rD598jb1khIIzZhgUjcaR, 2:39, album 'The Honeydripper' 1996) but no source dates the session or the release
- Walkin' (Exclusive): a different tune from Richard Carpenter's Walkin'
- Sugar Lump, Going Back to New Orleans, Honeydripper etc. (Exclusive/Specialty): not catalog tunes

## Ray Charles

- MusicBrainz: https://musicbrainz.org/artist/2ce02909-598b-44ef-a456-151ba0a3bd70
- Notes: Ray Charles (1930-2004). Discography worked out from the Ray Charles Video Museum blog (raycharlesvideomuseum.blogspot.com; one entry per tune with album, label number and session date, drawn from the Atlantic/ABC sessionographies) cross-checked against the Wikipedia album articles (recording spans, personnel, track lists); DAHR (UCSB) was unreachable (403) and jazzdisco.org had no Ray Charles pages. About 70 catalog tunes with Ray Charles recordings were identified beyond the 17 already in the catalog; 58 candidates were searched on Spotify (about 60 requests; the PL catalog is missing most of the 1964-70 ABC/Tangerine albums, hence the many rejections). Where sources give only an album span (Dedicated to You 23/24 Aug 1960, Betty Carter 13/14 Jun 1961, Genius + Soul = Jazz 26/27 Dec 1960, Ingredients 10/13 Jul 1963) the month is given, as the earlier entries' day-precision (e.g. Ruby 1960-08-23, Birth of the Blues 1960-12-27) cannot be verified per track. Genre calls follow the existing catalog: orchestral and duet standards as Vocal jazz, organ/combo and big-band instrumentals as Soul jazz, Swing Time-era blues sides as Rhythm and blues, the country album as Other. Sideman appearances (Fathead Newman, Jimmy Scott, Milt Jackson dates credited to others) were not counted. Spotify tracks on compilations (True Genius, The Complete ABC Recordings, Complete Swing Time & Atlantic) match the original session length.
- Added: 38 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Summertime | Summertime | RCA 1831, November 1976 | 1976-04 | Vocal jazz | `2n410Ec0g1k2oqj75xyELT` | [1](https://raycharlesvideomuseum.blogspot.com/2014/10/summertime-with-cleo-laine.html) [2](https://en.wikipedia.org/wiki/Porgy_and_Bess_(Ray_Charles_and_Cleo_Laine_album)) |
| Stella by Starlight | Stella By Starlight | ABC-Paramount 355, January 1961 | 1960-08 | Vocal jazz | `6BO52x84aQ5oDpoUG8ZCa0` | [1](https://raycharlesvideomuseum.blogspot.com/2014/10/stella-by-starlight.html) [2](https://en.wikipedia.org/wiki/Dedicated_to_You_(Ray_Charles_album)) |
| Sweet Georgia Brown | Sweet Georgia Brown | ABC-Paramount 355, January 1961 | 1960-08 | Vocal jazz | `6gyyr3Q0t9kaDfd2HkwmWT` | [1](https://raycharlesvideomuseum.blogspot.com/2014/10/sweet-georgia-brown.html) [2](https://en.wikipedia.org/wiki/Dedicated_to_You_(Ray_Charles_album)) |
| Ain’t Misbehavin’ | Ain't Misbehavin' | Atlantic 1369, 1961 | 1956-11-20 | Soul jazz | `5ruNjsKQkm3gUlvJlmtHiC` | [1](https://raycharlesvideomuseum.blogspot.com/2014/11/aint-misbehavin.html) [2](https://en.wikipedia.org/wiki/The_Genius_After_Hours) |
| Over the Rainbow | Over The Rainbow - 2025 Remaster | ABC-Paramount 465, August 1963 | 1963-07 | Vocal jazz | `1VwNzTiPuB3rErrvCcIHuQ` | [1](https://raycharlesvideomuseum.blogspot.com/2014/10/over-rainbow.html) [2](https://en.wikipedia.org/wiki/Ingredients_in_a_Recipe_for_Soul) |
| Alone Together | Alone Together | ABC-Paramount 385, July 1961 | 1961-06 | Vocal jazz | `5gDIzUeelWejRrV6l8dup8` | [1](https://raycharlesvideomuseum.blogspot.com/2014/11/alone-together-with-betty-carter.html) [2](https://en.wikipedia.org/wiki/Ray_Charles_and_Betty_Carter) |
| Just You, Just Me | Just You Just Me | ABC-Paramount 385, July 1961 | 1961-06 | Vocal jazz | `2F4XzAkbC1ptIuhc9sdm7U` | [1](https://raycharlesvideomuseum.blogspot.com/2014/11/just-you-just-me-with-betty-carter.html) [2](https://en.wikipedia.org/wiki/Ray_Charles_and_Betty_Carter) |
| I Surrender Dear | I Surrender Dear | Atlantic 1259, August 1957 | 1956-11-20 | Soul jazz | `0oUXvUPubL9IpJQXGNg4K4` | [1](https://raycharlesvideomuseum.blogspot.com/2014/11/i-surrender-dear-with-ray-charles-sextet.html) [2](https://en.wikipedia.org/wiki/The_Great_Ray_Charles) |
| Undecided | Undecided | Atlantic 1259, August 1957 | 1956-11-26 | Soul jazz | `5aSuFAoabHj932nDpTnaZG` | [1](https://raycharlesvideomuseum.blogspot.com/2014/10/undecided.html) [2](https://en.wikipedia.org/wiki/The_Great_Ray_Charles) |
| For All We Know | For All We Know | ABC-Paramount 385, July 1961 | 1961-06 | Vocal jazz | `26X6VL3LXLKNxRBuYs97iN` | [1](https://raycharlesvideomuseum.blogspot.com/2014/11/for-all-we-know-with-betty-carter.html) [2](https://en.wikipedia.org/wiki/Ray_Charles_and_Betty_Carter) |
| I Remember Clifford | I Remember Clifford - Live | TCB, 2016 (Swiss Radio broadcast) | 1961-10-18 | Soul jazz | `2t7ZUfWkJm0OuqVC0ShKYg` | [1](https://raycharlesvideomuseum.blogspot.com/2014/11/i-remember-clifford-with-ray-charles.html) [2](https://raycharlesvideomuseum.blogspot.com/2014/10/misty-ray-charles-band.html) |
| Moonlight in Vermont | Moonlight In Vermont | ABC-Paramount 335, July 1960 | 1960-03-25 | Vocal jazz | `5ixyrCHBgJcHkRCHbTuhVY` | [1](https://raycharlesvideomuseum.blogspot.com/2014/10/moonlight-in-vermont.html) [2](https://en.wikipedia.org/wiki/The_Genius_Hits_the_Road) |
| Basin Street Blues | Basin Street Blues | ABC-Paramount 335, July 1960 | 1960-03-25 | Vocal jazz | `3eP5dQ5GTlN4yT9IMA1i5H` | [1](https://raycharlesvideomuseum.blogspot.com/2014/11/basin-street-blues.html) [2](https://en.wikipedia.org/wiki/The_Genius_Hits_the_Road) |
| Rosetta | Rosetta | ABC-Paramount 355, January 1961 | 1960-08 | Vocal jazz | `6ONNdRXBnlDZLAcanS95ZX` | [1](https://raycharlesvideomuseum.blogspot.com/2014/10/rosetta.html) [2](https://en.wikipedia.org/wiki/Dedicated_to_You_(Ray_Charles_album)) |
| Baby Won’t You Please Come Home | Baby Won't You Please Come Home | Swing Time, 1952 | 1951 | Rhythm and blues | `6T7MONp2Tkog3sj0xXr8nJ` | [1](https://raycharlesvideomuseum.blogspot.com/2014/11/baby-wont-you-please-come-home.html) |
| When Your Lover Has Gone | When Your Lover Has Gone | Atlantic 1312, October 1959 | 1959-06 | Vocal jazz | `35xK16DKd81nlo1y0lXR1L` | [1](https://raycharlesvideomuseum.blogspot.com/2014/10/when-your-lover-has-gone.html) [2](https://en.wikipedia.org/wiki/The_Genius_of_Ray_Charles) |
| Ev’ry Time We Say Goodbye | Ev'ry Time We Say Goodbye | ABC-Paramount 385, July 1961 | 1961-06 | Vocal jazz | `4m4V7lqTM8Dx3y6OOAeYo4` | [1](https://raycharlesvideomuseum.blogspot.com/2014/11/evry-time-we-say-goodbye-with-betty.html) [2](https://en.wikipedia.org/wiki/Ray_Charles_and_Betty_Carter) |
| Ol’ Man River | Ol' Man River - 2025 Remaster | ABC-Paramount 465, August 1963 | 1963-07 | Vocal jazz | `5l0i1p33cFCEPG1O875ZIs` | [1](https://raycharlesvideomuseum.blogspot.com/2014/10/ol-man-river_24.html) [2](https://en.wikipedia.org/wiki/Ingredients_in_a_Recipe_for_Soul) |
| Margie | Margie | ABC-Paramount 355, January 1961 | 1960-08 | Vocal jazz | `3dT1YFegISFJaUH9L3pSw2` | [1](https://raycharlesvideomuseum.blogspot.com/2014/10/margie.html) [2](https://en.wikipedia.org/wiki/Dedicated_to_You_(Ray_Charles_album)) |
| Strike Up the Band | Strike Up the Band | Impulse! A-2, February 1961 | 1960-12 | Soul jazz | `72DR3AZFNQRjIC30TeVb2c` | [1](https://raycharlesvideomuseum.blogspot.com/2014/10/strike-up-band.html) [2](https://en.wikipedia.org/wiki/Genius_%2B_Soul_%3D_Jazz) |
| Born to Be Blue | Born To Be Blue - 2025 Remaster | ABC-Paramount 465, August 1963 | 1963-07 | Vocal jazz | `4be6OI3603cCdJ77Tb0itC` | [1](https://raycharlesvideomuseum.blogspot.com/2014/11/born-to-be-blue.html) [2](https://en.wikipedia.org/wiki/Ingredients_in_a_Recipe_for_Soul) |
| ‘Deed I Do | Deed I Do | Atlantic 1312, October 1959 | 1959-06-23 | Vocal jazz | `31l3ePVWG2fXl3fw5rwWiT` | [1](https://raycharlesvideomuseum.blogspot.com/2014/11/deed-i-do.html) [2](https://en.wikipedia.org/wiki/The_Genius_of_Ray_Charles) |
| ‘Deed I Do | Deed I Do | Atlantic 1279, June 1958 | 1957-09-12 | Soul jazz | `5AB9TeXC22s1kjcLyr4fKT` | [1](https://raycharlesvideomuseum.blogspot.com/2014/11/deed-i-do-with-milt-jackson.html) [2](https://en.wikipedia.org/wiki/Soul_Brothers) |
| I Want a Little Girl | I Want A Little Girl | Atlantic single, 1957 | 1957-05-26 | Rhythm and blues | `1Ji97JsTJcQxJ0pcQSeU3s` | [1](https://raycharlesvideomuseum.blogspot.com/2014/11/i-want-little-girl.html) |
| See See Rider | See See Rider | Swing Time 1950 | 1950 | Rhythm and blues | `4dICAb3fOBKN64ZgF6YKjB` | [1](https://raycharlesvideomuseum.blogspot.com/2014/10/see-see-rider-aka-cc-rider.html) |
| There’s No You | There's No You | Atlantic 1259, August 1957 | 1956-11-26 | Soul jazz | `6R4nwrx8ugGN1NAh4nbJvG` | [1](https://raycharlesvideomuseum.blogspot.com/2014/10/theres-no-you.html) [2](https://en.wikipedia.org/wiki/The_Great_Ray_Charles) |
| Moanin’ | Moanin' | Impulse! A-2, February 1961 | 1960-12 | Soul jazz | `7lT3RZfvUfECg9OWmnFmjD` | [1](https://raycharlesvideomuseum.blogspot.com/2014/10/moanin.html) [2](https://en.wikipedia.org/wiki/Genius_%2B_Soul_%3D_Jazz) |
| Cocktails for Two | Cocktails for Two | ABC-Paramount 385, July 1961 | 1961-06 | Vocal jazz | `6zthOD1teQ50j5gIg0RG48` | [1](https://raycharlesvideomuseum.blogspot.com/2014/11/cocktails-for-two-with-betty-carter.html) [2](https://en.wikipedia.org/wiki/Ray_Charles_and_Betty_Carter) |
| This Love of Mine | This Love Of Mine | Down Beat 1949 | 1949-02 | Rhythm and blues | `7dmga2FjkxwaKIwobF7OxE` | [1](https://raycharlesvideomuseum.blogspot.com/2014/10/this-love-of-mine.html) |
| Cherry | Cherry | ABC-Paramount 355, January 1961 | 1960-08 | Vocal jazz | `7rfQmnvzDKoaOh54wXgmno` | [1](https://raycharlesvideomuseum.blogspot.com/2014/11/cherry.html) [2](https://en.wikipedia.org/wiki/Dedicated_to_You_(Ray_Charles_album)) |
| Yesterday | Yesterday | ABC/Tangerine 595, June 1967 | 1967-06 (release) | Vocal jazz | `6YdQlJSWvVBj4KPm9QrdsH` | [1](https://raycharlesvideomuseum.blogspot.com/2014/10/yesterday.html) [2](https://en.wikipedia.org/wiki/Ray_Charles_Invites_You_to_Listen) |
| In a Little Spanish Town | In a Little Spanish Town - Live at Newport Jazz Festival, Rhode Island, 7/5/1958 | Atlantic 1289, November 1958 | 1958-07-05 | Soul jazz | `4DuuGAKt3Bx7ULqdvo4KBt` | [1](https://raycharlesvideomuseum.blogspot.com/2014/11/in-little-spanish-town-with-ray-charles.html) [2](https://en.wikipedia.org/wiki/Ray_Charles_at_Newport) |
| Candy | Candy | ABC-Paramount 355, January 1961 | 1960-08 | Vocal jazz | `5G8PsD0oYNMabhPheWUPAq` | [1](https://raycharlesvideomuseum.blogspot.com/2014/11/candy.html) [2](https://en.wikipedia.org/wiki/Dedicated_to_You_(Ray_Charles_album)) |
| Together | Together | ABC-Paramount 385, July 1961 | 1961-06 | Vocal jazz | `5O5lAy3phZJVPvmGsfnSZs` | [1](https://raycharlesvideomuseum.blogspot.com/2014/10/together.html) [2](https://en.wikipedia.org/wiki/Ray_Charles_and_Betty_Carter) |
| Careless Love | Careless Love - 2024 Remaster | ABC-Paramount 410, April 1962 | 1962-02 | Other | `1mqf3MJ2jihxesfGT8vxqI` | [1](https://raycharlesvideomuseum.blogspot.com/2014/11/careless-love.html) |
| Sentimental Journey | Sentimental Journey | ABC-Paramount/Tangerine 550, July 1966 | 1966-04 | Rhythm and blues | `7aGveGQtDTlTqVl5BpepAK` | [1](https://raycharlesvideomuseum.blogspot.com/2014/10/sentimental-journey.html) [2](https://en.wikipedia.org/wiki/Ray%27s_Moods) |
| People Will Say We’re in Love | People Will Say We're In Love | ABC-Paramount 385, July 1961 | 1961-06 | Vocal jazz | `43S94XMUitO9QaCGXNeX87` | [1](https://raycharlesvideomuseum.blogspot.com/2014/10/people-will-say-were-in-love-with-betty.html) [2](https://en.wikipedia.org/wiki/Ray_Charles_and_Betty_Carter) |
| Marie | Marie | ABC-Paramount 355, January 1961 | 1960-08 | Vocal jazz | `2cstRfKmacylCn5rpjyuct` | [1](https://raycharlesvideomuseum.blogspot.com/2014/10/marie.html) [2](https://en.wikipedia.org/wiki/Dedicated_to_You_(Ray_Charles_album)) |

Left out:

- Nancy (With the Laughing Face) (Dedicated to You, ABC-Paramount 355 (1960-08)): catalog #622; no Ray Charles track in the Spotify PL search (only Coltrane/Marsalis/Elling 'Dedicated to You' results)
- Cry Me a River / I Cried for You (Sweet & Sour Tears, ABC-Paramount 480 (recorded 1964-05-08)): catalog #423 / #245; Spotify search returned nothing for these titles (Tangerine/ABC 1964-70 catalog mostly missing in PL)
- Willow Weep for Me (Sweet & Sour Tears (1964-05-08)): catalog #13; Spotify only has Ray's 1950s piano/sideman take on David 'Fathead' Newman's album (credited Newman, Ray on piano), not the 1964 vocal
- Without a Song (recorded 1963-07-10, ABC single 10663) (Singular Genius (2011)): catalog #370; not found on Spotify
- I Want to Talk About You (1965-02) (ABC 10901 / Singular Genius): catalog #905; not found on Spotify
- She's Funny That Way, How Deep Is the Ocean, You Made Me Love You, I'll Be Seeing You, Love Walked In, Gee Baby Ain't I Good to You, People (Ray Charles Invites You to Listen, ABC/Tangerine 595 (1967)): catalog #192, #49, #947, #453, #201, #150, #508; Spotify PL returned no Ray Charles track for any of them (only Yesterday, via the True Genius box, was found and added). Recorded 'in 1966 or 1967'; People in January 1967
- Am I Blue (1968 remake) (A Portrait of Ray, Tangerine 625 (1968-02)): catalog #486; only the 1959 Atlantic version is on Spotify (already in the catalog)
- Yesterdays, Gloomy Sunday, Love Is Here to Stay, I Didn't Know What Time It Was, Memories of You (A Portrait of Ray (1968), I'm All Yours Baby (1969)): catalog #9, #674, #57, #82, #83; Yesterdays and Gloomy Sunday searched with no result; the other three not searched (budget)
- Bess You Is My Woman Now, It Ain't Necessarily So (Porgy and Bess with Cleo Laine, RCA 1831 (1976-04)): catalog #539, #420; only classical or Ella/Louis versions found; Summertime from the same album was added
- Sidewinder, Sister Sadie, I Remember Clifford (1970 studio) (My Kind of Jazz, Tangerine 1512 (1970-01) / Crossover 9007 (1974-75)): catalog #727, #544, #138; no Spotify match (the live 1961 Zurich Clifford was added instead)
- Someone to Watch Over Me, You Leave Me Breathless, I May Be Wrong, Louise, Be My Love, How Long Has This Been Going On, Blues in the Night, What'll I Do, Winter Wonderland, Let's Call the Whole Thing Off (1970s-80s Tangerine/Crossover/Columbia sides), Over the Rainbow and Fever (Genius Loves Company 2004) (various): catalog tunes found in the Ray Charles Video Museum discography with dates 'RPM International, Los Angeles' or release only; not searched on Spotify to stay in budget (low priority, mostly pop-soul and duet remakes)
- Tin Tin Deo, Willow Weep for Me (1958), Mean to Me, Just Friends etc. (David 'Fathead' Newman sessions / Jimmy Scott / Milt Jackson sideman dates): Ray Charles on piano as sideman on someone else's date; not credited as Ray Charles recordings
- If I Should Lose You, I'm Just a Lucky So and So (Milt Jackson 1957-09-12 / 1958-04-10) (unissued Atlantic takes): catalog #179, #363; never issued on the original LPs; not searched
- Frenesi (live 1959), Makin' Whoopee, Georgia on My Mind, You Are My Sunshine, Ruby, Come Rain or Come Shine, Alexander's Ragtime Band, It Had to Be You, Am I Blue (1959), Black Coffee, My Melancholy Baby, The Man I Love, Birth of the Blues, How Long How Long Blues, Baby It's Cold Outside, I Can't Stop Loving You (various): already in the catalog (existing-related.txt); not re-added
- Margie / Makin' Whoopee / Georgia on My Mind (live, Shrine Auditorium 1964-09-20) (Live in Concert, ABC-Paramount 500): catalog #268; live Margie not searched (Makin' Whoopee live 1964-09-20 already in the catalog)
- Who Cares (For Me), Who Cares (with Janie Fricke) (Have a Smile with Me (1964); Friendship (1984)): near-miss: not the Gershwin 'Who Cares?' (#419)
- Cry, Don't Cry Baby, Teardrops..., 'Born to Lose', 'Hit the Road Jack', 'What'd I Say', 'I Got a Woman', 'Hallelujah I Love Her So' etc.: not in catalog (Cry as a different song from Cry Me a River; 'Hallelujah I Love Her So' is not the Youmans 'Hallelujah')
- Hardhearted Hannah, Diane, Josephine, Let the Good Times Roll, Just for a Thrill, Two Years of Torture, Doodlin', Sweet Sixteen Bars, Hornful Soul, Alabamy Bound, California Here I Come, Mississippi Mud, Blue Hawaii, Deep in the Heart of Texas, Carry Me Back to Old Virginny, Moon Over Miami (Genius Hits the Road), One Mint Julep, I'm Gonna Move to the Outskirts of Town, Stompin' Room Only (Dedicated to You; The Genius of Ray Charles; Genius + Soul = Jazz; The Great Ray Charles; Genius Hits the Road): not in catalog (Chattanooga Choo Choo is #914 but is on Genius Hits the Road as a country-ish remake; not searched)

## Ray Charles (follow-up pass)

- MusicBrainz: https://musicbrainz.org/artist/2ce02909-598b-44ef-a456-151ba0a3bd70
- Notes: Second pass. Dates re-read from the Ray Charles Video Museum blog (one entry per tune) and Wikipedia album pages. About 25 Spotify searches in total across both attempts; the ABC/Tangerine 1964-72 and Crossover 1974-79 albums are mostly absent from the PL catalog. Four additions: Louise (1974, dateIsRelease), Winter Wonderland (1984 sessions), and the Genius Loves Company duets Fever (Natalie Cole) and Over the Rainbow (Johnny Mathis), both dated by release. How Long Has This Been Going On and I Didn't Know What Time It Was remain rejected for length/date mismatch.
- Added: 4 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Over the Rainbow | Over The Rainbow | Concord, 2004 | 2004-08-31 (release) | Vocal jazz | `31llHJejDfaxqbv7I8Ecnf` | [1](https://raycharlesvideomuseum.blogspot.com/2014/10/over-rainbow-with-johnny-mathis.html) |
| Winter Wonderland | Winter Wonderland - Remastered | Columbia 39415 | 1984 | Vocal jazz | `3wjffQonihCzjoM3MoBt71` | [1](https://raycharlesvideomuseum.blogspot.com/2014/10/winter-wonderland.html) |
| Louise | Louise - 2025 Remaster | Crossover 9000, 1974 | 1974-01 (release) | Rhythm and blues | `2zmxJW2k43m0ofBeOkYcJS` | [1](https://raycharlesvideomuseum.blogspot.com/2014/10/louise.html) |
| Fever (1956; Eddie Cooley, John Davenport | Fever | Concord, 2004 | 2004-08-31 (release) | Vocal jazz | `6aJEgZFcPFJ3WuGm6EzqfH` | [1](https://raycharlesvideomuseum.blogspot.com/2014/10/the-fever.html) [2](https://raycharlesvideomuseum.blogspot.com/2014/11/fever.html) |

Left out:

- How Long Has This Been Going On (True to Life, Crossover 19142 (1977-10)): Spotify has only the 2006 'Ray Sings, Basie Swings' overdub (6:22) and a True Genius track of 5:21 that does not match the LP length 5:07; not accepted.
- I Didn't Know What Time It Was (I'm All Yours Baby (1969-02), recorded at RPM LA): candidate: True Genius 6nv1BLpYvXF4u3Z3MVWw4l (4:52) but LP length not verified; undated beyond release (1969-02).
- Someone to Watch Over Me (single ABC 11251 (1969-11) / Through the Eyes of Love (1972)): searched with album hint, no Spotify result; undated (RPM LA).
- Gloomy Sunday, Yesterdays (A Portrait of Ray (1968) / I'm All Yours Baby (1969)): recorded February 1968 at RPM International LA; searched, no Spotify result.
- What'll I Do, Blues in the Night (Ain't It So, Crossover 19251 (1979-09)): searched, no Spotify result (Blues in the Night only a 7:39 'Jazz & Blues' track, likely live); undated RPM LA.
- Be My Love (True to Life (1977-10)): searched twice (with album hint): no Spotify result.
- Love Is Here to Stay, Memories of You (I'm All Yours Baby, ABC/Tangerine 675 (1969-02)): searched with and without album hint: only Ray Charles Singers.
- You Leave Me Breathless, I May Be Wrong (Through the Eyes of Love (1972-08); Volcanic Action of My Soul (1971-04)): searched with album hints: no results.
- Let's Call the Whole Thing Off (Just Between Us, Columbia 40703 (1988-09)): searched with album hint: no result (already in catalog by Sam Cooke only).
- Bess, You Is My Woman Now; It Ain't Necessarily So (Porgy and Bess, RCA (1976-04)): searched again with 'Ray Charles, Cleo Laine': only classical/Ella-Louis versions.
- You Are My Sunshine (2005 duet, Genius & Friends) (2005): searched: only the 1962 versions on Spotify.

## Sam Cooke

- MusicBrainz: https://musicbrainz.org/artist/6c8fd0be-d961-454c-aee0-4366a6dbc993
- Notes: Sam Cooke (1931-1964). Albums and per-album recording spans from Wikipedia (Tribute to the Lady, Encore, Sam Cooke 1958, Hits of the 50's, Swing Low, My Kind of Blues, Mr. Soul, Night Beat, Sam Cooke at the Copa) plus You Send Me for the Summertime single; no per-track session dates exist in these sources (songsofsamcooke.com archive and ABKCO pages not reachable), so album-span precision is used, matching the existing Tribute to the Lady entry (1959, Vocal jazz). Encore and the 1958 debut LP have no recording date at all, so they carry their release year with dateIsRelease. Spotify tracks are the original Keen/RCA album tracks wherever possible; I've Got a Right to Sing the Blues and Don't Get Around Much Anymore are only on a 2024 budget compilation, with lengths matching the LP. Tribute to the Lady has three Spotify issues (stereo, mono, 'International Version'); the standard stereo track was used.
- Added: 41 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Summertime | Summertime | Keen 34013, September 1957 | 1957 | Vocal jazz | `6fHXOGDMpnJk9I1JbNruEr` | [1](https://en.wikipedia.org/wiki/You_Send_Me) |
| Lover Man (Oh, Where Can You Be?) | Lover Girl (Man) | Keen, April 1959 | 1959 | Vocal jazz | `4FgyLTSqxuPwIgZPUZYmhN` | [1](https://en.wikipedia.org/wiki/Tribute_to_the_Lady) |
| Willow Weep for Me | Willow Weep for Me | RCA Victor, February 1963 | 1962 | Vocal jazz | `1WaeZCnuwuioJM2ih0oBqM` | [1](https://en.wikipedia.org/wiki/Mr._Soul_(Sam_Cooke_album)) |
| These Foolish Things | These Foolish Things | RCA Victor, February 1963 | 1962 | Vocal jazz | `3nMviSfK7JsFJPvEZpwjnZ` | [1](https://en.wikipedia.org/wiki/Mr._Soul_(Sam_Cooke_album)) |
| Ain’t Misbehavin’ | Ain't Misbehavin' - Mono | Keen, early 1958 | 1958 (release) | Vocal jazz | `3xAFVxwmz9AZqcDpoJSay5` | [1](https://en.wikipedia.org/wiki/Sam_Cooke_(album)) |
| I Cover the Waterfront | I Cover The Waterfront | Keen, 1958 | 1958 (release) | Vocal jazz | `04xW8v9BFblHbbBmBIqBxm` | [1](https://en.wikipedia.org/wiki/Encore_(Sam_Cooke_album)) |
| But Not for Me | But Not for Me | RCA Victor, October 1961 | 1961-05 | Vocal jazz | `2ctN9s8Mlw8iUxbtdKgo06` | [1](https://en.wikipedia.org/wiki/My_Kind_of_Blues_(Sam_Cooke_album)) |
| Lover Come Back to Me | Lover Come Back To Me | Keen, April 1959 | 1959 | Vocal jazz | `0lJ3LDs5euTvzC24HBIM1B` | [1](https://en.wikipedia.org/wiki/Tribute_to_the_Lady) |
| They Can’t Take That Away from Me | They Can't Take That Away From Me | Keen, April 1959 | 1959 | Vocal jazz | `1l8flIFoTNsrJDotF9JzTp` | [1](https://en.wikipedia.org/wiki/Tribute_to_the_Lady) |
| My Foolish Heart | My Foolish Heart | Keen, 1958 | 1958 (release) | Vocal jazz | `37i63i40Xd7VpfuerSdWVZ` | [1](https://en.wikipedia.org/wiki/Encore_(Sam_Cooke_album)) |
| Don’t Get Around Much Anymore | Don't Get Around Much Anymore | RCA Victor, October 1961 | 1961-05 | Vocal jazz | `4qjzSjQDrHwj70fB63l4nq` | [1](https://en.wikipedia.org/wiki/My_Kind_of_Blues_(Sam_Cooke_album)) |
| Exactly Like You | Exactly Like You | RCA Victor, October 1961 | 1961-05 | Vocal jazz | `6CQJ1QHy9dukvRHsxXDxPO` | [1](https://en.wikipedia.org/wiki/My_Kind_of_Blues_(Sam_Cooke_album)) |
| Little Girl Blue | Little Girl Blue | RCA Victor, October 1961 | 1961-05 | Vocal jazz | `2FmUsHQRVuWAwW9bmLtsVv` | [1](https://en.wikipedia.org/wiki/My_Kind_of_Blues_(Sam_Cooke_album)) |
| Solitude | Solitude | Keen, April 1959 | 1959 | Vocal jazz | `6loBOtGPAFkQdspeKRfr2z` | [1](https://en.wikipedia.org/wiki/Tribute_to_the_Lady) |
| When I Fall in Love | When I Fall In Love | Keen, 1958 | 1958 (release) | Vocal jazz | `4wSZrq0IJTh3gfho3iVlAE` | [1](https://en.wikipedia.org/wiki/Encore_(Sam_Cooke_album)) |
| When I Fall in Love | When I Fall In Love - Live | RCA Victor, October 1964 | 1964-07 | Vocal jazz | `6bwIa8RuzGNJfbXKURkBKm` | [1](https://en.wikipedia.org/wiki/Sam_Cooke_at_the_Copa) |
| Moonlight in Vermont | Moonlight In Vermont - Mono | Keen, early 1958 | 1958 (release) | Vocal jazz | `2tX5u0tKj6VdtDoUJ0PB85` | [1](https://en.wikipedia.org/wiki/Sam_Cooke_(album)) |
| God Bless the Child | God Bless The Child | Keen, April 1959 | 1959 | Vocal jazz | `17TPP9Gg9Lw9eYq1AIuF45` | [1](https://en.wikipedia.org/wiki/Tribute_to_the_Lady) |
| She’s Funny That Way (1928; Charles N. Daniels | She's Funny That Way | Keen, April 1959 | 1959 | Vocal jazz | `5TDgTCaSugd6JnsHMDVfJu` | [1](https://en.wikipedia.org/wiki/Tribute_to_the_Lady) |
| Baby Won’t You Please Come Home | Baby Won't You Please Come Home | RCA Victor, October 1961 | 1961-05 | Vocal jazz | `071slpSEp0A0cPdOfxInZ7` | [1](https://en.wikipedia.org/wiki/My_Kind_of_Blues_(Sam_Cooke_album)) |
| Ol’ Man River | Ol' Man River - Mono | Keen, early 1958 | 1958 (release) | Vocal jazz | `5E0Lq0EW0vwmYP8ZBqAwwI` | [1](https://en.wikipedia.org/wiki/Sam_Cooke_(album)) |
| It’s the Talk of the Town | It's The Talk Of The Town | Keen, 1958 | 1958 (release) | Vocal jazz | `6tcXC2x7AZe1ZpAfal7Y95` | [1](https://en.wikipedia.org/wiki/Encore_(Sam_Cooke_album)) |
| Secret Love | Secret Love | RCA Victor, 1960 | 1960-03 | Vocal jazz | `3X82EVOumHfXjVSn5f7Fkp` | [1](https://en.wikipedia.org/wiki/Hits_of_the_50%27s) |
| Good Morning Heartache | Good Morning Heartache | Keen, April 1959 | 1959 | Vocal jazz | `0kXTWwLrFYtQeVXgPQzTiv` | [1](https://en.wikipedia.org/wiki/Tribute_to_the_Lady) |
| I’m Just a Lucky So and So | I'm Just a Lucky So and So | RCA Victor, October 1961 | 1961-05 | Vocal jazz | `73appqZRUSyRZqeyolIzM4` | [1](https://en.wikipedia.org/wiki/My_Kind_of_Blues_(Sam_Cooke_album)) |
| Trouble in Mind | Trouble in Mind | RCA Victor, October 1961 | 1961-05 | Vocal jazz | `3CbFkICYryJs4zB8ON1Qf7` | [1](https://en.wikipedia.org/wiki/My_Kind_of_Blues_(Sam_Cooke_album)) |
| Swing Low, Sweet Chariot | Swing Low, Sweet Chariot | RCA Victor, February 1961 | 1960-09 | Other | `0PNOCYE2gdXUEGY5jKboIr` | [1](https://en.wikipedia.org/wiki/Swing_Low_(album)) |
| Runnin’ Wild | Running Wild | Keen, 1958 | 1958 (release) | Vocal jazz | `1jP0eqBKJrDkv2QnTmBlIB` | [1](https://en.wikipedia.org/wiki/Encore_(Sam_Cooke_album)) |
| I Gotta Right to Sing the Blues | I've Got a Right to Sing the Blues | Keen, April 1959 | 1959 | Vocal jazz | `2UDx2fPssYzE3LAtZAmPyS` | [1](https://en.wikipedia.org/wiki/Tribute_to_the_Lady) |
| Nobody Knows the Trouble I’ve Seen | Nobody Knows the Trouble I've Seen | RCA Victor, August 1963 | 1963-02 | Rhythm and blues | `6g9uN89pIVbpvE6m9C3PQ3` | [1](https://en.wikipedia.org/wiki/Night_Beat_(Sam_Cooke_album)) |
| All the Way | All the Way | RCA Victor, February 1963 | 1962 | Vocal jazz | `2uiL9EezD9Wkb9hHb0C3dk` | [1](https://en.wikipedia.org/wiki/Mr._Soul_(Sam_Cooke_album)) |
| Lonesome Road | The Lonesome Road - Mono | Keen, early 1958 | 1958 (release) | Vocal jazz | `0ptfKkR87Ubiy2Lok9E8Ci` | [1](https://en.wikipedia.org/wiki/Sam_Cooke_(album)) |
| The Song Is Ended | The Song Is Ended (But the Melody Lingers On) | RCA Victor, October 1961 | 1961-05 | Vocal jazz | `1Gut3bRB1wNdxKZOoGt10p` | [1](https://en.wikipedia.org/wiki/My_Kind_of_Blues_(Sam_Cooke_album)) |
| Danny Boy | Danny Boy - Mono | Keen, early 1958 | 1958 (release) | Vocal jazz | `5hTWO8pxKBI5vnNQl2Gbaj` | [1](https://en.wikipedia.org/wiki/Sam_Cooke_(album)) |
| Tain’t Nobody’s Business If I Do | T'aint Nobody's Bizness (If I Do) | Keen, April 1959 | 1959 | Vocal jazz | `05dPSvwS5WzOEm4oETUzEf` | [1](https://en.wikipedia.org/wiki/Tribute_to_the_Lady) |
| Comes Love | Comes Love | Keen, April 1959 | 1959 | Vocal jazz | `3ULWsU8IwoH7pXTY3nDHYw` | [1](https://en.wikipedia.org/wiki/Tribute_to_the_Lady) |
| The Best Things in Life Are Free | The Best Things In Life Are Free - Live | RCA Victor, October 1964 | 1964-07 | Vocal jazz | `6jF3FFsAvliEqH0mWrkOla` | [1](https://en.wikipedia.org/wiki/Sam_Cooke_at_the_Copa) |
| For Sentimental Reasons | For Sentimental Reasons | RCA Victor, February 1963 | 1962 | Vocal jazz | `0GRfCw2nYmAECI8Jqacn6d` | [1](https://en.wikipedia.org/wiki/Mr._Soul_(Sam_Cooke_album)) |
| Nobody Knows You When You’re Down and Out | Nobody Knows You When You're Down and Out | RCA Victor, October 1961 | 1961-05 | Vocal jazz | `3XCRKvfPGU0Smib9MCXCvx` | [1](https://en.wikipedia.org/wiki/My_Kind_of_Blues_(Sam_Cooke_album)) |
| Nobody Knows You When You’re Down and Out | Nobody Knows You When You're Down And Out - Live | RCA Victor, October 1964 | 1964-07 | Vocal jazz | `2GWKLTkrYqDGdmgm3AgqXn` | [1](https://en.wikipedia.org/wiki/Sam_Cooke_at_the_Copa) |
| I Wish You Love | I Wish You Love | RCA Victor, February 1963 | 1962 | Vocal jazz | `7uIaBPSTlBaAQr1asfZ3B4` | [1](https://en.wikipedia.org/wiki/Mr._Soul_(Sam_Cooke_album)) |

Left out:

- Crazy He Calls Me (Tribute to the Lady (1959)): catalog #388; no Spotify result
- Bill Bailey Won't You Please Come Home (live at the Copa 1964-07) (Sam Cooke at the Copa): catalog #975; no Spotify result
- Frankie and Johnny (RCA single, 1963) (RCA Victor 8086): catalog #514; Spotify returned only other artists' versions; also a Cooke rewrite credited to Cooke
- Let's Call the Whole Thing Off (Tribute to the Lady): already in the catalog (lets-call-the-whole-thing-off--cooke-1959)
- Try a Little Tenderness / For Sentimental Reasons / You Send Me medley (Copa) (Sam Cooke at the Copa): catalog #663, #863; a single medley track, not searched separately
- Out in the Cold Again, Since I Met You Baby, You're Always on My Mind, Hey There, Mona Lisa, Too Young, The Great Pretender, Unchained Melody, Far Away Places, Under Paris Skies, South of the Border, Tammy, Canadian Sunset, Around the World, Chain Gang, Another Saturday Night, You Send Me, Wonderful World etc. (various): not in catalog (or originals/pop songs outside it)
- Tribute to the Lady, Mr. Soul etc. Spotify issues: 'International Version', Mono and 'Wonderful World' (Sam Cooke & The Soul Stirrers) compilations: alternate issues of the same sessions; the plain album track was chosen; the 'Sam Cooke & The Soul Stirrers' budget compilations were not used


## Sam Cooke (follow-up pass)

- MusicBrainz: https://musicbrainz.org/artist/6c8fd0be-d961-454c-aee0-4366a6dbc993
- Notes: Second pass. Wikipedia album pages were matched against the catalog; the first pass missed Cry Me a River (Mr. Soul), Canadian Sunset (1958 LP), Blue Moon (Keen single) and Basin Street Blues (1964 single), and rejected Frankie and Johnny, which exists as a live Copa track (1964-07-07/08). Five additions. Genre calls: Vocal jazz for the orchestral pop standards (as existing entries), Rhythm and blues for the 1964 band tracks. Spotify requests this pass: 8 for Sam Cooke.
- Added: 5 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Blue Moon | Blue Moon - Mono | Keen single, 1958 | 1958 (release) | Vocal jazz | `4GkG3eq0ry0El9lfARgqqB` | [1](https://en.wikipedia.org/wiki/Sam_Cooke_discography) |
| Basin Street Blues | Basin Street Blues | RCA Victor single, 1964 | 1964 (release) | Vocal jazz | `1mePtzDteUn8PLk3YW5WDf` | [1](https://en.wikipedia.org/wiki/Sam_Cooke_discography) |
| Cry Me a River | Cry Me a River | RCA Victor LPM-2625, 1963 | 1962 | Vocal jazz | `1hnmifV30f0m8YPIZIqnCF` | [1](https://en.wikipedia.org/wiki/Mr._Soul_(Sam_Cooke_album)) |
| Frankie and Johnny | Frankie And Johnny - Live | RCA Victor, 1964 | 1964-07 | Vocal jazz | `7lCkX8C2en1tHHvryx1ywx` | [1](https://en.wikipedia.org/wiki/Sam_Cooke_at_the_Copa) |
| Canadian Sunset | Canadian Sunset - Mono | Keen, 1958 | 1958 (release) | Vocal jazz | `45QzzfPhnzjW8aXJ4DTb3W` | [1](https://en.wikipedia.org/wiki/Sam_Cooke_(album)) |

Left out:

- Crazy He Calls Me (#388) (Tribute to the Lady (1959)): searched with album hint 'Tribute to the Lady': no Spotify result (twice in total).
- Bill Bailey, Won't You Please Come Home (#975), Try a Little Tenderness (#663) (Sam Cooke at the Copa (recorded 1964-07-07/08)): Bill Bailey searched twice (second with Copa hint) with no result; Try a Little Tenderness is only inside a Copa medley (not searched separately). Frankie and Johnny was found and added.
- Deep River (#651) (Swing Low (1960)): Cooke's Tour / Swing Low track lists in w/ did not show Deep River for Cooke; unverified, not pursued.
- Mona Lisa, Too Young, Unchained Melody, Tammy, Hey There, The Great Pretender, Around the World (Hits of the 50's) (Keen/RCA 1960): not in catalog; only Secret Love matched (already added).

# Further artists

Artists from the further-artists list in [`rhythm-and-blues-research.md`](rhythm-and-blues-research.md), same method.

## Illinois Jacquet

- MusicBrainz: https://musicbrainz.org/artist/15ab8bb8-7348-4377-ab73-b7acdad1459c
- Notes: Tenor saxophonist (1922-2004). Session dates and personnel come from Jan Evensmo's Jacquet solography (jazzarcheology.com, PDF read in full), cross-checked with Wikipedia album pages (Groovin' with Jacquet, The Kid and the Brute). Candidate tunes were found by matching MusicBrainz recordings and the Evensmo session lists against the catalog. Spotify was reached through the shared throttle; after about a dozen searches by this pass and eight by an earlier one (plus reuse of tracks already in the shared cache) Spotify returned a ~4.5 hour rate limit, so the remaining candidates (mostly 1951-1980 sessions listed under rejected) were not searched. Where a Spotify track carries the session date in its title (Classics 'Complete Jazz Series' compilations), the date and the take are confirmed. Existing catalog entries (Lullaby of the Leaves 1956, Just A-Sittin' 1951, Robbins' Nest 1947, Tickle Toe 1987) were not re-added. The Evensmo solography ends in 1969, so the 1970s-90s sessions are undated here. Genres: ballad features of 1945-47 are Swing, the honking riff numbers (Woodside, Big Foot) Jump blues, the 1951-55 Clef/Verve small-group sides Mainstream jazz.
- Added: 14 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Star Dust | Star Dust | Clef, 1956 | 1955-11-03 | Mainstream jazz | `01sGV8c5EqxntIMBUyv3Do` | [1](https://www.jazzarcheology.com/) |
| (I Don’t Stand A) Ghost of a Chance | Ghost Of A Chance (08-?-45) | Apollo, 1945 | 1945-08 | Swing | `3xtLcmsc4iCXltSyo1fYYk` | [1](https://www.jazzarcheology.com/) |
| Mean to Me | Mean to Me | Clef, 1951 (LP Groovin' with Jacquet, 1953) | 1951-05-24 | Mainstream jazz | `0BS3S85nbnTe4AMi7MgByN` | [1](https://en.wikipedia.org/wiki/Groovin%27_with_Jacquet) [2](https://www.jazzarcheology.com/) |
| September Song | September Song | Clef, 1955 | 1954-12-13 | Mainstream jazz | `2Hsq4AYagQLz7rsimXiErH` | [1](https://en.wikipedia.org/wiki/The_Kid_and_the_Brute) [2](https://www.jazzarcheology.com/) |
| Memories of You | Memories Of You (08-02-45) | Apollo, 1945 | 1945-08-02 | Swing | `6rrQII5pQB0BGXxRGfzqMn` | [1](https://www.jazzarcheology.com/) [2](https://en.wikipedia.org/wiki/Illinois_Jacquet) |
| I Surrender Dear | I Surrender Dear (11-28-47) | Aladdin, 1947 | 1947-11-28 | Swing | `7wO37FrlbwPgMKU9asdpWC` | [1](https://www.jazzarcheology.com/) |
| Wrap Your Troubles in Dreams | Wrap Your Troubles In Dreams (05-24-51) | Clef, 1951 | 1951-05-24 | Mainstream jazz | `0DyfSz0ODrOncRxDTLa4ul` | [1](https://en.wikipedia.org/wiki/Groovin%27_with_Jacquet) [2](https://www.jazzarcheology.com/) |
| She’s Funny That Way (1928; Charles N. Daniels | She's Funny That Way (08-?-46) | Apollo, 1946 | 1946-08 | Swing | `38eaiQr5Q1OESG1Cfr1cvP` | [1](https://www.jazzarcheology.com/) |
| Blues in the Night | Blues In The Night (12-31-52) | Verve, 1953 | 1952-12-31 | Mainstream jazz | `2HnixB0ju8TmQX2qvUhHJP` | [1](https://www.jazzarcheology.com/) |
| Cottontail | Cottontail | Clef, 1951 | 1951-05-24 | Mainstream jazz | `1AMnNXHn8fQLqqcJioBJvR` | [1](https://www.jazzarcheology.com/) |
| Where Are You | Where Are You' | Verve, 1953 | 1952-12-31 | Mainstream jazz | `70JbNZQHjLDaIJgILCIPvn` | [1](https://www.jazzarcheology.com/) |
| Jumpin’ At the Woodside | Jumpin' At The Woodside (05-21-47) | Apollo, 1947 | 1947-05-21 | Jump blues | `0brrvawbL6qXUcGMR73huW` | [1](https://www.jazzarcheology.com/) |
| Weary Blues | Weary Blues (05-24-51) | Clef, 1951 | 1951-05-24 | Mainstream jazz | `2Cla1mgzcbCn7RX3fwoKpP` | [1](https://en.wikipedia.org/wiki/Groovin%27_with_Jacquet) [2](https://www.jazzarcheology.com/) |
| Big Foot | Big Foot (04-06-49) | RCA Victor, 1949 | 1949-04-06 | Jump blues | `655sGA5oTPDdSbsdxfvxgj` | [1](https://www.jazzarcheology.com/) |

Left out:

- Lover Come Back to Me (Clef, 1954-12-13): no Spotify match found (search returned only a 1970s Nice live track and other artists)
- Stardust compilations (Cotton Tail Blues, Jump Jazz, Illinois Jacquet and His Orchestra 2007; 3:41-3:44): duplicates of the added Star Dust take (3:44); the Verve compilation track was used
- I Surrender Dear (The Ultimate Collection, 9:25): wrong length, a live or other recording
- Flying Home (Philo 1945 / Verve compilation 3:09 / Hampton Decca): 3:09 on Verve compilation is not dated; Hampton's 1942 Decca Flying Home is already in the catalog
- Robbins' Nest (Apollo 1947-05-21): already in catalog (robbins-nest--jacquet-1947)
- Just A Sittin' And A Rockin' (Clef 1951-05-24): already in catalog
- Lullaby of the Leaves (Verve Swing's the Thing): already in catalog (1956-10-16)
- Tickle Toe (1987): already in catalog
- Jazz at the Philharmonic items (Body and Soul, Perdido, How High the Moon, etc.): Granz-led JATP, not credited to Jacquet
- Other non-catalog repertoire (Jacquet Mood, Bottoms Up, Black Velvet, Port of Rico, Uptown Boogie, Destination Moon, Jet Propulsion, etc.): not in catalog

## Illinois Jacquet (follow-up pass)

- MusicBrainz: https://musicbrainz.org/artist/15ab8bb8-7348-4377-ab73-b7acdad1459c
- Notes: Second pass, continuing results/illinois-jacquet.json (14 recordings already merged). Dates and personnel from Jan Evensmo's Jacquet solography (jazzarcheology.com), jazzdisco.org Verve/Clef year pages and Wikipedia album pages; matches are by title, credited artist, album and track length against MusicBrainz track lengths of the original releases. Searched this pass: 20 tune queries; 12 matched. Spotify then returned QUOTA_EXCEEDED with a ~5.6 hour wait (until about 14:05 on 2026-11-26), so the rest of the queue is listed as not searched. Genre for all: Mainstream jazz (1955-64 small-group dates).
- Added: 12 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Stella by Starlight | Stella By Starlight | Epic BA 17033, 1962 | 1962-05-21 | Mainstream jazz | `0hdJ2KslW0sX8YcCLMLulY` | [1](https://www.jazzarcheology.com/artists/illinois_jacquet.pdf) |
| Honeysuckle Rose | Honeysuckle Rose | Clef 89164 / MGC-676, 1956 | 1955-11-03 | Mainstream jazz | `7EzvezcvVSZWSe00sI3lVf` | [1](https://www.jazzarcheology.com/artists/illinois_jacquet.pdf) [2](https://www.jazzdisco.org/verve-records/discography-1955/) |
| Indiana (Back Home Again in Indiana) | Indiana | Epic BA 17033, 1962 | 1962-03-28 | Mainstream jazz | `4L7xbsyMFHR9unmESpO9re` | [1](https://www.jazzarcheology.com/artists/illinois_jacquet.pdf) |
| Satin Doll | Satin Doll | Epic BA 17033, 1962 | 1962-02-05 | Mainstream jazz | `27Wm6aovgWQaAh4hXrOrD1` | [1](https://www.jazzarcheology.com/artists/illinois_jacquet.pdf) |
| Love Is Here to Stay | Love Is Here to Stay (11-03-55) | Clef MGC-676, 1955 | 1955-11-03 | Mainstream jazz | `3FE9m9aKHMEykp7Yh8F37J` | [1](https://www.jazzarcheology.com/artists/illinois_jacquet.pdf) [2](https://www.jazzdisco.org/verve-records/discography-1955/) |
| Star Eyes | Star Eyes | Argo LPS-735, 1964 | 1964-02-13 | Mainstream jazz | `32k0EneWITMli1uqyhFzlr` | [1](https://en.wikipedia.org/wiki/Desert_Winds) [2](https://www.jazzarcheology.com/artists/illinois_jacquet.pdf) |
| East of the Sun (and West of the Moon) | East Of The Sun (11-03-55) | Clef MGC-676, 1955 | 1955-11-03 | Mainstream jazz | `4AtnWAFYhsm84rGnT33x9b` | [1](https://www.jazzarcheology.com/artists/illinois_jacquet.pdf) [2](https://www.jazzdisco.org/verve-records/discography-1955/) |
| Imagination | Imagination | Epic BA 17033, 1962 | 1962-05-21 | Mainstream jazz | `7sPsZJ2qdXYONODiSbipxM` | [1](https://www.jazzarcheology.com/artists/illinois_jacquet.pdf) |
| Lester Leaps In | Lester Leaps In | Argo LPS-735, 1964 | 1964-02-13 | Mainstream jazz | `7I4a4qeYHd0P2Bt69aghzG` | [1](https://en.wikipedia.org/wiki/Desert_Winds) [2](https://www.jazzarcheology.com/artists/illinois_jacquet.pdf) |
| Have You Met Miss Jones | Have You Met Miss Jones? | Clef MGC-750 / Verve MGV-8023, 1956-57 | 1956-10-16 | Mainstream jazz | `6KO87DQYGK9J6D7FEgM4Rh` | [1](https://en.wikipedia.org/wiki/Swing%27s_the_Thing_(Illinois_Jacquet_album)) [2](https://www.jazzdisco.org/verve-records/discography-1956/) [3](https://www.jazzarcheology.com/artists/illinois_jacquet.pdf) |
| Can’t We Be Friends | Can't We Be Friends? | Clef MGC-750 / Verve MGV-8023, 1956-57 | 1956-10-16 | Mainstream jazz | `4rc6WCoDUe430F5aQqydZ1` | [1](https://en.wikipedia.org/wiki/Swing%27s_the_Thing_(Illinois_Jacquet_album)) [2](https://www.jazzdisco.org/verve-records/discography-1956/) [3](https://www.jazzarcheology.com/artists/illinois_jacquet.pdf) |
| Harlem Nocturne | Harlem Nocturne | Clef MGC-750 / Verve MGV-8023, 1956-57 | 1956-10-16 | Mainstream jazz | `6fZsI1PDozJ7AZZ2mRlZ9l` | [1](https://en.wikipedia.org/wiki/Swing%27s_the_Thing_(Illinois_Jacquet_album)) [2](https://www.jazzdisco.org/verve-records/discography-1956/) [3](https://www.jazzarcheology.com/artists/illinois_jacquet.pdf) |

Left out:

- Robbins' Nest (Roulette 1959-11-09): Spotify search found only the 1947 Apollo takes (already in catalog) and a 1966 live Go Power! take; no 1959 Roulette version

## Illinois Jacquet (follow-up pass 2)

- MusicBrainz: https://musicbrainz.org/artist/15ab8bb8-7348-4377-ab73-b7acdad1459c
- Notes: Third pass: Spotify step for the sessions left unsearched in illinois-jacquet-2.json. Dates, personnel and locations are from Jan Evensmo's Jacquet solography (jazzarcheology.com); matches by title, credited artist and album. The Argo/Prestige albums on Spotify (Bosses of the Ballad, Bottoms Up, The King!, The Soul Explosion, Desert Winds, The Blues That's Me!) carry the original takes; the 2010 100 Jazz Classics copies of the Bosses tracks run about 3 s longer and were not used. Go Power! is not on Spotify.
- Added: 22 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| ’Round Midnight | 'Round Midnight | Prestige LP, The Blues, That's Me!, 1970 | 1969-09-16 | Mainstream jazz | `6yMTIv1d0MYvE9WE7MaitM` | [1](https://www.jazzarcheology.com/artists/illinois_jacquet.pdf) |
| Caravan | Caravan | Prestige LP, The King!, 1968 | 1968-08-20 | Mainstream jazz | `0Ix7RbXc7WrtM3jqoSmgv6` | [1](https://www.jazzarcheology.com/artists/illinois_jacquet.pdf) |
| St. Louis Blues | St. Louis Blues | Prestige LP, The Soul Explosion, 1969 | 1969-03-25 | Mainstream jazz | `7gjT0xHPti96jrpthUMFIU` | [1](https://www.jazzarcheology.com/artists/illinois_jacquet.pdf) |
| How High the Moon | How High The Moon | Prestige LP, The King!, 1968 | 1968-08-20 | Mainstream jazz | `2Y6Gy2BUR777OFjrfjhfzM` | [1](https://www.jazzarcheology.com/artists/illinois_jacquet.pdf) |
| Don’t Blame Me | Don't Blame Me | Prestige LP, Bottoms Up, 1968 | 1968-03-26 | Mainstream jazz | `5DTRo0EH3Bm0Qvj3cAMmOr` | [1](https://www.jazzarcheology.com/artists/illinois_jacquet.pdf) [2](https://en.wikipedia.org/wiki/Bottoms_Up_(Illinois_Jacquet_album)) |
| All of Me | All Of Me (01-18-51) | Clef (Verve) session, 1951 | 1951-01-18 | Mainstream jazz | `4Pd1syMUuirZRGlU6nCFue` | [1](https://www.jazzarcheology.com/artists/illinois_jacquet.pdf) [2](https://www.jazzdisco.org/illinois-jacquet/discography/) |
| I Love You | I Love You | Argo LP, Bosses of the Ballad: Illinois Jacquet Plays Cole Porter, 1964 | 1964-10-29 | Mainstream jazz | `510VOelKR1D7lulbvZOZgp` | [1](https://www.jazzarcheology.com/artists/illinois_jacquet.pdf) |
| I’ve Got You Under My Skin | I've Got You Under My Skin | Argo LP, Bosses of the Ballad: Illinois Jacquet Plays Cole Porter, 1964 | 1964-10-29 | Mainstream jazz | `0QoC9vg6GAfnih7eIJvur8` | [1](https://www.jazzarcheology.com/artists/illinois_jacquet.pdf) |
| Begin the Beguine | Begin The Beguine | Argo LP, Bosses of the Ballad: Illinois Jacquet Plays Cole Porter, 1964 | 1964-10-29 | Mainstream jazz | `6vd5wNQrW4e63yBUY9vDcn` | [1](https://www.jazzarcheology.com/artists/illinois_jacquet.pdf) |
| It’s All Right with Me | It's All Right With Me | Argo LP, Bosses of the Ballad: Illinois Jacquet Plays Cole Porter, 1964 | 1964-10-29 | Mainstream jazz | `2Z1tHdtAj5tiYmMKbooXE2` | [1](https://www.jazzarcheology.com/artists/illinois_jacquet.pdf) |
| I Concentrate on You | I Concentrate On You | Argo LP, Bosses of the Ballad: Illinois Jacquet Plays Cole Porter, 1964 | 1964-10-29 | Mainstream jazz | `6HuI7ULSyLBVCbjBxzBIGH` | [1](https://www.jazzarcheology.com/artists/illinois_jacquet.pdf) |
| I’m a Fool to Want You | I'm A Fool To Want You | Prestige LP, The Soul Explosion, 1969 | 1969-03-25 | Mainstream jazz | `4JiByDHtAFaFWWYQMv63qd` | [1](https://www.jazzarcheology.com/artists/illinois_jacquet.pdf) |
| Blue and Sentimental | Blue And Sentimental | Prestige LP, The King!, 1968 | 1968-08-20 | Mainstream jazz | `4n0fJFk2OPkbmZUR8wjEYc` | [1](https://www.jazzarcheology.com/artists/illinois_jacquet.pdf) |
| You’re My Thrill | You're My Thrill | Argo LPS-735 Desert Winds, 1964 | 1964-02-13 | Mainstream jazz | `3xsXUNgx7NWIdsuHQ5oqcn` | [1](https://www.jazzarcheology.com/artists/illinois_jacquet.pdf) [2](https://en.wikipedia.org/wiki/Desert_Winds) |
| Get Out of Town | Get Out Of Town | Argo LP, Bosses of the Ballad: Illinois Jacquet Plays Cole Porter, 1964 | 1964-10-29 | Mainstream jazz | `2HuMcURTCeJ2JPzhrLjYPs` | [1](https://www.jazzarcheology.com/artists/illinois_jacquet.pdf) |
| So in Love (Am I) | So In Love | Argo LP, Bosses of the Ballad: Illinois Jacquet Plays Cole Porter, 1964 | 1964-10-29 | Mainstream jazz | `7hRqljWG6Q2NSSljlGqhRa` | [1](https://www.jazzarcheology.com/artists/illinois_jacquet.pdf) |
| Our Delight | Our Delight | Prestige LP, Bottoms Up, 1968 | 1968-03-26 | Mainstream jazz | `41rOXRVdCD8uHOPqMwm8e4` | [1](https://www.jazzarcheology.com/artists/illinois_jacquet.pdf) [2](https://en.wikipedia.org/wiki/Bottoms_Up_(Illinois_Jacquet_album)) |
| All Through the Night | All Through The Night | Argo LP, Bosses of the Ballad: Illinois Jacquet Plays Cole Porter, 1964 | 1964-10-29 | Mainstream jazz | `2vWKlJMfBcb0mmebs6P70r` | [1](https://www.jazzarcheology.com/artists/illinois_jacquet.pdf) |
| Canadian Sunset | Canadian Sunset | Argo LPS-735 Desert Winds, 1964 | 1964-02-13 | Mainstream jazz | `5Q0WvVRSjjSOmdTxPDifSt` | [1](https://www.jazzarcheology.com/artists/illinois_jacquet.pdf) [2](https://en.wikipedia.org/wiki/Desert_Winds) |
| You Do Something to Me | You Do Something To Me | Argo LP, Bosses of the Ballad: Illinois Jacquet Plays Cole Porter, 1964 | 1964-10-29 | Mainstream jazz | `55m7owpeT5llwZtYfNSJA7` | [1](https://www.jazzarcheology.com/artists/illinois_jacquet.pdf) |
| After Hours | After Hours | Prestige LP, The Soul Explosion, 1969 | 1969-03-25 | Mainstream jazz | `49cMvBAZLlW3ZOyndzMeNT` | [1](https://www.jazzarcheology.com/artists/illinois_jacquet.pdf) |
| Goin’ Out of My Head | Going' Out Of My Head | Cadet/Argo LP Spectrum, 1965 | 1965-04-30 | Mainstream jazz | `6jEYHJR5oV4J0kzCsAsySW` | [1](https://www.jazzarcheology.com/artists/illinois_jacquet.pdf) |

Left out:

- I Wish I Knew (The King!, 1968-08-20) (Prestige The King!): Spotify's only track is 'I Wish I Knew How It Would Feel to Be Free' (6:38), Billy Taylor's different song, not Harry Warren's 'I Wish I Knew'.
- On a Clear Day; Watermelon Man; I Want a Little Girl (Go Power!, 1966-03) (Cadet/Argo Go Power!): Searched (also with a longer title): Go Power! is not on Spotify; no Jacquet track found.
- Do I Love You?; Use Your Imagination; Everytime We Say Goodbye (Bosses of the Ballad): not in catalog (Do I Love You? is a different song from catalog 'I Love You' and 'Why Do I Love You?')
- Lover Come Back to Me, On the Sunny Side of the Street, Flying Home (leader versions): already searched in the earlier pass (see illinois-jacquet-2); not repeated here
- Ghost of a Chance (Bottoms Up, 1968-03-26) (Prestige Bottoms Up): not searched: not in this pass's query list (the 1968 Bottoms Up take; a 1945 Apollo version is already in the catalog)
- Other 1964-69 sides (Desert Winds, Bottoms Up, The King!, Soul Explosion, Blues That's Me originals, Spectrum originals): not in catalog

## Jimmy Smith

- MusicBrainz: https://musicbrainz.org/artist/4f8a0d9b-5777-40da-b29a-e9753d5ae693
- Notes: Jimmy Smith (1925-2005), organist. Candidate list built from the complete jazzdisco.org discography (Blue Note 1956-63 sessions, Verve 1962-73, Mercury/Milestone/Elektra/Blue Note 1976-90s, Verve 1995, Blue Thumb 2000), matched to catalog titles including variants (Lady Be Good = Oh, Lady Be Good!; Our Love Is Here To Stay = Love Is Here to Stay; Stormy Monday = Stormy Monday Blues; Silent Night = Silent Night, Holy Night). 190 unique tune/session candidates were not already in the catalog; each was searched on Spotify by track search (market PL); 147 matched, the rest are in rejected. Session dates come from jazzdisco (multi-day sessions given as YYYY-MM). Spotify tracks are mostly original-album versions where present; where the original LP is not on Spotify the 1998 'Standards' / 'Music For Lovers' / 2024 'INTEGRAL' remaster compilations of the same take were used. Existing catalog problems noticed: Bye Bye Blackbird (3KYwdG, Standards) is jazzdisco's 1958-07-15 take, not 1957-08-25; The Preacher existing entry (6HAWpN) is the Baby Grand live version although its date is the same day, fine. Genre: Soul jazz for organ trios and Verve big-band dates (Oliver Nelson/Ogerman/Schifrin) per existing Jimmy Smith entries; Contemporary jazz for 1989+ studio dates (Prime Time, Sum Serious Blues, Damn!/Angel Eyes, Dot Com Blues) following Woody'n You 1995. Spotify use: about 200 requests (track searches plus 5 album calls and 4 list pages; 4 batches lost to throttle timeouts/ QUOTA block at 08:54 UTC, later resumed).
- Added: 147 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Body and Soul | Body and Soul (Groovin’ at Smalls’ Paradise Vol. 2) | Four Classic Albums (Live at Club “Baby Grand” Vol 1 / Live at Club “Baby Grand” Vol 2 / Groovin’ at Smalls’ Paradise Vol 1 / Groovin’ at Smalls’ Paradise Vol 2) (Digitally Remastered) | 1957-11-15 | Soul jazz | `34xh2YfEQnWUIgDB1iMhwK` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| All the Things You Are | All The Things You Are - Rudy Van Gelder Edition/2005 Digital Remaster | Blue Note BLP 1556 | 1957-02-13 | Soul jazz | `6tDCc1NB8tdiakQdQMBEqW` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Summertime | Summertime | Blue Note 45-1667 | 1957-02-12 | Soul jazz | `4HRvWG7OOmqxVDCCbRTW5v` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| ’Round Midnight | 'Round Midnight | Blue Note (J) BNJ-61013 | 1957-07-04 | Soul jazz | `3RDPjy7dqnznW0dtUrFXGb` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| ’Round Midnight | 'Round Midnight | Verve V6-8804 | 1966-09-23 | Soul jazz | `0x9p7H65aV9S2g9rhiEUXR` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| I Can’t Get Started (with You) | I Can't Get Started | Blue Note 45-1682 | 1957-05-08 | Soul jazz | `4204LEZmkwdiwOZDIxI0p9` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| My Funny Valentine | My Funny Valentine - Remastered | Jimmy Smith At The Organ | 1956-06-17 | Soul jazz | `6A3o9vJyYkDpoAbvRWNoLj` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| My Funny Valentine | My Funny Valentine - Live At Smalls' Paradise, Harlem, NYC, 1957 / Remastered 1999 / Rudy Van Gelder Edition | Blue Note BLP 1585 | 1957-11-15 | Soul jazz | `4I8YCDGwGIopBbCE6uLTdZ` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| My Funny Valentine | My Funny Valentine | Fourmost | 1990-11 | Soul jazz | `0vdEDGNskvFulK3f5caeiC` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Lover Man (Oh, Where Can You Be?) | Lover Man - 2020 Digitally Remastered | Blue Note 45-1704 | 1957-11-15 | Soul jazz | `5R80FQVPxBazNID3kdfCBV` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| What Is This Thing Called Love? | What Is This Thing Called Love? | Blue Note (J) TOCJ-1612 | 1957-07-03 | Soul jazz | `2GFItmP8vN0OWlF068kdBo` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Autumn Leaves (Les Feuilles Mortes) | Autumn Leaves - Remastered | Blue Note 45-1643 | 1956-06-17 | Soul jazz | `7HLizR9vt6G5nPOuHqdsP3` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Star Dust | Star Dust - From The Album Straight Life - Remastered | INTEGRAL JIMMY SMITH 1957 - 1962 (Remastered Version) | 1961-06-22 | Soul jazz | `204JZ9shgb0XSAJPVVDSes` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Willow Weep for Me | Willow Weep For Me - Remastered | Blue Note 45-1644 | 1956-06-17 | Soul jazz | `7KOiO3jKhpf77cGOLrjBnC` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| What’s New? | What's New - Live At Small's Paradise, New York/1958/Remastered 2002 | Blue Note CDP 7 84441 2 | 1958-04-07 | Soul jazz | `6mLVHzQhwy839yUr0Qeuf6` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| What’s New? | What's New - 2018 Digitally Remastered | Crazy! Baby | 1960-01-04 | Soul jazz | `5pT0CNj9t28iIDHH6jSxW8` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Honeysuckle Rose | Honeysuckle Rose | Blue Note 45-1852 | 1962-01-23 | Soul jazz | `2BuA2qnP4unSe4yshT517k` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Sweet Georgia Brown | Sweet Georgia Brown - 2020 Digitally Remastered | Blue Note BLP 1528 | 1956-08-04 | Soul jazz | `4aD2A3xvBI8f6yxHz9mZ8y` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Caravan | Caravan - Remastered 2007 / Rudy Van Gelder Edition | Blue Note BLP 1529 | 1956-08-04 | Soul jazz | `1nM5EO48QUYyQxRAQDtPrP` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| St. Louis Blues | St. Louis Blues | Verve V/V6-8587 | 1964-04-29 | Soul jazz | `38clowRiKyq5oKoYARog4x` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| How High the Moon | How High The Moon | Blue Note 45-1667 | 1957-02-13 | Soul jazz | `0UonD6B78qujnd5PPOFrPH` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Oh, Lady Be Good! | Lady Be Good | Blue Note BLP 1512 | 1956-02-18 | Soul jazz | `2Gq68PR0H016Iw1PXl7Ffc` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Embraceable You | Embraceable You | Open House | 1960-03-22 | Soul jazz | `3B3TfKaTzeZFjquAPS1gQL` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Tenderly | Tenderly | Blue Note 45-1637 | 1956-02-18 | Soul jazz | `0U75Uq1FS16r1QXUUOmjr0` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Tenderly | Tenderly | Angel Eyes | 1995-01 | Contemporary jazz | `6mHqkTW5Ml2QHAKIg1vD71` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| The Way You Look Tonight | The Way You Look Tonight | A New Sound - A New Star, Vol. 1 | 1956-02-18 | Soul jazz | `0NnNwJxIbi37z87URzajBw` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| These Foolish Things | These Foolish Things - 20 Bit Mastering; 1998 Digital Remaster | Softly As A Summer Breeze | 1958-02-26 | Soul jazz | `5yih6kBPAUIyKuN3M9doR2` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Ain’t Misbehavin’ | Ain't Misbehavin' | Blue Note BLP 4100 | 1962-01-23 | Soul jazz | `6e82Fe7OJzDEDWZMhaXUjE` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Laura | Laura | Cherokee | 1957-07-03 | Soul jazz | `2V46Wou6bU9T0ZNaVkeGmj` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Laura | Laura (Groovin’ at Smalls’ Paradise Vol. 1) | Blue Note BLP 1585 | 1957-11-15 | Soul jazz | `3nGebVAkJHLY5Dqd9ZXbNz` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Cherokee (Indian Love Song) | Cherokee | Cherokee | 1957-07-03 | Soul jazz | `6W4pMnQei6fOhTr7mpOYGu` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Night in Tunisia | A Night In Tunisia - Live At Small's Paradise, New York/1958/Remastered 2002 | Blue Note LT-1054 | 1958-04-07 | Soul jazz | `5dWO2emEBWvtd7jn5zFl1k` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Night in Tunisia | A Night in Tunisia - 2018 Digitally Remastered | Blue Note BLP 4030 | 1960-01-04 | Soul jazz | `5niLJqhNmc6aWuT3HicIwb` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Indiana (Back Home Again in Indiana) | Indiana - 2020 Digitally Remastered | Blue Note BLP 1586 | 1957-11-15 | Soul jazz | `59vJDPlz6vctdJM1A2Uk14` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| I Cover the Waterfront | I Cover The Waterfront - Remastered | Blue Note 45-1652 | 1956-06-18 | Soul jazz | `1jEviKxATZqth8DzDqYYqY` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Come Rain or Come Shine | Come Rain Or Come Shine | Bucket | 1963-02-01 | Soul jazz | `5aUXE5d1armR4uc4EBnt6q` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| But Not for Me | But Not For Me | Blue Note BLP 1512 | 1956-02-18 | Soul jazz | `1yEbrC8CLdiKHyZzkssfz3` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| On the Sunny Side of the Street | On The Sunny Side Of The Street - Edit | Blue Note (J) TOCJ-1612 | 1957-07-03 | Soul jazz | `4UmnljG7NRSOytREhJuxR1` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Love Is Here to Stay | Our Love Is Here To Stay | Blue Note (J) TOCJ-1615 | 1957-11-20 | Soul jazz | `2OUh1ZKbkTo4BCxHEKEBwr` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| It Could Happen to You | It Could Happen To You - 20 Bit Mastering; 1998 Digital Remaster | Blue Note BLP 4200 | 1958-02-26 | Soul jazz | `0jQIUWSmU8Easueyl7rcvC` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| The Nearness of You | The Nearness Of You | Blue Note BLP 1563 | 1957-05-08 | Soul jazz | `0TQOMgbYEtXqIVEQbUXnZb` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Angel Eyes | Angel Eyes | Angel Eyes | 1995-01 | Contemporary jazz | `3cKRh5zRVQXvUYuouHWTkJ` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Lover Come Back to Me | Lover Come Back To Me - Remastered | Blue Note BLP 1525 | 1956-06-18 | Soul jazz | `4QR7BCBJYLDpSMvu7IrBKy` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Darn That Dream | Darn That Dream | Jimmy Smith Trio + LD | 1957-07-04 | Soul jazz | `1wsdoCLMlFmb3m6B3McHw2` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| September Song | September Song - Remastered | Standards | 1958-07-15 | Soul jazz | `2eoZF2iMQAUjcKTLcWEj6R` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Someone to Watch Over Me | Someone To Watch Over Me - 20 Bit Mastering; 1998 Digital Remaster | Softly As A Summer Breeze | 1958-02-26 | Soul jazz | `3WjYAirgrENWHbhf3e8gox` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| I’ve Found a New Baby | I've Found a New Baby | Blue Note BLP 4100 | 1962-01-23 | Soul jazz | `7H3o9T0z2hHDowdVPJDuOr` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| I Didn’t Know What Time It Was | I Didn't Know What Time It Was | Standards | 1959-05-24 | Soul jazz | `3KRUkmQakRvF83xPd72NT7` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Memories of You | Memories Of You - Remastered | Blue Note CDP 7243 8 21282 2 9 | 1959-05-24 | Soul jazz | `1eh6BYSYCSletYGAHDzRtC` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Just Friends | Just Friends (Jimmy Smith's House Party) | Blue Note BLP 4002 | 1957-08-25 | Soul jazz | `5miMZmlzXZlECQSoAAA4yK` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Just Friends | Just Friends - 2020 Digitally Remastered | Blue Note 45-1704 | 1957-11-15 | Soul jazz | `2Mfo6mU0cQiUihGOe6oTtf` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| My Romance | マイ・ロマンス | ザ・マスターII | 1993-12 | Soul jazz | `6zsMRYYrbo1Lldubi2K3wu` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Things Ain’t What They Used to Be | Things Ain't What They Used to Be | Cherokee | 1957-07-03 | Soul jazz | `74snvns3kynKJmUu21rHMP` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Things Ain’t What They Used to Be | Things Ain't What They Used To Be | Fourmost | 1990-11 | Soul jazz | `5bWL8DiGXcVNl5Iy95Pj4i` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Blue Moon | Blue Moon - Remastered | Blue Note 45-1685 | 1957-02-13 | Soul jazz | `4OBvbpsRMS9nQGSPOv4wKr` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| My One and Only Love | My One And Only Love | Blue Note BST 84296 | 1960-03-22 | Soul jazz | `6m4Ih2baQH4ImOJE2HJEvf` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| ’S Wonderful! | 'S Wonderful | Blue Note (J) BNJ-50101 | 1957-08-25 | Soul jazz | `1MzHxnQqToRdIr6Ak3R5Vc` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| The Very Thought of You | The Very Thought Of You | Blue Note 45-1683 | 1957-05-08 | Soul jazz | `4cPSKKyE88llxtwWzyggi5` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Mack the Knife | Mack the Knife - 2018 Digitally Remastered | Blue Note 45-1766 | 1960-01-04 | Soul jazz | `38OYRGycxgr9c0pu0g3QD9` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Billie’s Bounce | Billie's Bounce | Blue Note BLP 1552 | 1957-02-12 | Soul jazz | `0EBSpChJMesmnUqeeGUFei` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| It Might As Well Be Spring | It Might As Well Be Spring - Remastered | Blue Note CDP 7243 8 21282 2 9 | 1959-05-24 | Soul jazz | `2LJKSs6PrpnU6ZVjpJG5ya` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Autumn in New York | Autumn In New York | Blue Note BLP 1563 | 1957-05-08 | Soul jazz | `4Tzy6Se3Ov0t7WGiLNYA5u` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Little Girl Blue | Little Girl Blue - Remastered | Blue Note LT-1092 | 1957-08-25 | Soul jazz | `6HGHEIaTcQtxbAS4F3zEK5` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| East of the Sun (and West of the Moon) | East Of The Sun | Blue Note 45-1683 | 1957-05-08 | Soul jazz | `0bLC11DC74pS7uH2Inmh9j` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Time After Time | Time After Time - Remastered | Plain Talk | 1960-03-22 | Soul jazz | `2UqiN1ASIc7dsa98nrMsvk` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| But Beautiful | But Beautiful - Remastered | Standards | 1959-05-24 | Soul jazz | `5T5Hee9P8GRblzanrBGs8P` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Days of Wine and Roses | Days Of Wine And Roses | Angel Eyes | 1995-01 | Contemporary jazz | `723GAQuHOgdUgw0MzekIGZ` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Moonlight in Vermont | Moonlight in Vermont | A New Sound - A New Star, Vol. 2 | 1956-03-27 | Soul jazz | `2rmniN4wATw1zJCqpEC9B4` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Gone with the Wind | Gone With The Wind | Blue Note CDP 7243 8 57191 2 7 | 1956-03-27 | Soul jazz | `4fzSwiPOSZW4KzBjzuUqgP` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| C Jam Blues | C Jam Blues | Verve V/V6-8641 | 1965-12-17 | Soul jazz | `0xBOsBjtlubanGtJNrnhNj` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| C Jam Blues | C Jam Blues | Prime Time | 1989-08 | Contemporary jazz | `6G34up5nTVkhxXPMVjxtjS` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| I Let a Song Go Out of My Heart | I Let A Song Go Out Of My Heart | A Date With Jimmy Smith (Volume Two) | 1957-02-11 | Soul jazz | `5Yuo8GSja2SYYh19os9lTF` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| It’s Only a Paper Moon | It's Only A Paper Moon - Live At Smalls' Paradise, Harlem, NYC, 1957 / Remastered 1999 / Rudy Van Gelder Edition | Blue Note 7243 4 99777 2 3 | 1957-11-15 | Soul jazz | `6mkAD2A86okuJnkJEfQLL4` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Mood Indigo | Mood Indigo - Remastered | Standards | 1959-05-24 | Soul jazz | `5iEro4D8rKq75OPbiYsEDD` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Mood Indigo | Mood Indigo (Live) | Fourmost Return | 1990-11 | Soul jazz | `2B9GYjR07PWBpQislyVlPD` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Mood Indigo | Mood Indigo | Dot Com Blues | 2000 | Contemporary jazz | `7eKLiQEO9ANLs3S1NlyI5j` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| I Can’t Give You Anything but Love | I Can't Give You Anything But Love - Remastered | Blue Note 45-1652 | 1956-06-18 | Soul jazz | `5eFDg1lHQh65tVBmzM3zYA` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Somebody Loves Me | Somebody Loves Me - Remastered | Blue Note BLP 1556 | 1957-02-12 | Soul jazz | `7wmSCm9sqanU8sQ79DG8dF` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Somebody Loves Me | Somebody Loves Me | Blue Note (J) TOCJ-1612 | 1957-05-08 | Soul jazz | `4FfMKuZ1S7YJ2G2W4yhYwx` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| I’m Getting Sentimental Over You | I'm Getting Sentimental Over You | Blue Note 45-1668 | 1957-02-12 | Soul jazz | `4YZmIcgsvLNOpCoJGfHFxH` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Imagination | Imagination - 2020 Digitally Remastered | Blue Note BLP 1586 | 1957-11-15 | Soul jazz | `6SBNq3PA39SrHvyBGxym9Q` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| If I Should Lose You | If I Should Lose You | Blue Note CDP 7 84030 2 | 1960-01-04 | Soul jazz | `3QRdUFbHnf3GWsFqWkRPPq` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Basin Street Blues | Basin Street Blues | Verve VK-10330 | 1964-04-29 | Soul jazz | `3gdL0brNfzd8C3YEJ4zwSs` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Sweet Sue, Just You | Sweet Sue, Just You | Straight Life | 1961-06-22 | Soul jazz | `5jdqJX8I09BRX60DUGVrFD` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| I’m in the Mood for Love | I'm In The Mood For Love | Cherokee | 1957-07-03 | Soul jazz | `7fxoEMuWWK8l4G3sPBYCZy` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Since I Fell for You | Since I Fell For You - Rudy Van Gelder/24-Bit Remastering/2003 | Blue Note 45-1769 | 1958-07-15 | Soul jazz | `4jDM9lr7jwinQZft5WTJxJ` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Blue Lou | Blue Lou | Lonesome Road | 1957-11-20 | Soul jazz | `74HhPOrr6JJl8g6B7Hy2Dg` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Jitterbug Waltz | The Jitterbug Waltz | Blue Note 45-1686 | 1957-05-08 | Soul jazz | `59v1elViEGBhlptwOZ6uSF` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Makin’ Whoopee | Makin' Whoopee - 2018 Digitally Remastered | Blue Note 45-1765 | 1960-01-04 | Soul jazz | `58lpRcK9il6dh1qiADsbFq` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Rosetta | Rosetta - 2020 Digitally Remastered | Blue Note BLP 1528 | 1956-08-04 | Soul jazz | `3QloKxuvkp0vogbdU0xiBG` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Where or When | Where or When - 2020 Digitally Remastered | Live at Club “Baby Grand” Vol. 1 | 1956-08-04 | Soul jazz | `1SOQLpwNypUrVY8TfKmm14` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Confirmation | Confirmation - Remastered 1998 / Rudy Van Gelder Edition | Blue Note LT-992 | 1958-02-25 | Soul jazz | `6rIA9yLKyEDrsKOdoT5G82` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Just Squeeze Me (But Don’t Tease Me) | Just Squeeze Me (But Please Don't Tease Me) | Blue Note BLP 4235 | 1963-02-01 | Soul jazz | `7h4C465kXVoLrkd74jcTdo` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| St. James Infirmary | St. James Infirmary | Walk On The Wild Side: Best Of The Verve Years | 1965-01-19 | Soul jazz | `5dg4OFRoTsQKT6HrRzgbuO` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Old Devil Moon | Old Devil Moon | Blue Note BLP 1563 | 1957-05-08 | Soul jazz | `5tMdyqZsEcohNbNq1QMCdN` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Margie | Margie | Lonesome Road | 1957-11-20 | Soul jazz | `31hUV4OvBY9LUjfsGI3NWF` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Scrapple from the Apple | Scrapple From The Apple | Damn! | 1995-01 | Contemporary jazz | `6bAxW4H4rnXR0mBO0Omeih` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| It’s All Right with Me | It's All Right With Me - Remastered 2007 / Rudy Van Gelder Edition | Blue Note BLP 1529 | 1956-08-04 | Soul jazz | `2ANRJKQtBxorOkj9UgykWB` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| When the Saints Go Marching In | When the Saints Go Marching In | Prayer Meetin' | 1963-02-08 | Soul jazz | `3k7Mmq3kZx4d4N3PukUL17` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| There’s a Small Hotel | There's A Small Hotel | Blue Note BLP 1551 | 1957-02-12 | Soul jazz | `28cH3moE3grdkmunJRNuEO` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Li’l Darlin’ | L'il Darlin' | Angel Eyes | 1995-01 | Contemporary jazz | `1ogqlExgsdaBP6q4ZlWtHs` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Deep Purple | Deep Purple | A New Sound - A New Star, Vol. 2 | 1956-03-27 | Soul jazz | `3BScdfgjI892tkawFCptSW` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| The Christmas Song | The Christmas Song | Christmas Cookin' | 1964-09-29 | Soul jazz | `01Xpn7kMfMWpWG9oEUVmyp` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Soft Winds | Soft Winds | Jimmy Smith Trio + LD | 1957-07-04 | Soul jazz | `6ctSkbxS44qUqOmAtm2Tvy` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| A Child Is Born | チャイルド・イズ・ボーン | ザ・マスターII | 1993-12 | Soul jazz | `4GAvuJmqkLTkLJ8aj14CsZ` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Midnight Sun | Midnight Sun | Blue Note 45-1636 | 1956-02-18 | Soul jazz | `3Wk3Jbp71GkpiJ4vDyjMUD` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Walkin’ | Walkin' - Live At Smalls' Paradise, Harlem, NYC, 1957 / Remastered 1999 / Rudy Van Gelder Edition | Blue Note 7243 4 99777 2 3 | 1957-11-15 | Soul jazz | `6A6S6PcPFcG3VWvJ2JxsKl` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| When Lights Are Low | When Lights Are Low | Blue Note CDP 7 84030 2 | 1960-01-04 | Soul jazz | `74OYt6UJJAGbEPalQc9KpM` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| I Want a Little Girl | I Want A Little Girl | Lonesome Road | 1957-11-20 | Soul jazz | `6yCIP0zdrO6v8aBLkISGAc` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| I’m Just a Lucky So and So | I'm Just A Lucky So And So | Blue Note LT-1092 | 1958-07-15 | Soul jazz | `3y40xvLhbP1KfUfmRv9yqy` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Street of Dreams | Street Of Dreams | Jimmy Smith Trio + LD | 1957-07-04 | Soul jazz | `1cQwO8Rm9QZUlO1p2CGai9` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Why Was I Born | Why Was I Born? - Remastered 2007/Rudy Van Gelder Edition | Blue Note BLP 4078 | 1960-04-25 | Soul jazz | `0qYi5rEWWSI0TTs545L2cK` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| You’ve Changed | You've Changed | Sum Serious Blues | 1993-01 | Contemporary jazz | `4ePa8oJyU5jcbRhjLkoYFy` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Dark Eyes | Dark Eyes - Live At Small's Paradise, New York/1958/Remastered 2002 | Cool Blues | 1958-04-07 | Soul jazz | `7LcpW0Dhn3YWMl7cAc1TBE` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| White Christmas | White Christmas | Christmas Cookin' | 1964-09-29 | Soul jazz | `3lWUiy98rt8djwvyDKetm6` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Trouble in Mind | Trouble In Mind | Blue Note 7243 5 24550 2 7 | 1963-02-01 | Soul jazz | `5vtwomP8OwwkDgHg2wpxMg` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Trouble in Mind | Trouble In Mind | Verve V/V6-8544 | 1963-03-15 | Soul jazz | `5DrJ9WnLFapJurhY3u3X5L` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Santa Claus Is Coming to Town | Santa Claus Is Coming To Town | Christmas Cookin' | 1964-04-20 | Soul jazz | `5IKDGRnRfzxi0GZoDCHjzP` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Silent Night, Holy Night | Silent Night | Christmas Cookin' | 1964-09-29 | Soul jazz | `4PorrquGVd7Ku1soqq4BZ4` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Main Stem | Main Stem | Fourmost | 1990-11 | Soul jazz | `2OZch7nlhjv804j9eGin7f` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Day In, Day Out | Day In - Day Out | Blue Note (J) BNJ-50101 | 1963-01-31 | Soul jazz | `5o6aKdIGoLTdg3ioMd00AX` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Everybody Loves My Baby | Everybody Loves My Baby | Blue Note 45-1851 | 1962-01-23 | Soul jazz | `6CdVU62HGeHk091Vx3ucRK` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Sister Sadie | Sister Sadie | Damn! | 1995-01 | Contemporary jazz | `2n6dVpZyMZYL0J9pZLR2BH` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| You Better Go Now | You Better Go Now | Angel Eyes | 1995-01 | Contemporary jazz | `10Mgxhp9TwA9wysYqKsWnI` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Lonesome Road | Lonesome Road | Lonesome Road | 1957-11-20 | Soul jazz | `3sa0kk9GLXcq4IPzOURMfn` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Penthouse Serenade | Penthouse Serenade | Blue Note 45-1682 | 1957-05-08 | Soul jazz | `4yhJs0Zn7JhRG1TAb95BZF` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| The Preacher | The Preacher | Blue Note 45-1636 | 1956-02-18 | Soul jazz | `13YKzwXBbowC4lGED8CIxO` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| The Preacher | The Preacher | Verve V/V6-8544 | 1963-03-20 | Soul jazz | `27AyaDrq4gYlSoqmtxhLss` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Blueberry Hill | Blueberry Hill | Verve VK-10298 | 1963-03-15 | Soul jazz | `27goylufH61gvXSwDGqeXm` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Watermelon Man | Watermelon Man | Damn! | 1995-01 | Contemporary jazz | `1QDtu7hJ5WiV668Nddwv9A` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Cherry | Cherry | Blue Note BLP 4255 | 1963-01-31 | Soul jazz | `0OOtVlO4AWXtS9Vj7oV1fH` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Ruby | Ruby - Remastered | Blue Note LT-1092 | 1958-07-15 | Soul jazz | `0BTaSqZYqhjHtEUc7XpP1E` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Ruby | Ruby | Verve V/V6-8552 | 1963-07-25 | Soul jazz | `6K7w1Zmg5RzIwvPhvCqGnE` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Night Train | Night Train | Verve V/V6-8678 | 1966-09-23 | Soul jazz | `7aX1iYsj0PzsnAmNNDREY8` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Ain’t She Sweet | Ain't She Sweet | Fourmost Return | 1990-11 | Soul jazz | `211OPLS3DWlWolG2fDBefg` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Meditation | Meditation | Hobo Flats | 1963-03-15 | Soul jazz | `33fBrntLFCfYS9h14FcqY4` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Organ Grinder’s Swing | Organ Grinder's Swing | Fourmost Return | 1990-11 | Soul jazz | `4Ew4dgoXOOSR8IyRyuVe1m` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| After Hours | After Hours - Live At Smalls' Paradise, Harlem, NYC, 1957 / Remastered 1999 / Rudy Van Gelder Edition | Blue Note 45-1703 | 1957-11-15 | Soul jazz | `1zCsqCHvdc1uLFNO10Onsz` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| After Hours | After Hours - Live | Verve V6-8806 | 1972-02-08 | Soul jazz | `3lDlxgT3eygZ4pDrtcxSkB` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Johnny Come Lately | Johnny Come Lately | Verve V/V6-8641 | 1965-12-17 | Soul jazz | `2fY7qHlwkNzWwHGL2nRv4M` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Stolen Moments | Stolen Moments | Verve 314 527 632-2 | 1995-01 | Contemporary jazz | `6WyolulovaedELlAyilEla` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| I’ll Close My Eyes | I'll Close My Eyes | Verve VK-10363 | 1965-06 | Soul jazz | `3A1CDORhTXXXbYjHx7zk2W` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| I’m an Old Cowhand (From the Rio Grande) | I'm An Old Cowhand (From The Rio Grande) | Verve V/V6-8474 | 1962-03-26 | Soul jazz | `1x1uEhlVq0N0OXYeEZTFFY` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Stormy Monday Blues | ストーミー・マンディ | ザ・マスターII | 1993-12 | Soul jazz | `4EZ8fpN6J6cKaXGDivaoBh` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| What a Wonderful World (1967; Bob Thiele | What A Wonderful World | Angel Eyes | 1995-01 | Contemporary jazz | `1F05ZLlN8aByFjN6GHMmH1` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| What Kind of Fool Am I? | What Kind Of Fool Am I | Blue Note BLP 4255 | 1963-01-31 | Soul jazz | `2LnyXFRBmudK9BBytSQBtv` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |
| Wives and Lovers (Hey Little Girl) | Wives And Lovers | Verve V/V6-8583 | 1964-01-27 | Soul jazz | `6f82MzRmx4TJB59DkzVaBC` | [1](https://www.jazzdisco.org/jimmy-smith/discography/) |

Left out:

- Indiana (1956-08-04): Baby Grand Indiana not found on Spotify; the 15:38 hits are the 1957 Smalls Paradise version
- Joy Spring (1956-08-04): no Spotify match found (searched)
- My Old Flame (1956-08-04): no Spotify match found (searched)
- A Night In Tunisia (1956-08-04): no Spotify match found (searched)
- Red Sails In The Sunset (1956-08-04): no Spotify match found (searched)
- Someone To Watch Over Me (1956-08-04): no Spotify match found (searched)
- The Nearness Of You (1956-08-04): no Spotify match found (searched)
- This Can't Be Love (1956-08-04): no Spotify match found (searched)
- Star Eyes (1957-07-04): not found on Spotify (only 1957 'Trio + LD' tracks for other tunes)
- Blue Room (1957-08-25): no Spotify match
- Cherokee (1957-08-25): Only Cherokee takes on Spotify are 1957-02-13 (existing) and 1957-07-03 (added); the 08-25 take (Confirmation LT-992) not found
- What Is This Thing Called Love (1957-08-25): the Spotify match is the 1957-07-03 take (7:03); 08-25 take not found
- Taking A Chance On Love (1957-11-20): no Spotify match
- Red Sails In The Sunset (1958-04-07): no Spotify match
- Yesterdays (1958-04-07): no Spotify match
- Bye Bye Blackbird (1958-07-15): duplicate of existing: Spotify track 3KYwdGthloszHBNahKVMB5 (Standards, 'Instrumental' 6:11) is already in the catalog, dated 1957-08-25, but jazzdisco.org gives 1958-07-15 for this take; existing date looks wrong
- Lonesome Road (1960-06-13): no confirmed match: Spotify has the 1957 Lonesome Road and the Prayer Meetin' track (8:52); not verified as the 1960 session
- Ol' Man River (1962-03-28): duplicate of existing (ol-man-river--jimmy-smith-1962, same session)
- Trust In Me (1963-02-07): no Spotify match
- Jingle Bells (1964-04-20): duplicate of existing (same session)
- Winter Wonderland (1964-04-20): no Spotify match
- Gloomy Sunday (1965-01-19): no Spotify match
- More (1965-05-28): no Spotify match
- Organ Grinder's Swing (1965-05-28): Paris live 1965-05-28: Spotify has only 2:07 'Organ Grinder Swing - Live' singles of uncertain origin; not accepted
- Satin Doll (Part 1) (1965-05-28): Salle Pleyel Satin Doll is split into Part 1 / Part 2; catalog already has Satin Doll from 1965-06-15; not searched
- Satin Doll (1965-06): duplicate of existing (1965-06-15)
- Mack The Knife (1965-11): Hamburg live 1965-11 (Metro M-607): only the 1960 studio versions found on Spotify
- Night In Tunisia (1965-11): Hamburg live 1965-11: only 1958/1960 versions found on Spotify
- Baby, It's Cold Outside (1966-09-28): duplicate of existing (same session)
- Autumn Leaves (1968): Atlanta, Paschal's La Carousel 1968 (year only): no matching Spotify track found (only 1956 Autumn Leaves versions)
- The Masquerade Is Over (1968): Atlanta 1968 live (year only): no Jimmy Smith track found on Spotify
- Tuxedo Junction (1968): Atlanta 1968 live (year only): no Jimmy Smith track found on Spotify
- Days Of Wine And Roses (1968-11-20): only Spotify match is the 1995 'Angel Eyes' take (6:51); 1968 Verve take not found
- Satin Doll (1968-11-20): misattributed date in my parse; Satin Doll 1968 is the Atlanta live trio set (year only, 1968); existing catalog Satin Doll is 1965; not searched
- Sunny (1968-11-20): no Spotify match (Sunny / Groove Drops era sides not found)
- What Are You Doing The Rest Of Your Life (1970-08-10): no Spotify match
- Yesterday (1970-08-10): no Spotify match
- You Don't Know What Love Is (1970-08-10): no Spotify match (Jimmy Raney hits are another artist)
- A Child Is Born (1981-08-23): Keystone Korner (All The Way Live) not found on Spotify
- Autumn Leaves (1981-08-23): Keystone Korner version not found on Spotify (only 1956 take)
- Old Folks (1981-08-23): Keystone Korner version not found on Spotify (only the 1960 Open House take, already in catalog)
- A Child Is Born (1985-02-22): Town Hall 1985 with Stanley Turrentine not found on Spotify
- Laura (1990-11): Fat Tuesday's Laura not found on Spotify
- Summertime (1990-11): Fat Tuesday's Summertime not found on Spotify
- Laura (1993-12): Osaka Laura not found on Spotify
- Mack The Knife (1993-12): Osaka Mack the Knife not found on Spotify
- The Organ Grinder's Swing (1993-12): no Osaka 1993 track found; only 1965 studio versions
- The Preacher (1993-12): no Osaka 1993 The Preacher on Spotify; only 1956/1963 versions
- Woody'n You (1995-01): duplicate of existing (woody-n-you--jimmy-smith-1995)
- Other Jimmy Smith repertoire (originals, pop/soul covers, film themes, Peter and the Wolf, etc.): not in catalog
- Rejected/unissued takes in jazzdisco listing (Lover Man tk.12, I'll Remember April, etc.): rejected takes, not released

## Shirley Scott

- MusicBrainz: https://musicbrainz.org/artist/f80398eb-64c2-4abb-8572-cd8ab96f6522
- Notes: Shirley Scott (1934-2002), Philadelphia organist. Dates, personnel and locations come from the jazzdisco.org Shirley Scott session discography (Prestige/Moodsville/Impulse!/Atlantic/Candid sessions with exact dates). Spotify matches by title, album, and length against the Prestige/Impulse! originals; compilation tracks are used only where the original album track was not found (flagged in the notes). Genre: organ-trio and funky combo sessions are Soul jazz; the 1960 Latin Jazz Quintet date is Latin jazz; the 1991-92 Candid sessions (piano trio and an acoustic quintet) are Mainstream jazz. Joint Scott/Davis records are filed under Davis (the leader on the original release) and appear only in eddie-lockjaw-davis.json; Scott/Turrentine Prestige albums (Hip Twist, Soul Is Willing, Soul Shoutin', Blue Flames) are credited to Scott as on the records. Searches stopped being an obstacle once Spotify's quota block (about 08:54 UTC on 2026-11-25, retry-after about 4.6 h) expired; all queued candidates were searched. Out Of This World (1961-06-02) uses the Hip Soul track (the session's LP is Soul Shoutin'/Hip Soul). Gaps: Scott's sideman dates (see rejected), Mucho Mucho Lady Is A Tramp/Walkin' (inconsistent lengths on Spotify), and tracks never issued on Spotify.
- Added: 93 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| All the Things You Are | All The Things You Are | Candid CCD79705 Skylark, 1995 | 1991-11 | Mainstream jazz | `52PAw82fIHNIhV2Pn4ipkz` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Summertime | Summertime | Prestige 45-147 / PRLP 7195 Shirley's Sounds, 1959-61 | 1958-05-27 | Soul jazz | `0d6jPmhbGdcdn8cihNflgD` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| ’Round Midnight | 'Round Midnight | Candid CCD79525 Blues Everywhere, 1992 | 1991-11-22 | Mainstream jazz | `7kP0T7GWZZL9JH1Hoadgsj` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Lover Man (Oh, Where Can You Be?) | Lover Man ( Oh Where Can You Be? ) | Moodsville MVLP 5 The Shirley Scott Trio, 1960 | 1960-04-08 | Soul jazz | `5WvRajYKumlsbt18QLcvsW` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Autumn Leaves (Les Feuilles Mortes) | Autumn Leaves - Remastered 1993 | Prestige PR 7424 Workin', 1967 | 1960-04-08 | Soul jazz | `6dyWddLfdOM9XVjB6em12q` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Autumn Leaves (Les Feuilles Mortes) | Autumn Leaves | Candid CCD79525 Blues Everywhere, 1992 | 1991-11-22 | Mainstream jazz | `5Zyn8ZihTs82iYHvPCTWSs` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Caravan | Caravan | Prestige PRLP 7163 Scottie Plays the Duke, 1959 | 1959-04-24 | Soul jazz | `18IkKzH4vxqVbg4EXSbf6p` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| In a Sentimental Mood | In a Sentimental Mood | Prestige PRLP 7163 Scottie Plays the Duke, 1959 | 1959-04-24 | Soul jazz | `3mueBSpBDiL00VLUAEkLLz` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Embraceable You | Embraceable You | Candid CCD79525 Blues Everywhere, 1992 | 1991-11-22 | Mainstream jazz | `3Jgooir9K6G54tSHiwu9FW` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| On Green Dolphin Street | On Green Dolphine Street | Prestige 45-437 / PR 7392 Soul Sister!, 1960 | 1960-06-23 | Soul jazz | `0YLQFiPF3n0k0ikOh0Vz5u` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Ain’t Misbehavin’ | Ain't Misbehavin' | Impulse! A-9119 Roll 'Em, 1966 | 1966-04-15 | Soul jazz | `3wecyzXuDVc03k9r4C9R8q` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Laura | Laura | Moodsville MVLP 19 Like Cozy, 1961 | 1960-09-27 | Soul jazz | `6nntEJljukYRYMRGez9BH3` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Sweet Lorraine | Sweet Lorraine | Moodsville MVLP 5 The Shirley Scott Trio, 1960 | 1958-10-23 | Soul jazz | `1z2egeGJXNsC5BeVOT6u5k` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Cherokee (Indian Love Song) | Cherokee | Prestige PRLP 7143 Great Scott!, 1958 | 1958-05-27 | Soul jazz | `4025w5GMKTVuoXF8o2iKir` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Indiana (Back Home Again in Indiana) | Indiana | Prestige 45-156 / PRLP 7195 Shirley's Sounds, 1959-61 | 1958-05-27 | Soul jazz | `3JhOpMml0M7YekGW6q6fK8` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| There Will Never Be Another You | There Will Never Be Another You | Prestige PRLP 7195 Shirley's Sounds, 1961 | 1958-05-27 | Soul jazz | `2GMit6731fi5VQoCCAl6U8` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Satin Doll | Satin Doll | Prestige 45-292 / PRLP 7283 Satin Doll, 1961 | 1961-03-07 | Soul jazz | `7KNbEZk2N3N80nzb8cHJkd` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Prelude to a Kiss | Prelude to a Kiss | Prestige 45-154 / PRLP 7163 Scottie Plays the Duke, 1959 | 1959-04-24 | Soul jazz | `30KF2wS54doteNkt96kLTF` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| I Should Care | I Should Care | Moodsville MVLP 5 The Shirley Scott Trio, 1960 | 1958-10-23 | Soul jazz | `7ptvJ4vyEdzpBjUhmkqZju` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Stompin’ at the Savoy | Stompin' At The Savoy - Remastered 1993 | Prestige Travelin' Light / Workin', 1961-67 | 1961-03-24 | Soul jazz | `2jTiTGfPuowY99siJgTZ6G` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Stompin’ at the Savoy | Stompin' At The Savoy | Impulse! A-9119 Roll 'Em, 1966 | 1966-04-19 | Soul jazz | `33vLbHWmol7QY2X6K5VnJ9` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| How Deep Is the Ocean? | How Deep Is the Ocean | Prestige PRLP 7155 Scottie, 1959 | 1958-10-23 | Soul jazz | `1qcCetkRjekhM8iynRlwke` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Perdido | Perdido | Prestige PRLP 7283 Satin Doll, 1961 | 1961-03-07 | Soul jazz | `6pGpSvOY281knjIqDal059` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| It Could Happen to You | It Could Happen To You | Prestige PRLP 7195 Shirley's Sounds, 1961 | 1958-05-27 | Soul jazz | `4NmRCKoNxErQKn2dAGhRUQ` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| I Got It Bad (and That Ain’t Good) | I've Got It Bad | Prestige PRLP 7163 Scottie Plays the Duke, 1959 | 1959-04-24 | Soul jazz | `0djXfhoHiKvEvdXtTbnMU0` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Skylark | Skylark | Candid CCD79705 Skylark, 1995 | 1991-11 | Mainstream jazz | `1hOCMtRLRcGRfHU3uWwgoA` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| More Than You Know | More Than You Know | Muse MCD 5434 Skylark, 1991 | 1991-07-07 | Mainstream jazz | `1QoXcdR15WUdfHGlQLxGCi` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| I Didn’t Know What Time It Was | I Didn't Know What Time It Was | Moodsville MVLP 5 / MVLP 35, 1960 | 1960-04-08 | Soul jazz | `6yRYiA72HBO4XeAwdVUKZt` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| It Don’t Mean a Thing (If It Ain’t Got That Swing) | It Don’t Mean a Thing If It Don't Swing | Prestige PRLP 7283 Satin Doll, 1961 | 1961-03-07 | Soul jazz | `4rboPRhObXtQLzTRnwYMR9` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Alone Together | Alone Together | Candid CCD79705 Skylark, 1995 | 1991-11 | Mainstream jazz | `0L06EU0edy5vcFiyhYQNvb` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| My Romance | My Romance | Prestige 45-408 / PRLP 7262 Happy Talk, 1963 | 1962-12-05 | Soul jazz | `23e8AQ6UcuX3iIGaJLLyh7` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Things Ain’t What They Used to Be | Things Ain't What They Used to Be | Prestige PRLP 7283 Satin Doll, 1961 | 1961-03-07 | Soul jazz | `0Jf98JPGX42b4Ni8DdpwwB` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Things Ain’t What They Used to Be | Things Ain't What They Used To Be | Impulse! A-9119 Roll 'Em, 1966 | 1966-04-15 | Soul jazz | `7bNFF6Dy5LGprxhlawzxjf` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| The Very Thought of You | The Very Thought of You - Remastered | Prestige PRLP 7226 Hip Twist, 1962 | 1961-11-17 | Soul jazz | `7BtHWvKbulYJzpNMQa6MQX` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Goodbye | Goodbye | Prestige 45-118 / PRLP 7143 Great Scott!, 1958 | 1958-05-27 | Soul jazz | `0xH02iQjO2eKrAPUll2m1V` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Little Girl Blue | Little Girl Blue | Moodsville MVLP 19 Like Cozy, 1961 | 1960-09-27 | Soul jazz | `66iuEun7jkoytR5s8pcoz5` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Bye Bye Blackbird | Bye Bye Blackbird | Prestige PRLP 7195 Shirley's Sounds, 1961 | 1960-04-08 | Soul jazz | `5yo2ADRxlBYVlpXHmlfTja` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Days of Wine and Roses | Days Of Wine And Roses | Impulse! A-9109 On a Clear Day, 1966 | 1966-01-06 | Soul jazz | `3L2QJadbagKbjT4Bc4E0Rv` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Solitude | Solitude | Prestige PRLP 7283 Satin Doll, 1961 | 1961-03-07 | Soul jazz | `6HD8KjWFUi9drB5XIfGCSC` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| I Get a Kick Out of You | I Get A Kick Out of You | Prestige PRLP 7182 Mucho, Mucho, 1960 | 1960-07-08 | Latin jazz | `3x5T0EQubigV131XGrqGn7` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Flamingo | Flamingo | Prestige PR 7338 Blue Flames, 1964 | 1964-03-31 | Soul jazz | `1JmlYfv1i7fJYeizo6XZkI` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| C Jam Blues | C Jam Blues | Prestige PRLP 7163 Scottie Plays the Duke, 1959 | 1959-04-24 | Soul jazz | `2PSHB4PECYEcKPIJ8FoAl1` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Sometimes I’m Happy | Sometimes I'm Happy | Impulse! A-9119 Roll 'Em, 1966 | 1966-04-19 | Soul jazz | `1hPPMhLLnHrMUiTLo5lpMe` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Gee Baby, Ain’t I Good to You | Gee, Baby, Ain't I Good To You | Moodsville MVLP 5 The Shirley Scott Trio, 1960 | 1958-10-23 | Soul jazz | `3eCU5OguOtxSd3N1NUc0fN` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Gee Baby, Ain’t I Good to You | Gee Baby Ain't I Good to You | Prestige 45-179 / PRLP 7173 Soul Searching, 1960 | 1959-12-04 | Soul jazz | `6Nta7CYrrYlQ1wveiTXRec` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Time on My Hands | Time on My Hands | Prestige 45-145 / PRLP 7155 Scottie, 1959 | 1958-10-23 | Soul jazz | `7gtkmmXuB4rcSMcKQMYQnO` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Mood Indigo | Mood Indigo | Prestige PRLP 7283 Satin Doll, 1961 | 1961-03-07 | Soul jazz | `3YWXSaBfoZGG4LWC0m79nl` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Baby Won’t You Please Come Home | Baby Won't You Please Come Home | Prestige 45-156 / PRLP 7195 Shirley's Sounds, 1959-61 | 1958-05-27 | Soul jazz | `6ps9DCycBV1XOTW75BR8VS` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Where or When | Where or When | Prestige 45-408 / PRLP 7262 Happy Talk, 1963 | 1962-12-05 | Soul jazz | `0osTCxAn8HX6YnbldY7w2L` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| In the Still of the Night | In the Still of the Night | Prestige PR 7312 Soul Shoutin', 1963 | 1963-10-15 | Soul jazz | `3YCyoWjODWCtNLxbRSSjyG` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| I Hear a Rhapsody | I Hear a Rhapsody | Prestige PRLP 7262 Happy Talk, 1963 | 1962-12-05 | Soul jazz | `7MNu4kchNnrqMYEGEEW9TG` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Spring Is Here | Spring Is Here | Moodsville MVLP 5 The Shirley Scott Trio, 1960 | 1960-04-08 | Soul jazz | `3luY6FCR5eNfuQPdTAh1g5` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Just Squeeze Me (But Don’t Tease Me) | Just Squeeze Me | Prestige 45-149 / PRLP 7163 Scottie Plays the Duke, 1959 | 1959-04-24 | Soul jazz | `1uITac4bIcqTOxCDKopjkk` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| We’ll Be Together Again | We'll Be Together Again | Impulse! A-9141 Girl Talk, 1967 | 1967-01-13 | Soul jazz | `23PDpI6IkJUAjZvgPDIPh5` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| My Heart Stood Still | My Heart Stood Still | Moodsville MVLP 19 Like Cozy, 1961 | 1960-09-27 | Soul jazz | `16Btqfz0APXc7LQj0ix8mL` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| That’s All | That's All - Remastered | Prestige PRLP 7226 Hip Twist, 1962 | 1961-11-17 | Soul jazz | `7pYK4Xl1bcUKC7JXTGadO2` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Once in a While | Once in a While | Moodsville MVLP 19 Like Cozy, 1961 | 1960-09-27 | Soul jazz | `3MasBKCCbIOsxTkc5HjxLE` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| I’ve Grown Accustomed to Her Face | I've Grown Accustomed To Her Face | Impulse! A-51 For Members Only, 1963 | 1963-08-22 | Soul jazz | `2jaq6vPgH0BxyrIjk9snbG` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Secret Love | Secret Love | Prestige PRLP 7267 The Soul Is Willing, 1963 | 1963-01-10 | Soul jazz | `6BW1CY6tVZkncITBBsmlIO` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Until the Real Thing Comes Along | Until The Real Thing Comes Along | Moodsville MVLP 5 The Shirley Scott Trio, 1960 | 1958-10-23 | Soul jazz | `5ZnpsyrqH6vAFCzxfu1mzR` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| The More I See You | The More I See You | Prestige PR 7392 Soul Sister! | 1960-06-23 | Soul jazz | `6AkXYr8Nbuqiy0O4FkxKx1` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Please Send Me Someone to Love | Please Send Me Someone to Love | Prestige 45-135 / PRLP 7155 Scottie, 1959 | 1958-10-23 | Soul jazz | `5VcKBWs1yx9y70sSJ0q7JW` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| ‘Deed I Do | 'Deed I Do | Moodsville MVLP 19 Like Cozy, 1961 | 1960-09-27 | Soul jazz | `0DEYwFI0gfi3wqRIRI0fs9` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Work Song | Work Song - Remastered 1993 | Prestige PR 7424 Workin', 1967 | 1961-03-24 | Soul jazz | `63vbeiIH7Ut4zRBDP4tajA` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| All of You | All Of You | Prestige 45-117 / PRLP 7143 Great Scott!, 1958 | 1958-05-27 | Soul jazz | `1Lo5qHG3q7trVWPp2xzUcW` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Remember | Remember | Prestige PRLP 7267 The Soul Is Willing, 1963 | 1963-01-10 | Soul jazz | `0D194D6aA5pemWNjijLeQP` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Corcovado (Quiet Nights of Quiet Stars) | Corcovado | Impulse! A-9109 On a Clear Day, 1966 | 1966-01-06 | Soul jazz | `44R5aHIXwuscAWuW1mXrEk` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| You’re My Everything | You're My Everything - Remastered 1993 | Prestige Travelin' Light / Workin', 1961-67 | 1961-03-24 | Soul jazz | `5HEau7eJf4CnkJpNVxbwDo` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Solar | Solar | Prestige PR 7328 Travelin' Light, 1964 | 1964-02-17 | Soul jazz | `13HwjJhKf5uI4S22tS6wPW` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Travelin’ Light | Travelin' Light - Remastered 1993 | Prestige PRST 7456 Travelin' Light, 1962 | 1961-03-24 | Soul jazz | `1fco2pkn9h2GSOUkABqIx1` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Out of This World | Out Of This World | Prestige PRLP 7205, 1961 | 1961-06-02 | Soul jazz | `1UtdPq5ZjI4vj0yuqjn3M0` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Just A-Sittin’ and A-Rockin’ | Just A-Sittin' and A-Rockin' | Prestige 45-154 / PRLP 7163 Scottie Plays the Duke, 1959 | 1959-04-24 | Soul jazz | `6GD33xEriAIoDdFreb9Cus` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Four | Four | Prestige 45-118 / PRLP 7143 Great Scott!, 1958 | 1958-05-27 | Soul jazz | `4wBFR015hRQwPJArMypczD` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Chicago (That Toddlin’ Town) | Chicago, My Kind Of Town | Impulse! A-9141 Girl Talk, 1967 | 1967-01-12 | Soul jazz | `32IXeapGFJJ7XqUY6MQEMq` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Moanin’ | Moanin' | Prestige 45-179 / PRLP 7173 Soul Searching, 1960 | 1959-12-04 | Soul jazz | `0w97BFftTfvacgRjNvwhAR` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| How Am I to Know? | How Am I To Know - Remastered | Candid CCD79719 A Walkin' Thing, 1992 | 1992-11-17 | Mainstream jazz | `5QcQJlEiSDQ9sLpTfS2Ul0` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| This Love of Mine | This Love Of Mine | Impulse! A-93 Latin Shadows, 1966 | 1965-07-21 | Soul jazz | `2t7GyfOaLArlwhECYrW3Jp` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| The Preacher | The Preacher | Prestige PRLP 7240 Shirley Scott Plays Horace Silver, 1962 | 1961-11-17 | Soul jazz | `1PG10TnLK5mLWWhJXmjEtO` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Girl Talk | Girl Talk | Impulse! A-9141 Girl Talk, 1967 | 1967-01-12 | Soul jazz | `1Ln1eJOxsyYflY7UsN7KVx` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Cherry | Cherry | Prestige 45-136 / PRLP 7155 Scottie, 1959 | 1958-10-23 | Soul jazz | `15wrol3GefK3RyqUht97vk` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Strollin’ | Strollin' | Prestige PRLP 7240 Shirley Scott Plays Horace Silver, 1962 | 1961-11-17 | Soul jazz | `6hVgd0ahzpvQ6ZhEfRLr8m` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| You Do Something to Me | You Do Something to Me | Moodsville MVLP 19 Like Cozy, 1961 | 1960-09-27 | Soul jazz | `3qMPv7o8zxoBy2t0Qa3sUl` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| What’ll I Do | What'll I Do | Impulse! A-9109 On a Clear Day, 1966 | 1966-01-06 | Soul jazz | `6USkQSlQ34TZcebM9n3Lgo` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| You’re a Sweetheart | You're A Sweetheart | Impulse! A-9141 Girl Talk, 1967 | 1967-01-13 | Soul jazz | `3AFDSPAhlcUpLoUk5uZw43` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| At Last | At Last - Remastered | Prestige PRLP 7226 Hip Twist, 1962 | 1961-11-17 | Soul jazz | `7G2i9jcmTVwWV3lLrkAvpd` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Triste | Triste | Candid CCD79525 Blues Everywhere, 1992 | 1991-11-22 | Mainstream jazz | `3pwLOaf21oQxKwCW4NJ4c8` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Make Someone Happy | Make Someone Happy | Impulse! A-67 Great Scott!!, 1964 | 1964-05-14 | Soul jazz | `62KVjKMrwyzJWleJN0m1id` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Serenata | Serenata | Prestige PR 7312 Soul Shoutin', 1963 | 1963-10-15 | Soul jazz | `1M7iYwoxbdy8m7SRZjEvLf` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Baby, It’s Cold Outside | Baby It's Cold Outside | Prestige PR 7328 Travelin' Light, 1964 | 1964-02-17 | Soul jazz | `6dMydKthACQ4VCteLYT01g` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Brazil | Brazil | Prestige PRLP 7143 Great Scott!, 1958 | 1958-05-27 | Soul jazz | `1qfTbH4QkedKY8FiGbgqvI` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| All Alone | All Alone | Impulse! A-9109 On a Clear Day, 1966 | 1966-01-06 | Soul jazz | `3buQpz4c0wLF0l0SrO7yQe` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Peace | Peace | Candid CCD79705 Skylark, 1995 | 1991-11 | Mainstream jazz | `1cgVMrGLK2UUWBfBopjTRc` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Heat Wave | Heat Wave | Impulse! A-9133 Soul Duo, 1966 | 1966-08-19 | Soul jazz | `1UwxxOREqer06M3t5knYHs` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |

Left out:

- Alone Together (Oasis (1989-08-28)): Spotify result is the 1991 Candid live trio take (10:56), used for that session instead
- Body And Soul (Rencontres Du Cloitre (1996-07-21)): solo concert (Bayonne 1996) not on Spotify; results were the 1958 Davis/Scott take
- C Jam Blues (Soul Is Willing (1961-03-07)): only the 1959 Scottie Plays the Duke version is on Spotify; the Satin Doll-session take was not found
- Crazy He Calls Me (Rencontres Du Cloitre (1996-07-21)): no Spotify result
- Crazy Rhythm (Shirley Scott Plays (1960-04-08)): unissued by Prestige; no Spotify track by Scott (results were Shirley Bassey)
- Have You Met Miss Jones (Great Scott Muse (1991-07-07)): no Spotify result
- How High The Moon (Rencontres Du Cloitre (1996-07-21)): no Spotify result
- How Insensitive (Lean On Me (1972)): no Spotify result
- I Wish I Knew (Shirley Scott Atlantic (1968-09-10)): near miss: the Spotify track is "I Wish I Knew How It Would Feel to Be Free", a different song from the catalog's "I Wish I Knew"
- If I Were A Bell (Rencontres Du Cloitre (1996-07-21)): no Spotify result
- Jitterbug Waltz (Rencontres Du Cloitre (1996-07-21)): only the 1962 Happy Talk take, already in the catalog (jitterbug-waltz--shirley-scott-trio-1962)
- Just In Time (Blue Seven Front Room (1964-12-05)): Spotify has a live "Just In Time - Live From The Front Room" (7:40, Queen Of The Organ, credited to Scott alone) and a Priceless Jazz compilation (7:34); the album provenance could not be confirmed as the 1964-12-05 Impulse session, so it was left out
- Lament (Oasis (1989-08-28)): no Spotify result for the Muse session
- Nature Boy (Oasis (1989-08-28)): no Spotify result
- On The Alamo (Shirley Scott (1968-02-14)): unissued session; no Spotify result
- Out Of This World (Scottie (1958-10-23)): Spotify only has the 1961 Hip Soul version (11:16); the 1958 take was issued on Now's the Time (1967) and was not found
- Remember (Shirley Scott Quintet Candid (1992-11-17)): only the 1963 Soul Is Willing track found; the Candid 1992 version was not found
- Skylark (Great Scott Muse (1991-07-07)): Spotify "Skylark" (8:21) is the Candid live trio take (used for 1991-11); the Muse studio track was not found
- Smile (Lean On Me (1972)): only live 2023 releases (Left Bank concert); the 1972 Cadet studio track was not found
- Sometimes I Feel Like A Motherless Child (Rencontres Du Cloitre (1996-07-21)): no Spotify result
- Squeeze Me (Blue Seven Front Room (1964-12-05)): Spotify only has Ellington's "Just Squeeze Me" (1959 session), a different song
- Superstition (Shirley Scott Superstition (1973)): no Spotify result
- The Lady Is A Tramp (Mucho Mucho (1960-07-08)): Spotify shows two inconsistent edits (4:48 and 9:40) with swapped lengths between releases of Mucho, Mucho; unclear which is the original take
- The Lamp Is Low (Everybody Loves a Lover (1964-09-21)): only Spotify track is on Turrentine's "Let It Go" (1966, 8:05) with unclear provenance; not confident it is the 1964 Scott quartet take, rejected
- The Second Time Around (Shirley Scott Trio (1963-05-27)): no Spotify results
- The Shadow Of Your Smile (Shirley Scott Trio Chicago (1967-01-12)): unissued; no Spotify result
- The Song Is Ended (Shirley Scott Trio (1963-05-27)): no Spotify result
- Time After Time (Everybody Loves a Lover (1964-09-21)): only Spotify track is on Turrentine's "Let It Go" (1966, 9:17) with unclear provenance; not confident it is the 1964 Scott quartet take, rejected
- Together (Blue Seven Front Room (1964-12-05)): unissued on the original albums; no Spotify match
- Travelin' Light (Shirley Scott Kenny Burrell Travelin Light (1964-02-17)): Spotify results were the 1961 quintet "Traveling Light" (5:42); the 1964 Kenny Burrell version was not found
- Triste (Great Scott Muse (1991-07-07)): Spotify "Triste" (8:55) is the Candid live trio take (used for 1991-11-22); the Muse studio track was not found
- Walkin' (Mucho Mucho (1960-07-08)): Spotify shows two inconsistent lengths (3:42 and 9:42) with swapped titles between releases of Mucho, Mucho; unclear which is the original take
- Yours Is My Heart Alone (Great Scott Muse (1991-07-07)): no Spotify result
- Sessions where Scott is a sideman (Stanley Turrentine Blue Note dates, Joe Newman Coral 1958, Al Grey/Jimmy Forrest 1977-78, Dexter Gordon 1982, Jimmy Rushing 1967, Lou Rawls 1980, Ed Wiley 1995): led by others; left to those artists
- Other Scott repertoire (Soul Searchin', Hip Soul, Soul Song, Atlantic 1968-70 pop covers, Cadet 1971-73 and so on): not in the catalog

## Eddie “Lockjaw” Davis

- MusicBrainz: https://musicbrainz.org/artist/defbbe54-02dd-4df1-a5b7-31724ff02133
- Notes: Tenor saxophonist Eddie "Lockjaw" Davis (1922-1986). Dates and personnel for the Davis/Scott sessions come from jazzdisco.org's Shirley Scott discography (King 1956-58, Roulette/Roost 1958, Prestige Cookbook series and Jaws sessions 1958-60, Moodsville 1959-60); the rest come from the 'recorded' fields and track lists of the Wikipedia album pages (Jazzland/Riverside/Prestige 1960-62, RCA 1966, Pablo/SteepleChase/Muse/Enja 1975-83). Where Wikipedia gives a range (Tough Tenors 1960-11, Blues Up & Down 1961-06) the month is used; the March and May 1958 Roulette/Roost sessions have only a month. Genres: organ combos and funky Davis/Scott dates are Soul jazz; two-tenor sessions with Johnny Griffin and the Parlan quartet are Hard bop; the 1966-83 later sessions, the Edison, Basie and Moodsville piano-ballad dates, and the Tenor Giants live set are Mainstream jazz. Existing catalog items (pennies-from-heaven, i-let-a-song-go-out-of-my-heart, blue-lou 1958-09-12, i-surrender-dear 1958-12-05, im-just-a-lucky-so-and-so, people-will-say 1962, i've-got-a-crush 1962, tickle-toe, west-coast-blues, stolen-moments) were not re-added. Tracks that come from reissue compilations of the original take (for example Gentle Jaws, Complete Recordings, Moon of Manakoora) are flagged in the notes.
- Added: 130 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Body and Soul | Body and Soul | Prestige PRLP 7154 "Jaws", 1959 | 1958-09-12 | Soul jazz | `7oAOi6ZfTQzxL3lGxByZek` | [1](https://www.jazzdisco.org/shirley-scott/discography/) [2](https://en.wikipedia.org/wiki/Jaws_(album)) |
| ’Round Midnight | 'Round Midnight | Jazzland JLP 44 Lookin' at Monk!, 1961 | 1961-02-07 | Hard bop | `415h6IIRra8hr4dOpHT2bY` | [1](https://en.wikipedia.org/wiki/Lookin'_at_Monk!) |
| What Is This Thing Called Love? | What Is This Thing Called Love | Enja 4048 Jaw's Blues, 1986 | 1981-02-11 | Mainstream jazz | `2K7dMqL31A3Xfdbl2OAFch` | [1](https://en.wikipedia.org/wiki/Jaw's_Blues) |
| Star Dust | Stardust | Prestige 45-155 / PRLP 7161 Cookbook Vol. 2, 1959 | 1958-12-05 | Soul jazz | `2mbrfFYOTSzKpczgaiy75j` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Willow Weep for Me | Willow Weep For Me | Prestige, Cookbook Vol. 2 | 1958-09-12 | Soul jazz | `7IUXwQ8FBEjV1iGQoqwVXR` | [1](https://www.jazzdisco.org/shirley-scott/discography/) [2](https://en.wikipedia.org/wiki/Jaws_(album)) |
| What’s New? | What's New | Moodsville MVLP 4, 1960 | 1960-01-31 | Mainstream jazz | `6cPClIa4AhQSpRqBNJDZQl` | [1](https://www.jazzdisco.org/shirley-scott/discography/) [2](https://en.wikipedia.org/wiki/Eddie_%22Lockjaw%22_Davis_with_Shirley_Scott) |
| What’s New? | What's New | Prestige PR 7269 Trackin' / I Only Have Eyes for You, 1963 | 1962-11-15 | Soul jazz | `7sSjPbkF8MAtTYB7Up91W3` | [1](https://en.wikipedia.org/wiki/Trackin'_(album)) [2](https://en.wikipedia.org/wiki/I_Only_Have_Eyes_for_You_(Eddie_%22Lockjaw%22_Davis_album)) |
| The Man I Love | The Man I Love | Moodsville MVLP 4, 1960 | 1960-01-31 | Mainstream jazz | `2Jc7gZTrIEcqQgbIqR68Sw` | [1](https://www.jazzdisco.org/shirley-scott/discography/) [2](https://en.wikipedia.org/wiki/Eddie_%22Lockjaw%22_Davis_with_Shirley_Scott) |
| The Man I Love | The Man I Love - Live In Malmö, SE / October 16, 1975 | Pablo 2310 806 The Tenor Giants Featuring Oscar Peterson, 1975 | 1975-10 | Mainstream jazz | `63FQFrvT1SDsH3hYv6DrIK` | [1](https://en.wikipedia.org/wiki/The_Tenor_Giants_Featuring_Oscar_Peterson) |
| On Green Dolphin Street | On Green Dolphin Street (From "Green Dolphin Street") | RCA Victor LSP-3680 Lock, the Fox, 1966 | 1966-06-21 | Mainstream jazz | `0fays3ePRL7jaXwCXlRnxa` | [1](https://en.wikipedia.org/wiki/Lock,_the_Fox) |
| On Green Dolphin Street | On Green Dolphin Street | Enja 4048 Jaw's Blues, 1986 | 1981-02-11 | Mainstream jazz | `5LHyL9nR6Pff8TwDQxWkSQ` | [1](https://en.wikipedia.org/wiki/Jaw's_Blues) |
| The Way You Look Tonight | The Way You Look Tonight | Prestige PR 7269 Trackin' / I Only Have Eyes for You, 1963 | 1962-11-15 | Soul jazz | `5rhcq4ZGGmBep7XfJ8rDkC` | [1](https://en.wikipedia.org/wiki/Trackin'_(album)) [2](https://en.wikipedia.org/wiki/I_Only_Have_Eyes_for_You_(Eddie_%22Lockjaw%22_Davis_album)) |
| I’ll Remember April | I'll Remember April - from the album "Griff and Lock" | Jazzland JLP 31 Tough Tenors / JLP 49 Griff & Lock | 1960-11 | Hard bop | `1482JVtcEHTuyosnxSWsbZ` | [1](https://en.wikipedia.org/wiki/Tough_Tenors) [2](https://en.wikipedia.org/wiki/Griff_%26_Lock) |
| I’ll Remember April | I'll Remember April | Prestige PRLP 7191 The Tenor Scene / The Midnight Show | 1961-01-06 | Hard bop | `24Sq9SV63Z5Q1HrTLOypcR` | [1](https://en.wikipedia.org/wiki/The_Tenor_Scene) [2](https://en.wikipedia.org/wiki/The_Midnight_Show_(album)) [3](https://en.wikipedia.org/wiki/The_First_Set) |
| Love for Sale | Love for sale | SteepleChase SCS 1068 Swingin' Till the Girls Come Home | 1976-03-08 | Mainstream jazz | `6WkoLT8rCf5eq2qh7AIHi0` | [1](https://en.wikipedia.org/wiki/Swingin'_Till_the_Girls_Come_Home) |
| Night and Day | Night And Day | Roulette R-52019, 1959 | 1958-03 | Soul jazz | `7JetbmtjbfA7PEXsA2h5P1` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Night and Day | Night and Day | Prestige PRLP 7255 Goin' to the Meeting, 1962 | 1962-05-01 | Hard bop | `05Wdrmw3UhF6Sx2lR0phn8` | [1](https://en.wikipedia.org/wiki/Goin'_to_the_Meeting) |
| Don’t Blame Me | Don't Blame Me | Roulette R-52007, 1958 | 1957-12-19 | Mainstream jazz | `4RJuv18WexG59FRcNQPIXU` | [1](https://www.jazzdisco.org/shirley-scott/discography/) [2](https://en.wikipedia.org/wiki/Count_Basie_Presents_Eddie_Davis_Trio_%2B_Joe_Newman) |
| Indiana (Back Home Again in Indiana) | Back home in Indiana | SteepleChase SCS 1068 Swingin' Till the Girls Come Home | 1976-03-08 | Mainstream jazz | `0mr0L8JYslrXC2Hdci3Sua` | [1](https://en.wikipedia.org/wiki/Swingin'_Till_the_Girls_Come_Home) |
| There Will Never Be Another You | There Will Never Be Another You | Prestige PR 7269 Trackin' / I Only Have Eyes for You, 1963 | 1962-11-15 | Soul jazz | `4G7bWHlUHK5DnxAmJWvAyA` | [1](https://en.wikipedia.org/wiki/Trackin'_(album)) [2](https://en.wikipedia.org/wiki/I_Only_Have_Eyes_for_You_(Eddie_%22Lockjaw%22_Davis_album)) |
| There Will Never Be Another You | There Will Never Be Another You - Live In Stuttgart, DE / October 10, 1975 | Pablo 2310 806 The Tenor Giants Featuring Oscar Peterson, 1975 | 1975-10 | Mainstream jazz | `17vANAZ0zX61BGSIoFZrhE` | [1](https://en.wikipedia.org/wiki/The_Tenor_Giants_Featuring_Oscar_Peterson) |
| I Cover the Waterfront | I Cover the Waterfront | Moodsville MVLP 4, 1960 | 1960-01-31 | Mainstream jazz | `6tzhNCPHC8tZQ6CVNCRKLr` | [1](https://www.jazzdisco.org/shirley-scott/discography/) [2](https://en.wikipedia.org/wiki/Eddie_%22Lockjaw%22_Davis_with_Shirley_Scott) |
| Come Rain or Come Shine | Come Rain Or Come Shine - Remastered 2003 | Prestige PRLP 7178 Bacalao, 1960 | 1959-12-20 | Soul jazz | `1m5yniaTrK1nAI2u0aUDpT` | [1](https://www.jazzdisco.org/shirley-scott/discography/) [2](https://en.wikipedia.org/wiki/Bacalao_(album)) |
| There Is No Greater Love | There Is No Greater Love | Roulette R-52019, 1959 | 1958-03 | Soul jazz | `0fShrppOatK2wsxdhd2xcI` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| There Is No Greater Love | There Is No Greater Love | SteepleChase SCS 1196 All of Me | 1983-08-23 | Mainstream jazz | `6AKblGzjETi5uXb46coiBb` | [1](https://en.wikipedia.org/wiki/All_of_Me_(Eddie_%22Lockjaw%22_Davis_album)) |
| But Not for Me | But Not for Me | Prestige PRLP 7154 "Jaws", 1959 | 1958-09-12 | Soul jazz | `0ZuUpMbCImgcJpu0nSl3ur` | [1](https://www.jazzdisco.org/shirley-scott/discography/) [2](https://en.wikipedia.org/wiki/Jaws_(album)) |
| Misty | Misty | Prestige 45-163 / Moodsville MVLP 30 Misty, 1963 | 1959-12-04 | Soul jazz | `2DmhmC2cz4QxC1eYA2L7pr` | [1](https://www.jazzdisco.org/shirley-scott/discography/) [2](https://en.wikipedia.org/wiki/Misty_(Eddie_%22Lockjaw%22_Davis_album)) |
| Love Is Here to Stay | Our Love Is Here to Stay | Prestige PRLP 7255 Goin' to the Meeting, 1962 | 1962-05-01 | Hard bop | `1R80iHedHIKvUtM0PWVqas` | [1](https://en.wikipedia.org/wiki/Goin'_to_the_Meeting) |
| It Could Happen to You | It Could Happen To You | Moodsville MVLP 4, 1960 | 1960-01-31 | Mainstream jazz | `4VAxk8E01zm4YBYwWZWFoO` | [1](https://www.jazzdisco.org/shirley-scott/discography/) [2](https://en.wikipedia.org/wiki/Eddie_%22Lockjaw%22_Davis_with_Shirley_Scott) |
| If I Had You | If I Had You | Prestige PR 7288 Battle Stations, 1963 | 1960-09-02 | Hard bop | `6dX4Ni0ja6BTgIHVFZ7QVy` | [1](https://en.wikipedia.org/wiki/Battle_Stations_(album)) |
| Out of Nowhere | Out Of Nowhere | King LP 606 Uptown, 1958 | 1958-06-14 | Soul jazz | `7iJhBOgOJnaed0ulZR8tmY` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Out of Nowhere | Out Of Nowhere - Live In Geneva, CH / October 17, 1975 | Pablo 2310 806 The Tenor Giants Featuring Oscar Peterson, 1975 | 1975-10 | Mainstream jazz | `0xfIUZlwtOwpW10fcIYzgv` | [1](https://en.wikipedia.org/wiki/The_Tenor_Giants_Featuring_Oscar_Peterson) |
| Out of Nowhere | Out of nowhere | SteepleChase SCS 1068 Swingin' Till the Girls Come Home | 1976-03-08 | Mainstream jazz | `3SBRGqsWp1fSRRwlvqxkZJ` | [1](https://en.wikipedia.org/wiki/Swingin'_Till_the_Girls_Come_Home) |
| All of Me | All of me | SteepleChase SCS 1196 All of Me | 1983-08-23 | Mainstream jazz | `0s06waLESy0t8Ykj3dk4dN` | [1](https://en.wikipedia.org/wiki/All_of_Me_(Eddie_%22Lockjaw%22_Davis_album)) |
| Just One of Those Things | Just One Of Those Things | Muse MR 5195 The Heavy Hitter, 1979 | 1979-01-18 | Mainstream jazz | `3a0QukOLoGDxcovFvAErWO` | [1](https://en.wikipedia.org/wiki/The_Heavy_Hitter) |
| Mean to Me | Mean to Me | King LP 606 Uptown, 1958 | 1958-06-14 | Soul jazz | `1Vh1TIv9hBPT8xdj4qnxCA` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Just Friends | Just Friends | Moodsville MVLP 30 Misty, 1963 | 1960-04-12 | Soul jazz | `3DzoY2MZhVETyL00TNJHFk` | [1](https://www.jazzdisco.org/shirley-scott/discography/) [2](https://en.wikipedia.org/wiki/Misty_(Eddie_%22Lockjaw%22_Davis_album)) |
| A Foggy Day | A Foggy Day | Prestige PR 7269 Trackin' / I Only Have Eyes for You, 1963 | 1962-11-15 | Soul jazz | `4AyMjPWhqZMmGgI5Wd5739` | [1](https://en.wikipedia.org/wiki/Trackin'_(album)) [2](https://en.wikipedia.org/wiki/I_Only_Have_Eyes_for_You_(Eddie_%22Lockjaw%22_Davis_album)) |
| Do Nothin’ Till You Hear from Me | Do Nothing Till You Hear From Me | Roost RLP 2227 | 1958-05 | Soul jazz | `4rFrJ2th1RC2VCWugXVKqB` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| You Stepped Out of a Dream | You Stepped Out of a Dream | Prestige PRLP 7154 "Jaws", 1959 | 1958-09-12 | Soul jazz | `6hdPNZGj93IDTz7emuOZn3` | [1](https://www.jazzdisco.org/shirley-scott/discography/) [2](https://en.wikipedia.org/wiki/Jaws_(album)) |
| You Stepped Out of a Dream | You Stepped Out Of A Dream | Muse MR 5195 The Heavy Hitter, 1979 | 1979-01-18 | Mainstream jazz | `0GQOqasijxus7mFmoyhPgw` | [1](https://en.wikipedia.org/wiki/The_Heavy_Hitter) |
| Smoke Gets in Your Eyes | Smoke Gets in Your Eyes | Moodsville MVLP 4, 1960 | 1960-01-31 | Mainstream jazz | `6JN0RWC03UQnC4FcNsLJDy` | [1](https://www.jazzdisco.org/shirley-scott/discography/) [2](https://en.wikipedia.org/wiki/Eddie_%22Lockjaw%22_Davis_with_Shirley_Scott) |
| My Old Flame | My Old Flame - Remastered 1992 | Prestige PRLP 7219 Cookbook Vol. 3, 1962 | 1958-12-05 | Soul jazz | `3yBEtFkvyQWjQiK5a4cLML` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| My Old Flame | My Old Flame - Live In Malmö, SE / October 16, 1975 | Pablo 2310 806 The Tenor Giants Featuring Oscar Peterson, 1975 | 1975-10 | Mainstream jazz | `4NJbZ6RXWiriFzxgNFyGhq` | [1](https://en.wikipedia.org/wiki/The_Tenor_Giants_Featuring_Oscar_Peterson) |
| Don’t Get Around Much Anymore | Don't Get Around Much Anymore | Roost RLP 2227 | 1958-05 | Soul jazz | `59TiOy8hKPwYd5RntrRFp6` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| The Very Thought of You | The Very Thought of You | Moodsville MVLP 4, 1960 | 1960-01-31 | Mainstream jazz | `5Eq41C9Px57d9lVaMIevFT` | [1](https://www.jazzdisco.org/shirley-scott/discography/) [2](https://en.wikipedia.org/wiki/Eddie_%22Lockjaw%22_Davis_with_Shirley_Scott) |
| Avalon | Avalon | Prestige, Cookbook Vol. 1 | 1958-09-12 | Soul jazz | `0p6MkdQWZmcWK6Lx8MnyAt` | [1](https://www.jazzdisco.org/shirley-scott/discography/) [2](https://en.wikipedia.org/wiki/Jaws_(album)) |
| Billie’s Bounce | Billie's Bounce | Prestige PRLP 7191 The Tenor Scene / The Midnight Show | 1961-01-06 | Hard bop | `7gngCbehrkCusz3meOO8iy` | [1](https://en.wikipedia.org/wiki/The_Tenor_Scene) [2](https://en.wikipedia.org/wiki/The_Midnight_Show_(album)) [3](https://en.wikipedia.org/wiki/The_First_Set) |
| I Remember You | I Remember You | Roost RLP 2227 | 1958-05 | Soul jazz | `5l6HIdseXN7ObDhbfZqnGG` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Lover | Lover - Remastered 1991 | Pablo 2310 779 Straight Ahead, 1976 | 1976-05-03 | Mainstream jazz | `74JVDhQG3AmwP5P3yrSa2f` | [1](https://en.wikipedia.org/wiki/Straight_Ahead_(Eddie_%22Lockjaw%22_Davis_album)) |
| Speak Low | Speak Low | Moodsville MVLP 30 Misty, 1963 | 1960-04-12 | Soul jazz | `4Tj9gHwW4Ktagwt5WAajbi` | [1](https://www.jazzdisco.org/shirley-scott/discography/) [2](https://en.wikipedia.org/wiki/Misty_(Eddie_%22Lockjaw%22_Davis_album)) |
| Speak Low | Speak Low (From "One Touch of Venus") | RCA Victor LSP-3680 Lock, the Fox, 1966 | 1966-06-21 | Mainstream jazz | `6k39e4wrGJoSFA604jsEjF` | [1](https://en.wikipedia.org/wiki/Lock,_the_Fox) |
| Autumn in New York | Autumn In New York | Roost RLP 2227 | 1958-05 | Soul jazz | `7yuI6Rjtv97u4KjtAtexFL` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| This Can’t Be Love | This Can't Be Love | King LP 606 Uptown, 1958 | 1958-06-14 | Soul jazz | `2WcHSmnu1bxlfSxKqgRDlq` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Bye Bye Blackbird | Bye bye blackbird | SteepleChase SCS 1068 Swingin' Till the Girls Come Home | 1976-03-08 | Mainstream jazz | `4vKfWkaLc1gJ5swCnib2a6` | [1](https://en.wikipedia.org/wiki/Swingin'_Till_the_Girls_Come_Home) |
| But Beautiful | But Beautiful | Prestige PRLP 7141 The Cookbook, 1958 | 1958-06-20 | Soul jazz | `4dG6OOpSzBULiuVZP6UBYY` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Days of Wine and Roses | Days of Wine and Roses (From "Days of Wine and Roses") | RCA Victor LSP-3680 Lock, the Fox, 1966 | 1966-06-21 | Mainstream jazz | `3cZjoIX0uKN7uypKaXMOTv` | [1](https://en.wikipedia.org/wiki/Lock,_the_Fox) |
| Days of Wine and Roses | The Days of Wine and Roses | Enja 4048 Jaw's Blues, 1986 | 1981-02-11 | Mainstream jazz | `7MSfA5qxvUsFEgnxi3GjaL` | [1](https://en.wikipedia.org/wiki/Jaw's_Blues) |
| Sweet and Lovely (1931; Charles N. Daniels | Sweet and Lovely | Prestige PR 7269 Trackin' / I Only Have Eyes for You, 1963 | 1962-11-15 | Soul jazz | `1fWrM56WXw5831Le3ugKN0` | [1](https://en.wikipedia.org/wiki/Trackin'_(album)) [2](https://en.wikipedia.org/wiki/I_Only_Have_Eyes_for_You_(Eddie_%22Lockjaw%22_Davis_album)) |
| Sometimes I’m Happy | Sometimes I'm Happy | Prestige PRLP 7178 Bacalao, 1960 | 1959-12-20 | Soul jazz | `1CIer4DTHl2VCd2JjswW97` | [1](https://www.jazzdisco.org/shirley-scott/discography/) [2](https://en.wikipedia.org/wiki/Bacalao_(album)) |
| Time on My Hands | Time on My Hands | Prestige PR 7269 Trackin' / I Only Have Eyes for You, 1963 | 1962-11-15 | Soul jazz | `4ZyTh7Ix2AA4NMQuaPOiqn` | [1](https://en.wikipedia.org/wiki/Trackin'_(album)) [2](https://en.wikipedia.org/wiki/I_Only_Have_Eyes_for_You_(Eddie_%22Lockjaw%22_Davis_album)) |
| Straight No Chaser | Straight, No Chaser | Prestige PRLP 7191 The Tenor Scene / The Midnight Show | 1961-01-06 | Hard bop | `2sK8egyq540s3W41Lmhss3` | [1](https://en.wikipedia.org/wiki/The_Tenor_Scene) [2](https://en.wikipedia.org/wiki/The_Midnight_Show_(album)) [3](https://en.wikipedia.org/wiki/The_First_Set) |
| Woody’n You | Woody'n You | Prestige PRLP 7191 The Tenor Scene / The Midnight Show | 1961-01-06 | Hard bop | `6wl403eQ4KVqCGMAP6Dc4Q` | [1](https://en.wikipedia.org/wiki/The_Tenor_Scene) [2](https://en.wikipedia.org/wiki/The_Midnight_Show_(album)) [3](https://en.wikipedia.org/wiki/The_First_Set) |
| Don’t Worry ’Bout Me | Don't Worry 'Bout Me | Roost RLP 2227 | 1958-05 | Soul jazz | `3rFe6JlgrP6slOeNPsMjov` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Don’t Worry ’Bout Me | Don't Worry 'Bout Me - Live In Malmö, SE / October 16, 1975 | Pablo 2310 806 The Tenor Giants Featuring Oscar Peterson, 1975 | 1975-10 | Mainstream jazz | `5D47dPBBrmLM4yJxvVjsiS` | [1](https://en.wikipedia.org/wiki/The_Tenor_Giants_Featuring_Oscar_Peterson) |
| Imagination | Imagination | Jazzland JLP 31 Tough Tenors / JLP 49 Griff & Lock | 1960-11 | Hard bop | `5ilgsytzjuwZaEbEP24qH9` | [1](https://en.wikipedia.org/wiki/Tough_Tenors) [2](https://en.wikipedia.org/wiki/Griff_%26_Lock) |
| That Old Black Magic | That Old Black Magic | Prestige PRLP 7178 Bacalao, 1960 | 1959-12-20 | Soul jazz | `4ywlA9SKueWjEDZHpSqRAh` | [1](https://www.jazzdisco.org/shirley-scott/discography/) [2](https://en.wikipedia.org/wiki/Bacalao_(album)) |
| Groovin’ High | Groovin' High - Live In Paris, FR / October 19, 1975 | Pablo 2310 806 The Tenor Giants Featuring Oscar Peterson, 1975 | 1975-10 | Mainstream jazz | `0dgYDwhZFSdBKShTjVdyRR` | [1](https://en.wikipedia.org/wiki/The_Tenor_Giants_Featuring_Oscar_Peterson) |
| I Only Have Eyes for You | I Only Have Eyes For You | Prestige PR 7269 Trackin' / I Only Have Eyes for You, 1963 | 1962-11-15 | Soul jazz | `1Ptj6MKC81Sh4orIvPdvXV` | [1](https://en.wikipedia.org/wiki/Trackin'_(album)) [2](https://en.wikipedia.org/wiki/I_Only_Have_Eyes_for_You_(Eddie_%22Lockjaw%22_Davis_album)) |
| I Only Have Eyes for You | I only have eyes for you | SteepleChase SCS 1196 All of Me | 1983-08-23 | Mainstream jazz | `6pUyDv2TgT5kFz8tXoLkOI` | [1](https://en.wikipedia.org/wiki/All_of_Me_(Eddie_%22Lockjaw%22_Davis_album)) |
| I’ll Never Be the Same | I'll Never Be the Same | Prestige PRLP 7154 "Jaws", 1959 | 1958-09-12 | Soul jazz | `5f1NELQI2e0dJceOOKzqDX` | [1](https://www.jazzdisco.org/shirley-scott/discography/) [2](https://en.wikipedia.org/wiki/Jaws_(album)) |
| I’ll Never Be the Same | I'll Never Be The Same - Remastered 1991 | Pablo 2310 779 Straight Ahead, 1976 | 1976-05-03 | Mainstream jazz | `23kU8yG0KK1ABCEV8TVuAI` | [1](https://en.wikipedia.org/wiki/Straight_Ahead_(Eddie_%22Lockjaw%22_Davis_album)) |
| Tangerine | Tangerine | Prestige PRLP 7154 "Jaws", 1959 | 1958-09-12 | Soul jazz | `4EWuEctQUUwIO771fTrJuS` | [1](https://www.jazzdisco.org/shirley-scott/discography/) [2](https://en.wikipedia.org/wiki/Jaws_(album)) |
| Tangerine | Tangerine - Live In Antwerp, BE / October 12, 1975 | Pablo 2310 806 The Tenor Giants Featuring Oscar Peterson, 1975 | 1975-10 | Mainstream jazz | `2YctNxOjYi4r626EgOUDmO` | [1](https://en.wikipedia.org/wiki/The_Tenor_Giants_Featuring_Oscar_Peterson) |
| Wave | Wave | SteepleChase SCS 1068 Swingin' Till the Girls Come Home | 1976-03-08 | Mainstream jazz | `0ram76BVyFilr78gZ55jx6` | [1](https://en.wikipedia.org/wiki/Swingin'_Till_the_Girls_Come_Home) |
| Wave | Wave - Remastered 1991 | Pablo 2310 779 Straight Ahead, 1976 | 1976-05-03 | Mainstream jazz | `0es3Nkyz6sAT60bcjbI5Zg` | [1](https://en.wikipedia.org/wiki/Straight_Ahead_(Eddie_%22Lockjaw%22_Davis_album)) |
| When Your Lover Has Gone | When Your Lover Has Gone - Remastered 2003 | Prestige PRLP 7178 Bacalao, 1960 | 1959-12-20 | Soul jazz | `6sUeJI5mnI1JJQDRhOaaUV` | [1](https://www.jazzdisco.org/shirley-scott/discography/) [2](https://en.wikipedia.org/wiki/Bacalao_(album)) |
| When Your Lover Has Gone | When Your Lover Has Gone | Muse MR 5195 The Heavy Hitter, 1979 | 1979-01-18 | Mainstream jazz | `6nEcoK2DredVjmG3MKPNHp` | [1](https://en.wikipedia.org/wiki/The_Heavy_Hitter) |
| Lester Leaps In | Lester Leaps In | Prestige PRLP 7167 Very Saxy, 1959 | 1959-04-29 | Mainstream jazz | `2gaXIMVnHwQBktF2MYiyoJ` | [1](https://www.jazzdisco.org/shirley-scott/discography/) [2](https://en.wikipedia.org/wiki/Very_Saxy) |
| What Is There to Say | What Is There To Say | Roulette R-52019, 1959 | 1958-03 | Soul jazz | `2gkGG7txd0n248lfhlLBuN` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Old Devil Moon | Old Devil Moon | Prestige PRLP 7154 "Jaws", 1959 | 1958-09-12 | Soul jazz | `3RmVFecfRZ34nZzdGayxN6` | [1](https://www.jazzdisco.org/shirley-scott/discography/) [2](https://en.wikipedia.org/wiki/Jaws_(album)) |
| That’s All | That's all | SteepleChase SCS 1196 All of Me | 1983-08-23 | Mainstream jazz | `1L0QlWTdR3ddLtpy2gnOUX` | [1](https://en.wikipedia.org/wiki/All_of_Me_(Eddie_%22Lockjaw%22_Davis_album)) |
| Good Bait | Good Bait - 2018 Digitally Remastered | Jazzland JLP 31 Tough Tenors / JLP 49 Griff & Lock | 1960-11 | Hard bop | `24SC0TsvSirEmPcwxcDcZi` | [1](https://en.wikipedia.org/wiki/Tough_Tenors) [2](https://en.wikipedia.org/wiki/Griff_%26_Lock) |
| All God’s Chillun Got Rhythm | All God's Chillun Got Rhythm | King LP 606 Uptown, 1958 | 1958-06-14 | Soul jazz | `1jtlbFvId37cppXi69nCqX` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Close Your Eyes | Close Your Eyes | Roulette R-52019, 1959 | 1958-03 | Soul jazz | `4pfgAshXNatv0sPLvJhZa3` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Close Your Eyes | Close Your Eyes | Riverside RLP 9372 Jawbreakers, 1962 | 1962-04-18 | Mainstream jazz | `7nNZTU7ODNeLmhPLbRAIEN` | [1](https://en.wikipedia.org/wiki/Jawbreakers_(album)) |
| Secret Love | Secret Love | Muse MR 5195 The Heavy Hitter, 1979 | 1979-01-18 | Mainstream jazz | `6BL5mgfHaeZzu3VwfdqIQv` | [1](https://en.wikipedia.org/wiki/The_Heavy_Hitter) |
| Well You Needn’t | Well, You Needn't - 2018 Digitally Remastered | Jazzland JLP 44 Lookin' at Monk!, 1961 | 1961-02-07 | Hard bop | `1ZLmG4xEBfBDxdIC16J47h` | [1](https://en.wikipedia.org/wiki/Lookin'_at_Monk!) |
| Soft Winds | Soft Winds | Jazzland JLP 31 Tough Tenors / JLP 49 Griff & Lock | 1960-11 | Hard bop | `4FlMky7el91AEvGT4pC9Hy` | [1](https://en.wikipedia.org/wiki/Tough_Tenors) [2](https://en.wikipedia.org/wiki/Griff_%26_Lock) |
| Strike Up the Band | Strike Up the Band | Prestige, Cookbook Vol. 3 | 1958-09-12 | Soul jazz | `74XnEvchqsZX6dEMH9zFjF` | [1](https://www.jazzdisco.org/shirley-scott/discography/) [2](https://en.wikipedia.org/wiki/Jaws_(album)) |
| Please Send Me Someone to Love | Please Send Me Someone to Love | Prestige PRLP 7255 Goin' to the Meeting, 1962 | 1962-05-01 | Hard bop | `2Z5N3ENPKCLxrEbUeDZfJy` | [1](https://en.wikipedia.org/wiki/Goin'_to_the_Meeting) |
| Midnight Sun | Midnight Sun | RCA Victor LSP-3680 Lock, the Fox, 1966 | 1966-06-21 | Mainstream jazz | `0C9pXWwvlOkJKt8aDO7iWu` | [1](https://en.wikipedia.org/wiki/Lock,_the_Fox) |
| On the Street Where You Live | On The Street Where You Live | Roost RLP 2227 | 1958-05 | Soul jazz | `3yLjVDDkowUcPJR5OROvFx` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Walkin’ | Walkin' - 2018 Digitally Remastered | Jazzland JLP 57 Blues Up & Down, 1962 | 1961-06 | Hard bop | `1xXFVMx6GlHZrEHvvwQ7A6` | [1](https://en.wikipedia.org/wiki/Blues_Up_%26_Down) |
| Too Marvelous for Words | Too Marvelous for Words | Prestige PR 7269 Trackin' / I Only Have Eyes for You, 1963 | 1962-11-15 | Soul jazz | `77og04k5OjQuORAn6Skemv` | [1](https://en.wikipedia.org/wiki/Trackin'_(album)) [2](https://en.wikipedia.org/wiki/I_Only_Have_Eyes_for_You_(Eddie_%22Lockjaw%22_Davis_album)) |
| Epistrophy | Epistrophy | Prestige PRLP 7191 The Tenor Scene / The Midnight Show | 1961-01-06 | Hard bop | `2lBjgH64WQGaEUtJhXJ9R6` | [1](https://en.wikipedia.org/wiki/The_Tenor_Scene) [2](https://en.wikipedia.org/wiki/The_Midnight_Show_(album)) [3](https://en.wikipedia.org/wiki/The_First_Set) |
| Epistrophy | Epistrophy | Jazzland JLP 44 Lookin' at Monk!, 1961 | 1961-02-07 | Hard bop | `1Tzm6ULS97cfABN1P8wgZH` | [1](https://en.wikipedia.org/wiki/Lookin'_at_Monk!) |
| Rhythm-A-Ning | Rhythm-a-Ning | Jazzland JLP 44 Lookin' at Monk!, 1961 | 1961-02-07 | Hard bop | `4SqUPY99YMOkyr80xM8dzN` | [1](https://en.wikipedia.org/wiki/Lookin'_at_Monk!) |
| Ruby My Dear | Ruby My Dear | Jazzland JLP 44 Lookin' at Monk!, 1961 | 1961-02-07 | Hard bop | `1Yn7ap8ahy3HO1zBQROnIZ` | [1](https://en.wikipedia.org/wiki/Lookin'_at_Monk!) |
| All of You | All of You | King LP 606 Uptown, 1958 | 1958-06-14 | Soul jazz | `2jJVbAOZ8kPIM4QlzAGU77` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Fine and Dandy | Fine and Dandy | Roulette R-52019, 1959 | 1958-03 | Soul jazz | `7lK7myTrx0qbXsbk1c3DZR` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Broadway | Broadway | Roulette R-52007, 1958 | 1957-12-19 | Mainstream jazz | `51rt3gTxBXaOre3cbyTRj9` | [1](https://www.jazzdisco.org/shirley-scott/discography/) [2](https://en.wikipedia.org/wiki/Count_Basie_Presents_Eddie_Davis_Trio_%2B_Joe_Newman) |
| Broadway | Broadway | Riverside RLP 9372 Jawbreakers, 1962 | 1962-04-18 | Mainstream jazz | `3bFudOdndaOurBEqIRPi6z` | [1](https://en.wikipedia.org/wiki/Jawbreakers_(album)) |
| Broadway | Broadway | Enja 4048 Jaw's Blues, 1986 | 1981-02-11 | Mainstream jazz | `1VWPzZExqOkkdyU1Snum1l` | [1](https://en.wikipedia.org/wiki/Jaw's_Blues) |
| I Wished on the Moon | I Wished on the Moon | Moodsville MVLP 30 Misty, 1963 | 1960-04-12 | Soul jazz | `6Uy3IDiKJaUP8ObdpCOJxK` | [1](https://www.jazzdisco.org/shirley-scott/discography/) [2](https://en.wikipedia.org/wiki/Misty_(Eddie_%22Lockjaw%22_Davis_album)) |
| I Wished on the Moon | I Wished on the Moon | Jazzland JLP 69 Tough Tenor Favorites, 1962 | 1962-02-05 | Hard bop | `7crJYLvfYEux2c6W7d5gM8` | [1](https://en.wikipedia.org/wiki/Tough_Tenor_Favorites) |
| From This Moment On | From This Moment On | King LP 599 Big Beat Jazz, 1958 | 1957-02-05 | Soul jazz | `11xBADJ1No9qhoUv0wY8Og` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| From This Moment On | From This Moment On | Jazzland JLP 69 Tough Tenor Favorites, 1962 | 1962-02-05 | Hard bop | `3tgYpyX86hGlfFwCgGgFHk` | [1](https://en.wikipedia.org/wiki/Tough_Tenor_Favorites) |
| Too Close for Comfort | Too Close for Comfort | Prestige PRLP 7154 "Jaws", 1959 | 1958-09-12 | Soul jazz | `5FyA2JE1OkYKIyQMzm9565` | [1](https://www.jazzdisco.org/shirley-scott/discography/) [2](https://en.wikipedia.org/wiki/Jaws_(album)) |
| This Time the Dream’s on Me | This Time the Dream's on Me | Roulette R-52019, 1959 | 1958-03 | Soul jazz | `4KO2SrIvyJvfKqmF1c9cn9` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| If I Were a Bell | If I Were a Bell | King LP 606 Uptown, 1958 | 1958-06-14 | Soul jazz | `6MLwYfAwNz3m35FJfesNz7` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Our Delight | Our Delight | Prestige PRLP 7171 Jaws in Orbit, 1959 | 1959-05-01 | Soul jazz | `1iABwp09iP30Z3WQqP3T2h` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Our Delight | Our Delight | Prestige PRLP 7191 The Tenor Scene / The Midnight Show | 1961-01-06 | Hard bop | `6ukdO8rad8xLVhCEJ7mL09` | [1](https://en.wikipedia.org/wiki/The_Tenor_Scene) [2](https://en.wikipedia.org/wiki/The_Midnight_Show_(album)) [3](https://en.wikipedia.org/wiki/The_First_Set) |
| In Walked Bud | In Walked Bud | Prestige PRLP 7191 The Tenor Scene / The Midnight Show | 1961-01-06 | Hard bop | `55C8XnSG7brXNeGeUcuM6v` | [1](https://en.wikipedia.org/wiki/The_Tenor_Scene) [2](https://en.wikipedia.org/wiki/The_Midnight_Show_(album)) [3](https://en.wikipedia.org/wiki/The_First_Set) |
| In Walked Bud | In Walked Bud - 2018 Digitally Remastered | Jazzland JLP 44 Lookin' at Monk!, 1961 | 1961-02-07 | Hard bop | `4KkCORMpxHAaTT5f9vgVvy` | [1](https://en.wikipedia.org/wiki/Lookin'_at_Monk!) |
| Four | Four | Riverside RLP 9372 Jawbreakers, 1962 | 1962-04-18 | Mainstream jazz | `4KuNCuMNXlnXxSzg3w1Jw9` | [1](https://en.wikipedia.org/wiki/Jawbreakers_(album)) |
| Canadian Sunset | Canadian Sunset | Roulette R-52019, 1959 | 1958-03 | Soul jazz | `5NA6G3wylNN1tZd1gA4Cir` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Everything I Have Is Yours | Everything I Have Is Yours | Roost RLP 2227 | 1958-05 | Soul jazz | `5myN4gp0wP3EuL3bSOdhpg` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Penthouse Serenade | Penthouse Serenade | Roost RLP 2227 | 1958-05 | Soul jazz | `4suoxv7TY1dpSBec8I7zal` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| How Am I to Know? | How Am I To Know? | Jazzland JLP 69 Tough Tenor Favorites, 1962 | 1962-02-05 | Hard bop | `4YA6x1pKpaPhECYoLNiq8b` | [1](https://en.wikipedia.org/wiki/Tough_Tenor_Favorites) |
| It’s a Blue World | It's A Blue World - Remastered 1991 | Prestige, Smokin' | 1958-09-12 | Soul jazz | `5M76nEfkkHenopJ6rtaMEH` | [1](https://www.jazzdisco.org/shirley-scott/discography/) [2](https://en.wikipedia.org/wiki/Jaws_(album)) |
| Serenade in Blue | Serenade in Blue | Moodsville MVLP 4, 1960 | 1960-01-31 | Mainstream jazz | `4eRzgg25ACwyey1aS8UVFY` | [1](https://www.jazzdisco.org/shirley-scott/discography/) [2](https://en.wikipedia.org/wiki/Eddie_%22Lockjaw%22_Davis_with_Shirley_Scott) |
| Day by Day | Day By Day | Roost RLP 2227 | 1958-05 | Soul jazz | `0iUsEXGCE0J71ncMTMfc99` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |
| Day by Day | Day By Day | Prestige PR 7269 Trackin' / I Only Have Eyes for You, 1963 | 1962-11-15 | Soul jazz | `4SNZzj5ljJCt0YGmaxc3nb` | [1](https://en.wikipedia.org/wiki/Trackin'_(album)) [2](https://en.wikipedia.org/wiki/I_Only_Have_Eyes_for_You_(Eddie_%22Lockjaw%22_Davis_album)) |
| Robbin’s Nest | Robbins Nest | Prestige PRLP 7191 The Tenor Scene / The Midnight Show | 1961-01-06 | Hard bop | `651ifbE9wfECdwk1SgxeE8` | [1](https://en.wikipedia.org/wiki/The_Tenor_Scene) [2](https://en.wikipedia.org/wiki/The_Midnight_Show_(album)) [3](https://en.wikipedia.org/wiki/The_First_Set) |
| Robbin’s Nest | Robbins Nest | Prestige PR 7269 Trackin' / I Only Have Eyes for You, 1963 | 1962-11-15 | Soul jazz | `68E006QApcWsewXKSRsRLp` | [1](https://en.wikipedia.org/wiki/Trackin'_(album)) [2](https://en.wikipedia.org/wiki/I_Only_Have_Eyes_for_You_(Eddie_%22Lockjaw%22_Davis_album)) |
| On a Clear Day (You Can See Forever) | On a Clear Day (You Can See Forever) [From "On a Clear Day You Can See Forever"] | RCA Victor LSP-3680 Lock, the Fox, 1966 | 1966-06-21 | Mainstream jazz | `59ZzYfI7VekE2ZyeVTTz0I` | [1](https://en.wikipedia.org/wiki/Lock,_the_Fox) |
| On a Clear Day (You Can See Forever) | On A Clear Day (You Can See Forever) - Remastered 1991 | Pablo 2310 779 Straight Ahead, 1976 | 1976-05-03 | Mainstream jazz | `6awPZLLFQHisutRz6SVGEr` | [1](https://en.wikipedia.org/wiki/Straight_Ahead_(Eddie_%22Lockjaw%22_Davis_album)) |
| Marie | Marie | Roulette R-52007, 1958 | 1957-12-19 | Mainstream jazz | `288et9GEVXxkMHCwJXmtXO` | [1](https://www.jazzdisco.org/shirley-scott/discography/) [2](https://en.wikipedia.org/wiki/Count_Basie_Presents_Eddie_Davis_Trio_%2B_Joe_Newman) |
| Snowfall | Snowfall | Roulette R-52019, 1959 | 1958-03 | Soul jazz | `0zLlF2eHwg7YiheuiJ9mpG` | [1](https://www.jazzdisco.org/shirley-scott/discography/) |

Left out:

- All The Things You Are (The Battle of Birdland (1954)): 1954 Birdland live (8:23) not on Spotify; the 2:31 King-era tracks are of unconfirmed date
- Blue And Sentimental (Jaws Strikes Again (1976-01-21)): no Spotify result
- Blues In The Night (Jazz With A Beat (1956-07-16)): no Spotify result (King Records 1956 Davis trio)
- But Beautiful (Jaw's Blues (1981-02-11)): only the 1958 Cookbook take found
- Bye Bye Blackbird (The Fox & The Hounds (1967)): no Spotify track that can be matched to this session (only other sessions, live/remake versions or unrelated artists)
- Day By Day (The Fox & The Hounds (1967)): no Spotify track that can be matched to this session (only other sessions, live/remake versions or unrelated artists)
- Don't Blame Me (The Battle of Birdland (1954)): 1954 Birdland live not found on Spotify; the 3:52 studio track is used for the 1957 Basie-presents session instead
- Don't Worry 'Bout Me (Jaws Strikes Again (1976-01-21)): Spotify only has other recordings of the song (1958 Roost, 1975 live); the Black & Blue 1976 track was not found
- Four (All Of Me (1983-08-23)): only the 1962 Jawbreakers take (3:36) and "Fourmost" found; the 1983 SteepleChase Four was not found
- From This Moment On (Misty (1960-04-12)): only the 1962 Tough Tenor Favorites version found; no 1960 Moodsville take
- I Can't Get Started (The Battle of Birdland (1954)): 1954 Birdland live (7:21) not on Spotify; found only later versions
- I Remember You (The Fox & The Hounds (1967)): no Spotify track that can be matched to this session (only other sessions, live/remake versions or unrelated artists)
- I Wished On The Moon (Jazz With A Beat (1957-01-22)): Spotify tracks are the 1960 Prestige take (4:59) and the 1962 quintet; the 1957 King take was not found
- I Wished On The Moon (The Fox & The Hounds (1967)): no Spotify track that can be matched to this session (only other sessions, live/remake versions or unrelated artists)
- If I Had You (Tough Tenors Again 'n' Again (1970-04-24)): only the 1960 Battle Stations take found; the 1970 MPS Tough Tenors Again track was not found
- I'll Remember April (Jaw's Blues (1981-02-11)): only the 1960/1961 versions found
- It Ain't Necessarily So (Jazz With A Beat (1957-02-05)): no Spotify result
- Out Of Nowhere (The Fox & The Hounds (1967)): no Spotify track that can be matched to this session (only other sessions, live/remake versions or unrelated artists)
- Out Of Nowhere (The Heavy Hitter (1979-01-18)): Spotify track is the medley "Old Folks / Out Of Nowhere"; not a plain version of the tune
- People Will Say We're In Love (The Fox & The Hounds (1967)): no Spotify track that can be matched to this session (only other sessions, live/remake versions or unrelated artists)
- Speak Low (Jazz With A Beat (1957-01-22)): only the 1960 Prestige take (6:52) found; the 1957 King Speak Low was not found
- Star Eyes (Afro-Jaws (1960-05)): Afro-Jaws track on Spotify is a 1:15 fragment; other 6:17-6:22 tracks (Cal Tjader compilation / "Wild Rice") not confirmed as the same take
- Stompin' At The Savoy (Jaws Strikes Again (1976-01-21)): only live 1975/1978/1983 versions found
- Teach Me Tonight (Jazz With A Beat (1956-07-16)): no Spotify result (King Records 1956 Davis trio)
- The Man I Love (Jaws Strikes Again (1976-01-21)): only the 1960 Moodsville and 1975 live versions found
- Well You Needn't (The First Set (1961-01-06)): only the 1961-02-07 studio version found; the Minton's live take was not found
- When Your Lover Has Gone (The Fox & The Hounds (1967)): no Spotify track that can be matched to this session (only other sessions, live/remake versions or unrelated artists)
- Other Davis repertoire (Jaws, The Chef, Light and Lovely, Bingo Domingo, Goin' to the Meetin', Trane Whistle, The Stolen Moment, Leapin' on Lenox, etc.): not in the catalog
- Fox & the Hounds (RCA 1967): I Wished On The Moon, When Your Lover Has Gone, People Will Say We're In Love, Day By Day, Bye Bye Blackbird, I Remember You, Out Of Nowhere (RCA Victor, 1967): no matching Spotify tracks (only other-session versions of the same songs)
- Davis as sideman: Count Basie 1952-67, Al Smith/Mildred Anderson Bluesville 1959-60, Tiny Grimes, Arnett Cobb, Red Garland (blue-room, wonder-why already in catalog): led by others; left to those artists
- Cross-artist overlap: the Johnny Griffin/Davis two-tenor records (Tough Tenors, Griff & Lock, Tenor Scene, Lookin' at Monk, Blues Up & Down, Tough Tenor Favorites, Battle Stations) are credited to both leaders; a Griffin pass may find them too (merge by Spotify id). Very Saxy (Lester Leaps In) is shared with Hawkins/Tate/Cobb

## Jay McShann

- MusicBrainz: https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94
- Notes: Kansas City pianist/bandleader (1916-2006). Sources: MusicBrainz (release and recording-level session dates/places), Wikipedia album pages (year-level dates), plosin.com Charlie Parker session pages (KFBI Wichita 1940-11-30 / 12-02). DAHR, Discogs, AllMusic, jazzmusicarchives were blocked (403), so the 1940s-50s Decca/Mercury sides are undated here. Spotify: 10 added; searching stopped at line 26 of the query queue when Spotify returned QUOTA_EXCEEDED again (11/26 about 20,000 s), so about 70 dated candidates (query lines in work-mcshann-page/q-rest.txt, lines 27-101) are listed in rejected as not searched, with dates. Kansas City Joys and Crazy Legs & Friday Strut (Sackville) are not on Spotify. Spotify requests used: about 13 on 11/25 plus about 30 on 11/26 (all queries, McShann and Page).
- Added: 10 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Body and Soul | Body and Soul | Unissued KFBI acetate; first issued on Onyx 221, 1974 | 1940-11-30 | Swing | `23sZlNqAtJuJAXiBRvvHpA` | [1](https://www.plosin.com/milesAhead/BirdSessions.aspx?s=401130) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| Honeysuckle Rose | Honeysuckle Rose | Unissued KFBI acetate; first issued on Onyx 221, 1974 | 1940-12-02 | Swing | `6vCjTYkVfMn1HiDY5I1NQ3` | [1](https://plosin.com/MilesAhead/BirdSessions.aspx?s=401202) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| Honeysuckle Rose | Honeysuckle Rose | Sackville 3019 A Tribute to Fats Waller, 1978 (reissued on Solos & Duets) | 1978 | Mainstream jazz | `7JuWJfWYvynxG0QX5wtbxR` | [1](https://en.wikipedia.org/wiki/A_Tribute_to_Fats_Waller) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| Oh, Lady Be Good! | Oh, Lady Be Good | Unissued KFBI acetate; first issued on Onyx 221, 1974 | 1940-12-02 | Swing | `43ToDyZmUuCCCBL73DMTY9` | [1](https://plosin.com/MilesAhead/BirdSessions.aspx?s=401202) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| Ain’t Misbehavin’ | Ain't Misbehavin' | Atlantic SD-8804, 1979 | 1978 | Mainstream jazz | `5UBOhbo0318ataGolCDR1e` | [1](https://en.wikipedia.org/wiki/The_Big_Apple_Bash) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| Georgia on My Mind | Georgia on My Mind | Atlantic SD-8804, 1979 | 1978 | Mainstream jazz | `1rF3QsAhIoojEP85b2P7rQ` | [1](https://en.wikipedia.org/wiki/The_Big_Apple_Bash) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| I’ve Found a New Baby | I Found a New Baby | Unissued KFBI acetate; first issued on Onyx 221, 1974 | 1940-11-30 | Swing | `2akcetwbvtizDK4vQNt45M` | [1](https://www.plosin.com/milesAhead/BirdSessions.aspx?s=401130) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| Coquette | Coquette | Unissued KFBI acetate; first issued on Onyx 221, 1974 | 1940-12-02 | Swing | `2lKoKVnamqPUj8uVsu93Cm` | [1](https://plosin.com/MilesAhead/BirdSessions.aspx?s=401202) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| Jumpin’ At the Woodside | Jumpin' at the Woodside | Atlantic SD-8800, 1978 | 1977-06-29 | Mainstream jazz | `57jBS0TBM802QEbePGcX10` | [1](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) [2](https://en.wikipedia.org/wiki/The_Last_of_the_Blue_Devils_(album)) [3](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| Kansas City | Kansas City | Atlantic SD-8800, 1978 | 1977-06-29 | Mainstream jazz | `2KN5iLbfcZ8FBzl56c0q1q` | [1](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) [2](https://en.wikipedia.org/wiki/The_Last_of_the_Blue_Devils_(album)) [3](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |

Left out:

- Moten Swing (Wichita 1940-12-02): Only Spotify copy found is 3:00 (Decca-era 1944 take, MB Classics 1944-46 3:01), not the 2:47 KFBI acetate; no matching track.
- Every Tub (every-tub--jay-mcshann-1976): searched on Spotify (title+artist+album), no match: that album is not on Spotify. Dated 1976-03-19, Downtown Sound Studio NYC (MB recording rels); release Kansas City Joys (Sonet), credited Buddy Tate/Paul Quinichette/Jay McShann. Query line saved in work-mcshann-page/q-mcs.txt.
- Time Out (time-out--jay-mcshann-1976): searched on Spotify (title+artist+album), no match: that album is not on Spotify. Dated 1976-03-19, Downtown Sound Studio NYC (MB recording rels); release Kansas City Joys (Sonet), credited Buddy Tate/Paul Quinichette/Jay McShann. Query line saved in work-mcshann-page/q-mcs.txt.
- Tickle Toe (tickle-toe--jay-mcshann-1976): searched on Spotify (title+artist+album), no match: that album is not on Spotify. Dated 1976-03-19, Downtown Sound Studio NYC (MB recording rels); release Kansas City Joys (Sonet), credited Buddy Tate/Paul Quinichette/Jay McShann. Query line saved in work-mcshann-page/q-mcs.txt.
- My Melancholy Baby (my-melancholy-baby--jay-mcshann-1976): searched on Spotify (title+artist+album), no match: that album is not on Spotify. Dated 1976-07-01, Thunder Sound Toronto (MB); release Crazy Legs & Friday Strut, Sackville 3011. Query line saved in work-mcshann-page/q-mcs.txt.
- Say It Isn't So (say-it-isnt-so--jay-mcshann-1976): searched on Spotify (title+artist+album), no match: that album is not on Spotify. Dated 1976-07-01, Thunder Sound Toronto (MB); release Crazy Legs & Friday Strut, Sackville 3011. Query line saved in work-mcshann-page/q-mcs.txt.
- Gee Baby Ain't I Good to You (1980) etc. all other McShann Decca/Mercury/Capitol sides (Confessin' the Blues, Hootie Blues, Vine Street Boogie, Swingmatism, Jumpin' the Blues, Dexter Blues...): not in catalog
- 1940s/50s McShann sides of catalog tunes (On the Sunny Side of the Street, I Want a Little Girl, Trouble in Mind, Moten Swing on Classics 1944-46 / Kansas City Blues 1944-49; Sutton/Stride Piano Summit; Paris All-Star Blues 1991; Marian McPartland Piano Jazz; Best of Friends; Goin' to Kansas City 2003; Hootie Blues 2001; My Baby with the Black Dress On 1998; Slim Gaillard 1982; I Giganti del Jazz): no session date found in a readable source (DAHR blocked, jazzmusicarchives/Discogs blocked) or sideman/compilation; not searched
- After Hours (Copenhagen 1977): duplicate of existing after-hours--jay-mcshann-1977

## Jay McShann (follow-up pass)

- MusicBrainz: https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94
- Notes: Spotify step for the 75 dated candidates left unsearched in jay-mcshann.json. Dates, places and release data are those in the earlier entries (Wikipedia album pages, MusicBrainz); Spotify matches were checked by title, credited artists, album and track length against the MusicBrainz track lengths of the original releases (mcs.cands). The 1978 Sackville solo/duo albums exist on Spotify only as the compilation Solos & Duets (Jay McShann, Don Thompson). Not on Spotify: Piano Giants vol. 2, Swingmatism, Cafe des Copains, Blowin' in from K.C. Several same-title Spotify tracks from other sessions (Warm 1991, Sutton 1989 for the 1983 Indiana) were rejected. Keys of the 1982 and 1983 Cafe des Copains / Swingmatism sides remain unmatched.
- Added: 53 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| ’Round Midnight | 'Round Midnight | Sackville 3021 Kansas City Hustle, 1978 (reissued on Solos & Duets) | 1978 | Mainstream jazz | `42no2LqCNtD0ZrwvYq2PRm` | [1](https://en.wikipedia.org/wiki/Kansas_City_Hustle_(album)) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| Willow Weep for Me | Willow Weep for Me | Sackville 3021 Kansas City Hustle, 1978 (reissued on Solos & Duets) | 1978 | Mainstream jazz | `3dHd4HblE5GGYtUKzPcvue` | [1](https://en.wikipedia.org/wiki/Kansas_City_Hustle_(album)) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| Sweet Georgia Brown | Sweet Georgia Brown | Chiaroscuro CRD, 1989 (Last of the Whorehouse Piano Players) | 1989 | Mainstream jazz | `2aLEiorZyBmgvQJrGxw7rg` | [1](https://en.wikipedia.org/wiki/The_Last_of_the_Whorehouse_Piano_Players) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| In a Sentimental Mood | In A Sentimental Mood | Reservoir RSRCD-124 The Missouri Connection, 1993 | 1992-09-14 | Mainstream jazz | `7uos4XqLfqyoBqmcMwSWF9` | [1](https://en.wikipedia.org/wiki/The_Missouri_Connection) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| St. Louis Blues | St. Louis Blues | Chaz Jazz CJ-103/104, 1979 (Chiaroscuro CD: Last of the Whorehouse Piano Players, The Original Sessions) | 1979 | Mainstream jazz | `4dnDIrik91C5ySIaOuuOAZ` | [1](https://en.wikipedia.org/wiki/The_Last_of_the_Whorehouse_Piano_Players) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| After You’ve Gone | After You've Gone | Chaz Jazz CJ-103/104, 1979 (Chiaroscuro CD: Last of the Whorehouse Piano Players, The Original Sessions) | 1979 | Mainstream jazz | `1mwYpWMY135JnOYiyoj0Rh` | [1](https://en.wikipedia.org/wiki/The_Last_of_the_Whorehouse_Piano_Players) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| Sweet Lorraine | Sweet Lorraine | Chiaroscuro CRD-320 Some Blues, 1993 | 1990-02-02 | Mainstream jazz | `48GdbtTTJfGCMG2XJ5qO7i` | [1](https://en.wikipedia.org/wiki/Some_Blues_(Jay_McShann_album)) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| Sweet Lorraine | Sweet Lorraine | Reservoir RSRCD-124 The Missouri Connection, 1993 | 1992-09-14 | Mainstream jazz | `1CJ8jn3dCwityoDUdiWlco` | [1](https://en.wikipedia.org/wiki/The_Missouri_Connection) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| Indiana (Back Home Again in Indiana) | Indiana | Chiaroscuro CRD, 1989 (Last of the Whorehouse Piano Players) | 1989 | Mainstream jazz | `1Y9lw3oHUaB73tnwCfOssW` | [1](https://en.wikipedia.org/wiki/The_Last_of_the_Whorehouse_Piano_Players) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| There Will Never Be Another You | There Will Never Be Another You | Reservoir RSRCD-124 The Missouri Connection, 1993 | 1992-09-14 | Mainstream jazz | `3FVC0OHuV0BVWJtcBL5lXB` | [1](https://en.wikipedia.org/wiki/The_Missouri_Connection) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| Georgia on My Mind | Georgia on My Mind | Sackville 3035 Just a Lucky So and So, 1983 | 1983-08-24 | Mainstream jazz | `3I8OBUrwapCJ5PsAXzQptR` | [1](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| On the Sunny Side of the Street | On the Sunny Side Of The Street | Chiaroscuro CRD, 1989 (Last of the Whorehouse Piano Players) | 1989 | Mainstream jazz | `7o7xea0NUiTvVRVWe47Rpf` | [1](https://en.wikipedia.org/wiki/The_Last_of_the_Whorehouse_Piano_Players) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| All of Me | All Of Me | Chaz Jazz CJ-103/104, 1979 (Chiaroscuro CD: Last of the Whorehouse Piano Players, The Original Sessions) | 1979 | Mainstream jazz | `1y8sege3gTHfURVIXbRAeP` | [1](https://en.wikipedia.org/wiki/The_Last_of_the_Whorehouse_Piano_Players) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| All of Me | All Of Me | Reservoir RSRCD-124 The Missouri Connection, 1993 | 1992-09-14 | Mainstream jazz | `4bGqAOxdfc8bob2SdkLTy3` | [1](https://en.wikipedia.org/wiki/The_Missouri_Connection) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| I Got Rhythm | I Got Rhythm | Chaz Jazz CJ-103/104, 1979 (Chiaroscuro CD: Last of the Whorehouse Piano Players, The Original Sessions) | 1979 | Mainstream jazz | `3vTBl0Y9naG5FfCIqkqfiX` | [1](https://en.wikipedia.org/wiki/The_Last_of_the_Whorehouse_Piano_Players) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| I’ve Found a New Baby | I've Found A New Baby | Chiaroscuro CRD, 1989 (Last of the Whorehouse Piano Players) | 1989 | Mainstream jazz | `4zTmJ0NjD5gGu35DtL6NMU` | [1](https://en.wikipedia.org/wiki/The_Last_of_the_Whorehouse_Piano_Players) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| Smoke Gets in Your Eyes | Smoke Gets In Your Eyes | Chiaroscuro CRD-320 Some Blues, 1993 | 1992-09-16 | Mainstream jazz | `3UmMzC4lKHX9clM9ocBDfH` | [1](https://en.wikipedia.org/wiki/Some_Blues_(Jay_McShann_album)) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| Don’t Get Around Much Anymore | Don't Get Around Much Anymore | Sackville 3021 Kansas City Hustle, 1978 (reissued on Solos & Duets) | 1978 | Mainstream jazz | `5gCfCYCPOZiZtbdn6ICzgc` | [1](https://en.wikipedia.org/wiki/Kansas_City_Hustle_(album)) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| Gee Baby, Ain’t I Good to You | Gee Baby Ain't I Good to You | Sackville 3025 Tuxedo Junction, 1980 (reissued on Solos & Duets) | 1980-08-24 | Mainstream jazz | `2ryRkZBP7eYks7AunDe6B2` | [1](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| Gee Baby, Ain’t I Good to You | Gee Baby Ain'T I Good To You | Chiaroscuro CRD-320 Some Blues, 1993 | 1990-02-02 | Mainstream jazz | `7pIYRKfBNIlGIaWVzTcz8R` | [1](https://en.wikipedia.org/wiki/Some_Blues_(Jay_McShann_album)) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| Gee Baby, Ain’t I Good to You | Gee Baby Ain't I Good To You | RCA Victor LPM-1639 Goin' to Kansas City Blues, 1958 | 1957-12-05 | Rhythm and blues | `1S04GFhvzwPGQW4OibUcWJ` | [1](https://en.wikipedia.org/wiki/Goin%27_to_Kansas_City_Blues) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| Squeeze Me | Squeeze Me | Sackville 3019 A Tribute to Fats Waller, 1978 (reissued on Solos & Duets) | 1978 | Mainstream jazz | `7EtxOQQ3bIvCiV6Y89GCn7` | [1](https://en.wikipedia.org/wiki/A_Tribute_to_Fats_Waller) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| I’m Getting Sentimental Over You | I'm Getting Sentimental over You | Reservoir RSRCD-124 The Missouri Connection, 1993 | 1992-09-14 | Mainstream jazz | `0hgj6iKcgWnntqvPgsamke` | [1](https://en.wikipedia.org/wiki/The_Missouri_Connection) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| Basin Street Blues | Basin Street Blues | Sackville 3035 Just a Lucky So and So, 1983 | 1983-08-24 | Mainstream jazz | `3h9rf29cKbj5uyhATrj5pk` | [1](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| Rosetta | Rosetta | Chaz Jazz CJ-103/104, 1979 (Chiaroscuro CD: Last of the Whorehouse Piano Players, The Original Sessions) | 1979 | Mainstream jazz | `6MPlj8XQ5talK6b2GeqFJG` | [1](https://en.wikipedia.org/wiki/The_Last_of_the_Whorehouse_Piano_Players) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| Baby Won’t You Please Come Home | Baby Won't You Please Come Home | Sackville 3021 Kansas City Hustle, 1978 (reissued on Solos & Duets) | 1978 | Mainstream jazz | `3F1EDzkmwQIpmEM62BDZO7` | [1](https://en.wikipedia.org/wiki/Kansas_City_Hustle_(album)) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| Crazy Rhythm | Crazy Rhythm | Chiaroscuro CRD, 1989 (Last of the Whorehouse Piano Players) | 1989 | Mainstream jazz | `3mnx73aQTNyialwzyqzyOC` | [1](https://en.wikipedia.org/wiki/The_Last_of_the_Whorehouse_Piano_Players) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| The Christmas Song | The Christmas Song | Sackville Jim & Jay's Christmas, 1993 | 1992-11-08 | Mainstream jazz | `7uoxEBZXYkUlg5kQSdQGaY` | [1](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| Until the Real Thing Comes Along | Until the Real Thing Comes Along | RCA Victor LPM-1639 Goin' to Kansas City Blues, 1958 | 1957-12-05 | Rhythm and blues | `3y7Ts7Vo0tyLyBxxrf2Dop` | [1](https://en.wikipedia.org/wiki/Goin%27_to_Kansas_City_Blues) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| ‘Deed I Do | Deed I Do | Chiaroscuro CRD, 1989 (Last of the Whorehouse Piano Players) | 1989 | Mainstream jazz | `5NpQaJQiF0GrsWTwi4vgee` | [1](https://en.wikipedia.org/wiki/The_Last_of_the_Whorehouse_Piano_Players) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| I Want a Little Girl | I Want A Little Girl | Chiaroscuro CRD-320 Some Blues, 1993 | 1992-08-08 | Mainstream jazz | `4VN9yYTxCYVA1ADUr4KrBX` | [1](https://en.wikipedia.org/wiki/Some_Blues_(Jay_McShann_album)) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| I Want a Little Girl | I Want A Little Girl | Stony Plain Hootie's Jumpin' Blues, 1997 | 1996-08-09 | Jump blues | `1jHwX43mTh8BZGqrq2qdzU` | [1](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) [2](https://en.wikipedia.org/wiki/Hootie%27s_Jumpin%27_Blues) |
| I’m Just a Lucky So and So | I'm Just A Lucky So And So | Reservoir RSRCD-124 The Missouri Connection, 1993 | 1992-09-14 | Mainstream jazz | `36wyAGoYs2B6ZYjco6yJCK` | [1](https://en.wikipedia.org/wiki/The_Missouri_Connection) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| What Am I Here For | What Am I Here For | Reservoir RSRCD-124 The Missouri Connection, 1993 | 1992-09-14 | Mainstream jazz | `1EZNtqXFdJus9r99RBhIXd` | [1](https://en.wikipedia.org/wiki/The_Missouri_Connection) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| Keepin’ Out of Mischief Now | Keepin' out of Mischief Now | Sackville 3019 A Tribute to Fats Waller, 1978 (reissued on Solos & Duets) | 1978 | Mainstream jazz | `5cwR0tIhNEpqURxrrbbhFH` | [1](https://en.wikipedia.org/wiki/A_Tribute_to_Fats_Waller) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| White Christmas | White Christmas | Sackville Jim & Jay's Christmas, 1993 | 1992-11-08 | Mainstream jazz | `26zfiZdrwVq1zeaZ0NYV2p` | [1](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| Trouble in Mind | Trouble In Mind | Sackville 3028 Saturday Night Function, 1981 | 1981-06-10 | Mainstream jazz | `62JQQkEhHYoDKli7Ais065` | [1](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) [2](https://en.wikipedia.org/wiki/Saturday_Night_Function) |
| I Ain’t Got Nobody (and Nobody Cares for Me) | I Ain't Got Nobody | Sackville 3019 A Tribute to Fats Waller, 1978 (reissued on Solos & Duets) | 1978 | Mainstream jazz | `3vHVxHzqsFj3regm9BA2j2` | [1](https://en.wikipedia.org/wiki/A_Tribute_to_Fats_Waller) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| Rockin’ Chair | Rockin' Chair | Sackville 3021 Kansas City Hustle, 1978 (reissued on Solos & Duets) | 1978 | Mainstream jazz | `4syRmSNSZUs9zcpbiENLWc` | [1](https://en.wikipedia.org/wiki/Kansas_City_Hustle_(album)) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| Russian Lullaby | Russian Lullaby | Sackville 3028 Saturday Night Function, 1981 | 1981-06-10 | Mainstream jazz | `0UtiJF3Y3ahG14f8M7wsAc` | [1](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) [2](https://en.wikipedia.org/wiki/Saturday_Night_Function) |
| Am I Blue | Am I Blue | Chaz Jazz CJ-103/104, 1979 (Chiaroscuro CD: Last of the Whorehouse Piano Players, The Original Sessions) | 1979 | Mainstream jazz | `4twe8O67v8eNvXFB9jhO5x` | [1](https://en.wikipedia.org/wiki/The_Last_of_the_Whorehouse_Piano_Players) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| I’m Gonna Sit Right Down and Write Myself a Letter | I'm Gonna Sit Right Down and Write Myself a Letter | Sackville 3019 A Tribute to Fats Waller, 1978 (reissued on Solos & Duets) | 1978 | Mainstream jazz | `443giFjjJ9KLVFMVinUm6L` | [1](https://en.wikipedia.org/wiki/A_Tribute_to_Fats_Waller) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| I’m Gonna Sit Right Down and Write Myself a Letter | I'm Gonna Sit Right Down And Write Myself A Letter | Chiaroscuro CRD-320 Some Blues, 1993 | 1990-02-02 | Mainstream jazz | `7GXyzd42lhMSBdgPiFCf4i` | [1](https://en.wikipedia.org/wiki/Some_Blues_(Jay_McShann_album)) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| Then I’ll Be Tired of You | Then I'll Be Tired of You | Sackville 3019 A Tribute to Fats Waller, 1978 (reissued on Solos & Duets) | 1978 | Mainstream jazz | `6Kaos7ilW3Y6otENjSkSdq` | [1](https://en.wikipedia.org/wiki/A_Tribute_to_Fats_Waller) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| Lulu’s Back in Town | Lulu's Back in Town | Sackville 3019 A Tribute to Fats Waller, 1978 (reissued on Solos & Duets) | 1978 | Mainstream jazz | `6gORYRrUp6XKo0X07SFGlV` | [1](https://en.wikipedia.org/wiki/A_Tribute_to_Fats_Waller) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| Red Sails in the Sunset | Red Sails In the Sunset | Sackville 3035 Just a Lucky So and So, 1983 | 1983-08-24 | Mainstream jazz | `2VGy3mJaBg1NGdGXFs6gR4` | [1](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| Cherry | Cherry | Chiaroscuro CRD, 1989 (Last of the Whorehouse Piano Players) | 1989 | Mainstream jazz | `0l7tLP7WLBos0AXmi1h0O3` | [1](https://en.wikipedia.org/wiki/The_Last_of_the_Whorehouse_Piano_Players) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| Please Don’t Talk About Me When I’m Gone | Please Don't Talk About Me When I'm Gone | Chaz Jazz CJ-103/104, 1979 (Chiaroscuro CD: Last of the Whorehouse Piano Players, The Original Sessions) | 1979 | Mainstream jazz | `6LYlOrhl77OkAzJh4xjBEY` | [1](https://en.wikipedia.org/wiki/The_Last_of_the_Whorehouse_Piano_Players) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| Lazy River | Lazy River | Sackville 3035 Just a Lucky So and So, 1983 | 1983-08-24 | Mainstream jazz | `7lZSTg7sB2kyhRD0PhUKz0` | [1](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| Tuxedo Junction | Tuxedo Junction | Sackville 3025 Tuxedo Junction, 1980 (reissued on Solos & Duets) | 1980-08-24 | Mainstream jazz | `14Fws6O3NZD2Z4weutbv9k` | [1](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| Reflections | Reflections | Reservoir RSRCD-124 The Missouri Connection, 1993 | 1992-09-14 | Mainstream jazz | `0bgFXXUizpjZpyolgCsFJH` | [1](https://en.wikipedia.org/wiki/The_Missouri_Connection) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |
| Jive at Five | Jive At Five | Sackville 3028 Saturday Night Function, 1981 | 1981-06-10 | Mainstream jazz | `5776jwsHpFmTSCEzt7xWRp` | [1](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) [2](https://en.wikipedia.org/wiki/Saturday_Night_Function) |
| All My Life | All My Life | Sackville 3019 A Tribute to Fats Waller, 1978 (reissued on Solos & Duets) | 1978 | Mainstream jazz | `3T7qJmmEU71ODLnGehuWQc` | [1](https://en.wikipedia.org/wiki/A_Tribute_to_Fats_Waller) [2](https://musicbrainz.org/artist/3043ab78-07a1-4a2a-9528-c873ceddba94) |

Left out:

- Robbins Nest (robbins-nest--jay-mcshann-1980): Searched: no result on Spotify (album/release not available).
- Ain't Misbehavin' (aint-misbehavin--jay-mcshann-dick-wellstood-1980): Searched: no result on Spotify (album/release not available).
- Indiana (indiana--jay-mcshann-dick-wellstood-1980): Searched: no Piano Giants vol. 2 on Spotify (only an unrelated Basie/Lester Young Indiana).
- Rosalie (rosalie--sackville-all-stars-1981): Searched: only "Rosalie - Alternate" (4:53) on Saturday Night Function; the LP take (4:52) is not separately listed, so the alternate could not be told from the issued take; rejected.
- Am I Blue (am-i-blue--jay-mcshann-1982): Searched: only Am I Blue 5:52 on Warm (1991), a different session (Kansas City Jazz - Warm); Swingmatism (1982-10-20, 5:38) is not on Spotify.
- The Shadow of Your Smile (the-shadow-of-your-smile--jay-mcshann-1982): Searched: no result on Spotify (album/release not available).
- Lullaby of Birdland (lullaby-of-birdland--jay-mcshann-1982): Searched: no result on Spotify (album/release not available).
- All Too Soon (all-too-soon--jay-mcshann-1982): Searched: no result on Spotify (album/release not available).
- The Jeep Is Jumpin' (jeep-is-jumpin--jay-mcshann-1982): Searched: no result on Spotify (album/release not available).
- The Mooche (the-mooche--jay-mcshann-1982): Searched: no result on Spotify (album/release not available).
- If I Could Be With You (if-i-could-be-with-you-one-hour-tonight--joe-thomas-jay-mcshann-1982): Searched: no result on Spotify (album/release not available).
- Exactly Like You (exactly-like-you--jay-mcshann-1983): Searched: only Jim Galloway/Art Hodes live; Cafe des Copains is not on Spotify.
- Autumn in New York (autumn-in-new-york--jay-mcshann-1983): Searched: no result on Spotify (album/release not available).
- Body and Soul (body-and-soul--jay-mcshann-1983): Searched: only the 1940 orchestra Body and Soul (already in catalog); Cafe des Copains is not on Spotify.
- Caravan (caravan--jay-mcshann-1983): Searched: no result on Spotify (album/release not available).
- But Beautiful (but-beautiful--jay-mcshann-1983): Searched: no result on Spotify (album/release not available).
- Indiana (indiana--jay-mcshann-1983): Searched: only the Sutton/McShann 1989 Indiana (3:56) came up; Cafe des Copains (1983-08-17, 3:18) is not on Spotify.
- Night Train (night-train--jay-mcshann-1983): Searched: no result on Spotify (album/release not available).
- On the Trail (on-the-trail--jay-mcshann-1983): Searched: no result on Spotify (album/release not available).
- Watch What Happens (watch-what-happens--jay-mcshann-1983): Searched: no result on Spotify (album/release not available).
- I Cover the Waterfront (i-cover-the-waterfront--jay-mcshann-1983): Searched: no result on Spotify (album/release not available).
- But Not for Me (but-not-for-me--jay-mcshann-1983): Searched: no result on Spotify (album/release not available).

## Hot Lips Page

- MusicBrainz: https://musicbrainz.org/artist/10e5004d-c636-4f6f-8cf6-deefe007764e
- Notes: Trumpeter/vocalist (1908-1954). Sources: MusicBrainz release data, Wikipedia, inabluemood blog (Newman acetates 1940-41), billieholiday.be, DAHR session dates seen via search results (DAHR pages blocked). 11 added: 3 Decca 1953-05-27 sides, 7 Newman Harlem acetates (year-level dates), Ain't She Sweet with Pearl Bailey (1949). St. James Infirmary 1953 had no 4:34 Spotify copy; the Minton's Trumpet Battle album is not on Spotify. Existing catalog already had Page on Gee Baby (Chu Berry 1941), I Would Do Anything, Artie Shaw sides and Baby It's Cold Outside (Pearl Bailey 1949). Spotify requests used: see McShann note for the combined total.
- Added: 11 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Sweet Georgia Brown | Sweet Georgia Brown - Recorded Live in New York, 1940-41 | Private Jerry Newman acetates; first issued on Onyx, After Hours in Harlem (1973) | 1941 | Swing | `3Qu5FJL8VFn9RwJPiSwARc` | [1](https://inabluemood.blogspot.com/2011/02/after-hours-in-harlem-with-hot-lips.html) [2](https://en.wikipedia.org/wiki/Hot_Lips_Page) [3](https://musicbrainz.org/artist/10e5004d-c636-4f6f-8cf6-deefe007764e) |
| St. Louis Blues | St. Louis Blues (05-27-53) | Decca matrices 84618-84621, 1953 (Brunswick BL-54002) | 1953-05-27 | Mainstream jazz | `2TIJQeosIo79N371Tpl9Ry` | [1](https://adp.library.ucsb.edu/index.php/matrix/refer/2000312838) [2](https://adp.library.ucsb.edu/index.php/matrix/detail/2000312835/84618-St._Louis_blues) [3](https://adp.library.ucsb.edu/index.php/matrix/refer/2000312836) [4](https://musicbrainz.org/artist/10e5004d-c636-4f6f-8cf6-deefe007764e) |
| On the Sunny Side of the Street | On The Sunny Side Of The Street (05-27-53) | Decca matrices 84618-84621, 1953 (Brunswick BL-54002) | 1953-05-27 | Mainstream jazz | `6ja1F2Rp5ghWUkvW6BGejy` | [1](https://adp.library.ucsb.edu/index.php/matrix/refer/2000312838) [2](https://adp.library.ucsb.edu/index.php/matrix/detail/2000312835/84618-St._Louis_blues) [3](https://adp.library.ucsb.edu/index.php/matrix/refer/2000312836) [4](https://musicbrainz.org/artist/10e5004d-c636-4f6f-8cf6-deefe007764e) |
| Tea for Two | Tea for Two - Recorded Live in New York, 1940-41 | Private Jerry Newman acetates; first issued on Onyx, After Hours in Harlem (1973) | 1940 | Swing | `3uoIGL71UUDRFOErFfY2xQ` | [1](https://inabluemood.blogspot.com/2011/02/after-hours-in-harlem-with-hot-lips.html) [2](https://en.wikipedia.org/wiki/Hot_Lips_Page) [3](https://musicbrainz.org/artist/10e5004d-c636-4f6f-8cf6-deefe007764e) |
| I Got Rhythm | I Got Rhythm - Recorded Live in New York, 1940-41 | Private Jerry Newman acetates; first issued on Onyx, After Hours in Harlem (1973) | 1940 | Swing | `42ZZYj7liBCOIH0xkA9ebJ` | [1](https://inabluemood.blogspot.com/2011/02/after-hours-in-harlem-with-hot-lips.html) [2](https://en.wikipedia.org/wiki/Hot_Lips_Page) [3](https://musicbrainz.org/artist/10e5004d-c636-4f6f-8cf6-deefe007764e) |
| I’ve Found a New Baby | I've Found a New Baby - Recorded Live in New York, 1940-41 | Private Jerry Newman acetates; first issued on Onyx, After Hours in Harlem (1973) | 1941 | Swing | `3ORd3TcRDRxcbKMoWRLHGL` | [1](https://inabluemood.blogspot.com/2011/02/after-hours-in-harlem-with-hot-lips.html) [2](https://en.wikipedia.org/wiki/Hot_Lips_Page) [3](https://musicbrainz.org/artist/10e5004d-c636-4f6f-8cf6-deefe007764e) |
| Dinah | Dinah - Recorded Live in New York, 1940-41 | Private Jerry Newman acetates; first issued on Onyx, After Hours in Harlem (1973) | 1940 | Swing | `1KbfVMNVTkLLrMDy4Qorxu` | [1](https://inabluemood.blogspot.com/2011/02/after-hours-in-harlem-with-hot-lips.html) [2](https://en.wikipedia.org/wiki/Hot_Lips_Page) [3](https://musicbrainz.org/artist/10e5004d-c636-4f6f-8cf6-deefe007764e) |
| Sheik of Araby | The Sheik of Araby | Decca matrices 84618-84621, 1953 (Brunswick BL-54002) | 1953-05-27 | Mainstream jazz | `3MkOsc496cGYHoRNZEBAGZ` | [1](https://adp.library.ucsb.edu/index.php/matrix/refer/2000312838) [2](https://adp.library.ucsb.edu/index.php/matrix/detail/2000312835/84618-St._Louis_blues) [3](https://adp.library.ucsb.edu/index.php/matrix/refer/2000312836) [4](https://musicbrainz.org/artist/10e5004d-c636-4f6f-8cf6-deefe007764e) |
| I’m in the Mood for Love | I'm in the Mood for Love - Recorded Live in New York, 1940-41 | Private Jerry Newman acetates; first issued on Onyx, After Hours in Harlem (1973) | 1940 | Swing | `524LAl5t00NtDrELhlfvLZ` | [1](https://inabluemood.blogspot.com/2011/02/after-hours-in-harlem-with-hot-lips.html) [2](https://en.wikipedia.org/wiki/Hot_Lips_Page) [3](https://musicbrainz.org/artist/10e5004d-c636-4f6f-8cf6-deefe007764e) |
| Topsy | Topsy - Recorded Live in New York, 1940-41 | Private Jerry Newman acetates; first issued on Onyx, After Hours in Harlem (1973) | 1941 | Swing | `5QyjdMnjwVULKJoxHMu599` | [1](https://inabluemood.blogspot.com/2011/02/after-hours-in-harlem-with-hot-lips.html) [2](https://en.wikipedia.org/wiki/Hot_Lips_Page) [3](https://musicbrainz.org/artist/10e5004d-c636-4f6f-8cf6-deefe007764e) |
| Ain’t She Sweet | Ain't She Sweet? | Columbia/Harmony, 1949 | 1949 | Swing | `6ONjguM8selVtVCEepD5JL` | [1](https://musicbrainz.org/artist/10e5004d-c636-4f6f-8cf6-deefe007764e) [2](https://www.discogs.com/Hot-Lips-Page-1946-1950/release/14436533) |

Left out:

- St. James Infirmary (Decca 84620, 1953-05-27): Dated (DAHR 5/27/1953) and searched, but Spotify only has 6:17-6:22 Hot Lips Page versions (a different, longer recording, or the 1941 Shaw-era take); no 4:34 track found.
- Moten Swing / other McShann 1940 Wichita (Early Bird) tracks Cherokee, Sweet Georgia Brown, Wrap Your Troubles in Dreams: Moten Swing: only Spotify copies are 3:00 (1940s Decca-era) or 6:28 (1987), not the 2:47 KFBI acetate. Cherokee/SGB/Wrap Your Troubles are later 1941-43 radio items, undated here.
- My Melancholy Baby (my-melancholy-baby--page-1941): searched on Spotify, no match: "Trumpet Battle at Minton's" (Minton's 1941) is not on Spotify. 1941 Minton's Playhouse (MB recording rels). Query line saved in work-mcshann-page/q-page.txt.
- Sweet Lorraine (sweet-lorraine--page-1941): searched on Spotify, no match: "Trumpet Battle at Minton's" (Minton's 1941) is not on Spotify. 1941 Minton's Playhouse (MB). Query line saved in work-mcshann-page/q-page.txt.
- Rhythm-a-ning (rhythm-a-ning--page-1941): searched on Spotify, no match: "Trumpet Battle at Minton's" (Minton's 1941) is not on Spotify. 1941 Minton's Playhouse (MB; Monk tune). Query line saved in work-mcshann-page/q-page.txt.
- Stompin' at the Savoy (stompin-at-the-savoy--page-1941): searched on Spotify (title + Charlie Christian/Page), no match; not retried with other album names. 1941-05 Clark Monroe's Uptown House with Charlie Christian (MB title "live, 1941-05"). Query line saved in work-mcshann-page/q-page.txt.
- On the Sunny Side of the Street (on-the-sunny-side-of-the-street--chu-berry-1941): searched: Spotify has Chu Berry Sunny Side at 3:58-4:08, but the session date is uncertain (Spotify labels it "09-?-41", not the 28 Aug 1941 date of the existing Gee Baby entry) and the Page credit could not be verified; rejected.
- Fine and Mellow (fine-and-mellow--billie-holiday-page-1945): searched on Spotify, no match: only Billie Holiday Carnegie Hall 1946/1956 live versions, not the 1945-12-15 Apollo broadcast with Page.
- Honeysuckle Rose, Sweet Georgia Brown, South, Runnin' Wild, Exactly Like You, Baby Won't You Please Come Home, St. Louis Blues etc. (Easy Does It, 2005): undated (no session date in any readable source)
- Limehouse Blues, Indiana, When You're Smiling, I Can't Believe That You're in Love with Me, St. James Infirmary 3:12 (Jump for Joy compilation): undated (DAHR blocked; could not read session dates)
- Baby, It's Cold Outside (Pearl Bailey and Hot Lips Page): duplicate of existing catalog entry baby-its-cold-outside--pearl-bailey-hot-lips-page-1949
- Gee Baby Ain't I Good to You; Blues in the Night; St. James Infirmary (1941): duplicates of existing catalog entries (Chu Berry 1941-08-28; Artie Shaw 1941)
- All of Me (Billie Holiday with Page, 1949-09-10 Art Ford TV show): TV broadcast, Billie Holiday date; not searched
- These Foolish Things; Moten Swing; Somebody Stole My Gal; Muskrat Ramble; Honeysuckle Rose (Sweets, Lips and Lots of Jazz); Body and Soul; Indiana (Harry Edison/Roy Eldridge albums): undated or sideman/various-artists compilations; not pursued
- Other sides (Uncle Sam Blues, Pagin' Mr. Page, Just Another Woman, Harlem Rhumbain' the Blues, La Danse, Huckle Buck, etc.): not in catalog

## Hot Lips Page (follow-up pass)

- MusicBrainz: https://musicbrainz.org/artist/10e5004d-c636-4f6f-8cf6-deefe007764e
- Notes: Spotify step for the one unsearched candidate.
- Added: 0 recordings

Left out:

- All of Me (Billie Holiday with Page, 1949-09-10 Art Ford TV show): Searched: Spotify has only Billie Holiday's Columbia/Eddie Heywood All of Me and Carnegie Hall versions; the 1949 TV broadcast is not on Spotify.

## Arnett Cobb

- MusicBrainz: https://musicbrainz.org/artist/648cb346-c77e-4787-a822-549815b69b75
- Notes: Houston tenor saxophonist (1918-1989). Candidates were found by matching the MusicBrainz release track lists against the catalog and by reading the Wikipedia discography; session dates for the Prestige/Moodsville/Progressive/Muse/Timeless/Fantasy albums come from the 'recorded' fields of the Wikipedia album pages (Arnett_Cobb and the individual album articles). Spotify step done: 26 sides matched from the Prestige 1959-60 sessions (Party Time, Smooth Sailing, Movin' Right Along, More Party Time, Sizzlin', Ballads by Cobb), Arnett Cobb Is Back 1978, Funky Butt 1980 and Show Time 1987, by title, credited artist, album and length against MusicBrainz. The album year on Spotify (e.g. 1960) is the LP release; recording dates are from the Wikipedia album pages.
- Added: 26 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Willow Weep for Me | Willow Weep for Me | Moodsville 11 Ballads by Cobb, 1960 | 1960-11-01 | Mainstream jazz | `6o4BOMSDVFXYUpzYQBCDw5` | [1](https://en.wikipedia.org/wiki/Ballads_by_Cobb) [2](https://en.wikipedia.org/wiki/Arnett_Cobb) [3](https://musicbrainz.org/artist/648cb346-c77e-4787-a822-549815b69b75) |
| Sweet Georgia Brown | Sweet Georgia Brown | Prestige 7226 Sizzlin', 1960 | 1960-11-30 | Mainstream jazz | `2RcdVQMPSNR46fjB6CEcHB` | [1](https://en.wikipedia.org/wiki/Sizzlin%27) [2](https://en.wikipedia.org/wiki/Arnett_Cobb) [3](https://musicbrainz.org/artist/648cb346-c77e-4787-a822-549815b69b75) |
| Sweet Georgia Brown | Sweet Georgia Brown | Progressive PRO 7037 Arnett Cobb Is Back, 1978 | 1978-06-27 | Mainstream jazz | `6Ys3MdGJV5nSgAeI0QMRbb` | [1](https://en.wikipedia.org/wiki/Arnett_Cobb_Is_Back) [2](https://en.wikipedia.org/wiki/Arnett_Cobb) [3](https://musicbrainz.org/artist/648cb346-c77e-4787-a822-549815b69b75) |
| The Way You Look Tonight | The Way You Look Tonight | Prestige 7226 Sizzlin', 1960 | 1960-11-30 | Mainstream jazz | `7D2n4kBnXZHKFFIdEo7SWC` | [1](https://en.wikipedia.org/wiki/Sizzlin%27) [2](https://en.wikipedia.org/wiki/Arnett_Cobb) [3](https://musicbrainz.org/artist/648cb346-c77e-4787-a822-549815b69b75) |
| Georgia on My Mind | Georgia on My Mind | Prestige 7226 Sizzlin', 1960 | 1960-11-30 | Mainstream jazz | `5LzxTYWJIAE20R13MEXEhw` | [1](https://en.wikipedia.org/wiki/Sizzlin%27) [2](https://en.wikipedia.org/wiki/Arnett_Cobb) [3](https://musicbrainz.org/artist/648cb346-c77e-4787-a822-549815b69b75) |
| Georgia on My Mind | Georgia on My Mind | Progressive Funky Butt, 1980 | 1980-01-22 | Mainstream jazz | `13LccrLtCAwxCx1AZrL02P` | [1](https://en.wikipedia.org/wiki/Funky_Butt_(album)) [2](https://en.wikipedia.org/wiki/Arnett_Cobb) [3](https://musicbrainz.org/artist/648cb346-c77e-4787-a822-549815b69b75) |
| Satin Doll | Satin Doll | Progressive Funky Butt, 1980 | 1980-01-22 | Mainstream jazz | `3REzgSbbQ3Peyd3SSGGkQj` | [1](https://en.wikipedia.org/wiki/Funky_Butt_(album)) [2](https://en.wikipedia.org/wiki/Arnett_Cobb) [3](https://musicbrainz.org/artist/648cb346-c77e-4787-a822-549815b69b75) |
| (I Don’t Stand A) Ghost of a Chance | (I Don't Stand) A Ghost Of A Chance | Prestige 7188 Movin' Right Along, 1960 | 1960-02-16 | Mainstream jazz | `2FFNGbEZU40id9QevFDHxW` | [1](https://en.wikipedia.org/wiki/Movin%27_Right_Along_(album)) [2](https://en.wikipedia.org/wiki/Arnett_Cobb) [3](https://musicbrainz.org/artist/648cb346-c77e-4787-a822-549815b69b75) |
| Lover Come Back to Me | Lover Come Back to Me | Prestige 7209 More Party Time, 1960 | 1960-02-16 | Mainstream jazz | `4nomFXtcbyPeBgBuzGSDJS` | [1](https://en.wikipedia.org/wiki/More_Party_Time) [2](https://en.wikipedia.org/wiki/Arnett_Cobb) [3](https://musicbrainz.org/artist/648cb346-c77e-4787-a822-549815b69b75) |
| Darn That Dream | Darn That Dream | Moodsville 11 Ballads by Cobb, 1960 | 1960-11-01 | Mainstream jazz | `2KeXEehf5TjNypcdew541H` | [1](https://en.wikipedia.org/wiki/Ballads_by_Cobb) [2](https://en.wikipedia.org/wiki/Arnett_Cobb) [3](https://musicbrainz.org/artist/648cb346-c77e-4787-a822-549815b69b75) |
| I Got Rhythm | I Got Rhythm | Progressive Funky Butt, 1980 | 1980-01-22 | Mainstream jazz | `2jbg0yUAt87rWpHC95aSko` | [1](https://en.wikipedia.org/wiki/Funky_Butt_(album)) [2](https://en.wikipedia.org/wiki/Arnett_Cobb) [3](https://musicbrainz.org/artist/648cb346-c77e-4787-a822-549815b69b75) |
| Exactly Like You | Exactly Like You | Prestige 7188 Movin' Right Along, 1960 | 1960-02-16 | Mainstream jazz | `18ngpPdZFepHY9V2rMeTu1` | [1](https://en.wikipedia.org/wiki/Movin%27_Right_Along_(album)) [2](https://en.wikipedia.org/wiki/Arnett_Cobb) [3](https://musicbrainz.org/artist/648cb346-c77e-4787-a822-549815b69b75) |
| Time After Time | Time After Time - Live-Vocal | Fantasy Show Time, 1988 | 1987-08-10 | Mainstream jazz | `6zTqu0q2UeJJicXA3HVFAf` | [1](https://en.wikipedia.org/wiki/Show_Time_(Arnett_Cobb_album)) [2](https://en.wikipedia.org/wiki/Arnett_Cobb) [3](https://musicbrainz.org/artist/648cb346-c77e-4787-a822-549815b69b75) |
| Softly As in a Morning Sunrise | Softly, As In A Morning Sunrise | Prestige 7188 Movin' Right Along, 1960 | 1960-02-16 | Mainstream jazz | `6FsZtInpWL8com6LIw6nuD` | [1](https://en.wikipedia.org/wiki/Movin%27_Right_Along_(album)) [2](https://en.wikipedia.org/wiki/Arnett_Cobb) [3](https://musicbrainz.org/artist/648cb346-c77e-4787-a822-549815b69b75) |
| Sometimes I’m Happy | Sometimes I'm Happy | Prestige 7209 More Party Time, 1960 | 1960-02-16 | Mainstream jazz | `3nkTkWz5UEOTAanlfyqiVf` | [1](https://en.wikipedia.org/wiki/More_Party_Time) [2](https://en.wikipedia.org/wiki/Arnett_Cobb) [3](https://musicbrainz.org/artist/648cb346-c77e-4787-a822-549815b69b75) |
| Flying Home | Flying Home | Prestige 7167 Party Time, 1959 | 1959-05-14 | Mainstream jazz | `0AWk96IwtHxOMG6HGzCVQJ` | [1](https://en.wikipedia.org/wiki/Party_Time_(Arnett_Cobb_album)) [2](https://en.wikipedia.org/wiki/Arnett_Cobb) [3](https://musicbrainz.org/artist/648cb346-c77e-4787-a822-549815b69b75) |
| Flying Home | Flying Home | Progressive PRO 7037 Arnett Cobb Is Back, 1978 | 1978-06-27 | Mainstream jazz | `3OTYeNtrlniUKppAdupPzJ` | [1](https://en.wikipedia.org/wiki/Arnett_Cobb_Is_Back) [2](https://en.wikipedia.org/wiki/Arnett_Cobb) [3](https://musicbrainz.org/artist/648cb346-c77e-4787-a822-549815b69b75) |
| September in the Rain | September in the Rain | Progressive Funky Butt, 1980 | 1980-01-22 | Mainstream jazz | `4Fvl0HxSRVuEgKiH089fv8` | [1](https://en.wikipedia.org/wiki/Funky_Butt_(album)) [2](https://en.wikipedia.org/wiki/Arnett_Cobb) [3](https://musicbrainz.org/artist/648cb346-c77e-4787-a822-549815b69b75) |
| Blue and Sentimental | Blue and Sentimental | Moodsville 11 Ballads by Cobb, 1960 | 1960-11-01 | Mainstream jazz | `2YXjAkoDlJ9N0xqs0NGhDL` | [1](https://en.wikipedia.org/wiki/Ballads_by_Cobb) [2](https://en.wikipedia.org/wiki/Arnett_Cobb) [3](https://musicbrainz.org/artist/648cb346-c77e-4787-a822-549815b69b75) |
| Walkin’ | Walkin' | Prestige 7188 Movin' Right Along, 1960 | 1960-02-16 | Mainstream jazz | `3ETrzlcZwEODpmM4Jdadru` | [1](https://en.wikipedia.org/wiki/Movin%27_Right_Along_(album)) [2](https://en.wikipedia.org/wiki/Arnett_Cobb) [3](https://musicbrainz.org/artist/648cb346-c77e-4787-a822-549815b69b75) |
| Jumpin’ At the Woodside | Jumpin' at the Woodside | Progressive Funky Butt, 1980 | 1980-01-22 | Mainstream jazz | `0agFC1U3hYMRZPwmyLZV1p` | [1](https://en.wikipedia.org/wiki/Funky_Butt_(album)) [2](https://en.wikipedia.org/wiki/Arnett_Cobb) [3](https://musicbrainz.org/artist/648cb346-c77e-4787-a822-549815b69b75) |
| Blues in the Closet | Blues in the Closet | Prestige 7167 Party Time, 1959 | 1959-05-14 | Mainstream jazz | `0vkqJwyEUcf8ZBUYQk4oMd` | [1](https://en.wikipedia.org/wiki/Party_Time_(Arnett_Cobb_album)) [2](https://en.wikipedia.org/wiki/Arnett_Cobb) [3](https://musicbrainz.org/artist/648cb346-c77e-4787-a822-549815b69b75) |
| Lonesome Road | Lonesome Road | Prestige 7167 Party Time, 1959 | 1959-05-14 | Mainstream jazz | `6QYQiYCkTi0m5CEQ66sB4p` | [1](https://en.wikipedia.org/wiki/Party_Time_(Arnett_Cobb_album)) [2](https://en.wikipedia.org/wiki/Arnett_Cobb) [3](https://musicbrainz.org/artist/648cb346-c77e-4787-a822-549815b69b75) |
| Cocktails for Two | Cocktails for Two | Prestige 7167 Party Time, 1959 | 1959-05-14 | Mainstream jazz | `2RRWdjpAt1pAY3DfXEwiMv` | [1](https://en.wikipedia.org/wiki/Party_Time_(Arnett_Cobb_album)) [2](https://en.wikipedia.org/wiki/Arnett_Cobb) [3](https://musicbrainz.org/artist/648cb346-c77e-4787-a822-549815b69b75) |
| Blues in My Heart | (I'm Left With The) Blues In My Heart | Prestige 7149 Smooth Sailing, 1959 | 1959-02-27 | Mainstream jazz | `74OiIRpPf1IPRy2WLZknC1` | [1](https://en.wikipedia.org/wiki/Smooth_Sailing_(Arnett_Cobb_album)) [2](https://en.wikipedia.org/wiki/Arnett_Cobb) [3](https://musicbrainz.org/artist/648cb346-c77e-4787-a822-549815b69b75) |
| Cherry | Cherry | Progressive PRO 7037 Arnett Cobb Is Back, 1978 | 1978-06-27 | Mainstream jazz | `6zCbrSvPVPqlxYQKrYY36s` | [1](https://en.wikipedia.org/wiki/Arnett_Cobb_Is_Back) [2](https://en.wikipedia.org/wiki/Arnett_Cobb) [3](https://musicbrainz.org/artist/648cb346-c77e-4787-a822-549815b69b75) |

Left out:

- On the Sunny Side of the Street; September Song; Blue and Sentimental (Live at Sandy's!, 1978-08-25/26) (Muse Live at Sandy's!): Searched: Live at Sandy's! is not on Spotify (hits were a 1974 Woodside album and another Blue and Sentimental session).
- Take the A Train (Arnett Cobb Is Back, 1978-06-27): not in catalog
- Body and Soul; Sweet Georgia Brown; I Got Rhythm (Arnett Cobb Live, Groningen, 1982-11-13) (Timeless Arnett Cobb Live): Searched: only the 1989 Groningen live set (different recording) and other sessions; the 1982 album is not on Spotify.
- Indiana (Keep on Pushin', 1984) (Bee Hive Keep on Pushin'): Searched: not on Spotify; also session date not checked.
- A Night in Tunisia (Show Time, 1987-08-10) (Fantasy Show Time): Searched: no Spotify result for the track (only Time After Time was found on the album).
- Black & Blue Paris sessions 1973-80 (Willow Weep for Me, Deep Purple, Body and Soul, etc.) (Black & Blue): session dates not checked; not searched
- Chittlin' Shout / Al Grey and Jimmy Forrest sets / Cobb and His Mob / Wild Man from Texas (You Stepped Out of a Dream; Old Folks; Doxy; I Got It Bad; On the Trail; Someone to Watch Over Me; Cocktails for Two; It's Magic) (Prestige/Muse 1970s-90s): dates not checked; not searched
- Jumpin' at the Woodside; I Want a Little Girl (Apollo 1947) (Apollo): session date not checked; not searched (the 1980 Funky Butt Woodside was added instead)
- Lester Leaps In (Very Saxy, 1959-04-29) (Prestige Very Saxy): already in catalog as lester-leaps-in--eddie-lockjaw-davis-1959
- Smooth Sailing (1959), Blue Lou (1960), P.S. I Love You (1960), Isfahan (1980): already in catalog
- Jazz at Town Hall (Flying Home, Smooth Sailing, On a Clear Day): Granz/Town Hall various-artists live set, not Cobb-led; not checked
- Non-catalog repertoire (Go Red Go, Blow Arnett Blow, Party Time originals, Funky Butt, etc.): not in catalog

## Jimmy McGriff

- MusicBrainz: https://musicbrainz.org/artist/58f23499-f263-4772-9b7a-2f6cd2fe428f
- Notes: Organist (Philadelphia). Track lists and recording years from Wikipedia album pages (mostly year-only dates; exact days given only where Wikipedia has them) plus MusicBrainz recording list for catalog title matches. Spotify matches by title, artist, album and length; originals only (no remakes). Other McGriff sides (I've Got a Woman, All About My Girl, Kiko, The Worm, etc.): not in catalog. Ambiguous/unfound tracks in rejected. Not covered: McGriff tracks on albums without Wikipedia track lists (After Hours, Flying Home, Cherokee, Mack the Knife, Indiana etc. appear in MusicBrainz without album/date).
- Added: 44 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Summertime | Summertime | Milestone MCD-9229 (Road Tested), 1997 | 1997-06-30 | Soul jazz | `6f5KLwGpEbOotNAg1PfJPE` | [1](https://en.wikipedia.org/wiki/Road_Tested_Hank_Crawford_and_Jimmy_McGriff_album_) |
| Stella by Starlight | Stella by Starlight - 2024 Remastered Version | Groove Merchant GM 534 (The Main Squeeze), 1974 | 1974 | Soul jazz | `3pMT5nnV40YX5bUQLSLHuB` | [1](https://en.wikipedia.org/wiki/The_Main_Squeeze_album_) |
| How High the Moon | How High the Moon - 2024 Remastered Version | Groove Merchant GM 520 (Giants of the Organ Come Together), 1973 | 1973 | Soul jazz | `3zLXdTpbLBw8hwNyhMO6pM` | [1](https://en.wikipedia.org/wiki/Giants_of_the_Organ_Come_Together) |
| Take the "A" Train | Take The "A" Train | Solid State SS-18045 (The Worm), 1968 | 1968-08 | Soul jazz | `5zR549HzdcrTdPEZrnsWpb` | [1](https://en.wikipedia.org/wiki/The_Worm_Jimmy_McGriff_album_) |
| The Way You Look Tonight | The Way You Look Tonight | Headfirst 9703 (You Ought to Think About Me), 1990 | 1990-03-01 | Soul jazz | `17NTyhUv08WDQv71GMPm8N` | [1](https://en.wikipedia.org/wiki/You_Ought_to_Think_About_Me) |
| These Foolish Things | These Foolish Things Remind Me of You - 2024 Remastered Version | Groove Merchant GM 534 (The Main Squeeze), 1974 | 1974 | Soul jazz | `6UI5tU4dqkDQI1nCNNHrqn` | [1](https://en.wikipedia.org/wiki/The_Main_Squeeze_album_) |
| There Will Never Be Another You | There Will Never Be Another You - 2024 Remastered Version | Groove Merchant GM 503 (Groove Grease), 1971 | 1971 | Soul jazz | `0PK2RWEQFV0eXbIOK5Hda7` | [1](https://en.wikipedia.org/wiki/Groove_Grease) |
| Georgia on My Mind | Georgia on My Mind - 2024 Remastered Version | Groove Merchant GM 506 (Let's Stay Together), 1972 | 1972-01 | Soul jazz | `4qqqK3YEHBH1M5mafYyqyx` | [1](https://en.wikipedia.org/wiki/Let_s_Stay_Together_Jimmy_McGriff_album_) |
| Misty | Misty - 2024 Remastered Version | Groove Merchant GM 534 (The Main Squeeze), 1974 | 1974 | Soul jazz | `4gbRVF1WIdMGdzlS1tBYq0` | [1](https://en.wikipedia.org/wiki/The_Main_Squeeze_album_) |
| Over the Rainbow | Over The Rainbow | Headfirst 9703 (You Ought to Think About Me), 1990 | 1990-03-01 | Soul jazz | `3bQ41DrabJIcoOwTqZ7N3N` | [1](https://en.wikipedia.org/wiki/You_Ought_to_Think_About_Me) |
| Out of Nowhere | Out of Nowhere - 2024 Remastered Version | Groove Merchant GM 520 (Giants of the Organ Come Together), 1973 | 1973 | Soul jazz | `2I23tgWIUkPIp7o5FkiSgg` | [1](https://en.wikipedia.org/wiki/Giants_of_the_Organ_Come_Together) |
| Things Ain’t What They Used to Be | Things Ain't What They Used to Be - 2024 Remastered Version | Groove Merchant GM 520 (Giants of the Organ Come Together), 1973 | 1973 | Soul jazz | `3aMNXWQA1KrFjbmS2AHaH2` | [1](https://en.wikipedia.org/wiki/Giants_of_the_Organ_Come_Together) |
| Don’t Get Around Much Anymore | Don't Get Around Much Anymore | Milestone M-9171 (Blue to the 'Bone), 1988 | 1988-07-19 | Soul jazz | `1aj0WqjVZqyGcj4GBV3OuY` | [1](https://en.wikipedia.org/wiki/Blue_to_the_Bone) |
| For All We Know | For All We Know | Milestone M-9171 (Blue to the 'Bone), 1988 | 1988-07-19 | Soul jazz | `2c0dcINFPnjwzwLZxbwBRD` | [1](https://en.wikipedia.org/wiki/Blue_to_the_Bone) |
| April in Paris | April in Paris - 2024 Remastered Version | Groove Merchant GM 506 (Let's Stay Together), 1972 | 1972-01 | Soul jazz | `0UJUKAfLNbPSLlylBcISbB` | [1](https://en.wikipedia.org/wiki/Let_s_Stay_Together_Jimmy_McGriff_album_) |
| Moonlight in Vermont | Moonlight In Vermont | Sue LP 1013 (One of Mine), 1963 | 1963 | Soul jazz | `5bYo9KvmRhxJFlwr4uJLXQ` | [1](https://en.wikipedia.org/wiki/One_of_Mine) |
| Gee Baby, Ain’t I Good to You | Gee Baby, Ain't I Good To You | Milestone MCD-9183 (On the Blue Side), 1990 | 1989-04-04 | Soul jazz | `166GVI8Rp8lfhTn6u8kiRV` | [1](https://en.wikipedia.org/wiki/On_the_Blue_Side) |
| Yardbird Suite | Yardbird Suite | Groove Merchant GM 509 (Fly Dude), 1972 | 1972 | Soul jazz | `3DLHUG6BuhWbT6tDfte80u` | [1](https://en.wikipedia.org/wiki/Fly_Dude) |
| One O’clock Jump | One O'Clock Jump/C-Jam | Headfirst 9703 (You Ought to Think About Me), 1990 | 1990-03-01 | Soul jazz | `2q2z3NKxH8qzWVU3Q3sTtA` | [1](https://en.wikipedia.org/wiki/You_Ought_to_Think_About_Me) |
| I Only Have Eyes for You | I Only Have Eyes For You | Milestone MCD-9229 (Road Tested), 1997 | 1997-06-30 | Soul jazz | `3NvnfEKUwDt8xljdNR6RiY` | [1](https://en.wikipedia.org/wiki/Road_Tested_Hank_Crawford_and_Jimmy_McGriff_album_) |
| When You’re Smiling | When You're Smiling, The Whole World Smiles With You | Sue LP 1020 (Jimmy McGriff at the Organ), 1964 | 1964 | Soul jazz | `2TH31BzYGyxBTThYRNiuFo` | [1](https://en.wikipedia.org/wiki/Jimmy_McGriff_at_the_Organ) |
| That’s All | That's All | Sue LP 1020 (Jimmy McGriff at the Organ), 1964 | 1964 | Soul jazz | `6rP0zZR6TWexrNbHKMNzIX` | [1](https://en.wikipedia.org/wiki/Jimmy_McGriff_at_the_Organ) |
| That’s All | That's All | Milestone MCD-9302 (McGriff's House Party), 2000 | 1999-09-28 | Soul jazz | `50Ds6KbnpSK99v942NGiCA` | [1](https://en.wikipedia.org/wiki/McGriff_s_House_Party) |
| Jingle Bells | Jingle Bells | Sue LP 1018 (Christmas with McGriff), 1963 | 1963 | Soul jazz | `5PdevCoBWDW4BcWYj2pdFC` | [1](https://en.wikipedia.org/wiki/Christmas_with_McGriff) |
| Li’l Darlin’ | L'il Darlin' | Solid State SS-18001 (The Big Band), 1966 | 1966 | Swing | `1eKLFIKAZoQKyNr3Elgjya` | [1](https://en.wikipedia.org/wiki/The_Big_Band) |
| Close Your Eyes | Close Your Eyes | Sue LP 1020 (Jimmy McGriff at the Organ), 1964 | 1964 | Soul jazz | `15raeoJ1qujqRDIooTSf2m` | [1](https://en.wikipedia.org/wiki/Jimmy_McGriff_at_the_Organ) |
| Secret Love | Secret Love - 2024 Remastered Version | Groove Merchant GM 503 (Groove Grease), 1971 | 1971 | Soul jazz | `6SmlKlPVy027LNAAvKf16m` | [1](https://en.wikipedia.org/wiki/Groove_Grease) |
| Secret Love | Secret Love | Milestone M-9171 (Blue to the 'Bone), 1988 | 1988-07-19 | Soul jazz | `3aRKzRdO346dx4kE5cer2y` | [1](https://en.wikipedia.org/wiki/Blue_to_the_Bone) |
| Winter Wonderland | Winter Wonderland | Sue LP 1018 (Christmas with McGriff), 1963 | 1963 | Soul jazz | `3ks3mkI1VhYoRKa4rmt7ls` | [1](https://en.wikipedia.org/wiki/Christmas_with_McGriff) |
| Broadway | Broadway | Sue LP 1013 (One of Mine), 1963 | 1963 | Soul jazz | `4YnzCjgU37LxM4nC731NRc` | [1](https://en.wikipedia.org/wiki/One_of_Mine) |
| Without a Song | Without A Song | Milestone MCD-9269 (Crunch Time), 1999 | 1998-11-16 | Soul jazz | `30RWdsCwpVtEIF1HUaTH85` | [1](https://en.wikipedia.org/wiki/Crunch_Time_album_) |
| White Christmas | White Christmas | Sue LP 1018 (Christmas with McGriff), 1963 | 1963 | Soul jazz | `46juxXBMhaWXCtirrFJGjF` | [1](https://en.wikipedia.org/wiki/Christmas_with_McGriff) |
| Jumpin’ At the Woodside | Jumpin' At The Woodside | Sue LP 1020 (Jimmy McGriff at the Organ), 1964 | 1964 | Soul jazz | `7zWbGYh65N8Y7ZNrhtwXQO` | [1](https://en.wikipedia.org/wiki/Jimmy_McGriff_at_the_Organ) |
| Teach Me Tonight | Teach Me Tonight | Sue LP 1013 (One of Mine), 1963 | 1963 | Soul jazz | `2yfdbH6We7Rx6S4hxCLavy` | [1](https://en.wikipedia.org/wiki/One_of_Mine) |
| People | People | Sue LP 1033 (Topkapi), 1964 | 1964 | Soul jazz | `6eCtewakueEx6bx8f57zXQ` | [1](https://en.wikipedia.org/wiki/Topkapi_album_) |
| Canadian Sunset | Canadian Sunset - 2024 Remastered Version | Groove Merchant GM 503 (Groove Grease), 1971 | 1971 | Soul jazz | `0pXg7rxKduKjfwmRFdF4vB` | [1](https://en.wikipedia.org/wiki/Groove_Grease) |
| The Preacher | The Preacher | Milestone MCD-9269 (Crunch Time), 1999 | 1998-11-16 | Soul jazz | `3dkk8nDPNzPPlHZz1YLvAL` | [1](https://en.wikipedia.org/wiki/Crunch_Time_album_) |
| Red Sails in the Sunset | Red Sails in the Sunset | Sue LP 1017 (Jimmy McGriff at the Apollo), 1963 | 1963 | Soul jazz | `7aekCOkltQfePtfG2Am0yV` | [1](https://en.wikipedia.org/wiki/Jimmy_McGriff_at_the_Apollo) |
| Girl Talk | Girl Talk | Solid State SS-18045 (The Worm), 1968 | 1968-08 | Soul jazz | `21CNXnYKUlldWDPR6oOEK2` | [1](https://en.wikipedia.org/wiki/The_Worm_Jimmy_McGriff_album_) |
| The Party’s Over | The Party's Over | Sue LP 1039 (Blues for Mister Jimmy), 1965 | 1965 | Soul jazz | `7zksnd4wlKpI4pRWNbT3UB` | [1](https://en.wikipedia.org/wiki/Blues_for_Mister_Jimmy) |
| Jumpin’ with Symphony Sid | Jumpin' With Symphony Sid | Milestone MCD-9183 (On the Blue Side), 1990 | 1989-04-04 | Soul jazz | `3wIqZXH7f2ld1CiE5MosY4` | [1](https://en.wikipedia.org/wiki/On_the_Blue_Side) |
| A Taste of Honey | A Taste Of Honey | Sue LP 1033 (Topkapi), 1964 | 1964 | Soul jazz | `2knxelJwLK2P5ckzyefe06` | [1](https://en.wikipedia.org/wiki/Topkapi_album_) |
| The Glory of Love | The Glory Of Love | Milestone MCD-9183 (On the Blue Side), 1990 | 1989-04-04 | Soul jazz | `1p6E0pa8IhFfptl7L8vwtq` | [1](https://en.wikipedia.org/wiki/On_the_Blue_Side) |
| Every Day I Have the Blues | Every Day I Have The Blues - Remastered | Solid State SS-18001 (The Big Band), 1966 | 1966 | Swing | `2PsZ8OeQJXQrTqjO1yjA2w` | [1](https://en.wikipedia.org/wiki/The_Big_Band) |

Left out:

- There Will Never Be Another You (Sue LP 1017 (Jimmy McGriff at the Apollo), 1963): there-will-never-be-another-you--jimmy-mcgriff-1963: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Rudolph the Red-Nosed Reindeer (Sue LP 1018 (Christmas with McGriff), 1963): rudolph-the-red-nosed-reindeer--jimmy-mcgriff-1963: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Shiny Stockings (Sue LP 1020 (Jimmy McGriff at the Organ), 1964): shiny-stockings--jimmy-mcgriff-1964: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Georgia on My Mind (Veep VPL 13515 (Where the Action's At!), 1966): georgia-on-my-mind--jimmy-mcgriff-1965: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Goin’ Out of My Head (Veep VPL 13515 (Where the Action's At!), 1966): goin-out-of-my-head--jimmy-mcgriff-1965: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Robbin’s Nest (Veep VPL 13515 (Where the Action's At!), 1966): robbins-nest--jimmy-mcgriff-1965: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- I Cover the Waterfront (Solid State SS-18002 (A Bag Full of Soul), 1966): i-cover-the-waterfront--jimmy-mcgriff-1966: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- See See Rider (Solid State SS-18002 (A Bag Full of Soul), 1966): see-see-rider--jimmy-mcgriff-1966: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Cherry (Solid State SS-18006 (Cherry), 1966): cherry--jimmy-mcgriff-1966: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Watermelon Man (Solid State SS-18006 (Cherry), 1966): watermelon-man--jimmy-mcgriff-1966: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Blue Moon (Solid State SS-18006 (Cherry), 1966): blue-moon--jimmy-mcgriff-1966: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- I Left My Heart in San Francisco (Solid State SS-18006 (Cherry), 1966): i-left-my-heart-in-san-francisco--jimmy-mcgriff-1966: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- The Way You Look Tonight (Solid State SS-18006 (Cherry), 1966): the-way-you-look-tonight--jimmy-mcgriff-1966: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- On the Sunny Side of the Street (Solid State SS-18006 (Cherry), 1966): on-the-sunny-side-of-the-street--jimmy-mcgriff-1966: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Just Friends (Solid State SS-18006 (Cherry), 1966): just-friends--jimmy-mcgriff-1966: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- The Shadow of Your Smile (Solid State SS-18006 (Cherry), 1966): the-shadow-of-your-smile--jimmy-mcgriff-1966: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Days of Wine and Roses (Solid State SS-18030 (I've Got a New Woman), 1967): days-of-wine-and-roses--jimmy-mcgriff-1967: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- You Are My Sunshine (Solid State SS-18030 (I've Got a New Woman), 1967): you-are-my-sunshine--jimmy-mcgriff-1967: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Embraceable You (Solid State SS-18030 (I've Got a New Woman), 1967): embraceable-you--jimmy-mcgriff-1967: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Easter Parade (Solid State SS-18053 (Step 1), 1969): easter-parade--jimmy-mcgriff-1968: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- The Way You Look Tonight (Solid State SS-18063 (The Way You Look Tonight), 1969): the-way-you-look-tonight--jimmy-mcgriff-1969: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Moon River (Solid State SS-18063 (The Way You Look Tonight), 1969): moon-river--jimmy-mcgriff-1969: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- I Want to Talk About You (Solid State SS-18063 (The Way You Look Tonight), 1969): i-want-to-talk-about-you--jimmy-mcgriff-1969: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Laura (Solid State SS-18063 (The Way You Look Tonight), 1969): laura--jimmy-mcgriff-1969: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Satin Doll (Blue Note BST 84375 (Something to Listen To), 1971): satin-doll--jimmy-mcgriff-1970: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Shiny Stockings (Blue Note BST 84375 (Something to Listen To), 1971): shiny-stockings--jimmy-mcgriff-1970: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- C Jam Blues (Blue Note BST 84382 (Black Pearl), 1971): c-jam-blues--jimmy-mcgriff-1971: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Moonglow (Groove Merchant GM 503 (Groove Grease), 1971): moonglow--jimmy-mcgriff-1971: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Red Sails in the Sunset (Groove Merchant GM 503 (Groove Grease), 1971): red-sails-in-the-sunset--jimmy-mcgriff-1971: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Every Day I Have the Blues (Groove Merchant GM 509 (Fly Dude), 1972): every-day-i-have-the-blues--jimmy-mcgriff-1972: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Night Train (JAM 009 (The Groover), 1982): night-train--jimmy-mcgriff-1982: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Since I Fell for You (Milestone M-9116 (Countdown), 1983): since-i-fell-for-you--jimmy-mcgriff-1983: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Shiny Stockings (Milestone M-9116 (Countdown), 1983): shiny-stockings--jimmy-mcgriff-1983: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Jersey Bounce (Milestone M-9126 (Skywalk), 1984): jersey-bounce--jimmy-mcgriff-1984: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- I’m Getting Sentimental Over You (Milestone M-9159 (The Starting Five), 1987): im-getting-sentimental-over-you--jimmy-mcgriff-1986: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Georgia on My Mind (Milestone M-9159 (The Starting Five), 1987): georgia-on-my-mind--jimmy-mcgriff-1986: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Caravan (Milestone MCD-9229 (Road Tested), 1997): caravan--jimmy-mcgriff-1997: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- It Had to Be You (Milestone MCD-9253 (Straight Up), 1998): it-had-to-be-you--jimmy-mcgriff-1998: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Dream (Milestone MCD-9253 (Straight Up), 1998): dream--jimmy-mcgriff-1998: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Oleo (Milestone MCD-9253 (Straight Up), 1998): oleo--jimmy-mcgriff-1998: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- All Blues (Milestone MCD-9312 (Feelin' It), 2001): all-blues--jimmy-mcgriff-2000: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Just in Time (Milestone MCD-9312 (Feelin' It), 2001): just-in-time--jimmy-mcgriff-2000: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Teach Me Tonight (JAM (City Lights), 1981): teach-me-tonight--jimmy-mcgriff-1980: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Moonlight Serenade (JAM (Movin' Upside the Blues), 1982): moonlight-serenade--jimmy-mcgriff-1980: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- The Second Time Around (Milestone M-9146 (Soul Survivors), 1986): the-second-time-around--jimmy-mcgriff-1986: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Stormy Weather (Milestone M-9134 (State of the Art), 1985): stormy-weather-keeps-rainin-all-the-time--jimmy-mcgriff-1985: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- other sides: Other McGriff sides (I've Got a Woman, All About My Girl, Kiko, The Worm, etc.): not in catalog.

## Gene Ammons

- MusicBrainz: https://musicbrainz.org/artist/
- Notes: Tenor saxophonist (Chicago). Session list from the jazzdisco.org Gene Ammons discography, matched against catalog titles and checked against existing catalog entries (same tune+month skipped). Spotify matched by title, artist and track length; many tracks are on compilations/reissues, with the version chosen by consensus of lengths across Spotify releases. Not in catalog: Ammons' other sessions (Red Top, Blue 'n' Boogie, The Twister, Jug, Hittin' the Jug etc.), Eckstine, Woody Herman and Mingus sideman work, and unissued/broadcast items (Birdland 1951, Ahus Pennies) were skipped. Red Top 1947/1953 skipped: existing catalog entry covers the same Spotify track. Sideman-led Herman/Eckstine sessions excluded. Titles that differ from catalog tunes (Somewhere Along the Way, They Say You're Laughing at Me) rejected. Candidates with no confident session-specific Spotify track are in rejected.
- Added: 79 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| ’Round Midnight | Round Midnight | Gene Ammons Swinging the Jugg (Deluxe Edition) | 1970-07-23 | Soul jazz | `1xGRafVrra9PWGMgNHF866` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Lover Man (Oh, Where Can You Be?) | Lover Man | In Sweden | 1973-07-14 | Hard bop | `1KkZygGXx5GMckS55u9LWa` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Stella by Starlight | Stella By Starlight | Prestige PRLP 7083 | 1957-01-11 | Hard bop | `3yI7H5kPaVGQvdG51is809` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Autumn Leaves (Les Feuilles Mortes) | Autumn Leaves | We'll Be Together Again | 1961-08-26 | Hard bop | `0WuLJkvh3i25eNgIF9s0TR` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Autumn Leaves (Les Feuilles Mortes) | Autumn Leaves | Boss Tenors: Straight Ahead From Chicago August 1961 | 1961-08-27 | Hard bop | `1SLqQiY2bBUKxRQjYqjNeE` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Willow Weep for Me | Willow Weep For Me | The Gene Ammons Story: Gentle Jug | 1961-01-26 | Soul jazz | `5MqasuevwJ0KdCgdC6IGES` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Willow Weep for Me | Willow Weep For Me | Pacific Jazz PJ-32 (Groovin' with Jug) | 1961-08-15 | Soul jazz | `2Ie749Puk4j41yv5ZQ9qKD` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Sweet Georgia Brown | Sweet Georgia Brown | Live! In Chicago | 1961-08-29 | Soul jazz | `7koooH9hcwfMc3rqYkmSZE` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Lush Life | Lush Life | Prestige P-7862 | 1970-02-02 | Soul jazz | `7EA38UPYUc1yyzSWPOUyHO` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| You Go to My Head | You Go To My Head | Chess LP-1442 | 1950-05-02 | Bebop | `2YhhNVpR3qkUiH9LPuPjRQ` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| You Go to My Head | You Go To My Head | Prestige PR 7369 | 1962-09-05 | Soul jazz | `6fzyklnDJbeMgLh7Fj3NCx` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Satin Doll | Satin Doll | Prestige PRLP 7238 | 1961-11-28 | Soul jazz | `0LzuUGnKSnSG9D24JhqTmW` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Prelude to a Kiss | Prelude To A Kiss | Chess 1450 | 1950-08 | Bebop | `7iWHi4A2wA2gkV0xzoBXZJ` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| There Is No Greater Love | There Is No Greater Love | Boss Tenors: Straight Ahead From Chicago August 1961 | 1961-08-27 | Hard bop | `372QbYnp7oUWhRCplHNlUN` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| But Not for Me | But Not For Me | We'll Be Together Again | 1961-08-26 | Hard bop | `0IW1Fstr9hzjMeRPswwDlc` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Love Is Here to Stay | Love Is Here To Stay | Prestige 916 | 1955-02-08 | Hard bop | `4aVz7XVnoVuqpO2eR2HJhU` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| It Could Happen to You | It Could Happen To You | Live! In Chicago | 1961-08-29 | Soul jazz | `5FhxDhOWFTZOddR84NMKAL` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Skylark | Skylark | The Gene Ammons Story: Gentle Jug | 1962-04-14 | Soul jazz | `59TK4nWOfGaKIHzOi5iavQ` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Someone to Watch Over Me | Someone to Watch over Me | Moodsville MVLP 18 | 1961-01-26 | Soul jazz | `3HSSqRlYLOYA1C8gmTdRXM` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Pennies from Heaven | Pennies From Heaven | Aristocrat 411 | 1950-01-08 | Bebop | `6MYRyf27evqMwyojBivG7y` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Pennies from Heaven | Pennies From Heaven | Prestige LP 7110 | 1957-04-12 | Hard bop | `5Uxum1TJG9t96adQctWRFD` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| It Don’t Mean a Thing (If It Ain’t Got That Swing) | It Don't Mean A Thing (If It Ain't Got That Swing) | Goodbye | 1974-03-18 | Soul jazz | `2v81QrTyvPC553xzeXI6NN` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Things Ain’t What They Used to Be | Things Ain't What They Used To Be | Prestige PRLP 7287 | 1961-06-13 | Mainstream jazz | `0TP7HUBJeG5voTgcvraURR` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Here’s That Rainy Day | Here's That Rainy Day | Prestige PRST 7739 | 1969-11-10 | Soul jazz | `1m0dIj1PvGldkiwJUYzc1l` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| My Foolish Heart | My Foolish Heart | We'll Be Together Again | 1961-08-26 | Hard bop | `1Q0m9sdFfyzh8drcCs58vH` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Undecided | Undecided | Prestige 916 | 1951-11-14 | Bebop | `2fReKCNlVCWEUsUjooTF3W` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Billie’s Bounce | Billie's Bounce | Enja (G) 3093 | 1973-07-14 | Hard bop | `5hzRAm3Cr8JUTt7WUonsIB` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Exactly Like You | Exactly Like You | Prestige 45-189 | 1961-01-27 | Soul jazz | `1WuZWoUTRmWACl01ydXUAi` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Exactly Like You | Exactly Like You | Pacific Jazz CDP 7 92930 2 | 1961-08-15 | Soul jazz | `5b82L1DgCIFIX3SJgQq2Ie` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| It Might As Well Be Spring | It Might As Well Be Spring | Prestige PRLP 7201 | 1958-01-03 | Hard bop | `0vrsVdoPSx6i31eZKruBJK` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Nature Boy | Nature Boy | A Stranger In Town | 1970-02-02 | Soul jazz | `2ZhYSraWLe5DXFhFTNCWln` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| I Remember You | I Remember You | Moodsville MVLP 18 | 1961-01-26 | Soul jazz | `395Ox5RqzISyRlsV7gPa9U` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Goodbye | Goodbye | Chess 1428 | 1950-05-02 | Bebop | `4j07BaLQsVp1XhIVhkY1ir` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Easy to Love | Easy To Love | Prestige PRLP 7192 | 1961-01-27 | Soul jazz | `2zIsG7ehMLGA38fwTnB1iv` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Little Girl Blue | Little Girl Blue | Nice An' Cool | 1961-01-26 | Soul jazz | `2oRA9GzEfSfi8CPjEqoiiZ` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Bye Bye Blackbird | Bye Bye Blackbird | Boss Tenors in Orbit! | 1962-02 | Soul jazz | `4r6LG5QRefokXp57vgzos9` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| But Beautiful | But Beautiful | The Gene Ammons Story: Gentle Jug | 1962-04-14 | Soul jazz | `0o2W8ole71vi8ZOMjocicV` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Old Folks | Old Folks | Young Jug | 1952-03-24 | Bebop | `1vI0LKekwdV23KhWvPGjDT` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Three Little Words | Three Little Words | The Gene Ammons Story: Gentle Jug | 1962-04-14 | Soul jazz | `610VcxK6TGDYO7LpCp2Lrx` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Time on My Hands | Time On My Hands | We'll Be Together Again | 1961-08-26 | Hard bop | `1HWsMyp3ZVHqeFxdvXIzNa` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| The Song Is You | The Song Is You | Prestige PR 7320 | 1961-06-13 | Mainstream jazz | `2BDZCdN2zLYjfbZ3WdqZBC` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| I Can’t Give You Anything but Love | I Can't Give You Anything But Love | Prestige 731 | 1950-06-28 | Bebop | `0myU4TeXLuPxCWlTg79KKs` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Stairway to the Stars (Park Avenue Fantasy) | Stairway To The Stars | United U-164 | 1953-04-15 | Bebop | `5HJ0sQ4lFV4p8j41aSiyRu` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| God Bless the Child | God Bless The Child | Prestige PRST-10058 | 1972-11-01 | Soul jazz | `77ALkZ0veqfUpr93GuHK2p` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| You’d Be So Nice to Come Home To | You'd Be So Nice To Come Home To | The Gene Ammons Story: Gentle Jug | 1962-04-14 | Soul jazz | `7EMis4a0uTQ0pwINwUBgVg` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Makin’ Whoopee | Makin' Whoopee | Late Hour Special | 1961-06-13 | Mainstream jazz | `15h5LUBz1eMHrBxoF4j2Ir` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Where or When | Where Or When | Jug & Dodo | 1962-05-04 | Soul jazz | `1rOaFJO225x8mWkeIq0clx` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Lester Leaps In | Lester Leaps In | Up Tight! | 1961-10-17 | Soul jazz | `5nmB8gJXRTJ98Fa1O3xgPP` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| I’m Beginning to See the Light | I'm Beginning To See The Light | Prestige PR 7445 | 1961-10-17 | Soul jazz | `2pAIITHOMIQIfmBWvgdMwx` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| We’ll Be Together Again | We'll Be Together Again | We'll Be Together Again | 1961-08-26 | Hard bop | `0SEvODofztEUiDC2bgnKRK` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Moten Swing | Moten Swing | Twisting the Jug | 1961-11-28 | Soul jazz | `4jYQl0wDgN6wC8YHYTo4WT` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Lullaby of the Leaves | Lullaby Of The Leaves | Prestige PRLP 7287 | 1961-06-13 | Mainstream jazz | `0Lz0rI8ROEv2KXbhaH0Xlr` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| It’s the Talk of the Town | It's The Talk Of The Town | Prestige PR 7369 | 1962-09-05 | Soul jazz | `4v5db6KeruqfaB05S0k1G8` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| That’s All | That's All | The Big Sound | 1958-01-03 | Hard bop | `4JVgTp4uH33U0liEbuVrqD` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| When the Saints Go Marching In | When The Saints Go Marching In | Prestige 754 | 1951-08-14 | Bebop | `6KVINYEoMzeKyILDNIMHrR` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Falling in Love with Love | Falling In Love With Love | Live! In Chicago | 1961-08-29 | Soul jazz | `5yAT1TPMrAkIXvCG7ISdDs` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Falling in Love with Love | Falling In Love With Love - Take 1 | Jug & Dodo | 1962-05-04 | Soul jazz | `0K9T2NpTkNzaod08fnPX5x` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| The Christmas Song | The Christmas Song - Gene Ammons Cover | The Christmas Collection | 1970-02-02 | Soul jazz | `1OCUkGIAhwI0ZlTWkjtn9z` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Soft Winds | Soft Winds | Late Hour Special | 1962-04-13 | Soul jazz | `7peUzKv8U2W9DwfgqwCXXS` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| This Is Always | This Is Always | Prestige 910 | 1955-02-08 | Hard bop | `1unKALMApR3mYBAiSmUFjZ` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Until the Real Thing Comes Along | Until the Real Thing Comes Along | Prestige 921 | 1951-11-14 | Bebop | `4ILzRW2bOif4fZXdmaLQ8O` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Please Send Me Someone to Love | Please Send Me Someone To Love | Live! In Chicago | 1961-08-29 | Soul jazz | `1wF0Y1MB3VdcMl54V9U6Im` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Born to Be Blue | Born to Be Blue | Prestige PRLP 7238 | 1961-11-28 | Soul jazz | `2xrHxn5LJtpzC1z3ggSgCc` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Blue and Sentimental | Blue And Sentimental | Prestige 741 | 1951-01-16 | Bebop | `6AbmvnoA4wm3mnJ80KowDn` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| When You Wish Upon a Star | When You Wish Upon A Star | Prestige PRLP 7234 | 1962-02-19 | Soul jazz | `4DbvERVyvFHyLPY2JAUIRt` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| It’s You or No One | It's You Or No One | Chess LP-1442 | 1951-05-03 | Bebop | `2xfV6SPooWijSGqK9Jcl9x` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Street of Dreams | Street Of Dreams | United U-137 | 1952-11-18 | Bebop | `7ro4prJsXS1ygCqZQ0xAv0` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Why Was I Born | Why Was I Born? | Boss Tenors In Orbit | 1962-02 | Soul jazz | `0C8AXPHp1w4rTupJbfF05v` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| The Masquerade Is Over | The Masquerade Is Over | Prestige MPP 2514 | 1962-04-27 | Soul jazz | `1kQXlfiDkJ6XawvtrsRh5S` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Blue Room | Blue Room - Remastered | Angel Eyes / Boss Tenor | 1960-06-17 | Soul jazz | `1l7fzhqMqtndjPYAxrTIjc` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| You Better Go Now | You Better Go Now | Prestige MPP 2514 | 1962-04-27 | Soul jazz | `6NEqRTSMZxlku6pjx067k3` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Red Sails in the Sunset | Red Sails In The Sunset | We'll Be Together Again | 1961-08-26 | Hard bop | `3KsyHQXRLWHlPuJ4WhrbZv` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Stuffy | Stuffy | Aristocrat 711 | 1949-02-28 | Bebop | `2Hq9enK1TBbXQ0XfGFm7vO` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| For You | For You | Jug & Dodo | 1962-05-04 | Soul jazz | `0fKIQyTTfhxAfJW2NVAyLI` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| I’ll Walk Alone | I'll Walk Alone | Decca 28094 | 1952-03-24 | Bebop | `4dcaiGiO4Z66FsVCqWN6SZ` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| I Can’t Stop Loving You | I Can't Stop Loving You | Argo 5417 | 1962-05 | Soul jazz | `1HGRZI9LxeBanVwcVxugb2` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Stormy Monday Blues | Stormy Monday Blues | Prestige PRLP 7238 | 1961-11-28 | Soul jazz | `7ckLdqDJoqgJJzZegaTU86` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Fine and Mellow | Fine And Mellow | Fine And Mellow | 1972-10-30 | Soul jazz | `0cLMgLOAaYcjBDFmL7bDEf` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |
| Idaho | Idaho | Mercury 8048 | 1947-06-19 | Bebop | `54EVDHbaiQr818vIBsqZ1s` | [1](https://www.jazzdisco.org/gene-ammons/discography/) |

Left out:

- Red Top (Mercury 8048): red-top--gene-ammons-1947: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Red Top (United U-149): red-top--gene-ammons-1953: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- We’ll Be Together Again (Prestige PRLP 7060): well-be-together-again--gene-ammons-1956: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Pennies from Heaven: pennies-from-heaven--gene-ammons-1961: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Canadian Sunset: canadian-sunset--gene-ammons-1961: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Too Marvelous for Words (Prestige PRLP 7275): too-marvelous-for-words--gene-ammons-1961: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Willow Weep for Me (Pacific Jazz PJ-32): willow-weep-for-me--gene-ammons-1961-0815: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Bye Bye Blackbird: bye-bye-blackbird--gene-ammons-sonny-stitt-1961: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- I Can’t Get Started: i-cant-get-started--gene-ammons-1961: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- But Not for Me: but-not-for-me--gene-ammons-1961: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- But Not for Me (Prestige PRLP 7275): but-not-for-me--gene-ammons-1962: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- The Party’s Over: the-partys-over--gene-ammons-1962: duplicate of Spotify track already in catalog
- Someone to Watch Over Me (Prestige MPP 2514): someone-to-watch-over-me--gene-ammons-1962: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Sweet Lorraine (Prestige P-7862): sweet-lorraine--gene-ammons-1970: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Lover Man: lover-man--gene-ammons-1970: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Polka Dots and Moonbeams (Prestige PRST 10010): polka-dots-and-moonbeams--gene-ammons-dexter-gordon-1970: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Lover Man (Prestige PRCD-24166-2): lover-man--gene-ammons-dexter-gordon-1970: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- I Can’t Get Started: i-cant-get-started--gene-ammons-dexter-gordon-1970: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- My Funny Valentine: my-funny-valentine--gene-ammons-dexter-gordon-1970: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Misty: misty--gene-ammons-dexter-gordon-1970: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Body and Soul (Prestige PRST-10019): body-and-soul--gene-ammons-sonny-stitt-1971: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Just in Time (Prestige PRST-10065): just-in-time--gene-ammons-james-moody-1971: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Work Song: work-song--gene-ammons-james-moody-1971: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Have You Met Miss Jones: have-you-met-miss-jones--gene-ammons-james-moody-1971: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- I’ll Close My Eyes: ill-close-my-eyes--gene-ammons-james-moody-1971: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Strange Fruit (Prestige PRST-10058): strange-fruit--gene-ammons-1972: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- What Are You Doing the Rest of Your Life: what-are-you-doing-the-rest-of-your-life--gene-ammons-1972: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- God Bless the Child: god-bless-the-child--gene-ammons-sonny-stitt-1973: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Autumn in New York: autumn-in-new-york--gene-ammons-sonny-stitt-1973: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Bye Bye Blackbird: bye-bye-blackbird--gene-ammons-sonny-stitt-1973: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Just in Time (Prestige PRCD-11022-2): just-in-time--gene-ammons-sonny-stitt-1973: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- They Can’t Take That Away from Me: they-cant-take-that-away-from-me--gene-ammons-sonny-stitt-1973: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Exactly Like You: exactly-like-you--gene-ammons-sonny-stitt-1973: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Don’t Go to Strangers: dont-go-to-strangers--gene-ammons-sonny-stitt-1973: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Autumn Leaves: autumn-leaves--gene-ammons-sonny-stitt-1973: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Yardbird Suite (Prestige P-10078): yardbird-suite--gene-ammons-1973: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Since I Fell for You: since-i-fell-for-you--gene-ammons-1973: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Sophisticated Lady: sophisticated-lady--gene-ammons-1973: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- There Is No Greater Love: there-is-no-greater-love--gene-ammons-1973: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Polka Dots and Moonbeams: polka-dots-and-moonbeams--gene-ammons-1973: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- Once I Loved: once-i-loved--gene-ammons-1973: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- ’Round Midnight: round-midnight--gene-ammons-1973: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- I’ll Close My Eyes (Prestige P-10100): ill-close-my-eyes--gene-ammons-sonny-stitt-1973: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- For All We Know: for-all-we-know--gene-ammons-sonny-stitt-1973: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- The More I See You: the-more-i-see-you--gene-ammons-sonny-stitt-1973: no confident Spotify match (not found, or only a different session/remake/other artist's version)
- other sides: Not in catalog: Ammons' other sessions (Red Top, Blue 'n' Boogie, The Twister, Jug, Hittin' the Jug etc.), Eckstine, Woody Herman and Mingus sideman work, and unissued/broadcast items (Birdland 1951, Ahus Pennies) were skipped. Red Top 1947/1953 skipped: existing catalog entry covers the same Spotify track. Sideman-led Herman/Eckstine sessions excluded.

## Willis Jackson

- MusicBrainz: https://musicbrainz.org/artist/826a05c0-d560-4411-a39b-2d6d50a2acc6
- Notes: Willis 'Gator' Jackson (1932-1987), tenor saxophonist: Atlantic honking R&B/jump sides 1950-57, then Prestige organ-tenor combos 1959-68. Used jazzdisco.org Prestige session discographies 1959-1970 (all Jackson sessions scanned for catalog tunes) and Atlantic discographies 1950-1958 (only existing Harlem Nocturne is a catalog tune). Dates/personnel are jazzdisco's. Genre: organ combos Soul jazz; piano-led quintet/quartet dates (1961, 1962-10) Mainstream jazz, consistent with the existing They Didn't Believe Me entry; no Jump blues/R&B entries because none of the early sides are catalog tunes. Several Spotify copies are only on reissue compilations (Cool Gator/Really Groovin'/Cookin' Sherry; Grease 'N' Gravy/The Good Life/Thunderbird; Keep Cooking Gator) - lengths match the originals, none looks like a remake. Muse/Cotillion/later 1970-80s Jackson dates were not checked (jazzdisco has no leader page; Wikipedia lists albums only). MusicBrainz id from search; discography not mined there.
- Added: 27 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Body and Soul | Body and Soul | Prestige PRLP 7232 (Thunderbird), 1962 | 1962-03-31 | Soul jazz | `68yDHEAp1tn9E6tX6HfHuG` | [1](https://www.jazzdisco.org/prestige-records/discography-1962/) |
| The Man I Love | The Man I Love | Prestige PRLP 7172 (Cool "Gator"), 1960 | 1959-05-25 | Soul jazz | `2PvcKZ8tOs9USslFWQwMpB` | [1](https://www.jazzdisco.org/prestige-records/discography-1959/) |
| Stompin’ at the Savoy | Stompin' at the Savoy | Prestige PRLP 7296 (The Good Life) / PRLP 7285 (Grease 'N' Gravy); jazzdisco gives "-" | 1963-05-24 | Soul jazz | `5PZc5qzbM0wr9a9WD5mTKT` | [1](https://www.jazzdisco.org/prestige-records/discography-1963/) |
| How Deep Is the Ocean? | How Deep Is the Ocean? | Prestige PRLP 7172 (Cool Gator), 1959 | 1959-05-25 | Soul jazz | `5ia3iopEpf3N54qAB0h3GD` | [1](https://www.jazzdisco.org/prestige-records/discography-1959/) |
| On the Sunny Side of the Street | On the Sunny Side of the Street | Prestige 45-170, PRLP 7172 (Cool Gator) | 1959-11-09 | Soul jazz | `2LaupTf26zbxAza5nQei1U` | [1](https://www.jazzdisco.org/prestige-records/discography-1959/) |
| Angel Eyes | Angel Eyes | Prestige PRST 7428 (Together Again, Again), 1967 | 1959-05-25 | Soul jazz | `3CL8tWwiODHaae2c8cRomM` | [1](https://www.jazzdisco.org/prestige-records/discography-1959/) |
| Angel Eyes | Angel Eyes | Prestige PRLP 7296 (The Good Life), 1964 | 1963-05-23 | Soul jazz | `5OgC09PJOrD51G9jrgL1j6` | [1](https://www.jazzdisco.org/prestige-records/discography-1963/) |
| Memories of You | Memories Of You | Prestige PRLP 7162 (Please Mr. Jackson), 1959 | 1959-05-25 | Soul jazz | `3tzY9o9kEgxMmtprfX4eOY` | [1](https://www.jazzdisco.org/prestige-records/discography-1959/) |
| It Might As Well Be Spring | It Might As Well Be Spring | Prestige PR 7364 (Together Again!), 1965 | 1960-02-26 | Soul jazz | `3tw3pZVeMhOTXQSKtWgjg2` | [1](https://www.jazzdisco.org/prestige-records/discography-1960/) |
| Days of Wine and Roses | Days of Wine and Roses | Prestige PRLP 7296 (The Good Life), 1964 | 1963-05-23 | Soul jazz | `1Mj6iY1qcQM1si9gaVCKcF` | [1](https://www.jazzdisco.org/prestige-records/discography-1963/) |
| When I Fall in Love | When I Fall in Love | Prestige PRLP 7211 (Cookin' Sherry), 1961 | 1959-11-09 | Soul jazz | `0D2tbeHnrYRN1ZI4pV2tZD` | [1](https://www.jazzdisco.org/prestige-records/discography-1959/) |
| I Remember Clifford | I Remember Clifford | Prestige PRLP 7196 (Really Groovin'), 1961 | 1961-01-10 | Mainstream jazz | `14cihJiVTDmcVoG0qI0GNk` | [1](https://www.jazzdisco.org/prestige-records/discography-1961/) |
| It Never Entered My Mind | It Never Entered My Mind | Prestige Moodsville MVLP 17 (In My Solitude), 1961 | 1961-04-11 | Mainstream jazz | `1dsNMMiPLXVqrcg91v8bdb` | [1](https://www.jazzdisco.org/prestige-records/discography-1961/) |
| She’s Funny That Way (1928; Charles N. Daniels | She's Funny That Way | Prestige PRLP 7183 (Blue Gator) | 1959-05-25 | Soul jazz | `7pM8mordzxcp759fnGAO7y` | [1](https://www.jazzdisco.org/prestige-records/discography-1959/) |
| Secret Love | Secret Love | Prestige 45-258 (Secret Love Parts 1 & 2), PRLP 7273 (Loose...), 1963 | 1963-03-26 | Soul jazz | `6PZOdfXZVy37ldml26Vj4e` | [1](https://www.jazzdisco.org/prestige-records/discography-1963/) |
| Fly Me to the Moon (In Other Words) | Fly Me to the Moon | Prestige PRLP 7296 (The Good Life), 1964 | 1963-05-23 | Soul jazz | `6Qypdm3Wvl300AN51MuIHj` | [1](https://www.jazzdisco.org/prestige-records/discography-1963/) |
| Where Are You | Where Are You? | Prestige PRLP 7211 (Cookin' Sherry), 1961 | 1960-02-26 | Soul jazz | `5SQTJ7CspP7E0JS2bILRId` | [1](https://www.jazzdisco.org/prestige-records/discography-1960/) |
| Without a Song | Without a Song | Prestige PRST 7428 (Together Again, Again), 1967; the same session's Backtrack was Tru-Sound 45-410 | 1961-12-13 | Soul jazz | `7Br4CC14MV2ww2KK2ENGVJ` | [1](https://www.jazzdisco.org/prestige-records/discography-1961/) [2](https://www.jazzdisco.org/brother-jack-mcduff/discography/) |
| The Good Life | The Good Life | Prestige PRLP 7296 (The Good Life), 1964 | 1963-05-23 | Soul jazz | `6rYninYS6wHOjATAbt4RUY` | [1](https://www.jazzdisco.org/prestige-records/discography-1963/) |
| Sometimes I feel Like a Motherless Child | Sometimes I Feel Like a Motherless Child | Prestige Moodsville MVLP 17 (In My Solitude), 1961 | 1961-04-11 | Mainstream jazz | `6P1cTRH3GA2DNbFya5g3PZ` | [1](https://www.jazzdisco.org/prestige-records/discography-1961/) |
| Nancy (with the Laughing Face) | Nancy (with the Laughing Face) | Prestige Moodsville MVLP 17 (In My Solitude), 1961 | 1961-04-11 | Mainstream jazz | `7quLKEcRtL7JugnPKC5oj5` | [1](https://www.jazzdisco.org/prestige-records/discography-1961/) |
| Try a Little Tenderness | Try a Little Tenderness | Prestige PRLP 7183 (Blue Gator) | 1960-08-16 | Soul jazz | `1Siwalleuwb563zlKD7AtT` | [1](https://www.jazzdisco.org/prestige-records/discography-1960/) |
| Dancing on the Ceiling | Dancing On The Ceiling | Prestige PRST 7428 (Together Again, Again), 1967 | 1960-02-26 | Soul jazz | `6MeDFwc4hOXqO3PUVai6aQ` | [1](https://www.jazzdisco.org/prestige-records/discography-1960/) |
| Careless Love | Careless Love | Prestige 45-194, PRLP 7196 (Really Groovin'), 1961 | 1961-01-10 | Mainstream jazz | `6P41bpywlMUjxD6WyGdgvg` | [1](https://www.jazzdisco.org/prestige-records/discography-1961/) |
| What Will I Tell My Heart | What Will I Tell My Heart | Prestige PRLP 7273 (Loose...), 1963 (jazzdisco "-" for this track) | 1963-03-26 | Soul jazz | `4ByUD3PuaQRplFa2n2sXae` | [1](https://www.jazzdisco.org/prestige-records/discography-1963/) |
| After Hours | After Hours | Prestige PRLP 7273 (Loose...), 1963 | 1963-03-26 | Soul jazz | `5szVZjl2BHud56yyoGI3oG` | [1](https://www.jazzdisco.org/prestige-records/discography-1963/) |
| I Left My Heart in San Francisco | I Left My Heart In San Francisco | Prestige 45-234, PRLP 7260 (Bossa Nova Plus), 1963 | 1962-10-30 | Mainstream jazz | `6vEhoiYbDCOU4yLNcd04Cz` | [1](https://www.jazzdisco.org/prestige-records/discography-1962/) |

Left out:

- Three Little Words (Prestige PR 7364): duplicate of existing catalog entry (three-little-words--willis-jackson-jack-mcduff-1959, same 1959-05-25 session)
- They Didn't Believe Me (Moodsville MVLP 17): duplicate of existing catalog entry (they-didnt-believe-me--willis-jackson-1961, 1961-04-11)
- Harlem Nocturne (Atlantic 946): already in catalog (harlem-nocturne--willis-jackson-1951; note it is genred Swing there although the style reads honking R&B)
- What Kind of Fool Am I (Prestige 45-234 / PRLP 7260 (1962-10-30)): no Spotify match (searched Willis Jackson, More Gravy, 1962; no results)
- (non-catalog) (-): Other sides not in catalog (e.g. Prestige originals Gator Tail, Please Mr. Jackson, Cool Grits, Come Back to Sorrento (not a catalog title), Neapolitan Nights; Atlantic 1950-57 sides Gator's Groove, Estrellita, Here in My Heart, Back Door, plus Ruth Brown backing dates): not in catalog.

## Jack McDuff

- MusicBrainz: https://musicbrainz.org/search?query=Brother+Jack+McDuff&type=artist (id not retrieved, MB rate-limited)
- Notes: Brother Jack McDuff (1926-2001), Hammond organist. Used the jazzdisco.org Brother Jack McDuff discography (1960-1976, leader sessions; every title compared against the catalog). Only 1960-63 Prestige dates hit catalog tunes; the Atlantic/Cadet/Muse-era titles had none. Sideman dates (Gene Ammons, Sonny Stitt, George Benson, Kenny Burrell etc.) are already in the catalog under those leaders. The Willis Jackson/McDuff joint dates are in willis-jackson.json. All genres Soul jazz (organ combos), consistent with existing McDuff entries. After Hours / I Cover the Waterfront / One O'Clock Jump are only on compilations on Spotify (lengths match across several compilations, 'Screamin'' itself is not on Spotify).
- Added: 8 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| I Cover the Waterfront | I Cover The Waterfront | Prestige PRLP 7259 (Screamin'), PRST 7596 | 1962-10-23 | Soul jazz | `6KJ86PJ7l3hrpQr6HLveWJ` | [1](https://www.jazzdisco.org/brother-jack-mcduff/discography/) |
| Mean to Me | Mean To Me | Prestige PRLP 7185 (Tough 'Duff), 1960 | 1960-07-12 | Soul jazz | `2yF9YJEHH6Asc20FD0zoTW` | [1](https://www.jazzdisco.org/brother-jack-mcduff/discography/) |
| One O’clock Jump | One O'Clock Jump | Prestige PRLP 7259 (Screamin') | 1962-10-23 | Soul jazz | `2t2C2epG51TGBzYhYB1eFV` | [1](https://www.jazzdisco.org/brother-jack-mcduff/discography/) |
| You’re Driving Me Crazy (What Did I Do?) | You're Driving Me Crazy | Prestige PRLP 7174 (Brother Jack), 1960 | 1960-01-25 | Soul jazz | `2sV4LC63NcYZHOuPgOOzgp` | [1](https://www.jazzdisco.org/brother-jack-mcduff/discography/) |
| I Want a Little Girl | I Want a Little Girl | Prestige PRLP 7199 (The Honeydripper), 1961 | 1961-02-03 | Soul jazz | `4cuQWqRw1DS2o9IOlD7hTP` | [1](https://www.jazzdisco.org/brother-jack-mcduff/discography/) |
| It Ain’t Necessarily So | It Ain't Necessarily So | Prestige PRLP 7274 (Live!), 1963 | 1963-06-05 | Soul jazz | `47bhRswu63Jl8eCF6jr1zy` | [1](https://www.jazzdisco.org/brother-jack-mcduff/discography/) |
| I’ll Be Seeing You | I'll Be Seeing You | Prestige PRLP 7220 (Goodnight, It's Time to Go), 1962 | 1961-07-14 | Soul jazz | `2hPDEGTTLZ9Pr6rmqkUsbs` | [1](https://www.jazzdisco.org/brother-jack-mcduff/discography/) |
| After Hours | After Hours | Prestige PRLP 7259 (Screamin') | 1962-10-23 | Soul jazz | `4u3ifngad16tBhLBvOjC4y` | [1](https://www.jazzdisco.org/brother-jack-mcduff/discography/) |

Left out:

- Organ Grinder's Swing (Prestige 45-169 / PRLP 7174 (1960-01-25)): duplicate of existing catalog entry (organ-grinders-swing--mcduff-1960)
- Undecided (Prestige PRLP 7274 (1963-06-05)): duplicate of existing catalog entry (undecided--jack-mcduff-1963)
- 9:20 Special (Prestige PRST 7791 (Soul/Jazz Giants, 1970), session 1963-01-02 big band): no Spotify match (searched Jack McDuff, Soul Jazz Giants, 1963; no results)
- Midnight Sun (1963-01-02 big-band session): unissued per jazzdisco
- (non-catalog) (-): Other McDuff sides (Brother Jack, Rock Candy, Sanctified Waltz, Hot Barbeque, etc.): not in catalog.

## Hank Crawford

- MusicBrainz: https://musicbrainz.org/artist/7892bb19-96be-4e3a-b537-208700210a3f
- Added: 25 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Love for Sale | Love For Sale | The World of Hank Crawford (Milestone, 2000) | 2000-02 | Mainstream jazz | `6tocNOHW2ORw84dOOIFsuL` | [1](https://en.wikipedia.org/wiki/The_World_of_Hank_Crawford) |
| I Should Care | I Should Care | South Central (Milestone, 1993) | 1992-08 | Mainstream jazz | `66Om6upoL0NNhClKT20ekA` | [1](https://en.wikipedia.org/wiki/South_Central_(album)) |
| Star Eyes | Star Eyes | The World of Hank Crawford (Milestone, 2000) | 2000-02 | Mainstream jazz | `7IgXIkmLtYAR2KAbdlFURj` | [1](https://en.wikipedia.org/wiki/The_World_of_Hank_Crawford) |
| Things Ain’t What They Used to Be | Things Ain't What They Used To Be | Indigo Blue (Milestone, 1983) | 1983-08 | Mainstream jazz | `05ZAJIcutUHqxDVLW49hWd` | [1](https://en.wikipedia.org/wiki/Indigo_Blue_(album)) |
| The Very Thought of You | The Very Thought Of You | Indigo Blue (Milestone, 1983) | 1983-08 | Mainstream jazz | `0j3TiPZpObCmBJLb4BaBO2` | [1](https://en.wikipedia.org/wiki/Indigo_Blue_(album)) |
| Come Sunday | Come Sunday | The World of Hank Crawford (Milestone, 2000) | 2000-02 | Mainstream jazz | `3If8KQWtApPUzWpCGJi7A5` | [1](https://en.wikipedia.org/wiki/The_World_of_Hank_Crawford) |
| Imagination | Imagination | We Got a Good Thing Going (Kudu, 1972) | 1972 | Contemporary jazz | `72oBAFiDKI4b3cG4KCdd8G` | [1](https://en.wikipedia.org/wiki/We_Got_a_Good_Thing_Going) |
| Good Bait | Good Bait | The World of Hank Crawford (Milestone, 2000) | 2000-02 | Mainstream jazz | `75QDA8cPqMoyrm8DAf8ZqS` | [1](https://en.wikipedia.org/wiki/The_World_of_Hank_Crawford) |
| Falling in Love with Love | Falling In Love With Love | South Central (Milestone, 1993) | 1992-08 | Mainstream jazz | `1PxF1awYfNLn73PkG2zFXc` | [1](https://en.wikipedia.org/wiki/South_Central_(album)) |
| The Christmas Song | The Christmas Song | We Got a Good Thing Going (Kudu, 1972) | 1972 | Contemporary jazz | `5ecYOZpUjpwBCxtfoZ9nU6` | [1](https://en.wikipedia.org/wiki/We_Got_a_Good_Thing_Going) |
| Winter Wonderland | Winter Wonderland | We Got a Good Thing Going (Kudu, 1972) | 1972 | Contemporary jazz | `1QHv0EKNMeAlqLJVPfLpAR` | [1](https://en.wikipedia.org/wiki/We_Got_a_Good_Thing_Going) |
| Never Let Me Go | Never Let Me Go | Mr. Blues Plays Lady Soul (Atlantic, 1969) | 1969-02 | Soul jazz | `61sclrBtOuUOh2HfEfP6Uc` | [1](https://en.wikipedia.org/wiki/Mr._Blues_Plays_Lady_Soul) |
| I’m Just a Lucky So and So | I'm Just a Lucky so and So | We Got a Good Thing Going (Kudu, 1972) | 1972 | Contemporary jazz | `6e9VP1DnOoPCPuKtTKFJGQ` | [1](https://en.wikipedia.org/wiki/We_Got_a_Good_Thing_Going) |
| Street of Dreams | Street Of Dreams | Midnight Ramble (Milestone, 1983) | 1982-11 | Mainstream jazz | `6bUgYNDrtaJQ33E8762hWI` | [1](https://en.wikipedia.org/wiki/Midnight_Ramble_(album)) |
| Trouble in Mind | Trouble In Mind | Night Beat (Milestone, 1989) | 1988 | Mainstream jazz | `3ABJgsQrdVltj0LNy3DsWo` | [1](https://en.wikipedia.org/wiki/Night_Beat_(Hank_Crawford_album)) |
| Parker’s Mood | Parker's Mood | It's a Funky Thing to Do (Cotillion, 1971) | 1970-12-10 | Soul jazz | `6dCTtFGLHeakgd1W4k47Yk` | [1](https://en.wikipedia.org/wiki/It's_a_Funky_Thing_to_Do) |
| Canadian Sunset | Canadian Sunset | Hank Crawford's Back (Kudu, 1976) | 1976 | Soul jazz | `4yppnXveKHDcV0dnjCuup7` | [1](https://en.wikipedia.org/wiki/Hank_Crawford's_Back) |
| Canadian Sunset | Canadian Sunset | Groove Master (Milestone, 1990) | 1990 | Soul jazz | `5J8FqELmWU5BcN7FeWAUr4` | [1](https://en.wikipedia.org/wiki/Groove_Master) |
| Everything I Have Is Yours | Everything I Have Is Yours | Tight (Milestone, 1996) | 1996 | Mainstream jazz | `5hEV9v2cHs8VeZxnSKhpdb` | [1](https://en.wikipedia.org/wiki/Tight_(Hank_Crawford_album)) |
| Deep River | Deep River | Midnight Ramble (Milestone, 1983) | 1982-11 | Mainstream jazz | `5WO9g3a1Rn2rtSg07nhHIG` | [1](https://en.wikipedia.org/wiki/Midnight_Ramble_(album)) |
| Trust in Me | Trust In Me | The World of Hank Crawford (Milestone, 2000) | 2000-02 | Mainstream jazz | `7GKp30j5JLRj7UvsQxgNj8` | [1](https://en.wikipedia.org/wiki/The_World_of_Hank_Crawford) |
| I Want to Talk About You | I Want To Talk About You | South Central (Milestone, 1993) | 1992-08 | Mainstream jazz | `371JBsltENPSrT6PWWdzqa` | [1](https://en.wikipedia.org/wiki/South_Central_(album)) |
| I Can’t Stop Loving You | I Can't Stop Loving You | Hank Crawford's Back (Kudu, 1976) | 1976 | Soul jazz | `2ieDnWCwFSESDjT0Ru4uxc` | [1](https://en.wikipedia.org/wiki/Hank_Crawford's_Back) |
| What a Wonderful World (1967; Bob Thiele | What A Wonderful World | Night Beat (Milestone, 1989) | 1988 | Mainstream jazz | `2wdHMgtUbA5F75SB6ibGXr` | [1](https://en.wikipedia.org/wiki/Night_Beat_(Hank_Crawford_album)) |
| This Is All I Ask | This Is All I Ask | We Got a Good Thing Going (Kudu, 1972) | 1972 | Contemporary jazz | `3U77QK3UFn7as0L7PqdT0G` | [1](https://en.wikipedia.org/wiki/We_Got_a_Good_Thing_Going) |

Left out:

- The Second Time Around (Double Cross / Soul Survivors): recording date ambiguous (Double Cross sessions 1965 and 1967; Soul Survivors 1986 version not found on Spotify)
- Caravan (Road Tested): no Spotify match for Road Tested track
- Good Morning Heartache (Wildflower): duplicate of existing catalog entry (good-morning-heartache--hank-crawford-1973)

## Hank Crawford (follow-up pass)

- MusicBrainz: https://musicbrainz.org/artist/7892bb19-96be-4e3a-b537-208700210a3f
- Notes: Follow-up. The 11 held-cross-year entries are re-dated to the track sessions found in the jazzdisco.org Atlantic catalog pages (1300/1400 series); their ids changed where the year changed (old id in each note). In the Wee Small Hours (Kudu) has no per-track session date (album sessions Aug 1971 and Jan 1972), so it uses the 1972 release year with dateIsRelease. Also added: After Dark (2), Soul of the Ballad (Atlantic SD 1405, 1963, Marty Paich) four tunes dated from jazzdisco, Angel Eyes from More Soul. Note that earlier-merged Never Let Me Go can be dated 1969-02-12 (jazzdisco).
- Added: 16 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Star Dust | Stardust | Soul of the Ballad (Atlantic SD 1405, 1963) | 1963-02-16 | Soul jazz | `0OodwhN86RKcRlttGa6SCD` | [1](https://www.jazzdisco.org/atlantic-records/catalog-1400-series/) |
| Angel Eyes | Angel Eyes | More Soul (Atlantic SD 1356, 1961) | 1960-10-07 | Soul jazz | `6fmHnUwt5HyPGOsKKD8JNY` | [1](https://www.jazzdisco.org/atlantic-records/catalog-1300-series/) |
| Easy Living | Easy Living | The Soul Clinic (Atlantic, 1962) | 1961-02-24 | Soul jazz | `1SeN39Olm4q170j4dpNiqs` | [1](https://www.jazzdisco.org/atlantic-records/catalog-1300-series/) |
| Don’t Get Around Much Anymore | Don't Get Around Much Anymore | Dig These Blues (Atlantic, 1965) | 1965-02-11 | Soul jazz | `1dE9fwLquz49PcAsGY044X` | [1](https://www.jazzdisco.org/atlantic-records/catalog-1400-series/) |
| Stormy Weather (Keeps Rainin’ All the Time) | Stormy Weather | Soul of the Ballad (Atlantic SD 1405, 1963) | 1963-02-16 | Soul jazz | `5oNbOMDuBsO3eSFwFGVoJ0` | [1](https://www.jazzdisco.org/atlantic-records/catalog-1400-series/) |
| Makin’ Whoopee | Makin' Whoopee | After Hours (Atlantic, 1966) | 1965-11-17 | Soul jazz | `633XKoCgVMpZg6ifTXDCSi` | [1](https://www.jazzdisco.org/atlantic-records/catalog-1400-series/) |
| Baby Won’t You Please Come Home | Baby Won't You Please Come Home | Dig These Blues (Atlantic, 1965) | 1965-02-11 | Soul jazz | `5b9DvkfeeQcK72YBLSyqx4` | [1](https://www.jazzdisco.org/atlantic-records/catalog-1400-series/) |
| That’s All | That's All | After Dark (Milestone, 1998) | 1998-02 | Mainstream jazz | `4BTiEKiXE7elCLMyxLttFf` | [1](https://en.wikipedia.org/wiki/After_Dark_(Hank_Crawford_album)) |
| Please Send Me Someone to Love | Please Send Me Someone to Love | The Soul Clinic (Atlantic, 1962) | 1961-02-24 | Soul jazz | `7HyF8nLSlhuWRqsrItsOCT` | [1](https://www.jazzdisco.org/atlantic-records/catalog-1300-series/) |
| In the Wee Small Hours of the Morning | In the Wee Small Hours of the Morning | Help Me Make It Through the Night (Kudu, 1972) | 1972 (release) | Contemporary jazz | `2e8Jb9wfmIpc4of9xdvxzw` | [1](https://en.wikipedia.org/wiki/Help_Me_Make_It_Through_the_Night_(Hank_Crawford_album)) |
| You’ve Changed | You've Changed | From the Heart (Atlantic, 1962) | 1962-04-13 | Soul jazz | `0EQgNucxvHWfogLbp1sA9M` | [1](https://www.jazzdisco.org/atlantic-records/catalog-1300-series/) |
| Blueberry Hill | Blueberry Hill | Soul of the Ballad (Atlantic SD 1405, 1963) | 1963-02-16 | Soul jazz | `5Y9Qqs0akyJt5rjEHveama` | [1](https://www.jazzdisco.org/atlantic-records/catalog-1400-series/) |
| Amazing Grace | Amazing Grace | After Dark (Milestone, 1998) | 1998-02 | Mainstream jazz | `2cM7vGR7mH0eS9D5OpVUWe` | [1](https://en.wikipedia.org/wiki/After_Dark_(Hank_Crawford_album)) |
| After Hours | After Hours | After Hours (Atlantic, 1966) | 1966-01-07 | Soul jazz | `48k38lQKjUgJdt8K4obi0b` | [1](https://www.jazzdisco.org/atlantic-records/catalog-1400-series/) |
| Route 66 | Route 66 | Mr. Blues (Atlantic, 1967) | 1965-11-17 | Soul jazz | `5dbxo1xSG6yXxW0ieLeDRI` | [1](https://www.jazzdisco.org/atlantic-records/catalog-1400-series/) |
| I Left My Heart in San Francisco | I Left My Heart in San Francisco | Soul of the Ballad (Atlantic SD 1405, 1963) | 1963-02-20 | Soul jazz | `1ziCKBhK7lWmi8kaRi1Cun` | [1](https://www.jazzdisco.org/atlantic-records/catalog-1400-series/) |

Left out:

- Cherokee / Confirmation / All Blues / Centerpiece (various (MusicBrainz)): no dated source found; not on any album page read
- The Second Time Around (Double Cross / Soul Survivors): still ambiguous (Double Cross sessions 1965 and 1967; jazzdisco gives no track date)
- Caravan (Road Tested): no Spotify match

## Ray Charles, B. B. King, Louis Prima (leftovers)

- Notes: Follow-up search of eight dated-but-unsearched tunes. 6 Spotify queries for Ray Charles/B.B. King, 2 for Prima. Only Sing, Sing, Sing (1936) matched. Ray Charles ABC-era sides are not on Spotify in PL; B.B. King Auld Lang Syne is already in the catalog.
- Added: 1 recording

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Sing, Sing, Sing | Sing, Sing, Sing | Brunswick (LA1106), 1936 | 1936-02-28 | Swing | `2KkOOLkS8r64TZGx2ZjCoO` | [1](https://adp.library.ucsb.edu/index.php/matrix/refer/2000664671) |

Left out:

- Cry Me a River (Sweet & Sour Tears, ABC-Paramount 480 (1964-05-08)): no Spotify match (searched with album hint; Spotify has no track of this ABC-era recording)
- I Cried for You (Sweet & Sour Tears, ABC-Paramount 480 (1964-05-08)): no Spotify match (searched with album hint; Spotify has no track of this ABC-era recording)
- Willow Weep for Me (Sweet & Sour Tears, ABC-Paramount 480 (1964-05-08)): no Spotify match for the 1964 ABC take; the Spotify tracks (4:57-5:02) are the 1950s Atlantic / David Newman Fathead session, a different recording
- I Want to Talk About You (ABC single (1965-02)): no Spotify match (searched, only unrelated tracks)
- Without a Song (ABC single (1963-07-10)): no Spotify match (searched, only unrelated tracks)
- Auld Lang Syne (A Christmas Celebration of Hope, MCA, 2001): duplicate of existing auld-lang-syne--bb-king-2001 (same Spotify track 3k5ja9RLntFO9cfn0PwinU)
- Lazy River (Brunswick LA1104 (1936-02-28)): no Spotify match (only Bechet/Spanier and unrelated tracks)

## Helen Humes

- MusicBrainz: https://musicbrainz.org/artist/60e492fd-d953-4de0-a6d1-2d5d27f2e0bb
- Notes: Singer (1913-1981). Catalog candidates came from the MusicBrainz recording list (matched against catalog titles), the Wikipedia discography and the jazzdisco.org Contemporary 1959-60 and 1961-62 session listings (full dates and personnel) plus Mercury 1947. Spotify step done after the block lifted: matched by title, credited artist, album and length to the original LP releases (1959 tracks from the 1990 OJC remaster of 'Tain't Nobody's Biz-ness If I Do; Songs I Like to Sing!; Swingin' with Humes). Bill Bailey exists only on a compilation (2:23). Blue and Sentimental (1947) was searched later but rejected (see below). Later 1970s-80s albums (Muse, Black & Blue, Columbia) have no per-track dates found.
- Added: 24 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Star Dust | Stardust | Contemporary M3571, Helen Humes ('Tain't Nobody's Biz-ness If I Do), 1960 | 1959-02-10 | Vocal jazz | `1yYmq9xq1DXoytHTtxB7y2` | [1](https://www.jazzdisco.org/contemporary-records/discography-1959-1960/) |
| St. Louis Blues | St. Louis Blues | Contemporary M3582, Songs I Like to Sing!, 1961 | 1960-09 | Vocal jazz | `6QSX9QlVGXtalLXySzdYht` | [1](https://www.jazzdisco.org/contemporary-records/discography-1959-1960/) |
| Ain’t Misbehavin’ | Ain't Misbehavin' | Contemporary M3571, Helen Humes ('Tain't Nobody's Biz-ness If I Do), 1960 | 1959-01-05 | Vocal jazz | `668DPC98Xdc1wxomdcjjrw` | [1](https://www.jazzdisco.org/contemporary-records/discography-1959-1960/) |
| I Got It Bad (and That Ain’t Good) | I Got It Bad And That Ain't Good | Contemporary M3571, Helen Humes ('Tain't Nobody's Biz-ness If I Do), 1960 | 1959-01-27 | Vocal jazz | `67mwD7cGLcMHyOn0ljHQXk` | [1](https://www.jazzdisco.org/contemporary-records/discography-1959-1960/) |
| Pennies from Heaven | Pennies from Heaven | Contemporary M3598, Swingin' with Humes, 1961 | 1961-07 | Vocal jazz | `5SW43MrwGAfLYnHFRSqUe8` | [1](https://www.jazzdisco.org/contemporary-records/discography-1961-1962/) |
| I Surrender Dear | I Surrender Dear | Contemporary M3598, Swingin' with Humes, 1961 | 1961-07 | Vocal jazz | `58HfcJErlK46EodwUSvKp8` | [1](https://www.jazzdisco.org/contemporary-records/discography-1961-1962/) |
| My Old Flame | My Old Flame | Contemporary M3582, Songs I Like to Sing!, 1961 | 1960-09-08 | Vocal jazz | `3PAabUESnl85TpeNt9Rmts` | [1](https://www.jazzdisco.org/contemporary-records/discography-1959-1960/) |
| The Very Thought of You | The Very Thought of You | Contemporary M3598, Swingin' with Humes, 1961 | 1961-07 | Vocal jazz | `0ON5PE4t75g82zF8J6yAH2` | [1](https://www.jazzdisco.org/contemporary-records/discography-1961-1962/) |
| If I Could Be with You (One Hour Tonight) | If I Could Be With You | Contemporary M3582, Songs I Like to Sing!, 1961 | 1960-09-08 | Vocal jazz | `4ofsUOLbsCPP6P5IN6NFrS` | [1](https://www.jazzdisco.org/contemporary-records/discography-1959-1960/) |
| Don’t Worry ’Bout Me | Don't Worry 'Bout Me | Contemporary M3582, Songs I Like to Sing!, 1961 | 1960-09 | Vocal jazz | `18GfuMdp3qmSBBmc06yi4z` | [1](https://www.jazzdisco.org/contemporary-records/discography-1959-1960/) |
| Imagination | Imagination | Contemporary M3582, Songs I Like to Sing!, 1961 | 1960-09-08 | Vocal jazz | `3FewhsFhh1LPbb0SGEza5L` | [1](https://www.jazzdisco.org/contemporary-records/discography-1959-1960/) |
| Baby Won’t You Please Come Home | Baby Won't You Please Come Home | Contemporary M3598, Swingin' with Humes, 1961 | 1961-07 | Vocal jazz | `7AvnZ9Bv445LlL818wm8Qq` | [1](https://www.jazzdisco.org/contemporary-records/discography-1961-1962/) |
| Love Me or Leave Me | Love Me Or Leave Me | Contemporary M3582, Songs I Like to Sing!, 1961 | 1960-09 | Vocal jazz | `7lJZfqCF85itRYRCzWY2Z8` | [1](https://www.jazzdisco.org/contemporary-records/discography-1959-1960/) |
| Someday My Prince Will Come | Some Day My Prince Will Come | Contemporary M3598, Swingin' with Humes, 1961 | 1961-07 | Vocal jazz | `3wuEFzkcSF9DYkMDrHxLte` | [1](https://www.jazzdisco.org/contemporary-records/discography-1961-1962/) |
| You’re Driving Me Crazy (What Did I Do?) | You're Driving Me Crazy | Contemporary M3582, Songs I Like to Sing!, 1961 | 1960-09 | Vocal jazz | `2rN7pl0GyyrD1bOlFzRJth` | [1](https://www.jazzdisco.org/contemporary-records/discography-1959-1960/) |
| I’m Confessin’ That I Love You | I'm Confessin' | Contemporary M3598, Swingin' with Humes, 1961 | 1961-07 | Vocal jazz | `1YAmzOrrwgufL2wBNoh9vw` | [1](https://www.jazzdisco.org/contemporary-records/discography-1961-1962/) |
| When the Saints Go Marching In | When The Saints Go Marching In | Contemporary M3571, Helen Humes ('Tain't Nobody's Biz-ness If I Do), 1960 | 1959-01-05 | Vocal jazz | `4QDy8eOfQlPWrLcMcNt917` | [1](https://www.jazzdisco.org/contemporary-records/discography-1959-1960/) |
| You Can Depend on Me | You Can Depend On Me | Contemporary M3571, Helen Humes ('Tain't Nobody's Biz-ness If I Do), 1960 | 1959-02-10 | Vocal jazz | `7cYzJq9UYAKGnbu1VjKl3T` | [1](https://www.jazzdisco.org/contemporary-records/discography-1959-1960/) |
| There’ll Be Some Changes Made | There'll Be Some Changes Made | Contemporary M3598, Swingin' with Humes, 1961 | 1961-07 | Vocal jazz | `4s8MlXMTRe1meTM98MUJOo` | [1](https://www.jazzdisco.org/contemporary-records/discography-1961-1962/) |
| My Blue Heaven | My Blue Heaven | Contemporary M3598, Swingin' with Humes, 1961 | 1961-07 | Vocal jazz | `0ugbdzAugBNZw8eMX3P9Te` | [1](https://www.jazzdisco.org/contemporary-records/discography-1961-1962/) |
| Trouble in Mind | Trouble In Mind | Contemporary M3571, Helen Humes ('Tain't Nobody's Biz-ness If I Do), 1960 | 1959-02-10 | Vocal jazz | `25RSBzGeeCE7Bt4p2X4L9R` | [1](https://www.jazzdisco.org/contemporary-records/discography-1959-1960/) |
| Please Don’t Talk About Me When I’m Gone | Please Don't Talk About Me When I'm Gone | Contemporary M3582, Songs I Like to Sing!, 1961 | 1960-09 | Vocal jazz | `2rN6NtEcMXPrcb5COnO2YI` | [1](https://www.jazzdisco.org/contemporary-records/discography-1959-1960/) |
| When Day Is Done | When Day Is Done | Contemporary M3598, Swingin' with Humes, 1961 | 1961-07 | Vocal jazz | `1GiLf2gvfnMjdVXNrF23XI` | [1](https://www.jazzdisco.org/contemporary-records/discography-1961-1962/) |
| Bill Bailey, Won’t You Please Come Home | Bill Bailey, Won't You Please Come Home? | Contemporary M3571, Helen Humes ('Tain't Nobody's Biz-ness If I Do), 1960 | 1959-01-05 | Vocal jazz | `7hPbaBK46edJiA4VFVJfva` | [1](https://www.jazzdisco.org/contemporary-records/discography-1959-1960/) |

Left out:

- Blue and Sentimental (Mercury 8047, 1947-04-02): searched; the only Spotify copy is a Classics compilation labelled 1947-06-24, so the take could not be confirmed; rejected
- Somebody Loves Me (Mercury, 1948): no confirmed date: 1948-05-18 New York comes only from a Fresh Sound CD listing seen in a search snippet; verify before adding. Candidate genre Jump blues.
- See See Rider (Philo P125 (Aladdin), 1946): session undated (release ~1946-03 per 45worlds), would be dateIsRelease 1946; candidate genre Jump blues.
- This Love of Mine (Mercury (Chronological Classics 1948-1950)): undated; no session date found; not searched
- These Foolish Things, My Old Flame, I've Got a Crush on You (Helen Humes and the Muse All Stars (Muse, 1978/1980)): live 1978 album, per-track date not verified; not searched
- Exactly Like You, Sometimes I'm Happy (Sneakin' Around, Black & Blue 1974): session date not found; not searched
- I Hadn't Anyone Till You, It's Wonderful (Midsummer Night's Songs (with Red Norvo, RCA 1974)): session date not found; not searched
- Just in Time, You've Changed, Blue Turning Grey Over You (The New Year's Eve (MusicBrainz 1991)): undated live issue; not searched
- 'Deed I Do (live, 1976) (Contemporary 1976 [1994]): live, per-track date not found; not searched
- All or Nothing at All, It's the Talk of the Town, Don't Worry 'Bout Me alternate take, other later reissue-only tracks (various 1970s-80s): undated; not searched
- Don't Be That Way, I Ain't Got Nobody (1938), My Heart Belongs to Daddy, Pennies from Heaven etc. with Count Basie (Decca 1938-39): Count Basie Orchestra sides / already in catalog (my-heart-belongs-to-daddy--basie-1939); skipped
- Mean to Me, Solitude (Contemporary 1960/61) (Songs I Like to Sing / Swingin' with Humes): duplicate of existing mean-to-me--helen-humes-1960, solitude--helen-humes-1961
- Among My Souvenirs, A Good Man Is Hard to Find, 'Tain't Nobody's Biz-ness, When I Grow Too Old to Dream, S'posin', Be-Baba-Leba and other R&B sides (various): not in catalog

## Jimmy Rushing

- MusicBrainz: https://musicbrainz.org/artist/88c5de60-fa1a-4179-8100-ecd74c4edb73
- Notes: Blues shouter (1901-1972). Candidates come from the MusicBrainz recording list matched against catalog titles, the Wikipedia discography and album pages, and DAHR matrix listings for the Columbia sessions (Nov 1956 Buck Clayton; Feb 1958 Big Brass; June 1959 Lullabies) seen only through search results because DAHR returns 403 to scripts. Spotify step done after the block lifted: each track was checked against the inferred album and LP length (Jazz Odyssey, Big Brass, Brubeck and Rushing, Every Day I Have the Blues, Master Jazz All Stars all matched; Russian Lullaby 5:40-5:43). Track-to-album assignment for the Columbia sides is inferred from MusicBrainz and should be checked against Spotify album/length at search time.
- Added: 24 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| These Foolish Things | These Foolish Things | Master Jazz, Gee Baby Ain't I Been Good to You, 1971 | 1967 | Mainstream jazz | `2TbKV9npnsxDiL6sYZSs0c` | [1](https://en.wikipedia.org/wiki/Jimmy_Rushing) |
| Gee Baby, Ain’t I Good to You | Gee, Baby, Ain't I Good to You | Master Jazz, Gee Baby Ain't I Been Good to You, 1971 | 1967 | Mainstream jazz | `4V2mTRRy8nOsGD70UWrn4e` | [1](https://en.wikipedia.org/wiki/Jimmy_Rushing) |
| Rosetta | Rosetta | Columbia CL 963, The Jazz Odyssey of James Rushing Esq., 1957 | 1956-11 | Mainstream jazz | `2uVWcgUlznWcwFqij58p0B` | [1](https://adp.library.ucsb.edu/index.php/matrix/refer/2000728107) [2](https://en.wikipedia.org/wiki/Jimmy_Rushing) |
| Baby Won’t You Please Come Home | Baby Won't You Please Come Home | Columbia CL 963, The Jazz Odyssey of James Rushing Esq., 1957 | 1956-11 | Mainstream jazz | `4wIPCC49rgHTXcadwUj1Lf` | [1](https://adp.library.ucsb.edu/index.php/matrix/refer/2000728107) [2](https://en.wikipedia.org/wiki/Jimmy_Rushing) |
| When You’re Smiling | When You're Smiling (The Whole World Smiles with You) | Columbia CL 1152, Little Jimmy Rushing and the Big Brass, 1958 | 1958-02 | Vocal jazz | `17lv4G9sYRKxFQpyHFc1JK` | [1](https://adp.library.ucsb.edu/index.php/matrix/refer/2000728120) [2](https://adp.library.ucsb.edu/index.php/matrix/refer/2000728117) |
| St. James Infirmary | St. James Infirmary | Master Jazz, Gee Baby Ain't I Been Good to You, 1971 | 1967 | Mainstream jazz | `6fB1hsqY8nqXeelhybKDiQ` | [1](https://en.wikipedia.org/wiki/Jimmy_Rushing) |
| I Never Knew | I Never Knew (I Could Love Anyone Like I'm Loving You) | Columbia, Brubeck & Rushing, 1960 | 1960 | Cool jazz | `2NhHIZtffB2TvQurfmiXup` | [1](https://en.wikipedia.org/wiki/Brubeck_and_Rushing) |
| Someday Sweetheart | Someday Sweetheart | Columbia CL 1152, Little Jimmy Rushing and the Big Brass, 1958 | 1958-02 | Vocal jazz | `5HXIHAtbwXU6hK4zt8vkd3` | [1](https://adp.library.ucsb.edu/index.php/matrix/refer/2000728120) [2](https://adp.library.ucsb.edu/index.php/matrix/refer/2000728117) |
| Some of These Days | Some of These Days | Columbia CL 963, The Jazz Odyssey of James Rushing Esq., 1957 | 1956-11 | Mainstream jazz | `3Y5KyaNEcVqFyXudeJBkhx` | [1](https://adp.library.ucsb.edu/index.php/matrix/refer/2000728107) [2](https://en.wikipedia.org/wiki/Jimmy_Rushing) |
| Trouble in Mind | Trouble In Mind | Columbia CL 1605, Bessie - Clara - Mamie & Trixie (The Songs They Made Famous), 1961 | 1960 | Mainstream jazz | `7fVfkiOHkKAm72BAaBOUHg` | [1](https://en.wikipedia.org/wiki/Jimmy_Rushing) [2](https://adp.library.ucsb.edu/index.php/objects/refer/668008) |
| Who’s Sorry Now? | Who's Sorry Now? | Master Jazz, Gee Baby Ain't I Been Good to You, 1971 | 1967 | Mainstream jazz | `5HsfkE8keoX6l1QDrbzr7P` | [1](https://en.wikipedia.org/wiki/Jimmy_Rushing) |
| Russian Lullaby | Russian Lullaby | Columbia CL 1401, Rushing Lullabies, 1959 | 1959-06-19 | Vocal jazz | `0XMCA0WmJOHgUO5V939jyW` | [1](https://adp.library.ucsb.edu/index.php/matrix/refer/2000728137) |
| Am I Blue | Am I Blue? | Columbia, Brubeck & Rushing, 1960 | 1960 | Cool jazz | `4mMrMLVyvT4z6GAcV650sJ` | [1](https://en.wikipedia.org/wiki/Brubeck_and_Rushing) |
| Everybody Loves My Baby | Everybody Loves My Baby | Columbia CL 1605, Bessie - Clara - Mamie & Trixie (The Songs They Made Famous), 1961 | 1960 | Mainstream jazz | `2hE2Zp4sQ2yAmxB1Iadgvs` | [1](https://en.wikipedia.org/wiki/Jimmy_Rushing) [2](https://adp.library.ucsb.edu/index.php/objects/refer/668008) |
| Somebody Stole My Gal | Somebody Stole My Gal | Columbia CL 1152, Little Jimmy Rushing and the Big Brass, 1958 | 1958-02 | Vocal jazz | `2elFdayqKPyyMOqaGjjY7c` | [1](https://adp.library.ucsb.edu/index.php/matrix/refer/2000728120) [2](https://adp.library.ucsb.edu/index.php/matrix/refer/2000728117) |
| How Come You Do Me Like You Do | How Come You Do Me Like You Do | Columbia CL 1605, Bessie - Clara - Mamie & Trixie (The Songs They Made Famous), 1961 | 1960 | Mainstream jazz | `7vbD0G6wEbD025xvHgvzt3` | [1](https://en.wikipedia.org/wiki/Jimmy_Rushing) [2](https://adp.library.ucsb.edu/index.php/objects/refer/668008) |
| Careless Love | Careless Love | Columbia CL 963, The Jazz Odyssey of James Rushing Esq., 1957 | 1956-11 | Mainstream jazz | `4gqqx3Qd8fxe0qiqRzcy7u` | [1](https://adp.library.ucsb.edu/index.php/matrix/refer/2000728107) [2](https://en.wikipedia.org/wiki/Jimmy_Rushing) |
| Sent for You Yesterday | Sent For You Yesterday (Here You Come Today) | Livin' the Blues, BluesWay, 1968 | 1968 | Mainstream jazz | `7r8DpiybTnKwEqmnsVmMuI` | [1](https://en.wikipedia.org/wiki/Livin%27_the_Blues_(Jimmy_Rushing_album)) |
| New Orleans | New Orleans | Columbia CL 963, The Jazz Odyssey of James Rushing Esq., 1957 | 1956-11 | Mainstream jazz | `2qPPSwqrfzoIUWqz1dGYYn` | [1](https://adp.library.ucsb.edu/index.php/matrix/refer/2000728107) [2](https://en.wikipedia.org/wiki/Jimmy_Rushing) |
| Rosalie | Rosalie | Columbia CL 1152, Little Jimmy Rushing and the Big Brass, 1958 | 1958-02 | Vocal jazz | `7J2Vfnr80VEZx4X3KelAvN` | [1](https://adp.library.ucsb.edu/index.php/matrix/refer/2000728120) [2](https://adp.library.ucsb.edu/index.php/matrix/refer/2000728117) |
| Every Day I Have the Blues | Every Day I Have The Blues | Every Day I Have the Blues, BluesWay BL 6005, 1967 | 1967-02 | Mainstream jazz | `7wvl6vdXzbMflet5A0M6tL` | [1](https://en.wikipedia.org/wiki/Every_Day_I_Have_the_Blues_(Jimmy_Rushing_album)) |
| All By Myself | All By Myself | Columbia, Brubeck & Rushing, 1960 | 1960 | Cool jazz | `1NfdCuiGw2vYRrVXKDVMca` | [1](https://en.wikipedia.org/wiki/Brubeck_and_Rushing) |
| Lullaby of Broadway | Lullaby of Broadway | Columbia CL 963, The Jazz Odyssey of James Rushing Esq., 1957 | 1956-11 | Mainstream jazz | `2d3DMf0DfHVdW4OLvzJQaw` | [1](https://adp.library.ucsb.edu/index.php/matrix/refer/2000728107) [2](https://en.wikipedia.org/wiki/Jimmy_Rushing) |
| Harvard Blues | Harvard Blues | Columbia CL 1152, Little Jimmy Rushing and the Big Brass, 1958 | 1958-02 | Vocal jazz | `3Sv7WAvCA0j3tN1PPeE59i` | [1](https://adp.library.ucsb.edu/index.php/matrix/refer/2000728120) [2](https://adp.library.ucsb.edu/index.php/matrix/refer/2000728117) |

Left out:

- 'Deed I Do (SteepleChase, Copenhagen Concert Vol. 2 (Buck Clayton), 1979): Spotify has only the Rushing Lullabies studio take (2:49-2:53), not a verifiable Copenhagen 1959 live track; that studio session (1958-02 or 1959-06) is unassigned
- I Want a Little Girl (SteepleChase, Copenhagen Concert Vol. 2 (Buck Clayton), 1979): Spotify tracks are from Oh Love / Vanguard compilations (4:20) and a live Oxford Street album, not the Copenhagen 1959 take
- Summertime (Master Jazz, Blues and Things (Earl Hines), 1968): Spotify's Blues and Things track is credited to Earl Hines only (5:40); Rushing's vocal not confirmed
- After You've Gone, Gee Baby, Fine and Mellow, Linger Awhile, All God's Chillun, I Surrender Dear, Deed I Do (other issues) (Columbia 1953-62 small-group issues / RCA The You and Me That Used to Be 1971): undated per track; not searched
- Goin' to Chicago Blues, Sent for You Yesterday, See See Rider, How Long How Long Blues, I Want a Little Girl (Vanguard 1954-57) (Vanguard Goin' to Chicago / Sings the Blues / If This Ain't the Blues): per-track session dates not found (Wikipedia gives album years only); not searched
- Gee Baby, Ain't I Good to You (Cat Meets Chick, Philips 1956) (Philips 1956): undated; not searched
- Count Basie Orchestra sides (Goin' to Chicago Blues, Harvard Blues, I Can't Believe..., You Can Depend on Me, Exactly Like You, Blue Skies etc.) (Decca/Columbia 1937-41): Basie Orchestra sides; in catalog or skipped per brief
- Ain't Misbehavin', My Melancholy Baby, There'll Be Some Changes Made, Shine on Harvest Moon (Brubeck 1960); Dinah 1957, I'm Coming Virginia 1958, I Cried for You 1959 (existing catalog): duplicate of existing recordings
- titles only on compilations (Just Because, Cross Your Heart, Mr. Blues, Take Five, Night Train, Moonglow) (compilations): undated reissue-only; not searched

## David "Fathead" Newman

- Notes: Tenor saxophonist/flutist, Ray Charles band alumnus. Candidates from Wikipedia album track lists (leader albums 1958-2008; sideman albums, McGriff/Mance/Ray Charles sessions excluded). Dates: per-session dates from the jazzdisco.org Atlantic discography for Fathead (1958-11-05), Straight Ahead (1960-12-21) and That's All on The Many Facets of David Newman (1968-12-04); other albums use the Wikipedia recording date (full date if a single session, YYYY-MM or YYYY when sessions fall within one month/year). No Newman album with sessions spanning different years was added. Not on Spotify (original album): Bigger & Better (Yesterday only a compilation), Resurgence!, Mr. Gentle Mr. Cool, Under a Woodstock Moon, Heads Up Makin' Whoopee. MusicBrainz lookup failed (rate limit), so no MBID.
- Added: 49 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Summertime | Summertime | Straight Ahead (Atlantic 1366, 1961) | 1960-12-21 | Hard bop | `7wSe7urFgamIyZWauMOpnM` | [1](https://en.wikipedia.org/wiki/David_%22Fathead%22_Newman) [2](https://www.jazzdisco.org/atlantic-records/catalog-1300-series/) |
| I Can’t Get Started (with You) | I Can't Get Started | Life (HighNote, 2007) | 2006-09-12 | Mainstream jazz | `6q09nevsfNFT4gmskS0oRr` | [1](https://en.wikipedia.org/wiki/David_%22Fathead%22_Newman) |
| Lover Man (Oh, Where Can You Be?) | Lover Man | Heads Up (Atlantic, 1987) | 1986-09 | Mainstream jazz | `1uiFTqW8mmlqW0O5XUvdHa` | [1](https://en.wikipedia.org/wiki/David_%22Fathead%22_Newman) |
| Willow Weep for Me | Willow Weep for Me - Remaster | Ray Charles Presents David "Fathead" Newman (Atlantic 1304, 1960) | 1958-11-05 | Soul jazz | `49zKjPosEQwfltsKP2nEB7` | [1](https://en.wikipedia.org/wiki/David_%22Fathead%22_Newman) [2](https://www.jazzdisco.org/atlantic-records/catalog-1300-series/) |
| Willow Weep for Me | Willow Weep for Me | Blue Head (Candid, 1990) | 1989-09-03 | Hard bop | `77gMXLo11S7B7ycLHZ6Uob` | [1](https://en.wikipedia.org/wiki/David_%22Fathead%22_Newman) |
| Willow Weep for Me | Willow Weep for Me | Keep the Spirits Singing (HighNote, 2001) | 2000-03-21 | Mainstream jazz | `2bqoBK775yBIZcTbudOkk6` | [1](https://en.wikipedia.org/wiki/David_%22Fathead%22_Newman) |
| What’s New? | What's New? | The Sound of the Wide Open Spaces!!!! (Riverside, 1960) | 1960-04-26 | Hard bop | `2JYMFtbihAPhxDir1Fshza` | [1](https://en.wikipedia.org/wiki/David_%22Fathead%22_Newman) |
| What’s New? | What's New | Blue Head (Candid, 1990) | 1989-09-03 | Hard bop | `4orNrl5Ol4QFjIyfqBcQjX` | [1](https://en.wikipedia.org/wiki/David_%22Fathead%22_Newman) |
| Caravan | Caravan | Chillin' (HighNote, 1999) | 1998-12-16 | Mainstream jazz | `3OmY1dJAfz0NbxJeLSfIoZ` | [1](https://en.wikipedia.org/wiki/David_%22Fathead%22_Newman) |
| These Foolish Things | These Foolish Things | Return to the Wide Open Spaces (Amazing, 1990) | 1990 | Mainstream jazz | `0Wl0A7TdsRIcwwIBUbMfL6` | [1](https://en.wikipedia.org/wiki/David_%22Fathead%22_Newman) |
| These Foolish Things | These Foolish Things | Chillin' (HighNote, 1999) | 1998-12-16 | Mainstream jazz | `2OU30nrl4yg25zqdg0NDgN` | [1](https://en.wikipedia.org/wiki/David_%22Fathead%22_Newman) |
| Ain’t Misbehavin’ | Ain't Misbehavin | Heads Up (Atlantic, 1987) | 1986-09 | Mainstream jazz | `2HqAprLrKFkZcG4mOlfpfH` | [1](https://en.wikipedia.org/wiki/David_%22Fathead%22_Newman) |
| Lush Life | Lush Life | Return to the Wide Open Spaces (Amazing, 1990) | 1990 | Mainstream jazz | `60JKMJxxtMvoironNJPeNM` | [1](https://en.wikipedia.org/wiki/David_%22Fathead%22_Newman) |
| Georgia on My Mind | Georgia on My Mind | I Remember Brother Ray (HighNote, 2005) | 2004-08-14 | Mainstream jazz | `5euwRKW0E5o2gDgukt6Oaf` | [1](https://en.wikipedia.org/wiki/David_%22Fathead%22_Newman) |
| Skylark | Skylark | Straight Ahead (Atlantic 1366, 1961) | 1960-12-21 | Hard bop | `4wFszTkPhNosF9UzImw50Z` | [1](https://en.wikipedia.org/wiki/David_%22Fathead%22_Newman) [2](https://www.jazzdisco.org/atlantic-records/catalog-1300-series/) |
| Skylark | Skylark | Blue Greens & Beans (Timeless, 1991) | 1990-05-01 | Mainstream jazz | `5ErHhF9HiUH4piOCzLjGao` | [1](https://en.wikipedia.org/wiki/David_%22Fathead%22_Newman) |
| Mean to Me | Mean to Me - Remaster | Ray Charles Presents David "Fathead" Newman (Atlantic 1304, 1960) | 1958-11-05 | Soul jazz | `1z2dZkH3Nlq6PET1g08lmn` | [1](https://en.wikipedia.org/wiki/David_%22Fathead%22_Newman) [2](https://www.jazzdisco.org/atlantic-records/catalog-1300-series/) |
| Someone to Watch Over Me | Someone to Watch over Me | The Blessing (HighNote, 2009) | 2008-12-12 | Mainstream jazz | `75FI8EybAhtUOZKv4tsgl2` | [1](https://en.wikipedia.org/wiki/David_%22Fathead%22_Newman) |
| I Didn’t Know What Time It Was | I Didn't Know What Time It Was | Captain Buckles (Cotillion, 1971) | 1970-11 | Soul jazz | `2wrFMtl44nxMv04yYXtg31` | [1](https://en.wikipedia.org/wiki/David_%22Fathead%22_Newman) |
| They Can’t Take That Away from Me | They Can't Take That Away From Me | The Sound of the Wide Open Spaces!!!! (Riverside, 1960) | 1960-04-26 | Hard bop | `2UcuHVaBBRewr6J5DARSGr` | [1](https://en.wikipedia.org/wiki/David_%22Fathead%22_Newman) |
| Things Ain’t What They Used to Be | Things Ain't What They Used To Be | Return to the Wide Open Spaces (Amazing, 1990) | 1990 | Mainstream jazz | `4G5pvdFzfhpR6MIVN0Zb74` | [1](https://en.wikipedia.org/wiki/David_%22Fathead%22_Newman) |
| Autumn in New York | Autumn in New York | Life (HighNote, 2007) | 2006-09-12 | Mainstream jazz | `1eEvhwSazKMjWhH0YdEolt` | [1](https://en.wikipedia.org/wiki/David_%22Fathead%22_Newman) |
| Time After Time | Time After Time | Song for the New Man (HighNote, 2004) | 2003-10-15 | Mainstream jazz | `6mahmT4Ncy0BuAlRaoeKlC` | [1](https://en.wikipedia.org/wiki/David_%22Fathead%22_Newman) |
| When I Fall in Love | When I Fall in Love | Song for the New Man (HighNote, 2004) | 2003-10-15 | Mainstream jazz | `0LhHjVstheK1w57cp9T5XQ` | [1](https://en.wikipedia.org/wiki/David_%22Fathead%22_Newman) |
| Old Folks | Old Folks | Heads Up (Atlantic, 1987) | 1986-09 | Mainstream jazz | `1tLxCeJwbVcyKlN0gOROVW` | [1](https://en.wikipedia.org/wiki/David_%22Fathead%22_Newman) |
| Old Folks | Old Folks | Life (HighNote, 2007) | 2006-09-12 | Mainstream jazz | `2LS2Uim3t7AzXuLkQ1jILi` | [1](https://en.wikipedia.org/wiki/David_%22Fathead%22_Newman) |
| Come Sunday | Come Sunday | Life (HighNote, 2007) | 2006-09-12 | Mainstream jazz | `4C96KjLEfq9etWQGb4go2T` | [1](https://en.wikipedia.org/wiki/David_%22Fathead%22_Newman) |
| When Your Lover Has Gone | When Your Lover Has Gone | I Remember Brother Ray (HighNote, 2005) | 2004-08-14 | Mainstream jazz | `6PC4InOD6ME1lGZDOwVNyG` | [1](https://en.wikipedia.org/wiki/David_%22Fathead%22_Newman) |
| Chelsea Bridge | Chelsea Bridge | The Blessing (HighNote, 2009) | 2008-12-12 | Mainstream jazz | `4HZol6Vo0LP9anb2VwBNS8` | [1](https://en.wikipedia.org/wiki/David_%22Fathead%22_Newman) |
| Invitation | Invitation | Chillin' (HighNote, 1999) | 1998-12-16 | Mainstream jazz | `7jFmIrEYXYMLWUc9jTDX6m` | [1](https://en.wikipedia.org/wiki/David_%22Fathead%22_Newman) |
| That’s All | That's All | The Many Facets of David Newman (Atlantic SD 1524, 1969) | 1968-12-04 | Contemporary jazz | `1n6YprE5Iw2UozDAQk1uip` | [1](https://en.wikipedia.org/wiki/David_%22Fathead%22_Newman) [2](https://www.jazzdisco.org/atlantic-records/catalog-1500-series/) |
| Naima | Naima | Life (HighNote, 2007) | 2006-09-12 | Mainstream jazz | `03a9pQwMQhlYzFaMilwxMf` | [1](https://en.wikipedia.org/wiki/David_%22Fathead%22_Newman) |
| As Time Goes By | As Time Goes By | The Blessing (HighNote, 2009) | 2008-12-12 | Mainstream jazz | `4vNZbEoXw3fINaJ98DVDHL` | [1](https://en.wikipedia.org/wiki/David_%22Fathead%22_Newman) |
| Good Bait | Good Bait | Blue Greens & Beans (Timeless, 1991) | 1990-05-01 | Mainstream jazz | `0Akkx2GzrfEavhLi4JZUm2` | [1](https://en.wikipedia.org/wiki/David_%22Fathead%22_Newman) |
| I’ve Grown Accustomed to Her Face | I've Grown Accustomed to Her Face | Blue Greens & Beans (Timeless, 1991) | 1990-05-01 | Mainstream jazz | `7kMlUwYJf5eiR4onW8hWa8` | [1](https://en.wikipedia.org/wiki/David_%22Fathead%22_Newman) |
| Strike Up the Band | Strike up the Band | Blue Head (Candid, 1990) | 1989-09-03 | Hard bop | `55aKs0lxQua9e4YxtgZO1A` | [1](https://en.wikipedia.org/wiki/David_%22Fathead%22_Newman) |
| A Child Is Born | A Child Is Born | Davey Blue (HighNote, 2002) | 2001-05-31 | Mainstream jazz | `4yZxxjWZKhKuTlLjkKQ5dl` | [1](https://en.wikipedia.org/wiki/David_%22Fathead%22_Newman) |
| ‘Deed I Do | Deed I Do | I Remember Brother Ray (HighNote, 2005) | 2004-08-14 | Mainstream jazz | `0wQCKfhUiRRC0OUzCd4nov` | [1](https://en.wikipedia.org/wiki/David_%22Fathead%22_Newman) |
| It Had to Be You | It Had to Be You | I Remember Brother Ray (HighNote, 2005) | 2004-08-14 | Mainstream jazz | `3dR2LOTRDTdvupZfJZjnVU` | [1](https://en.wikipedia.org/wiki/David_%22Fathead%22_Newman) |
| A Flower Is a Lovesome Thing | A Flower Is a Lovesome Thing | Cityscape (HighNote, 2006) | 2005-08-17 | Mainstream jazz | `54PMu0RAkRORqn7elVMnCg` | [1](https://en.wikipedia.org/wiki/David_%22Fathead%22_Newman) |
| Smile | Smile | The Blessing (HighNote, 2009) | 2008-12-12 | Mainstream jazz | `4zRzReLCSetqIRnSxLEtng` | [1](https://en.wikipedia.org/wiki/David_%22Fathead%22_Newman) |
| Alfie | Alfie | Life (HighNote, 2007) | 2006-09-12 | Mainstream jazz | `0usWabktYg1VQzMAcuRA6R` | [1](https://en.wikipedia.org/wiki/David_%22Fathead%22_Newman) |
| Sunny | Sunny | Double Barrelled Soul (Atlantic, 1968) | 1967-08 | Soul jazz | `1q8867vOB4b708aFCKogFP` | [1](https://en.wikipedia.org/wiki/David_%22Fathead%22_Newman) |
| Girl Talk | Girl Talk | Life (HighNote, 2007) | 2006-09-12 | Mainstream jazz | `1vzSHgE5zcPQM7qr5478sI` | [1](https://en.wikipedia.org/wiki/David_%22Fathead%22_Newman) |
| Tin Tin Deo | Tin Tin Deo - Remaster | Ray Charles Presents David "Fathead" Newman (Atlantic 1304, 1960) | 1958-11-05 | Soul jazz | `6JuyTsrSU3J7jCeeeVMBOe` | [1](https://en.wikipedia.org/wiki/David_%22Fathead%22_Newman) [2](https://www.jazzdisco.org/atlantic-records/catalog-1300-series/) |
| Ruby | Ruby | I Remember Brother Ray (HighNote, 2005) | 2004-08-14 | Mainstream jazz | `4R7vrXg8Roxh5QJTvVJtLw` | [1](https://en.wikipedia.org/wiki/David_%22Fathead%22_Newman) |
| Amazing Grace | Amazing Grace | Front Money (Warner Bros., 1977) | 1977 | Contemporary jazz | `1w9f1ngukgAlK15JDj04UU` | [1](https://en.wikipedia.org/wiki/David_%22Fathead%22_Newman) |
| Red Top | Red Top | Chillin' (HighNote, 1999) | 1998-12-16 | Mainstream jazz | `19BQQUrEdsisKk3220Mzqz` | [1](https://en.wikipedia.org/wiki/David_%22Fathead%22_Newman) |
| What a Wonderful World (1967; Bob Thiele | What a Wonderful World | Life (HighNote, 2007) | 2006-09-12 | Mainstream jazz | `1g3bDehI9aC8aifjAOyMTc` | [1](https://en.wikipedia.org/wiki/David_%22Fathead%22_Newman) |

Left out:

- Yesterday (Bigger & Better): no Spotify match on the original album (or album not on Spotify)
- Everything Must Change (Resurgence!): no Spotify match on the original album (or album not on Spotify)
- Makin’ Whoopee (Heads Up): no Spotify match on the original album (or album not on Spotify)
- Azure (Mr. Gentle Mr. Cool): no Spotify match on the original album (or album not on Spotify)
- Come Sunday (Mr. Gentle Mr. Cool): no Spotify match on the original album (or album not on Spotify)
- Don’t Get Around Much Anymore (Mr. Gentle Mr. Cool): no Spotify match on the original album (or album not on Spotify)
- I Let a Song Go Out of My Heart (Mr. Gentle Mr. Cool): no Spotify match on the original album (or album not on Spotify)
- Prelude to a Kiss (Mr. Gentle Mr. Cool): no Spotify match on the original album (or album not on Spotify)
- What Am I Here For (Mr. Gentle Mr. Cool): no Spotify match on the original album (or album not on Spotify)
- A Nightingale Sang in Berkeley Square (Under a Woodstock Moon): no Spotify match on the original album (or album not on Spotify)
- Autumn in New York (Under a Woodstock Moon): no Spotify match on the original album (or album not on Spotify)
- Nature Boy (Under a Woodstock Moon): no Spotify match on the original album (or album not on Spotify)
- Skylark (Under a Woodstock Moon): no Spotify match on the original album (or album not on Spotify)
- Spring Can Really Hang You Up the Most (Under a Woodstock Moon): no Spotify match on the original album (or album not on Spotify)
- Summertime (Under a Woodstock Moon): no Spotify match on the original album (or album not on Spotify)

## Lionel Hampton

- MusicBrainz: https://musicbrainz.org/artist/17cf2413-99c1-441d-ba92-700e811daf56
- Notes: Vibraphonist/bandleader. Discography from the Mosaic/Bluebird 'Complete Lionel Hampton 1937-1941' session listing (transcribed on jazzviking blog; two dates cross-checked on DAHR: I Surrender Dear 1937-08-16, Ring Dem Bells 1938-01-18), DAHR search snippets for the Decca sides (Flying Home 1942-05-26, Red Top 1947-11-03, Midnight Sun 1947-11-10, Air Mail Special 1946-01-31), and Wikipedia album pages (Quintet 1954, Hamp and Getz 1955). jazzdisco.org has no Hampton pages, DAHR direct pages returned 403 so only snippets were read. MusicBrainz recordings carry no session dates. Gaps: no dated Decca 1943-46 / Clef-Norgran 1953-57 / Verve data beyond the sessions above; the Spotify 'Complete Victor Sessions' Vol. 1/2 carry the Victor takes. The 1954 Quintet Flying Home (17 min) is not on Spotify under that title.
- Added: 22 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| I Can’t Get Started (with You) | I Can't Get Started (Foxtrot) | Victor 78 rpm, 1939 | 1939-10-30 | Swing | `5Cg0Vvwh3z8xcnxUuelvn3` | [1](https://jazzviking.blogspot.com/2025/05/the-complete-lionel-hampton-1937-1941.html) |
| These Foolish Things | These Foolish Things | Clef MGC-628 / MGC-642, 1954 | 1954-04-13 | Mainstream jazz | `7cdcHXlhCMtlDd2zJnPxjE` | [1](https://en.wikipedia.org/wiki/The_Lionel_Hampton_Quintet) [2](https://www.musicweb-international.com/jazz/2001/Nov01/Hampton.htm) |
| After You’ve Gone | After You've Gone | Victor 78 rpm, 1937 | 1937-09-05 | Swing | `6yhRHuDbflGVuuPx1Blmgj` | [1](https://jazzviking.blogspot.com/2025/05/the-complete-lionel-hampton-1937-1941.html) |
| On the Sunny Side of the Street | On The Sunny Side Of The Street | Clef MGC-628 / MGC-642, 1954 | 1954-04-13 | Mainstream jazz | `4jN1kFBrk73itWmxSGJfFJ` | [1](https://en.wikipedia.org/wiki/The_Lionel_Hampton_Quintet) [2](https://www.musicweb-international.com/jazz/2001/Nov01/Hampton.htm) |
| (I Don’t Stand A) Ghost of a Chance | I Don't Stand a Ghost of a Chance With You (with Helen Forrest) | Victor 78 rpm, 1940 | 1940-07-17 | Swing | `3bnj0ZdJj1q2Vr1MQxD7K6` | [1](https://jazzviking.blogspot.com/2025/05/the-complete-lionel-hampton-1937-1941.html) |
| I’ve Found a New Baby | I've Found a New Baby | Victor 78 rpm, 1939 | 1939-10-30 | Swing | `7JPhC0gChDsaXwQYMenxmD` | [1](https://jazzviking.blogspot.com/2025/05/the-complete-lionel-hampton-1937-1941.html) |
| It Don’t Mean a Thing (If It Ain’t Got That Swing) | It Don't Mean a Thing (If It Ain't Got That Swing) - 1991 Remastered | Victor 78 rpm, 1939 | 1939-04-03 | Swing | `6rtV7HuLgATWl62uBsv71g` | [1](https://jazzviking.blogspot.com/2025/05/the-complete-lionel-hampton-1937-1941.html) |
| I Surrender Dear | I Surrender, Dear - 1990 Remastered | Victor 78 rpm, 1937 | 1937-08-16 | Swing | `5V2Tb5E1wsKz9iXRrH8RCn` | [1](https://jazzviking.blogspot.com/2025/05/the-complete-lionel-hampton-1937-1941.html) [2](https://adp.library.ucsb.edu/index.php/matrix/refer/200027613) |
| April in Paris | April In Paris | Clef MGC-628 / MGC-642, 1954 | 1954-04-12 | Mainstream jazz | `2sTwe8pA0AnegYBPETYl54` | [1](https://en.wikipedia.org/wiki/The_Lionel_Hampton_Quintet) [2](https://www.musicweb-international.com/jazz/2001/Nov01/Hampton.htm) |
| Dinah | Dinah | Victor 78 rpm, 1939 | 1939-12-21 | Swing | `6PNStds669wZ9530sQ0tYb` | [1](https://jazzviking.blogspot.com/2025/05/the-complete-lionel-hampton-1937-1941.html) |
| It’s Only a Paper Moon | It's Only A Paper Moon | Clef MGC-628 / MGC-642, 1954 | 1954-04-13 | Mainstream jazz | `2zPDiNJQkZffGGz9clIupM` | [1](https://en.wikipedia.org/wiki/The_Lionel_Hampton_Quintet) [2](https://www.musicweb-international.com/jazz/2001/Nov01/Hampton.htm) |
| Baby Won’t You Please Come Home | Baby Won't You Please Come Home | Victor 78 rpm, 1937 | 1937-09-05 | Swing | `257sd768fIBGLDX3OM4joz` | [1](https://jazzviking.blogspot.com/2025/05/the-complete-lionel-hampton-1937-1941.html) |
| Flying Home | Flying Home | Victor 78 rpm, 1940 | 1940-02-26 | Swing | `3iYo539VHNO1HlVny56Cnj` | [1](https://jazzviking.blogspot.com/2025/05/the-complete-lionel-hampton-1937-1941.html) |
| I’m Confessin’ That I Love You | I'm Confessin' (That I Love You) | Victor 78 rpm, 1937 | 1937-08-16 | Swing | `4rcSibZZ0wYQDUAgnFEHh9` | [1](https://jazzviking.blogspot.com/2025/05/the-complete-lionel-hampton-1937-1941.html) |
| I Know That You Know | I Know That You Know - 1990 Remastered | Victor 78 rpm, 1937 | 1937-04-26 | Swing | `1GRy2dP7Ij17FlEWkqVLer` | [1](https://jazzviking.blogspot.com/2025/05/the-complete-lionel-hampton-1937-1941.html) |
| Muskrat Ramble | Muskrat Ramble | Victor 78 rpm, 1938 | 1938-07-21 | Swing | `7yE4g1mBrXFynDvLxVigUS` | [1](https://jazzviking.blogspot.com/2025/05/the-complete-lionel-hampton-1937-1941.html) |
| 12th Street Rag | Twelfth Street Rag | Victor 78 rpm, 1939 | 1939-06-13 | Swing | `0x6nqEZKjrG2vtnZCRMGrU` | [1](https://jazzviking.blogspot.com/2025/05/the-complete-lionel-hampton-1937-1941.html) |
| Louise | Louise | Norgran MGN 1037, 1955 | 1955-08-01 | Mainstream jazz | `4z1E9GltZHciLum0ybby9h` | [1](https://en.wikipedia.org/wiki/Hamp_and_Getz) |
| Air Mail Special | Air Mail Special (2001 - Remaster) | Decca 78 rpm (matrices 73333/73334), 1946 | 1946-01-31 | Swing | `3xuVaFOarbIiR4ki9Aka1b` | [1](https://adp.library.ucsb.edu/index.php/matrix/refer/2000298886) |
| My Buddy | My Buddy | Victor 78 rpm, 1939 | 1939-12-21 | Swing | `5g06pHBTlUco53gY6qPufJ` | [1](https://jazzviking.blogspot.com/2025/05/the-complete-lionel-hampton-1937-1941.html) |
| Everybody Loves My Baby | Everybody Loves My Baby | Victor 78 rpm, 1937 | 1937-09-05 | Swing | `0fN3wfyYtG9Ksxh17BPWCr` | [1](https://jazzviking.blogspot.com/2025/05/the-complete-lionel-hampton-1937-1941.html) |
| Sweethearts on Parade | Sweethearts on Parade | Victor 78 rpm, 1939 | 1939-04-05 | Swing | `7KohYVMu2rZ3rgXaGCHgBJ` | [1](https://jazzviking.blogspot.com/2025/05/the-complete-lionel-hampton-1937-1941.html) |

Left out:

- Ring Dem Bells (1938-01-18), When Lights Are Low (1939-09-11), Flying Home (Decca 1942-05-26), Midnight Sun (1947-11-10), Red Top (1947-11-03) (Victor/Decca): same sessions merged into the catalog by another batch while I worked (duplicate ids); dropped
- Flying Home (Clef MGC-628, 1954-04-13): no Spotify match for the 17-minute Quintet take (only Decca/Victor versions and 3:15 Peterson-box version of unclear origin)
- Rhythm, Rhythm (I Got Rhythm) (Victor, 1937-04-26): retitled rhythm-changes original/contrafact, not counted
- China Stomp (Chinatown, My Chinatown) (Victor, 1937-04-26): retitled version of Chinatown, My Chinatown; not searched, left out to avoid a title mismatch
- Drum Stomp (Crazy Rhythm) (Victor, 1937-08-16): retitled version of Crazy Rhythm; not searched, left out to avoid a title mismatch
- Memories of You, Don't Be That Way, On the Sunny Side of the Street (1937) (Victor): already in catalog (same sessions)
- The Man I Love, Dinah, Avalon, etc. with Benny Goodman Quartet (Victor): Goodman's sides, skipped per brief
- Stompin' at the Savoy, Moonglow, Stardust, Tea for Two, Honeysuckle Rose and other 1950s Clef/Norgran/Verve and later LP tracks (various): not searched: no reliable session dates found for them
- Other Victor/Decca sides (Jivin' the Vibes, Hampton Stomp, Central Avenue Breakdown, Hey Ba-Ba-Re-Bop, etc.) (Victor/Decca): not in catalog

## Bill Doggett

- MusicBrainz: https://musicbrainz.org/artist/b6d381bb-3642-455c-ab73-125ba1259b71
- Notes: Organist/pianist; King Records organ-combo instrumentals 1952-60. Dates from Wikipedia album pages (Dance Awhile with Doggett, Everybody Dance the Honky Tonk, Dame Dreaming, A Salute to Ellington, Doggett Beat for Dancing Feet, which give per-track or per-album session dates), honkingduck.com (King 4711, 4742) and the date labels on the Classics 1952-1953 / 1954 Spotify releases (used for And the Angels Sing, It's a Dream, There's No You, Winter Wonderland). Undated or album-only dates are given as YYYY-MM or release year with dateIsRelease. Genre: pop-standard instrumentals and singles as Rhythm and blues; the Ellington/Strayhorn repertoire (A Salute to Ellington, Chelsea Bridge, Passion Flower) as Soul jazz. 1940s Louis Jordan-era sides not pursued (Jordan's). Not covered: many 1958 LP tracks (Yesterdays, Don't Blame Me, Sweet and Lovely, As Time Goes By etc.) whose album/session could not be dated.
- Added: 23 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Caravan | Caravan | King LP 533, A Salute to Ellington, 1957 | 1956-12 | Soul jazz | `6JhqcQRxpJ58lFJor0Xhk2` | [1](https://en.wikipedia.org/wiki/A_Salute_to_Ellington) |
| Laura | Laura | King LP 532, 1957 | 1956-12 | Rhythm and blues | `4quGkVXmU9N6KiS6NgyeXZ` | [1](https://en.wikipedia.org/wiki/Dame_Dreaming) |
| Sweet Lorraine | Sweet Lorraine | King single, 1954 | 1953-12-16 | Rhythm and blues | `2Bh4isccjqNVGO2Dtp2JAQ` | [1](https://en.wikipedia.org/wiki/Dame_Dreaming) |
| Satin Doll | Satin Doll | King LP 533, A Salute to Ellington, 1957 | 1956-12 | Soul jazz | `0VYqv6XntrElYtiu8ThnFZ` | [1](https://en.wikipedia.org/wiki/A_Salute_to_Ellington) |
| On the Sunny Side of the Street | On the Sunny Side of the Street | King LP 531, 1956 | 1956-06-16 | Rhythm and blues | `1jSQJcS8vfm4bljksKngoR` | [1](https://en.wikipedia.org/wiki/Everybody_Dance_the_Honky_Tonk) |
| Perdido | Perdido | King LP 533, A Salute to Ellington, 1957 | 1956-12 | Soul jazz | `6gXcDVDtdOUC6jMeK0ue2d` | [1](https://en.wikipedia.org/wiki/A_Salute_to_Ellington) |
| Don’t Get Around Much Anymore | Don't Get Around Much Anymore - Remastered 2025 | King LP 533, A Salute to Ellington, 1957 | 1956-12 | Soul jazz | `23CZ3wEhsSfQEjUf1tsL7x` | [1](https://en.wikipedia.org/wiki/A_Salute_to_Ellington) |
| Dinah | Dinah | King LP 532, 1957 | 1956-12 | Rhythm and blues | `4qk323VN0uZHhN5r4P2k2l` | [1](https://en.wikipedia.org/wiki/Dame_Dreaming) |
| C Jam Blues | C Jam Blues | King LP 533, A Salute to Ellington, 1957 | 1956-12 | Soul jazz | `7mLQVCyXZrEAjmt52EfAfh` | [1](https://en.wikipedia.org/wiki/A_Salute_to_Ellington) |
| Tangerine | Tangerine | King LP 532, 1957 | 1956-12 | Rhythm and blues | `7H74AiOEGFE0IzshCNvZAH` | [1](https://en.wikipedia.org/wiki/Dame_Dreaming) |
| When Your Lover Has Gone | When Your Lover Has Gone | King LP 531, 1956 | 1956-01-12 | Rhythm and blues | `0u1S3HxLuX5daTobIh7wJ3` | [1](https://en.wikipedia.org/wiki/Everybody_Dance_the_Honky_Tonk) |
| Chelsea Bridge | Chelsea Bridge | King LP 585, 1958 | 1958-03-04 | Soul jazz | `7qj12chLtDyqibeS2W9r2I` | [1](https://en.wikipedia.org/wiki/Dance_Awhile_with_Doggett) |
| Flying Home | Flying Home | King LP 585, 1958; single 1958 | 1957-10-07 | Rhythm and blues | `1AqtHejcvk9OLIvivVo3QY` | [1](https://en.wikipedia.org/wiki/Dance_Awhile_with_Doggett) |
| Winter Wonderland | Winter Wonderland (05-24-54) | King 4742, 1954 | 1954-05-24 | Rhythm and blues | `3Zj8RisWl0WPADrEIigRSC` | [1](https://www.honkingduck.com/discography/artist/bill_doggett) |
| Passion Flower | Passion Flower | King LP 585, 1958 | 1958-03-04 | Soul jazz | `5ohu5N57XDcB2EjzjUl7Pb` | [1](https://en.wikipedia.org/wiki/Dance_Awhile_with_Doggett) |
| Chloe | Chloe | King single, 1957 | 1957 (release) | Rhythm and blues | `26zoYdR90ZS28TqTWZd6v2` | [1](https://en.wikipedia.org/wiki/Bill_Doggett) [2](https://en.wikipedia.org/wiki/Doggett_Beat_for_Dancing_Feet) |
| Dream | It'S A Dream (08-28-53) | King 78, 1954 | 1953-08-28 | Rhythm and blues | `0JOUAMxmKhUFzv7a0kktiA` | [1](https://en.wikipedia.org/wiki/Bill_Doggett) |
| There’s No You | There's No You | King 4711, 1954 | 1953-12-16 | Rhythm and blues | `1frvkmSMa64oE4zWaIUaaF` | [1](https://www.honkingduck.com/discography/artist/bill_doggett_quartet) [2](https://en.wikipedia.org/wiki/Dance_Awhile_with_Doggett) |
| The Song Is Ended | The Song Is Ended | King LP 585, 1958 | 1958-03-04 | Rhythm and blues | `0th3f1TDuXTd0CH8HdUR9L` | [1](https://en.wikipedia.org/wiki/Dance_Awhile_with_Doggett) |
| Cherry | Cherry | King LP 532, 1957 | 1956-12 | Rhythm and blues | `0QPTeI1vimERKTJTvHaMXG` | [1](https://en.wikipedia.org/wiki/Dame_Dreaming) |
| Nancy (with the Laughing Face) | Nancy | King LP 532, 1957 | 1956-12 | Rhythm and blues | `56nwfmiLOvEArMQSZyivdX` | [1](https://en.wikipedia.org/wiki/Dame_Dreaming) |
| And the Angels Sing | And The Angels Sing (12-16-53) | King single, 1953-54 | 1953-12-16 | Rhythm and blues | `30XrNLFez9CRDmS2HBCV7g` | [1](https://en.wikipedia.org/wiki/Doggett_Beat_for_Dancing_Feet) |
| After Hours | After Hours | King single, 1959 | 1959 (release) | Rhythm and blues | `557A9FH8QCM2U3bXnnghCr` | [1](https://en.wikipedia.org/wiki/Bill_Doggett) |

Left out:

- The Christmas Song (King 4742, 1954-05-24): no Spotify match (searched twice)
- The Nearness of You (King single, 1954): Spotify has it only on undated Moondust reissue/compilations; session date not found
- What a Diff'rence a Day Made (Candle Glow / Doggett Beat for Dancing Feet): no Spotify match
- I Got It Bad and That Ain't Good (King LP 533, 1956-12): Spotify track is 4:00 vs 5:04 on the LP, not the same take
- Prelude to a Kiss, Sophisticated Lady (King LP 533, 1956-12): no Doggett match on Spotify
- Yesterdays, Don't Blame Me, Sweet and Lovely, As Time Goes By, Dedicated to You, This Love of Mine, I Hadn't Anyone Till You, Fools Rush In, Cottage for Sale, Midnight Sun, Night Train, In a Sentimental Mood, Stella by Starlight, Misty Moon (various King/later): not searched: no session date found or album not identified
- Honky Tonk, Soft, Ram-Bunk-Shush, Hold It, Smokie, Slow Walk, etc. (King): not in catalog

## Sam “The Man” Taylor

- MusicBrainz: https://musicbrainz.org/artist/17380f51-672a-4b9d-927c-431c40eb59a9
- Notes: Tenor saxophonist and studio man (Atlantic, MGM). Wikipedia discography gives LP years but no session dates, and no online session discography was found, so everything is dated with dateIsRelease true by LP year. Track lists come from MusicBrainz; Spotify matched by title, album and length against MusicBrainz.
- Added: 19 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Body and Soul | For Coleman Hawkins: Body and Soul | MetroJazz, 1958 (Jazz for Commuters) | 1958 (release) | Mainstream jazz | `5I4WmoV5L6LkF7XGa1JUF9` | [1](https://en.wikipedia.org/wiki/Sam_%22The_Man%22_Taylor) [2](https://musicbrainz.org/release-group/17c40aed-11ac-4908-80ea-49d54599d694) |
| ’Round Midnight | Round Midnight | Decca, 1962 (Misty Mood) | 1962 (release) | Mainstream jazz | `46mNnGDHeype3zVhW0sQDq` | [1](https://en.wikipedia.org/wiki/Sam_%22The_Man%22_Taylor) [2](https://musicbrainz.org/release-group/885f2888-c6dc-4719-8a58-72f380e5b11e) |
| Come Rain or Come Shine | Come Rain or Come Shine | Decca, 1962 (Misty Mood) | 1962 (release) | Mainstream jazz | `5lSNmyyBZhIpWMfliPHsot` | [1](https://en.wikipedia.org/wiki/Sam_%22The_Man%22_Taylor) [2](https://musicbrainz.org/release-group/885f2888-c6dc-4719-8a58-72f380e5b11e) |
| Misty | Misty | Decca, 1962 (Misty Mood) | 1962 (release) | Mainstream jazz | `0TWC66mkAU2awqF8B5XehM` | [1](https://en.wikipedia.org/wiki/Sam_%22The_Man%22_Taylor) [2](https://musicbrainz.org/release-group/885f2888-c6dc-4719-8a58-72f380e5b11e) |
| Darn That Dream | Darn That Dream | Decca, 1962 (Misty Mood) | 1962 (release) | Mainstream jazz | `10kCvTe1FRHazgRayXttJg` | [1](https://en.wikipedia.org/wiki/Sam_%22The_Man%22_Taylor) [2](https://musicbrainz.org/release-group/885f2888-c6dc-4719-8a58-72f380e5b11e) |
| September Song | September Song | MGM, 1955 (Blue Mist) | 1955 (release) | Rhythm and blues | `6H5KBybih3G4nBr0v7Gn9t` | [1](https://en.wikipedia.org/wiki/Sam_%22The_Man%22_Taylor) [2](https://musicbrainz.org/release-group/cde07784-f2cc-41eb-b80e-b96226a3c447) |
| Someone to Watch Over Me | Someone To Watch Over Me | MGM, 1955 (Blue Mist) | 1955 (release) | Rhythm and blues | `2UCbrn6eaj1suxG1jcgKXA` | [1](https://en.wikipedia.org/wiki/Sam_%22The_Man%22_Taylor) [2](https://musicbrainz.org/release-group/cde07784-f2cc-41eb-b80e-b96226a3c447) |
| Don’t Get Around Much Anymore | Don't Get Around Much Anymore | Decca, 1962 (Misty Mood) | 1962 (release) | Mainstream jazz | `5mj7Xh4oj15bO5iXB2oYjg` | [1](https://en.wikipedia.org/wiki/Sam_%22The_Man%22_Taylor) [2](https://musicbrainz.org/release-group/885f2888-c6dc-4719-8a58-72f380e5b11e) |
| The Very Thought of You | The Very Thought Of You | MGM, 1955 (Blue Mist) | 1955 (release) | Rhythm and blues | `7hcXKv3qZQeAR6W1Fbrz7c` | [1](https://en.wikipedia.org/wiki/Sam_%22The_Man%22_Taylor) [2](https://musicbrainz.org/release-group/cde07784-f2cc-41eb-b80e-b96226a3c447) |
| When I Fall in Love | When I Fall in Love | Decca, 1962 (Misty Mood) | 1962 (release) | Mainstream jazz | `1pSPouTtLmiep9BnxVI1Ml` | [1](https://en.wikipedia.org/wiki/Sam_%22The_Man%22_Taylor) [2](https://musicbrainz.org/release-group/885f2888-c6dc-4719-8a58-72f380e5b11e) |
| Flamingo | Flamingo | Decca, 1962 (Misty Mood) | 1962 (release) | Mainstream jazz | `2uAY3ODsmN7qn7uuB5QTvX` | [1](https://en.wikipedia.org/wiki/Sam_%22The_Man%22_Taylor) [2](https://musicbrainz.org/release-group/885f2888-c6dc-4719-8a58-72f380e5b11e) |
| Lester Leaps In | For Lester Young: Lester Leaps In | MetroJazz, 1958 (Jazz for Commuters) | 1958 (release) | Mainstream jazz | `3CWvTDWHASVKxMy1O1Qssr` | [1](https://en.wikipedia.org/wiki/Sam_%22The_Man%22_Taylor) [2](https://musicbrainz.org/release-group/17c40aed-11ac-4908-80ea-49d54599d694) |
| As Time Goes By | As Time Goes By | MGM, 1955 (Blue Mist) | 1955 (release) | Rhythm and blues | `5unWyeIfrRjoIiCLdKxpNX` | [1](https://en.wikipedia.org/wiki/Sam_%22The_Man%22_Taylor) [2](https://musicbrainz.org/release-group/cde07784-f2cc-41eb-b80e-b96226a3c447) |
| Indian Summer | Indian Summer | MGM, 1955 (Blue Mist) | 1955 (release) | Rhythm and blues | `7nHXvL6gb4IkrRSpYu7oA0` | [1](https://en.wikipedia.org/wiki/Sam_%22The_Man%22_Taylor) [2](https://musicbrainz.org/release-group/cde07784-f2cc-41eb-b80e-b96226a3c447) |
| Deep Purple | Deep Purple | Decca, 1962 (Misty Mood) | 1962 (release) | Mainstream jazz | `6z6ppbHY8h5t6TSHUIi3rd` | [1](https://en.wikipedia.org/wiki/Sam_%22The_Man%22_Taylor) [2](https://musicbrainz.org/release-group/885f2888-c6dc-4719-8a58-72f380e5b11e) |
| Air Mail Special | For Georgie Auld: Air Mail Special | MetroJazz, 1958 (Jazz for Commuters) | 1958 (release) | Mainstream jazz | `2xGISqf1cpUC5pa1LTlZIm` | [1](https://en.wikipedia.org/wiki/Sam_%22The_Man%22_Taylor) [2](https://musicbrainz.org/release-group/17c40aed-11ac-4908-80ea-49d54599d694) |
| All Too Soon | For Ben Webster: All Too Soon | MetroJazz, 1958 (Jazz for Commuters) | 1958 (release) | Mainstream jazz | `0JA045H9VHoql8stbvW4Gg` | [1](https://en.wikipedia.org/wiki/Sam_%22The_Man%22_Taylor) [2](https://musicbrainz.org/release-group/17c40aed-11ac-4908-80ea-49d54599d694) |
| Don’t Take Your Love from Me | Don't Take Your Love From Me | MGM, 1955 (Blue Mist) | 1955 (release) | Rhythm and blues | `5rQp1ycrdzWXcv5QxY3gsQ` | [1](https://en.wikipedia.org/wiki/Sam_%22The_Man%22_Taylor) [2](https://musicbrainz.org/release-group/cde07784-f2cc-41eb-b80e-b96226a3c447) |
| Harlem Nocturne | Harlem Nocturne | MGM, 1955 (Blue Mist) | 1955 (release) | Rhythm and blues | `2CHc3VCJ0usypinhDF5s68` | [1](https://en.wikipedia.org/wiki/Sam_%22The_Man%22_Taylor) [2](https://musicbrainz.org/release-group/cde07784-f2cc-41eb-b80e-b96226a3c447) |

Left out:

- Danny Boy, Red Sails in the Sunset, Besame Mucho, Harlem Nocturne (Mist of the Orient / In Japan, MGM 1962): Spotify tracks match but no session date and this is a Japanese-market LP with unverified release year; not added
- Ruby, Laura (The Bad and the Beautiful, Moodsville 1962): three different Spotify versions with different lengths (Ruby 3:59/4:12/4:22, Laura 5:22/5:37/6:48); original take unclear
- Just One of Those Things, It's All Right with Me, Begin the Beguine, Night and Day, I Love Paris, My Heart Belongs to Daddy, What Is This Thing Called Love (Happy Over Hoagy / We Dig Cole!): attribution/date of the original LP unclear; not searched
- Harlem Nocturne (R&B sides etc.): other 1950s R&B/jump sides (Tenor sax with Ruth Brown, Chords, Sh-Boom) are not catalog tunes
- I Left My Heart in San Francisco, I Can't Stop Loving You, Lover Come Back (Ray Charles tribute LP, 1960s): undated, not searched

## Eddie “Cleanhead” Vinson

- MusicBrainz: https://musicbrainz.org/artist/08d57baf-b8a9-4bc3-ac1c-5fe3b5367bb9
- Notes: Alto saxophonist and blues shouter. Used MusicBrainz recordings and release lists, Wikipedia discography/album pages (session dates), and jazzdisco Bethlehem 1957 (personnel). 1940s-50s King/Mercury sides in the catalog could not be dated (Time After Time 1951), so the added set is 1957 and 1969-1986 dates. Spotify answers are from the repo script.
- Added: 13 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| What’s New? | What's New | Pablo, 1987 | 1986-11-12 | Mainstream jazz | `4n5TPSYsdQitBshI6UgkDd` | [1](https://en.wikipedia.org/wiki/Oscar_Peterson_%2B_Harry_Edison_%2B_Eddie_%22Cleanhead%22_Vinson) |
| Satin Doll | Satin Doll | Pablo, 1987 | 1986-11-12 | Mainstream jazz | `7z7pBMSEJbxCnVvaVdBPr0` | [1](https://en.wikipedia.org/wiki/Oscar_Peterson_%2B_Harry_Edison_%2B_Eddie_%22Cleanhead%22_Vinson) |
| Things Ain’t What They Used to Be | Things Ain't What They Used to Be | Black & Blue, 1969 (Delmark DS-631 in the US) | 1969-03-28 | Mainstream jazz | `3EWx3Utd22VGKuVINjAjvW` | [1](https://en.wikipedia.org/wiki/Kidney_Stew_Is_Fine) |
| Everything Happens to Me | Everything Happens To Me | Pablo, 1987 | 1986-11-12 | Mainstream jazz | `2orBjiYhZY6FKhKYOBaHGJ` | [1](https://en.wikipedia.org/wiki/Oscar_Peterson_%2B_Harry_Edison_%2B_Eddie_%22Cleanhead%22_Vinson) |
| Straight No Chaser | Straight, No Chaser | Pablo 2310-866, 1981 | 1981-02-10 | Mainstream jazz | `3r0KsQ7iWLrdxIG5Qs86me` | [1](https://en.wikipedia.org/wiki/I_Want_a_Little_Girl_(Eddie_%22Cleanhead%22_Vinson_album)) |
| Please Send Me Someone to Love | Please Send Me Someone to Love | Black & Blue, 1969 (Delmark DS-631 in the US) | 1969-03-28 | Mainstream jazz | `14LL3dXq2eBB1SirhI1v7K` | [1](https://en.wikipedia.org/wiki/Kidney_Stew_Is_Fine) |
| Now’s the Time | Now's The Time | Black Lion, 1975 | 1974 | Mainstream jazz | `3tc39PvJNAUiJ8i7L5GRuF` | [1](https://en.wikipedia.org/wiki/Eddie_%22Cleanhead%22_Vinson) |
| I Want a Little Girl | I Want A Little Girl | Pablo 2310-866, 1981 | 1981-02-10 | Mainstream jazz | `6xoCo40OraCk7VJXfHDUj0` | [1](https://en.wikipedia.org/wiki/I_Want_a_Little_Girl_(Eddie_%22Cleanhead%22_Vinson_album)) |
| Broadway | Broadway | Pablo, 1987 | 1986-11-12 | Mainstream jazz | `5HLBs5IBKvWiJ8InKfjHnt` | [1](https://en.wikipedia.org/wiki/Oscar_Peterson_%2B_Harry_Edison_%2B_Eddie_%22Cleanhead%22_Vinson) |
| Trouble in Mind | Trouble In Mind | Bethlehem BCP 5005, 1957 | 1957-09 | Rhythm and blues | `4k73dV8ssoyABMvPlRip6X` | [1](https://www.jazzdisco.org/bethlehem-records/discography-1957/) [2](https://en.wikipedia.org/wiki/Clean_Head%27s_Back_in_Town) |
| It Ain’t Necessarily So | It Ain't Necessarily So | Bethlehem BCP 5005, 1957 | 1957-09 | Rhythm and blues | `7KouY9AMFQlhLfis8d5NsD` | [1](https://www.jazzdisco.org/bethlehem-records/discography-1957/) [2](https://en.wikipedia.org/wiki/Clean_Head%27s_Back_in_Town) |
| Blues in the Closet | Blues In The Closet | Pablo 2310-866, 1981 | 1981-02-10 | Mainstream jazz | `3J0DDBI3fIMRWQGDFZsNHr` | [1](https://en.wikipedia.org/wiki/I_Want_a_Little_Girl_(Eddie_%22Cleanhead%22_Vinson_album)) |
| Stuffy | Stuffy | Pablo, 1987 | 1986-11-12 | Mainstream jazz | `70jI3s9x3qnsk900Oa683C` | [1](https://en.wikipedia.org/wiki/Oscar_Peterson_%2B_Harry_Edison_%2B_Eddie_%22Cleanhead%22_Vinson) |

Left out:

- Laura (Jamming the Blues) (Black Lion 1975): Spotify length 2:52 vs MusicBrainz 3:25 for the same LP track; unsure same take
- C Jam Blues (Jamming the Blues): no Spotify match (only "Roll 'em C Jam Blues" with Jay McShann, a different tune)
- Straight No Chaser (Montreux 1971, You Can't Make Love Alone): 8:39 medley with Cleanhead Blues; also already covered by the 1981 take
- Lover, Meditation, It Could Happen to You, From This Moment On, Roll 'em Pete, Broadway (Paris Jazz Concert, Salle Pleyel 1972): no Spotify match under Vinson
- Lover Man, Misty, Please Send Me Someone to Love (Blues in the Night, 1986 with Etta James): Etta James vocal features; not Vinson sides, skipped
- Is You Is or Is You Ain't My Baby (1944 Cootie Williams, Honk for Texas): duplicate of existing Cootie Williams 1944 recording
- Time After Time (King 4456, 1951): no session date found (Brewster discography hints 22 Mar 1951 but sources conflict); not added
- I Want a Little Girl, Deed I Do, P.S. I Love You, Things Ain't What They Used to Be (1940s-50s, Honk for Texas): could not find session dates
- Kansas City, Satin Doll, Red Top (Jumpin' the Blues, Black & Blue Paris 1969 outtakes): not searched: no distinct dated source for this reissue set
- September Song, Summertime, Tenderly, Flying Home, Sugar, Lover (comps): undated compilation/live tracks, not verified
- Is You Is (Bethlehem 1957): already in catalog
- Cherry Red, Kidney Stew, Caldonia, Old Maid Boogie, Person to Person etc.: not in catalog

## Stanley Turrentine

- MusicBrainz: https://musicbrainz.org/artist/51e0df97-1fe2-401c-ba92-9f854b7831c3
- Notes: Tenor saxophonist (1934-2000). Discography from jazzdisco.org (session-level dates, personnel, releases), matched programmatically against the catalog titles; Spotify searched through tracks:search. Many sessions already in the catalog were skipped. Genre follows existing batches (organ/Three Sounds = Soul jazz; Parlan/Minton's/Jubilee = Hard bop). Later-period (1972-1997) sessions and sideman dates were not searched. Where Spotify has only a remaster/expanded CD of an unreleased-then session, the date is the session date.
- Added: 37 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Summertime | Summertime | Blue Note BLP 4070, Up at Minton's Vol. 2 | 1961-02-23 | Hard bop | `48SQaf4NDRW4mzucrsHaIz` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |
| Yesterdays | Yesterdays - 2007 Digital Remaster/Rudy Van Gelder Edition | Blue Note BLP 4039, Look Out!, 1960 | 1960-06-18 | Hard bop | `52j66NNHXasxzFG9qLYjiF` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |
| Yesterdays | Yesterdays | Blue Note BLP 4069, Up at Minton's Vol. 1 | 1961-02-23 | Hard bop | `3gLaV5WHBMWrH0PrWAcqaV` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |
| Stella by Starlight | Stella By Starlight | Blue Note BST 84336, Another Story, 1970 | 1969-03-03 | Hard bop | `4IT5SlKJTCT33hQeA8StR9` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |
| Willow Weep for Me | Willow Weep for Me | Blue Note BLP 4057, Blue Hour, 1961 (or Complete Blue Hour Sessions, 2000) | 1960-12-16 | Soul jazz | `2pezt1QZnOT7CFXeOEIOom` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |
| The Way You Look Tonight | The Way You Look Tonight | Blue Note BST 84424, Z.T.'s Blues (issued 1985) | 1961-09-13 | Soul jazz | `5EJW1LpRvsnktJyDaKBSwA` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |
| The Way You Look Tonight | The Way You Look Tonight | Blue Note BST 84336, Another Story, 1970 | 1969-03-03 | Hard bop | `6oPkW95jN3wF88IQ8i7VQh` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |
| Love for Sale | Love for Sale | Blue Note BLP 4070, Up at Minton's Vol. 2 | 1961-02-23 | Hard bop | `4c2MXY6p5eWz9nw1GuCmAr` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |
| Come Rain or Come Shine | Come Rain Or Come Shine | Blue Note BLP 4070, Up at Minton's Vol. 2 | 1961-02-23 | Hard bop | `3MZZ1uVf8S1n1DOGgdMMQo` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |
| There Is No Greater Love | There Is No Greater Love | Blue Note BLP 4096, That's Where It's At, 1962 | 1960-06-29 | Soul jazz | `5UACoAPRPJi3eiIrieOBlv` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |
| More Than You Know | More Than You Know | Blue Note BST 84424, Z.T.'s Blues (issued 1985) | 1961-09-13 | Soul jazz | `5FdnNU58WeQpmHWGi0dWG5` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |
| Someone to Watch Over Me | Someone to Watch Over Me | Blue Note BLP 4065, Comin' Your Way (issued 1987) | 1961-01-20 | Hard bop | `433SsEh3hsyWeZGbFARALl` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |
| They Can’t Take That Away from Me | They Can't Take That Away From Me - Remastered | Blue Note BLP 4129, Never Let Me Go, 1963 | 1963-01-18 | Soul jazz | `7LFIyjPnZU3fWF6f0ljNbg` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |
| A Foggy Day | A Foggy Day | Blue Note Easy Walker CD (1997 expanded) | 1967-07-28 | Soul jazz | `5ZKqIyAEBBnDdjP38z0Ny0` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |
| Alone Together | Alone Together | Blue Note Easy Walker CD (1997 expanded) | 1966-07-08 | Soul jazz | `36sWMMVMBq2sb6NyknvxD6` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |
| Here’s That Rainy Day | Here's That Rainy Day - 2007 Digital Remaster | Blue Note LT-993, New Time Shuffle, 1979 / A Bluish Bag (2007) | 1967-02-17 | Soul jazz | `2aJwofaWt2iM5nx951DB1R` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |
| Days of Wine and Roses | Days Of Wine And Roses - 2007 Digital Remaster | Blue Note A Bluish Bag (2007) | 1967-06-09 | Soul jazz | `3Uy4eSb6GEvnb6YGIHoGTT` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |
| Where or When | Where or When | Blue Note BLP 4096, That's Where It's At, 1962 | 1960-06-29 | Soul jazz | `5cu0sDkqkL440yRMccI3fC` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |
| Just in Time | Just In Time - Remastered/2000 | Blue Note BLP 4057, Blue Hour, 1961 (or Complete Blue Hour Sessions, 2000) | 1960-12-16 | Soul jazz | `4KLuCWs0YGx7uW5pmmjKvy` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |
| My Ship | My Ship | Blue Note BST 84122, Jubilee Shout!!!, 1986 | 1962-10-18 | Hard bop | `3oOfwOXxOGCbrdRqKU7UCN` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |
| Deep Purple | Deep Purple | Impulse! A-9115, Let It Go, 1966 | 1966-04-06 | Soul jazz | `0TRH0bUY8NBFLqEXOgsftZ` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |
| Love Letters | Love Letters - Remastered 2002/Rudy Van Gelder Edition | Blue Note BLP 4162, Hustlin', 1965 | 1964-01-24 | Soul jazz | `3S5zyuvRTMFstF76sQqWC3` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |
| I Wish I Knew | I Wish I Knew | Blue Note BST 84424, Z.T.'s Blues (issued 1985) | 1961-09-13 | Soul jazz | `6v5lwb6uzP9q7HcDJeTejo` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |
| Never Let Me Go | Never Let Me Go - Remastered 2004 | Blue Note BLP 4129, Never Let Me Go, 1963 | 1963-01-18 | Soul jazz | `71l5WkMCYieKCoTkSxqH3S` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |
| Broadway | Broadway | Blue Note BLP 4069, Up at Minton's Vol. 1 | 1961-02-23 | Hard bop | `6XXWNBmOQj0ViuWj2tmVVI` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |
| Watch What Happens | Watch What Happens | Blue Note, Ain't No Way (1981) / Easy Walker CD | 1969-06-23 | Soul jazz | `4oZqmUojQJnNzEcJJ3MA8P` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |
| Emily | Emily | Blue Note BST 84286, The Look of Love, 1968 | 1968-05-02 | Soul jazz | `6jsvbmFpYTCVStvdIIbJpr` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |
| Smile | Smile | Blue Note BST 84286, The Look of Love, 1968 | 1968-04-15 | Soul jazz | `3mnso5Ga4YPi3MfynExowx` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |
| The Lamp Is Low | The Lamp is Low | Blue Note BST 84424, Z.T.'s Blues (issued 1985) | 1961-09-13 | Soul jazz | `3KQ7URCULIDDoq0FBF7qL1` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |
| Blues in the Closet | Blues In The Closet - Remastered/2000 | Blue Note BLP 4057, Blue Hour, 1961 (or Complete Blue Hour Sessions, 2000) | 1960-12-16 | Soul jazz | `66rpbHFPi9JhbjdcLS8My5` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |
| Cabin in the Sky | Cabin In The Sky | Blue Note BST 84286, The Look of Love, 1968 | 1968-05-13 | Soul jazz | `51N6ljtsFU9CY7FhT3THl8` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |
| Tin Tin Deo | Tin Tin Deo | Blue Note BLP 4039, Look Out!, 1960 | 1960-06-18 | Hard bop | `7jvdLbux0HTu395zdbLJZW` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |
| Baia | Baia | Blue Note BLP 4081, Dearly Beloved, 1962 | 1961-06-08 | Soul jazz | `2Y0Q79YYbgoFwWoHlKqsgu` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |
| The Look of Love | The Look Of Love - Remastered 2007 | Blue Note, Return of the Prodigal Son (issued 2008) | 1967-07-28 | Soul jazz | `29cfOfgmyNruRxQ60gaFi4` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |
| Be My Love | Be My Love | Blue Note BST 84424, Z.T.'s Blues (issued 1985) | 1961-09-13 | Soul jazz | `2s09mEVqV2Iy9d6ENxG7Ew` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |
| Yours Is My Heart Alone | Yours Is My Heart Alone | Blue Note BLP 4268, Easy Walker, 1967 | 1966-07-08 | Soul jazz | `2J7K9fB8ZRLrFwpi5zboi5` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |
| Make Someone Happy | Make Someone Happy | Blue Note LT-1037, In Memory Of, 1979 | 1964-06-03 | Hard bop | `6sBQxqPpLYmtDvfT0n423b` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |

Left out:

- Softly, as in a Morning Sunrise (Up at Minton's 1961-02-23): no Spotify match
- I'll Remember April (Minton's 1961-02-23 (4th set)): no Spotify match
- In Your Own Sweet Way / Squeeze Me / This Can't Be Love / By Myself (Minton's) (unissued 1961): unissued / by Myself already in catalog from other session; not searched
- God Bless the Child (1989-01-12, 1972 Hollywood Bowl), Misty / A Child Is Born (1985), In a Sentimental Mood / Triste / They Can't Take That Away (1992), Caravan (1993), You and the Night and the Music / My Shining Hour / You're My Everything (1994), How Deep Is the Ocean (1997), At Last (1989), I Remember You / The More I See You (1972 CTI), Ain't Misbehavin' / Conception (1982), Georgia / Jordu / Lamp Is Low (1980) (1972-1997 sessions): not searched (time budget); dated on jazzdisco, candidates for a later pass
- Epistrophy, Tenderly, Tin Tin Deo etc. as sideman (Art Taylor, Dizzy Reece, Horace Parlan, Ike Quebec See See Rider, Max Roach Lausanne 1960 live Bemsha Swing/Night in Tunisia/Lotus Blossom, Jimmy Smith 1960-06-13) (various): not searched: other leaders (sideman dates), lower priority
- Summertime / Laura (Jimmy Smith Quartet, Fat Tuesday's 1990-11-16/17) (Blue Note): not searched: Jimmy Smith-led; other tracks of the session already in catalog
- Sugar (CTI 1970): different song (Turrentine original) from "Sugar (That Sugar Baby o' Mine)"
- Lover Man, Case of the Frightened Lover, I Remember Bill, Cherry Point, Haven't I Loved You Somewhere (various): near-miss titles, different songs
- Earl Bostic King sides 1953-54 (The Very Thought of You, Deep Purple, Time on My Hands, These Foolish Things, There Is No Greater Love) (King): Turrentine sideman in Bostic band; belongs to Bostic
- Other catalog tunes already present (Alone Together 1960, Gee Baby, Since I Fell for You, I Want a Little Girl, Strike Up the Band, Then I'll Be Tired of You, My Shining Hour, Dearly Beloved, For Heaven's Sake, God Bless the Child 1963, Without a Song, One O'Clock Jump, Wave, Impressions, More, Cherry, Look of Love 1968, A Taste of Honey, Walk on By, Sunny, When the Sun Comes Out, On a Clear Day, Spring Can Really Hang You Up) (various): duplicate of existing

## Stanley Turrentine (follow-up pass)

- MusicBrainz: https://musicbrainz.org/artist/51e0df97-1fe2-401c-ba92-9f854b7831c3
- Notes: Follow-up to stanley-turrentine.json covering 1971-2001 from the jazzdisco.org discography (session dates, personnel) only; Wikipedia album pages not consulted to save tokens. Most CTI/Fantasy/Elektra output is originals or pop covers outside the catalog. Existing catalog entries were not re-added. Genres: 1980 orchestral Fantasy date as Mainstream jazz (not fusion-pop), organ dates Soul jazz, piano-trio/quintet dates Hard bop/Mainstream. Spotify run at the default daily cap (the SPOTIFY_DAILY_CAP override was refused by the permission system).
- Added: 13 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Georgia on My Mind | Georgia On My Mind | Fantasy F-9604 (Tomorrow), 1980 | 1980 | Mainstream jazz | `5yEdCjmuweQsD90bnHB1Ze` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |
| Misty | Misty - Live | Concord Jazz CJ-303, 1986 | 1985 | Mainstream jazz | `2kDnpPWvjqXIZT2oPIQXbe` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |
| Things Ain’t What They Used to Be | Things Ain't What They Used To Be - Live | Concord Jazz CJ-303, 1986 | 1985 | Mainstream jazz | `46Zl4HYzZ0xcQ7HGKbViLH` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |
| You and the Night and the Music | You and the Night and the Music | Minor Music MM 801043, 1994 | 1994 (release) | Hard bop | `5FL2I4pGUSweZBKU2FQOEV` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |
| My Shining Hour | My Shining Hour | Minor Music MM 801043, 1994 | 1994 (release) | Hard bop | `59DbJIjUzSp5Uq25dSYZEa` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |
| A Child Is Born | A Child Is Born | Blue Note BT 85105 (Straight Ahead), 1985 | 1984-12-07 | Soul jazz | `2ol9kTKxx5XgGIIthcE3un` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |
| A Child Is Born | A Child Is Born - Live At Town Hall, New York/1985 | Blue Note BT 85115 (One Night With Blue Note Volume 3), 1985 | 1985-02-22 | Soul jazz | `3j1opJRMQoDEWjCgduail9` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |
| You’re My Everything | You're My Everything | Minor Music MM 801043, 1994 | 1994 (release) | Hard bop | `2CrZj6vETMd88j5Y1O8PzQ` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |
| The Lamp Is Low | The Lamp Is Low | Fantasy F-9604 (Tomorrow), 1980 | 1980 | Mainstream jazz | `1A4htkydaCjad7flQ6sIe4` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |
| On the Trail | On the Trail | Minor Music MM 801043, 1994 | 1994 (release) | Hard bop | `2yv4nfuXCDNX1C7gvSLnnF` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |
| Jordu | Jordu | Fantasy F-9604 (Tomorrow), 1980 | 1980 | Mainstream jazz | `01kCMqv4aGD8qVSyFTfN3W` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |
| Impressions | Impressions | MusicMasters 01612-65124-2, 1995 | 1995 (release) | Hard bop | `0UVEoxfs4OFp5uHF4s3ZDy` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |
| Yours Is My Heart Alone | Yours Is My Heart Alone - Live | Concord Jazz CJ-303, 1986 | 1985 | Mainstream jazz | `00oECl0Nk8Tz3ooP4iKLnf` | [1](https://www.jazzdisco.org/stanley-turrentine/discography/) |

Left out:

- The More I See You (CTI 6017, Cherry sessions, 1972-05): no Spotify match (2 searches)
- Billie's Bounce (Oscar Brown Jr. feat. Turrentine, 1998): no Spotify match; date only 'released 1998'
- God Bless The Child (Ray Brown Trio with Sax Players, Telarc): not searched: sessions span Nov 1995 and Feb 1996, track date unknown; Turrentine one of several guests
- Lover Man / It Don't Mean A Thing / You Don't Know What Love Is (Select Live Saxophone Workshop, 1989-07-29): not searched: multi-saxophonist all-star date, Turrentine not leader/co-billed, Spotify unlikely
- At Last (Lou Rawls), Is You Is Or Is You Ain't My Baby (Diana Krall 1994), How Deep Is The Ocean (Marlena Shaw 1997), In The Wee Small Hours (Annette Lowman), Maybe/How Long/Jumpin' With Symphony Sid/I Ain't Got Nothin' But The Blues (Georgie Fame 2001), Ain't Misbehavin' (Jimmy Smith 1982), God Bless The Child (CTI All-Stars 1972, Esther Phillips): sideman dates where Turrentine is not co-billed; not searched
- Misty/Things Ain't/Yours Is My Heart Alone/Impressions 1990 etc. (Jimmy Smith 1990): already in catalog
- More (1971), Cherry (1972), Sugar-era CTI, Fantasy/Elektra 1974-82 originals and pop covers, Blue Note 1986-89, MusicMasters/Concord originals: not in catalog or already in catalog (More); 'Pieces Of Dreams', 'Sugar', 'Walkin''/'Birdland'/'On A Misty Night' are different songs from catalog tunes with similar names (Dream, Sugar (That Sugar Baby O' Mine), Lullaby of Birdland)

## Tiny Grimes

- MusicBrainz: https://musicbrainz.org/artist/096d99c3-0b30-4a51-9e7b-ddda275f4216
- Notes: Tenor-guitarist (1916-1989): Cats and the Fiddle, Art Tatum Trio, own Savoy/Atlantic groups (Rockin' Highlanders era), Prestige 1958-59 dates. No jazzdisco page exists for Grimes; used jazzdisco Atlantic 1947-49 discographies, Wikipedia album pages, MusicBrainz recording list matched against the catalog, and a web search. Black & Blue 1968-74 material left undated, Big Time Guitar (1962) has only a release year.
- Added: 11 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Ain’t Misbehavin’ | Ain't Misbehavin' | Swingville 2002, Tiny in Swingville, 1959 | 1959-08-13 | Mainstream jazz | `0I746F3gssjgPMqgEmPRBQ` | [1](https://en.wikipedia.org/wiki/Tiny_in_Swingville) |
| Satin Doll | Satin Doll | United Artists UAL-3232 / UAS-6232, Big Time Guitar With Organ And Rhythm, 1962 | 1962 (release) | Soul jazz | `0wPtGsLZ53PKa3xInry5Gn` | [1](https://www.musicweb-international.com/jazz/2016/Tiny_Grimes.htm) [2](https://en.wikipedia.org/wiki/Tiny_Grimes_discography) |
| April in Paris | April In Paris | Prestige 7138, Blues Groove, 1958 | 1958-02-28 | Mainstream jazz | `5XvzIlLuu7qdcbTENO979M` | [1](https://en.wikipedia.org/wiki/Blues_Groove) |
| I’m Getting Sentimental Over You | I'm Getting Sentimental over You | United Artists UAL-3232 / UAS-6232, Big Time Guitar With Organ And Rhythm, 1962 | 1962 (release) | Soul jazz | `1rK0yL2aAvdczjbegQ0cR2` | [1](https://www.musicweb-international.com/jazz/2016/Tiny_Grimes.htm) [2](https://en.wikipedia.org/wiki/Tiny_Grimes_discography) |
| That Old Black Magic | That Old Black Magic (12-29-47) | Atlantic 858, 1948 | 1947-12-30 | Jump blues | `7gUxYgzoKMBGnWAAmkOvO1` | [1](https://www.jazzdisco.org/atlantic-records/discography-1947/) |
| I’m Beginning to See the Light | I'm Beginning to See the Light | United Artists UAL-3232 / UAS-6232, Big Time Guitar With Organ And Rhythm, 1962 | 1962 (release) | Soul jazz | `6gbw9QbuOY0LEyeCq6ZRmX` | [1](https://www.musicweb-international.com/jazz/2016/Tiny_Grimes.htm) [2](https://en.wikipedia.org/wiki/Tiny_Grimes_discography) |
| Lullaby of the Leaves | Lullaby of the Leaves | United Artists UAL-3232 / UAS-6232, Big Time Guitar With Organ And Rhythm, 1962 | 1962 (release) | Soul jazz | `685RhLQb1KrkoqkU0UebfW` | [1](https://www.musicweb-international.com/jazz/2016/Tiny_Grimes.htm) [2](https://en.wikipedia.org/wiki/Tiny_Grimes_discography) |
| Work Song | Work Song | United Artists UAL-3232 / UAS-6232, Big Time Guitar With Organ And Rhythm, 1962 | 1962 (release) | Soul jazz | `1e8NzbcNOpHSuRoFXY9RCp` | [1](https://www.musicweb-international.com/jazz/2016/Tiny_Grimes.htm) [2](https://en.wikipedia.org/wiki/Tiny_Grimes_discography) |
| See See Rider | See See Rider (05-01-48) | Atlantic 894, 1949 | 1948-08-01 | Jump blues | `428TmpQKNSYdjLZg8tszeI` | [1](https://www.jazzdisco.org/atlantic-records/discography-1948/) |
| Frankie and Johnny | Frankie And Johnny | Swingville 2002, Tiny in Swingville, 1959 | 1959-08-13 | Mainstream jazz | `6g5ymtWNQU0zok4vOKdwGf` | [1](https://en.wikipedia.org/wiki/Tiny_in_Swingville) |
| Happiness Is a Thing Called Joe | Happiness Is Just a Thing Called Joe | United Artists UAL-3232 / UAS-6232, Big Time Guitar With Organ And Rhythm, 1962 | 1962 (release) | Soul jazz | `4VadzhW9Ge4qlx1xJr9usw` | [1](https://www.musicweb-international.com/jazz/2016/Tiny_Grimes.htm) [2](https://en.wikipedia.org/wiki/Tiny_Grimes_discography) |

Left out:

- Dark Eyes, Lady Be Good (Atlantic 1948-08-01): unissued
- Lester Leaps In, I Found a New Baby, Li'l Darlin' (Some Groovy Fours) (Black & Blue): undated: compilation of 1968-1974 sessions, no per-track date found
- Frankie and Johnny Boogie (Black & Blue / Atlantic): boogie arrangement, undated or different tune treatment; not added
- Detour Ahead, Blue Turning Grey Over You (Billie Holiday 1951-04-29): duplicate of existing
- Red Cross (1944-09-15): duplicate of existing
- I Got Rhythm (Art Tatum Trio 1944), If I Had You (Ike Quebec 1944): duplicate of existing (Grimes sideman)
- Other Art Tatum Trio 1944 and Ike Quebec Swingtet 1944 tunes, Billie Holiday 1951 other titles, Prestige Blues-Swingers, C Jam Blues (Blue Note Swingtets): sideman sessions, not searched; leaders' own artist files better
- Annie Laurie, Loch Lomond, Midnight Special, Jealousy, Sidewalks of New York, Rock the House, Jumpin' at Gleason's, Blue Harlem, Profoundly Blue, Tiny's Blues etc. (Atlantic 1947-49): not in catalog

## Nat King Cole Trio

- Notes: Nat King Cole's King Cole Trio era 1940-51 (piano, with Oscar Moore guitar and Wesley Prince / Johnny Miller bass, later Irving Ashby and Joe Comfort). Sessions, dates and personnel come from the jazzdisco.org Nat King Cole discography (Decca 1940, Capitol 1943-51, Capitol Transcription sessions). Capitol 'ET' transcription takes are often a different take from the issued 78 of the same tune, so ids differ by date; each Spotify match was chosen from the issued/transcription label and length. Spotify 'The Complete Capitol Recordings' compilation and 'Vol. 2/3/4' 78-album reissues were treated as original takes. Genre: instrumental/uptempo trio sides = Swing, ballad vocals = Vocal jazz (consistent with the existing catalog). MusicBrainz was unreachable via the proxy so no MBID. Existing same-session catalog entries (e.g. Sweet Georgia Brown 1945, Embraceable You 1943, Route 66 1946) were skipped.
- Added: 39 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Body and Soul | Body And Soul | Capitol 20010/BD-8 album 'The King Cole Trio', 1944 | 1944-01-17 | Swing | `5mJwUwPJ1jQYexWbLoMfdL` | [1](https://www.jazzdisco.org/nat-king-cole/discography/) |
| Body and Soul | Body And Soul - 1993 Digital Remaster; rec 1946 | Capitol ET B-225 (transcription), 1946 | 1946-04-18 | Swing | `4w8o05davQLt8ekk7guBX4` | [1](https://www.jazzdisco.org/nat-king-cole/discography/) |
| What Is This Thing Called Love? | What Is This Thing Called Love? | Capitol 20011, 1944 | 1944-01-17 | Swing | `6Ma1NybDlA1DSZoyIzMNTO` | [1](https://www.jazzdisco.org/nat-king-cole/discography/) |
| What Is This Thing Called Love? | What Is This Thing Called Love? | Capitol ET B-225 (transcription), 1946 | 1946-04-24 | Swing | `3BnFIVHFKZU9snQ7hjz9Sy` | [1](https://www.jazzdisco.org/nat-king-cole/discography/) |
| Honeysuckle Rose | Honeysuckle Rose | Decca 8535, 1941 | 1940-12-06 | Swing | `1Gv9z2tHCqXBtjWnREEMW1` | [1](https://www.jazzdisco.org/nat-king-cole/discography/) |
| Honeysuckle Rose | Honeysuckle Rose - Remastered 1993 | Capitol ET (transcription), 1946 | 1946-04-11 | Swing | `3grH6xA1mqJb2oQ7Z01zd2` | [1](https://www.jazzdisco.org/nat-king-cole/discography/) |
| Honeysuckle Rose | Honeysuckle Rose | Capitol H-59, 1947 | 1947-07-02 | Swing | `5ekt9YYuq4UFJFyew1Scpb` | [1](https://www.jazzdisco.org/nat-king-cole/discography/) |
| The Man I Love | The Man I Love | Capitol 20010, 1944 | 1944-01-17 | Swing | `1BdKfTXpsU0legPYQoMYJs` | [1](https://www.jazzdisco.org/nat-king-cole/discography/) |
| How High the Moon | How High The Moon - 1993 Digital Remaster; 1946 Version | Capitol ET B-226 (transcription), 1946 | 1946-04-18 | Swing | `4V5wW5NBZZCzBB1M63sPch` | [1](https://www.jazzdisco.org/nat-king-cole/discography/) |
| These Foolish Things | These Foolish Things (Remind Me Of You) | Capitol, 1947-50 | 1947-08-13 | Swing | `1zpcmHFlnd8VAvtdsmZTmZ` | [1](https://www.jazzdisco.org/nat-king-cole/discography/) |
| Sweet Lorraine | Sweet Lorraine | Decca 8520, 1941 | 1940-12-06 | Vocal jazz | `4uoZ9j5mkZPICenrxZLYsQ` | [1](https://www.jazzdisco.org/nat-king-cole/discography/) |
| Sweet Lorraine | Sweet Lorraine | Capitol 20009, 1944 | 1943-12-15 | Vocal jazz | `5S5DrBNFk54Yj7P8lKLgUX` | [1](https://www.jazzdisco.org/nat-king-cole/discography/) |
| Don’t Blame Me | Don't Blame Me - 2003 Digital Remaster | Capitol 15110, 1945 | 1945-05-19 | Vocal jazz | `7x3MArKm3sK8gbbIRUprvr` | [1](https://www.jazzdisco.org/nat-king-cole/discography/) |
| How Deep Is the Ocean? | How Deep Is The Ocean - 1993 Digital Remaster | Capitol ET (transcription), 1946 | 1946-04-25 | Vocal jazz | `07YxPumytA4kVj7bpiOVvP` | [1](https://www.jazzdisco.org/nat-king-cole/discography/) |
| On the Sunny Side of the Street | On the Sunny Side of the Street - 1940, Ammor master take | Ammor 108, 1940 | 1940-04-18 | Swing | `0hqb3Be6MOK8Ysd3RyoiDk` | [1](https://www.jazzdisco.org/nat-king-cole/discography/) |
| On the Sunny Side of the Street | On The Sunny Side Of The Street - 1993 Digital Remaster | Capitol ET B-157 (transcription), 1946 | 1946-04-18 | Swing | `77fcHU89KRyKKRDskWKOoY` | [1](https://www.jazzdisco.org/nat-king-cole/discography/) |
| I Got Rhythm | I Got Rhythm - 1993 Digital Remaster | Capitol ET B-159 (transcription), 1946 | 1946-04-25 | Swing | `1VJ7a23Z8S6tuCKrYIal1N` | [1](https://www.jazzdisco.org/nat-king-cole/discography/) |
| Just You, Just Me | Just You, Just Me | Capitol ET B-157 (transcription), 1946 | 1946-03-20 | Swing | `1L7a8s1alv81PcMc9QjZIR` | [1](https://www.jazzdisco.org/nat-king-cole/discography/) |
| Exactly Like You | Exactly Like You - 2003 Digital Remaster | Capitol ET B-447 (transcription); Capitol 1036, 1950 | 1949-07-26 | Swing | `6neOKIiWneZ6SbSCAbywSz` | [1](https://www.jazzdisco.org/nat-king-cole/discography/) |
| Nature Boy | Nature Boy - 1992 Digital Remaster | Capitol 15054, 1948 | 1947-08-22 | Vocal jazz | `3iskBOsjQL3CgBOJe7PdvN` | [1](https://www.jazzdisco.org/nat-king-cole/discography/) |
| Three Little Words | Three Little Words | Capitol H-156, 1948 | 1947-08-13 | Swing | `7vEBy29rLlygzdtznHIA6i` | [1](https://www.jazzdisco.org/nat-king-cole/discography/) |
| Somebody Loves Me | Somebody Loves Me - Remastered 1993 | Capitol ET B-161 (transcription), 1946 | 1946-04-11 | Swing | `6218kkTe3VWO1QSrEhjuOq` | [1](https://www.jazzdisco.org/nat-king-cole/discography/) |
| One O’clock Jump | One O'Clock Jump - 1993 Digital Remaster | Capitol ET B-159 (transcription), 1946 | 1946-04-25 | Swing | `4WiCVGo2NMV8BObWY6gCND` | [1](https://www.jazzdisco.org/nat-king-cole/discography/) |
| I’ve Got the World on a String | I've Got The World On A String - 1993 Digital Remaster | Capitol ET (transcription), 1946 | 1946-03-20 | Swing | `4f2Afb0OZjJmvA2kaKFGuO` | [1](https://www.jazzdisco.org/nat-king-cole/discography/) |
| I’m in the Mood for Love | I'm In The Mood For Love | Capitol 20063, 1946 | 1946-03-15 | Vocal jazz | `7znNtQwihPqMnb8tSt1x5P` | [1](https://www.jazzdisco.org/nat-king-cole/discography/) |
| Poor Butterfly | Poor Butterfly | Capitol, 1947-50 | 1947-08-13 | Swing | `1hwbx9bouO1iXa2tSgYMMP` | [1](https://www.jazzdisco.org/nat-king-cole/discography/) |
| Makin’ Whoopee | Makin' Whoopee | Capitol, 1947-48 | 1947-08-07 | Swing | `4PpsjTPnkNKaMQc660YHJf` | [1](https://www.jazzdisco.org/nat-king-cole/discography/) |
| I’ll Never Be the Same | I'll Never Be The Same | Capitol, 1947-50 | 1947-08-13 | Swing | `1WiMVeKlTBCXhasPf3t06V` | [1](https://www.jazzdisco.org/nat-king-cole/discography/) |
| Lester Leaps In | Lester Leaps In - 1993 Digital Remaster; Instrumental | Capitol ET B-158 (transcription), 1946 | 1946-03-20 | Swing | `4jXhLkOrgOGMhjPW6iiPIa` | [1](https://www.jazzdisco.org/nat-king-cole/discography/) |
| I Know That You Know | I Know That You Know | Capitol 20062, 1946 | 1945-10-18 | Swing | `6imfMt0k1gp0FpPjIFOzQL` | [1](https://www.jazzdisco.org/nat-king-cole/discography/) |
| ‘Deed I Do | 'Deed I Do - Remastered 1993 | Capitol ET B-467/468 (transcription), 1950 | 1950-03-09 | Swing | `57GSrxX6cbkvs7dVUs2RVv` | [1](https://www.jazzdisco.org/nat-king-cole/discography/) |
| Too Marvelous for Words | Too Marvelous For Words - Recorded April 11, 1946 / Remastered 1993 | Capitol ET B-162 (transcription), 1946 | 1946-04-11 | Vocal jazz | `5kM6XRWthq60wuJRtewFFA` | [1](https://www.jazzdisco.org/nat-king-cole/discography/) |
| I Don’t Know Why (I Just Do) | I Don't Know Why (I Just Do) | Capitol 20062, 1946 | 1946-03-15 | Vocal jazz | `6CwtZPvYAZpy4Uqu61BR8K` | [1](https://www.jazzdisco.org/nat-king-cole/discography/) |
| Then I’ll Be Tired of You | Then I'll Be Tired Of You - Remastered 1993 | Capitol ST-310 (LP), later | 1947-10-28 | Vocal jazz | `7cOTPyUofIp7QamGoHaM0O` | [1](https://www.jazzdisco.org/nat-king-cole/discography/) |
| After I Say I’m Sorry | What Can I Say After I Say I'm Sorry? | Capitol 20061, 1946 | 1946-04-05 | Vocal jazz | `0xGnlOdKMczfP5EG5egVrZ` | [1](https://www.jazzdisco.org/nat-king-cole/discography/) |
| ’Tis Autumn | 'Tis Autumn | Capitol 642, 1949 | 1949-03-29 | Vocal jazz | `3C8OdAVayP0UcoYzg1sOXp` | [1](https://www.jazzdisco.org/nat-king-cole/discography/) |
| I’m Thru with Love | I'm Thru With Love | Capitol 20064, 1946 | 1945-05-19 | Vocal jazz | `5rIzFEWqg4WdGWyCf6TiFj` | [1](https://www.jazzdisco.org/nat-king-cole/discography/) |
| What’ll I Do | What'll I Do? - Remastered | Capitol 15019, 1947 | 1947-08-06 | Vocal jazz | `7pDTuR6FNmfAa1WqWtKxOx` | [1](https://www.jazzdisco.org/nat-king-cole/discography/) |
| I’ll String Along with You | I'll String Along With You | Capitol H-59, 1947 | 1947-08-08 | Vocal jazz | `7r5mXI8kvHC9HR48cbFLUH` | [1](https://www.jazzdisco.org/nat-king-cole/discography/) |

Left out:

- The Christmas Song (Merry Christmas to You) (Capitol 15201/311): catalog tune #305, but two 1946 trio takes (1946-06-14 and 1946-08-19, the latter with strings per general sources) and Spotify does not say which; undated mapping, rejected
- It Had to Be You / I Can't Give You Anything but Love (Disc 2010/2011): catalog tunes (#361, #162); jazzdisco gives 'NYC, February 1944 or July 1942', no firm date; rejected as undated
- For You My Love (with Nellie Lutcher), 1950-01-05 (Capitol 847): not in catalog
- Sweet Georgia Brown, Embraceable You, Gee Baby Ain't I Good to You, Straighten Up and Fly Right, Route 66, Smoke Gets in Your Eyes, For All We Know, Lush Life, Portrait of Jennie, My Baby Just Cares for Me, Blue and Sentimental, No Moon at All, If I Had You, Moonlight in Vermont, I Want to Be Happy, For Sentimental Reasons, Too Marvelous (1947), How High the Moon (1947), Paper Moon (1943) (various): duplicate of existing catalog recording (same session)
- Body and Soul / Tea for Two / Embraceable You / How High the Moon / Summertime etc., Zurich 1950-10-19 live (live concert): live concert recordings, not searched (live; not a studio/transcription take)
- Red Sails in the Sunset, Always You, Unforgettable, Walkin' My Baby Back Home, Make Believe Land (1950-51 with orchestras) (Capitol): orchestral Nat King Cole vocal records, outside the Trio era scope (Unforgettable and Walkin' already in catalog)
- Candy (It's Like Taking Candy from a Baby), I Love You (For Sentimental Reasons), Dream (several titles), Sugar (When I Take My Sugar to Tea), Always (A Woman Always Understands), 'For You'/'Thanks for You' (various): near-miss titles, different songs from catalog tunes
- Other 1940-51 sides (Straighten Up..., Frim Fram Sauce, Hit That Jive Jack, This Side Up, Gone with the Draft, Scotchin' with the Soda, Babs, Slow Down, Early Morning Blues, etc.) (Decca/Capitol): not in catalog
- Sweet Lorraine (Zurich live 1950), Honeysuckle Rose etc. duplicates beyond one alt session per date (various): only one session per distinct date used; alternate takes not added

## Nellie Lutcher

- Notes: Nellie Lutcher (1912-2007), Lake Charles pianist-singer, Capitol hits 1947-51. Sides and dates from the honkingduck 'Nellie Lutcher and Her Rhythm' discography (24 sides, dates probably session dates, single source; matrix numbers fit Capitol's Aug 1947 LA / Dec 1947 Chicago series) and Wikipedia; 45worlds was blocked, MusicBrainz unreachable so no MBID. Only five of her recorded titles are catalog tunes. Spotify matches are original-era compilations.
- Added: 5 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| I Thought About You | I Thought About You | Capitol 15112, 1947 | 1947-08-17 | Rhythm and blues | `2vflC6nM6NZAiI5nFYs45s` | [1](https://honkingduck.com/discography/artist/nellie_lutcher_and_her_rhythm) |
| Birth of the Blues | Birth Of The Blues | Capitol, 1951 | 1951 | Vocal jazz | `18HzD9RbfWan9j7iIuBM7b` | [1](https://en.wikipedia.org/wiki/Nellie_Lutcher) |
| Alexander’s Ragtime Band | Alexander's Ragtime Band | Capitol 15180, 1948 | 1947-12-01 | Jump blues | `6SiTAB7fPDDQgZwrktlndw` | [1](https://honkingduck.com/discography/artist/nellie_lutcher_and_her_rhythm) |
| The Song Is Ended | The Song Is Ended (But The Melody Lingers On) - Remastered | Capitol 40063, 1947 | 1947-08-26 | Rhythm and blues | `4cMD8A9TwK1ctWMHIz7tsE` | [1](https://honkingduck.com/discography/artist/nellie_lutcher_and_her_rhythm) |
| Fine and Mellow | Fine and Mellow | Capitol 70026, 1949 | 1947-08-17 | Rhythm and blues | `4Ug3HGNThAOy5Hz1YcNh5w` | [1](https://honkingduck.com/discography/artist/nellie_lutcher_and_her_rhythm) |

Left out:

- Hurry On Down, He's a Real Gone Guy, Fine Brown Frame, Lake Charles Boogie, Do You or Don't You Love Me, Cool Water, Sleepy Lagoon, Come and Get It Honey, Glad Rag Doll, Kiss Me Sweet and other Capitol sides (1947-49) (Capitol): not in catalog
- For You My Love / Can I Come In for a Second (with Nat King Cole, 1950-01-05) (Capitol 847): not in catalog
- I Want to Be Near You (1951) (Capitol): not in catalog

## Ruth Brown

- MusicBrainz: https://musicbrainz.org/artist/948137e5-783e-4386-bd7c-a56c2666d1e2
- Notes: Atlantic's R&B hits are mostly not catalog tunes. Candidates came from the MusicBrainz recording list matched to the catalog, plus Wikipedia album pages for Late Date with Ruth Brown (recorded Jan 27, Feb 2 and 5, 1959, personnel from that page), Ruth Brown '65, the Thad Jones/Mel Lewis album and Blues on Broadway. No online Atlantic session discography with per-track dates was found, so the Late Date tracks carry only the year and Blues on Broadway carries its release year (dateIsRelease). Late Date is classed Vocal jazz (pop-jazz standards with orchestra); Blues on Broadway Rhythm and blues. Blues on Broadway track lengths (5:36-9:32) are long, album as released.
- Added: 13 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| St. Louis Blues | St. Louis Blues | Fantasy, Blues on Broadway, 1989 | 1989 (release) | Rhythm and blues | `6Sdy5a0bePe6OT6iATicNZ` | [1](https://en.wikipedia.org/wiki/Ruth_Brown) [2](https://musicbrainz.org/artist/948137e5-783e-4386-bd7c-a56c2666d1e2) |
| It Could Happen to You | It Could Happen to You | Atlantic 1308, 1959 | 1959 | Vocal jazz | `4vOfJpJwsTj08oQkx6Quu8` | [1](https://en.wikipedia.org/wiki/Late_Date_with_Ruth_Brown) |
| You’d Be So Nice to Come Home To | You'd Be So Nice to Come Home To | Atlantic 1308, 1959 | 1959 | Vocal jazz | `4J0MlKd90M2xNuT3tUAmOD` | [1](https://en.wikipedia.org/wiki/Late_Date_with_Ruth_Brown) |
| I’m Beginning to See the Light | I'm Beginning to See the Light | Atlantic 1308, 1959 | 1959 | Vocal jazz | `49CNw4XwM57VO57jc7BMZQ` | [1](https://en.wikipedia.org/wiki/Late_Date_with_Ruth_Brown) |
| You and the Night and the Music | You and the Night and the Music | Atlantic 1308, 1959 | 1959 | Vocal jazz | `1K3ryRGW6kEfF1mNnKlAD7` | [1](https://en.wikipedia.org/wiki/Late_Date_with_Ruth_Brown) |
| We’ll Be Together Again | We'll Be Together Again | Atlantic 1308, 1959 | 1959 | Vocal jazz | `7sFWQ1rt9kovNfMymBxItC` | [1](https://en.wikipedia.org/wiki/Late_Date_with_Ruth_Brown) |
| I Loves You Porgy | I Loves You, Porgy | Atlantic 1308, 1959 | 1959 | Vocal jazz | `5ldb1kiaZ2Fi7ozi3USgBi` | [1](https://en.wikipedia.org/wiki/Late_Date_with_Ruth_Brown) |
| Good Morning Heartache | Good Morning, Heartache | Fantasy, Blues on Broadway, 1989 | 1989 (release) | Rhythm and blues | `6Q74vgvJnaE1UjfpZTR5H2` | [1](https://en.wikipedia.org/wiki/Ruth_Brown) [2](https://musicbrainz.org/artist/948137e5-783e-4386-bd7c-a56c2666d1e2) |
| Bewitched | Bewitched, Bothered and Bewildered | Atlantic 1308, 1959 | 1959 | Vocal jazz | `7GwhhVDsMcSLdq3cPH6fVu` | [1](https://en.wikipedia.org/wiki/Late_Date_with_Ruth_Brown) |
| I’m Just a Lucky So and So | I'm Just a Lucky so and So | Atlantic 1308, 1959 | 1959 | Vocal jazz | `3XBDOerblcCvFN7nmDFPVm` | [1](https://en.wikipedia.org/wiki/Late_Date_with_Ruth_Brown) |
| Am I Blue | Am I Blue | Fantasy, Blues on Broadway, 1989 | 1989 (release) | Rhythm and blues | `2Ye9FFCRYm8YQi7zgKjcP1` | [1](https://en.wikipedia.org/wiki/Ruth_Brown) [2](https://musicbrainz.org/artist/948137e5-783e-4386-bd7c-a56c2666d1e2) |
| Let’s Face the Music and Dance | Let's Face the Music and Dance | Atlantic 1308, 1959 | 1959 | Vocal jazz | `5zmPaBmHIDrYCZoaUZ2zK0` | [1](https://en.wikipedia.org/wiki/Late_Date_with_Ruth_Brown) |
| Nobody Knows You When You’re Down and Out | Nobody Knows You When You're Down And Out | Fantasy, Blues on Broadway, 1989 | 1989 (release) | Rhythm and blues | `2NxJrGY4FTJXRO6m0HEEff` | [1](https://en.wikipedia.org/wiki/Ruth_Brown) [2](https://musicbrainz.org/artist/948137e5-783e-4386-bd7c-a56c2666d1e2) |

Left out:

- Black Coffee, Bye Bye Blackbird, Sonny Boy, Trouble in Mind (Thad Jones/Mel Lewis feat. Miss Ruth Brown, Solid State, June-July 1968) (Solid State SS-18041): Dated (June-July 1968, Wikipedia) but no Spotify result for the album
- Here's That Rainy Day (Ruth Brown '65, Mainstream, Dec 1964) (Mainstream 56034): Only a 1972 version found on Spotify; the Mainstream album not found
- Fine and Mellow / Don't Get Around Much Anymore (Fantasy, 1991) (Fantasy): Not on Spotify under Ruth Brown (search returned other artists)
- Sentimental Journey (Atlantic, 1950) (Atlantic 876): Not searched: no session date found (undated)
- I'm Just a Lucky So and So (Blues on Broadway, 1989) (Fantasy): Later remake of a catalog tune she already recorded in 1959; not added (5:49 extended)
- Later catalog tunes on Songs of My Life (1993), R+B=Ruth Brown (1997), Black Is Brown (1969), Along Comes Ruth (1962) (e.g. Stormy Weather, Skylark, Since I Fell for You, Yesterday, Deep River): Not searched: no session dates found and tokens saved; only album release years known
- Existing: Happiness Is a Thing Called Joe (1949-09-18) (Atlantic): Already in the catalog
- Other Atlantic R&B sides (Teardrops from My Eyes, 5-10-15 Hours, Mama He Treats Your Daughter Mean, Lucky Lips, etc.): not in catalog

## Dinah Washington

- MusicBrainz: https://musicbrainz.org/artist/d385947d-c00d-4311-9cf1-a032a1d4040b
- Notes: Dates are session dates from the jazzdisco.org Mercury discography year pages (1946-1961) cross-checked with Wikipedia album pages (Dinah Jams, For Those in Love, The Swingin' Miss D, Sings Fats Waller, Sings Bessie Smith, What a Diff'rence, Unforgettable, Tears and Laughter). Candidate tunes were found by matching the MusicBrainz recording list and the jazzdisco sessions against the catalog titles, then skipping tunes already in the catalog by Washington (only different sessions of the same tune were added: Ain't Misbehavin', Since I Fell for You, Am I Blue, Blue Skies, Stormy Weather, Trouble in Mind, Time After Time). Genre: 1946-53 Mercury R&B-era sides are Rhythm and blues, the EmArcy/Mercury jazz and orchestra albums Vocal jazz (consistent with the existing catalog, which uses Vocal jazz for her 1951-1963 recordings). Dinah Jams takes are credited 'Live' by Spotify (existing catalog entries use them too); Wikipedia dates the album August 15, 1954, jazzdisco August 14. Mid-1959 and January 1961 sessions are only dated to the month/year as sources agree. Personnel not added in bulk.
- Added: 76 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Summertime | Summertime - Live In Los Angeles, 1954 | EmArcy MG-36000, 1955 | 1954-08-14 | Vocal jazz | `1Iiinz5EjRkU9TGY74YNLe` | [1](https://www.jazzdisco.org/mercury-records/discography-1954/) [2](https://en.wikipedia.org/wiki/Dinah_Jams) |
| I Can’t Get Started (with You) | I Can't Get Started With You | Mercury 2052, 1946 | 1946-01-14 | Rhythm and blues | `4OjruGB2QTnbk9Eq5hJuPx` | [1](https://www.jazzdisco.org/mercury-records/discography-1946/) |
| Star Dust | Stardust | Mercury MG-20601, 1960 | 1960-10 | Vocal jazz | `7auidy63VscuwuqpAt5vap` | [1](https://www.jazzdisco.org/mercury-records/discography-1960/) |
| Honeysuckle Rose | Honeysuckle Rose | EmArcy MG-36104/MG-36113, 1957 | 1957-10-01 | Vocal jazz | `4T1xNd3MXsaxvgNOW9Rw7q` | [1](https://www.jazzdisco.org/mercury-records/discography-1957/) [2](https://en.wikipedia.org/wiki/Dinah_Washington_Sings_Fats_Waller) |
| Caravan | Caravan | EmArcy MG-36104, 1957 | 1956-12-04 | Vocal jazz | `36kvHxMuFG0yUaGhRgsTIi` | [1](https://www.jazzdisco.org/mercury-records/discography-1956/) [2](https://en.wikipedia.org/wiki/The_Swingin%27_Miss_%22D%22) |
| The Man I Love | The Man I Love | Mercury 1946 | 1946-04-06 | Rhythm and blues | `6F49F0JnuCLs0kzJChUCr9` | [1](https://www.jazzdisco.org/mercury-records/discography-1946/) |
| Embraceable You | Embraceable You | Mercury 2053, 1946 | 1946-01-14 | Rhythm and blues | `62ufGd9XGknZHhpdFmeEP6` | [1](https://www.jazzdisco.org/mercury-records/discography-1946/) [2](https://en.wikipedia.org/wiki/Music_for_a_First_Love) |
| On Green Dolphin Street | On Green Dolphin Street | Mercury 1961 | 1961-01 | Vocal jazz | `3yhwtjTCCVtFYczeTIjJd6` | [1](https://www.jazzdisco.org/mercury-records/discography-1961/) |
| I’ll Remember April | I'll Remember April - Live In Los Angeles, 1954 | EmArcy MG-36000, 1955 | 1954-08-14 | Vocal jazz | `3ZhixXazJ98H1HDbqononE` | [1](https://www.jazzdisco.org/mercury-records/discography-1954/) [2](https://en.wikipedia.org/wiki/Dinah_Jams) |
| Ain’t Misbehavin’ | Ain't Misbehavin' | EmArcy MG-36113, 1957 | 1957-10-01 | Vocal jazz | `3neHnSaBW3wVRBCbUEZnb3` | [1](https://www.jazzdisco.org/mercury-records/discography-1957/) [2](https://en.wikipedia.org/wiki/Dinah_Washington_Sings_Fats_Waller) |
| Ain’t Misbehavin’ | Ain't Misbehavin' | Mercury 8072, 1947 | 1947-11-13 | Rhythm and blues | `4MxMHGwV4KVAkqtH0JpXhC` | [1](https://www.jazzdisco.org/mercury-records/discography-1947/) |
| You Go to My Head | You Go To My Head - Live In Los Angeles, 1954 | EmArcy MG-36000 (Dinah Jams), 1955 | 1954-08-14 | Vocal jazz | `3nq2gGU1fHMCLJZUHpWeoJ` | [1](https://www.jazzdisco.org/mercury-records/discography-1954/) [2](https://en.wikipedia.org/wiki/Dinah_Jams) |
| How Deep Is the Ocean? | How Deep Is The Ocean | Mercury 8192, 1949 | 1949-03-04 | Rhythm and blues | `2C0VRRmI20RYBgMZYYWzoC` | [1](https://www.jazzdisco.org/mercury-records/discography-1949/) [2](https://en.wikipedia.org/wiki/Music_for_a_First_Love) |
| Come Rain or Come Shine | Come Rain Or Come Shine - Live In Los Angeles, 1954 | EmArcy MG-36000, 1955 | 1954-08-14 | Vocal jazz | `6chFIWizBwFK0AF3cGDkzS` | [1](https://www.jazzdisco.org/mercury-records/discography-1954/) [2](https://en.wikipedia.org/wiki/Dinah_Jams) |
| But Not for Me | But Not For Me | EmArcy MG-36104, 1957 | 1956-12-05 | Vocal jazz | `0CAPuwf3bqnnazuGcEVNFw` | [1](https://www.jazzdisco.org/mercury-records/discography-1956/) [2](https://en.wikipedia.org/wiki/The_Swingin%27_Miss_%22D%22) |
| Perdido | Perdido | EmArcy MG-36104, 1957 | 1956-12-04 | Vocal jazz | `6BAfOVVyWzowDb65uk8cTJ` | [1](https://www.jazzdisco.org/mercury-records/discography-1956/) [2](https://en.wikipedia.org/wiki/The_Swingin%27_Miss_%22D%22) |
| Darn That Dream | Darn That Dream - Live In Los Angeles, 1954 | EmArcy MG-36002/MG-36000, 1955 | 1954-08-14 | Vocal jazz | `6BLqrmuRTePFJEbmSNCilF` | [1](https://www.jazzdisco.org/mercury-records/discography-1954/) [2](https://en.wikipedia.org/wiki/Dinah_Jams) |
| Easy Living | Easy Living | EmArcy MG-36011, 1955 | 1955-03-16 | Vocal jazz | `2huX3nzw7aXCaaXiO9kbmu` | [1](https://www.jazzdisco.org/mercury-records/discography-1955/) [2](https://en.wikipedia.org/wiki/For_Those_in_Love) |
| Pennies from Heaven | Pennies From Heaven | EmArcy MG-36028, 1955 | 1953-06-17 | Vocal jazz | `5vcrFjeATrWdz17eS9y5Ni` | [1](https://www.jazzdisco.org/mercury-records/discography-1953/) [2](https://en.wikipedia.org/wiki/After_Hours_with_Miss_%22D%22) |
| A Foggy Day | A Foggy Day | EmArcy MG-36028, 1955 | 1954-06-15 | Vocal jazz | `3XItwGNUl66rCQIMgfWlud` | [1](https://www.jazzdisco.org/mercury-records/discography-1954/) [2](https://en.wikipedia.org/wiki/After_Hours_with_Miss_%22D%22) |
| Alone Together | Alone Together - Live In Los Angeles, 1954 | EmArcy MG-36000, 1955 | 1954-08-14 | Vocal jazz | `4HlExD28WJebmaR8KZxOkT` | [1](https://www.jazzdisco.org/mercury-records/discography-1954/) [2](https://en.wikipedia.org/wiki/Dinah_Jams) |
| Don’t Get Around Much Anymore | Don't Get Around Much Anymore | Mercury 1953 | 1953 | Rhythm and blues | `0GHZbukqldy31Ja3NVYBeF` | [1](https://www.jazzdisco.org/mercury-records/discography-1953/) |
| Stormy Weather (Keeps Rainin’ All the Time) | Stormy Weather | Mercury 1961 | 1961-01 | Vocal jazz | `28YCU6CiHZbapvmZyjrWpy` | [1](https://www.jazzdisco.org/mercury-records/discography-1961/) |
| Stormy Weather (Keeps Rainin’ All the Time) | Stormy Weather | Mercury 5906, 1952 | 1952-03-24 | Rhythm and blues | `5UDs61eJo7V0ttLf2Gx7oj` | [1](https://www.jazzdisco.org/mercury-records/discography-1952/) |
| I Thought About You | I Thought About You | Mercury MG-20479, 1959 | 1959-08 | Vocal jazz | `0Lr4NSIlDOKcZWwMOPcxGT` | [1](https://www.jazzdisco.org/mercury-records/discography-1959/) [2](https://en.wikipedia.org/wiki/What_a_Diff%27rence_a_Day_Makes!) |
| I Remember You | I Remember You | Mercury MG-20479, 1959 | 1959 | Vocal jazz | `51eHJowrQJk9Xbmdm7PFsL` | [1](https://www.jazzdisco.org/mercury-records/discography-1959/) [2](https://en.wikipedia.org/wiki/What_a_Diff%27rence_a_Day_Makes!) |
| This Can’t Be Love | This Can't Be Love | EmArcy MG-36011, 1955 | 1955-03-16 | Vocal jazz | `24Pg0uAOcwG0pCEdyOHpN8` | [1](https://www.jazzdisco.org/mercury-records/discography-1955/) [2](https://en.wikipedia.org/wiki/For_Those_in_Love) |
| Blue Skies | Blue Skies | EmArcy MG-36028, 1955 | 1954-06-15 | Vocal jazz | `39gWXrOVj9wG26BrKJXQl7` | [1](https://www.jazzdisco.org/mercury-records/discography-1954/) [2](https://en.wikipedia.org/wiki/After_Hours_with_Miss_%22D%22) |
| Blue Skies | Blue Skies | Mercury 1961 | 1961-01 | Vocal jazz | `69y4U91a5aHCaaihq2zKdU` | [1](https://www.jazzdisco.org/mercury-records/discography-1961/) |
| Time After Time | Time After Time - First Version | Mercury MG-20479 (alternate), 1959 | 1959-02-19 | Vocal jazz | `3yQ9rZmbOy6eEhW0k3Bgzz` | [1](https://www.jazzdisco.org/mercury-records/discography-1959/) [2](https://en.wikipedia.org/wiki/What_a_Diff%27rence_a_Day_Makes!) |
| When I Fall in Love | When I Fall In Love | Mercury MG-20536, 1961 | 1959-08 | Vocal jazz | `08xWjSAUrxDXsSQzxDLDND` | [1](https://www.jazzdisco.org/mercury-records/discography-1959/) [2](https://en.wikipedia.org/wiki/Unforgettable_(Dinah_Washington_album)) |
| I Remember Clifford | I Remember Clifford | EmArcy 1957 | 1957-10-04 | Vocal jazz | `7Jb0dDTgGSoGXU9OieuS9u` | [1](https://www.jazzdisco.org/mercury-records/discography-1957/) |
| Sometimes I’m Happy | Sometimes I'm Happy | EmArcy MG-36065, 1956 | 1956-04-24 | Vocal jazz | `01hns8X5Dl51SMIkxqstf7` | [1](https://www.jazzdisco.org/mercury-records/discography-1956/) [2](https://en.wikipedia.org/wiki/In_the_Land_of_Hi-Fi_(Dinah_Washington_album)) |
| If I Could Be with You (One Hour Tonight) | If I Could Be With You One Hour Tonight | EmArcy MG-36127 (Dinah Sings Bessie Smith), 1958 | 1958-01-20 | Vocal jazz | `4MQE5SEm4tiqPO7B8WbAlD` | [1](https://www.jazzdisco.org/mercury-records/discography-1958/) [2](https://en.wikipedia.org/wiki/Dinah_Sings_Bessie_Smith) |
| Mood Indigo | Mood Indigo | Mercury (Tears and Laughter, 1962) | 1961-09 | Vocal jazz | `6YeXSSsVxf6XwuEZTiAKQH` | [1](https://www.jazzdisco.org/mercury-records/discography-1961/) [2](https://en.wikipedia.org/wiki/Tears_and_Laughter_(Dinah_Washington_album)) |
| I Can’t Believe That You’re in Love with Me | I Can't Believe That You're In Love With Me | Mercury 1961 | 1961-01 | Vocal jazz | `1RcLTd97Z6CGEXuKxyornO` | [1](https://www.jazzdisco.org/mercury-records/discography-1961/) |
| God Bless the Child | God Bless The Child | Mercury (Tears and Laughter, 1962) | 1961-09 | Vocal jazz | `72huliwKdJeoR8BiltXFsK` | [1](https://www.jazzdisco.org/mercury-records/discography-1961/) |
| Squeeze Me | Squeeze Me | EmArcy MG-36113, 1957 | 1957-11-20 | Vocal jazz | `4IO1ocjP8kKM0gzllG7xyE` | [1](https://www.jazzdisco.org/mercury-records/discography-1957/) [2](https://en.wikipedia.org/wiki/Dinah_Washington_Sings_Fats_Waller) |
| Somebody Loves Me | Somebody Loves Me | EmArcy MG-36104, 1957 | 1956-12-04 | Vocal jazz | `71OU2CsajOY4LsFezsFAtJ` | [1](https://www.jazzdisco.org/mercury-records/discography-1956/) [2](https://en.wikipedia.org/wiki/The_Swingin%27_Miss_%22D%22) |
| If I Should Lose You | If I Should Lose You | Mercury (Tears and Laughter, 1962) | 1961-08-15 | Vocal jazz | `3wAaq8wEhSnWnsgcumg9Vl` | [1](https://www.jazzdisco.org/mercury-records/discography-1961/) |
| Since I Fell for You | Since I Fell For You | Mercury 1961 | 1961-12 | Rhythm and blues | `5So2SEyXZRMp2VZc7Eq5Dq` | [1](https://www.jazzdisco.org/mercury-records/discography-1961/) |
| Since I Fell for You | Since I Fell For You | Mercury 8057, 1947 | 1947 | Rhythm and blues | `5uY8P3Hy5hqE9u8jNiN4q5` | [1](https://www.jazzdisco.org/mercury-records/discography-1947/) |
| Jitterbug Waltz | Jitterbug Waltz | EmArcy MG-36113, 1957 | 1957-11-20 | Vocal jazz | `31QuoatOTmEGWAYm0BExNh` | [1](https://www.jazzdisco.org/mercury-records/discography-1957/) [2](https://en.wikipedia.org/wiki/Dinah_Washington_Sings_Fats_Waller) |
| Makin’ Whoopee | Makin' Whoopee | EmArcy MG-36104, 1957 | 1956-12-06 | Vocal jazz | `0S6zo8bafLgArv0XmxLGmU` | [1](https://www.jazzdisco.org/mercury-records/discography-1956/) [2](https://en.wikipedia.org/wiki/The_Swingin%27_Miss_%22D%22) |
| When Your Lover Has Gone | When Your Lover Has Gone | Mercury 1961 | 1961 | Vocal jazz | `26v3r382iRWHUemzuhO14s` | [1](https://www.jazzdisco.org/mercury-records/discography-1961/) |
| I Cried for You | I Cried For You | Mercury 70046, 1952 | 1952 | Rhythm and blues | `71UEUI4wa1Wh7OiGW9nYPL` | [1](https://www.jazzdisco.org/mercury-records/discography-1952/) |
| Don’t Explain | Don't Explain | Mercury (Tears and Laughter, 1962) | 1961-08-15 | Vocal jazz | `44Vvi1Vt0m0PwY01QhJNF5` | [1](https://www.jazzdisco.org/mercury-records/discography-1961/) |
| Love Letters | Love Letters | Mercury 1961 | 1961-01 | Vocal jazz | `16pFbMZizYGQXvZhYYAwQz` | [1](https://www.jazzdisco.org/mercury-records/discography-1961/) |
| Secret Love | Secret Love | Mercury (Tears and Laughter, 1962) | 1961-08-16 | Vocal jazz | `0eUPGF2CrNfLQwjORevBRc` | [1](https://www.jazzdisco.org/mercury-records/discography-1961/) |
| Good Morning Heartache | Good Morning Heartache | Mercury MG-20560, 1960 | 1960-02-16 | Vocal jazz | `1qXXuZOUtwyrEGk36mgMrX` | [1](https://www.jazzdisco.org/mercury-records/discography-1960/) |
| The More I See You | The More I See You - 1989 Version | Mercury/EmArcy 1957 | 1957-11-21 | Vocal jazz | `4vn4M3GyRwnCHFC4OfQPSV` | [1](https://www.jazzdisco.org/mercury-records/discography-1957/) |
| I’m a Fool to Want You | I'm A Fool To Want You | Mercury (Tears and Laughter, 1962) | 1961-09 | Vocal jazz | `6jxLMCiMQuXY2PW0Jvk9dt` | [1](https://www.jazzdisco.org/mercury-records/discography-1961/) [2](https://en.wikipedia.org/wiki/Tears_and_Laughter_(Dinah_Washington_album)) |
| Never Let Me Go | Never Let Me Go | EmArcy MG-36104, 1957 | 1956-12-06 | Vocal jazz | `5Fgfo4bfvyGQZyb3ng8KNR` | [1](https://www.jazzdisco.org/mercury-records/discography-1956/) [2](https://en.wikipedia.org/wiki/The_Swingin%27_Miss_%22D%22) |
| Bewitched | Bewitched | Mercury (Tears and Laughter, 1962) | 1961-08-15 | Vocal jazz | `0ZIhTw9CqLCEeaZ9EoRSTI` | [1](https://www.jazzdisco.org/mercury-records/discography-1961/) [2](https://en.wikipedia.org/wiki/Tears_and_Laughter_(Dinah_Washington_album)) |
| Without a Song | Without A Song | Mercury 1961 | 1961-01 | Vocal jazz | `5jhdgREM9T4soSfYSEVXrl` | [1](https://www.jazzdisco.org/mercury-records/discography-1961/) |
| My Ideal | My Ideal | EmArcy MG-36065, 1956 | 1956-04-25 | Vocal jazz | `5yI4U78omN1Cvo9WZfCllQ` | [1](https://www.jazzdisco.org/mercury-records/discography-1956/) [2](https://en.wikipedia.org/wiki/In_the_Land_of_Hi-Fi_(Dinah_Washington_album)) |
| Trouble in Mind | Trouble In Mind | Mercury 5804/8269, 1952 | 1952-01-18 | Rhythm and blues | `0kSt0BMd5lVoreucPed50s` | [1](https://www.jazzdisco.org/mercury-records/discography-1952/) |
| Dream | Dream | Mercury 1961 | 1961-12 | Vocal jazz | `3BbFDd3Se7qdGGg3KXrSbg` | [1](https://www.jazzdisco.org/mercury-records/discography-1961/) |
| Let’s Fall in Love | Let's Fall In Love | Mercury 1961 | 1961-09-13 | Vocal jazz | `4b1OmKH5z61ASIRXaeTVE7` | [1](https://www.jazzdisco.org/mercury-records/discography-1961/) |
| Am I Blue | Am I Blue | Mercury (Tears and Laughter, 1962) | 1961-08-15 | Vocal jazz | `3T5vgxwLFDMDMJSOMFcskK` | [1](https://www.jazzdisco.org/mercury-records/discography-1961/) |
| Am I Blue | Am I Blue | EmArcy MG-36028, 1955 | 1953-06-17 | Vocal jazz | `25YKzSRFvgEJ8jXwXYe8A8` | [1](https://www.jazzdisco.org/mercury-records/discography-1953/) [2](https://en.wikipedia.org/wiki/After_Hours_with_Miss_%22D%22) |
| Manhattan | Manhattan | Mercury MG-20479, 1959 | 1959 | Vocal jazz | `28HXaQiH5DF10ey7yh9Gdu` | [1](https://www.jazzdisco.org/mercury-records/discography-1959/) [2](https://en.wikipedia.org/wiki/What_a_Diff%27rence_a_Day_Makes!) |
| Bye Bye Blues | Bye Bye Blues | EmArcy MG-36028, 1955 | 1954-06-15 | Vocal jazz | `1qAECQ4WGr5jSXUHVZZXXi` | [1](https://www.jazzdisco.org/mercury-records/discography-1954/) [2](https://en.wikipedia.org/wiki/After_Hours_with_Miss_%22D%22) |
| With a Song in My Heart | With A Song In My Heart | Mercury 1961 | 1961-01 | Vocal jazz | `3RBjN2cKKfMEgpsdTKQbxK` | [1](https://www.jazzdisco.org/mercury-records/discography-1961/) |
| Cabin in the Sky | Cabin In The Sky | Mercury 1961 (Dinah Discovered, 1967) | 1961-01 | Vocal jazz | `6ZrYMJ8UIQGC4zSJod6C1i` | [1](https://www.jazzdisco.org/mercury-records/discography-1961/) |
| Christopher Columbus | Christopher Columbus | EmArcy MG-36113, 1957 | 1957-11-20 | Vocal jazz | `0EETb0TVeqPcUYkUfWvrIg` | [1](https://www.jazzdisco.org/mercury-records/discography-1957/) [2](https://en.wikipedia.org/wiki/Dinah_Washington_Sings_Fats_Waller) |
| This Love of Mine | This Love Of Mine | Mercury 1959 | 1959 | Vocal jazz | `72ImQsql5gwdWPmmo9oQUQ` | [1](https://www.jazzdisco.org/mercury-records/discography-1959/) [2](https://en.wikipedia.org/wiki/Unforgettable_(Dinah_Washington_album)) |
| The Song Is Ended | The Song Is Ended (But The Melody Lingers On) | Mercury 1959 | 1959 | Vocal jazz | `0YMHUOYtipI69Gcja5n7es` | [1](https://www.jazzdisco.org/mercury-records/discography-1959/) [2](https://en.wikipedia.org/wiki/Unforgettable_(Dinah_Washington_album)) |
| I’m Thru with Love | I'm Thru With Love | Mercury MG-20479, 1959 | 1959-08 | Vocal jazz | `6j3cb2AHkOUSPi7AsnTiNK` | [1](https://www.jazzdisco.org/mercury-records/discography-1959/) [2](https://en.wikipedia.org/wiki/What_a_Diff%27rence_a_Day_Makes!) |
| Unforgettable | Unforgettable | Mercury MG-20536, 1961 | 1959-08 | Vocal jazz | `7anBVIyitaxEZIlMDJPjfb` | [1](https://www.jazzdisco.org/mercury-records/discography-1959/) [2](https://en.wikipedia.org/wiki/Unforgettable_(Dinah_Washington_album)) |
| You Do Something to Me | You Do Something To Me | Mercury (Tears and Laughter, 1962) | 1961-08-16 | Vocal jazz | `47yFwbzomCIZ3N2SSD3R2T` | [1](https://www.jazzdisco.org/mercury-records/discography-1961/) |
| Trust in Me | Trust In Me | Mercury 1961 | 1961-12 | Vocal jazz | `5azlUiSEuQeRGUGNzH83VN` | [1](https://www.jazzdisco.org/mercury-records/discography-1961/) |
| If I Loved You | If I Loved You | Mercury 8206, 1950 | 1950-02-27 | Rhythm and blues | `6fr0Ht1HOckngjGLGIM3tj` | [1](https://www.jazzdisco.org/mercury-records/discography-1950/) [2](https://en.wikipedia.org/wiki/Music_for_a_First_Love) |
| Don’t Go to Strangers | Don't Go To Strangers | Mercury 1960 | 1960-11-12 | Vocal jazz | `4sO9NTdneliaGF1NoAkM83` | [1](https://www.jazzdisco.org/mercury-records/discography-1960/) |
| I’ll Close My Eyes | I'll Close My Eyes | EmArcy MG-36104, 1957 | 1956-12-06 | Vocal jazz | `74BMrd3RmsZBhvcg4Mf14V` | [1](https://www.jazzdisco.org/mercury-records/discography-1956/) [2](https://en.wikipedia.org/wiki/The_Swingin%27_Miss_%22D%22) |
| I’ve Got My Love to Keep Me Warm | I've Got My Love To Keep Me Warm | Mercury 1961 | 1961-01 | Vocal jazz | `1E68YkX5S4CVUELYo37Yot` | [1](https://www.jazzdisco.org/mercury-records/discography-1961/) |

Left out:

- What Is This Thing Called Love (1954-08-14, Dinah Jams session) (EmArcy MG-36002): Spotify only has the 6:45 take from Dinah! (a different session, January 1955); no Dinah Jams track found
- The Birth of the Blues (1955-11, Dinah!) (EmArcy): Only available as a medley 'Birth Of The Blues / I Don't Hurt Any More' (3:56)
- What Will I Tell My Heart (1956-04-25, In the Land of Hi-Fi) (EmArcy MG-36065): No Spotify result
- Trouble in Mind (1958-01-20, Dinah Sings Bessie Smith) (EmArcy MG-36127): Spotify copies (2:26 Eddie Chamblee, 2:54 Jimmy Cobb's Orchestra) have conflicting lengths/credits, so this session could not be matched; the 1952 Ben Webster version was added instead
- 'Tain't Nobody's Business If I Do (1951-02-27) (Mercury 8231): Only the 1957 Ernie Wilkins remake (3:28) found on Spotify
- I Thought About You (1952-03-24) (Mercury): No clean match; only 1959 remake and a 2:59-3:02 version of unclear date
- Invitation (1961-01/04 and 1961-08-17) (Mercury): Two Spotify takes (2:58, 3:05) and two sessions: cannot tell which is which
- Teach Me Tonight (1961-12-04) (Mercury): Not searched/needed: existing catalog already has the 1954 Teach Me Tonight; 1961 remake left out
- Existing catalog tunes (Love for Sale, After You've Gone, Lover Come Back, Please Send Me Someone to Love, etc.): Already in the catalog; skipped
- Move (Dinah Jams, 1954-08-14) (EmArcy MG-36002): Not searched: instrumental feature on Jam Session, not a vocal
- Newport 1958 live (Lover Come Back to Me, Back Water Blues; 1958-07-06) (EmArcy): Not searched: catalog already has other Washington takes; live Newport versions skipped
- Other sides (Evil Gal Blues, Salty Papa Blues, Long John Blues, Mad About the Boy, Cold Cold Heart, Drinking Again, etc.): not in catalog

## Lou Donaldson

- Notes: Alto saxophonist (Blue Note 1952-75, Argo/Cadet 1963-65). Session dates, personnel and original issues are from the jazzdisco.org Lou Donaldson discography (https://www.jazzdisco.org/lou-donaldson/discography/); MusicBrainz was not consulted (not needed, jazzdisco is session-dated). Only Blue Note and Argo/Cadet leader sessions were searched; later Muse/Milestone/Timeless/Cotillion/Lobster sessions (1976-92) and the 1972-75 Blue Note overdub dates were not searched (token budget), see rejected. Sideman dates (Jimmy Smith, Art Blakey, Milt Jackson, Monk, Gene Ammons) are credited to other leaders and were left out. Spotify matches: single/master takes picked by title and length; where the Gravy Train/Midnight Sun versions of Avalon and Candy overlap on the 2002 Complete box, versions were assigned by length (see notes). About 50 Spotify query lines were used for Lou Donaldson; Spotify was never blocked.
- Added: 43 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Summertime | Summertime | Blue Note BST 84299 (Say It Loud!), 1969 | 1968-11-06 | Soul jazz | `7Cr2f5nRSTZhw1TlQGY9HU` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| Stella by Starlight | Stella By Starlight | Blue Note BLP 4053 (Light-Foot) | 1958-12-14 | Hard bop | `4LVl95fdFKHVD6P6bJSxcj` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| Star Dust | Stardust | Blue Note 7243 5 21436 2 7 (A Man with a Horn), 1999 | 1961-09-25 | Soul jazz | `6qhWirwzqZTSs0jVzTqw6t` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| Star Dust | Stardust - 2006 Digital Remaster | Blue Note (Lush Life, first issued 1980 in Japan as GXF-3068) | 1967-01-20 | Soul jazz | `6f1j7VmzlKEcPwhoUiRNzZ` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| Caravan | Caravan | Blue Note BLP 1545 (Wailing with Lou), 1957 | 1957-01-27 | Hard bop | `07KgmgXtd4yf8LJWaM3hR9` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| Caravan | Caravan | Blue Note BST 84299 (Say It Loud!), 1969 | 1968-11-06 | Soul jazz | `1C09aNTCErtWtKkijIjdo7` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| The Man I Love | The Man I Love | Blue Note BLP 4036 (Sunny Side Up), 1960 | 1960-02-28 | Hard bop | `2e3JGlRu5ibir03MuL6iBS` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| After You’ve Gone | After You've Gone | Blue Note BLP 5055 (Lou Donaldson Sextet, Vol. 2), 1955 | 1954-08-22 | Hard bop | `6Ooc8cvNjahDPr83o9rx3k` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| You Go to My Head | You Go To My Head | Blue Note 1622, BLP 5030, 1953 | 1953-06-09 | Bebop | `7w606OLfF5bLIOvSPUYJGC` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| There Will Never Be Another You | There Will Never Be Another You | Blue Note BLP 1566 (Swing and Soul), 1957 | 1957-06-09 | Hard bop | `0eS5RWNkmkZzNeNhe05tYO` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| There Is No Greater Love | There Is No Greater Love | Blue Note BLP 1545 (Wailing with Lou), 1957 | 1957-01-27 | Hard bop | `3nVZEmGoRp4uId0LRTdcfm` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| Over the Rainbow | Over The Rainbow | Blue Note BST 84337 (Everything I Play Is Funky), 1970 | 1970-01-09 | Soul jazz | `08lUeu1CxXvAoaKkemoEk8` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| The Nearness of You | The Nearness Of You | Blue Note BLP 4025 (The Time Is Right), 1960 | 1959-10-31 | Hard bop | `1VNb6rR2WEAeJxfi65EGOP` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| Polka Dots and Moonbeams | Polka Dots And Moonbeams | Blue Note 45-1831, BLP 4079 | 1961-04-27 | Soul jazz | `7o83lDLcJ9uKnRZ1dBmcxN` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| Just Friends | Just Friends | Blue Note BLP 4012 (LD+3), 1959 | 1959-02-18 | Hard bop | `13aE6Nyb5eW0RwNH82aLam` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| Blue Moon | Blue Moon | Blue Note BLP 4012 (LD+3), 1959 | 1959-02-18 | Hard bop | `5h9ZnV0P00k5I7ryuVvYh9` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| Avalon | Avalon | Blue Note LT-1028 (Midnight Sun), 1980 | 1960-07-22 | Soul jazz | `4JEbbR2rhdrdJnqTSvUSio` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| Avalon | Avalon | Blue Note 45-1832, BLP 4079 | 1961-04-27 | Soul jazz | `674kzmCPec4HIptYbb9cmk` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| Exactly Like You | Exactly Like You | Blue Note LT-1028 (Midnight Sun), 1980 | 1960-07-22 | Soul jazz | `7sZDXc6A8hdHGLVsVUhZpk` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| It Might As Well Be Spring | It Might As Well Be Spring - Rudy Van Gelder Edition | Blue Note (Lush Life, first issued 1980 in Japan as GXF-3068) | 1967-01-20 | Soul jazz | `5z7XRE1cz57ZPnYOhwiwgW` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| Time After Time | Time After Time | Argo 5449, LP-724 (Signifyin'), 1963 | 1963-07-17 | Soul jazz | `0phrUJhwmDKjXrQr2mqYcn` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| Softly As in a Morning Sunrise | Softly As In A Morning Sunrise | Blue Note BLP 4036 (Sunny Side Up), 1960 | 1960-02-05 | Hard bop | `5rSAYvbSZtPl1niPkpr179` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| Days of Wine and Roses | Days Of Wine And Roses | Cadet LP-768 (Rough House Blues), 1965 | 1964-12 | Soul jazz | `6npFTDsz9zpUhiNf4LZCr9` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| Old Folks | Old Folks | Blue Note BLP 1545 (Wailing with Lou), 1957 | 1957-01-27 | Hard bop | `6M55CSNeF4H7y0uEdf2TNH` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| Three Little Words | Three Little Words | Blue Note BLP 4012 (LD+3), 1959 | 1959-02-18 | Hard bop | `2HXaR6uxQACy8G1IOJV5h2` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| My Melancholy Baby | My Melancholy Baby | Blue Note 7243 5 21436 2 7 (A Man with a Horn), 1999 | 1963-06-07 | Soul jazz | `6nqh5mGiX2kqNhbmUIjDy5` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| Cheek to Cheek | Cheek To Cheek | Blue Note 1598, BLP 5021 (Quartet/Quintet/Sextet), 1952 | 1952-06-20 | Bebop | `0shoksPjN2cZXVhTwhYOjK` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| Love Walked In | Love Walked In - Remastered 2003/Rudy Van Gelder Edition | Blue Note BLP 4108 (The Natural Soul), 1963 | 1962-05-09 | Soul jazz | `3Weu74m0z3nQQu6R9sVTvS` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| Tangerine | Tangerine | Blue Note BLP 4025 (The Time Is Right), 1960 | 1959-10-31 | Hard bop | `27pApEHhWWQ6fQO6mLLzLU` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| Confirmation | Confirmation | Blue Note BLP 4012 (LD+3), 1959 | 1959-02-18 | Hard bop | `02td81dodTa3CwtZoogVWE` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| That’s All | That's All - Remastered 2003/Rudy Van Gelder Edition | Blue Note BLP 4108 (The Natural Soul), 1963 | 1962-05-09 | Soul jazz | `4aigYshP6uUGYN0dCaBCg3` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| It’s You or No One | It's You Or No One | Blue Note BLP 4036 (Sunny Side Up), 1960 | 1960-02-28 | Hard bop | `6ufo6xv2j10ydnYfvMMHzb` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| The Good Life | The Good Life - 2006 Digital Remaster | Blue Note (Lush Life, first issued 1980 in Japan as GXF-3068) | 1967-01-20 | Soul jazz | `0GpwbGMZS6TIQsIgTW2aer` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| Move | Move | Blue Note BLP 1593 (Blues Walk), 1958 | 1958-07-28 | Hard bop | `2wo3fkK3ZtUZrm9MvElyhv` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| Don’t Take Your Love from Me | Don't Take Your Love From Me | Blue Note BLP 4012 (LD+3), 1959 | 1959-02-18 | Hard bop | `3RIQjMP14FCPdj3EHj1Qj6` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| Cherry | Cherry | Blue Note BLP 4125 (Good Gracious!), 1964 | 1963-01-24 | Soul jazz | `656R4sTmP1lGPHHixTLbvv` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| Prisoner of Love | Prisoner Of Love | Blue Note 7243 5 21436 2 7 (A Man with a Horn), 1999 | 1961-09-25 | Soul jazz | `6XJ4nRruTQXEcECvIlS84J` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| Candy | Candy | Blue Note LT-1028 (Midnight Sun), 1980 | 1960-07-22 | Soul jazz | `5Rwn6kCkFOFIXsgjFGPnef` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| Candy | Candy | Blue Note BLP 4079 | 1961-04-27 | Soul jazz | `1DfoSo2DQDsgCA2k0l2DLB` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| Be My Love | Be My Love | Blue Note BLP 4025 (The Time Is Right), 1960 | 1959-10-31 | Hard bop | `0sO7eFJdU4kP8iVBB5BF1j` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| Green Eyes (Aquellos Ojos Verdes) | Green Eyes | Blue Note BLP 4053 (Light-Foot), 1959/1961 | 1958-12-14 | Hard bop | `56z6nKTleua5OBs5dO76aV` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| The Things We Did Last Summer | The Things We Did Last Summer | Blue Note 1599, BLP 5021 | 1952-06-20 | Bebop | `7fG8bXqzkNpArICyyNjxMx` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| The Glory of Love | Glory of Love | Blue Note BLP 4079 (Gravy Train), 1962 | 1961-04-27 | Soul jazz | `75arcB1pvK8QQ2pFljIlA4` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |

Left out:

- But Not for Me (Blue Note BLP 4025 (1959-11-28)): no Spotify match (only other artists)
- Day Dreams (Blue Note 45-1806, BLP 4053 (1958-12-14)): not searched: title 'Day Dreams' is likely Lou's own tune, not the Ellington/Strayhorn Day Dream
- Poinciana (Argo LP-747 (1964-06-19)): only a 1979 'Poinciana' album on Spotify, can't confirm it is the 1964 take
- There Is No Greater Love (1964) (Argo LP-747 (1964-06-19)): no Cole Slaw track on Spotify; hits are the 1957 recording (already added)
- Skylark (Argo LP-747 / Cadet 2CA 60007 (1964-06-19)): no Spotify match
- Midnight Sun (1965) (Argo LP-759 (1965-06-03)): only the existing 1960 Midnight Sun (67gV3k9EfTuzjGYUaBrJPj) found; duplicate of existing
- Stella by Starlight (1957-01-27) (unissued / Mosaic MD6-215): unissued take, skipped
- Time on My Hands, It's Only a Paper Moon, People Will Say We're In Love (1961), The Man I Love (1960-02-05) (rejected takes): rejected/unissued takes
- Cheek to Cheek, Don't Get Around Much Anymore, Stella by Starlight etc. alternate takes (-): alternate takes, skipped
- Sideman dates: Milt Jackson 1952 (Bags' Groove, Don't Get Around Much Anymore), Art Blakey 1954, Jimmy Smith 1957-63, Horace Silver/Jazz Messengers 1953, Gene Ammons 1955 (-): credited to other leaders (already in catalog under them or out of scope)
- Not searched (token budget): Argo/Cadet 1964-65 (Secret Love, Frenesi, Laura, Bye Bye Blackbird 'Chicago?, 1964' undated; 1965-06-03 Cherry/Best Things/Stella/Just Friends/Over the Rainbow; 1965-08-06/07 live Buffalo: Summertime, Hello Dolly, Tangerine, Day by Day, Best Things); Blue Note 1970-11-07 Cadillac Club live (Laura, Masquerade, Bye Bye Blackbird); 1971-07-16 When You're Smiling; 1972-12 (Time After Time, You've Changed, What Are You Doing the Rest of Your Life, Autumn in New York, Stella); 1973-04 Good Morning Heartache; 1975 Make Someone Happy/Don't Take Your Love From Me/We'll Be Together Again/Misty; 1976 Cotillion (Night and Day, Temptation, Love for Sale); 1980 Tokyo, 1981-92 Muse/Timeless/Milestone dates (-): not searched: lean research budget (dated candidates listed for a later pass)
- Other repertoire (Blues Walk, Hog Maw, Funky Mama, Alligator Boogaloo, ...) (-): not in catalog

## Lou Donaldson (follow-up pass)

- Notes: Follow-up to lou-donaldson.json, covering Argo/Cadet 1964-65, Cadillac Club 1970, Blue Note 1972-73 and Timeless/Milestone 1981-92. Dates and personnel from jazzdisco.org's Lou Donaldson discography (fetched earlier in work-donaldson-quebec/ld.txt). Existing catalog entries checked first with existing-for.mts; none re-added. Where a Spotify album was a differently titled reissue (Timeless 'Forgotten Man' 1981 Milan session) it is noted. Only exact-session matches by album/track length were added; the Muse 1981/1982 albums, Cotillion 1976 and Tokyo 1980 were not found or not in scope.
- Added: 27 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Summertime | Summertime - Live At Bon Ton Club, Buffalo/1965 | Cadet LPS-842, 1970 | 1965-08 | Soul jazz | `578yQ1aCYLiP0LcygRtNZ0` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| Summertime | Summertime - Live | Timeless SJP 202, 1986 | 1984-01 | Hard bop | `0MjGRobFILE4v7Ej6WKRn2` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| Stella by Starlight | Stella By Starlight | Blue Note BN-LA024-F, 1973 | 1972-12-11 | Soul jazz | `7MTKx64gIP3kIXakJCKcaB` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| Stella by Starlight | Stella By Starlight - Live | Timeless SJP 202, 1986 | 1984-01 | Hard bop | `6DBhvg7A7X71k73Dg6DC9m` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| Laura | Laura | Argo LP-734, 1964 | 1964 | Soul jazz | `3rwy6VeN1iJ0uwVAzZxe4A` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| Laura | Laura - Live At The Cadillac Club/1970 | Blue Note B1-31876, 1995 | 1970-11-07 | Soul jazz | `3zG1mx2AWScY0u7tHP08fq` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| Don’t Blame Me | Don't Blame Me | Timeless SJP 153, 1982 | 1981-07-02 | Hard bop | `2alJMR3iV5cRj4MZro6X9S` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| Pennies from Heaven | Pennies From Heaven | Milestone MCD-9198-2, 1992 | 1992-04 | Soul jazz | `5e9NwqrGdj586upwCHmhPt` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| Star Eyes | Star Eyes - Live | Timeless SJP 202, 1986 | 1984-01 | Hard bop | `7lKEh7hBvXbGtwrj5lOhPa` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| Exactly Like You | Exactly Like You | Timeless SJP 153, 1982 | 1981-07-02 | Hard bop | `1LfzIVEV5Qp98K3g5n9pdu` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| Autumn in New York | Autumn In New York | Blue Note BN-LA024-F, 1973 | 1972-12-08 | Soul jazz | `0ucS8YIztdxrjRQMc6rjZG` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| Bye Bye Blackbird | Bye Bye Blackbird | Argo LP-734, 1964 | 1964 | Soul jazz | `4ghj7frjFmKRQFvv5qAEfz` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| Time After Time | Time After Time | Blue Note BN-LA024-F, 1973 | 1972-12-08 | Soul jazz | `0eYPZ4J8o2JCe90sOeXiSA` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| My Melancholy Baby | Melancholy Baby | Timeless SJP 153, 1982 | 1981-07-02 | Hard bop | `3i0JTYeWUfzMorGm4HomiO` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| Groovin’ High | Groovin' High - Live | Timeless SJP 202, 1986 | 1984-01 | Hard bop | `6Tkn8BBmQY7hsvG1zCcWQD` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| Confirmation | Confirmation | Timeless SJP 153, 1982 | 1981-07-02 | Hard bop | `1ZbaMW8BuLaLt8Bbce3hVi` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| Secret Love | Secret Love | Argo LP-734, 1964 | 1964 | Soul jazz | `7t7haF2d2cLuEYa0CbEDKx` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| Good Morning Heartache | Good Morning Heartache | Blue Note BN-XW381-W / BN-LA109-F, 1973 | 1973-04-18 | Soul jazz | `6ZvnOw7EHLOXzdvfaFUmsE` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| St. Thomas | St. Thomas - Live | Timeless SJP 202, 1986 | 1984-01 | Hard bop | `2FZHXxgKKdNK7SgXICqay2` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| You’ve Changed | You've Changed | Blue Note BN-LA024-F, 1973 | 1972-12-08 | Soul jazz | `3VTkBFSM7IdaZ6RrnPuLVG` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| The Masquerade Is Over | The Masquerade Is Over - Live At The Cadillac Club/1970 | Blue Note B1-31876, 1995 | 1970-11-07 | Soul jazz | `3n9bRbCM1uTrHZdGVdQLyX` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| Frenesi | Frenesi | Argo LP-734, 1964 | 1964 | Soul jazz | `07NSwBGsKeWKeWZknHPc8n` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| Cherry | Cherry | Milestone MCD-9198-2, 1992 | 1992-04 | Soul jazz | `0803V6R8IjBNJzDUTHbxBH` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| What Are You Doing the Rest of Your Life | What Are You Doing The Rest Of Your Life? | Blue Note BN-LA024-F, 1973 | 1972-12-08 | Soul jazz | `6shRGjfi3lraXr7cpzBkmf` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| Hello Dolly | Hello, Dolly! | Cadet LP-789, 1967 | 1966-08-30 | Soul jazz | `4IuJ5TaCuVRpxyJm208HqP` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| The Best Things in Life Are Free | The Best Things In Life Are Free - Live At Bon Ton Club, Buffalo/1965 | Cadet LPS-842, 1970 | 1965-08 | Soul jazz | `3O0p14iIoFA5wA0qLQceBp` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |
| Red Top | Red Top | Milestone MCD-9198-2, 1992 | 1992-04 | Soul jazz | `0C4PrK7rVvjiZIwjUawGoP` | [1](https://www.jazzdisco.org/lou-donaldson/discography/) |

Left out:

- Skylark (Argo LP-747 Cole Slaw, 1964-06-19) (Argo LP-747): no Spotify match (searched twice)
- Poinciana (Cole Slaw, 1964-06-19) (Argo LP-747): only on a 1979 'Poinciana' compilation (5:29); unclear it is the 1964 take, rejected as uncertain
- There Is No Greater Love (1964-06-19) (Argo LP-747): Spotify only has the 1957 Blue Note version (already in catalog)
- People Will Say We're In Love (1964-06-19) (Argo LP-747): unissued-dash track; Spotify only has 1962 Natural Soul version (already in catalog)
- Days of Wine and Roses (1964-12) (Cadet LP-768): duplicate of existing days-of-wine-and-roses--lou-donaldson-1964
- Midnight Sun (1965-06-03 Musty Rusty) (Argo LP-759): Spotify only has the 1960 Blue Note take (already in catalog)
- Tangerine (1966-08-30) (Cadet LPS-815): Spotify only has the 1959/60 Blue Note take
- Day By Day (1966-08-30) (Cadet LPS-815): only on 1979 'Poinciana' compilation at 7:20; can't confirm same take
- Bye Bye Blackbird / This Is Happiness (Cadillac Club 1970-11-07) (Blue Note): unissued/rejected takes, not on Spotify
- Make Someone Happy, Don't Take Your Love From Me, We'll Be Together Again, Misty (1975-02-04/05) (Blue Note (rejected session)): unissued, not searched
- Time After Time / You've Changed etc. 1973 Orchestra other titles (Blue Note): not in catalog
- Night and Day, Love for Sale (Cotillion 1976) (Cotillion SD 9905/9915): outside the requested labels; not searched
- Moonlight in Vermont, Street of Dreams, Stella, Best Things, Misty, Fine and Dandy, I Got It Bad, Lover Man (Tokyo 1980-02-05/06 with Red Garland) (FullHouse/Lobster (J)): Japanese imports, outside requested labels; not searched
- Mambo Inn, If I Should Lose You, Don't Take Your Love From Me (Muse MR 5247, 1981-01-07) (Sweet Poppa Lou): no Spotify match (Mambo Inn / If I Should Lose You searched twice; Don't Take Your Love only 1959 version)
- Be My Love, Now's the Time, Exactly Like You, Confirmation (Paris 1982, Muse MR 5292) (Back Street): no Spotify match for the Muse album; Spotify only has other sessions
- Harlem Nocturne (Milestone 1990-12) (Play the Right Thing): no Spotify match
- The Masquerade Is Over (Milestone 1990-12) (Play the Right Thing): no Spotify match for the 1990 album (only 1958 and 1970 live takes)
- Other 1964-92 repertoire (Possum Head, Cole Slaw, Ha' Mercy, Pot Belly, Caterpillar, Sanford and Son, etc.) (various): not in catalog

## Ike Quebec

- Notes: Tenor saxophonist (Blue Note 1944-46 swing sides; 1959-62 soul-jazz/ballad albums). Dates, personnel from jazzdisco's Blue Note session discographies (1939-44, 1945-50, 1959-60, 1961-62 pages, https://www.jazzdisco.org/blue-note-records/). No Ike Quebec leader page exists on jazzdisco, so the Blue Note label pages were used. Only leader/co-leader dates (and the Grant Green/Ike Quebec session credited to Green) were taken; his sideman dates under Duke Pearson, Sonny Clark, Dodo Greene, Three Sounds credits were left out. Existing catalog entry That Old Magic is dated 1961-12-23 as Ike Quebec Quartet but jazzdisco puts That Old Magic/It's All Right With Me/Blue and Sentimental on 1961-12-16 (existing entries say 1961-12); not touched.
- Added: 32 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Lover Man (Oh, Where Can You Be?) | Lover Man | Blue Note (It Might as Well Be Spring), 1964 | 1961-12-09 | Soul jazz | `6R3HqYYESA3i236nLXLx4D` | [1](https://www.jazzdisco.org/blue-note-records/discography-1961-1962/) |
| Willow Weep for Me | Willow Weep For Me | Blue Note (It Might as Well Be Spring), 1964 | 1961-12-09 | Soul jazz | `2Ls8zqVOLVTklYojxTdyEC` | [1](https://www.jazzdisco.org/blue-note-records/discography-1961-1962/) |
| The Man I Love | The Man I Love - Remastered 2004/Rudy Van Gelder Edition | Blue Note (Heavy Soul), 1962 | 1961-11-26 | Soul jazz | `2GxE7Umsf0K0p1CgagvNKj` | [1](https://www.jazzdisco.org/blue-note-records/discography-1961-1962/) |
| Indiana (Back Home Again in Indiana) | Indiana | Blue Note 78 (BN987-2), 1944 | 1944-07-18 | Swing | `224YNtwV2plaTNyAmBoPE4` | [1](https://www.jazzdisco.org/blue-note-records/discography-1939-1944/) |
| There Is No Greater Love | There Is No Greater Love - Remastered 2025 | Blue Note, unissued until the 1980s (Complete Blue Note 45 Sessions) | 1962-02-13 | Soul jazz | `65fqwKHXhEjIytoZsslDr9` | [1](https://www.jazzdisco.org/blue-note-records/discography-1961-1962/) |
| But Not for Me | But Not For Me - Remastered 2025 | Blue Note 45-1840, LT-1052 (All of Me); others unissued until the 1980s | 1962-02-05 | Soul jazz | `78ibDExcXmYK8dFvn1sPGc` | [1](https://www.jazzdisco.org/blue-note-records/discography-1961-1962/) |
| All of Me | All Of Me - Remastered 2025 | Blue Note 45-1840, LT-1052 (All of Me); others unissued until the 1980s | 1962-02-05 | Soul jazz | `5q2uLa5oYmd3XSnmFfTX4Y` | [1](https://www.jazzdisco.org/blue-note-records/discography-1961-1962/) |
| Someone to Watch Over Me | Someone To Watch Over Me | Blue Note 78 (BN294-1), 1946 | 1946-09-23 | Swing | `6xigpwFaQCsZNYQbKD4DP8` | [1](https://www.jazzdisco.org/blue-note-records/discography-1945-1950/) |
| Easy Living | Easy Living | Blue Note, issued 1987 (Easy Living) | 1962-01-20 | Hard bop | `5Pk4q6FNHlO3LL5986PSmO` | [1](https://www.jazzdisco.org/blue-note-records/discography-1961-1962/) |
| I Surrender Dear | I Surrender Dear | Blue Note 78 (BN247), 1945 | 1945-07-17 | Swing | `19oNaAviZxo54kV6IwV5Km` | [1](https://www.jazzdisco.org/blue-note-records/discography-1945-1950/) |
| Everything Happens to Me | Everything Happens To Me - Long Version / Remastered 2025 | Blue Note, unissued until 1980s (Complete Blue Note 45 Sessions / Ballads) | 1960-09-25 | Soul jazz | `5HbwzMvhz6bvg08UeRVaby` | [1](https://www.jazzdisco.org/blue-note-records/discography-1959-1960/) |
| For All We Know | For All We Know - Remastered 2025 | Blue Note, unissued until 1980s (Complete Blue Note 45 Sessions / Ballads) | 1960-09-25 | Soul jazz | `7mGYNxKZXkWLb6OPpzjmka` | [1](https://www.jazzdisco.org/blue-note-records/discography-1959-1960/) |
| Sweet and Lovely (1931; Charles N. Daniels | Sweet And Lovely - Remastered 2025 | Blue Note, unissued until the 1980s (Complete Blue Note 45 Sessions) | 1959-07-01 | Soul jazz | `7kGLFPebp1H2cQlKtae0hU` | [1](https://www.jazzdisco.org/blue-note-records/discography-1959-1960/) |
| If I Could Be with You (One Hour Tonight) | If I Could Be With You (One Hour Tonight) - Remastered 2025 | Blue Note, unissued until 1980s (Complete Blue Note 45 Sessions / Ballads) | 1960-09-25 | Soul jazz | `0RUW54JwZo9SJbdWruR3cT` | [1](https://www.jazzdisco.org/blue-note-records/discography-1959-1960/) |
| Imagination | Imagination - Remastered 2025 | Blue Note, unissued until the 1980s (Complete Blue Note 45 Sessions) | 1962-02-13 | Soul jazz | `5KJovox0kwLODXBY59TmXJ` | [1](https://www.jazzdisco.org/blue-note-records/discography-1961-1962/) |
| If I Should Lose You | If I Should Lose You | Blue Note (Grant Green: Born to Be Blue), issued 1985 | 1962-03-01 | Soul jazz | `2uZHbzmUWUSLkkjASaoAQP` | [1](https://www.jazzdisco.org/blue-note-records/discography-1961-1962/) |
| I’ve Got the World on a String | I've Got The World On A String - Remastered 2025 | Blue Note, unissued until 1980s (Complete Blue Note 45 Sessions / Ballads) | 1960-09-25 | Soul jazz | `4aegBiH5M7LPaqyLz8wJYg` | [1](https://www.jazzdisco.org/blue-note-records/discography-1959-1960/) |
| She’s Funny That Way (1928; Charles N. Daniels | She's Funny That Way | Blue Note 78 (BN986), 1944 | 1944-07-18 | Swing | `1fjB2qGM0iRkdwi8yQh1B5` | [1](https://www.jazzdisco.org/blue-note-records/discography-1939-1944/) |
| How Long Has This Been Going On? | How Long Has This Been Going On - Remastered 2025 | Blue Note, unissued until the 1980s (Complete Blue Note 45 Sessions) | 1962-02-13 | Soul jazz | `3uJxFHWqE0VEktnw6OY9qa` | [1](https://www.jazzdisco.org/blue-note-records/discography-1961-1962/) |
| What Is There to Say | What Is There To Say? - Remastered 2025 | Blue Note, unissued until the 1980s (Complete Blue Note 45 Sessions) | 1962-02-13 | Soul jazz | `2jzscbg2QZZtkMQY87f7FQ` | [1](https://www.jazzdisco.org/blue-note-records/discography-1961-1962/) |
| Ill Wind | Ill Wind - Remastered 2025 | Blue Note, unissued until 1980s (Complete Blue Note 45 Sessions / Ballads) | 1960-09-25 | Soul jazz | `3JYF1q7OWBJObRvhp2iOrB` | [1](https://www.jazzdisco.org/blue-note-records/discography-1959-1960/) |
| Ol’ Man River | Ol' Man River | Blue Note (It Might as Well Be Spring), 1964 | 1961-12-09 | Soul jazz | `3JCmCB00cc5xiYUZlDByXD` | [1](https://www.jazzdisco.org/blue-note-records/discography-1961-1962/) |
| Someday My Prince Will Come | Someday My Prince Will Come | Blue Note (Grant Green: Born to Be Blue), issued 1985 | 1962-03-01 | Soul jazz | `6nIUWRg6Tz2U6TlSKnLcAd` | [1](https://www.jazzdisco.org/blue-note-records/discography-1961-1962/) |
| Topsy | Topsy | Blue Note 78 (BN248-1), 1945 | 1945-07-17 | Swing | `5OaJcMk9luPb390MHcafCS` | [1](https://www.jazzdisco.org/blue-note-records/discography-1945-1950/) |
| The Masquerade Is Over | The Masquerade Is Over | Blue Note 78 (BN292-4), 1946 | 1946-09-23 | Swing | `7HdrdFXHKiQql1WQNQc5ju` | [1](https://www.jazzdisco.org/blue-note-records/discography-1945-1950/) |
| See See Rider | See See Rider | Blue Note, issued 1987 (Easy Living) | 1962-01-20 | Hard bop | `4BOr3UtZfADJe3J48lTJxh` | [1](https://www.jazzdisco.org/blue-note-records/discography-1961-1962/) |
| I’ve Got a Crush on You | I've Got A Crush On You | Blue Note, issued 1987 (Easy Living) | 1962-01-20 | Hard bop | `6jNGuQxRveSK2opupY0FOh` | [1](https://www.jazzdisco.org/blue-note-records/discography-1961-1962/) |
| With a Song in My Heart | With A Song In My Heart - Remastered 2025 | Blue Note, unissued until the 1980s (Complete Blue Note 45 Sessions) | 1962-02-13 | Soul jazz | `7mEoLA0v2MPPBRomSmJVXD` | [1](https://www.jazzdisco.org/blue-note-records/discography-1961-1962/) |
| All the Way | All The Way - Remastered 2025 | Blue Note 45-1840, LT-1052 (All of Me); others unissued until the 1980s | 1962-02-05 | Soul jazz | `03blUCOTcr2RkVXqnZ4LVW` | [1](https://www.jazzdisco.org/blue-note-records/discography-1961-1962/) |
| Nancy (with the Laughing Face) | Nancy (With The Laughing Face) | Blue Note, issued 1987 (Easy Living) | 1962-01-20 | Hard bop | `2NERLlxDW85rXi6VvuH3MG` | [1](https://www.jazzdisco.org/blue-note-records/discography-1961-1962/) |
| Blue Turning Grey Over You | Blue Turning Grey Over You - Take 1 | Blue Note 78 (BN233), 1945 | 1945-04-10 | Swing | `2KMbE6PP9XgkPmbFmTUlfb` | [1](https://www.jazzdisco.org/blue-note-records/discography-1945-1950/) |
| Sweethearts on Parade | Sweethearts On Parade | Blue Note 78 (BN236-3), 1945 | 1945-04-10 | Swing | `6Gw7DFZV5HFL42OqA5voQX` | [1](https://www.jazzdisco.org/blue-note-records/discography-1945-1950/) |

Left out:

- I've Found a New Baby (Blue Note 78 (1945-07-17)): no Spotify match for the Ike Quebec Swing Seven take
- Cry Me a River (Blue Note (1959-07-20)): no Spotify match
- What a Difference a Day Made (Blue Note (1960-09-25)): no Spotify match (only other artists)
- Sonny Boy (Blue Note (1962-06-01; 1962-05-25 listing)): no Spotify match; also date listed twice by jazzdisco
- Born to Be Blue (Grant Green, 1962-03-01) (Blue Note, 1985): duplicate of existing born-to-be-blue--grant-green-1962 (same Spotify track)
- Back in Your Own Backyard (Blue Note (Grant Green, 1962-03-01)): no Spotify match
- Gone with the Wind, Be My Love (1962-02-13) (-): rejected takes
- Moon River, On Green Dolphin Street, What Is This Thing Called Love (Grant Green Quartet + Ike Quebec, 1961-12-23) (-): Ike plays only on Count Every Star; Green sideman date
- For All We Know, I'll Remember April, I See Your Face Before Me, Midnight Sun (Duke Pearson, 1960-06-26) (-): Ike is a sideman on Duke Pearson's date, credited to Pearson; not added
- Deep in a Dream, If I Had You, It Might as Well Be Spring, Nature Boy, That Old Black Magic, It's All Right With Me, Blue and Sentimental, I Want a Little Girl, Don't Take Your Love From Me, My One and Only Love (-): duplicate of existing catalog recordings
- Other tunes (Tiny's Exercise, Blue Harlem, Hard Tack, Facin' the Face, Heavy Soul, Zonky, Loie, Favela, Blue Samba, ...) (-): not in catalog

## Hadda Brooks

- MusicBrainz: https://musicbrainz.org/artist/b8fd488f-9c16-4ad9-93bd-d0228263c260
- Notes: Los Angeles pianist-singer (Modern Records 1945-49, London, OKeh 1952-54, Crown 1956-57, 1990s comeback). Searched MusicBrainz track lists, Ace Records notes, vocalgroupharmony Modern history, SecondHandSongs summary; no source I could read gives per-track session dates for her standards (only 'Modern Recordings 1946-47' ranges). Only The Best Things in Life Are Free has a corroborated year (Modern 158A, 1947; take 1 appears on a 'Late December 1947 Modern Sessions' comp). Boogie originals (Swingin' the Boogie, Jump Back Honey, That's My Desire etc.) not in catalog.
- Added: 1 recording

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| The Best Things in Life Are Free | The Best Things in Life Are Free | Modern 158A, 1947 | 1947 (release) | Vocal jazz | `0aRgjkLelZyOyQyBu3PSMR` | [1](https://acerecords.co.uk/thats-where-i-came-in-the-modern-recordings-1946-47) [2](https://www.vocalgroupharmony.com/7ROWNEW/ModernRecordsPartOne.htm) |

Left out:

- Why Was I Born; Always; Can't We Be Friends; I Can't Get Started; After You've Gone; I'll Get By; Please Be Kind (Am I Blue) (Modern, on Ace 'That's Where I Came In' 1946-47): only a 1946-47 range, no session or release date; not searched
- The Thrill Is Gone (Femme Fatale / Out of the Blue comp): conflicting dates (SecondHandSongs 1957 vs 1945-53 comp); not added
- Moonglow; Stardust; Basin Street Blues; Humoresque Boogie; St. Louis Blues Boogie; Sleepy Time Gal (Queen of the Boogie and More (2014)): undated; boogie arrangements/title variants unclear; Moonglow Spotify found (2:38) but undated
- Misty, Stairway to the Stars, Them There Eyes, But Not for Me, A Foggy Day, Ol' Man River, My Romance, My Ideal, Dream, Don't Take Your Love From Me (1990s-2000s albums (Virgin/Anytime Anyplace Anywhere 1994, I've Got News for You 1999, Time Was When 1996)): undated late-career or reissue sessions; not searched

## Big Maybelle

- MusicBrainz: https://musicbrainz.org/artist/55a434d9-d3d3-462f-9aa9-749938dcf172
- Notes: Mabel Louise Smith, R&B shouter/ballad singer (OKeh 1952-55, Savoy 1955-59, Brunswick, Rojac). Dates and personnel from jazzdisco.org Big Maybelle session index (Savoy sessions), cross-checked with MusicBrainz track lists. Savoy sessions with Ernie Wilkins (1957) are standards in a jazz-orchestra setting, classed Vocal jazz; others Rhythm and blues. Gaps: OKeh, Brunswick, Rojac and Newport sides lack session dates in sources I read. Other repertoire (Gabbin' Blues, Candy sibling sides, Ring Dang Dilly, 96 Tears etc.): not in catalog.
- Added: 12 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| I Got It Bad (and That Ain’t Good) | I Got It Bad and That Ain't Good | Savoy 1583, 1960 | 1959-08-13 | Rhythm and blues | `4S59FjBPM0RHJUUMc6GDJu` | [1](https://www.jazzdisco.org/big-maybelle/discography/) |
| All of Me | All of Me | Savoy 1512 (I Don't Want To Cry / All Of Me), 1957 | 1957-01-28 | Vocal jazz | `407dmNjX7bR1vkq2yI8R7c` | [1](https://www.jazzdisco.org/big-maybelle/discography/) |
| Mean to Me | Mean To Me | Savoy 1500 (Mean To Me / Tell Me Who), 1956 | 1956-07-20 | Rhythm and blues | `31Vqq8KJXriZC8V1J1nnRk` | [1](https://www.jazzdisco.org/big-maybelle/discography/) |
| If I Could Be with You (One Hour Tonight) | If I Could Be With You | Savoy MG-14005, 1957 | 1957-01-07 | Vocal jazz | `25VUSgd5ap1TWrtFO7lknG` | [1](https://www.jazzdisco.org/big-maybelle/discography/) |
| Baby Won’t You Please Come Home | Baby Won't You Please Come Home | Savoy 1558, 1959 | 1957-01-28 | Vocal jazz | `6fCNM4QPONBB8D1NM55HAU` | [1](https://www.jazzdisco.org/big-maybelle/discography/) |
| Until the Real Thing Comes Along | Until the Real Thing Comes Along | Savoy 1583, 1960 | 1959-08-13 | Rhythm and blues | `222lFjpmKlRpjWb8OxSRZT` | [1](https://www.jazzdisco.org/big-maybelle/discography/) |
| White Christmas | White Christmas | Savoy 1541, 1958 | 1957-04-13 | Rhythm and blues | `0mplFflYKsB7NeyfvXa5Qf` | [1](https://www.jazzdisco.org/big-maybelle/discography/) |
| Some of These Days | Some of These Days | Savoy 1576 (I Understand / Some Of These Days), 1959 | 1959-08-13 | Rhythm and blues | `0Lk6F5dpX69kEeblx65jUW` | [1](https://www.jazzdisco.org/big-maybelle/discography/) |
| I Ain’t Got Nobody (and Nobody Cares for Me) | I Ain't Got Nobody | Savoy 1595 (I Ain't Got Nobody / Going Home Baby), 1961 | 1959-03-16 | Rhythm and blues | `3JhKc7o27dKE0pa9icXLB6` | [1](https://www.jazzdisco.org/big-maybelle/discography/) |
| Silent Night, Holy Night | Silent Night | Savoy 1541 (Silent Night / White Christmas), 1958 | 1957-04-13 | Rhythm and blues | `4yT2GeuIBxO9bRLkMe94OX` | [1](https://www.jazzdisco.org/big-maybelle/discography/) |
| Say It Isn’t So | Say It Isn't So | Savoy 1558 (Baby Won't You Please Come Home / Say It Isn't So), 1959 | 1957-01-28 | Vocal jazz | `6Ul58xIP8DLl57Bd08jAP2` | [1](https://www.jazzdisco.org/big-maybelle/discography/) |
| Jim | Jim | Savoy 1519 (Jim / Rock House), 1957 | 1957-01-07 | Vocal jazz | `466Ta578fISkPkbrmCNBNv` | [1](https://www.jazzdisco.org/big-maybelle/discography/) |

Left out:

- Candy (Savoy 1195, 1956-05-14): duplicate of existing candy--big-maybelle-1956
- I Cried for You / In the Still of the Night / That's All (The Soul of Big Maybelle, Brunswick 1965): no session date found; not searched
- Why Was I Born, The Masquerade Is Over, Careless Love, Gloomy Sunday, See See Rider, What a Difference a Day Makes (Rojac/Paramount, The Last of Big Maybelle 1973): no session date found (jazzdisco gives only 'originally released 1973'; 1960s Rojac era); not searched
- I Can't Give You Anything but Love, How Deep Is the Ocean, I'll Close My Eyes, Why Was I Born (Brunswick What More Can a Woman Do?, 1962; Half Heaven Half Heartache): no session dates found; not searched
- You'll Never Know (OKeh 1952-55): no session date found; not searched
- Cherry (live, Newport 1958); Blues in My Heart, Sugar, St. Louis/Beale Street/Memphis Blues (Candy! compilation): no reliable dates; Candy! compilation tracks unsourced; not searched
- Mean To Me etc. alternate Spotify versions: duplicates of chosen tracks

## Cootie Williams

- MusicBrainz: https://musicbrainz.org/artist/754ed78e-d5c5-4a5f-846d-224ffa1c263c
- Notes: Trumpeter (Ellington 1929-40, Goodman 1940-41, own bands 1941-48 plus later R&B-leaning combos). Discography from the Classics chronological CDs (MusicBrainz tracklists), the Wikipedia page for Classics 827 (session dates/personnel), Phil Schaap's 1940s essay, and Spotify's 'Complete Jazz Series' tracks, which carry session dates in the track names. Session-date caveats: the Jan 4 vs Jan 6 1944 split on Wikipedia is ambiguous for the sextet sides (used Jan 6, consistent with Spotify labels); I'm Beginning to See the Light is month only; I Can't Get Started year only. Everything but You 1945-07-19 location left blank. DAHR was not reachable (403). Cootie's 1950s-60s albums (Cootie Williams in Hi-Fi etc.) and 1937-40 Rug Cutters sides were not researched beyond what is already in the catalog; Ellington-sideman work skipped. Genres: all Swing: even the 1947 Mercury sides read as swing/small-band jazz, and no Jump blues/R&B-flavoured catalog tune turned up (R&B-leaning sides like 'Floogie Boo', 'Somebody's Gotta Go' are not catalog tunes).
- Added: 11 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| I Can’t Get Started (with You) | I Can't Get Started (1947) | Mercury | 1947 | Swing | `6UGXEOv5JsacGkCOWeF0hN` | [1](https://philschaapjazz.com/essays/1940s-recordings-of-the-cootie-williams-orchestra) |
| Honeysuckle Rose | Honeysuckle Rose (01-06-44) | Hit, 1944 | 1944-01-06 | Swing | `5V1BZ069PtCRiGLKojYzEN` | [1](https://en.wikipedia.org/wiki/Cootie_Williams_and_His_Orchestra_1941%E2%80%931944) [2](https://philschaapjazz.com/essays/1940s-recordings-of-the-cootie-williams-orchestra) |
| Ain’t Misbehavin’ | Ain't Misbehavin' (05-07-41) | OKeh, 1941 | 1941-05-07 | Swing | `1BVowc4l7IQXWw4r8aQQIB` | [1](https://en.wikipedia.org/wiki/Cootie_Williams_and_His_Orchestra_1941%E2%80%931944) |
| Sweet Lorraine | Sweet Lorraine (01-06-44) | Hit, 1944 | 1944-01-06 | Swing | `6TowG1SNmPOSyjV0c58yA3` | [1](https://en.wikipedia.org/wiki/Cootie_Williams_and_His_Orchestra_1941%E2%80%931944) [2](https://philschaapjazz.com/essays/1940s-recordings-of-the-cootie-williams-orchestra) |
| Things Ain’t What They Used to Be | Things Ain't What They Used To Be (01-06-44) | Hit, 1944 | 1944-01-06 | Swing | `2ZvKFqLdnteaPdBmv896Rb` | [1](https://en.wikipedia.org/wiki/Cootie_Williams_and_His_Orchestra_1941%E2%80%931944) [2](https://philschaapjazz.com/essays/1940s-recordings-of-the-cootie-williams-orchestra) |
| My Old Flame | My Old Flame (01-06-44) | Hit, 1944 | 1944-01-06 | Swing | `0irvnTpUJkPY0v4XRHvm3a` | [1](https://en.wikipedia.org/wiki/Cootie_Williams_and_His_Orchestra_1941%E2%80%931944) [2](https://philschaapjazz.com/essays/1940s-recordings-of-the-cootie-williams-orchestra) |
| Royal Garden Blues | Blue Garden Blues (Royal Garden Blues) (08-22-44) | Hit, 1944 | 1944-08-22 | Swing | `3YyUJhNcrKMljGW9HI46EQ` | [1](https://en.wikipedia.org/wiki/Cootie_Williams_and_His_Orchestra_1941%E2%80%931944) |
| I’m Beginning to See the Light | I'm Beginning To See The Light (02-46-45) | 1945 | 1945-02 | Swing | `29ATcLFCskKilreu5tfhKC` | [1](https://musicbrainz.org/ws/2/release/261acbf6-36b9-47cb-85f4-7475daf96edb) |
| West End Blues | West End Blues (05-07-41) | OKeh, 1941 | 1941-05-07 | Swing | `6KbetodJ0ceoqhPDB5gqzN` | [1](https://en.wikipedia.org/wiki/Cootie_Williams_and_His_Orchestra_1941%E2%80%931944) |
| Everything but You | Everything But You (07-19-45) | Capitol, 1945 | 1945-07-19 | Swing | `5UJlu55aK4pkhp7piI8fvs` | [1](https://philschaapjazz.com/essays/1940s-recordings-of-the-cootie-williams-orchestra) |
| Smooth Sailing | Smooth Sailing (12-27-47) | Mercury, 1948 | 1947-12-27 | Swing | `1ttN0LhKt9l9RAqRCdIdlO` | [1](https://philschaapjazz.com/essays/1940s-recordings-of-the-cootie-williams-orchestra) |

Left out:

- Echoes of Harlem (Hit 1944 / Capitol 1945 / Rug Cutters 1938): Cootie recorded it at least twice in the 1940s (Classics 1941-44 and 1945-46) plus 1938 Rug Cutters; Spotify has several 3:01-3:07 tracks with no date label, so which take is which is uncertain. Not added.
- 'Round Midnight, Is You Is, Epistrophy, Ol' Man River, Sugar Blues (various): already in catalog
- Other sides (Floogie Boo, Do Some War Work Baby, Gator Tail, Typhoon, Saturday Night, Juice Head Baby, ...) (various): not in catalog

## Cab Calloway

- MusicBrainz: https://musicbrainz.org/artist/315bd083-892b-4e76-a9f0-91a7408168fc
- Notes: Calloway's band sides 1930-41. 1939+ sessions from jazzdisco.org (Cab Calloway discography, matrix and Classics numbers); 1930-38 dates from DAHR search-result snippets (the site itself returned 403/202, so pages were not read in full) and MusicBrainz; Classics CD tracklists from MusicBrainz. All sides are Swing (hot dance band/swing era); the 1940s ones are not jump-blues in style. 1942-47 Columbia/OKeh sides (Classics 1942-47: Honeydripper, Calloway Boogie, Everybody Eats...) are not catalog tunes. Several DAHR dates are 'first recording date' of the matrix.
- Added: 13 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Star Dust | Stardust | Brunswick / ARC, 1931 | 1931-10-12 | Swing | `72pdMkxtcJ8YTDDzG73PYM` | [1](https://adp.library.ucsb.edu/index.php/mastertalent/detail/112476/Cab_Calloway_Orchestra?Matrix_page=100000) |
| Willow Weep for Me | Willow, Weep For Me | OKeh 6109, 1941 | 1941-01-16 | Swing | `2igVQGw1Lehcoo4lvNVABw` | [1](https://www.jazzdisco.org/cab-calloway/discography/) |
| Sweet Georgia Brown | Sweet Georgia Brown | ARC / Brunswick, 1931 | 1931-07-09 | Swing | `2yjwBGmLQpa5SMxZDulQSG` | [1](https://adp.library.ucsb.edu/index.php/mastertalent/detail/112476/Cab_Calloway_Orchestra?Matrix_page=100000) |
| St. Louis Blues | St. Louis Blues | Brunswick 4936, 1930 | 1930-07-24 | Swing | `53OVLAj8uvaiQHE9Clc7om` | [1](https://adp.library.ucsb.edu/index.php/mastertalent/detail/112476/Cab_Calloway_Orchestra?Matrix_page=100000) |
| Take the "A" Train | Take the 'A' Train | OKeh 6305, 1941 | 1941-07-03 | Swing | `0ApVI5GUtxzrGDPdGDXmUM` | [1](https://www.jazzdisco.org/cab-calloway/discography/) |
| Basin Street Blues | Basin Street Blues | ARC / Brunswick, 1931 | 1931-07-09 | Swing | `7FSNLMc7yssrU4c2gyVAeF` | [1](https://adp.library.ucsb.edu/index.php/mastertalent/detail/112476/Cab_Calloway_Orchestra?Matrix_page=100000) |
| Bugle Call Rag | Bugle Call Rag | Brunswick, 1931 | 1931-09-23 | Swing | `3TtvyPe6Lqmt7OqiSWDoaM` | [1](https://adp.library.ucsb.edu/index.php/mastertalent/detail/112476/Cab_Calloway_Orchestra?Matrix_page=100000) |
| St. James Infirmary | St. James Infirmary | Brunswick, 1931 | 1930-12-23 | Swing | `3BGZXUUxe7SKRbraA6GWrZ` | [1](https://adp.library.ucsb.edu/index.php/mastertalent/detail/112476/Cab_Calloway_Orchestra?Matrix_page=100000) |
| Farewell Blues | Farewell Blues | ARC / Brunswick, 1931 | 1931-03-09 | Swing | `4Jg8rJlIHYTIyAVbsZYhBv` | [1](https://adp.library.ucsb.edu/index.php/mastertalent/detail/112476/Cab_Calloway_Orchestra?Matrix_page=100000) |
| I Ain’t Got Nobody (and Nobody Cares for Me) | I Ain't Got Nobody | Brunswick, 1935 | 1935-07-02 | Swing | `6dDI0kIgiWoUOF5Duu5vk4` | [1](https://musicbrainz.org/artist/315bd083-892b-4e76-a9f0-91a7408168fc) |
| Bye Bye Blues | Bye Bye Blues | OKeh 6084, 1940 | 1940-06-27 | Swing | `2BK8yt9wXn4NBPIeenZbF2` | [1](https://www.jazzdisco.org/cab-calloway/discography/) |
| Azure | Azure | Vocalion, 1938 | 1938-03-23 | Swing | `5CX0nqxI5msdp7eWx4iDJP` | [1](https://adp.library.ucsb.edu/index.php/mastertalent/detail/112476/Cab_Calloway_Orchestra?Matrix_page=100000) |
| Deep in a Dream | Deep in a Dream | Vocalion, 1938-39 | 1938-11-02 | Swing | `5YdnnF6NHwsp7WVbBNJyFO` | [1](https://adp.library.ucsb.edu/index.php/mastertalent/detail/112476/Cab_Calloway_Orchestra?Matrix_page=100000) |

Left out:

- St. James Infirmary (1941 OKeh remake, takes 1/4) (OKeh 6391): No Spotify track distinguishable from the 1930 side (all 3:03-3:05); not added.
- Minnie the Moocher, Nobody's Sweetheart, Some of These Days etc. (various): not in catalog, or already in catalog (Some of These Days, Moonglow, Avalon, Nagasaki, Between the Devil, I'm Crazy, You Rascal, World on a String, Blues in the Night, I'll Be Around, Ghost of a Chance, Chattanooga Choo-Choo)
- Margie (Victor BS-81094) (Victor): date conflict 1934-01-23 (DAHR/MB) vs June 1934 (SecondHandSongs); not searched.
- Mood Indigo, Blues in My Heart, Dinah, Somebody Stole My Gal, When You're Smiling, How Come You Do Me Like You Do, Creole Love Song (Brunswick 1931-35): catalog tunes (Creole Love Call counts only if same song) that Cab recorded, but no session date found in the sources reachable (DAHR blocked); not searched.
- Other 1930s-40s sides (Jitterbug, Kicking the Gong Around, Hi-De-Ho, Jumpin' Jive, Jonah Joins the Cab, Calling All Bars ...) (various): not in catalog

## King Curtis

- MusicBrainz: https://musicbrainz.org/artist/151231cb-fca6-42e0-976a-66b07193d657
- Notes: Tenor saxophonist (1934-71). Dates from jazzdisco.org's Prestige 1960-62 session pages (Soul Meeting, New Scene, Soul Battle, Old Gold, Doing the Dixie Twist) plus Wikipedia album pages; MusicBrainz recording lists used to find titles. Not covered (dates not found, Spotify not searched): Atco 'Have Tenor Sax, Will Blow' (1959), Everest 'Azure' (1960: Azure, Close Your Eyes, Sweet and Lovely, When I Fall in Love, Misty), Arthur Murray Twist LP (RCA 1961: Honeysuckle Rose?), Capitol 1962-66 and Atco 1966 sides (Moonglow, I Left My Heart in San Francisco, Girl from Ipanema, Shadow of Your Smile, Watermelon Man, Honeysuckle Rose, Jersey Bounce, 12th Street Rag, New Orleans, Birth of the Blues, Sister Sadie). All of those need session dates from a source I could not read.
- Added: 14 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| What Is This Thing Called Love? | What Is This Thing Called Love | Soul Meeting (Prestige PRLP 7222, 1962) | 1960-09-18 | Soul jazz | `4alkFDfGSGktl87FgrQMLp` | [1](https://www.jazzdisco.org/prestige-records/catalog-7200-series/) [2](https://en.wikipedia.org/wiki/Soul_Meeting_(King_Curtis_album)) |
| Willow Weep for Me | Willow Weep for Me | The New Scene of King Curtis (New Jazz NJLP 8237, 1960) | 1960-04-21 | Soul jazz | `6lqxdYvv7MnH4OfqxeI27U` | [1](https://www.jazzdisco.org/prestige-records/discography-1960/) [2](https://en.wikipedia.org/wiki/The_New_Scene_of_King_Curtis) |
| Sweet Georgia Brown | Sweet Georgia Brown | Doing the Dixie Twist (Tru-Sound TRU 15009, 1962) | 1962-02-15 | Soul jazz | `19sPXCm1yBbDzJCr1T5sKA` | [1](https://www.jazzdisco.org/prestige-records/discography-1962/) |
| St. Louis Blues | St. Louis Blues | Doing the Dixie Twist (Tru-Sound TRU 15009, 1962) | 1962-02-15 | Soul jazz | `1b9Og0f9zewOlU1Ak8CcIo` | [1](https://www.jazzdisco.org/prestige-records/discography-1962/) |
| Perdido | Perdido | Soul Battle (Prestige PRLP 7223, 1962) | 1960-09-09 | Soul jazz | `5NrwsXhbqfajF2zvbbDUvq` | [1](https://www.jazzdisco.org/prestige-records/catalog-7200-series/) [2](https://en.wikipedia.org/wiki/Soul_Battle) |
| Basin Street Blues | Basin Street Blues | Doing the Dixie Twist (Tru-Sound TRU 15009, 1962) | 1962-02-15 | Soul jazz | `57QCP80HK3VFGS9Nb1S8ct` | [1](https://www.jazzdisco.org/prestige-records/discography-1962/) |
| Royal Garden Blues | Royal Garden Blues | Doing the Dixie Twist (Tru-Sound TRU 15009, 1962) | 1962-02-15 | Soul jazz | `4XCihiwTKFm4kmuu4OQtDg` | [1](https://www.jazzdisco.org/prestige-records/discography-1962/) |
| St. James Infirmary | St. James Infirmary | Doing the Dixie Twist (Tru-Sound TRU 15009, 1962) | 1962-02-15 | Soul jazz | `21ELyukZlURR3XncRjGHY5` | [1](https://www.jazzdisco.org/prestige-records/discography-1962/) |
| When the Saints Go Marching In | When the Saints Go Marching In | Doing the Dixie Twist (Tru-Sound TRU 15009, 1962) | 1962-02-15 | Soul jazz | `6tJtFItuXU2e593DhWGBiH` | [1](https://www.jazzdisco.org/prestige-records/discography-1962/) |
| Muskrat Ramble | Muskrat Ramble | Doing the Dixie Twist (Tru-Sound TRU 15009, 1962) | 1962-02-15 | Soul jazz | `0L6qab3LLWGaykNe2hFyue` | [1](https://www.jazzdisco.org/prestige-records/discography-1962/) |
| Night Train | Night Train | Old Gold (Tru-Sound TRU 15006, 1961) | 1961-09-19 | Soul jazz | `3vbFWZ3NAG7paayyVq9vcU` | [1](https://www.jazzdisco.org/prestige-records/discography-1961/) |
| Tuxedo Junction | Tuxedo Junction | Old Gold (Tru-Sound TRU 15006, 1961) | 1961-09-19 | Soul jazz | `30PXmBJq7eCaUSIAu56JEm` | [1](https://www.jazzdisco.org/prestige-records/discography-1961/) |
| Fever (1956; Eddie Cooley, John Davenport | Fever | Old Gold (Tru-Sound TRU 15006, 1961) | 1961-09-19 | Soul jazz | `6umaLvPtH1F16FO8lbpIkh` | [1](https://www.jazzdisco.org/prestige-records/discography-1961/) |
| So Rare | So Rare | Old Gold (Tru-Sound TRU 15006, 1961) | 1961-09-22 | Soul jazz | `4tylMLgbTjrGRx15WsVkZj` | [1](https://www.jazzdisco.org/prestige-records/discography-1961/) |

Left out:

- All the Way / Harlem Nocturne / Alexander's Ragtime Band: already in catalog
- Birth of the Blues, Honeysuckle Rose, Jersey Bounce, 12th Street Rag, New Orleans, Moonglow, Sister Sadie, Watermelon Man, Azure, Close Your Eyes, Sweet and Lovely, When I Fall in Love, Misty, I Left My Heart in San Francisco, Somewhere, You Made Me Love You, Moon River, Trouble in Mind, Bill Bailey: catalog tunes by Curtis on other labels/LPs (Atco, Everest, Capitol, RCA); no session date found, not searched
- Trouble in Mind (Tru-Sound 15001): Arbee Stidham vocal blues session, not found as a King Curtis-led dated take
- Hot Saxes, Slow Motion, Soft, Honky Tonk, Hucklebuck, etc.: not in catalog

## King Curtis (follow-up pass)

- MusicBrainz: https://musicbrainz.org/artist/151231cb-fca6-42e0-976a-66b07193d657
- Notes: Follow-up to king-curtis.json. Session dates from the Atlantic Records discography pages on jazzdisco.org (1958, 1959, 1966 pages, Ruppli-based): Birth of the Blues 1958-02-05, You Made Me Love You 1958-07-01, and the Atco LP That Lovin' Feelin' sessions of 1966-03-04 and 1966-08-03. Everest Azure (1960) and the RCA Arthur Murray twist LP (1961) have no findable session dates, so release year with dateIsRelease true. Capitol 1962-65 albums had no dates and are rejected/skipped. Genre set to Rhythm and blues (R&B instrumental), differing from the first pass's Soul jazz which was for Prestige organ-groove dates. Doubtful: Azure genre and the exact recording year of Azure and the Twist LP.
- Added: 13 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Honeysuckle Rose | Honeysuckle Rose | RCA Victor LSP-2494, 1961 | 1961 (release) | Rhythm and blues | `0Q5Lg8CGpEcDLX8oPgoVek` | [1](https://en.wikipedia.org/wiki/King_Curtis) |
| Misty | Misty | Everest LPBR-5121 (mono) / SDBR-1121, 1960 | 1960 (release) | Rhythm and blues | `3cK847JWweBGwwJK7aghTu` | [1](https://en.wikipedia.org/wiki/King_Curtis) [2](https://www.bear-family.com/curtis-king-azure-the-everest-sessions-cd.html) |
| Moonglow | Moonglow | LP Atco 33-189, 1966 | 1966-08-03 | Rhythm and blues | `3zqT6QPrmEDoy1QRpjCkHz` | [1](https://www.jazzdisco.org/atlantic-records/discography-1966/) |
| When I Fall in Love | When I Fall in Love | Everest LPBR-5121 (mono) / SDBR-1121, 1960 | 1960 (release) | Rhythm and blues | `59Xqe8GCRvkGuQIYbF71Dj` | [1](https://en.wikipedia.org/wiki/King_Curtis) [2](https://www.bear-family.com/curtis-king-azure-the-everest-sessions-cd.html) |
| Sweet and Lovely (1931; Charles N. Daniels | Sweet and Lovely | Everest LPBR-5121 (mono) / SDBR-1121, 1960 | 1960 (release) | Rhythm and blues | `7lUn4GLNMZQ7CuM3cuz7TW` | [1](https://en.wikipedia.org/wiki/King_Curtis) [2](https://www.bear-family.com/curtis-king-azure-the-everest-sessions-cd.html) |
| The Shadow of Your Smile | The Shadow of Your Smile | LP Atco 33-189, 1966 | 1966-03-04 | Rhythm and blues | `3THim06ohJXYrJXNZFxstd` | [1](https://www.jazzdisco.org/atlantic-records/discography-1966/) |
| Close Your Eyes | Close Your Eyes | Everest LPBR-5121 (mono) / SDBR-1121, 1960 | 1960 (release) | Rhythm and blues | `2RoU7unS7o78Bp45UlY0za` | [1](https://en.wikipedia.org/wiki/King_Curtis) [2](https://www.bear-family.com/curtis-king-azure-the-everest-sessions-cd.html) |
| The Girl from Ipanema | The Girl from Ipanema | LP Atco 33-189, 1966 | 1966-08-03 | Rhythm and blues | `0aiGffR5rXrWAvMTbG7DOd` | [1](https://www.jazzdisco.org/atlantic-records/discography-1966/) |
| Birth of the Blues | Birth of the Blues | Atco 6114, 1958; LP Atco 33-113, 1959 | 1958-02-05 | Rhythm and blues | `4QjqYkitA468IVh3h8ZTmJ` | [1](https://www.jazzdisco.org/atlantic-records/discography-1958/) |
| Azure | Azure | Everest LPBR-5121 (mono) / SDBR-1121, 1960 | 1960 (release) | Rhythm and blues | `4IOfG05RQc7hIp43K38nhl` | [1](https://en.wikipedia.org/wiki/King_Curtis) [2](https://www.bear-family.com/curtis-king-azure-the-everest-sessions-cd.html) |
| Jersey Bounce | Jersey Bounce - Twist | RCA Victor LSP-2494, 1961 | 1961 (release) | Rhythm and blues | `3OTSW1vz5QkiIcMQFyNuB6` | [1](https://en.wikipedia.org/wiki/King_Curtis) |
| You Made Me Love You | You Made Me Love You | Atco 6124, 1958 | 1958-07-01 | Rhythm and blues | `17fvWEPof9mDNdqgHCDDyL` | [1](https://www.jazzdisco.org/atlantic-records/discography-1958/) |
| I Left My Heart in San Francisco | I Left My Heart in San Francisco | LP Atco 33-189, 1966 | 1966-03-04 | Rhythm and blues | `7iaLvpe0qbSkethVaS2ECy` | [1](https://www.jazzdisco.org/atlantic-records/discography-1966/) |

Left out:

- Watermelon Man (Capitol ST-2095 Soul Serenade (1964)): Spotify match exists (4STsHxm0msfA9gZuvpmoab 2:33) but no session date and year ambiguous (Hancock tune out late 1962/63, LP 1964); not added
- 12th Street Twist (Arthur Murray Twist LP (RCA LSP-2494, 1961)): Spotify track exists (7yA13s5F56WjMAs3D0svpP 2:31) but retitled twist piece; cannot confirm it is 12th Street Rag rather than a contrafact
- Trouble in Mind (Tru-Sound 15001 (1961)): Arbee Stidham vocal blues date, not a King Curtis-led take of the standard
- New Orleans (Shirelles & King Curtis Twist Party (Scepter 1962)): Gary U.S. Bonds' 'New Orleans', not Hoagy Carmichael's catalog song
- Misty (Atlantic unissued, Small's Paradise 1966-07-22), The Shadow of Your Smile (live, same date), Sister Sadie (Village Gate 1966-10-11): live/unissued-at-the-time sessions on jazzdisco; not searched (live versions, no studio take)
- Moon River, Somewhere, Bill Bailey, Sister Sadie (1990s compilations): no dated source or Spotify match found (Moon River search found nothing by Curtis)
- Other Atlantic/Atco sessions 1958-66 (Peter Gunn, Heavenly Blues, Honeydripper, Soul Twist, Spanish Harlem, Dancing in the Street, etc.): not in catalog
- Capitol Country Soul (1962) and Plays Sam Cooke (1965) tracks: no catalog tunes identified / no session dates

## Jimmy Witherspoon

- MusicBrainz: https://musicbrainz.org/artist/1eaf1688-4f52-49e8-98bc-743828fe3e7e
- Notes: Blues singer (1920-97). Dates from jazzdisco.org Prestige 1963-65 session pages and Wikipedia (Evenin' Blues, Some of My Best Friends, Feelin' the Spirit); Renaissance month from a web search of album listings. 1940s-50s sides with McShann and the Federal/Chess years were not found as catalog tunes except the two existing 1957 McShann sides (Gee Baby, Until the Real Thing Comes Along). Genre: Prestige blues-with-jazz-combo albums as Rhythm and blues (as the existing 1957 McShann entries), Blues for Easy Livers (standards with a jazz combo) as Vocal jazz, Renaissance/Feelin' the Spirit (HiFi Jazz, jazz all-stars/spirituals) as Mainstream jazz. Gaps: Monterey 1959, Singin' the Blues (World Pacific 1956), Reprise 1961-62, Verve 1966-68 and 1970s albums were not checked for catalog tunes (MusicBrainz titles suggest Lover Come Back to Me, Masquerade Is Over, Lotus Blossom, I Want a Little Girl, Since I Fell for You, Please Send Me Someone to Love, Stormy Monday, Gloomy Sunday may exist but undated).
- Added: 20 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| St. Louis Blues | St. Louis Blues | At the Renaissance (HiFi Jazz J 426, 1960) | 1959-12 | Mainstream jazz | `6TVSTvYtaEv3LHjzSlc9BQ` | [1](https://www.jazzmusicarchives.com/album/jimmy-witherspoon/at-the-renaissance(live)) [2](https://musicbrainz.org/release-group/6cb6878b-d4d3-41c0-9e0b-d7ba65254b22) |
| Embraceable You | Embraceable You | Blues for Easy Livers (Prestige PR 7475, 1967) | 1966 (release) | Vocal jazz | `6THHWDwB1p0jgoH6RkNd9w` | [1](https://www.jazzdisco.org/prestige-records/discography-1965/) |
| I Got It Bad (and That Ain’t Good) | I Got It Bad (And That Ain't Good) | Blues for Easy Livers (Prestige PR 7475, 1967) | 1966 (release) | Vocal jazz | `3kD8oYyj2EEfAXimqwNNQs` | [1](https://www.jazzdisco.org/prestige-records/discography-1965/) |
| Easy Living | Easy Living | Blues for Easy Livers (Prestige PR 7475, 1967) | 1966 (release) | Vocal jazz | `7jh6g9xfDTNY8r1IWlQueQ` | [1](https://www.jazzdisco.org/prestige-records/discography-1965/) |
| Blues in the Night | Blues In The Night | Blues for Easy Livers (Prestige PR 7475, 1967) | 1966 (release) | Vocal jazz | `52CkgIwElFPJsVJbRyUMrw` | [1](https://www.jazzdisco.org/prestige-records/discography-1965/) |
| Trouble in Mind | Trouble In Mind | At the Renaissance (HiFi Jazz J 426, 1960) | 1959-12 | Mainstream jazz | `2CWmcWbUapu4IVN3zFVob9` | [1](https://www.jazzmusicarchives.com/album/jimmy-witherspoon/at-the-renaissance(live)) [2](https://musicbrainz.org/release-group/6cb6878b-d4d3-41c0-9e0b-d7ba65254b22) |
| Who’s Sorry Now? | Who's Sorry Now | Some of My Best Friends Are the Blues (Prestige PR 7356, 1965) | 1964-07 | Rhythm and blues | `6u8aF37TJgQqRlBFlVeG66` | [1](https://www.jazzdisco.org/prestige-records/discography-1964/) [2](https://en.wikipedia.org/wiki/Some_of_My_Best_Friends_Are_the_Blues) |
| See See Rider | C. C. Rider | At the Renaissance (HiFi Jazz J 426, 1960) | 1959-12 | Mainstream jazz | `54DBkiY6LfxJakVKNZE0vC` | [1](https://www.jazzmusicarchives.com/album/jimmy-witherspoon/at-the-renaissance(live)) [2](https://musicbrainz.org/release-group/6cb6878b-d4d3-41c0-9e0b-d7ba65254b22) |
| Sometimes I feel Like a Motherless Child | Sometimes If Feel Like a Motherless Child | Feelin' the Spirit (HiFi Jazz, 1959) | 1959 | Mainstream jazz | `5ttxmxiFRZ0bMGQcHyCRkq` | [1](https://en.wikipedia.org/wiki/Feelin%27_the_Spirit_(Jimmy_Witherspoon_album)) |
| Nobody Knows the Trouble I’ve Seen | Nobody Knows the Trouble I've Seen | Feelin' the Spirit (HiFi Jazz, 1959) | 1959 | Mainstream jazz | `6HExDgFOF4vwXK6xCwD5yD` | [1](https://en.wikipedia.org/wiki/Feelin%27_the_Spirit_(Jimmy_Witherspoon_album)) |
| How Long, How Long Blues | How Long - Live | At the Renaissance (HiFi Jazz J 426, 1960) | 1959-12 | Mainstream jazz | `0IC96IDlVPy7w0fOEBh090` | [1](https://www.jazzmusicarchives.com/album/jimmy-witherspoon/at-the-renaissance(live)) [2](https://musicbrainz.org/release-group/6cb6878b-d4d3-41c0-9e0b-d7ba65254b22) |
| Deep River | Deep River | Feelin' the Spirit (HiFi Jazz, 1959) | 1959 | Mainstream jazz | `4zc4raIxLOD6CDHgE109Km` | [1](https://en.wikipedia.org/wiki/Feelin%27_the_Spirit_(Jimmy_Witherspoon_album)) |
| P.S. I Love You | P.S. I Love You | Blues for Easy Livers (Prestige PR 7475, 1967) | 1966 (release) | Vocal jazz | `1ul7PHDnzGk4qGUx6YdH7O` | [1](https://www.jazzdisco.org/prestige-records/discography-1965/) |
| And the Angels Sing | And The Angels Sing | Some of My Best Friends Are the Blues (Prestige PR 7356, 1965) | 1964-07 | Rhythm and blues | `2Vf8TMBnVKwb04CsxOktDD` | [1](https://www.jazzdisco.org/prestige-records/discography-1964/) [2](https://en.wikipedia.org/wiki/Some_of_My_Best_Friends_Are_the_Blues) |
| Lotus Blossom | Lotus Blossom | Blues for Easy Livers (Prestige PR 7475, 1967) | 1966 (release) | Vocal jazz | `36SpuPs1ibNCZIyZAVpJWW` | [1](https://www.jazzdisco.org/prestige-records/discography-1965/) |
| Kansas City | Kansas City | Evenin' Blues (Prestige PR 7300, 1964) | 1963-08-15 | Rhythm and blues | `4eREvhFHE6sEgCr84CIye2` | [1](https://www.jazzdisco.org/prestige-records/catalog-7300-series/) [2](https://en.wikipedia.org/wiki/Evenin%27_Blues) |
| Rocks in My Bed | Rocks In My Bed | Baby, Baby, Baby (Prestige PRLP 7290, 1963) | 1963-05-06 | Rhythm and blues | `4T83VrQVeglC91gZYtDYlu` | [1](https://www.jazzdisco.org/prestige-records/discography-1963/) |
| You Made Me Love You | You Made Me Love You (I Didn't Want To Do It) | Blues Around the Clock (Prestige PR 7314, 1964) | 1963-11-05 | Rhythm and blues | `6GwuL0v9h6NxAi85lUmVsP` | [1](https://www.jazzdisco.org/prestige-records/catalog-7300-series/) [2](https://en.wikipedia.org/wiki/Jimmy_Witherspoon) |
| Every Day I Have the Blues | Every Day I Have the Blues | At the Renaissance (HiFi Jazz J 426, 1960) | 1959-12 | Mainstream jazz | `0eViCDATEo7Mw4hdpcwGmy` | [1](https://www.jazzmusicarchives.com/album/jimmy-witherspoon/at-the-renaissance(live)) [2](https://musicbrainz.org/release-group/6cb6878b-d4d3-41c0-9e0b-d7ba65254b22) |
| Nobody Knows You When You’re Down and Out | Nobody Knows You When You're Down And Out | Blue Spoon (Prestige PR 7327, 1964) | 1964-02-20 | Rhythm and blues | `0Y2mQjQOnueaDxe4A6wmcT` | [1](https://www.jazzdisco.org/prestige-records/discography-1964/) |

Left out:

- Gee Baby, Ain't I Good to You (Blues for Easy Livers): no Spotify match from that album
- Travelin' Light (Blues for Easy Livers): no Spotify match from that album
- Trouble in Mind (Blues for Easy Livers, 1965): no Spotify match from that album (other Spotify Trouble in Mind tracks are different sessions)
- Gee Baby / Until the Real Thing Comes Along (1957 McShann): already in catalog
- Kansas City (Renaissance, 'Goin' to Kansas City'): possibly a different tune from Leiber-Stoller; not added
- Amazing Grace, Just a Closer Walk with Thee, Careless Love (MusicBrainz 1957-59 items): no album/session source found, undated
- Lover Come Back to Me, Masquerade Is Over, Stormy Monday, Since I Fell for You, Please Send Me Someone to Love, I Want a Little Girl, Gloomy Sunday, What a Wonderful World, Everything but You etc.: MusicBrainz titles of uncertain session; not dated, not searched

## Jimmy Witherspoon (follow-up pass)

- MusicBrainz: https://musicbrainz.org/artist/1eaf1688-4f52-49e8-98bc-743828fe3e7e
- Notes: Follow-up to the first pass. Checked MusicBrainz track lists for Singin' the Blues, At the Monterey Jazz Festival, 'Spoon, Hey Mrs. Jones, Roots, Sings the Blues (Crown), Spoon Sings 'n' Swings, The Blues Is Now and Blues for Easy Livers, plus jazzdisco's Atlantic, Prestige and Verve (8800 series, 45s) pages and the Fresh Sound Spoon + Hey Mrs. Jones liner notes for session dates. Monterey 1959 and Singin' the Blues contain no catalog tunes. The 1959-12 Renaissance live album (existing entries with Mulligan and Webster) is already covered. Added 'Spoon (Dec 1959, Reprise 1961, Vocal jazz as with the other studio-orchestra standards), Hey Mrs. Jones (1961), the remaining catalog tune on Blues for Easy Livers (Travelin' Light, dated like the existing entries), and four Wilbur De Paris Atlantic 1956 sides (Mainstream jazz, matching the other Webster/Mulligan blues-and-jazz entries). Genre judgement calls: Wilbur De Paris sides as Mainstream jazz rather than Early jazz. Gaps: Verve 1967 Jazz Workshop set not on Spotify; Crown Sings the Blues sessions undated; the Spoon Sings 'n' Swings live set undated.
- Added: 10 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| St. Louis Blues | St. Louis Blues | Atlantic 1261, 1957 | 1956-10-23 | Mainstream jazz | `5laYoGDY7aVs3cPiCQYpwF` | [1](https://www.jazzdisco.org/atlantic-records/catalog-1200-series/) |
| Lover Come Back to Me | Lover Come Back to Me | Reprise R9-2008, 1961 | 1959-12 | Vocal jazz | `2hZnYk1732gsnD2bByCTep` | [1](https://www.freshsoundrecords.com/jimmy-witherspoon-albums/6251-spoon-hey-mrs-jones-2-lps-on-1-cd.html) |
| Do Nothin’ Till You Hear from Me | Do Nothin' Till You Hear from Me | Reprise R9-2008, 1961 | 1959-12 | Vocal jazz | `4TWvS0VySl3FwPJFzBgM8n` | [1](https://www.freshsoundrecords.com/jimmy-witherspoon-albums/6251-spoon-hey-mrs-jones-2-lps-on-1-cd.html) |
| I’m Beginning to See the Light | I'm Beginning to See the Light | Reprise R9-2008, 1961 | 1959-12 | Vocal jazz | `7n3SgQPLJlnxflFnXQ5Dff` | [1](https://www.freshsoundrecords.com/jimmy-witherspoon-albums/6251-spoon-hey-mrs-jones-2-lps-on-1-cd.html) |
| The Masquerade Is Over | The Masquerade Is Over | Reprise RS-6012, 1961 | 1961 | Vocal jazz | `6AxWlN7vbx0gRiS6QagLgm` | [1](https://www.freshsoundrecords.com/jimmy-witherspoon-albums/6251-spoon-hey-mrs-jones-2-lps-on-1-cd.html) |
| Trouble in Mind | Trouble in Mind | Atlantic 1261, 1957 | 1956-11-19 | Mainstream jazz | `2JYXEQmMhVouEtxXvxXdk3` | [1](https://www.jazzdisco.org/atlantic-records/catalog-1200-series/) |
| Travelin’ Light | Trav'lin' Light | Prestige PRLP 7475, 1967 | 1966 (release) | Vocal jazz | `0yh2P7XCwsD7XjAsPWxKjB` | [1](https://www.jazzdisco.org/prestige-records/catalog-7400-series/) [2](https://en.wikipedia.org/wiki/Blues_for_Easy_Livers) |
| Just A-Sittin’ and A-Rockin’ | Just a Sittin' and a Rockin' | Reprise R9-2008, 1961 | 1959-12 | Vocal jazz | `0gwVROamUoqwt5ga1TSW87` | [1](https://www.freshsoundrecords.com/jimmy-witherspoon-albums/6251-spoon-hey-mrs-jones-2-lps-on-1-cd.html) |
| See See Rider | See See Rider | Atlantic 1261, 1957 | 1956-11-19 | Mainstream jazz | `2z7bmKLwvY1v7VuUYDtAjY` | [1](https://www.jazzdisco.org/atlantic-records/catalog-1200-series/) |
| Careless Love | Careless Love | Atlantic 1261, 1957 | 1956-11-19 | Mainstream jazz | `22qGPbCyyGUEGqPWbmftZG` | [1](https://www.jazzdisco.org/atlantic-records/catalog-1200-series/) |

Left out:

- Lotus Blossom (Wilbur De Paris session, 1956-11-19) (Atlantic 1261): Spotify has it (3:57-4:00) but the tune is almost certainly the De Paris band's own number, not Strayhorn's 1947 'Lotus Blossom'; composer not confirmed, so left out
- Every Day I Have the Blues / See See Rider / How Long, How Long Blues / St. Louis Blues (Jazz Workshop, San Francisco, 1967, with Ben Webster) (Verve V6-8835 'Previously Unreleased Recordings' (1973)): dated 1967 by jazzdisco, but not found on Spotify (searched Every Day and See See Rider; no result)
- How Long, How Long Blues (Verve 1967) (Verve 1973): not searched further after the first Spotify query returned only the Wilbur De Paris 'How Long Blues' (a different song) and others; no Verve track
- St. Louis Blues / Kansas City / Trouble in Mind / Send Me Someone to Love / Lotus Blossom on Spoon Sings 'n' Swings (1966) (UK live album with Dick Morrissey's quartet (MusicBrainz 1966)): live, undated beyond c. 1965-66; no session date found
- Stormy Monday Blues (Sings the Blues (Crown CLP-5192, 1960)): Modern session only dated 'tail end of the 50s' (Ace notes); no session date found
- Gee Baby, Ain't I Good to You (Modern/Crown Sings the Blues sessions) (Ace CDCHD 896): undated Modern session, same problem
- Gee Baby, Ain't I Good to You; Until the Real Thing Comes Along (Goin' to Kansas City Blues (RCA, 1957)): same 1957-12-05 McShann session already in the catalog
- Confessin' the Blues (Roots (Reprise, 1962)): Jay McShann's blues, not 'I'm Confessin' That I Love You'
- Nobody Knows You When You're Down and Out (Roots (Reprise, 1962)): 1964 version already in catalog
- Good Rockin' Tonight, Big Fine Girl, Ain't Nobody's Business, No Rollin' Blues, When I Been Drinkin' (At the Monterey Jazz Festival (HiFi Jazz, 1959-10-02)): none in catalog (whole Monterey set checked: no catalog tunes)
- Singin' the Blues (World Pacific / Rip, 1956-58) tracks (World Pacific WP-1252): no catalog tunes (S.K. Blues, Spoon's Blues, Good Rockin' Tonight etc.)
- The Blues Is Now (Verve, 1967-06-01) and Hey, Mrs. Jones other tracks (Verve V6-5030X / Reprise RS-6012): no catalog tunes except The Masquerade Is Over (added)
- Ain't Misbehavin', We'll Be Together Again, Just One More Chance, Music Maestro Please, Don't Worry 'Bout Me, I'll Always Be in Love With You (Spoon (Reprise)): not in catalog
- Lover Come Back to Me, Do Nothin', Beginning to See the Light, Just A-Sittin' (alternate Spotify ids) ('Spoon (Collectables 2005)): duplicate Spotify copies of the same takes; the Fresh Sound ids were used

## Erskine Hawkins

- MusicBrainz: https://musicbrainz.org/artist/5c2c3f4b-fc35-4851-971b-6baa5c114da0
- Notes: Trumpeter-bandleader ('Bama State Collegians, Vocalion 1936-38, Bluebird/RCA Victor 1938-50, later King/Coral). Catalog already holds six Hawkins recordings (Wrap Your Troubles in Dreams 1941, Cherry and Tuxedo Junction 1939, I Can't Escape from You 1936, Five O'Clock Whistle and After Hours 1940), not re-added. Used the honkingduck.com discography (59 titles, partial dates) plus Spotify's Classics 'Complete Jazz Series' dated track labels for session dates; DAHR was blocked (403) and jazzdisco has no Hawkins page. Two new dated catalog tunes found and matched. Other Hawkins sides (Tippin' In, Gabriel Meets the Duke, Caldonia, Raid the Joint, ...) are not in the catalog.
- Added: 2 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Somebody Loves Me | Somebody Loves Me (11-09-46) | RCA Victor 20-2383, 1947 | 1946-11-09 | Swing | `7c8atQEGyfTVNWI2Dlj3np` | [1](http://honkingduck.com/discography/artist/erskine_hawkins) |
| Weary Blues | Weary Blues (09-12-38) | Bluebird, 1938 | 1938-09-12 | Swing | `2sjI7dJ7shHaVmNTGFKKEx` | [1](http://honkingduck.com/discography/artist/erskine_hawkins) [2](https://adp.library.ucsb.edu/index.php/mastertalent/detail/103922/Hawkins_Erskine) |

Left out:

- The Way You Look Tonight (King 4597 (c. 1951-52)): no session date found and no Hawkins track on Spotify
- Tuxedo Junction (Coral 60361), Cherry etc. remakes (Coral): remakes; catalog already has the 1939 originals
- Tippin' In, Caldonia, Raid the Joint, Gabriel Meets the Duke, Down Hole Jump, Bear Mash Blues, Tennessee Waltz, Drifting Along, Feelin' Low, ...: not in catalog
- Stompin' at the Savoy / Dear Old Southland / Jersey Bounce / Rose Room: no Hawkins recording found in the discographies read

## Pete Johnson

- MusicBrainz: https://musicbrainz.org/artist/017869f9-5103-409d-b6e5-917c0433c68c
- Notes: Kansas City boogie-woogie pianist (1904-67). Catalog already has Roll 'Em Pete (Johnson/Turner 1938, plus Turner's 1956 sides on which Johnson plays), not re-added. MusicBrainz recordings (many compilation entries) were screened against the catalog, session dates from Classics labels on Spotify (Margie), MusicBrainz recording relationships (St. Louis Blues trio takes) and the Document Records booklet notes (1954 parties). jazzdisco/DAHR had no usable Johnson page. Unresolved: tune-level dates for the 1954 party tracks, and the other Johnson 1947-49 Classics tunes.
- Added: 9 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Honeysuckle Rose | Honeysuckle Rose | Document DOCD-1017 (1999 first issue of the private party recordings) | 1954 | Mainstream jazz | `5B4vOe2BQTDovkV2r3jvcY` | [1](https://thedocumentrecordsstore.com/product/docd-1017/) [2](https://musicbrainz.org/artist/017869f9-5103-409d-b6e5-917c0433c68c) |
| St. Louis Blues | St. Louis Blues | Boogie Woogie Trio session (1944) | 1944-05-10 | Swing | `7aSMO4jifKvsnWdVRWfvNy` | [1](https://musicbrainz.org/release/be4f8242-659a-4732-acbc-8904f8e9f626) |
| St. Louis Blues | St. Louis Blues | Document DOCD-1017 (1999 first issue of the private party recordings) | 1954 | Mainstream jazz | `19fdVcTzVPtG6PwOxq2yOP` | [1](https://thedocumentrecordsstore.com/product/docd-1017/) [2](https://musicbrainz.org/artist/017869f9-5103-409d-b6e5-917c0433c68c) |
| Perdido | Perdido | Document DOCD-1017 (1999 first issue of the private party recordings) | 1954 | Mainstream jazz | `6s9tdjLlsPJLEftTGc14V1` | [1](https://thedocumentrecordsstore.com/product/docd-1017/) [2](https://musicbrainz.org/artist/017869f9-5103-409d-b6e5-917c0433c68c) |
| All of Me | All of Me | Document DOCD-1017 (1999 first issue of the private party recordings) | 1954 | Mainstream jazz | `2ClUvTjb9u8lcnjW0qSXNs` | [1](https://thedocumentrecordsstore.com/product/docd-1017/) [2](https://musicbrainz.org/artist/017869f9-5103-409d-b6e5-917c0433c68c) |
| C Jam Blues | C Jam Blues | Document DOCD-1017 (1999 first issue of the private party recordings) | 1954 | Mainstream jazz | `7rE82bKSx23V9RH2b4QFx0` | [1](https://thedocumentrecordsstore.com/product/docd-1017/) [2](https://musicbrainz.org/artist/017869f9-5103-409d-b6e5-917c0433c68c) |
| Basin Street Blues | Basin Street Blues | Document DOCD-1017 (1999 first issue of the private party recordings) | 1954 | Mainstream jazz | `1G73ztfmVgaAk6zr1uJUl3` | [1](https://thedocumentrecordsstore.com/product/docd-1017/) [2](https://musicbrainz.org/artist/017869f9-5103-409d-b6e5-917c0433c68c) |
| Margie | Margie (04-18-47) | 1947 Los Angeles sides (label unconfirmed) | 1947-04-18 | Swing | `53plAPlVHE8Qwm9nqQSG2L` | [1](https://musicbrainz.org/artist/017869f9-5103-409d-b6e5-917c0433c68c) |
| 12th Street Rag | 12th Street Rag | Document DOCD-1017 (1999 first issue of the private party recordings) | 1954 | Mainstream jazz | `0mp5RU0uIjZ8YpWlG6zBgQ` | [1](https://thedocumentrecordsstore.com/product/docd-1017/) [2](https://musicbrainz.org/artist/017869f9-5103-409d-b6e5-917c0433c68c) |

Left out:

- Stardust (St. Louis Parties 1954): fragment (1:47)
- Sweet Lorraine (St. Louis Parties 1954): fragment (0:59)
- Rosetta (St. Louis Parties 1954): fragment (1:30)
- Roll 'Em Pete: duplicate: 1938-12-30 session already in catalog
- Body and Soul, Sunny Side of the Street, Stompin' at the Savoy, Wrap Your Troubles in Dreams (MB 1977 live items): undated live/radio items, no confident Spotify match
- St. Louis Blues (1939-10-21, 1947-12-27, 1953-09-12 takes): other takes of the same tune; only the 1944 trio take was matched by length
- Boogie-woogie originals (Blues on the Downbeat, Death Ray Boogie, Barrelhouse Boogie, Cherry Red, ...): not in catalog

## Tab Smith

- MusicBrainz: https://musicbrainz.org/artist/322c0da1-fcff-47c3-bf5a-1aef63805173
- Notes: Alto saxophonist Talmadge 'Tab' Smith (1909-71), Johnny Hodges-style ballad specialist; United Records, Chicago, 1951-57 (the catalog's only existing Smith item is as a sideman on Billie Holiday's 1939 Some Other Spring, not re-added). Dates are exact session dates from the Campbell/Pruter/Kelly United and States labels discography (Parts I and II); Spotify tracks are Delmark reissue copies of the original takes (Jump Time, Ace High, Top 'N' Bottom, Crazy Walk). Because of You, Boogie Joogie, Jump Time, Strange etc. are not in the catalog. Personnel for sessions where the source says 'same lineup' or is unclear is given as far as known; some sessions have no personnel.
- Added: 16 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Star Dust | Stardust | unissued until Delmark CD DE-555 | 1957-05-23 | Rhythm and blues | `3OFZWYDiMQQKfuGt205T2J` | [1](https://campber.people.clemson.edu/unitedstates2.html) |
| These Foolish Things | These Foolish Things | United 140 (1953) | 1952-06-11 | Rhythm and blues | `5p4iN3cxKnPiDQ4QUIEMud` | [1](https://campber.people.clemson.edu/unitedstates.html) |
| On the Sunny Side of the Street | Sunny Side Of The Street | United 124 (1952) | 1952-06-11 | Rhythm and blues | `1IYJlBN1TynZoQQuWbMjV9` | [1](https://campber.people.clemson.edu/unitedstates.html) |
| Pennies from Heaven | Pennies from Heaven | unissued until Delmark CD DD-455 | 1953-04-23 | Rhythm and blues | `7q3av1ClXwczs8dNmTIhuU` | [1](https://campber.people.clemson.edu/unitedstates.html) |
| Don’t Get Around Much Anymore | Don't Get Around Much Anymore | unissued until Delmark CD DE-499 (1997) | 1953-11-17 | Rhythm and blues | `5F6m2fEtMRpNKvbKPzjDUf` | [1](https://campber.people.clemson.edu/unitedstates.html) |
| Imagination | Imagination | unissued until Delmark CD DE-499 (1997) | 1953-11-17 | Rhythm and blues | `7lBeSonpANoCaXeolYUKCN` | [1](https://campber.people.clemson.edu/unitedstates.html) |
| My Ideal | My Ideal | unissued until Delmark CD DE-499 (1997) | 1954-01-24 | Rhythm and blues | `0NJDeRMK1JleU1DMdxDeFE` | [1](https://campber.people.clemson.edu/unitedstates2.html) |
| Don’t Take Your Love from Me | Don't Take Your Love From Me | unissued until Delmark CD DE-499 (1997) | 1953-11-17 | Rhythm and blues | `0kS7EdQRXAkcl96xnWGjeL` | [1](https://campber.people.clemson.edu/unitedstates.html) |
| This Love of Mine | This Love Of Mine | United 162 (1953) | 1952-02-26 | Rhythm and blues | `2aGR8axyheCiaOUqawlmjU` | [1](https://campber.people.clemson.edu/unitedstates.html) |
| Cherry | Cherry | United 153 (1953) | 1953-04-23 | Rhythm and blues | `4nwA3zniPZs6s4C0PuyvEC` | [1](https://campber.people.clemson.edu/unitedstates.html) |
| ’Tis Autumn | Tis Autumn | unissued until Delmark CD DD-455 | 1952-02-26 | Rhythm and blues | `4eHfEIqoBejfzD8ZfT2bKy` | [1](https://campber.people.clemson.edu/unitedstates.html) |
| Under a Blanket of Blue | Under A Blanket Of Blue | United 115 (1951) | 1951-10-24 | Rhythm and blues | `6tl8Fnvb97Wy4gxNyCNZxE` | [1](https://campber.people.clemson.edu/unitedstates.html) |
| In a Little Spanish Town | In A Little Spanish Town | United 184 (1954) | 1954-08-26 | Rhythm and blues | `5a33IU9A6GvrId8vmwT0CO` | [1](https://campber.people.clemson.edu/unitedstates2.html) |
| Prisoner of Love | Prisoner Of Love | unissued until Delmark CD DE-499 (1997) | 1954-06-24 | Rhythm and blues | `77IEAC9kmRlE0Om7dlGzqy` | [1](https://campber.people.clemson.edu/unitedstates2.html) |
| Cottage for Sale | Cottage For Sale | United 187 (1955) | 1952-02-26 | Rhythm and blues | `5BXwTRaipf2Wyh07QarqwD` | [1](https://campber.people.clemson.edu/unitedstates.html) |
| All My Life | All My Life | United 162 (1953) | 1952-02-26 | Rhythm and blues | `38CQyLP7hY5ZVW6yQPBAa5` | [1](https://campber.people.clemson.edu/unitedstates.html) |

Left out:

- Body and Soul: no dated United session found (MusicBrainz 1975 item is a different recording)
- Because of You, Hands Across the Table, Boogie Joogie, Cuban Boogie, Seven Up, Jump Time, Strange, Ace High, Red Hot and Blue, ...: not in catalog

## Julia Lee

- MusicBrainz: https://musicbrainz.org/artist/7bda2ee0-b0bc-4a1e-acb0-154a8e80f747
- Notes: Kansas City singer-pianist (1902-58): Capitol 1944-52 'Americana' series. Dates from Marv Goldberg's R&B Notebooks session list (julialee.html) and Classics date labels on Spotify. Genres: pre-1949 slow blues sides put in Rhythm and blues as blues-based vocals, upbeat/jive sides as Jump blues; judgment calls. Some personnel listings are partial.
- Added: 10 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| When Your Lover Has Gone | When Your Lover Has Gone | Capitol, 1949 | 1949-04-24 | Jump blues | `79XlbjG42EbxdAmmxv6DN0` | [1](https://www.uncamarvy.com/JuliaLee/julialee.html) |
| When You’re Smiling | When You'Re Smiling (06-18-47) | Capitol 40049, January 1948 | 1947-06-18 | Jump blues | `3KHp2boJXbRwuCW1e7XfgJ` | [1](https://www.uncamarvy.com/JuliaLee/julialee.html) |
| Until the Real Thing Comes Along | Until The Real Thing Comes Along | Capitol, June 1948 | 1947-11-13 | Jump blues | `56vpRzUJQbxDCTWGJfkmc8` | [1](https://www.uncamarvy.com/JuliaLee/julialee.html) |
| Trouble in Mind | Trouble in Mind | Capitol 10030 (1944/45, History of Jazz album 1945) | 1944-11-01 | Rhythm and blues | `4QLi7oDZ604cbY0WA8QpST` | [1](https://www.uncamarvy.com/JuliaLee/julialee.html) |
| Goin’ to Chicago Blues | Goin' to Chicago Blues - Remastered | Capitol 2203, August 1952 | 1952-07-02 | Rhythm and blues | `3fqkGCWqivAaOcIdOBKcQo` | [1](https://www.uncamarvy.com/JuliaLee/julialee.html) |
| When a Woman Loves a Man | When A Woman Loves A Man (O8-23-46) | Capitol 276, 1946 | 1946-08-23 | Rhythm and blues | `6W6rrkZpXOAwrntDQ8Ongv` | [1](https://www.uncamarvy.com/JuliaLee/julialee.html) |
| Lazy River | Lazy River | Capitol, 1951 | 1951-07-14 | Jump blues | `6DVzohHyzeAIDHiho2nQX0` | [1](https://www.uncamarvy.com/JuliaLee/julialee.html) |
| Lotus Blossom | Lotus Blossom | Premier, November 1945 (reissued Mercury 1946) | 1945 | Rhythm and blues | `4EWBSgkA244sKrChuapKTY` | [1](https://www.uncamarvy.com/JuliaLee/julialee.html) |
| The Glory of Love | The Glory Of Love | Capitol, 1948 | 1947-11-14 | Rhythm and blues | `0vCI7MIWnfT9TCcbZhDnTL` | [1](https://www.uncamarvy.com/JuliaLee/julialee.html) |
| Nobody Knows You When You’re Down and Out | Nobody'S Knows You When You'Re Down And Out (06-11-47) | Capitol, 1947 | 1947-06-11 | Rhythm and blues | `1bOzpZdyq2UHdqfgQdjpnU` | [1](https://www.uncamarvy.com/JuliaLee/julialee.html) |

Left out:

- Some of These Days: only an unreleased c. 1946 KC rehearsal; undated
- St. Louis Blues: only an unreleased KC rehearsal; undated
- St. James Infirmary: 1929 George E. Lee Orchestra with George Lee vocal, not Julia Lee; not searched
- Lotus Blossom (Capitol 1947-11-14 remake): Premier 1945 original used instead; Capitol Spotify copies not clearly identifiable (3:15-3:22)
- Snatch and Grab It, King Size Papa, Gotta Gimme Whatcha Got, Spinach Song, Ugly Papa, Don't Come Too Soon, ...: not in catalog

## Charles Brown

- MusicBrainz: https://musicbrainz.org/artist/dbc9229a-6fb7-43b1-9763-df1e87112a93
- Notes: Charles Brown (1922-1999), West Coast R&B/blues pianist and ballad singer. Sources: MusicBrainz release tracklists, Wikipedia discography, bsnpubs Aladdin singles list. No session-date discography for his 1949-53 Aladdin sides or the late Bullseye/Verve albums was reachable, so those are dated by album/single release year (dateIsRelease). Three Blazers sides were left out as instructed. Spotify matched where lengths agree with MB/album listings.
- Added: 14 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| ’Round Midnight | 'Round Midnight | Muse CD, 1992 | 1992 (release) | Rhythm and blues | `0DKXgTMGC8PElovThjZWnk` | [1](https://en.wikipedia.org/wiki/Charles_Brown_(musician)) [2](https://bsnpubs.com/aladdin/aladdinsingles.html) [3](https://musicbrainz.org/artist/dbc9229a-6fb7-43b1-9763-df1e87112a93) |
| How High the Moon | How High The Moon | Aladdin 3071, 1950 | 1950 (release) | Rhythm and blues | `0B51yRbMlwNL0jWceV2xtb` | [1](https://en.wikipedia.org/wiki/Charles_Brown_(musician)) [2](https://bsnpubs.com/aladdin/aladdinsingles.html) [3](https://musicbrainz.org/artist/dbc9229a-6fb7-43b1-9763-df1e87112a93) |
| There Is No Greater Love | There Is No Greater Love | Gitanes/Verve CD, 1996 | 1996 (release) | Rhythm and blues | `4I6gazVd0FVT9T7BB8jQLN` | [1](https://en.wikipedia.org/wiki/Charles_Brown_(musician)) [2](https://bsnpubs.com/aladdin/aladdinsingles.html) [3](https://musicbrainz.org/artist/dbc9229a-6fb7-43b1-9763-df1e87112a93) |
| I Got It Bad (and That Ain’t Good) | I Got It Bad And That Ain't Good | Gitanes/Verve CD, 1994 | 1994 (release) | Rhythm and blues | `2xF41zQoWMRl5z0N5HzFZv` | [1](https://en.wikipedia.org/wiki/Charles_Brown_(musician)) [2](https://bsnpubs.com/aladdin/aladdinsingles.html) [3](https://musicbrainz.org/artist/dbc9229a-6fb7-43b1-9763-df1e87112a93) |
| If I Had You | If I Had You | Gitanes/Verve CD, 1996 | 1996 (release) | Rhythm and blues | `6zbdtnHutbKxXOnabuG2Il` | [1](https://en.wikipedia.org/wiki/Charles_Brown_(musician)) [2](https://bsnpubs.com/aladdin/aladdinsingles.html) [3](https://musicbrainz.org/artist/dbc9229a-6fb7-43b1-9763-df1e87112a93) |
| The Very Thought of You | The Very Thought Of You | Gitanes/Verve CD, 1996 | 1996 (release) | Rhythm and blues | `3807mrNP2UmsLmX7JCBxX5` | [1](https://en.wikipedia.org/wiki/Charles_Brown_(musician)) [2](https://bsnpubs.com/aladdin/aladdinsingles.html) [3](https://musicbrainz.org/artist/dbc9229a-6fb7-43b1-9763-df1e87112a93) |
| When the Sun Comes Out | When The Sun Comes Out | Bullseye Blues CD, 1990 | 1990 (release) | Rhythm and blues | `6UXlwxGDYrZ2aGpKoVUI3J` | [1](https://en.wikipedia.org/wiki/Charles_Brown_(musician)) [2](https://bsnpubs.com/aladdin/aladdinsingles.html) [3](https://musicbrainz.org/artist/dbc9229a-6fb7-43b1-9763-df1e87112a93) |
| Sometimes I feel Like a Motherless Child | Sometimes I Feel Like A Motherless Child | Gitanes/Verve CD, 1998 | 1998 (release) | Rhythm and blues | `57wfswRf3wTSRIDkIxQKQn` | [1](https://en.wikipedia.org/wiki/Charles_Brown_(musician)) [2](https://bsnpubs.com/aladdin/aladdinsingles.html) [3](https://musicbrainz.org/artist/dbc9229a-6fb7-43b1-9763-df1e87112a93) |
| Nobody Knows the Trouble I’ve Seen | Nobody Knows The Trouble I've Seen | Bullseye Blues CD, 1990 | 1990 (release) | Rhythm and blues | `6oolFIN4tNkmAFmVhQAbIz` | [1](https://en.wikipedia.org/wiki/Charles_Brown_(musician)) [2](https://bsnpubs.com/aladdin/aladdinsingles.html) [3](https://musicbrainz.org/artist/dbc9229a-6fb7-43b1-9763-df1e87112a93) |
| Gloomy Sunday | Gloomy Sunday | Bullseye Blues CD, 1994 | 1994 (release) | Rhythm and blues | `168nqZpl8ihOtDiOiJUKO4` | [1](https://en.wikipedia.org/wiki/Charles_Brown_(musician)) [2](https://bsnpubs.com/aladdin/aladdinsingles.html) [3](https://musicbrainz.org/artist/dbc9229a-6fb7-43b1-9763-df1e87112a93) |
| Amazing Grace | Amazing Grace | Gitanes/Verve CD, 1994 | 1994 (release) | Rhythm and blues | `3vymYHIxAXy776PM1hTnzE` | [1](https://en.wikipedia.org/wiki/Charles_Brown_(musician)) [2](https://bsnpubs.com/aladdin/aladdinsingles.html) [3](https://musicbrainz.org/artist/dbc9229a-6fb7-43b1-9763-df1e87112a93) |
| You’ll Never Know | You'll Never Know | Gitanes/Verve CD, 1998 | 1998 (release) | Rhythm and blues | `7uFAH6t4xEEY2quI3XqVrM` | [1](https://en.wikipedia.org/wiki/Charles_Brown_(musician)) [2](https://bsnpubs.com/aladdin/aladdinsingles.html) [3](https://musicbrainz.org/artist/dbc9229a-6fb7-43b1-9763-df1e87112a93) |
| All My Life | All My Life | Bullseye Blues CD, 1990 | 1990 (release) | Rhythm and blues | `7lt3BXw2nlXZU2ypuUyimM` | [1](https://en.wikipedia.org/wiki/Charles_Brown_(musician)) [2](https://bsnpubs.com/aladdin/aladdinsingles.html) [3](https://musicbrainz.org/artist/dbc9229a-6fb7-43b1-9763-df1e87112a93) |
| Every Day I Have the Blues | Everyday I Have The Blues | Gitanes/Verve CD, 1996 | 1996 (release) | Rhythm and blues | `5XC4iHPxlhErk4D5GR3bic` | [1](https://en.wikipedia.org/wiki/Charles_Brown_(musician)) [2](https://bsnpubs.com/aladdin/aladdinsingles.html) [3](https://musicbrainz.org/artist/dbc9229a-6fb7-43b1-9763-df1e87112a93) |

Left out:

- Please Be Kind (Aladdin 3030, 1949): no Spotify match
- Route 66 / Cottage for Sale / One for My Baby (One More for the Road (1986)): no Spotify match of the album takes (only a different 1960s Cottage for Sale on Boss of the Blues, undated)
- A Sunday Kind of Love (These Blues (1994)): no Spotify match
- The Christmas Song / Winter Wonderland (Please Come Home for Christmas): no Spotify match
- Since I Fell for You / Blueberry Hill (Boss of the Blues): not searched (budget), undated compilation
- Dedicated to You / Until the Real Thing Comes Along / Good Night My Love / There Is No Greater Love / Rocks in My Bed / How Deep Is the Ocean / If I Had You / It Had to Be You / More Than You Know / When Your Lover Has Gone / I Surrender Dear / I Cried for You / St. Louis Blues / Talk of the Town / My Silent Love / P.S. I Love You (Johnny Moore's Three Blazers (1945-47, 1953) or unreleased Aladdin sides): Three Blazers credits or undated; excluded per brief
- All My Life (Aladdin RR1649) (Aladdin 3200 (unissued)): unissued, undated
- other sides (Trouble Blues, Driftin' Blues, Black Night, Merry Christmas Baby...): not in catalog

## Charles Brown (follow-up pass)

- MusicBrainz: https://musicbrainz.org/artist/dbc9229a-6fb7-43b1-9763-df1e87112a93
- Notes: Follow-up pass. Mainstream label discography (bsnpubs PDF) gives Boss of the Blues (56007, 1964: Since I Fell for You, Days of Wine and Roses, More, My Secret/Silent Love) and Ballads My Way (56035, 1965: Blueberry Hill, Cottage for Sale, Don't Take Your Love from Me, Glory of Love). No session dates exist, so release years with dateIsRelease. Spotify has the 1991 Mainstream CD Boss of the Blues (compilation of both LPs) with lengths matching. Since I Fell for You/Blueberry Hill/Cottage for Sale/Silent Night added; the rest not on Spotify.
- Added: 4 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Since I Fell for You | Since I Fell For You | Mainstream 56007 LP, 1964 | 1964 | Rhythm and blues | `5ssT98JOzudfzHfHD89zPC` | [1](https://www.bsnpubs.com/new/mainstream.pdf) [2](https://en.wikipedia.org/wiki/Charles_Brown_(musician)) |
| Silent Night, Holy Night | Silent Night | Bullseye Blues, 1994 | 1994 | Rhythm and blues | `4VIiTeQmZ5WZMQVhQMsITT` | [1](https://musicbrainz.org/artist/dbc9229a-6fb7-43b1-9763-df1e87112a93) [2](https://en.wikipedia.org/wiki/Charles_Brown_(musician)) |
| Blueberry Hill | Blueberry Hill | Mainstream 56035 LP, 1965 | 1965 | Rhythm and blues | `0vAvwZgexKGO3VOtmZjdAh` | [1](https://www.bsnpubs.com/new/mainstream.pdf) [2](https://en.wikipedia.org/wiki/Charles_Brown_(musician)) |
| Cottage for Sale | Cottage For Sale | Mainstream 56035 LP, 1965 | 1965 | Rhythm and blues | `1aokG1YmoulSgie5G46zFW` | [1](https://www.bsnpubs.com/new/mainstream.pdf) [2](https://en.wikipedia.org/wiki/Charles_Brown_(musician)) |

Left out:

- Days of Wine and Roses (Boss of the Blues, Mainstream 1964): no Spotify match (searched 1964)
- More (Boss of the Blues, Mainstream 1964): no Spotify match (only More Than You Know)
- Don't Take Your Love from Me (Ballads My Way, Mainstream 1965): no Spotify match
- The Glory of Love (Ballads My Way, Mainstream 1965): not found on Spotify (query returned nothing)
- My Silent Love (1964) (Boss of the Blues): Mainstream discography says "My Secret Love"; title uncertain, and the Spotify match is the 1940s Three Blazers side; not searched
- Willow Weep for Me, Never Let Me Go, Gee Baby Ain't I Good to You, For You, P.S. I Love You, That Old Feeling, It Had to Be You, More Than You Know, I Cried for You etc. (1990s-2000s compilation copies) (various): undated compilation copies (some Three Blazers-era), not searched

## Etta James

- MusicBrainz: https://musicbrainz.org/artist/e22d2f66-881e-41ca-9356-544697ee5f90
- Notes: Etta James (1938-2012). MusicBrainz release tracklists plus Wikipedia album pages. Dated by session where Wikipedia gives one (Sings for Lovers, June 27-29, 1962); other albums by release year/date (dateIsRelease). Spotify matched on album plus length against MusicBrainz. Compilation copies used where the album itself is not on Spotify (Sings for Lovers tracks come from These Foolish Things 1995, The Essential Etta James and Love Songs; lengths agree with the LP).
- Added: 46 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Body and Soul | Body And Soul | Private Music, 1994 | 1994-03-15 (release) | Vocal jazz | `2ZXZckgFQKCWrGC5jfRxHR` | [1](https://musicbrainz.org/artist/e22d2f66-881e-41ca-9356-544697ee5f90) [2](https://en.wikipedia.org/wiki/Etta_James_Sings_for_Lovers) [3](https://en.wikipedia.org/wiki/Blue_Gardenia_(album)) |
| My Funny Valentine | My Funny Valentine | Private Music, 1995 | 1995-05-09 (release) | Vocal jazz | `3oWehpbs7Xa6BjCW1ldtnB` | [1](https://musicbrainz.org/artist/e22d2f66-881e-41ca-9356-544697ee5f90) [2](https://en.wikipedia.org/wiki/Etta_James_Sings_for_Lovers) [3](https://en.wikipedia.org/wiki/Blue_Gardenia_(album)) |
| Lover Man (Oh, Where Can You Be?) | Lover Man (Oh, Where Can You Be?) | Private Music, 1994 | 1994-03-15 (release) | Vocal jazz | `60rdfedFetSMJbCdmAumSj` | [1](https://musicbrainz.org/artist/e22d2f66-881e-41ca-9356-544697ee5f90) [2](https://en.wikipedia.org/wiki/Etta_James_Sings_for_Lovers) [3](https://en.wikipedia.org/wiki/Blue_Gardenia_(album)) |
| Willow Weep for Me | Willow Weep for Me | Private Music, 1995 | 1995-05-09 (release) | Vocal jazz | `7JQJWgDwbhAZmDKltyfkvF` | [1](https://musicbrainz.org/artist/e22d2f66-881e-41ca-9356-544697ee5f90) [2](https://en.wikipedia.org/wiki/Etta_James_Sings_for_Lovers) [3](https://en.wikipedia.org/wiki/Blue_Gardenia_(album)) |
| The Man I Love | The Man I Love | Private Music, 1994 | 1994-03-15 (release) | Vocal jazz | `0rXZu998CXslEpwhxdHzeu` | [1](https://musicbrainz.org/artist/e22d2f66-881e-41ca-9356-544697ee5f90) [2](https://en.wikipedia.org/wiki/Etta_James_Sings_for_Lovers) [3](https://en.wikipedia.org/wiki/Blue_Gardenia_(album)) |
| Embraceable You | Embraceable You | Private Music, 1994 | 1994-03-15 (release) | Vocal jazz | `3QrX8iWwiFYhs2qzm8wno4` | [1](https://musicbrainz.org/artist/e22d2f66-881e-41ca-9356-544697ee5f90) [2](https://en.wikipedia.org/wiki/Etta_James_Sings_for_Lovers) [3](https://en.wikipedia.org/wiki/Blue_Gardenia_(album)) |
| Tenderly | Tenderly | Private Music, 1999 | 1999 (release) | Vocal jazz | `6Mo7LMSX1jPXiTw5pndp7X` | [1](https://musicbrainz.org/artist/e22d2f66-881e-41ca-9356-544697ee5f90) [2](https://en.wikipedia.org/wiki/Etta_James_Sings_for_Lovers) [3](https://en.wikipedia.org/wiki/Blue_Gardenia_(album)) |
| These Foolish Things | These Foolish Things (Remind Me Of You) | Argo, 1962 | 1962-06 | Vocal jazz | `50185qbM6fjQL0qOHdFVXM` | [1](https://musicbrainz.org/artist/e22d2f66-881e-41ca-9356-544697ee5f90) [2](https://en.wikipedia.org/wiki/Etta_James_Sings_for_Lovers) [3](https://en.wikipedia.org/wiki/Blue_Gardenia_(album)) |
| These Foolish Things | These Foolish Things | Private Music, 2001 | 2001-08-21 (release) | Vocal jazz | `2xn7VxfgGkzE1pUp3FjgGx` | [1](https://musicbrainz.org/artist/e22d2f66-881e-41ca-9356-544697ee5f90) [2](https://en.wikipedia.org/wiki/Etta_James_Sings_for_Lovers) [3](https://en.wikipedia.org/wiki/Blue_Gardenia_(album)) |
| Night and Day | Night and Day | Private Music, 1995 | 1995-05-09 (release) | Vocal jazz | `1V1UohdIaiSBGb8h5hFBmF` | [1](https://musicbrainz.org/artist/e22d2f66-881e-41ca-9356-544697ee5f90) [2](https://en.wikipedia.org/wiki/Etta_James_Sings_for_Lovers) [3](https://en.wikipedia.org/wiki/Blue_Gardenia_(album)) |
| Don’t Blame Me | Don't Blame Me | Argo, 1962 | 1962-06 | Vocal jazz | `10yE0tl8IuL7XF5G2NkULf` | [1](https://musicbrainz.org/artist/e22d2f66-881e-41ca-9356-544697ee5f90) [2](https://en.wikipedia.org/wiki/Etta_James_Sings_for_Lovers) [3](https://en.wikipedia.org/wiki/Blue_Gardenia_(album)) |
| Don’t Blame Me | Don't Blame Me | Private Music, 2001 | 2001-08-21 (release) | Vocal jazz | `1rPQnJq6JrUIvTwJvAqLrY` | [1](https://musicbrainz.org/artist/e22d2f66-881e-41ca-9356-544697ee5f90) [2](https://en.wikipedia.org/wiki/Etta_James_Sings_for_Lovers) [3](https://en.wikipedia.org/wiki/Blue_Gardenia_(album)) |
| You Go to My Head | You Go to My Head | Private Music, 1999 | 1999 (release) | Vocal jazz | `4je35Mcugmg0ArxriQy1us` | [1](https://musicbrainz.org/artist/e22d2f66-881e-41ca-9356-544697ee5f90) [2](https://en.wikipedia.org/wiki/Etta_James_Sings_for_Lovers) [3](https://en.wikipedia.org/wiki/Blue_Gardenia_(album)) |
| How Deep Is the Ocean? | How Deep Is The Ocean | Private Music, 1994 | 1994-03-15 (release) | Vocal jazz | `7bZ3zm99UcPP8ree9Zu1z6` | [1](https://musicbrainz.org/artist/e22d2f66-881e-41ca-9356-544697ee5f90) [2](https://en.wikipedia.org/wiki/Etta_James_Sings_for_Lovers) [3](https://en.wikipedia.org/wiki/Blue_Gardenia_(album)) |
| Come Rain or Come Shine | Come Rain or Come Shine | Private Music, 2001 | 2001-08-21 (release) | Vocal jazz | `2b8P0I13g46oyi1CdJksrt` | [1](https://musicbrainz.org/artist/e22d2f66-881e-41ca-9356-544697ee5f90) [2](https://en.wikipedia.org/wiki/Etta_James_Sings_for_Lovers) [3](https://en.wikipedia.org/wiki/Blue_Gardenia_(album)) |
| There Is No Greater Love | There is No Greater Love | Private Music, 2001 | 2001-08-21 (release) | Vocal jazz | `0fNWkr5ULBL5uXZLFqZUTb` | [1](https://musicbrainz.org/artist/e22d2f66-881e-41ca-9356-544697ee5f90) [2](https://en.wikipedia.org/wiki/Etta_James_Sings_for_Lovers) [3](https://en.wikipedia.org/wiki/Blue_Gardenia_(album)) |
| You Don’t Know What Love Is | You Don't Know What Love Is | Private Music, 1999 | 1999 (release) | Vocal jazz | `0e1PSWKfYoABB2Y2WPxQdG` | [1](https://musicbrainz.org/artist/e22d2f66-881e-41ca-9356-544697ee5f90) [2](https://en.wikipedia.org/wiki/Etta_James_Sings_for_Lovers) [3](https://en.wikipedia.org/wiki/Blue_Gardenia_(album)) |
| Love Is Here to Stay | Love Is Here to Stay | Private Music, 1995 | 1995-05-09 (release) | Vocal jazz | `1Of1JJCziFdlqP027EZygI` | [1](https://musicbrainz.org/artist/e22d2f66-881e-41ca-9356-544697ee5f90) [2](https://en.wikipedia.org/wiki/Etta_James_Sings_for_Lovers) [3](https://en.wikipedia.org/wiki/Blue_Gardenia_(album)) |
| I Got It Bad (and That Ain’t Good) | I Got It Bad and That Ain't Good | Private Music, 1999 | 1999 (release) | Vocal jazz | `0OuE0MikI7KdnfUjtLPtwS` | [1](https://musicbrainz.org/artist/e22d2f66-881e-41ca-9356-544697ee5f90) [2](https://en.wikipedia.org/wiki/Etta_James_Sings_for_Lovers) [3](https://en.wikipedia.org/wiki/Blue_Gardenia_(album)) |
| The Nearness of You | The Nearness of You | Private Music, 1995 | 1995-05-09 (release) | Vocal jazz | `5b3VYzRiKHNBUUzVA7UrjE` | [1](https://musicbrainz.org/artist/e22d2f66-881e-41ca-9356-544697ee5f90) [2](https://en.wikipedia.org/wiki/Etta_James_Sings_for_Lovers) [3](https://en.wikipedia.org/wiki/Blue_Gardenia_(album)) |
| Someone to Watch Over Me | Someone To Watch Over Me | Argo, 1962 | 1962-06 | Vocal jazz | `2nynqzxUMVxAlSKrYWXRl1` | [1](https://musicbrainz.org/artist/e22d2f66-881e-41ca-9356-544697ee5f90) [2](https://en.wikipedia.org/wiki/Etta_James_Sings_for_Lovers) [3](https://en.wikipedia.org/wiki/Blue_Gardenia_(album)) |
| Someone to Watch Over Me | Someone to Watch Over Me | Private Music, 1995 | 1995-05-09 (release) | Vocal jazz | `4jB5ylC1nWUVUt9pNH6YG0` | [1](https://musicbrainz.org/artist/e22d2f66-881e-41ca-9356-544697ee5f90) [2](https://en.wikipedia.org/wiki/Etta_James_Sings_for_Lovers) [3](https://en.wikipedia.org/wiki/Blue_Gardenia_(album)) |
| My Old Flame | My Old Flame | Private Music, 1999 | 1999 (release) | Vocal jazz | `2gxgEZkZvCQUsI386ym995` | [1](https://musicbrainz.org/artist/e22d2f66-881e-41ca-9356-544697ee5f90) [2](https://en.wikipedia.org/wiki/Etta_James_Sings_for_Lovers) [3](https://en.wikipedia.org/wiki/Blue_Gardenia_(album)) |
| Don’t Get Around Much Anymore | Don't Get Around Much Anymore | Argo, 1961 | 1961 | Vocal jazz | `2uwsVhs7pgu8kNcxRT3WqO` | [1](https://musicbrainz.org/artist/e22d2f66-881e-41ca-9356-544697ee5f90) [2](https://en.wikipedia.org/wiki/Etta_James_Sings_for_Lovers) [3](https://en.wikipedia.org/wiki/Blue_Gardenia_(album)) |
| The Very Thought of You | The Very Thought Of You | Private Music, 1994 | 1994-03-15 (release) | Vocal jazz | `4OJ061f55i854srYFpDsfp` | [1](https://musicbrainz.org/artist/e22d2f66-881e-41ca-9356-544697ee5f90) [2](https://en.wikipedia.org/wiki/Etta_James_Sings_for_Lovers) [3](https://en.wikipedia.org/wiki/Blue_Gardenia_(album)) |
| Time After Time | Time After Time | Private Music, 1995 | 1995-05-09 (release) | Vocal jazz | `3MPimNuhHFqkTJmlLp5VdS` | [1](https://musicbrainz.org/artist/e22d2f66-881e-41ca-9356-544697ee5f90) [2](https://en.wikipedia.org/wiki/Etta_James_Sings_for_Lovers) [3](https://en.wikipedia.org/wiki/Blue_Gardenia_(album)) |
| Don’t Worry ’Bout Me | Don't Worry 'Bout Me | Private Music, 2001 | 2001-08-21 (release) | Vocal jazz | `2MCB5rbCvcmYcNmEji36ge` | [1](https://musicbrainz.org/artist/e22d2f66-881e-41ca-9356-544697ee5f90) [2](https://en.wikipedia.org/wiki/Etta_James_Sings_for_Lovers) [3](https://en.wikipedia.org/wiki/Blue_Gardenia_(album)) |
| Imagination | Imagination | Private Music, 1995 | 1995-05-09 (release) | Vocal jazz | `4cWMFh4aZ7W3rzzSd42OoG` | [1](https://musicbrainz.org/artist/e22d2f66-881e-41ca-9356-544697ee5f90) [2](https://en.wikipedia.org/wiki/Etta_James_Sings_for_Lovers) [3](https://en.wikipedia.org/wiki/Blue_Gardenia_(album)) |
| I Only Have Eyes for You | I Only Have Eyes for You | Private Music, 1999 | 1999 (release) | Vocal jazz | `36TML8l38K2u9KP5CZ21ER` | [1](https://musicbrainz.org/artist/e22d2f66-881e-41ca-9356-544697ee5f90) [2](https://en.wikipedia.org/wiki/Etta_James_Sings_for_Lovers) [3](https://en.wikipedia.org/wiki/Blue_Gardenia_(album)) |
| Don’t Explain | Don't Explain | Private Music, 1994 | 1994-03-15 (release) | Vocal jazz | `3FJdw04dJElXuydorpWoJ9` | [1](https://musicbrainz.org/artist/e22d2f66-881e-41ca-9356-544697ee5f90) [2](https://en.wikipedia.org/wiki/Etta_James_Sings_for_Lovers) [3](https://en.wikipedia.org/wiki/Blue_Gardenia_(album)) |
| Love Letters | Love Letters | Private Music, 2001 | 2001-08-21 (release) | Vocal jazz | `2DEmcs9d0k8f99xrv9q6xs` | [1](https://musicbrainz.org/artist/e22d2f66-881e-41ca-9356-544697ee5f90) [2](https://en.wikipedia.org/wiki/Etta_James_Sings_for_Lovers) [3](https://en.wikipedia.org/wiki/Blue_Gardenia_(album)) |
| Good Morning Heartache | Good Morning Heartache | Private Music, 1999 | 1999 (release) | Vocal jazz | `3J5vqGakCFlGnPnd7KR7MU` | [1](https://musicbrainz.org/artist/e22d2f66-881e-41ca-9356-544697ee5f90) [2](https://en.wikipedia.org/wiki/Etta_James_Sings_for_Lovers) [3](https://en.wikipedia.org/wiki/Blue_Gardenia_(album)) |
| You’ve Changed | You've Changed | Private Music, 1994 | 1994-03-15 (release) | Vocal jazz | `3XkSisRatTRuDY9tkwwuOD` | [1](https://musicbrainz.org/artist/e22d2f66-881e-41ca-9356-544697ee5f90) [2](https://en.wikipedia.org/wiki/Etta_James_Sings_for_Lovers) [3](https://en.wikipedia.org/wiki/Blue_Gardenia_(album)) |
| The Masquerade Is Over | (I'm Afraid) The Masquerade Is Over | Private Music, 1994 | 1994-03-15 (release) | Vocal jazz | `3jxbmuhXNOHbkSyF3RikLm` | [1](https://musicbrainz.org/artist/e22d2f66-881e-41ca-9356-544697ee5f90) [2](https://en.wikipedia.org/wiki/Etta_James_Sings_for_Lovers) [3](https://en.wikipedia.org/wiki/Blue_Gardenia_(album)) |
| Cry Me a River | Cry Me a River | Private Music, 2001 | 2001-08-21 (release) | Vocal jazz | `66HLqyGFdBTZHIGsft21KE` | [1](https://musicbrainz.org/artist/e22d2f66-881e-41ca-9356-544697ee5f90) [2](https://en.wikipedia.org/wiki/Etta_James_Sings_for_Lovers) [3](https://en.wikipedia.org/wiki/Blue_Gardenia_(album)) |
| Dream | Dream | Argo, 1961 | 1961 | Vocal jazz | `1nZucMcT5L8ad0oeIvLPxe` | [1](https://musicbrainz.org/artist/e22d2f66-881e-41ca-9356-544697ee5f90) [2](https://en.wikipedia.org/wiki/Etta_James_Sings_for_Lovers) [3](https://en.wikipedia.org/wiki/Blue_Gardenia_(album)) |
| Teach Me Tonight | Teach Me Tonight | Private Music, 1995 | 1995-05-09 (release) | Vocal jazz | `5ugDiAZAD1fz8ES7RSsQba` | [1](https://musicbrainz.org/artist/e22d2f66-881e-41ca-9356-544697ee5f90) [2](https://en.wikipedia.org/wiki/Etta_James_Sings_for_Lovers) [3](https://en.wikipedia.org/wiki/Blue_Gardenia_(album)) |
| I’ll Be Seeing You | I'll Be Seeing You | Private Music, 1994 | 1994-03-15 (release) | Vocal jazz | `57VkJ2Z7oELU3udY4iBH0c` | [1](https://musicbrainz.org/artist/e22d2f66-881e-41ca-9356-544697ee5f90) [2](https://en.wikipedia.org/wiki/Etta_James_Sings_for_Lovers) [3](https://en.wikipedia.org/wiki/Blue_Gardenia_(album)) |
| Fools Rush In (Where Angels Fear to Tread) | Fools Rush In - Where Angels Fear to Tread | Argo, 1962 | 1962-06 | Vocal jazz | `5MVlFGoBArEqXaxT9Caock` | [1](https://musicbrainz.org/artist/e22d2f66-881e-41ca-9356-544697ee5f90) [2](https://en.wikipedia.org/wiki/Etta_James_Sings_for_Lovers) [3](https://en.wikipedia.org/wiki/Blue_Gardenia_(album)) |
| My Man | My Man | Private Music, 2001 | 2001-08-21 (release) | Vocal jazz | `0j9gwBzUlADHWuBG6djpsR` | [1](https://musicbrainz.org/artist/e22d2f66-881e-41ca-9356-544697ee5f90) [2](https://en.wikipedia.org/wiki/Etta_James_Sings_for_Lovers) [3](https://en.wikipedia.org/wiki/Blue_Gardenia_(album)) |
| Don’t Take Your Love from Me | Don't Take Your Love From Me | Argo, 1962 | 1962-06 | Vocal jazz | `4PxnHUNdDnrbuxO2IBmRli` | [1](https://musicbrainz.org/artist/e22d2f66-881e-41ca-9356-544697ee5f90) [2](https://en.wikipedia.org/wiki/Etta_James_Sings_for_Lovers) [3](https://en.wikipedia.org/wiki/Blue_Gardenia_(album)) |
| Say It Isn’t So | Say It Isn't So | Private Music, 1999 | 1999 (release) | Vocal jazz | `2zW8ZeQMvxeh4gCUUNOP0u` | [1](https://musicbrainz.org/artist/e22d2f66-881e-41ca-9356-544697ee5f90) [2](https://en.wikipedia.org/wiki/Etta_James_Sings_for_Lovers) [3](https://en.wikipedia.org/wiki/Blue_Gardenia_(album)) |
| Prisoner of Love | Prisoner Of Love | Argo, 1962 | 1962-06 | Vocal jazz | `3MFDwYavyvqPkFd4s53YuK` | [1](https://musicbrainz.org/artist/e22d2f66-881e-41ca-9356-544697ee5f90) [2](https://en.wikipedia.org/wiki/Etta_James_Sings_for_Lovers) [3](https://en.wikipedia.org/wiki/Blue_Gardenia_(album)) |
| One for My Baby (And One More for the Road) | One For My Baby (And One More For The Road) | Argo, 1961 | 1961 | Vocal jazz | `6V7aCXF7eO91mAcmOBFByr` | [1](https://musicbrainz.org/artist/e22d2f66-881e-41ca-9356-544697ee5f90) [2](https://en.wikipedia.org/wiki/Etta_James_Sings_for_Lovers) [3](https://en.wikipedia.org/wiki/Blue_Gardenia_(album)) |
| Trust in Me | Trust In Me | Argo, 1960 | 1960 | Rhythm and blues | `5Zu9mG353GB3p26t7M5AmR` | [1](https://musicbrainz.org/artist/e22d2f66-881e-41ca-9356-544697ee5f90) [2](https://en.wikipedia.org/wiki/Etta_James_Sings_for_Lovers) [3](https://en.wikipedia.org/wiki/Blue_Gardenia_(album)) |
| Don’t Go to Strangers | Don't Go to Strangers | Private Music, 1995 | 1995-05-09 (release) | Vocal jazz | `33k8NQGdoLsrnH6hur3JQk` | [1](https://musicbrainz.org/artist/e22d2f66-881e-41ca-9356-544697ee5f90) [2](https://en.wikipedia.org/wiki/Etta_James_Sings_for_Lovers) [3](https://en.wikipedia.org/wiki/Blue_Gardenia_(album)) |

Left out:

- At Last / A Sunday Kind of Love / Stormy Weather (At Last! 1960): already in catalog (Etta James 1960)
- It Could Happen to You (Etta James Sings for Lovers 1962): no Spotify match
- At Last (1999 and 2001 live versions) (Heart of a Woman / Burnin' Down the House): different later versions, not searched
- That's All / Be My Love / Misty / Lover Man 1986 / The Man I Love 1970 / St. Louis Blues 1974 / Christmas songs 1998 / Try a Little Tenderness / Prelude to a Kiss / My Man 1998 / You Are My Sunshine / For All We Know (1960s-2000 compilations and LPs): undated or not searched (budget); skipped
- other sides (I'd Rather Go Blind, Tell Mama, Something's Got a Hold on Me...): not in catalog

## Etta James (follow-up pass)

- MusicBrainz: https://musicbrainz.org/artist/e22d2f66-881e-41ca-9356-544697ee5f90
- Notes: Follow-up pass. Sources: MusicBrainz release tracklists (12 Songs of Christmas, The Heart of a Woman, Come a Little Closer recording search), Wikipedia (Etta James discography, Tell Mama). Added six catalog Christmas songs from the 1998 Private Music album (dated by release, no session dates found), the 1999 At Last remake and the 1974 Chess St. Louis Blues. Misty and That's All/Be My Love rejected. Genre: Christmas album and St. Louis Blues as Rhythm and blues, At Last remake as Vocal jazz like the other Heart of a Woman tracks.
- Added: 8 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| St. Louis Blues | St. Louis Blues | Chess, 1974 | 1974 | Rhythm and blues | `5VO7DVgGvlWaqD4HAIsrpV` | [1](https://musicbrainz.org/release-group/8f2a458d-9f68-3dd8-a79a-9a9555fc09db) |
| The Christmas Song | The Christmas Song (Chestnuts Roasting On An Open Fire) | Private Music, 1998-10-13 | 1998 (release) | Rhythm and blues | `1ZQYSW7SF25RKogzXqf3tY` | [1](https://musicbrainz.org/release/d8bde220-e3b2-4d89-8230-b542fd07bf66) [2](https://en.wikipedia.org/wiki/Etta_James_discography) |
| Winter Wonderland | Winter Wonderland | Private Music, 1998-10-13 | 1998 (release) | Rhythm and blues | `35O1WsDB5dudbGuidDcV05` | [1](https://musicbrainz.org/release/d8bde220-e3b2-4d89-8230-b542fd07bf66) [2](https://en.wikipedia.org/wiki/Etta_James_discography) |
| White Christmas | White Christmas | Private Music, 1998-10-13 | 1998 (release) | Rhythm and blues | `6BzBCLFUzwVcis4YLbvq2v` | [1](https://musicbrainz.org/release/d8bde220-e3b2-4d89-8230-b542fd07bf66) [2](https://en.wikipedia.org/wiki/Etta_James_discography) |
| Santa Claus Is Coming to Town | Santa Claus Is Coming To Town | Private Music, 1998-10-13 | 1998 (release) | Rhythm and blues | `7F4ofEQJIYuWsKSCZNfbbd` | [1](https://musicbrainz.org/release/d8bde220-e3b2-4d89-8230-b542fd07bf66) [2](https://en.wikipedia.org/wiki/Etta_James_discography) |
| Have Yourself a Merry Little Christmas | Have Yourself A Merry Little Christmas | Private Music, 1998-10-13 | 1998 (release) | Rhythm and blues | `07aXjW0L307xKgaw35mXqd` | [1](https://musicbrainz.org/release/d8bde220-e3b2-4d89-8230-b542fd07bf66) [2](https://en.wikipedia.org/wiki/Etta_James_discography) |
| Silent Night, Holy Night | Silent Night | Private Music, 1998-10-13 | 1998 (release) | Rhythm and blues | `40tvi2yrb54JijxTMeek01` | [1](https://musicbrainz.org/release/d8bde220-e3b2-4d89-8230-b542fd07bf66) [2](https://en.wikipedia.org/wiki/Etta_James_discography) |
| At Last | At Last | Private Music, 1999-06-28 | 1999 | Vocal jazz | `4DiGcf7Gi5A2cFE8FB1l4B` | [1](https://musicbrainz.org/release/cc50ebbc-b224-406e-aa31-54d860630891) |

Left out:

- Misty (Tell Mama: The Complete Muscle Shoals Sessions (2001)): Spotify match exists (51um6xFoz1ZaUxuyabHXKX, 3:15) but the Muscle Shoals sessions span Aug 1967-Aug 1968 and no date for this track was found (undated)
- That's All (Modern/Kent 1955-62): different song with the same title (Etta's own R&B number, 2:13), not Brandt/Haymes standard
- Be My Love (?): no Etta James recording found in MusicBrainz
- Christmas tracks not in catalog (Jingle Bells, Merry Christmas Baby, Little Drummer Boy, Joy to the World, O Holy Night) (12 Songs of Christmas): not in catalog

## Sil Austin

- MusicBrainz: https://musicbrainz.org/artist/f8a10e22-e902-41d8-bc60-39562c4b1427
- Notes: Sil Austin (1929-2001), Mercury honking-tenor R&B and ballad instrumentalist. MusicBrainz release groups plus Wikipedia; no session-date discography was reachable, so Pretty for the People (1959) is dated by release year. The 1957 singles are not catalog tunes. Danny Boy: LP version 3:52 matches MB 3:50 (the 2:51 singles version was not used).
- Added: 7 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Summertime | Summertime | Mercury LP, 1959 | 1959 (release) | Rhythm and blues | `52RNZ5CwjQr4NhlyEjRN8h` | [1](https://musicbrainz.org/artist/f8a10e22-e902-41d8-bc60-39562c4b1427) [2](https://en.wikipedia.org/wiki/Sil_Austin) |
| I Can’t Get Started (with You) | I Can't Get Started with You | Mercury LP, 1959 | 1959 (release) | Rhythm and blues | `1CrECY2P9lT4fLIGJ0Zyla` | [1](https://musicbrainz.org/artist/f8a10e22-e902-41d8-bc60-39562c4b1427) [2](https://en.wikipedia.org/wiki/Sil_Austin) |
| My Foolish Heart | My Foolish Heart | Mercury LP, 1959 | 1959 (release) | Rhythm and blues | `3ryHsWn22bydJlvkoBBjPd` | [1](https://musicbrainz.org/artist/f8a10e22-e902-41d8-bc60-39562c4b1427) [2](https://en.wikipedia.org/wiki/Sil_Austin) |
| It’s the Talk of the Town | It's the Talk of the Town | Mercury LP, 1959 | 1959 (release) | Rhythm and blues | `4ZetnYKGHxcLq7ivo9AQ1H` | [1](https://musicbrainz.org/artist/f8a10e22-e902-41d8-bc60-39562c4b1427) [2](https://en.wikipedia.org/wiki/Sil_Austin) |
| Ruby | Ruby | Mercury LP, 1959 | 1959 (release) | Rhythm and blues | `3TaAAvl8L6kH00K7OHvnVo` | [1](https://musicbrainz.org/artist/f8a10e22-e902-41d8-bc60-39562c4b1427) [2](https://en.wikipedia.org/wiki/Sil_Austin) |
| Danny Boy | Danny Boy | Mercury LP, 1959 | 1959 (release) | Rhythm and blues | `7JplKksQcOsscm6NveGZ66` | [1](https://musicbrainz.org/artist/f8a10e22-e902-41d8-bc60-39562c4b1427) [2](https://en.wikipedia.org/wiki/Sil_Austin) |
| Prisoner of Love | Prisoner of Love | Mercury LP, 1959 | 1959 (release) | Rhythm and blues | `1UScumv6SKcudAlq65PIt2` | [1](https://musicbrainz.org/artist/f8a10e22-e902-41d8-bc60-39562c4b1427) [2](https://en.wikipedia.org/wiki/Sil_Austin) |

Left out:

- I'll Walk Alone (Plays Pretty for the People): no Spotify match (not on the reissue search)
- Stardust (Plays Pretty for the People): no Spotify match
- Autumn Leaves / Back in Your Own Back Yard / Nature Boy / September Song (Plays Pretty Melodies of the World (Mercury, 1964)): no Spotify match for the 1964 album
- Red Sails in the Sunset (Plays Pretty Melodies of the World (1964)): only a 2026 compilation track (2:16 vs 2:25 on LP), take uncertain
- Harlem Nocturne (MB lists it): only on compilations, undated, not searched
- other sides (Slow Walk, Danny Boy 1950s singles etc.): not in catalog

## Slim Gaillard

- MusicBrainz: https://musicbrainz.org/artist/48b82408-3db2-4a96-bd97-129fbdeddfc4
- Notes: Slim Gaillard (1911-1991), jive vocalist/guitarist/pianist, Slim & Slam duo with Slam Stewart (1938-42). Sources: MusicBrainz tracklists and the track labels of the Complete Jazz Series reissues on Spotify (which print session dates). No printed discography was reachable, so most dates rest on those reissue labels; the 1938 Slim and Slam sides are Vocalion. The Flat Foot Floogie is already in the catalog.
- Added: 15 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| St. Louis Blues | St. Louis Blues (01-24-52) | Mercury/Clef, 1952 | 1952-01-24 | Jump blues | `1OafdoH3o48cXweJKQOr5P` | [1](https://musicbrainz.org/artist/48b82408-3db2-4a96-bd97-129fbdeddfc4) [2](https://musicbrainz.org/work/5e66dc31-15fe-3c1b-a5ae-44ac512673b1) |
| How High the Moon | How High The Moon | LP, 1959 | 1959 (release) | Mainstream jazz | `42TEhlxkOFgLi0Gp0adUbE` | [1](https://musicbrainz.org/artist/48b82408-3db2-4a96-bd97-129fbdeddfc4) [2](https://musicbrainz.org/work/5e66dc31-15fe-3c1b-a5ae-44ac512673b1) |
| Oh, Lady Be Good! | Oh, Lady Be Good | Vocalion, 1938 | 1938 | Swing | `588O0usSmRAUYlVCxSH7lD` | [1](https://musicbrainz.org/artist/48b82408-3db2-4a96-bd97-129fbdeddfc4) [2](https://musicbrainz.org/work/5e66dc31-15fe-3c1b-a5ae-44ac512673b1) |
| Don’t Blame Me | Don't Blame Me | Melodisc, 1945 | 1945 | Swing | `2IJOAK2W4KzFFygvlHtDMx` | [1](https://musicbrainz.org/artist/48b82408-3db2-4a96-bd97-129fbdeddfc4) [2](https://musicbrainz.org/work/5e66dc31-15fe-3c1b-a5ae-44ac512673b1) |
| Don’t Blame Me | Don't Blame Me | LP, 1959 | 1959 (release) | Mainstream jazz | `2TizglFaobMxtk22ZuCCHl` | [1](https://musicbrainz.org/artist/48b82408-3db2-4a96-bd97-129fbdeddfc4) [2](https://musicbrainz.org/work/5e66dc31-15fe-3c1b-a5ae-44ac512673b1) |
| I Love You | I Love You | LP, 1959 | 1959 (release) | Mainstream jazz | `0USlLxChcoZfgbLmydxh22` | [1](https://musicbrainz.org/artist/48b82408-3db2-4a96-bd97-129fbdeddfc4) [2](https://musicbrainz.org/work/5e66dc31-15fe-3c1b-a5ae-44ac512673b1) |
| Blue Skies | Blue Skies (10-23-39) | Vocalion, 1939 (unconfirmed) | 1939-10-23 | Swing | `5ckLcMKRiwmG2xFXvFJLSQ` | [1](https://musicbrainz.org/artist/48b82408-3db2-4a96-bd97-129fbdeddfc4) [2](https://musicbrainz.org/work/5e66dc31-15fe-3c1b-a5ae-44ac512673b1) |
| I Can’t Give You Anything but Love | I Can't Give You Anything But Love (07-?-52) | Mercury/Clef, 1952 | 1952-07 | Jump blues | `30NlpIVQrUDS6j1gbRt850` | [1](https://musicbrainz.org/artist/48b82408-3db2-4a96-bd97-129fbdeddfc4) [2](https://musicbrainz.org/work/5e66dc31-15fe-3c1b-a5ae-44ac512673b1) |
| I Only Have Eyes for You | I Only Have Eyes For You (01-?-52) | Mercury/Clef, 1952 | 1952-01 | Jump blues | `1EwSBLVK9is3WzFKuTJb1B` | [1](https://musicbrainz.org/artist/48b82408-3db2-4a96-bd97-129fbdeddfc4) [2](https://musicbrainz.org/work/5e66dc31-15fe-3c1b-a5ae-44ac512673b1) |
| I’m in the Mood for Love | I'm In The Mood for Love (12-?-53) | Mercury/Clef, 1953 | 1953-12 | Jump blues | `1gzejyOSRmIFyLQp51VUwW` | [1](https://musicbrainz.org/artist/48b82408-3db2-4a96-bd97-129fbdeddfc4) [2](https://musicbrainz.org/work/5e66dc31-15fe-3c1b-a5ae-44ac512673b1) |
| Baby Won’t You Please Come Home | Baby Won't You Please Come Home (12-20-45) | 1945 | 1945-12-20 | Swing | `4nPjRobo1OLwwMD7Qtyt0Y` | [1](https://musicbrainz.org/artist/48b82408-3db2-4a96-bd97-129fbdeddfc4) [2](https://musicbrainz.org/work/5e66dc31-15fe-3c1b-a5ae-44ac512673b1) |
| My Blue Heaven | My Blue Heaven | LP, 1959 | 1959 (release) | Mainstream jazz | `7Lf0D7NDkAFNHzqEQnq4dw` | [1](https://musicbrainz.org/artist/48b82408-3db2-4a96-bd97-129fbdeddfc4) [2](https://musicbrainz.org/work/5e66dc31-15fe-3c1b-a5ae-44ac512673b1) |
| I Don’t Know Why (I Just Do) | I Don't Know Why (c. 05-46) | 1946 | 1946-05 | Swing | `2ezVANy4Ow8oirDAfSgklZ` | [1](https://musicbrainz.org/artist/48b82408-3db2-4a96-bd97-129fbdeddfc4) [2](https://musicbrainz.org/work/5e66dc31-15fe-3c1b-a5ae-44ac512673b1) |
| Chinatown My Chinatown | Chinatown, My Chinatown | Vocalion, 1938 | 1938-02-17 | Swing | `3nlzNGbw2Q5Aui87eI6dKE` | [1](https://musicbrainz.org/artist/48b82408-3db2-4a96-bd97-129fbdeddfc4) [2](https://musicbrainz.org/work/5e66dc31-15fe-3c1b-a5ae-44ac512673b1) |
| For You | For You (08-?-51) | Mercury/Clef, 1951 | 1951-08 | Jump blues | `0gI0S2hCUfg37u9RMs8L2w` | [1](https://musicbrainz.org/artist/48b82408-3db2-4a96-bd97-129fbdeddfc4) [2](https://musicbrainz.org/work/5e66dc31-15fe-3c1b-a5ae-44ac512673b1) |

Left out:

- The Flat Foot Floogie (Vocalion 1938): already in catalog (Slim and Slam 1938)
- Dark Eyes / Take the A Train (Ice Cream on Toast 1937-47): conflicting lengths on Spotify and undated
- Sonny Boy / Bye Bye Blues / Honeysuckle Rose / Satin Doll / I Can't Get Started (1983-89 live albums): live late-career versions, not studio sessions
- Oh, Lady Be Good (1953, 1959) (Slim Gaillard Cavorts / Rides Again): not searched (different session from the 1938 one)
- other sides (Cement Mixer, Tutti Frutti, Opera in Vout...): not in catalog

## Lucky Millinder

- MusicBrainz: https://musicbrainz.org/artist/108e3471-2cd5-4a88-939e-0bedf463dfa7
- Notes: Bandleader of Decca/Victor/King jump and swing big bands. Used MusicBrainz recordings (both Millinder artist entries) matched against the catalog, plus a DAHR matrix page (found via search; direct DAHR fetch is blocked). Only Trouble in Mind (June 1941, vocal Sister Rosetta Tharpe) is a catalog tune with a clear date. His Jan-1943/44 remake-style 'Trouble in Mind (c. 08-43)' and 'Lonesome Road' (undated, 2000 comp) were not pursued. Coverage of his full session list was not available (no jazzdisco/wirz page reachable), so other catalog tunes may exist.
- Added: 1 recording

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Trouble in Mind | Trouble In Mind (06-27-41) | Decca 4041, 1941 | 1941-06-27 | Swing | `0moQQ0tpBZKrcrQhVmnzQd` | [1](https://adp.library.ucsb.edu/index.php/matrix/refer/2000297550) [2](https://musicbrainz.org/artist/108e3471-2cd5-4a88-939e-0bedf463dfa7) |

Left out:

- Trouble in Mind (c. 08-43 version) (Decca 1943-44): different later session, not researched/dated
- Lonesome Road (comp 2000): undated, not pursued
- Ow!: probably a different tune from Gillespie's Ow!; not verified
- other sides (Shout Sister Shout, Big Fat Mama, Who Threw the Whiskey in the Well, Savoy, ...): not in catalog

## Wynonie Harris

- MusicBrainz: https://musicbrainz.org/artist/8f852f3d-7ebd-4177-9a06-dbde10533563
- Notes: King-label jump-blues shouter. MusicBrainz recordings matched to the catalog; only Night Train (1952) is a catalog tune. MB also shows Ain't Misbehavin', Flamingo, Moonglow etc. dated 2015 on a compilation (not Harris's own recordings, uncertain/undated, rejected). No session date found (DAHR blocked, no King discography reachable), so release date used. The Spotify 3:02 track is credited both to Harris alone and to Lucky Millinder & His Orchestra with Harris, which suggests the King 4555 side was made with Millinder's band; the shorter 2:27/2:31 Spotify versions were not used because unidentified.
- Added: 1 recording

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Night Train | Night Train | King 4555, July 1952 | 1952-07 (release) | Jump blues | `36KU66dKUQsB9SSHfg6kyg` | [1](https://www.spontaneouslunacy.net/?p=3419) [2](https://musicbrainz.org/artist/8f852f3d-7ebd-4177-9a06-dbde10533563) |

Left out:

- Ain't Misbehavin' / Flamingo / Moonglow / Linger Awhile / Lover Come Back to Me / I'm Getting Sentimental Over You (2015 comp): undated 2015 compilation entries, probably not by Harris; not verified
- other sides (Good Rockin' Tonight, Bloodshot Eyes, Lollipop Mama, ...): not in catalog

## LaVern Baker

- MusicBrainz: https://musicbrainz.org/artist/affa0adf-7be7-4944-b30d-a09baeb7dd28
- Notes: Atlantic R&B singer. Sessions and personnel from jazzdisco.org Atlantic 1958/1959/1962 pages; titles matched against catalog via MusicBrainz. Sings Bessie Smith (Jan 1958) yields three catalog tunes. Not found in jazzdisco: St. Louis Blues (MB 1959) and Trouble in Mind (MB 1962), which are probably from non-Atlantic or undated compilations. The See See Rider track is the 1962 Ray Ellis session.
- Added: 5 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| After You’ve Gone | After You've Gone | Atlantic LP 1281, 1958 | 1958-01-29 | Rhythm and blues | `6aKcOzyRU4pPwGTzFNcjvN` | [1](https://jazzdisco.org/atlantic-records/discography-1958) |
| See See Rider | See See Rider | Atlantic 45-2167, 1962 (as 'Sea Sea Rider') | 1962-09-26 | Rhythm and blues | `1MW7hcqDWh0ODZA5hVunaO` | [1](https://jazzdisco.org/atlantic-records/discography-1962) |
| Just a Closer Walk with Thee | Just a Closer Walk with Thee | Atlantic LP, 1959 (Precious Memories) | 1959-06-04 | Other | `4pzzZBZyvVRNVLXviTmyHj` | [1](https://jazzdisco.org/atlantic-records/discography-1959) |
| Nobody Knows You When You’re Down and Out | Nobody Knows You When You're Down and Out | Atlantic LP 1281, 1958 | 1958-01-27 | Rhythm and blues | `6tvAN25fpnumSIHqObp73k` | [1](https://jazzdisco.org/atlantic-records/discography-1958) |
| Back Water Blues | Back Water Blues | Atlantic LP 1281, 1958 | 1958-01-29 | Rhythm and blues | `2ABW9AYFdHh1QTGYNVmurr` | [1](https://jazzdisco.org/atlantic-records/discography-1958) |

Left out:

- St. Louis Blues (1959 per MB): no session found in jazzdisco Atlantic discography; undated
- Trouble in Mind (1962 per MB): no session found; undated
- Too Close (Precious Memories 1959): gospel song, not Too Close for Comfort
- Fly Me to the Moon / Body and Soul / Misty Blue / Jim Dandy: later re-recordings, comps or not catalog tunes; not verified
- other sides (Tweedlee Dee, Jim Dandy, I Cried a Tear, Gimme a Pigfoot, ...): not in catalog

## T-Bone Walker

- MusicBrainz: https://musicbrainz.org/artist/f1a3fb4a-fff6-4556-a290-3704b109da90
- Notes: Blues guitarist/vocalist. MusicBrainz recordings matched to catalog. Black & White 1947 side dated from a discography listing; the 1969 Bluestime and 1973 Reprise Very Rare tracks are undated so release years used. Call It Stormy Monday is Walker's own song and not the catalog's Eckstine/Hines 'Stormy Monday Blues'; rejected. Many reissue/compilation dates in MB are unreliable.
- Added: 5 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Please Send Me Someone to Love | Please Send Me Someone to Love | Reprise 2XS 6483, 1973 | 1973 (release) | Rhythm and blues | `2PIw9zMNfQnPjtXQ6o0seA` | [1](https://sessiondays.com/2026/08/14/1973-t-bone-walker-very-rare/) |
| I Want a Little Girl | I Want A Little Girl | Black & White 125, 1948 | 1947-12-29 | Jump blues | `7Ieq9e90mntfoQAIXzpzOj` | [1](https://musicbrainz.org/artist/f1a3fb4a-fff6-4556-a290-3704b109da90) |
| Fever (1956; Eddie Cooley, John Davenport | Fever | Reprise 2XS 6483, 1973 | 1973 (release) | Rhythm and blues | `3inAbM9zuNQWICTsTK04OZ` | [1](https://sessiondays.com/2026/08/14/1973-t-bone-walker-very-rare/) |
| Kansas City | Kansas City | Reprise 2XS 6483, 1973 | 1973 (release) | Rhythm and blues | `3RccLjXysi50jKFR3q6V67` | [1](https://sessiondays.com/2026/08/14/1973-t-bone-walker-very-rare/) |
| Every Day I Have the Blues | Every Day I Have the Blues | BluesTime LP, 1969 | 1969 (release) | Rhythm and blues | `2Oq5mjHF1IUzA13rJ00M7D` | [1](https://en.wikipedia.org/wiki/Everyday_I_Have_the_Blues_(T-Bone_Walker_album)) |

Left out:

- Call It Stormy Monday / Stormy Monday (Black & White 1947): different composition from catalog Stormy Monday Blues (Eckstine, Hines)
- Gee Baby, Ain't I Good to You (Feelin' the Blues 1988 comp): undated source, session unknown
- I Want a Little Girl (1968-73 Paris/Black & Blue version, 5:08) (Delmark/Black & Blue): later re-recording of the same tune; used the 1947 original
- Runnin' Wild (New Orleans Guitar 2006): undated comp, unknown
- Every Day I Have the Blues (Very Rare / live versions): only the 1969 studio album version added
- other sides (T-Bone Shuffle, Mean Old World, Strollin' With Bones ...): not in catalog

## Johnny Moore's Three Blazers

- MusicBrainz: https://musicbrainz.org/artist/700b010b-489b-4b86-9ec1-9fbe57afd077
- Notes: West Coast combo (Johnny Moore guitar, Charles Brown piano/vocal, Eddie Williams bass) 1945-50s on Philo/Aladdin, Exclusive, Modern, RCA Victor. Sources: Wikipedia discography, bsnpubs Aladdin singles list, Ace Be Cool CD page, MusicBrainz. Only a handful of catalog tunes; none has a documented session date in anything I could read, so the 1946 side uses its release year and the 1952-54 Modern/Dolphin sides use 1953 approximately (all dateIsRelease: true). Jazzdisco/ADP pages were not reachable. Genre note: the 1946 Charles Brown trio side predates the README R&B window (~1949) but is a ballad, not jump, so Rhythm and blues was used.
- Added: 3 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| There Is No Greater Love | There Is No Greater Love | Modern, 1953 | 1953 (release) | Rhythm and blues | `3ABHT9xlA1kBNzZEZYDH5K` | [1](https://acerecords.co.uk/be-cool-the-modern-dolphin-sessions-1952-1954) [2](https://en.wikipedia.org/wiki/Johnny_Moore%27s_Three_Blazers) |
| Until the Real Thing Comes Along | Till The Real Thing Comes Along | Aladdin 130, 1946 | 1946 (release) | Rhythm and blues | `3a6UTdxz1vVTvcqyvBXehQ` | [1](https://en.wikipedia.org/wiki/Johnny_Moore%27s_Three_Blazers) [2](https://bsnpubs.com/aladdin/aladdinsingles.html) |
| Blues in My Heart | Blues in My Heart | Modern, 1953 | 1953 (release) | Rhythm and blues | `4156ziI4CUkaQ6eeU8vRXn` | [1](https://acerecords.co.uk/be-cool-the-modern-dolphin-sessions-1952-1954) [2](https://musicbrainz.org/artist/700b010b-489b-4b86-9ec1-9fbe57afd077) |

Left out:

- Rocks in My Bed (Aladdin 130, 1946): no Spotify match (searched; only unrelated tracks)
- My Silent Love / More Than You Know (Race Track Blues LP 1981 listing) (compilation): not searched: undated, likely Charles Brown/other-artist tracks linked on MusicBrainz
- MusicBrainz also links I Surrender Dear, St. Louis Blues, How Deep Is the Ocean, It Had to Be You, etc. to the Blazers (Charles Brown compilations (Chronological Classics 1944-46, Cool Blues Singer)): these are Charles Brown solo/other-group tracks; not verified as Three Blazers, not added
- Drifting Blues, Merry Christmas Baby, New Orleans Blues, Melancholy Madeline, Groovy Movie Blues, Johnny's Boogie and the other 1945-54 sides (various): not in catalog

## Big Bad Voodoo Daddy

- MusicBrainz: https://musicbrainz.org/artist/d3118da8-ff3f-4396-9ddd-06168c875d56
- Notes: Ventura/Southern California revival jump-swing band (Scotty Morris). Discography from Wikipedia and MusicBrainz release track lists (the Wikipedia page has no track lists). No session dates exist for any album, so album release dates are used with dateIsRelease: true; genre Swing (modern) per README for revival bands. The earlier albums (1994-2009) contain no further catalog tunes per MusicBrainz track lists (the 2009 Cab Calloway album tracks were not matched on MusicBrainz, so could be incomplete).
- Added: 10 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Dinah | Dinah | Louie Louie Louie (Savoy, 2017) | 2017-06-16 (release) | Swing (modern) | `3h7PrzXGFngwt1Z0veDkiV` | [1](https://en.wikipedia.org/wiki/Big_Bad_Voodoo_Daddy_discography) [2](https://musicbrainz.org/artist/d3118da8-ff3f-4396-9ddd-06168c875d56) [3](https://musicbrainz.org/release-group/a98c9d62-28b0-4021-844b-151305bc4612) |
| Basin Street Blues | Basin Street Blues | Louie Louie Louie (Savoy, 2017) | 2017-06-16 (release) | Swing (modern) | `14gwjXAfiHOz18pYNp5Ke1` | [1](https://en.wikipedia.org/wiki/Big_Bad_Voodoo_Daddy_discography) [2](https://musicbrainz.org/artist/d3118da8-ff3f-4396-9ddd-06168c875d56) [3](https://musicbrainz.org/release-group/a98c9d62-28b0-4021-844b-151305bc4612) |
| Jingle Bells | Jingle Bells | It Feels Like Christmas Time (Savoy, 2013) | 2013-10-18 (release) | Swing (modern) | `6PdHqdYYSMcS5UdzoI5NkB` | [1](https://en.wikipedia.org/wiki/Big_Bad_Voodoo_Daddy_discography) [2](https://musicbrainz.org/artist/d3118da8-ff3f-4396-9ddd-06168c875d56) [3](https://musicbrainz.org/release-group/a4122142-4e53-4d18-afeb-0a62fbf4f3e8) |
| When the Saints Go Marching In | When The Saints Go Marching In | Louie Louie Louie (Savoy, 2017) | 2017-06-16 (release) | Swing (modern) | `11JrGVXDqvIAyH418wsIJb` | [1](https://en.wikipedia.org/wiki/Big_Bad_Voodoo_Daddy_discography) [2](https://musicbrainz.org/artist/d3118da8-ff3f-4396-9ddd-06168c875d56) [3](https://musicbrainz.org/release-group/a98c9d62-28b0-4021-844b-151305bc4612) |
| Santa Claus Is Coming to Town | Santa Claus Is Coming To Town | It Feels Like Christmas Time (Savoy, 2013) | 2013-10-18 (release) | Swing (modern) | `4GegDzsveT9dCIYY8F7yv4` | [1](https://en.wikipedia.org/wiki/Big_Bad_Voodoo_Daddy_discography) [2](https://musicbrainz.org/artist/d3118da8-ff3f-4396-9ddd-06168c875d56) [3](https://musicbrainz.org/release-group/a4122142-4e53-4d18-afeb-0a62fbf4f3e8) |
| Struttin’ with Some Barbecue | Struttin' With Some Barbecue | Louie Louie Louie (Savoy, 2017) | 2017-06-16 (release) | Swing (modern) | `6D5kkv0vZyKcfybx8z6DWu` | [1](https://en.wikipedia.org/wiki/Big_Bad_Voodoo_Daddy_discography) [2](https://musicbrainz.org/artist/d3118da8-ff3f-4396-9ddd-06168c875d56) [3](https://musicbrainz.org/release-group/a98c9d62-28b0-4021-844b-151305bc4612) |
| That’s a Plenty | That's A Plenty | Rattle Them Bones (Savoy, 2012) | 2012-08-31 (release) | Swing (modern) | `36rmTHlhilAzhI6qOhnrSF` | [1](https://en.wikipedia.org/wiki/Big_Bad_Voodoo_Daddy_discography) [2](https://musicbrainz.org/artist/d3118da8-ff3f-4396-9ddd-06168c875d56) [3](https://musicbrainz.org/release-group/97d0ae0a-469c-40e8-8748-45b9dbb83e14) |
| Is You Is or Is You Ain’t My Baby? | Is You Is, Or Is You Ain't My Baby? | Louie Louie Louie (Savoy, 2017) | 2017-06-16 (release) | Swing (modern) | `2LLXYaWn5boYULNY2ga1j0` | [1](https://en.wikipedia.org/wiki/Big_Bad_Voodoo_Daddy_discography) [2](https://musicbrainz.org/artist/d3118da8-ff3f-4396-9ddd-06168c875d56) [3](https://musicbrainz.org/release-group/a98c9d62-28b0-4021-844b-151305bc4612) |
| What Are You Doing New Year’s Eve? | What Are You Doing New Year's Eve? | It Feels Like Christmas Time (Savoy, 2013) | 2013-10-18 (release) | Swing (modern) | `39STEhgSeRnaykDpci4ZI4` | [1](https://en.wikipedia.org/wiki/Big_Bad_Voodoo_Daddy_discography) [2](https://musicbrainz.org/artist/d3118da8-ff3f-4396-9ddd-06168c875d56) [3](https://musicbrainz.org/release-group/a4122142-4e53-4d18-afeb-0a62fbf4f3e8) |
| Rudolph the Red-Nosed Reindeer | Rudolph The Red-Nosed Reindeer | It Feels Like Christmas Time (Savoy, 2013) | 2013-10-18 (release) | Swing (modern) | `088kKu9eFJ7CxFOZ0a35X3` | [1](https://en.wikipedia.org/wiki/Big_Bad_Voodoo_Daddy_discography) [2](https://musicbrainz.org/artist/d3118da8-ff3f-4396-9ddd-06168c875d56) [3](https://musicbrainz.org/release-group/a4122142-4e53-4d18-afeb-0a62fbf4f3e8) |

Left out:

- Jingle Bells (Fast, Salsa Funk) / Jingle Bells (Cha Cha) (Everything You Want for Christmas, 2004): Latin/salsa-funk arrangements, not swing; skipped (Spotify ids 159sGxeo6ZzLTUZLAAHTfC, 7dkgEvIie57ukPPChIWWwp)
- Hello, Dolly! (Louie Louie Louie, 2017): no Spotify match found (two searches)
- Minnie the Moocher, Jumpin' Jive etc. (How Big Can You Get? Cab Calloway tribute, 2009), Go Daddy-O, Mr. Pinstripe Suit, You & Me & the Bottle Makes 3 Tonight and other originals (various): not in catalog / originals; MusicBrainz lists no other catalog tunes

## Royal Crown Revue

- MusicBrainz: https://musicbrainz.org/artist/59697478-d3ee-4525-a1f0-228758919094
- Notes: Los Angeles revival jump/swing band (Eddie Nichols). Discography from MusicBrainz release track lists plus All About Jazz/Wikipedia pages. All catalog candidates not already in the catalog (Stormy Weather x2, Topsy, Salt Peanuts) are on albums Spotify does not carry in PL under this artist: nothing could be matched, so nothing is added. Candidates would have used album release dates (dateIsRelease), genre Swing (modern). Perdido/Bye Bye Blackbird/Fever are on the live album Passport to Australia (2000).
- Added: 0 recordings

Left out:

- Perdido (Passport to Australia (live), 2000): no Spotify match (searched)
- Bye Bye Blackbird (Passport to Australia (live), 2000): no Spotify match (searched)
- Fever (Passport to Australia (live), 2000): no Spotify match (searched)
- Brazil (El Toro, 2007): no Spotify match (searched)
- Lover Come Back to Me (Greetings from Hollywood, 2004): no Spotify match (searched)
- You Go to My Head (Greetings from Hollywood, 2004): no Spotify match (searched)
- Baby, It's Cold Outside (Don't Be a Grinch This Year, 2010): no Spotify match (searched)
- White Christmas (Don't Be a Grinch This Year, 2010): no Spotify match (searched)
- Stormy Weather (1991, 1998), Topsy (1996), Salt Peanuts (1998) (various): already in catalog (existing Royal Crown Revue recordings)
- Hey Pachuco, Zip Gun Bop, Barflies at the Beach and other originals (various): not in catalog

## Hal Singer

- MusicBrainz: https://musicbrainz.org/artist/25303a3f-4ae4-47a5-8437-92bf357c2671
- Notes: Tenor saxophonist (b. 1919), R&B hits "Corn Bread" 1948 (Savoy), later Prestige, Black & Blue and Marge albums. Sources: Wikipedia, jazzdisco.org Savoy 1949 page, Wikipedia Blue Stompin' page, MusicBrainz release lists. His 1948-50 R&B sides are originals, so only later albums carry catalog standards; only one could be dated and matched on Spotify.
- Added: 1 recording

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| With a Song in My Heart | With a Song in My Heart | Prestige PRLP 7153, 1959 | 1959-02-20 | Mainstream jazz | `6ArK6dbUdH1DK6NpI4OiLs` | [1](https://en.wikipedia.org/wiki/Blue_Stompin%27) [2](https://musicbrainz.org/artist/25303a3f-4ae4-47a5-8437-92bf357c2671) |

Left out:

- Kansas City (Paris Soul Food, Polydor 1969): no Spotify match (searched)
- Everything Happens to Me; Misty; My Foolish Heart; Old Folks; Stella by Starlight; You Don't Know What Love Is (Prints in the Sand (with Bernard Maury, Black & Blue, recorded May and Sept 1997 Paris)): no Spotify match (searched; only 4 of 6 tracks plus 2 re-queried, none found); per-track dates not available
- Easy Living (Rent Party (1984 Savoy compilation of 1948-56 sides)): undated session; not searched
- I Thought About You (Challenge (with David Murray, Marge 2010)): undated session, co-led; not searched
- And the Angels Sing, Blue Monk, Honeysuckle Rose, Love for Sale, Sweet and Lovely, Work Song, You've Changed (Sarah Morrow & The American All Stars in Paris, 2005): Hal Singer is a guest on a Sarah Morrow album, not billed leader; undated; not searched
- Corn Bread, Beef Stew, Fine as Wine, Rock Around the Clock, Happy Days and other 1948-50 Savoy/Mercury sides (Savoy/Mercury): not in catalog

## Red Prysock

- MusicBrainz: https://musicbrainz.org/artist/1657d900-d7cf-4016-9cdc-2baba1cb037b
- Notes: Greensboro-born R&B tenor (1926-1993); Mercury 1954-60. Swing Softly, Red is a 12-track ballad/standards LP recorded in NYC in 1958 (jazzdisco Mercury 1958 and microgroove, from Ruppli); no exact session day, so the year is used. MusicBrainz dates it 1961 (promo), Wikipedia 1958; jazzdisco shows MG-20512 (SR-60188, 1961). Spotify album Swing Softly Red (2024-12-13) matched by length. The 1955-57 R&B instrumentals contain no catalog tunes. Genre: Rhythm and blues per the assignment, though the sound is a swing-band ballad LP.
- Added: 8 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| My Funny Valentine | My Funny Valentine | Mercury MG-20512, 1958 (jazzdisco gives 1961 for SR-60188) | 1958 | Rhythm and blues | `0TEMxzexZFKJAu6iumssyi` | [1](https://microgroove.jp/mercury/SR60188.shtml) [2](https://www.jazzdisco.org/mercury-records/discography-1958) [3](https://musicbrainz.org/artist/1657d900-d7cf-4016-9cdc-2baba1cb037b) |
| Stella by Starlight | Stella by Starlight | Mercury MG-20512, 1958 (jazzdisco gives 1961 for SR-60188) | 1958 | Rhythm and blues | `5WS8yIfaFE0oMFSSCv4ePz` | [1](https://microgroove.jp/mercury/SR60188.shtml) [2](https://www.jazzdisco.org/mercury-records/discography-1958) [3](https://musicbrainz.org/artist/1657d900-d7cf-4016-9cdc-2baba1cb037b) |
| Star Dust | Stardust | Mercury MG-20512, 1958 (jazzdisco gives 1961 for SR-60188) | 1958 | Rhythm and blues | `3cndUsIfbClhscllNWz2Xx` | [1](https://microgroove.jp/mercury/SR60188.shtml) [2](https://www.jazzdisco.org/mercury-records/discography-1958) [3](https://musicbrainz.org/artist/1657d900-d7cf-4016-9cdc-2baba1cb037b) |
| On the Sunny Side of the Street | On the Sunny Side of the Street | Mercury MG-20512, 1958 (jazzdisco gives 1961 for SR-60188) | 1958 | Rhythm and blues | `7qHbLe1Zrap82jIyJ1tzWv` | [1](https://microgroove.jp/mercury/SR60188.shtml) [2](https://www.jazzdisco.org/mercury-records/discography-1958) [3](https://musicbrainz.org/artist/1657d900-d7cf-4016-9cdc-2baba1cb037b) |
| Moonlight in Vermont | Moonlight in Vermont | Mercury MG-20512, 1958 (jazzdisco gives 1961 for SR-60188) | 1958 | Rhythm and blues | `3StN2awDGABMqbIE5ndejT` | [1](https://microgroove.jp/mercury/SR60188.shtml) [2](https://www.jazzdisco.org/mercury-records/discography-1958) [3](https://musicbrainz.org/artist/1657d900-d7cf-4016-9cdc-2baba1cb037b) |
| I Let a Song Go Out of My Heart | I Let a Song Go out of My Heart | Mercury MG-20512, 1958 (jazzdisco gives 1961 for SR-60188) | 1958 | Rhythm and blues | `1zYuWlbfCcuZgMwG2Xj5dY` | [1](https://microgroove.jp/mercury/SR60188.shtml) [2](https://www.jazzdisco.org/mercury-records/discography-1958) [3](https://musicbrainz.org/artist/1657d900-d7cf-4016-9cdc-2baba1cb037b) |
| Spring Is Here | Spring Is Here | Mercury MG-20512, 1958 (jazzdisco gives 1961 for SR-60188) | 1958 | Rhythm and blues | `09ANPcLHOEFBHES1yo3jzH` | [1](https://microgroove.jp/mercury/SR60188.shtml) [2](https://www.jazzdisco.org/mercury-records/discography-1958) [3](https://musicbrainz.org/artist/1657d900-d7cf-4016-9cdc-2baba1cb037b) |
| Without a Song | Without a Song | Mercury MG-20512, 1958 (jazzdisco gives 1961 for SR-60188) | 1958 | Rhythm and blues | `3x5bPYEDvLl5kYzErvedLP` | [1](https://microgroove.jp/mercury/SR60188.shtml) [2](https://www.jazzdisco.org/mercury-records/discography-1958) [3](https://musicbrainz.org/artist/1657d900-d7cf-4016-9cdc-2baba1cb037b) |

Left out:

- Teach Me Tonight (Swing Softly Red, 1958): length conflict: LP 2:00 vs Spotify 2:40 (Spotify id 1VMldLNXg8b6fgX9OE4CmJ); possibly a different edit or take, rejected
- Flamingo (Swing Softly Red, 1958): length conflict: LP 2:29 vs Spotify 3:10 (Spotify id 6ZNRWUTUs6jvzYi0dgntIZ); rejected
- Mr. Wonderful, Shooting High (Swing Softly Red): not in catalog
- Hand Clappin', Lawdy Miss Clawdy, Pog Wog, Head Snappin', Fruit Boots etc. (1955-57 Mercury R&B sides) (Mercury): not in catalog; jazzdisco 1957 shows no catalog standards in these sessions
- Willow Weep for Me (NYC 1958-07-29; also Chop Suey, Billie's Blues) (Mercury): no Spotify match (searched); other titles not in catalog

## Flip Phillips

- MusicBrainz: https://musicbrainz.org/artist/6bd29ee5-9609-426c-b110-e77e75b12178
- Notes: Tenor saxophonist (1915-2001), Woody Herman and JATP star. Sessions, personnel and dates come from the jazzdisco.org Clef/Mercury 600-series and Verve year pages (Clef catalogue, https://www.jazzdisco.org/verve-records/clef-records-catalog-600-series/); Spotify matches were chosen by title, credit and length (3:00-5:30 for LP cuts, 2:30-3:30 for the 78-era ones). Genred as the music is (Swing or Mainstream jazz), not R&B. Only the best documented Clef/Mercury leader sessions were covered; later Concord/Chiaroscuro albums and JATP concert tracks were not searched. Existing catalog had no Flip Phillips-led entries.
- Added: 30 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| What Is This Thing Called Love? | What Is This Thing Called Love | Clef MGC-158 (Jumping Moods By Flip Phillips), 1954 | 1952-03 | Swing | `5f69ccFPBSntSgYuqV4Lku` | [1](https://www.jazzdisco.org/verve-records/clef-records-catalog-600-series/) |
| Star Dust | Stardust | Mercury MGC-133, 1953; Clef MGC-691 (Flip Wails), 1956 | 1951-08-09 | Swing | `62fjNVB1RDtmUXYUlMYTzk` | [1](https://www.jazzdisco.org/verve-records/clef-records-catalog-600-series/) |
| Take the "A" Train | Take The A Train | Clef MGC-634 (The Flip Phillips-Buddy Rich Trio), 1956 | 1952-12-14 | Mainstream jazz | `65cWbKw9HVVytzvXa4vdJB` | [1](https://www.jazzdisco.org/verve-records/clef-records-catalog-600-series/) |
| Indiana (Back Home Again in Indiana) | Indiana | Mercury MGC-109 / MGC-133, 1951-53; Clef MGC-691 (Flip Wails), 1956 | 1951-03-08 | Swing | `1dteQcUryL3ytAFDXaATTY` | [1](https://www.jazzdisco.org/verve-records/clef-records-catalog-600-series/) |
| If I Had You | If I Had You | Clef MGC-158 (Jumping Moods By Flip Phillips), 1954 | 1952-03 | Swing | `0f4aU9ktmYe28QtcQrqeyE` | [1](https://www.jazzdisco.org/verve-records/clef-records-catalog-600-series/) |
| Lover Come Back to Me | Lover Come Back To Me | Mercury MG-25023 / MGC-105, 1950 | 1950-03 | Mainstream jazz | `2FX6nikBlAgbyTFIAoUUJE` | [1](https://www.jazzdisco.org/verve-records/clef-records-catalog-600-series/) |
| All of Me | All Of Me | Clef MGC-637 (The Flip Phillips Quintet), 1954 | 1954-09-13 | Mainstream jazz | `43Ij9ACBWf51tXhkE6bHOX` | [1](https://www.jazzdisco.org/verve-records/clef-records-catalog-600-series/) |
| Someone to Watch Over Me | Someone To Watch Over Me | Clef MGC-158 (Jumping Moods By Flip Phillips), 1954 | 1952-03-21 | Swing | `45m7jskOXTlbNsho2xssH2` | [1](https://www.jazzdisco.org/verve-records/clef-records-catalog-600-series/) |
| I Didn’t Know What Time It Was | I Didn't Know What Time It Was | Clef MGC-634 (The Flip Phillips-Buddy Rich Trio), 1956 | 1952-12-14 | Mainstream jazz | `55IRv8tRBtcONegoEOgI10` | [1](https://www.jazzdisco.org/verve-records/clef-records-catalog-600-series/) |
| My Old Flame | My Old Flame | Clef MGC-109 (Flip Phillips Collates), 1952 (originally Mercury, 1951) | 1947 | Mainstream jazz | `2oe3fYkrROvBiB6M053QLO` | [1](https://www.jazzdisco.org/verve-records/clef-records-catalog-600-series/) |
| Lover | Lover | Mercury MG-25023 / MGC-105, 1950 | 1950-03 | Mainstream jazz | `7xcpgSc4WLlMTgWXon1cfR` | [1](https://www.jazzdisco.org/verve-records/clef-records-catalog-600-series/) |
| This Can’t Be Love | This Can't Be Love | Mercury MGC-109 (Flip Phillips Collates), 1951 | 1949-08-29 | Swing | `3uQXYm4Hm1DUGSQ2IEQPAs` | [1](https://www.jazzdisco.org/verve-records/clef-records-catalog-600-series/) |
| But Beautiful | But Beautiful | Mercury MGC-133 (Flip Phillips Collates No. 2), 1953 | 1949-12-05 | Mainstream jazz | `6ezwv54gh9nULMxx5NdViA` | [1](https://www.jazzdisco.org/verve-records/clef-records-catalog-600-series/) |
| Three Little Words | Three Little Words | Clef MGC-634 (The Flip Phillips-Buddy Rich Trio), 1956 | 1952-12-14 | Mainstream jazz | `0G4D8WjVlhOgWXwMvm6xSU` | [1](https://www.jazzdisco.org/verve-records/clef-records-catalog-600-series/) |
| I’ve Got the World on a String | I've Got The World On A String | Clef MGC-637 (The Flip Phillips Quintet), 1954 | 1954-09-13 | Mainstream jazz | `6qrxnkWsWe5qKvY8TRrB77` | [1](https://www.jazzdisco.org/verve-records/clef-records-catalog-600-series/) |
| Cheek to Cheek | Cheek To Cheek | Mercury MGC-109 / MGC-133, 1951-53; Clef MGC-691 (Flip Wails), 1956 | 1951-03-08 | Swing | `5Q0aHmpHDLwOP7vnGd902s` | [1](https://www.jazzdisco.org/verve-records/clef-records-catalog-600-series/) |
| Wrap Your Troubles in Dreams | Wrap Your Troubles In Dreams | Mercury MGC-133, 1953; Clef MGC-691 (Flip Wails), 1956 | 1951-08-09 | Swing | `1I6rOGEDjHdvh2Xb8hOPTO` | [1](https://www.jazzdisco.org/verve-records/clef-records-catalog-600-series/) |
| I’ll Never Be the Same | I'll Never Be The Same | Clef MGC-637 (The Flip Phillips Quintet), 1954 | 1954-09-13 | Mainstream jazz | `2BiTediJvBfhqbfbSkdMVA` | [1](https://www.jazzdisco.org/verve-records/clef-records-catalog-600-series/) |
| Bugle Call Rag | Bugle Call Rag | Clef MGC-634 (The Flip Phillips-Buddy Rich Trio), 1956 | 1952-12-14 | Mainstream jazz | `5TSaLhTiE9SSzDtrodHLaP` | [1](https://www.jazzdisco.org/verve-records/clef-records-catalog-600-series/) |
| Cottontail | Cottontail | Clef MGC-158 (Jumping Moods By Flip Phillips), 1954 | 1952-03 | Swing | `1OCHPtYtRTzCfOal0AkcT0` | [1](https://www.jazzdisco.org/verve-records/clef-records-catalog-600-series/) |
| Almost Like Being in Love | Almost Like Being In Love | Clef MGC-637 (The Flip Phillips Quintet), 1954 | 1954-09-13 | Mainstream jazz | `4gaMdnscveojo6GVMqmrMs` | [1](https://www.jazzdisco.org/verve-records/clef-records-catalog-600-series/) |
| Broadway | Broadway | Mercury MGC-133, 1953; Clef MGC-691 (Flip Wails), 1956 | 1951-08-09 | Swing | `7x5LentiCn2FeAFtdQwRlF` | [1](https://www.jazzdisco.org/verve-records/clef-records-catalog-600-series/) |
| Blue Room | Blue Room | Mercury MG-25023 / MGC-105, 1950 | 1950-03 | Mainstream jazz | `48BixPMkiessCXizm1kiRr` | [1](https://www.jazzdisco.org/verve-records/clef-records-catalog-600-series/) |
| Birth of the Blues | Birth Of The Blues | Clef MGC-637 (The Flip Phillips Quintet), 1954 | 1954-09-13 | Mainstream jazz | `3X68QBcHKEGUhpooXpZYrf` | [1](https://www.jazzdisco.org/verve-records/clef-records-catalog-600-series/) |
| Carioca | Carioca | Clef MGC-634 (The Flip Phillips-Buddy Rich Trio), 1956 | 1952-12-14 | Mainstream jazz | `6homhSfGPQASVoHRmZKNex` | [1](https://www.jazzdisco.org/verve-records/clef-records-catalog-600-series/) |
| Don’t Take Your Love from Me | Don't Take Your Love From Me | Mercury MG-25023 / MGC-105, 1950 | 1950-03 | Mainstream jazz | `56nLAGSV54rjiQ1ksT6jku` | [1](https://www.jazzdisco.org/verve-records/clef-records-catalog-600-series/) |
| The Lady’s in Love with You | The Lady's In Love With You | Clef MGC-637 (The Flip Phillips Quintet), 1954 | 1954-09-13 | Mainstream jazz | `1v19RzLkVB3HWddJZh1LvP` | [1](https://www.jazzdisco.org/verve-records/clef-records-catalog-600-series/) |
| I’m Putting All My Eggs in One Basket | I'm Putting All My Eggs In One Basket | Clef MGC-158 (Jumping Moods By Flip Phillips), 1954 | 1952-03-21 | Swing | `1yBbLeHxcXtcBpRcMtnWFV` | [1](https://www.jazzdisco.org/verve-records/clef-records-catalog-600-series/) |
| I’ve Got My Love to Keep Me Warm | I've Got My Love To Keep Me Warm | Mercury MGC-109 / MGC-133, 1951-53; Clef MGC-691 (Flip Wails), 1956 | 1951-03-08 | Swing | `0XrZED3tBt0BQhZHUsa5c5` | [1](https://www.jazzdisco.org/verve-records/clef-records-catalog-600-series/) |
| Singin’ in the Rain | Singin' In The Rain | Clef MGC-158 (Jumping Moods By Flip Phillips), 1954 | 1952-03-21 | Swing | `4KMG8smP4ISXZzEeMNgk6W` | [1](https://www.jazzdisco.org/verve-records/clef-records-catalog-600-series/) |

Left out:

- Hallelujah (Clef 1953-2): matrix 1953 is not part of the Flip Phillips Quintet session as listed; unverified
- Sweet Lorraine (581-3, 1951): session attribution unclear in the jazzdisco year page; not added
- Buddy Rich Quartet Miami 1957 (Lover Come Back, Topsy, Undecided, Broadway, Jumpin' at the Woodside): Buddy Rich-led session; not searched
- JATP concert sides (Flying Home, Perdido, etc.), later Concord/Chiaroscuro albums: not searched (time/yield)
- Other sides (Flip's Boogie, Znarg Blues, Vortex, Apple Honey, Goodbye, Salute to Pres, etc.): not in catalog

## Flip Phillips (follow-up pass)

- MusicBrainz: https://musicbrainz.org/artist/6bd29ee5-9609-426c-b110-e77e75b12178
- Notes: Follow-up pass. The Chiaroscuro catalog page for John & Joe (CR 199) gives a precise studio date (Downtown Sound, 23 Oct 1977) and personnel; five tracks matched Spotify by title and length. Other later albums (Concord A Real Swinger/A Sound Investment, Chiaroscuro Floating Jazz) lack session dates or Spotify copies, and JATP concert sides were not searched.
- Added: 5 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Sweet Lorraine | Sweet Lorraine | Chiaroscuro CR 199, 1977 | 1977-10-23 | Mainstream jazz | `47JqbMIntKKZ3nKunNAcBl` | [1](https://chiaroscurojazz.org/catalog/john-joe/) [2](https://musicbrainz.org/artist/6bd29ee5-9609-426c-b110-e77e75b12178) |
| Mood Indigo | Mood Indigo | Chiaroscuro CR 199, 1977 | 1977-10-23 | Mainstream jazz | `1q3D2nWqktEcEvTHSDqV92` | [1](https://chiaroscurojazz.org/catalog/john-joe/) [2](https://musicbrainz.org/artist/6bd29ee5-9609-426c-b110-e77e75b12178) |
| Squeeze Me | Squeeze Me | Chiaroscuro CR 199, 1977 | 1977-10-23 | Mainstream jazz | `5OHTDX26woz1eycctlnuVm` | [1](https://chiaroscurojazz.org/catalog/john-joe/) [2](https://musicbrainz.org/artist/6bd29ee5-9609-426c-b110-e77e75b12178) |
| If Dreams Come True | If Dreams Come True | Chiaroscuro CR 199, 1977 | 1977-10-23 | Mainstream jazz | `3xosej2dxlj6smBFjEBy85` | [1](https://chiaroscurojazz.org/catalog/john-joe/) [2](https://musicbrainz.org/artist/6bd29ee5-9609-426c-b110-e77e75b12178) |
| Candy | Candy | Chiaroscuro CR 199, 1977 | 1977-10-23 | Mainstream jazz | `46jRyQ2D1JWQUy9H3Jr1EO` | [1](https://chiaroscurojazz.org/catalog/john-joe/) [2](https://musicbrainz.org/artist/6bd29ee5-9609-426c-b110-e77e75b12178) |

Left out:

- Cottontail (John & Joe) (Chiaroscuro CR 199, 1977-10-23): Spotify track 7DYGItzHHTHFMCa2dWZKxl is 7:45 vs 6:13 on the label listing; not the same take/edit
- Cottontail, Poor Butterfly, I Want to Be Happy etc. (A Real Swinger, Concord 1988, recorded Penny Lane Studios May-June 1988) (Concord CJ-358): album not on Spotify (only Clef 1952-56 Cottontail copies and a 10:52 Poor Butterfly from At the Helm); tracklist unverified
- Please Don't Talk About Me, Royal Garden Blues, All of Me, Lover Come Back to Me (John & Joe disc 2) (Floating Jazz Festival, SS Norway, 5-9 Nov 1995): live cruise-ship recordings; not on Spotify in searched album and not searched individually
- Later Concord/Chiaroscuro/Floating Jazz albums (A Sound Investment 1987, Try a Little Tenderness 1992, At the Helm 1993, Swing Is the Thing 2000, 1963-65 and 1997 sets) (various): no session dates found; not searched
- JATP concert sides (various): not searched (live, undated by catalog tune)


## Joe Williams

- MusicBrainz: https://musicbrainz.org/artist/de09faf8-c78b-4c3a-9c0d-76b1de15f40e
- Notes: Vocalist (1918-1999), Count Basie's singer from 1954 and later a solo Roulette/RCA star. Track lists and session dates come from the Wikipedia album pages (which cite Clef/Roulette discographies); album-level dates only, so several are YYYY-MM. Catalog already held some Basie/Williams sides (Every Day, Roll 'Em Pete, A Fine Romance etc.); those were skipped. Basie-band sides are genred Swing (consistent with the existing entries) and Williams-led ballad albums Vocal jazz; no clear blues-shouter sides in catalog beyond those already present.
- Added: 22 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| What’s New? | What's New | Roulette (A Man Ain't Supposed to Cry), 1958 | 1957-10 | Vocal jazz | `6RK0stAJUmaJtGwbh6NV3W` | [1](https://en.wikipedia.org/wiki/A_Man_Ain't_Supposed_to_Cry) |
| Come Rain or Come Shine | Come Rain Or Come Shine | Verve (The Greatest!! Count Basie Plays, Joe Williams Sings Standards), 1956 | 1956-05-01 | Swing | `4AvWfyvNlGbeuPou4ybxQZ` | [1](https://en.wikipedia.org/wiki/The_Greatest!!_Count_Basie_Plays,_Joe_Williams_Sings_Standards) |
| Love Is Here to Stay | Our Love Is Here To Stay | Verve (The Greatest!! Count Basie Plays, Joe Williams Sings Standards), 1956 | 1956-04-28 | Swing | `7EroiZMZDKVp70G0fhYPti` | [1](https://en.wikipedia.org/wiki/The_Greatest!!_Count_Basie_Plays,_Joe_Williams_Sings_Standards) |
| ’S Wonderful! | 'S Wonderful | Verve (The Greatest!! Count Basie Plays, Joe Williams Sings Standards), 1956 | 1956-05-01 | Swing | `6ADCOy79jgTTSqVxmrajbb` | [1](https://en.wikipedia.org/wiki/The_Greatest!!_Count_Basie_Plays,_Joe_Williams_Sings_Standards) |
| The Very Thought of You | The Very Thought Of You | Roulette (Joe Williams Sings About You!), 1959 | 1959-07 | Vocal jazz | `0lhE6WISSlKIDdtrTELTvK` | [1](https://en.wikipedia.org/wiki/Joe_Williams_Sings_About_You!) |
| If I Should Lose You | If I Should Lose You | Roulette (Joe Williams Sings About You!), 1959 | 1959-07 | Vocal jazz | `4JUaRxqLTEvWmw8w6r4RQS` | [1](https://en.wikipedia.org/wiki/Joe_Williams_Sings_About_You!) |
| Wrap Your Troubles in Dreams | Wrap Your Troubles in Dreams (And Dream Your Troubles Away) | RCA Victor (Jump for Joy), 1963 | 1963 | Vocal jazz | `1o5kOad6hSIigufePAoeup` | [1](https://en.wikipedia.org/wiki/Jump_for_Joy_(Joe_Williams_album)) |
| It’s the Talk of the Town | It's the Talk of the Town | Roulette (A Man Ain't Supposed to Cry), 1958 | 1957-10 | Vocal jazz | `4Lk4wq96cXtfUlpWm8R4f3` | [1](https://en.wikipedia.org/wiki/A_Man_Ain't_Supposed_to_Cry) |
| Thou Swell | Thou Swell | Verve (The Greatest!! Count Basie Plays, Joe Williams Sings Standards), 1956 | 1956-05-01 | Swing | `5I1ZYqKeL8PektdhOYwyuB` | [1](https://en.wikipedia.org/wiki/The_Greatest!!_Count_Basie_Plays,_Joe_Williams_Sings_Standards) |
| Please Send Me Someone to Love | Please Send Me Someone To Love | Clef MGC-678 (Count Basie Swings, Joe Williams Sings), 1955 | 1955-07-26 | Swing | `7ue3OaBexePSikHfmXTud3` | [1](https://en.wikipedia.org/wiki/Count_Basie_Swings,_Joe_Williams_Sings) |
| Where Are You | Where Are You ('Top of the Town') | Roulette (A Man Ain't Supposed to Cry), 1958 | 1957-10 | Vocal jazz | `2nkcAF6jrVyIEbH9nLlMIQ` | [1](https://en.wikipedia.org/wiki/A_Man_Ain't_Supposed_to_Cry) |
| I’ll Never Smile Again | I'll Never Smile Again | Roulette (A Man Ain't Supposed to Cry), 1958 | 1957-10 | Vocal jazz | `0cu3RqAoetYYzBLp3DL173` | [1](https://en.wikipedia.org/wiki/A_Man_Ain't_Supposed_to_Cry) |
| Teach Me Tonight | Teach Me Tonight | Clef MGC-678 (Count Basie Swings, Joe Williams Sings), 1955 | 1955-07-26 | Swing | `1pDC3iEuDRNedRODlsNUAi` | [1](https://en.wikipedia.org/wiki/Count_Basie_Swings,_Joe_Williams_Sings) |
| You Are Too Beautiful | You Are Too Beautiful | Roulette (Joe Williams Sings About You!), 1959 | 1959-07 | Vocal jazz | `3WH0NkxwFmOBPZH3FA3KYW` | [1](https://en.wikipedia.org/wiki/Joe_Williams_Sings_About_You!) |
| Just A-Sittin’ and A-Rockin’ | Just a-Sittin' and a-Rockin' | RCA Victor (Jump for Joy), 1963 | 1963 | Vocal jazz | `3S6QSIx3TsWfzYBQphAX91` | [1](https://en.wikipedia.org/wiki/Jump_for_Joy_(Joe_Williams_album)) |
| You’re Mine You | You're Mine | Roulette (Joe Williams Sings About You!), 1959 | 1959-07 | Vocal jazz | `4q48eyNAXVZELRX5Ey3bRt` | [1](https://en.wikipedia.org/wiki/Joe_Williams_Sings_About_You!) |
| Say It Isn’t So | Say It Isn't So | Roulette (A Man Ain't Supposed to Cry), 1958 | 1957-10 | Vocal jazz | `7CP2pB4SSZFrju5h0gsyg9` | [1](https://en.wikipedia.org/wiki/A_Man_Ain't_Supposed_to_Cry) |
| You’re a Sweetheart | You're A Sweetheart | Roulette (Joe Williams Sings About You!), 1959 | 1959-07 | Vocal jazz | `5sm9LxISbS5JfWEJVr29gz` | [1](https://en.wikipedia.org/wiki/Joe_Williams_Sings_About_You!) |
| What Will I Tell My Heart | What Will I Tell My Heart | Roulette (A Man Ain't Supposed to Cry), 1958 | 1957-10 | Vocal jazz | `0CtEmNI9g7TGdjyRf1Httl` | [1](https://en.wikipedia.org/wiki/A_Man_Ain't_Supposed_to_Cry) |
| My Baby Just Cares for Me | My Baby Just Cares For Me | Verve (The Greatest!! Count Basie Plays, Joe Williams Sings Standards), 1956 | 1956-05-01 | Swing | `6ltFgQD4lEuLPb8H2FVb76` | [1](https://en.wikipedia.org/wiki/The_Greatest!!_Count_Basie_Plays,_Joe_Williams_Sings_Standards) |
| Jump for Joy | Jump for Joy | RCA Victor (Jump for Joy), 1963 | 1963 | Vocal jazz | `1SRCw0lLNaMsOeqktccwDo` | [1](https://en.wikipedia.org/wiki/Jump_for_Joy_(Joe_Williams_album)) |
| Singin’ in the Rain | Singin' In The Rain | Verve (The Greatest!! Count Basie Plays, Joe Williams Sings Standards), 1956 | 1956-04-28 | Swing | `4F5JOEGX5ddwdM1prirK0m` | [1](https://en.wikipedia.org/wiki/The_Greatest!!_Count_Basie_Plays,_Joe_Williams_Sings_Standards) |

Left out:

- Dinah: Memories Ad-Lib (Roulette, Oct 16-18 1958): only found on a 2014 'All Legacy Masters' compilation with no album credit; original take not verified
- Sometimes I'm Happy: Memories Ad-Lib (Roulette, Oct 16-18 1958): only found on a 2014 'All Legacy Masters' compilation with no album credit; original take not verified
- Sweet Sue, Just You: Memories Ad-Lib (Roulette, Oct 16-18 1958): only found on a 2014 'All Legacy Masters' compilation with no album credit; original take not verified
- Ain't Misbehavin': Memories Ad-Lib (Roulette, Oct 16-18 1958): only found on a 2014 'All Legacy Masters' compilation with no album credit; original take not verified
- All of Me: Memories Ad-Lib (Roulette, Oct 16-18 1958): only found on a 2014 'All Legacy Masters' compilation with no album credit; original take not verified
- The One I Love: Memories Ad-Lib (Roulette, Oct 16-18 1958): only found on a 2014 'All Legacy Masters' compilation with no album credit; original take not verified
- Memories of You: Memories Ad-Lib (Roulette, Oct 16-18 1958): only found on a 2014 'All Legacy Masters' compilation with no album credit; original take not verified
- Honeysuckle Rose (Memories Ad-Lib): no Spotify match for the 1958 take (other versions are later/Basie remasters)
- If I Could Be With You (Memories Ad-Lib): no Spotify result
- Baby, Won't You Please Come Home (Memories Ad-Lib): Spotify tracks are from the 1959 Basie 'Every Day I Have the Blues' album (1:58), a different session/arrangement
- That Kind of Woman, Sentimental & Melancholy, Have a Good Time, Me and the Blues, The Song Is You (1960-65 albums): no session dates found (only release years); not searched
- Every Day I Have the Blues, Roll 'Em Pete, I Can't Believe, A Fine Romance, There Will Never Be Another You, This Can't Be Love, I'm Beginning to See the Light, Too Close for Comfort, Out of Nowhere, It Don't Mean a Thing, I Only Have Eyes for You: already in catalog
- Basie-era blues (The Comeback, Alright Okay You Win, In the Evening, My Baby Upsets Me, Smack Dab): not in catalog

## Joe Williams (follow-up pass)

- MusicBrainz: https://musicbrainz.org/artist/de09faf8-c78b-4c3a-9c0d-76b1de15f40e
- Notes: Follow-up pass. Memories Ad-Lib re-checked on Spotify: still only a 2014 compilation copy of Dinah, so nothing added. jazzdisco.org has no leader page for Joe Williams and Wikipedia/other sources give no session dates for the 1960-65 Roulette/RCA albums, so none were searched. Nothing new added.
- Added: 0 recordings

Left out:

- Dinah, Sometimes I'm Happy, Sweet Sue Just You, Ain't Misbehavin', All of Me, The One I Love, Memories of You, Honeysuckle Rose, If I Could Be with You, Baby Won't You Please Come Home (Memories Ad-Lib (Roulette, Oct 1958)): Spotify has no original album; re-searched Dinah: only the 2014 All Legacy Masters compilation (3:16) with no album credit
- 1960-65 Roulette/RCA albums (Just the Blues, That Kind of Woman, Sentimental and Melancholy, Have a Good Time, Swingin' Night at Birdland, One Is a Lonesome Number, Me and the Blues) (Roulette/RCA): no session dates found (jazzdisco.org has no Joe Williams page; Wikipedia pages give release years only); not searched

## The Mills Brothers

- MusicBrainz: https://musicbrainz.org/artist/fb1080d4-aaf7-430e-b588-6a6ce79e2eb3
- Notes: Vocal quartet (Brunswick 1931-34, Decca 1934 on). DAHR (adp.library.ucsb.edu) was reachable only through web-search snippets, not directly, so only titles with a matrix date seen in those snippets are included. Spotify tracks sit on chronological compilations; where one title has two sessions, matching is by the compilation's chronological position and length, flagged in each note. Many catalog titles were already in the catalog.
- Added: 5 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Limehouse Blues | Limehouse Blues | Decca, 1934 | 1934-09-14 | Vocal jazz | `0M3SSIJB44909huGpjtnHM` | [1](https://adp.library.ucsb.edu/index.php/mastertalent/detail/103495/Mills_Brothers?Matrix_page=100000) |
| Some of These Days | Some of These Days | Decca, 1934 | 1934-09-14 | Vocal jazz | `554g5RvjRCCHp6aFjVwusG` | [1](https://adp.library.ucsb.edu/index.php/mastertalent/detail/103495/Mills_Brothers?Matrix_page=100000) |
| Rockin’ Chair | Rockin' Chair | Brunswick 6278, 1932 | 1932-03-08 | Vocal jazz | `1OPcYojIMO7z6HtMsLeyTx` | [1](https://adp.library.ucsb.edu/index.php/matrix/refer/2000649502) |
| Rockin’ Chair | Rockin' Chair | Decca, 1934 | 1934-09-14 | Vocal jazz | `2HCtJtReOHFxBHcULh4UnF` | [1](https://adp.library.ucsb.edu/index.php/matrix/detail/2000286753/38640-Rockin_chair) |
| Lazy River | Lazy River | Decca, 1941 | 1941-10-22 | Vocal jazz | `0hu3UT8WqWY37OnPXRXmiW` | [1](https://adp.library.ucsb.edu/index.php/matrix/detail/2000297967/69854-Lazy_river) |

Left out:

- Nobody's Sweetheart (Brunswick 6197, 1931): two 1931 takes (TE37231 on 25 Sept, E37288 on 9 Oct) and two Spotify tracks of different lengths on Chronological Vol. 1; could not tell which is which
- I Can't Give You Anything But Love (Brunswick B12782, 22 Dec 1932): Spotify has a Mills-only track (Vol. 2, 2:51) and one with Duke Ellington; unclear whether the 12-22-1932 session was the Ellington collaboration, so not added
- Georgia on My Mind, Basin Street Blues, Sweet Lorraine, Bugle Call Rag, Exactly Like You, Bye Bye Blackbird, Whispering and other Mills Brothers standards (Brunswick/Decca): no session date found (DAHR itself not reachable, only partial search snippets); not searched
- Sweet Georgia Brown, St. Louis Blues, I've Found a New Baby, It Don't Mean a Thing, Dinah, Sweet Sue, Baby Won't You Please Come Home, Tiger Rag, I'll Be Around, Old Folks at Home, Shine, You Rascal You, Lulu's Back in Town, Nagasaki, Chinatown, Flat Foot Floogie (various): duplicate of existing catalog recordings
- Paper Doll, Glow-Worm, Up a Lazy River (1950s), Be My Life's Companion etc. (Decca): not in catalog

## The Ink Spots

- MusicBrainz: https://musicbrainz.org/artist/75f47650-8a52-494a-8334-c5279bc6db09
- Notes: Pop vocal quartet (Decca 1939-1950s). DAHR was reachable only through web-search snippets, so only titles with a matrix date seen there were considered; those on Spotify were matched on compilations by length. Genre follows the existing catalog entries (Vocal jazz).
- Added: 3 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Memories of You | Memories of You | Decca, 1939 | 1939-10-03 | Vocal jazz | `4hQz8039EjNsKvsNPQZzdW` | [1](https://adp.library.ucsb.edu/index.php/matrix/refer/2000294576) |
| I’m Getting Sentimental Over You | I'm Getting Sentimental Over You | Decca, 1939 | 1939-10-11 | Vocal jazz | `6VKMutT1M42aqfGZSmIjQU` | [1](https://adp.library.ucsb.edu/index.php/matrix/refer/2000294865) |
| I’ll Never Smile Again | I'll Never Smile Again | Decca, 1940 | 1940-08-08 | Vocal jazz | `5yyQEHPb0BTElUrgeyGZ33` | [1](https://adp.library.ucsb.edu/names/106451) |

Left out:

- Until the Real Thing Comes Along (Decca matrix 69566, 25 Jul 1941): date found, but Spotify copies differ in length (3:20 vs 3:34-3:37 vs 4:53), so the 1941 take could not be confirmed
- Don't Get Around Much Anymore, I'm Beginning to See the Light (with Ella), Coquette, Prisoner of Love, To Each His Own (Decca): duplicate of existing catalog recordings
- Maybe (Decca 67863) (Decca 1940): different song with the same title (not Gershwin's)
- If I Didn't Care, Java Jive, My Prayer, Whispering Grass, Do I Worry, We'll Meet Again, Driftwood, etc. (Decca): not in catalog
- Deep Purple, My Reverie, Pennies from Heaven, If I Had You and other possible catalog tunes (Decca): no session date found in the searches; not searched on Spotify

## Mose Allison

- MusicBrainz: https://musicbrainz.org/artist/18b76828-4b12-44c1-b8d9-ae82b22557a0
- Notes: Piano/vocal jazz-blues artist. Dates are session dates from jazzdisco.org's Mose Allison discography (Prestige 1957-59, Columbia 1959-61, Atlantic 1962-70s). Spotify matches by title/album/length against the original issue; Prestige and Columbia reissue albums on Spotify carry the original takes. Genre: Mainstream jazz for trio/instrumental, Vocal jazz where Allison sings (existing catalog uses both). Whether How Long / Everything I Have / The Song Is Ended are sung is unverified.
- Added: 18 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Love for Sale | Love for Sale | Columbia CL 1444, 1960 | 1960-01-11 | Mainstream jazz | `3uOSzRU4YpZttwl4hK78aA` | [1](https://www.jazzdisco.org/mose-allison/discography/) |
| Love for Sale | Love for Sale (live) | Atlantic LP 1450, 1966 | 1965-10 | Mainstream jazz | `5QtXFWmLnVrdrhgmguDQXa` | [1](https://www.jazzdisco.org/mose-allison/discography/) |
| Prelude to a Kiss | Prelude to a Kiss | Prestige PRLP 7152 | 1958-08-15 | Mainstream jazz | `0NQ1Ruvo1y0vWnHFkJZ2Lo` | [1](https://www.jazzdisco.org/mose-allison/discography/) |
| Don’t Get Around Much Anymore | Don't Get Around Much Anymore | Prestige 45-130, 1958 | 1958-01-24 | Vocal jazz | `4NAghzmu2e1UYUmOw5JbAU` | [1](https://www.jazzdisco.org/mose-allison/discography/) |
| Since I Fell for You | Since I Fell for You (live) | Atlantic LP 1450, 1966 | 1965-10 | Vocal jazz | `0If9tm4sIyAvavoMtbUR8c` | [1](https://www.jazzdisco.org/mose-allison/discography/) |
| Blues in the Night | Blues in the Night | Atlantic SD 1550, 1970 | 1970-01-22 | Vocal jazz | `7uhLLG0YFQq8e44bKJaZ5A` | [1](https://www.jazzdisco.org/mose-allison/discography/) |
| How Long Has This Been Going On? | How Long Has This Been Going On | Prestige PRLP 7137, 1958 | 1958-01-24 | Mainstream jazz | `5Q1cFM6wPQkOWdUA1HERpQ` | [1](https://www.jazzdisco.org/mose-allison/discography/) |
| Old Devil Moon | Ole Devil Moon | Prestige PRLP 7215 | 1958-04-18 | Mainstream jazz | `6Jivvs4m93zXm73KFhxliX` | [1](https://www.jazzdisco.org/mose-allison/discography/) |
| I Ain’t Got Nobody (and Nobody Cares for Me) | I Ain't Got Nobody | Columbia CL 1565, 1960 | 1960-09-09 | Vocal jazz | `2eDtC02XZ4jKrJlrBSoYnj` | [1](https://www.jazzdisco.org/mose-allison/discography/) |
| Bye Bye Blues | Bye Bye Blues | Prestige PRLP 7137, 1958 | 1958-01-24 | Mainstream jazz | `30O602NZPKEFDW8Cx1F5PI` | [1](https://www.jazzdisco.org/mose-allison/discography/) |
| Cabin in the Sky | Cabin in the Sky | Prestige PRLP 7152 | 1958-08-15 | Mainstream jazz | `3n086ciTsU4WIjmWEd53dU` | [1](https://www.jazzdisco.org/mose-allison/discography/) |
| Everything I Have Is Yours | Everything I Have Is Yours | Atlantic LP 1398, 1962 | 1962-03-15 | Mainstream jazz | `5yF6Tp13bBByTF2utZYYsx` | [1](https://www.jazzdisco.org/mose-allison/discography/) |
| The Song Is Ended | The Song Is Ended | Atlantic LP 1398, 1962 | 1962-03-15 | Mainstream jazz | `7kzURAsQ0QeP4Xm6IwwIC7` | [1](https://www.jazzdisco.org/mose-allison/discography/) |
| Blueberry Hill | Blueberry Hill | Prestige PRLP 7091, 1957 | 1957-03-07 | Mainstream jazz | `0AB2ZAkM1FZujerSBanCMi` | [1](https://www.jazzdisco.org/mose-allison/discography/) |
| You Turned the Tables on Me | You Turned the Tables on Me | Columbia CL 1565, 1960 | 1960-06-28 | Vocal jazz | `1vS1TvT7InUczY5Qb2DwpL` | [1](https://www.jazzdisco.org/mose-allison/discography/) |
| You’re a Sweetheart | You're a Sweetheart | Columbia CL 1565, 1960 | 1960-06-30 | Vocal jazz | `2MU1LK3Oxwd7Ra24oe0oMz` | [1](https://www.jazzdisco.org/mose-allison/discography/) |
| You Are My Sunshine | You Are My Sunshine | Atlantic SD 1511, 1968 | 1968-07-10 | Vocal jazz | `46hAY7KPyhCfJTdPOksYwC` | [1](https://www.jazzdisco.org/mose-allison/discography/) |
| Stranger in Paradise | Stranger in Paradise | Prestige, c.1960 | 1958-04-18 | Mainstream jazz | `4FT7InLoeRy5MsEM51jkHm` | [1](https://www.jazzdisco.org/mose-allison/discography/) |

Left out:

- Do Nothing 'Till You Hear From Me (Prestige 45-150 / PRLP 7189, 1959-02-13): no Spotify match (only a live 2002 version)
- Trouble in Mind / I Thought About You / Please Don't Talk About Me / So Rare (various): duplicate of existing catalog recordings
- Old Devil Moon (1965 live), Don't Get Around Much Anymore (1965 live), You Are My Sunshine (1972 live), Since I Fell For You (1972), Do Nothin' Till You Hear From Me (1971), Blues in the Night alt, St. Louis Blues (1990s), Trouble in Mind (1987), My Ideal (various): not searched / skipped for yield: later or live duplicates of tunes already covered; lower-priority
- Parchman Farm, Seventh Son, Young Man Blues, Wild Man on the Loose and other originals (various): not in catalog

## Eddie Durham

- MusicBrainz: https://musicbrainz.org/artist/216b558a-3909-4ea5-9364-7c7c1f9e965d
- Notes: Guitarist, trombonist, arranger and composer (1906-1987). Little under his own name; the documented sessions are the March 1938 Commodore Kansas City Five date (jazzdisco.org, listed as Eddie Durham and His Base Four) and the Sept 1938 Kansas City Six session (Mosaic Lester Young/Basie discography, Durham a sideman). Wikipedia's discography lists only two leader albums (RCA 1974, JSP 1981) with no catalog tunes found. Spotify tracks are on compilations.
- Added: 3 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Love Me or Leave Me | Love Me or Leave Me | Columbia CG 33566 / Commodore XFL 14937 (not issued on 78 at the time) | 1938-03-18 | Swing | `3mnHgBwP2YLPs4LCYdV6QV` | [1](https://www.jazzdisco.org/kansas-city-five/discography) |
| Them There Eyes | Them There Eyes | Commodore 511, 1938 | 1938-09-27 | Swing | `6B5F5eoV97k0Kvb0K5akIE` | [1](https://www.mosaicrecords.com/the-lester-young-count-basie-sessions-1936-1947/) |
| I Know That You Know | I Know That You Know | Commodore 510, 1938 | 1938-03-18 | Swing | `62BNA5osAJbP0xPTyJOJLV` | [1](https://www.jazzdisco.org/kansas-city-five/discography) |

Left out:

- Topsy / Time Out / Wham (Durham compositions) (various): Spotify finds only Basie/Goodman/Tal Farlow/Tatum versions or nothing; no Durham-led recording of these found
- Moten Swing, I Want a Little Girl, Way Down Yonder in New Orleans (1932 / 1938): duplicate of existing catalog recordings
- Three Little Words (Kansas City Six, 1944) (Commodore): already in catalog; Durham not in that band
- Swinging the Blues, Jumpin' at the Woodside, Time Out, Topsy by Basie; Wham, Easter Parade etc. by Lunceford (1937-39): Durham arrangements/compositions but credited to other bandleaders; not Durham-led, skipped
- Eddie Durham's All-Star Girl Orchestra 1940s, RCA 1974 album, Blue Bone (JSP 1981) (various): no catalog tunes found in available discography sources

## Fats Domino

- MusicBrainz: https://musicbrainz.org/artist/e787de5d-49e2-4b1f-9bde-1fd3a671b971
- Notes: New Orleans R&B pianist. Session dates from Wikipedia's 'List of songs recorded by Fats Domino' (compiled from Imperial/Rick Coleman sources); the list's session table and song table disagree for several 1958 titles, flagged in notes. The 1950s Imperial singles/LPs on Spotify were matched by album and length. Genre kept as Rhythm and blues throughout.
- Added: 6 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Sheik of Araby | The Sheik of Araby | Imperial LP 9153 ...A Lot of Dominos!, 1960 | 1958 | Rhythm and blues | `1tEd3vYEYxdlmb0esRFRk6` | [1](https://en.wikipedia.org/wiki/List_of_songs_recorded_by_Fats_Domino) [2](https://en.wikipedia.org/wiki/Let%27s_Play_Fats_Domino) |
| Margie | Margie | Imperial 5585, 1959 | 1958-10-30 | Rhythm and blues | `1tZJwIbnUsbiTMZA8szfyj` | [1](https://en.wikipedia.org/wiki/List_of_songs_recorded_by_Fats_Domino) [2](https://en.wikipedia.org/wiki/Let%27s_Play_Fats_Domino) |
| When the Saints Go Marching In | When the Saints Go Marching In | Imperial 5569, 1959 | 1958-11-04 | Rhythm and blues | `595eQM07CBMdZKxsPFUU9o` | [1](https://en.wikipedia.org/wiki/List_of_songs_recorded_by_Fats_Domino) [2](https://en.wikipedia.org/wiki/Let%27s_Play_Fats_Domino) |
| My Blue Heaven | My Blue Heaven | Imperial 5386, 1956 | 1955-12-23 | Rhythm and blues | `78oKfI349JohexdJUjJWGU` | [1](https://en.wikipedia.org/wiki/List_of_songs_recorded_by_Fats_Domino) [2](https://en.wikipedia.org/wiki/Let%27s_Play_Fats_Domino) |
| Red Sails in the Sunset | Red Sails in the Sunset | ABC-Paramount 45-10484, 1963 | 1963-05-01 | Rhythm and blues | `64LiTj9DIdsUxnBf2JFuW2` | [1](https://en.wikipedia.org/wiki/List_of_songs_recorded_by_Fats_Domino) |
| Careless Love | Careless Love | Imperial 5145, 1951 | 1951 | Rhythm and blues | `6klq8HEMzrCwTxwnkX6C4V` | [1](https://en.wikipedia.org/wiki/List_of_songs_recorded_by_Fats_Domino) |

Left out:

- Once in a While (Imperial, Aug/Sept 1958 (I Miss You So)): no Spotify match (only French 'Surboum' budget track credited to an orchestra)
- Easter Parade (recorded 1959-06-18 (I Miss You So)): no Spotify match (only the French 'Surboum' budget release)
- Kansas City (ABC-Paramount 10596, 1964-10-08): only Spotify track is on a 1977 Volume II compilation; not confirmed as the 1964 take
- Rockin' Chair / Trust in Me (Imperial 1951-52): different songs with the same titles (Domino/Young and Domino/Jarrett originals), not the catalog tunes
- Blueberry Hill, Coquette (Imperial 1956/1958): duplicate of existing catalog recordings
- Sentimental Journey, When You're Smiling, I'm in the Mood for Love, As Time Goes By etc. (live / 1960s-80s / instrumental sessions): live or late recordings, not searched
- Ain't That a Shame, I'm Walkin', Blue Monday, Walking to New Orleans, etc. (Imperial): not in catalog

## Dave Bartholomew

- MusicBrainz: https://musicbrainz.org/artist/9ad119e3-8a03-41a9-9ba8-fa754390b81d
- Notes: Existing catalog: none. MusicBrainz intersect found I'll Never Be the Same (Imperial ~1950-52, Chronological Classics 1950-52 and other comps), Flamingo (1:30 on 2019 Ace comp), A Sunday Kind of Love (Jump Children Imperial comp), plus 1999 festival live Blueberry Hill/Red Sails in the Sunset. DAHR was blocked (403) and no session dates found, so nothing added.
- Added: 0 recordings

Left out:

- I'll Never Be the Same: no session date found (circa 1950-52 Imperial); not searched on Spotify
- Flamingo: undated, 2019 comp
- A Sunday Kind of Love: undated Imperial single, unverified
- Blueberry Hill / Red Sails in the Sunset: 1999 festival live
- Night Train / Sentimental Journey: later or undated

## Clyde McPhatter

- MusicBrainz: https://musicbrainz.org/artist/3c562ee6-4855-4a11-8411-5e9e6c10586a
- Notes: Existing catalog: White Christmas (Drifters 1954). Candidates found on MGM/Mercury 1959-61 comps (The Glory of Love, I Never Knew, How Deep Is the Ocean, These Foolish Things) but no session dates found and the I Never Knew composition and Maybe identity are unverified, so nothing added.
- Added: 0 recordings

Left out:

- The Glory of Love: MGM c.1960, session date not found; not searched
- I Never Knew: Mercury 1961 single; composition unverified; not searched
- How Deep Is the Ocean: undated; only on 1999 comp
- These Foolish Things: undated
- Maybe: Chantels song likely, not Gershwin
- White Christmas: duplicate of existing

## Joe Houston

- MusicBrainz: https://musicbrainz.org/artist/892e5f2e-af97-42cc-a525-e1b62b951b7a
- Notes: Candidates on Cornbread and Cabbage Greens (Ace 1992; Cash/Money 1952-55 masters per AllMusic range 1952-12-30 to 1955): Flying Home (2:29 and 3:37), Sentimental Journey 2:35, Lester Leaps In 2:24, I Cover the Waterfront 2:43; Route 66 and C Jam Blues on a 1993 comp. No per-track session dates found (discography sites unreachable), nothing added.
- Added: 0 recordings

Left out:

- Flying Home: undated 1952-55, not searched
- Sentimental Journey: undated
- Lester Leaps In: undated
- I Cover the Waterfront: undated
- Route 66 / C Jam Blues / I Want a Little Girl: 1993 comp, undated

## Clarence "Gatemouth" Brown

- MusicBrainz: https://musicbrainz.org/artist/039e3952-2f73-49f4-86fe-7aaee4a89a17
- Notes: MusicBrainz recording list intersected with catalog titles. No 1940s-50s Peacock sides of catalog tunes found. Only the late albums matched. Dates conflict between sources (see notes); dates are approximate to the month.
- Added: 2 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Don’t Get Around Much Anymore | Don't Get Around Much Anymore | Blue Thumb, American Music, Texas Style, 1999 | 1999-01 | Swing | `5OWouBJH59eEWVDoXAL5yN` | [1](https://mb.videolan.org/track/b655ea8b-cdd0-37b2-a08c-dbd2d774566f) |
| I’m Beginning to See the Light | I'm Beginning To See The Light | Blue Thumb, American Music, Texas Style, 1999 | 1999-01 | Swing | `0FYrgkZwvS1P1xfLFlcZfn` | [1](https://mb.videolan.org/track/b655ea8b-cdd0-37b2-a08c-dbd2d774566f) |

Left out:

- Flying Home (Gate Swings): no Spotify match for Gate Swings (Verve, rec. 1996-11-18/20 New Orleans)
- C Jam Blues (No Looking Back): only Spotify track is the 1992 No Looking Back album (Alligator); session date not verified, not added
- Don't Get Around Much Anymore (Bogalusa Boogie Man 1:12): fragment, 2006 comp
- Heat Wave: 2005 album of same name is Brown's own tune, not Berlin's (unverified)
- Gate Swings other tracks: not checked

## Ernie Freeman

- MusicBrainz: https://musicbrainz.org/artist/572a75b8-1a66-4705-98a3-f8ee8b337130
- Notes: Pianist/arranger. Only MusicBrainz and web search used; DAHR was blocked. Five standards from the 1958 Imperial album Dreaming With Freeman, dated by album release (dateIsRelease). Genre is a judgement call (instrumental pop/R&B combo; could be argued Swing/Mainstream). Only catalog overlap: Sarah Vaughan Midnight Sun (existing) is not his. More (1967 Hit Maker) and A Taste of Honey (2014 comp) not searched.
- Added: 5 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| September Song | September Song | Imperial LP, Dreaming With Freeman, 1958 | 1958 (release) | Rhythm and blues | `5YCSs8DBgAyiYSmC2jf6t6` | [1](https://musicbrainz.org/artist/572a75b8-1a66-4705-98a3-f8ee8b337130) |
| Poinciana | Poinciana | Imperial LP, Dreaming With Freeman, 1958 | 1958 (release) | Rhythm and blues | `60TZREfg3GDydvB8LHWvYG` | [1](https://musicbrainz.org/artist/572a75b8-1a66-4705-98a3-f8ee8b337130) |
| Street of Dreams | Street of Dreams | Imperial LP, Dreaming With Freeman, 1958 | 1958 (release) | Rhythm and blues | `11tSkrsUswi1y9bnSg8oL2` | [1](https://musicbrainz.org/artist/572a75b8-1a66-4705-98a3-f8ee8b337130) |
| I’ll See You in My Dreams | I'll See You in My Dreams | Imperial LP, Dreaming With Freeman, 1958 | 1958 (release) | Rhythm and blues | `4hHO1qSthp3dFvaIBK1oZ7` | [1](https://musicbrainz.org/artist/572a75b8-1a66-4705-98a3-f8ee8b337130) |
| The Glory of Love | The Glory of Love | Imperial LP, Dreaming With Freeman, 1958 | 1958 (release) | Rhythm and blues | `6qLER1fDlJCPyXbQD3EVdS` | [1](https://musicbrainz.org/artist/572a75b8-1a66-4705-98a3-f8ee8b337130) |

Left out:

- More (Theme from Mondo Cane) (Hit Maker): not searched: 1967 album Hit Maker, undated session, unlikely a standard take
- A Taste of Honey: 2014 release, no original session date found

## Johnny Hodges

- MusicBrainz: https://musicbrainz.org/artist/881d33d8-e86f-42e8-b571-dbde156f6907
- Notes: Johnny Hodges' own small-group dates only. Dates and per-track groupings come from jazzdisco.org's Verve/Norgran/Clef catalog pages (8100-8800 series; per-session dates, matrix numbers), cross-checked with Wikipedia album pages (e.g. Stride Right, Everybody Knows Johnny Hodges, Blues A-Plenty). Spotify picks prefer the original Norgran/Verve album track; where only Complete Jazz Series issues carried a date label equal to the session date (04-09-54) that issue was used. The Verve Wild Bill Davis/Hodges albums (1963-66) are not on Spotify and were rejected. 1951-56 Norgran dates genre Swing (Ellingtonian small band, R&B-tinged only on some blues titles), 1956+ Mainstream jazz. Heavy overlap in the 1958-11-18 Gershwin strings LP (12 tunes, Stuttgart per jazzdisco). Unsearched dated candidates are listed in rejected.
- Added: 40 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Summertime | Summertime | Verve MGV-8314 Johnny Hodges and His Strings Play the Prettiest Gershwin, 1959 | 1958-11-18 | Mainstream jazz | `08v4mlt9hWDkejh7kP7YS4` | [1](https://www.jazzdisco.org/verve-records/catalog-8300-series/) |
| Sweet Georgia Brown | Sweet Georgia Brown | Norgran MGN-1059 In a Tender Mood, 1956 | 1952-03-25 | Swing | `7mr3RzznsgCJqgjtpDH6N4` | [1](https://www.jazzdisco.org/verve-records/catalog-8100-series/) |
| The Man I Love | The Man I Love | Verve MGV-8314 Johnny Hodges and His Strings Play the Prettiest Gershwin, 1959 | 1958-11-18 | Mainstream jazz | `2XjwQ6tg0sCE73x2n7Y3qr` | [1](https://www.jazzdisco.org/verve-records/catalog-8300-series/) |
| Oh, Lady Be Good! | Oh, Lady Be Good | Verve MGV-8314 Johnny Hodges and His Strings Play the Prettiest Gershwin, 1959 | 1958-11-18 | Mainstream jazz | `1yNkXttFI1qbvPfoP7MVmi` | [1](https://www.jazzdisco.org/verve-records/catalog-8300-series/) |
| Take the "A" Train | Take The "A" Train | Verve MGV-8203 Duke's in Bed, 1957 | 1956-09-01 | Mainstream jazz | `3eVQbEPggRRV1d2mc65s3M` | [1](https://www.jazzdisco.org/verve-records/catalog-8200-series/) [2](https://en.wikipedia.org/wiki/Duke%27s_in_Bed) |
| Tenderly | Tenderly | Norgran MGN-1059 In a Tender Mood, 1956 | 1952-03-25 | Swing | `6X5MQ2uBhHIvz90XM71gRP` | [1](https://www.jazzdisco.org/verve-records/catalog-8100-series/) |
| Indiana (Back Home Again in Indiana) | Indiana | Norgran MGN-1061 The Blues, 1956 | 1953-09-17 | Swing | `5pdvknrTLOLhxDBNXgG0hH` | [1](https://www.jazzdisco.org/verve-records/catalog-8100-series/) |
| Satin Doll | Satin Doll | Verve MGV-8358 Blues-A-Plenty, 1960 | 1958-04-05 | Mainstream jazz | `4pBk0rIzVgAFvVxnM9WQoH` | [1](https://www.jazzdisco.org/verve-records/catalog-8300-series/) [2](https://en.wikipedia.org/wiki/Blues_A-Plenty) |
| But Not for Me | But Not for Me | Verve MGV-8314 Johnny Hodges and His Strings Play the Prettiest Gershwin, 1959 | 1958-11-18 | Mainstream jazz | `2MAVtJE4twOCRcbYXYoNc5` | [1](https://www.jazzdisco.org/verve-records/catalog-8300-series/) |
| On the Sunny Side of the Street | On The Sunny Side Of The Street | Norgran MGN-1060 Used to Be Duke, 1956 | 1954-07-02 | Swing | `3FAweDLYCPCPac82221ULG` | [1](https://www.jazzdisco.org/verve-records/catalog-8100-series/) |
| Love Is Here to Stay | Love Is Here to Stay | Verve MGV-8314 Johnny Hodges and His Strings Play the Prettiest Gershwin, 1959 | 1958-11-18 | Mainstream jazz | `2v9RdgArIR7oRD7d3JdS4j` | [1](https://www.jazzdisco.org/verve-records/catalog-8300-series/) |
| Perdido | Perdido | Norgran Perdido LP (Verve MGV-8179, 1957) | 1955-01-07 | Swing | `4JRzgio92aITTvooAWAEV4` | [1](https://www.jazzdisco.org/verve-records/catalog-8100-series/) |
| Perdido | Perdido | Verve V-8647 Stride Right, 1966 | 1966-01-14 | Mainstream jazz | `7neOD04WYeoxhnFvijFM1E` | [1](https://www.jazzdisco.org/verve-records/catalog-8600-series/) [2](https://en.wikipedia.org/wiki/Stride_Right) |
| Tea for Two | Tea for Two | Norgran MGN-1059 In a Tender Mood, 1956 | 1952-03-25 | Swing | `63taTCgIk0mBSdLVeRZutb` | [1](https://www.jazzdisco.org/verve-records/catalog-8100-series/) |
| Someone to Watch Over Me | Someone to Watch over Me | Verve MGV-8314 Johnny Hodges and His Strings Play the Prettiest Gershwin, 1959 | 1958-11-18 | Mainstream jazz | `3WJgoqPaTXX0hbDasdPFqJ` | [1](https://www.jazzdisco.org/verve-records/catalog-8300-series/) |
| They Can’t Take That Away from Me | They Can't Take That Away from Me | Verve MGV-8314 Johnny Hodges and His Strings Play the Prettiest Gershwin, 1959 | 1958-11-18 | Mainstream jazz | `55Cqqt4uCPJ0MhNIKUejkC` | [1](https://www.jazzdisco.org/verve-records/catalog-8300-series/) |
| ’S Wonderful! | S Wonderful | Verve MGV-8314 Johnny Hodges and His Strings Play the Prettiest Gershwin, 1959 | 1958-11-18 | Mainstream jazz | `4cqej7m5qmxSBfaMlAwCEn` | [1](https://www.jazzdisco.org/verve-records/catalog-8300-series/) |
| Don’t Get Around Much Anymore | Don't Get Around Much Anymore (04-09-54) | Norgran, issued on In a Mellow Tone (Verve MGV-8180, 1957) | 1954-04-09 | Swing | `7vPJ5om33RVXW096jLKmQ4` | [1](https://www.jazzdisco.org/verve-records/catalog-8100-series/) |
| Gone with the Wind | Gone With The Wind | Verve MGV-8358 Blues-A-Plenty, 1960 | 1958-04-05 | Mainstream jazz | `328DcmekpxrhOL4SYI6t9V` | [1](https://www.jazzdisco.org/verve-records/catalog-8300-series/) [2](https://en.wikipedia.org/wiki/Blues_A-Plenty) |
| C Jam Blues | C Jam Blues | Verve V-8647 Stride Right, 1966 | 1966-01-14 | Mainstream jazz | `6UNnSFhRI0SQdKnWBXDB54` | [1](https://www.jazzdisco.org/verve-records/catalog-8600-series/) [2](https://en.wikipedia.org/wiki/Stride_Right) |
| I Let a Song Go Out of My Heart | I Let A Song Go Out Of My Heart (04-09-54) | Norgran, issued on In a Mellow Tone (Verve MGV-8180, 1957) | 1954-04-09 | Swing | `32cgM2xL8z2AL8GFSsjMMa` | [1](https://www.jazzdisco.org/verve-records/catalog-8100-series/) |
| Nice Work If You Can Get It | Nice Work If You Can Get It | Verve MGV-8314 Johnny Hodges and His Strings Play the Prettiest Gershwin, 1959 | 1958-11-18 | Mainstream jazz | `6W7xi2AOoFNkHFEBZmNJDM` | [1](https://www.jazzdisco.org/verve-records/catalog-8300-series/) |
| Mood Indigo | Mood Indigo | Norgran Perdido LP (Verve MGV-8179, 1957) | 1955-01-07 | Swing | `3TlFPZOxqPpUqtEbIBbYmZ` | [1](https://www.jazzdisco.org/verve-records/catalog-8100-series/) |
| Sheik of Araby | Sheik of Araby | Norgran MGN-1061 The Blues, 1956 | 1952-12-11 | Swing | `6v3YSUd0DnSDNk62MdlvOq` | [1](https://www.jazzdisco.org/verve-records/catalog-8100-series/) |
| Somebody Loves Me | Somebody Loves Me | Verve MGV-8314 Johnny Hodges and His Strings Play the Prettiest Gershwin, 1959 | 1958-11-18 | Mainstream jazz | `1nkbxUIoRkRXoAtibevPer` | [1](https://www.jazzdisco.org/verve-records/catalog-8300-series/) |
| Rose Room | Rose Room | Norgran Perdido LP (Verve MGV-8179, 1957) | 1955-01-07 | Swing | `6Y1jU72I46rPHoknKCRiy0` | [1](https://www.jazzdisco.org/verve-records/catalog-8100-series/) |
| Rosetta | Rosetta | Verve V-8647 Stride Right, 1966 | 1966-01-14 | Mainstream jazz | `7fmCM5RSbQkecajfS8rTdy` | [1](https://www.jazzdisco.org/verve-records/catalog-8600-series/) [2](https://en.wikipedia.org/wiki/Stride_Right) |
| I’m Beginning to See the Light | I'm Beginning To See The Light | Verve V-8647 Stride Right, 1966 | 1966-01-14 | Mainstream jazz | `5Wq3bvnoA9K5l6SQZRt1Xh` | [1](https://www.jazzdisco.org/verve-records/catalog-8600-series/) [2](https://en.wikipedia.org/wiki/Stride_Right) |
| Just Squeeze Me (But Don’t Tease Me) | Just Squeeze Me | Verve MGV-8203 Duke's in Bed, 1957 | 1956-09-01 | Mainstream jazz | `6JCUViVbYIYWC2UYdH8ZRd` | [1](https://www.jazzdisco.org/verve-records/catalog-8200-series/) [2](https://en.wikipedia.org/wiki/Duke%27s_in_Bed) |
| It Had to Be You | It Had To Be You | Verve MGV-8203 Duke's in Bed, 1957 | 1956-09-01 | Mainstream jazz | `0wZbQ18RGZWDrR67oS7Be6` | [1](https://www.jazzdisco.org/verve-records/catalog-8200-series/) [2](https://en.wikipedia.org/wiki/Duke%27s_in_Bed) |
| Soon | Soon | Verve MGV-8314 Johnny Hodges and His Strings Play the Prettiest Gershwin, 1959 | 1958-11-18 | Mainstream jazz | `3odQB1ePyFRYbHb1cwcdw8` | [1](https://www.jazzdisco.org/verve-records/catalog-8300-series/) |
| A Flower Is a Lovesome Thing | A Flower Is A Lovesome Thing | Impulse! Everybody Knows Johnny Hodges, 1964 | 1964-02-06 | Mainstream jazz | `3dblN4E9Dy4cum70D0Fy2L` | [1](https://en.wikipedia.org/wiki/Everybody_Knows_Johnny_Hodges) |
| I Didn’t Know About You | I Didn't Know About You | Verve MGV-8358 Blues-A-Plenty, 1960 | 1958-04-05 | Mainstream jazz | `3NvkLcH5iq8rXkDtp5QGkm` | [1](https://www.jazzdisco.org/verve-records/catalog-8300-series/) [2](https://en.wikipedia.org/wiki/Blues_A-Plenty) |
| Don’t Take Your Love from Me | Don't Take Your Love From Me | Verve MGV-8358 Blues-A-Plenty, 1960 | 1958-04-05 | Mainstream jazz | `0yMntBQvB8hIcsrt5YSVIE` | [1](https://www.jazzdisco.org/verve-records/catalog-8300-series/) [2](https://en.wikipedia.org/wiki/Blues_A-Plenty) |
| Warm Valley | Warm Valley | Norgran MGN-1060 Used to Be Duke, 1956 | 1954-08-05 | Swing | `373cEVkcZ8HpP5WtgjSGq8` | [1](https://www.jazzdisco.org/verve-records/catalog-8100-series/) |
| This Love of Mine | This Love of Mine | Norgran Perdido LP (Verve MGV-8179, 1957) | 1952-07-22 | Swing | `3bwflhQcsADlS0OSUNof26` | [1](https://www.jazzdisco.org/verve-records/catalog-8100-series/) |
| Johnny Come Lately | Johnny Come Lately | Verve MGV-8271 The Big Sound, 1958 | 1957-06-26 | Mainstream jazz | `3ms0IWJ0GEyEtwPitxKnLd` | [1](https://www.jazzdisco.org/verve-records/catalog-8200-series/) |
| Black and Tan Fantasy | Black And Tan Fantasy | Verve MGV-8203 Duke's in Bed, 1957 | 1956-09-01 | Mainstream jazz | `1catkf1CzRuytuhmGmq1EO` | [1](https://www.jazzdisco.org/verve-records/catalog-8200-series/) [2](https://en.wikipedia.org/wiki/Duke%27s_in_Bed) |
| They All Laughed | They All Laughed | Verve MGV-8314 Johnny Hodges and His Strings Play the Prettiest Gershwin, 1959 | 1958-11-18 | Mainstream jazz | `58OmCzSKYGqPC28wi86LYB` | [1](https://www.jazzdisco.org/verve-records/catalog-8300-series/) |
| Wham | Wham | Norgran MGN-1048 Castle Rock, 1955 | 1952-01-13 | Swing | `0dYj2DKpPFlAO5pzkcI4BW` | [1](https://www.jazzdisco.org/verve-records/catalog-8100-series/) |

Left out:

- Solitude (1951-02-28) and Sophisticated Lady (1951-03-03), Norgran/Clef: no original-take Spotify match (only 1961 concert or undated compilation versions)
- Day Dream (1952-01-17) and Come Sunday (1952-12-11): only undated compilation tracks on Spotify (BD Music / 64 Masterpieces / Not So Dukish bonus); could not confirm same take
- All of Me (1954-08-05, Used to Be Duke): no matching track length/album on Spotify
- What Is There to Say (Gerry Mulligan Meets Johnny Hodges, 1959-11-17): Spotify only has Mulligan's other recordings (Columbia, concert); album not found
- There Is No Greater Love (Blue Hodge, 1961-08-24): only a different Wild Bill Davis/Les Spann compilation track found
- Tangerine, I Let a Song Go Out of My Heart (1963-05-15); Satin Doll (1964-04-28); I Cried for You, Love You Madly (Mess of Blues, 1963-09): Blue Rabbit / Mess of Blues not on Spotify in PL (searched with album and with Wild Bill Davis credit)
- Warm Valley, Solitude, I'll Walk Alone, Somebody Loves Me (Joe's Blues 1965-01-06/07); Take the A Train, Nearness of You, Peg o' My Heart (Wings & Things 1965-07); Stormy Weather (Blue Pyramid 1966-01-17): Wild Bill Davis/Hodges Verve albums not found on Spotify (only the RCA Con-Soul and Sax appears); no match
- Mean to Me, Over the Rainbow (Swing's Our Thing, 1967-11-14/15); You've Changed (Don't Sleep in the Subway, 1967-08-17); Sometimes I'm Happy, I Can't Believe That You're in Love With Me (Blue Notes, 1966): not found on Spotify (album or credited-as-Hodges); Blue Notes I Can't Believe only appears as different 1956-61/1963 sessions
- Dated sessions not searched: Sandy's Gone (Deep Purple 1963-09-03), Eleventh Hour 1962-08 (In a Sentimental Mood, Solitude, Prelude to a Kiss, Satin Doll, Don't Blame Me, Warm Valley, Something to Live For), Back to Back 1959-02-20 (Beale Street Blues, St. Louis Blues, Royal Garden Blues, Loveless Love, Weary Blues), Side by Side (Let's Fall in Love 1958-08-14, Squeeze Me 1959-02-20), Strayhorn 1961-12 (Star Dust, I Got It Bad, Don't Get Around Much Anymore, Azure, Lucky So and So), Hawkins/Eldridge/Hodges Village Gate Perdido 1962-08-15, Con-Soul and Sax (RCA, 1965-01), Triple Play (RCA, 1967-01), Stride Right/other: dated candidates left unsearched to keep the batch short (not Spotify-blocked); worth a second pass
- Existing in catalog, skipped: Jeep Is Jumpin 1938, Day Dream 1940, Things Ain't What They Used to Be / Passion Flower / Squatty Roo 1941, Lotus Blossom 1959-04-07, Main Stem 1964, Day Dream with Strayhorn 1961, Basin Street Blues 1959 (Ellington-Hodges)
- Caravan (Castle Rock/Prestige 1951), Satin Doll (Hawkins-Eldridge-Hodges 1962): Caravan date/session unverified; Satin Doll Village Gate already in catalog
- Other repertoire (Wham-like originals, blues, Ellington/Strayhorn tunes outside the catalog): not in catalog

## Johnny Hodges (follow-up pass)

- MusicBrainz: https://musicbrainz.org/artist/881d33d8-e86f-42e8-b571-dbde156f6907
- Notes: Second pass on Johnny Hodges: the dated-but-unsearched Verve sessions left by the first pass. Dates/personnel from jazzdisco.org Verve 8300/8400 series pages already saved in work-heywood-hodges-drb-morse/jd; Con-Soul & Sax and Triple Play dates/tracklists from the Wikipedia album pages (RCA is not on jazzdisco's Verve pages). 15 recordings added (Back to Back/Side by Side 1958-59 and The Eleventh Hour 1962); all matched original Verve album tracks by title, album and length (the 1962 tracks are 2:00-2:59 on the original LP; the 2011 'Not So Dukish' and 2013 Lalo Schifrin 'I'm in Another World' tracks are other sessions). Spotify then returned a 16 h rate limit (QUOTA_EXCEEDED, resumes 2026-12-03 ~08:13 local), so the 1961 Strayhorn session, Con-Soul & Sax, Triple Play and two unreleased 1959/60 sessions are in 'pending' with suggested queries (q/a3-a6.txt in the work dir). Genre: Mainstream jazz for all added.
- Added: 15 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| In a Sentimental Mood | In A Sentimental Mood | Verve V6-8492 (The Eleventh Hour), 1962 | 1962-08 | Mainstream jazz | `1EL9atMTsq9yX0gmCReH5c` | [1](https://www.jazzdisco.org/verve-records/catalog-8400-series/) |
| St. Louis Blues | St. Louis Blues | Verve MGV-8317 (Back to Back), 1959 | 1959-02-20 | Mainstream jazz | `1Ab0dse7rzYreCZsvryjQ7` | [1](https://www.jazzdisco.org/verve-records/catalog-8300-series/) |
| Don’t Blame Me | Don't Blame Me | Verve V6-8492 (The Eleventh Hour), 1962 | 1962-08 | Mainstream jazz | `1q2hy2lbOAXINJxfS8RXS5` | [1](https://www.jazzdisco.org/verve-records/catalog-8400-series/) |
| Satin Doll | Satin Doll - 1962 Album Version | Verve V6-8492 (The Eleventh Hour), 1962 | 1962-08 | Mainstream jazz | `0ujkNp0fOnnMAPelTHXgOo` | [1](https://www.jazzdisco.org/verve-records/catalog-8400-series/) |
| Prelude to a Kiss | Prelude To A Kiss | Verve V6-8492 (The Eleventh Hour), 1962 | 1962-08 | Mainstream jazz | `28vo1etxxEqQzLFfSmNRsZ` | [1](https://www.jazzdisco.org/verve-records/catalog-8400-series/) |
| Solitude | Solitude - 1962 Album Version | Verve V6-8492 (The Eleventh Hour), 1962 | 1962-08 | Mainstream jazz | `5G2tlr3x3DSkbFPgC3MD1A` | [1](https://www.jazzdisco.org/verve-records/catalog-8400-series/) |
| Squeeze Me | Squeeze Me - 2025 Remaster | Verve MGV-8345 (Side by Side), 1960 | 1959-02-20 | Mainstream jazz | `1DUI3PwPB5dWxJeVHJWRsC` | [1](https://www.jazzdisco.org/verve-records/catalog-8300-series/) |
| Royal Garden Blues | Royal Garden Blues | Verve MGV-8317 (Back to Back), 1959 | 1959-02-20 | Mainstream jazz | `06KmzYr2uq7NuplBMqr6m5` | [1](https://www.jazzdisco.org/verve-records/catalog-8300-series/) |
| Something to Live For | Something To Live For | Verve V6-8492 (The Eleventh Hour), 1962 | 1962-08 | Mainstream jazz | `6KVNgm0pbu7Fu3E6EnLRZ7` | [1](https://www.jazzdisco.org/verve-records/catalog-8400-series/) |
| Beale Street Blues | Beale Street Blues | Verve MGV-8317 (Back to Back), 1959 | 1959-02-20 | Mainstream jazz | `57r6SumHwNRs2WC8x1Fdyr` | [1](https://www.jazzdisco.org/verve-records/catalog-8300-series/) |
| Let’s Fall in Love | Let's Fall In Love | Verve MGV-8345 (Side by Side), 1960 | 1958-08-14 | Mainstream jazz | `1FDYQMyfrGqQy7yiVxfoYZ` | [1](https://www.jazzdisco.org/verve-records/catalog-8300-series/) |
| I Didn’t Know About You | I Didn't Know About You - 1962 Album Version | Verve V6-8492 (The Eleventh Hour), 1962 | 1962-08 | Mainstream jazz | `2weLD5VwhFAN1gMjcuGucH` | [1](https://www.jazzdisco.org/verve-records/catalog-8400-series/) |
| Warm Valley | Warm Valley - 1962 Album Version | Verve V6-8492 (The Eleventh Hour), 1962 | 1962-08 | Mainstream jazz | `2drgbRiS7u8h6JVE47casq` | [1](https://www.jazzdisco.org/verve-records/catalog-8400-series/) |
| Weary Blues | Weary Blues | Verve MGV-8317 (Back to Back), 1959 | 1959-02-20 | Mainstream jazz | `44KCTphC8aZTHm2UJxmC2r` | [1](https://www.jazzdisco.org/verve-records/catalog-8300-series/) |
| Loveless Love | Loveless Love | Verve MGV-8317 (Back to Back), 1959 | 1959-02-20 | Mainstream jazz | `4yZykIG01zgZBHGlzinrz0` | [1](https://www.jazzdisco.org/verve-records/catalog-8300-series/) |

Left out:

- Basin Street Blues (1959-02-20), Day Dream (1961-12), Take the A Train, other tunes already in catalog: already in catalog (existing-for)
- Star Eyes 1950, A Foggy Day/You Took Advantage of Me/Poinciana/Prisoner of Love 1954-11-12: Benny Carter/Charlie Parker alto-saxes dates, not Hodges-led; not searched
- Sophisticated Lady (1951), Come Sunday (1952), Solitude (1951), Satin Doll Village Gate 1962: carried over from first pass: no original take / already in catalog
- There Is No Greater Love (1961-08-24), Wild Bill Davis Verve albums 1963-66, RCA 1966-67 Blue Notes/Subway: carried over from first pass: not found on Spotify in PL
- Non-catalog titles on these LPs (Guitar Amour, Eleventh Hour Theme, Jeep's Blues, Tailor Made, Juice A-Plenty, Take 'Em Off, Monkey on a Limb, ...): not in catalog

## Johnny Hodges (follow-up pass 2)

- MusicBrainz: https://musicbrainz.org/artist/881d33d8-e86f-42e8-b571-dbde156f6907
- Notes: Resumed after the Spotify quota lifted: the pending titles from johnny-hodges-2.json. 13 added: five from the Dec 1961 Strayhorn-arranged session (jazzdisco), seven from RCA Con-Soul & Sax (1965-01-07, Wikipedia; personnel is the album-level list), and My Melancholy Baby from the 1959-04 A Smooth One session. Existing-for was rerun first: none of these were in the catalog (only Day Dream 1961 and Lotus Blossom 1959-04-07 for these sessions). Triple Play 1967-01 titles were not found as original takes; the 1960 unissued titles are not on Spotify.
- Added: 13 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Star Dust | Stardust | Verve V6-8452 (Johnny Hodges with Billy Strayhorn and the Orchestra), 1962 | 1961-12-11 | Mainstream jazz | `2ZUx3gjZPsT2ilDSxEIj5e` | [1](https://www.jazzdisco.org/verve-records/catalog-8400-series/) |
| On Green Dolphin Street | On Green Dolphin Street | RCA Victor LPM-3393 (Con-Soul & Sax), 1965 | 1965-01-07 | Mainstream jazz | `2VrlxABkA8T1HK0eFTgwiB` | [1](https://en.wikipedia.org/wiki/Con-Soul_%26_Sax) |
| Sophisticated Lady | Sophisticated Lady | RCA Victor LPM-3393 (Con-Soul & Sax), 1965 | 1965-01-07 | Mainstream jazz | `01oFm1Aw6xL03AtInR7dHS` | [1](https://en.wikipedia.org/wiki/Con-Soul_%26_Sax) |
| On the Sunny Side of the Street | On the Sunny Side of the Street | RCA Victor LPM-3393 (Con-Soul & Sax), 1965 | 1965-01-07 | Mainstream jazz | `6rqCaMOkopgAKI4beaNyOJ` | [1](https://en.wikipedia.org/wiki/Con-Soul_%26_Sax) |
| I Got It Bad (and That Ain’t Good) | I've Got It Bad And That Ain't Good | Verve V6-8452 (Johnny Hodges with Billy Strayhorn and the Orchestra), 1962 | 1961-12-11 | Mainstream jazz | `5ixYtWDtAaaj89KFMWbgEj` | [1](https://www.jazzdisco.org/verve-records/catalog-8400-series/) |
| Don’t Get Around Much Anymore | Don't Get Around Much Anymore | Verve V6-8452 (Johnny Hodges with Billy Strayhorn and the Orchestra), 1962 | 1961-12-11 | Mainstream jazz | `5uv1GaH4DXrszGo6TnQLue` | [1](https://www.jazzdisco.org/verve-records/catalog-8400-series/) |
| My Melancholy Baby | My Melancholy Baby | Verve MGV-8350 (A Smooth One), unissued at the time | 1959-04-08 | Mainstream jazz | `4Na8WephLduzdy7obALzQf` | [1](https://www.jazzdisco.org/verve-records/catalog-8300-series/) |
| I’m Beginning to See the Light | I'm Beginning to See the Light | RCA Victor LPM-3393 (Con-Soul & Sax), 1965 | 1965-01-07 | Mainstream jazz | `6ff6TiLNtZwTFj0aSKthPb` | [1](https://en.wikipedia.org/wiki/Con-Soul_%26_Sax) |
| I’m Just a Lucky So and So | I'm Just A Lucky So-And-So | Verve V6-8452 (Johnny Hodges with Billy Strayhorn and the Orchestra), 1962 | 1961-12-12 | Mainstream jazz | `5MxBg07YhAdq9CeF19LouF` | [1](https://www.jazzdisco.org/verve-records/catalog-8400-series/) |
| Drop Me off in Harlem | Drop Me Off In Harlem | RCA Victor LPM-3393 (Con-Soul & Sax), 1965 | 1965-01-07 | Mainstream jazz | `1HuQG9nPC1XrzsSTTPUgZO` | [1](https://en.wikipedia.org/wiki/Con-Soul_%26_Sax) |
| Azure | Azure | Verve V6-8452 (Johnny Hodges with Billy Strayhorn and the Orchestra), 1962 | 1961-12-11 | Mainstream jazz | `3ymGb0khyUQrb0JtmBOJjb` | [1](https://www.jazzdisco.org/verve-records/catalog-8400-series/) |
| Jeep Is Jumpin’ | The Jeep Is Jumpin' | RCA Victor LPM-3393 (Con-Soul & Sax), 1965 | 1965-01-07 | Mainstream jazz | `0DnpwI4oLMJB2qEJUHo15J` | [1](https://en.wikipedia.org/wiki/Con-Soul_%26_Sax) |
| Johnny Come Lately | Johnny Come Lately | RCA Victor LPM-3393 (Con-Soul & Sax), 1965 | 1965-01-07 | Mainstream jazz | `6RzHOgOViyFPYBPvJ3xiAi` | [1](https://en.wikipedia.org/wiki/Con-Soul_%26_Sax) |

Left out:

- The Nearness of You (Triple Play, RCA 1967-01): no Hodges Triple Play track found on Spotify
- The Very Thought of You (Triple Play, 1967-01-10/11, 2:49): only candidates are Pure... Jazz / Jazz 100 compilation tracks (2:48/2:50, credited Hodges, Cat Anderson, Lawrence Brown, which matches the Triple Play lineup for that track) but the source album is not stated, so not confirmed as the same take; rejected as doubtful (Spotify ids 2zbQml05dnTPCQRRt2vbZo, 5O1tmLOeRjsEzbVtyWLbig)
- C Jam Blues (Triple Play, 1967-01): only other-session versions on Spotify (Masters of Jazz 2:30, Stride Right with Hines 5:06 already in catalog, In Concert live)
- You Stepped Out of a Dream and I'll Remember April (1960-07-26, unissued MGV-8391): no Hodges tracks on Spotify
- Day Dream 1961-12-12: already in catalog

## Eddie Heywood

- MusicBrainz: https://musicbrainz.org/artist/8e696cb7-cf20-4c66-ac25-dac7774df07b
- Notes: Pianist-leader; sextet sides for Commodore 1944 and Decca 1944-47, trio sides ~1951. Dates from the Discography of American Historical Recordings (Decca matrices, via search snippets; DAHR itself was not directly fetchable), MusicBrainz recording relationships (Commodore session 1944-02-19 personnel, 1947-04-19, 1951-12-28), and Spotify 'Complete Jazz Series' tracks carrying the session date in the title, which were used as the dated take. Did not find a Commodore discography page; the personnel of the 1944 Commodore group is from MusicBrainz. Billie Holiday / Ella Fitzgerald / Hawkins dates with Heywood are already in the catalog.
- Added: 14 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Laura | Laura (05-29-46) | Decca (1946) | 1946-05-29 | Swing | `7xQzW7kV6yCaYjB2BLo4SU` | [1](https://adp.library.ucsb.edu/index.php/matrix/refer/2000301827) |
| Indiana (Back Home Again in Indiana) | Indiana (02-19-44) | Commodore, 1944 | 1944-02-19 | Swing | `3uAYD0j5YAfkaEgkw2rvZX` | [1](https://musicbrainz.org/recording/20c9ae11-933d-465f-a317-0eca188c917e) |
| Stompin’ at the Savoy | Stompin' At The Savoy (12-?-51) | Mercury/Decca 78 (1951-52) | 1951-12 | Mainstream jazz | `0ACjEcplU9f1fRJwg1LOKy` | [1](https://musicbrainz.org/artist/8e696cb7-cf20-4c66-ac25-dac7774df07b) |
| Perdido | Perdido (12-28-51) | Mercury/Decca 78 (1951-52) | 1951-12-28 | Mainstream jazz | `7mNgw1qvE7nHne6IXcl3rW` | [1](https://musicbrainz.org/artist/8e696cb7-cf20-4c66-ac25-dac7774df07b) |
| Memories of You | Memories Of You (12-?-51) | Mercury/Decca 78 (1951-52) | 1951-12 | Mainstream jazz | `4xL2nFgei4IcmB8SsvOFIB` | [1](https://musicbrainz.org/artist/8e696cb7-cf20-4c66-ac25-dac7774df07b) |
| Stormy Weather (Keeps Rainin’ All the Time) | Stormy Weather (12-28-51) | Mercury/Decca 78 (1951-52) | 1951-12-28 | Mainstream jazz | `4MyAjs8kpvspSZQwqdrn3a` | [1](https://musicbrainz.org/artist/8e696cb7-cf20-4c66-ac25-dac7774df07b) |
| Sweet and Lovely (1931; Charles N. Daniels | Sweet And Lovely (04-19-47) | Decca (1947) | 1947-04-19 | Swing | `6TGVqsH8kzSOexTuLp3Duk` | [1](https://musicbrainz.org/artist/8e696cb7-cf20-4c66-ac25-dac7774df07b) |
| Cheek to Cheek | Cheek To Cheek (12-?-51) | Mercury/Decca 78 (1951-52) | 1951-12 | Mainstream jazz | `6GuYmL300WXbJf9BWJcHbm` | [1](https://musicbrainz.org/artist/8e696cb7-cf20-4c66-ac25-dac7774df07b) |
| Blue Lou | Blue Lou (12-15-44) | Decca (1945) | 1944-12-15 | Swing | `49LId5ACOhJ00Bcf7NvaiI` | [1](https://adp.library.ucsb.edu/index.php/matrix/refer/2000300853) |
| Jitterbug Waltz | Jitterbug Waltz (04-19-47) | Decca (1947) | 1947-04-19 | Swing | `36IRrVipr8htyuaiJoVeBc` | [1](https://musicbrainz.org/artist/8e696cb7-cf20-4c66-ac25-dac7774df07b) |
| Begin the Beguine | Begin The Beguine (12-15-44) | Decca (1945) | 1944-12-15 | Swing | `4BUgiH7k3i6UGWjuGMQHFQ` | [1](https://adp.library.ucsb.edu/index.php/matrix/refer/2000300852) |
| If Dreams Come True | If Dreams Come True (12-28-51) | Mercury/Decca 78 (1951-52) | 1951-12-28 | Mainstream jazz | `5nzmMvjkkFIUlGmdP5RJtD` | [1](https://musicbrainz.org/artist/8e696cb7-cf20-4c66-ac25-dac7774df07b) |
| I Didn’t Know About You | I Didn't Know About You (02-07-46) | Decca (1946) | 1946-02-07 | Swing | `4jwGf30MNSTyjVtQ4QWiHc` | [1](https://adp.library.ucsb.edu/index.php/matrix/refer/2000301569) |
| It’s Easy to Remember | It's Easy To Remember (12-28-51) | Mercury/Decca 78 (1951-52) | 1951-12-28 | Mainstream jazz | `4claqlZ6xfyIaumMZMbmC8` | [1](https://musicbrainz.org/artist/8e696cb7-cf20-4c66-ac25-dac7774df07b) |

Left out:

- Love Me or Leave Me (Commodore 1944): date conflict: MusicBrainz 1944-02-19 vs Complete Jazz Series label 02-26-44; Spotify 3:00/3:02 matches both
- Lover Man, I Can't Believe That You're in Love With Me (Commodore 1944): takes split across 1944-02-19, 02-26, 03-11; no single dated take identified
- Sweet and Lovely (Decca 1946-03-29): no dated Spotify track found (only 1947 version dated)
- Just You, Just Me (Decca 1946-02-07): catalog already holds Eddie Heywood Just You Just Me dated 1944-11-14 - possible date error, not duplicated
- Chloe (1951-12): no Spotify match for the Complete Jazz Series track
- Peg o' My Heart (Decca 73926), You Go to My Head (1951), Summertime (1950), The Man I Love (Hawkins/Heywood), Canadian Sunset etc.: undated / month-less or already in catalog (Flamingo 1944, I Don't Know Why 1946, Canadian Sunset 1956, Just You Just Me 1944)
- 1950s LP repertoire (Lightly and Politely, Soft Summer Breeze era): mostly not in catalog / not dated

## The Delta Rhythm Boys

- MusicBrainz: https://musicbrainz.org/artist/3ca5f78e-9eb0-4f59-aa4f-4d53f5cb8e78
- Notes: Vocal quartet; Decca 1940-50s. Dates from DAHR snippets (Take the A Train 1941-08-21, Stardust/My Blue Heaven 1941-02-14, Just A-Sittin' 1946-04-11 LA). Nothing could be matched to an identifiable original take on Spotify (compilations without dates, 1950s Victor remakes), so none added.
- Added: 0 recordings

Left out:

- Star Dust and My Blue Heaven (Decca 68708/68710, 1941-02-14 New York): dated via DAHR, but Spotify has no matching Stardust and the My Blue Heaven tracks (2:32/2:33) are on undated reissues/1956 Presenting album - could not confirm the 1941 take
- Take the 'A' Train (Decca 69668, 1941-08-21): Spotify tracks are undated reissues or 1950s Victor remakes (Presenting..., Victor D7VB-0520), not confirmable
- Just A-Sittin' and A-Rockin' (Decca L 4116, 1946-04-11 Los Angeles): several versions (fast/slow, Decca 72969 vs L 4116) on compilations; which one is the 4/11/46 take not identifiable
- For Sentimental Reasons (1946), It's Only a Paper Moon (1945): already in catalog (with Ella Fitzgerald)
- Dry Bones, Gimme Some Skin, spirituals and other DRB hits: not in catalog; many catalog titles in MusicBrainz are guest credits or compilations of other artists

## Ella Mae Morse

- MusicBrainz: https://musicbrainz.org/artist/b529c440-d7cf-44d2-bf3c-4261f57c113e
- Notes: Capitol 1942-57 jump/swing/pop vocalist. MusicBrainz lists compilation tracks of catalog tunes but without recording dates; no Capitol session listing for those titles could be read (45worlds/45cat blocked, DAHR not fetchable), so no dated candidates; none added and no Spotify searches made. Needs a Capitol session source (Bear Family 'Ella Mae Morse Rocks' notes, BYU Capitol archive, Online Discographical Project Capitol page) for a later pass.
- Added: 0 recordings

Left out:

- All Capitol-era catalog titles in MusicBrainz (Blues in the Night, Organ Grinder's Swing, Jersey Bounce, That Old Black Magic, I Can't Get Started, Heart and Soul, My Funny Valentine etc., mostly 1990s-2000s compilations; 1962 Red Norvo Quintet with Mavis Rivers and Ella Mae Morse): no accessible session-date source (45cat/45worlds blocked by Cloudflare, DAHR not fetchable, 78discography Capitol pages list her only for Cow Cow Boogie 1942-05-21, House of Blue Lights/Hey Mr Postman 1946-02-12, etc., which are not catalog tunes); unable to date, not searched on Spotify
- Cow-Cow Boogie, House of Blue Lights, Hey Mr. Postman, Mr. Five by Five, Shoo Shoo Baby, Blacksmith Blues, Barrelhouse Boogie: not in catalog

## Willie Mabon

- MusicBrainz: https://musicbrainz.org/artist/c7d44e77-aec9-4f98-b8ba-84b8ca4d2447
- Notes: Chicago R&B singer-pianist (I Don't Know, Seventh Son, Poison Ivy). Checked MusicBrainz recordings against the catalog; wirz.de pages are frame-based and unreadable by curl, DAHR not used. Nothing datable and plausible.
- Added: 0 recordings

Left out:

- Pinetop's Boogie Woogie (Boogie Woogie for 2 Pianos & in Concert (1992)): undated live session, MB only gives release year; not searched
- You Rascal You (Cold Chilly Woman (2003)): undated 1970s-era recording, no session date found; not searched
- Louise (Chicago Blues Session! (1979)): Howlin' Wolf tribute, a different song
- Blue and Sentimental / Broadway / One O'Clock Jump / Lester Leaps In (Wallace Davenport, Tribute to Count Basie (1974)): Wallace Davenport's album, Mabon only credited as sideman/not his own take
- Other sides (I'm Mad, I Don't Know, Seventh Son, Poison Ivy, Got to Have Some ...): not in catalog

## Little Willie Littlefield

- MusicBrainz: (not recorded; MB search by name)
- Notes: Texas/Kansas City boogie-blues pianist (Modern, Federal, Eddie's 1949-52). Kansas City (1952-08-12) already in catalog. Other catalog titles appear on MB only on 1980s-90s compilations (I'm In The Mood 1983, Stars of Rhythm'n Blues 1993, ...Goes Rhythm'n Blues 1992), which are late re-recordings or undated; Wikipedia and wirz.de gave no session dates for them.
- Added: 0 recordings

Left out:

- Kansas City: duplicate of existing kansas-city--little-willie-littlefield-1952
- I Want a Little Girl (Best of the Rest (Jasmine 2018)): 2:40 take may be an original early-50s side but no session date found
- Route 66 / C Jam Blues / Every Day I Have the Blues / As Time Goes By / Jive at Five / See See Rider (1983-1993 compilations): late (1980s-90s) re-recordings or undated; no date source
- Other sides (It's Midnight, Farewell, Little Willie's Boogie, Happy Pay Day ...): not in catalog

## Memphis Slim

- MusicBrainz: (not recorded; MB search by name)
- Notes: Chicago/Paris blues pianist. MB lists catalog titles only on 1960s-70s LPs (Montreux 1973, Lausanne 1974, Paris 1963, Folkways) and later compilations; Wikipedia gives only years for his 1940s-50s sessions and nothing on catalog titles. His own Every Day I Have the Blues (Nobody Loves Me, Miracle 1947/49) could not be dated or found as a distinct Spotify take.
- Added: 0 recordings

Left out:

- Everyday I Have the Blues (Very Much Alive and in Montreux (1973)): Spotify results (Bluesman, I Am the Blues, Sonet Blues Story ~3:00) don't match MB Montreux length 4:00; take unidentifiable, 1973 is release year
- Bye Bye Blues - Live (Very Much Alive and in Montreux): 3:52 on Spotify vs 3:24 in MB, date only release year 1973; doubtful so rejected
- Careless Love (Live in Paris 1963): no Spotify match
- Kansas City, After Hours, Ballin' the Jack, How Come You Do Me Like You Do, Back Water Blues, Memphis Blues, Chicago: undated compilation/LP tracks, not searched
- Other sides (Beer Drinking Woman, Mother Earth, Messin' Around ...): not in catalog

## Cecil Gant

- MusicBrainz: (not recorded; MB search by name)
- Notes: Nashville pianist-singer (I Wonder, 1944-51 Gilt-Edge, Bullet, Decca, Imperial, King). MB shows catalog titles only in the Classics/Blue Moon Complete Recordings volumes (year ranges). Wikipedia lacks session dates; DAHR/allaboutjazz unavailable (403).
- Added: 0 recordings

Left out:

- In a Little Spanish Town (Complete Recordings Vol. 2 - 1945): no Spotify match (searched)
- Solitude (Complete Recordings Vol. 3 1945-46): date range only
- Rose Room (Vol. 4 1946-49): date range only
- All by Myself (Vol. 5 1947-49): date range only
- Roll 'Em Pete / Yesterday (Vol. 7 1950-51): date range only; Yesterday probably not the catalog song
- Other sides (I Wonder, Cecil's Boogie, Owl Stew ...): not in catalog

## Sister Rosetta Tharpe

- MusicBrainz: https://musicbrainz.org/artist/d80d642e-5320-4beb-95ac-396491a5ae52
- Notes: Gospel guitarist-singer. Trouble in Mind (1941-06-27) and Just a Closer Walk (1941-12) already in catalog. Only The Lonesome Road (Decca, 1938-10-31, Wikipedia) was datable and matched. Four or Five Times (Millinder/Tharpe 1941) has no verified session date (one unconfirmed search snippet said 1941-08-22).
- Added: 1 recording

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Lonesome Road | The Lonesome Road | Decca, 1938 | 1938-10-31 | Other | `71T0iUAPYE5OQsTEDiHKE0` | [1](https://en.wikipedia.org/wiki/Sister_Rosetta_Tharpe) |

Left out:

- Four or Five Times: no verified session date
- Amazing Grace / Silent Night / Sometimes I Feel Like a Motherless Child / Nobody Knows the Trouble I've Seen / Swing Low (various compilations, 1951 Decca / 1960s live): undated or live with only release year
- How About You / All Alone (Gospel Train (1956)): gospel songs of same title, probably different from catalog songs; not verified
- After You've Gone / Cherokee / I Know That You Know / I'll Get By (Lucky Millinder 1942 instrumental/other vocals): Tharpe not the artist on these tracks
- Trouble in Mind, Just a Closer Walk With Thee: duplicate of existing catalog recordings
- Other sides (Rock Me, This Train, Down by the Riverside ...): not in catalog


## Sister Rosetta Tharpe (follow-up pass)

- MusicBrainz: https://musicbrainz.org/artist/d80d642e-5320-4beb-95ac-396491a5ae52
- Notes: Second pass for Four or Five Times only. Copacetic Comics' Tharpe discography gives New York, circa 1941-08-22, Soundie 3608 (Tharpe vocal and guitar with Lucky Millinder's orchestra); SecondHandSongs says first recorded August 1941. A Spotify title elsewhere says 'Soundie (New York, September 5 1941)', so the day is uncertain: recorded set to 1941-08. Spotify track is the Document/Complete Vol.1 transcription of the Soundie soundtrack (2:32). 2 Spotify requests.
- Added: 1 recording

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Four or Five Times | Four or Five Times | 1941 | 1941 | Swing | `0WfQZNbgrctmZZu8MjXcaT` | [1](https://copaceticcomics.com/cds/the-original-soul-sister-by-sister-rosetta-tharpe) [2](https://secondhandsongs.com/performance/541392/all) |

Left out:

- Other Tharpe sides: covered in first pass (sister-rosetta-tharpe.json)

## Johnny Otis

- MusicBrainz: https://musicbrainz.org/artist/8ca2e10a-7a93-4065-aa77-8f277bfb1c84
- Notes: Checked MusicBrainz recordings, Wikipedia and blues-sessions.com. Harlem Nocturne (1945) already in catalog. Only new catalog tune found: One O'Clock Jump (Mercury, Los Angeles, with Ben Webster), dated 1951-12-26 per MusicBrainz and Presto/Copacetic listings of the Ben Webster EmArcy set (found via search snippets; MB recording page not fetched in detail). Organ Grinder's Swing appears on Otis's Dig/Ultra compilation but no session date found. Personnel not verified.
- Added: 1 recording

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| One O’clock Jump | One O'clock Jump | Mercury 78, c.1952 | 1951-12-26 | Rhythm and blues | `7D0HvUmmBZf2crk84nehzp` | [1](https://musicbrainz.org/recording/0590104f-4b30-4a79-a356-d215367f912a) [2](https://www.blues-sessions.com/johnnyotis.php) |

Left out:

- Organ Grinder's Swing (Dig/Ultra, 1950s): undated
- Harlem Nocturne: duplicate of existing 1945 entry
- Other sides (Preston's Love Mansion, Omaha Flash, Hand Jive, ...): not in catalog

## Amos Milburn

- MusicBrainz: https://musicbrainz.org/artist/dfa41f72-2f98-4f16-95ea-440cad19db77
- Notes: Texas-born R&B pianist/singer, Aladdin Records. Checked MusicBrainz recordings (1008 entries) and the Wikipedia article against the catalog; only Trouble in Mind and Flying Home matched. Session dates from the Honkingduck Aladdin-based discography (RR1834 Trouble in Mind 1952-01-29; RR1839 Flying Home 1952-01-30); Spontaneous Lunacy confirms Aladdin 3124 (Feb 1952) and 3125 (Mar 1952) releases. Honkingduck lists no composer for Flying Home, so it is assumed (not verified) to be the Goodman/Hampton tune; the 2:53 length suits a vocal/riff treatment. Location not stated in sources read, so omitted. 'If I Could Be With You' and 'I Love You Anyway' appear on MB only on compilations with no dated session found.
- Added: 2 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Flying Home | Flying Home | Aladdin 3125, 1952 | 1952-01-30 | Jump blues | `0JKmOL0SLahX6PHSZgQHcD` | [1](https://honkingduck.com/discography/artist/amos_milburn) [2](https://www.spontaneouslunacy.net/aladdin-records/) |
| Trouble in Mind | Trouble In Mind - Remastered 1996 | Aladdin 3124, 1952 | 1952-01-29 | Rhythm and blues | `5gX8spcLmaAI8ELnC6F4Dh` | [1](https://honkingduck.com/discography/artist/amos_milburn) [2](https://www.spontaneouslunacy.net/aladdin-records/) |

Left out:

- If I Could Be With You (compilation only): no dated session found
- Other sides (Bad Bad Whiskey, One Scotch One Bourbon One Beer, Chicken Shack Boogie, ...): not in catalog

## Bull Moose Jackson

- MusicBrainz: https://musicbrainz.org/artist/47f8bda1-f1f1-48d1-a02e-473aac07d418
- Notes: MusicBrainz recordings and Wikipedia checked against the catalog; no catalog tunes found (repertoire: I Love You Yes I Do, Big Ten Inch Record, All My Love Belongs to You etc.).
- Added: 0 recordings

Left out:

- All sides: not in catalog

## Ella Johnson

- MusicBrainz: https://musicbrainz.org/artist/c951bc1a-72bc-4efe-a013-c1a8c5b9e76b
- Notes: MusicBrainz and Wikipedia checked. Her only catalog tune, Since I Fell for You (1945-11-07), is already in the catalog under Buddy Johnson and His Orchestra. No other catalog tunes found.
- Added: 0 recordings

Left out:

- Since I Fell for You: duplicate of existing 1945 entry
- Other sides: not in catalog

## Tiny Bradshaw

- MusicBrainz: https://musicbrainz.org/artist/eab6f070-310f-4c8b-98a6-a9fdcedb514e
- Notes: Bandleader/singer. 1934 Decca sides dated via DAHR matrix pages (seen through search results; the DAHR site itself returns 403); 1944 Regis/Manor from Wikipedia discography and 45worlds (year only). MusicBrainz also lists reissue titles only. Gaps: no exact 1944 dates; Classics Spotify titles give 09-29-34 vs DAHR 09-19-34 for the Darktown/Sheik session. 1949-55 King sides: none by catalog tunes found ('Walkin' the Chalk Line' is a different song from catalog 'Walkin'..'; King 4376 'After You're Gone' 1950 is a remake, 2:33, not added). Personnel not found.
- Added: 6 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| After You’ve Gone | After You'Ve Gone (1944) | Regis 1010 (matrix S-1149-S), 1944; reissued Manor 1082 | 1944 | Swing | `6pQ0GiInsXnyi81HeqatKZ` | [1](https://mail.45worlds.com/78rpm/record/nc670745us) [2](https://en.wikipedia.org/wiki/Tiny_Bradshaw) |
| Sheik of Araby | The Sheik Of Araby (09-29-34) | Decca 194, 1934 | 1934-09-19 | Swing | `1MNRz3fyOGUyTBnj5jW3Sc` | [1](https://adp.library.ucsb.edu/index.php/matrix/refer/2000286809) [2](https://en.wikipedia.org/wiki/Tiny_Bradshaw) |
| Ol’ Man River | Ol' Man River (10-03-34) | Decca 236, 1934 | 1934-10-03 | Swing | `7f212c1cgFUwH8GVGKciuj` | [1](https://adp.library.ucsb.edu/index.php/matrix/refer/2000286898) [2](https://en.wikipedia.org/wiki/Tiny_Bradshaw) |
| I Ain’t Got Nobody (and Nobody Cares for Me) | I Ain'T Got Nobody (10-03-34) | Decca 456, 1935 | 1934-10-03 | Swing | `7L0OYK0kh0zBnGZmcCkfym` | [1](https://adp.library.ucsb.edu/index.php/matrix/refer/2000286899) [2](https://en.wikipedia.org/wiki/Tiny_Bradshaw) |
| Darktown Strutters Ball | The Darktown Strutters' Ball (09-29-34) | Decca 194, 1934 | 1934-09-19 | Swing | `60sq7bAPwVvjBvEPooIULC` | [1](https://adp.library.ucsb.edu/index.php/matrix/refer/2000286808) [2](https://en.wikipedia.org/wiki/Tiny_Bradshaw) |
| Straighten Up and Fly Right | Straighten Up And Fly Right (1944) | Regis, 1944 | 1944 | Swing | `25dJYnSgKy5KLJ2gIAJJR7` | [1](https://mail.45worlds.com/78rpm/record/nc670745us) [2](https://en.wikipedia.org/wiki/Tiny_Bradshaw) |

Left out:

- After You're Gone (King 4376, 1950-02-08): later remake; 1944 version added instead (could be a separate recording if wanted: Spotify 3b1nkXdRgfMtlzXBr03hs6, 2:33, Classics 1949-1951)
- Walkin' the Chalk Line: different song from catalog 'Walkin'' (title match only)
- Other sides (Shout Sister Shout, Ding Dong Daddy, Well Oh Well, Soft Winds, Train Kept A-Rollin', ...): not in catalog

## Annie Laurie

- MusicBrainz: https://musicbrainz.org/artist/88f920a4-3004-4a32-b5e5-cbdfff0b614d
- Notes: New Orleans R&B singer; Since I Fell For You (DeLuxe 1947) is her hit. Sources: Wikipedia, tims.blackcat.nl, 45worlds, MusicBrainz. Exact session dates not found. Other catalog-titled MB entries are 2020 re-recorded/budget versions or different songs.
- Added: 2 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| St. Louis Blues | St. Louis Blues | Cosmo 484, 1946 | 1945 | Rhythm and blues | `1H1cRlLVV3VeLUFQejWu8V` | [1](https://mail.45worlds.com/78rpm/record/nc177761us) [2](https://en.wikipedia.org/wiki/Annie_Laurie_(musician)) |
| Since I Fell for You | Since I Fell For You | DeLuxe, 1947 | 1947-06 | Rhythm and blues | `6pbMRh2l7DqgHbocrDF1fq` | [1](https://tims.blackcat.nl/messages/paul_gayten.htm) [2](https://en.wikipedia.org/wiki/Annie_Laurie_(musician)) |

Left out:

- Baby, What's New? (Regal 3246, 1949): likely not the catalog standard 'What's New'; unverified
- Since I Fell for You (Re-Recorded version) 2020: re-recording
- It's Been a Long Long Time, Trouble in Mind, Time Out for Tears, I Feel So Right Tonight (2020 Spotify titles): no dated original found (2020 compilation titles only); not searched
- I'm in the Mood for You, Stop Talkin' and Start Walkin': different songs

## Jack McVea

- MusicBrainz: https://musicbrainz.org/artist/23cb032e-eca4-420f-a006-cf0d4e9ca6fd
- Notes: Sax/bandleader. Checked MB, Wikipedia, AllMusic via search. Don't Blame Me is the only datable candidate (Apollo 1945). Gone With the Wind (1946-01 per MB, Black & White) , Sunny Side of the Street, Bugle Call Rag undated.
- Added: 1 recording

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Don’t Blame Me | Don't Blame Me | Apollo 761, 1945 | 1945 | Jump blues | `6NP4UO2YAowTbMD4MCWEIp` | [1](https://www.allmusic.com/album/mcvouties-central-avenue-blues-mw0000220093) [2](https://en.wikipedia.org/wiki/Jack_McVea) |

Left out:

- She's Gone With the Wind: undated beyond MB 1946-01 release; not searched
- On the Sunny Side of the Street, Bugle Call Rag, We're Together Again/Oh How I Miss You Tonight: no date found; not searched

## Floyd Dixon

- MusicBrainz: https://musicbrainz.org/artist/b41eef63-cd90-4fcd-a34d-363157238a71
- Notes: R&B pianist/singer. blues-sessions.com and Wikipedia reviewed: no catalog standards in 1949-57 sessions. 'Floyd's After Hours' is an original, not 'After Hours'. MB titles like Blue Skies, Cottontail, I Want a Little Girl are late (1990s+) recordings with no date found.
- Added: 0 recordings

Left out:

- Floyd's After Hours (1959): original, not the catalog 'After Hours'
- Walkin' and Talkin' Blues: different song from catalog 'Walkin''
- Blue Skies, Cottontail, I Want a Little Girl, Blues in My Heart: late-career recordings, undated, not searched

## Paul Gayten

- MusicBrainz: https://musicbrainz.org/artist/b335b9bd-52c1-4650-bb2a-0fb57f5c1391
- Notes: Pianist/bandleader (DeLuxe, Regal, OKeh, Chess). His Annie Laurie accompaniments are under Annie Laurie. No datable catalog standards of his own found.
- Added: 0 recordings

Left out:

- Body and Soul, All of Me, Flying Home, When Your Lover Has Gone: only on 1991 'Regal Records: Live in New Orleans' (live, undated)
- Tickle Toe (Chess-era, 2:23): undated; unconfirmed it is the Lester Young tune
- Baby, What's New (Regal 3246, 1949, Annie Laurie): probably a different song

## The Orioles

- MusicBrainz: https://musicbrainz.org/artist/08b6fb14-1e9a-4ea8-bbd4-3b3f969f64f3
- Notes: Baltimore/NYC vocal group led by Sonny Til (Jubilee label). Session dates from Marv Goldberg's R&B Notebooks (uncamarvy.com Orioles pages 1-2) plus 45cat/MusicBrainz for releases; Spotify lengths checked against MusicBrainz lengths of the Jubilee sides. Already in catalog: What Are You Doing New Year's Eve (1949). Not added: For All We Know (Sonny Til solo, Jubilee 5066, 1951, session date not found; Vee-Jay 1956 remake is a different session), I Only Have Eyes for You / Once in a While (1952-06-11 Sonny Til and Edna McGriff duets, not the group), Exactly Like You (July 1948, lost/unissued per Goldberg's session listing). Spotify blocked (QUOTA_EXCEEDED ~16 h) after the 5 searches below.
- Added: 5 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| I Cover the Waterfront | I Cover the Waterfront | Jubilee 5120, June 1953 | 1948-07 | Rhythm and blues | `7kh0snUUPJso6Kf7QHoXy2` | [1](https://www.uncamarvy.com/Orioles/orioles1.html) [2](https://www.uncamarvy.com/Orioles/orioles2.html) [3](https://www.45cat.com/78rpm/artist/the-orioles) |
| Secret Love | Secret Love | Jubilee 5137 (Don't Go to Strangers / Secret Love), February 1954 | 1954-01-29 | Rhythm and blues | `6zSpsSqWX3g9C76f1ZEe0K` | [1](https://www.uncamarvy.com/Orioles/orioles2.html) |
| I May Be Wrong | I May Be Wrong | unissued at the time; later Jubilee reissues (The Jubilee Recordings, 1992) | 1951-09-06 | Rhythm and blues | `6T4RpGBXZ6yIcAu0370aGy` | [1](https://www.uncamarvy.com/Orioles/orioles1.html) |
| Trust in Me | Trust in Me | Jubilee 5074 (Shrimp Boats / Trust in Me), February 1952 | 1952-01-10 | Rhythm and blues | `3qCnag15gzayqJHU2Kkcvt` | [1](https://www.uncamarvy.com/Orioles/orioles1.html) |
| Don’t Go to Strangers | Don't Go to Strangers | Jubilee 5137 (Don't Go to Strangers / Secret Love), February 1954 | 1954-01-29 | Rhythm and blues | `0A441A2p4rUdM2duEGFCMk` | [1](https://www.uncamarvy.com/Orioles/orioles2.html) [2](https://www.45cat.com/78rpm/artist/the-orioles) |

Left out:

- For All We Know (Sonny Til solo) (Jubilee 5066, 1951): solo by Sonny Til, session date not found; 1956 Vee-Jay version is another session
- I Only Have Eyes for You / Once in a While (Jubilee 5090, 1952): Sonny Til and Edna McGriff duets (1952-06-11), not The Orioles
- Exactly Like You (1948 first session): lost/unissued per Goldberg (JR152)
- Non-catalog repertoire: It's Too Soon to Know, Tell Me So, Crying in the Chapel, Baby Please Don't Go, See See Rider, etc.: not in catalog

## Little Jimmy Scott

- MusicBrainz: https://musicbrainz.org/artist/37868418-e2f2-4a1b-9517-165abac8b02b
- Notes: Savoy 1955-60 and Atlantic 1969 sessions dated from jazzdisco.org (Savoy 1955/1956/1959/1960 and Atlantic 1969 discography pages); MusicBrainz title scan used for what Spotify likely has (all lengths below are MB). Already in catalog: Time on My Hands 1960-01-13, I Wish I Knew 1969-03-03, Please Be Kind 1956-10-03. The Lionel Hampton Decca 1949-50 vocals are uncredited and Everybody's Somebody's Fool is not a catalog tune. 1962 Tangerine LP, Heaven (1996), Milestone albums (2000-2003) and Holding Back the Years (1998) had no session dates found and were skipped (a short look only). Spotify quota exceeded (~16 h) before any Scott search; all candidates are in 'pending' with queries. Dream (1994) date is unverified; All the Way (1992) is a release date. FINAL: Spotify searched after the quota reset (Dec 3).
- Added: 29 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Embraceable You | Embraceable You | All the Way (Sire, 1992) | 1992 (release) | Vocal jazz | `3pI7Ki1PaGSEpjZy5WcrZH` | [1](https://www.austinchronicle.com/music/jimmy-scott-always-all-the-way-12092247/) [2](https://musicbrainz.org/release-group/864d87ac-538c-33a0-89df-850ea1e1df7b) |
| The Way You Look Tonight | The Way You Look Tonight | Savoy MG-12150 (The Fabulous Songs of Jimmy Scott) | 1960-01-13 | Vocal jazz | `5I2UzZQ9oX8j7v7EvLno2y` | [1](https://www.jazzdisco.org/savoy-records/discography-1960/) |
| Angel Eyes | Angel Eyes | All the Way (Sire, 1992) | 1992 (release) | Vocal jazz | `4cSygQoTK8ixA5a8hoqaPS` | [1](https://www.austinchronicle.com/music/jimmy-scott-always-all-the-way-12092247/) [2](https://musicbrainz.org/release-group/864d87ac-538c-33a0-89df-850ea1e1df7b) |
| Someone to Watch Over Me | Someone To Watch Over Me | Savoy MG 12027 (Very Truly Yours) | 1955-06-23 | Vocal jazz | `1JDVzWqJiFL50nOdzrZZR1` | [1](https://www.jazzdisco.org/savoy-records/discography-1955/) |
| Someone to Watch Over Me | Someone to Watch over Me | All the Way (Sire, 1992) | 1992 (release) | Vocal jazz | `414Iu5oAHry3lGblk9fGwv` | [1](https://www.austinchronicle.com/music/jimmy-scott-always-all-the-way-12092247/) [2](https://musicbrainz.org/release-group/864d87ac-538c-33a0-89df-850ea1e1df7b) |
| My Romance | My Romance | Savoy 1593 | 1960-11-30 | Vocal jazz | `0lNmyv88sytZkMe4JkdYTB` | [1](https://www.jazzdisco.org/savoy-records/discography-1960/) |
| My Foolish Heart | My Foolish Heart | All the Way (Sire, 1992) | 1992 (release) | Vocal jazz | `4ZV0ZYAnjigt2jiGSCqg9q` | [1](https://www.austinchronicle.com/music/jimmy-scott-always-all-the-way-12092247/) [2](https://musicbrainz.org/release-group/864d87ac-538c-33a0-89df-850ea1e1df7b) |
| Time on My Hands | Time On My Hands | Savoy MG 12027 (Very Truly Yours) | 1955-04-22 | Vocal jazz | `2ufKlMD0Yw3nsOR64f25KQ` | [1](https://www.jazzdisco.org/savoy-records/discography-1955/) |
| I’m Getting Sentimental Over You | I'm Getting Sentimental over You | All the Way (Sire, 1992) | 1992 (release) | Vocal jazz | `4KyEBJWkE6nRSJkxnElXuM` | [1](https://www.austinchronicle.com/music/jimmy-scott-always-all-the-way-12092247/) [2](https://musicbrainz.org/release-group/864d87ac-538c-33a0-89df-850ea1e1df7b) |
| Imagination | Imagination | Savoy 1174 / Very Truly Yours (MG 12027) | 1955-04-22 | Vocal jazz | `4bNhiluun3DyfVhGsEtH4J` | [1](https://www.jazzdisco.org/savoy-records/discography-1955/) |
| Ev’ry Time We Say Goodbye | Every Time We Say Goodbye | All the Way (Sire, 1992) | 1992 (release) | Vocal jazz | `7eOOhdfJtt0xhqBxRKbrON` | [1](https://www.austinchronicle.com/music/jimmy-scott-always-all-the-way-12092247/) [2](https://musicbrainz.org/release-group/864d87ac-538c-33a0-89df-850ea1e1df7b) |
| I Cried for You | I Cried for You | Dream (Sire, 1994) | 1994-02 | Vocal jazz | `6ErBoJaVJIArvifYKmuH1v` | [1](https://www.discogs.com/Jimmy-Scott-Dream/release/433232) |
| It’s the Talk of the Town | It's the Talk of the Town | Dream (Sire, 1994) | 1994-02 | Vocal jazz | `5A7CkF96LM9BJDhFamciLF` | [1](https://www.discogs.com/Jimmy-Scott-Dream/release/433232) |
| I’ll Be Around | I'll Be Around | All the Way (Sire, 1992) | 1992 (release) | Vocal jazz | `4jnm7w8hWuqlL4rloctKr2` | [1](https://www.austinchronicle.com/music/jimmy-scott-always-all-the-way-12092247/) [2](https://musicbrainz.org/release-group/864d87ac-538c-33a0-89df-850ea1e1df7b) |
| When You Wish Upon a Star | When You Wish Upon A Star | Savoy, unissued until The Savoy Years and More (MB 2:56) | 1960-11-30 | Vocal jazz | `3pnlC2n3dowhLpMCDp01fd` | [1](https://www.jazzdisco.org/savoy-records/discography-1960/) |
| Street of Dreams | Street of Dreams | Savoy MG 12027 (Very Truly Yours) | 1955-06-23 | Vocal jazz | `7ft8F5Dk22t9WmTRc27Z3k` | [1](https://www.jazzdisco.org/savoy-records/discography-1955/) |
| All or Nothing At All | All Or Nothing At All | Savoy, unissued until reissue (The Savoy Years and More); MB 2:07 | 1956-10-18 | Vocal jazz | `7m8RkciyTreTAUh4bH6slu` | [1](https://www.jazzdisco.org/savoy-records/discography-1956/) |
| The Masquerade Is Over | I'm Afraid The Masquerade Is Over | Sharp 45-100 / The Fabulous Songs of Jimmy Scott (MG-12150) | 1959-12-01 | Vocal jazz | `0t8PJwbbHlm4bgKYjKvmNl` | [1](https://www.jazzdisco.org/savoy-records/discography-1959/) |
| Dream | Dream | Dream (Sire, 1994) | 1994-02 | Vocal jazz | `23J3umuupSUwS7QF0eovnt` | [1](https://www.discogs.com/Jimmy-Scott-Dream/release/433232) |
| Sometimes I feel Like a Motherless Child | Sometimes I Feel Like A Motherless Child | Sharp 45-109 / MG-12150 | 1960-04-07 | Vocal jazz | `4gme3wFYsDGZzHaqRKN3vB` | [1](https://www.jazzdisco.org/savoy-records/discography-1960/) |
| Sometimes I feel Like a Motherless Child | Sometimes I Feel Like a Motherless Child | The Source (Atlantic SD 8242) | 1969-03-03 | Vocal jazz | `7K2KpvkQhrNaJnseqFJzYg` | [1](https://www.jazzdisco.org/atlantic-records/discography-1969/) |
| Don’t Take Your Love from Me | Don't Take Your Love from Me | Dream (Sire, 1994) | 1994-02 | Vocal jazz | `2qFfhl5CYLBjXRWVV53J8w` | [1](https://www.discogs.com/Jimmy-Scott-Dream/release/433232) |
| Smile | Smile | Savoy, unissued until later reissue (MB 2:30) | 1960-11-30 | Vocal jazz | `1IcFlqWJ1ojGgXkxAmZVYy` | [1](https://www.jazzdisco.org/savoy-records/discography-1960/) |
| This Love of Mine | This Love of Mine | The Source (Atlantic SD 8242) | 1969-03-03 | Vocal jazz | `3jUcvTsQeSny9Buts8hse3` | [1](https://www.jazzdisco.org/atlantic-records/discography-1969/) |
| I’m Thru with Love | I'm Thru with Love | Savoy, unissued until reissue (The Savoy Years and More); MB 2:30 | 1956-10-18 | Vocal jazz | `755AQZfSqY2Ie3ALImg7CM` | [1](https://www.jazzdisco.org/savoy-records/discography-1956/) |
| I’m Thru with Love | I'm Through with Love | Dream (Sire, 1994) | 1994-02 | Vocal jazz | `0yMUOh6rkkXcPB41hV4asp` | [1](https://www.discogs.com/Jimmy-Scott-Dream/release/433232) |
| Day by Day | Day by Day | The Source (Atlantic SD 8242) | 1969-03-04 | Vocal jazz | `5BJ16l2Ry6fgSYpaCtgddY` | [1](https://www.jazzdisco.org/atlantic-records/discography-1969/) |
| Exodus | Exodus | The Source (Atlantic SD 8242) | 1969-03-04 | Vocal jazz | `0nodszXXrNEsJHkkSUVGHN` | [1](https://www.jazzdisco.org/atlantic-records/discography-1969/) |
| At Last | At Last | All the Way (Sire, 1992) | 1992 (release) | Vocal jazz | `3kiyybGZTMEzYWpXaQalNl` | [1](https://www.austinchronicle.com/music/jimmy-scott-always-all-the-way-12092247/) [2](https://musicbrainz.org/release-group/864d87ac-538c-33a0-89df-850ea1e1df7b) |

Left out:

- Everybody's Somebody's Fool / other Hampton Decca sides: not in catalog, uncredited
- There Will Never Be Another You (Savoy 1959-12-01): unissued Savoy take; Spotify copy unverified, MusicBrainz 2:21 appears to be a different (Milestone 2000) recording
- Falling in Love Is Wonderful (Tangerine 1962) tracks, Milestone 2000-03 albums, Heaven, Holding Back the Years: no session dates found
- Please Be Kind (Savoy 1956-10-03): already in catalog
- Yesterday (unissued in 1969; later on The Source reissue (2004)): 1969-03-05 take unissued; only Spotify Yesterday is a different 2003 Moon Glow recording

## The Mighty Blue Kings

- MusicBrainz: https://musicbrainz.org/artist/66ec0923-46dd-4dde-b39b-ceda81a9692b
- Notes: Chicago swing revival band (albums Meet Me in Uptown 1997, Come One Come All 1998, Live from Chicago 1999, Christmas Album 2000, Alive in the City 2001). MusicBrainz title scan finds only two catalog tunes, both on the 2000 Christmas Album; no session dates found, so release date 2000-11-21 (MB) used with dateIsRelease. Spotify quota exceeded before the search; queries listed in pending. FINAL: Spotify searched after the quota reset (Dec 3).
- Added: 1 recording

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| I’ve Got My Love to Keep Me Warm | I've Got My Love To Keep Me Warm | The Mighty Blue Kings Christmas Album (2000) | 2000-11-21 (release) | Swing (modern) | `2BrF9wSEtUgKNJCc9bcMYJ` | [1](https://musicbrainz.org/artist/66ec0923-46dd-4dde-b39b-ceda81a9692b) [2](https://en.wikipedia.org/wiki/The_Mighty_Blue_Kings) |

Left out:

- Other Blue Kings originals/covers: not in catalog (per MusicBrainz scan, 67 recordings)
- White Christmas (The Mighty Blue Kings Christmas Album (2000)): no Blue Kings White Christmas on Spotify

## Wild Bill Davis

- MusicBrainz: https://musicbrainz.org/artist/6b4a5233-1989-4f11-b1b3-78143e0db45d
- Notes: Organist. Dates from jazzdisco.org Verve discography pages 1961-1966 (Hodges/Davis co-led sessions), Fresh Sound Organology Vol. 2 notes, MusicBrainz title scan. Already in catalog: only Basie/Davison entries (no Davis-led). Spotify quota exceeded (~16 h) before any Davis search: all candidates below are dated but unsearched. The Hodges/Davis sessions are credited 'Johnny Hodges, Wild Bill Davis' on Verve; Hodges' own earlier batch did not include them. Epic 1953-55 trio sides (Indian Summer, Come Rain or Come Shine, Nice Work If You Can Get It, East of the Sun, Don't Get Around Much Anymore, Don't Worry 'Bout Me, Caravan, Danny Boy, Laura) are dated only by a session list (NY 1953-03-11, 1953-09-02, 1954-05-16, 1955-11-15/17; LA 1953-11-21, 1955-03-21) not mapped to tracks, so left out as undated. 1973 Black & Blue Jacquet/Davis sides (Blue and Sentimental, Hello Dolly, Sugar etc.) are Jacquet-led and left to that artist. FINAL: Hodges/Davis Verve sides not on Spotify; Canadian Sunset on Spotify is a different (short) recording.
- Added: 0 recordings

Left out:

- Deep Purple (Hodges orchestra, Sandy's Gone) (Verve 1963-09-03): Hodges-led orchestra date with Davis as sideman; not a Davis co-lead session
- Epic 1953-55 trio sides (see notes): undated within a multi-session set
- Sometimes I Feel Like a Motherless Child (Brown/Jackson with Marion Williams 1964-01-13): Davis sideman on a Jackson-led session
- Non-catalog repertoire: Azure-Te, Blue Rabbit, Joe's Blues, Eyesight to the Blind, etc.: not in catalog
- There Is No Greater Love (Verve V6-8406 (Blue Hodge)): Verve Hodges/Davis albums not on Spotify PL (checked with Love You Madly search: zero results; earlier Hodges pass agrees)
- I Cried for You (Verve V6-8570 (Mess of Blues)): Verve Hodges/Davis albums not on Spotify PL (checked with Love You Madly search: zero results; earlier Hodges pass agrees)
- Love You Madly (Verve V6-8570 (Mess of Blues)): Verve Hodges/Davis albums not on Spotify PL (checked with Love You Madly search: zero results; earlier Hodges pass agrees)
- Things Ain't What They Used to Be (Verve V6-8599 (Blue Rabbit)): Verve Hodges/Davis albums not on Spotify PL (checked with Love You Madly search: zero results; earlier Hodges pass agrees)
- Satin Doll (Verve V6-8599 (Blue Rabbit)): Verve Hodges/Davis albums not on Spotify PL (checked with Love You Madly search: zero results; earlier Hodges pass agrees)
- Solitude (Verve V6-8617 (Joe's Blues)): Verve Hodges/Davis albums not on Spotify PL (checked with Love You Madly search: zero results; earlier Hodges pass agrees)
- Warm Valley (Verve V6-8617 (Joe's Blues)): Verve Hodges/Davis albums not on Spotify PL (checked with Love You Madly search: zero results; earlier Hodges pass agrees)
- Somebody Loves Me (Verve V6-8617 (Joe's Blues)): Verve Hodges/Davis albums not on Spotify PL (checked with Love You Madly search: zero results; earlier Hodges pass agrees)
- I'll Walk Alone (Verve V6-8617 (Joe's Blues)): Verve Hodges/Davis albums not on Spotify PL (checked with Love You Madly search: zero results; earlier Hodges pass agrees)
- Peg O' My Heart (Verve V6-8630 (Wings & Things)): Verve Hodges/Davis albums not on Spotify PL (checked with Love You Madly search: zero results; earlier Hodges pass agrees)
- Stormy Weather (Verve V6-8635 (Blue Pyramid)): Verve Hodges/Davis albums not on Spotify PL (checked with Love You Madly search: zero results; earlier Hodges pass agrees)
- Canadian Sunset (unissued until Organology Vol. 2 (Ocium, 2005)): Spotify has only the 2:38-2:41 Davis recording (One More Time/Midnight in Moscow), not the unissued ~6:00 1972 Vallauris take
