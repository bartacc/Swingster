# R&B / jump blues / soul jazz: remaining work

Status on 2026-12-02. See [`rhythm-and-blues-research.md`](rhythm-and-blues-research.md) for the artist list
and genre rules, and [`rhythm-and-blues-artists.md`](rhythm-and-blues-artists.md) for what was added and what
was left out per artist. When an artist is complete, its leftover "not searched" notes are removed.

## Done

- The first 14 artists (Louis Prima … Big Joe Turner).
- From the further artists: Jimmy Smith, Shirley Scott, Eddie "Lockjaw" Davis, Illinois Jacquet, Arnett Cobb,
  Jay McShann, Hot Lips Page, Jimmy McGriff, Gene Ammons, Willis Jackson, Jack McDuff, Helen Humes, Jimmy Rushing,
  Hank Crawford, David "Fathead" Newman, Lionel Hampton, Bill Doggett, Sam "The Man" Taylor,
  Eddie "Cleanhead" Vinson, Stanley Turrentine, Tiny Grimes, Nat King Cole Trio, Nellie Lutcher,
  Ruth Brown, Dinah Washington, Lou Donaldson, Ike Quebec, Hadda Brooks, Big Maybelle,
  Cootie Williams, Cab Calloway, King Curtis, Jimmy Witherspoon, Erskine Hawkins, Pete Johnson, Tab Smith, Julia Lee,
  Charles Brown, Etta James, Sil Austin, Slim Gaillard, Lucky Millinder, Wynonie Harris, LaVern Baker, T-Bone Walker,
  Johnny Moore's Three Blazers, Big Bad Voodoo Daddy, Royal Crown Revue (none found), Hal Singer, Red Prysock,
  Flip Phillips, Joe Williams, The Mills Brothers, The Ink Spots, Mose Allison, Eddie Durham, Fats Domino, Ernie Freeman, Clarence "Gatemouth" Brown,
  Dave Bartholomew, Clyde McPhatter and Joe Houston (none dated), Johnny Hodges, Eddie Heywood,
  The Delta Rhythm Boys and Ella Mae Morse (none found), Sister Rosetta Tharpe, Willie Mabon, Little Willie
  Littlefield, Memphis Slim and Cecil Gant (none dated), Amos Milburn, Johnny Otis, Bull Moose Jackson
  (none found), Ella Johnson (none found), Tiny Bradshaw, Annie Laurie, Jack McVea, Floyd Dixon (none found),
  Paul Gayten (none dated), The Orioles, Little Jimmy Scott, The Mighty Blue Kings, Wild Bill Davis (none on Spotify).

## Left to do

1. **In progress:** later passes on Etta James, Charles Brown, Joe Williams and Flip Phillips.
2. **The remaining further artists:** none beyond the in-progress batches; after them only the
   "Later passes worth doing" below remain.
3. **Verify the newer Spotify ids** with `npm run tracks:verify` (everything added after the first 192
   recordings). Cheap when the tracks are cached.
4. **Tidy `rhythm-and-blues-artists.md`**: move each "(follow-up pass)" section next to the artist's first section.

## How long it will take

Estimate from the pace on 2026-11-30, with two Sonnet agents at a time:

- **Spotify quota:** about 700 searches a day. On 11-30 the 698th search, at 15:26 UTC, got QUOTA_EXCEEDED
  with a ~16.6 h wait. The previous window, 11-25 14:00 to 11-26 08:31, allowed 724.
- **Searches per artist:** the eight new artists researched on 11-30 needed about 50 searches each on average.
  - The big ones need more: McGriff + Ammons ~210.
  - The small ones need fewer: Jackson + McDuff 35.
