// Swingster catalog, tunes #1241–#1243: swing-dance tunes added from outside JazzStandards.com's top 1000 (no
// jazzStandardsUrl). Three 1920s and 1930s numbers that dancers use for Lindy hop and Charleston: Truckin', The Big
// Apple and Shake That Thing.
//
// How this data was put together:
// - Web research only (December 2026). Credits, first recordings and facts come from DAHR (adp.library.ucsb.edu;
//   its pages refused direct fetching, so every DAHR date is from a search snippet), Wikipedia song articles,
//   originals.be, the Honking Duck discography, 45worlds (search snippets only), jazzdisco.org and MusicBrainz
//   (crowd-edited). See research/first-recordings-1241-1243.md for every candidate and its source.
// - Recording dates are ORIGINAL session dates, never reissue dates. Where only a year, a month or a release year is
//   known, the research note says so. MusicBrainz is crowd-edited; dates and lengths resting on it alone are flagged
//   in the note.
// - Rank 1241: the proposed first, Fats Waller (2 August 1935) or Duke Ellington (19 August 1935), is not first.
//   Henry Allen and His Orchestra recorded "Truckin'" for Vocalion on 19 July 1935 (Honking Duck; DAHR snippets for the
//   same session), twelve days before the Little Ramblers (31 July) and two weeks before Waller. Rank 1242: Tommy
//   Dorsey's Clambake Seven (Victor, 13 August 1937, DAHR snippet) is the earliest record of the
//   Emmerich and Bernier song found; Clyde Lucas and Frank Froeba followed on 19 August 1937 and Ozzie Nelson on
//   2 September. Hod Williams's Victor "The Big Apple" (3 August 1937) is a different song (credited to Wally Harwood
//   and Hod Williams), Bob Crosby's Decca side is titled "A Big Apple Calls", and Teddy Wilson's "Big Apple" is the
//   rival Lee David and John Redmond song; none was counted. Rank 1243: Papa Charlie Jackson's Paramount 12281
//   (recorded May 1925, released 11 July 1925) is the earliest found; Ethel Waters (23 December 1925) and the other
//   covers followed. Wikipedia calls Jackson's earlier "Salty Dog Blues" (September 1924) similar in structure; the
//   melodies were not compared, so it is not treated as an earlier record of the tune.
// - Spotify matching is pending: every tune still has `recordings: []`.

import type { Song } from '../catalog.ts';

