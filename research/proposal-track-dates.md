# Per-track concert metadata for the proposal albums (P01-P24)

Prepared 2026-12-13 for the jazz quiz catalog. Spotify was not called.

## Sources and conventions
- **JD** = jazzdisco.org discography pages, read in full for Davis, Evans, Brubeck, Coltrane, Rollins, Monk, Blakey, Adderley, Mingus and Montgomery. jazzdisco has **no pages** for Ella Fitzgerald, Ahmad Jamal, Louis Armstrong, Art Tatum, Vaughan, Garner, Ellington (Fargo) or Sinatra, so those albums rest on Wikipedia and/or MusicBrainz.
- **W** = Wikipedia raw wikitext. **MB** = MusicBrainz ws/2 JSON (crowd-edited). **[MB only]** means MusicBrainz is the only source for that fact.
- Track matching: normalised title match against `.matching/live/titles.txt`. Alternates counted as matches: Never No Lament = Don't Get Around Much Anymore; Our Love Is Here to Stay = Love Is Here to Stay; Cotton Tail = Cottontail; Stardust = Star Dust; 'Round About Midnight = 'Round Midnight; Porgy = I Loves You Porgy; Woody 'n You = Woody'n You; Night in Tunisia. NOT matches: Stars Fell on Alabama is ours but Coltrane's "Alabama" is not; Mingus "What Love" is not "What Is This Thing Called Love?".
- Differing-track line format: `track | YYYY-MM-DD or STUDIO or UNCERTAIN | venue | source`.
- Fetch budget: about 75 requests were used (many MusicBrainz 503s needed retries). Not done for lack of budget: Wikipedia articles for P07, P08, P21, P22 (jazzdisco covers them), and a second source for the Garner track list and the Sinatra day-level dates.

## Corrections to `research/live-concert-proposals.md` (summary)
1. **P19 Tatum**: the live tracks are from the "Just Jazz" concert at **Shrine Auditorium, Los Angeles, spring 1949**, not Carnegie Hall. Tea for Two, St. Louis Blues, Tiger Rag and Sophisticated Lady are the **1933 studio** tracks (exclude). Live tracks of ours are How High the Moon, Humoresque, Someone to Watch Over Me, Yesterdays, I Know That You Know, Willow Weep for Me and The Man I Love (7).
2. **P12 Jamal**: Squeeze Me is NOT on the album. The album has 8 tracks, 7 ours, including Moonlight in Vermont and There Is No Greater Love, which the proposal missed.
3. **P17 Armstrong**: it is the Boston Symphony Hall concert of 30 Nov 1947 only (not Town Hall, 17 May 1947). Rockin' Chair and Dear Old Southland are not on it. About 16 of our tunes are on it (list below).
4. **P08a/b Davis**: lists confirmed. Autumn Leaves (set one) is also ours but is unissued except in the 1963-64 Columbia box sets.
5. **P10 Plugged Nickel**: the complete 7-set edition has 17 of our tunes, not 7 (list below).
6. **P22 Montgomery**: the CD bonus tracks (Willow Weep for Me, Portrait of Jennie, Surrey, Oh You Crazy Moon, Misty, Impressions) are LIVE Half Note recordings from Jun, Aug and Sep 1965, not studio. The studio tracks (22 Sep 1965) are Unit 7, Four on Six and What's New, so What's New is STUDIO and excluded.
7. **P14 Monk Misterioso**: 'Round Midnight on the CD is from a different night (9 Jul 1958).
8. **P21 Coltrane Birdland**: Vilia, a 1996 CD bonus, is also studio (6 Mar 1963). It is not ours.
9. **P20 Coltrane Village Vanguard**: the complete set also has Impressions (3 nights). Ours: Softly, Greensleeves, Naima, Impressions.
10. **P09 Opera House**: 29 Sep and 7 Oct 1957 are correct per Wikipedia and MusicBrainz (two sources). I found no support for 19 Oct / 25 Oct (jazzdisco has no Ella page).
11. **P16 Jazz Goes to College**: no single date. Wikipedia and jazzdisco disagree (see block).
12. **P02 Fargo**: the 2000 60th Anniversary list on Wikipedia does not show You Took Advantage of Me (it is on the original 3-LP list).

---

