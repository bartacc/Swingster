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

1. **In progress:** nothing. Only the optional, mostly source-blocked "Later passes" below remain.
2. **The remaining further artists:** none beyond the in-progress batches; after them only the
   "Later passes worth doing" below remain.
3. ~~Verify the newer Spotify ids~~: done 2026-12-03 for the 1,933 ids added in this R&B work
   (`npm run tracks:verify -- @ids.txt`): 0 problems after recording 32 known Spotify quirks (placeholder album dates,
   alternate titles, Japanese titles) in the script. The older catalog was not re-checked (about 5,800 uncached tracks).
4. ~~Tidy `rhythm-and-blues-artists.md`~~: done 2026-12-03 (each follow-up section now follows the artist's first section).

## How long it will take

Updated 2026-12-03. Every artist on the research list has been researched, searched and merged, and the big later
passes (Hodges, Donaldson, Turrentine, King Curtis, Witherspoon, Etta James, Charles Brown, Flip Phillips) are done.
What is left is small:

- **Spotify id check**: done for the R&B additions.
- **Remaining "later passes"**: mostly blocked on session dates (DAHR, Ruppli or label discographies that could not
  be fetched). Expect a few recordings each, if any; less than one day of Spotify quota in total.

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
- Hadda Brooks: still no per-track dates for the 1946-47 Modern standards (only a 1947-12 range for two takes).
- King Curtis: second pass done (13 added). Watermelon Man (Capitol 1964), 12th Street Twist and the 1966 live
  Small's Paradise / Village Gate titles remain undated or unconfirmed.
- Jimmy Witherspoon: second pass done (10 added). The 1967 Jazz Workshop titles with Ben Webster are dated but not
  on Spotify; the Crown and Spoon Sings 'n' Swings sets are undated.
- Pete Johnson: the 1954 party tracks stay year-only; no source maps tracks to the 07-30 or 08-01 sessions.
- Etta James, Charles Brown, Joe Williams, Flip Phillips: second passes done (17 added). Left: Etta's Misty (1967-68
  Muscle Shoals, undated per track); Charles Brown's undated compilation copies; Joe Williams's Memories Ad-Lib and
  1960-65 albums (no session dates); Flip Phillips's JATP sides and undated Concord/Chiaroscuro albums.
- The Mills Brothers' Georgia on My Mind, Basin Street Blues, Sweet Lorraine and Bugle Call Rag, and the Ink Spots'
  Deep Purple and My Reverie: undated because DAHR could not be fetched directly.
- Undated candidates (need Ruppli, DAHR or an artist discography): Dave Bartholomew's I'll Never Be the Same, Flamingo,
  A Sunday Kind of Love; Clyde McPhatter's Glory of Love, How Deep Is the Ocean, These Foolish Things (MGM/Mercury
  1959-61); Joe Houston's Flying Home, Sentimental Journey, Lester Leaps In, I Cover the Waterfront (about 1952-55).
- Johnny Hodges: Triple Play (1967-01) not on Spotify apart from two unlabelled compilation copies of The Very
  Thought of You. The Wild Bill Davis Verve albums are not on Spotify (PL).
- Eddie Heywood's Just You, Just Me: resolved; the catalog track is a November 1944 V-Disc/NBC performance, now dated 1944-11.
- The Delta Rhythm Boys (1941 Decca dates known, no confirmable Spotify take) and Ella Mae Morse (needs Capitol
  session dates: Bear Family notes or the Online Discographical Project).
- Little Willie Littlefield's I Want a Little Girl (early 1950s?) and Cecil Gant's Complete Recordings titles need
  session dates; Sister Rosetta Tharpe's Four or Five Times was added, dated 1941.
