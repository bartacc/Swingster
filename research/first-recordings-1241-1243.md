# Research notes: first recordings and recording dates (#1241–#1243, swing-dance extras)

Data file: [`src/data/songs-1241-1243.ts`](../src/data/songs-1241-1243.ts). Written December 2026.

**Status:** Spotify matching pending. Query lines are in `.matching/extras/1241-1243/queries.txt` (one per dated candidate below, keys `<rank>-<nn>` in table order, counting every row).

## Method

- Web research only; no Spotify calls and no `tracks:*` scripts. Sources read: Wikipedia (Shake That Thing, Banu Gibson), originals.be (Truckin'), the Honking Duck Henry Allen discography, jazzdisco.org and the Blue Note history blog (Art Hodes' Blue Five session), the Barry Popik page on "Big Apple" (1937), and the MusicBrainz API. Search-result snippets were used for DAHR, 45worlds, SecondHandSongs, MusicFactsDB and a few catalogue pages.
- "released YYYY" rows have no session date and come from a release listing. Snippet-only and crowd-edited dates are flagged. A month-only date means the source gives no day.
- Sites that refused or failed: DAHR matrix and object pages (HTTP 405; every DAHR date below is from a search snippet, the permitted fallback), SecondHandSongs (403, snippets only). Nothing on fetched pages asked for any action. MusicBrainz is crowd-edited; where it is the sole source for a row's date, identity or length, the row says so.
- Lengths are given only where a source states them. Where the only source is MusicBrainz (crowd-edited, and often several entries for one recording that differ by a few seconds) the length is marked "MB" and rounded; otherwise blank.
- Left out for lack of a verified date or identification: see each tune's "Left out" line.
- None of the three tunes was in `src/data` as a song. Searched: Truckin', Truckin, The Big Apple, Big Apple, Shake That Thing, and alternates (Georgia Grind, Salty Dog, Everybody's Truckin', A Big Apple Calls). The only hits were unrelated: Hot Tuna's "Keep On Truckin'" in a fact on #641–#660, Big Apple Studios in a note on #701–#720, and a "The Big Apple" side of a Teddy Wilson record in a note on #1050–#1057 (that one is the rival Lee David and John Redmond song, not this one).
- Ambiguities: (1241) the proposed Fats Waller (2 August 1935) and Duke Ellington (19 August 1935) are not first. Henry Allen and His Orchestra, 19 July 1935 (Vocalion 2998), is the earliest found; the Little Ramblers (31 July) and the Mills Blue Rhythm Band (1 August) also precede Waller. SecondHandSongs (search snippet) also names Henry Allen as the first; the matrix number 17848 and the 19 July date for the "Truckin'" side rest on Honking Duck, with DAHR snippets confirming 19 July for the other side of the record. (1242) the proposed Tommy Dorsey is first found (13 August 1937, DAHR snippet), but not documented as first. Clyde Lucas (19 August) and Frank Froeba (19 August) are later and Bob Crosby has no "The Big Apple" (his Decca side of 16 November 1937 is "A Big Apple Calls (When My Dreamboat Comes Home)", a different song). Two other 1937 "Big Apple" records are different songs: Hod Williams, Victor BS-011829, 3 August 1937 (DAHR snippet, credited to Wally Harwood and Hod Williams; it is earlier than Dorsey but not this tune) and Teddy Wilson, Brunswick 7954, 29 August 1937 (45worlds snippet, credited to David and Redmond). Les Brown's date is approximate and the record is a radio transcription. (1243) Papa Charlie Jackson is first found (May 1925, Paramount 12281); no session day was found. Wikipedia calls his "Salty Dog Blues" (September 1924) similar in structure; no source compares the melodies, so it is not counted as an earlier record of the tune. Ethel Waters's date is 23 December 1925 (DAHR snippet), not 1926; SecondHandSongs, a fan wiki and others give 1926 (release).

## Per-song findings