### P01 Live in Japan (Sarah Vaughan)
- default: 1973-09-24 | Nakano Sun Plaza Hall, Tokyo | W
- differing tracks: none (all live, one concert)
- our tunes on the fullest edition (24, **confirmed from W track list**): A Foggy Day, Poor Butterfly, The Lamp Is Low, 'Round Midnight, Willow Weep for Me, There Will Never Be Another You, Misty, Wave, Like Someone in Love, My Funny Valentine, All of Me, Over the Rainbow, I Could Write a Book, The Nearness of You, I'll Remember April, Watch What Happens, Bye Bye Blackbird (17 on the 1973 LP). Complete CD adds: I Cried for You, Summertime, I Remember You, There Is No Greater Love, On a Clear Day, Tonight, Tenderly (7). Not ours: Where Do I Begin, Rainy Days and Mondays, The Blues.
- fullest on Spotify: the 27-track "complete" CD edition (1987), not the 18-track double LP.

### P02 At Fargo 1940 (Duke Ellington)
- default: 1940-11-07 | Crystal Ballroom, Fargo City Auditorium, Fargo ND | W
- differing tracks: none
- our tunes (W track lists): original 3-LP list: The Mooche, Mood Indigo, Harlem Air Shaft, Warm Valley, You Took Advantage of Me, Way Down Yonder in New Orleans, Five O'Clock Whistle, Rockin' in Rhythm, Sophisticated Lady, Cotton Tail, Honeysuckle Rose, Wham, Star Dust, Rose of the Rio Grande, St. Louis Blues, Never No Lament (16). The 60th Anniversary 2-CD list adds The Sheik of Araby, Chloe, Caravan (19 distinct overall) but does not list You Took Advantage of Me, so check that title on the actual edition. Proposal's 19 is confirmed as the union. Not ours: Ko-Ko, Stompy Jones, Bojangles, Ferryboat Serenade, others.
- fullest on Spotify: "The Duke at Fargo 1940: 60th Anniversary Edition" (2 CDs, about 45 tracks).

### P03 The Complete Concert by the Sea (Erroll Garner)
- default: 1955-09-19 | Sunset School (Sunset Center), Carmel-by-the-Sea CA | W
- differing tracks: none
- our tunes: proposal's 19 not re-read in full. Spot-checked in W: Teach Me Tonight, Night and Day, Bernie's Tune, Laura, Caravan are present, consistent with the proposal list. Treat the 19 as W-verified only for date/venue.
- fullest on Spotify: "The Complete Concert by the Sea" (Sony Legacy 2015, 3 CDs), not the 8-track LP.

### P04 Sinatra at the Sands
- default: UNCERTAIN, 1966-01 to 1966-02 (W gives only "January and February 1966"; no day) | Copa Room, Sands Hotel, Las Vegas | W
- differing tracks: none identified (all live from the same run); individual night per track not available.
- our tunes (13, **confirmed from W**): I've Got a Crush on You, I've Got You Under My Skin, The Shadow of Your Smile, Street of Dreams, One for My Baby, Fly Me to the Moon, One O'Clock Jump, You Make Me Feel So Young, All of Me, Don't Worry 'Bout Me, Makin' Whoopee, Where or When, Angel Eyes. Not ours: Come Fly with Me, The September of My Years, Luck Be a Lady, Get Me to the Church on Time, It Was a Very Good Year, My Kind of Town.
- note: One O'Clock Jump, All of Me, Makin' Whoopee are instrumentals by the Basie band. The 1998 remaster adds only Luck Be a Lady, which is not ours.

### P05 A Night at the Village Vanguard (Sonny Rollins)
- default: 1957-11-03 | Village Vanguard, NYC | JD (also W)
- differing tracks (afternoon vs evening, same date, per JD):
  - A Night in Tunisia (afternoon take) | 1957-11-03 | Village Vanguard, afternoon set (Bailey/La Roca) | JD
  - I've Got You Under My Skin | 1957-11-03 | Village Vanguard, afternoon set | JD
  - Old Devil Moon (tk.5) | 1957-11-03 | afternoon set | JD
  - all other tracks (Tunisia evening take, Softly, Four, Woody'n You, Old Devil Moon tk.10, What Is This Thing Called Love, I Can't Get Started, I'll Remember April, Get Happy, All the Things You Are) are the evening set (Ware/Jones).
- our tunes (11, **confirmed**): A Night in Tunisia, I've Got You Under My Skin, Softly As in a Morning Sunrise, Four, Woody'n You, Old Devil Moon, What Is This Thing Called Love?, I Can't Get Started, I'll Remember April, Get Happy, All the Things You Are. Not ours: Sonnymoon for Two, Striver's Row. The 1957 LP has 4 (Old Devil Moon, Softly, A Night in Tunisia, I Can't Get Started).
- fullest on Spotify: the two-volume Blue Note CD set (Vol. 1 CDP 7 46517, Vol. 2 CDP 7 46518) together carries all 11.

