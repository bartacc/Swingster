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

