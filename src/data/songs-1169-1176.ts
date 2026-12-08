// Swingster catalog, tunes #1169–#1176: swing-dance tunes added from outside JazzStandards.com's top 1000
// (no jazzStandardsUrl). Eight numbers that dancers use for Lindy hop: two Charlie Barnet hits (Skyliner, Pompton
// Turnpike), Gene Krupa's Drum Boogie, Harry James's Two O'Clock Jump (a follow-up to Basie's One O'Clock Jump, which is
// #175; it is kept as its own tune), two Woody Herman numbers (Woodchopper's Ball, Apple Honey), Ride, Red, Ride (Mills
// Blue Rhythm Band with Red Allen) and Count Basie's Swingin' at the Daisy Chain.
//
// How this data was put together:
// - Web research only (December 2026). Credits, first recordings and facts come from DAHR (adp.library.ucsb.edu;
//   its pages refused direct fetching, so every DAHR date is from a search snippet), Wikipedia song, album and artist
//   articles, 45worlds 78 rpm listings, the Gene Krupa discography site gkrp.net, Phil Schaap's essay on the Daisy Chain,
//   Jazzdisco, AllMusic, and MusicBrainz. See research/first-recordings-1169-1176.md for every candidate and its source.
// - Recording dates are ORIGINAL session dates, never reissue dates. Where only a year or a release year is known,
//   the research note says so. MusicBrainz is crowd-edited; dates resting on it alone are flagged in the note.
// - Rank 1169: the Decca session was 3 August 1944 (Los Angeles per a 45worlds snippet); Barnet is the composer.
//   Rank 1170: the Bluebird session was 19 July 1940; DAHR credits Will Osborne and Dick Rogers. Rank 1171: the OKeh
//   session was 17 January 1941 in Chicago; the record is billed to Gene Krupa and His Orchestra, and "with Roy Eldridge"
//   is a composer credit (Eldridge's presence in the session was not checked). Rank 1172: the Brunswick session was
//   6 March 1939 (New York); it is a different melody from One O'Clock Jump (a riff follow-up), so no earlier record
//   under another title applies. Rank 1173: the Decca session was 12 April 1939; the label title is "At the
//   Woodchopper's Ball". Rank 1174: the Columbia session was 19 February 1945 (a Brainz listing and a retailer listing;
//   DAHR's Columbia entry was not found); the composer credit was not confirmed and Neal Hefti is not tied to it.
//   Rank 1175: the Columbia session was 2 July 1935, under Lucky Millinder's direction with Red Allen; Red Allen's own
//   records are of 1944 and 1957. Rank 1176: the Decca session was 21 January 1937 (DAHR spells it "Swinging"); Phil
//   Schaap says Eddie Durham wrote it under an earlier, forgotten title, but no earlier record was found.
// - Spotify matching is pending: every tune still has `recordings: []`.

import type { Song } from '../catalog.ts';

