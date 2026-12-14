# Per-track concert metadata, batch R (R01-R05)

Prepared 2026-12-14. Spotify not called. Sources: **W** = Wikipedia raw wikitext, **JD** = jazzdisco.org session pages (Verve 1966 and Pablo 1973-76 pages; JD has no pages for Armstrong/RCA, Columbia/Mahalia or Mercury/Dinah), **MB** = MusicBrainz ws/2 JSON (crowd-edited; **[MB only]** = only MusicBrainz says so). Our-tune matching: normalised title against `.matching/live/titles.txt` (case, punctuation, leading "The" and parenthetical subtitles ignored).

---

### R01 Ella and Duke at the Cote D'Azur (Ella Fitzgerald and Duke Ellington)
- default: 1966-07-28 (the most common night on the 2-CD edition; tracks span 26-29 July) | Antibes Jazz Festival (Jazz a Juan), Juan-les-Pins, Antibes, France | JD (Verve 1966 page, per-session dates) + W (8-CD per-disc dates agree)
- differing tracks (2-CD / LP edition, JD dates; `track | date | venue | source`):
  - `Rose of the Rio Grande | 1966-07-26 | Juan-les-Pins | JD, W (8-CD disc 1)`
  - `Diminuendo in Blue / Blow by Blow | 1966-07-26 | Juan-les-Pins | JD`
  - `The Matador (El Viti) | 1966-07-27 | Juan-les-Pins | JD`
  - 1966-07-28 (default): Trombonio-Bustioso-Issimo, That Old Circus Train Turn-Around Blues, Jazz Samba (= Só Danço Samba on the CD list), Goin' Out of My Head, How Long Has This Been Going On, The More I See You, Lullaby of Birdland, Mack the Knife | JD
  - `Misty | 1966-07-29 | JD`; `It Don't Mean a Thing, All Too Soon, Just Squeeze Me (JD: "Squeeze Me") , Jive Jam, The Trip | 1966-07-29 | JD`
  - `Things Ain't What They Used to Be (2-CD bonus track) | UNCERTAIN, 26-29 Jul 1966 | not listed by JD; W's 8-CD list has takes on discs 1, 3, 4, 6 (26, 27, 28, 29 Jul)`
  - No STUDIO tracks. (Disc 8 of the 8-CD set is rehearsal takes and studio talk, but W dates them 27-28 Jul 1966 at the festival.)
  - 8-CD "Cote d'Azur Concerts" (Verve 1998): W dates by disc: disc 1 = 26 Jul; discs 2-3 = 27 Jul; discs 4-5 = 28 Jul; discs 6-7 = 29 Jul; disc 8 tracks 1-15 = 28 Jul, track 16 = 27 Jul. Same title can appear on several nights (e.g. Satin Doll 27, 28, 29 Jul).
  - CONFLICT: W infobox says "June 26-July 29, 1966" and the lead says "between June 26 and July 29"; W's own 8-CD section and JD say 26 July. Treat "June" as a typo; use July 26-29.