### P06 The Complete Ella in Berlin (Ella Fitzgerald)
- default: 1960-02-13 | Deutschlandhalle, Berlin | W (infobox). Note: W's prose says Jan 1960 for two bonus tracks, which conflicts with its infobox. Taking Feb 13.
- differing tracks:
  - Love for Sale | UNCERTAIN, 1956-08 (no day in W) | Hollywood Bowl, Los Angeles | W (was wrongly included on the 1993 CD; **exclude from Berlin**)
  - Just One of Those Things | UNCERTAIN, 1956-08 | Hollywood Bowl, Los Angeles | W (same; **exclude**)
  - That Old Black Magic, Our Love Is Here to Stay | 1960-02-13 (W prose says "January 1960") | Deutschlandhalle, Berlin | W, rediscovered radio reel
- our tunes on the fullest edition: 11 in total, 9 genuinely Berlin: Gone with the Wind, Misty, The Lady Is a Tramp, The Man I Love, Summertime, Mack the Knife, How High the Moon (7 on the LP), That Old Black Magic, Love Is Here to Stay. The other 2 are the 1956 tracks. Proposal confirmed. Not ours: Too Darn Hot, Lorelei.
- fullest on Spotify: "The Complete Ella in Berlin: Mack the Knife" (Verve 1993 or later).

### P07a Waltz for Debby (Bill Evans)
- default: 1961-06-25 | Village Vanguard, NYC | JD
- differing tracks: none (all 25 Jun 1961, different sets). Set detail: My Foolish Heart (aft. set 1); My Romance, Some Other Time (aft. set 2); Milestones (eve. set 2); Waltz for Debby and Detour Ahead (eve. set 3). CD bonus Porgy is eve. set 2.
- our tunes: My Foolish Heart, My Romance, Waltz for Debby, Detour Ahead, Milestones, I Loves You Porgy (CD bonus) = 6. **[M] now verified from JD.** Not ours: Some Other Time.
- fullest on Spotify: the OJCCD-210-2 (1992) or later expanded "Waltz for Debby" (adds Porgy and alternate takes); the 3-CD "Complete Village Vanguard Recordings, 1961" holds all of P07a+P07b.

### P07b Sunday at the Village Vanguard (Bill Evans)
- default: 1961-06-25 | Village Vanguard, NYC | JD
- differing tracks: none (all same day)
- our tunes: My Man's Gone Now, Solar, All of You = 3 (**confirmed**). Not ours: Gloria's Step, Alice in Wonderland, Jade Visions. The proposal's 9 total for P07 is therefore 3 + 6.
- fullest on Spotify: OJCCD-140-2 or Complete 3-CD set; the latter also adds extra takes of All of You, My Romance, etc.

### P08a My Funny Valentine (Miles Davis)
- default: 1964-02-12 | Philharmonic Hall, Lincoln Center, NYC | JD
- differing tracks: none. Set one: Stella by Starlight, All of You. Set two: All Blues, My Funny Valentine, I Thought About You.
- our tunes (5, **[M] now verified**): My Funny Valentine, All of You, Stella by Starlight, All Blues, I Thought About You.
- extra: Autumn Leaves (set one) is ours but unissued except in the 1963-64 Columbia box sets (Mosaic MQ10-226, Legacy C7K 90840).
- fullest on Spotify: the 2005 Legacy remaster has the same 5 tracks. "Seven Steps: The Complete Columbia Recordings 1963-1964" would add Autumn Leaves.
- Benefit-concert (voter registration) description is from the earlier proposal only; JD does not mention it.

### P08b Four & More (Miles Davis)
- default: 1964-02-12 | Philharmonic Hall, Lincoln Center, NYC | JD
- differing tracks: none. Set one: So What, Walkin'. Set two: Joshua, Four, Seven Steps to Heaven, There Is No Greater Love.
- our tunes (4, **[M] now verified**): So What, Walkin', Four, There Is No Greater Love. Not ours: Joshua, Seven Steps to Heaven, Go-Go.
- fullest on Spotify: the 2005 Legacy CD (7 tracks incl. Go-Go theme).