- **Remaining searches:** about 160 for the artists that are already researched (Newman, Humes, Rushing and
  Crawford's leftovers). The 69 untouched artists need about 3,500. That is **about 5–6 days of Spotify quota**.
- **Claude:** a pair of artists cost about 140–250 k Sonnet subagent tokens, roughly 110 k per artist. On 11-30
  the two agents researched about 8 artists in a day and hit the 5-hour limit once. At that rate the 69
  untouched artists need about **9 working days**. Research, not Spotify, is then the bottleneck.
- **Overall:** about **9–10 more working days, or about two calendar weeks**, if the weekly Claude limit
  allows. A third agent could make it faster but would use the weekly Claude limit sooner.

## How to resume

- Copies of the agents' brief and helper scripts are in [`scripts/rnb-research/`](../scripts/rnb-research/):
  - `BRIEF.md`: the agents' instructions.
  - `merge.mjs`: inserts a results file into `src/data` in date order and prints the Markdown section.
  - `existing-for.mts`: lists the catalog recordings that match a performer.

  They point at the old scratchpad path, so update the paths first.
- Run Spotify searches with `SPOTIFY_DAILY_CAP=100000 npm run tracks:search < file`, in the foreground, at most
  6 lines per call. Stop when Spotify answers QUOTA_EXCEEDED.
- Run at most two agents at a time, and start no new research agents while others wait for Spotify.

## Later passes worth doing

- Lou Donaldson: second pass done (27 added). Left: Tokyo 1980 dates, Cotillion 1976 (Night and Day, Love for Sale),
  and the Muse 1981-82 titles that have no Spotify match.
- Stanley Turrentine: second pass done (13 added). Ray Brown's God Bless the Child (1995-96) is undated per track.
- Hadda Brooks: her 1946-47 Modern standards (Why Was I Born, Always, I Can't Get Started, …) could be added if a
  Modern session discography with per-track dates turns up.
- King Curtis: second pass done (13 added). Watermelon Man (Capitol 1964), 12th Street Twist and the 1966 live
  Small's Paradise / Village Gate titles remain undated or unconfirmed.
- Jimmy Witherspoon: second pass done (10 added). The 1967 Jazz Workshop titles with Ben Webster are dated but not
  on Spotify; the Crown and Spoon Sings 'n' Swings sets are undated.
- Pete Johnson: the 1954 "St. Louis Parties" tracks are dated by year only (sessions 1954-07-30 and 08-01).
- Etta James: the 1998 Christmas album, That's All, Be My Love, Misty, St. Louis Blues (1974) and the 1999 At Last
  remake were skipped. Charles Brown: Since I Fell for You and Blueberry Hill not searched.
- Flip Phillips: JATP studio sides and later Concord/Chiaroscuro albums not searched. Joe Williams: Memories Ad-Lib
  (1958) and the 1960-65 albums not added.
- The Mills Brothers' Georgia on My Mind, Basin Street Blues, Sweet Lorraine and Bugle Call Rag, and the Ink Spots'
  Deep Purple and My Reverie: undated because DAHR could not be fetched directly.
- Undated candidates (need Ruppli, DAHR or an artist discography): Dave Bartholomew's I'll Never Be the Same, Flamingo,
  A Sunday Kind of Love; Clyde McPhatter's Glory of Love, How Deep Is the Ocean, These Foolish Things (MGM/Mercury
  1959-61); Joe Houston's Flying Home, Sentimental Journey, Lester Leaps In, I Cover the Waterfront (about 1952-55).
- Johnny Hodges: Triple Play (1967-01) not on Spotify apart from two unlabelled compilation copies of The Very
  Thought of You. The Wild Bill Davis Verve albums are not on Spotify (PL).
- Eddie Heywood: the catalog dates his Just You, Just Me to 1944-11-14; DAHR dates the Decca side to 1946-02-07. Check.
- The Delta Rhythm Boys (1941 Decca dates known, no confirmable Spotify take) and Ella Mae Morse (needs Capitol
  session dates: Bear Family notes or the Online Discographical Project).
- Little Willie Littlefield's I Want a Little Girl (early 1950s?) and Cecil Gant's Complete Recordings titles need
  session dates; Sister Rosetta Tharpe's Four or Five Times may be 1941-08-22 (unconfirmed).
