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
// - Spotify matched 2026-12-09: 12 recordings; see the research note's "Spotify matching" section.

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
    recordings: [
      {
        id: 'truckin--henry-allen-and-his-orchestra-1935',
        spotifyId: '3Qt1SdhWjeirbgaFWQCn7K',
        performer: 'Henry Allen and His Orchestra',
        personnel: 'Henry Allen trumpet and vocal; arranged by Horace Henderson (Discogs listing; search snippet)',
        recorded: '1935-07-19',
        originalRelease: 'Vocalion 2998 (78), released August 1935 per 45worlds https://mail.45worlds.com/78rpm/record/2998 (search snippet)',
        genre: 'Swing',
        style: 'Swing',
        danceable: true,
        christmas: false,
        isFirstRecording: true,
        note: 'From Rug Cutter Swing (1934 -1935); 2:48.',
        sources: ['https://www.honkingduck.com/discography/artist/henry_allen_his_orch', 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000655296', 'https://www.originals.be/en/originals/19358'],
      },
      {
        id: 'truckin--mills-blue-rhythm-band-1935',
        spotifyId: '5YuHL0mtE9DQK5KkOXrXpT',
        performer: 'Mills Blue Rhythm Band',
        personnel: 'Under the direction of Lucky Millinder (MusicBrainz)',
        recorded: '1935-08-01',
        originalRelease: 'Columbia 3078-D (78), coupled with "Cotton", August 1935',
        genre: 'Swing',
        style: 'Swing band',
        danceable: true,
        christmas: false,
        note: 'From Mills Blue Rhythm Band: 1933-1936; 2:47.',
        sources: ['https://mail.45worlds.com/78rpm/record/3078d', 'https://musicfactsdb.com/Recording/Index/11518942'],
      },
      {
        id: 'truckin--fats-waller-and-his-rhythm-1935',
        spotifyId: '6MqEqQtE8eI1r2MCTA6XYj',
        performer: 'Fats Waller and His Rhythm',
        recorded: '1935-08-02',
        originalRelease: 'Victor 25116 (78), coupled with "The Girl I Left Behind Me"',
        genre: 'Swing',
        style: 'Swing',
        danceable: true,
        christmas: false,
        note: 'From Fats Waller Revisited; 3:17.',
        sources: ['https://adp.library.ucsb.edu/index.php/matrix/refer/200020805'],
      },
      {
        id: 'truckin--duke-ellington-and-his-famous-1935',
        spotifyId: '0hFBf3K448GLXiSu1aVcSD',
        performer: 'Duke Ellington and His Famous Orchestra',
        personnel: 'Ivie Anderson vocal',
        recorded: '1935-08-19',
        originalRelease: 'Brunswick (78), coupled with "Accent on Youth"; the issue number was not read for the US pressing (DAHR lists a Brunswick 5012 object)',
        genre: 'Swing',
        style: 'Swing band',
        danceable: true,
        christmas: false,
        note: 'From Ellington In Order, Volume 6 (1934-36); 3:00.',
        sources: ['https://fittcollection.macewan.ca/node/22282'],
      },
    ],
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
    recordings: [
      {
        id: 'the-big-apple--tommy-dorsey-and-his-clambake-1937',
        spotifyId: '1aZzFzNqIgH8yuxR2qwzQB',
        performer: 'Tommy Dorsey and His Clambake Seven',
        personnel: 'Edythe Wright vocal',
        recorded: '1937-08-13',
        originalRelease: 'Victor 25652 (78), released 1937-08-25 (DAHR snippet)',
        genre: 'Swing',
        style: 'Swing band',
        danceable: true,
        christmas: false,
        isFirstRecording: true,
        note: 'From Tommy Dorsey And His Clambake Seven 1936-1938; 2:44.',
        sources: ['https://adp.library.ucsb.edu/index.php/matrix/refer/200028406'],
      },
      {
        id: 'the-big-apple--les-brown-and-the-duke-blue-1937',
        spotifyId: '10ZTvBCEbRWAUMmwtcRycP',
        performer: 'Les Brown and the Duke Blue Devils',
        personnel: 'Jack Wilmot, vocal',
        recorded: '1937-08',
        originalRelease: 'Thesaurus 443 (transcription)',
        genre: 'Swing',
        style: 'Swing band',
        danceable: true,
        christmas: false,
        note: 'Approximately early August 1937 (DAHR snippet); a Thesaurus transcription, Jack Wilmot on vocal. From Rigamarole; 2:31.',
        sources: ['https://adp.library.ucsb.edu/index.php/matrix/refer/200029026'],
      },
    ],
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
    recordings: [
      {
        id: 'shake-that-thing--papa-charlie-jackson-1925',
        spotifyId: '0UCh3mCYmqKw9J7xgtS9GT',
        performer: 'Papa Charlie Jackson',
        recorded: '1925-05',
        originalRelease: 'Paramount 12281 (78), released 1925-07-11, coupled with "The Faking Blues"',
        genre: 'Other',
        style: 'Hokum blues',
        danceable: true,
        christmas: false,
        isFirstRecording: true,
        note: 'From Salty Dog - Papa Charlie Jackson in the 20’s; 3:00.',
        sources: ['https://en.wikipedia.org/wiki/Shake_That_Thing'],
      },
      {
        id: 'shake-that-thing--clarence-williams-blue-five-1925',
        spotifyId: '5bjcAeOVNkIpt1QQ3GH8MX',
        performer: 'Clarence Williams’ Blue Five',
        personnel: 'Eva Taylor vocal',
        recorded: '1925-12-15',
        originalRelease: 'OKeh 8267 (78), coupled with "Get It Fixed"',
        genre: 'Early jazz',
        style: 'Early jazz',
        danceable: true,
        christmas: false,
        note: 'From 1924-1926; 2:58.',
        sources: ['https://adp.library.ucsb.edu/index.php/matrix/refer/2000206001'],
      },
      {
        id: 'shake-that-thing--ethel-waters-1925',
        spotifyId: '2dMScg4rSea22GscSp0XMG',
        performer: 'Ethel Waters',
        personnel: 'Pearl Wright piano',
        recorded: '1925-12-23',
        originalRelease: 'Columbia 14116-D (78), coupled with "No Man’s Mamma"',
        genre: 'Early jazz',
        style: 'Vocal blues',
        danceable: true,
        christmas: false,
        note: 'From I’ve Found a New Baby (Original Recordings 1925 -1926); 3:13.',
        sources: ['https://adp.library.ucsb.edu/index.php/matrix/refer/2000031193'],
      },
      {
        id: 'shake-that-thing--viola-mccoy-1926',
        spotifyId: '3jCczzj6k9YbjBt3nnH3Jv',
        performer: 'Viola McCoy',
        recorded: '1926-01-06',
        originalRelease: 'Vocalion 15245 (78)',
        genre: 'Other',
        style: 'Vocal blues',
        danceable: true,
        christmas: false,
        note: 'From Viola McCoy Vol. 2 (1924-1926); 2:57.',
        sources: ['https://adp.library.ucsb.edu/index.php/matrix/refer/2000220661', 'https://mail.45worlds.com/78rpm/record/15245'],
      },
      {
        id: 'shake-that-thing--abe-lyman-s-california-orchestra-1926',
        spotifyId: '0r2BrULbjXyIM3scEyppe3',
        performer: 'Abe Lyman’s California Orchestra',
        recorded: '1926-02-01',
        originalRelease: 'Brunswick 3069 (78)',
        genre: 'Early jazz',
        style: 'Dance band',
        danceable: true,
        christmas: false,
        note: 'From Abe Lyman’s California Orchestra (1920’s Dance Jazz Band) [Brunswick Disc Recordings] [Recorded 1926] [Encore 1]; 3:01.',
        sources: ['https://adp.library.ucsb.edu/index.php/matrix/refer/2000234944'],
      },
      {
        id: 'shake-that-thing--jimmy-o-bryant-s-famous-1926',
        spotifyId: '6hPeh1j5QbcoYab6Ub13Zu',
        performer: 'Jimmy O’Bryant’s Famous Original Washboard Band',
        recorded: '1926',
        dateIsRelease: true,
        originalRelease: 'Paramount 12346 (78), 1926',
        genre: 'Early jazz',
        style: 'Washboard band',
        danceable: true,
        christmas: false,
        note: 'No session date found; original release 1926. From Burlesque Jazz; 2:39.',
        sources: ['https://en.wikipedia.org/wiki/Shake_That_Thing'],
      },
      {
        id: 'shake-that-thing--art-hodes-blue-five-1944',
        spotifyId: '4jwmWISy6zkX8HwI4rQC0T',
        performer: 'Art Hodes’ Blue Five',
        personnel: 'Max Kaminsky trumpet; Mezz Mezzrow clarinet; Art Hodes piano; Pops Foster bass; Danny Alvin drums',
        recorded: '1944-12-11',
        originalRelease: 'Blue Note 45 (78), coupled with "Apex Blues"',
        genre: 'Early jazz',
        style: 'Trad jazz revival',
        danceable: true,
        christmas: false,
        note: 'From Out Of The Back Room; 4:01.',
        sources: ['https://www.jazzdisco.org/blue-note-records/discography-1939-1944', 'https://bluenotehistory.blogspot.com/2023/02/1944-december-11.html'],
      },
    ],
  },
];