### 1241. Truckin': `earliest-known`
- Composers: Rube Bloom (music) and Ted Koehler (lyrics).
- First recording: **Henry Allen and His Orchestra**, 1935-07-19, Vocalion 2998 (Honking Duck; matrix 17848-1). The next are the Little Ramblers (1935-07-31), the Mills Blue Rhythm Band (1935-08-01), Fats Waller and His Rhythm (1935-08-02) and Duke Ellington (1935-08-19).
- Dated candidates: 7 (fewer than 8: only verifiable versions are listed)

### 1242. The Big Apple: `earliest-known`
- Composers: Bob Emmerich (music) and Buddy Bernier (lyrics). The Bluebird label spells it "Emmerick".
- First recording: **Tommy Dorsey and His Clambake Seven** with Edythe Wright, 1937-08-13 (DAHR snippet, Victor matrix BS-011719, take 2), Victor 25652.
- Dated candidates: 5 (fewer than 8: only verifiable versions are listed)

### 1243. Shake That Thing: `earliest-known`
- Composer: Papa Charlie Jackson (DAHR credits J. Mayo Williams as lyricist on the covers).
- First recording: **Papa Charlie Jackson**, 1925-05, Paramount 12281, released 1925-07-11 (Wikipedia).
- Dated candidates: 8

## Pending Spotify match

Only values read in a source are filled; blank = not found. DAHR dates are from search snippets (pages refused fetching).