### P09 At the Opera House (Ella Fitzgerald)
- default: 1957-09-29 | Chicago Civic Opera House, Chicago | W + MB (two sources agree)
- differing tracks (Shrine versions are separate performances of the same titles):
  - It's All Right with Me | 1957-10-07 | Shrine Auditorium, Los Angeles | W + MB
  - Bewitched, Bothered and Bewildered | 1957-10-07 | Shrine Auditorium, Los Angeles | W + MB
  - These Foolish Things | 1957-10-07 | Shrine Auditorium, Los Angeles | W + MB
  - Ill Wind | 1957-10-07 | Shrine Auditorium, Los Angeles | W + MB
  - Goody Goody | 1957-10-07 | Shrine Auditorium, Los Angeles | W + MB
  - Moonlight in Vermont | 1957-10-07 | Shrine Auditorium, Los Angeles | W + MB
  - Stompin' at the Savoy | 1957-10-07 | Shrine Auditorium, Los Angeles | W + MB (with the JATP all-stars)
  - Oh, Lady Be Good! | 1957-10-07 | Shrine Auditorium, Los Angeles | W + MB (Shrine only; with the JATP all-stars)
  - How High the Moon | UNCERTAIN, 1959-08-09 per MB, Playboy Jazz Festival, Chicago | [MB only] | appears on one 2009 MB release of this title; a different concert, probably not an Opera House track. Verify before using.
- date question settled: W says Chicago 29 Sep 1957 (tracks 1-9) and Shrine 7 Oct 1957 (tracks 10-18). MB per-recording annotations say exactly the same ("live, 1957-09-29: Chicago Opera House"; "live, 1957-10-07: Shrine Auditorium"). The "19 Oct / 25 Oct 1957" suggestion has no support in anything I could reach. jazzdisco has no Ella Fitzgerald page, so it could not be checked there. Keep 29 Sep / 7 Oct.
- our tunes (9, **confirmed**): It's All Right with Me, Bewitched, These Foolish Things, Ill Wind, Goody Goody, Moonlight in Vermont, Them There Eyes (Chicago only), Stompin' at the Savoy, Oh, Lady Be Good! (Shrine only). Not ours: Don'cha Go 'Way Mad.
- fullest on Spotify: the 1990 18-track CD (Chicago set + Shrine set), not the 1958 LP (8 tracks).

### P10 Live at the Plugged Nickel (Miles Davis)
- default: 1965-12-22 | Plugged Nickel, Chicago | JD (also W)
- differing tracks (per-night, JD; most appear in several sets, so each is listed once per night):
  - Walkin' | 1965-12-22 (set 1) and 1965-12-23 (set 1) | Plugged Nickel, Chicago | JD
  - Stella by Starlight | 1965-12-22 (set 1); 1965-12-23 (set 1, set 4) | JD
  - If I Were a Bell | 1965-12-22 (set 1); 1965-12-23 (set 1) | JD
  - I Fall in Love Too Easily | 1965-12-22 (sets 1, 3); 1965-12-23 (sets 1, 3) | JD
  - My Funny Valentine | 1965-12-22 (set 2); 1965-12-23 (set 2) | JD
  - Four | 1965-12-22 (set 2) | JD
  - When I Fall in Love | 1965-12-22 (set 2); 1965-12-23 (set 3) | JD
  - 'Round Midnight ('Round About Midnight) | 1965-12-22 (set 2) | JD
  - Milestones | 1965-12-22 (set 2); 1965-12-23 (set 3) | JD
  - All of You | 1965-12-22 (set 3); 1965-12-23 (set 2) | JD
  - Oleo | 1965-12-22 (set 3) | JD
  - I Thought About You | 1965-12-22 (set 3) | JD
  - On Green Dolphin Street | 1965-12-23 (set 2) | JD
  - So What | 1965-12-23 (set 2) | JD
  - Autumn Leaves | 1965-12-23 (set 3) | JD
  - All Blues | 1965-12-23 (set 4) | JD
  - Yesterdays | 1965-12-23 (set 4) | JD
