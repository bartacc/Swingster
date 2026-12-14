# Per-track concert metadata for the batch-2 proposal albums (Q01-Q32)

Prepared 2026-12-14 for the jazz quiz catalog. Spotify was not called. Q07 is skipped (it is P17 in `proposal-track-dates.md`).

## Sources and conventions
- **W** = Wikipedia raw wikitext. **JD** = jazzdisco.org discography pages. **MB** = MusicBrainz ws/2 JSON (crowd-edited); **[MB only]** means MusicBrainz is the only source for that fact. Several W and JD pages were cached by an earlier agent and re-used.
- Track matching: normalised title against `.matching/live/titles.txt`, ignoring parenthetical subtitles ("(What Did I Do?)") and curly/straight apostrophes. Extra aliases accepted: I Found a New Baby = I've Found a New Baby; Mr. Paganini = (If You Can't Sing It) You'll Have to Swing It; Clap Hands, Here Comes Charlie = Charley; Hallelujah, I Love Him So = Hallelujah I Love Her So; Bill Bailey = Bill Bailey, Won't You Please Come Home; Night in Tunisia = A Night in Tunisia.
- Differing-track line format: `track | YYYY-MM-DD or STUDIO or UNCERTAIN | venue | source`.

---

### Q01 Twelve Nights in Hollywood (Ella Fitzgerald)
- default: 1961-05 (night unknown; one of 11-21 May 1961) | The Crescendo Club, West Hollywood | W (infobox + lead: "ten nights in May 1961" plus two performances in June 1962)
- differing tracks (all of Disc 4 is a different year and a different rhythm section, Paul Smith / Wilfred Middlebrooks / Stan Levey, instead of Lou Levy / Herb Ellis / Middlebrooks / Gus Johnson):
  - `Disc 4 (All of Me ... Bill Bailey reprise, 20 tracks) | UNCERTAIN, 1962-06-29 or 1962-06-30 | The Crescendo Club, West Hollywood | W (disc heading "Recorded on June 29-30, 1962")`
  - Per-night split for Discs 1-3 is not given by W, and MB track lists carry no recording dates; every Disc 1-3 track is therefore 1961-05 (UNCERTAIN day, 11-21 May). **No source found for which of the ten nights each track comes from.** MB recording disambiguations only say "live, 1961-05: Crescendo Club" (21 recordings) and, for one 1962 recording, 1962-06-30; none has a day for 1961.
  - The 2009 4-CD set has no studio material. Spoken tracks (Introduction, Ella Introduces the Band) are not songs.
- our tunes, fullest edition = 4 discs / 2009 Verve sets (63 distinct; Bill Bailey appears twice on Disc 4, as a track and a reprise):
  - Disc 1 (17): Lover Come Back to Me, Too Close for Comfort, Little White Lies, On the Sunny Side of the Street, Ac-Cent-Tchu-Ate the Positive, Baby Won't You Please Come Home, I Found a New Baby, On a Slow Boat to China, My Heart Belongs to Daddy, Perdido, I've Got a Crush on You, But Not for Me, You Brought a New Kind of Love to Me, I'm Glad There Is You, 'Round Midnight, Take the 'A' Train, Mr. Paganini
  - Disc 2 (13): Nice Work If You Can Get It, I Can't Get Started, Caravan, One for My Baby, A-Tisket A-Tasket, Witchcraft, Gone with the Wind, Happiness Is a Thing Called Joe, The Lady Is a Tramp, That Old Black Magic, Lullaby of Birdland, Imagination, Blue Moon
  - Disc 3 (19): The Lady's in Love with You, Love Is Here to Stay, Come Rain or Come Shine, Anything Goes, Candy, Little Girl Blue, You're Driving Me Crazy, It's All Right with Me, Just Squeeze Me, 'S Wonderful, How High the Moon, Deep Purple, In the Wee Small Hours of the Morning, Mack the Knife, Exactly Like You, Rock It for Me, Stompin' at the Savoy, Love for Sale, St. Louis Blues
  - Disc 4, 1962 (14): All of Me, Hard Hearted Hannah, Broadway, It Had to Be You, How Long Has This Been Going On, When Your Lover Has Gone, Taking a Chance on Love, Good Morning Heartache, Clap Hands Here Comes Charlie, Hallelujah I Love Him So, Angel Eyes, Teach Me Tonight, Bewitched, Bill Bailey
  - Not ours: Across the Alley from the Alamo, Give Me the Simple Life, Lorelei, It's De-Lovely, Joe Williams' Blues, This Could Be the Start of Something Big, My Kind of Boy, C'est Magnifique, Ol' Man Mose, Too Darn Hot (x2), Ella's Twist.
- note: Spotify likely has the four volumes as separate albums (Vols 1 and 2 = Discs 1-2, Vols 3 and 4 = Discs 3-4; Verve B0014022-2 and B0014394-2) plus "Twelve Nights in Hollywood" combined. The combined/4-disc edition is the fullest. Verify on Spotify that all 4 volumes are present.
- verdict: ADD (all 63; day-level nights UNCERTAIN, so use 1961-05 for Discs 1-3 and 1962-06 for Disc 4).