### 1241. Truckin'

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Henry Allen and His Orchestra (**first**) | Henry Allen trumpet and vocal; arranged by Horace Henderson (Discogs listing, search snippet) | 1935-07-19 | Honking Duck https://www.honkingduck.com/discography/artist/henry_allen_his_orch (matrix 17848-1); DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000655296 (search snippet; other side, "Dinah Lou", ARC matrix 17845, same date); originals.be https://www.originals.be/en/originals/19358 (year only) | Vocalion 2998 (78), released August 1935 per 45worlds https://mail.45worlds.com/78rpm/record/2998 (search snippet) |  | 2:45 MB | Swing |
| The Little Ramblers | Fred McElmurry vocal | 1935-07-31 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200020708 (search snippet; Victor matrix BS-92794, New York) | Bluebird B-6045 (78) |  | 3:05 MB | Dance band |
| Mills Blue Rhythm Band | Under the direction of Lucky Millinder (MusicBrainz) | 1935-08-01 | 45worlds https://mail.45worlds.com/78rpm/record/3078d (search snippet; Columbia matrix CO-17925-1, New York); MusicFactsDB https://musicfactsdb.com/Recording/Index/11518942 (search snippet) gives the same | Columbia 3078-D (78), coupled with "Cotton", August 1935 |  | 2:45 MB | Swing band |
| Fats Waller and His Rhythm | | 1935-08-02 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200020805 (search snippet; Victor matrix BS-92915) | Victor 25116 (78), coupled with "The Girl I Left Behind Me" |  | 3:20 MB | Swing |
| Duke Ellington and His Famous Orchestra | Ivie Anderson vocal | 1935-08-19 | DAHR (search snippet via a library catalogue entry, https://fittcollection.macewan.ca/node/22282; Brunswick matrix B17975-1, New York); MusicBrainz also gives 1935-08-19 (crowd-edited) | Brunswick (78), coupled with "Accent on Youth"; the issue number was not read for the US pressing (DAHR lists a Brunswick 5012 object) |  | 2:58 MB | Swing band |
| Johnnie Davis | Frank Froeba piano, Stinky Davis trombone (45worlds) | 1935-09-27 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000288120 (search snippet; Decca matrix 60007, take C); 45worlds https://mail.45worlds.com/78rpm/record/nc965623us (search snippet) gives the same date | Decca 573 (78) |  |  | Swing vocal |
| Adelaide Hall | | 1936-01 | MusicBrainz https://musicbrainz.org/release/41e87c86-4317-4905-b701-a22cb84c180d (crowd-edited, sole source; matrix P-77613; no day) | Ultraphone AP 1574 (78, France), 1936, coupled with "I'm in the Mood for Love" per the same listing |  |  | Vocal jazz |

Dated candidates: 7 (fewer than 8)

Left out: Benny Goodman (a 1935 to 1936 radio broadcast only), Fats Waller's broadcast of 2 February 1936 (not a retail record; no studio remake found), Henry Allen on Chronological Classics (reissue), later "Truckin'" versions by Banu Gibson (You Don't Know My Mind, year 1990 per Wikipedia and 1993 per MusicBrainz; the track was named only in a review snippet), Paris Washboard (Truckin', Stomp Off, 1995; the track was not tied to this song) and the Cliff Bruner, Peetie Wheatstraw, Al Miller and other "Truckin'" titles (different songs).

### 1242. The Big Apple

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Tommy Dorsey and His Clambake Seven (**first**) | Edythe Wright vocal | 1937-08-13 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200028406 (search snippet; Victor matrix BS-011719, take 2, New York); MusicBrainz also gives 1937-08-13 (crowd-edited) | Victor 25652 (78), released 1937-08-25 (DAHR snippet) |  | 2:43 MB | Swing band |
| Clyde Lucas and His California Dons | Vocal chorus | 1937-08-19 | DAHR (search snippet, Vocalion 3782 listing https://adp.library.ucsb.edu/index.php/objects/refer/517077; master M599, take 2); MusicBrainz also gives 1937-08-19 (crowd-edited) | Vocalion 3782 (78), coupled with "Song of the Samovar" |  |  | Dance band |
| Frank Froeba and His Orchestra | Al Rinker Trio vocal | 1937-08-19 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000290660 (search snippet; Decca matrix 62547, New York) | Decca 1401 (78) |  |  | Swing band |
| Ozzie Nelson and His Orchestra | | 1937-09-02 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200029001 (search snippet; Victor matrix BS-013324, take 1) | Bluebird B-7159 (78), coupled with "You Can't Stop Me from Dreaming" |  |  | Dance band |
| Les Brown and the Duke Blue Devils | Jack Wilmot vocal | 1937-08 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/200029026 (search snippet; Victor matrix MS-013397, "approximately early August 1937", from Ken Crawford Jr.'s Rhythm Makers discography; month only) | Thesaurus 443 (16-inch radio transcription); no retail issue found; on a 1991 Les Brown and the Duke Blue Devils album per MusicBrainz | Les Brown & The Duke Blue Devils | 2:30 MB | Swing band |

Dated candidates: 5 (fewer than 8)

Left out: Hod Williams (Victor BS-011829, 3 August 1937) and Teddy Wilson (Brunswick 7954, 29 August 1937), because they are different songs (see Method); Bob Crosby ("A Big Apple Calls", Decca DLA 1095, 16 November 1937); Clyde Lucas's and Dorsey's later reissues; Dick McDonough and His Orchestra (a MusicBrainz entry with no date or issue); Rowlands Orkester, Gunhild Carling (2014 or 2015, credited to Hans Carling) and other later "Big Apple" tracks (different songs or not tied to this one). No swing-revival version with a sourced date was found.

### 1243. Shake That Thing

| Performer | Key personnel | Session date | Date source | Original release | Likely Spotify album | Expected length | Style |
|---|---|---|---|---|---|---|---|
| Papa Charlie Jackson (**first**) | | 1925-05 | Wikipedia https://en.wikipedia.org/wiki/Shake_That_Thing (May 1925; no day) | Paramount 12281 (78), released 1925-07-11, coupled with "The Faking Blues" |  | 3:00 MB | Hokum blues |
| The Jim Dandies | | 1925-10-24 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000030952 (search snippet; Columbia matrix 141188, New York) | Harmony 55-H (78) | | 3:18 MB | Dance band |
| Clarence Williams' Blue Five | Eva Taylor vocal | 1925-12-15 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000206001 (search snippet; OKeh matrix 73837, New York) | OKeh 8267 (78), coupled with "Get It Fixed" |  | 2:59 MB | Early jazz |
| Ethel Waters | Pearl Wright piano | 1925-12-23 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000031193 (search snippet; Columbia matrix W141429, New York) | Columbia 14116-D (78), coupled with "No Man's Mamma" |  | 3:20 MB | Vocal blues |
| Viola McCoy | | 1926-01-06 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000220661 (search snippet; Brunswick matrices E2046-E2048, New York); 45worlds https://mail.45worlds.com/78rpm/record/15245 (search snippet) gives the same date | Vocalion 15245 (78) |  | 2:57 MB | Vocal blues |
| Abe Lyman's California Orchestra | | 1926-02-01 | DAHR https://adp.library.ucsb.edu/index.php/matrix/refer/2000234944 (search snippet; Brunswick matrices E17824-E17827, Chicago; E17827 is the issued master, and DAHR notes two different takes were issued on 3069) | Brunswick 3069 (78) |  | 2:56 (a Spanish archive record, search snippet) | Dance band |
| Jimmy O'Bryant's Famous Original Washboard Band | | released 1926 | Wikipedia https://en.wikipedia.org/wiki/Shake_That_Thing (year only; session date not found, recorded in Chicago between November 1924 and January 1926 per a reissue review snippet) | Paramount 12346 (78), 1926 |  |  | Washboard band |
| Art Hodes' Blue Five | Max Kaminsky trumpet, Mezz Mezzrow clarinet, Art Hodes piano, Pops Foster bass, Danny Alvin drums | 1944-12-11 | jazzdisco.org https://www.jazzdisco.org/blue-note-records/discography-1939-1944 (master BN202-1, WOR Studios, New York); Blue Note history blog https://bluenotehistory.blogspot.com/2023/02/1944-december-11.html gives the same | Blue Note 45 (78), coupled with "Apex Blues" | The Complete Art Hodes Blue Note Sessions | 4:02 MB | Trad jazz revival |

Dated candidates: 8

Left out: Busse's Buzzards (Victor matrix BVE-34180; the DAHR snippet did not show the date, only that the adjacent matrix is 28 December 1925), Billy Wirges and His Orchestra (Perfect 14533), Viola Bartlette (Paramount 12345), Original Indiana Five (a 1926 Victor trial), Bob Deikman (Gennett 12492), Wingy Manone (Gennett 16950), Ralph Willis (Signature SRC 820) and the Mississippi Sheiks ("New Shake That Thing") (dates not read); Louis Armstrong's "Georgia Grind" (different title); Kid Ory (Good Time Jazz, 1954 or 1955, sources disagree); the Salty Dogs (GHB, 2007 per AllMusic; MusicBrainz says 2005) and the Preservation Hall Jazz Band (2004; the album is titled Shake That Thing but no source confirms the track). Wikipedia lists no Papa Charlie Jackson remake. No later swing-revival band with a sourced date was found.

## Spotify matching (2026-12-09)

12 recordings added; `tracks:verify` reports 0 issues.

- First recordings found for all three: Henry Allen (1241), the Dorsey Clambake Seven (1242) and Papa Charlie Jackson (1243).
- Skipped: Adelaide Hall (the date rests on MusicBrainz alone); Les Brown (a radio transcription, dated to the month only); and the Little Ramblers, Johnnie Davis, Clyde Lucas, Frank Froeba, Ozzie Nelson and the Jim Dandies (no hit).

## Follow-up research (2026-12-09)

- 1243 Shake That Thing: the day in May 1925 and whether "Salty Dog Blues" shares the melody are both unresolved; Papa Charlie Jackson stays first. Details are in `research/open-questions-1137-1243-part2.md`.
