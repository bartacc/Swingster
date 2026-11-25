# Research notes: R&B, jump blues and soul-jazz artists

Recordings of catalog tunes by Louis Prima, Lloyd Glenn, Sam Cooke, Louis Jordan, Buddy Johnson, Joe Liggins,
Sammy Price, Carrie Smith, Ray Charles, Roy Milton, Roy Brown, B. B. King, Earl Bostic and Big Joe Turner.
Background on the genres, and the artists to go through next, are in
[`rhythm-and-blues-research.md`](rhythm-and-blues-research.md).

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

## Louis Prima

- MusicBrainz: https://musicbrainz.org/artist/b5997eef-2516-491a-a10e-5cee842bbcdc
- Notes: Scanned MusicBrainz recordings for Prima (1,800+, mostly reissues, only first-release years) and read Wikipedia articles on The Wildest!, Breaking It Up! and Just a Gigolo. Session dates for the Capitol and Dot albums are not available in sources I could read (Bear Family box booklet not online; DAHR blocked), so most Capitol-era catalog tunes (Autumn Leaves, Embraceable You, Lazy River, I've Got You Under My Skin, Sentimental Journey, When You're Smiling/Sheik of Araby, Them There Eyes/Honeysuckle Rose, On the Sunny Side/Exactly Like You, Too Marvelous for Words, Moonglow, Baby Won't You Please Come Home, When the Saints, Chinatown etc.) were left out as undated. The Wildest! tracks added: Wikipedia says the album was cut 1956-04-19 in the Sahara lounge (live feel) with Capitol studio work (Just a Gigolo was 1956-04-23 at Capitol per the Just a Gigolo article, which the existing catalog uses); I therefore give only 1956-04. Spotify budget used: about 36 requests across the whole assignment. Second pass: used MusicBrainz release pages (read) for the Capitol LP tracklists and release years; album tracks were taken from Spotify's 'Expanded Edition'/live Capitol reissues of the original LPs and matched by title, album and length. Live Tahoe/Sahara tracks are labelled live in the style.
- Added: 18 recordings

| Tune | Track | Original release | Date | Genre | Spotify | Source |
|---|---|---|---|---|---|---|
| Body and Soul | Body And Soul - Remastered | Capitol T-755, 1956 | 1956-04 | Jump blues | `1kUwssSD3fdInbhV3b8Y75` | [1](https://en.wikipedia.org/wiki/The_Wildest!) |
| Autumn Leaves (Les Feuilles Mortes) | Autumn Leaves | Capitol T-836, 1957 | 1957 (release) | Jump blues | `0KFAM8DHNyrJq4mcPQzPkR` | [1](https://musicbrainz.org/release/a12ede89-23d1-450c-824e-1d5c2b9e8081) |
| How High the Moon | How High The Moon - Live | Capitol T-908, 1958 | 1958 (release) | Jump blues | `6h4krDQ3r9sChDdsaHO1XH` | [1](https://musicbrainz.org/release/df53df20-4810-45e3-b187-25f787c73e8f) |
| Embraceable You | Embraceable You/I Got It Bad and That Ain't Good - Medley / Live At Sahara Hotel, Las Vegas, 1958 | Capitol T-1010, 1958 | 1958 (release) | Jump blues | `3EQGtKKIk2utGnnGlwAjM8` | [1](https://musicbrainz.org/release/1aa9e986-edbd-4678-abda-fea790d792f9) |
| On the Sunny Side of the Street | On The Sunny Side Of The Street/Exactly Like You - Live/Medley | Capitol T-908, 1958 | 1958 (release) | Jump blues | `658DKqlA5wVDFRIRv7cK7F` | [1](https://musicbrainz.org/release/df53df20-4810-45e3-b187-25f787c73e8f) |
| Moonglow | Moonglow | Capitol T-1132, 1958 | 1958 (release) | Jump blues | `3PqmT2ODhr5osJzkOZB7b1` | [1](https://musicbrainz.org/release/008e1821-aef7-4340-9698-c551b0cac306) [2](https://en.wikipedia.org/wiki/Louis_Prima) |
| Don’t Worry ’Bout Me | Don't Worry 'Bout Me/I'm In The Mood For Love - Live/Medley | Capitol T-908, 1958 | 1958 (release) | Jump blues | `45sbaOMcEj2w5xl0FS5Q3r` | [1](https://musicbrainz.org/release/df53df20-4810-45e3-b187-25f787c73e8f) |
| Basin Street Blues | Basin Street Blues/When It's Sleepy Time Down South - Medley / Remastered | Capitol T-755, 1956 | 1956-04 | Jump blues | `3jCLGbY1yiTKGyDztuHc2j` | [1](https://en.wikipedia.org/wiki/The_Wildest!) [2](https://en.wikipedia.org/wiki/Just_a_Gigolo_(song)) |
| I’ve Got the World on a String | I've Got The World On A String | Capitol T-836, 1957 | 1957 (release) | Jump blues | `5UfOTKJ286FZcqwJGV5IJr` | [1](https://musicbrainz.org/release/a12ede89-23d1-450c-824e-1d5c2b9e8081) |
| Tiger Rag | Tiger Rag/Just Because - Medley / Live At Sahara Hotel, Las Vegas, 1958 | Capitol T-1010, 1958 | 1958 (release) | Jump blues | `3U3DrUpwBGQssvmqBXRWtv` | [1](https://musicbrainz.org/release/1aa9e986-edbd-4678-abda-fea790d792f9) |
| Them There Eyes | Them There Eyes/Honeysuckle Rose - Medley / Live At Sahara Hotel, Las Vegas, 1958 | Capitol T-1010, 1958 | 1958 (release) | Jump blues | `6fQC7h4dtJgNK3Z7pqUJ9L` | [1](https://musicbrainz.org/release/1aa9e986-edbd-4678-abda-fea790d792f9) |
| When the Saints Go Marching In | When The Saints Go Marching In | Capitol T-836, 1957 | 1957 (release) | Jump blues | `4Q7nagoDhHS8WBPfoskd4m` | [1](https://musicbrainz.org/release/a12ede89-23d1-450c-824e-1d5c2b9e8081) |
| Too Marvelous for Words | Too Marvelous for Words - Live At Sahara Hotel, Las Vegas, 1958 / Remastered 1999 | Capitol T-1010, 1958 | 1958 (release) | Jump blues | `1GpgrH6CN42DHx4IvXlIQJ` | [1](https://musicbrainz.org/release/1aa9e986-edbd-4678-abda-fea790d792f9) |
| I Gotta Right to Sing the Blues | I Gotta Right To Sing The Blues - Live | Capitol T-908, 1958 | 1958 (release) | Jump blues | `6qG3MMOw5W38lhFKAfasv9` | [1](https://musicbrainz.org/release/df53df20-4810-45e3-b187-25f787c73e8f) |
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