### Q11 Ella in Hollywood (Ella Fitzgerald)
- default: 1961-05 (night unknown, one of 11-21 May 1961) | The Crescendo, West Hollywood | W (Ella in Hollywood infobox gives dates only; the Twelve Nights article says Ella in Hollywood was her live Crescendo album)
- differing tracks: none known (all live; no per-night split for the LP in any source I could fetch).
- our tunes (11 on the 12-track LP): I've Got the World on a String, You're Driving Me Crazy, Just in Time, It Might as Well Be Spring, Take the 'A' Train, Stairway to the Stars, Mr. Paganini ((If You Can't Sing It) You'll Have to Swing It), Satin Doll, Blue Moon, Baby Won't You Please Come Home, Air Mail Special. Not ours: This Could Be the Start of Something Big. (The proposals file said 10; it missed Mr. Paganini.)
- **CORRECTION to the proposals file: Q11 is NOT a subset of Q01.** Wikipedia's Twelve Nights article states that Twelve Nights repeats none of the Ella in Hollywood performances. Five titles appear on both (You're Driving Me Crazy, Take the 'A' Train, Mr. Paganini, Blue Moon, Baby Won't You Please Come Home), but those are different performances (different nights) in the two releases. Only six tunes are unique to Q11 by title: I've Got the World on a String, Just in Time, It Might as Well Be Spring, Stairway to the Stars, Satin Doll, Air Mail Special.
- note: Spotify has the 1961 LP (12 tracks, reissued on CD 2009). It is the only edition.
- verdict: ADD-PARTIAL. Add the 6 tunes unique to it; the 5 shared titles are separate performances, so add them only if the catalog stores one row per performance (otherwise they are redundant with Q01). Not a SKIP.

### Q02 The London House Sessions (Oscar Peterson Trio)
- default: 1961-07-28 | London House, Chicago | JD (the single largest night; the full run was 27 Jul-6 Aug 1961, Peterson / Ray Brown / Ed Thigpen)
- differing tracks (per JD session headers; JD lists the 1996 CD for every one):
  - `There Is No Greater Love | 1961-07-27 | London House, Chicago | JD`
  - `Close Your Eyes | 1961-08-02 | London House, Chicago | JD`
  - `Sophisticated Lady | 1961-08-03 | London House, Chicago | JD`
  - `Confirmation | 1961-08-03 | London House, Chicago | JD`
  - `Sometimes I'm Happy | 1961-07-29 (LP "The Trio" take; CD Disc 5 has a second take from 1961-08-02) | London House, Chicago | JD`
  - `The Night We Called It a Day | 1961-07-28 (CD Disc 4 take) or 1961-07-29 (LP "The Trio" take) | London House, Chicago | JD`
  - `Whisper Not | 1961-07-29 | London House, Chicago | JD`
  - `Ill Wind | 1961-07-29 | London House, Chicago | JD`
  - `Soon | 1961-07-29 (CD Disc 4) and a second take from the garbled last session (Disc 3) | London House, Chicago | JD`
  - `Woody'n You | 1961-07-29 (CD Disc 4) and a second take from the last session (Disc 2) | London House, Chicago | JD`
  - `Daahoud | 1961-07-29 | London House, Chicago | JD`
  - `I Love You | UNCERTAIN, "possibly 1961-07-29" | London House, Chicago | JD`
  - `On Green Dolphin Street, Old Folks, Yesterdays, Autumn Leaves | UNCERTAIN, last session of the run (JD header reads "August 6-July 27, 1961", which is garbled; most likely the closing night, 1961-08-06) | London House, Chicago | JD` (Green Dolphin also has a 1961-07-28 take on CD Disc 4)
  - 28 Jul (default): I've Never Been in Love Before, In the Wee Small Hours of the Morning, Chicago, I Remember Clifford, Moanin', Scrapple from the Apple, Jim
  - Note: I Remember Clifford is dated 28 Jul by JD although it sits in the 3rd disc of the CD.
- our tunes, complete CD edition (23 distinct, confirmed against the MB track list of the 1996 5-disc release, 48 tracks, plus JD): There Is No Greater Love, I've Never Been in Love Before, In the Wee Small Hours of the Morning, Chicago, I Remember Clifford, On Green Dolphin Street, Moanin', Scrapple from the Apple, Jim, The Night We Called It a Day, Sometimes I'm Happy, Whisper Not, Ill Wind, Soon, Daahoud, I Love You, Close Your Eyes, Sophisticated Lady, Confirmation, Old Folks, Woody'n You, **Yesterdays, Autumn Leaves** (the last two were missing from the proposal's list of 21). Not ours: Billy Boy, Tricrotism, Thag's Dance, Kadota's Blues, Put On a Happy Face, Diablo, The Lonesome One, Blues for Big Scotia, Swamp Fire, It Happened in Monterey, The Gravy Waltz, As Long as There's Music, Cubano Chant, Better Luck Next Time. "Yours Is My Heart Alone" is ours but only on the 1962 single/LP (VK-10268), not on the CD.
- note: Which release? Original LPs per JD: *The Trio* (Verve V6-8420, 1961; 6 of ours: Never Been in Love, Wee Small Hours, Chicago, Night We Called It a Day, Sometimes I'm Happy, Whisper Not), *The Sound of the Trio* (V6-8480, 1962; Green Dolphin, Ill Wind), *Something Warm* (V6-8681, 1967; There Is No Greater Love, I Remember Clifford, I Love You, Autumn Leaves), *Put On a Happy Face* (V6-8660, 1966; Old Folks, Woody'n You, Yesterdays, Soon), *Return Engagement* (1974 3-LP). The fullest edition on Spotify should be *The London House Sessions* (Verve 1996, 5 discs / 48 tracks, 23 of ours). If Spotify lacks it, the assignment of tracks to the LPs above gives the fallback. Not verified against Spotify (not called).
- verdict: ADD (23 tunes; days from JD only, last-session day UNCERTAIN).

### Q03 Ella in Rome: The Birthday Concert (Ella Fitzgerald)
- default: 1958-04-25 | Teatro Sistina, Rome | W (infobox date; venue in the lead text)
- differing tracks: none. All live, one concert. Stompin' at the Savoy (last track) is played with the Oscar Peterson trio (Peterson / Ray Brown / Herb Ellis / Gus Johnson); the other tracks have the Lou Levy trio. Not a different night.
- our tunes (16, **confirmed from W track list of the 1988 CD**): St. Louis Blues, These Foolish Things, Just Squeeze Me, Angel Eyes, That Old Black Magic, Just One of Those Things, I Loves You Porgy, It's All Right with Me, I Can't Give You Anything but Love, When You're Smiling, A Foggy Day, Midnight Sun, The Lady Is a Tramp, Sophisticated Lady, Caravan, Stompin' at the Savoy.
- note: the 1988 Verve CD (835 454-2, 18 tracks incl. two spoken intros) is the fullest. W says tracks 12, 13, 15 and 16 (When You're Smiling, A Foggy Day, The Lady Is a Tramp and Sophisticated Lady, by the CD's numbering) were not on the 12" vinyl issue.
- verdict: ADD (16).

### Q04 The Great Paris Concert (Duke Ellington)
- default: 1963-02-01 | L'Olympia, Paris | MB only for venue and per-track dates (W: "performances given in Paris during February 1963", infobox 1-23 Feb 1963, no venue; W track list is headed "All tracks live")
- differing tracks (MB recording-level "recorded at" relations on the 1989 CD release; **[MB only]**):
  - `On the Sunny Side of the Street | 1963-02-23 | L'Olympia, Paris | MB only`
  - `Rose of the Rio Grande | 1963-02-23 | L'Olympia, Paris | MB only`
  - `Happy Go Lucky Local | 1963-02-23 | L'Olympia, Paris | MB only`
  - `Do Nothin' Till You Hear from Me | 1963-02-23 | L'Olympia, Paris | MB only`
  - `Black and Tan Fantasy | 1963-02-23 | L'Olympia, Paris | MB only`
  - `Creole Love Call | 1963-02-23 | L'Olympia, Paris | MB only`
  - `The Mooche | 1963-02-23 | L'Olympia, Paris | MB only`
  - `Things Ain't What They Used to Be | 1963-02-23 | L'Olympia, Paris | MB only`
  - `Echoes of Harlem | 1963-02-23 | L'Olympia, Paris | MB only`
  - `Don't Get Around Much Anymore | UNCERTAIN (MB says 1962-12-29, Fine Recording Studios, i.e. a studio take; W says all tracks live) | UNCERTAIN | MB vs W conflict`
  - `Satin Doll | UNCERTAIN (MB says 1965-01-19, Fine Recording Studios, i.e. a studio take; W says all tracks live) | UNCERTAIN | MB vs W conflict`
  - 1963-02-01 (default, MB only): Rockin' in Rhythm, The Star-Crossed Lovers, All of Me, Perdido.
- our tunes (15, **confirmed from W track list of the 1989 2-CD edition**): Rockin' in Rhythm, On the Sunny Side of the Street, The Star-Crossed Lovers, All of Me, Perdido, Rose of the Rio Grande, Happy Go Lucky Local, Don't Get Around Much Anymore, Do Nothin' Till You Hear from Me, Black and Tan Fantasy, Creole Love Call, The Mooche, Things Ain't What They Used to Be, Echoes of Harlem, Satin Doll. The last 10 (from Don't Get Around Much Anymore on, W's "additional tracks on 1989 re-release") were first issued on the Reprise LP *Duke Ellington's Greatest Hits: Recorded "Live" In Concert* (1967), per W.
- note: fullest edition is the 1989 CD (30 tracks) / its Spotify equivalent; the 1973 Atlantic double LP lacks the 10 added tracks (so only 5 of ours: Rockin' in Rhythm, Sunny Side, Star-Crossed Lovers, All of Me, Perdido, Rose of the Rio Grande, Happy Go Lucky Local = 7 of ours; the other 8 are CD-only). Venue and live status come from one crowd-edited source plus W's "live" claim; the two MB "studio" dates look like errors, but treat Don't Get Around Much Anymore and Satin Doll as risky.
- verdict: ADD-PARTIAL (13 safe tracks; hold Don't Get Around Much Anymore and Satin Doll until a second source confirms they are live). If a hard "live" guarantee is not needed for these two, ADD all 15.

### Q05 Sarah Vaughan at Mister Kelly's (Sarah Vaughan)
- default: 1957-08-06 | Mister Kelly's, Chicago | W (venue and 6-8 Aug 1957 range); the per-track night is **[MB only]**
- differing tracks (MB recording-level dates on the 1991 CD release 70e81a4c; the original-LP tracks are all 6 Aug per MB):
  - `Embraceable You | 1957-08-08 | Mister Kelly's, Chicago | MB only`
  - `Dancing in the Dark | 1957-08-08 | Mister Kelly's, Chicago | MB only`
  - `Poor Butterfly | 1957-08-08 | Mister Kelly's, Chicago | MB only`
  - `Sometimes I'm Happy | 1957-08-08 | Mister Kelly's, Chicago | MB only`
  - `I Cover the Waterfront | 1957-08-08 | Mister Kelly's, Chicago | MB only`
  - (1957-08-06 default, MB only: September in the Rain, Willow Weep for Me, Just One of Those Things, Thou Swell, Stairway to the Stars, Honeysuckle Rose, Just a Gigolo, How High the Moon, Dream, I'm Gonna Sit Right Down and Write Myself a Letter.) Non-ours tracks dated 7 Aug (Alone) and 8 Aug (If This Isn't Love, Lucky in Love) show the night split is real, but it is a single crowd-edited source.
- our tunes (15, **confirmed from W track lists**): original LP (8): September in the Rain, Willow Weep for Me, Just One of Those Things, Thou Swell, Stairway to the Stars, Honeysuckle Rose, Just a Gigolo, How High the Moon. 1991 expanded CD adds (7): Dream, I'm Gonna Sit Right Down and Write Myself a Letter (**missing from the proposal**), Embraceable You, Dancing in the Dark, Poor Butterfly, Sometimes I'm Happy, I Cover the Waterfront. Not ours: Be Anything but Darling Be Mine, It's Got to Be Love, Alone, If This Isn't Love, Lucky in Love.
- note: fullest = the 1991 expanded CD (20 tracks, also the 2007 reissue); the 1958 LP has only 9 tracks.
- verdict: ADD (15).

### Q06 The Essential Billie Holiday: Carnegie Hall Concert Recorded Live (Billie Holiday)
- default: 1956-11-10 | Carnegie Hall, New York | JD (MB gives the same date and venue for I Cover the Waterfront on the CD; Wikipedia article not available)
- differing tracks: none. One concert, all live (two sets in JD, same date; Gilbert Millstein reads from *Lady Sings the Blues* between songs, those readings are not songs).
- our tunes, issued on the original 1961 LP (Verve V6-8410) and the CDs (**10, confirmed by JD and by the MB track lists of the 1995 CD and 2018 digital release**): Body and Soul, Don't Explain, Yesterdays, Please Don't Talk About Me When I'm Gone, I'll Be Seeing You, My Man, I Cried for You, Fine and Mellow, I Cover the Waterfront, What a Little Moonlight Can Do.
- JD marks these ours-by-title as **unissued** from that session (7), so they are probably NOT on Spotify: I Only Have Eyes for You, Strange Fruit, Easy Living (the proposal listed them as if issued), plus Lover Man, God Bless the Child, Too Marvelous for Words, Them There Eyes. Not ours: Lady Sings the Blues, Ain't Nobody's Business If I Do, Trav'lin' Light, I Love My Man (Billie's Blues), Miss Brown to You, Porgy.
- note: MB lists only 18 tracks (incl. spoken readings) for the 1995 CD (a0d13177) and the 2018 digital edition (126a09e3); neither shows the 7 unissued tunes. The fullest known edition is the 18-track CD/digital one. Not verified against Spotify (not called).
- verdict: ADD-PARTIAL (10 tracks; exclude the 7 JD-unissued tunes unless the Spotify edition proves to carry them).

### Q08 Still Live (Keith Jarrett Trio)
- default: 1986-07-13 | Philharmonic Hall (Gasteig), Munich | W + JD (JD: "Klaviersommer 1986, Philharmonic Hall, Munich, July 13, 1986")
- differing tracks: none. All live, one concert (Jarrett / Gary Peacock / Jack DeJohnette), part of a 14-city July 1986 tour (W lists the Munich date as 13 Jul).
- our tunes (9, **confirmed against JD session list**): My Funny Valentine, Autumn Leaves, When I Fall in Love, The Song Is You, Come Rain or Come Shine, You and the Night and the Music, Someday My Prince Will Come, Billie's Bounce, I Remember Clifford. Not ours: Late Lament, Extension (Intro).
- note: the ECM 1360/61 double CD is the full edition. JD marks Billie's Bounce as CD-only (not on the LP), which is fine for Spotify.
- verdict: ADD (9).

### Q09 Live in London, Vol. 1 and Vol. 2 (Chet Baker)
- default: 1983-03 (UNCERTAIN night, between 1983-03-28 and 1983-04-02) | The Canteen, Covent Garden, London | JD (Baker with John Horler, Jim Richardson, Tony Mann)
- differing tracks: none can be separated. JD gives one range for the whole session (labelled "same session" for all 19 tracks of the two releases); MB track lists carry no recording dates for either release. Every track is UNCERTAIN between 28 Mar and 2 Apr 1983 (releases: Ubuntu Music UBU0003, 2016; UBU0014 Vol. II, 2018). The tapes are archive recordings; Wikipedia's Baker discography only lists the two releases, no dates.
- our tunes (14, **confirmed against JD session list and MB track lists**): Vol. 1 (6): Have You Met Miss Jones, The Touch of Your Lips, With a Song in My Heart, I Remember You, My Funny Valentine, I'll Remember April. Vol. 2 (8): **Strollin'** (missing from the proposal), My Ideal, Stella by Starlight, Dolphin Dance, Polka Dots and Moonbeams, When I Fall in Love, Dear Old Stockholm, Just Friends. Not ours: Beatrice, For Minors Only, Margarine, Leaving, Broken Wing, Down.
- note: two separate Spotify albums are likely (Live in London, 2016; Live in London Volume II, 2018); take both. Vol. 2 on MB is a "Compilation"-typed 10-track release.
- verdict: ADD (14; dates UNCERTAIN within the 6-night run).

### Q24 Live at Ronnie Scott's, London (Chet Baker Trio with Van Morrison)
- default: UNCERTAIN, 1986-11-24 per JD or 1986-06-06 per MB | Ronnie Scott's Jazz Club, London | JD vs MB conflict
- differing tracks: none; all 9 tracks are one set. Sources disagree on the date: JD says 24 Nov 1986 (Baker, Michel Graillier, Ricardo Del Fra; Van Morrison vocal on track 9), while the MB recording relation on the 1996 release "Love for Sale: Live at Ronnie Scott's" says 6 Jun 1986 for all nine tracks **[MB only]**. I could not find a third source (Wikipedia's Baker discography lists it as "Nightbird (live at Ronnie Scott's London) aka Love For Sale", Castle/Jazz Door 1990, no date). Use 1986 with UNCERTAIN month/day.
- our tunes (5, **confirmed from JD and MB track lists**): But Not for Me, If I Should Lose You, My Ideal, Love for Sale, Send in the Clowns (Morrison sings on this one per JD). Not ours: Arborway, Night Bird, Shifting Down, You Can't Go Home Again.
- note: the proposals file title and "1987" year are guesses. Spotify likely carries it as "Love for Sale: Live at Ronnie Scott's" (Jazz Door/Castle, 1990/1996) or "Nightbird". JD's own list gives Jazz Road/Apollon BY32-5010 (Japan), no year.
- verdict: ADD (5; date UNCERTAIN, flag in catalog as 1986 only).

### Q10 Charlie Parker at Storyville (Charlie Parker)
- default: 1953-09-22 | Storyville, Boston (WHDH radio broadcast) | JD (Parker / Herb Pomeroy / Sir Charles Thompson / Jimmy Woode / Kenny Clarke)
- differing tracks (JD, by session; MB disagrees, see below):
  - `Moose the Mooche | 1953-03-10 | Storyville, Boston (WHDH broadcast) | JD (Parker / Red Garland / Bernie Griggs / Roy Haynes)`
  - `I'll Walk Alone | 1953-03-10 | Storyville, Boston | JD`
  - `Ornithology | 1953-03-10 | Storyville, Boston | JD`
  - `Out of Nowhere | 1953-03-10 | Storyville, Boston | JD`
  - 1953-09-22 (default): Now's the Time, Don't Blame Me, Dancing on the Ceiling, Groovin' High (JD, with Cool Blues, not ours).
  - MB (1988 release, **[MB only]** and in conflict) tags all 9 tracks with 1953-09-22. JD separates the sessions by personnel, which is more detailed, so I follow JD for the first four tracks but flag them UNCERTAIN between the two dates.
- our tunes (8, **confirmed from JD and MB**): Moose the Mooche, I'll Walk Alone, Ornithology, Out of Nowhere, Now's the Time, Don't Blame Me, Dancing on the Ceiling, Groovin' High. Not ours: Cool Blues.
- note: single edition (Blue Note BT 85108, 1985; CD 1988), 9 tracks; the same on Spotify if present. All live radio broadcast recordings.
- verdict: ADD (8; first four tracks dated 10 Mar 1953 per JD, UNCERTAIN vs MB's 22 Sep).

### Q12 Miles Davis at Carnegie Hall (Miles Davis)
- default: 1961-05-19 | Carnegie Hall, New York | W (infobox; benefit concert, quintet plus Gil Evans orchestra)
- differing tracks: none. One concert, all live (original LP released 16 Jul 1962; the follow-up *Live Miles: More Music from the Legendary Carnegie Hall Concert*, 1987, and the 1998 2-CD *Complete Concert* are from the same night).
- our tunes (6, **confirmed from W track lists**): So What, Spring Is Here, Oleo, Someday My Prince Will Come, Walkin', I Thought About You. Not ours: No Blues, The Meaning of the Blues / Lament / New Rhumba, Teo, En Aranjuez con tu amor.
- note: the fullest edition is the 1998 Columbia/Legacy 2-CD complete concert (chronological, mono mix); the 1962 original has So What, Spring Is Here, No Blues, Oleo, Someday My Prince Will Come and the Meaning of the Blues medley (4 of ours); Walkin' and I Thought About You come from the 1987 follow-up and the 1998 set.
- verdict: ADD (6).

### Q13 Bill Evans at the Montreux Jazz Festival (Bill Evans)
- default: 1968-06-15 | Casino de Montreux, Montreux Jazz Festival, Switzerland | W + JD (Evans, Eddie Gomez, Jack DeJohnette)
- differing tracks: none. One concert, all live. (The 1986 CD adds the solo track "Quiet Now"; JD shows Evans alone on it, same date.)
- our tunes (6, **confirmed from W and JD**): A Sleepin' Bee, Nardis, I Loves You Porgy, The Touch of Your Lips, Embraceable You, Someday My Prince Will Come. Not ours: One for Helen, Mother of Earl, Quiet Now, Walkin' Up.
- note: single edition on Spotify likely (Verve V6-8762 / 1986 CD with Quiet Now).
- verdict: ADD (6).

### Q22 At Town Hall, Volume One (Bill Evans)
- default: 1966-02-21 | Town Hall, New York | JD (Evans, Chuck Israels, Arnold Wise)
- differing tracks: none. All live, one concert (JD dates the 1986 CD bonus tracks to the same day).
- our tunes (6, **confirmed from JD**): I Should Care, Spring Is Here, Make Someone Happy (original LP, V6-8683), Beautiful Love, My Foolish Heart, Bemsha Swing (CD bonus, Verve 831 271-2, 1986). Not ours: Who Can I Turn To (When Nobody Needs Me) (the earlier working note counted it, but it is not in titles.txt), One for Helen, the solo suite "In Memory of His Father" (Prologue / Improvisation on Two Themes / Story Line / Turn Out the Stars / Epilogue).
- note: fullest edition = the 1986 CD (LP + 3 bonus tracks, all 6 of ours); the 1967 LP has only 3 of ours. Wikipedia's article title for this album was not found (not fetched again).
- verdict: ADD (6).

### Q23 Live (The Bill Evans Trio "Live") (Bill Evans)
- default: 1964-07-07 | The Trident, Sausalito, California | JD (Evans, Chuck Israels, Larry Bunker)
- differing tracks: none of ours. JD dates all 6 of our tracks on the LP to 7 Jul 1964; only "How My Heart Sings" (not ours) is 9 Jul 1964 on the 1971 LP (Verve V6-8803).
- our tunes (6, **confirmed from JD**): How Deep Is the Ocean, Nardis, Someday My Prince Will Come, Stella by Starlight, 'Round Midnight, What Kind of Fool Am I. Not ours: The Boy Next Door, How My Heart Sings.
- note: the Trident gigs have a lot more unissued/box-set material (Love Is Here to Stay, Baubles Bangles and Beads, What Is This Thing Called Love, The Touch of Your Lips from 7 Jul; Come Rain or Come Shine, Alone Together, 'Deed I Do, California Here I Come from 9 Jul, all ours) but JD does not show these on the LP, only in the 1996-97 Verve complete set, so I do not count them. The proposal title is "Live"; on Spotify it may appear as "The Bill Evans Trio 'Live'" or inside "The Complete Bill Evans on Verve". The "Live in Sausalito" suspicion from the working notes is unverified.
- verdict: ADD (6).

### Q14 Benny Goodman in Moscow (Complete Benny Goodman in Moscow) (Benny Goodman)
- default: 1962 (month and day UNCERTAIN) | Moscow, USSR (venue UNCERTAIN) | W (infobox: recorded 1962, venue blank; "recorded live in Moscow during his tour of the Soviet Union"; Goodman's own W article says only that the orchestra toured the USSR in 1962 as a cultural exchange)
- differing tracks: none can be separated. Neither W nor MB (the 2020 "Complete" release has no recording dates or place relations, and its recordings carry no disambiguation) gives a venue or night per track; jazzdisco has no Goodman page. **No source found**; from memory only (unverified): the Moscow concerts were given in June 1962, probably at Moscow's big concert halls, so do not store a venue.
- our tunes (10, **confirmed from the MB track list of the 2020 complete edition, 21 tracks**): Let's Dance, I Got It Bad and That Ain't Good (**missing from the proposal**), Avalon, Body and Soul, Rose Room, Bei Mir Bist Du Schoen, On the Alamo, One O'Clock Jump, Bye Bye Blackbird, Goodbye. Not ours: Mission to Moscow, Meet the Band, Why You?, Titter Pipes, Sunrise, Stealin' Apples, Feathers, Midgets, Swift as the Wind, Fontainebleau, Meadowland.
- note: fullest = *Complete Benny Goodman in Moscow* (2020, 21 tracks, MB only for the track list); the RCA 1962 2-LP set was shorter (re-released 2007 on Giants of Jazz). All tracks are from the same tour, treat as live.
- verdict: ADD (10; the date can only be "1962"; the quiz facts must not include a venue).

### Q16 Live at the Village Vanguard (The Complete Village Vanguard Sessions) (Art Pepper)
- default: 1977-07-28 | Village Vanguard, New York | JD (Pepper, George Cables, George Mraz, Elvin Jones; nine sets over 28-30 Jul 1977)
- differing tracks (JD per-set headers; several tunes were played on more than one night, so each takes its date from the set that the issued version belongs to; the Complete box has all of them):
  - `Scrapple from the Apple | 1977-07-28 (first set) | Village Vanguard | JD` (OJCCD-697-2 and the 9-CD box)
  - `But Beautiful | 1977-07-28 (first set) | Village Vanguard | JD`
  - `Cherokee | 1977-07-28 (first set), also 1977-07-29 (fourth show) and 1977-07-30 (eighth show) in the 9-CD box | Village Vanguard | JD`
  - `Caravan | 1977-07-28 (second set), also 1977-07-30 (ninth show, the LP 7643 version) | Village Vanguard | JD`
  - `Over the Rainbow | 1977-07-28 (third set) | Village Vanguard | JD`
  - `Night in Tunisia | 1977-07-28 (third set) | Village Vanguard | JD`
  - `You Go to My Head | 1977-07-29 (fourth show) | Village Vanguard | JD`
  - `Anthropology | 1977-07-29 (fifth show) | Village Vanguard | JD`
  - `These Foolish Things | 1977-07-29 (fifth show) | Village Vanguard | JD`
  - `Stella by Starlight | 1977-07-29 (sixth show) | Village Vanguard | JD`
  - `Goodbye | 1977-07-29 (sixth show, 9-CD box) and 1977-07-30 (seventh show, LP 7642 and box) | Village Vanguard | JD`
- our tunes (11, **confirmed against the JD set lists**): Scrapple from the Apple, But Beautiful, Cherokee, Caravan, Over the Rainbow, Night in Tunisia, You Go to My Head, Anthropology, These Foolish Things, Stella by Starlight, Goodbye. The proposal's 9 missed Scrapple from the Apple and Night in Tunisia. (Manteca is also ours but belongs to the separate Tokyo album of 5 Apr 1977, not counted here.) Not ours: Blues for Heard, My Friend John, For Freddie, Valse Triste, Live at the Vanguard, The Trip, Blues for Les, No Limit, Las Cuevas de Mario, Vanguard Max, More for Les, Labyrinth.
- note: fullest = the 1995 9-CD *The Complete Village Vanguard Sessions* (Contemporary 9CCD-4417-2); the 1980 LPs *Thursday/Friday/Saturday Night at the Village Vanguard* and *More for Les* (OJCCD-694 to 697, 1992) carry subsets. If the 9-CD set is not on Spotify, the four OJC albums (Thursday: Scrapple via 697; Friday: Night in Tunisia; ...) are the fallback, and some of our 11 may not be there (Anthropology, These Foolish Things, You Go to My Head, Stella by Starlight, Over the Rainbow exist on LP 7643/7644/C-7650 per JD). Spoken introductions are separate tracks, not songs.
- verdict: ADD (11; use the first date listed per tune if only one is stored, since the same tune appears on several nights).

### Q17 Duke Ellington at the Alhambra (Duke Ellington)
- default: 1958-10-29 | Alhambra Theater (Alhambra-Maurice Chevalier), Paris | W (infobox; recorded by Radio France)
- differing tracks: none known. One caveat: the AllMusic quote on W speaks of "1958 Paris concerts" (plural), so individual tracks might come from another night of the same Paris stay; W's infobox gives only 29 Oct 1958 and no per-track split, so treat that as the date of all tracks.
- our tunes (8, **confirmed from W track list; the Black and Tan Fantasy / Creole Love Call / The Mooche medley counts as three**): Take the 'A' Train, Tenderly, Rockin' in Rhythm, All of Me, Things Ain't What They Used to Be, Black and Tan Fantasy, Creole Love Call, The Mooche. Not ours: Newport Up, Juniflip, Frustration, Jeep's Blues, Jam with Sam, Hi Fi Fo Fum, Diminuendo and Crescendo in Blue.
- note: the Pablo CD (released 2002, **not 1958** as the "Ready to fetch" row implies) is the only edition. Whether the medley parts count as separate songs depends on how the catalog stores a medley.
- verdict: ADD (8).

### Q18 Miles Davis in Europe (Miles Davis)
- default: 1963-07-27 | Festival Mondial du Jazz, Antibes (Juan-les-Pins), France | W (infobox; Miles Davis with George Coleman, Herbie Hancock, Ron Carter, Tony Williams)
- differing tracks: none. All live, one concert. (W shows the CD with an added "Introduction by Andre Francis", spoken, plus I Thought About You.)
- our tunes (5, **confirmed from W track lists**): Autumn Leaves, Milestones, All of You, Walkin', I Thought About You. Not ours: Joshua, Introduction by Andre Francis.
- note: the original 1964 LP (Columbia CS 8983) has 4 of ours; I Thought About You is only on the CD edition (Columbia CK 93583), which is the fullest. The "1964" year in the "Ready to fetch" row is the release year; the concert was in 1963.
- verdict: ADD (5).

### Q19 At Storyville (Stan Getz)
- default: 1951-10-28 | Storyville, Boston | JD (Getz, Al Haig, Jimmy Raney, Teddy Kotick, Tiny Kahn)
- differing tracks: none. All 7 of our tunes are in JD's single 28 Oct 1951 session. (A separate Billie Holiday/Getz broadcast from Storyville on 1951-10-29 exists, with You're Driving Me Crazy, Lover Come Back to Me and Ain't Nobody's Business If I Do, issued as "Billie and Stan"; it is a different album and not part of Q19.)
- our tunes (7, **confirmed from JD**): Thou Swell, The Song Is You, Pennies from Heaven, Move, Everything Happens to Me, Jumpin' with Symphony Sid, Yesterdays. Not ours: Signal, Budo, Mosquito Knees, Parker 51, Hershey Bar, Rubberneck, Wildwood.
- note: JD shows the material split over Roost RLP 2209 (*At Storyville*), RLP 2225 (*Vol. 2*), and the 3 earlier *Jazz at Storyville* LPs (407, 411, 420). The fullest edition is the 1997 *Complete Roost Recordings* (Roost 7243 8 59622 2 6). Wikipedia has no article for this album, so JD is the only source for date and venue (consistent with the proposals file).
- verdict: ADD (7).

### Q20 Montreux '77 (Ella Fitzgerald)
- default: 1977-07-14 | Montreux Jazz Festival, Montreux, Switzerland | W (infobox date; venue only as "Montreux Jazz Festival" in the lead and categories; Tommy Flanagan / Keter Betts / Bobby Durham)
- differing tracks: none. All 10 tracks live, one night. The W track list is complete (10 tracks, 38:37), so the "may be partial" worry is resolved.
- our tunes (8, **confirmed from W**): Too Close for Comfort, I Ain't Got Nothin' but the Blues, **My Man** (missing from the proposal), Come Rain or Come Shine, Day by Day, One Note Samba, I Let a Song Go Out of My Heart, Billie's Bounce. Not ours: Ordinary Fool, You Are the Sunshine of My Life.
- note: single Pablo edition (1977). 
- verdict: ADD (8).

### Q21 At the Stratford Shakespearean Festival (Oscar Peterson Trio)
- default: 1956-08-08 | Stratford Shakespearean Festival (Festival Theatre), Stratford, Ontario | JD (Peterson, Herb Ellis, Ray Brown)
- differing tracks: none. One concert, all live. (The same trio played at the Hollywood Bowl on 1956-08-15 for the "Jazz at the Hollywood Bowl" album, which shares How About You, a different performance and not on Q21.)
- our tunes (6 issued, **confirmed from JD**): Falling in Love with Love, How About You, Flamingo, How High the Moon, Love You Madly, 52nd Street Theme. Not ours: Swinging on a Star, Noreen's Nocturne, Gypsy in My Soul, Daisy's Dream. JD also lists **Nuages** (ours) as unissued from this session, so it should not be on Spotify.
- note: Verve MGV-8024 (JD: Clef MGC-751 "not released"); the album on Spotify is the 1956 Verve record. Wikipedia has no confirmed article for it; JD is the only source. The venue "Festival Theatre" is mine, from memory; JD says "Stratford Shakespearean Festival, Stratford, Canada".
- verdict: ADD (6).

### Q29 At Town Hall (Nina Simone)
- default: 1959-09-12 | The Town Hall, New York | W (Nina Simone at Town Hall; Nina Simone with Wilbur Ware and Ben Riley, "most likely" per the cited Cohodas biography)
- differing tracks: three tracks of the album are studio, recorded in Oct 1959 (W): `The Other Woman | STUDIO | n/a | W`, `Cotton-Eyed Joe | STUDIO | n/a | W`, `Wild Is the Wind | STUDIO | n/a | W`. None of the three is in our titles, so no studio track is added.
- our tunes (3, **all confirmed LIVE per W**): Exactly Like You, Summertime (listed as two tracks, Part I instrumental and Part II vocal), Fine and Mellow. Not ours: Black Is the Color of My True Love's Hair, The Other Woman, Under the Lowest, You Can Have Him, Cotton-Eyed Joe, Return Home, Wild Is the Wind. (You Can Have Him is not in titles.txt either.)
- note: W says "All of the songs performed at the concert are on the album; however, three of the tracks are studio versions". Single edition, 11 tracks (12 count if Summertime is listed once as one track). The proposals file's statement that all 3 of ours are live is correct.
- verdict: ADD (3).

### Q25 At Carnegie Hall (Dave Brubeck Quartet)
- default: 1963-02-22 | Carnegie Hall, New York | JD (Brubeck, Paul Desmond, Gene Wright, Joe Morello; JD lists the whole double LP, CL 2036 and CL 2037, as "same session")
- differing tracks: none. All 12 tracks of the 2-LP set come from one concert. (Wikipedia has no article under the titles tried, so JD is the only source. JD lists the later "Brubeck in Amsterdam" etc. as separate albums.)
- our tunes (4, **confirmed from JD**): St. Louis Blues, For All We Know, Pennies from Heaven, Take Five. Not ours: Bossa Nova U.S.A., Southern Scene, Three to Get Ready, Eleven Four, King for a Day, Castilian Drums, It's a Raggy Waltz, Blue Rondo a la Turk.
- note: the Columbia 2-LP *The Dave Brubeck Quartet at Carnegie Hall* (1963) is the only edition; Spotify may split it as two volumes or one.
- verdict: ADD (4).

### Q26 Diz 'n Bird in Concert (Dizzy Gillespie and Charlie Parker)
- default: 1947-09-29 | Carnegie Hall, New York | JD (Gillespie, Parker, John Lewis, Al McKibbon, Joe Harris)
- differing tracks: none. All from the one concert (the Gillespie big band played the same night on the Arco AL 8 album, but that is a separate album, see note).
- our tunes (4, **confirmed from JD**): A Night in Tunisia (issued in two parts, Part 1 and Part 2, one tune), Dizzy Atmosphere, Groovin' High (two parts), Confirmation (issued as "Riff Warmer"). Not ours: Ko-Ko.
- note: issued as Roost RLP 2234 *Diz 'n' Bird in Concert* (1950s), Savoy Jazz SJL 1177 *BeBop's Heartbeat* (1987) and others. Same-night big-band material (JD lists Relaxin' at Camarillo, Salt Peanuts, Hot House, Yesterdays (unissued), all ours, on Arco AL 8 *Dizzy Gillespie and His Orchestra*, 1947) is a different album and is not part of this proposal; mention it if a Gillespie 1947 big-band album is ever proposed.
- verdict: ADD (4).

### Q31 Carnegie Hall Concert (Recorded Live) (Dizzy Gillespie Big Band)
- default: 1961-03-04 | Carnegie Hall, New York | JD (Gillespie big band with Gunther Schuller, Lalo Schifrin; JD session list for Verve V6-8423)
- differing tracks: none. All live, one concert.
- our tunes (3 issued, **confirmed from JD**): Manteca, Con Alma, I Waited for You. JD also lists **Ow** (ours) as unissued from the concert, and Things to Come and Kush Part 2 outtakes; these are NOT on the album. Not ours: This Is the Way, Ool-Ya-Koo, Emanon, Tunisian Fantasy, Kush.
- note: Verve V6-8423 (1961) is the only edition; a CD reissue may carry extra tracks that JD does not show. The same session list also gives Manteca and I Remember Clifford for Gillespie's quintet on Verve V6-8401 (*An Electrifying Evening*, a different concert, not Q31).
- verdict: ADD (3).

### Q15 Tribute (Keith Jarrett Trio)
- default: 1989-10-15 | Philharmonie (Kölner Philharmonie), Cologne, West Germany | W + JD (Jarrett, Gary Peacock, Jack DeJohnette; part of a 14-concert Oct 1989 European tour)
- differing tracks: none. One concert, all live.
- our tunes (9, **confirmed from W and JD**): Lover Man, I Hear a Rhapsody, Little Girl Blue, Solar, Just in Time, Smoke Gets in Your Eyes, All of You, All the Things You Are, It's Easy to Remember. Not ours: Sun Prayer, Ballad of the Sad Young Men, U Dance.
- note: ECM 1420/21 double; U Dance is CD-only (JD), not ours. Single edition.
- verdict: ADD (9).

### Q27 Standards Live (Keith Jarrett Trio)
- default: 1985-07-02 | Palais des Congrès, Paris | W + JD (W: "Palais des congrès de Paris", recorded 2 Jul 1985; the trio's debut live album, released Jan 1986, ECM 1317)
- differing tracks: none. One concert, all live.
- our tunes (4, **confirmed from W and JD**): Stella by Starlight, Falling in Love with Love, Too Young to Go Steady, The Way You Look Tonight. Not ours: The Wrong Blues, The Old Country.
- note: single edition (6 tracks).
- verdict: ADD (4).

### Q30 Homecoming: Live at the Village Vanguard (Dexter Gordon)
- default: UNCERTAIN, 1976-12-11 or 1976-12-12 | The Village Vanguard, New York | W + JD (JD: "December 11 and 12, 1976", Gordon, Woody Shaw, Ronnie Mathews, Stafford James, Louis Hayes)
- differing tracks: none can be separated. Neither W nor JD splits the nights per track; JD lists all ten tracks as one session of two nights. Mark every track UNCERTAIN between the two nights.
- our tunes (3, **confirmed from W and JD**): It's You or No One, 'Round Midnight (both on the original 1977 Columbia double LP), Body and Soul (CD bonus only: W says the 1990 CD adds Fried Bananas and Body and Soul "from the same 1976 Village Vanguard recording session"; JD gives Legacy C2K 46824). Not ours: Gingerbread Boy, Little Red's Fantasy, Fenja, In Case You Haven't Heard, Let's Get Down, Backstairs, Fried Bananas.
- note: the fullest edition is the Legacy 2-CD *Homecoming: Live at the Village Vanguard* (C2K 46824). Without it Body and Soul is missing.
- verdict: ADD (3).

### Q28 Smokin' in Seattle: Live at the Penthouse (Wynton Kelly Trio with Wes Montgomery)
- default: UNCERTAIN, 1966-04-14 or 1966-04-21 | The Penthouse, Seattle | JD + MB (both give the two nights, no per-track split; Wynton Kelly, Ron McClure, Jimmy Cobb, with Wes Montgomery; Wikipedia article not found, 404)
- differing tracks: none can be separated; all ten are UNCERTAIN between 14 and 21 Apr 1966. (MB also has a stray duplicate "1996-04" relation on West Coast Blues, an obvious typo for 1966.)
- our tunes (5; **3 confirmed by JD and MB, 2 by MB only**): What's New, West Coast Blues, Oleo (JD + MB); **There Is No Greater Love** and **If You Could See Me Now** (**MB only**, JD's partial 6-track list for the Resonance release omits them). Not ours: Not a Tear, Jingle(s), Blues in F, Sir John, O Morro Nao Tem Vez. The proposal's 3 tunes were a floor.
- note: Resonance HCD-2029 (2017), 10 tracks per MB, is the only edition (release 2017-04-22 US, also the 2025 digital release). All live. "What's New" here is a live Penthouse track, unrelated to the 1965 studio "What's New" mentioned for P22.
- verdict: ADD (5; flag the two MB-only tunes if the catalog requires two sources, otherwise ADD-PARTIAL with the 3 JD-confirmed ones).

### Q32 Basie at Birdland (Count Basie)
- default: 1961-06-27 | Birdland, New York | W (infobox: recorded June 27-28, 1961; released 28 Jul 1961, Roulette). The date range is 27-28 June, not just "June 1961".
- differing tracks: none can be separated. Neither W nor MB gives a per-track night; every track is UNCERTAIN between 1961-06-27 and 1961-06-28.
- our tunes (2, **confirmed live from W**; the W lead says the whole album was recorded at Birdland): Whirly-Bird, One O'Clock Jump. On the W track list (17 items, 35:48 total) One O'Clock Jump appears three times (0:55, 4:41 and 1:02, i.e. a short theme, the full performance and a closing reprise) and Whirly-Bird twice (3:59 and 3:43). The original 1961 LP in MB has 9 tracks including both ours (Whirly Bird, One O'Clock Jump x2). Not ours: Little Pony, Basie, Blues Backstage, Blee Blop Blues, Good Time Blues, Segue in C, Easin' It, A Little Tempo Please, Corner Pocket, I Needs to Be Bee'd With, Discommotion.
- note: MB lists three releases (1961 LP, 1987 CD, 2007 reissue); the 2007/expanded edition is the fullest (W's 17 items), so pick that on Spotify and use the 4:41 One O'Clock Jump and the 3:59 Whirly-Bird (full performances).
- verdict: ADD (2; both confirmed live from this album, with the 1961-06-27/28 uncertainty).

---

## Summary of verdicts
- ADD (28): Q01, Q02, Q03, Q05, Q08, Q09, Q10, Q12, Q13, Q14, Q15, Q16, Q17, Q18, Q19, Q20, Q21, Q22, Q23, Q24, Q25, Q26, Q27, Q28, Q29, Q30, Q31, Q32.
- ADD-PARTIAL: Q04 (hold Don't Get Around Much Anymore and Satin Doll), Q06 (10 issued tracks only), Q11 (6 unique tunes; 5 shared titles are separate performances).
- SKIP: none.

## Corrections to `live-concert-proposals-2.md`
1. **Q11 is NOT a subset of Q01** (Twelve Nights W: none of the Ella in Hollywood performances are repeated). Q11 adds 6 tunes unique by title; the 5 shared titles are different performances.
2. Q01: the 63 distinct (not 58) of our tunes on the 4 discs; the proposal missed I Found a New Baby, Mr. Paganini, Hallelujah I Love Him So and Bill Bailey, and had Clap Hands via "Charley". Disc 4 is June 1962 with a different rhythm section.
3. Q02: 23 (not 21) of ours on the 5-disc CD (adds Yesterdays, Autumn Leaves); JD gives day-level dates.
4. Q04: venue is L'Olympia, Paris per MB only; two tracks are tagged studio in MB (conflict with W "all live").
5. Q05: 15 (not 14): adds I'm Gonna Sit Right Down and Write Myself a Letter.
6. Q06: only 10 of the 13 listed tunes were issued; I Only Have Eyes for You, Strange Fruit and Easy Living are unissued per JD.
7. Q09: 14 (adds Strollin'). Q14: 10 (adds I Got It Bad and That Ain't Good). Q16: 11 (adds Scrapple from the Apple, Night in Tunisia). Q20: 8 (adds My Man). Q28: 5 (adds There Is No Greater Love, If You Could See Me Now; MB only). Q22: 6 (Who Can I Turn To is not ours).
8. Q10: JD puts four tracks on 1953-03-10, MB puts all on 1953-09-22. Q24: date conflict, JD 1986-11-24 vs MB 1986-06-06.
9. Q17: the Pablo release is 2002, not 1958. Q32: recorded 27-28 June 1961 per W.