export const songs: Song[] = [
  // ───────────────────────────── 1241. Truckin' ─────────────────────────────
  {
    id: 'truckin',
    rank: 1241,
    title: 'Truckin\'',
    year: 1935,
    music: ['Rube Bloom'],
    lyrics: ['Ted Koehler'],
    origin: 'A 1935 song by Rube Bloom and Ted Koehler named for the Harlem dance step. Henry Allen and His Orchestra recorded it for Vocalion on 19 July 1935 (Honking Duck; Vocalion 2998), the earliest record found. The Little Ramblers (31 July), the Mills Blue Rhythm Band (1 August), Fats Waller and His Rhythm (2 August; Victor 25116) and Duke Ellington with Ivie Anderson (19 August) followed within weeks. Dancers use it for Lindy hop and Charleston.',
    firstRecording: {
      performer: 'Henry Allen and His Orchestra',
      recorded: '1935-07-19',
      certainty: 'earliest-known',
      note: 'Honking Duck lists "Truckin" on Vocalion 2998, matrix 17848-1, 19 July 1935; DAHR (search snippet) dates the other side of the record, "Dinah Lou" (ARC matrix 17845), to the same day, and 45worlds gives August 1935 as the release. originals.be names Henry Allen as the original on Vocalion in 1935. A DAHR page for matrix 17848 itself was not found. The next records are the Little Ramblers on Bluebird B-6045 (DAHR snippet, 31 July 1935, Fred McElmurry vocal) and Fats Waller (DAHR snippet, Victor BS-92915, 2 August 1935).',
    },
    facts: [
      'DAHR (search snippet): Duke Ellington and His Famous Orchestra recorded it with Ivie Anderson on 19 August 1935 (Brunswick matrix B17975-1).',
      'MusicBrainz (crowd-edited) lists Benny Goodman\'s "Truckin\'" only as a 1935 to 1936 broadcast, and Fats Waller\'s as a broadcast of 2 February 1936; neither counts as a first recording.',
    ],
    sources: [
      { label: 'Honking Duck: Henry Allen and His Orchestra discography', url: 'https://www.honkingduck.com/discography/artist/henry_allen_his_orch' },
      { label: 'originals.be: Truckin\'', url: 'https://www.originals.be/en/originals/19358' },
      { label: '45worlds: Vocalion 2998 (search snippet)', url: 'https://mail.45worlds.com/78rpm/record/2998' },
      { label: 'DAHR: Victor matrix BS-92794, Little Ramblers (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200020708' },
      { label: 'DAHR: Victor matrix BS-92915, Fats Waller and his Rhythm (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200020805' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1242. The Big Apple ─────────────────────────────
  {
    id: 'the-big-apple',
    rank: 1242,
    title: 'The Big Apple',
    year: 1937,
    music: ['Bob Emmerich'],
    lyrics: ['Buddy Bernier'],
    origin: 'A 1937 song by Bob Emmerich and Buddy Bernier written for the Big Apple dance craze. Tommy Dorsey\'s Clambake Seven with Edythe Wright recorded it for Victor in New York on 13 August 1937 (DAHR, search snippet; Victor 25652, released 25 August 1937), the earliest record found. Clyde Lucas and Frank Froeba recorded it on 19 August and Ozzie Nelson on 2 September. Dancers use it for Lindy hop and Big Apple routines.',
    firstRecording: {
      performer: 'Tommy Dorsey and His Clambake Seven',
      recorded: '1937-08-13',
      certainty: 'earliest-known',
      note: 'DAHR (search snippet): Victor matrix BS-011719, take 2, 13 August 1937, New York, vocal by Edythe Wright, issued as Victor 25652 (release date 25 August 1937 per DAHR). The same date is on MusicBrainz (crowd-edited). Other 1937 sessions found are later: Clyde Lucas and His California Dons (Vocalion matrix M599, 19 August), Frank Froeba (Decca matrix 62547, 19 August), Ozzie Nelson (Bluebird B-7159, 2 September).',
    },
    facts: [
      'Time reported that the Bernier and Emmerich tune, as recorded by Tommy Dorsey, was number one on Victor\'s best-selling list in 1937.',
      'Several other 1937 records called "Big Apple" are different songs: Hod Williams (Victor BS-011829, 3 August 1937, credited to Wally Harwood and Hod Williams), Teddy Wilson (Brunswick 7954, the Lee David and John Redmond song) and Bob Crosby ("A Big Apple Calls", Decca, 16 November 1937).',
    ],
    sources: [
      { label: 'DAHR: Victor matrix BS-011719, Tommy Dorsey Clambake Seven (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200028406' },
      { label: 'DAHR: Victor 25652 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/23813' },
      { label: 'DAHR: Decca matrix 62547, Frank Froeba (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000290660' },
      { label: 'Barry Popik: "Big Apple" (song by Bob Emmerich and Buddy Bernier, 1937)', url: 'https://barrypopik.com/blog/big_apple_song_by_bob_emmerich' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1243. Shake That Thing ─────────────────────────────
  {
    id: 'shake-that-thing',
    rank: 1243,
    title: 'Shake That Thing',
    year: 1925,
    music: ['Papa Charlie Jackson'],
    lyrics: [],
    origin: 'Papa Charlie Jackson\'s hokum blues, recorded for Paramount in May 1925 and released on 11 July 1925 as Paramount 12281, the B side of "The Faking Blues" (Wikipedia). Ethel Waters (Columbia, 23 December 1925), Clarence Williams\' Blue Five with Eva Taylor (OKeh, 15 December 1925), Abe Lyman and many others covered it within months. Dancers use it for Charleston and trad jazz.',
    firstRecording: {
      performer: 'Papa Charlie Jackson',
      recorded: '1925-05',
      certainty: 'earliest-known',
      note: 'Wikipedia: recorded May 1925, released 11 July 1925 as Paramount 12281, coupled with "The Faking Blues"; the Smithsonian catalogue lists the same record. No session day was found. Wikipedia calls his earlier "Salty Dog Blues" (September 1924) similar in structure to this tune; the melodies were not compared, so it is not treated as the first record of the tune. The first cover found is the Jim Dandies on Columbia matrix 141188 (DAHR snippet, 24 October 1925, issued as Harmony 55-H).',
    },
    facts: [
      'DAHR (search snippet) credits Papa Charlie Jackson as composer and J. Mayo Williams as lyricist on the 1925 covers.',
      'Wikipedia: Louis Armstrong and His Hot Five used the tune for "Georgia Grind" (OKeh 8318, 1926), and Georgia Tom reworked it into "It\'s Tight Like That" in 1928.',
    ],
    sources: [
      { label: 'Wikipedia: Shake That Thing', url: 'https://en.wikipedia.org/wiki/Shake_That_Thing' },
      { label: 'Smithsonian: The Faking Blues; Shake That Thing', url: 'https://americanhistory.si.edu/collections/search/object/nmah_1319820' },
      { label: 'DAHR: OKeh matrix 73837, Clarence Williams\' Blue Five (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000206001' },
      { label: 'DAHR: Columbia matrix W141429, Ethel Waters (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000031193' },
      { label: 'DAHR: Columbia matrix 141188, Jim Dandies (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000030952' },
    ],
    recordings: [], // TODO pending Spotify match
  },
];