- our tunes on the fullest edition: **17**: Walkin', Stella by Starlight, If I Were a Bell, I Fall in Love Too Easily, My Funny Valentine, Four, When I Fall in Love, 'Round Midnight, Milestones, All of You, Oleo, I Thought About You, On Green Dolphin Street, So What, Autumn Leaves, All Blues, Yesterdays. Proposal's 7 (Walkin', On Green Dolphin Street, So What, 'Round Midnight, Stella, All Blues, Yesterdays) was a correct subset. Not ours: Agitation, No Blues, The Theme.
- fullest on Spotify: "The Complete Live at the Plugged Nickel 1965" (Legacy 1995, 8 CDs; 7 sets). The 2-LP "Live at the Plugged Nickel" (1982) and "Cookin' at the Plugged Nickel" (1987) are subsets.

### P11 A Night at Birdland (Art Blakey Quintet)
- default: 1954-02-21 | Birdland, NYC | JD
- differing tracks: none (same night, five sets). Set detail: Now's the Time (set 1); Confirmation, Once in a While (set 2); If I Had You (set 3); A Night in Tunisia (set 4); The Way You Look Tonight (set 5). The Way You Look Tonight is not on the original 1954/56 LPs, only on later releases.
- our tunes (6, **confirmed**): Once in a While, A Night in Tunisia, If I Had You, Now's the Time, Confirmation, The Way You Look Tonight. Also Lullaby of Birdland (finale, set 5) is ours but is listed with no release in JD. Not ours: Wee Dot, Split Kick, Quicksilver, Mayreh, Lou's Blues.
- fullest on Spotify: Blue Note "A Night at Birdland" Vol. 1 + Vol. 2 (CDP 7 46519/46520) or a combined edition.

### P12 At the Pershing: But Not for Me (Ahmad Jamal)
- default: 1958-01-16 | Pershing Lounge, Pershing Hotel, Chicago | W (W cites the album jacket)
- differing tracks: none (all live, same night)
- our tunes (7 of 8, **[M] now verified, with corrections**): But Not for Me, The Surrey with the Fringe on Top, Moonlight in Vermont, There Is No Greater Love (titled "No Greater Love"), Poinciana, Woody'n You, What's New?. Not ours: Music, Music, Music. **Squeeze Me is NOT on the album** (proposal error).
- note: the jacket says 43 tracks were recorded that night, so a later expanded edition could contain more (not checked).
- fullest on Spotify: the standard 8-track "At the Pershing: But Not for Me" (Argo/Chess); check for a longer reissue.

### P13 Thelonious Monk Quartet with John Coltrane at Carnegie Hall
- default: 1957-11-29 | Carnegie Hall, NYC | JD
- differing tracks: early show vs late show: Monk's Mood, Evidence, Epistrophy (complete) | 1957-11-29 early show; Sweet and Lovely, Blue Monk, Epistrophy (incomplete) | 1957-11-29 late show | JD
- our tunes (5 distinct, **confirmed**): Monk's Mood, Evidence, Epistrophy, Sweet and Lovely, Blue Monk. Not ours: Crepuscule with Nellie, Nutty, Bye-Ya.
- fullest on Spotify: Blue Note 2005 release.

### P14 Misterioso (Thelonious Monk)
- default: 1958-08-07 | Five Spot Cafe, NYC | JD (W infobox agrees)
- differing tracks:
  - 'Round Midnight | 1958-07-09 | Five Spot Cafe, NYC | JD (on the CD reissue; a different night, with a bonus placement)
  - all others are 1958-08-07: Nutty, Blues Five Spot, Let's Cool One, In Walked Bud, Just a Gigolo, Misterioso (LP), plus CD bonus Evidence and Bye-Ya/Epistrophy medley (2012 OJC).
- our tunes: In Walked Bud, Just a Gigolo, Misterioso, Evidence (CD bonus), 'Round Midnight (CD bonus, 9 Jul), Epistrophy (theme in the medley, 2012). Total 5-6, as in the proposal. Not ours: Nutty, Blues Five Spot, Let's Cool One.
- fullest on Spotify: OJC Remasters 2012 (adds the Bye-Ya/Epistrophy medley).

### P15 Jazz at Oberlin (Dave Brubeck Quartet)
- default: 1953-03-02 | Finney Chapel, Oberlin College, Oberlin OH | JD
- differing tracks: none
- our tunes (5 of 5, **confirmed**): The Way You Look Tonight, How High the Moon, These Foolish Things, Perdido, Stardust.
- fullest on Spotify: OJCCD-046-2 / OJC Remasters 2010.

