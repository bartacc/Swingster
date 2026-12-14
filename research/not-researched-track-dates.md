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