export const songs: Song[] = [
  // ───────────────────────────── 1169. Skyliner ─────────────────────────────
  {
    id: 'skyliner',
    rank: 1169,
    title: 'Skyliner',
    year: 1944,
    music: ['Charlie Barnet'],
    lyrics: [],
    origin: 'Charlie Barnet\'s signature instrumental of 1944, a big hit for his orchestra (Wikipedia: a big hit in 1944). The band made it a retail record for Decca on 3 August 1944 (45worlds: Los Angeles), issued as Decca 18659. MusicBrainz credits Barnet as composer. Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Charlie Barnet and His Orchestra',
      recorded: '1944-08-03',
      certainty: 'earliest-known',
      note: 'DAHR (search snippet; its pages refused direct fetching) lists Decca matrix L 3487, "Skyliner", recorded 8/3/1944 (3 August) and issued on Decca 18659; a 45worlds snippet gives Los Angeles and a saxophone solo by Barnet on the other side (MusicBrainz lists the release as "Skyliner / West End Blues"). No earlier recording of this melody under this or another title was found.',
    },
    facts: [
      'Wikipedia lists "Skyliner" as Charlie Barnet\'s big hit of 1944; he had left Bluebird for Decca by then.',
      'Composer credit: MusicBrainz names Barnet; DAHR\'s snippet shows no other composer, and the premise that Ben Kynard wrote it found no support in any source.',
      'Barnet remade it for Everest in 1958 on an LP issued as Cherokee (catalog SDBR 1008), with a chart credited to Billy Moore and solos by Barnet and Nat Pierce (blog track notes); see the research note.',
    ],
    sources: [
      { label: 'DAHR: Decca 18659 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/317816' },
      { label: '45worlds: Decca 18659 (search snippet)', url: 'https://mail.45worlds.com/78rpm/record/18659us' },
      { label: 'Wikipedia: Charlie Barnet', url: 'https://en.wikipedia.org/wiki/Charlie_Barnet' },
      { label: 'MusicBrainz: Skyliner (Barnet as composer)', url: 'https://musicbrainz.org/work/fadf0467-5370-3a22-a8e1-7e5f1a8127a7' },
      { label: 'Manic Mark artwork blog: Charlie Barnet, Cherokee (Everest)', url: 'https://artworkbymanicmark.blogspot.com/2023/03/cherokee-charlie-barnet.html' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1170. Pompton Turnpike ─────────────────────────────
  {
    id: 'pompton-turnpike',
    rank: 1170,
    title: 'Pompton Turnpike',
    year: 1940,
    music: ['Will Osborne', 'Dick Rogers'],
    lyrics: [],
    origin: 'A road in New Jersey, and a 1940 instrumental that became a hit for Charlie Barnet\'s orchestra. The band first made it a retail record for Bluebird in New York on 19 July 1940, issued as Bluebird B-10825. DAHR credits Will Osborne and Dick Rogers (search snippet); other listings credit Barnet\'s band. Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Charlie Barnet and His Orchestra',
      recorded: '1940-07-19',
      certainty: 'earliest-known',
      note: 'DAHR (search snippet) lists Victor matrix BS-054601, "Pompton Turnpike", take 1, recorded 7/19/1940 (19 July) at Victor Studio 2, New York, and issued on Bluebird B-10825 (MusicBrainz lists a 1940 release "I Don\'t Want to Cry Any More / Pompton Turnpike"). Louis Jordan\'s Decca version was recorded later, on 30 September 1940. No earlier recording of this melody was found.',
    },
    facts: [
      'The composer credit is unsettled: DAHR\'s snippet names Will Osborne and Dick Rogers, and the premise that Will Hudson wrote it found no support.',
      'Louis Jordan and His Tympany Five recorded it for Decca in New York on 30 September 1940 (matrix 68170, Decca 8500, DAHR snippet).',
      'Barnet remade it for Everest in 1958, based on Billy May\'s arrangement with changes by Andy Gibson and Bob Young, with a duet between Barnet and Clark Terry (blog track notes); see the research note.',
    ],
    sources: [
      { label: 'DAHR: Victor matrix BS-054601 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200045898' },
      { label: 'DAHR: Bluebird B-10825 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/59451' },
      { label: 'DAHR: Decca matrix 68170, Louis Jordan (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000296283' },
      { label: '45worlds: Bluebird B-10825 (search snippet)', url: 'https://mail.45worlds.com/78rpm/record/b10825' },
      { label: 'Manic Mark artwork blog: Charlie Barnet, Cherokee (Everest)', url: 'https://artworkbymanicmark.blogspot.com/2023/03/cherokee-charlie-barnet.html' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1171. Drum Boogie ─────────────────────────────
  {
    id: 'drum-boogie',
    rank: 1171,
    title: 'Drum Boogie',
    year: 1941,
    music: ['Gene Krupa', 'Roy Eldridge'],
    lyrics: [],
    origin: 'A boogie-woogie feature for the drummer Gene Krupa, credited to Krupa and the trumpeter Roy Eldridge (Wikipedia: a 1941 jazz boogie-woogie standard, first sung by Irene Daye and soon taken over by Anita O\'Day). Krupa\'s band first made it a retail record for OKeh in Chicago on 17 January 1941, issued as OKeh 6046. Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Gene Krupa and His Orchestra',
      recorded: '1941-01-17',
      certainty: 'documented',
      note: 'Wikipedia says Krupa\'s band first recorded it on 17 January 1941 in Chicago; the gkrp.net discography lists matrix C-3530-1 (3:07), issued on OKeh 6046 (coupled with "How \'Bout That Mess") and Conqueror 9748, later Columbia 37531 (1947). The 1941 Lang-Worth radio transcriptions are not retail records. No earlier recording of this melody was found.',
    },
    facts: [
      'Wikipedia: the tune appears in the 1941 film Ball of Fire, where Barbara Stanwyck lip-synced the vocal, which Martha Tilton sang.',
      'Wikipedia calls it Krupa\'s best drum solo (quoting David Dicaire) and notes a Roy Eldridge co-credit; whether Eldridge played on the 17 January 1941 session was not checked.',
      'Krupa re-recorded it for Verve in February 1956 on the LP Drummer Man; see the research note.',
    ],
    sources: [
      { label: 'Wikipedia: Drum Boogie', url: 'https://en.wikipedia.org/wiki/Drum_Boogie' },
      { label: 'gkrp.net: Drum Boogie (matrix C-3530-1)', url: 'https://www.gkrp.net/?p=1970' },
      { label: 'gkrp.net: OKeh 6046', url: 'https://www.gkrp.net/?p=13712' },
      { label: 'gkrp.net: Columbia 37531', url: 'https://www.gkrp.net/?p=13726' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1172. Two O'Clock Jump ─────────────────────────────
  {
    id: 'two-o-clock-jump',
    rank: 1172,
    title: 'Two O\'Clock Jump',
    year: 1939,
    music: ['Count Basie', 'Benny Goodman', 'Harry James'],
    lyrics: [],
    origin: 'A trumpet-led follow-up to Count Basie\'s One O\'Clock Jump (#175 in this catalog), credited to Basie, Goodman and James in the sources found. Harry James\'s orchestra first made it a retail record for Brunswick in New York on 6 March 1939, issued as Brunswick 8337 with "\'Tain\'t What You Do" on the other side. It is a separate tune from One O\'Clock Jump, with its own arrangement. Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Harry James and His Orchestra',
      recorded: '1939-03-06',
      certainty: 'earliest-known',
      note: 'DAHR (search snippet) lists matrix B-24194 (Columbia matrix BW24194), "Two o\'clock jump", recorded 3/6/1939 (6 March) in New York; Brunswick 8337 couples it with "\'Tain\'t What You Do". One O\'Clock Jump (Basie, Decca, 7 July 1937) is the tune it answers, not the same melody, so no earlier record under another title was applied. No earlier recording of this title was found.',
    },
    facts: [
      'Related tune: One O\'Clock Jump is already in the catalog as #175; Two O\'Clock Jump is treated as its own tune here.',
      'Muggsy Spanier\'s orchestra recorded it for Decca on 1 June 1942 (matrix 70803, Decca 4336; DAHR snippet).',
      'James remade it for Capitol in 1955 (Harry James in Hi-Fi) and as "The New Two O\'Clock Jump" in June 1958 (Harry\'s Choice!, arranged by Neal Hefti); see the research note.',
    ],
    sources: [
      { label: 'DAHR: matrix BW24194, Two o\'clock jump (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000596880' },
      { label: 'DAHR: Brunswick 8337 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/objects/detail/526587/Brunswick_8337' },
      { label: 'DAHR: Decca matrix 70803, Muggsy Spanier (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000298916' },
      { label: 'Wikipedia: Harry\'s Choice!', url: 'https://en.wikipedia.org/wiki/Harry%27s_Choice!' },
      { label: 'Wikipedia: Harry James discography', url: 'https://www.wikipedia.com/wiki/Harry_James_discography' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1173. Woodchopper's Ball ─────────────────────────────
  {
    id: 'woodchoppers-ball',
    rank: 1173,
    title: 'Woodchopper\'s Ball',
    year: 1939,
    music: ['Joe Bishop', 'Woody Herman'],
    lyrics: [],
    origin: 'An up-tempo blues in D-flat, Woody Herman\'s biggest hit (Wikipedia: it sold a million records and won a Grammy Hall of Fame Award in 2002). The label title is "At the Woodchopper\'s Ball". Herman\'s orchestra first made it a retail record for Decca in New York on 12 April 1939, issued as Decca 2440 with "Big Wig in the Wigwam" on the other side (DAHR; Wikipedia names "Indian Boogie Woogie" as the B-side, a conflict that was not resolved). Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Woody Herman and His Orchestra',
      recorded: '1939-04-12',
      certainty: 'earliest-known',
      note: 'DAHR (search snippet) lists Decca matrix 65379, "At the Woodchopper\'s ball", take A, recorded 4/12/1939 (12 April) in New York and issued on Decca 2440. Its catalog record gives the composer as "not identified"; Wikipedia credits Joe Bishop and Herman. No earlier recording of this melody under this or another title was found.',
    },
    facts: [
      'Herman re-recorded it for Columbia on 10 December 1946 (listed in the Mosaic Columbia box set; MusicFactsDB gives the date); see the research note.',
      'Ten Years After played an eight-minute version on the live album Undead (recorded 14 May 1968 at Klooks Kleek, London).',
      'Ronn Metcalfe\'s "Twistin\' at the Woodchopper\'s Ball" (1962, Canada) is a derivative tune with its own credit and is not counted as a version.',
    ],
    sources: [
      { label: 'DAHR: Decca matrix 65379 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000293492' },
      { label: 'DAHR: Decca 2440 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/311390' },
      { label: 'Wikipedia: Woodchopper\'s Ball', url: 'https://en.wikipedia.org/wiki/Woodchopper%27s_Ball' },
      { label: 'MusicFactsDB: Woodchopper\'s Ball, alternate take 2 (10 Dec 1946)', url: 'https://musicfactsdb.com/Recording/Index/12806504' },
      { label: 'Wikipedia: Undead (Ten Years After album)', url: 'https://en.wikipedia.org/wiki/Undead_(Ten_Years_After_album)' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1174. Apple Honey ─────────────────────────────
  {
    id: 'apple-honey',
    rank: 1174,
    title: 'Apple Honey',
    year: 1945,
    music: ['Woody Herman'],
    lyrics: [],
    origin: 'A riff number for Woody Herman\'s First Herd of 1945, with an arrangement credited to Ralph Burns (JazzWax, via search snippet). The band first made it a retail record for Columbia in New York on 19 February 1945, in the month its Columbia recording contract began. Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Woody Herman and His Orchestra',
      recorded: '1945-02-19',
      certainty: 'earliest-known',
      note: 'A Mosaic-sourced listing (Liederkranz Hall, New York, 19 February 1945, found through a retailer listing and a Brainz page; DAHR\'s Columbia entry was not found) gives the date; MusicBrainz lists the 1945 releases "Apple Honey / Harvard Blues" and "Apple Honey / Out of This World". The Columbia catalog number was not confirmed. Earlier V-Disc and radio versions (1944-45) are not retail records. No earlier retail record of this melody was found.',
    },
    facts: [
      'The composer credit was not confirmed: the premise that Neal Hefti wrote it is unsupported (his Columbia work of that year is Wild Root and Caldonia); it is listed here under Woody Herman as the leader and the usual credit.',
      'Les Brown\'s Band of Renown recorded it for Decca on 29 May 1959 (matrix L 11541, DAHR snippet).',
      'See the research note for later versions.',
    ],
    sources: [
      { label: 'Mosaic: The Complete Columbia Recordings of Woody Herman, 1945-1947', url: 'https://www.mosaicrecords.com/?p=11991' },
      { label: 'Brainz: Blowin\' Up a Storm! The Columbia Years 1945-47', url: 'https://brainz.musichoarders.xyz/release/3c2dcb2f-d2f6-46a1-81c3-b9f3746f938e' },
      { label: 'MusicBrainz: Apple Honey recordings', url: 'https://musicbrainz.org/artist/be78d7d5-e137-42e1-a698-f4365c04b996/recordings' },
      { label: 'DAHR: Decca matrix L 11541, Les Brown (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000277964' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1175. Ride, Red, Ride ─────────────────────────────
  {
    id: 'ride-red-ride',
    rank: 1175,
    title: 'Ride, Red, Ride',
    year: 1935,
    music: ['Irving Mills', 'Lucky Millinder'],
    lyrics: [],
    origin: 'A 1935 feature for the trumpeter and singer Henry "Red" Allen, who was then with the Mills Blue Rhythm Band; the record was made under Lucky Millinder\'s direction. The band first made it a retail record for Columbia in New York on 2 July 1935, issued as Columbia 3087-D (September 1935) with "Congo Caravan" on the other side. Irving Mills and Lucky Millinder are the credited writers in the listings found. Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Mills Blue Rhythm Band with Henry Red Allen',
      recorded: '1935-07-02',
      certainty: 'earliest-known',
      note: 'A database entry (musicfactsdb, search snippet; DAHR\'s matrix CO17759 page was not found) dates Columbia matrix CO17759 to 2 July 1935, New York, which fits a test pressing of the neighbouring matrix CO17760 dated 7/2/1935 in DAHR. 45worlds and other snippets give Columbia 3087-D, September 1935. No earlier recording of this melody under this or another title was checked beyond this search.',
    },
    facts: [
      'Willie Bryant\'s orchestra recorded it next, on 9 April 1936 (Victor matrix BS-99976, Bluebird B-6374; DAHR snippet).',
      'Red Allen recorded it under his own name for Decca in Chicago on 5 May 1944 (matrix C 25186, Brunswick 80136; DAHR snippet) and again for RCA Victor in 1957 (Ride, Red, Ride in Hi-Fi).',
      'Lucky Millinder\'s own Decca remake was recorded on 27 June 1941 (matrix 69439; DAHR snippet).',
    ],
    sources: [
      { label: '45worlds: Columbia 3087-D (search snippet)', url: 'https://mail.45worlds.com/78rpm/record/3087d' },
      { label: 'MusicFactsDB: Ride, Red, Ride, Mills Blue Rhythm Band', url: 'https://musicfactsdb.com/Recording/Index/9506787' },
      { label: 'DAHR: Victor matrix BS-99976, Willie Bryant (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/200023437' },
      { label: 'DAHR: Decca matrix C 25186, Red Allen (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000359249' },
      { label: 'Wikipedia: Ride, Red, Ride in Hi-Fi', url: 'https://en.wikipedia.org/wiki/Ride,_Red,_Ride_in_Hi-Fi' },
    ],
    recordings: [], // TODO pending Spotify match
  },
  // ───────────────────────────── 1176. Swingin' at the Daisy Chain ─────────────────────────────
  {
    id: 'swingin-at-the-daisy-chain',
    rank: 1176,
    title: 'Swingin\' at the Daisy Chain',
    year: 1937,
    music: ['Count Basie', 'Eddie Durham'],
    lyrics: [],
    origin: 'A Count Basie small-riff showcase for the Kansas City band, recorded for Decca in New York on 21 January 1937 at its first Decca session and issued on Decca 1121 with "Pennies from Heaven" on the other side. DAHR spells the title "Swinging" and gives no composer; other listings credit Basie, and Phil Schaap\'s essay says Eddie Durham wrote it under another, forgotten title when he and Basie were in Bennie Moten\'s band. Dancers use it for Lindy hop.',
    firstRecording: {
      performer: 'Count Basie and His Orchestra',
      recorded: '1937-01-21',
      certainty: 'earliest-known',
      note: 'DAHR (search snippet) lists Decca matrix 61544, "Swinging at the Daisy Chain", recorded 1/21/1937 (21 January) in New York and issued on Decca 1121 (coupled with "Pennies from Heaven", matrix 61543). A live version of 10 February 1937 (Schaap) was not a retail record. If Durham\'s earlier title was ever recorded under Moten, no such record was found.',
    },
    facts: [
      'Phil Schaap\'s essay says guitarist Claude Williams endorsed that Durham wrote the piece and Basie named it; Buck Clayton said the title honours a Kansas City brothel (Schaap), not a Vassar sorority as a radio announcer assumed.',
      'Buck Clayton and Herschel Evans are the featured soloists in a Shazam track listing; no source clearly places Lester Young on this track.',
      'No later studio remake was found; see the research note.',
    ],
    sources: [
      { label: 'DAHR: Decca matrix 61544 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/matrix/refer/2000289657' },
      { label: 'DAHR: Decca 1121 (search snippet)', url: 'https://adp.library.ucsb.edu/index.php/objects/refer/310071' },
      { label: 'Phil Schaap: Swingin\' at the Daisy Chain', url: 'https://philschaapjazz.com/essays/fellow-swingology-students-we-will-all-rise-and-join-in-our-alma-mater-swingin-at-the-daisy-chain' },
      { label: 'Wikipedia: The Original American Decca Recordings', url: 'https://en.wikipedia.org/wiki/The_Original_American_Decca_Recordings' },
    ],
    recordings: [], // TODO pending Spotify match
  },
];