### P16 Jazz Goes to College (Dave Brubeck Quartet)
- default: UNCERTAIN, 1954 (no single date; three campuses) | University of Michigan, Ann Arbor MI | W, JD
- differing tracks (all 5 of ours are from Michigan per W; dates conflict between W and JD):
  - Take the "A" Train | 1954-03-26 | University of Michigan, Ann Arbor | W (track note); JD says only "May 1954"
  - The Song Is You | UNCERTAIN, 1954 (W: date unknown; same Michigan concert as A Train is probable, i.e. 1954-03-26, but not stated) | University of Michigan | W (venue), JD
  - Don't Worry 'Bout Me | UNCERTAIN, 1954 (same) | University of Michigan | W, JD
  - I Want to Be Happy | UNCERTAIN, 1954 (same) | University of Michigan | W, JD
  - Out of Nowhere | UNCERTAIN, 1954 (JD: "May 1954") | University of Cincinnati | W, JD
  - (not ours: Balcony Rock, Michigan; Le Souk, Oberlin College, W says 1954-04-14, JD says May 1954)
- conflict flag: JD gives "May 1954" for Michigan, Cincinnati and Oberlin, while W's notes give 26 Mar 1954 (A Train) and 14 Apr 1954 (Le Souk). The W dates are more specific and fit the known tour spring dates; use them where given, but mark the rest UNCERTAIN.
- our tunes (5, **confirmed**): Out of Nowhere, Take the "A" Train, The Song Is You, Don't Worry 'Bout Me, I Want to Be Happy.
- fullest on Spotify: the 7-track original (Columbia 1954; Sony 2000 reissue has the same 7).

### P17 Satchmo at Symphony Hall (Louis Armstrong)
- default: 1947-11-30 | Symphony Hall, Boston MA | MB (all track annotations) [MB only]
- differing tracks:
  - How High the Moon | UNCERTAIN, MB tags it "1965-03-22, Friedrichstadtpalast, Berlin" on the 1973 US 2-LP issue | [MB only] | probably a substituted track; **exclude**
- our tunes **[M] corrected, [MB only]**. On the 2021 Japanese SHM-CD "65th Anniversary: The Complete Performances" (2 CDs, 25 tracks): Muskrat Ramble, (What Did I Do to Be So) Black and Blue, Royal Garden Blues, Lover, Stars Fell on Alabama, I Cried for You, Since I Fell for You, Tea for Two, Body and Soul, On the Sunny Side of the Street, Baby Won't You Please Come Home, St. James Infirmary, C Jam Blues, When It's Sleepy Time Down South, I Gotta Right to Sing the Blues (closing theme). Also King Porter Stomp on the original 1951 LP. Total about 16 distinct. Not ours: Mahogany Hall Stomp, Steak Face, High Society, That's My Desire, Back o' Town Blues, Velma's Blues, Boff Boff. **Rockin' Chair and Dear Old Southland, which the proposal listed, are not on this album.**
- Town Hall, 17 May 1947 is a separate concert, not on this album.
- fullest on Spotify: the 2021 "65th Anniversary: The Complete Performances" 2-CD edition (if present), otherwise the 2007 digital 15-track release. A "Vol. 2" (1954) exists on MB but was not checked.