- our tunes (2-CD edition: 11, confirmed by W + JD): Mack the Knife, Lullaby of Birdland, Goin' Out of My Head, How Long Has This Been Going On, It Don't Mean a Thing, All Too Soon, Misty, Rose of the Rio Grande, The More I See You, Just Squeeze Me, Things Ain't What They Used to Be. Not ours (2-CD): That Old Circus Train Turn-Around Blues, Trombonio-Bustioso-Issimo, Diminuendo in Blue / Blow by Blow, Jive Jam, Só Danço Samba, The Matador, The Trip. 
  - 8-CD adds 20 more of ours (31 total, W only for the extra titles): Caravan, Passion Flower, Rockin' in Rhythm (Kinda Dukish), Main Stem, Black and Tan Fantasy, The Creole Love Call, The Mooche, Azure, Let's Do It (Let's Fall in Love), Satin Doll, Cottontail, Take the "A" Train, I Got It Bad, Chelsea Bridge, Sophisticated Lady, Prelude to a Kiss, Thou Swell, Something to Live For, Wives and Lovers, Sweet Georgia Brown. Not ours: Skin Deep, Wings and Things, Such Sweet Thunder, Star-Crossed Lovers, Madness in Great Ones, West Indian Pancake, La Plus Belle Africaine, Soul Call, Half the Fun, Jam with Sam, Moment of Truth, etc.
- note: Spotify likely has "Ella and Duke at the Cote D'Azur" (the 2-CD / 1967 double-LP, 21 tracks, Verve) and possibly "The Complete Ella and Duke at the Cote d'Azur" / "Cote d'Azur Concerts" (8 CD, 110 performances). MB lists the 2-CD under Duke Ellington as artist. The 2-CD is the album to add; the 8-CD is a different edition with repeated titles.
- verdict: ADD the 2-CD edition (11 tunes, per-track dates above). ADD-PARTIAL for the 8-CD (only if the catalog wants multiple performances per title; per-night dates by disc from W).

### R02 Montreux '75 (Ella Fitzgerald)
- default: 1975-07-17 | Montreux Jazz Festival, Montreux, Switzerland | W (infobox + personnel "Recorded July 17, 1975"), JD (Pablo 1973-76 page: "July 17, 1975"); agree
- differing tracks: none; all 9 live, one set (Tommy Flanagan / Keter Betts / Bobby Durham). JD also lists "The Man I Love" from the same night, but only on Pablo 2625-707 "The Montreux Collection" (a various-artists set), not on this album.
- our tunes (9 of 9, confirmed by W + JD + MB): Caravan, Satin Doll, Teach Me Tonight, Wave, It's All Right with Me, Let's Do It (Let's Fall in Love), How High the Moon, The Girl from Ipanema, 'Tain't Nobody's Bizness If I Do. Not ours: none.
- note: Spotify title is probably "Ella Fitzgerald at the Montreux Jazz Festival 1975" (OJC CD, Pablo 2310-751, MB group title) and/or "Montreux '75". The LP title per W is "Montreux '75"; JD lists Pablo 2310-751 as "Ella". Same 9 tracks. The MB 1993 CD has the same 9 titles. Other Ella Montreux albums (1969, 1977, 1979) are different concerts.
- verdict: ADD (9 tunes, all 1975-07-17).

### R03 Town Hall Concert (Louis Armstrong & His All Stars)
- default: 1947-05-17 | Town Hall, New York City (Fred Robbins' "One-Nite-Stand" concert) | W (Louis Armstrong discography: "recorded ... in Town Hall, New York City on May 17, 1947"), MB (release title "The Complete Town Hall Concert 17 May 1947") [JD has no page for this]
- differing tracks: none known. All 20 music tracks are one concert (Armstrong, Jack Teagarden, Bobby Hackett, Peanuts Hucko, Dick Cary, Bob Haggart, Sidney Catlett / George Wettling per MB annotation). No studio tracks on the 1992 / 2004 "Complete" releases. The original "Town Hall Concert Plus" extras were not verified (no source found for them; if that edition has "plus" tracks they may be studio and must be checked).
- our tunes (15; confirmed by MB track list of "The Complete Town Hall Concert", W for the date only): Dear Old Southland, Big Butter and Egg Man (catalog: "(from the West)"), Tiger Rag, Struttin' with Some Barbecue, Sweethearts on Parade, St. Louis Blues, Pennies from Heaven, On the Sunny Side of the Street, I Can't Give You Anything but Love, Ain't Misbehavin', Rockin' Chair, Muskrat Ramble, St. James Infirmary, Royal Garden Blues, Do You Know What It Means to Miss New Orleans. Probable alias, not counted: "Our Monday Date" (catalog has "My Monday Date"; same piece? unverified). Not ours: Cornet Chop Suey, Back o' Town Blues, Save It Pretty Mama, Jack-Armstrong Blues; spoken Introduction by Fred Robbins.
- note: Spotify likely has "The Complete Town Hall Concert" (21 tracks incl. the spoken intro, 1992 / 2004) and/or "Town Hall Concert Plus" and the 2017 "Louis Live: The Town Hall Concert 1947 New York Vol. 1/2" (MB). The original LP (RCA Victor HJ-14, 10-inch) was a shortened version. The "Complete" edition is the fullest. [MB only] for track lists.
- verdict: ADD (15 tunes, all 1947-05-17).

### R04 Newport 1958 (Mahalia Jackson)
- default: UNCERTAIN, 1958-07-05 or 1958-07-06 (Newport Jazz Festival ran 3-6 July) | Newport Jazz Festival, Newport, Rhode Island | W (Jazz on a Summer's Day: Mahalia was "the last performer Saturday night ... sang a one-hour program beginning at midnight, thus ushering in Sunday morning"; i.e. billed Saturday 5 Jul, sung from just after midnight, Sunday 6 Jul). No source gives an exact date for the album.
- differing tracks: none known; all live, one set. MB (1958 LP): 12 tracks; MB (1994 CD "Live at Newport 1958"): 15 tracks incl. "Introduction" and "When the Saints Go Marching In" [MB only] and "Keep Your Hand on the Plow", "Jesus Met the Woman at the Well".
- our tunes (1, [MB only] for the track list): When the Saints Go Marching In (1994 CD only; not on the 1958 LP). Not ours: An Evening Prayer, A City Called Heaven, I'm on My Way, It Don't Cost Very Much, Didn't It Rain, He's Got the Whole World in His Hands, I'm Goin' to Live the Life I Sing About in My Song, Keep Your Hand on the Plow, The Lord's Prayer, Walk Over God's Heaven, Joshua Fit the Battle of Jericho, Jesus Met the Woman at the Well, His Eye Is on the Sparrow, God Is Real (LP only).
- note: Spotify title is likely "Live at Newport 1958" (Columbia/Legacy 1994 CD) or "Newport 1958" (Columbia CL 1244 LP, 1958; MB date 1958-11-17). W's Mahalia discography lists only "Newport 1958" Columbia CL 1244 / CS 8071.
- verdict: ADD-PARTIAL / marginal (only When the Saints Go Marching In, on the 1994 CD edition, recorded UNCERTAIN 1958-07-05/06; use 1958-07 if a date is required). SKIP if one tune with an uncertain date is not worth a concert entry.

### R05 Newport '58 (Dinah Washington)  [the requested "Dinah Washington at Newport" is this album]
- default: 1958-07-06 | Newport Jazz Festival, Newport, Rhode Island | W (infobox and lead: "recorded on July 6, 1958, at the Newport Jazz Festival"). Consistent with W's Jazz on a Summer's Day / festival (3-6 July).
- differing tracks: none; all 6 LP tracks live, Dinah with Terry Gibbs, Urbie Green, Don Elliott, Max Roach, Wynton Kelly, Blue Mitchell, Melba Liston arrangements. Two outtakes on "The Complete Dinah Washington on Mercury, Vol. 5" (1991): "Send Me to the 'Lectric Chair" and "Me and My Gin" (W, same concert presumed; not ours).
- our tunes (3 of 6, confirmed by W + MB): Lover, Come Back to Me, Backwater Blues (catalog "Back Water Blues"), All of Me. Not ours: Crazy Love, Backstage Blues, Julie and Jake (the last two are instrumentals).
- note: Spotify title is almost certainly "Newport '58" (EmArcy MG-36141, 1958/59; MB: "Newport '58", 1959). No album titled "Dinah Washington at Newport" found on W or MB. Date source is W only (single source).
- verdict: ADD (3 tunes, all 1958-07-06).

---

# Batch R part 2 (R06-R12), prepared 2026-12-14. Same sources and conventions as above. Our-tune matching also tolerates a leading "A" (catalog "Night in Tunisia") and "I've" vs "I" (catalog "I Got It Bad"). Candidates checked and not chosen: Forest Flower (Charles Lloyd, 1966-09-18 Monterey + 1966-09-08 NYC studio-style tracks per W; only 1 of ours, East of the Sun); Dizzy Gillespie "Live at the 1965 Monterey Jazz Festival" (MB; 1 of ours, A Night in Tunisia); Dizzy "A Musical Safari - Live at the 1961 Monterey Jazz Festival" (MB; 1 of ours, Desafinado); no Coltrane or Witherspoon or Ellington Monterey album found on W category "Albums recorded at the Monterey Jazz Festival" or MB.

### R06 Mingus at Monterey (Charles Mingus)
- default: 1964-09-20 | Monterey Jazz Festival, Monterey, California | W (infobox "recorded September 20, 1964"; track list note "Recorded at the Monterey Jazz Festival in California on September 20, 1964") + JD (Mingus catalog JWS 001/002, "Monterey Jazz Festival, Monterey, CA, September 20, 1964"); agree
- differing tracks: none; all live, one set, double LP issued in sides/parts (A Train, Orange Was the Color..., Meditations on Integration each split into Part I / Part II). No STUDIO tracks.
- our tunes (6, confirmed by W + JD): Duke Ellington Medley pieces: I Got It Bad (and That Ain't Good) (listed as "I've Got It Bad"), In a Sentimental Mood, All Too Soon, Mood Indigo, Sophisticated Lady, Take the "A" Train (Parts I and II). Not ours: Orange Was the Color of Her Dress, Then Blue Silk; Meditations on Integration. Note: the 5 short Ellington items are medley segments (0:59 to 4:14), the A Train is 13:54 plus Part II.
- note: Spotify likely "Mingus at Monterey" (Jazz Workshop / Prestige / Fantasy issues; may be split as Vol. 1 / Vol. 2). Tracks may be titled "Duke Ellington Medley: ..." which needs alias handling.
- verdict: ADD (6 tunes, all 1964-09-20; medley segments are short).

### R07 Live at Monterey Jazz Festival '63 (Thelonious Monk Quartet)
- default: UNCERTAIN, 1963-09-21 or 1963-09-22 per track (see below) | Monterey Jazz Festival, Monterey, California | JD (Monk catalog: "Live At Monterey Jazz Festival 1963", Jazz Unlimited JUCD 2045/46, 1993) + W (Monk discography: "Live at Monterey Jazz Festival '63", Storyville 1994, recorded 1963-09-21, -22)
- differing tracks (JD per-session dates; `track | date | source`):
  - `I'm Getting Sentimental Over You, Well You Needn't, Light Blue, Criss Cross, Epistrophy | 1963-09-21 | JD`
  - `Evidence, I Mean You, Sweet and Lovely, Bright Mississippi | 1963-09-22 | JD`
  - No STUDIO tracks.
  - Track-order conflict: MB (1994 release "Vol. 1 . 2") has disc 1 = Sentimental, Well You Needn't, Evidence, I Mean You and disc 2 = Light Blue, Criss Cross, Epistrophy, Sweet and Lovely, Bright Mississippi, so MB's disc split does not follow JD's two nights; use JD dates. MB groups the 1994 release as "Live at Monterey Jazz Festival, 1963, Volume 1 . 2" and the 1996-97 CDs as "Volume 1" / "Volume 2" [MB only for those groupings].
- our tunes (6, confirmed by JD + MB; W date-only): I'm Getting Sentimental Over You, Well You Needn't, Epistrophy, Evidence, I Mean You, Sweet and Lovely. Not ours: Light Blue, Criss Cross, Bright Mississippi.
- note: Spotify likely "Live at Monterey Jazz Festival 1963" / "Live at Monterey Jazz Festival '63" (possibly "Volume 1" and "Volume 2" as separate albums) and a 2026 MB release "The 1963 Monterey Jazz Festival" (MB first-release 2026; contents not checked). Possible other 1963-09 set from Monterey on separate Spotify albums; not verified.
- verdict: ADD (6 tunes) with per-track dates 1963-09-21 / 1963-09-22 above; default UNCERTAIN only because the album spans two nights.

### R08 Live at the 1963 Monterey Jazz Festival (Miles Davis Quintet)
- default: 1963-09-20 | Monterey Jazz Festival, Monterey, California | W (album article infobox and lead: "recorded on September 20, 1963"); W only (JD Miles Davis page not fetched; MB not used for the date)
- differing tracks: none; one set (Davis, George Coleman, Herbie Hancock, Ron Carter, Tony Williams). Track 1 "Waiting for Miles" (0:41) is an announcement/intro. No STUDIO tracks.
- our tunes (4, W only): Autumn Leaves, So What, Stella by Starlight, Walkin'. Not ours: The Theme; Waiting for Miles (spoken intro).
- note: Spotify likely "Live at the 1963 Monterey Jazz Festival" (Monterey Jazz Festival Records, 2007; released 2007-07-31 per W). Recorded 1963, not 2007.
- verdict: ADD (4 tunes, all 1963-09-20; single source for date).

### R09 Live at the 1964 Monterey Jazz Festival (Thelonious Monk)
- default: 1964-09-20 | Monterey Jazz Festival, Monterey, California | W (Monk discography table: "Live at the 1964 Monterey Jazz Festival", Monterey Jazz Festival Records, 1964-09-20) [JD Monk catalog has no 1964 Monterey session; MB has no recording date]
- differing tracks: none known; 6 tracks, one set (Monk Quartet). No STUDIO tracks. Conflict note: W discography lists release year 2007, MB lists the first release as 2005-03 (US) and 2007 (Europe, barcode 0888072303126); irrelevant to the recording date.
- our tunes (4; titles from MB [MB only], date from W): Blue Monk, Evidence, Rhythm-a-ning, Straight No Chaser. Not ours: Bright Mississippi, Think of One.
- note: Spotify likely "Live at the 1964 Monterey Jazz Festival" (Monterey Jazz Festival Records / Thelonious Monk). Track list from MB only; the date from W's discography table only.
- verdict: ADD (4 tunes, all 1964-09-20; track list [MB only], date W only).

### R10 Live at Carnegie Hall: 40th Anniversary Concert (Benny Goodman)
- default: UNCERTAIN, 1978-01-17 as given in the request, not confirmed by any source I could read | Carnegie Hall, New York City | W (Benny Goodman discography lists only "1978 Benny Goodman Live at Carnegie Hall: 40th Anniversary Concert"; no day, no venue) ; MB has the release group with first-release 1986 (London/GB CD, 21 tracks, 2 discs) and no recording date or venue on the release or recordings [MB only for tracks]. JD has no Goodman page (404). The Wikipedia articles "The Famous 1938 Carnegie Hall Jazz Concert" and "Benny Goodman" do not mention the 1978 concert. Do not use 1986 (reissue date).
- differing tracks: none known. All 21 tracks appear to be one concert (MB titles, no studio flag), but no source states per-track dates/venues. Studio tracks: none identified (unverified).
- our tunes (17, [MB only] track list): Let's Dance, I've Found a New Baby, Send in the Clowns, Stardust (catalog "Star Dust"), Roll 'Em, King Porter Stomp, Yesterday, That's a Plenty, How High the Moon, Moonglow, Oh! Lady Be Good (catalog "Oh, Lady Be Good!"), Jersey Bounce, Seven Come Eleven, Someone to Watch Over Me, Please Don't Talk About Me When I'm Gone, Sing, Sing, Sing / Christopher Columbus (both ours, combined track), Goodbye. Not ours: Loch Lomond, I Love a Piano, Rocky Raccoon, Benny Goodman Medley (contents unknown).
- note: Spotify likely "Live at Carnegie Hall: 40th Anniversary Concert" (London / Decca 1986 CD, 2 discs) or "Benny Goodman Live at Carnegie Hall - 40th Anniversary Concert". The 1938 and 1939 Carnegie sets are different concerts (MB: "Live at the Carnegie Hall 6 October 1939", 1990).
- verdict: ADD-PARTIAL / hold on the date: tune list is solid (17 tunes), but the date 1978-01-17 comes only from the request. Use year 1978 (W) unless a second source for the day is found.

### R11 Dizzy Gillespie and his Legendary Big Band Live at Carnegie Hall 1947 (Dizzy Gillespie) [Arco "Dizzy Gillespie at Carnegie Hall 1947" big-band set]
- default: UNCERTAIN, 1947-09-29 only for the 5 tracks JD lists | Carnegie Hall, New York City | JD (Dizzy Gillespie catalog: Arco AL 8, "Dizzy Gillespie And His Orchestra", 1947 LP: big-band session "Carnegie Hall, NYC, September 29, 1947": Festival In Cuba, Panic In Puerto Rico, Bop Salad, A Serenade In Fifths, To Be Sure). The same LP also carries 1945-01-09 NYC studio tracks (Salt Peanuts as "Salted Peanuts", Be-Bop as "Dizzy's Fingers", I Can't Get Started, Good Bait per JD; these are STUDIO, not Carnegie).
- differing tracks: MB release "Dizzy Gillespie and his Legendary Big Band Live at Carnegie Hall 1947" (US, no date; 10 tracks) [MB only]: Cool Breeze, Relaxin' at Camarillo, One Bass Hit, Nearness, Salt Peanuts, Afro-Cuban Drum Suite (Cubana Be-Cubana Bop), Hot House, Toccata for Trumpet, Oo-Pa-Pa-Da, Things to Come. CONFLICT: none of these 10 titles is in JD's 5-track 1947-09-29 big-band list, and JD gives no other big-band Carnegie 1947 session; JD's Carnegie 1947-09-29 quintet session (Savoy SJL 1177, Diz 'n Bird: A Night In Tunisia Pts 1-2, Dizzy Atmosphere, Groovin' High Pts 1-2, Confirmation) is the separate Parker set. No per-track date or venue found for the MB titles; W has no article on this album (fetch of the Diz 'n Bird article returned an error).
- our tunes: JD set: 0 of 5. MB list [MB only, 3 certain]: Relaxin' at Camarillo, Salt Peanuts, Hot House; "Nearness" is probably "The Nearness of You" but unverified, not counted. Not ours: Cool Breeze, One Bass Hit, Afro-Cuban Drum Suite, Toccata for Trumpet, Oo-Pa-Pa-Da, Things to Come, Festival in Cuba, Panic in Puerto Rico, Bop Salad, A Serenade in Fifths, To Be Sure. (Catalog has "Night in Tunisia", "Groovin' High", "Dizzy Atmosphere", "Confirmation" but those are on the quintet Diz 'n Bird set, not this one.)
- note: Spotify title probably "Dizzy Gillespie and His Legendary Big Band: Live at Carnegie Hall 1947" or similar bootleg-type reissue. Wikipedia's lead article on the concert not found.
- verdict: SKIP (hold). The only claim of 3 tunes is [MB only] and conflicts with JD's track list for that night; date and per-track performance dates are not verifiable. Revisit only if a second source ties Salt Peanuts / Hot House / Relaxin' at Camarillo to 1947-09-29 Carnegie Hall.

### R12 Further Adventures of Jimmy and Wes (Jimmy Smith and Wes Montgomery)
- default: 1966-09-21 and 1966-09-28 (STUDIO) | Van Gelder Studio, Englewood Cliffs, New Jersey | W (infobox: type "studio", "recorded September 21 & 28, 1966", Van Gelder Studio; released 1968) + JD (Jimmy Smith / Wes Montgomery discography: Verve V6-8766, sessions "Van Gelder Studio, Englewood Cliffs, NJ, September 28, 1966": OGD, Call Me, Maybe September, Mellow Mood, King of the Road; September 21, 1966 is the Oliver Nelson Orchestra session); agree
- differing tracks: none live. ALL tracks STUDIO: King of the Road, Maybe September, O.G.D. (Road Song), Call Me, Milestones, Mellow Mood, plus 'Round Midnight (bonus track on the CD). (Note JD dates the five V6-8766 tracks above to 1966-09-28; JD per-track dates for Milestones and 'Round Midnight not extracted.) It is a leftover from the sessions that produced "Jimmy & Wes: The Dynamic Duo" (Verve 1966); W says both were recorded in 1966 and this one was held until 1968.
- our tunes (2, W): Milestones, 'Round Midnight (bonus track). Not ours: King of the Road, Maybe September, O.G.D., Call Me, Mellow Mood.
- note: Spotify likely "Further Adventures of Jimmy and Wes" (Verve; 1968 release, W; JD 1969). Release-year conflict W 1968 vs JD 1969 is irrelevant to recording date.
- verdict: SKIP (no live track; all studio, 1966-09-21/28 at Van Gelder Studio).