### P18 From Spirituals to Swing
- default: UNCERTAIN, two concerts: 1938-12-23 and 1939-12-24 | Carnegie Hall, NYC | W
- per-track:
  - Honeysuckle Rose | 1939-12-24 | Carnegie Hall, NYC | MB (Benny Goodman Sextet, on a compilation; [MB only])
  - Memories of You | 1939-12-24 | Carnegie Hall, NYC | MB (Goodman Sextet) [MB only]
  - Stompin' at the Savoy | 1939-12-24 | Carnegie Hall, NYC | MB (Goodman Sextet) [MB only]
  - I Got Rhythm (Goodman Sextet) | 1939-12-24 | Carnegie Hall | MB (on a 1987 release; the date is inferred from the Goodman Sextet, W says Goodman played only in 1939)
  - One O'Clock Jump (Count Basie Orchestra) | UNCERTAIN (likely 1938-12-23; Basie's orchestra played both nights) | Carnegie Hall | MB track present, no date
  - Swingin' the Blues, Every Tub, If I Could Be with You (Basie Orchestra) | UNCERTAIN (likely 1938) | Carnegie Hall | MB track present, no date
  - I Ain't Got Nobody (Basie, piano trio) | UNCERTAIN | Carnegie Hall | MB track present, no date
  - Oh, Lady Be Good (Kansas City Five/Six, with Lester Young) | UNCERTAIN (W lists the Kansas City Six on both nights) | Carnegie Hall | MB
  - Way Down Yonder in New Orleans (Kansas City Six) | UNCERTAIN (if the guitarist is Charlie Christian it is 1939) | Carnegie Hall | MB
  - I Never Knew (Kansas City Five) | UNCERTAIN | Carnegie Hall | MB
  - I Wish I Could Shimmy Like My Sister Kate, Weary Blues (New Orleans Feetwarmers) | UNCERTAIN (W's roster omits the Feetwarmers; believed 1938 [M]) | Carnegie Hall | MB
  - Sometimes I Feel Like a Motherless Child (Golden Gate Quartet) | UNCERTAIN, may not be from the concert | Carnegie Hall? | MB (1992 compilation)
- performers by night (W roster): **1938-12-23**: Count Basie Orchestra, Hot Lips Page, Meade Lux Lewis, Albert Ammons, Pete Johnson, Joe Turner, Sister Rosetta Tharpe, Mitchell's Christian Singers, Big Bill Broonzy, Sonny Terry, James P. Johnson, Jimmy Rushing, Kansas City Six, Golden Gate Quartet. **1939-12-24**: Benny Goodman Sextet (with Charlie Christian, Lionel Hampton, Fletcher Henderson), James P. Johnson, Ida Cox, Broonzy, Sonny Terry with Bull City Red, Kansas City Six (with Christian), Helen Humes with Basie orchestra.
- our tunes **[M] not fully verified**: seen on MB track lists: One O'Clock Jump, I Ain't Got Nobody, Oh Lady Be Good, Way Down Yonder in New Orleans, I Got Rhythm, Honeysuckle Rose, Memories of You, Stompin' at the Savoy, Swinging the Blues, Every Tub, If I Could Be with You, I Never Knew, Sister Kate, Weary Blues (about 14). The proposal's Rose Room and Flying Home were **not** seen and are unverified. Treat per-track dates as unreliable except the Goodman Sextet.
- note: the recordings were acetate sound checks, transferred to tape in 1953 and issued in 1959 (W). Fullest: the 1999 Vanguard 3-CD box.

### P19 Piano Starts Here (Art Tatum)
- default: UNCERTAIN, 1949 (MB says "spring 1949") | Shrine Auditorium, Los Angeles ("Just Jazz" concert) | MB [MB only]. **Proposal's "Carnegie Hall" is wrong.**
- differing tracks (studio, **exclude**):
  - Tea for Two | STUDIO (1933; MB shows only matrix and a 1968 first-issue date, the 1933 year is from the brief) | New York studio | MB
  - St. Louis Blues | STUDIO (1933) | MB
  - Tiger Rag | STUDIO (1933; matrix B.13164-A) | MB
  - Sophisticated Lady | STUDIO (1933) | MB
- live tracks (all 1949 Shrine, MB): How High the Moon, Humoresque, Someone to Watch Over Me, Yesterdays, I Know That You Know, Willow Weep for Me, Tatum Pole Boogie, The Kerry Dance, The Man I Love.
- our live tunes (7, **[M] corrected, [MB only]**): How High the Moon, Humoresque, Someone to Watch Over Me, Yesterdays, I Know That You Know, Willow Weep for Me, The Man I Love. Not ours: Tatum Pole Boogie, The Kerry Dance. The proposal's Tea for Two, Tiger Rag and St. Louis Blues are STUDIO, and so is Sophisticated Lady.
- fullest on Spotify: the 13-track CD (1995 or 2006 Japan edition); all releases have the same 13.

### P20 Live! at the Village Vanguard (John Coltrane)
- default: 1961-11-02 | Village Vanguard, NYC | JD
- differing tracks: Spiritual (not ours) 1961-11-03.
  - Softly, as in a Morning Sunrise | 1961-11-02 | Village Vanguard | JD
  - Greensleeves | 1961-11-02 and 1961-11-03 (take two, Complete set) | Village Vanguard | JD
  - Naima | 1961-11-01 and 1961-11-03 (Complete set) | Village Vanguard | JD
  - Impressions | 1961-11-01 (take one), 1961-11-02 (take two), 1961-11-03 | Village Vanguard | JD
- our tunes: Softly, Greensleeves, Naima, Impressions (4 on "The Complete 1961 Village Vanguard Recordings", 1997). The 1962 LP has only Softly. Not ours: Chasin' the Trane, India, Spiritual, Miles' Mode.
- fullest on Spotify: "The Complete 1961 Village Vanguard Recordings" (4 CDs); the "Master Takes" (1998) has a single disc with Softly and Impressions.

### P21 Live at Birdland (John Coltrane)
- default: 1963-10-08 | Birdland, NYC | JD
- differing tracks:
  - Alabama | STUDIO (1963-11-18, afternoon) | Van Gelder Studio, Englewood Cliffs NJ | JD (exclude; not ours in any case)
  - Your Lady | STUDIO (1963-11-18) | Van Gelder Studio | JD (exclude; not ours)
  - Vilia | STUDIO (1963-03-06) | Van Gelder Studio | JD (1996 CD bonus; not ours)
- our tunes (2 live, **confirmed**): Afro Blue, I Want to Talk About You (both 1963-10-08). Not ours: The Promise, Alabama (not "Stars Fell on Alabama"), Your Lady, Vilia.
- fullest on Spotify: the 1996 Impulse CD (IMPD-198) incl. Vilia; same ours.

### P22 Smokin' at the Half Note (Wynton Kelly Trio / Wes Montgomery)
- default: 1965-06-24 | Half Note, NYC | JD
- differing tracks:
  - What's New | STUDIO (1965-09-22) | Van Gelder Studio, Englewood Cliffs NJ | JD (**exclude**)
  - Unit 7, Four on Six | STUDIO (1965-09-22) | Van Gelder Studio | JD (not ours / not ours)
  - If You Could See Me Now | 1965-06-24 | Half Note, NYC | JD (live)
  - Surrey with the Fringe on Top, Portrait of Jennie, Willow Weep for Me | 1965-06-25 | Half Note, NYC | JD (live; Willow and Jennie also exist as 1968 orchestral overdub versions, 8 Oct 1968 overdubs)
  - Oh You Crazy Moon | 1965-08-13 | Half Note, NYC | JD (live)
  - Misty, Impressions | 1965-09-17 | Half Note, NYC | JD (live)
- our tunes: live only: If You Could See Me Now (original LP); CD bonus tracks (if present on the edition): The Surrey with the Fringe on Top, Willow Weep for Me, Portrait of Jennie, Oh You Crazy Moon, Misty, Impressions. Total up to 7. What's New is STUDIO. Not ours: No Blues, Unit 7, Four on Six.
- fullest on Spotify: the Verve 2005 CD with the bonus tracks; verify that the bonus versions are not the 1968 orchestral overdubs (same recording dates, different arrangement).

### P23 The Cannonball Adderley Quintet in San Francisco
- default: UNCERTAIN, 1959-10-18 or 1959-10-20 (JD gives "October 18 and 20, 1959", no per-track split) | The Jazz Workshop, San Francisco | JD
- differing tracks: none can be separated; Bohemia After Dark and Straight, No Chaser are both UNCERTAIN between the two nights.
- our tunes (2, **confirmed**): Bohemia After Dark, Straight, No Chaser (CD bonus). Not ours: This Here, Spontaneous Combustion, Hi-Fly, You Got It!.
- fullest on Spotify: OJCCD-035-2 (1989) incl. Straight, No Chaser.

### P24 Mingus at Antibes
- default: 1960-07-13 | Antibes Jazz Festival (Jazz a Juan), Juan-les-Pins, France | JD (W agrees)
- differing tracks: none
- our tunes (1, **confirmed**): I'll Remember April (track 6, Bud Powell on piano). Not ours: Cry for Freedom, Better Git Hit in Your Soul, Wednesday Night Prayer Meeting, Ummh!, What Love.
- fullest on Spotify: Atlantic 1976/1980 2-LP album or its CD (6 tracks).

---

## Left uncertain
- P04 exact night(s): only "January and February 1966".
- P16 dates: W and JD conflict; only A Train (26 Mar 1954) and Le Souk (14 Apr 1954) are dated, and only by W.
- P18 per-track nights, except the Goodman Sextet.
- P19 day of the Shrine concert (MB: spring 1949) and exact 1933 studio date.
- P17 and P19 rest on MusicBrainz alone; P17 "How High the Moon" tagged Berlin 1965 on one issue.
- P23 split between 18 and 20 Oct 1959.
- P09: no evidence for 19/25 Oct 1957; 29 Sep / 7 Oct is supported by two sources.
- P03 track list only spot-checked against Wikipedia.
